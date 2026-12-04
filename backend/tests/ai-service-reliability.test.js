
/**
 * @file ai-service-reliability.test.js
 * @overview Regression tests for the Express-to-FastAPI adapter.
 *
 * Objectives:
 * 1. Verify successful AI service health checks.
 * 2. Verify safe classification of upstream HTTP errors.
 * 3. Verify network failure handling.
 * 4. Verify bounded health-check retries.
 * 5. Verify that AI inference requests are not retried.
 *
 * @author M. Ghazel
 * @updated 2026-10-16
 */

import test, { afterEach } from 'node:test';
import assert from 'node:assert/strict';

import {
  AiServiceError,
  getAiHealth,
  analyzeText,
  analyzeArtifact,
} from '../src/services/ai.service.js';

const originalFetch = globalThis.fetch;

afterEach(() => {
  globalThis.fetch = originalFetch;
});

/**
 * Create a simulated HTTP response.
 *
 * @param {number} status - HTTP status code.
 * @param {Object} data - JSON response payload.
 * @returns {Response} Mock HTTP response.
 */
function jsonResponse(status, data) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
    },
  });
}

test('Health check returns a successful Python response', async () => {
  let calls = 0;

  globalThis.fetch = async () => {
    calls += 1;

    return jsonResponse(200, {
      success: true,
      data: { status: 'ok' },
    });
  };

  const result = await getAiHealth();

  assert.equal(result.success, true);
  assert.equal(result.data.status, 'ok');
  assert.equal(calls, 1);
});

test('Upstream HTTP 400 is classified without retrying', async () => {
  let calls = 0;

  globalThis.fetch = async () => {
    calls += 1;

    return jsonResponse(400, {
      detail: 'Invalid health request',
    });
  };

  await assert.rejects(
    getAiHealth(),
    (error) => {
      assert.ok(error instanceof AiServiceError);
      assert.equal(error.upstreamStatus, 400);
      assert.equal(error.statusCode, 503);
      assert.equal(error.code, 'AI_SERVICE_UNAVAILABLE');
      return true;
    },
  );

  assert.equal(calls, 1);
});

test('HTTP 503 health failures stop after three attempts', async () => {
  let calls = 0;

  globalThis.fetch = async () => {
    calls += 1;

    return jsonResponse(503, {
      detail: 'Python service is starting',
    });
  };

  await assert.rejects(
    getAiHealth(),
    (error) => {
      assert.ok(error instanceof AiServiceError);
      assert.equal(error.upstreamStatus, 503);
      return true;
    },
  );

  assert.equal(calls, 3);
});

test('Transient HTTP 502 health failure recovers on retry', async () => {
  let calls = 0;

  globalThis.fetch = async () => {
    calls += 1;

    if (calls === 1) {
      return jsonResponse(502, {
        detail: 'Temporary gateway failure',
      });
    }

    return jsonResponse(200, {
      success: true,
      data: { status: 'ok' },
    });
  };

  const result = await getAiHealth();

  assert.equal(result.success, true);
  assert.equal(calls, 2);
});

test('Network failures become structured AI service errors', async () => {
  globalThis.fetch = async () => {
    throw new TypeError('fetch failed');
  };

  await assert.rejects(
    analyzeText({ prompt: 'Test prompt' }),
    (error) => {
      assert.ok(error instanceof AiServiceError);
      assert.equal(error.code, 'AI_SERVICE_UNAVAILABLE');
      assert.equal(error.statusCode, 503);
      assert.equal(error.upstreamStatus, 502);
      return true;
    },
  );
});

test('Text inference HTTP 503 is not automatically retried', async () => {
  let calls = 0;

  globalThis.fetch = async () => {
    calls += 1;

    return jsonResponse(503, {
      detail: 'Provider unavailable',
    });
  };

  await assert.rejects(
    analyzeText({ prompt: 'Explain RAG' }),
    AiServiceError,
  );

  assert.equal(calls, 1);
});

test('Artifact inference HTTP 502 is not automatically retried', async () => {
  let calls = 0;

  globalThis.fetch = async () => {
    calls += 1;

    return jsonResponse(502, {
      detail: 'Gateway failure',
    });
  };

  await assert.rejects(
    analyzeArtifact({ content: 'Sample artifact' }),
    AiServiceError,
  );

  assert.equal(calls, 1);
});

test('HTML gateway errors are not returned as application data', async () => {
  globalThis.fetch = async () =>
    new Response('<html>Gateway error</html>', {
      status: 502,
      headers: {
        'Content-Type': 'text/html',
      },
    });

  await assert.rejects(
    analyzeText({ prompt: 'Test' }),
    (error) => {
      assert.ok(error instanceof AiServiceError);
      assert.equal(error.upstreamStatus, 502);
      assert.ok(!error.message.includes('<html>'));
      return true;
    },
  );
});

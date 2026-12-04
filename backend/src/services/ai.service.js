
/**
 * @file ai.service.js
 * @overview Express-to-FastAPI service adapter.
 *
 * Provides:
 *   1. Python AI service health checks.
 *   2. Text analysis requests.
 *   3. Artifact analysis requests.
 *   4. Structured upstream error handling.
 *   5. Bounded retries for read-only health checks.
 *
 * Processing workflow:
 *   Express controller
 *       -> AI service adapter
 *       -> HTTP request to FastAPI
 *       -> Validate upstream response
 *       -> Return data or throw structured error
 *
 * @author M. Ghazel
 * @updated 2026-10-16
 * @submission AI DevSpecs App - Capstone Project.
 */

import { env } from '../config/env.js';

/**
 * Error representing a failed request to the Python AI service.
 */
export class AiServiceError extends Error {
  /**
   * @param {string} message - Safe error description.
   * @param {number} upstreamStatus - HTTP status returned upstream.
   */
  constructor(message, upstreamStatus = 502) {
    super(message);

    this.name = 'AiServiceError';
    this.statusCode = 503;
    this.upstreamStatus = upstreamStatus;
    this.code = 'AI_SERVICE_UNAVAILABLE';
  }
}

/**
 * Parse an HTTP response from the Python AI service.
 *
 * @param {Response} response - Fetch API response.
 * @returns {Promise<Object>} Parsed JSON.
 * @throws {AiServiceError} If the upstream response is unsuccessful.
 */
async function parse(response) {
  const contentType = response.headers.get('content-type') ?? '';

  let data = {};

  if (contentType.includes('application/json')) {
    data = await response.json().catch(() => ({}));
  } else {
    // Consume the body without exposing gateway HTML to users.
    await response.text().catch(() => '');
  }

  if (!response.ok) {
    const detail =
      typeof data?.detail === 'string'
        ? data.detail
        : `AI service returned HTTP ${response.status}`;

    console.error('[AI service] Upstream request failed', {
      upstreamStatus: response.status,
      url: response.url,
      detail: detail.slice(0, 300),
    });

    throw new AiServiceError(detail, response.status);
  }

  return data;
}

/**
 * Execute a single HTTP request to FastAPI.
 *
 * @param {string} path - Relative FastAPI endpoint.
 * @param {Object} options - Fetch options.
 * @param {number} timeoutMs - Request timeout.
 * @returns {Promise<Object>} Parsed API response.
 */
async function requestAi(path, options = {}, timeoutMs = env.aiRequestTimeoutMs) {
  const url = `${env.aiServiceUrl}${path}`;

  try {
    const response = await fetch(url, {
      ...options,
      signal: AbortSignal.timeout(timeoutMs),
    });

    return await parse(response);
  } catch (error) {
    if (error instanceof AiServiceError) {
      throw error;
    }

    console.error('[AI service] Network request failed', {
      path,
      errorName: error.name,
      errorCode: error.cause?.code ?? 'UNKNOWN',
      message: error.message,
    });

    throw new AiServiceError(
      'The Python AI service could not be reached.',
      502
    );
  }
}

/**
 * Wait before retrying a transient health-check failure.
 *
 * @param {number} milliseconds - Delay in milliseconds.
 * @returns {Promise<void>}
 */
function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

/**
 * Check Python AI service readiness.
 *
 * Retries only transient health-check failures.
 * Does not retry AI inference requests.
 *
 * @returns {Promise<Object>} Python health response.
 * @throws {AiServiceError} If all attempts fail.
 */
export async function getAiHealth() {
  const maxAttempts = 3;
  const retryDelayMs = 2000;
  const timeoutMs = Math.max(env.aiRequestTimeoutMs, 120000);

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await requestAi('/api/v1/health', {}, timeoutMs);
    } catch (error) {
      const retryable =
        error instanceof AiServiceError &&
        [429, 502, 503, 504].includes(error.upstreamStatus);

      if (!retryable || attempt === maxAttempts) {
        throw error;
      }

      console.warn('[AI service] Health check retry', {
        attempt,
        maxAttempts,
        upstreamStatus: error.upstreamStatus,
      });

      await delay(retryDelayMs);
    }
  }
}

/**
 * Analyze a text prompt using the Python AI service.
 *
 * No automatic retries are performed.
 *
 * @param {Object} payload - Text analysis request.
 * @returns {Promise<Object>} AI analysis response.
 */
export async function analyzeText(payload) {
  return requestAi('/api/v1/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
}

/**
 * Analyze an uploaded software artifact.
 *
 * No automatic retries are performed.
 *
 * @param {Object} payload - Artifact analysis request.
 * @returns {Promise<Object>} Artifact analysis response.
 */
export async function analyzeArtifact(payload) {
  return requestAi('/api/v1/artifacts/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
}

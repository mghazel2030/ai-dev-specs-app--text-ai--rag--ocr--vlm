/** Step-10 unit tests for safe HTTP correlation. */
import assert from "node:assert/strict";
import test from "node:test";
import { requestTelemetry } from "../src/middleware/request-telemetry.js";

function run(supplied) {
  const headers = {};
  const callbacks = {};
  const req = { method: "GET", path: "/health", get: () => supplied };
  const res = { statusCode: 200, setHeader: (key, value) => { headers[key] = value; }, once: (event, fn) => { callbacks[event] = fn; } };
  let called = false;
  requestTelemetry(req, res, () => { called = true; });
  return { req, headers, callbacks, called };
}

test("Step-10 generates request IDs", () => {
  const result = run("");
  assert.equal(result.called, true);
  assert.ok(result.headers["X-Request-ID"].length > 10);
});

test("Step-10 preserves safe correlation IDs", () => {
  const result = run("trace-123");
  assert.equal(result.headers["X-Request-ID"], "trace-123");
});

test("Step-10 rejects unsafe correlation IDs", () => {
  const result = run("private data with spaces");
  assert.notEqual(result.headers["X-Request-ID"], "private data with spaces");
});

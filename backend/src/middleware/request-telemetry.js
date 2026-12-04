/**
 * @file request-telemetry.js
 * @overview Existing backend/src/middleware/request-telemetry.js module retained for the final capstone release.
 * @tableOfContents requestTelemetry(...)
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/**
 * @file request-telemetry.js
 * @overview Step-10 request correlation and safe request metadata logging.
 * @author M. Ghazel
 * @updated 2026-10-08
 */
import { randomUUID } from "node:crypto";

/** Add a request identifier and log request completion without sensitive payloads. */
export function requestTelemetry(req, res, next) {
  const supplied = req.get("x-request-id") || "";
  const requestId = /^[A-Za-z0-9_-]{1,64}$/.test(supplied) ? supplied : randomUUID();
  req.requestId = requestId;
  res.setHeader("X-Request-ID", requestId);
  const started = process.hrtime.bigint();
  res.once("finish", () => {
    const durationMs = Number(process.hrtime.bigint() - started) / 1e6;
    console.info(JSON.stringify({
      event: "http_request", requestId, method: req.method,
      path: req.path, status: res.statusCode,
      durationMs: Number(durationMs.toFixed(2)),
    }));
  });
  next();
}

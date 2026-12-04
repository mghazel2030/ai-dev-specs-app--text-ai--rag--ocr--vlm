"""
Updated: 2026-10-08 11:41 PDT
Author: M. Ghazel
Submission: AI DevSpecs App - Capstone Project: Software Development Bootcamp.
Table of contents: dispatch(self, request, call_next)
Step-10 request telemetry; logs metadata, never user prompts or credentials."""
import logging
import time
import uuid
from fastapi import Request
from starlette.middleware.base import BaseHTTPMiddleware

logger = logging.getLogger("ai_devspecs.requests")

class RequestTelemetryMiddleware(BaseHTTPMiddleware):
    """Attach a bounded request ID, measure elapsed time, and log safe metadata."""

    async def dispatch(self, request: Request, call_next):
        """Execute a request, recording path, method, status, and duration only."""
        supplied = request.headers.get("x-request-id", "")
        request_id = supplied if 1 <= len(supplied) <= 64 and supplied.isascii() and all(c.isalnum() or c in "-_" for c in supplied) else uuid.uuid4().hex
        started = time.perf_counter()
        status = 500
        try:
            response = await call_next(request)
            status = response.status_code
            response.headers["X-Request-ID"] = request_id
            return response
        finally:
            elapsed_ms = round((time.perf_counter() - started) * 1000, 2)
            logger.info("request_id=%s method=%s path=%s status=%s duration_ms=%s", request_id, request.method, request.url.path, status, elapsed_ms)

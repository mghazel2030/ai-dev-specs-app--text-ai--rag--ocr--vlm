"""Step-10 tests for request telemetry without external providers."""
from fastapi import FastAPI
from fastapi.testclient import TestClient
from app.core.observability import RequestTelemetryMiddleware


def make_client():
    app = FastAPI()
    app.add_middleware(RequestTelemetryMiddleware)
    @app.get("/health")
    def health():
        return {"status": "ok"}
    return TestClient(app)


def test_generated_request_id():
    response = make_client().get("/health")
    assert response.status_code == 200
    assert len(response.headers["x-request-id"]) == 32


def test_valid_correlation_id_is_preserved():
    response = make_client().get("/health", headers={"X-Request-ID": "trace-123"})
    assert response.headers["x-request-id"] == "trace-123"


def test_invalid_correlation_id_is_replaced():
    response = make_client().get("/health", headers={"X-Request-ID": "unsafe id with spaces"})
    assert response.headers["x-request-id"] != "unsafe id with spaces"

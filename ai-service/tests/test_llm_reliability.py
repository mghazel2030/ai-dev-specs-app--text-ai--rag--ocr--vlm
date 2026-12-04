"""Step-16 regression tests for provider reliability (no external network)."""
import asyncio
from unittest.mock import patch

import httpx
import pytest

from app.core.config import Settings
from app.services.llm_service import LLMServiceError, analyze_text


def settings():
    return Settings(ai_provider='openrouter', openrouter_api_key='test-placeholder',
                    openrouter_model='example/model:free', ai_request_timeout_seconds=3)


def run():
    return asyncio.run(analyze_text('question', 'Explain this document', settings()))


def test_success(monkeypatch):
    def handler(request):
        assert request.url.path.endswith('/chat/completions')
        return httpx.Response(200, json={'choices': [{'message': {'content': 'Success'}}]})
    transport = httpx.MockTransport(handler)
    real_client = httpx.AsyncClient
    monkeypatch.setattr('app.services.llm_service.httpx.AsyncClient',
                        lambda **kwargs: real_client(transport=transport, **kwargs))
    assert run()['answer'] == 'Success'


@pytest.mark.parametrize('status', [400, 401, 403, 404, 422])
def test_non_retryable_errors(monkeypatch, status):
    calls = []
    def handler(request):
        calls.append(1)
        return httpx.Response(status, text='<html>untrusted gateway</html>')
    real_client = httpx.AsyncClient
    monkeypatch.setattr('app.services.llm_service.httpx.AsyncClient',
                        lambda **kwargs: real_client(transport=httpx.MockTransport(handler), **kwargs))
    with pytest.raises(LLMServiceError) as err:
        run()
    assert len(calls) == 1
    assert '<html>' not in str(err.value)


@pytest.mark.parametrize('status', [429, 502, 503])
def test_retry_then_success(monkeypatch, status):
    calls = []
    def handler(request):
        calls.append(1)
        if len(calls) < 3:
            return httpx.Response(status, text='<html>temporary failure</html>')
        return httpx.Response(200, json={'choices': [{'message': {'content': 'Recovered'}}]})
    real_client = httpx.AsyncClient
    monkeypatch.setattr('app.services.llm_service.httpx.AsyncClient',
                        lambda **kwargs: real_client(transport=httpx.MockTransport(handler), **kwargs))
    async def no_sleep(_):
        return None
    monkeypatch.setattr('app.services.llm_service.asyncio.sleep', no_sleep)
    assert run()['answer'] == 'Recovered'
    assert len(calls) == 3


def test_invalid_json(monkeypatch):
    real_client = httpx.AsyncClient
    monkeypatch.setattr('app.services.llm_service.httpx.AsyncClient',
                        lambda **kwargs: real_client(transport=httpx.MockTransport(
                            lambda req: httpx.Response(200, text='<html>not JSON</html>')), **kwargs))
    with pytest.raises(LLMServiceError, match='invalid JSON'):
        run()


def test_empty_answer(monkeypatch):
    real_client = httpx.AsyncClient
    monkeypatch.setattr('app.services.llm_service.httpx.AsyncClient',
                        lambda **kwargs: real_client(transport=httpx.MockTransport(
                            lambda req: httpx.Response(200, json={'choices':[{'message':{'content':''}}]})), **kwargs))
    with pytest.raises(LLMServiceError, match='empty'):
        run()

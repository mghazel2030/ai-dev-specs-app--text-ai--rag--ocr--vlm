"""OpenRouter text inference adapter with bounded transient-error recovery.

Author: M. Ghazel
Step-16: AI model availability and provider error handling.

Workflow:
    Validate configuration -> build request -> call provider -> validate answer.
    Retry only transient transport errors, HTTP 429, and HTTP 5xx.
    Never log API keys, request bodies, or upstream HTML response bodies.
"""

import asyncio
import logging
import random

import httpx

from app.core.config import Settings
from app.nlp.prompting import SYSTEM_PROMPT, build_user_prompt

LOGGER = logging.getLogger(__name__)
MAX_ATTEMPTS = 3
RETRYABLE_STATUS = {408, 429, 500, 502, 503, 504}


class LLMServiceError(RuntimeError):
    """A sanitized provider error suitable for returning via the API."""

    def __init__(self, message: str, *, status_code: int | None = None):
        super().__init__(message)
        self.status_code = status_code


def _answer_from_payload(data: object) -> str:
    """Extract a nonempty text answer from an OpenRouter completion."""
    if not isinstance(data, dict):
        raise LLMServiceError('AI provider returned an invalid JSON structure.')
    try:
        content = data['choices'][0]['message']['content']
    except (KeyError, IndexError, TypeError) as exc:
        raise LLMServiceError('AI provider response did not contain an answer.') from exc
    if not isinstance(content, str) or not content.strip():
        raise LLMServiceError('AI provider returned an empty or unsupported answer.')
    return content


async def analyze_text(task: str, prompt: str, settings: Settings) -> dict[str, str]:
    """Analyze text using OpenRouter, retrying transient failures at most twice.

    Args:
        task: Supported AI task name.
        prompt: Text or extracted-document prompt.
        settings: Runtime provider configuration.

    Returns:
        Normalized answer, provider, model and task metadata.

    Raises:
        LLMServiceError: On invalid configuration or exhausted provider errors.

    Notes:
        Each retry may create an additional paid provider request. No retries
        are made for ordinary 4xx errors, malformed JSON, or empty answers.
    """
    if settings.ai_provider.lower() == 'mock':
        raise LLMServiceError('Mock inference is disabled. Configure AI_PROVIDER=openrouter and a real model.')
    if settings.ai_provider.lower() != 'openrouter':
        raise LLMServiceError(f'Unsupported AI_PROVIDER: {settings.ai_provider}')
    if not settings.openrouter_api_key:
        raise LLMServiceError('OPENROUTER_API_KEY is required when AI_PROVIDER=openrouter.')
    if not settings.openrouter_model:
        raise LLMServiceError('OPENROUTER_MODEL must be configured.')

    url = f"{settings.openrouter_base_url.rstrip('/')}/chat/completions"
    headers = {
        'Authorization': f'Bearer {settings.openrouter_api_key}',
        'Content-Type': 'application/json',
        'X-Title': 'AI DevSpecs App',
    }
    payload = {
        'model': settings.openrouter_model,
        'messages': [
            {'role': 'system', 'content': SYSTEM_PROMPT},
            {'role': 'user', 'content': build_user_prompt(task, prompt)},
        ],
    }
    timeout = httpx.Timeout(settings.ai_request_timeout_seconds)

    async with httpx.AsyncClient(timeout=timeout) as client:
        for attempt in range(1, MAX_ATTEMPTS + 1):
            try:
                response = await client.post(url, headers=headers, json=payload)
            except (httpx.TimeoutException, httpx.TransportError) as exc:
                LOGGER.warning('OpenRouter transport failure: type=%s attempt=%s/%s model=%s',
                               type(exc).__name__, attempt, MAX_ATTEMPTS, settings.openrouter_model)
                if attempt == MAX_ATTEMPTS:
                    raise LLMServiceError('AI provider could not be reached after retries.') from exc
            else:
                if response.status_code >= 400:
                    status = response.status_code
                    LOGGER.warning('OpenRouter HTTP failure: status=%s attempt=%s/%s model=%s',
                                   status, attempt, MAX_ATTEMPTS, settings.openrouter_model)
                    if status not in RETRYABLE_STATUS or attempt == MAX_ATTEMPTS:
                        if status == 429:
                            message = 'AI provider rate limit reached. Please try again later.'
                        elif status in (401, 403):
                            message = 'AI provider authentication or authorization failed.'
                        elif status in (400, 404, 422):
                            message = 'AI provider rejected the model or request configuration.'
                        else:
                            message = f'AI provider request failed (HTTP {status}).'
                        raise LLMServiceError(message, status_code=status)
                else:
                    try:
                        data = response.json()
                    except ValueError as exc:
                        raise LLMServiceError('AI provider returned an invalid JSON response.') from exc
                    return {
                        'answer': _answer_from_payload(data),
                        'provider': 'openrouter',
                        'model': settings.openrouter_model,
                        'task': task,
                    }
            if attempt < MAX_ATTEMPTS:
                await asyncio.sleep(min(2 ** (attempt - 1), 4) + random.uniform(0, 0.25))

    raise LLMServiceError('AI provider request failed after retries.')

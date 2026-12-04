"""Real-provider contract: mock inference must be rejected."""
import asyncio
import pytest
from app.core.config import Settings
from app.services.llm_service import analyze_text, LLMServiceError

def test_mock_provider_is_rejected():
    with pytest.raises(LLMServiceError, match='Mock inference is disabled'):
        asyncio.run(analyze_text('summarize','A short technical paragraph.',Settings(ai_provider='mock')))

def test_missing_key_is_rejected():
    with pytest.raises(LLMServiceError, match='OPENROUTER_API_KEY'):
        asyncio.run(analyze_text('question','What is RAG?',Settings(ai_provider='openrouter',openrouter_api_key='')))

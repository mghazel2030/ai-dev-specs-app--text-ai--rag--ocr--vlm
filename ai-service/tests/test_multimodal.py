"""Step-09 provider-independent multimodal contract tests."""
import asyncio
import base64
import pytest
from app.core.config import Settings
from app.multimodal.vlm import VLMError, analyze_visual, validate_image
PNG = base64.b64encode(b'\x89PNG\r\n\x1a\n' + b'test').decode()

def test_image_validation():
    assert validate_image(PNG, 'image/png').startswith(b'\x89PNG')

def test_rejects_invalid_media():
    with pytest.raises(VLMError):
        validate_image(PNG, 'image/jpeg')

def test_mock_never_claims_visual_understanding():
    with pytest.raises(VLMError, match='Mock VLM inference is disabled'):
        asyncio.run(analyze_visual('What is visible?', PNG, 'image/png','sample.png',[],Settings(ai_provider='mock')))

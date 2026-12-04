"""Step-08 deterministic OCR input validation tests (no model download needed)."""
import base64
import pytest
from app.vision.processor import VisionError, analyze_image

def test_invalid_base64():
    """Reject malformed data before loading OCR models."""
    with pytest.raises(VisionError, match='base64'):
        analyze_image('x.png','not valid base64!')

def test_empty_image():
    """Reject empty image data."""
    with pytest.raises(VisionError, match='bytes'):
        analyze_image('x.png',base64.b64encode(b'').decode())

def test_corrupt_image():
    """Reject bytes which are not a decodable image."""
    with pytest.raises(VisionError, match='corrupted'):
        analyze_image('x.png',base64.b64encode(b'not an image').decode())

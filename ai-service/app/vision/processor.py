"""
Updated: 2026-10-08 11:41 PDT
Author: M. Ghazel
Submission: AI DevSpecs App - Capstone Project: Software Development Bootcamp.
Table of contents: ocr_engine(); analyze_image(filename, content_base64)
Step-08 image validation, bounded OpenCV preprocessing, and OCR.

Pipeline: validate encoded image -> decode -> grayscale -> contrast -> OCR ->
normalize line/box evidence. No image bytes or secrets are logged.
"""
import base64
import binascii
from functools import lru_cache

MAX_IMAGE_BYTES = 5_000_000
MAX_PIXELS = 12_000_000

class VisionError(ValueError):
    """Raised when an uploaded image is invalid or cannot be processed."""

@lru_cache(maxsize=1)
def ocr_engine():
    """Lazily load RapidOCR; avoid model startup during ordinary health checks."""
    from rapidocr_onnxruntime import RapidOCR
    return RapidOCR()

def analyze_image(filename: str, content_base64: str) -> dict:
    """Extract text and normalized OCR evidence from one uploaded raster image.

    Args:
        filename: User-supplied source name, returned only as metadata.
        content_base64: Base64 encoded PNG/JPEG/WebP image.
    Returns:
        Image dimensions, OCR text, boxes and mean OCR confidence.
    Raises:
        VisionError: Invalid, oversized, or undecodable image.
    """
    import cv2
    import numpy as np
    try:
        raw = base64.b64decode(content_base64, validate=True)
    except (ValueError, binascii.Error) as exc:
        raise VisionError('Invalid base64 image data.') from exc
    if not raw or len(raw) > MAX_IMAGE_BYTES:
        raise VisionError('Image must contain 1 to 5,000,000 bytes.')
    encoded = np.frombuffer(raw, dtype=np.uint8)
    image = cv2.imdecode(encoded, cv2.IMREAD_COLOR)
    if image is None:
        raise VisionError('Unsupported or corrupted image.')
    height, width = image.shape[:2]
    if height * width > MAX_PIXELS:
        raise VisionError('Image exceeds 12 megapixels.')
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    enhanced = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8, 8)).apply(gray)
    try:
        detected, _ = ocr_engine()(enhanced)
    except Exception as exc:
        raise VisionError('OCR processing failed; inspect AI service logs.') from exc
    items = []
    for entry in detected or []:
        polygon, text, confidence = entry
        if not isinstance(text, str) or not text.strip():
            continue
        items.append({'text': text.strip(), 'confidence': round(float(confidence), 4),
                      'polygon': [[round(float(x), 1), round(float(y), 1)] for x, y in polygon]})
    return {'filename': filename, 'width': width, 'height': height,
            'characters': sum(len(item['text']) for item in items),
            'text': '\n'.join(item['text'] for item in items), 'items': items,
            'meanConfidence': round(sum(x['confidence'] for x in items) / len(items), 4) if items else None,
            'engine': 'rapidocr-onnxruntime', 'preprocessing': 'grayscale-clahe'}

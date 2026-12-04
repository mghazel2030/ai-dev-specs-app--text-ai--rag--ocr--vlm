"""
Updated: 2026-10-08 11:41 PDT
Author: M. Ghazel
Submission: AI DevSpecs App - Capstone Project: Software Development Bootcamp.
Table of contents: _bounded(text); decode_payload(content_base64); extract_document(filename, mime_type, content)
Code and document extraction for AI DevSpecs Step-06.

Purpose:
    Convert supported uploaded artifacts into bounded, normalized text suitable for
    deterministic inspection and optional LLM analysis. This module deliberately
    performs extraction only; semantic retrieval belongs to Step-07 and OCR to Step-08.

Author: M. Ghazel
Updated: 2026-10-07
"""
from __future__ import annotations
import base64, io, json
from dataclasses import dataclass
from pathlib import Path
from docx import Document
from pypdf import PdfReader

TEXT_EXTENSIONS={'.txt','.md','.markdown','.py','.js','.jsx','.ts','.tsx','.json','.yaml','.yml','.html','.css','.csv','.xml','.sql','.sh','.ps1','.java','.c','.cc','.cpp','.h','.hpp','.cs','.go','.rs'}
MAX_EXTRACTED_CHARS=40000

class DocumentExtractionError(ValueError):
    """Raised when an uploaded artifact cannot be safely extracted."""

@dataclass(frozen=True)
class ExtractionResult:
    """Normalized extraction result returned to the API layer."""
    text: str
    file_type: str
    characters: int
    truncated: bool


def _bounded(text:str)->tuple[str,bool]:
    """Normalize NULs/line endings and cap context size for predictable inference."""
    clean=text.replace('\x00','').replace('\r\n','\n').replace('\r','\n').strip()
    truncated=len(clean)>MAX_EXTRACTED_CHARS
    return clean[:MAX_EXTRACTED_CHARS],truncated


def decode_payload(content_base64:str)->bytes:
    """Decode strict Base64 input and raise a domain-specific error on malformed data."""
    try:return base64.b64decode(content_base64,validate=True)
    except Exception as exc: raise DocumentExtractionError('File content is not valid Base64.') from exc


def extract_document(filename:str,mime_type:str,content:bytes)->ExtractionResult:
    """Extract text from supported code/text, PDF, DOCX, or JSON artifacts."""
    suffix=Path(filename).suffix.lower()
    try:
        if suffix=='.pdf' or mime_type=='application/pdf':
            text='\n\n'.join((page.extract_text() or '') for page in PdfReader(io.BytesIO(content)).pages)
            kind='pdf'
        elif suffix=='.docx' or mime_type=='application/vnd.openxmlformats-officedocument.wordprocessingml.document':
            doc=Document(io.BytesIO(content)); text='\n'.join(p.text for p in doc.paragraphs); kind='docx'
        elif suffix=='.json' or mime_type=='application/json':
            parsed=json.loads(content.decode('utf-8-sig')); text=json.dumps(parsed,indent=2,ensure_ascii=False); kind='json'
        elif suffix in TEXT_EXTENSIONS or mime_type.startswith('text/'):
            text=content.decode('utf-8-sig'); kind='code' if suffix in {'.py','.js','.jsx','.ts','.tsx','.java','.c','.cc','.cpp','.h','.hpp','.cs','.go','.rs','.sh','.ps1','.sql'} else 'text'
        else:
            raise DocumentExtractionError(f'Unsupported file type: {suffix or mime_type or "unknown"}.')
    except DocumentExtractionError: raise
    except (UnicodeDecodeError,json.JSONDecodeError,ValueError,KeyError) as exc: raise DocumentExtractionError(f'Could not extract text from {filename}: {exc}') from exc
    bounded,truncated=_bounded(text)
    if not bounded: raise DocumentExtractionError('No extractable text was found in the uploaded artifact.')
    return ExtractionResult(bounded,kind,len(bounded),truncated)

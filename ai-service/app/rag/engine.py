"""
Updated: 2026-10-08 11:41 PDT
Author: M. Ghazel
Submission: AI DevSpecs App - Capstone Project: Software Development Bootcamp.
Table of contents: chunk_text(text); embed(text); retrieve(query, chunks, top_k)
Step-07 bounded, dependency-free semantic retrieval baseline.

The feature-hashing embedding is deterministic and offline; it is NOT a trained
semantic embedding model. Upgrade to a learned embedding provider in later work.
"""
import hashlib
import math
import re
from dataclasses import dataclass

DIMENSIONS = 256
TOKEN = re.compile(r"[a-zA-Z_][a-zA-Z_0-9]*")


def chunk_text(text: str, *, size: int = 900, overlap: int = 120) -> list[dict]:
    """Split text into bounded, overlapping character windows.

    Args:
        text: Extracted UTF-8 source text.
        size: Maximum characters per chunk.
        overlap: Characters shared by adjacent chunks.
    Returns:
        Ordered chunks with character offsets and source text.
    Raises:
        ValueError: If chunk parameters are invalid.
    """
    if size < 100 or overlap < 0 or overlap >= size:
        raise ValueError("Invalid chunk size or overlap")
    if len(text) > 200_000:
        raise ValueError("Document exceeds 200,000 character indexing limit")
    result = []
    start = 0
    while start < len(text):
        end = min(start + size, len(text))
        result.append({"index": len(result), "start": start, "end": end, "text": text[start:end]})
        if end == len(text):
            break
        start = end - overlap
    return result


def embed(text: str) -> list[float]:
    """Generate normalized hashed token-frequency vectors without API keys."""
    values = [0.0] * DIMENSIONS
    for token in TOKEN.findall(text.lower()):
        digest = hashlib.sha256(token.encode("utf8")).digest()
        position = int.from_bytes(digest[:4], "big") % DIMENSIONS
        values[position] += 1.0
    norm = math.sqrt(sum(value * value for value in values))
    return [value / norm for value in values] if norm else values


def retrieve(query: str, chunks: list[dict], top_k: int = 4) -> list[dict]:
    """Rank project-scoped stored chunks by cosine similarity.

    Args:
        query: User question.
        chunks: Trusted, already-authorized chunk records.
        top_k: Maximum number of matches (1..8).
    Returns:
        Ranked matches with score and source metadata.
    """
    if not 1 <= top_k <= 8:
        raise ValueError("top_k must be between 1 and 8")
    vector = embed(query)
    ranked = []
    for chunk in chunks[:500]:
        candidate = chunk.get("embedding", [])
        if len(candidate) != DIMENSIONS:
            continue
        score = sum(a * b for a, b in zip(vector, candidate))
        if score > 0:
            ranked.append({"fileId": chunk["fileId"], "filename": chunk["filename"],
                           "index": chunk["index"], "start": chunk["start"],
                           "end": chunk["end"], "text": chunk["text"],
                           "score": round(score, 5)})
    return sorted(ranked, key=lambda x: (-x["score"], x["filename"], x["index"]))[:top_k]

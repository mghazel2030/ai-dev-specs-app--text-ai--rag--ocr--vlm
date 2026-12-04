"""Offline Step-07 tests: chunk bounds, reproducibility and retrieval."""
from app.rag.engine import chunk_text, embed, retrieve, DIMENSIONS


def test_chunking_overlap_and_limits():
    chunks = chunk_text("a" * 1300, size=400, overlap=50)
    assert chunks[1]["start"] == 350
    assert all(len(c["text"]) <= 400 for c in chunks)


def test_embedding_deterministic_and_normalized():
    assert embed("Python parser") == embed("Python parser")
    assert len(embed("Python parser")) == DIMENSIONS
    assert embed("") == [0.0] * DIMENSIONS


def test_retrieval_has_source_and_score():
    chunks = [{"fileId": "f1", "filename": "readme.md", "index": 0, "start": 0,
               "end": 20, "text": "python parser", "embedding": embed("python parser")},
              {"fileId": "f2", "filename": "other.md", "index": 0, "start": 0,
               "end": 15, "text": "banana fruit", "embedding": embed("banana fruit")}]
    results = retrieve("python parser", chunks)
    assert results[0]["fileId"] == "f1"
    assert results[0]["score"] > 0

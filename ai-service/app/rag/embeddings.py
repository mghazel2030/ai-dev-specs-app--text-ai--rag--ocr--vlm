"""Trained dense embeddings through OpenRouter; fail closed on provider errors.

Author: M. Ghazel | Updated: 2026-10-13
Submission: AI DevSpecs App - Capstone Project: Software Development Bootcamp.
Functions: embed_texts(texts, settings) — validate and encode document/query batches.
"""
import math
import httpx
from app.core.config import Settings

class EmbeddingError(RuntimeError):
    """A real embedding request failed or returned invalid data."""

async def embed_texts(texts: list[str], settings: Settings) -> list[list[float]]:
    """Encode texts using a trained model, with strict dimension and finite-value checks.

    Args:
        texts: Nonempty batch of bounded UTF-8 strings.
        settings: Provider URL, private key, and model identifier.
    Returns:
        Unit-normalized dense vectors in the original input order.
    Raises:
        EmbeddingError: Missing configuration or invalid upstream response.
    Processing:
        1. Validate batch and provider settings.
        2. Request actual model inference from OpenRouter.
        3. Validate every vector and normalize for cosine ranking.
    """
    if not texts or len(texts)>32 or any(not isinstance(t,str) or not t.strip() or len(t)>5000 for t in texts):
        raise EmbeddingError('Embedding batch must contain 1–32 nonempty texts (max 5000 characters each).')
    if settings.ai_provider.lower()!='openrouter' or not settings.openrouter_api_key or not settings.openrouter_embedding_model:
        raise EmbeddingError('Real RAG embeddings require OpenRouter key and embedding model.')
    try:
        async with httpx.AsyncClient(timeout=settings.ai_request_timeout_seconds) as client:
            response=await client.post(f"{settings.openrouter_base_url.rstrip('/')}/embeddings",
                headers={'Authorization':f'Bearer {settings.openrouter_api_key}','Content-Type':'application/json'},
                json={'model':settings.openrouter_embedding_model,'input':texts})
            response.raise_for_status()
            rows=response.json()['data']
        ordered=sorted(rows,key=lambda r:r['index'])
        vectors=[row['embedding'] for row in ordered]
        if len(vectors)!=len(texts) or len({len(v) for v in vectors})!=1 or not 8<=len(vectors[0])<=4096:
            raise ValueError('Invalid embedding dimensions or count')
        result=[]
        for v in vectors:
            if any(not isinstance(x,(float,int)) or not math.isfinite(x) for x in v):raise ValueError('Non-finite embedding value')
            norm=math.sqrt(sum(x*x for x in v))
            if not norm:raise ValueError('Zero-length embedding')
            result.append([float(x/norm) for x in v])
        return result
    except (httpx.HTTPError,KeyError,TypeError,ValueError,IndexError) as exc:
        raise EmbeddingError(f'Embedding provider unavailable or invalid response: {type(exc).__name__}') from exc

"""Trained embedding provider validation without network or fake inference."""
import asyncio
import pytest
from app.core.config import Settings
from app.rag.embeddings import embed_texts, EmbeddingError
from app.api.routes import rank_dense

def test_embedding_requires_provider_key():
    with pytest.raises(EmbeddingError, match='require OpenRouter'):
        asyncio.run(embed_texts(['hello world'],Settings(openrouter_api_key='')))

def test_embedding_rejects_invalid_batch():
    with pytest.raises(EmbeddingError):
        asyncio.run(embed_texts([''] ,Settings()))

def test_rank_dense_uses_cosine_and_source_metadata():
    q=[1.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0]
    c=[{'fileId':'x','filename':'a.md','index':0,'start':0,'end':4,'text':'test','embedding':q},
       {'fileId':'y','filename':'b.md','index':0,'start':0,'end':4,'text':'other','embedding':[0.0,1.0,0.0,0.0,0.0,0.0,0.0,0.0]}]
    assert rank_dense(q,c,4)[0]['fileId']=='x'

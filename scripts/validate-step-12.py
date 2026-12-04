"""Step-12 structural contract validator; Author: M. Ghazel; Updated 2026-10-13."""
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
paths=['ai-service/app/rag/embeddings.py','frontend/src/components/WorkflowGuide.jsx',
       'frontend/src/styles/workflow.css','docs/STEP-12-GUIDE.md',
       'frontend/tests/workflow.test.js','ai-service/tests/test_embeddings.py']
for path in paths:
    assert (ROOT/path).is_file(),f'Missing {path}'
checks={
 'ai-service/app/services/llm_service.py':'Mock inference is disabled',
 'ai-service/app/multimodal/vlm.py':'Mock VLM inference is disabled',
 'ai-service/app/api/routes.py':'embed_texts',
 'frontend/src/pages/DashboardPage.jsx':'WorkflowGuide',
 'frontend/src/components/ApiStatusCard.jsx':'MongoDB database',
 'render.yaml':'OPENROUTER_EMBEDDING_MODEL'
}
for path,needle in checks.items():
    assert needle in (ROOT/path).read_text(encoding='utf-8'),f'Missing {needle} in {path}'
print('STEP-12 STRUCTURE VALIDATION PASSED')

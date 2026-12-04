"""Step-07 release structure and stage-consistency gate."""
from pathlib import Path
root = Path(__file__).resolve().parents[1]
required = ['ai-service/app/rag/engine.py','ai-service/tests/test_rag.py',
 'backend/src/models/rag-chunk.model.js','backend/src/services/rag.service.js',
 'backend/src/routes/rag.routes.js','frontend/src/components/RagWorkspace.jsx',
 'docs/STEP-07-GUIDE.md']
for path in required:
    assert (root / path).is_file(), f'Missing: {path}'
for path in ['frontend/src/pages/DashboardPage.jsx','frontend/src/components/AppHeader.jsx',
             'backend/src/services/system.service.js','.github/workflows/ci.yml']:
    assert 'Step-07' in (root / path).read_text(), f'Stale stage: {path}'
ci = (root / '.github/workflows/ci.yml').read_text()
assert 'python scripts/validate-step-07.py' in ci
print('STEP-07 STRUCTURE VALIDATION PASSED')

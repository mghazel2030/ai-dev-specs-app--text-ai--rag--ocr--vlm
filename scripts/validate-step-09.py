"""Cumulative Step-09 structural and stage consistency gate; run from repo root."""
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
required=[
 'ai-service/app/multimodal/vlm.py','ai-service/tests/test_multimodal.py',
 'backend/src/services/multimodal.service.js','backend/src/controllers/multimodal.controller.js',
 'backend/src/routes/multimodal.routes.js','backend/tests/multimodal.routes.test.js',
 'frontend/src/components/MultimodalWorkspace.jsx','frontend/tests/multimodal.test.js',
 'docs/STEP-09-GUIDE.md','.github/workflows/ci.yml','render.yaml',
]
checks={
 '.github/workflows/ci.yml':['Step-09 Structure Gate','validate-step-09.py'],
 'backend/src/services/system.service.js':['Step-09','0.9.0','multimodal-vlm-analysis'],
 'backend/tests/system.service.test.js':['Step-09','0.9.0'],
 'frontend/src/components/AppHeader.jsx':['Step-09'],
 'frontend/src/pages/DashboardPage.jsx':['MultimodalWorkspace','Step-09'],
 'ai-service/app/api/routes.py':['/multimodal/analyze','Step-09'],
 'ai-service/app/main.py':['Step-09','0.9.0'],
 'backend/src/routes/index.js':['multimodalRoutes'],
 'ai-service/app/core/config.py':['openrouter_vision_model'],
 'render.yaml':['OPENROUTER_VISION_MODEL'],
}
for path in required:
 assert (ROOT/path).is_file(), f'Missing Step-09 file: {path}'
for path,tokens in checks.items():
 content=(ROOT/path).read_text(encoding='utf8')
 for token in tokens:assert token in content, f'{path}: missing {token}'
print('STEP-09 STRUCTURE VALIDATION PASSED')
print(f'Validated {len(required)} paths and {len(checks)} stage-consistency files.')

"""Step-08 cumulative source and stage consistency validator. Run from repository root."""
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
required=['ai-service/app/vision/processor.py','ai-service/tests/test_vision.py',
'backend/src/services/vision.service.js','backend/src/controllers/vision.controller.js',
'backend/src/routes/vision.routes.js','backend/tests/vision.routes.test.js',
'frontend/src/components/VisionWorkspace.jsx','frontend/tests/vision.test.js',
'docs/STEP-08-GUIDE.md','.github/workflows/ci.yml','render.yaml']
for name in required:
    assert (ROOT/name).is_file(), f'Missing Step-08 path: {name}'
checks={
'.github/workflows/ci.yml':['Step-08 Structure Gate','validate-step-08.py'],
'backend/src/services/system.service.js':['Step-08','0.8.0'],
'frontend/src/components/AppHeader.jsx':['Step-08'],
'frontend/src/pages/DashboardPage.jsx':['VisionWorkspace','Step-08'],
'ai-service/app/api/routes.py':['/vision/analyze','Step-08'],
'ai-service/app/main.py':['Step-08'],
'backend/src/routes/index.js':['visionRoutes'],
'backend/tests/system.service.test.js':['Step-08','0.8.0'],
}
for filename,tokens in checks.items():
    body=(ROOT/filename).read_text(encoding='utf8')
    for token in tokens:assert token in body, f'{filename}: missing {token}'
print('STEP-08 STRUCTURE VALIDATION PASSED')
print(f'Validated {len(required)} required paths and {len(checks)} stage-consistency files.')

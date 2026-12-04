"""Validate required Step-10 files and stage markers, without dependencies."""
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
REQUIRED = [
    'ai-service/app/core/observability.py',
    'ai-service/tests/test_observability.py',
    'backend/src/middleware/request-telemetry.js',
    'backend/tests/request-telemetry.test.js',
    'docs/STEP-10-GUIDE.md',
    '.github/workflows/ci.yml',
    'render.yaml',
]
for item in REQUIRED:
    assert (ROOT / item).is_file(), f'Missing Step-10 file: {item}'
MARKERS = {
    'ai-service/app/main.py': 'Step-10',
    'ai-service/app/api/routes.py': 'Step-10',
    'backend/src/services/system.service.js': 'Step-10',
    'frontend/src/components/AppHeader.jsx': 'Step-10',
    'frontend/src/pages/DashboardPage.jsx': 'Step-10',
    '.github/workflows/ci.yml': 'validate-step-10.py',
}
for item, marker in MARKERS.items():
    assert marker in (ROOT / item).read_text(encoding='utf-8'), f'Stale stage marker: {item}'
print('STEP-10 STRUCTURE VALIDATION PASSED')
print(f'Validated {len(REQUIRED)} required files and {len(MARKERS)} stage markers.')

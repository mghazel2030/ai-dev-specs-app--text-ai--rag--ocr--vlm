"""Step-06 structure and stage-consistency gate."""
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
required=['ai-service/app/intelligence/document_parser.py','ai-service/app/intelligence/analysis.py','ai-service/tests/test_document_parser.py','backend/src/controllers/ai.controller.js','backend/src/services/ai.service.js','frontend/src/components/FileManager.jsx','docs/STEP-06-GUIDE.md','.github/workflows/ci.yml','render.yaml','README.md','docs/devlog/DEVLOG.md']
missing=[p for p in required if not (ROOT/p).exists()]
if missing: raise SystemExit('STEP-06 STRUCTURE VALIDATION FAILED: missing '+', '.join(missing))
checks={
'ai-service/app/api/routes.py':['Step-06','/artifacts/analyze'],
'backend/src/services/system.service.js':['Step-06','0.6.0','code-document-intelligence'],
'frontend/src/components/AppHeader.jsx':['Step-06','Code & Document Intelligence'],
'frontend/src/pages/DashboardPage.jsx':['Step-06','Code & Document Intelligence'],
'.github/workflows/ci.yml':['Step-06 Structure Gate','validate-step-06.py','python -m pytest -q'],
'docs/STEP-06-GUIDE.md':['Step-06','Code & Document Intelligence'],
}
errors=[]
for rel,tokens in checks.items():
    text=(ROOT/rel).read_text(encoding='utf-8')
    for token in tokens:
        if token not in text: errors.append(f'{rel}: missing {token!r}')
if errors: raise SystemExit('STEP-06 STAGE-CONSISTENCY VALIDATION FAILED:\n- '+'\n- '.join(errors))
print('STEP-06 STRUCTURE VALIDATION PASSED')
print(f'Validated {len(required)} required Step-06 paths and {len(checks)} stage-consistency files.')

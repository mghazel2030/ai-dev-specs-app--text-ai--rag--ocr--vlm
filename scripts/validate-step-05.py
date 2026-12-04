"""Step-05 repository structure and stage-consistency validator."""
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
REQUIRED=[
"ai-service/app/main.py","ai-service/app/api/routes.py","ai-service/app/core/config.py","ai-service/app/nlp/schemas.py","ai-service/app/nlp/prompting.py","ai-service/app/services/llm_service.py","ai-service/requirements.txt","ai-service/tests/test_llm_service.py","backend/src/routes/ai.routes.js","backend/src/services/ai.service.js","frontend/src/components/AiWorkspace.jsx","docs/STEP-05-GUIDE.md"]
missing=[p for p in REQUIRED if not (ROOT/p).exists()]
if missing: raise SystemExit("STEP-05 STRUCTURE VALIDATION FAILED\nMissing:\n- "+"\n- ".join(missing))
checks={
"backend/src/services/system.service.js":["Step-05","0.5.0","python-ai-gateway"],
"frontend/src/components/AppHeader.jsx":["Step-05"],
"frontend/src/pages/DashboardPage.jsx":["Step-05","Python AI Service"],
".github/workflows/ci.yml":["Step-05 Structure Gate","validate-step-05.py","Python AI Quality Gate"],
"render.yaml":["ai-devspecs-ai","AI_SERVICE_URL"],
}
for path,needles in checks.items():
    text=(ROOT/path).read_text(encoding="utf-8")
    absent=[x for x in needles if x not in text]
    if absent: raise SystemExit(f"STEP-05 CONSISTENCY FAILED: {path} missing {absent}")
print("STEP-05 STRUCTURE VALIDATION PASSED")
print(f"Validated {len(REQUIRED)} required Step-05 paths and {len(checks)} stage-consistency files.")

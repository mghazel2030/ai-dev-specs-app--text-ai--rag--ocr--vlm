"""Step-03 repository structure validator."""
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
REQUIRED=[
"backend/src/config/database.js","backend/src/models/project.model.js",
"backend/src/validators/project.validator.js","backend/src/services/project.service.js",
"backend/src/controllers/project.controller.js","backend/src/routes/project.routes.js",
"frontend/src/components/ProjectManager.jsx","docs/STEP-03-GUIDE.md",
"backend/.env.example","render.yaml",
]
missing=[p for p in REQUIRED if not (ROOT/p).exists()]
if missing:
    raise SystemExit("STEP-03 VALIDATION FAILED\nMissing:\n- "+"\n- ".join(missing))
for secret in ["mongodb+srv://<db_username>"]:
    if secret not in (ROOT/"backend/.env.example").read_text(encoding="utf-8"):
        raise SystemExit("STEP-03 VALIDATION FAILED: expected safe MongoDB placeholder missing.")
print("STEP-03 STRUCTURE VALIDATION PASSED")
print(f"Validated {len(REQUIRED)} required Step-03 paths.")

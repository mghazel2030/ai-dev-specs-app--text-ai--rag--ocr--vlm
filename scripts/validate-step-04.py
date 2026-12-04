from pathlib import Path
root=Path(__file__).resolve().parents[1]
required=["backend/src/models/user.model.js","backend/src/models/file.model.js","backend/src/services/auth.service.js","backend/src/services/file.service.js","backend/src/middleware/authenticate.js","backend/src/routes/auth.routes.js","backend/src/routes/file.routes.js","frontend/src/components/AuthPanel.jsx","frontend/src/components/FileManager.jsx","docs/STEP-04-GUIDE.md"]
missing=[p for p in required if not (root/p).exists()]
if missing: raise SystemExit("STEP-04 VALIDATION FAILED: "+", ".join(missing))
print(f"STEP-04 STRUCTURE VALIDATION PASSED\nValidated {len(required)} required Step-04 paths.")

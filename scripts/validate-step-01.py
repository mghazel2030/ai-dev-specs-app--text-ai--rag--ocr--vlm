from pathlib import Path
import sys
R=Path(__file__).resolve().parents[1]
required=["README.md","frontend/package.json","frontend/index.html","frontend/src/main.jsx","frontend/src/App.jsx","frontend/src/components/AppHeader.jsx","frontend/src/components/Sidebar.jsx","frontend/src/components/FeatureCard.jsx","frontend/src/pages/DashboardPage.jsx","frontend/src/styles/global.css","frontend/src/styles/app.css","frontend/tests/structure.test.js",".github/workflows/ci.yml","render.yaml","docs/STEP-01-GUIDE.md","docs/devlog/DEVLOG.md"]
missing=[x for x in required if not (R/x).exists()]
if missing:
 print("STEP-01 STRUCTURE VALIDATION FAILED");[print("Missing:",x) for x in missing];sys.exit(1)
print("STEP-01 STRUCTURE VALIDATION PASSED");print(f"Validated {len(required)} required Step-01 paths.")

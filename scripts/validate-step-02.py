from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]

required = [
    "README.md",
    "frontend/package.json",
    "frontend/vite.config.js",
    "frontend/src/services/api.js",
    "frontend/src/components/ApiStatusCard.jsx",
    "backend/package.json",
    "backend/src/server.js",
    "backend/src/app.js",
    "backend/src/config/env.js",
    "backend/src/routes/index.js",
    "backend/src/routes/system.routes.js",
    "backend/src/controllers/system.controller.js",
    "backend/src/services/system.service.js",
    "backend/src/middleware/not-found.js",
    "backend/src/middleware/error-handler.js",
    "backend/tests/system.service.test.js",
    ".github/workflows/ci.yml",
    "render.yaml",
    "docs/STEP-02-GUIDE.md",
    "docs/api/README.md",
    "docs/devlog/DEVLOG.md",
]

missing = [item for item in required if not (ROOT / item).exists()]

if missing:
    print("STEP-02 STRUCTURE VALIDATION FAILED")
    for item in missing:
        print(f"Missing: {item}")
    sys.exit(1)

print("STEP-02 STRUCTURE VALIDATION PASSED")
print(f"Validated {len(required)} required Step-02 paths.")

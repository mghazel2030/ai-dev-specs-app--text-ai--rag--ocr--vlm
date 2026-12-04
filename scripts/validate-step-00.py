from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
required = [
    "README.md", ".gitignore", ".env.example", "render.yaml",
    "docker-compose.yml", "frontend", "backend", "ai-service",
    "tests", "docs/devlog/DEVLOG.md", ".github/workflows/ci.yml",
    "step-00-site/index.html",
    "docs/STEP-00-RELEASE-CLOSURE-CHECKLIST.md",
    "docs/DEVELOPMENT-SNAPSHOT-WORKFLOW.md"
]
missing = [p for p in required if not (ROOT / p).exists()]
if missing:
    print("STEP-00 VALIDATION FAILED")
    for p in missing:
        print(f"Missing: {p}")
    sys.exit(1)

html = (ROOT / "step-00-site/index.html").read_text(encoding="utf-8")
if "AI DevSpecs App" not in html or "Step-00" not in html:
    print("STEP-00 VALIDATION FAILED: status page content is incomplete")
    sys.exit(1)

print("STEP-00 VALIDATION PASSED")
print(f"Validated {len(required)} required paths and the deployable status page.")

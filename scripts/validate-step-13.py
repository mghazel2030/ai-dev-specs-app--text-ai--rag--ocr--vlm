"""Step-13 structure and UX smoke checks. Author: M. Ghazel. Updated: 2026-10-14."""
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
required=["frontend/src/assets/ai-devspecs-logo.png","frontend/src/components/WorkflowGuide.jsx","frontend/src/components/AppHeader.jsx","frontend/src/styles/app.css"]
for item in required:
    assert (ROOT/item).is_file(),f"Missing: {item}"
workflow=(ROOT/"frontend/src/components/WorkflowGuide.jsx").read_text()
assert "Setup account, project and upload data" in workflow
assert "Experiment with the tools" in workflow
for file in ["RagWorkspace.jsx","VisionWorkspace.jsx","MultimodalWorkspace.jsx"]:
    assert "success-button" in (ROOT/"frontend/src/components"/file).read_text()
print("Step-13 structural validation: PASS")

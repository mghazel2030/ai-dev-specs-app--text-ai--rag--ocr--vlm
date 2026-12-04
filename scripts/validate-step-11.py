"""Final Step-11 stage consistency and release structure validator.

Functions:
    main() — verify the production source snapshot is internally consistent.
Updated: 2026-10-08 11:41 PDT
Author: M. Ghazel
Submission: AI DevSpecs App - Capstone Project: Software Development Bootcamp.
"""
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
REQUIRED=["frontend/src/components/AppFooter.jsx","frontend/src/components/BackToTop.jsx","frontend/src/components/Sidebar.jsx","frontend/src/pages/DashboardPage.jsx","frontend/tests/release.test.js","backend/src/services/system.service.js","backend/tests/system.service.test.js","ai-service/app/main.py","ai-service/app/api/routes.py","docs/STEP-11-GUIDE.md","README.md","render.yaml",".github/workflows/ci.yml"]
def main():
    """Verify required paths, stage metadata, CI and final UI content.

    Args:
        None.
    Returns:
        None; raises AssertionError for incomplete release.
    Notes:
        Processing flow: check paths -> check metadata -> check navigation -> print result.
    """
    for rel in REQUIRED: assert (ROOT/rel).is_file(),f"Missing required file: {rel}"
    checks={"backend/src/services/system.service.js":["Step-11","1.0.0"],"backend/tests/system.service.test.js":["Step-11","1.0.0"],"ai-service/app/main.py":["Step-11","1.0.0"],"ai-service/app/api/routes.py":["Step-11"],"frontend/src/pages/DashboardPage.jsx":["Step-11","Multimodal VLM Analysis","Computer Vision & OCR"],"frontend/src/components/AppHeader.jsx":["v1.0.0"],".github/workflows/ci.yml":["Step-11 Structure Gate","validate-step-11.py"]}
    for rel,tokens in checks.items():
        content=(ROOT/rel).read_text(encoding="utf-8")
        for token in tokens: assert token in content,f"{rel}: missing {token}"
    assert 'href={`#${id}`}' in (ROOT/'frontend/src/components/Sidebar.jsx').read_text(),"Navigation must be functional"
    print(f"STEP-11 STRUCTURE VALIDATION PASSED: {len(REQUIRED)} paths, {len(checks)} stage checks")
if __name__=="__main__":main()

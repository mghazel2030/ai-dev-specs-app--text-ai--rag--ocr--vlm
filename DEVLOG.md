# AI DevSpecs App — Development Log

**Author:** M. Ghazel  
**Project:** AI DevSpecs App — Software Development Bootcamp Capstone Project  
**Purpose:** High-level log of implemented project development  
**Version:** October 20, 2026

## System design workflow

<img src="./frontend/src/assets/workflow-diagram.png" width="750" align="center" border="3">


## Development milestones

| Step | Feature | Key functionality | Testing and quality | GitHub / Render release evidence |
|---|---|---|---|---|
| 00 | Planning and foundation | Architecture, modules, roadmap and repository skeleton | Unit/CI checks and functional smoke tests applicable | Prior release reported complete; historical PR IDs verified |
| 01 | React frontend | Vite/React shell, responsive components, Vitest | Unit/CI checks and functional smoke tests applicable | Prior release reported complete; historical PR IDs verified |
| 02 | Express REST API | Routes, controllers, services, health and API integration | Unit/CI checks and functional smoke tests applicable | Prior release reported complete; historical PR IDs verified |
| 03 | MongoDB project management | Atlas/Mongoose and CRUD project records | Unit/CI checks and functional smoke tests applicable | Prior release reported complete; historical PR IDs verified |
| 04 | Authentication and GridFS | JWT, user-scoped uploads, persistent files | Unit/CI checks and functional smoke tests applicable | Prior release reported complete; historical PR IDs verified |
| 05 | Python AI and LLM | FastAPI, OpenRouter integration, text tasks | Unit/CI checks and functional smoke tests applicable | Prior release reported complete; historical PR IDs verified |
| 06 | Document and code intelligence | Code/text/PDF/DOCX extraction and AI review | Unit/CI checks and functional smoke tests applicable | Prior release reported complete; historical PR IDs verified |
| 07 | RAG and semantic search | Vector indexing, source search and grounded responses | Unit/CI checks and functional smoke tests applicable | Prior release reported complete; historical PR IDs verified |
| 08 | Computer Vision and OCR | OpenCV/RapidOCR image text extraction | Unit/CI checks and functional smoke tests applicable | Prior release reported complete; historical PR IDs verified |
| 09 | Multimodal VLM | Protected image questions and VLM responses | Unit/CI checks and functional smoke tests applicable | Prior release reported complete; historical PR IDs verified |
| 10 | Quality and observability | Correlation IDs, tests, CI checks and diagnostics | Unit/CI checks and functional smoke tests applicable | Prior release reported complete; historical PR IDs verified |
| 11 | Final production release | Release UI, README, deployment checklist | Unit/CI checks and functional smoke tests applicable | Prior release reported complete; historical PR IDs verified |
| 12 | Real AI models and workflow | Live OpenRouter text/vision/embedding integration | Unit/CI checks and functional smoke tests applicable | Prior release reported complete; historical PR IDs verified |
| 13 | Workflow-first UI and model refinements | Improved onboarding, guidance and model selection | Unit/CI checks and functional smoke tests applicable | Prior release reported complete; historical PR IDs verified |
| 14 | UI and usability improvements | Branding, spacing, simplified OCR and VLM workspaces | Unit/CI checks and functional smoke tests applicable | Prior release reported complete; historical PR IDs verified |
| 15 | Cold-start recovery and final polish | Bounded readiness retries, startup UI, consistency and docs | Unit/CI checks and functional smoke tests applicable | Prior release reported complete; historical PR IDs verified ; Step-15 verification completed |
| 16 | Added a browser-side direct Python health probe, a user-triggered Wake / Check control and fallback link, CORS origin restrictions in FastAPI, early readiness placement, logo replacement, OCR styling, regression contracts and updated user guidance. Preserved all existing AI endpoints and workflows. The direct health probe does not perform inference and does not prevent Render Free spin-down. | Bounded readiness retries, startup UI, consistency and docs | Unit/CI checks and functional smoke tests applicable | Prior release reported complete; historical PR IDs verified ; Step-16 verification completed |
| 17 | Ensured that mages show OCR/VLM navigation shortcuts that preselect the uploaded image in the existing workspaces; inference starts only when the user submits there. The System readiness panel exposes direct Python and Express AI health pages while retaining Step-16 automatic wake/retry behavior. | Bounded readiness retries, startup UI, consistency and docs | Bounded readiness retries, startup UI, consistency and docs | Unit/CI checks and functional smoke tests applicable | Prior release reported complete; historical PR IDs verified ; Step-16 verification completed |
| 18 | Addressed issues related to Render service deployment status, and production smoke-test evidence. N| Bounded readiness retries, startup UI, consistency and docs | Bounded readiness retries, startup UI, consistency and docs | Unit/CI checks and functional smoke tests applicable | Prior release reported complete; historical PR IDs verified ; Step-16 verification completed |


## Challenges and resolutions

| Challenge | Resolution / learning |
|---|---|
| Backend and Python connection failures | Configure `AI_SERVICE_URL` to deployed FastAPI; inspect both service logs |
| Render Free idle spin-down | Step-15 bounded automatic health retries and user-facing startup feedback |
| Provider HTTP 429 | Explicit rate-limit handling; do not blindly retry inference |
| RAG file-size and embeddings | Use supported small UTF-8 files; reindex after changing embedding model |
| Frontend CI tests after UI removal | Update assertions to match intentionally removed Step-14 actions |
| Inconsistent UI version labels | Align Step-15 header, section and footer labels to 1.1.0 |

## Development and release process

| Phase | Practice |
|---|---|
| Feature implementation | Create feature branch from `develop`, copy updated source, retain secrets |
| Local quality | React Vitest/build; Express tests; Python pytest; smoke tests |
| PR #1 | `feature/step-15-reliability-polish` → `develop` after CI |
| PR #2 | `develop` → `main` after CI |
| Production | Existing three Render services; check health and actual AI workflows |
| Closure | Record PR URLs, commit SHAs, CI runs, Render deployment and results |


## 2026-10-20 — Step-18 / feature/step-17-additional-improvements-02

**Objective:** Final documentation, consistent RAG action names, file eligibility, actionable validation, and user guidance.

**Baseline:** User-provided Step-17 improvement-01 project ZIP. The earlier feature branch was already committed and deleted by the user; do not recreate or merge it.

**Implementation:** Renamed “Analyze for RAG” and “Index file” to “Index for RAG”; preserved distinct “Review document”; restricted the RAG selector to eligible UTF-8 text/code <=200,000 bytes; synchronized file lists after uploads/deletes; added HTTP 413/415/422 for known RAG validation errors; added frontend/backend regression tests; updated dashboard instructions and README.

**Scope control:** No changes to model inference, embeddings algorithms, OCR, VLM, MongoDB schema, authentication or Render service topology. No PDF/DOCX indexing introduced.

**Verification required before merge:** frontend tests and production build; backend tests; Python pytest; GitHub Actions; Render deployment; TXT indexing, search/answer, PDF review, image OCR/VLM and health checks. Record real results and PR URLs here after execution.

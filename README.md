# AI DevSpecs App — Multimodal Software Development Assistant

**Version:** 1.2.0   
**Author:** M. Ghazel  
**Updated:** December 4, 2026 (documentation revision)  
**Project:** Software Development Bootcamp Capstone Project

<p align="center"><img src="./frontend/src/assets/ai-devspecs-logo.png" width="360" alt="AI DevSpecs App logo"></p>

**Live application:** [AI DevSpecs App](https://ai-devspecs-app.onrender.com) · **Source:** [GitHub repository](https://github.com/mghazel2030/mghazel--capstone-project--ai-dev-specs-app)

## Table of contents

- [Project motivation and problem definition](#project-motivation-and-problem-definition)
- [Proposed solution, objective and scope](#proposed-solution-objective-and-scope)
- [High-level system architecture and design](#high-level-system-architecture-and-design)
- [Architecture and technology](#architecture-and-technology)
- [User-facing features](#user-facing-features)
- [Implementation and processing pipelines](#implementation-and-processing-pipelines)
- [Development roadmap](#development-roadmap)
- [AI models and restrictions](#ai-models-and-restrictions)
- [Development methodology and CI/CD](#development-methodology-and-cicd)
- [Local installation](#local-installation)
- [Render production deployment and cold starts](#render-production-deployment-and-cold-starts)
- [Production deployment procedure](#production-deployment-procedure)
- [Demonstration and acceptance verification](#demonstration-and-acceptance-verification)
- [Troubleshooting](#troubleshooting)
- [Security, limitations, and verification](#security-limitations-and-verification)
- [References](#references)
- [Reflections and lessons learned](#reflections-and-lessons-learned)
- [Future improvements](#future-improvements)
- [Acknowledgements](#acknowledgements)
- [Author and attribution](#author-and-attribution)

## Project motivation and problem definition

Software development engineers routinely work with information distributed across source repositories, runtime logs, requirements documents, architecture diagrams and screenshots. Extracting the relevant facts manually requires switching tools, reading lengthy artifacts and reconstructing context. The problem is not simply generating text: it is making heterogeneous engineering information accessible, searchable and useful within a coherent workflow.

<p align="center"><img src="./frontend/src/assets/figure-01.jpeg" width="1000" alt="Engineering information processing challenges"></p>

*Figure 1 — Motivation: four categories of engineering information that require different processing strategies.*

| Information category | Representative inputs | Engineering challenge | Proposed processing |
|---|---|---|---|
| Raw and unstructured text | Error messages, stack traces, runtime logs, Git history, API notes | Identify relevant details and explain technical issues | Text AI and code/document review |
| Internal engineering documents | PRDs, coding standards, ADRs, test plans, runbooks | Locate requirements and reuse organizational knowledge | Document review; RAG for supported text representations |
| Text embedded in diagrams | Workflow diagrams, ER schemas, annotated wireframes | Recover labels that cannot be searched as ordinary text | OCR |
| Visual images | Dashboard screenshots, bug captures, whiteboards, hardware photos | Interpret visual relationships and context | Vision-language model (VLM) |

The goal is to reduce repetitive information-processing effort and support engineering decisions, not to replace professional judgment. The project does not automatically connect to Git repositories, monitor logs or ingest all organizational knowledge; users provide the relevant inputs.

## Proposed solution, objective and scope

AI DevSpecs App is an integrated full-stack software development assistant that combines authenticated project metadata, persistent file storage and specialized AI workspaces. Its objective is to extract actionable engineering insights from code, documents and images using pretrained models and a reusable software framework.

<p align="center"><img src="./frontend/src/assets/figure-02.jpeg" width="1000" alt="Integrated full-stack AI engineering toolbox"></p>

*Figure 2 — Proposed solution: a unified engineering toolbox integrating project management, Text AI, RAG, OCR and VLM.*

| Capability | Objective | Example application |
|---|---|---|
| Project management | Organize project metadata and account-owned files | Record the status and tags of an inspection software project |
| Text AI | Explain technical concepts and analyze supplied text/code | Explain an exception or suggest debugging approaches |
| Document review | Extract readable document content and request an AI review | Summarize design specifications and identify potential risks |
| RAG | Retrieve relevant indexed excerpts and generate evidence-grounded answers | Identify deliverables described in a requirements text file |
| OCR | Recover visible text from images | Extract component labels from an architecture diagram |
| VLM | Interpret visual content in response to a question | Describe relationships in a system diagram or screenshot |

RAG can reduce unsupported generation by providing source evidence, but it does not eliminate hallucinations (the wording in Figure 2 is aspirational). OCR results and VLM interpretations also require human verification. PDF/DOCX review is supported for readable content; direct PDF/DOCX RAG indexing and scanned PDF OCR are outside the current release.

### Core contribution

The principal contribution is the **developed software framework and its AI integration layer**, not the training or development of foundation models. Authentication, REST APIs, storage, indexing/retrieval orchestration, user interfaces, response presentation, testing and deployment are application engineering contributions. Language, embedding, vision-language and OCR models are integrated pretrained components.

## High-level system architecture and design

<p align="center"><img src="./frontend/src/assets/figure-03.jpeg" width="1000" alt="Dual-framework architecture and integration layer"></p>

*Figure 3 — Developed web software framework, REST integration boundary and AI model integration framework.*

### 3.1 Developed web-based software framework

The React/Vite frontend presents the engineering workspaces. The Node.js/Express REST API acts as the application gateway, coordinating authentication, authorization, project CRUD, file access and AI requests. MongoDB Atlas provides persistent data storage; GridFS stores uploaded file content. Mongoose supports data management. Project metadata and uploaded files are account-scoped; creating a project does not automatically bind files or AI conversations to that project.

### 3.2 Core integration interface

The Express gateway communicates with the Python/FastAPI microservice over REST. This separates web application responsibilities from AI processing. JSON responses carry results and status information back to the UI. Model/provider configuration can be changed independently of the frontend where compatible, but changes still require API compatibility testing, inference verification and, for embedding changes, reindexing.

### 3.3 AI model integration framework

FastAPI coordinates document extraction, RAG embeddings and retrieval, text generation, local OCR and vision-language inference. OpenRouter provides access to external pretrained language, embedding and vision models; OpenCV and RapidOCR/ONNX provide local image processing and OCR. The storage and AI components cooperate through the application workflow rather than requiring the browser to access the database or provider credentials directly.

### 3.4 End-to-end system workflow

```mermaid
flowchart LR
    U[User browser] --> F[React / Vite]
    F <--> B[Express REST API]
    B <--> D[(MongoDB Atlas / GridFS)]
    B <--> A[Python / FastAPI]
    A --> E[Code and document extraction]
    A --> R[RAG embeddings and retrieval]
    A --> T[Text AI and VLM]
    A --> O[OpenCV / RapidOCR / ONNX]
    R <--> P[OpenRouter]
    T <--> P
```

The normal workflow is to establish readiness, authenticate, upload an input if needed, select the appropriate workspace, execute processing and review the result. Health checks are separate from inference requests.

### 3.5 Design principles

- **Modularity and separation of concerns:** UI, gateway, persistence and AI processing have distinct responsibilities.
- **Secure API boundaries:** JWT authentication and owner-scoped access protect application records and files; secrets remain server-side.
- **Extensibility:** compatible pretrained models can be substituted through configuration and integration changes.
- **Testability:** each service has its own quality checks; integration and deployment require additional smoke tests.
- **Incremental delivery:** implement, test, integrate and deploy features in controlled steps.

## Architecture and technology

| Module | Technology | Responsibility |
|---|---|---|
| Web UI | React, Vite, CSS | Accessible workflows, file selection, startup state |
| API gateway | Node.js, Express | REST, JWT authentication, ownership checks, health |
| Data | MongoDB Atlas, GridFS, Mongoose | Users, projects, uploaded files, RAG chunks |
| AI processing | Python, FastAPI | Text, extraction, embeddings, retrieval, OCR, VLM |
| Model providers | OpenRouter | External text, embedding and vision models |
| Local OCR | OpenCV, RapidOCR/ONNX | OCR inference without an external OCR API |
| Delivery | GitHub Actions, Render | CI quality gates and three-service deployment |

## User-facing features

| Tool | Input | Output | Notes |
|---|---|---|---|
| Account | Email/password | Authenticated session | JWT; account-specific data |
| Projects | Name/status/tags | Persistent project record | Files are not automatically attached to project records |
| Files | Text/code/document/image | GridFS storage and file analysis | Supported file and size restrictions apply |
| Text AI | Question/prompt | Provider-generated response | Not automatically grounded in uploaded files |
| RAG | Indexed UTF-8 text/code + question | Source matches and grounded answer | Index size limit applies; citations require review |
| OCR | PNG/JPEG/WebP | Recognized text and confidence | RapidOCR; scanned PDFs not supported |
| VLM | Image + question | Image-grounded response | No RAG-context UI option |
| Readiness | Public health requests | Status and automatic cold-start recovery | Does not prevent Free-tier sleeping |

## Implementation and processing pipelines

### Account, projects and secure files

1. Register or sign in to establish an authenticated JWT session.
2. Create or edit project metadata (name, description, status and tags).
3. Upload supported files through the gateway; persistent content is stored in GridFS.
4. Select an account-owned file in the appropriate workspace. Authorization must be enforced by the backend, not merely by hiding UI buttons.

### Text AI and document review

Text AI accepts a standalone engineering prompt. The gateway forwards the task to FastAPI, which invokes the configured language model and returns its response. Uploaded files are not automatically included. Document review instead extracts readable content from a selected file and requests an AI review of its purpose, structure, risks and improvements. Reviewing a document does not create a RAG index.

### RAG: indexing, retrieval and generation

1. Select an eligible UTF-8 text or source-code file (maximum 200 KB per file).
2. Index the file: split its text into chunks, obtain embeddings and persist searchable chunk records.
3. Enter a question; semantic retrieval compares the query representation with indexed chunk representations using vector similarity.
4. **Search sources** returns relevant excerpts without generating a new answer.
5. **Answer with sources** supplies retrieved evidence to the language model and presents the generated answer alongside source excerpts/citations.

Conceptually, embedding-based retrieval ranks passages by semantic relevance rather than exact keyword matching alone. Retrieval quality depends on chunking, embedding compatibility and the relevance of the indexed content. The user must inspect the cited passages before relying on the generated answer.

### File actions and supported formats

| Action | Location | Meaning |
|---|---|---|
| Index for RAG (previously Analyze for RAG) | Secure Project Files | Prepare an eligible file for semantic retrieval |
| Index file / Index for RAG | RAG workspace | Same indexing purpose for the selected eligible file |
| Review document | Secure Project Files | Extract readable content and generate an AI review; does not index |
| Search sources | RAG workspace | Retrieve indexed excerpts |
| Answer with sources | RAG workspace | Generate a response grounded in retrieved excerpts |
| OCR / VLM | Secure Project Files | Open the corresponding workspace and preselect the image; inference is explicitly triggered there |

| File type | RAG indexing | Document review | OCR / VLM |
|---|---|---|---|
| Supported UTF-8 text/code (TXT, MD, PY, JS, JSX, TS, TSX, JSON, CSS, HTML, CSV) | Yes, up to 200 KB | Yes, subject to review limits | No |
| Text-based PDF / DOCX | No | Yes, subject to extraction/review limits | No |
| PNG / JPEG / WebP | No | No | Yes |
| Scanned PDF | No | No reliable text extraction | Not supported directly |

For PDF-based RAG, manually extract authorized readable text into a UTF-8 TXT file within the indexing limit and upload that file. Do not simply rename a PDF extension. Indexing and review are separate operations; both buttons are appropriate only when both capabilities are supported.

### Computer vision and OCR

Select a stored image, then trigger **Extract text (OCR)**. The Python service uses OpenCV image processing and RapidOCR/ONNX pretrained inference to recognize text and return text regions and confidence information. Review recognition errors, especially for small labels, low contrast or complex layouts. OCR runs locally within the AI service rather than through OpenRouter.

### Multimodal vision-language analysis

Select a stored image, enter a visual question and trigger **Analyze image with VLM**. The AI service submits the image and question to the configured vision-capable provider and returns a natural-language interpretation. Unlike OCR, VLM addresses visual meaning and relationships; it is not a guaranteed transcription or formal architecture verification tool.

## Development roadmap

| Step | Feature name | Implemented feature / high-level description | Status |
|---|---|---|---|
| 00 | Planning and foundation | Architecture, modules, roadmap and repository skeleton | Implemented |
| 01 | React frontend | Vite/React shell, responsive components, Vitest | Implemented |
| 02 | Express REST API | Routes, controllers, services, health and API integration | Implemented |
| 03 | MongoDB project management | Atlas/Mongoose and CRUD project records | Implemented |
| 04 | Authentication and GridFS | JWT, user-scoped uploads, persistent files | Implemented |
| 05 | Python AI and LLM | FastAPI, OpenRouter integration, text tasks | Implemented |
| 06 | Document and code intelligence | Code/text/PDF/DOCX extraction and AI review | Implemented |
| 07 | RAG and semantic search | Vector indexing, source search and grounded responses | Implemented |
| 08 | Computer Vision and OCR | OpenCV/RapidOCR image text extraction | Implemented |
| 09 | Multimodal VLM | Protected image questions and VLM responses | Implemented |
| 10 | Quality and observability | Correlation IDs, tests, CI checks and diagnostics | Implemented |
| 11 | Final production release | Release UI, README, deployment checklist | Implemented |
| 12 | Real AI models and workflow | Live OpenRouter text/vision/embedding integration | Implemented |
| 13 | Workflow-first UI and model refinements | Improved onboarding, guidance and model selection | Implemented |
| 14 | UI and usability improvements | Branding, spacing, simplified OCR and VLM workspaces | Implemented |
| 15 | Cold-start recovery and final polish | Bounded readiness retries, startup UI, consistency and docs | Implemented |
| 16 | Added a browser-side direct Python health probe, a user-triggered Wake / Check control and fallback link. | Bounded readiness retries, startup UI, consistency and docs | Implemented |
| 17 | Fixed issues related to Render | Bounded readiness retries, startup UI, consistency and docs | Implemented |
| 18 | Fixed issues related to Render service deployment status | Bounded readiness retries, startup UI, consistency and docs | Implemented. |


## AI models and restrictions

| Function | Provider / model | Notes |
|---|---|---|
| Text AI | OpenRouter `nvidia/nemotron-3-ultra-550b-a55b:free` | Free-tier rate limits and provider availability vary |
| Image VLM | OpenRouter `nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` | Image capability and quotas must be verified live |
| RAG embeddings | OpenRouter `nvidia/nemotron-3-embed-1b-v1:free` (confirm exact configured ID in Python environment) | Reindex if embedding model changes |
| OCR | RapidOCR pretrained ONNX | Runs inside FastAPI, no model training |

Provider model identifiers and prices are configuration-dependent; verify availability and quotas before demonstration. External requests transmit selected content to the provider. Never send secrets or unauthorized sensitive data.

## Development methodology and CI/CD

The roadmap above follows an incremental feature-based approach: establish the application skeleton, integrate persistence and authentication, introduce AI processing, add modality-specific workspaces, then improve quality, usability and deployment resilience.

```mermaid
flowchart LR
    A[Feature branch] --> B[Local tests]
    B --> C[PR to develop]
    C --> D[CI quality gates]
    D --> E[Merge develop]
    E --> F[PR to main]
    F --> G[CI and merge]
    G --> H[Render deployment]
    H --> I[Production smoke tests]
```

| Quality gate | Purpose |
|---|---|
| Frontend | Vitest and frontend build verification |
| Backend | Node test suite for API/application behavior |
| Python AI | pytest for AI service behavior |
| Structure | Repository structure validation; historical deleted guides should not be required |

Review the actual GitHub Actions workflow for authoritative commands and requirements. A passing CI run does not guarantee external model availability or production readiness. Verify the deployed commit and execute authorized end-to-end smoke tests after release.

## Local installation

Requirements: Node.js 22+, Python 3.12, MongoDB Atlas and OpenRouter credentials.

1. Preserve your existing `backend/.env`, `ai-service/.env`, and `frontend/.env`; never overwrite them from the ZIP.
2. For new local setups, copy `.env.example` files and configure `MONGODB_URI`, `JWT_SECRET`, `CLIENT_ORIGIN`, `AI_SERVICE_URL`, `VITE_API_BASE_URL`, `AI_PROVIDER`, `OPENROUTER_API_KEY`, and configured model names.
3. Start Python: `cd ai-service; python -m pip install -r requirements.txt; python -m uvicorn app.main:app --reload --port 8000`.
4. Start Express in another terminal: `cd backend; npm ci; npm run dev`.
5. Start React in another terminal: `cd frontend; npm ci; npm run dev`.
6. Test: `cd frontend; npm test; npm run build`; `cd backend; npm test`; `cd ai-service; python -m pytest -q` (run each in its own directory).

## Render production deployment and cold starts

The AI DevSpecs App v1.2.0 is deployed on Render using three
independent services. Together, they provide the React frontend,
Node.js/Express backend, and Python/FastAPI AI processing engine.

### Deployed Render Services

| # | Service Name | Type | Role | Purpose / Description | Production Link / Verification | Additional Notes |
|---|---|---|---|---|---|---|
| 1 | `ai-devspecs-app` | Render Static Site — React/Vite | Frontend / Browser UI | User-facing application providing authentication, project management, Text AI, RAG, OCR, VLM, and system diagnostics. | [Open Frontend](https://ai-devspecs-app.onrender.com) | Communicates with the Express backend using `VITE_API_BASE_URL`. |
| 2 | `ai-devspecs-api` | Render Web Service — Node.js/Express | Backend / REST API / AI Gateway | Handles JWT authentication, authorization, project and file management, MongoDB Atlas/GridFS integration, and communication with the Python AI service. | [Backend Health](https://ai-devspecs-api.onrender.com/api/v1/system/health) | Uses `MONGODB_URI`, `JWT_SECRET`, `CLIENT_ORIGIN`, and `AI_SERVICE_URL`. Also provides the AI gateway health endpoint `/api/v1/ai/health`. |
| 3 | `ai-devspecs-ai` | Render Web Service — Python/FastAPI | AI Processing Engine | Provides text and document analysis, code extraction, RAG, embeddings, OCR, and multimodal vision-language inference (VLM). | [Python AI Health](https://ai-devspecs-ai.onrender.com/api/v1/health) | Integrates with OpenRouter AI models and OpenCV/RapidOCR. Free instances may spin down during inactivity and require a cold start. |

### Deployment variables

| Render service | Variable | Example value |
|---|---|---|
| React static site | `VITE_API_BASE_URL` | `https://ai-devspecs-api.onrender.com` |
| React static site | `VITE_AI_HEALTH_URL` | `https://ai-devspecs-ai.onrender.com/api/v1/health` |
| Express API | `AI_SERVICE_URL` | `https://ai-devspecs-ai.onrender.com` |
| Express API | `CLIENT_ORIGIN` | `https://ai-devspecs-app.onrender.com` |
| Express API | `MONGODB_URI`, `JWT_SECRET` | Private server-side values |
| Python AI | `OPENROUTER_API_KEY`, `AI_PROVIDER`, model settings | Private key and configured provider/model IDs |
| Python AI | `CLIENT_ORIGIN` | `https://ai-devspecs-app.onrender.com` |

* All `VITE_*` variables are publicly embedded in the frontend bundle. 
* Never put secrets in them. Keep the existing backend and OpenRouter credentials unchanged. 


### Render Free Web Services Notes

| Component / Mechanism | Action / Constraint | Parameter / Value | Exception / Handling |
| :--- | :--- | :--- | :--- |
| **Render Free Web Services** | Spin down automatically after idle time. | N/A | Cannot guarantee a successful wake-up. |
| **Step-15 Readiness Check** | Automatically checks readiness. | Every **7 seconds** for up to **150 seconds**. | Does **not** send repeated inference requests; does **not** keep Free services permanently awake. |
| **Text AI Workspace** | Refreshes its health badge. | Separately / Independently | Consult Render logs if the service stays unavailable. |
| **Express Health Proxy** | Allows a startup timeout window for Python initialization. | Up to **120 seconds**. | Use the **Check again** button after a bounded timeout. |
| **Backend Environment** | `AI_SERVICE_URL` must point to the actual Python service. | Direct production URL. | **Never** use loopback address `127.0.0.1` in Render. |
| **Frontend Environment** | `VITE_API_BASE_URL` must point to Express gateway. | Direct production URL. | Do **not** recreate services or databases to resolve infrastructure timeouts. |

### First-time user guide — objective, input, output and example

| Section | Objective | Input | Expected output | Example |
|---|---|---|---|---|
| System Startup | Establish service connectivity before work | Click **Wake / Check Python AI Service** if needed | Backend, database and Python readiness indicators | After idle time, wake Python and wait for `Available` |
| Account | Access private workspaces | Email and password | Authenticated session | Sign in with your registered test account |
| Projects | Store project metadata | Name, description, status, tags | Persistent project record | `Inspection Assistant`, `Active` |
| Secure Files | Store analysis inputs | Supported text/code/PDF/DOCX or PNG/JPEG/WebP | Private uploaded file | Upload `sample-design.txt` |
| Text AI | Ask standalone engineering questions | Prompt text | Provider-generated response | `Explain the purpose of a REST API gateway.` |
| RAG | Search uploaded source text and answer with evidence | Indexed small UTF-8 text/code file, question | Relevant passages or source-grounded answer | `Which function validates uploads?` |
| OCR | Recognize visible text in an image | Uploaded PNG/JPEG/WebP | Recognized text and confidence | Upload a clear screenshot containing a heading |
| Multimodal VLM | Interpret image contents | Uploaded image and visual question | Image-grounded response | `Describe the components shown in this diagram.` |

**Recommended workflow:** 

| Step | Action | Details / Verification |
| :--- | :--- | :--- |
| **1** | Open the app | Launch the application interface. |
| **2** | Verify service readiness | Check the top status indicator; wake Python if it is necessary. |
| **3** | Sign in | Authenticate your user credentials to log in. |
| **4** | Prepare assets | Create a project or upload supported files based on requirements. |
| **5** | Select processing engine | Choose **Text AI**, **RAG**, **OCR**, or **VLM** depending on the input. |
| **6** | Verify generated results | Review output accuracy.  |


## Production deployment procedure

1. Configure MongoDB Atlas access and database credentials; use an authorized database user and appropriate network access settings.
2. Configure the Python Render web service with the `ai-service` root, dependency installation and FastAPI startup. A typical start command is `python -m uvicorn app.main:app --host 0.0.0.0 --port $PORT`; verify the actual service settings.
3. Configure OpenRouter credentials and model IDs on the Python service. Confirm its public health endpoint responds.
4. Configure the Express Render web service with the `backend` root, its package-defined start command, MongoDB URI, JWT secret, frontend origin and deployed Python URL. Verify system health and AI proxy health.
5. Configure the React static site with the `frontend` root, `npm ci && npm run build` and Vite output directory `dist` (confirm actual settings). Set the public API and Python health URLs before building.
6. Promote the reviewed feature through `develop` and `main`, confirm CI and deploy the intended commit using the configured Render branch/auto-deploy settings.
7. Open the live frontend and run the smoke tests below. Do not expose secrets in logs, screenshots or frontend variables.

These are deployment instructions based on the documented architecture, not a live audit of the Render dashboard.

## Demonstration and acceptance verification

The capstone presentation (pages 12–23) illustrates the complete user journey. Use a private test account and non-sensitive sample inputs.

| Step | Action | Acceptance criterion |
|---|---|---|
| 1 | Open the deployed app | UI loads |
| 2 | Check readiness; wake services if needed | Backend, database and Python service available |
| 3 | Register/sign in | Authenticated session established |
| 4 | Create project metadata | Record persists and can be retrieved |
| 5 | Upload TXT, PNG and JPEG samples | Files appear with appropriate actions |
| 6 | Review readable document | AI review returned independently of RAG |
| 7 | Ask Text AI a software-development question | Relevant generated response |
| 8 | Index small TXT; search sources; answer with sources | Chunk count, relevant excerpts and cited answer |
| 9 | Run OCR on PNG diagram | Recognized labels and confidence information |
| 10 | Ask VLM to describe JPEG | Relevant visual interpretation |
| 11 | Check unsupported RAG formats and size restrictions | Ineligible inputs are not treated as successful indexes |

Suggested sample names from the presentation: `01-RAG-Functionality--Sample-Test-Document-01.txt`, `02-OCR-Functionality--Sample-Test-Document-01.png`, and `03-VLM-Functionality--Sample-Test-Document-01.jpg`. The image extensions follow page 13 and the OCR/VLM workspaces rather than the inconsistent PDF extensions on page 18. These sample files are not bundled with this README.

## Troubleshooting

| Symptom | Likely cause | Action |
|---|---|---|
| Python AI needs attention after idle | Free-tier cold start | Wait for automatic recovery; check Python health and Render Events |
| Readiness times out | Service not ready after 150 seconds | Inspect Python logs and backend timeout; retry manually |
| `ECONNREFUSED 127.0.0.1:8000` | Incorrect backend `AI_SERVICE_URL` | Use deployed Python service URL |
| `MONGODB_URI` missing | Local environment not loaded | Verify `backend/.env` and startup configuration |
| `ModuleNotFoundError: app` | Incorrect working directory | Run pytest from `ai-service/` |
| HTTP 429 | Provider rate limit | Wait or use approved alternative; avoid automatic inference retries |
| RAG indexing limit | Uploaded file too large | Use smaller UTF-8 text/code file |
| CI failure | Tests or build fail | Inspect failing job, fix on feature branch, push |
| Provider marked configured | Health is not live inference | Submit explicit authorized test request |

## Security, limitations, and verification

- Owner-scoped project/file access; do not expose credentials in Git.
- Project records are metadata, not a persistent AI conversation/session binding.
- OCR-to-RAG indexing and VLM RAG-context UI actions were removed in Step-14; backend legacy endpoints may remain for compatibility.
- Free services can sleep; automatic readiness recovery is best-effort, not an SLA.
- Confirm PR #1, PR #2, CI, and deployed behavior before declaring the final release verified.

## References

- [Render documentation](https://render.com/docs/free)
- [React](https://react.dev/)
- [FastAPI](https://fastapi.tiangolo.com/)
- [MongoDB Atlas](https://www.mongodb.com/atlas)
- [OpenRouter](https://openrouter.ai/)
- Capstone presentation: *Capstone-Project--AI-DevSpects-App.pdf*, October 20, 2026 (source for motivation, architecture, models and demonstration; pages 3–9 and 12–23).

## Reflections and lessons learned

| Bootcamp area | Skills applied or developed | Key lessons |
|---|---|---|
| Software development | React, Node, REST, databases, Git, automated testing and CI/CD | Modular architecture and incremental delivery reduce integration risk |
| AI development | NLP, transformers, embeddings, RAG, computer vision, OCR and multimodal inference | Model integration requires input validation, compatibility checks, output verification and reliability-aware UX |
| Career development | Technical communication, portfolio development, interview preparation and presentation | Document architectural decisions, limitations and demonstrable outcomes clearly |

The project demonstrates that AI-enabled software requires more than a model endpoint: data management, authorization, service orchestration, failure handling, user guidance and repeatable deployment are essential engineering concerns.

## Future improvements

Paid always-on backend/AI hosting, live provider inference probes (with quota controls), request tracing dashboards, accessibility audits, saved analysis sessions, and automated end-to-end browser tests.

Additional opportunities include direct PDF/DOCX RAG ingestion with extraction-aware limits, scanned-document OCR, stronger retrieval evaluation and citation validation. These are proposed extensions, not implemented features.

## Acknowledgements

Thank you to the bootcamp instructors for technical guidance and mentorship, program staff for organizational support, classmates for collaboration and feedback, and the program community for continued professional development.

## Author and attribution

**Author:** M. Ghazel  
**Project:** Software Development Bootcamp Capstone Project  
**Version:** 1.2.0  
**Scope:** Application source and project documentation are provided for portfolio and educational use.  
**Licenses:** Review third-party package licenses before redistribution.

- [Digital Professional Portfolio](https://mghazel2030.github.io/mghazel-digital-professional-portfolio-2026/index.html)
- [GitHub](https://github.com/mghazel2030)
- [LinkedIn](https://www.linkedin.com/in/mohsen-ghazel-235442125/)

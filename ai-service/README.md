# AI DevSpecs Python AI Service — Step-06

FastAPI microservice dedicated to AI/NLP inference. Node/Express remains the principal application backend; it authenticates the user and proxies approved requests to this service.

## Local setup

```powershell
cd ai-service
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
copy .env.example .env
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Default `AI_PROVIDER=mock` verifies the architecture without an external API key. To use OpenRouter, set `AI_PROVIDER=openrouter`, `OPENROUTER_API_KEY`, and optionally `OPENROUTER_MODEL` in `.env`.

Endpoints: `GET /`, `GET /api/v1/health`, `POST /api/v1/analyze`, interactive docs at `/docs`.


## Step-06 artifact intelligence
`POST /api/v1/artifacts/analyze` accepts a Base64 artifact envelope, extracts supported text, computes deterministic structure metadata, and sends bounded grounded context to the configured provider. PDF support is text extraction only; OCR is Step-08.

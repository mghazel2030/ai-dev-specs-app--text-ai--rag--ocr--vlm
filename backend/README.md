# AI DevSpecs Backend — Step-02

## Objective

Step-02 activates the Node.js/Express backend and establishes the versioned
REST API architecture used by later database, authentication, upload, and AI
integration steps.

## Architecture

`server.js` → `app.js` → `/api/v1` router → system routes → controllers → services

Cross-cutting middleware provides CORS, JSON parsing, JSON 404 responses, and
a final error boundary.

## Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | API landing/status response |
| GET | `/api/v1/system/health` | Health check used by frontend/Render |
| GET | `/api/v1/system/info` | Public API metadata |

## Commands

```bash
npm install
npm run dev
npm run test
npm start
```

Default local URL: `http://localhost:3001`

## Environment

- `PORT` — backend HTTP port; defaults to `3001`.
- `CLIENT_ORIGIN` — permitted browser origin; defaults to `http://localhost:5173`.
- `NODE_ENV` — runtime environment label.

## Deferred

MongoDB, authentication, project CRUD, file uploads, and AI endpoints remain
intentionally deferred to their scheduled roadmap steps.


## Step-06 AI file gateway
`POST /api/v1/ai/files/:fileId/analyze` is JWT-protected, verifies GridFS ownership, reads the selected file, and forwards a Base64 artifact envelope to FastAPI.

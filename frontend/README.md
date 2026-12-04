# AI DevSpecs Frontend — Step-01

## Objective
Replace the temporary Step-00 page with the first production React/Vite frontend.

## Implemented
- React/Vite bootstrap
- Responsive application shell
- Header and stage indicator
- Navigation foundation
- Dashboard
- Reusable feature cards
- Accessibility-oriented semantics/focus states
- Vitest smoke tests
- Production build

## Deferred
REST API: Step-02; MongoDB: Step-03; authentication/uploads: Step-04;
AI/LLM: Step-05+; RAG: Step-07; CV/OCR: Step-08; multimodal AI: Step-09.

## Commands
`npm install` → `npm run dev`
`npm run test`
`npm run build`


## Step-02 Integration

The dashboard now calls the Express health endpoint through
`src/services/api.js`. Set `VITE_API_BASE_URL` for non-local environments.

"""
Updated: 2026-10-08 11:41 PDT
Author: M. Ghazel
Submission: AI DevSpecs App - Capstone Project: Software Development Bootcamp.
Table of contents: root()
FastAPI entry point for AI DevSpecs Step-11 code/document intelligence service."""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os
from app.core.observability import RequestTelemetryMiddleware
from app.api.routes import router
app=FastAPI(title='AI DevSpecs AI Service',version='1.0.0',description='Step-11 code and document intelligence service.')
# Step-16: permit browser-based public health checks from the deployed React UI.
# Other origins are rejected by CORS; no credentials are allowed.
_allowed_origins = [origin.strip() for origin in os.getenv(
    'CLIENT_ORIGIN', 'https://ai-devspecs-app.onrender.com,http://localhost:5173'
).split(',') if origin.strip()]
app.add_middleware(CORSMiddleware, allow_origins=_allowed_origins,
                   allow_credentials=False, allow_methods=['GET'],
                   allow_headers=['Accept', 'Content-Type'])
app.add_middleware(RequestTelemetryMiddleware)
app.include_router(router,prefix='/api/v1')
@app.get('/')
def root()->dict:
    """Expose service identity and API discovery information."""
    return {'success':True,'message':'AI DevSpecs Python AI Service','step':'Step-11','api':'/api/v1','docs':'/docs'}

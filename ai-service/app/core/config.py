"""
Updated: 2026-10-08 11:41 PDT
Author: M. Ghazel
Submission: AI DevSpecs App - Capstone Project: Software Development Bootcamp.
Table of contents: get_settings()
Runtime configuration for the Step-05 Python AI service.

Author: M. Ghazel
Updated: 2026-10-05
"""
from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    """Load AI service configuration from environment variables."""
    ai_service_env: str = "development"
    ai_provider: str = "openrouter"
    openrouter_api_key: str = ""
    openrouter_model: str = "google/gemma-4-31b-it:free"
    openrouter_vision_model: str = ""
    openrouter_embedding_model: str = "baai/bge-m3"
    openrouter_base_url: str = "https://openrouter.ai/api/v1"
    ai_request_timeout_seconds: float = 45.0
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

@lru_cache
def get_settings() -> Settings:
    """Return a cached settings object for the process."""
    return Settings()

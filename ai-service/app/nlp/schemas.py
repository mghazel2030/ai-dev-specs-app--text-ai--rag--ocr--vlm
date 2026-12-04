"""
Updated: 2026-10-08 11:41 PDT
Author: M. Ghazel
Submission: AI DevSpecs App - Capstone Project: Software Development Bootcamp.
Table of contents: Module declarations
Pydantic contracts for Step-06 text and artifact analysis."""
from typing import Literal
from pydantic import BaseModel, Field
Task=Literal['explain','summarize','review','question']
class AnalyzeRequest(BaseModel):
    """Validated user text submitted for AI analysis."""
    prompt:str=Field(min_length=3,max_length=12000); task:Task='question'
class AnalyzeResponse(BaseModel):
    """Normalized provider-independent AI response."""
    answer:str; provider:str; model:str; task:str
class ArtifactAnalyzeRequest(BaseModel):
    """Base64 artifact plus an optional user instruction supplied by Express."""
    filename:str=Field(min_length=1,max_length=255)
    mime_type:str=Field(default='application/octet-stream',max_length=200)
    content_base64:str=Field(min_length=1)
    task:Task='review'
    prompt:str=Field(default='Review this artifact and identify its purpose, structure, risks, and practical improvements.',max_length=4000)
class ArtifactAnalyzeResponse(AnalyzeResponse):
    """AI answer plus deterministic extraction/structure metadata."""
    filename:str; extraction:dict; structure:dict

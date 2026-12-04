"""
Updated: 2026-10-08 11:41 PDT
Author: M. Ghazel
Submission: AI DevSpecs App - Capstone Project: Software Development Bootcamp.
Table of contents: build_user_prompt(task, prompt); build_artifact_prompt(task, prompt, filename, file_type, text)
Prompt construction for Step-06 text and extracted-artifact requests."""
SYSTEM_PROMPT="""You are the AI analysis component of AI DevSpecs App. Give technically precise software-development assistance. Distinguish direct observations from recommendations. When artifact content is supplied, ground claims only in that supplied content. Do not claim retrieval, OCR, image understanding, or repository-wide context that was not supplied. Step-06 supports code/document extraction; semantic RAG arrives in Step-07 and visual/OCR analysis in Step-08."""
def build_user_prompt(task:str,prompt:str)->str:
    """Create a stable task-oriented user prompt."""
    instructions={'explain':'Explain the following clearly and identify the key technical concepts.','summarize':'Summarize the following while preserving important technical details.','review':'Review the following and identify strengths, risks, and practical improvements.','question':'Answer the following software-development question accurately and concisely.'}
    return f"{instructions[task]}\n\n{prompt.strip()}"
def build_artifact_prompt(task:str,prompt:str,filename:str,file_type:str,text:str)->str:
    """Construct a grounded prompt with explicit artifact boundaries."""
    return f"{build_user_prompt(task,prompt)}\n\nArtifact: {filename}\nExtracted type: {file_type}\n--- BEGIN ARTIFACT ---\n{text}\n--- END ARTIFACT ---"

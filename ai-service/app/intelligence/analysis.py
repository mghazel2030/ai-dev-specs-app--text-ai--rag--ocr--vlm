"""
Updated: 2026-10-08 11:41 PDT
Author: M. Ghazel
Submission: AI DevSpecs App - Capstone Project: Software Development Bootcamp.
Table of contents: inspect_text(filename, text, file_type)
Deterministic structural analysis for extracted Step-06 artifacts."""
from __future__ import annotations
import re
from pathlib import Path

def inspect_text(filename:str,text:str,file_type:str)->dict:
    """Compute transparent metadata and lightweight code/document structure signals."""
    lines=text.splitlines(); nonempty=[x for x in lines if x.strip()]
    suffix=Path(filename).suffix.lower()
    functions=[]; classes=[]
    if suffix=='.py':
        functions=re.findall(r'^\s*(?:async\s+)?def\s+([A-Za-z_]\w*)\s*\(',text,re.M)
        classes=re.findall(r'^\s*class\s+([A-Za-z_]\w*)\b',text,re.M)
    elif suffix in {'.js','.jsx','.ts','.tsx'}:
        functions=re.findall(r'(?:function\s+([A-Za-z_$][\w$]*)\s*\(|(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*(?:async\s*)?\()',text)
        functions=[a or b for a,b in functions]
        classes=re.findall(r'\bclass\s+([A-Za-z_$][\w$]*)',text)
    return {'fileType':file_type,'extension':suffix or '(none)','lineCount':len(lines),'nonEmptyLineCount':len(nonempty),'characterCount':len(text),'functions':functions[:50],'classes':classes[:50]}

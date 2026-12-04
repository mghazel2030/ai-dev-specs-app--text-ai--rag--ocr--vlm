"""Step-06 deterministic extraction tests."""
import base64
from app.intelligence.analysis import inspect_text
from app.intelligence.document_parser import decode_payload,extract_document
def test_extract_python_and_structure():
    raw=b'class Demo:\n    pass\n\ndef hello(name):\n    return name\n'; encoded=base64.b64encode(raw).decode(); result=extract_document('demo.py','text/x-python',decode_payload(encoded)); structure=inspect_text('demo.py',result.text,result.file_type)
    assert result.file_type=='code'; assert structure['lineCount']>=5; assert structure['functions']==['hello']; assert structure['classes']==['Demo']
def test_extract_markdown():
    result=extract_document('README.md','text/markdown',b'# Demo\n\nUseful documentation.')
    assert result.file_type=='text'; assert 'Useful documentation' in result.text

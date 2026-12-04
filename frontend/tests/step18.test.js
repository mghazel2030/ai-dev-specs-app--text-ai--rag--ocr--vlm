/** @file step18.test.js | Final RAG UX and eligibility regression contracts | M. Ghazel */
import {describe,it,expect} from 'vitest';
import {readFileSync} from 'node:fs';
import {isRagIndexableFile} from '../src/services/fileTypes.js';
const read=p=>readFileSync(p,'utf8');
describe('Step-18 final RAG action terminology and file eligibility',()=>{
  it('allows small supported UTF-8 text/code filenames and rejects PDF, DOCX, images and oversize',()=>{
    expect(isRagIndexableFile({originalName:'sample.txt',size:2048,mimeType:'text/plain'})).toBe(true);
    expect(isRagIndexableFile({originalName:'source.py',size:200000})).toBe(true);
    expect(isRagIndexableFile({originalName:'large.txt',size:200001})).toBe(false);
    expect(isRagIndexableFile({originalName:'report.pdf',size:1024,mimeType:'application/pdf'})).toBe(false);
    expect(isRagIndexableFile({originalName:'report.docx',size:1024})).toBe(false);
    expect(isRagIndexableFile({originalName:'image.png',size:1024,mimeType:'image/png'})).toBe(false);
  });
  it('uses one consistent indexing label and a separate review label',()=>{
    const files=read('src/components/FileManager.jsx');
    const rag=read('src/components/RagWorkspace.jsx');
    expect(files).toContain("'Index for RAG'");
    expect(files).toContain('Review document');
    expect(rag).toContain('>Index for RAG</button>');
    expect(rag).toContain('.filter(isRagIndexableFile)');
    expect(files).not.toContain('Analyze for RAG');
  });
  it('explains indexing, review and the unsupported PDF/DOCX path',()=>{
    const files=read('src/components/FileManager.jsx');
    const rag=read('src/components/RagWorkspace.jsx');
    expect(files).toContain('This does not index the file for RAG');
    expect(rag).toContain('PDF/DOCX RAG indexing is not supported');
  });
});

/**
 * @file FileManager.jsx
 * @overview Step-18 final file actions: capability-aware RAG indexing, document review, OCR/VLM navigation.
 * @author M. Ghazel
 * @processing Upload/list -> classify MIME -> review/index document OR navigate to OCR/VLM -> delete.
 */
import {useEffect,useState} from 'react';
import {analyzeStoredFile,deleteFile,fetchFiles,indexRagFile,uploadFile} from '../services/api.js';
import {isDocumentFile,isImageFile,isRagIndexableFile} from '../services/fileTypes.js';
export default function FileManager({enabled,onNavigate,onFilesChanged}) {
 const [files,setFiles]=useState([]),[file,setFile]=useState(null),[error,setError]=useState(''),[busy,setBusy]=useState(''),[analysis,setAnalysis]=useState(null),[notice,setNotice]=useState('');
 async function load(){if(!enabled)return;try{setFiles((await fetchFiles()).data??[]);setError('');onFilesChanged?.()}catch(e){setError(e.message)}}
 useEffect(()=>{if(enabled)fetchFiles().then(r=>setFiles(r.data??[])).catch(e=>setError(e.message));else setFiles([])},[enabled]);
 async function execute(f,kind){setBusy(f.id);setError('');setNotice('');setAnalysis(null);try{
  if(kind==='index'){const r=await indexRagFile(f.id);setNotice(`Indexed ${r.data?.chunks??0} chunks from ${f.originalName} for RAG.`)}
  else {const r=await analyzeStoredFile(f.id,{task:'review',prompt:'Review this artifact. Explain its purpose and structure, identify important implementation details, risks, and practical improvements.'});setAnalysis(r.data)}
 }catch(e){setError(e.message)}finally{setBusy('')}}
 if(!enabled)return <section className="workspace-card"><p className="eyebrow">File management</p><h3>Project files</h3><p>Sign in to upload, persist, and analyze files.</p></section>;
 return <section className="workspace-card"><div className="section-heading"><div><p className="eyebrow">MongoDB GridFS + RAG, OCR and VLM</p><h3>Project files</h3></div><span>{files.length} stored</span></div>
 <form className="file-form" onSubmit={async e=>{e.preventDefault();if(!file)return;try{setError('');await uploadFile(file);setFile(null);e.target.reset();await load()}catch(x){setError(x.message)}}}><input type="file" onChange={e=>setFile(e.target.files?.[0]??null)}/><button disabled={!file}>Upload</button></form>
 <div className="workspace-guidance"><ul>
 <li><strong>Supported documents:</strong> Text/Markdown, source code, JSON, text-based PDF and DOCX.</li>
 <li><strong>Index for RAG:</strong> Index supported UTF-8 text/source files (TXT, MD, PY, JS, JSX, TS, TSX, JSON, CSS, HTML, CSV; maximum 200 KB) into searchable chunks for source-grounded search and answers. PDF and DOCX support document review only; they are not supported by RAG indexing.</li>
 <li><strong>Review document:</strong> Extract readable content and request an AI review of purpose, structure, risks and improvements. This does not index the file for RAG.</li>
 <li><strong>Images (PNG/JPEG/WebP):</strong> OCR and VLM buttons open the existing workspaces and preselect the image. They do not start inference automatically.</li>
 <li><strong>Scanned PDF OCR:</strong> Not included in this release.</li></ul></div>
 {error&&<p className="error-text" role="alert">{error}</p>}{notice&&<p role="status">{notice}</p>}
 <div className="file-list">{files.map(f=><div className="file-row" key={f.id}><div><strong>{f.originalName}</strong><small>{f.mimeType} · {(f.size/1024).toFixed(1)} KB</small></div><div>
 {isImageFile(f)?<><button className="success-button" onClick={()=>onNavigate?.('vision',f.id)}>OCR</button><button className="blue-button" onClick={()=>onNavigate?.('multimodal',f.id)}>VLM</button></>:
 isDocumentFile(f)?<>{isRagIndexableFile(f)&&<button className="success-button" disabled={Boolean(busy)} onClick={()=>execute(f,'index')}>{busy===f.id?'Working…':'Index for RAG'}</button>}<button className="blue-button" disabled={Boolean(busy)} onClick={()=>execute(f,'review')}>Review document</button></>:<span>Unsupported for analysis</span>}
 <button className="danger-button" disabled={Boolean(busy)} onClick={async()=>{try{setError('');await deleteFile(f.id);await load()}catch(e){setError(e.message)}}}>Delete</button></div></div>)}</div>
 {analysis&&<div className="ai-result"><p className="eyebrow">Output: CODE &amp; DOCUMENT INTELLIGENCE</p><p className="ai-result__meta">{analysis.filename} · {analysis.extraction?.fileType} · {analysis.structure?.lineCount} lines · {analysis.extraction?.characters} extracted chars</p><div className="ai-result__answer">{analysis.answer}</div></div>}</section>;
}

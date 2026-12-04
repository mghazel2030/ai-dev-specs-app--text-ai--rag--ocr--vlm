/**
 * @file MultimodalWorkspace.jsx
 * @overview Existing frontend/src/components/MultimodalWorkspace.jsx module retained for the final capstone release.
 * @tableOfContents MultimodalWorkspace(...); submit(...)
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/**
 * @file MultimodalWorkspace.jsx
 * @overview  private image-question answering independent of RAG.
 * @author M. Ghazel
 * @updated 2026-10-08
 */
import {useEffect,useState} from 'react';
import {isImageFile} from '../services/fileTypes.js';
import {fetchFiles,analyzeMultimodalFile} from '../services/api.js';
/** Render VLM form and distinguish actual visual inference from mock mode. */
export default function MultimodalWorkspace({enabled,requestedFileId,filesVersion}) {
  const [files,setFiles]=useState([]),[fileId,setFileId]=useState('');
  const [question,setQuestion]=useState('');
  const [result,setResult]=useState(null),[error,setError]=useState(''),[busy,setBusy]=useState(false);
  useEffect(()=>{let active=true;if(enabled)fetchFiles().then(r=>{
    if(active){const images=(r.data??[]).filter(isImageFile);setFiles(images);if(images.some(f=>f.id===requestedFileId))setFileId(requestedFileId)}
  }).catch(()=>{if(active)setFiles([])});else setFiles([]);return()=>{active=false}},[enabled,filesVersion,requestedFileId]);
  async function submit(e) {
    e.preventDefault();setBusy(true);setResult(null);setError('');
    try {const response=await analyzeMultimodalFile(fileId,{question,includeContext:false});setResult(response.data)}
    catch(exc){setError(exc.message)}finally{setBusy(false)}
  }
  return <section className="workspace-card">
    <p className="eyebrow"> · VLM &amp; Multimodal Intelligence</p>
    <h3>Multimodal Analysis Workspace</h3>
    <p>Ask a vision-language model to interpret an uploaded image.</p><ul className="workspace-guidance"><li>Upload an image using Project files.</li><li>Ask a question about its visible contents.</li></ul>
    <form className="ai-form" onSubmit={submit}>
      <label>Stored image<select value={fileId} disabled={!enabled||busy} onChange={e=>setFileId(e.target.value)}>
        <option value="">Select your image</option>{files.map(f=><option key={f.id} value={f.id}>{f.originalName}</option>)}
      </select></label>
      <label>Question<textarea value={question} onChange={e=>setQuestion(e.target.value)} maxLength={2000} rows={4} placeholder="Describe the architecture shown in this diagram." disabled={!enabled||busy}/></label>
      <button className="success-button" type="submit" disabled={!enabled||!fileId||question.trim().length<3||busy}>{busy?'Analyzing…':'Analyze image with VLM'}</button>
    </form>
    {error&&<p role="alert">{error}</p>}
    {result&&<div className="ai-result"><p><strong>{result.visualInference?'Vision model executed':'Mock / no visual inference'}</strong> · {result.provider} · {result.model}</p>
      <pre style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere'}}>{result.answer}</pre>
      {(result.sources??[]).map((s,i)=><p key={i}>[{s.label}] {s.filename}</p>)}
    </div>}
    
  </section>;
}

/**
 * @file VisionWorkspace.jsx
 * @overview  user-owned image OCR and evidence display.
 * @author M. Ghazel
 * @updated 2026-10-19
 */
import {useEffect,useState} from 'react';
import {isImageFile} from '../services/fileTypes.js';
import {fetchFiles,analyzeVisualFile} from '../services/api.js';
/** Show existing GridFS images, OCR output and indexing status. */
export default function VisionWorkspace({enabled,requestedFileId,filesVersion}) {
  const [files,setFiles]=useState([]),[selected,setSelected]=useState('');
  const [result,setResult]=useState(null),[message,setMessage]=useState(''),[busy,setBusy]=useState(false);
  useEffect(()=>{if(enabled)fetchFiles().then(r=>{const images=(r.data??[]).filter(isImageFile);setFiles(images);if(images.some(f=>f.id===requestedFileId))setSelected(requestedFileId)}).catch(()=>setFiles([]));else setFiles([])},[enabled,filesVersion,requestedFileId]);
  async function execute(fn){setBusy(true);setMessage('');setResult(null);
    try{const response=await fn(selected);setResult(response.data);setMessage('Operation completed.');}
    catch(error){setMessage(error.message)}finally{setBusy(false)}
  }
  return <section className="workspace-card">
    <p className="eyebrow">Computer vision and OCR</p>
    <h3>Visual Analysis Workspace</h3>
    <p>Extract text from a stored PNG, JPEG or WebP with RapidOCR.</p><ul className="workspace-guidance"><li>Upload a PNG, JPEG or WebP in Project files.</li><li>Select the image and click Extract text (OCR).</li><li>Refresh images reloads the list of uploaded images without reloading the page.</li></ul>
    {!enabled&&<p>Sign in to analyze your own images.</p>}
    <label>Stored image<select value={selected} disabled={!enabled||busy} onChange={e=>setSelected(e.target.value)}>
      <option value="">Select an uploaded image</option>
      {files.map(f=><option key={f.id} value={f.id}>{f.originalName}</option>)}
    </select></label>
    <div className="ocr-actions">
      <button className="success-button" disabled={!enabled||!selected||busy} onClick={()=>execute(analyzeVisualFile)}>Extract text (OCR)</button>
      <button className="blue-button" disabled={!enabled||busy} onClick={()=>fetchFiles().then(r=>{const images=(r.data??[]).filter(isImageFile);setFiles(images);if(images.some(f=>f.id===requestedFileId))setSelected(requestedFileId)})}>Refresh images</button>
    </div>
    {message&&<p role="status">{message}</p>}
    {result&&<div className="ai-result">
      <h4>OCR result — {result.filename}</h4>
      <p>{result.width} × {result.height} pixels · {result.items?.length??0} text regions · mean confidence {result.meanConfidence??'N/A'}{result.indexedChunks!==undefined?` · ${result.indexedChunks} indexed chunks`:''}</p>
      <pre style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere'}}>{result.text||'No text detected in this image.'}</pre>
      {(result.items??[]).map((item,i)=><p key={i}><strong>{item.confidence}</strong> — {item.text}</p>)}
    </div>}
    
  </section>;
}

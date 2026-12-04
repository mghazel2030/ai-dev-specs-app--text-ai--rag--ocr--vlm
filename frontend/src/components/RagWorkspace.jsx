/**
 * @file RagWorkspace.jsx
 * @overview Authenticated RAG indexing, semantic retrieval, and source-grounded answers.
 * @author M. Ghazel | Step-18 finalization | 2026-10-20
 * @processing Fetch owned files -> filter supported UTF-8 text/source files
 * -> index selected file (200,000-byte limit) -> search or answer using indexed chunks.
 * @notes Index for RAG does not review a document; document review is a separate action.
 */
import {useEffect,useState} from 'react';
import {fetchFiles,indexRagFile,searchRag,answerRag} from '../services/api.js';
import {isRagIndexableFile} from '../services/fileTypes.js';

/** Render a private RAG workspace with only index-eligible stored files. */
export default function RagWorkspace({enabled,filesVersion}) {
  const [files,setFiles]=useState([]),[selected,setSelected]=useState(''),[question,setQuestion]=useState('');
  const [result,setResult]=useState(null),[message,setMessage]=useState(''),[busy,setBusy]=useState(false);
  useEffect(()=>{
    let active=true;
    if(!enabled){setFiles([]);setSelected('');return ()=>{active=false};}
    fetchFiles().then(r=>{
      if(!active)return;
      const eligible=(r.data??[]).filter(isRagIndexableFile);
      setFiles(eligible);
      setSelected(previous=>eligible.some(f=>f.id===previous)?previous:'');
    }).catch(()=>{if(active){setFiles([]);setSelected('');}});
    return ()=>{active=false};
  },[enabled,filesVersion]);
  /** Execute indexing or retrieval and surface server validation messages. */
  async function execute(action){
    setBusy(true);setMessage('');setResult(null);
    try{const response=await action();setResult(response.data);setMessage('Request completed.');}
    catch(error){setMessage(error.message);}
    finally{setBusy(false);}
  }
  return <section className="workspace-card"><p className="eyebrow">Retrieval-augmented generation</p>
    <h3>RAG &amp; Semantic Search</h3>
    <ul className="workspace-guidance">
      <li><strong>Index for RAG:</strong> Prepare an uploaded UTF-8 text/source-code file (TXT, MD, PY, JS, JSX, TS, TSX, JSON, CSS, HTML or CSV; maximum 200,000 bytes) for semantic search. This is the same indexing action available in Project files.</li>
      <li><strong>Search sources:</strong> Retrieve matching passages from previously indexed files without generating an AI answer.</li>
      <li><strong>Answer with sources:</strong> Generate a response using retrieved passages and inspect its source references.</li>
      <li><strong>PDF/DOCX:</strong> Use Review document in Project files; PDF/DOCX RAG indexing is not supported in this release.</li>
    </ul>
    {!enabled&&<p className="notice-text">Sign in to use your private RAG index.</p>}
    <label className="rag-field">Select eligible stored text/code file
      <select disabled={!enabled||busy} value={selected} onChange={e=>setSelected(e.target.value)}>
        <option value="">Select an uploaded text/code file</option>
        {files.map(f=><option key={f.id} value={f.id}>{f.originalName}</option>)}
      </select>
    </label>
    {enabled&&files.length===0&&<p className="notice-text">No eligible files found. Upload a supported UTF-8 text/code file under 200,000 bytes in Project files.</p>}
    <div className="rag-index-action"><button disabled={!enabled||!selected||busy} onClick={()=>execute(()=>indexRagFile(selected))}>Index for RAG</button></div>
    <label className="rag-field">Question<textarea rows="3" disabled={!enabled||busy} value={question} onChange={e=>setQuestion(e.target.value)} placeholder="What are the project deliverables?"/></label>
    <div className="rag-actions"><button className="success-button" disabled={!enabled||busy||question.trim().length<3} onClick={()=>execute(()=>searchRag(question))}>Search sources</button>
      <button className="blue-button" disabled={!enabled||busy||question.trim().length<3} onClick={()=>execute(()=>answerRag(question))}>Answer with sources</button></div>
    {message&&<p role="status">{message}</p>}
    {result?.answer&&<div className="ai-result"><h4>Output: Grounded answer</h4><p style={{whiteSpace:'pre-wrap'}}>{result.answer}</p></div>}
    {result?.chunks!==undefined&&<p>Indexed {result.chunks} chunks from {result.filename}.</p>}
    {(result?.matches??result?.sources??[]).map((source,i)=><article key={`${source.fileId}-${source.index}-${i}`} className="ai-result">
      <strong>[S{i+1}] {source.filename}</strong> · score {source.score} · characters {source.start}–{source.end}
      <pre style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere'}}>{source.text}</pre>
    </article>)}
  </section>;
}

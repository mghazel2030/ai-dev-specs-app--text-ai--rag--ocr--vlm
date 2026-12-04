/**
 * @file AiWorkspace.jsx
 * @overview Existing frontend/src/components/AiWorkspace.jsx module retained for the final capstone release.
 * @tableOfContents AiWorkspace(...); submit(...)
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/**
 * @file AiWorkspace.jsx
 * @overview Direct text NLP/LLM workspace.
 * @author M. Ghazel
 * @updated 2026-10-05
 */
import {useEffect,useState} from "react";
import {analyzeText,fetchAiHealth} from "../services/api.js";

/** Render AI-service status, task selection, prompt input, and normalized response. */
export default function AiWorkspace({enabled}){
  const[health,setHealth]=useState(null),[task,setTask]=useState("question"),[prompt,setPrompt]=useState(""),[result,setResult]=useState(null),[error,setError]=useState(""),[loading,setLoading]=useState(false);
  useEffect(()=>{
    let mounted=true;let timer;
    const check=async()=>{try{const r=await fetchAiHealth();if(mounted)setHealth(r.data)}catch{if(mounted)setHealth(null)}finally{if(mounted)timer=setTimeout(check,10000)}};
    check();return()=>{mounted=false;clearTimeout(timer)};
  },[]);
  async function submit(e){e.preventDefault();if(!enabled)return;setError("");setLoading(true);setResult(null);try{const r=await analyzeText({task,prompt});setResult(r.data)}catch(err){setError(err.message)}finally{setLoading(false)}}
  return <section className="workspace-card ai-workspace"><p className="eyebrow">Python AI service</p><div className="ai-workspace__heading"><div><h3>Text AI Workspace</h3><p>{health?`${health.service} · ${health.provider} / ${health.model}`:"AI service unavailable"}</p></div><span className={`api-status__badge api-status__badge--${health?.status==="ok"?"connected":"unavailable"}`}>{health?.status==="ok"?"connected":"unavailable"}</span></div>{!enabled&&<p className="notice-text">Sign in to submit AI analysis requests.</p>}<form className="ai-form" onSubmit={submit}><label>Task<select value={task} onChange={e=>setTask(e.target.value)} disabled={!enabled}><option value="question">Question</option><option value="explain">Explain</option><option value="summarize">Summarize</option><option value="review">Review</option></select></label><label>Prompt<textarea rows="6" value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="Ask a software-development question or paste text for analysis..." disabled={!enabled}/></label><button type="submit" disabled={!enabled||loading||prompt.trim().length<3}>{loading?"Analyzing...":"Analyze"}</button></form>{error&&<p className="error-text">{error}</p>}{result&&<div className="ai-result"><p className="eyebrow">Output: AI RESPONSE</p><p className="ai-result__meta">{result.provider} · {result.model} · {result.task}</p><div className="ai-result__answer">{result.answer}</div></div>}</section>}

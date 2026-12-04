/**
 * @file DashboardPage.jsx
 * @overview Project-first, accessible workflow with contextual guidance and read-only diagnostics.
 * @tableOfContents DashboardPage() — Restore account and compose all existing tools.
 * @updated 2026-10-19 | @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
import {useEffect,useState} from 'react';
import RagWorkspace from '../components/RagWorkspace.jsx';
import AiWorkspace from '../components/AiWorkspace.jsx';
import ApiStatusCard from '../components/ApiStatusCard.jsx';
import AuthPanel from '../components/AuthPanel.jsx';
import FileManager from '../components/FileManager.jsx';
import ProjectManager from '../components/ProjectManager.jsx';
import VisionWorkspace from '../components/VisionWorkspace.jsx';
import MultimodalWorkspace from '../components/MultimodalWorkspace.jsx';
import WorkflowGuide from '../components/WorkflowGuide.jsx';
import {fetchMe,getToken} from '../services/api.js';
const sections=[
 {id:'projects',title:'Project Management',desc:'Create, edit, and retrieve named records.',guide:['Make sure you are signed in.','Create a project name, description, status and tags.','Use the other workspaces separately; this is not a saved analysis session.'],Component:ProjectManager},
 {id:'files',title:'Secure Project Files',desc:'Upload a supported code, document or image file once, then select it in the relevant analysis tool.',guide:['Upload a supported file; upload alone does not index it for RAG.','For supported text/code: Index for RAG prepares searchable chunks; Review document requests an AI review.','For PDF/DOCX: use Review document; for images: use OCR or VLM shortcuts.'],Component:FileManager},
 {id:'text-ai',title:'Text AI Workspace',desc:'Text AI answers standalone questions. Ask general engineering questions or paste text for a language-model answer.',guide:['Select a text task.','Enter a specific prompt.','Analyze and verify the generated answer.'],Component:AiWorkspace},
 {id:'rag',title:'RAG & Source Search',desc:'Index uploaded UTF-8 text/code files into searchable semantic vectors; retrieve matching excerpts or generate a source-grounded answer.',guide:['Select an eligible UTF-8 text/code file (maximum 200,000 bytes) and click Index for RAG.','Search sources retrieves indexed passages without generating an answer.','Answer with sources generates a grounded response using retrieved passages.','PDF/DOCX are review-only; they cannot currently be indexed for RAG.'],Component:RagWorkspace},
 {id:'vision',title:'Computer Vision & OCR',desc:'Extract text from a stored PNG, JPEG or WebP with RapidOCR.',guide:['Upload a PNG, JPEG or WebP in Project files.','Select the stored image and click Extract text (OCR).','Refresh images to reload the list after new uploads.'],Component:VisionWorkspace},
 {id:'multimodal',title:'Multimodal VLM Analysis',desc:'Ask a vision-language model to interpret an uploaded image.',guide:['Upload an image using Project files.','Ask a question about its visible contents.'],Component:MultimodalWorkspace}
];
/** @returns {JSX.Element} All existing workspaces arranged in user-task order. */
export default function DashboardPage(){
 const [user,setUser]=useState(null);
 const [target,setTarget]=useState({section:null,fileId:null,sequence:0});
 const [filesVersion,setFilesVersion]=useState(0);
 function navigate(section,fileId){setTarget(t=>({section,fileId,sequence:t.sequence+1}));requestAnimationFrame(()=>document.getElementById(section)?.scrollIntoView({behavior:"smooth",block:"start"}))}
 useEffect(()=>{let active=true;if(getToken())fetchMe().then(r=>{if(active)setUser(r.data.user)}).catch(()=>{});return()=>{active=false}},[]);
 return <div className="dashboard"><section className="hero" id="overview" aria-labelledby="hero-title"><p className="eyebrow">AI-assisted engineering workspace</p><h2 id="hero-title">From project files to grounded engineering insights</h2><p>AI DevSpecs App is a software toolbox for parsing project files to extract valuable information and grounded engineering insights:</p><ul className="hero-tools"><li><strong>Text AI:</strong> Standalone questions</li><li><strong>RAG:</strong> Source-grounded answers</li><li><strong>OCR:</strong> Extracting visible text</li><li><strong>VLM:</strong> Interpreting image content</li></ul><WorkflowGuide/></section>
 <section id="service-status" className="tool-section"><div className="tool-intro"><h2>System startup &amp; troubleshooting</h2><p>Diagnostics for backend services and AI services connectivity and model configuration.</p></div><div className="tool-guide"><strong>Before using the workspaces</strong><ol><li>Check that the Backend API, MongoDB database and Python AI service are available.</li><li>If the Python AI service is sleeping, select Wake / Check AI Services and wait for startup.</li><li>Confirm service readiness before processing tasks. Text and vision provider configuration does not guarantee successful inference.</li></ol></div><ApiStatusCard/></section>
 <div className="section-heading"><div><p className="eyebrow">Your workspaces</p><h2>Choose your next action</h2></div><span>v1.1.0</span></div>
 <section id="account" className="tool-section"><div className="tool-intro"><h2>1. Account & secure session</h2><p>Register or sign in to access private stored files and protected AI tools.</p></div><AuthPanel user={user} onAuthenticated={setUser} onLogout={()=>setUser(null)}/></section>
 {sections.map(({id,title,desc,guide,Component},i)=><section className="tool-section" id={id} key={id}><div className="tool-intro"><h2>{i+2}. {title}</h2><p>{desc}</p>{id==='text-ai'&&<div className="workspace-guidance"><strong>Note:</strong><ul><li>Uploaded files are not automatically included.</li><li>For source-grounded answers, index a text/code file in RAG first.</li></ul></div>}</div><div className="tool-guide"><strong>How to use this workspace</strong><ol>{guide.map(g=><li key={g}>{g}</li>)}</ol></div>{id==='projects'?<Component/>:<Component enabled={Boolean(user)} onNavigate={navigate} onFilesChanged={()=>setFilesVersion(v=>v+1)} filesVersion={filesVersion} requestedFileId={target.section===id?target.fileId:null}/>}</section>)}

 </div>;
}

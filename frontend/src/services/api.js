/**
 * @file api.js
 * @overview Existing frontend/src/services/api.js module retained for the final capstone release.
 * @tableOfContents request(...); getToken(...); fetchApiHealth(...); register(...); login(...); fetchMe(...); fetchProjects(...); updateProject(...); fetchFiles(...); downloadFile(...); fetchAiHealth(...); analyzeText(...); analyzeStoredFile(...); analyzeMultimodalFile(...)
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/** @file api.js @overview Step-06 API client with bearer-token and multipart support. */
const API_BASE_URL=(import.meta.env.VITE_API_BASE_URL||"http://localhost:3001").replace(/\/$/,"");const TOKEN_KEY="ai-devspecs-token";export const getToken=()=>localStorage.getItem(TOKEN_KEY);export const setToken=t=>t?localStorage.setItem(TOKEN_KEY,t):localStorage.removeItem(TOKEN_KEY);
async function request(path,options={}){const headers={...(options.body instanceof FormData?{}:{"Content-Type":"application/json"}),...(options.headers??{})};const token=getToken();if(token)headers.Authorization=`Bearer ${token}`;const response=await fetch(`${API_BASE_URL}${path}`,{...options,headers});if(response.status===204)return null;const payload=await response.json().catch(()=>({}));if(!response.ok)throw new Error(payload?.error?.message??`API request failed (${response.status})`);return payload;}
export const fetchApiHealth=()=>request("/api/v1/system/health");export const register=(data)=>request("/api/v1/auth/register",{method:"POST",body:JSON.stringify(data)});export const login=(data)=>request("/api/v1/auth/login",{method:"POST",body:JSON.stringify(data)});export const fetchMe=()=>request("/api/v1/auth/me");export const fetchProjects=()=>request("/api/v1/projects");export const createProject=p=>request("/api/v1/projects",{method:"POST",body:JSON.stringify(p)});export const updateProject=(id,p)=>request(`/api/v1/projects/${id}`,{method:"PATCH",body:JSON.stringify(p)});export const deleteProject=id=>request(`/api/v1/projects/${id}`,{method:"DELETE"});export const fetchFiles=()=>request("/api/v1/files");export const uploadFile=file=>{const body=new FormData();body.append("file",file);return request("/api/v1/files",{method:"POST",body})};export const deleteFile=id=>request(`/api/v1/files/${id}`,{method:"DELETE"});export const downloadFile=async(id,name)=>{const headers={};const token=getToken();if(token)headers.Authorization=`Bearer ${token}`;const r=await fetch(`${API_BASE_URL}/api/v1/files/${id}/download`,{headers});if(!r.ok)throw new Error("Download failed.");const a=document.createElement("a");a.href=URL.createObjectURL(await r.blob());a.download=name;a.click();URL.revokeObjectURL(a.href);};

/** Step-05: inspect the Python AI service through the Express gateway. */
export const fetchAiHealth=()=>request("/api/v1/ai/health");
/** Step-05: submit an authenticated text-only NLP/LLM request. */
export const analyzeText=(payload)=>request("/api/v1/ai/analyze",{method:"POST",body:JSON.stringify(payload)});

/** Step-06: analyze a persistent code/document artifact through Express and FastAPI. */
export const analyzeStoredFile=(id,payload)=>request(`/api/v1/ai/files/${id}/analyze`,{method:"POST",body:JSON.stringify(payload)});

/** Step-07 private retrieval and source-grounded generation. */
export const indexRagFile=id=>request(`/api/v1/rag/files/${id}/index`,{method:'POST',body:'{}'});
export const searchRag=query=>request('/api/v1/rag/search',{method:'POST',body:JSON.stringify({query})});
export const answerRag=query=>request('/api/v1/rag/answer',{method:'POST',body:JSON.stringify({query})});

/** Step-08: inspect OCR evidence and index extracted image text. */
export const analyzeVisualFile=id=>request(`/api/v1/vision/files/${id}/analyze`,{method:'POST',body:'{}'});
export const indexVisualFile=id=>request(`/api/v1/vision/files/${id}/index`,{method:'POST',body:'{}'});

/** Step-09: visual-language analysis for an owned stored image. */
export const analyzeMultimodalFile=(id,payload)=>request(`/api/v1/multimodal/files/${id}/analyze`,{method:'POST',body:JSON.stringify(payload)});

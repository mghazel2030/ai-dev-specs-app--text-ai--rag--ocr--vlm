/**
 * @file ApiStatusCard.jsx
 * @overview Step-16 direct Python wake, fallback navigation, and bounded readiness recovery.
 * @author M. Ghazel | @updated 2026-10-19
 * @processing Start both health checks; retry on transient failure; stop on recovery,
 * a 150-second deadline, or component unmount. No paid inference is triggered.
 */
import {useCallback,useEffect,useRef,useState} from 'react';
import {fetchApiHealth,fetchAiHealth} from '../services/api.js';
import {fetchDirectAiHealth,AI_HEALTH_URL} from '../services/aiHealth.js';
const API_AI_HEALTH_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001').replace(/\/$/,'') + '/api/v1/ai/health';
const INTERVAL_MS=7000;
const MAX_WAIT_MS=150000;
const HELP={api:'Check internet access and the Express service logs.',database:'Check MongoDB Atlas and backend connection logs.',ai:'The Python service may be waking on Render. Retry is automatic.',provider:'Provider configuration is not a live inference test.'};
export default function ApiStatusCard(){
 const [services,setServices]=useState([]);
 const [phase,setPhase]=useState('checking');
 const [attempt,setAttempt]=useState(0);
 const [wakeBusy,setWakeBusy]=useState(false);
 const [wakeMessage,setWakeMessage]=useState('');
 const active=useRef(true);
 const generation=useRef(0);
 const retryTimer=useRef(null);
 const refresh=useCallback(async()=>{
  const id=++generation.current;
  clearTimeout(retryTimer.current);
  setPhase('checking');
  const started=Date.now();
  let tries=0;
  while(active.current&&id===generation.current){
   tries+=1;setAttempt(tries);
   const [api,ai]=await Promise.allSettled([fetchApiHealth(),fetchAiHealth()]);
   if(!active.current||id!==generation.current)return;
   const a=api.status==='fulfilled'?api.value?.data:null;
   let b=ai.status==='fulfilled'?ai.value?.data:null;
   if(b?.status!=='ok'){try{b=(await fetchDirectAiHealth()).data}catch{/* Both health paths may be temporarily unavailable. */}}
   const apiOk=a?.status==='ok',aiOk=b?.status==='ok';
   setServices([
    {id:'api',name:'Backend API',ok:apiOk,detail:a?.service||'Not responding'},
    {id:'database',name:'MongoDB database',ok:a?.database==='connected',detail:a?.database||'Not verified'},
    {id:'ai',name:'Python AI service',ok:aiOk,detail:b?.service||'Not responding'},
    {id:'provider',name:'Real text AI provider',ok:aiOk&&b?.providerConfigured===true,detail:aiOk?(b?.providerConfigured?'Configured (inference must be tested)':'Not configured'):'Waiting for Python AI service'},
    {id:'provider',name:'Vision model',ok:aiOk&&b?.visionConfigured===true,detail:aiOk?(b?.visionConfigured?'Configured (inference must be tested)':'Not configured'):'Waiting for Python AI service'}
   ]);
   // A running service with an unconfigured provider must not be retried indefinitely.
   if(apiOk&&aiOk){setPhase('ready');return;}
   if(Date.now()-started>=MAX_WAIT_MS){setPhase('timeout');return;}
   setPhase('starting');
   await new Promise(resolve=>{retryTimer.current=setTimeout(resolve,INTERVAL_MS)});
  }
 },[]);
 /** Wake via a direct browser-to-Python health request; then refresh all readiness checks. */
 const wake=useCallback(async()=>{
  setWakeBusy(true);setWakeMessage('Contacting Python AI service. This may take 1–2 minutes…');
  try{await fetchDirectAiHealth(120000);setWakeMessage('Python AI service responded. Refreshing all service indicators…');await refresh()}
  catch(error){setWakeMessage(`Direct wake check could not be verified: ${error.message}. Try opening the health page in a new tab, then Check again.`)}
  finally{setWakeBusy(false)}
 },[refresh]);
 useEffect(()=>{active.current=true;refresh();return()=>{active.current=false;generation.current++;clearTimeout(retryTimer.current)}},[refresh]);
 return <section className="workspace-card connection-panel" aria-live="polite">
  <div className="connection-panel__head"><h3>System readiness</h3><button type="button" onClick={refresh}>{phase==='checking'?'Checking…':'Check again'}</button></div>
  <div className="wake-controls"><button type="button" className="success-button" disabled={wakeBusy} onClick={wake}>{wakeBusy?'Waking Python AI service…':'Wake / Check AI Services'}</button><a className="wake-link" href={AI_HEALTH_URL} target="_blank" rel="noopener noreferrer">Open Python health page ↗</a><a className="wake-link" href={API_AI_HEALTH_URL} target="_blank" rel="noopener noreferrer">Open Express AI health page ↗</a></div>
  {wakeMessage&&<p className="startup-notice" role="status">{wakeMessage}</p>}
  {phase==='starting'&&<p className="startup-notice" role="status">Starting AI service… Render may need approximately one minute to wake an idle service. Checking automatically every 7 seconds (attempt {attempt}); no action required.</p>}
  {phase==='checking'&&<p role="status">Checking application services…</p>}
  {phase==='timeout'&&<p className="startup-error" role="alert">The service did not become ready within 150 seconds. Please use “Check again” or contact the administrator if this persists.</p>}
  {phase==='ready'&&<p className="startup-ready" role="status">Service checks completed. Provider configuration is shown separately from live inference success.</p>}
  <ul className="connection-list">{services.map(item=><li key={item.name} className={item.ok?'connection-ok':'connection-fail'}><strong>{item.name}: {item.ok?'Available':phase==='starting'?'Starting / checking':'Needs attention'}</strong><span>{item.detail}</span>{!item.ok&&phase==='timeout'&&<p className="status-guidance">{HELP[item.id]}</p>}</li>)}</ul>
 </section>;
}

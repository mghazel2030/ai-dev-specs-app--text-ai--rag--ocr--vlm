/** @file Sidebar.jsx @overview Workflow-ordered navigation.
 * @updated 2026-10-13 | @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 * @tableOfContents Sidebar() — Render accessible section links.
 */
const items=[['Overview','overview'],['System Startup','service-status'],['Account','account'],['Projects','projects'],['Files','files'],['Text AI','text-ai'],['RAG','rag'],['OCR','vision'],['Multimodal VLM','multimodal']];
/** @returns {JSX.Element} Workflow navigation with in-page anchors. */
export default function Sidebar(){return <aside className="sidebar" aria-label="Application navigation"><h2>Sections</h2><nav aria-label="Jump to tool"><ul>{items.map(([name,id])=><li key={id}><a className="nav-item" href={`#${id}`}>{name}</a></li>)}</ul></nav></aside>}

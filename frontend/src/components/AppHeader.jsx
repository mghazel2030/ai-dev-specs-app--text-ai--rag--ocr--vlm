/**
 * @file AppHeader.jsx
 * @overview Product branding, compact logo and release identity.
 * @tableOfContents AppHeader() — Render product identity, logo and subtitle.
 * @updated 2026-10-14 10:14 PDT | @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
import logo from '../assets/ai-devspecs-logo.png';
/** Render accessible application branding.
 * @returns {JSX.Element} Semantic site header.
 * @notes Processing flow: load static logo; render accessible text and release badge. */
export default function AppHeader(){return <header className="app-header" id="top"><div className="app-brand"><img className="app-logo" src={logo} alt="AI DevSpecs branding and software development branding"/><div><p className="eyebrow">Multimodal software development assistant</p><h1>AI DevSpecs App</h1><p className="header-subtitle">AI Software Toolbox for parsing documents and images to extract valuable information and engineering insights: Text AI · RAG · OCR · VLM</p></div></div><span className="step-badge">v1.1.0 · Engineering Workspace</span></header>}

/**
 * @file multimodal.service.js
 * @overview Existing backend/src/services/multimodal.service.js module retained for the final capstone release.
 * @tableOfContents analyzeOwnedVisual(...)
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/** @file multimodal.service.js
 * @overview Step-09 owner-checked GridFS image to Python VLM with optional private RAG excerpts.
 * @author M. Ghazel
 * @updated 2026-10-08
 */
import {env} from '../config/env.js';
import {readOwnedFileBuffer} from './file.service.js';
import {queryIndex} from './rag.service.js';
const allowedMimes = new Set(['image/png','image/jpeg','image/webp']);
/** Validate and analyze a user-owned image; never accept image bytes from the browser. */
export async function analyzeOwnedVisual(owner, fileId, {question, includeContext = false} = {}) {
  if (typeof question !== 'string' || question.trim().length < 3 || question.length > 2000)
    throw new Error('Question must be between 3 and 2000 characters.');
  if (typeof includeContext !== 'boolean') throw new Error('includeContext must be boolean.');
  const asset = await readOwnedFileBuffer(owner, fileId);
  if (!asset) return null;
  const {file, buffer} = asset;
  if (!allowedMimes.has(file.mimeType) || !/\.(png|jpe?g|webp)$/i.test(file.originalName))
    throw new Error('Only PNG, JPEG and WebP images are supported.');
  if (!buffer.length || buffer.length > 5_000_000) throw new Error('Image exceeds 5 MB limit.');
  let context = [];
  if (includeContext) {
    const matches = await queryIndex(owner, {query: question, topK: 4});
    context = (matches.matches ?? []).slice(0,4).map(x => ({filename:x.filename,text:x.text}));
  }
  const response = await fetch(`${env.aiServiceUrl}/api/v1/multimodal/analyze`, {
    method:'POST', headers:{'Content-Type':'application/json'},
    body:JSON.stringify({filename:file.originalName,mime_type:file.mimeType,
      content_base64:buffer.toString('base64'),question,context}),
    signal:AbortSignal.timeout(Math.max(env.aiRequestTimeoutMs,120_000)),
  });
  const body = await response.json().catch(()=>({}));
  if (!response.ok) throw new Error(typeof body.detail === 'string' ? body.detail : `Multimodal service failed (${response.status})`);
  return body.data;
}

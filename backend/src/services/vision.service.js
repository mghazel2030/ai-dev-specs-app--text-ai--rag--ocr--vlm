/**
 * @file vision.service.js
 * @overview Existing backend/src/services/vision.service.js module retained for the final capstone release.
 * @tableOfContents analyzeOwnedImage(...); indexImageText(...)
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/** @file vision.service.js
 * @overview Step-08 authenticated image-to-Python gateway and OCR-to-RAG indexing.
 * @author M. Ghazel
 * @updated 2026-10-07
 */
import {env} from '../config/env.js';
import {readOwnedFileBuffer} from './file.service.js';
import {RagChunk} from '../models/rag-chunk.model.js';

const IMAGE_EXTENSIONS = /\.(png|jpe?g|webp)$/i;
const IMAGE_MIMES = new Set(['image/png','image/jpeg','image/webp']);

/** Validate ownership, type, and size before transferring image bytes to Python. */
export async function analyzeOwnedImage(owner, fileId) {
  const asset = await readOwnedFileBuffer(owner, fileId);
  if (!asset) return null;
  const {file, buffer} = asset;
  if (!IMAGE_EXTENSIONS.test(file.originalName) || !IMAGE_MIMES.has(file.mimeType)) {
    throw new Error('Visual analysis supports PNG, JPEG and WebP files only.');
  }
  if (buffer.length === 0 || buffer.length > 5_000_000) {
    throw new Error('Visual analysis requires an image no larger than 5 MB.');
  }
  const response = await fetch(`${env.aiServiceUrl}/api/v1/vision/analyze`, {
    method:'POST', headers:{'Content-Type':'application/json'},
    body:JSON.stringify({filename:file.originalName,content_base64:buffer.toString('base64')}),
    signal:AbortSignal.timeout(Math.max(env.aiRequestTimeoutMs,120_000)),
  });
  const body = await response.json().catch(()=>({}));
  if (!response.ok) throw new Error(typeof body.detail === 'string' ? body.detail : `OCR service failed (${response.status})`);
  return body.data;
}

/** Index only OCR text, with file ownership and original source retained. */
export async function indexImageText(owner, fileId) {
  const result = await analyzeOwnedImage(owner,fileId);
  if (!result) return null;
  if (!result.text.trim()) return {...result, indexedChunks:0, note:'No text detected; nothing indexed.'};
  const response = await fetch(`${env.aiServiceUrl}/api/v1/rag/chunk`,{
    method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({text:result.text.slice(0,200000)}),
    signal:AbortSignal.timeout(env.aiRequestTimeoutMs),
  });
  const body = await response.json().catch(()=>({}));
  if (!response.ok) throw new Error(`OCR RAG indexing failed (${response.status})`);
  const chunks = body.data?.chunks ?? [];
  if (chunks.length > 500) throw new Error('Too many OCR chunks.');
  await RagChunk.deleteMany({owner,fileId});
  if (chunks.length) await RagChunk.insertMany(chunks.map(chunk=>({
    ...chunk,owner,fileId,filename:`${result.filename} [OCR]`,
  })));
  return {...result,indexedChunks:chunks.length};
}

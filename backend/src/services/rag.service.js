/**
 * @file rag.service.js
 * @overview Existing backend/src/services/rag.service.js module retained for the final capstone release.
 * @tableOfContents python(...); indexFile(...); queryIndex(...); removeFileIndex(...)
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/** @file rag.service.js @overview Ownership-scoped RAG indexing and retrieval orchestration.
 * @processing Read owned GridFS file -> validate size/extension/UTF-8 -> chunk in Python
 * -> replace stored owner-scoped chunks -> retrieve or answer with indexed sources.
 * @notes RAG indexing supports only selected UTF-8 text/code extensions <= 200,000 bytes.
 */
/** Create a classified validation error for the public API. */
function ragValidation(message,statusCode,code){const error=new Error(message);error.statusCode=statusCode;error.code=code;return error;}
import {env} from '../config/env.js';
import {RagChunk} from '../models/rag-chunk.model.js';
import {readOwnedFileBuffer} from './file.service.js';

/** POST JSON to the internal Python AI service with timeout and error propagation. */
async function python(path, payload) {
  const response = await fetch(`${env.aiServiceUrl}/api/v1/rag/${path}`, {
    method: 'POST', headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(payload), signal: AbortSignal.timeout(env.aiRequestTimeoutMs),
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.detail ?? `Python RAG error (${response.status})`);
  return body.data;
}

/** Index an authenticated user's stored UTF-8 document after ownership verification. */
export async function indexFile(owner, fileId) {
  const asset = await readOwnedFileBuffer(owner, fileId);
  if (!asset) return null;
  if (asset.buffer.length > 200000) throw ragValidation('RAG indexing limit is 200,000 bytes per file. Upload a smaller UTF-8 text/code file.',413,'RAG_FILE_TOO_LARGE');
  const name = asset.file.originalName;
  if (!/\.(txt|md|py|js|jsx|ts|tsx|json|css|html|csv)$/i.test(name)) {
    throw ragValidation('RAG indexing supports TXT, MD, PY, JS, JSX, TS, TSX, JSON, CSS, HTML and CSV only; PDF/DOCX support document review, not indexing.',415,'RAG_UNSUPPORTED_FILE_TYPE');
  }
  const text = asset.buffer.toString('utf8');
  if (text.includes('\uFFFD')) throw ragValidation('File is not valid UTF-8 text.',422,'RAG_INVALID_ENCODING');
  const result = await python('chunk', {text});
  if (result.chunks.length > 500) throw new Error('Document has too many chunks.');
  await RagChunk.deleteMany({owner, fileId});
  if (result.chunks.length) await RagChunk.insertMany(result.chunks.map(chunk => ({...chunk, owner, fileId, filename: name})));
  return {fileId, filename: name, chunks: result.chunks.length};
}

/** Retrieve or answer using only chunks belonging to the authenticated user. */
export async function queryIndex(owner, {query, topK = 4, answer = false}) {
  if (typeof query !== 'string' || query.trim().length < 3 || query.length > 2000) throw new Error('Query must contain 3 to 2000 characters.');
  if (!Number.isInteger(topK) || topK < 1 || topK > 8) throw new Error('topK must be between 1 and 8.');
  const records = await RagChunk.find({owner}).sort({createdAt: -1}).limit(500).lean();
  const chunks = records.map(c => ({fileId: String(c.fileId), filename: c.filename,
    index: c.index, start: c.start, end: c.end, text: c.text, embedding: c.embedding}));
  return python(answer ? 'answer' : 'retrieve', {query, top_k: topK, chunks});
}

/** Remove orphaned RAG chunks when an owner deletes a file. */
export async function removeFileIndex(owner, fileId) {await RagChunk.deleteMany({owner, fileId});}

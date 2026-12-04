/** Step-09 gateway safety regression tests. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
test('multimodal endpoint requires authentication',()=>{
  assert.match(readFileSync('src/routes/multimodal.routes.js','utf8'),/authenticate,analyzeMultimodal/);
});
test('gateway reads only user-owned images and owner-scoped RAG context',()=>{
  const src=readFileSync('src/services/multimodal.service.js','utf8');
  assert.match(src,/readOwnedFileBuffer\(owner, fileId\)/);
  assert.match(src,/queryIndex\(owner,/);
  assert.match(src,/5_000_000/);
});

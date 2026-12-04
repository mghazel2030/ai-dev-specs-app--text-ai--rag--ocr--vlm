/** Step-08 static contract smoke checks: routes require authentication and ownership gateway. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
test('Step-08 vision routes require authentication',()=>{
  const routes=readFileSync('src/routes/vision.routes.js','utf8');
  assert.match(routes,/authenticate,analyzeImage/);
  assert.match(routes,/authenticate,indexImage/);
});
test('Step-08 image gateway verifies ownership before OCR',()=>{
  const service=readFileSync('src/services/vision.service.js','utf8');
  assert.match(service,/readOwnedFileBuffer\(owner, fileId\)/);
  assert.match(service,/RagChunk.deleteMany\(\{owner,fileId\}\)/);
});

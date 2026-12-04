/** @file step18-rag-validation.test.js | Public RAG validation HTTP contracts | M. Ghazel */
import test from 'node:test';
import assert from 'node:assert/strict';
import {errorHandler} from '../src/middleware/error-handler.js';
function run(error){let code,body;const req={method:'POST',originalUrl:'/api/v1/rag/files/123/index'};const res={headersSent:false,status(n){code=n;return this},json(v){body=v;return this}};const old=console.error;console.error=()=>{};try{errorHandler(error,req,res,()=>{})}finally{console.error=old}return {code,body};}
for(const [status,code] of [[413,'RAG_FILE_TOO_LARGE'],[415,'RAG_UNSUPPORTED_FILE_TYPE'],[422,'RAG_INVALID_ENCODING']]){
  test(`RAG validation ${code} maps to HTTP ${status}`,()=>{const e=Object.assign(new Error('Safe actionable message'),{statusCode:status,code});const r=run(e);assert.equal(r.code,status);assert.equal(r.body.error.code,code);assert.equal(r.body.error.message,'Safe actionable message')});
}
test('unexpected error remains redacted',()=>{const r=run(new Error('Internal secret'));assert.equal(r.code,500);assert.equal(r.body.error.message,'An unexpected server error occurred.')});

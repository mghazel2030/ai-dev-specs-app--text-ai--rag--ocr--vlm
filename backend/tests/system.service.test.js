import test from "node:test";import assert from "node:assert/strict";import {getApiInfo,getHealthStatus} from "../src/services/system.service.js";
test("isolated Step-11 health is degraded without DB",()=>{const h=getHealthStatus();assert.equal(h.step,"Step-11");assert.equal(h.status,"degraded");assert.equal(h.database,"disconnected")});
test("Step-11 metadata advertises artifact intelligence",()=>{const i=getApiInfo();assert.equal(i.version,"1.0.0");assert.ok(i.capabilities.includes("python-ai-gateway"));assert.ok(i.capabilities.includes("code-document-intelligence"))});

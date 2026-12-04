/**
 * @file system.service.js
 * @overview Existing backend/src/services/system.service.js module retained for the final capstone release.
 * @tableOfContents getHealthStatus(...); getApiInfo(...)
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/** @file system.service.js @overview Step-11 public system metadata and database-aware health. */
import {isDatabaseConnected} from "../config/database.js";export function getHealthStatus(){return {status:isDatabaseConnected()?"ok":"degraded",service:"ai-devspecs-api",step:"Step-11",database:isDatabaseConnected()?"connected":"disconnected",timestamp:new Date().toISOString()};}export function getApiInfo(){return {name:"AI DevSpecs API",version:"1.0.0",apiVersion:"v1",capabilities:["system-health","project-crud","mongodb-persistence","jwt-authentication","gridfs-file-management","python-ai-gateway","nlp-llm-analysis", "code-document-intelligence","rag-vector-retrieval","grounded-answer","image-ocr","visual-rag-indexing","multimodal-vlm-analysis","request-observability","production-release"]};}

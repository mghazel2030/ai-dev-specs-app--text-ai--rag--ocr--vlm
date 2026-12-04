/**
 * @file ai.controller.js
 * @overview Existing backend/src/controllers/ai.controller.js module retained for the final capstone release.
 * @tableOfContents aiHealth(...); analyze(...); analyzeStoredFile(...)
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/** @file ai.controller.js @overview Authenticated Step-06 text and persistent-file AI gateway controllers. */
import {analyzeArtifact,analyzeText,getAiHealth} from '../services/ai.service.js';
import {readOwnedFileBuffer} from '../services/file.service.js';
export async function aiHealth(_req,res,next){try{res.json(await getAiHealth())}catch(error){next(error)}}
export async function analyze(req,res,next){try{res.json({success:true,data:await analyzeText(req.body)})}catch(error){next(error)}}
export async function analyzeStoredFile(req,res,next){try{const item=await readOwnedFileBuffer(req.user.id,req.params.fileId);if(!item)return res.status(404).json({error:{message:'File not found.'}});const payload={filename:item.file.originalName,mime_type:item.file.mimeType,content_base64:item.buffer.toString('base64'),task:req.body?.task??'review',prompt:req.body?.prompt??'Review this artifact and identify its purpose, structure, risks, and practical improvements.'};res.json({success:true,data:await analyzeArtifact(payload)})}catch(error){next(error)}}

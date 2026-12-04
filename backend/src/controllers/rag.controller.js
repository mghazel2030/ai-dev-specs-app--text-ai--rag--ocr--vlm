/**
 * @file rag.controller.js
 * @overview Existing backend/src/controllers/rag.controller.js module retained for the final capstone release.
 * @tableOfContents indexStoredFile(...); searchIndex(...); answerFromIndex(...)
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/** @file rag.controller.js @overview Protected indexing, retrieval and grounded-answer HTTP handlers. */
import {indexFile, queryIndex} from '../services/rag.service.js';
export async function indexStoredFile(req, res, next) {
  try {const result = await indexFile(req.user.id, req.params.fileId);
    if (!result) return res.status(404).json({success:false,error:{message:'File not found.'}});
    res.json({success:true,data:result});} catch (error) {next(error);}
}
export async function searchIndex(req, res, next) {
  try {res.json({success:true,data:await queryIndex(req.user.id, req.body ?? {})});}
  catch(error) {next(error);}
}
export async function answerFromIndex(req, res, next) {
  try {res.json({success:true,data:await queryIndex(req.user.id, {...req.body, answer:true})});}
  catch(error) {next(error);}
}

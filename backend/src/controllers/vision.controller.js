/**
 * @file vision.controller.js
 * @overview Existing backend/src/controllers/vision.controller.js module retained for the final capstone release.
 * @tableOfContents analyzeImage(...); indexImage(...)
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/** @file vision.controller.js @overview Step-08 protected image OCR and RAG indexing endpoints. */
import {analyzeOwnedImage,indexImageText} from '../services/vision.service.js';
/** Return OCR evidence for an image owned by the signed-in user. */
export async function analyzeImage(req,res,next){
  try {const data=await analyzeOwnedImage(req.user.id,req.params.fileId);
    if(!data)return res.status(404).json({success:false,error:{message:'File not found.'}});
    return res.json({success:true,data});}catch(error){next(error);}
}
/** Persist OCR chunks into the existing owner-scoped Step-07 retrieval store. */
export async function indexImage(req,res,next){
  try {const data=await indexImageText(req.user.id,req.params.fileId);
    if(!data)return res.status(404).json({success:false,error:{message:'File not found.'}});
    return res.json({success:true,data});}catch(error){next(error);}
}

/**
 * @file multimodal.controller.js
 * @overview Existing backend/src/controllers/multimodal.controller.js module retained for the final capstone release.
 * @tableOfContents analyzeMultimodal(...)
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/** @file multimodal.controller.js @overview Authenticated Step-09 VLM gateway controller. */
import {analyzeOwnedVisual} from '../services/multimodal.service.js';
/** Return visual reasoning for an owned image and optionally owner-scoped retrieval evidence. */
export async function analyzeMultimodal(req,res,next) {
  try {
    const data = await analyzeOwnedVisual(req.user.id,req.params.fileId,req.body ?? {});
    if (!data) return res.status(404).json({success:false,error:{message:'File not found.'}});
    return res.json({success:true,data});
  } catch (error) { next(error); }
}

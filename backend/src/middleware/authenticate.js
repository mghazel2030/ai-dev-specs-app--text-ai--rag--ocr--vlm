/**
 * @file authenticate.js
 * @overview Existing backend/src/middleware/authenticate.js module retained for the final capstone release.
 * @tableOfContents authenticate(...)
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/** @file authenticate.js @overview Bearer-token authentication middleware. */
import {getPublicUser,verifyAccessToken} from "../services/auth.service.js";
export async function authenticate(req,res,next){try{const h=req.get("authorization")??"";if(!h.startsWith("Bearer "))return res.status(401).json({success:false,error:{code:"AUTH_REQUIRED",message:"Authentication is required."}});const payload=verifyAccessToken(h.slice(7));const user=await getPublicUser(payload.sub);if(!user)return res.status(401).json({success:false,error:{code:"INVALID_TOKEN",message:"Authentication token is no longer valid."}});req.user=user;next();}catch{return res.status(401).json({success:false,error:{code:"INVALID_TOKEN",message:"Authentication token is invalid or expired."}});}}

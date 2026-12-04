/**
 * @file auth.controller.js
 * @overview Existing backend/src/controllers/auth.controller.js module retained for the final capstone release.
 * @tableOfContents register(...); login(...); me(...); bad(...)
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/** @file auth.controller.js @overview HTTP controllers for registration, login, and session inspection. */
import {loginUser,registerUser} from "../services/auth.service.js";import {validateLogin,validateRegistration} from "../validators/auth.validator.js";
const bad=(res,errors)=>res.status(400).json({success:false,error:{code:"VALIDATION_ERROR",message:errors.join(" "),details:errors}});
export async function register(req,res,next){try{const e=validateRegistration(req.body);if(e.length)return bad(res,e);res.status(201).json({success:true,data:await registerUser(req.body)});}catch(e){next(e)}}
export async function login(req,res,next){try{const e=validateLogin(req.body);if(e.length)return bad(res,e);res.json({success:true,data:await loginUser(req.body)});}catch(e){next(e)}}
export function me(req,res){res.json({success:true,data:{user:req.user}})}

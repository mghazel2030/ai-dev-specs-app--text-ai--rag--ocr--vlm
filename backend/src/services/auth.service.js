/**
 * @file auth.service.js
 * @overview Existing backend/src/services/auth.service.js module retained for the final capstone release.
 * @tableOfContents registerUser(...); loginUser(...); verifyAccessToken(...); getPublicUser(...); publicUser(...); tokenFor(...)
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/** @file auth.service.js @overview Password hashing, user authentication, and JWT issuance. @author M. Ghazel */
import bcrypt from "bcryptjs";import jwt from "jsonwebtoken";import {env} from "../config/env.js";import {User} from "../models/user.model.js";
const publicUser=(u)=>({id:u._id.toString(),name:u.name,email:u.email,createdAt:u.createdAt});
const tokenFor=(u)=>jwt.sign({sub:u._id.toString(),email:u.email},env.jwtSecret,{expiresIn:env.jwtExpiresIn});
export async function registerUser({name,email,password}){if(await User.exists({email:email.toLowerCase()})){const e=new Error("An account with this email already exists.");e.statusCode=409;throw e;}const passwordHash=await bcrypt.hash(password,12);const u=await User.create({name:name.trim(),email:email.trim().toLowerCase(),passwordHash});return {user:publicUser(u),token:tokenFor(u)};}
export async function loginUser({email,password}){const u=await User.findOne({email:email.trim().toLowerCase()}).select("+passwordHash");if(!u||!(await bcrypt.compare(password,u.passwordHash))){const e=new Error("Invalid email or password.");e.statusCode=401;throw e;}return {user:publicUser(u),token:tokenFor(u)};}
export function verifyAccessToken(token){return jwt.verify(token,env.jwtSecret);}
export async function getPublicUser(id){const u=await User.findById(id);return u?publicUser(u):null;}

/**
 * @file auth.validator.js
 * @overview Existing backend/src/validators/auth.validator.js module retained for the final capstone release.
 * @tableOfContents validateRegistration(...); validateLogin(...)
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/** @file auth.validator.js @overview Pure validation helpers for authentication payloads. */
export function validateRegistration(input={}){const e=[];if(typeof input.name!=="string"||input.name.trim().length<2)e.push("Name must contain at least 2 characters.");if(typeof input.email!=="string"||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email))e.push("A valid email address is required.");if(typeof input.password!=="string"||input.password.length<8)e.push("Password must contain at least 8 characters.");return e;}
export function validateLogin(input={}){const e=[];if(!input.email)e.push("Email is required.");if(!input.password)e.push("Password is required.");return e;}

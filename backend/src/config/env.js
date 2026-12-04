/**
 * @file env.js
 * @overview Existing backend/src/config/env.js module retained for the final capstone release.
 * @tableOfContents required(...)
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/** @file env.js @overview Centralized Step-06 environment configuration. @author M. Ghazel @updated 2026-10-07 */
const requiredInProduction=["CLIENT_ORIGIN","MONGODB_URI","JWT_SECRET","AI_SERVICE_URL"];
function required(name,fallback=""){const value=process.env[name]??fallback;if(process.env.NODE_ENV==="production"&&requiredInProduction.includes(name)&&!value)throw new Error(`Missing required production environment variable: ${name}`);return value;}
export const env=Object.freeze({nodeEnv:process.env.NODE_ENV??"development",port:Number(process.env.PORT??3001),clientOrigin:required("CLIENT_ORIGIN","http://localhost:5173"),mongoUri:required("MONGODB_URI"),mongoDbName:process.env.MONGODB_DB_NAME??"ai_devspecs",jwtSecret:required("JWT_SECRET","development-only-change-me"),jwtExpiresIn:process.env.JWT_EXPIRES_IN??"2h",maxUploadBytes:Number(process.env.MAX_UPLOAD_BYTES??10485760),aiServiceUrl:required("AI_SERVICE_URL","http://127.0.0.1:8000").replace(/\/$/,""),aiRequestTimeoutMs:Number(process.env.AI_REQUEST_TIMEOUT_MS??60000)});

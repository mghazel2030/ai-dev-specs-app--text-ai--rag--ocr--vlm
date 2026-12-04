/**
 * @file file.controller.js
 * @overview Existing backend/src/controllers/file.controller.js module retained for the final capstone release.
 * @tableOfContents uploadFile(...); getFiles(...); downloadFile(...); deleteFile(...)
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/** @file file.controller.js @overview Authenticated file upload/list/download/delete controllers. */
import {downloadStream,findOwnedFile,listFiles,removeFile,storeFile} from "../services/file.service.js";
import {removeFileIndex} from "../services/rag.service.js";
const view=f=>({id:(f._id??f.id).toString(),originalName:f.originalName,mimeType:f.mimeType,size:f.size,createdAt:f.createdAt});
export async function uploadFile(req,res,next){try{if(!req.file)return res.status(400).json({success:false,error:{code:"FILE_REQUIRED",message:"Choose a file to upload."}});const f=await storeFile(req.user.id,req.file);res.status(201).json({success:true,data:view(f)});}catch(e){next(e)}}
export async function getFiles(req,res,next){try{res.json({success:true,data:(await listFiles(req.user.id)).map(view)});}catch(e){next(e)}}
export async function downloadFile(req,res,next){try{const f=await findOwnedFile(req.user.id,req.params.id);if(!f)return res.status(404).json({success:false,error:{code:"FILE_NOT_FOUND",message:"File not found."}});res.setHeader("Content-Type",f.mimeType);res.setHeader("Content-Disposition",`attachment; filename*=UTF-8''${encodeURIComponent(f.originalName)}`);downloadStream(f.gridFsId).on("error",next).pipe(res);}catch(e){next(e)}}
export async function deleteFile(req,res,next){try{if(!(await removeFile(req.user.id,req.params.id)))return res.status(404).json({success:false,error:{code:"FILE_NOT_FOUND",message:"File not found."}});await removeFileIndex(req.user.id,req.params.id);res.status(204).end();}catch(e){next(e)}}

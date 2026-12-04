/**
 * @file file.service.js
 * @overview Existing backend/src/services/file.service.js module retained for the final capstone release.
 * @tableOfContents storeFile(...); removeFile(...); downloadStream(...); readOwnedFileBuffer(...); bucket(...); listFiles(...); findOwnedFile(...)
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/** @file file.service.js @overview Step-06 persistent GridFS storage plus owned-file buffering for AI analysis. */
import mongoose from "mongoose";import {FileAsset} from "../models/file.model.js";
const bucket=()=>new mongoose.mongo.GridFSBucket(mongoose.connection.db,{bucketName:"uploads"});
export async function storeFile(owner,file){const id=new mongoose.Types.ObjectId();await new Promise((resolve,reject)=>{const s=bucket().openUploadStreamWithId(id,file.originalname,{contentType:file.mimetype,metadata:{owner}});s.on("error",reject);s.on("finish",resolve);s.end(file.buffer)});return FileAsset.create({owner,gridFsId:id,originalName:file.originalname,mimeType:file.mimetype,size:file.size});}
export const listFiles=(owner)=>FileAsset.find({owner}).sort({createdAt:-1}).lean();
export const findOwnedFile=(owner,id)=>FileAsset.findOne({_id:id,owner});
export async function removeFile(owner,id){const f=await findOwnedFile(owner,id);if(!f)return false;await bucket().delete(f.gridFsId);await f.deleteOne();return true;}
export function downloadStream(gridFsId){return bucket().openDownloadStream(gridFsId);}

export async function readOwnedFileBuffer(owner,id){const file=await findOwnedFile(owner,id);if(!file)return null;const chunks=[];await new Promise((resolve,reject)=>{const stream=downloadStream(file.gridFsId);stream.on('data',chunk=>chunks.push(chunk));stream.on('error',reject);stream.on('end',resolve)});return {file,buffer:Buffer.concat(chunks)};}

/**
 * @file file.model.js
 * @overview Existing backend/src/models/file.model.js module retained for the final capstone release.
 * @tableOfContents Styles, module declarations, or exported interfaces
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/** @file file.model.js @overview Metadata for GridFS-backed user uploads. @author M. Ghazel */
import mongoose from "mongoose";
const fileSchema=new mongoose.Schema({
 owner:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true,index:true},
 gridFsId:{type:mongoose.Schema.Types.ObjectId,required:true,unique:true},
 originalName:{type:String,required:true,trim:true},
 mimeType:{type:String,required:true},
 size:{type:Number,required:true,min:0},
},{timestamps:true});
export const FileAsset=mongoose.models.FileAsset ?? mongoose.model("FileAsset",fileSchema);

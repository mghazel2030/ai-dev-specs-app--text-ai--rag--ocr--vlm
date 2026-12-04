/**
 * @file user.model.js
 * @overview Existing backend/src/models/user.model.js module retained for the final capstone release.
 * @tableOfContents Styles, module declarations, or exported interfaces
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/** @file user.model.js @overview Persistent local-auth user model. @author M. Ghazel */
import mongoose from "mongoose";
const userSchema=new mongoose.Schema({
 name:{type:String,required:true,trim:true,minlength:2,maxlength:80},
 email:{type:String,required:true,unique:true,trim:true,lowercase:true,index:true},
 passwordHash:{type:String,required:true,select:false},
},{timestamps:true});
export const User=mongoose.models.User ?? mongoose.model("User",userSchema);

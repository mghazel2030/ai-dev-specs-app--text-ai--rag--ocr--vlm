/**
 * @file file.routes.js
 * @overview Existing backend/src/routes/file.routes.js module retained for the final capstone release.
 * @tableOfContents Styles, module declarations, or exported interfaces
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/** @file file.routes.js @overview Protected Step-04 GridFS file endpoints. */
import {Router} from "express";import multer from "multer";import {env} from "../config/env.js";import {authenticate} from "../middleware/authenticate.js";import {deleteFile,downloadFile,getFiles,uploadFile} from "../controllers/file.controller.js";const r=Router();const upload=multer({storage:multer.memoryStorage(),limits:{fileSize:env.maxUploadBytes}});r.use(authenticate);r.get("/",getFiles);r.post("/",upload.single("file"),uploadFile);r.get("/:id/download",downloadFile);r.delete("/:id",deleteFile);export default r;

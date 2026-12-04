/**
 * @file index.js
 * @overview Existing backend/src/routes/index.js module retained for the final capstone release.
 * @tableOfContents Styles, module declarations, or exported interfaces
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
import multimodalRoutes from './multimodal.routes.js';
import visionRoutes from './vision.routes.js';
/** @file index.js @overview Version-1 API route composition for Step-05. */
import {Router} from "express";import aiRoutes from "./ai.routes.js";import authRoutes from "./auth.routes.js";import fileRoutes from "./file.routes.js";import projectRoutes from "./project.routes.js";import systemRoutes from "./system.routes.js";import ragRoutes from "./rag.routes.js";const router=Router();router.use("/system",systemRoutes);router.use("/auth",authRoutes);router.use("/projects",projectRoutes);router.use("/files",fileRoutes);router.use("/ai",aiRoutes);router.use("/rag",ragRoutes);router.use("/vision",visionRoutes);router.use("/multimodal",multimodalRoutes);export default router;

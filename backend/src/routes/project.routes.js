/**
 * @file project.routes.js
 * @overview Existing backend/src/routes/project.routes.js module retained for the final capstone release.
 * @tableOfContents Styles, module declarations, or exported interfaces
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/**
 * @file project.routes.js
 * @overview REST routes for Step-03 project CRUD.
 * @author M. Ghazel
 * @updated 2026-10-05
 */
import { Router } from "express";
import {
  createProjectController, deleteProjectController, getProjectController,
  listProjectsController, updateProjectController,
} from "../controllers/project.controller.js";

const router = Router();
router.get("/", listProjectsController);
router.post("/", createProjectController);
router.get("/:id", getProjectController);
router.patch("/:id", updateProjectController);
router.delete("/:id", deleteProjectController);
export default router;

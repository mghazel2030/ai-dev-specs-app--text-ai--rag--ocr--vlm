/**
 * @file system.routes.js
 * @overview Existing backend/src/routes/system.routes.js module retained for the final capstone release.
 * @tableOfContents Styles, module declarations, or exported interfaces
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/**
 * @file system.routes.js
 * @overview REST routes for API health and public service metadata.
 * @author M. Ghazel
 * @updated 2026-10-04
 */
import { Router } from "express";
import {
  apiInfoController,
  healthController,
} from "../controllers/system.controller.js";

const router = Router();

router.get("/health", healthController);
router.get("/info", apiInfoController);

export default router;

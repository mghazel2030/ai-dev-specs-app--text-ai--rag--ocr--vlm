/**
 * @file vision.routes.js
 * @overview Existing backend/src/routes/vision.routes.js module retained for the final capstone release.
 * @tableOfContents Styles, module declarations, or exported interfaces
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/** @file vision.routes.js @overview Authenticated Step-08 image processing routes. */
import {Router} from 'express';
import {authenticate} from '../middleware/authenticate.js';
import {analyzeImage,indexImage} from '../controllers/vision.controller.js';
const router=Router();
router.post('/files/:fileId/analyze',authenticate,analyzeImage);
router.post('/files/:fileId/index',authenticate,indexImage);
export default router;

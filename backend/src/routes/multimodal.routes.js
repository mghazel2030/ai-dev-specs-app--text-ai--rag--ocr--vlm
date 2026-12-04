/**
 * @file multimodal.routes.js
 * @overview Existing backend/src/routes/multimodal.routes.js module retained for the final capstone release.
 * @tableOfContents Styles, module declarations, or exported interfaces
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/** @file multimodal.routes.js @overview Step-09 authenticated visual-language API. */
import {Router} from 'express';
import {authenticate} from '../middleware/authenticate.js';
import {analyzeMultimodal} from '../controllers/multimodal.controller.js';
const router=Router();
router.post('/files/:fileId/analyze',authenticate,analyzeMultimodal);
export default router;

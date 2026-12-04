/**
 * @file ai.routes.js
 * @overview Existing backend/src/routes/ai.routes.js module retained for the final capstone release.
 * @tableOfContents Styles, module declarations, or exported interfaces
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/** @file ai.routes.js @overview Step-06 AI gateway: health, text analysis, and stored-artifact intelligence. */
import {Router} from 'express';import {aiHealth,analyze,analyzeStoredFile} from '../controllers/ai.controller.js';import {authenticate} from '../middleware/authenticate.js';const router=Router();router.get('/health',aiHealth);router.post('/analyze',authenticate,analyze);router.post('/files/:fileId/analyze',authenticate,analyzeStoredFile);export default router;

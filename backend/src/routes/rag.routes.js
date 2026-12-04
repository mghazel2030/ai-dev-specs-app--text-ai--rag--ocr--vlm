/**
 * @file rag.routes.js
 * @overview Existing backend/src/routes/rag.routes.js module retained for the final capstone release.
 * @tableOfContents Styles, module declarations, or exported interfaces
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/** @file rag.routes.js @overview Authenticated Step-07 RAG endpoints. */
import {Router} from 'express';
import {authenticate} from '../middleware/authenticate.js';
import {indexStoredFile, searchIndex, answerFromIndex} from '../controllers/rag.controller.js';
const router = Router();
router.use(authenticate);
router.post('/files/:fileId/index', indexStoredFile);
router.post('/search', searchIndex);
router.post('/answer', answerFromIndex);
export default router;

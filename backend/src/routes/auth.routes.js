/**
 * @file auth.routes.js
 * @overview Existing backend/src/routes/auth.routes.js module retained for the final capstone release.
 * @tableOfContents Styles, module declarations, or exported interfaces
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/** @file auth.routes.js @overview Step-04 authentication endpoints. */
import {Router} from "express";import {login,me,register} from "../controllers/auth.controller.js";import {authenticate} from "../middleware/authenticate.js";const r=Router();r.post("/register",register);r.post("/login",login);r.get("/me",authenticate,me);export default r;

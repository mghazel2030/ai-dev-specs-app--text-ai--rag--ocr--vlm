/**
 * @file system.controller.js
 * @overview Existing backend/src/controllers/system.controller.js module retained for the final capstone release.
 * @tableOfContents healthController(...); apiInfoController(...)
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/**
 * @file system.controller.js
 * @overview HTTP controllers for Step-02 system endpoints.
 * @author M. Ghazel
 * @updated 2026-10-04
 */
import { getApiInfo, getHealthStatus } from "../services/system.service.js";

/**
 * Respond to a health-check request.
 *
 * @param {import("express").Request} _req - Express request (unused).
 * @param {import("express").Response} res - Express response.
 * @returns {void}
 */
export function healthController(_req, res) {
  res.status(200).json({
    success: true,
    data: getHealthStatus(),
  });
}

/**
 * Respond with public API metadata.
 *
 * @param {import("express").Request} _req - Express request (unused).
 * @param {import("express").Response} res - Express response.
 * @returns {void}
 */
export function apiInfoController(_req, res) {
  res.status(200).json({
    success: true,
    data: getApiInfo(),
  });
}

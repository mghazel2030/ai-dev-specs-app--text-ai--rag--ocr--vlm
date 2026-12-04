/**
 * @file not-found.js
 * @overview Existing backend/src/middleware/not-found.js module retained for the final capstone release.
 * @tableOfContents notFoundHandler(...)
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/**
 * @file not-found.js
 * @overview JSON 404 middleware for unknown API routes.
 * @author M. Ghazel
 * @updated 2026-10-04
 */

/**
 * Return a consistent JSON response for an unmatched route.
 *
 * @param {import("express").Request} req - Express request.
 * @param {import("express").Response} res - Express response.
 * @returns {void}
 */
export function notFoundHandler(req, res) {
  res.status(404).json({
    success: false,
    error: {
      code: "ROUTE_NOT_FOUND",
      message: `No route matches ${req.method} ${req.originalUrl}`,
    },
  });
}

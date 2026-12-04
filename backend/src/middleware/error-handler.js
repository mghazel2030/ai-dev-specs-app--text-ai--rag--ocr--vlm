
/**
 * @file error-handler.js
 * @overview Centralized Express API error handling.
 *
 * Responsibilities:
 *   1. Handle unexpected application errors.
 *   2. Preserve safe, explicitly classified service errors.
 *   3. Return consistent JSON responses.
 *   4. Avoid exposing internal stack traces or credentials.
 *   5. Prevent accidental responses after headers are sent.
 *
 * Processing workflow:
 *   Route/controller
 *       -> Error propagated to middleware
 *       -> Classify error
 *       -> Log diagnostic information
 *       -> Return standardized JSON response
 *
 * @author M. Ghazel
 * @updated 2026-10-16
 * @submission AI DevSpecs App - Capstone Project.
 */

/**
 * Convert application errors into stable JSON API responses.
 *
 * @param {Error} error - Error propagated by Express.
 * @param {import("express").Request} req - Express request.
 * @param {import("express").Response} res - Express response.
 * @param {import("express").NextFunction} next - Express callback.
 * @returns {void}
 */
export function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  // Only explicitly classified AI-service failures receive
  // the public SERVICE_UNAVAILABLE response.
  const isAiServiceFailure =
    error?.code === "AI_SERVICE_UNAVAILABLE";

  const ragValidationCodes = new Set([
    "RAG_FILE_TOO_LARGE", "RAG_UNSUPPORTED_FILE_TYPE", "RAG_INVALID_ENCODING",
  ]);
  const isRagValidation = ragValidationCodes.has(error?.code) &&
    [413, 415, 422].includes(error?.statusCode);
  const statusCode = isAiServiceFailure ? 503 : isRagValidation ? error.statusCode : 500;

  const publicCode = isAiServiceFailure
    ? "AI_SERVICE_UNAVAILABLE"
    : isRagValidation ? error.code : "INTERNAL_SERVER_ERROR";

  const publicMessage = isAiServiceFailure
    ? "The AI service is temporarily unavailable. Please try again shortly."
    : isRagValidation ? error.message : "An unexpected server error occurred.";

  // Log enough context for troubleshooting without logging
  // request bodies, authorization headers or credentials.
  console.error("[AI DevSpecs API] Request failed", {
    method: req.method,
    path: req.originalUrl,
    statusCode,
    errorName: error?.name,
    errorCode: error?.code,
    upstreamStatus: error?.upstreamStatus,
    message: error?.message,
  });

  res.status(statusCode).json({
    success: false,
    error: {
      code: publicCode,
      message: publicMessage,
    },
  });
}

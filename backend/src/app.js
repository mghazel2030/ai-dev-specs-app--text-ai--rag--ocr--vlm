/**
 * @file app.js
 * @overview Existing backend/src/app.js module retained for the final capstone release.
 * @tableOfContents createApp(...)
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/**
 * @file app.js
 * @overview Express application factory/configuration for AI DevSpecs API.
 * @author M. Ghazel
 * @updated 2026-10-04
 *
 * Processing flow:
 * 1. Create the Express application.
 * 2. Configure CORS and JSON parsing.
 * 3. Mount versioned REST routes.
 * 4. Register 404 handling.
 * 5. Register the final error boundary.
 */
import cors from "cors";
import express from "express";

import { env } from "./config/env.js";
import { errorHandler } from "./middleware/error-handler.js";
import { notFoundHandler } from "./middleware/not-found.js";
import apiRoutes from "./routes/index.js";
import { requestTelemetry } from "./middleware/request-telemetry.js";

/**
 * Create and configure the Express application.
 *
 * @returns {import("express").Express} Configured Express application.
 */
export function createApp() {
  const app = express();

  app.disable("x-powered-by");
  app.use(requestTelemetry);
  app.use(
    cors({
      origin: env.clientOrigin,
    }),
  );
  app.use(express.json({ limit: "1mb" }));

  app.get("/", (_req, res) => {
    res.status(200).json({
      success: true,
      message: "AI DevSpecs API",
      api: "/api/v1",
    });
  });

  app.use("/api/v1", apiRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

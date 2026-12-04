/**
 * @file server.js
 * @overview Existing backend/src/server.js module retained for the final capstone release.
 * @tableOfContents start(...); shutdown(...)
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/**
 * @file server.js
 * @overview Step-03 API process entry point.
 * @author M. Ghazel
 * @updated 2026-10-05
 *
 * Flow: connect to MongoDB -> create Express app -> listen for HTTP traffic.
 * The server fails fast when the database cannot be reached.
 */
import { createApp } from "./app.js";
import { connectDatabase, disconnectDatabase } from "./config/database.js";
import { env } from "./config/env.js";

/**
 * Start the authenticated API after establishing its database connection.
 *
 * @returns {Promise<void>} Resolves after startup scheduling; exits on failure.
 * @notes Flow: connect Atlas -> create Express -> bind port -> register shutdown hooks.
 */
async function start() {
  try {
    await connectDatabase();
    const app = createApp();
    const server = app.listen(env.port, "0.0.0.0", () => {
      console.log(`AI DevSpecs API listening on port ${env.port} (${env.nodeEnv})`);
      console.log(`MongoDB database: ${env.mongoDbName}`);
    });

    const shutdown = async () => {
      server.close(async () => {
        await disconnectDatabase();
        process.exit(0);
      });
    };
    process.on("SIGTERM", shutdown);
    process.on("SIGINT", shutdown);
  } catch (error) {
    console.error("Failed to start AI DevSpecs API:", error);
    process.exit(1);
  }
}
start();

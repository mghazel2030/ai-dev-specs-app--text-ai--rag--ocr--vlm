/**
 * @file database.js
 * @overview Existing backend/src/config/database.js module retained for the final capstone release.
 * @tableOfContents connectDatabase(...); disconnectDatabase(...); isDatabaseConnected(...)
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/**
 * @file database.js
 * @overview MongoDB Atlas connection lifecycle using Mongoose.
 * @author M. Ghazel
 * @updated 2026-10-05
 */
import mongoose from "mongoose";
import { env } from "./env.js";

/**
 * Connect the API process to MongoDB.
 *
 * @returns {Promise<typeof mongoose>} Connected Mongoose instance.
 * @throws {Error} When MONGODB_URI is missing or MongoDB cannot be reached.
 */
export async function connectDatabase() {
  if (!env.mongoUri) {
    throw new Error("MONGODB_URI is required before connecting to MongoDB.");
  }
  mongoose.set("strictQuery", true);
  await mongoose.connect(env.mongoUri, {
    dbName: env.mongoDbName,
    serverSelectionTimeoutMS: 10000,
  });
  return mongoose;
}

/** Close the active MongoDB connection. */
export async function disconnectDatabase() {
  await mongoose.disconnect();
}

/** @returns {boolean} True only when Mongoose is connected. */
export function isDatabaseConnected() {
  return mongoose.connection.readyState === 1;
}

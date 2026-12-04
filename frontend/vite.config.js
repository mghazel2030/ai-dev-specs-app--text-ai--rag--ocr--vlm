/**
 * @file vite.config.js
 * @overview Vite configuration for the AI DevSpecs React frontend.
 * @author M. Ghazel
 * @updated 2026-10-04
 *
 * Purpose:
 * - Enable the React JSX transformation and Fast Refresh.
 * - Keep the frontend build deterministic for local and CI environments.
 */
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
});

/**
 * @file structure.test.js
 * @overview Source-level smoke tests for the Step-02 frontend integration.
 * @author M. Ghazel
 * @updated 2026-10-04
 */
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

describe("Step-02 frontend foundation", () => {
  it("defines the AI DevSpecs application identity", () => {
    const header = readFileSync(
      resolve("src/components/AppHeader.jsx"),
      "utf8",
    );
    expect(header).toContain("AI DevSpecs App");
  });

  it("defines the versioned Express health endpoint", () => {
    const api = readFileSync(resolve("src/services/api.js"), "utf8");
    expect(api).toContain("/api/v1/system/health");
    expect(api).toContain("VITE_API_BASE_URL");
  });

  it("renders backend connectivity in the dashboard", () => {
    const dashboard = readFileSync(
      resolve("src/pages/DashboardPage.jsx"),
      "utf8",
    );
    expect(dashboard).toContain("ApiStatusCard");
  });
});

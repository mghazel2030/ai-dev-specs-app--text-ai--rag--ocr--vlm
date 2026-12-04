/** @file step16.test.js | Step-16 regression contracts | M. Ghazel | 2026-10-19 */
import { describe, it, expect, vi, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fetchDirectAiHealth } from "../src/services/aiHealth.js";
const read = (p) => readFileSync(p, "utf8");
afterEach(() => vi.unstubAllGlobals());
describe("Step-16 direct Python wake and usability", () => {
  it("validates a successful direct health response", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ success: true, data: { status: "ok" } }),
      }),
    );
    expect((await fetchDirectAiHealth()).data.status).toBe("ok");
    expect(fetch).toHaveBeenCalledWith(
      expect.stringContaining("/api/v1/health"),
      expect.objectContaining({ credentials: "omit", method: "GET" }),
    );
  });
  it("rejects an HTTP error", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: false, status: 503 }),
    );
    await expect(fetchDirectAiHealth()).rejects.toThrow("HTTP 503");
  });
  it("rejects a false-positive health response", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ success: true, data: { status: "down" } }),
      }),
    );
    await expect(fetchDirectAiHealth()).rejects.toThrow("did not report ready");
  });
  it("places startup before workspaces", () => {
    const c = read("src/pages/DashboardPage.jsx");
    expect(c.indexOf('id="service-status"')).toBeLessThan(
      c.indexOf("Your workspaces"),
    );
  });
  it("has a direct wake action and safe fallback navigation", () => {
    const c = read("src/components/ApiStatusCard.jsx");
    expect(c).toContain("fetchDirectAiHealth(120000)");
    expect(c).toContain('rel="noopener noreferrer"');
    // Step-17: The wake-up control now uses a broader label because
    // the readiness panel covers both Express and Python AI services.
    expect(c).toContain("Wake / Check AI Services");
  });
  it("uses the requested logo and OCR action styling", () => {
    expect(read("src/components/AppHeader.jsx")).toContain(
      "ai-devspecs-logo.png",
    );
    expect(read("src/components/VisionWorkspace.jsx")).toContain("ocr-actions");
    expect(read("src/components/VisionWorkspace.jsx")).toContain("blue-button");
  });
});

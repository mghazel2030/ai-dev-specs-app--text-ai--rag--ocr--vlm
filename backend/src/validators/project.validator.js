/**
 * @file project.validator.js
 * @overview Existing backend/src/validators/project.validator.js module retained for the final capstone release.
 * @tableOfContents validateProjectInput(...)
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/**
 * @file project.validator.js
 * @overview Lightweight request validation for project create/update operations.
 * @author M. Ghazel
 * @updated 2026-10-05
 */
const allowedStatuses = new Set(["planned", "active", "completed", "archived"]);

export function validateProjectInput(payload, { partial = false } = {}) {
  const errors = [];
  if (!partial || Object.hasOwn(payload, "name")) {
    if (typeof payload.name !== "string" || payload.name.trim().length < 2) {
      errors.push("name must be a string containing at least 2 characters");
    }
  }
  if (Object.hasOwn(payload, "description") && typeof payload.description !== "string") {
    errors.push("description must be a string");
  }
  if (Object.hasOwn(payload, "status") && !allowedStatuses.has(payload.status)) {
    errors.push("status must be planned, active, completed, or archived");
  }
  if (Object.hasOwn(payload, "tags") && !Array.isArray(payload.tags)) {
    errors.push("tags must be an array");
  }
  return errors;
}

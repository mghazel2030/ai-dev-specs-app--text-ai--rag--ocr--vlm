import test from "node:test";
import assert from "node:assert/strict";
import { validateProjectInput } from "../src/validators/project.validator.js";

test("valid project payload has no validation errors", () => {
  assert.deepEqual(validateProjectInput({name:"AI DevSpecs",status:"active",tags:["rag"]}), []);
});
test("short name is rejected", () => {
  assert.ok(validateProjectInput({name:"x"}).length > 0);
});
test("invalid status is rejected", () => {
  assert.ok(validateProjectInput({name:"Valid",status:"unknown"}).length > 0);
});

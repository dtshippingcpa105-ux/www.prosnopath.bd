import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import test from "node:test";

test("note-scripts.json matches the notes data", () => {
  assert.doesNotThrow(() => execFileSync(process.execPath, ["make-note-scripts.mjs", "--check"], { stdio: "pipe" }));
});

test("assets/data-index.js matches the data", () => {
  assert.doesNotThrow(() => execFileSync(process.execPath, ["make-data-index.mjs", "--check"], { stdio: "pipe" }));
});

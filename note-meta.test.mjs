import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import test from "node:test";

test("note-meta.json matches the chapters in the notes data", () => {
  assert.doesNotThrow(() => execFileSync(process.execPath, ["make-note-meta.mjs", "--check"], { stdio: "pipe" }));
});

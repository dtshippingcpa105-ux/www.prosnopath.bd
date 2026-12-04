import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { openStudentPilot } from "./server.mjs";

test("issue reports are saved anonymously and only admins can read them", async (t) => {
  const dir = await mkdtemp(join(tmpdir(), "prosnopath-report-"));
  const pilot = await openStudentPilot({ contentRoot: new URL("../", import.meta.url), dbPath: join(dir, "r.sqlite"), adminPassword: "test-admin-password-123" });
  const server = createServer((req, res) => pilot.serve(req, res, req.url));
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const origin = "http://127.0.0.1:" + server.address().port;
  t.after(async () => { await new Promise((r) => server.close(r)); pilot.close(); await rm(dir, { recursive: true, force: true }); });
  const post = (path, body, cookie) => fetch(origin + path, { method: "POST", headers: { "Content-Type": "application/json", Origin: origin, ...(cookie ? { Cookie: cookie } : {}) }, body: JSON.stringify(body) });

  assert.equal((await post("/report", { page: "/notes.html?id=c8-sci-1", kind: "wrong-info", message: "৩ নম্বর প্রশ্নের উত্তর ভুল" })).status, 201);
  assert.equal((await post("/report", { message: "হা" })).status, 400);
  assert.equal((await post("/report", { message: "spam message here", website: "x" })).status, 201); // ফাঁদে পড়লে সংরক্ষণ হয় না
  assert.equal((await post("/report", { page: "https://evil.example/<script>", message: "অদ্ভুত ঠিকানা থেকে রিপোর্ট" })).status, 201);
  assert.equal((await fetch(origin + "/admin/reports")).status, 401);

  const login = await post("/admin/login", { password: "test-admin-password-123" });
  const cookie = login.headers.get("set-cookie").split(";")[0];
  const list = await (await fetch(origin + "/admin/reports", { headers: { Cookie: cookie } })).json();
  assert.equal(list.reports.length, 2);
  assert.equal(list.open, 2);
  const first = list.reports.find((r) => r.kind === "wrong-info");
  assert.equal(first.page, "/notes.html?id=c8-sci-1");
  assert.equal(list.reports.find((r) => r.kind === "other").page, "/");
  assert.equal((await post("/admin/report-status", { id: first.id, status: "done" }, cookie)).status, 200);
  const after = await (await fetch(origin + "/admin/reports", { headers: { Cookie: cookie } })).json();
  assert.equal(after.open, 1);
});

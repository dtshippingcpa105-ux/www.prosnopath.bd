import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { createServer, request } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";
import { normalizePhone, openStudentPilot } from "./server.mjs";

test("phone numbers normalise to one form", () => {
  for (const value of ["01712345678", "০১৭১২৩৪৫৬৭৮", "+8801712345678", "8801712345678", "017-1234-5678", "+880 1712 345678"]) {
    assert.equal(normalizePhone(value), "01712345678", value);
  }
  for (const value of ["0171234567", "01212345678", "learner-one", "", "0171234567890"]) assert.equal(normalizePhone(value), "", value);
});

test("open signup, phone login, results from any page and guest import", async (t) => {
  const dir = await mkdtemp(join(tmpdir(), "prosnopath-progress-"));
  const dbPath = join(dir, "p.sqlite");
  const pilot = await openStudentPilot({ contentRoot: new URL("../", import.meta.url), dbPath });
  const server = createServer((req, res) => pilot.serve(req, res, req.url));
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const origin = "http://127.0.0.1:" + server.address().port;
  t.after(async () => { await new Promise((resolve) => server.close(resolve)); pilot.close(); await rm(dir, { recursive: true, force: true }); });

  function client(path, { cookie, body, status = 200 } = {}) {
    const headers = {};
    if (cookie) headers.Cookie = cookie;
    if (body !== undefined) { headers["Content-Type"] = "application/json"; headers.Origin = origin; }
    return new Promise((resolve, reject) => {
      const req = request(origin + path, { method: body === undefined ? "GET" : "POST", headers }, async (res) => {
        try {
          const chunks = [];
          for await (const chunk of res) chunks.push(chunk);
          const data = JSON.parse(Buffer.concat(chunks).toString("utf8"));
          assert.ok([status].flat().includes(res.statusCode), path + " returned " + res.statusCode + " " + JSON.stringify(data));
          resolve({ data, cookie: res.headers["set-cookie"]?.[0]?.split(";")[0] });
        } catch (error) { reject(error); }
      });
      req.on("error", reject);
      req.end(body === undefined ? undefined : JSON.stringify(body));
    });
  }

  assert.equal((await client("/session")).data.inviteRequired, false);
  await client("/register", { body: { login: "01712345678", password: "short", name: "রাফি", classId: "c9" }, status: 400 });
  await client("/register", { body: { login: "01712345678", password: "pass-1234", name: "", classId: "c9" }, status: 400 });
  await client("/register", { body: { login: "01712345678", password: "pass-1234", name: "রাফি", classId: "x" }, status: 400 });
  const rafi = await client("/register", { body: { login: "০১৭১২-৩৪৫৬৭৮", password: "pass-1234", name: "রাফি", classId: "c9" }, status: 201 });
  assert.match(rafi.data.student.username, /^pp-[a-z0-9]{6}$/);
  assert.equal(rafi.data.student.name, "রাফি");
  assert.equal(rafi.data.student.classId, "c9");
  assert.equal(rafi.data.student.hasPhone, true);
  assert.ok(rafi.data.recoveryCode);
  // একই নম্বরে ভাইবোনের অ্যাকাউন্ট, তিনটির বেশি নয়
  await client("/register", { body: { login: "+8801712345678", password: "mitu-5678", name: "মিতু", classId: "c6" }, status: 201 });
  await client("/register", { body: { login: "01712345678", password: "rumi-5678", name: "রুমি", classId: "c7" }, status: 201 });
  await client("/register", { body: { login: "01712345678", password: "four-5678", name: "চার", classId: "c7" }, status: 409 });
  // নম্বর ডেটাবেসে সরাসরি থাকে না
  const raw = new DatabaseSync(dbPath);
  assert.ok(!JSON.stringify(raw.prepare("SELECT * FROM students").all()).includes("1712345678"));
  raw.close();

  const login = await client("/login", { body: { login: "8801712345678", password: "mitu-5678" } });
  assert.equal(login.data.student.name, "মিতু");
  await client("/login", { body: { login: "01712345678", password: "wrong-pass" }, status: 401 });
  const cookie = (await client("/login", { body: { login: "01712345678", password: "pass-1234" } })).cookie;

  // পাসওয়ার্ড ভুলে গেলে নম্বর + রিকভারি কোড
  const reset = await client("/reset-password", { body: { login: "01712345678", code: rafi.data.recoveryCode, password: "new-pass-99" } });
  assert.equal(reset.data.student.name, "রাফি");
  const cookie2 = (await client("/login", { body: { login: rafi.data.student.username, password: "new-pass-99" } })).cookie;
  await client("/dashboard", { cookie, status: 401 }); // রিসেটে পুরোনো সেশন বন্ধ

  const mistake = { q: "(a+b)² = ?", options: ["a²+b²", "a²+2ab+b²", "2ab", "a+b"], answer: 1, choice: 0, explain: "বর্গের সূত্র" };
  const result = (over = {}) => ({ id: "r" + Math.random().toString(36).slice(2, 12), source: "quiz", itemId: "c9|math|ch3", title: "বীজগাণিতিক রাশি",
    subject: "সাধারণ গণিত", classId: "c9", link: "quiz.html?class=c9&subject=math", total: 10, correct: 4, skipped: 1, seconds: 300, mistakes: [mistake], ...over });
  await client("/results", { cookie: cookie2, body: { result: { ...result(), source: "hack" } }, status: 201 }).then(({ data }) => assert.equal(data.saved, 0));
  await client("/results", { cookie: cookie2, body: { result: { ...result(), link: "javascript:alert(1)" } }, status: 201 });
  await client("/results", { cookie: cookie2, body: { result: result({ source: "career-model", itemId: "full", title: "পূর্ণ মডেল টেস্ট", subject: "চাকরি প্রস্তুতি", total: 20, correct: 17, skipped: 0, mistakes: [] }) }, status: 201 });
  await client("/results", { body: { result: result() }, status: 401 });
  // অতিথি অবস্থার ফল একবারই জমা হয়
  const guest = [result({ completedAt: Date.now() - 86_400_000 }), result({ completedAt: Date.now() - 2 * 86_400_000 }), result({ completedAt: Date.now() + 86_400_000 })];
  assert.equal((await client("/results/import", { cookie: cookie2, body: { results: guest }, status: 201 })).data.saved, 2);
  assert.equal((await client("/results/import", { cookie: cookie2, body: { results: guest }, status: 201 })).data.saved, 0);

  const { overview, student } = (await client("/dashboard", { cookie: cookie2 })).data;
  assert.equal(student.className, "৯ম শ্রেণি");
  assert.equal(overview.goal.target, 10);
  assert.equal(overview.goal.done, (4 + 5) + (17 + 3)); // ভুল লিংকের ফলটি লিংক ছাড়া জমা হয়
  assert.ok(overview.streak >= 3);
  assert.equal(overview.weak[0].title, "বীজগাণিতিক রাশি");
  assert.equal(overview.weak[0].pct, 40);
  assert.equal(overview.next.title, "বীজগাণিতিক রাশি");
  assert.equal(overview.recent[0].source === "quiz" || overview.recent[0].source === "career-model", true);
  assert.ok(overview.recent.every((r) => !r.link.startsWith("javascript")));
  assert.deepEqual(overview.subjects.map((s) => s.name).sort(), ["চাকরি প্রস্তুতি", "সাধারণ গণিত"].sort());
  const open = overview.mistakes.find((m) => m.q === mistake.q);
  assert.ok(open);
  await client("/mistakes/resolve", { cookie: cookie2, body: { source: open.source, q: open.q } });
  assert.ok(!(await client("/dashboard", { cookie: cookie2 })).data.overview.mistakes.some((m) => m.q === mistake.q));

  // প্রোফাইল ও মোবাইল নম্বর যোগ
  const plain = await client("/register", { body: { login: "learner-nine", password: "learner-99", name: "নয়ন", classId: "job" }, status: 201 });
  await client("/profile", { cookie: plain.cookie, body: { name: "নয়ন", classId: "job", phone: "01812345678", current: "bad" }, status: 401 });
  const updated = await client("/profile", { cookie: plain.cookie, body: { name: "নয়ন আহমেদ", classId: "hsc", phone: "01812345678", current: "learner-99" } });
  assert.equal(updated.data.student.hasPhone, true);
  assert.equal(updated.data.student.classId, "hsc");
  assert.equal((await client("/login", { body: { login: "01812345678", password: "learner-99" } })).data.student.username, "learner-nine");
});

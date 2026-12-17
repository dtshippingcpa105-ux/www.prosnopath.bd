import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { mkdtemp, rmdir, unlink, writeFile } from "node:fs/promises";
import { createServer, request } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";
import { openStudentPilot } from "./server.mjs";

test("subject results stay separate, private, and available across logins and restarts", async (t) => {
  const testDirectory = await mkdtemp(join(tmpdir(), "prosnopath-student-"));
  const dbPath = join(testDirectory, "test.sqlite");
  const stagedDb = join(testDirectory, "staged.sqlite");
  const contentRoot = new URL("../", import.meta.url);
  let server, pilot, origin;

  async function open(options = {}) {
    pilot = await openStudentPilot({ contentRoot, dbPath, ...options });
    server = createServer((request, response) => pilot.serve(request, response, request.url));
    await new Promise((resolve, reject) => {
      server.once("error", reject);
      server.listen(0, "127.0.0.1", resolve);
    });
    origin = "http://127.0.0.1:" + server.address().port;
  }

  async function close() {
    if (!pilot) return;
    if (server.listening) await new Promise((resolve) => server.close(resolve));
    pilot.close();
    pilot = null;
  }

  t.after(async () => {
    await close();
    for (const file of [dbPath, stagedDb]) {
      for (const suffix of ["", "-wal", "-shm"]) {
        await unlink(file + suffix).catch((error) => { if (error.code !== "ENOENT") throw error; });
      }
    }
    await rmdir(testDirectory);
  });

  await open();

  async function client(path, { cookie, body, status = 200, host, submittedOrigin = origin } = {}) {
    const headers = {};
    if (cookie) headers.Cookie = cookie;
    if (host) headers.Host = host;
    if (body !== undefined) {
      headers["Content-Type"] = "application/json";
      headers.Origin = submittedOrigin;
    }
    return new Promise((resolve, reject) => {
      const connection = request(origin + path, { method: body === undefined ? "GET" : "POST", headers }, async (response) => {
        try {
          assert.ok([status].flat().includes(response.statusCode), path + " returned " + response.statusCode);
          assert.equal(response.headers["cache-control"], "no-store");
          const chunks = [];
          for await (const chunk of response) chunks.push(chunk);
          resolve({ data: JSON.parse(Buffer.concat(chunks).toString("utf8")), session: response.headers["set-cookie"]?.[0], status: response.statusCode });
        } catch (error) {
          reject(error);
        }
      });
      connection.on("error", reject);
      connection.end(body === undefined ? undefined : JSON.stringify(body));
    });
  }

  const password = randomBytes(18).toString("base64url");
  const first = { username: "learner-one", password, name: "রাফি", classId: "c8" };
  const second = { username: "learner-two", password: randomBytes(18).toString("base64url"), name: "মিতু", classId: "c8" };
  const a = await client("/register", { body: first, status: 201 });
  const b = await client("/register", { body: second, status: 201 });
  assert.notEqual(a.data.student.id, b.data.student.id);
  assert.equal(a.data.student.classId, "c8");
  assert.match(a.session, /HttpOnly; SameSite=Strict/);
  const cookieA = a.session.split(";")[0];
  const cookieB = b.session.split(";")[0];

  await client("/dashboard", { status: 401 });
  await client("/login", { body: { ...first, password: second.password }, status: 401 });
  const begun = await client("/attempts", { cookie: cookieA, body: { quiz: "plant-reproduction" }, status: 201 });
  const { questions, id } = begun.data;
  assert.equal(questions.length, 6);
  assert.ok(questions.every(({ answer, explain }) => answer === undefined && explain === undefined));
  const resultPath = "/attempts/" + id;
  await client(resultPath, { cookie: cookieA, status: 404 });
  await client(resultPath, { cookie: cookieA, body: { answers: [1] }, status: 400 });
  const answers = [1, 0, null, null, null, null];
  await client(resultPath, { cookie: cookieB, body: { answers }, status: 404 });
  const completed = await client(resultPath, { cookie: cookieA, body: { answers, correct: 6 } });
  const { attempt } = completed.data;
  assert.equal(attempt.quizId, "plant-reproduction");
  assert.equal(attempt.correct, 1);
  assert.equal(attempt.wrong, 1);
  assert.equal(attempt.skipped, 4);
  assert.equal(attempt.questions[1].choice, 0);
  assert.equal(attempt.questions[1].answer, 3);
  const retry = await client(resultPath, { cookie: cookieA, body: { answers } });
  assert.deepEqual(retry.data, completed.data);
  await client(resultPath, { cookie: cookieA, body: { answers: [0, ...answers.slice(1)] }, status: 409 });

  const independentSession = await client("/login", { body: first });
  const separateCookie = independentSession.session.split(";")[0];
  assert.notEqual(separateCookie, cookieA);
  const history = await client("/dashboard", { cookie: separateCookie });
  assert.equal(history.data.attemptCount, 1);
  assert.equal(history.data.attempts[0].id, id);
  assert.deepEqual(history.data.subjects.map(({ subjectId, attemptCount, best }) => [subjectId, attemptCount, best]),
    [["science", 1, 1 / 6], ["math", 0, null]]);
  await client(resultPath, { cookie: cookieB, status: 404 });
  assert.deepEqual((await client("/dashboard", { cookie: cookieB })).data.attempts, []);
  const overview = history.data.overview;
  assert.equal(overview.days.length, 30);
  assert.equal(overview.streak, 1);
  assert.equal(overview.practicedToday, true);
  assert.equal(overview.xp, 15);
  assert.equal(overview.totalQuizzes, 1);
  assert.deepEqual(overview.days.at(-1), { ...overview.days.at(-1), quizzes: 1, correct: 1, wrong: 1, skipped: 4 });
  assert.equal(overview.mistakeCount, 5);
  assert.ok(overview.mistakes.every((item) => item.choice !== item.answer && item.chapter && item.explain));
  const emptyOverview = (await client("/dashboard", { cookie: cookieB })).data.overview;
  assert.deepEqual([emptyOverview.streak, emptyOverview.xp, emptyOverview.mistakeCount], [0, 0, 0]);
  const firstMistake = overview.mistakes[0];
  assert.equal(firstMistake.source, "plant-reproduction");
  await client("/mistakes/resolve", { cookie: cookieA, body: { source: "unknown-quiz", q: firstMistake.q }, status: 400 });
  await client("/mistakes/resolve", { cookie: cookieA, body: { source: firstMistake.source, q: firstMistake.q } });
  const afterResolve = (await client("/dashboard", { cookie: cookieA })).data.overview;
  assert.equal(afterResolve.mistakeCount, 4);
  assert.ok(!afterResolve.mistakes.some((item) => item.q === firstMistake.q));
  assert.equal((await client("/dashboard", { cookie: cookieB })).data.overview.mistakeCount, 0);

  // অভিভাবক লিংক
  await client("/parent-link", { status: 401 });
  assert.equal((await client("/parent-link", { cookie: cookieA })).data.active, false);
  const link = (await client("/parent-link", { cookie: cookieA, body: { action: "create" } })).data;
  assert.match(link.token, /^[A-Za-z0-9_-]{32}$/);
  assert.equal((await client("/parent-link", { cookie: cookieA })).data.active, true);
  const parent = (await client("/parent-view", { body: { token: link.token } })).data;
  assert.equal(parent.student.username, "learner-one");
  assert.equal(parent.overview.totalQuizzes, 1);
  assert.equal(parent.chapters.length, 5);
  assert.equal(parent.recent.length, 1);
  assert.ok(!JSON.stringify(parent).includes('"options"'));
  assert.ok(!("mistakes" in parent.overview));
  assert.equal((await client("/parent-link", { cookie: cookieA })).data.lastViewed > 0, true);
  await client("/parent-view", { body: { token: "short" }, status: 400 });
  await client("/parent-view", { body: { token: "x".repeat(32) }, status: 404 });
  const renewed = (await client("/parent-link", { cookie: cookieA, body: { action: "create" } })).data;
  await client("/parent-view", { body: { token: link.token }, status: 404 });
  await client("/parent-view", { body: { token: renewed.token } });
  await client("/parent-link", { cookie: cookieA, body: { action: "revoke" } });
  await client("/parent-view", { body: { token: renewed.token }, status: 404 });

  await close();
  await open();
  const persisted = await client(resultPath, { cookie: separateCookie });
  assert.deepEqual(persisted.data, completed.data);
  await client("/attempts", { cookie: separateCookie, body: { quiz: "math8-pattern" }, status: 404 });
  const math = await client("/attempts", { cookie: separateCookie, body: { quiz: "math8-profit" }, status: 201 });
  assert.equal(math.data.questions.length, 8);
  const mathPath = "/attempts/" + math.data.id;
  const profitAnswers = [math.data.questions[0].options.indexOf("১৫%"), ...Array(7).fill(null)];
  const savedProfit = await client(mathPath, { cookie: separateCookie, body: { answers: profitAnswers } });
  assert.equal(savedProfit.data.attempt.quizId, "math8-profit");
  assert.equal(savedProfit.data.attempt.correct, 1);
  assert.equal(savedProfit.data.attempt.skipped, 7);
  assert.deepEqual((await client(mathPath, { cookie: separateCookie, body: { answers: profitAnswers } })).data, savedProfit.data);
  await client(mathPath, { cookie: cookieB, status: 404 });
  const later = await client("/attempts", { cookie: separateCookie, body: { quiz: "math8-profit" }, status: 201 });
  await client("/attempts/" + later.data.id, { cookie: separateCookie, body: { answers: Array(8).fill(null) } });
  const reports = (await client("/dashboard", { cookie: separateCookie })).data.subjects;
  assert.deepEqual(reports[0].attempts.map((row) => row.id), [id]);
  assert.deepEqual(reports[1].attempts.map((row) => row.id), [later.data.id, math.data.id]);
  assert.deepEqual(reports.map(({ subjectId, attemptCount, best, attempts }) => [subjectId, attemptCount, best, attempts[0].correct]),
    [["science", 1, 1 / 6, 1], ["math", 2, 1 / 8, 0]]);
  const additions = [
    ["atomic-structure-c8", 8, 2],
    ["math8-patterns", 10, 1],
    ["math8-measurement", 10, 3]
  ];
  for (const [quiz, total, firstAnswer] of additions) {
    const start = (await client("/attempts", { cookie: separateCookie, body: { quiz }, status: 201 })).data;
    assert.equal(start.questions.length, total);
    assert.ok(start.questions.every((item) => item.answer === undefined && item.explain === undefined));
    if (quiz === "math8-patterns") assert.ok(start.questions.some((item) => item.figure?.image === "math8-pattern.png"));
    const saved = await client("/attempts/" + start.id, {
      cookie: separateCookie, body: { answers: [firstAnswer, ...Array(total - 1).fill(null)] }
    });
    assert.equal(saved.data.attempt.correct, 1);
    assert.equal(saved.data.attempt.quizId, quiz);
  }
  const allQuizReports = (await client("/dashboard", { cookie: separateCookie })).data.chapterQuizzes;
  assert.deepEqual(allQuizReports.map((item) => [item.quizId, item.questionCount, item.attemptCount]),
    [["plant-reproduction", 6, 1], ["math8-profit", 8, 2], ...additions.map(([id, total]) => [id, total, 1])]);

  const examPath = "/model-test";
  await client(examPath, { status: 401 });
  const model = { cookie: separateCookie };
  const examStarts = await Promise.all([{}, {}].map((body) =>
    client(examPath, { ...model, body, status: [200, 201] })));
  assert.deepEqual(examStarts.map((response) => response.status).sort(), [200, 201]);
  const { active } = examStarts[0].data;
  assert.equal(active.id, examStarts[1].data.active.id);
  assert.equal(active.deadline - active.serverNow, 600_000);
  assert.equal(active.questions.length, 12);
  assert.equal(active.questions.filter((item) => item.subjectName === "গণিত").length, 6);
  assert.ok(active.questions.every((item) => item.answer === undefined && item.explain === undefined));
  const save = { id: active.id, index: 0, choice: 1 };
  const examAttempt = "/attempts/" + active.id;
  await client(examPath + "/answer", { cookie: cookieB, body: save, status: 404 });
  await client(examPath + "/answer", { ...model, body: { ...save, choice: 40 }, status: 400 });
  await client(examAttempt, { ...model, body: { answers: Array(12).fill(1) }, status: 400 });
  await client(examAttempt, { ...model, status: 404 });
  await client(examPath + "/answer", { ...model, body: save });
  await client(examPath + "/answer", { ...model, body: { ...save, index: 1, choice: 2 } });
  await client(examPath + "/answer", { ...model, body: { ...save, index: 1, choice: null } });
  await client(examPath + "/answer", { ...model, body: { ...save, index: 6, choice: 0 } });
  await close();
  await open();
  const resumed = (await client(examPath, model)).data.active;
  assert.equal(resumed.id, active.id);
  assert.equal(resumed.deadline, active.deadline);
  assert.deepEqual(resumed.choices, [1, ...Array(5).fill(null), 0, ...Array(5).fill(null)]);
  const clock = t.mock.method(Date, "now", () => active.deadline);
  try {
    const finished = await client(examPath + "/answer", { ...model, body: { ...save, choice: 0 } });
    assert.equal(finished.data.attempt.correct, 1);
    assert.equal(finished.data.attempt.skipped, 10);
    const { breakdown } = finished.data.attempt;
    assert.deepEqual(breakdown.subjects.map(({ id, total, correct, wrong, skipped }) => [id, total, correct, wrong, skipped]),
      [["science", 6, 1, 0, 5], ["math", 6, 0, 1, 5]]);
    assert.deepEqual(breakdown.chapters.map(({ id }) => id), [
      "growth-heredity", "plant-reproduction", "atomic-structure-c8", "math8-patterns", "math8-profit", "math8-measurement"
    ]);
    assert.deepEqual(breakdown.chapters[3], {
      id: "math8-patterns", name: "প্যাটার্ন", subjectName: "গণিত", total: 2, correct: 0, wrong: 1, skipped: 1
    });
    assert.equal(finished.data.attempt.completedAt, active.deadline);
    assert.deepEqual((await client(examPath + "/finish", { ...model, body: { id: active.id } })).data, finished.data);
    assert.deepEqual((await client(examAttempt, model)).data, finished.data);
    await client(examAttempt, { cookie: cookieB, status: 404 });
    const report = (await client("/dashboard", model)).data;
    assert.deepEqual(report.subjects.map((item) => item.attemptCount), [1, 2]);
    assert.equal(report.modelTest.isActive, false);
    assert.equal(report.modelTest.attemptCount, 1);
    assert.equal(report.modelTest.best, 1 / 12);
    assert.equal((await client("/dashboard", { cookie: cookieB })).data.modelTest.attemptCount, 0);
  } finally {
    clock.mock.restore();
  }
  const manual = (await client(examPath, { ...model, body: {}, status: 201 })).data.active;
  assert.notEqual(manual.id, active.id);
  const blank = (await client(examPath + "/finish", { ...model, body: { id: manual.id } })).data.attempt;
  assert.equal(blank.skipped, 12);
  assert.ok(blank.completedAt < manual.deadline);
  await close();
  const legacy = new DatabaseSync(dbPath);
  try {
    const original = legacy.prepare("SELECT questions_json FROM quiz_attempts WHERE id = ?").get(active.id);
    const legacyItems = JSON.parse(original.questions_json).map(({ chapterId, chapterName, subjectId, ...question }) => question);
    legacy.prepare("UPDATE quiz_attempts SET questions_json = ? WHERE id = ?").run(JSON.stringify(legacyItems), active.id);
  } finally {
    legacy.close();
  }
  await open();
  const legacyBreakdown = (await client(examAttempt, model)).data.attempt.breakdown;
  assert.equal(legacyBreakdown.chapters[3].wrong, 1);
  assert.equal(legacyBreakdown.chapters[3].id, "math8-patterns");
  assert.equal(legacyBreakdown.subjects[0].correct, 1);

  await client("/logout", { cookie: separateCookie, body: {} });
  await client("/dashboard", { cookie: separateCookie, status: 401 });
  assert.equal((await client("/dashboard", { cookie: cookieA })).data.attemptCount, 1);

  // রিকভারি কোড, পাসওয়ার্ড রিসেট ও বদল
  const recovery = a.data.recoveryCode;
  assert.match(recovery, /^[2-9A-HJ-NP-Z]{4}-[2-9A-HJ-NP-Z]{4}-[2-9A-HJ-NP-Z]{4}$/);
  await close();
  const adminPassword = "admin-" + randomBytes(9).toString("hex");
  await open({ adminPassword });
  assert.equal((await client("/account", { cookie: cookieA })).data.hasRecovery, true);
  const newPassword = randomBytes(15).toString("base64url");
  await client("/reset-password", { body: { username: "learner-one", code: "ABCD-EFGH-JKLM", password: newPassword }, status: 401 });
  await client("/reset-password", { body: { username: "learner-one", code: recovery, password: "short" }, status: 400 });
  const reset = await client("/reset-password", { body: { username: "LEARNER-one", code: recovery.toLowerCase(), password: newPassword } });
  assert.notEqual(reset.data.recoveryCode, recovery);
  await client("/dashboard", { cookie: cookieA, status: 401 });
  await client("/reset-password", { body: { username: "learner-one", code: recovery, password: newPassword }, status: 401 });
  await client("/login", { body: first, status: 401 });
  const relogged = (await client("/login", { body: { ...first, password: newPassword } })).session.split(";")[0];
  await client("/change-password", { cookie: relogged, body: { current: "wrong-password!", next: password }, status: 401 });
  await client("/change-password", { cookie: relogged, body: { current: newPassword, next: password } });
  await client("/dashboard", { cookie: relogged });
  const fresh = (await client("/recovery-code", { cookie: relogged, body: { current: password } })).data.recoveryCode;
  assert.notEqual(fresh, reset.data.recoveryCode);

  // অ্যাডমিন অংশ
  assert.deepEqual((await client("/admin/session")).data, { enabled: true, signedIn: false });
  await client("/admin/overview", { status: 401 });
  await client("/admin/login", { body: { password: "nope" }, status: 401 });
  const admin = await client("/admin/login", { body: { password: adminPassword } });
  assert.match(admin.session, /^prosnopath_admin=[a-f0-9]{64}; Path=\/; HttpOnly; SameSite=Strict/);
  const adminCookie = admin.session.split(";")[0];
  await client("/admin/overview", { cookie: cookieB, status: 401 });
  const panel = (await client("/admin/overview", { cookie: adminCookie })).data;
  assert.equal(panel.totals.students, 2);
  assert.ok(panel.students.some((row) => row.username === "learner-one" && row.quizzes > 0 && row.hasRecovery));
  assert.ok(!JSON.stringify(panel).includes("password"));
  await client("/admin/reset-code", { cookie: adminCookie, body: { username: "nobody-here" }, status: 404 });
  const adminCode = (await client("/admin/reset-code", { cookie: adminCookie, body: { username: "learner-two" } })).data;
  assert.match(adminCode.code, /^[2-9A-HJ-NP-Z]{5}-[2-9A-HJ-NP-Z]{5}$/);
  const secondPassword = randomBytes(15).toString("base64url");
  await client("/reset-password", { body: { username: "learner-two", code: adminCode.code, password: secondPassword } });
  await client("/reset-password", { body: { username: "learner-two", code: adminCode.code, password: secondPassword }, status: 401 });
  await client("/login", { body: { username: "learner-two", password: secondPassword } });
  await client("/admin/delete-student", { cookie: adminCookie, body: { username: "learner-two", confirm: "learner" }, status: 400 });
  await client("/admin/delete-student", { cookie: adminCookie, body: { username: "learner-two", confirm: "learner-two" } });
  assert.equal((await client("/admin/overview", { cookie: adminCookie })).data.totals.students, 1);
  await client("/login", { body: { username: "learner-two", password: secondPassword }, status: 401 });
  // সাইট পরিসংখ্যান ও ব্যাকআপ
  const raw = (path, cookie) => new Promise((resolve, reject) => {
    const connection = request(origin + path, { headers: cookie ? { Cookie: cookie } : {} }, (response) => {
      const chunks = [];
      response.on("data", (chunk) => chunks.push(chunk));
      response.on("end", () => resolve({ status: response.statusCode, headers: response.headers, body: Buffer.concat(chunks) }));
    });
    connection.on("error", reject);
    connection.end();
  });
  assert.equal((await raw("/hit?p=index&s=1&m=1")).status, 204);
  await raw("/hit?p=index&s=0&m=0");
  await raw("/hit?p=junior-math&s=1&m=0");
  await raw("/hit?p=not-a-page&s=1&m=0");
  const traffic = (await client("/admin/traffic", { cookie: adminCookie })).data;
  assert.equal(traffic.days.length, 1);
  assert.deepEqual({ views: traffic.days[0].views, visits: traffic.days[0].visits, mobile: traffic.days[0].mobile }, { views: 3, visits: 2, mobile: 1 });
  assert.deepEqual(traffic.pages7.map((r) => [r.page, r.views]), [["index", 2], ["junior-math", 1]]);
  await client("/admin/traffic", { cookie: cookieB, status: 401 });
  assert.equal((await raw("/admin/backup")).status, 401);
  const saved = await raw("/admin/backup", adminCookie);
  assert.equal(saved.status, 200);
  assert.match(saved.headers["content-disposition"], /attachment; filename="prosnopath-students-\d{4}-\d{2}-\d{2}\.sqlite"/);
  const backupFile = join(testDirectory, "backup.sqlite");
  await writeFile(backupFile, saved.body);
  const copy = new DatabaseSync(backupFile, { readOnly: true });
  assert.equal(copy.prepare("SELECT count(*) AS n FROM students").get().n, 1);
  assert.equal(copy.prepare("SELECT count(*) AS n FROM sessions").get().n, 0);
  copy.close();
  await unlink(backupFile);
  await client("/admin/logout", { cookie: adminCookie, body: {} });
  await client("/admin/overview", { cookie: adminCookie, status: 401 });

  // শিক্ষক হাব
  await close();
  await open({ adminPassword });
  assert.deepEqual((await client("/community")).data, { questions: [], resources: [], teachers: [] });
  const teacherAccount = { username: "teacher-rahim", password: randomBytes(15).toString("base64url"), name: "রহিম স্যার", institution: "আদর্শ উচ্চ বিদ্যালয়", subjects: "বিজ্ঞান" };
  await client("/teacher/register", { body: { ...teacherAccount, name: "" }, status: 400 });
  const teacher = await client("/teacher/register", { body: teacherAccount, status: 201 });
  assert.equal(teacher.data.teacher.status, "pending");
  const teacherCookie = teacher.session.split(";")[0];
  await client("/teacher/dashboard", { status: 401 });
  await client("/teacher/dashboard", { cookie: cookieB, status: 401 });
  const mcq = { classId: "c8", subjectId: "science", chapter: "আলো", type: "mcq", q: "আলোর প্রতিফলনে কোনটি সমান?", options: ["আপতন কোণ ও প্রতিফলন কোণ", "আপতন কোণ ও প্রতিসরণ কোণ", "দুটি অভিলম্ব", "কোনোটিই নয়"], answer: 0, explain: "প্রতিফলনের সূত্র অনুযায়ী আপতন কোণ = প্রতিফলন কোণ।" };
  await client("/teacher/questions", { cookie: teacherCookie, body: mcq, status: 403 });
  const adminAgain = (await client("/admin/login", { body: { password: adminPassword } })).session.split(";")[0];
  const queue = (await client("/admin/teachers", { cookie: adminAgain })).data;
  assert.equal(queue.teachers[0].status, "pending");
  await client("/admin/teacher-status", { cookie: adminAgain, body: { username: "teacher-rahim", status: "approved" } });

  // লাইভ পরীক্ষা: রুম খোলা, যোগ দেওয়া, ক্রম আলাদা, উত্তর লুকানো, শেষে ফল ও ভুলের হিসাব
  await client("/teacher/exams", { status: 401 });
  const examQuestions = [
    { q: "২ + ২ = ?", options: ["৩", "৪", "৫", "৬"], answer: 1, explain: "দুই আর দুই মিলে চার।" },
    { q: "৩ × ৩ = ?", options: ["৬", "৯", "১২", "৩৩"], answer: 1, explain: "তিন তিনবার।" },
    { q: "১০ − ৪ = ?", options: ["৬", "৫", "৭", "১৪"], answer: 0, explain: "" }
  ];
  await client("/teacher/exams", { cookie: teacherCookie, body: { title: "সাপ্তাহিক", minutes: 10, questions: [] }, status: 400 });
  const examRoom = (await client("/teacher/exams", { cookie: teacherCookie, body: { title: "সাপ্তাহিক পরীক্ষা", minutes: 10, questions: examQuestions }, status: 201 })).data;
  assert.match(examRoom.code, /^\d{6}$/);
  await client("/teacher/exams/" + examRoom.id, { cookie: cookieA, status: 401 });
  await client("/exam/join", { body: { code: "000000", name: "রাফি", roll: "১" }, status: 404 });
  const joinA = (await client("/exam/join", { body: { code: examRoom.code, name: "রাফি", roll: "১" } })).data;
  assert.equal(joinA.state.status, "waiting");
  assert.equal(joinA.state.questions, undefined);
  await client("/exam/join", { body: { code: examRoom.code, name: "রাফি", roll: "১" }, status: 409 });
  const joinB = (await client("/exam/join", { body: { code: examRoom.code, name: "মিতু", roll: "২" } })).data;
  await client("/exam/answer", { body: { token: joinA.token, index: 0, choice: 1 }, status: 409 });
  const started = (await client("/teacher/exams/" + examRoom.id + "/start", { cookie: teacherCookie, body: {} })).data;
  assert.equal(started.room.status, "live");
  const liveA = (await client("/exam/state", { body: { token: joinA.token } })).data.state;
  assert.equal(liveA.questions.length, 3);
  assert.ok(liveA.questions.every((item) => !("answer" in item) && !("explain" in item)));
  // শিক্ষার্থী A সব ঠিক উত্তর দেয় (নিজের প্রদর্শন-ক্রম থেকে খুঁজে)
  for (const [index, item] of liveA.questions.entries()) {
    const original = examQuestions.find((x) => x.q === item.q);
    await client("/exam/answer", { body: { token: joinA.token, index, choice: item.options.indexOf(original.options[original.answer]) } });
  }
  // শিক্ষার্থী B প্রথম প্রশ্নে "৫" বেছে নেয়
  const liveB = (await client("/exam/state", { body: { token: joinB.token } })).data.state;
  const bIndex = liveB.questions.findIndex((item) => item.q === "২ + ২ = ?");
  await client("/exam/answer", { body: { token: joinB.token, index: bIndex, choice: liveB.questions[bIndex].options.indexOf("৫") } });
  await client("/exam/answer", { body: { token: joinB.token, index: 0, choice: 9 }, status: 400 });
  await client("/exam/away", { body: { token: joinB.token } });
  const submitted = (await client("/exam/submit", { body: { token: joinA.token } })).data.state;
  assert.equal(submitted.submitted, true);
  assert.equal(submitted.review, undefined);
  await client("/exam/answer", { body: { token: joinA.token, index: 0, choice: 0 }, status: 409 });
  const watch = (await client("/teacher/exams/" + examRoom.id, { cookie: teacherCookie })).data;
  assert.deepEqual(watch.entries.map((e) => [e.name, e.score, e.answered, e.away, !!e.submittedAt]), [["রাফি", 3, 3, 0, true], ["মিতু", 0, 1, 1, false]]);
  assert.deepEqual(watch.questions[0].picks, [0, 1, 1, 0]);
  assert.equal(watch.questions[2].blank, 1);
  // টোকেন হারালে শিক্ষক আবার ঢোকার অনুমতি দেন; উত্তর থেকে যায়
  const mituId = watch.entries[1].id;
  await client("/teacher/exams/" + examRoom.id + "/release", { cookie: teacherCookie, body: { entryId: mituId } });
  await client("/exam/state", { body: { token: joinB.token }, status: 401 });
  const rejoinB = (await client("/exam/join", { body: { code: examRoom.code, name: "মিতু", roll: "২" } })).data;
  assert.equal(rejoinB.state.questions.filter((item) => item.choice !== null).length, 1);
  await client("/teacher/exams/" + examRoom.id + "/end", { cookie: teacherCookie, body: {} });
  await client("/exam/join", { body: { code: examRoom.code, name: "নতুন", roll: "৩" }, status: 404 });
  const endedB = (await client("/exam/state", { body: { token: rejoinB.token } })).data.state;
  assert.equal(endedB.status, "ended");
  assert.equal(endedB.score, 0);
  assert.equal(endedB.review.length, 3);
  assert.ok(endedB.review.every((item) => Number.isInteger(item.answer)));
  const examList = (await client("/teacher/exams", { cookie: teacherCookie })).data.exams;
  assert.deepEqual(examList.map((e) => [e.status, e.total, e.entries]), [["ended", 3, 2]]);
  await client("/teacher/exams/" + examRoom.id + "/delete", { cookie: teacherCookie, body: {} });
  assert.equal((await client("/teacher/exams", { cookie: teacherCookie })).data.exams.length, 0);
  await client("/teacher/questions", { cookie: teacherCookie, body: { ...mcq, classId: "c10" }, status: 400 });
  await client("/teacher/questions", { cookie: teacherCookie, body: { ...mcq, options: ["a", "a", "b", "c"] }, status: 400 });
  const qId = (await client("/teacher/questions", { cookie: teacherCookie, body: mcq, status: 201 })).data.id;
  const shortId = (await client("/teacher/questions", { cookie: teacherCookie, body: { classId: "c8", subjectId: "science", chapter: "আলো", type: "short", q: "আলোর প্রতিসরণ কাকে বলে?", modelAnswer: "এক মাধ্যম থেকে অন্য মাধ্যমে যাওয়ার সময় আলোর দিক পরিবর্তন।", marks: 2 }, status: 201 })).data.id;
  await client("/teacher/resources", { cookie: teacherCookie, body: { classId: "c8", subjectId: "science", title: "আলোর পরীক্ষা", url: "http://example.com" }, status: 400 });
  const rId = (await client("/teacher/resources", { cookie: teacherCookie, body: { classId: "c8", subjectId: "science", title: "আলোর পরীক্ষার ভিডিও", url: "https://example.com/light", description: "ক্লাসে দেখানোর জন্য" }, status: 201 })).data.id;
  assert.equal((await client("/community")).data.questions.length, 0);
  const pending = (await client("/admin/teachers", { cookie: adminAgain })).data;
  assert.equal(pending.questions.length, 2);
  assert.equal(pending.resources.length, 1);
  await client("/admin/review", { cookie: adminAgain, body: { kind: "question", id: shortId, action: "reject" }, status: 400 });
  await client("/admin/review", { cookie: adminAgain, body: { kind: "question", id: shortId, action: "reject", note: "উত্তর আরও বিস্তারিত দিন" } });
  await client("/admin/review", { cookie: adminAgain, body: { kind: "question", id: qId, action: "approve" } });
  await client("/admin/review", { cookie: adminAgain, body: { kind: "resource", id: rId, action: "approve" } });
  const community = (await client("/community")).data;
  assert.equal(community.questions.length, 1);
  assert.equal(community.questions[0].teacher.name, "রহিম স্যার");
  assert.equal(community.resources[0].url, "https://example.com/light");
  assert.equal(community.teachers[0].questions, 1);
  const mine = (await client("/teacher/dashboard", { cookie: teacherCookie })).data;
  assert.equal(mine.questions.find((q) => q.id === shortId).reviewNote, "উত্তর আরও বিস্তারিত দিন");
  await client("/teacher/delete", { cookie: teacherCookie, body: { kind: "question", id: qId }, status: 404 });
  await client("/teacher/delete", { cookie: teacherCookie, body: { kind: "question", id: shortId } });
  await client("/admin/teacher-status", { cookie: adminAgain, body: { username: "teacher-rahim", status: "suspended" } });
  assert.equal((await client("/community")).data.questions.length, 0);

  await close();
  const publicOrigin = "https://pilot.example";
  const inviteCode = randomBytes(12).toString("hex");
  await open({ dbPath: stagedDb, publicOrigin, inviteCode });
  const stage = { host: "pilot.example", submittedOrigin: publicOrigin };
  await client("/session", { status: 403 });
  assert.deepEqual((await client("/session", stage)).data, { student: null, inviteRequired: false });
  await client("/register", { ...stage, submittedOrigin: origin, body: first, status: 403 });
  const stagedAccount = await client("/register", { ...stage, body: first, status: 201 });
  assert.match(stagedAccount.session, /^__Host-prosnopath_student=.*; Secure$/);
  const stagedCookie = stagedAccount.session.split(";")[0];
  assert.deepEqual((await client("/dashboard", { ...stage, cookie: stagedCookie })).data.attempts, []);
});

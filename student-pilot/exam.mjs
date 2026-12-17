// লাইভ পরীক্ষা: অনুমোদিত শিক্ষক রুম খোলেন, শিক্ষার্থী রুম কোড, নাম ও রোল দিয়ে অ্যাকাউন্ট ছাড়াই যোগ দেয়।
// সময় মাপে সার্ভার। প্রত্যেকের প্রশ্ন ও অপশনের ক্রম আলাদা। শিক্ষার্থীর কাছে সঠিক উত্তর যায় শুধু পরীক্ষা শেষ হলে।
// শিক্ষার্থীর শুধু নাম ও রোল রাখা হয়; রুম ও ফল ৬০ দিন পর নিজে থেকে মুছে যায়।
import { randomInt } from "node:crypto";

const keepDays = 60;
const maxEntries = 60;
const maxQuestions = 50;
const maxOpenRooms = 20;
const text = (value, max) => typeof value === "string" ? value.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, max) : "";
const cleanName = (value, max) => text(value, max).replace(/[<>]/g, "");

function shuffled(length) {
  const list = Array.from({ length }, (_, i) => i);
  for (let i = length - 1; i > 0; i -= 1) {
    const j = randomInt(i + 1);
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

export function setupExamRooms(ctx) {
  const { db, json, readBody, RequestError, sha256, randomBytes, randomUUID, currentTeacher } = ctx;

  db.exec(`
    CREATE TABLE IF NOT EXISTS exam_rooms (
      id TEXT PRIMARY KEY,
      teacher_id TEXT NOT NULL REFERENCES teachers(id) ON DELETE CASCADE,
      code TEXT NOT NULL,
      title TEXT NOT NULL,
      class_id TEXT NOT NULL DEFAULT '',
      subject_id TEXT NOT NULL DEFAULT '',
      chapter TEXT NOT NULL DEFAULT '',
      questions_json TEXT NOT NULL,
      minutes INTEGER NOT NULL,
      show_answers INTEGER NOT NULL DEFAULT 1,
      status TEXT NOT NULL DEFAULT 'waiting',
      created_at INTEGER NOT NULL,
      started_at INTEGER,
      ends_at INTEGER
    ) STRICT;
    CREATE INDEX IF NOT EXISTS exam_room_teacher ON exam_rooms(teacher_id, created_at);
    CREATE INDEX IF NOT EXISTS exam_room_code ON exam_rooms(code, status);
    CREATE TABLE IF NOT EXISTS exam_entries (
      id TEXT PRIMARY KEY,
      room_id TEXT NOT NULL REFERENCES exam_rooms(id) ON DELETE CASCADE,
      token_hash TEXT UNIQUE,
      name TEXT NOT NULL,
      roll TEXT NOT NULL,
      order_json TEXT NOT NULL,
      answers_json TEXT NOT NULL,
      away INTEGER NOT NULL DEFAULT 0,
      joined_at INTEGER NOT NULL,
      submitted_at INTEGER,
      UNIQUE (room_id, name, roll)
    ) STRICT;
  `);

  const sql = {
    cleanup: db.prepare("DELETE FROM exam_rooms WHERE created_at < ?"),
    endExpired: db.prepare("UPDATE exam_rooms SET status = 'ended' WHERE status = 'live' AND ends_at <= ?"),
    // শুরু না হওয়া রুম দুই দিন পর বন্ধ হয়, যাতে পুরোনো কোড খোলা না থাকে
    endStale: db.prepare("UPDATE exam_rooms SET status = 'ended' WHERE status = 'waiting' AND created_at < ?"),
    codeTaken: db.prepare("SELECT 1 FROM exam_rooms WHERE code = ? AND status != 'ended'"),
    openCount: db.prepare("SELECT count(*) AS n FROM exam_rooms WHERE teacher_id = ? AND status != 'ended'"),
    addRoom: db.prepare("INSERT INTO exam_rooms(id, teacher_id, code, title, class_id, subject_id, chapter, questions_json, minutes, show_answers, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"),
    myRooms: db.prepare(`SELECT r.id, r.code, r.title, r.class_id, r.subject_id, r.chapter, r.minutes, r.status, r.created_at, r.started_at, r.ends_at,
      json_array_length(r.questions_json) AS total, (SELECT count(*) FROM exam_entries e WHERE e.room_id = r.id) AS entries
      FROM exam_rooms r WHERE r.teacher_id = ? ORDER BY r.created_at DESC LIMIT 100`),
    room: db.prepare("SELECT * FROM exam_rooms WHERE id = ? AND teacher_id = ?"),
    roomById: db.prepare("SELECT * FROM exam_rooms WHERE id = ?"),
    roomByCode: db.prepare("SELECT * FROM exam_rooms WHERE code = ? AND status != 'ended'"),
    start: db.prepare("UPDATE exam_rooms SET status = 'live', started_at = ?, ends_at = ? WHERE id = ? AND status = 'waiting'"),
    end: db.prepare("UPDATE exam_rooms SET status = 'ended', ends_at = min(coalesce(ends_at, ?), ?) WHERE id = ? AND status != 'ended'"),
    removeRoom: db.prepare("DELETE FROM exam_rooms WHERE id = ? AND teacher_id = ?"),
    entries: db.prepare("SELECT * FROM exam_entries WHERE room_id = ? ORDER BY joined_at"),
    entryCount: db.prepare("SELECT count(*) AS n FROM exam_entries WHERE room_id = ?"),
    entryByToken: db.prepare("SELECT * FROM exam_entries WHERE token_hash = ?"),
    entryByName: db.prepare("SELECT * FROM exam_entries WHERE room_id = ? AND name = ? AND roll = ?"),
    addEntry: db.prepare("INSERT INTO exam_entries(id, room_id, token_hash, name, roll, order_json, answers_json, joined_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"),
    reclaim: db.prepare("UPDATE exam_entries SET token_hash = ? WHERE id = ? AND token_hash IS NULL"),
    release: db.prepare("UPDATE exam_entries SET token_hash = NULL WHERE id = ? AND room_id = ?"),
    removeEntry: db.prepare("DELETE FROM exam_entries WHERE id = ? AND room_id = ?"),
    saveAnswers: db.prepare("UPDATE exam_entries SET answers_json = ? WHERE id = ? AND submitted_at IS NULL"),
    submit: db.prepare("UPDATE exam_entries SET submitted_at = ? WHERE id = ? AND submitted_at IS NULL"),
    away: db.prepare("UPDATE exam_entries SET away = min(away + 1, 999) WHERE id = ? AND submitted_at IS NULL")
  };

  let lastSweep = 0;
  function sweep() {
    const now = Date.now();
    sql.endExpired.run(now);
    if (now - lastSweep > 600_000) {
      lastSweep = now;
      sql.cleanup.run(now - keepDays * 86_400_000);
      sql.endStale.run(now - 2 * 86_400_000);
    }
  }

  // একই নেটওয়ার্কে পুরো ক্লাস থাকতে পারে, তাই যোগ দেওয়ার সীমা উদার; ভুল কোডের সীমা কড়া।
  const hits = new Map();
  let hitWindow = 0;
  function limit(request, kind, max) {
    const now = Date.now();
    if (now >= hitWindow) { hitWindow = now + 60_000; hits.clear(); }
    const ip = String(request.headers["x-forwarded-for"] || "").split(",")[0].trim() || request.socket.remoteAddress || "";
    const key = kind + sha256(ip).toString("hex").slice(0, 20);
    const count = (hits.get(key) ?? 0) + 1;
    hits.set(key, count);
    if (count > max) throw new RequestError(429, "অনেকবার চেষ্টা হয়েছে। এক মিনিট পরে আবার চেষ্টা করো।");
  }

  function readQuestions(list) {
    if (!Array.isArray(list) || list.length < 1) throw new RequestError(400, "অন্তত একটি প্রশ্ন বেছে নিন।");
    if (list.length > maxQuestions) throw new RequestError(400, "একটি পরীক্ষায় সর্বোচ্চ " + maxQuestions + "টি প্রশ্ন রাখা যায়।");
    return list.map((item, index) => {
      const q = text(item?.q, 600);
      const options = Array.isArray(item?.options) ? item.options.map((o) => text(o, 200)) : [];
      if (q.length < 2 || options.length < 2 || options.length > 5 || options.some((o) => !o)) {
        throw new RequestError(400, (index + 1) + " নম্বর প্রশ্নটি অসম্পূর্ণ।");
      }
      if (!Number.isInteger(item.answer) || item.answer < 0 || item.answer >= options.length) {
        throw new RequestError(400, (index + 1) + " নম্বর প্রশ্নের সঠিক উত্তর বোঝা যায়নি।");
      }
      return { q, options, answer: item.answer, explain: text(item.explain, 600) };
    });
  }

  function newCode() {
    for (let i = 0; i < 30; i += 1) {
      const code = String(100000 + randomInt(900000));
      if (!sql.codeTaken.get(code)) return code;
    }
    throw new RequestError(500, "রুম কোড তৈরি করা যায়নি। আবার চেষ্টা করুন।");
  }

  const answersOf = (entry) => JSON.parse(entry.answers_json);
  const scoreOf = (questions, answers) => answers.reduce((sum, choice, i) => sum + (choice !== null && choice === questions[i].answer ? 1 : 0), 0);
  const isOver = (room, now) => room.status === "ended" || (room.status === "live" && room.ends_at <= now);

  function roomSummary(room, now) {
    return {
      id: room.id, code: room.code, title: room.title, classId: room.class_id, subjectId: room.subject_id, chapter: room.chapter,
      minutes: room.minutes, showAnswers: !!room.show_answers, status: isOver(room, now) ? "ended" : room.status,
      createdAt: room.created_at, startedAt: room.started_at, endsAt: room.ends_at
    };
  }

  function roomDetail(room) {
    const now = Date.now();
    const questions = JSON.parse(room.questions_json);
    const entries = sql.entries.all(room.id);
    const counts = questions.map((q) => ({ picks: q.options.map(() => 0), blank: 0 }));
    const people = entries.map((entry) => {
      const answers = answersOf(entry);
      answers.forEach((choice, i) => { if (choice === null) counts[i].blank += 1; else counts[i].picks[choice] += 1; });
      return {
        id: entry.id, name: entry.name, roll: entry.roll, joinedAt: entry.joined_at, submittedAt: entry.submitted_at,
        away: entry.away, answered: answers.filter((c) => c !== null).length, score: scoreOf(questions, answers),
        connected: entry.token_hash !== null
      };
    });
    return {
      room: roomSummary(room, now), now, total: questions.length,
      questions: questions.map((q, i) => ({ ...q, picks: counts[i].picks, blank: counts[i].blank })),
      entries: people
    };
  }

  // শিক্ষকের অনুরোধ: /teacher/exams...
  async function handleTeacher(request, response, path, method) {
    sweep();
    const teacher = currentTeacher(request);
    if (!teacher) throw new RequestError(401, "শিক্ষক আইডিতে লগইন করুন।");
    const now = Date.now();
    if (method === "GET" && path === "/teacher/exams") {
      return json(response, 200, {
        now,
        exams: sql.myRooms.all(teacher.id).map((r) => ({ ...roomSummary(r, now), total: r.total, entries: r.entries }))
      });
    }
    if (method === "POST" && path === "/teacher/exams") {
      if (teacher.status !== "approved") throw new RequestError(403, "লাইভ পরীক্ষা নিতে শিক্ষক আইডি অনুমোদিত হতে হবে। অনুমোদনের জন্য প্রশ্নপাঠের WhatsApp-এ আইডি জানান।");
      if (sql.openCount.get(teacher.id).n >= maxOpenRooms) throw new RequestError(429, "একসঙ্গে " + maxOpenRooms + "টির বেশি খোলা রুম রাখা যায় না। পুরোনো রুম শেষ বা মুছে ফেলুন।");
      const body = await readBody(request, 200_000);
      const title = cleanName(body.title, 80);
      if (title.length < 2) throw new RequestError(400, "পরীক্ষার একটি নাম দিন।");
      const minutes = body.minutes;
      if (!Number.isInteger(minutes) || minutes < 2 || minutes > 180) throw new RequestError(400, "সময় ২ থেকে ১৮০ মিনিটের মধ্যে দিন।");
      const questions = readQuestions(body.questions);
      const id = randomUUID();
      const code = newCode();
      sql.addRoom.run(id, teacher.id, code, title, text(body.classId, 10), text(body.subjectId, 30), text(body.chapter, 120),
        JSON.stringify(questions), minutes, body.showAnswers === false ? 0 : 1, now);
      return json(response, 201, { id, code });
    }
    const match = /^\/teacher\/exams\/([0-9a-f-]{36})(?:\/(start|end|delete|release|remove))?$/.exec(path);
    if (!match) throw new RequestError(404, "পাতাটি পাওয়া যায়নি।");
    const room = sql.room.get(match[1], teacher.id);
    if (!room) throw new RequestError(404, "পরীক্ষাটি পাওয়া যায়নি।");
    const action = match[2];
    if (method === "GET" && !action) return json(response, 200, roomDetail(room));
    if (method !== "POST" || !action) throw new RequestError(404, "পাতাটি পাওয়া যায়নি।");
    const body = await readBody(request);
    if (action === "start") {
      if (!sql.start.run(now, now + room.minutes * 60_000, room.id).changes) throw new RequestError(409, "পরীক্ষাটি আগেই শুরু বা শেষ হয়েছে।");
    } else if (action === "end") {
      sql.end.run(now, now, room.id);
    } else if (action === "delete") {
      sql.removeRoom.run(room.id, teacher.id);
      return json(response, 200, { ok: true });
    } else {
      const entryId = text(body.entryId, 40);
      const done = action === "release" ? sql.release.run(entryId, room.id) : sql.removeEntry.run(entryId, room.id);
      if (!done.changes) throw new RequestError(404, "শিক্ষার্থীকে পাওয়া যায়নি।");
    }
    return json(response, 200, roomDetail(sql.roomById.get(room.id)));
  }

  function entryFromToken(body) {
    const raw = typeof body.token === "string" ? body.token : "";
    if (!/^[a-f0-9]{64}$/.test(raw)) throw new RequestError(401, "পরীক্ষায় আবার যোগ দাও।");
    const entry = sql.entryByToken.get(sha256(raw).toString("hex"));
    if (!entry) throw new RequestError(401, "পরীক্ষায় আবার যোগ দাও। শিক্ষক তোমাকে সরিয়ে দিলে বা আবার ঢোকার অনুমতি দিলে এমন হয়।");
    return { entry, room: sql.roomById.get(entry.room_id) };
  }

  function studentState(room, entry) {
    const now = Date.now();
    const questions = JSON.parse(room.questions_json);
    const order = JSON.parse(entry.order_json);
    const answers = answersOf(entry);
    const over = isOver(room, now);
    const state = {
      status: over ? "ended" : room.status, title: room.title, now, endsAt: room.ends_at, minutes: room.minutes,
      total: questions.length, name: entry.name, roll: entry.roll, submitted: !!entry.submitted_at
    };
    if (room.status === "waiting") return state;
    // প্রদর্শনের ক্রমে প্রশ্ন; উত্তরও প্রদর্শনের অপশন-ক্রমে
    const shown = order.map(([qi, perm]) => {
      const original = answers[qi];
      return { q: questions[qi].q, options: perm.map((o) => questions[qi].options[o]), choice: original === null ? null : perm.indexOf(original), qi, perm };
    });
    if (!over) {
      if (!entry.submitted_at) state.questions = shown.map(({ q, options, choice }) => ({ q, options, choice }));
      return state;
    }
    state.score = scoreOf(questions, answers);
    if (room.show_answers) {
      state.review = shown.map(({ q, options, choice, qi, perm }) => ({ q, options, choice, answer: perm.indexOf(questions[qi].answer), explain: questions[qi].explain }));
    }
    return state;
  }

  // শিক্ষার্থীর অনুরোধ: /exam/...
  async function handleStudent(request, response, path, method) {
    sweep();
    if (method !== "POST") throw new RequestError(404, "পাতাটি পাওয়া যায়নি।");
    const body = await readBody(request);
    if (path === "/exam/join") {
      limit(request, "j", 150);
      const code = text(body.code, 10).replace(/\D/g, "");
      const room = /^\d{6}$/.test(code) ? sql.roomByCode.get(code) : null;
      if (!room || isOver(room, Date.now())) {
        limit(request, "x", 20);
        throw new RequestError(404, "এই কোডে কোনো চলমান পরীক্ষা নেই। শিক্ষকের দেওয়া ৬ অঙ্কের কোড আবার দেখো।");
      }
      const name = cleanName(body.name, 40);
      const roll = cleanName(body.roll, 12);
      if (name.length < 2 || !roll) throw new RequestError(400, "তোমার নাম আর রোল নম্বর লেখো।");
      const raw = randomBytes(32).toString("hex");
      const tokenHash = sha256(raw).toString("hex");
      const existing = sql.entryByName.get(room.id, name, roll);
      if (existing) {
        if (!sql.reclaim.run(tokenHash, existing.id).changes) {
          throw new RequestError(409, "এই নাম ও রোল দিয়ে আগেই একজন যোগ দিয়েছে। আগের ফোন থেকে চালিয়ে যাও, অথবা শিক্ষককে বলো “আবার ঢোকার অনুমতি” দিতে।");
        }
      } else {
        if (sql.entryCount.get(room.id).n >= maxEntries) throw new RequestError(429, "এই রুমে সর্বোচ্চ " + maxEntries + " জন যোগ দিতে পারে। রুমটি পূর্ণ।");
        const questions = JSON.parse(room.questions_json);
        const order = shuffled(questions.length).map((qi) => [qi, shuffled(questions[qi].options.length)]);
        sql.addEntry.run(randomUUID(), room.id, tokenHash, name, roll, JSON.stringify(order), JSON.stringify(questions.map(() => null)), Date.now());
      }
      const entry = sql.entryByToken.get(tokenHash);
      return json(response, 200, { token: raw, state: studentState(room, entry) });
    }
    limit(request, "s", 600);
    const { entry, room } = entryFromToken(body);
    if (path === "/exam/state") return json(response, 200, { state: studentState(room, entry) });
    const now = Date.now();
    const open = room.status === "live" && room.ends_at > now && !entry.submitted_at;
    if (path === "/exam/away") {
      if (open) sql.away.run(entry.id);
      return json(response, 200, { ok: true });
    }
    if (path === "/exam/answer") {
      if (!open) throw new RequestError(409, room.status === "waiting" ? "পরীক্ষা এখনো শুরু হয়নি।" : "পরীক্ষার সময় শেষ বা উত্তর জমা হয়ে গেছে।");
      const order = JSON.parse(entry.order_json);
      const index = body.index;
      if (!Number.isInteger(index) || index < 0 || index >= order.length) throw new RequestError(400, "প্রশ্নটি বোঝা যায়নি।");
      const [qi, perm] = order[index];
      const choice = body.choice;
      if (choice !== null && (!Number.isInteger(choice) || choice < 0 || choice >= perm.length)) throw new RequestError(400, "উত্তরটি বোঝা যায়নি।");
      const answers = answersOf(entry);
      answers[qi] = choice === null ? null : perm[choice];
      sql.saveAnswers.run(JSON.stringify(answers), entry.id);
      return json(response, 200, { ok: true });
    }
    if (path === "/exam/submit") {
      if (room.status === "live" && !entry.submitted_at) sql.submit.run(Math.min(now, room.ends_at), entry.id);
      return json(response, 200, { state: studentState(sql.roomById.get(room.id), sql.entryByToken.get(entry.token_hash)) });
    }
    throw new RequestError(404, "পাতাটি পাওয়া যায়নি।");
  }

  return { handleTeacher, handleStudent };
}

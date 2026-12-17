// লাইভ পরীক্ষা (শিক্ষকের পাতা): প্রশ্ন বাছাই করে রুম খোলা, রুম কোড দেখানো, সরাসরি অগ্রগতি, ফলাফল ও ভুলের মানচিত্র।
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const bn = PB.bn, esc = PB.escape;
  const api = (path, body) => PB.studentRequest("/teacher/exams" + path, body);
  const letters = ["ক", "খ", "গ", "ঘ", "ঙ"];
  const statusName = { waiting: "শুরুর অপেক্ষায়", live: "চলছে", ended: "শেষ" };
  const date = new Intl.DateTimeFormat("bn-BD", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Dhaka" });
  const say = (text) => { const box = $("[data-eh-status]"); box.textContent = text; box.hidden = !text; };
  const views = ["login", "home", "room"];
  const show = (name) => views.forEach((v) => { $('[data-eh-view="' + v + '"]').hidden = v !== name; });
  const subjName = (id) => SUBJECTS[id]?.name ?? "";
  const className = (id) => CLASSES.find((c) => c.id === id)?.name ?? "";
  const joinUrl = "prosnopath.com/exam.html";

  // ── প্রশ্ন বাছাই ──
  const entries = PB.entries().filter((e) => e.mcq?.some((q) => !q.figure && !q.useFigure));
  const cls = $("[data-eh-class]"), subj = $("[data-eh-subject]"), chap = $("[data-eh-chapter]");
  const pool = $("[data-eh-pool]"), basket = new Map();
  const keyOf = (e, i) => e.classId + "|" + e.subjectId + "|" + e.chapter + "|" + i;
  const current = () => entries.find((e) => e.classId === cls.value && e.subjectId === subj.value && e.chapter === chap.value);
  const usable = (e) => e.mcq.map((q, i) => ({ q, i })).filter(({ q }) => !q.figure && !q.useFigure);

  function fillClasses() {
    PB.select(cls, CLASSES.filter((c) => entries.some((e) => e.classId === c.id)).map((c) => [c.id, c.name]), "c8");
    fillSubjects();
  }
  function fillSubjects() {
    PB.select(subj, [...new Set(entries.filter((e) => e.classId === cls.value).map((e) => e.subjectId))].map((id) => [id, subjName(id)]));
    fillChapters();
  }
  function fillChapters() {
    PB.select(chap, entries.filter((e) => e.classId === cls.value && e.subjectId === subj.value).map((e) => [e.chapter, e.chapter + " (" + bn(usable(e).length) + "টি)"]));
    chapterChanged();
  }
  function chapterChanged() {
    renderPool();
    const title = $("[data-eh-title]");
    if (!title.dataset.touched && chap.value) title.value = chap.value + ": লাইভ পরীক্ষা";
  }
  function renderPool() {
    const e = current();
    if (!e) { pool.innerHTML = ""; return; }
    pool.innerHTML = usable(e).map(({ q, i }) => {
      const key = keyOf(e, i);
      return '<li><label><input type="checkbox" data-key="' + esc(key) + '"' + (basket.has(key) ? " checked" : "") + '><span>' + esc(q.q)
        + '<small>' + q.options.map((o, k) => (k === q.answer ? "✓ " : "") + letters[k] + ". " + esc(o)).join("  ·  ") + '</small></span></label></li>';
    }).join("");
  }
  function updateBasket() {
    const n = basket.size;
    $("[data-eh-count]").textContent = bn(n) + "টি প্রশ্ন বাছাই হয়েছে" + (n > 50 ? " (সর্বোচ্চ ৫০টি)" : "");
    $("[data-eh-create]").disabled = n < 1 || n > 50;
  }
  pool.addEventListener("change", (ev) => {
    const box = ev.target.closest("[data-key]"); if (!box) return;
    const [c, s, ch, i] = box.dataset.key.split("|");
    const e = entries.find((x) => x.classId === c && x.subjectId === s && x.chapter === ch);
    if (box.checked) basket.set(box.dataset.key, e.mcq[Number(i)]); else basket.delete(box.dataset.key);
    updateBasket();
  });
  $("[data-eh-all]").addEventListener("click", () => {
    const e = current(); if (!e) return;
    usable(e).forEach(({ q, i }) => basket.set(keyOf(e, i), q));
    renderPool(); updateBasket();
  });
  $("[data-eh-random]").addEventListener("click", () => {
    const e = current(); if (!e) return;
    const list = usable(e).sort(() => Math.random() - .5).slice(0, 10);
    list.forEach(({ q, i }) => basket.set(keyOf(e, i), q));
    renderPool(); updateBasket();
  });
  $("[data-eh-clear]").addEventListener("click", () => { basket.clear(); renderPool(); updateBasket(); });
  cls.addEventListener("change", fillSubjects);
  subj.addEventListener("change", fillChapters);
  chap.addEventListener("change", chapterChanged);
  $("[data-eh-title]").addEventListener("input", (ev) => { ev.target.dataset.touched = "1"; });

  $("[data-eh-form]").addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const button = $("[data-eh-create]");
    button.disabled = true;
    try {
      const first = [...basket.keys()][0].split("|");
      const { id } = await api("", {
        title: $("[data-eh-title]").value, minutes: Number($("[data-eh-minutes]").value), showAnswers: $("[data-eh-show]").checked,
        classId: first[0], subjectId: first[1], chapter: first[2],
        questions: [...basket.values()].map(({ q, options, answer, explain }) => ({ q, options, answer, explain: explain || "" }))
      });
      basket.clear(); renderPool(); updateBasket();
      location.hash = "room=" + id;
    } catch (error) { say(error.message); button.disabled = false; }
  });

  // ── আমার পরীক্ষা ──
  async function loadList() {
    const { exams } = await api("");
    $("[data-eh-list]").innerHTML = exams.length ? exams.map((x) =>
      '<li><a href="#room=' + esc(x.id) + '"><b>' + esc(x.title) + '</b><span>' + esc([className(x.classId), subjName(x.subjectId)].filter(Boolean).join(", "))
      + ' · ' + bn(x.total) + 'টি প্রশ্ন · ' + bn(x.entries) + ' জন · ' + date.format(new Date(x.createdAt)) + '</span></a>'
      + '<em class="eh-pill" data-s="' + x.status + '">' + statusName[x.status] + (x.status !== "ended" ? " · কোড " + bn(x.code) : "") + '</em></li>').join("")
      : '<li class="eh-empty">এখনো কোনো পরীক্ষা নেননি। ওপরে প্রশ্ন বেছে প্রথম পরীক্ষাটি খুলুন।</li>';
  }

  // ── রুম ──
  let roomId = "", poll = 0, data = null, skew = 0, tick = 0;
  const clock = (ms) => { const s = Math.max(0, Math.round(ms / 1000)); return bn(Math.floor(s / 60)) + ":" + bn(String(s % 60).padStart(2, "0")); };

  async function loadRoom() {
    try {
      data = await api("/" + roomId);
      skew = data.now - Date.now();
      renderRoom();
      say("");
    } catch (error) {
      say(error.message);
      if (error.status === 404) { stopRoom(); location.hash = ""; }
    }
  }
  function stopRoom() { clearInterval(poll); clearInterval(tick); poll = tick = 0; }
  function startRoom(id) {
    stopRoom(); roomId = id; data = null;
    show("room");
    $("[data-eh-room]").innerHTML = '<p class="eh-empty">লোড হচ্ছে…</p>';
    loadRoom();
    poll = setInterval(() => { if (!document.hidden && data?.room.status !== "ended") loadRoom(); }, 3000);
    tick = setInterval(() => {
      const t = $("[data-eh-left]");
      if (t && data?.room.status === "live") t.textContent = clock(data.room.endsAt - (Date.now() + skew));
    }, 1000);
  }

  function misconceptions(qs, people) {
    const n = people.length;
    if (!n) return '<p class="eh-empty">কেউ যোগ দিলে এখানে প্রতিটি প্রশ্নের উত্তরের ভাগ দেখা যাবে।</p>';
    const rows = qs.map((q, i) => {
      const answered = q.picks.reduce((a, b) => a + b, 0);
      const right = q.picks[q.answer];
      const wrongIdx = q.picks.map((c, k) => [c, k]).filter(([, k]) => k !== q.answer).sort((a, b) => b[0] - a[0])[0];
      return { q, i, answered, right, rate: n ? right / n : 0, wrong: wrongIdx && wrongIdx[0] > 0 ? wrongIdx : null };
    });
    const hardest = rows.filter((r) => r.answered).sort((a, b) => a.rate - b.rate).slice(0, 3).filter((r) => r.rate < .7);
    const cards = hardest.length ? '<div class="eh-cards">' + hardest.map((r) =>
      '<article class="eh-card"><p class="eh-card-cap">আবার বোঝানোর কার্ড · প্রশ্ন ' + bn(r.i + 1) + ' · সঠিক ' + bn(Math.round(r.rate * 100)) + '%</p>'
      + '<h4>' + esc(r.q.q) + '</h4>'
      + '<p><b>সঠিক উত্তর:</b> ' + esc(r.q.options[r.q.answer]) + '</p>'
      + (r.wrong ? '<p class="eh-wrong"><b>সবচেয়ে বেশি বেছে নেওয়া ভুল:</b> ' + esc(r.q.options[r.wrong[1]]) + ' (' + bn(r.wrong[0]) + ' জন)</p>' : "")
      + (r.q.explain ? '<p><b>ব্যাখ্যা:</b> ' + esc(r.q.explain) + '</p>' : "")
      + '<p class="eh-tip">ক্লাসে জিজ্ঞেস করুন: “যারা “' + esc(r.wrong ? r.q.options[r.wrong[1]] : "অন্য উত্তর") + '” বেছেছ, কীভাবে ভেবেছিলে?” তারপর ব্যাখ্যাটি বোর্ডে দেখান।</p></article>').join("") + '</div>'
      : '<p class="eh-good">দারুণ! কোনো প্রশ্নে ৭০ শতাংশের কম সঠিক হয়নি।</p>';
    const bars = '<ol class="eh-qstats">' + rows.map((r) => '<li><p><b>' + bn(r.i + 1) + '.</b> ' + esc(r.q.q) + ' <em>' + bn(Math.round(r.rate * 100)) + '% সঠিক</em></p>'
      + '<div class="eh-bars">' + r.q.options.map((o, k) => {
        const c = r.q.picks[k], w = n ? Math.round(c / n * 100) : 0;
        const kind = k === r.q.answer ? "right" : r.wrong && k === r.wrong[1] ? "trap" : "other";
        return '<div class="eh-bar" data-k="' + kind + '"><span>' + letters[k] + '. ' + esc(o) + '</span><i style="--w:' + w + '%"></i><b>' + bn(c) + '</b></div>';
      }).join("") + (r.q.blank ? '<div class="eh-bar" data-k="blank"><span>উত্তর দেয়নি</span><i style="--w:' + Math.round(r.q.blank / n * 100) + '%"></i><b>' + bn(r.q.blank) + '</b></div>' : "")
      + '</div></li>').join("") + '</ol>';
    return '<h3>সবচেয়ে বেশি ভুল হওয়া প্রশ্ন</h3>' + cards + '<h3>প্রতিটি প্রশ্নের উত্তরের ভাগ</h3>' + bars;
  }

  function renderRoom() {
    const { room, total, entries: people, questions } = data;
    const live = room.status === "live", waiting = room.status === "waiting", ended = room.status === "ended";
    const done = people.filter((p) => p.submittedAt).length;
    const avg = people.length ? people.reduce((a, p) => a + p.score, 0) / people.length : 0;
    const sorted = ended ? people.slice().sort((a, b) => b.score - a.score) : people;
    const openTab = $("[data-eh-room] [data-tab][aria-selected=true]")?.dataset.tab ?? "people";
    $("[data-eh-room]").innerHTML =
      '<div class="eh-room-head"><div><p class="eh-kicker"><a href="#">← আমার পরীক্ষা</a></p><h2>' + esc(room.title) + '</h2><p>'
      + esc([className(room.classId), subjName(room.subjectId)].filter(Boolean).join(", ")) + ' · ' + bn(total) + 'টি প্রশ্ন · ' + bn(room.minutes) + ' মিনিট</p></div>'
      + '<span class="eh-pill" data-s="' + room.status + '">' + statusName[room.status] + '</span></div>'
      + (!ended ? '<div class="eh-join"><div><p>শিক্ষার্থীরা ফোনে খুলবে</p><strong>' + joinUrl + '</strong><p>তারপর এই কোড দেবে</p></div><b class="eh-code" aria-label="রুম কোড">' + bn(room.code).replace(/(.{3})/, "$1 ") + '</b></div>' : "")
      + '<div class="eh-stats"><p><b>' + bn(people.length) + '</b>জন যোগ দিয়েছে</p><p><b>' + bn(done) + '</b>জন জমা দিয়েছে</p>'
      + '<p><b>' + bn(Math.round(avg * 10) / 10) + '/' + bn(total) + '</b>গড় নম্বর</p>'
      + (live ? '<p class="eh-left"><b data-eh-left>' + clock(room.endsAt - (Date.now() + skew)) + '</b>বাকি সময়</p>' : "") + '</div>'
      + '<div class="eh-actions">'
      + (waiting ? '<button class="btn btn-primary" type="button" data-act="start">▶ পরীক্ষা শুরু করুন</button>' : "")
      + (live ? '<button class="btn btn-secondary" type="button" data-act="end">■ এখনই শেষ করুন</button>' : "")
      + (ended ? '<button class="btn btn-secondary" type="button" data-act="print">🖨 ফলাফল প্রিন্ট</button>' : "")
      + '<button class="text-button" type="button" data-act="delete">রুম মুছে ফেলুন</button></div>'
      + (waiting ? '<p class="eh-note">সবাই যোগ দিলে “পরীক্ষা শুরু করুন” চাপুন। তখনই সবার ফোনে প্রশ্ন আসবে আর ' + bn(room.minutes) + ' মিনিটের ঘড়ি চালু হবে।</p>' : "")
      + '<div class="eh-tabs" role="tablist"><button type="button" role="tab" data-tab="people" aria-selected="' + (openTab === "people") + '">শিক্ষার্থী</button>'
      + '<button type="button" role="tab" data-tab="map" aria-selected="' + (openTab === "map") + '">ভুলের মানচিত্র</button></div>'
      + '<div data-pane="people"' + (openTab === "people" ? "" : " hidden") + '>' + (people.length ? '<table class="eh-table"><thead><tr><th>' + (ended ? "স্থান" : "#") + '</th><th>নাম</th><th>রোল</th><th>অগ্রগতি</th><th>নম্বর</th><th>অন্য ট্যাবে</th><th></th></tr></thead><tbody>'
        + sorted.map((p, i) => '<tr><td>' + bn(i + 1) + '</td><td>' + esc(p.name) + (p.submittedAt ? ' <span class="eh-done">✓ জমা</span>' : "") + (!p.connected ? ' <span class="eh-off">আবার ঢুকতে পারবে</span>' : "") + '</td><td>' + esc(p.roll) + '</td>'
          + '<td><span class="eh-prog"><i style="--w:' + Math.round(p.answered / total * 100) + '%"></i></span> ' + bn(p.answered) + '/' + bn(total) + '</td>'
          + '<td><b>' + bn(p.score) + '</b></td><td>' + (p.away ? '<span class="eh-away">' + bn(p.away) + ' বার</span>' : "—") + '</td>'
          + '<td class="eh-row-act">' + (!ended && p.connected ? '<button type="button" class="text-button" data-release="' + esc(p.id) + '" title="ফোন বদলালে বা পাতা হারালে">আবার ঢুকতে দিন</button>' : "")
          + '<button type="button" class="text-button" data-remove="' + esc(p.id) + '">সরান</button></td></tr>').join("") + '</tbody></table>'
        : '<p class="eh-empty">এখনো কেউ যোগ দেয়নি। শিক্ষার্থীদের ওপরের ঠিকানা আর কোডটি দিন।</p>') + '</div>'
      + '<div data-pane="map"' + (openTab === "map" ? "" : " hidden") + '>' + misconceptions(questions, people) + '</div>';
  }

  $("[data-eh-room]").addEventListener("click", async (ev) => {
    const tab = ev.target.closest("[data-tab]");
    if (tab) {
      ev.currentTarget.querySelectorAll("[data-tab]").forEach((b) => b.setAttribute("aria-selected", String(b === tab)));
      ev.currentTarget.querySelectorAll("[data-pane]").forEach((p) => { p.hidden = p.dataset.pane !== tab.dataset.tab; });
      return;
    }
    const act = ev.target.closest("[data-act]")?.dataset.act;
    const release = ev.target.closest("[data-release]")?.dataset.release;
    const remove = ev.target.closest("[data-remove]")?.dataset.remove;
    try {
      if (act === "print") return window.print();
      if (act === "start") data = await api("/" + roomId + "/start", {});
      else if (act === "end") { if (!confirm("এখনই পরীক্ষা শেষ করবেন? যারা জমা দেয়নি, তাদের যতটুকু উত্তর দেওয়া আছে ততটুকু ধরা হবে।")) return; data = await api("/" + roomId + "/end", {}); }
      else if (act === "delete") {
        if (!confirm("রুম আর সব শিক্ষার্থীর ফল মুছে যাবে। নিশ্চিত?")) return;
        await api("/" + roomId + "/delete", {}); location.hash = ""; return;
      } else if (release) data = await api("/" + roomId + "/release", { entryId: release });
      else if (remove) { if (!confirm("এই শিক্ষার্থী আর তার উত্তর সরিয়ে দেবেন?")) return; data = await api("/" + roomId + "/remove", { entryId: remove }); }
      else return;
      skew = data.now - Date.now();
      renderRoom();
    } catch (error) { say(error.message); }
  });

  async function route() {
    const id = /^#room=([0-9a-f-]{36})$/.exec(location.hash)?.[1];
    if (id) return startRoom(id);
    stopRoom(); show("home");
    try { await loadList(); } catch (error) { say(error.message); }
  }

  async function init() {
    fillClasses(); updateBasket();
    try {
      const { teacher } = await PB.studentRequest("/teacher/session");
      if (!teacher) { show("login"); say(""); return; }
      $("[data-eh-who]").textContent = teacher.name;
      $(".eh-who").hidden = false;
      if (teacher.status !== "approved") $("[data-eh-pending]").hidden = false;
      say("");
      addEventListener("hashchange", route);
      route();
    } catch (error) { say(error.message); }
  }
  init();
})();

// ক্যারিয়ার কর্নার · নিয়োগ/নিবন্ধন প্রস্তুতির সাধারণ ইঞ্জিন: বিগত প্রশ্ন সমাধান, বিষয়ভিত্তিক অনুশীলন ও মডেল টেস্ট।
// পাতাভেদে লেখা ও নিয়ম window.NT_PAGE থেকে আসে (না থাকলে শিক্ষক নিবন্ধনের মান)।
(() => {
  const root = document.querySelector("[data-nt]");
  if (!root || !window.NT) return;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const bn = (n) => String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);
  const num = (v) => (v < 0 ? "−" : "") + bn(String(Math.round(Math.abs(v) * 100) / 100));
  const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7).toString(36);
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const CFG = window.NT_PAGE || {};
  const KEY = CFG.key || "proshnopath-ntrca-v1";
  const st = (() => { try { return JSON.parse(localStorage.getItem(KEY)) ?? {}; } catch { return {}; } })();
  st.hist ??= []; st.seen ??= {}; st.wrong ??= []; st.neg ??= false;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { /* সংরক্ষণ না হলেও চলবে */ } };

  const SUBJ = Object.fromEntries(window.NT_SUBJECTS.map(([id, name, mark]) => [id, { name, mark }]));
  const ORDER = window.NT_SUBJECTS.map(([id]) => id);
  const EXAM = Object.fromEntries(window.NT_EXAMS.map(([id, name, sub]) => [id, { name, sub }]));
  const Q = {};
  window.NT.forEach(([subj, q, opts, why, exam, n]) => { const id = hash(subj + q + (exam || "")); Q[id] = { id, subj, q, opts, why, exam, n }; });
  const ALL = Object.values(Q);
  // প্রস্তাবিত কাঠামো: চার বিষয়ে ২৫ করে ১০০ নম্বর, ১ ঘণ্টা
  const TYPES = CFG.types || {
    full: { name: "পূর্ণ মডেল টেস্ট", per: 25, minutes: 60, note: "প্রিলিমিনারির প্রস্তাবিত কাঠামোয়: চার বিষয়ে ২৫টি করে প্রশ্ন।" },
    mini: { name: "মিনি টেস্ট", per: 5, minutes: 12, note: "হাতে সময় কম থাকলে: প্রতি বিষয়ে ৫টি প্রশ্ন।" }
  };
  const PASS = CFG.passPct === undefined ? 40 : CFG.passPct;
  const PENALTY = 0.25;
  // বিষয়ভেদে আলাদা প্রশ্নসংখ্যা (t.perSubj), না থাকলে সব বিষয়ে t.per
  const perOf = (t, s) => (t.perSubj && t.perSubj[s] !== undefined ? t.perSubj[s] : t.per);
  let run = null, tick = null;

  const clock = (ms) => {
    const s = Math.max(0, Math.round(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60;
    return bn((h ? h + ":" : "") + String(m).padStart(h ? 2 : 1, "0") + ":" + String(x).padStart(2, "0"));
  };
  const examLabel = (x) => x.exam && EXAM[x.exam] ? EXAM[x.exam].name + (x.n ? ", প্রশ্ন " + bn(x.n) : "") : "";
  const byExam = (id) => ALL.filter((x) => x.exam === id).sort((a, b) => a.n - b.n);

  // ---------- মূল পাতা ----------
  function home(focusSel) {
    clearInterval(tick); run = null;
    const cur = st.cur;
    const seenN = ALL.filter((x) => st.seen[x.id]).length;
    root.innerHTML = (cur ? '<div class="mt-resume"><p><b>' + esc(cur.title) + '</b> অসমাপ্ত আছে: ' + bn(Object.keys(cur.ans).length) + '/' + bn(cur.ids.length) + 'টির উত্তর দেওয়া, বাকি সময় ' + clock(cur.end - Date.now()) + '।</p><div class="actions"><button type="button" class="btn btn-primary" data-resume>পরীক্ষায় ফিরে যাও</button><button type="button" class="btn btn-secondary" data-discard>বাতিল করো</button></div></div>' : '')
      + (!window.NT_EXAMS.length ? '' : '<section class="nt-block" id="nt-past" aria-labelledby="ntPastH"><h2 class="cp-h" id="ntPastH">বিগত পরীক্ষার প্রশ্ন ও সমাধান</h2>'
      + '<p class="nt-lead">আসল প্রশ্নপত্র ধরে অনুশীলন করো, অথবা সময় ধরে পুরো সেটের পরীক্ষা দাও। প্রতিটি উত্তরের সঙ্গে ব্যাখ্যা আছে।</p><div class="mt-types">'
      + window.NT_EXAMS.map(([id, name, sub]) => {
        const n = byExam(id).length, mins = Math.max(10, Math.round(n * 0.6));
        return '<article class="mt-type nt-exam"><h3>' + esc(name) + '</h3><p class="muted">' + esc(sub) + '</p><p><b>' + bn(n) + 'টি প্রশ্ন</b> · পরীক্ষায় ' + bn(mins) + ' মিনিট</p>'
          + '<div class="actions"><button type="button" class="btn btn-primary" data-practice="exam:' + id + '">অনুশীলন করো</button><button type="button" class="btn btn-secondary" data-begin="exam:' + id + '"' + (cur ? " disabled" : "") + '>সময় ধরে পরীক্ষা</button></div></article>';
      }).join("") + '</div><p class="muted">আরও বছরের প্রশ্ন ধাপে ধাপে যোগ হচ্ছে।</p></section>')
      + '<section class="nt-block" id="nt-subjects" aria-labelledby="ntSubH"><h2 class="cp-h" id="ntSubH">' + esc(CFG.subjTitle || "বিষয়ভিত্তিক অনুশীলন") + '</h2>' + (CFG.subjLead ? '<p class="nt-lead">' + esc(CFG.subjLead) + '</p>' : '') + '<ul class="nt-subjects">'
      + ORDER.map((s) => {
        const all = ALL.filter((x) => x.subj === s), seen = all.filter((x) => st.seen[x.id]).length;
        return '<li><span class="nt-mark" aria-hidden="true">' + esc(SUBJ[s].mark) + '</span><b>' + esc(SUBJ[s].name) + '</b><small>' + bn(all.length) + 'টি প্রশ্ন · দেখা হয়েছে ' + bn(seen) + 'টি</small><button type="button" class="btn btn-secondary" data-practice="subj:' + s + '"' + (all.length ? "" : " disabled") + '>২০টির সেট শুরু</button></li>';
      }).join("")
      + '</ul><div class="actions"><button type="button" class="btn btn-primary" data-practice="mix">সব বিষয় মিলিয়ে ২০টি</button>'
      + (st.wrong.length ? '<button type="button" class="btn btn-secondary" data-practice="wrong">ভুলগুলো আবার (' + bn(st.wrong.length) + ')</button>' : '') + '</div>'
      + '<p class="muted">মোট ' + bn(ALL.length) + 'টি প্রশ্নের মধ্যে তুমি ' + bn(seenN) + 'টি দেখেছ।</p></section>'
      + '<section class="nt-block" id="nt-test" aria-labelledby="ntTestH"><h2 class="cp-h" id="ntTestH">মডেল টেস্ট</h2>'
      + '<p class="nt-lead">' + esc(CFG.testLead || "বিষয়ভিত্তিক নম্বর বণ্টন মেনে ভান্ডার থেকে এলোমেলো প্রশ্ন আসে, প্রতিবার নতুন সেট।") + '</p><div class="mt-types">'
      + Object.entries(TYPES).map(([k, t]) => '<article class="mt-type"><h3>' + esc(t.name) + '</h3><p><b>' + bn(ORDER.reduce((sum, s) => sum + Math.min(perOf(t, s), ALL.filter((x) => x.subj === s).length), 0)) + 'টি প্রশ্ন</b> · ' + bn(t.minutes) + ' মিনিট</p><p class="muted">' + esc(t.note) + '</p>'
        + '<button type="button" class="btn ' + (k === "full" ? "btn-primary" : "btn-secondary") + '" data-begin="model:' + k + '"' + (cur ? " disabled" : "") + '>শুরু করো</button></article>').join("")
      + '</div><label class="nt-neg"><input type="checkbox" data-neg' + (st.neg ? " checked" : "") + '> প্রতি ভুল উত্তরে ০.২৫ নম্বর কাটো (নেগেটিভ মার্কিং)</label>'
      + '<p class="muted">' + esc(CFG.negNote || "১৯তম নিবন্ধনে নেগেটিভ মার্কিং থাকবে কি না, তা এখনো চূড়ান্ত হয়নি। দুই নিয়মেই অনুশীলন করে রাখো।") + '</p>'
      + (st.hist.length ? '<section class="mt-hist" aria-labelledby="ntHist"><h3 id="ntHist">তোমার আগের ফল</h3><ol>' + st.hist.slice(0, 5).map((h) => '<li><span>' + esc(h.date) + ' · ' + esc(h.title) + '</span><b>' + num(h.score) + ' / ' + bn(h.total) + '</b></li>').join("") + '</ol></section>' : '')
      + '</section>'
      + '<p class="muted nt-foot">' + esc(CFG.foot || "বিগত পরীক্ষার প্রশ্ন পরীক্ষায় যেমন ছিল তেমন রাখা হয়েছে; প্রতিটি উত্তর প্রশ্নপাঠ নিজে যাচাই করেছে, ব্যাখ্যাগুলো আমাদের নিজের লেখা। যে প্রশ্নের মূল লেখা অসম্পূর্ণ পাওয়া গেছে, সেটি বাদ রাখা হয়েছে।") + ' শেষ হালনাগাদ: ' + esc(window.NT_UPDATED) + '। ভুল চোখে পড়লে <a href="contact.html">জানাও</a>।</p>';
    if (focusSel) root.querySelector(focusSel)?.focus();
  }

  // ---------- অনুশীলন ----------
  function practice(which) {
    let items, title;
    const [kind, arg] = which.split(":");
    if (kind === "exam") { items = byExam(arg); title = EXAM[arg].name; }
    else if (kind === "subj") { items = shuffle(ALL.filter((x) => x.subj === arg)).slice(0, 20); title = SUBJ[arg].name; }
    else if (kind === "wrong") { items = shuffle(ALL.filter((x) => st.wrong.includes(x.id))).slice(0, 20); title = "ভুলগুলো আবার"; }
    else { items = shuffle(ALL).slice(0, 20); title = "মিশ্র অনুশীলন"; }
    if (!items.length) return;
    run = { which, title, items: items.map((x) => ({ ...x, order: shuffle([0, 1, 2, 3]) })), i: 0, score: 0, answered: false, misses: [], startedAt: Date.now() };
    question();
    root.scrollIntoView({ block: "start" });
  }

  function question() {
    const x = run.items[run.i], tag = examLabel(x);
    root.innerHTML = '<div class="cp-run"><div class="cp-top"><button type="button" class="text-button" data-home>← ফিরে যাও</button><span>' + esc(run.title) + '</span><span>' + bn(run.i + 1) + '/' + bn(run.items.length) + '</span></div>'
      + '<div class="cp-progress"><span style="width:' + (run.i / run.items.length * 100) + '%"></span></div>'
      + '<div class="cp-badges"><span class="cp-tag">' + esc(SUBJ[x.subj].name) + '</span>' + (tag ? '<span class="cp-exam"><span aria-hidden="true">★</span> ' + esc(tag) + '</span>' : '') + '</div>'
      + '<h2 class="cp-q" tabindex="-1">' + esc(x.q) + '</h2><div class="cp-opts">' + x.order.map((o, k) =>
        '<button type="button" data-opt="' + o + '"><span>' + "কখগঘ"[k] + '</span>' + esc(x.opts[o]) + '</button>').join("") + '</div><div class="cp-feedback" role="status"></div></div>';
    root.querySelector(".cp-q").focus();
  }

  function answer(o) {
    if (run.answered) return;
    run.answered = true;
    const x = run.items[run.i], ok = o === 0;
    st.seen[x.id] = 1;
    if (ok) { run.score++; st.wrong = st.wrong.filter((id) => id !== x.id); }
    else if (!st.wrong.includes(x.id)) st.wrong.push(x.id);
    if (!ok) run.misses.push({ q: x.q, options: x.opts, answer: 0, choice: o, explain: x.why });
    save();
    root.querySelectorAll(".cp-opts button").forEach((b) => {
      const v = Number(b.dataset.opt); b.disabled = true;
      if (v === 0) b.classList.add("is-right"); else if (v === o) b.classList.add("is-wrong");
    });
    const last = run.i === run.items.length - 1;
    root.querySelector(".cp-feedback").innerHTML = '<p class="' + (ok ? "ok" : "no") + '"><b>' + (ok ? "ঠিক উত্তর।" : "সঠিক উত্তর: " + esc(x.opts[0]) + "।") + '</b> ' + esc(x.why) + '</p>'
      + '<button type="button" class="btn btn-primary" data-next>' + (last ? "ফল দেখো" : "পরের প্রশ্ন") + '</button>';
    root.querySelector("[data-next]").focus();
  }

  // এই ইঞ্জিন দুই পাতায় চলে: শিক্ষক নিবন্ধন আর স্বাস্থ্য অধিদপ্তর
  const SRC = CFG.key ? "health" : "ntrca";
  const SRC_NAME = CFG.key ? "স্বাস্থ্য অধিদপ্তর" : "শিক্ষক নিবন্ধন";
  const SRC_LINK = CFG.key ? "health-jobs.html" : "ntrca.html";
  function practiceDone() {
    const n = run.items.length, pct = Math.round(run.score / n * 100);
    PB.progress?.record({
      source: SRC, itemId: run.which, title: SRC_NAME + " · " + run.title, subject: SRC_NAME, classId: "job", link: SRC_LINK,
      total: n, correct: run.score, seconds: (Date.now() - run.startedAt) / 1000, mistakes: run.misses
    });
    root.innerHTML = '<div class="cp-result"><h2 tabindex="-1">' + bn(n) + 'টির মধ্যে ' + bn(run.score) + 'টি ঠিক (' + bn(pct) + '%)</h2>'
      + '<p>' + (pct >= 80 ? "চমৎকার! এবার সময় ধরে পরীক্ষা দিয়ে গতি যাচাই করো।" : pct >= 50 ? "ভালো চলছে। ভুলগুলো আরেকবার দেখে নাও।" : "ঘাবড়ানোর কিছু নেই; ভুলগুলোই তোমার পড়ার তালিকা।") + '</p>'
      + '<div class="actions">' + (st.wrong.length ? '<button type="button" class="btn btn-secondary" data-practice="wrong">ভুলগুলো আবার</button>' : '')
      + (run.which.startsWith("exam") || run.which === "wrong" ? '' : '<button type="button" class="btn btn-secondary" data-practice="' + run.which + '">আরেক সেট</button>')
      + '<button type="button" class="btn btn-primary" data-home>মূল তালিকায়</button></div></div>';
    root.querySelector("h2").focus();
  }

  // ---------- সময় ধরে পরীক্ষা ----------
  function begin(which) {
    const [kind, arg] = which.split(":");
    let ids, title, minutes;
    if (kind === "exam") { ids = byExam(arg).map((x) => x.id); title = EXAM[arg].name; minutes = Math.max(10, Math.round(ids.length * 0.6)); }
    else {
      const t = TYPES[arg];
      ids = ORDER.flatMap((s) => shuffle(ALL.filter((x) => x.subj === s)).slice(0, perOf(t, s)).map((x) => x.id));
      title = t.name; minutes = t.minutes;
    }
    if (!ids.length) return;
    st.cur = { which, title, ids, neg: st.neg, ord: Object.fromEntries(ids.map((id) => [id, shuffle([0, 1, 2, 3])])), ans: {}, i: 0, start: Date.now(), end: Date.now() + minutes * 60000 };
    save(); exam(true);
    root.scrollIntoView({ block: "start" });
  }

  function exam(focusQ) {
    const c = st.cur;
    if (!c) return home();
    if (Date.now() >= c.end) return finish(true);
    const id = c.ids[c.i], x = Q[id];
    if (!x) { c.ids.splice(c.i, 1); c.i = Math.min(c.i, c.ids.length - 1); save(); return c.ids.length ? exam(focusQ) : home(); }
    const done = Object.keys(c.ans).length;
    root.innerHTML = '<div class="mt-bar"><span><b>' + esc(c.title) + '</b></span><span class="mt-timer" role="timer" aria-label="বাকি সময়">⏱ <b data-clock>' + clock(c.end - Date.now()) + '</b></span><button type="button" class="btn btn-primary" data-submit>জমা দাও</button></div>'
      + '<div class="mt-q"><p class="mt-meta">প্রশ্ন ' + bn(c.i + 1) + '/' + bn(c.ids.length) + ' · ' + esc(SUBJ[x.subj].name) + '</p><h3 tabindex="-1">' + esc(x.q) + '</h3><div class="mt-opts" role="radiogroup" aria-label="উত্তর বাছাই">'
      + c.ord[id].map((o, k) => '<button type="button" role="radio" aria-checked="' + (c.ans[id] === o) + '" data-pick="' + o + '"><span>' + "কখগঘ"[k] + '</span>' + esc(x.opts[o]) + '</button>').join("") + '</div>'
      + '<div class="mt-nav"><button type="button" class="btn btn-secondary" data-step="-1"' + (c.i ? "" : " disabled") + '>← আগের</button>'
      + (c.ans[id] !== undefined ? '<button type="button" class="text-button" data-clear>উত্তর মুছো</button>' : '<span></span>')
      + '<button type="button" class="btn btn-secondary" data-step="1"' + (c.i < c.ids.length - 1 ? "" : " disabled") + '>পরের →</button></div></div>'
      + '<details class="mt-palette"' + (c.ids.length <= 60 ? " open" : "") + '><summary>সব প্রশ্নের তালিকা (উত্তর দেওয়া ' + bn(done) + 'টি)</summary><div class="mt-grid">'
      + c.ids.map((qid, k) => '<button type="button" data-go="' + k + '" class="' + (c.ans[qid] !== undefined ? "is-done" : "") + (k === c.i ? " is-here" : "") + '" aria-label="প্রশ্ন ' + bn(k + 1) + (c.ans[qid] !== undefined ? ", উত্তর দেওয়া" : "") + '">' + bn(k + 1) + '</button>').join("") + '</div></details>';
    if (focusQ) root.querySelector(".mt-q h3").focus({ preventScroll: true });
    clearInterval(tick);
    tick = setInterval(() => {
      const left = st.cur ? st.cur.end - Date.now() : 0, el = root.querySelector("[data-clock]");
      if (left <= 0) { clearInterval(tick); finish(true); return; }
      if (el) { el.textContent = clock(left); el.parentElement.classList.toggle("is-low", left < 5 * 60000); }
    }, 1000);
  }

  function finish(timeUp, quiet) {
    clearInterval(tick);
    const c = st.cur;
    if (!c) return home();
    const pen = c.neg ? PENALTY : 0, per = {};
    let right = 0, wrong = 0;
    c.ids.forEach((id) => {
      const x = Q[id]; if (!x) return;
      const p = (per[x.subj] ??= { n: 0, r: 0, w: 0 }); p.n++;
      if (c.ans[id] === undefined) return;
      st.seen[id] = 1;
      if (c.ans[id] === 0) { p.r++; right++; st.wrong = st.wrong.filter((w) => w !== id); } else { p.w++; wrong++; }
    });
    const n = c.ids.filter((id) => Q[id]).length, skip = n - right - wrong, score = right - wrong * pen;
    const used = Math.min(Date.now(), c.end) - c.start;
    const review = c.ids.filter((id) => Q[id] && c.ans[id] !== 0);
    review.forEach((id) => { if (!st.wrong.includes(id)) st.wrong.push(id); });
    const d = new Date();
    st.hist.unshift({ date: bn(d.getDate()) + "/" + bn(d.getMonth() + 1) + "/" + bn(d.getFullYear()), title: c.title, score, total: n });
    st.hist = st.hist.slice(0, 20);
    delete st.cur; save();
    PB.progress?.record({
      source: SRC + "-model", itemId: String(c.which || "model"), title: SRC_NAME + " · " + c.title, subject: SRC_NAME, classId: "job", link: SRC_LINK,
      total: n, correct: right, skipped: skip, seconds: used / 1000,
      mistakes: review.slice(0, 20).map((id) => ({ q: Q[id].q, options: Q[id].opts, answer: 0, choice: c.ans[id] ?? null, explain: Q[id].why }))
    });
    const pass = PASS ? score >= n * PASS / 100 : score >= n * 0.6;
    root.innerHTML = '<div class="mt-result"><p class="mt-meta">' + (timeUp ? "সময় শেষ, পরীক্ষা নিজে থেকে জমা হয়েছে" : esc(c.title) + " জমা হয়েছে") + '</p>'
      + '<h3 tabindex="-1">তোমার নম্বর ' + num(score) + ' / ' + bn(n) + '</h3>'
      + '<p class="mt-advice">' + (PASS ? (pass ? "পাস নম্বর (" + bn(PASS) + "%) পেরিয়েছ। এবার মেধাতালিকায় এগিয়ে থাকতে নম্বর আরও বাড়াও।" : "পাস নম্বর " + bn(PASS) + "%। দুর্বল বিষয়গুলো অনুশীলন করে আবার চেষ্টা করো।") : (pass ? "ভালো ফল! নিয়োগ পরীক্ষায় প্রতিযোগিতা বেশি, তাই ৮০%-এর উপরে রাখার চেষ্টা করো।" : "৬০%-এর নিচে আছ। নিচের ভুলগুলো দেখে দুর্বল অধ্যায়গুলো আবার অনুশীলন করো।")) + '</p>'
      + '<ul class="mt-sum"><li><b>' + bn(right) + '</b><span>সঠিক</span></li><li><b>' + bn(wrong) + '</b><span>ভুল' + (pen ? ' (−' + num(wrong * pen) + ')' : '') + '</span></li><li><b>' + bn(skip) + '</b><span>উত্তর দাওনি</span></li><li><b>' + clock(used) + '</b><span>সময় লেগেছে</span></li></ul>'
      + '<table class="mt-table"><thead><tr><th scope="col">বিষয়</th><th scope="col">প্রশ্ন</th><th scope="col">সঠিক</th><th scope="col">ভুল</th><th scope="col">নম্বর</th></tr></thead><tbody>'
      + ORDER.filter((s) => per[s]).map((s) => { const p = per[s]; return '<tr><th scope="row">' + esc(SUBJ[s].name) + '</th><td>' + bn(p.n) + '</td><td>' + bn(p.r) + '</td><td>' + bn(p.w) + '</td><td>' + num(p.r - p.w * pen) + '</td></tr>'; }).join("")
      + '</tbody></table>'
      + (review.length ? '<details class="mt-review"><summary>ভুল ও বাদ দেওয়া ' + bn(review.length) + 'টি প্রশ্নের সঠিক উত্তর ও ব্যাখ্যা</summary><ol>' + review.map((id) => { const x = Q[id], a = c.ans[id]; return '<li><p class="q">' + esc(x.q) + '</p><p>' + (a === undefined ? '<span class="tag-skip">উত্তর দাওনি</span>' : '<span class="tag-wrong">তোমার উত্তর: ' + esc(x.opts[a]) + '</span>') + '</p><p><b>সঠিক: ' + esc(x.opts[0]) + '</b>। ' + esc(x.why) + '</p></li>'; }).join("") + '</ol></details>' : '')
      + '<div class="actions"><button type="button" class="btn btn-primary" data-begin="' + esc(c.which) + '">আবার পরীক্ষা দাও</button><button type="button" class="btn btn-secondary" data-home>শুরুর পাতায়</button>' + (review.length ? '<button type="button" class="btn btn-secondary" data-practice="wrong">ভুলগুলো অনুশীলন করো</button>' : '') + '</div></div>';
    if (!quiet) { root.querySelector("h3").focus({ preventScroll: true }); root.scrollIntoView({ block: "start" }); }
  }

  root.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || b.disabled) return;
    const c = st.cur;
    if (b.dataset.practice) practice(b.dataset.practice);
    else if (b.dataset.begin) begin(b.dataset.begin);
    else if (b.dataset.opt !== undefined && run) answer(Number(b.dataset.opt));
    else if (b.hasAttribute("data-next") && run) { if (run.i < run.items.length - 1) { run.i++; run.answered = false; question(); } else practiceDone(); }
    else if (b.hasAttribute("data-resume")) exam(true);
    else if (b.hasAttribute("data-discard")) { if (confirm("অসমাপ্ত পরীক্ষাটি বাতিল করবে?")) { delete st.cur; save(); home(); } }
    else if (b.dataset.pick !== undefined && c) { c.ans[c.ids[c.i]] = Number(b.dataset.pick); if (c.i < c.ids.length - 1) c.i++; save(); exam(true); }
    else if (b.hasAttribute("data-clear") && c) { delete c.ans[c.ids[c.i]]; save(); exam(true); }
    else if (b.dataset.step && c) { c.i = Math.max(0, Math.min(c.ids.length - 1, c.i + Number(b.dataset.step))); save(); exam(true); }
    else if (b.dataset.go && c) { c.i = Number(b.dataset.go); save(); exam(true); }
    else if (b.hasAttribute("data-submit") && c) {
      const left = c.ids.length - Object.keys(c.ans).length;
      if (confirm(left ? bn(left) + "টি প্রশ্নের উত্তর দাওনি। তবুও জমা দেবে?" : "পরীক্ষা জমা দেবে?")) finish(false);
    }
    else if (b.hasAttribute("data-home")) home();
  });
  root.addEventListener("change", (e) => {
    if (e.target.hasAttribute("data-neg")) { st.neg = e.target.checked; save(); }
  });
  if (st.cur && Date.now() >= st.cur.end) finish(true, true); else home();
})();

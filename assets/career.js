// ক্যারিয়ার কর্নার · চাকরিপাঠ: বিষয়, ধরন ও উৎস ধরে MCQ অনুশীলন; পরীক্ষায় আসা প্রশ্নে ★ ও গুরুত্বের রং।
(() => {
  const root = document.querySelector("[data-cp]");
  if (!root || !window.CP) return;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const bn = (n) => String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);
  const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7).toString(36);
  const KEY = "proshnopath-career-v1";
  const st = (() => { try { return JSON.parse(localStorage.getItem(KEY)) ?? {}; } catch { return {}; } })();
  st.seen ??= {}; st.wrong ??= []; st.right ??= 0; st.total ??= 0;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { /* ব্যক্তিগত মোডে সংরক্ষণ না হলেও চলবে */ } };

  const SUBJ = Object.fromEntries(window.CP_SUBJECTS.map(([id, name]) => [id, { name }]));
  const PAT = Object.fromEntries(window.CP_PATTERNS);
  // একই বিষয়ে হুবহু একই প্রশ্নবাক্য (যেমন 'কোন বানানটি শুদ্ধ?') থাকলে পরেরটির পরিচয়ে প্রথম অপশনও যুক্ত হয়; আগেরটির পরিচয় (ও শিক্ষার্থীর অগ্রগতি) অপরিবর্তিত থাকে।
  const usedIds = new Set();
  const qid = (subj, q, opts) => { let id = hash(subj + q); if (usedIds.has(id)) id = hash(subj + q + opts[0]); usedIds.add(id); return id; };
  const Q = window.CP.map(([subj, pat, q, opts, why, exams]) => ({ id: qid(subj, q, opts), subj, pat, q, opts, why, exams }));
  const LEVELS = [
    { min: 3, cls: "lv-red", label: "৩+ বার এসেছে" },
    { min: 2, cls: "lv-orange", label: "২ বার এসেছে" },
    { min: 1, cls: "lv-blue", label: "১ বার এসেছে" },
    { min: 0, cls: "lv-gray", label: "অনুশীলনী" }
  ];
  const level = (x) => LEVELS.find((l) => x.exams.length >= l.min);
  const filter = { source: "all", pat: "all", count: 10 };

  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const pool = (subj) => Q.filter((x) => (subj === "all" || x.subj === subj)
    && (filter.pat === "all" || x.pat === filter.pat)
    && (filter.source === "all" || (filter.source === "star" ? x.exams.length > 0 : x.exams.length === 0)));

  let run = null;

  function home(focusSel) {
    const seen = Object.keys(st.seen).length, acc = st.total ? Math.round(st.right / st.total * 100) : null;
    const stars = Q.filter((x) => x.exams.length).length;
    const chip = (key, val, text) => '<button type="button" class="cp-chip" data-f="' + key + '" data-v="' + val + '" aria-pressed="' + (String(filter[key]) === String(val)) + '">' + text + '</button>';
    root.innerHTML =
      '<div class="cp-stats"><div><b>' + bn(Q.length) + '</b><span>মোট প্রশ্ন</span></div><div><b>★ ' + bn(stars) + '</b><span>মূল পরীক্ষায় এসেছে</span></div><div><b>' + bn(seen) + '</b><span>তুমি দেখেছ</span></div><div><b>' + (acc === null ? "—" : bn(acc) + "%") + '</b><span>সঠিক উত্তরের হার</span></div></div>'
      + '<section class="cp-filters" aria-label="প্রশ্ন বাছাই">'
      + '<div class="cp-frow"><span class="cp-flabel" id="fSrc">উৎস</span><div role="group" aria-labelledby="fSrc">' + chip("source", "all", "সব প্রশ্ন") + chip("source", "star", "★ শুধু পরীক্ষায় আসা") + chip("source", "practice", "অনুশীলনী") + '</div></div>'
      + '<div class="cp-frow"><label class="cp-flabel" for="fPat">ধরন</label><select id="fPat" data-fsel="pat"><option value="all">সব ধরন</option>' + window.CP_PATTERNS.map(([id, n]) => '<option value="' + id + '"' + (filter.pat === id ? " selected" : "") + '>' + esc(n) + ' (' + bn(Q.filter((x) => x.pat === id).length) + ')</option>').join("") + '</select></div>'
      + '<div class="cp-frow"><span class="cp-flabel" id="fCnt">প্রতি সেটে</span><div role="group" aria-labelledby="fCnt">' + chip("count", 10, "১০টি") + chip("count", 20, "২০টি") + chip("count", 50, "৫০টি") + '</div></div>'
      + '</section>'
      + '<div class="cp-mixed"><div><h2>মিশ্র অনুশীলন</h2><p>বাছাই করা ফিল্টার অনুযায়ী সব বিষয় থেকে এলোমেলো প্রশ্ন। এখন পাওয়া যাচ্ছে ' + bn(pool("all").length) + 'টি।</p></div><button type="button" class="btn" data-start="all"' + (pool("all").length ? "" : " disabled") + '>শুরু করো</button></div>'
      + '<h2 class="cp-h">বিষয় ধরে অনুশীলন</h2><ul class="cp-subjects">' + window.CP_SUBJECTS.map(([id, name]) => {
        const all = Q.filter((x) => x.subj === id), n = pool(id).length, s = all.filter((x) => x.exams.length).length, seenN = all.filter((x) => st.seen[x.id]).length;
        return '<li><button type="button" class="cp-book" data-start="' + id + '"' + (n ? "" : " disabled") + '>'
          + '<span class="cp-book-cover"><img src="assets/cp-cover-' + id + '.jpg" width="440" height="660" alt="" loading="lazy" decoding="async">'
          + '<span class="cp-book-title"><small>ক্যারিয়ার কর্নার</small><b>' + esc(name) + '</b></span></span>'
          + '<span class="cp-book-meta"><b>' + bn(all.length) + 'টি প্রশ্ন</b><span class="cp-book-go" aria-hidden="true">→</span></span>'
          + '<small class="cp-book-sub">' + (s ? '★ ' + bn(s) + ' · ' : '') + 'দেখা ' + bn(seenN) + '</small>'
          + (n !== all.length ? '<small class="cp-match">ফিল্টারে মিলছে ' + bn(n) + 'টি</small>' : '') + '</button></li>';
      }).join("") + '</ul>'
      + (st.wrong.length ? '<p><button type="button" class="btn btn-secondary" data-start="wrong">ভুলগুলো আবার অনুশীলন করো (' + bn(st.wrong.length) + ')</button></p>' : '')
      + '<section class="cp-legend" aria-labelledby="legH"><h2 id="legH">রং ও তারকার মানে</h2><ul>'
      + '<li><span class="cp-star">★</span> মূল নিয়োগ পরীক্ষায় এসেছে; পাশে পরীক্ষার নাম লেখা থাকে।</li>'
      + LEVELS.map((l) => '<li><span class="cp-lv ' + l.cls + '">' + l.label + '</span>' + ({ "lv-red": " সবচেয়ে গুরুত্বপূর্ণ; বারবার ফিরে আসে।", "lv-orange": " একাধিকবার এসেছে।", "lv-blue": " একবার এসেছে।", "lv-gray": " প্রশ্নপাঠের তৈরি অনুশীলনী প্রশ্ন।" })[l.cls] + '</li>').join("")
      + '</ul><p class="muted">★ চিহ্ন বসে কেবল তখনই, যখন দুটি আলাদা প্রকাশিত সমাধানে উত্তর মিলেছে। বিগত বিসিএসের প্রশ্ন ও অপশন মূল রূপে রাখা; বাকি প্রশ্ন আর সব ব্যাখ্যা প্রশ্নপাঠের নিজের ভাষায় লেখা। শেষ হালনাগাদ: ' + esc(window.CP_UPDATED) + '। ভুল চোখে পড়লে <a href="contact.html">জানাও</a>।</p></section>';
    if (focusSel) root.querySelector(focusSel)?.focus();
  }

  function start(which) {
    let items, title;
    if (which === "wrong") { items = shuffle(Q.filter((x) => st.wrong.includes(x.id))).slice(0, filter.count); title = "ভুলগুলো আবার"; }
    else { items = shuffle(pool(which)).slice(0, filter.count); title = which === "all" ? "মিশ্র অনুশীলন" : SUBJ[which].name; }
    if (!items.length) return;
    run = { which, title, items: items.map((x) => ({ ...x, order: shuffle([0, 1, 2, 3]) })), i: 0, score: 0, answered: false, misses: [], startedAt: Date.now() };
    question();
  }

  function badges(x) {
    const lv = level(x);
    return '<div class="cp-badges"><span class="cp-tag">' + esc(SUBJ[x.subj].name) + '</span><span class="cp-tag">' + esc(PAT[x.pat]) + '</span>'
      + '<span class="cp-lv ' + lv.cls + '">' + lv.label + '</span>'
      + x.exams.map((e) => '<span class="cp-exam"><span aria-hidden="true">★</span> ' + esc(e) + '</span>').join("") + '</div>';
  }

  function question() {
    const x = run.items[run.i];
    root.innerHTML = '<div class="cp-run ' + level(x).cls + '"><div class="cp-top"><button type="button" class="text-button" data-home>← ফিরে যাও</button><span>' + esc(run.title) + '</span><span>' + bn(run.i + 1) + '/' + bn(run.items.length) + '</span></div>'
      + '<div class="cp-progress"><span style="width:' + (run.i / run.items.length * 100) + '%"></span></div>' + badges(x)
      + '<h2 class="cp-q" tabindex="-1">' + esc(x.q) + '</h2><div class="cp-opts">' + x.order.map((o, k) =>
        '<button type="button" data-opt="' + o + '"><span>' + "কখগঘ"[k] + '</span>' + esc(x.opts[o]) + '</button>').join("") + '</div><div class="cp-feedback" role="status"></div></div>';
    root.querySelector(".cp-q").focus();
  }

  function answer(o) {
    if (run.answered) return;
    run.answered = true;
    const x = run.items[run.i], ok = o === 0;
    st.seen[x.id] = 1; st.total++;
    if (ok) { st.right++; run.score++; if (run.which === "wrong") st.wrong = st.wrong.filter((id) => id !== x.id); }
    else if (!st.wrong.includes(x.id)) st.wrong.push(x.id);
    if (!ok) run.misses.push({ q: x.q, options: x.opts, answer: 0, choice: o, explain: x.why });
    save();
    root.querySelectorAll(".cp-opts button").forEach((b) => {
      const v = Number(b.dataset.opt); b.disabled = true;
      if (v === 0) b.classList.add("is-right"); else if (v === o) b.classList.add("is-wrong");
    });
    const last = run.i === run.items.length - 1;
    root.querySelector(".cp-feedback").innerHTML = '<p class="' + (ok ? "ok" : "no") + '"><b>' + (ok ? "ঠিক উত্তর।" : "সঠিক উত্তর: " + esc(x.opts[0])) + '</b> ' + esc(x.why) + '</p>'
      + '<button type="button" class="btn btn-primary" data-next>' + (last ? "ফল দেখো" : "পরের প্রশ্ন") + '</button>';
    root.querySelector("[data-next]").focus();
  }

  function finish() {
    const n = run.items.length, pct = Math.round(run.score / n * 100);
    PB.progress?.record({
      source: "career", itemId: "bcs-" + run.which, title: "চাকরি প্রস্তুতি · " + run.title, subject: "চাকরি প্রস্তুতি", classId: "job",
      link: "career.html", total: n, correct: run.score, seconds: (Date.now() - run.startedAt) / 1000, mistakes: run.misses
    });
    const neg = run.score - (n - run.score) * 0.5;
    root.innerHTML = '<div class="cp-result"><h2 tabindex="-1">' + bn(n) + 'টির মধ্যে ' + bn(run.score) + 'টি ঠিক (' + bn(pct) + '%)</h2>'
      + '<p>বিসিএস প্রিলির নিয়মে (প্রতি ভুলে ০.৫০ কাটা) তোমার নম্বর হতো <b>' + bn(String(neg)) + '</b>।</p>'
      + '<p>' + (pct >= 80 ? "চমৎকার প্রস্তুতি। এবার কঠিন ধরনের প্রশ্নে হাত দাও।" : pct >= 50 ? "ভালো চলছে। ভুলগুলো আবার দেখে নাও।" : "ঘাবড়ানোর কিছু নেই; ভুলগুলোই তোমার পড়ার তালিকা।") + '</p>'
      + '<div class="actions">' + (st.wrong.length ? '<button type="button" class="btn btn-secondary" data-start="wrong">ভুলগুলো আবার</button>' : '')
      + (run.which !== "wrong" ? '<button type="button" class="btn btn-secondary" data-start="' + run.which + '">আরেক সেট</button>' : '')
      + '<button type="button" class="btn btn-primary" data-home>মূল তালিকায়</button></div></div>';
    root.querySelector("h2").focus();
  }

  root.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || b.disabled) return;
    if (b.dataset.f) { filter[b.dataset.f] = b.dataset.f === "count" ? Number(b.dataset.v) : b.dataset.v; home('[data-f="' + b.dataset.f + '"][data-v="' + b.dataset.v + '"]'); }
    else if (b.dataset.start) start(b.dataset.start);
    else if (b.dataset.opt !== undefined) answer(Number(b.dataset.opt));
    else if (b.hasAttribute("data-next")) { if (run.i < run.items.length - 1) { run.i++; run.answered = false; question(); } else finish(); }
    else if (b.hasAttribute("data-home")) { run = null; home(".cp-mixed .btn"); }
  });
  root.addEventListener("change", (e) => {
    if (e.target.dataset.fsel) { filter[e.target.dataset.fsel] = e.target.value; home("#fPat"); }
  });
  home();
})();

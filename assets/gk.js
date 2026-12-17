// সাধারণ জ্ঞান: আজকের ১০ প্রশ্ন, বিভাগভিত্তিক অনুশীলন ও আয়ত্তের হিসাব, সময় ধরে মডেল টেস্ট (নেগেটিভ মার্কিংসহ),
// "পড়ে শিখি" (সব প্রশ্ন খুঁজে পড়া) এবং ভুলগুলো আবার।
(() => {
  const root = document.querySelector("[data-gk]");
  if (!root || !window.GK) return;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const bn = (n) => String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);
  const KEY = "proshnopath-gk-v1";
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) ?? {}; } catch { return {}; } };
  const st = load(); st.wrong ??= []; st.days ??= {}; st.seen ??= {}; st.right ??= {}; st.tests ??= [];
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { /* উপেক্ষা */ } };
  const Q = window.GK.map(([cat, q, opts, ans, why, asOf], id) => ({ id, cat, q, opts, ans, why, asOf }));
  const CATS = window.GK_CATS;
  const catOf = (id) => CATS.find((c) => c[0] === id) ?? [id, id, "❓"];
  const today = (() => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); })();

  // মডেল টেস্টের নিয়ম: চাকরির পরীক্ষার মতো প্রতিটি ভুলে ০.২৫ নম্বর কাটা
  const TEST = { count: 25, minutes: 15, penalty: 0.25 };

  function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function shuffle(arr, rand = Math.random) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const seedOf = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  const fmt = (x) => bn(Number.isInteger(x) ? x : x.toFixed(2).replace(/0$/, ""));

  function streak() {
    let n = 0; const d = new Date();
    if (!(today in st.days)) d.setDate(d.getDate() - 1);
    for (;;) {
      const k = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
      if (!(k in st.days)) return n; n++; d.setDate(d.getDate() - 1);
    }
  }

  let run = null; // {title, items, i, score, mode, answered, wrongs, deadline}
  let timer = 0;

  function home() {
    clearInterval(timer);
    const done = today in st.days ? st.days[today] : null;
    const seenCount = Object.keys(st.seen).length;
    const mastered = Object.keys(st.right).length;
    const best = st.tests.length ? Math.max(...st.tests.map((t) => t.net)) : null;
    root.innerHTML =
      '<div class="gk-stats"><div><b>' + bn(streak()) + '</b><span>দিনের ধারাবাহিকতা 🔥</span></div><div><b>' + bn(mastered) + '/' + bn(Q.length) + '</b><span>প্রশ্ন আয়ত্তে</span></div><div><b>' + bn(st.wrong.length) + '</b><span>ভুল প্রশ্ন জমা</span></div></div>'
      + '<section class="gk-today"><div><h2>আজকের ১০ প্রশ্ন</h2><p>' + (done !== null ? 'আজকের কুইজ শেষ! স্কোর: <b>' + bn(done) + '/১০</b>। কাল নতুন সেট আসবে।' : 'প্রতিদিন সবার জন্য একই ১০টি প্রশ্ন। প্রতিদিন খেললে ধারাবাহিকতা বাড়বে।') + '</p></div>'
      + '<button type="button" class="btn btn-primary" data-start="today">' + (done !== null ? 'আবার খেলো' : 'শুরু করো') + '</button></section>'
      + '<div class="gk-modes">'
      + '<section class="gk-mode gk-mode-test"><h2>⏱️ মডেল টেস্ট</h2><p>সব বিভাগ মিলিয়ে ' + bn(TEST.count) + 'টি প্রশ্ন, সময় ' + bn(TEST.minutes) + ' মিনিট। প্রতিটি ভুলে ' + fmt(TEST.penalty) + ' নম্বর কাটা যাবে, তাই না জানলে বাদ দেওয়াই ভালো।'
      + (best !== null ? ' <b>তোমার সেরা: ' + fmt(best) + '/' + bn(TEST.count) + '</b>' : '') + '</p><button type="button" class="btn btn-primary" data-start="test">টেস্ট দাও</button></section>'
      + '<section class="gk-mode gk-mode-read"><h2>📖 পড়ে শিখি</h2><p>' + bn(Q.length) + 'টি প্রশ্ন উত্তর ও ব্যাখ্যাসহ। বিভাগ বেছে বা শব্দ লিখে খুঁজে পড়ো, তারপর কুইজে যাচাই করো।</p><button type="button" class="btn btn-secondary" data-study>পড়া শুরু করো</button></section>'
      + '</div>'
      + '<h2 class="gk-h">বিভাগ ধরে অনুশীলন</h2><ul class="gk-cats">' + CATS.map(([id, name, icon]) => {
        const list = Q.filter((x) => x.cat === id), n = list.length;
        const got = list.filter((x) => st.right[x.id]).length, pct = n ? Math.round((got / n) * 100) : 0;
        return '<li><button type="button" data-start="cat" data-cat="' + id + '"><span aria-hidden="true">' + icon + '</span><b>' + esc(name) + '</b><small>' + bn(n) + 'টি প্রশ্ন · ' + bn(got) + 'টি আয়ত্তে</small>'
          + '<i class="gk-bar" role="img" aria-label="' + bn(pct) + ' শতাংশ আয়ত্তে"><i style="width:' + pct + '%"></i></i></button></li>';
      }).join("") + '</ul>'
      + (st.wrong.length ? '<p><button type="button" class="btn btn-secondary" data-start="wrong">ভুলগুলো আবার অনুশীলন করো (' + bn(st.wrong.length) + ')</button></p>' : '')
      + '<p class="muted gk-note">মোট ' + bn(Q.length) + 'টি প্রশ্ন, দেখা হয়েছে ' + bn(seenCount) + 'টি। প্রশ্নব্যাংক শেষ হালনাগাদ: ' + esc(window.GK_UPDATED) + '। কোনো প্রশ্নের সর্বশেষ উত্তর ঠিক হলে সেটি "আয়ত্তে" ধরা হয়। কোনো তথ্যে ভুল দেখলে <a href="contact.html">জানাও</a>।</p>';
  }

  function start(mode, cat) {
    clearInterval(timer);
    let items, title;
    if (mode === "today") { items = shuffle(Q, rng(seedOf(today))).slice(0, 10); title = "আজকের ১০ প্রশ্ন"; }
    else if (mode === "cat") {
      // আগে যেগুলো এখনো আয়ত্তে আসেনি, সেগুলো
      const list = Q.filter((x) => x.cat === cat);
      const fresh = shuffle(list.filter((x) => !st.right[x.id])), done = shuffle(list.filter((x) => st.right[x.id]));
      items = [...fresh, ...done].slice(0, 10); title = catOf(cat)[1] + " · অনুশীলন";
    }
    else if (mode === "test") {
      // প্রতিটি বিভাগ থেকে অনুপাতে প্রশ্ন, যাতে টেস্টে সব বিষয় আসে
      const per = Math.floor(TEST.count / CATS.length);
      const picked = CATS.flatMap(([id]) => shuffle(Q.filter((x) => x.cat === id)).slice(0, per));
      const rest = shuffle(Q.filter((x) => !picked.includes(x))).slice(0, TEST.count - picked.length);
      items = shuffle([...picked, ...rest]); title = "মডেল টেস্ট";
    }
    else { items = shuffle(Q.filter((x) => st.wrong.includes(x.id))).slice(0, 10); title = "ভুলগুলো আবার"; }
    run = { mode, cat, title, items: items.map((x) => ({ ...x, order: shuffle([0, 1, 2, 3]) })), i: 0, score: 0, wrongs: 0, skipped: 0, answered: false, misses: [], startedAt: Date.now() };
    if (mode === "test") {
      run.deadline = Date.now() + TEST.minutes * 60_000;
      timer = setInterval(tick, 1000);
    }
    question();
  }

  function clock() {
    const left = Math.max(0, Math.round((run.deadline - Date.now()) / 1000));
    return bn(Math.floor(left / 60)) + ":" + bn(String(left % 60).padStart(2, "0"));
  }
  function tick() {
    if (!run || run.mode !== "test") { clearInterval(timer); return; }
    const el = root.querySelector("[data-clock]");
    if (el) { el.textContent = "⏱️ " + clock(); el.classList.toggle("is-low", run.deadline - Date.now() < 60_000); }
    if (Date.now() >= run.deadline) { clearInterval(timer); run.timeUp = true; finish(); }
  }

  function question() {
    const x = run.items[run.i], c = catOf(x.cat), test = run.mode === "test";
    root.innerHTML = '<div class="gk-run"><div class="gk-top"><button type="button" class="text-button" data-home>← ফিরে যাও</button><span>' + esc(run.title) + '</span>'
      + (test ? '<span class="gk-clock" data-clock aria-live="off">⏱️ ' + clock() + '</span>' : '') + '<span>' + bn(run.i + 1) + '/' + bn(run.items.length) + '</span></div>'
      + '<div class="gk-progress"><span style="width:' + (run.i / run.items.length * 100) + '%"></span></div>'
      + '<p class="gk-cat">' + esc(c[2] + " " + c[1]) + '</p>'
      + '<h2 class="gk-q" tabindex="-1">' + esc(x.q) + '</h2><div class="gk-opts">' + x.order.map((o, k) =>
        '<button type="button" data-opt="' + o + '"><span>' + "কখগঘ"[k] + '</span>' + esc(x.opts[o]) + '</button>').join("") + '</div>'
      + (test ? '<p class="gk-skip"><button type="button" class="text-button" data-skip>উত্তর না দিয়ে পরের প্রশ্ন →</button></p>' : '')
      + '<div class="gk-feedback" role="status"></div></div>';
    root.querySelector(".gk-q").focus();
  }

  function answer(o) {
    if (run.answered) return;
    run.answered = true;
    const x = run.items[run.i], ok = o === x.ans;
    st.seen[x.id] = 1; x.result = ok;
    if (ok) { run.score++; st.right[x.id] = 1; if (run.mode === "wrong") st.wrong = st.wrong.filter((id) => id !== x.id); }
    else { run.wrongs++; delete st.right[x.id]; if (!st.wrong.includes(x.id)) st.wrong.push(x.id); }
    if (!ok) run.misses.push({ q: x.q, options: x.opts, answer: x.ans, choice: o, explain: x.why || "" });
    save();
    root.querySelector(".gk-skip")?.remove();
    root.querySelectorAll(".gk-opts button").forEach((b) => {
      const v = Number(b.dataset.opt); b.disabled = true;
      if (v === x.ans) b.classList.add("is-right"); else if (v === o) b.classList.add("is-wrong");
    });
    const last = run.i === run.items.length - 1;
    root.querySelector(".gk-feedback").innerHTML = '<p class="' + (ok ? "ok" : "no") + '"><b>' + (ok ? "ঠিক উত্তর! 🎉" : "সঠিক উত্তর: " + esc(x.opts[x.ans])) + '</b>'
      + (x.why ? ' ' + esc(x.why) : '') + (x.asOf ? ' <small>(তথ্য যাচাই: ' + esc(x.asOf) + ')</small>' : '') + '</p>'
      + '<button type="button" class="btn btn-primary" data-next>' + (last ? "ফল দেখো" : "পরের প্রশ্ন") + '</button>';
    root.querySelector("[data-next]").focus();
  }

  function next() {
    if (run.i < run.items.length - 1) { run.i++; run.answered = false; question(); } else finish();
  }

  function finish() {
    clearInterval(timer);
    const test = run.mode === "test", n = run.items.length;
    const net = test ? Math.max(0, run.score - run.wrongs * TEST.penalty) : run.score;
    const answered = run.score + run.wrongs;
    PB.progress?.record({
      source: "gk", itemId: run.mode + (run.cat ? ":" + run.cat : ""), title: "সাধারণ জ্ঞান · " + run.title, subject: "সাধারণ জ্ঞান", link: "gk.html",
      total: n, correct: run.score, seconds: (Date.now() - run.startedAt) / 1000, mistakes: run.misses
    });
    if (run.mode === "today") { st.days[today] = Math.max(st.days[today] ?? 0, run.score); }
    if (test) { st.tests.push({ d: today, net, right: run.score, wrong: run.wrongs }); st.tests = st.tests.slice(-20); }
    save();
    const pct = net / n;
    // বিভাগভিত্তিক ফল (মডেল টেস্টে কোন বিষয়ে দুর্বল)
    const byCat = test ? CATS.map(([id, name, icon]) => {
      const list = run.items.filter((x) => x.cat === id);
      const right = list.filter((x) => x.result === true).length;
      return list.length ? '<li><span>' + icon + ' ' + esc(name) + '</span><b>' + bn(right) + '/' + bn(list.length) + '</b></li>' : "";
    }).join("") : "";
    root.innerHTML = '<div class="gk-result"><p class="gk-big">' + (pct >= .8 ? "🏆" : pct >= .5 ? "👏" : "💪") + '</p>'
      + (test
        ? '<h2 tabindex="-1">প্রাপ্ত নম্বর: ' + fmt(net) + '/' + bn(n) + '</h2><p>' + (run.timeUp ? '⏰ সময় শেষ! ' : '') + 'ঠিক ' + bn(run.score) + 'টি, ভুল ' + bn(run.wrongs) + 'টি (−' + fmt(run.wrongs * TEST.penalty) + '), উত্তর দাওনি ' + bn(n - answered) + 'টি।</p>'
          + '<ul class="gk-bycat">' + byCat + '</ul>'
        : '<h2 tabindex="-1">' + bn(n) + 'টির মধ্যে ' + bn(run.score) + 'টি ঠিক</h2>')
      + '<p>' + (pct >= .8 ? "দারুণ! তোমার সাধারণ জ্ঞান বেশ ভালো।" : pct >= .5 ? "ভালো হয়েছে! ভুলগুলো আবার দেখে নাও।" : "চিন্তা নেই, প্রতিদিন খেললেই শিখবে।") + '</p>'
      + (run.mode === "today" ? '<p>ধারাবাহিকতা: <b>' + bn(streak()) + ' দিন 🔥</b></p>' : '')
      + '<div class="actions">' + (st.wrong.length ? '<button type="button" class="btn btn-secondary" data-start="wrong">ভুলগুলো আবার</button>' : '')
      + (run.mode === "cat" ? '<button type="button" class="btn btn-secondary" data-start="cat" data-cat="' + run.cat + '">আরও ১০টি</button>' : '')
      + (test ? '<button type="button" class="btn btn-secondary" data-start="test">আরেকটি টেস্ট</button>' : '')
      + '<button type="button" class="btn btn-primary" data-home>মূল পাতায়</button></div></div>';
    run = null;
    root.querySelector("h2").focus();
  }

  // ── পড়ে শিখি: সব প্রশ্ন উত্তর ও ব্যাখ্যাসহ, খোঁজা ও বিভাগ ছাঁকনিসহ ──
  const study = { cat: "", text: "", shown: 30 };
  function studyView(focusSearch) {
    clearInterval(timer);
    const words = study.text.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const list = Q.filter((x) => (!study.cat || x.cat === study.cat)
      && words.every((w) => (x.q + " " + x.opts[x.ans] + " " + x.why).toLowerCase().includes(w)));
    root.innerHTML = '<div class="gk-study"><div class="gk-top"><button type="button" class="text-button" data-home>← ফিরে যাও</button><span>পড়ে শিখি</span><span>' + bn(list.length) + 'টি প্রশ্ন</span></div>'
      + '<label class="gk-search"><span class="sr-only">প্রশ্ন বা উত্তর খোঁজো</span><input type="search" data-q placeholder="শব্দ লিখে খোঁজো, যেমন: নদী, স্থপতি, ১৯৭১" value="' + esc(study.text) + '"></label>'
      + '<div class="gk-chips" role="group" aria-label="বিভাগ">' + [["", "সব", "📚"], ...CATS].map(([id, name, icon]) =>
        '<button type="button" data-scat="' + id + '" aria-pressed="' + (study.cat === id) + '">' + icon + ' ' + esc(name) + '</button>').join("") + '</div>'
      + (list.length ? '<ol class="gk-cards">' + list.slice(0, study.shown).map((x) => {
        const c = catOf(x.cat);
        return '<li class="' + (st.right[x.id] ? "is-done" : "") + '"><p class="gk-card-q">' + esc(x.q) + '</p><p class="gk-card-a">' + esc(x.opts[x.ans]) + (st.right[x.id] ? ' <small>✓ আয়ত্তে</small>' : '') + '</p>'
          + (x.why ? '<p class="gk-card-why">' + esc(x.why) + '</p>' : '') + '<small class="gk-card-cat">' + c[2] + ' ' + esc(c[1]) + '</small></li>';
      }).join("") + '</ol>' : '<p class="gk-empty">এই শব্দে কোনো প্রশ্ন পাওয়া যায়নি। অন্য শব্দ লিখে দেখো, বা "সব" বিভাগ বাছো।</p>')
      + (list.length > study.shown ? '<p class="gk-more"><button type="button" class="btn btn-secondary" data-more>আরও ৩০টি দেখাও (বাকি ' + bn(list.length - study.shown) + 'টি)</button></p>' : '')
      + (study.cat ? '<p class="gk-more"><button type="button" class="btn btn-primary" data-start="cat" data-cat="' + study.cat + '">এই বিভাগে কুইজ দাও</button></p>' : '')
      + '</div>';
    const input = root.querySelector("[data-q]");
    input.addEventListener("input", () => {
      study.text = input.value; study.shown = 30;
      const pos = input.selectionStart; studyView(true);
      const again = root.querySelector("[data-q]"); again.setSelectionRange(pos, pos);
    });
    if (focusSearch) root.querySelector("[data-q]").focus();
  }

  root.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.start) start(b.dataset.start, b.dataset.cat);
    else if (b.dataset.opt !== undefined) answer(Number(b.dataset.opt));
    else if (b.hasAttribute("data-next")) next();
    else if (b.hasAttribute("data-skip")) { run.skipped++; next(); }
    else if (b.hasAttribute("data-study")) { study.shown = 30; studyView(); root.querySelector(".gk-top button")?.focus(); }
    else if (b.dataset.scat !== undefined) { study.cat = b.dataset.scat; study.shown = 30; studyView(); root.querySelector('[data-scat="' + study.cat + '"]')?.focus(); }
    else if (b.hasAttribute("data-more")) { study.shown += 30; studyView(); }
    else if (b.hasAttribute("data-home")) {
      if (run?.mode === "test" && !confirm("টেস্ট ছেড়ে যাবে? এই টেস্টের ফল গণনা হবে না।")) return;
      run = null; home(); root.querySelector("button")?.focus();
    }
  });
  home();
})();

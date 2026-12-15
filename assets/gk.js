// সাধারণ জ্ঞান: আজকের ১০ প্রশ্ন, বিভাগভিত্তিক অনুশীলন, ভুলগুলো আবার।
(() => {
  const root = document.querySelector("[data-gk]");
  if (!root || !window.GK) return;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const bn = (n) => String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);
  const KEY = "proshnopath-gk-v1";
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) ?? {}; } catch { return {}; } };
  const st = load(); st.wrong ??= []; st.days ??= {}; st.seen ??= {};
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { /* উপেক্ষা */ } };
  const Q = window.GK.map(([cat, q, opts, ans, why, asOf], id) => ({ id, cat, q, opts, ans, why, asOf }));
  const CATS = window.GK_CATS;
  const today = (() => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); })();

  function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function shuffle(arr, rand = Math.random) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const seedOf = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

  function streak() {
    let n = 0; const d = new Date();
    if (!(today in st.days)) d.setDate(d.getDate() - 1);
    for (;;) {
      const k = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
      if (!(k in st.days)) return n; n++; d.setDate(d.getDate() - 1);
    }
  }

  let run = null; // {title, items, i, score, mode, answered}

  function home() {
    const done = today in st.days ? st.days[today] : null;
    const seenCount = Object.keys(st.seen).length;
    root.innerHTML =
      '<div class="gk-stats"><div><b>' + bn(streak()) + '</b><span>দিনের ধারাবাহিকতা 🔥</span></div><div><b>' + bn(seenCount) + '/' + bn(Q.length) + '</b><span>প্রশ্ন দেখা হয়েছে</span></div><div><b>' + bn(st.wrong.length) + '</b><span>ভুল প্রশ্ন জমা</span></div></div>'
      + '<section class="gk-today"><div><h2>আজকের ১০ প্রশ্ন</h2><p>' + (done !== null ? 'আজকের কুইজ শেষ! স্কোর: <b>' + bn(done) + '/১০</b>। কাল নতুন সেট আসবে।' : 'প্রতিদিন সবার জন্য একই ১০টি প্রশ্ন। প্রতিদিন খেললে ধারাবাহিকতা বাড়বে।') + '</p></div>'
      + '<button type="button" class="btn btn-primary" data-start="today">' + (done !== null ? 'আবার খেলো' : 'শুরু করো') + '</button></section>'
      + '<h2 class="gk-h">বিভাগ ধরে অনুশীলন</h2><ul class="gk-cats">' + CATS.map(([id, name, icon]) => {
        const n = Q.filter((x) => x.cat === id).length, seen = Q.filter((x) => x.cat === id && st.seen[x.id]).length;
        return '<li><button type="button" data-start="cat" data-cat="' + id + '"><span aria-hidden="true">' + icon + '</span><b>' + esc(name) + '</b><small>' + bn(n) + 'টি প্রশ্ন · ' + bn(seen) + 'টি দেখা</small></button></li>';
      }).join("") + '</ul>'
      + (st.wrong.length ? '<p><button type="button" class="btn btn-secondary" data-start="wrong">ভুলগুলো আবার অনুশীলন করো (' + bn(st.wrong.length) + ')</button></p>' : '')
      + '<p class="muted gk-note">প্রশ্নব্যাংক শেষ হালনাগাদ: ' + esc(window.GK_UPDATED) + '। নিয়মিত নতুন প্রশ্ন যোগ হবে। কোনো তথ্যে ভুল দেখলে <a href="contact.html">জানাও</a>।</p>';
  }

  function start(mode, cat) {
    let items, title;
    if (mode === "today") { items = shuffle(Q, rng(seedOf(today))).slice(0, 10); title = "আজকের ১০ প্রশ্ন"; }
    else if (mode === "cat") { items = shuffle(Q.filter((x) => x.cat === cat)).slice(0, 10); title = CATS.find((c) => c[0] === cat)[1] + " · অনুশীলন"; }
    else { items = shuffle(Q.filter((x) => st.wrong.includes(x.id))).slice(0, 10); title = "ভুলগুলো আবার"; }
    run = { mode, cat, title, items: items.map((x) => ({ ...x, order: shuffle([0, 1, 2, 3]) })), i: 0, score: 0, answered: false, misses: [], startedAt: Date.now() };
    question();
  }

  function question() {
    const x = run.items[run.i];
    root.innerHTML = '<div class="gk-run"><div class="gk-top"><button type="button" class="text-button" data-home>← ফিরে যাও</button><span>' + esc(run.title) + '</span><span>' + bn(run.i + 1) + '/' + bn(run.items.length) + '</span></div>'
      + '<div class="gk-progress"><span style="width:' + (run.i / run.items.length * 100) + '%"></span></div>'
      + '<p class="gk-cat">' + esc(CATS.find((c) => c[0] === x.cat)[2] + " " + CATS.find((c) => c[0] === x.cat)[1]) + '</p>'
      + '<h2 class="gk-q" tabindex="-1">' + esc(x.q) + '</h2><div class="gk-opts">' + x.order.map((o, k) =>
        '<button type="button" data-opt="' + o + '"><span>' + "কখগঘ"[k] + '</span>' + esc(x.opts[o]) + '</button>').join("") + '</div>'
      + '<div class="gk-feedback" role="status"></div></div>';
    root.querySelector(".gk-q").focus();
  }

  function answer(o) {
    if (run.answered) return;
    run.answered = true;
    const x = run.items[run.i], ok = o === x.ans;
    st.seen[x.id] = 1;
    if (ok) { run.score++; if (run.mode === "wrong") st.wrong = st.wrong.filter((id) => id !== x.id); }
    else if (!st.wrong.includes(x.id)) st.wrong.push(x.id);
    if (!ok) run.misses.push({ q: x.q, options: x.opts, answer: x.ans, choice: o, explain: x.why || "" });
    save();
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

  function finish() {
    PB.progress?.record({
      source: "gk", itemId: run.mode + (run.cat ? ":" + run.cat : ""), title: "সাধারণ জ্ঞান · " + run.title, subject: "সাধারণ জ্ঞান", link: "gk.html",
      total: run.items.length, correct: run.score, seconds: (Date.now() - run.startedAt) / 1000, mistakes: run.misses
    });
    if (run.mode === "today") { st.days[today] = Math.max(st.days[today] ?? 0, run.score); save(); }
    const n = run.items.length, pct = run.score / n;
    root.innerHTML = '<div class="gk-result"><p class="gk-big">' + (pct >= .8 ? "🏆" : pct >= .5 ? "👏" : "💪") + '</p><h2 tabindex="-1">' + bn(n) + 'টির মধ্যে ' + bn(run.score) + 'টি ঠিক</h2>'
      + '<p>' + (pct >= .8 ? "দারুণ! তোমার সাধারণ জ্ঞান বেশ ভালো।" : pct >= .5 ? "ভালো হয়েছে! ভুলগুলো আবার দেখে নাও।" : "চিন্তা নেই, প্রতিদিন খেললেই শিখবে।") + '</p>'
      + (run.mode === "today" ? '<p>ধারাবাহিকতা: <b>' + bn(streak()) + ' দিন 🔥</b></p>' : '')
      + '<div class="actions">' + (st.wrong.length ? '<button type="button" class="btn btn-secondary" data-start="wrong">ভুলগুলো আবার</button>' : '')
      + (run.mode === "cat" ? '<button type="button" class="btn btn-secondary" data-start="cat" data-cat="' + run.cat + '">আরও ১০টি</button>' : '')
      + '<button type="button" class="btn btn-primary" data-home>মূল পাতায়</button></div></div>';
    root.querySelector("h2").focus();
  }

  root.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.start) start(b.dataset.start, b.dataset.cat);
    else if (b.dataset.opt !== undefined) answer(Number(b.dataset.opt));
    else if (b.hasAttribute("data-next")) { if (run.i < run.items.length - 1) { run.i++; run.answered = false; question(); } else finish(); }
    else if (b.hasAttribute("data-home")) { run = null; home(); root.querySelector("button")?.focus(); }
  });
  home();
})();

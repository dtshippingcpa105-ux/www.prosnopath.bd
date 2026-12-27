// ক্যারিয়ার কর্নার · মডেল টেস্ট: ৫০তম বিসিএস প্রিলির নম্বর বণ্টন অনুযায়ী সময় ধরে পরীক্ষা, প্রতি ভুলে ০.৫০ কাটা।
(() => {
  const root = document.querySelector("[data-cp-test]");
  if (!root || !window.CP) return;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const bn = (n) => String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);
  const num = (v) => (v < 0 ? "−" : "") + bn(String(Math.abs(v)));
  const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7).toString(36);
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const KEY = "proshnopath-career-test-v1", PKEY = "proshnopath-career-v1";
  const load = (k) => { try { return JSON.parse(localStorage.getItem(k)) ?? {}; } catch { return {}; } };
  const st = load(KEY); st.hist ??= [];
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { /* সংরক্ষণ না হলেও পরীক্ষা চলবে */ } };

  const SUBJ = Object.fromEntries(window.CP_SUBJECTS.map(([id, name]) => [id, name]));
  const usedIds = new Set();
  const qid = (subj, q, opts) => { let id = hash(subj + q); if (usedIds.has(id)) id = hash(subj + q + opts[0]); usedIds.add(id); return id; };
  const Q = Object.fromEntries(window.CP.map(([subj, pat, q, opts, why, exams]) => { const id = qid(subj, q, opts); return [id, { id, subj, q, opts, why, exams }]; }));
  // ৫০তম বিসিএস প্রিলির নম্বর বণ্টন (পিএসসির সিলেবাস, ডিসেম্বর ২০২৫)
  const MARKS = { bn: 30, en: 30, bd: 25, intl: 25, geo: 10, sci: 15, ict: 15, math: 20, mental: 15, ethics: 15 };
  const TYPES = {
    full: { name: "পূর্ণ মডেল টেস্ট", minutes: 120, scale: 1 },
    mini: { name: "মিনি টেস্ট", minutes: 30, alloc: { bn: 8, en: 8, bd: 6, intl: 6, geo: 2, sci: 4, ict: 4, math: 5, mental: 4, ethics: 3 } }
  };
  const ORDER = Object.keys(MARKS);
  const allocOf = (type) => TYPES[type].alloc || MARKS;
  const total = (type) => Object.values(allocOf(type)).reduce((a, b) => a + b, 0);
  let tick = null;

  const clock = (ms) => {
    const s = Math.max(0, Math.round(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60;
    return bn((h ? h + ":" : "") + String(m).padStart(h ? 2 : 1, "0") + ":" + String(x).padStart(2, "0"));
  };

  function home() {
    clearInterval(tick);
    const cur = st.cur;
    root.innerHTML = '<div class="mt-head"><h2 id="mtH">মডেল টেস্ট</h2><p>৫০তম বিসিএস প্রিলিমিনারির নম্বর বণ্টন অনুযায়ী প্রতিটি বিষয় থেকে প্রশ্ন বাছাই হয়। পরীক্ষা চলাকালে উত্তর দেখানো হয় না; শেষে প্রতি ভুলে ০.৫০ নম্বর কেটে ফল দেখানো হয়।</p></div>'
      + (cur ? '<div class="mt-resume"><p><b>' + esc(TYPES[cur.type].name) + '</b> অসমাপ্ত আছে: ' + bn(Object.keys(cur.ans).length) + '/' + bn(cur.ids.length) + 'টির উত্তর দেওয়া হয়েছে।</p><div class="actions"><button type="button" class="btn btn-primary" data-resume>চালিয়ে যাও</button><button type="button" class="btn btn-secondary" data-discard>বাতিল করো</button></div></div>' : '')
      + '<div class="mt-types">' + Object.entries(TYPES).map(([k, t]) => '<article class="mt-type"><h3>' + esc(t.name) + '</h3><p><b>' + bn(total(k)) + 'টি প্রশ্ন</b> · ' + bn(t.minutes >= 60 ? t.minutes / 60 + " ঘণ্টা" : t.minutes + " মিনিট") + ' · ' + bn(total(k)) + ' নম্বর</p>'
        + '<p class="muted">' + (k === "full" ? "আসল প্রিলির মতো পূর্ণ দৈর্ঘ্যের পরীক্ষা।" : "সময় কম থাকলে ছোট পরিসরে নিজেকে যাচাই করো।") + '</p>'
        + '<button type="button" class="btn ' + (k === "full" ? "btn-primary" : "btn-secondary") + '" data-begin="' + k + '"' + (cur ? " disabled" : "") + '>শুরু করো</button></article>').join("") + '</div>'
      + '<details class="mt-dist"><summary>বিষয়ভিত্তিক নম্বর বণ্টন দেখো</summary><table><thead><tr><th scope="col">বিষয়</th><th scope="col">পূর্ণ টেস্ট</th><th scope="col">মিনি টেস্ট</th></tr></thead><tbody>'
        + ORDER.map((s) => '<tr><th scope="row">' + esc(SUBJ[s]) + '</th><td>' + bn(MARKS[s]) + '</td><td>' + bn(TYPES.mini.alloc[s]) + '</td></tr>').join("")
        + '</tbody><tfoot><tr><th scope="row">মোট</th><td>' + bn(total("full")) + '</td><td>' + bn(total("mini")) + '</td></tr></tfoot></table><p class="muted">সূত্র: সরকারি কর্ম কমিশন প্রকাশিত ৫০তম বিসিএস প্রিলিমিনারি সিলেবাস।</p></details>'
      + (st.hist.length ? '<section class="mt-hist" aria-labelledby="mtHist"><h3 id="mtHist">তোমার আগের ফল</h3><ol>' + st.hist.slice(0, 5).map((h) => '<li><span>' + esc(h.date) + ' · ' + esc(TYPES[h.type].name) + '</span><b>' + num(h.score) + ' / ' + bn(h.total) + '</b></li>').join("") + '</ol></section>' : '');
  }

  function begin(type) {
    const alloc = allocOf(type), byS = {};
    Object.values(Q).forEach((x) => (byS[x.subj] ??= []).push(x.id));
    const ids = ORDER.flatMap((s) => shuffle(byS[s] || []).slice(0, alloc[s]));
    st.cur = { type, ids, ord: Object.fromEntries(ids.map((id) => [id, shuffle([0, 1, 2, 3])])), ans: {}, i: 0, start: Date.now(), end: Date.now() + TYPES[type].minutes * 60000 };
    save(); exam(true);
  }

  function exam(focusQ) {
    const c = st.cur;
    if (!c) return home();
    if (Date.now() >= c.end) return finish(true);
    const id = c.ids[c.i], x = Q[id];
    if (!x) { c.ids.splice(c.i, 1); c.i = Math.min(c.i, c.ids.length - 1); save(); return exam(focusQ); }
    const done = Object.keys(c.ans).length;
    root.innerHTML = '<div class="mt-bar"><span><b>' + esc(TYPES[c.type].name) + '</b></span><span class="mt-timer" role="timer" aria-label="বাকি সময়">⏱ <b data-clock>' + clock(c.end - Date.now()) + '</b></span><span>উত্তর ' + bn(done) + '/' + bn(c.ids.length) + '</span><button type="button" class="btn btn-primary" data-submit>জমা দাও</button></div>'
      + '<div class="mt-q"><p class="mt-meta">প্রশ্ন ' + bn(c.i + 1) + ' · ' + esc(SUBJ[x.subj]) + '</p><h3 tabindex="-1">' + esc(x.q) + '</h3><div class="mt-opts" role="radiogroup" aria-label="উত্তর বেছে নাও">'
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
    const per = {};
    let right = 0, wrong = 0;
    c.ids.forEach((id) => {
      const x = Q[id]; if (!x) return;
      const p = (per[x.subj] ??= { n: 0, r: 0, w: 0 }); p.n++;
      if (c.ans[id] === undefined) return;
      if (c.ans[id] === 0) { p.r++; right++; } else { p.w++; wrong++; }
    });
    const n = c.ids.length, skip = n - right - wrong, score = right - wrong * 0.5;
    const used = Math.min(Date.now(), c.end) - c.start;
    const weak = Object.entries(per).filter(([, p]) => p.n >= 2).sort((a, b) => (a[1].r - a[1].w * .5) / a[1].n - (b[1].r - b[1].w * .5) / b[1].n)[0];
    const review = c.ids.filter((id) => Q[id] && c.ans[id] !== 0);
    // ভুল ও বাদ দেওয়া প্রশ্ন চাকরিপাঠের "ভুলগুলো আবার" তালিকায় যোগ হয়
    const ps = load(PKEY); ps.wrong ??= []; ps.seen ??= {};
    c.ids.forEach((id) => { if (c.ans[id] !== undefined) ps.seen[id] = 1; });
    review.forEach((id) => { if (!ps.wrong.includes(id)) ps.wrong.push(id); });
    try { localStorage.setItem(PKEY, JSON.stringify(ps)); } catch { /* উপেক্ষা */ }
    const d = new Date();
    st.hist.unshift({ date: bn(d.getDate()) + "/" + bn(d.getMonth() + 1) + "/" + bn(d.getFullYear()), type: c.type, score, total: n });
    st.hist = st.hist.slice(0, 20);
    delete st.cur; save();
    PB.progress?.record({
      source: "career-model", itemId: "bcs-" + c.type, title: "বিসিএস প্রিলি · " + TYPES[c.type].name, subject: "চাকরি প্রস্তুতি", classId: "job",
      link: "career.html", total: n, correct: right, skipped: skip, seconds: used / 1000,
      mistakes: review.slice(0, 20).map((id) => ({ q: Q[id].q, options: Q[id].opts, answer: 0, choice: c.ans[id] ?? null, explain: Q[id].why }))
    });

    root.innerHTML = '<div class="mt-result"><p class="mt-meta">' + (timeUp ? "সময় শেষ, পরীক্ষা নিজে থেকে জমা হয়েছে" : esc(TYPES[c.type].name) + " জমা হয়েছে") + '</p>'
      + '<h3 tabindex="-1">তোমার নম্বর ' + num(score) + ' / ' + bn(n) + '</h3>'
      + '<ul class="mt-sum"><li><b>' + bn(right) + '</b><span>সঠিক</span></li><li><b>' + bn(wrong) + '</b><span>ভুল (−' + bn(String(wrong * 0.5)) + ')</span></li><li><b>' + bn(skip) + '</b><span>উত্তর দাওনি</span></li><li><b>' + clock(used) + '</b><span>সময় লেগেছে</span></li></ul>'
      + (weak ? '<p class="mt-advice">সবচেয়ে বেশি মনোযোগ দরকার: <b>' + esc(SUBJ[weak[0]]) + '</b>। চাকরিপাঠে এই বিষয়ের বই খুলে অনুশীলন করো।</p>' : '')
      + '<table class="mt-table"><thead><tr><th scope="col">বিষয়</th><th scope="col">প্রশ্ন</th><th scope="col">সঠিক</th><th scope="col">ভুল</th><th scope="col">নম্বর</th></tr></thead><tbody>'
      + ORDER.filter((s) => per[s]).map((s) => { const p = per[s]; return '<tr><th scope="row">' + esc(SUBJ[s]) + '</th><td>' + bn(p.n) + '</td><td>' + bn(p.r) + '</td><td>' + bn(p.w) + '</td><td>' + num(p.r - p.w * 0.5) + '</td></tr>'; }).join("")
      + '</tbody></table>'
      + (review.length ? '<details class="mt-review"><summary>ভুল ও বাদ দেওয়া ' + bn(review.length) + 'টি প্রশ্নের সঠিক উত্তর ও ব্যাখ্যা</summary><ol>' + review.map((id) => { const x = Q[id], a = c.ans[id]; return '<li><p class="q">' + esc(x.q) + '</p><p>' + (a === undefined ? '<span class="tag-skip">উত্তর দাওনি</span>' : '<span class="tag-wrong">তোমার উত্তর: ' + esc(x.opts[a]) + '</span>') + '</p><p class="ok">সঠিক উত্তর: <b>' + esc(x.opts[0]) + '</b>। ' + esc(x.why) + '</p></li>'; }).join("") + '</ol></details>' : '')
      + '<p class="muted">ভুল ও বাদ দেওয়া প্রশ্নগুলো চাকরিপাঠের “ভুলগুলো আবার” তালিকায় যোগ হয়েছে।</p>'
      + '<div class="actions"><button type="button" class="btn btn-primary" data-begin="' + c.type + '">আবার পরীক্ষা দাও</button><button type="button" class="btn btn-secondary" data-home>মডেল টেস্টের শুরুতে</button><a class="btn btn-secondary" href="career.html#chakripath" data-reload>চাকরিপাঠে অনুশীলন</a></div></div>';
    if (!quiet) { root.querySelector("h3").focus({ preventScroll: true }); root.scrollIntoView({ block: "start" }); }
  }

  root.addEventListener("click", (e) => {
    const b = e.target.closest("button, a[data-reload]");
    if (!b || b.disabled) return;
    const c = st.cur;
    if (b.dataset.begin) begin(b.dataset.begin);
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
    else if (b.hasAttribute("data-reload")) { e.preventDefault(); location.href = "career.html#chakripath"; location.reload(); }
  });
  if (st.cur && Date.now() >= st.cur.end) finish(true, true); else home();
})();

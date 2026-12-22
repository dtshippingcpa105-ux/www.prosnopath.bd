/* খুদে পাঠশালা · আমার বই — ৪র্থ শ্রেণি প্রাথমিক গণিত, অধ্যায় ৫: গাণিতিক বাক্য। থিম: “হাটের দিনের হিসাব”।
   অধ্যায়ের বিষয় ও ক্রম NCTB পাঠ্যবই (২০২৬, পৃষ্ঠা ৬৭–৭৯) অনুসারে; ব্যাখ্যা, উদাহরণ, ছবি, গল্প, খেলা ও প্রশ্ন প্রশ্নপাঠের নিজস্ব। */
(() => {
  window.JB_LESSONS = window.JB_LESSONS || {};
  window.JB_PLAY = window.JB_PLAY || {};
  const C = () => window.JBC;
  const BN = "০১২৩৪৫৬৭৮৯";
  const bn = (n) => String(n).replace(/\d/g, (d) => BN[d]);
  const toEn = (s) => String(s).replace(/[০-৯]/g, (d) => BN.indexOf(d));
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const sh = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const cb = (n) => { const s = String(n); if (s.length <= 3) return bn(s); const last = s.slice(-3); let r = s.slice(0, -3); const g = []; while (r.length > 2) { g.unshift(r.slice(-2)); r = r.slice(0, -2); } if (r) g.unshift(r); return bn(g.join(",") + "," + last); };
  const W = ("শূন্য এক দুই তিন চার পাঁচ ছয় সাত আট নয় দশ এগারো বারো তেরো চৌদ্দ পনেরো ষোলো সতেরো আঠারো উনিশ বিশ "
    + "একুশ বাইশ তেইশ চব্বিশ পঁচিশ ছাব্বিশ সাতাশ আটাশ ঊনত্রিশ ত্রিশ একত্রিশ বত্রিশ তেত্রিশ চৌত্রিশ পঁয়ত্রিশ ছত্রিশ সাঁইত্রিশ আটত্রিশ ঊনচল্লিশ চল্লিশ "
    + "একচল্লিশ বিয়াল্লিশ তেতাল্লিশ চুয়াল্লিশ পঁয়তাল্লিশ ছেচল্লিশ সাতচল্লিশ আটচল্লিশ ঊনপঞ্চাশ পঞ্চাশ একান্ন বায়ান্ন তিপ্পান্ন চুয়ান্ন পঞ্চান্ন ছাপ্পান্ন সাতান্ন আটান্ন ঊনষাট ষাট "
    + "একষট্টি বাষট্টি তেষট্টি চৌষট্টি পঁয়ষট্টি ছেষট্টি সাতষট্টি আটষট্টি ঊনসত্তর সত্তর একাত্তর বাহাত্তর তিয়াত্তর চুয়াত্তর পঁচাত্তর ছিয়াত্তর সাতাত্তর আটাত্তর ঊনআশি আশি "
    + "একাশি বিরাশি তিরাশি চুরাশি পঁচাশি ছিয়াশি সাতাশি আটাশি ঊননব্বই নব্বই একানব্বই বিরানব্বই তিরানব্বই চুরানব্বই পঁচানব্বই ছিয়ানব্বই সাতানব্বই আটানব্বই নিরানব্বই").split(" ");

  /* ---------- সংখ্যারাশির হিসাব: ধাপে ধাপে ---------- */
  const OPEN = { "(": ")", "{": "}", "[": "]" };
  const BNAME = { "(": "প্রথম বন্ধনী ( )", "{": "দ্বিতীয় বন্ধনী { }", "[": "তৃতীয় বন্ধনী [ ]" };
  function tokenize(src) {
    const s = toEn(String(src)).replace(/[x*✕]/gi, "×").replace(/\//g, "÷").replace(/[-–—]/g, "−").replace(/,/g, "");
    const out = []; let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (/\s/.test(c)) { i++; continue; }
      if (/\d/.test(c)) { let j = i; while (j < s.length && /\d/.test(s[j])) j++; out.push({ t: "n", v: Number(s.slice(i, j)) }); i = j; continue; }
      if ("+−×÷".includes(c)) { out.push({ t: "op", v: c }); i++; continue; }
      if (OPEN[c]) { out.push({ t: "(", v: c }); i++; continue; }
      if (")}]".includes(c)) { out.push({ t: ")", v: c }); i++; continue; }
      throw new Error(`“${c}” চিহ্নটি চিনি না। শুধু সংখ্যা, + − × ÷ আর ( ) { } [ ] লেখো।`);
    }
    // গঠন যাচাই
    const st = []; let want = "n";
    for (const k of out) {
      if (k.t === "(") { if (want !== "n") throw new Error("বন্ধনীর আগে একটি প্রক্রিয়া চিহ্ন লাগবে।"); st.push(k.v); }
      else if (k.t === ")") { if (want !== "op" || !st.length || OPEN[st.pop()] !== k.v) throw new Error("বন্ধনী ঠিকমতো খোলা-বন্ধ হয়নি।"); }
      else if (k.t === "n") { if (want !== "n") throw new Error("দুটি সংখ্যার মাঝে প্রক্রিয়া চিহ্ন লাগবে।"); want = "op"; }
      else { if (want !== "op") throw new Error("দুটি চিহ্ন পাশাপাশি বসেছে।"); want = "n"; }
    }
    if (st.length || want !== "op" || !out.length) throw new Error("সংখ্যারাশিটি অসম্পূর্ণ।");
    return out;
  }
  const show = (tk, hi = -1) => tk.map((k, i) => { const v = k.t === "n" ? cb(k.v) : k.t === "op" ? ` ${k.v} ` : k.v; return i === hi ? `<mark>${v}</mark>` : v; }).join("").replace(/\( /g, "(").replace(/ \)/g, ")");
  const plain = (tk) => show(tk).replace(/<[^>]+>/g, "");
  /* একটি ধাপ: সবচেয়ে ভেতরের বন্ধনী → তার ভেতরে গুণ/ভাগ (বাঁ থেকে) → তারপর যোগ/বিয়োগ (বাঁ থেকে) */
  function stepOnce(tk) {
    let lo = 0, hi = tk.length - 1, br = null;
    for (let i = 0; i < tk.length; i++) {
      if (tk[i].t !== "(") continue;
      let j = i + 1; while (j < tk.length && tk[j].t !== "(" && tk[j].t !== ")") j++;
      if (tk[j] && tk[j].t === ")") { lo = i + 1; hi = j - 1; br = tk[i].v; break; }
    }
    const sub = tk.slice(lo, hi + 1);
    let k = sub.findIndex((x) => x.t === "op" && (x.v === "×" || x.v === "÷"));
    const md = k >= 0; if (!md) k = sub.findIndex((x) => x.t === "op");
    const a = sub[k - 1].v, op = sub[k].v, b = sub[k + 1].v;
    let r;
    if (op === "+") r = a + b; else if (op === "−") r = a - b; else if (op === "×") r = a * b;
    else { if (b === 0 || a % b) throw new Error(`${cb(a)} ÷ ${cb(b)} নিঃশেষে ভাগ যায় না — এই অধ্যায়ে এমন ভাগ রাখিনি।`); r = a / b; }
    if (r < 0) throw new Error(`${cb(a)} − ${cb(b)} করা যায় না (ছোট থেকে বড়ো বিয়োগ)।`);
    const ops = sub.filter((x) => x.t === "op");
    let why = "";
    if (br) why = `${BNAME[br]}-এর ভেতরের কাজ আগে`;
    if (ops.length > 1) why += (why ? "; সেখানে " : "") + (md && ops.some((x) => x.v === "+" || x.v === "−") ? "গুণ/ভাগ আগে, যোগ/বিয়োগ পরে" : "বাঁ থেকে ডানে");
    const nt = [...tk.slice(0, lo + k - 1), { t: "n", v: r }, ...tk.slice(lo + k + 2)];
    let out = nt, at = lo + k - 1;
    if (br && sub.length === 3) { out = [...nt.slice(0, lo - 1), nt[lo], ...nt.slice(lo + 2)]; at = lo - 1; }
    return { tk: out, at, calc: `${cb(a)} ${op} ${cb(b)} = ${cb(r)}`, why: why || (ops.length === 1 ? "একটিমাত্র প্রক্রিয়া" : "") };
  }
  function solve(src) {
    let tk = typeof src === "string" ? tokenize(src) : src; const lines = [{ tk, at: -1 }];
    let guard = 0;
    while (tk.length > 1 && guard++ < 40) { const s = stepOnce(tk); tk = s.tk; lines.push({ tk, at: s.at, calc: s.calc, why: s.why }); }
    return { lines, value: tk[0].v };
  }
  const tryVal = (s) => { try { return solve(s).value; } catch { return null; } };
  const stepsHtml = (src) => { const { lines } = solve(src); return `<div class="jb-ev-lines">${lines.map((l, i) => `<p>${i ? "= " : ""}${show(l.tk, l.at)}${i ? ` <small>(${l.why ? l.why + ": " : ""}${l.calc})</small>` : ""}</p>`).join("")}</div>`; };

  /* এলোমেলো সংখ্যারাশি তৈরি */
  const T1 = ["a + b × c", "a − b × c", "a × b + c", "a + b ÷ c", "a − b ÷ c", "(a + b) × c", "(a − b) × c", "a × (b + c)", "(a + b) ÷ c", "a − (b + c)", "a − (b − c)", "a ÷ b × c", "a × b − c"];
  const T2 = ["(a − b) ÷ c + d", "a − b × c + d", "a + b × c − d", "{a − (b × c)} ÷ d", "{(a × b) + (c × d)} ÷ e", "(a + b) × (c − d)", "{(a − b) ÷ c} × d", "a × b − c × d", "a ÷ b × c + d", "{a − (b + c)} × d"];
  function genExpr(lv = 1, max = 2000) {
    const T = lv === 1 ? T1 : T2;
    for (let t = 0; t < 4000; t++) {
      if (t % 400 === 0) var tpl = pick(T);
      const s = tpl.replace(/[a-e]/g, (L) => { const i = tpl.indexOf(L), nb = tpl.slice(Math.max(0, i - 3), i + 4); return String(/[×÷]/.test(nb) ? rnd(2, lv === 1 ? 12 : 25) : rnd(3, lv === 1 ? 60 : 300)); });
      const v = tryVal(s); if (v !== null && v > 0 && v <= max) return { s, v };
    }
    return { s: "200 − 10 × 12", v: 80 };
  }
  const nice = (s) => show(tokenize(s));

  /* ---------- দৃশ্য: হাট ---------- */
  const kid = (x, y, shirt, hair = "#2b2230", scarf = "") => `<g transform="translate(${x} ${y})"><rect x="-11" y="22" width="22" height="34" rx="8" fill="${shirt}"/><circle cy="9" r="13" fill="#c98b5e"/><path d="M-14 7c-1-13 7-18 14-18s15 5 14 18c-3-6-7-8-14-8s-10 2-14 8z" fill="${hair}"/>${scarf ? `<path d="M-13 4c3 16 23 16 26 0l2 14c-8 8-22 8-30 0z" fill="${scarf}"/>` : ""}<rect x="-8" y="54" width="6" height="16" rx="3" fill="#3a3f58"/><rect x="2" y="54" width="6" height="16" rx="3" fill="#3a3f58"/></g>`;
  const stall = (x, y, roof, goods) => `<g transform="translate(${x} ${y})"><rect x="-4" y="0" width="6" height="70" fill="#7a4b28"/><rect x="96" y="0" width="6" height="70" fill="#7a4b28"/><path d="M-14 6l58-30 58 30z" fill="${roof}"/><path d="M-14 6h116v10H-14z" fill="#fff" opacity=".6"/><rect x="-8" y="52" width="114" height="18" rx="4" fill="#b5793d"/>${goods}</g>`;
  const fruit = (cx, cy, col, n = 5) => Array.from({ length: n }, (_, i) => `<circle cx="${cx + (i % 3) * 11 - 11}" cy="${cy - Math.floor(i / 3) * 9}" r="6" fill="${col}"/>`).join("");
  const HERO = `<svg viewBox="0 0 560 300" role="img" aria-label="গ্রামের হাট: দোকানে কলা, কমলা আর ডিম; একটি বোর্ডে লেখা ২০০ − ১০ × ১২ = ?; তানহা আর শুভ হিসাব করছে">
    <rect width="560" height="300" fill="#e8f6ef"/><circle cx="508" cy="46" r="24" fill="#ffd54a"/>
    <path d="M0 176q140-28 280-6t280-8v138H0z" fill="#cfe7a6"/>
    ${stall(60, 110, "#e85d4a", fruit(20, 158, "#ff9f1c") + fruit(55, 158, "#ffd23f") + fruit(85, 158, "#e5e5e5", 4))}
    ${stall(380, 110, "#2a9d8f", `<path d="M12 150c10-14 30-14 40 0" stroke="#f4c430" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M18 158c10-14 30-14 40 0" stroke="#f4c430" stroke-width="7" fill="none" stroke-linecap="round"/>${fruit(80, 158, "#7cb518")}`)}
    <g transform="translate(180 30)"><rect width="200" height="84" rx="12" fill="#1f4e3d"/><rect x="6" y="6" width="188" height="72" rx="8" fill="#2d6a4f"/>
      <text x="100" y="38" font-size="22" font-weight="800" text-anchor="middle" fill="#fff" font-family="'Baloo Da 2',system-ui,sans-serif">২০০ − ১০ × ১২</text>
      <text x="100" y="66" font-size="17" font-weight="700" text-anchor="middle" fill="#ffe08a" font-family="'Baloo Da 2',system-ui,sans-serif">কোনটি আগে?</text></g>
    ${kid(240, 180, "#f2a93b", "#2b2230", "#e85d8a")}${kid(320, 180, "#3b8fd9")}
  </svg>`;

  /* ---------- যন্ত্র: সংখ্যারাশির ধাপের বোর্ড ---------- */
  function evBoard(el, ctx, get, o = {}) {
    const { tone } = ctx; let src, sol, k = 0;
    const draw = () => {
      const L = sol.lines, done = k >= L.length - 1;
      el.innerHTML = `<p class="jb-ev-head">${show(L[0].tk)} = ${done ? `<b>${cb(sol.value)}</b>` : "?"}</p>`
        + `<div class="jb-ev-lines">${L.slice(0, k + 1).map((l, i) => `<p>${i ? "= " : ""}${show(l.tk, i === k && i ? l.at : -1)}</p>`).join("")}</div>`
        + `<p class="jb-colw-say" aria-live="polite">${k === 0 ? (o.intro || "কোন কাজটি আগে করবে, আগে নিজে ভাবো। তারপর “পরের ধাপ” চাপো।") : `${L[k].why ? `<b>${L[k].why}</b>: ` : ""}${L[k].calc}।`}${done ? `<br><b>উত্তর: ${cb(sol.value)}</b>` : ""}</p>`
        + `<p class="jb-colw-bar"><button type="button" class="jr-pill" data-step ${done ? "disabled" : ""}>পরের ধাপ →</button> <button type="button" class="jr-pill" data-all>সব ধাপ একসাথে</button> <button type="button" class="jr-pill" data-new>নতুন রাশি</button></p>`
        + (o.own ? `<details class="jb-own"><summary>নিজের রাশি লিখে দেখি</summary><p><input class="jb-ev-in" data-own value="${plain(L[0].tk)}" aria-label="সংখ্যারাশি"> <button type="button" class="jr-pill" data-go>দেখাও</button></p><p class="jb-note">গুণের জন্য × বা x, ভাগের জন্য ÷ বা / লিখতে পারো। বন্ধনী: ( ) { } [ ]</p><p class="jb-own-err" data-own-err></p></details>` : "");
      el.querySelector("[data-step]").onclick = () => { k = Math.min(L.length - 1, k + 1); tone(true); draw(); };
      el.querySelector("[data-all]").onclick = () => { k = L.length - 1; draw(); };
      el.querySelector("[data-new]").onclick = () => start(get());
      el.querySelector("[data-go]")?.addEventListener("click", () => {
        const v = el.querySelector("[data-own]").value, err = el.querySelector("[data-own-err]");
        try { const s2 = solve(v); if (s2.lines.length > 14) throw new Error("রাশিটি একটু ছোট করো (১৩টি প্রক্রিয়ার মধ্যে)।"); start(v, true); } catch (e) { err.textContent = e.message; }
      });
    };
    const start = (s, keepOpen) => { src = s; sol = solve(s); k = 0; draw(); if (keepOpen) el.querySelector(".jb-own")?.setAttribute("open", ""); };
    start(get());
  }

  /* ---------- যন্ত্র: সম্পর্ক প্রতীক বসাই ---------- */
  const REL = [["=", "সমান", (l, r) => l === r], ["≠", "সমান নয়", (l, r) => l !== r], [">", "বৃহত্তর", (l, r) => l > r], ["<", "ক্ষুদ্রতর", (l, r) => l < r], ["≯", "বৃহত্তর নয়", (l, r) => !(l > r)], ["≮", "ক্ষুদ্রতর নয়", (l, r) => !(l < r)]];
  function cmpBoard(el, ctx, get) {
    const { tone } = ctx; let L, R, n = 0, ok = 0;
    const next = () => {
      [L, R] = get(); const lv = solve(L).value, rv = solve(R).value;
      el.innerHTML = `<p class="jb-cmp-q"><span>${nice(L)}</span><b class="jb-cmp-box" data-box>☐</b><span>${nice(R)}</span></p><p class="jb-note">খালি ঘরে কোন প্রতীক বসবে? দুই পক্ষ আলাদা করে হিসাব করো, তারপর একটি প্রতীক বাছো।</p>`
        + `<div class="jb-relbtns">${REL.map(([s, nm], i) => `<button type="button" class="jb-relbtn" data-r="${i}"><b>${s}</b><small>${nm}</small></button>`).join("")}</div><div class="jb-why" data-why hidden></div><p class="jb-colw-bar"><span class="jb-note">${n ? `ঠিক: ${bn(ok)} / ${bn(n)}` : ""}</span></p>`;
      el.querySelectorAll("[data-r]").forEach((b) => (b.onclick = () => {
        const [s, , f] = REL[Number(b.dataset.r)], good = f(lv, rv); tone(good); n += 1; if (good) ok += 1;
        el.querySelectorAll("[data-r]").forEach((x) => { x.disabled = true; if (REL[Number(x.dataset.r)][2](lv, rv)) x.classList.add("is-ok"); });
        if (!good) b.classList.add("is-bad");
        el.querySelector("[data-box]").textContent = good ? s : "☐";
        const all = REL.filter((x) => x[2](lv, rv)).map((x) => x[0]).join("  ");
        const w = el.querySelector("[data-why]"); w.hidden = false;
        w.innerHTML = `${good ? "✓ ঠিক!" : "✗ এটি মেলেনি।"} বামপক্ষ = ${stepShort(L)} = <b>${cb(lv)}</b>; ডানপক্ষ = ${stepShort(R)} = <b>${cb(rv)}</b>। তাই যেসব প্রতীক সঠিক: <b class="jb-rels">${all}</b>। ${lv === rv ? "দুই পক্ষ সমান, তাই “বৃহত্তর নয়” আর “ক্ষুদ্রতর নয়” দুটিও সঠিক।" : lv < rv ? "বামপক্ষ ছোট, তাই “সমান নয়” আর “বৃহত্তর নয়”ও সঠিক।" : "বামপক্ষ বড়ো, তাই “সমান নয়” আর “ক্ষুদ্রতর নয়”ও সঠিক।"} <button type="button" class="jr-pill" data-nx>পরেরটি →</button>`;
        w.querySelector("[data-nx]").onclick = next;
      }));
    };
    next();
  }
  const stepShort = (s) => { const { lines } = solve(s); const mid = lines.slice(1, -1).map((l) => plain(l.tk)); return [nice(s), ...mid].join(" = "); };

  /* ---------- যন্ত্র: সত্য না মিথ্যা ---------- */
  function tfBoard(el, ctx, get) {
    const { tone } = ctx; let n = 0, ok = 0;
    const next = () => {
      const [L, rel, R] = get(); const lv = solve(L).value, rv = solve(R).value, truth = REL.find((x) => x[0] === rel)[2](lv, rv);
      el.innerHTML = `<p class="jb-cmp-q"><span>${nice(L)}</span><b>${rel}</b><span>${nice(R)}</span></p><p class="jb-colw-bar"><button type="button" class="jr-pill" data-a="1">✔ সত্য (সঠিক)</button> <button type="button" class="jr-pill" data-a="0">✘ মিথ্যা (ভুল)</button> <span class="jb-note">${n ? `ঠিক: ${bn(ok)} / ${bn(n)}` : ""}</span></p><div class="jb-why" data-why hidden></div>`;
      el.querySelectorAll("[data-a]").forEach((b) => (b.onclick = () => {
        const good = (b.dataset.a === "1") === truth; tone(good); n += 1; if (good) ok += 1;
        el.querySelectorAll("[data-a]").forEach((x) => (x.disabled = true));
        const w = el.querySelector("[data-why]"); w.hidden = false;
        w.innerHTML = `${good ? "✓ ঠিক ধরেছ!" : "✗ আবার দেখো।"} বামপক্ষ = <b>${cb(lv)}</b>, ডানপক্ষ = <b>${cb(rv)}</b>। “${rel}” মানে “${REL.find((x) => x[0] === rel)[1]}” — তাই বাক্যটি <b>${truth ? "সঠিক" : "ভুল"}</b>।${truth ? "" : ` সঠিক প্রতীক হতো: ${REL.filter((x) => x[2](lv, rv)).map((x) => x[0]).join(" ")}`} <button type="button" class="jr-pill" data-nx>পরেরটি →</button>`;
        w.querySelector("[data-nx]").onclick = next;
      }));
    };
    next();
  }

  /* ---------- বিষয়বস্তু ---------- */
  const OUTCOMES = [
    "গাণিতিক প্রতীকগুলো পাঁচ দলে চিনতে পারব: সংখ্যা, প্রক্রিয়া, সম্পর্ক, বন্ধনী আর অজানা প্রতীক।",
    "কথায় লেখা হিসাবকে প্রতীক দিয়ে সংখ্যারাশি হিসেবে লিখতে, আর সংখ্যারাশিকে কথায় বলতে পারব।",
    "দুটি সংখ্যারাশি হিসাব করে =, ≠, >, <, ≯, ≮ প্রতীক দিয়ে তুলনা করে গাণিতিক বাক্য লিখতে পারব।",
    "কোন কাজ আগে করতে হয় জানব: বন্ধনী আগে (প্রথমে ( ), তারপর { }), তারপর গুণ-ভাগ, শেষে যোগ-বিয়োগ — বাঁ থেকে ডানে।",
    "গাণিতিক বাক্য সত্য না মিথ্যা যাচাই করতে পারব; ☐ (অজানা সংখ্যা) থাকলে তার মান বের করতে পারব।",
    "কয়েক ধাপের কথার অঙ্ককে একটি গাণিতিক বাক্যে লিখে সমাধান করতে, আর একটি বাক্য থেকে নিজে গল্প বানাতে পারব।",
  ];
  const WARMUP = [
    ["৭ × ৮ = ?", ["৫৬", "৫৪", "৬৩", "৪৮"], "৭-এর নামতা: …৪২, ৪৯, ৫৬।"],
    ["৪৫ ÷ ৫ = ?", ["৯", "৮", "৫০", "৪০"], "৫ × ৯ = ৪৫।"],
    ["৬৩ ও ৩৬-এর মধ্যে কোনটি বড়ো?", ["৬৩", "৩৬", "দুটি সমান", "বলা যায় না"], "দশক স্থানে ৬ > ৩, তাই ৬৩ বড়ো।"],
  ];
  const SYMS = [["৭", "সংখ্যা"], ["০", "সংখ্যা"], ["+", "প্রক্রিয়া"], ["−", "প্রক্রিয়া"], ["×", "প্রক্রিয়া"], ["÷", "প্রক্রিয়া"], ["=", "সম্পর্ক"], [">", "সম্পর্ক"], ["<", "সম্পর্ক"], ["≠", "সম্পর্ক"], ["≯", "সম্পর্ক"], ["≮", "সম্পর্ক"], ["( )", "বন্ধনী"], ["{ }", "বন্ধনী"], ["[ ]", "বন্ধনী"], ["☐", "অজানা"], ["ক", "অজানা"], ["○", "অজানা"]];
  const FINAL = [
    ["সহজ", "‘≠’ প্রতীকটির নাম কী?", ["সমান নয়", "বৃহত্তর নয়", "ক্ষুদ্রতর", "সমান"], "= চিহ্নের ওপর দিয়ে দাগ টানলে ‘সমান নয়’।"],
    ["সহজ", "নিচের কোনটি সম্পর্ক প্রতীক?", [">", "×", "{ }", "☐"], "> দুটি রাশির সম্পর্ক বোঝায়; × প্রক্রিয়া, { } বন্ধনী, ☐ অজানা প্রতীক।"],
    ["সহজ", "‘আটচল্লিশ ভাগ ছয়’ প্রতীকে লিখলে কোনটি?", ["৪৮ ÷ ৬", "৪৮ × ৬", "৬ ÷ ৪৮", "৪৮ − ৬"], "ভাগ মানে ÷; যাকে ভাগ করা হচ্ছে (৪৮) আগে লিখি।"],
    ["সহজ", "৯ + ৬ × ২ = ?", ["২১", "৩০", "১৭", "২৪"], "গুণ আগে: ৬ × ২ = ১২; তারপর ৯ + ১২ = ২১।"],
    ["মাঝারি", "(৯ + ৬) × ২ = ?", ["৩০", "২১", "১৭", "২৬"], "বন্ধনী আগে: ৯ + ৬ = ১৫; তারপর ১৫ × ২ = ৩০। বন্ধনী বসলে উত্তর বদলে যায়!"],
    ["মাঝারি", "৭২ ÷ ৮ × ৩ = ?", ["২৭", "৩", "২৪", "৯"], "শুধু গুণ-ভাগ থাকলে বাঁ থেকে ডানে: ৭২ ÷ ৮ = ৯; ৯ × ৩ = ২৭।"],
    ["মাঝারি", "৬৪ − ১৬ ÷ ৪ ☐ ৬০ — খালি ঘরে কোনটি বসবে?", ["=", ">", "<", "≠"], "ভাগ আগে: ১৬ ÷ ৪ = ৪; তারপর ৬৪ − ৪ = ৬০। দুই পক্ষ সমান, তাই ‘=’। (আগে বিয়োগ করলে ৪৮ ÷ ৪ = ১২ — ভুল পথ।)"],
    ["মাঝারি", "১৫ × ৪ ☐ ৫৫ + ৫ — কোন প্রতীক বসবে না?", ["≠", "=", "≯", "≮"], "দুই পক্ষই ৬০। তাই =, ≯, ≮ সঠিক; শুধু ≠ বসবে না।"],
    ["মাঝারি", "কোন গাণিতিক বাক্যটি সঠিক?", ["৫৬ − ৭ = ৪৯", "২৭ ÷ ৪ = ৬", "১৪ × ৩ < ৩৫ + ৪", "৭২ ÷ ৯ > ১০"], "৫৬ − ৭ = ৪৯ ✓। ২৭ ÷ ৪ = ৬, ভাগশেষ ৩ — তাই ৬-এর সমান নয়; ৪২ < ৩৯ ভুল; ৮ > ১০ ভুল।"],
    ["মাঝারি", "☐ + ১২ = ১৮০ হলে ☐ = ?", ["১৬৮", "১৯২", "১৫", "১৬৯"], "যোগ-বিয়োগ উল্টো কাজ: ☐ = ১৮০ − ১২ = ১৬৮।"],
    ["মাঝারি", "☐ × ১৫ = ২৭০ হলে ☐ = ?", ["১৮", "২৫৫", "১৭", "৪০৫০"], "গুণ-ভাগ উল্টো কাজ: ☐ = ২৭০ ÷ ১৫ = ১৮।"],
    ["চ্যালেঞ্জ", "১২টি সিঙাড়া, প্রতিটি ১০ টাকা; ২০০ টাকার নোট দিলে ফেরত পাওয়ার সঠিক গাণিতিক বাক্য কোনটি?", ["২০০ − ১০ × ১২ = ৮০", "(২০০ − ১০) × ১২ = ২২৮০", "২০০ − ১০ + ১২ = ২০২", "২০০ ÷ ১০ × ১২ = ২৪০"], "আগে দাম: ১০ × ১২ = ১২০; ফেরত ২০০ − ১২০ = ৮০। গুণ আগে হয় বলে বন্ধনী ছাড়াই লেখা যায়।"],
    ["চ্যালেঞ্জ", "{(৩৬ − ১৮) ÷ ৩} + ৬ = ?", ["১২", "৮", "২৪", "৬"], "প্রথম বন্ধনী: ৩৬ − ১৮ = ১৮; দ্বিতীয় বন্ধনী: ১৮ ÷ ৩ = ৬; তারপর ৬ + ৬ = ১২।"],
    ["চ্যালেঞ্জ", "এক ডজন কলা ও এক হালি ডিমের দাম ১৯৬ টাকা; ১টি ডিম ১৩ টাকা। ১টি কলার দাম কত?", ["১২ টাকা", "১৩ টাকা", "১৪৪ টাকা", "১৫ টাকা"], "{১৯৬ − (১৩ × ৪)} ÷ ১২ = {১৯৬ − ৫২} ÷ ১২ = ১৪৪ ÷ ১২ = ১২ টাকা।"],
  ];
  const MISTAKES = [
    ["বাঁ থেকে ডানে সব কাজ করে ফেলা", "৯ + ৬ × ২-এ আগে যোগ করলে ৩০ হয়, যা ভুল। গুণ-ভাগ সবসময় যোগ-বিয়োগের আগে — বন্ধনী না থাকলে।"],
    ["বন্ধনী থাকলেও গুণ আগে করা", "(৯ + ৬) × ২-এ বন্ধনীর ভেতরের যোগটি আগে। বন্ধনী মানে “এটা আগে করো”।"],
    ["‘≯’ মানে শুধু ‘<’ ভাবা", "‘বৃহত্তর নয়’ মানে ছোট অথবা সমান। দুই পক্ষ সমান হলেও ≯ সঠিক।"],
    ["কথা থেকে বাক্য লিখতে ক্রম উল্টে ফেলা", "“৫০ থেকে ১৫ বিয়োগ” = ৫০ − ১৫, ১৫ − ৫০ নয়। “৮-কে ২ দিয়ে ভাগ” = ৮ ÷ ২।"],
    ["☐ বের করতে ভুল উল্টো কাজ", "☐ + ৮ = ১৮ হলে ☐ = ১৮ − ৮ (যোগের উল্টো বিয়োগ)। ☐ × ৬ = ৪২ হলে ☐ = ৪২ ÷ ৬।"],
  ];
  const CAN = ["প্রতীকগুলো পাঁচ দলে চিনি", "কথাকে প্রতীক দিয়ে সংখ্যারাশিতে লিখতে পারি", "দুই পক্ষ হিসাব করে =, ≠, >, <, ≯, ≮ বসাতে পারি", "বন্ধনী → গুণ-ভাগ → যোগ-বিয়োগ ক্রম মানি", "গাণিতিক বাক্য সত্য না মিথ্যা বলতে পারি", "☐-এর মান উল্টো কাজ দিয়ে বের করতে পারি", "কয়েক ধাপের কথার অঙ্ক একটি বাক্যে লিখে সমাধান করি", "একটি গাণিতিক বাক্য থেকে গল্প বানাতে পারি"];
  const PLAN = [
    ["দিন ১", "আগে যাচাই + পাঠ ১ (প্রতীকের পাঁচ দল) + পাঠ ২ (সংখ্যারাশি)", "বাসার ক্যালেন্ডার, ঘড়ি, বাজারের রসিদে কোন কোন প্রতীক আছে খুঁজে দল অনুযায়ী লেখা।"],
    ["দিন ২", "পাঠ ৩ (সম্পর্ক প্রতীক: = ≠ > < ≯ ≮)", "পরিবারের সদস্যদের বয়স বা উচ্চতা দিয়ে ৫টি তুলনার বাক্য লেখা।"],
    ["দিন ৩", "পাঠ ৪ (কোন কাজ আগে, বন্ধনী)", "ধাপের বোর্ডে নিজের ৫টি রাশি লিখে মিলিয়ে দেখা।"],
    ["দিন ৪", "পাঠ ৫ (সত্য-মিথ্যা, অজানা ☐)", "ভাইবোন বা বন্ধুর সাথে “☐ খোঁজো” খেলা।"],
    ["দিন ৫", "পাঠ ৬ (কথার অঙ্ক → এক বাক্যে সমাধান)", "বাজারের একটি সত্যিকারের হিসাব (ফেরত টাকা) এক বাক্যে লেখা।"],
    ["দিন ৬", "গল্প + খেলা + চূড়ান্ত যাচাই + আরও অনুশীলন", "চ্যালেঞ্জ স্তরের ১০টি অঙ্ক; নিজে একটি বাক্য থেকে গল্প বানানো।"],
  ];

  /* কথার অঙ্ক → এক গাণিতিক বাক্য: [গল্প, রাশি] — উত্তর ও ধাপ রাশি থেকেই হিসাব হয় */
  const WORDP = [
    () => { const p = rnd(5, 25), n = rnd(3, 12); let N = pick([100, 200, 500, 1000]); while (N <= p * n) N *= 2; return [`প্রতিটি পেয়ারার দাম ${bn(p)} টাকা। ${bn(n)}টি পেয়ারা কিনে দোকানিকে ${cb(N)} টাকার নোট দিলে কত টাকা ফেরত পাবে?`, `${N} − ${p} × ${n}`]; },
    () => { const x = rnd(25, 120) * 10, y = rnd(60, 250); return [`একটি রুই মাছের দাম ${cb(x)} টাকা, আর এক জোড়া (২টি) মুরগির দাম ${cb(2 * y)} টাকা। একটি রুই মাছ ও একটি মুরগি কিনলে মোট কত টাকা লাগবে?`, `${x} + ${2 * y} ÷ 2`]; },
    () => { const a = rnd(25, 95), b = rnd(40, 160), m = rnd(2, 5), n = rnd(2, 6); return [`একটি লাউয়ের দাম ${bn(a)} টাকা, একটি কুমড়ার দাম ${bn(b)} টাকা। ${bn(m)}টি লাউ ও ${bn(n)}টি কুমড়ার দাম কত?`, `(${a} × ${m}) + (${b} × ${n})`]; },
    () => { const R = rnd(8, 15) * 1000, O = rnd(6, 12) * 1000 + pick([0, 500]), S = R + O + rnd(2, 9) * 1000, m = rnd(3, 8); return [`শফিক সাহেবের মাসিক আয় ${cb(S)} টাকা। প্রতি মাসে বাড়িভাড়া ${cb(R)} টাকা আর অন্যান্য খরচ ${cb(O)} টাকা। ${bn(m)} মাসে তিনি কত টাকা জমাবেন?`, `{${S} − (${R} + ${O})} × ${m}`]; },
    () => { const e = rnd(10, 16), k = rnd(6, 15), T = 12 * k + 4 * e; return [`এক ডজন কলা ও এক হালি ডিমের দাম একসাথে ${cb(T)} টাকা। ১টি ডিমের দাম ${bn(e)} টাকা হলে ১টি কলার দাম কত? (১ ডজন = ১২টি, ১ হালি = ৪টি)`, `{${T} − (${e} × 4)} ÷ 12`]; },
    () => { const c = pick([2, 3, 4]), each = rnd(8, 30) * 100, K = rnd(5, 20) * 100, M = K + c * each, G = rnd(2, 9) * 100; return [`রহিমা খালার ${cb(M)} টাকা ছিল। ${cb(K)} টাকা নিজের জন্য রেখে বাকি টাকা ${bn(c)} সন্তানের মধ্যে সমান ভাগ করলেন। তাদের বাবা প্রত্যেককে আরও ${cb(G)} টাকা দিলেন। প্রত্যেকে মোট কত টাকা পেল?`, `(${M} − ${K}) ÷ ${c} + ${G}`]; },
    () => { const h = pick([10, 20, 25, 30, 40]), per = rnd(3, 12) * 100, g = pick([50, 100, 150, 200]); const f0 = rnd(40, 160); let f = f0; while (((f * g) % 100) !== 0) f += 1; const tot = h * per, grant = tot - f * g; if (grant <= 0) return WORDP[0](); return [`বন্যায় ক্ষতিগ্রস্তদের সাহায্যে ${bn(f)}টি পরিবারের কাছ থেকে ${bn(g)} টাকা করে তোলা হলো এবং ${cb(grant)} টাকা অনুদান পাওয়া গেল। মোট টাকা ${bn(h)}টি পরিবারের মধ্যে সমান ভাগ করলে প্রত্যেক পরিবার কত টাকা পাবে?`, `{(${f} × ${g}) + ${grant}} ÷ ${h}`]; },
    () => { const m = rnd(118, 140), d = rnd(3, 12), r = m + d + rnd(1, 15); return [`সুমির উচ্চতা ${bn(m)} সেমি। মিতুর উচ্চতা সুমির চেয়ে ${bn(d)} সেমি বেশি। রিতার উচ্চতা ${bn(r)} সেমি। রিতা মিতুর চেয়ে কত সেমি লম্বা?`, `${r} − (${m} + ${d})`]; },
    () => { const p = rnd(6, 15), n = rnd(4, 9), k = rnd(2, 3), m = rnd(5, 10); return [`${bn(n)}টি খাতার দাম ${cb(p * n)} টাকা। ${bn(m)}টি খাতার দামের ${bn(k)} গুণ টাকা দিয়ে একটি ব্যাগ কেনা হলো। ব্যাগটির দাম কত?`, `${p * n} ÷ ${n} × ${m} × ${k}`]; },
  ];
  const makeWord = () => { for (let t = 0; t < 50; t++) { const [q, s] = pick(WORDP)(); const v = tryVal(s); if (v !== null && v > 0) return { q, s, v }; } return { q: "২০০ টাকা থেকে ১০ টাকা দামের ১২টি সিঙাড়ার দাম দিলে কত থাকে?", s: "200 − 10 × 12", v: 80 }; };

  /* কথায় লেখা রাশি → প্রতীক (টাইল সাজানোর খেলা) */
  const TILES = [
    { prompt: "বাহাত্তর ভাগ আট", parts: ["৭২", " ÷ ", "৮"] },
    { prompt: "ছয় গুণ সাত যোগ পাঁচ", parts: ["৬", " × ", "৭", " + ", "৫"] },
    { prompt: "একষট্টি থেকে নয় বিয়োগ", parts: ["৬১", " − ", "৯"] },
    { prompt: "চল্লিশ থেকে চার বিয়োগ করে বিয়োগফলকে নয় দিয়ে ভাগ", parts: ["(", "৪০", " − ", "৪", ")", " ÷ ", "৯"], hint: "আগে যে কাজ, সেটি বন্ধনীতে: (৪০ − ৪), তারপর ÷ ৯।" },
    { prompt: "ছত্রিশকে চার দিয়ে ভাগ করে ভাগফল সত্তর থেকে বিয়োগ", parts: ["৭০", " − ", "৩৬", " ÷ ", "৪"], hint: "যা থেকে বিয়োগ (৭০) আগে লিখি; ভাগ আগে হয় বলে বন্ধনী লাগে না।" },
    { prompt: "আটকে পাঁচ দিয়ে গুণ করে বারো যোগ", parts: ["৮", " × ", "৫", " + ", "১২"] },
    { prompt: "পনেরো ও পাঁচের যোগফলকে তিন দিয়ে গুণ", parts: ["(", "১৫", " + ", "৫", ")", " × ", "৩"], hint: "যোগফলকে গুণ — তাই যোগটি বন্ধনীতে।" },
    { prompt: "নব্বই থেকে বিশ ও দশের যোগফল বিয়োগ", parts: ["৯০", " − ", "(", "২০", " + ", "১০", ")"], hint: "যোগফলটি একসাথে বিয়োগ হবে, তাই (২০ + ১০) বন্ধনীতে।" },
  ];

  /* ---------- রেন্ডার ---------- */
  function render(ctx) {
    const { root, esc, head, foot, lessonId, tone } = ctx;
    const J = C(); const PLAY = window.JB_PLAY[lessonId];
    document.querySelector("main")?.classList.add("jb-th-c4m5");
    const mcq = (q, o, n, w) => J.mcq(esc, q, o, n, w);
    const think = (q, a) => `<details class="jb-think"><summary>🤔 আগে ভাবো: ${q}</summary><p>${a}</p></details>`;
    const steps = ["আগে যাচাই", "পাঠ ১", "পাঠ ২", "পাঠ ৩", "পাঠ ৪", "পাঠ ৫", "পাঠ ৬", "চূড়ান্ত যাচাই"];
    const symRow = (arr) => arr.map((s) => `<span>${s}</span>`).join("");

    root.innerHTML = head
      + `<nav class="jb-path" aria-label="অধ্যায়ের ধাপ">${steps.map((s, i) => `<a href="#s${i}">${s}</a>`).join("")}<a href="#story">📖 গল্প</a><a href="#games">🎮 খেলা</a><a href="#more">✍️ আরও অনুশীলন</a></nav>`
      + `<section class="jb-sec jb-outcomes"><h2>এই অধ্যায় শেষে আমি পারব</h2><ol>${OUTCOMES.map((o) => `<li>${esc(o)}</li>`).join("")}</ol>`
      + `<p class="jb-meta"><span>⏱ মোট ৬ দিন, রোজ ২০–২৫ মিনিট</span><span>📌 আগে জানা দরকার: যোগ, বিয়োগ, গুণ, ভাগ (অধ্যায় ২–৪)</span><span>📒 খাতা-পেনসিল সাথে রাখো</span></p></section>`

      + `<section class="jb-sec" id="s0"><h2>আগে যাচাই করি</h2><p class="jb-note">চার প্রক্রিয়া আর ছোট-বড়ো তুলনা মনে আছে তো?</p>`
      + WARMUP.map((w, i) => mcq(w[0], w[1], "w" + i, w[2])).join("") + `<p class="jb-result" data-warm hidden></p></section>`

      /* পাঠ ১ */
      + `<section class="jb-sec jb-lesson" id="s1"><p class="jb-step">পাঠ ১</p><h2>গাণিতিক প্রতীক: পাঁচটি দল</h2>`
      + think("হাটে শুভর মা বললেন, “দুই হালি ডিম থেকে তিনটা রেখে বাকিগুলো বিক্রি করো।” এটা খাতায় লিখতে কী কী চিহ্ন লাগবে?", "সংখ্যা (৮, ৩), একটি কাজের চিহ্ন (−), আর উত্তর বোঝাতে ‘=’। লিখলে: <b>৮ − ৩ = ৫</b>। কথার চেয়ে প্রতীকে লেখা ছোট, পরিষ্কার আর সবাই একইভাবে বোঝে।")
      + `<p>গণিতে কথার বদলে যেসব চিহ্ন ব্যবহার করি, সেগুলো <b>গাণিতিক প্রতীক</b>। এদের পাঁচটি দলে ভাগ করা যায়:</p>`
      + `<div class="jb-symgrid">`
      + `<div><h3>১. সংখ্যা প্রতীক</h3><p class="jb-syms">${symRow(["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"])}</p><p>এই দশটি অঙ্ক দিয়েই সব সংখ্যা লেখা হয়।</p></div>`
      + `<div><h3>২. প্রক্রিয়া প্রতীক</h3><p class="jb-syms">${symRow(["+", "−", "×", "÷"])}</p><p>কী কাজ করব তা বলে: যোগ, বিয়োগ, গুণ, ভাগ।</p></div>`
      + `<div><h3>৩. সম্পর্ক প্রতীক</h3><p class="jb-syms">${symRow(["=", "≠", ">", "<", "≯", "≮"])}</p><p>দুই পাশের রাশির মধ্যে সম্পর্ক বলে।</p></div>`
      + `<div><h3>৪. বন্ধনী প্রতীক</h3><p class="jb-syms">${symRow(["( )", "{ }", "[ ]"])}</p><p>প্রথম, দ্বিতীয় ও তৃতীয় বন্ধনী — “এই কাজটি আগে করো”।</p></div>`
      + `<div><h3>৫. অজানা প্রতীক</h3><p class="jb-syms">${symRow(["☐", "○", "ক"])}</p><p>যে সংখ্যাটি এখনো জানি না, তার জায়গায় বসে।</p></div></div>`
      + `<h3>সম্পর্ক প্রতীকের নাম মুখস্থ করি</h3><div class="jb-table" role="table">${REL.map(([s, nm]) => `<div role="row"><b role="cell" class="jb-relcell">${s}</b><span role="cell">${nm}</span><span role="cell">${{ "=": "৫ + ৩ = ৮", "≠": "৫ + ৩ ≠ ৯", ">": "১২ > ৯", "<": "৭ < ১০", "≯": "৬ ≯ ৮ (আবার ৬ ≯ ৬ও সঠিক)", "≮": "৯ ≮ ৪ (আবার ৯ ≮ ৯ও সঠিক)" }[s]}</span></div>`).join("")}</div>`
      + `<div class="jb-example"><h3>মনে রাখার কৌশল 🐊</h3><p>&gt; আর &lt; চিহ্নের <b>খোলা মুখ সবসময় বড়ো সংখ্যার দিকে</b> — যেন ক্ষুধার্ত কুমির বড়ো খাবারটা খেতে চায়। আর কোনো সম্পর্ক প্রতীকের ওপর দিয়ে <b>আড়াআড়ি দাগ</b> মানে “না”: = থেকে ≠ (সমান <b>নয়</b>), &gt; থেকে ≯ (বৃহত্তর <b>নয়</b>)।</p></div>`
      + mcq("‘÷’ কোন দলের প্রতীক?", ["প্রক্রিয়া প্রতীক", "সম্পর্ক প্রতীক", "বন্ধনী প্রতীক", "অজানা প্রতীক"], "l1a", "÷ একটি কাজ (ভাগ) বোঝায়, তাই প্রক্রিয়া প্রতীক।")
      + mcq("‘৮ ≯ ১১’ পড়লে কী বলব?", ["আট এগারোর চেয়ে বৃহত্তর নয়", "আট এগারোর চেয়ে ক্ষুদ্রতর নয়", "আট এগারোর সমান", "আট এগারোর চেয়ে বৃহত্তর"], "l1b", "≯ = বৃহত্তর নয়। ৮ ছোট, তাই বড়ো নয় — বাক্যটি সঠিক।")
      + `</section>`

      /* পাঠ ২ */
      + `<section class="jb-sec jb-lesson" id="s2"><p class="jb-step">পাঠ ২</p><h2>সংখ্যারাশি: কথা থেকে প্রতীকে</h2>`
      + think("তানহার কাছে ৪২ টাকা। ১২ টাকা নিজের জন্য রেখে বাকিটা ৬ বন্ধুকে সমান ভাগ করে দিল। পুরো হিসাবটা এক লাইনে কীভাবে লিখবে?", "আগে বাকি টাকা: ৪২ − ১২। সেটিকে ৬ দিয়ে ভাগ — কিন্তু বিয়োগটা আগে চাই, তাই বন্ধনীতে রাখি: <b>(৪২ − ১২) ÷ ৬</b>। এটাই একটি <b>সংখ্যারাশি</b>। হিসাব: ৩০ ÷ ৬ = ৫ টাকা করে।")
      + `<p><b>সংখ্যা, প্রক্রিয়া প্রতীক আর বন্ধনী</b> দিয়ে তৈরি হিসাবকে বলে <b>সংখ্যারাশি</b>। যেমন: ৭ + ৫, ৩৬ ÷ ৪, (৪২ − ১২) ÷ ৬। সংখ্যারাশিতে কোনো সম্পর্ক প্রতীক (= , > …) থাকে না।</p>`
      + `<div class="jb-table" role="table"><div role="row"><b role="cell">কথায়</b><span role="cell">প্রতীকে</span><span role="cell">খেয়াল রাখো</span></div>`
      + `<div role="row"><b role="cell">তেষট্টি ভাগ নয়</b><span role="cell">৬৩ ÷ ৯</span><span role="cell">যাকে ভাগ করি সে আগে</span></div>`
      + `<div role="row"><b role="cell">পঞ্চাশ থেকে পনেরো বিয়োগ</b><span role="cell">৫০ − ১৫</span><span role="cell">“যা থেকে” সে আগে</span></div>`
      + `<div role="row"><b role="cell">আট গুণ আট যোগ নয়</b><span role="cell">৮ × ৮ + ৯</span><span role="cell">গুণ আগে হয় বলে বন্ধনী লাগে না</span></div>`
      + `<div role="row"><b role="cell">দশ ও ছয়ের যোগফলকে চার দিয়ে গুণ</b><span role="cell">(১০ + ৬) × ৪</span><span role="cell">“যোগফলকে” — তাই যোগ বন্ধনীতে</span></div></div>`
      + `<h3>খেলা: কথা শুনে প্রতীক সাজাও</h3><p class="jb-note">টাইলগুলো ঠিক ক্রমে চাপো।</p><div class="jb-board" data-tiles></div>`
      + mcq("‘(২৪ + ১৬) ÷ ৮’ কথায় কোনটি?", ["চব্বিশ ও ষোলোর যোগফলকে আট দিয়ে ভাগ", "চব্বিশের সাথে ষোলোকে আট দিয়ে ভাগ করে যোগ", "আটকে চব্বিশ ও ষোলো দিয়ে ভাগ", "চব্বিশ গুণ ষোলো ভাগ আট"], "l2a", "বন্ধনীর ভেতরের যোগফল (৪০) পুরোটা ৮ দিয়ে ভাগ হচ্ছে।")
      + `<h3>নিজে করো: কথার রাশির মান</h3><div data-qa2></div></section>`

      /* পাঠ ৩ */
      + `<section class="jb-sec jb-lesson" id="s3"><p class="jb-step">পাঠ ৩</p><h2>দুটি রাশির তুলনা: গাণিতিক বাক্য</h2>`
      + think("শুভ বলল (৪৮ − ৮) ÷ ৪ বড়ো, তানহা বলল ৪৮ − (৮ ÷ ৪) বড়ো। কে ঠিক?", "প্রথমটি: ৪০ ÷ ৪ = <b>১০</b>। দ্বিতীয়টি: ৪৮ − ২ = <b>৪৬</b>। তাই (৪৮ − ৮) ÷ ৪ <b>&lt;</b> ৪৮ − (৮ ÷ ৪)। তানহা ঠিক! একই সংখ্যা, শুধু বন্ধনীর জায়গা আলাদা — উত্তর পুরো বদলে গেল।")
      + `<p>দুটি রাশির মাঝে <b>সম্পর্ক প্রতীক</b> বসালে তৈরি হয় <b>গাণিতিক বাক্য</b>। = চিহ্নের বাঁয়ের অংশ <b>বামপক্ষ</b>, ডানের অংশ <b>ডানপক্ষ</b>।</p>`
      + `<div class="jb-terms"><span><b>বামপক্ষ</b> ৬ + ২</span><span>=</span><span><b>ডানপক্ষ</b> ৮</span></div>`
      + `<ol class="jb-rules"><li>প্রথমে <b>বামপক্ষ</b> আলাদা করে হিসাব করো।</li><li>তারপর <b>ডানপক্ষ</b> আলাদা করে হিসাব করো।</li><li>দুটি মান মিলিয়ে প্রতীক বসাও। মনে রেখো, একটি বাক্যে <b>একাধিক প্রতীক</b> সঠিক হতে পারে: বামপক্ষ ছোট হলে &lt;, ≠ আর ≯ — তিনটিই সঠিক।</li></ol>`
      + `<div class="jb-table" role="table"><div role="row"><b role="cell">বামপক্ষ ও ডানপক্ষ</b><span role="cell">যেসব প্রতীক সঠিক</span><span role="cell">যেসব ভুল</span></div><div role="row"><b role="cell">দুটি সমান</b><span role="cell">=  ≯  ≮</span><span role="cell">≠  >  <</span></div><div role="row"><b role="cell">বামপক্ষ ছোট</b><span role="cell"><  ≠  ≯</span><span role="cell">=  >  ≮</span></div><div role="row"><b role="cell">বামপক্ষ বড়ো</b><span role="cell">>  ≠  ≮</span><span role="cell">=  <  ≯</span></div></div>`
      + `<div class="jb-example"><h3>কথায় গাণিতিক বাক্য</h3><p>৬ + ২ = ৮ → “৬ ও ২-এর যোগফল ৮-এর সমান।”<br>৩ &lt; ৯ → “৩, ৯-এর চেয়ে ক্ষুদ্রতর।”<br>১০ ÷ ৫ ≠ ৩ → “১০-কে ৫ দিয়ে ভাগ করলে যা হয় তা ৩-এর সমান নয়।”</p></div>`
      + `<h3>খেলা: খালি ঘরে প্রতীক বসাও</h3><div class="jb-board" data-cmp></div>`
      + `</section>`

      /* পাঠ ৪ */
      + `<section class="jb-sec jb-lesson" id="s4"><p class="jb-step">পাঠ ৪</p><h2>কোন কাজ আগে? বন্ধনী, গুণ-ভাগ, যোগ-বিয়োগ</h2>`
      + think("৭ + ৩ × ৬ — শুভ পেল ৬০, তানহা পেল ২৫। কোনটি ঠিক?", "শুভ আগে যোগ করেছে: ১০ × ৬ = ৬০ — ভুল। তানহা আগে গুণ করেছে: ৩ × ৬ = ১৮, তারপর ৭ + ১৮ = <b>২৫</b> — ঠিক। সবাই যেন একই উত্তর পায়, তাই গণিতে কাজের একটি নির্দিষ্ট <b>ক্রম</b> আছে।")
      + `<div class="jb-order4"><div><b>১</b><span>বন্ধনী</span><small>আগে ( ), তারপর { }, তারপর [ ]</small></div><div><b>২</b><span>গুণ ও ভাগ</span><small>বাঁ থেকে ডানে যেটি আগে আসে</small></div><div><b>৩</b><span>যোগ ও বিয়োগ</span><small>বাঁ থেকে ডানে যেটি আগে আসে</small></div></div>`
      + `<ol class="jb-rules"><li>বাক্যে <b>বন্ধনী</b> থাকলে প্রথমে সবচেয়ে ভেতরের বন্ধনীর কাজ — আগে ( ), তারপর { }।</li><li>বন্ধনী না থাকলে, বা বন্ধনীর ভেতরেও, <b>গুণ ও ভাগ আগে</b>, যোগ ও বিয়োগ পরে।</li><li>শুধু গুণ-ভাগ (বা শুধু যোগ-বিয়োগ) থাকলে <b>বাঁ থেকে ডানে</b>: ৭২ ÷ ৮ × ৩ = ৯ × ৩ = ২৭।</li><li>‘সুতরাং’ বা ‘অতএব’ বোঝাতে <b>∴</b> প্রতীক লিখি।</li></ol>`
      + `<div class="jb-two"><div><h3>৭ + ৩ × ৬</h3><p>= ৭ + ১৮<br>= <b>২৫</b></p></div><div><h3>(৭ + ৩) × ৬</h3><p>= ১০ × ৬<br>= <b>৬০</b></p></div></div>`
      + `<p class="jb-note">∴ ৭ + ৩ × ৬ <b>&lt;</b> (৭ + ৩) × ৬ — বন্ধনীই উত্তর বদলে দেয়।</p>`
      + `<h3>ধাপের বোর্ড</h3><p class="jb-note">প্রতি ধাপে একটি কাজ হবে, হলুদ দাগে নতুন মানটি দেখাবে। খাতায় আগে নিজে করো, তারপর মেলাও। নিজের রাশিও লিখে দেখতে পারো।</p><div class="jb-board" data-ev></div>`
      + mcq("৫০ − ২০ ÷ ৫ × ২ = ?", ["৪২", "১২", "৪৮", "৬"], "l4a", "আগে ভাগ ও গুণ বাঁ থেকে: ২০ ÷ ৫ = ৪, ৪ × ২ = ৮; তারপর ৫০ − ৮ = ৪২।")
      + mcq("{৬০ − (৪ × ৫)} ÷ ৮ = ?", ["৫", "৭", "২৮", "১০"], "l4b", "প্রথম বন্ধনী: ৪ × ৫ = ২০; দ্বিতীয় বন্ধনী: ৬০ − ২০ = ৪০; ৪০ ÷ ৮ = ৫।")
      + `<h3>নিজে করো</h3><div data-qa4></div></section>`

      /* পাঠ ৫ */
      + `<section class="jb-sec jb-lesson" id="s5"><p class="jb-step">পাঠ ৫</p><h2>বাক্য সত্য না মিথ্যা? আর অজানা সংখ্যা ☐</h2>`
      + think("‘২৭ ÷ ৪ = ৬’ — বাক্যটি কি সঠিক?", "২৭ ÷ ৪ = ৬, ভাগশেষ ৩। পুরো মান ৬ নয় (৪ × ৬ = ২৪ ≠ ২৭)। তাই বাক্যটি <b>ভুল</b>। গাণিতিক বাক্য সঠিক বা ভুল — দুটোই হতে পারে।")
      + `<h3>খেলা: সত্য না মিথ্যা</h3><div class="jb-board" data-tf></div>`
      + `<h3>☐ থাকলে কী হয়?</h3>`
      + `<p>‘☐ + ৮ = ২১’ বাক্যটি এখনই সঠিক বা ভুল বলা যায় না — নির্ভর করে ☐-এ কোন সংখ্যা বসাই তার ওপর। ☐-এ ১৩ বসালে সঠিক (১৩ + ৮ = ২১), ১২ বসালে ভুল।</p>`
      + `<div class="jb-two"><div><h3>উপায় ১: একটি একটি করে বসিয়ে দেখা</h3><p>☐ + ৮ = ১৮<br>৮ + ৮ = ১৬ ✗<br>৯ + ৮ = ১৭ ✗<br><b>১০ + ৮ = ১৮ ✓</b></p></div><div><h3>উপায় ২: উল্টো কাজ (দ্রুত)</h3><p>যোগের উল্টো বিয়োগ: ☐ = ১৮ − ৮ = <b>১০</b>।<br>গুণের উল্টো ভাগ: ☐ × ১৫ = ২৭০ → ☐ = ২৭০ ÷ ১৫ = <b>১৮</b>।</p></div></div>`
      + `<div class="jb-table" role="table"><div role="row"><b role="cell">বাক্য</b><span role="cell">☐ বের করার উপায়</span><span role="cell">যাচাই</span></div><div role="row"><b role="cell">☐ + ১২ = ১৮০</b><span role="cell">☐ = ১৮০ − ১২ = ১৬৮</span><span role="cell">১৬৮ + ১২ = ১৮০ ✓</span></div><div role="row"><b role="cell">☐ − ২৫ = ৪০</b><span role="cell">☐ = ৪০ + ২৫ = ৬৫</span><span role="cell">৬৫ − ২৫ = ৪০ ✓</span></div><div role="row"><b role="cell">৫০ − ☐ = ৩৫</b><span role="cell">☐ = ৫০ − ৩৫ = ১৫</span><span role="cell">৫০ − ১৫ = ৩৫ ✓</span></div><div role="row"><b role="cell">☐ ÷ ৬ = ৯</b><span role="cell">☐ = ৯ × ৬ = ৫৪</span><span role="cell">৫৪ ÷ ৬ = ৯ ✓</span></div><div role="row"><b role="cell">৭২ ÷ ☐ = ৮</b><span role="cell">☐ = ৭২ ÷ ৮ = ৯</span><span role="cell">৭২ ÷ ৯ = ৮ ✓</span></div></div>`
      + `<div class="jb-example"><h3>কথা থেকে ☐-এর বাক্য</h3><p>“শফিকের কাছে কিছু বই আছে, বীনার কাছে ৮টি। দুজনের মোট ১৮টি।” শফিকের বই = ☐ ধরলে বাক্য: <b>☐ + ৮ = ১৮</b>, ∴ ☐ = ১৮ − ৮ = ১০টি।</p></div>`
      + `<h3>নিজে করো: ☐ খুঁজে বের করো</h3><div data-qa5></div></section>`

      /* পাঠ ৬ */
      + `<section class="jb-sec jb-lesson" id="s6"><p class="jb-step">পাঠ ৬</p><h2>হিসাবের ধারাবাহিকতা: কথার অঙ্ক এক বাক্যে</h2>`
      + think("১০ টাকা দামের ১২টি সিঙাড়া কিনে ২০০ টাকা দিলে কত ফেরত পাবে? দুই ধাপে না লিখে এক বাক্যে লেখো।", "দাম ১০ × ১২, ফেরত ২০০ থেকে সেটি বাদ: <b>২০০ − ১০ × ১২</b> = ২০০ − ১২০ = <b>৮০ টাকা</b>। গুণ আগে হয় বলে এখানে বন্ধনী না দিলেও চলে; চাইলে ২০০ − (১০ × ১২) লিখতে পারো — উত্তর একই।")
      + `<ol class="jb-rules"><li>প্রশ্নটি পড়ে বোঝো: <b>শেষে কী চাওয়া হয়েছে</b>?</li><li>কোন কাজটি <b>আগে</b> লাগবে, কোনটি <b>পরে</b> — ধাপগুলো ঠিক করো।</li><li>আগে যে কাজ, দরকার হলে সেটি <b>বন্ধনীতে</b> রেখে পুরো হিসাব একটি বাক্যে লেখো।</li><li>ধাপে ধাপে সমাধান করো, শেষে <b>একক</b> (টাকা, সেমি, টি) লিখতে ভুলো না।</li></ol>`
      + `<div class="jb-example"><h3>উদাহরণ: কয়েক ধাপ, এক বাক্য</h3><p>একটি তরমুজ ৩৭৫ টাকা, একটি পেঁপে ১৫০ টাকা। ২টি তরমুজ ও ৩টি পেঁপের দাম?</p>${stepsHtml("{(375 × 2) + (150 × 3)}")}<p>∴ মোট দাম <b>১,২০০ টাকা</b>।</p></div>`
      + `<div class="jb-example"><h3>উদাহরণ: দুই উপায়ে</h3><p>মামুন সাহেবের বেতন ৩০,০০০ টাকা; বাড়িভাড়া ১৫,০০০ ও অন্যান্য খরচ ১৪,৫০০ টাকা। ৭ মাসে কত জমবে?</p><p><b>ধাপে ধাপে:</b> খরচ ১৫,০০০ + ১৪,৫০০ = ২৯,৫০০; এক মাসে জমা ৩০,০০০ − ২৯,৫০০ = ৫০০; ৭ মাসে ৫০০ × ৭ = ৩,৫০০ টাকা।</p><p><b>এক বাক্যে:</b></p>${stepsHtml("{30000 − (15000 + 14500)} × 7")}</div>`
      + mcq("‘প্রতিটি কলম ১৫ টাকা; ৬টি কলম কিনে ১০০ টাকা দিলে কত ফেরত?’ — সঠিক বাক্য কোনটি?", ["১০০ − ১৫ × ৬", "(১০০ − ১৫) × ৬", "১০০ − ১৫ + ৬", "১০০ ÷ ১৫ × ৬"], "l6a", "দাম ১৫ × ৬ = ৯০; ফেরত ১০০ − ৯০ = ১০ টাকা। গুণ আগে হয়, তাই ১০০ − ১৫ × ৬ ঠিক।")
      + `<h3>কথার অঙ্ক সমাধান করো</h3><p class="jb-note">প্রতিটির সমাধানে গাণিতিক বাক্যটি আর ধাপগুলো দেখাবে।</p><div data-qa6></div>`
      + `<div class="jb-example"><h3>উল্টো কাজ: বাক্য থেকে গল্প ✍️</h3><p>বাক্য: <b>(৩৬ − ১৮) ÷ ৩ + ৬</b><br>একটি গল্প: <i>“নাদিয়ার কাছে ৩৬টি মার্বেল ছিল। খেলায় ১৮টি হারাল। বাকিগুলো ৩ বোনের মধ্যে সমান ভাগ করল। পরে বড়ো বোন প্রত্যেককে আরও ৬টি দিল। প্রত্যেকে কয়টি পেল?”</i> (উত্তর: ১২টি)।<br>এবার তুমি নিজে <b>{৯০ − (৫ × ৮)} ÷ ১০</b> বাক্যের একটি গল্প বানাও আর সমাধান করো (উত্তর ৫)।</p></div>`
      + `</section>`

      + `<section class="jb-sec jb-story" id="story"><p class="jb-step">গল্প</p><h2>📖 হাটের দিনের হিসাব</h2><p class="jb-note">শুক্রবার গ্রামের হাট। তানহা আর শুভ বাবার দোকানে হিসাব রাখবে — কিন্তু প্রতিটি হিসাব লিখতে হবে গাণিতিক বাক্যে! প্রতিটি পাতার প্রশ্নের উত্তর দাও।</p><div data-story></div></section>`
      + `<section class="jb-sec jb-arena" id="games"><p class="jb-step">খেলার মাঠ</p><h2>🎮 খেলতে খেলতে অনুশীলন</h2><div data-arena></div></section>`
      + `<section class="jb-sec jb-mistakes"><h2>যে ভুলগুলো সাবধানে এড়াব</h2><div class="jb-mgrid">${MISTAKES.map(([t, d]) => `<div><h3>⚠️ ${esc(t)}</h3><p>${esc(d)}</p></div>`).join("")}</div></section>`
      + `<section class="jb-sec jb-game" id="s7"><h2>চূড়ান্ত যাচাই: ${bn(FINAL.length)}টি প্রশ্ন</h2><p class="jb-note">সহজ → মাঝারি → চ্যালেঞ্জ। প্রতিটির পর ব্যাখ্যা দেখাবে। খাতায় হিসাব করে তারপর উত্তর বাছো।</p><div data-final></div></section>`
      + `<section class="jb-sec jb-more" id="more"><p class="jb-step">আরও অনুশীলন</p><h2>✍️ খাতায় করার পাতা</h2><p class="jb-note">স্তর বেছে নাও। প্রতিবার নতুন ১০টি অঙ্ক আসবে; খাতায় করে তারপর “উত্তর দেখাও” চাপো। প্রিন্টও করা যায়।</p><div data-sheet></div></section>`
      + `<section class="jb-sec"><h2>আমি পারি ✓</h2><p class="jb-note">নিজে যাচাই করে টিক দাও।</p><div class="jb-can">${CAN.map((c, i) => `<label><input type="checkbox" data-can-i="${i}"> ${esc(c)}</label>`).join("")}</div></section>`
      + `<section class="jb-sec jb-home"><h2>অভিভাবক ও শিক্ষকের জন্য: ৬ দিনের পরিকল্পনা</h2>
        <div class="jb-table" role="table">${PLAN.map(([d, a, h]) => `<div role="row"><b role="cell">${d}</b><span role="cell">${esc(a)}</span><span role="cell">🏠 ${esc(h)}</span></div>`).join("")}</div>
        <h3>শ্রেণিকক্ষে পড়ানোর ধাপ</h3><ol class="jb-rules"><li><b>প্রতীক কার্ড:</b> ১৮টি কার্ডে প্রতীক লিখে দলে দলে সাজাতে দিন — সংখ্যা, প্রক্রিয়া, সম্পর্ক, বন্ধনী, অজানা।</li><li><b>দুই উত্তরের বিতর্ক:</b> ৭ + ৩ × ৬ বোর্ডে লিখে দুজনকে দুই উত্তর (৬০ ও ২৫) নিয়ে যুক্তি দিতে বলুন; তারপর কাজের ক্রমের নিয়ম আনুন — কেন নিয়ম দরকার, শিশু নিজেই বুঝবে।</li><li><b>বামপক্ষ-ডানপক্ষ বাক্স:</b> খাতায় দুটি বাক্স এঁকে দুই পক্ষ আলাদা হিসাব করার অভ্যাস করান — ≯ ও ≮ নিয়ে বিভ্রান্তি কমে।</li><li><b>গাণিতিক বাক্য তৈরির খেলা:</b> দুই দলকে ৬টি সংখ্যা-কার্ড আর ৪টি প্রক্রিয়া-কার্ড দিন; অন্তত ৩টি প্রক্রিয়া চিহ্ন দিয়ে যে দল সবচেয়ে বড়ো মানের বাক্য বানাবে, সে জিতবে।</li><li><b>গল্প বানানো:</b> একটি বাক্য দিয়ে প্রত্যেককে নিজের গল্প লিখতে দিন — বোঝাপড়ার সবচেয়ে ভালো পরীক্ষা।</li></ol>
        <p>বাড়িতে: বাজার থেকে ফিরে “কত দিলে, কত ফেরত পেলে” — পুরো হিসাবটা শিশুকে একটি গাণিতিক বাক্যে লিখতে বলুন।</p></section>`
      + foot;

    J.wire(root, ctx, { warmOut: "[data-warm]", warmAll: "চমৎকার! এবার পাঠ ১।", warmSome: "গুণ-ভাগের নামতা আর ছোট-বড়ো তুলনা একবার ঝালিয়ে নাও, তারপর পাঠ ১।" });

    if (window.JBX) window.JBX.tiles(root.querySelector("[data-tiles]"), { ctx, items: TILES, lang: "bn" });
    cmpBoard(root.querySelector("[data-cmp]"), ctx, () => { const a = genExpr(1, 300); let b; if (Math.random() < 0.3) b = { s: String(a.v), v: a.v }; else if (Math.random() < 0.5) { const d = rnd(-12, 12) || 3; b = { s: String(Math.max(1, a.v + d)) }; } else b = genExpr(1, 300); return [a.s, b.s]; });
    evBoard(root.querySelector("[data-ev]"), ctx, () => genExpr(Math.random() < 0.5 ? 1 : 2).s, { own: true });
    tfBoard(root.querySelector("[data-tf]"), ctx, () => { const a = genExpr(1, 300); const rel = pick(["=", "=", "≠", ">", "<", "≯", "≮"]); const d = pick([0, 0, rnd(1, 9), -rnd(1, 9)]); return [a.s, rel, String(Math.max(1, a.v + d))]; });

    J.answerBox(root.querySelector("[data-qa2]"), ctx, () => {
      const t = rnd(0, 3); let words, s;
      if (t === 0) { const b = rnd(3, 9), q = rnd(3, 11); words = `${W[b * q]} ভাগ ${W[b]}`; s = `${b * q} ÷ ${b}`; }
      else if (t === 1) { const a = rnd(3, 9), b = rnd(3, 9), c = rnd(2, 19); words = `${W[a]} গুণ ${W[b]} যোগ ${W[c]}`; s = `${a} × ${b} + ${c}`; }
      else if (t === 2) { const c = rnd(3, 9), q = rnd(2, 9), b = rnd(2, 20), a = c * q + b; words = `${W[a]} থেকে ${W[b]} বিয়োগ করে বিয়োগফলকে ${W[c]} দিয়ে ভাগ`; s = `(${a} − ${b}) ÷ ${c}`; }
      else { const c = rnd(3, 6), q = rnd(2, 9), a = rnd(c * q + 1, 99); words = `${W[c * q]}-কে ${W[c]} দিয়ে ভাগ করে ভাগফল ${W[a]} থেকে বিয়োগ`; s = `${a} − ${c * q} ÷ ${c}`; }
      return { q: `<p class="jb-qa-story">“${words}”</p><p class="jb-note">প্রতীকে লিখে মান বের করো। শুধু মানটি লেখো।</p>`, a: tryVal(s), steps: `প্রতীকে: <b>${nice(s)}</b>${stepsHtml(s)}` };
    });
    J.answerBox(root.querySelector("[data-qa4]"), ctx, () => { const e = genExpr(Math.random() < 0.45 ? 1 : 2); return { q: `<p class="jb-qa-big">${nice(e.s)} = ?</p>`, a: e.v, steps: stepsHtml(e.s) }; });
    J.answerBox(root.querySelector("[data-qa5]"), ctx, () => {
      const t = rnd(0, 5), x = rnd(4, 95), b = rnd(3, 40), m = rnd(3, 15);
      const T = [
        [`☐ + ${cb(b)} = ${cb(x + b)}`, x, `যোগের উল্টো বিয়োগ: ☐ = ${cb(x + b)} − ${bn(b)} = ${cb(x)}। যাচাই ${cb(x)} + ${bn(b)} = ${cb(x + b)} ✓`],
        [`${cb(x + b)} − ☐ = ${cb(x)}`, b, `যা থেকে বিয়োগ (${cb(x + b)}) থেকে ফলাফল (${cb(x)}) বিয়োগ: ☐ = ${cb(x + b)} − ${cb(x)} = ${bn(b)}। যাচাই ✓`],
        [`☐ − ${bn(b)} = ${cb(x)}`, x + b, `বিয়োগের উল্টো যোগ: ☐ = ${cb(x)} + ${bn(b)} = ${cb(x + b)}।`],
        [`☐ × ${bn(m)} = ${cb(x * m)}`, x, `গুণের উল্টো ভাগ: ☐ = ${cb(x * m)} ÷ ${bn(m)} = ${cb(x)}। যাচাই ${cb(x)} × ${bn(m)} = ${cb(x * m)} ✓`],
        [`☐ ÷ ${bn(m)} = ${cb(x)}`, x * m, `ভাগের উল্টো গুণ: ☐ = ${cb(x)} × ${bn(m)} = ${cb(x * m)}।`],
        [`${cb(x * m)} ÷ ☐ = ${bn(m)}`, x, `☐ = ${cb(x * m)} ÷ ${bn(m)} = ${cb(x)}। যাচাই ${cb(x * m)} ÷ ${cb(x)} = ${bn(m)} ✓`],
      ][t];
      return { q: `<p class="jb-qa-big">${T[0]}</p><p class="jb-note">☐-এ কোন সংখ্যা বসলে বাক্যটি সঠিক হবে?</p>`, a: T[1], steps: T[2] };
    });
    J.answerBox(root.querySelector("[data-qa6]"), ctx, () => { const w = makeWord(); return { q: `<p class="jb-qa-story">${w.q}</p>`, a: w.v, steps: `গাণিতিক বাক্য: <b>${nice(w.s)}</b>${stepsHtml(w.s)}` }; });

    J.sheet(root.querySelector("[data-sheet]"), ctx, (lv) => {
      if (lv === 1) { if (Math.random() < 0.35) { const x = rnd(4, 60), m = rnd(3, 9); return Math.random() < 0.5 ? { q: `☐ + ${bn(m * 3)} = ${bn(x + m * 3)} হলে ☐ = ?`, a: bn(x) } : { q: `☐ × ${bn(m)} = ${bn(x * m)} হলে ☐ = ?`, a: bn(x) }; } const e = genExpr(1, 500); return { q: `${nice(e.s)} = ☐`, a: cb(e.v) }; }
      if (lv === 2) { if (Math.random() < 0.4) { const a = genExpr(1, 300), b = genExpr(1, 300); const lv2 = a.v, rv = b.v; return { q: `${nice(a.s)}  ☐  ${nice(b.s)} — খালি ঘরে >, < বা = বসাও`, a: lv2 > rv ? ">" : lv2 < rv ? "<" : "=" }; } const e = genExpr(2); return { q: `${nice(e.s)} = ☐`, a: cb(e.v) }; }
      const w = makeWord(); return { q: `${w.q} (গাণিতিক বাক্যে লিখে সমাধান করো)`, a: `${nice(w.s)} = ${cb(w.v)}` };
    });

    J.finalTest(root.querySelector("[data-final]"), ctx, FINAL, 10);
    if (window.JBX) {
      window.JBX.story(root.querySelector("[data-story]"), { ctx, id: lessonId + "-story", pages: PLAY.story, endHtml: PLAY.storyEnd });
      window.JBX.arena(root.querySelector("[data-arena]"), PLAY.games(ctx, window.JBX));
    }
    J.can(root, ctx);
  }

  /* ---------- গল্প: হাটের দিনের হিসাব ---------- */
  const art = (board, sub = "") => `<svg viewBox="0 0 400 230" role="img" aria-label="হাটের ছবি, বোর্ডে লেখা: ${board}">
    <rect width="400" height="230" fill="#e8f6ef"/><path d="M0 140q100-20 200-4t200-6v100H0z" fill="#cfe7a6"/>
    ${stall(270, 90, "#e85d4a", fruit(25, 138, "#ff9f1c") + fruit(70, 138, "#7cb518"))}
    <g transform="translate(14 14)"><rect width="230" height="${sub ? 74 : 54}" rx="10" fill="#1f4e3d"/><rect x="5" y="5" width="220" height="${sub ? 64 : 44}" rx="7" fill="#2d6a4f"/>
      <text x="115" y="34" font-size="${board.length > 22 ? 14 : board.length > 16 ? 17 : 21}" font-weight="800" text-anchor="middle" fill="#fff" font-family="'Baloo Da 2',system-ui,sans-serif">${board}</text>
      ${sub ? `<text x="115" y="58" font-size="13" text-anchor="middle" fill="#ffe08a" font-family="'Hind Siliguri',system-ui,sans-serif">${sub}</text>` : ""}</g>
    ${kid(70, 140, "#f2a93b", "#2b2230", "#e85d8a")}${kid(110, 140, "#3b8fd9")}
  </svg>`;
  const STORY_RAW = [
    { title: "দোকান খোলা", art: art("+  −  ×  ÷  =  >  ( )  ☐", "কোনটি কোন দলের?"), text: "ভোরে বাবা দোকানের বোর্ডে কয়েকটি প্রতীক লিখে দিলেন। “বলো তো, এর মধ্যে <b>সম্পর্ক প্রতীক</b> কয়টি?” শুভ আঙুল দিয়ে গুনতে লাগল…", q: "বোর্ডের প্রতীকগুলোর মধ্যে সম্পর্ক প্রতীক কয়টি?", opts: ["২টি (= আর >)", "৪টি", "১টি", "৩টি"], why: "+ − × ÷ প্রক্রিয়া, ( ) বন্ধনী, ☐ অজানা। সম্পর্ক প্রতীক শুধু = আর >।" },
    { title: "প্রথম ক্রেতা", art: art("২০০ − ১৫ × ৮ = ?", "ফেরত কত?"), text: "প্রথম ক্রেতা <b>১৫ টাকা</b> দামের <b>৮টি</b> ডাব কিনে <b>২০০ টাকার</b> নোট দিলেন। শুভ খাতায় লিখল ২০০ − ১৫ × ৮। তানহা বলল, “কোন কাজ আগে, মনে আছে তো?”", q: "ক্রেতা কত টাকা ফেরত পাবেন?", opts: ["৮০ টাকা", "১,৪৮০ টাকা", "১৮৫ টাকা", "১২০ টাকা"], why: "গুণ আগে: ১৫ × ৮ = ১২০; তারপর ২০০ − ১২০ = ৮০ টাকা।" },
    { title: "দুই দোকানের দাম", art: art("(৪৮ − ৮) ÷ ৪  ☐  ১০", "কোন প্রতীক বসবে?"), text: "পাশের দোকানের চাচা ধাঁধা দিলেন: “৪৮টি আম থেকে ৮টি পচা ফেলে বাকিগুলো <b>৪টি</b> ঝুড়িতে সমান রাখলাম। প্রতি ঝুড়ির আম কি ১০টির চেয়ে বেশি?”", q: "খালি ঘরে কোন প্রতীক বসবে?", opts: ["=", ">", "<", "≠"], why: "বন্ধনী আগে: ৪৮ − ৮ = ৪০; ৪০ ÷ ৪ = ১০। দুই পক্ষ সমান, তাই ‘=’।" },
    { title: "কলা আর ডিম", art: art("{১৯৬ − (১৩ × ৪)} ÷ ১২", "১টি কলার দাম?"), text: "এক খালা বললেন, “এক ডজন কলা আর এক হালি ডিম নিলাম, দিলাম <b>১৯৬ টাকা</b>। ১টি ডিম <b>১৩ টাকা</b>। তাহলে ১টি কলা কত হলো?” তানহা এক বাক্যে লিখে ফেলল।", q: "১টি কলার দাম কত?", opts: ["১২ টাকা", "১৩ টাকা", "১৪৪ টাকা", "১৬ টাকা"], why: "( ) আগে: ১৩ × ৪ = ৫২; { } : ১৯৬ − ৫২ = ১৪৪; তারপর ১৪৪ ÷ ১২ = ১২ টাকা।" },
    { title: "হারানো সংখ্যা", art: art("☐ + ৩৫ = ১২০", "সকালে কত ছিল?"), text: "দুপুরে বাবা বললেন, “সকালে ক্যাশবাক্সে কিছু টাকা ছিল, ক্রেতাদের থেকে আরও <b>৩৫ টাকা</b> খুচরা এল, এখন আছে <b>১২০ টাকা</b>।” শুভ লিখল ☐ + ৩৫ = ১২০।", q: "সকালে ক্যাশবাক্সে কত টাকা ছিল?", opts: ["৮৫ টাকা", "১৫৫ টাকা", "৯৫ টাকা", "৭৫ টাকা"], why: "যোগের উল্টো বিয়োগ: ☐ = ১২০ − ৩৫ = ৮৫ টাকা। যাচাই ৮৫ + ৩৫ = ১২০ ✓" },
    { title: "শুভর ভুল", art: art("৭ + ৩ × ৬ = ৬০ ?", "শুভর খাতা"), text: "শুভ হিসাব করল: ৭টি লাউ আর ৩ ঝুড়িতে ৬টি করে কুমড়া — মোট সবজি ৭ + ৩ × ৬। খাতায় লিখল <b>৬০</b>। তানহা ভুরু কুঁচকাল।", q: "সঠিক উত্তর কত?", opts: ["২৫টি", "৬০টি", "১৬টি", "৪২টি"], why: "গুণ আগে: ৩ × ৬ = ১৮; ৭ + ১৮ = ২৫। শুভ আগে যোগ করেছিল — সেটাই ভুল।" },
    { title: "দিনের শেষ হিসাব", art: art("{(৩০ × ২৫) + ৫০} ÷ ৪", "৪ ভাইবোনে ভাগ"), text: "সন্ধ্যায় বাবা বললেন, “আজ <b>৩০টি</b> ডাব বিক্রি হয়েছে <b>২৫ টাকা</b> করে, আর বকশিশ পেয়েছি <b>৫০ টাকা</b>। এই টাকা তোমরা ৪ ভাইবোন সমান ভাগ করে নাও!”", q: "প্রত্যেকে কত টাকা পাবে?", opts: ["২০০ টাকা", "১৮৭ টাকা", "৮০০ টাকা", "২২৫ টাকা"], why: "( ) : ৩০ × ২৫ = ৭৫০; { } : ৭৫০ + ৫০ = ৮০০; ৮০০ ÷ ৪ = ২০০ টাকা।" },
  ];
  const STORY = STORY_RAW.map((p) => ({ title: p.title, art: p.art, text: p.text, q: [p.q, p.opts, p.why] }));

  function games(ctx, JBX) {
    return [
      { name: "প্রতীক চিনি দৌড়", icon: "🔣", desc: "৬০ সেকেন্ডে যত পারো: প্রতীকটি কোন দলের?", run: (box) => JBX.timed(box, { ctx, best: "best:c4m5-sym", intro: "সংখ্যা, প্রক্রিয়া, সম্পর্ক, বন্ধনী, নাকি অজানা?", make: () => {
        const [s, g] = pick(SYMS); const others = sh(["সংখ্যা", "প্রক্রিয়া", "সম্পর্ক", "বন্ধনী", "অজানা"].filter((x) => x !== g)).slice(0, 3);
        return { q: `<p class="jbt-num">${s}</p>`, opts: sh([g, ...others]).map((x) => x + " প্রতীক"), ans: g + " প্রতীক", why: `${s} — ${g} প্রতীক।` };
      } }) },
      { name: "চিহ্ন বসাও দৌড়", icon: "⚖️", desc: "৬০ সেকেন্ডে যত পারো: খালি ঘরে সঠিক সম্পর্ক প্রতীক।", run: (box) => JBX.timed(box, { ctx, best: "best:c4m5-rel", intro: "দুই পক্ষ মনে মনে হিসাব করো। চারটির মধ্যে ঠিক একটিই সঠিক।", make: () => {
        const a = rnd(2, 9), b = rnd(2, 9), L = `${a} × ${b}`, lv = a * b, d = pick([0, rnd(1, 6), -rnd(1, 6)]), rv = Math.max(1, lv + d), c = rnd(1, rv - 1 || 1), R = rv > 1 ? `${rv - c} + ${c}` : `${rv}`;
        const tr = REL.filter((x) => x[2](lv, rv)).map((x) => x[0]), fl = REL.filter((x) => !x[2](lv, rv)).map((x) => x[0]); const ans = pick(tr);
        return { q: `<p class="jbt-num">${nice(L)} ☐ ${nice(R)}</p>`, opts: sh([ans, ...fl]), ans, why: `বামপক্ষ ${bn(lv)}, ডানপক্ষ ${bn(rv)}। সঠিক প্রতীক: ${tr.join(" ")}।` };
      } }) },
      { name: "☐ খোঁজো", icon: "🔍", desc: "৬০ সেকেন্ডে যত পারো: অজানা সংখ্যাটি বের করো।", run: (box) => JBX.timed(box, { ctx, best: "best:c4m5-box", intro: "উল্টো কাজ করো: যোগের উল্টো বিয়োগ, গুণের উল্টো ভাগ।", make: () => {
        const x = rnd(2, 12), m = rnd(2, 9), t = rnd(0, 3);
        const [q, ans] = [[`☐ + ${bn(m)} = ${bn(x + m)}`, x], [`☐ × ${bn(m)} = ${bn(x * m)}`, x], [`${bn(x * m)} ÷ ☐ = ${bn(m)}`, x], [`☐ − ${bn(m)} = ${bn(x)}`, x + m]][t];
        const s = new Set([ans]); [ans + 1, ans - 1, ans + m, Math.abs(ans - m) || ans + 2].forEach((v) => { if (s.size < 4 && v > 0) s.add(v); }); let k = 2; while (s.size < 4) s.add(ans + k++);
        return { q: `<p class="jbt-num">${q}</p>`, opts: sh([...s]).map(bn), ans: bn(ans), why: `☐ = ${bn(ans)}।` };
      } }) },
    ];
  }

  window.JB_PLAY["c4-math-5"] = { story: STORY, games, storyEnd: "<p>হাট শেষে বাবা খুশি হয়ে বললেন, “আজ একটা হিসাবও ভুল হয়নি — কারণ সব লিখেছ গাণিতিক বাক্যে, আর কাজের ক্রম মেনেছ!” 🎉 গল্পের প্রতিটি বাক্য খাতায় ধাপে ধাপে করে দেখো।</p>" };
  window.JB_LESSONS["c4-math-5"] = { rich: true, render, hero: { scene: HERO, hello: "শুক্রবারের হাটে তানহা আর শুভ দোকানের হিসাব রাখবে — প্রতীক দিয়ে, গাণিতিক বাক্যে! চলো শিখি প্রতীকের পাঁচ দল, কাজের ক্রম, বন্ধনী আর ☐-এর রহস্য।" }, _test: { tokenize, solve, genExpr, makeWord, REL } };
})();

/* খুদে পাঠশালা · আমার বই — ৪র্থ শ্রেণি প্রাথমিক গণিত, অধ্যায় ২: যোগ ও বিয়োগ। থিম: “হাটের হিসাবখাতা”।
   অধ্যায়ের বিষয় ও ক্রম NCTB পাঠ্যবই (২০২৬) অনুসারে; ব্যাখ্যা, উদাহরণ, ছবি, গল্প, খেলা ও প্রশ্ন প্রশ্নপাঠের নিজস্ব। */
(() => {
  window.JB_LESSONS = window.JB_LESSONS || {};
  window.JB_PLAY = window.JB_PLAY || {};
  const C = () => window.JBC;
  const BN = "০১২৩৪৫৬৭৮৯";
  const bn = (n) => String(n).replace(/\d/g, (d) => BN[d]);
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const sh = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const cb = (n) => { const neg = n < 0; const s = String(Math.abs(n)); let out; if (s.length <= 3) out = s; else { const last = s.slice(-3); let r = s.slice(0, -3); const g = []; while (r.length > 2) { g.unshift(r.slice(-2)); r = r.slice(0, -2); } if (r) g.unshift(r); out = g.join(",") + "," + last; } return (neg ? "−" : "") + bn(out); };
  const randN = (len) => { let s = String(rnd(1, 9)); while (s.length < len) s += rnd(0, 9); return Number(s); };
  const PL = ["একক", "দশক", "শতক", "হাজার", "অযুত", "লক্ষ", "নিযুত"];
  const PLG = ["এককের", "দশকের", "শতকের", "হাজারের", "অযুতের", "লক্ষের", "নিযুতের"];

  /* ---------- দৃশ্য: হাটের দোকান আর হিসাবখাতা ---------- */
  const HERO = `<svg viewBox="0 0 560 300" role="img" aria-label="হাটের সবজির দোকান: নানুর পাশে মিতু আর রনি, সামনে খোলা হিসাবখাতায় যোগ-বিয়োগ">
    <rect width="560" height="300" fill="#fff4dc"/><circle cx="500" cy="52" r="26" fill="#ffc93c"/>
    <path d="M0 230h560v70H0z" fill="#d9b48a"/>
    <path d="M40 70h300l-20 40H60z" fill="#e8573a"/><path d="M60 110h20l10-40h-20zM120 110h20l10-40h-20zM180 110h20l10-40h-20zM240 110h20l10-40h-20zM300 110h20l10-40h-20z" fill="#fff" opacity=".85"/>
    <rect x="66" y="110" width="8" height="120" fill="#7a4b28"/><rect x="306" y="110" width="8" height="120" fill="#7a4b28"/>
    <rect x="50" y="176" width="280" height="40" rx="6" fill="#a8693a"/>
    <g><circle cx="88" cy="170" r="12" fill="#c9844a"/><circle cx="108" cy="168" r="12" fill="#b9763e"/><circle cx="98" cy="156" r="12" fill="#d49359"/>
      <ellipse cx="160" cy="168" rx="20" ry="9" fill="#5aa04b"/><ellipse cx="166" cy="158" rx="18" ry="8" fill="#6db35a"/>
      <circle cx="224" cy="166" r="13" fill="#e04b3a"/><circle cx="246" cy="168" r="13" fill="#e8613d"/><circle cx="235" cy="154" r="12" fill="#d63d2f"/>
      <path d="M282 172q14-28 28 0z" fill="#7e3fb2"/></g>
    <g transform="translate(400 112)"><rect x="-16" y="36" width="34" height="60" rx="12" fill="#2f7d5b"/><circle cy="18" r="20" fill="#b07a52"/><path d="M-20 12c0-18 10-26 20-26s20 8 20 26c-5-8-10-11-20-11s-15 3-20 11z" fill="#eee"/><rect x="-12" y="96" width="9" height="26" rx="4" fill="#4a3b30"/><rect x="5" y="96" width="9" height="26" rx="4" fill="#4a3b30"/></g>
    <g transform="translate(460 150)"><rect x="-12" y="24" width="24" height="36" rx="9" fill="#f2a93b"/><circle cy="10" r="15" fill="#c98b5e"/><path d="M-16 8c-1-16 9-22 16-22s18 6 16 22c-4-7-8-10-16-10s-12 3-16 10z" fill="#2b2230"/><rect x="-9" y="58" width="7" height="20" rx="3" fill="#3a3f58"/><rect x="2" y="58" width="7" height="20" rx="3" fill="#3a3f58"/></g>
    <g transform="translate(510 150)"><rect x="-12" y="24" width="24" height="36" rx="9" fill="#3b8fd9"/><circle cy="10" r="15" fill="#c98b5e"/><path d="M-15 6c0-14 8-20 15-20s16 6 15 20c-4-6-8-8-15-8s-11 2-15 8z" fill="#2b2230"/><rect x="-9" y="58" width="7" height="20" rx="3" fill="#3a3f58"/><rect x="2" y="58" width="7" height="20" rx="3" fill="#3a3f58"/></g>
    <g transform="translate(40 14) rotate(-2)"><rect width="250" height="48" rx="6" fill="#fffdf6" stroke="#c0392b" stroke-width="2"/><path d="M24 0v48" stroke="#e57373" stroke-width="2"/>
      <text x="138" y="32" font-size="21" font-weight="800" text-anchor="middle" fill="#7a2e0e" font-family="'Baloo Da 2',system-ui,sans-serif">৩৪,৫৭৮ + ২৮,৯৬৫ = ?</text></g>
    <g transform="translate(372 236) rotate(3)"><rect width="150" height="54" rx="5" fill="#fffdf6" stroke="#2f7d5b" stroke-width="2"/><path d="M0 18h150M0 36h150" stroke="#cfe0f0"/><path d="M18 0v54" stroke="#e57373"/>
      <text x="84" y="34" font-size="17" font-weight="800" text-anchor="middle" fill="#2f7d5b" font-family="'Baloo Da 2',system-ui,sans-serif">মোট = ?</text></g>
  </svg>`;

  /* ---------- কলামে যোগ-বিয়োগের ধাপ ---------- */
  function work(nums, op) {
    const digs = (n) => String(n).split("").reverse().map(Number);
    if (op === "+") {
      const total = nums.reduce((a, b) => a + b, 0), L = String(total).length;
      const rows = nums.map(digs); const res = digs(total); const carry = new Array(L + 1).fill(0); const say = [];
      for (let i = 0; i < L; i++) {
        const terms = rows.map((r) => r[i]).filter((d) => d !== undefined);
        const s = terms.reduce((a, b) => a + b, 0) + carry[i]; carry[i + 1] = Math.floor(s / 10);
        if (!terms.length) { say.push(`${PLG[i]} ঘরে নতুন কোনো অঙ্ক নেই; হাতের ${bn(carry[i])} নিচে নামিয়ে লিখি।`); continue; }
        say.push(`${PLG[i]} ঘর: ${terms.map(bn).join(" + ")}${carry[i] ? ` + ${bn(carry[i])} (হাতে ছিল)` : ""} = ${bn(s)}। `
          + (s >= 10 && i < L - 1 ? `${bn(s % 10)} লিখি, ${bn(Math.floor(s / 10))} হাতে রাখি ${PLG[i + 1]} ঘরে।` : `${bn(s)} লিখি।`));
      }
      return { L, rows, res, top: carry, say, ans: total };
    }
    const [a, b] = nums, L = String(a).length, A = digs(a), B = digs(b);
    const res = []; const eff = []; const say = []; let borrow = 0;
    for (let i = 0; i < L; i++) {
      const bi = B[i] || 0; let t = A[i] - borrow; const pre = borrow ? `আগে ১ ধার দিয়েছে, তাই ${bn(A[i])} থেকে ১ কমে ${t < 0 ? "০-এর বদলে আরও ধার লাগে" : bn(t)}। ` : "";
      let out = 0, line;
      if (t < bi) { out = 1; const t2 = t + 10; res.push(t2 - bi); eff.push(t2);
        line = t < 0 ? `${PLG[i]} ঘরে ০, অথচ ডানের ঘরকে ১ দিতে হয়েছে। তাই এ ঘরও বাঁ পাশ থেকে ১ ধার আনে: ১০ − ১ = ৯; ${bn(9)} − ${bn(bi)} = ${bn(9 - bi)}।`
          : `${pre}${PLG[i]} ঘরে ${bn(t)} থেকে ${bn(bi)} বিয়োগ হয় না, তাই ${PLG[i + 1]} ঘর থেকে ১ ধার নিই: ${bn(t2)} − ${bn(bi)} = ${bn(t2 - bi)}।`;
      } else { res.push(t - bi); eff.push(borrow ? t : null); line = `${pre}${PLG[i]} ঘর: ${bn(t)} − ${bn(bi)} = ${bn(t - bi)}।${i === L - 1 && t - bi === 0 ? " (সবচেয়ে বাঁয়ের শূন্য উত্তরে লিখি না।)" : ""}`; }
      borrow = out; say.push(line);
    }
    while (res.length > 1 && res[res.length - 1] === 0) res.pop();
    return { L, rows: [A, B], res, top: eff, say, ans: a - b };
  }

  function board(el, ctx, get, o = {}) {
    const { tone } = ctx; let k = 0, w, nums;
    const draw = () => {
      const cols = w.L, op = o.op;
      const cell = (txt, cls = "") => `<span class="${cls}">${txt}</span>`;
      const colCls = (i) => (i < k ? "is-done" : i === k ? "is-now" : "");
      let g = `<div class="jb-colw" style="--n:${cols + 1}">`;
      g += cell("") + Array.from({ length: cols }, (_, j) => cell(PL[cols - 1 - j], "jb-colw-h " + colCls(cols - 1 - j))).join("");
      g += cell("", "jb-colw-c") + Array.from({ length: cols }, (_, j) => { const i = cols - 1 - j; const v = w.top[i];
        const show = op === "+" ? (i <= k && i > 0 && v) : (i < k && v !== null && v !== undefined);
        return cell(show ? bn(v) : "", "jb-colw-c " + colCls(i)); }).join("");
      w.rows.forEach((r, ri) => { g += cell(ri === w.rows.length - 1 ? op === "+" ? "+" : "−" : "", "jb-colw-op") + Array.from({ length: cols }, (_, j) => { const i = cols - 1 - j; return cell(r[i] === undefined ? "" : bn(r[i]), "jb-colw-d " + colCls(i)); }).join(""); });
      g += `<span class="jb-colw-line"></span>`;
      g += cell("", "jb-colw-op") + Array.from({ length: cols }, (_, j) => { const i = cols - 1 - j; return cell(i < k && w.res[i] !== undefined ? bn(w.res[i]) : "", "jb-colw-r " + colCls(i)); }).join("");
      g += "</div>";
      el.innerHTML = `<p class="jb-colw-sum">${nums.map(cb).join(op === "+" ? " + " : " − ")} = ${k >= cols ? `<b>${cb(w.ans)}</b>` : "?"}</p>${g}`
        + `<p class="jb-colw-say" aria-live="polite">${k === 0 ? "ডান দিকের এককের ঘর থেকে শুরু করি। “পরের ধাপ” চাপো।" : w.say[k - 1]}${k >= cols ? ` <b>উত্তর: ${cb(w.ans)}</b>` : ""}</p>`
        + `<p class="jb-colw-bar"><button type="button" class="jr-pill" data-step ${k >= cols ? "disabled" : ""}>পরের ধাপ →</button> <button type="button" class="jr-pill" data-all>সব ধাপ একসাথে</button> <button type="button" class="jr-pill" data-new>নতুন অঙ্ক</button></p>`
        + (o.own ? `<details class="jb-own"><summary>নিজের সংখ্যা দিয়ে দেখি</summary><p>${(o.own === 2 ? ["প্রথম", "দ্বিতীয়"] : ["প্রথম", "দ্বিতীয়", "তৃতীয়"]).map((t, i) => `<label>${t} <input inputmode="numeric" maxlength="6" data-own="${i}" value="${bn(nums[i] ?? "")}"></label>`).join(" ")} <button type="button" class="jr-pill" data-go>দেখাও</button></p><p class="jb-small" data-own-err></p></details>` : "");
      el.querySelector("[data-step]").onclick = () => { k = Math.min(cols, k + 1); tone(true); draw(); };
      el.querySelector("[data-all]").onclick = () => { k = cols; draw(); };
      el.querySelector("[data-new]").onclick = () => start(get());
      el.querySelector("[data-go]")?.addEventListener("click", () => {
        const v = [...el.querySelectorAll("[data-own]")].map((x) => Number(C().toEn(x.value).replace(/\D/g, ""))).filter((x) => x > 0);
        const err = el.querySelector("[data-own-err]");
        if (v.length < 2) { err.textContent = "অন্তত দুটি সংখ্যা লেখো (৬ অঙ্ক পর্যন্ত)।"; return; }
        if (op === "−" && v[0] < v[1]) { err.textContent = "বিয়োগে প্রথম সংখ্যাটি বড়ো হতে হবে।"; return; }
        start(v, true);
      });
    };
    const start = (n, keepOpen) => { nums = n; w = work(nums, o.op); k = 0; draw(); if (keepOpen) el.querySelector(".jb-own")?.setAttribute("open", ""); };
    start(get());
  }

  /* ---------- বিষয়বস্তু ---------- */
  const OUTCOMES = [
    "ছয় অঙ্ক পর্যন্ত সংখ্যা স্থানীয় মান অনুযায়ী সাজিয়ে হাতে রেখে যোগ করতে পারব।",
    "একসাথে তিন থেকে পাঁচটি সংখ্যা যোগ করতে পারব (হাতে ২ বা ৩ থাকলেও)।",
    "ছয় অঙ্ক পর্যন্ত সংখ্যা থেকে ধার নিয়ে বিয়োগ করতে পারব — মাঝখানে শূন্য থাকলেও।",
    "বিয়োগের উত্তর যোগ দিয়ে আর যোগের উত্তর বিয়োগ দিয়ে যাচাই করতে পারব; আনুমানিক হিসাবে উত্তর ঠিক আছে কি না বুঝব।",
    "খালি ঘরের সংখ্যা (যেমন ☐ + ৩,২৫০ = ৮,০০০) খুঁজে বের করতে পারব।",
    "কথায় লেখা সমস্যা পড়ে যোগ না বিয়োগ বুঝে সমাধান করতে আর সহজ কৌশলে মনে মনে হিসাব করতে পারব।",
  ];
  const WARMUP = [
    ["৪৫৬ + ২৭৮ = ?", ["৭৩৪", "৬২৪", "৭২৪", "৬৩৪"], "এককে ৬ + ৮ = ১৪ (৪ লিখি, ১ হাতে), দশকে ৫ + ৭ + ১ = ১৩ (৩ লিখি, ১ হাতে), শতকে ৪ + ২ + ১ = ৭।"],
    ["৫০২ − ২৬৭ = ?", ["২৩৫", "৩৩৫", "২৪৫", "৩৬৫"], "যাচাই: ২৩৫ + ২৬৭ = ৫০২।"],
    ["৮০ + ☐ = ১০০ হলে ☐ = ?", ["২০", "১৮০", "৮০", "১০"], "১০০ − ৮০ = ২০।"],
  ];
  const FINAL = [
    ["সহজ", "৩৫,৪০৬ + ১২,৩৮৭ = ?", ["৪৭,৭৯৩", "৪৭,৬৮৩", "৪৬,৭৯৩", "৪৭,৭৮৩"], "এককে ৬ + ৭ = ১৩, ৩ লিখি, ১ হাতে; বাকি ঘরে হাতের হিসাব মিলিয়ে ৪৭,৭৯৩।"],
    ["সহজ", "৮৬,৫০০ − ২৪,৩০০ = ?", ["৬২,২০০", "৬২,৮০০", "১,১০,৮০০", "৬৩,২০০"], "কোনো ধার লাগে না: ৮৬৫ শত − ২৪৩ শত = ৬২২ শত।"],
    ["সহজ", "যোগের যে উত্তর পাই, তাকে কী বলে?", ["যোগফল", "যোজ্য", "বিয়োগফল", "যোজক"], "যোজ্য + যোজক = যোগফল।"],
    ["সহজ", "বিয়োগফল + বিয়োজক = ?", ["বিয়োজ্য", "যোগফল", "শূন্য", "বিয়োগফল"], "বিয়োগ যাচাইয়ের নিয়ম: বিয়োগফল আর বিয়োজক যোগ করলে বিয়োজ্য পাই।"],
    ["মাঝারি", "২,৪৮,৬৭৫ + ১,৫৬,৩৪৯ = ?", ["৪,০৫,০২৪", "৩,৯৪,০১৪", "৪,০৪,০২৪", "৪,১৫,০২৪"], "প্রায় প্রতিটি ঘরেই ১ হাতে যায়: ৫+৯=১৪, ৭+৪+১=১২, ৬+৩+১=১০, ৮+৬+১=১৫, ৪+৫+১=১০, ২+১+১=৪।"],
    ["মাঝারি", "৫,০০,০০০ − ১,২৭,৪৫৮ = ?", ["৩,৭২,৫৪২", "৪,৭২,৫৪২", "৩,৮২,৬৫২", "৩,৭৩,৫৪২"], "শূন্যগুলো পেরিয়ে ধার: যাচাই ৩,৭২,৫৪২ + ১,২৭,৪৫৮ = ৫,০০,০০০।"],
    ["মাঝারি", "☐ − ৪,৭৫০ = ১২,২৫০ হলে ☐ = ?", ["১৭,০০০", "৭,৫০০", "১৬,০০০", "১৭,৫০০"], "অজানা বিয়োজ্য = বিয়োগফল + বিয়োজক = ১২,২৫০ + ৪,৭৫০।"],
    ["মাঝারি", "৩,৫০০ + ২,৮৭৫ + ৬,৫০০ = ? (সহজ জোড়া খোঁজো)", ["১২,৮৭৫", "১১,৮৭৫", "১২,৭৮৫", "১৩,৮৭৫"], "৩,৫০০ + ৬,৫০০ = ১০,০০০; তার সাথে ২,৮৭৫।"],
    ["মাঝারি", "একটি স্কুলে ছাত্র ১,২৪৮ জন, ছাত্রী ১,৩৯৫ জন। ছাত্রী কতজন বেশি?", ["১৪৭", "২৫৩", "১৫৭", "২,৬৪৩"], "‘কতজন বেশি’ মানে পার্থক্য: ১,৩৯৫ − ১,২৪৮ = ১৪৭।"],
    ["মাঝারি", "৪৮,৯৬৭ + ৩১,০৪৮ এর উত্তর মোটামুটি কত হবে?", ["৮০,০০০-এর কাছাকাছি", "৭০,০০০-এর কাছাকাছি", "১,০০,০০০-এর বেশি", "৬০,০০০-এর কম"], "৪৯,০০০ + ৩১,০০০ = ৮০,০০০। আসল উত্তর ৮০,০১৫।"],
    ["চ্যালেঞ্জ", "এক কৃষক ১,০০,০০০ টাকা নিয়ে হাটে গেলেন। গরু কিনলেন ৬৮,৫০০ টাকায়, ছাগল ১২,৭৫০ টাকায়। কত টাকা রইল?", ["১৮,৭৫০", "৩১,৫০০", "১৯,৭৫০", "৮১,২৫০"], "খরচ ৬৮,৫০০ + ১২,৭৫০ = ৮১,২৫০; রইল ১,০০,০০০ − ৮১,২৫০ = ১৮,৭৫০।"],
    ["চ্যালেঞ্জ", "রনি লিখেছে ৭০,০৪০ − ২৬,৫৮৫ = ৫৩,৫৬৫। ভুলটা কোথায়?", ["সঠিক উত্তর ৪৩,৪৫৫; শূন্যের ঘরে ধার দিতে ভুলেছে", "উত্তর ঠিক আছে", "সঠিক উত্তর ৪৪,৫৫৫", "সঠিক উত্তর ৯৬,৬২৫; যোগ করতে হতো"], "যাচাই: ৪৩,৪৫৫ + ২৬,৫৮৫ = ৭০,০৪০। রনির উত্তর যোগ করে মেলালে মেলে না।"],
  ];
  const MISTAKES = [
    ["ঘর না মিলিয়ে লেখা", "৪,৫২৮ + ৩৭৬ লিখতে ৩৭৬-এর ৩ হাজারের নিচে বসালে উত্তর ভুল। সবসময় একক বরাবর ডান দিক মিলিয়ে লেখো।"],
    ["হাতের সংখ্যা ভুলে যাওয়া", "পাশের ঘরে যাওয়ার আগে হাতের ১ (বা ২) ওপরে ছোট করে লিখে রাখো, তাহলে আর ভুল হবে না।"],
    ["ছোট থেকে বড়ো বিয়োগ", "৫২ − ২৮-এ এককের ঘরে ২ − ৮ না পেরে ৮ − ২ করে ফেলা। ছোট থেকে বড়ো বিয়োগ হয় না — পাশের ঘর থেকে ধার নিতে হয়।"],
    ["শূন্যের ঘরে ধার", "৪০০৩ − ১২৫৬-এ শূন্যের ঘর নিজে ধার দিতে পারে না; সে বাঁ পাশ থেকে ধার আনে, তারপর ৯ থেকে ১ দেয়।"],
  ];
  const CAN = ["ছয় অঙ্কের সংখ্যা হাতে রেখে যোগ করতে পারি", "একসাথে পাঁচটি সংখ্যা যোগ করতে পারি", "শূন্য থাকলেও ধার নিয়ে বিয়োগ করতে পারি", "বিয়োগের উত্তর যোগ দিয়ে যাচাই করতে পারি", "আনুমানিক হিসাব করে উত্তর মিলিয়ে দেখি", "খালি ঘরের সংখ্যা বের করতে পারি", "কথার অঙ্কে যোগ না বিয়োগ বুঝতে পারি"];
  const PLAN = [
    ["দিন ১", "আগে যাচাই + পাঠ ১ (হাতে রেখে যোগ)", "দোকানের দুটি রসিদের টাকা যোগ করা।"],
    ["দিন ২", "পাঠ ২ (অনেকগুলো সংখ্যার যোগ)", "এক সপ্তাহের বাজার খরচ যোগ করা।"],
    ["দিন ৩", "পাঠ ৩ (ধার নিয়ে বিয়োগ)", "১০০০ টাকা থেকে বাজার খরচ বাদ দিলে কত থাকে।"],
    ["দিন ৪", "পাঠ ৪ ও ৫ (যাচাই, আনুমানিক হিসাব, খালি ঘর)", "অভিভাবক একটি অঙ্ক ভুল করে দেবেন, শিশু যাচাই করে ভুল খুঁজবে।"],
    ["দিন ৫", "পাঠ ৬ + গল্প + খেলা + চূড়ান্ত যাচাই", "আরও অনুশীলনের পাতা প্রিন্ট করে বা খাতায় ১০টি অঙ্ক।"],
  ];

  /* কথার অঙ্ক: [গল্প, উত্তর, ব্যাখ্যা] — সংখ্যা প্রতিবার বদলায় */
  const WORDP = [
    () => { const a = rnd(12, 48) * 1000 + rnd(1, 9) * 100 + rnd(10, 99), b = rnd(10, 40) * 1000 + rnd(100, 999); return [`একটি ইটভাটায় সোমবার ${cb(a)}টি আর মঙ্গলবার ${cb(b)}টি ইট তৈরি হলো। দুই দিনে মোট কতটি ইট?`, a + b, `‘মোট’ — তাই যোগ: ${cb(a)} + ${cb(b)} = ${cb(a + b)}।`]; },
    () => { const t = rnd(30, 90) * 1000, s = rnd(5, 25) * 1000 + rnd(100, 999); return [`একটি পাঠাগারে ${cb(t)}টি বই ছিল। ${cb(s)}টি বই পাঠকদের ধার দেওয়া হয়েছে। এখন পাঠাগারে কতটি বই আছে?`, t - s, `‘কতটি আছে / বাকি’ — তাই বিয়োগ: ${cb(t)} − ${cb(s)} = ${cb(t - s)}।`]; },
    () => { const a = rnd(2, 6) * 100000 + rnd(1000, 99999), b = a + rnd(10000, 150000); return [`পদ্মা গ্রামের জনসংখ্যা ${cb(a)} আর মেঘনা গ্রামের ${cb(b)}। মেঘনা গ্রামে কতজন বেশি?`, b - a, `‘কতজন বেশি’ মানে পার্থক্য — বড়ো থেকে ছোট বিয়োগ: ${cb(b)} − ${cb(a)} = ${cb(b - a)}।`]; },
    () => { const p = [rnd(1200, 4800), rnd(800, 2500), rnd(300, 990)]; const s = p.reduce((x, y) => x + y, 0); return [`মা বাজারে চাল ${cb(p[0])} টাকা, মাছ ${cb(p[1])} টাকা আর সবজি ${cb(p[2])} টাকার কিনলেন। মোট খরচ কত টাকা?`, s, `তিনটি সংখ্যা যোগ: ${p.map(cb).join(" + ")} = ${cb(s)}।`]; },
    () => { const have = rnd(5, 20) * 1000, cost = rnd(1200, have - 500); return [`রিমার কাছে ${cb(have)} টাকা আছে। সে ${cb(cost)} টাকা দিয়ে একটি সাইকেলের সরঞ্জাম কিনল। তার কাছে কত টাকা রইল?`, have - cost, `‘রইল’ — বিয়োগ: ${cb(have)} − ${cb(cost)} = ${cb(have - cost)}।`]; },
    () => { const goal = rnd(5, 9) * 10000, got = rnd(15000, goal - 3000); return [`বন্যার্তদের জন্য ${cb(goal)} টাকা তোলার লক্ষ্য। এ পর্যন্ত উঠেছে ${cb(got)} টাকা। লক্ষ্য পূরণে আর কত টাকা লাগবে?`, goal - got, `‘আর কত লাগবে’ — বিয়োগ (খালি ঘর): ${cb(got)} + ☐ = ${cb(goal)} → ☐ = ${cb(goal)} − ${cb(got)} = ${cb(goal - got)}।`]; },
  ];

  /* ---------- রেন্ডার ---------- */
  function render(ctx) {
    const { root, esc, head, foot, lessonId } = ctx;
    const J = C(); const PLAY = window.JB_PLAY[lessonId];
    document.querySelector("main")?.classList.add("jb-th-c4m2");
    const mcq = (q, o, n, w) => J.mcq(esc, q, o, n, w);
    const think = (q, a) => `<details class="jb-think"><summary>🤔 আগে ভাবো: ${q}</summary><p>${a}</p></details>`;
    const steps = ["আগে যাচাই", "পাঠ ১", "পাঠ ২", "পাঠ ৩", "পাঠ ৪", "পাঠ ৫", "পাঠ ৬", "চূড়ান্ত যাচাই"];

    root.innerHTML = head
      + `<nav class="jb-path" aria-label="অধ্যায়ের ধাপ">${steps.map((s, i) => `<a href="#s${i}">${s}</a>`).join("")}<a href="#story">📖 গল্প</a><a href="#games">🎮 খেলা</a><a href="#more">✍️ আরও অনুশীলন</a></nav>`
      + `<section class="jb-sec jb-outcomes"><h2>এই অধ্যায় শেষে আমি পারব</h2><ol>${OUTCOMES.map((o) => `<li>${esc(o)}</li>`).join("")}</ol>`
      + `<p class="jb-meta"><span>⏱ মোট ৫ দিন, রোজ ২০–২৫ মিনিট</span><span>📌 আগে জানা দরকার: অধ্যায় ১-এর স্থানীয় মান</span><span>📒 খাতা-পেনসিল পাশে রাখো</span></p></section>`

      + `<section class="jb-sec" id="s0"><h2>আগে যাচাই করি</h2><p class="jb-note">৩য় শ্রেণির যোগ-বিয়োগ মনে আছে তো?</p>`
      + WARMUP.map((w, i) => mcq(w[0], w[1], "w" + i, w[2])).join("") + `<p class="jb-result" data-warm hidden></p></section>`

      /* পাঠ ১ */
      + `<section class="jb-sec jb-lesson" id="s1"><p class="jb-step">পাঠ ১</p><h2>হাতে রেখে যোগ</h2>`
      + think("হাটে নানুর দোকানে শনিবার বিক্রি হয়েছে ৩৪,৫৭৮ টাকা, রবিবার ২৮,৯৬৫ টাকা। দুই দিনে মোট কত? আগে খাতায় করো, তারপর খোলো।", "৩৪,৫৭৮ + ২৮,৯৬৫ = <b>৬৩,৫৪৩</b> টাকা। প্রতিটি ঘরেই যোগফল ৯-এর বেশি হয়েছে, তাই প্রতিবার ১ হাতে গেছে।")
      + `<div class="jb-terms"><span><b>যোজ্য</b> ৩৪,৫৭৮</span><span>+</span><span><b>যোজক</b> ২৮,৯৬৫</span><span>=</span><span><b>যোগফল</b> ৬৩,৫৪৩</span></div>`
      + `<ol class="jb-rules"><li>সংখ্যাগুলো ওপর-নিচে লিখি — <b>একক বরাবর ডান দিক মিলিয়ে</b>।</li><li>যোগ শুরু করি <b>ডান দিকের এককের ঘর</b> থেকে।</li><li>কোনো ঘরের যোগফল ১০ বা বেশি হলে এককের অঙ্কটি লিখি, বাকিটা <b>হাতে রাখি</b> বাঁ পাশের ঘরে।</li></ol>`
      + `<h3>হিসাবখাতায় ধাপে ধাপে</h3><p class="jb-note">“পরের ধাপ” চাপলে এক একটি ঘর যোগ হবে, ওপরে লাল রঙে হাতের সংখ্যা দেখাবে। নিজের সংখ্যা দিয়েও দেখতে পারো।</p><div class="jb-board" data-add></div>`
      + mcq("২,৪৫,৬৭৮ + ১,৩৮,৪৫৯ = ?", ["৩,৮৪,১৩৭", "৩,৭৩,০২৭", "৩,৮৩,১৩৭", "৩,৮৪,০২৭"], "l1a", "৮+৯=১৭, ৭+৫+১=১৩, ৬+৪+১=১১, ৫+৮+১=১৪, ৪+৩+১=৮, ২+১=৩।")
      + `<h3>নিজে করো</h3><div data-qa1></div></section>`

      /* পাঠ ২ */
      + `<section class="jb-sec jb-lesson" id="s2"><p class="jb-step">পাঠ ২</p><h2>একসাথে অনেকগুলো সংখ্যার যোগ</h2>`
      + think("নানুর দোকানে পাঁচ দিনের বিক্রি: ১২,৪৫০ + ৮,৩৭৫ + ১৫,৬০০ + ৯,০৮৫ + ১১,২৪০। এককের ঘরের যোগফল কত? হাতে কত যাবে?", "এককে ০ + ৫ + ০ + ৫ + ০ = ১০, তাই ০ লিখি, ১ হাতে। দশকে ৫ + ৭ + ০ + ৮ + ৪ + ১ = ২৫ — এখানে <b>২ হাতে</b> যায়! মোট বিক্রি <b>৫৬,৭৫০</b> টাকা।")
      + `<p>যতগুলো সংখ্যাই হোক, নিয়ম একই। শুধু একটা ঘরে যোগফল ২০ বা ৩০ ছাড়ালে হাতে ২ বা ৩ যায়।</p><div class="jb-board" data-add5></div>`
      + `<div class="jb-example"><h3>সহজ কৌশল: আগে বন্ধু-সংখ্যা জোড়া লাগাও</h3><p>যে দুটি সংখ্যা মিলে ১০০, ১০০০ বা ১০,০০০ হয়, তাদের আগে যোগ করো।</p><p class="jb-big">৩৭৫ + ৮৪৯ + ৬২৫ = (৩৭৫ + ৬২৫) + ৮৪৯ = ১,০০০ + ৮৪৯ = ১,৮৪৯</p><p class="jb-small">যোগের ক্রম বদলালে যোগফল বদলায় না — তাই এভাবে সাজিয়ে নেওয়া যায়।</p></div>`
      + mcq("৩৪৫ + ৬৫৫ + ১২৮ = ?", ["১,১২৮", "১,০২৮", "১,২১৮", "১,১৩৮"], "l2a", "৩৪৫ + ৬৫৫ = ১,০০০; তারপর ১,০০০ + ১২৮ = ১,১২৮।")
      + `<h3>নিজে করো</h3><div data-qa2></div></section>`

      /* পাঠ ৩ */
      + `<section class="jb-sec jb-lesson" id="s3"><p class="jb-step">পাঠ ৩</p><h2>ধার নিয়ে বিয়োগ — শূন্য থাকলেও</h2>`
      + think("নানু পাইকারের কাছ থেকে ১,০০,০০০ টাকার সবজি কিনেছেন। এ পর্যন্ত ৬৩,৫৪৩ টাকার বিক্রি হয়েছে। খরচ উঠতে আর কত টাকার বিক্রি দরকার?", "১,০০,০০০ − ৬৩,৫৪৩ = <b>৩৬,৪৫৭</b> টাকা। এককের ঘরে ০ থেকে ৩ যায় না; দশক, শতক, হাজার, অযুত — সব ঘরে ০, তাই ধার আসে সোজা লক্ষের ঘর থেকে, আর পথের সব ০ হয়ে যায় ৯।")
      + `<div class="jb-terms"><span><b>বিয়োজ্য</b> ১,০০,০০০</span><span>−</span><span><b>বিয়োজক</b> ৬৩,৫৪৩</span><span>=</span><span><b>বিয়োগফল</b> ৩৬,৪৫৭</span></div>`
      + `<ol class="jb-rules"><li>বড়ো সংখ্যা (বিয়োজ্য) ওপরে, ছোটটি নিচে — একক বরাবর মিলিয়ে।</li><li>ওপরের অঙ্ক ছোট হলে বাঁ পাশের ঘর থেকে <b>১ ধার</b> নিই — এতে এই ঘরে ১০ যোগ হয়, আর পাশের ঘরে ১ কমে।</li><li>পাশের ঘরে <b>০</b> থাকলে সে আগে নিজের বাঁ পাশ থেকে ধার আনে (হয় ১০), তারপর ১ দিয়ে দেয় — তার কাছে থাকে <b>৯</b>।</li></ol>`
      + `<h3>হিসাবখাতায় ধাপে ধাপে</h3><p class="jb-note">ওপরের লাল সংখ্যা দেখায় ধার নেওয়া বা দেওয়ার পর সেই ঘরে আসলে কত আছে।</p><div class="jb-board" data-sub></div>`
      + mcq("৫,০০,৪০০ − ১,২৮,৬৫৫ = ?", ["৩,৭১,৭৪৫", "৩,৮২,২৫৫", "৩,৭২,৮৪৫", "৪,৭১,৭৪৫"], "l3a", "যাচাই: ৩,৭১,৭৪৫ + ১,২৮,৬৫৫ = ৫,০০,৪০০।")
      + `<h3>নিজে করো</h3><div data-qa3></div></section>`

      /* পাঠ ৪ */
      + `<section class="jb-sec jb-lesson" id="s4"><p class="jb-step">পাঠ ৪</p><h2>উত্তর যাচাই আর আনুমানিক হিসাব</h2>`
      + think("রনি লিখেছে ৪,৮০৫ − ২,৩৪০ = ২,৫৬৫। খাতা না মুছেই কীভাবে বুঝবে ঠিক কি না?", "উত্তরের সাথে বিয়োজক যোগ করো: ২,৫৬৫ + ২,৩৪০ = ৪,৯০৫ — বিয়োজ্য ৪,৮০৫ মিলল না! তাই উত্তর ভুল। সঠিক উত্তর <b>২,৪৬৫</b>।")
      + `<div class="jb-two"><div><h3>✔️ বিয়োগ যাচাই</h3><p class="jb-big">বিয়োগফল + বিয়োজক = বিয়োজ্য</p><p>যোগ করে ওপরের সংখ্যা পেলে বিয়োগ ঠিক।</p></div><div><h3>✔️ যোগ যাচাই</h3><p class="jb-big">যোগফল − যোজক = যোজ্য</p><p>যোগফল থেকে একটি সংখ্যা বাদ দিলে অন্যটি পাওয়ার কথা।</p></div></div>`
      + `<div class="jb-example"><h3>আনুমানিক হিসাব: উত্তর কি “মোটামুটি” ঠিক?</h3><p>সংখ্যাগুলোকে কাছের হাজারে নিয়ে মনে মনে হিসাব করি: ৩৪,৫৭৮ ≈ ৩৫,০০০ আর ২৮,৯৬৫ ≈ ২৯,০০০ → মোট প্রায় <b>৬৪,০০০</b>। আসল উত্তর ৬৩,৫৪৩ — কাছাকাছি, তাই ঠিক হওয়ার সম্ভাবনা বেশি। কেউ ৫৩,৫৪৩ বা ৭৩,৫৪৩ লিখলে আনুমানিক হিসাবেই ভুল ধরা পড়বে।</p></div>`
      + `<h3>খেলা: রনির খাতা যাচাই করো</h3><p class="jb-note">রনি তাড়াহুড়োয় অঙ্ক করেছে। প্রতিটি উত্তর ঠিক না ভুল? খাতায় উল্টো হিসাব করে বলো।</p><div class="jb-game-box" data-judge></div></section>`

      /* পাঠ ৫ */
      + `<section class="jb-sec jb-lesson" id="s5"><p class="jb-step">পাঠ ৫</p><h2>খালি ঘরের সংখ্যা খুঁজি</h2>`
      + think("☐ + ৩,২৫০ = ৮,০০০। খালি ঘরে কত বসবে?", "পুরোটা ৮,০০০, একটা অংশ ৩,২৫০। অন্য অংশ = ৮,০০০ − ৩,২৫০ = <b>৪,৭৫০</b>।")
      + `<figure class="jb-barfig"><svg viewBox="0 0 420 120" role="img" aria-label="অংশ-পূর্ণ দণ্ড: পুরো দণ্ড ৮,০০০; একটি অংশ ৩,২৫০, অন্য অংশ খালি ঘর"><rect x="10" y="14" width="400" height="34" rx="6" fill="#ffe2c4" stroke="#c4561a" stroke-width="2"/><text x="210" y="37" font-size="17" font-weight="800" text-anchor="middle" fill="#7a2e0e" font-family="'Baloo Da 2',system-ui,sans-serif">পুরো = ৮,০০০</text>
        <rect x="10" y="66" width="162" height="34" rx="6" fill="#cfe9d6" stroke="#2f7d5b" stroke-width="2"/><text x="91" y="89" font-size="16" font-weight="800" text-anchor="middle" fill="#1f5a40" font-family="'Baloo Da 2',system-ui,sans-serif">৩,২৫০</text>
        <rect x="176" y="66" width="234" height="34" rx="6" fill="#fff" stroke="#c4561a" stroke-width="2" stroke-dasharray="6 5"/><text x="293" y="89" font-size="16" font-weight="800" text-anchor="middle" fill="#c4561a" font-family="'Baloo Da 2',system-ui,sans-serif">☐ = ?</text></svg>
        <figcaption>পুরো = অংশ + অংশ। তাই অজানা অংশ = পুরো − জানা অংশ।</figcaption></figure>`
      + `<div class="jb-table" role="table"><div role="row"><b role="cell">☐ + ক = খ</b><span role="cell">☐ = খ − ক</span><span role="cell">অজানা অংশ, তাই বিয়োগ</span></div><div role="row"><b role="cell">☐ − ক = খ</b><span role="cell">☐ = খ + ক</span><span role="cell">অজানা পুরো, তাই যোগ</span></div><div role="row"><b role="cell">ক − ☐ = খ</b><span role="cell">☐ = ক − খ</span><span role="cell">পুরো জানা, একটি অংশ জানা</span></div></div>`
      + `<h3>নিজে করো: খালি ঘরে কত?</h3><div data-qa5></div></section>`

      /* পাঠ ৬ */
      + `<section class="jb-sec jb-lesson" id="s6"><p class="jb-step">পাঠ ৬</p><h2>কথার অঙ্ক আর মনে মনে হিসাব</h2>`
      + `<div class="jb-two"><div><h3>➕ যোগ বোঝায় যেসব কথা</h3><p>মোট, সব মিলিয়ে, একত্রে, আরও এল, বেড়ে হলো</p></div><div><h3>➖ বিয়োগ বোঝায় যেসব কথা</h3><p>বাকি, রইল, কত বেশি, কত কম, পার্থক্য, আর কত লাগবে, খরচ হলো</p></div></div>`
      + `<p class="jb-note">⚠️ শুধু শব্দ দেখে নয় — পুরো গল্পটা ভাবো: কোনটা পুরো, কোনটা অংশ? “আর কত লাগবে”-তে ‘আর’ থাকলেও বিয়োগ করতে হয়।</p>`
      + `<h3>কথার অঙ্ক সমাধান করো</h3><div data-qa6></div>`
      + `<div class="jb-example"><h3>মনে মনে হিসাবের তিনটি কৌশল</h3><ol class="jb-rules"><li><b>৯৯৯ যোগ = ১,০০০ যোগ − ১:</b> ৪,৫৬৭ + ৯৯৯ = ৫,৫৬৭ − ১ = ৫,৫৬৬</li><li><b>দুই দিকেই ১ কমাও:</b> ৫,০০০ − ২,৮৭৫ = ৪,৯৯৯ − ২,৮৭৪ = ২,১২৫ (এখন কোনো ধার লাগে না!)</li><li><b>ভেঙে যোগ:</b> ৩,৬০০ + ২,৫০০ = ৩,০০০ + ২,০০০ + ৬০০ + ৫০০ = ৬,১০০</li></ol></div>`
      + mcq("৮,২৫০ + ৯৯৯ = ? (মনে মনে)", ["৯,২৪৯", "৯,২৫০", "৯,১৪৯", "৮,২৪৯"], "l6a", "৮,২৫০ + ১,০০০ = ৯,২৫০; তারপর ১ কম: ৯,২৪৯।")
      + mcq("৭,০০০ − ৩,৪৫৮ = ? (দুই দিকে ১ কমিয়ে)", ["৩,৫৪২", "৪,৪৫৮", "৩,৬৪২", "৩,৫৫২"], "l6b", "৬,৯৯৯ − ৩,৪৫৭ = ৩,৫৪২।")
      + `</section>`

      + `<section class="jb-sec jb-story" id="story"><p class="jb-step">গল্প</p><h2>📖 হাটবারের হিসাব</h2><p class="jb-note">মিতু আর রনি নানুর দোকানে সারাদিন হিসাব রাখছে। প্রতিটি পাতা পড়ে প্রশ্নের উত্তর দিলে পরের পাতা খুলবে।</p><div data-story></div></section>`
      + `<section class="jb-sec jb-arena" id="games"><p class="jb-step">খেলার মাঠ</p><h2>🎮 খেলতে খেলতে অনুশীলন</h2><div data-arena></div></section>`
      + `<section class="jb-sec jb-mistakes"><h2>যে ভুলগুলো সাবধানে এড়াব</h2><div class="jb-mgrid">${MISTAKES.map(([t, d]) => `<div><h3>⚠️ ${esc(t)}</h3><p>${esc(d)}</p></div>`).join("")}</div></section>`
      + `<section class="jb-sec jb-game" id="s7"><h2>চূড়ান্ত যাচাই: ${bn(FINAL.length)}টি প্রশ্ন</h2><p class="jb-note">সহজ → মাঝারি → চ্যালেঞ্জ। প্রতিটির পর ব্যাখ্যা দেখাবে। ১০টি বা বেশি ঠিক হলে স্টিকার!</p><div data-final></div></section>`
      + `<section class="jb-sec jb-more" id="more"><p class="jb-step">আরও অনুশীলন</p><h2>✍️ খাতায় করার পাতা</h2><p class="jb-note">স্তর বেছে নাও। প্রতিবার নতুন ১০টি অঙ্ক আসবে। খাতায় করে তারপর “উত্তর দেখাও” চাপো। চাইলে প্রিন্ট করে নাও।</p><div data-sheet></div></section>`
      + `<section class="jb-sec"><h2>আমি পারি ✓</h2><p class="jb-note">নিজে যাচাই করে টিক দাও। অভিভাবক বা শিক্ষক মিলিয়ে দেখতে পারেন।</p><div class="jb-can">${CAN.map((c, i) => `<label><input type="checkbox" data-can-i="${i}"> ${esc(c)}</label>`).join("")}</div></section>`
      + `<section class="jb-sec jb-home"><h2>অভিভাবক ও শিক্ষকের জন্য: ৫ দিনের পরিকল্পনা</h2>
        <div class="jb-table" role="table">${PLAN.map(([d, a, h]) => `<div role="row"><b role="cell">${d}</b><span role="cell">${esc(a)}</span><span role="cell">🏠 ${esc(h)}</span></div>`).join("")}</div>
        <h3>শ্রেণিকক্ষে পড়ানোর ধাপ</h3><ol class="jb-rules"><li><b>বাস্তব প্রশ্ন আগে:</b> ‘আগে ভাবো’ প্রশ্নটি বোর্ডে লিখুন; কিছু বলে দেবেন না, শিক্ষার্থীরা আগে নিজের উপায়ে চেষ্টা করুক।</li><li><b>স্থানীয় মানের ঘর:</b> বোর্ডে একক-দশক-শতকের ঘর এঁকে অঙ্ক বসান। হাতের সংখ্যা লাল চকে ওপরে লিখুন।</li><li><b>জোড়ায় যাচাই:</b> একজন বিয়োগ করবে, পাশের জন যোগ করে যাচাই করবে।</li><li><b>ভুলকে কাজে লাগান:</b> রনির মতো একটি ভুল অঙ্ক বোর্ডে দিন; সবাই মিলে ভুল খুঁজুক।</li></ol>
        <p>বাড়িতে: বাজারের রসিদ, বিদ্যুৎ বিল বা মোবাইলের হিসাব দিয়ে শিশুকে যোগ-বিয়োগ করতে দিন। ক্যালকুলেটর দিয়ে নয় — খাতায় করে, তারপর ক্যালকুলেটরে মিলিয়ে দেখুক।</p></section>`
      + foot;

    J.wire(root, ctx, { warmOut: "[data-warm]", warmAll: "চমৎকার! সবগুলোই ঠিক। এবার পাঠ ১ শুরু করো।", warmSome: "সমস্যা নেই — পাঠ ১ ও ৩-এর ধাপগুলো মন দিয়ে দেখো।" });

    const pair = (l1, l2) => [randN(l1), randN(l2)];
    board(root.querySelector("[data-add]"), ctx, () => pair(rnd(5, 6), rnd(4, 6)), { op: "+", own: 2 });
    board(root.querySelector("[data-add5]"), ctx, () => Array.from({ length: rnd(3, 5) }, () => randN(rnd(3, 5))), { op: "+" });
    board(root.querySelector("[data-sub]"), ctx, () => { const a = Number(String(rnd(1, 9)) + Array.from({ length: rnd(4, 5) }, () => (Math.random() < 0.45 ? 0 : rnd(0, 9))).join("")); return [a, rnd(Math.floor(a / 5), a - 1)]; }, { op: "−", own: 2 });

    const qaAdd = (n) => () => { const nums = Array.from({ length: n }, () => randN(rnd(4, 6))); const s = nums.reduce((a, b) => a + b, 0); const w = work(nums, "+"); return { q: `<p class="jb-qa-big">${nums.map(cb).join(" + ")} = ?</p>`, a: s, steps: `<ol>${w.say.map((x) => `<li>${x}</li>`).join("")}</ol>` }; };
    J.answerBox(root.querySelector("[data-qa1]"), ctx, qaAdd(2));
    J.answerBox(root.querySelector("[data-qa2]"), ctx, () => qaAdd(rnd(3, 4))());
    J.answerBox(root.querySelector("[data-qa3]"), ctx, () => { const a = Number(String(rnd(2, 9)) + Array.from({ length: rnd(3, 5) }, () => (Math.random() < 0.4 ? 0 : rnd(0, 9))).join("")), b = rnd(Math.floor(a / 4), a - 1); const w = work([a, b], "−"); return { q: `<p class="jb-qa-big">${cb(a)} − ${cb(b)} = ?</p>`, a: a - b, steps: `<ol>${w.say.map((x) => `<li>${x}</li>`).join("")}</ol><p>যাচাই: ${cb(a - b)} + ${cb(b)} = ${cb(a)}</p>` }; });
    J.answerBox(root.querySelector("[data-qa5]"), ctx, () => {
      const t = rnd(0, 2), x = randN(rnd(4, 5)), y = randN(rnd(3, 5));
      if (t === 0) return { q: `<p class="jb-qa-big">☐ + ${cb(y)} = ${cb(x + y)}</p>`, a: x, steps: `অজানা অংশ = পুরো − জানা অংশ = ${cb(x + y)} − ${cb(y)} = ${cb(x)}` };
      if (t === 1) return { q: `<p class="jb-qa-big">☐ − ${cb(y)} = ${cb(x)}</p>`, a: x + y, steps: `অজানা পুরো = বিয়োগফল + বিয়োজক = ${cb(x)} + ${cb(y)} = ${cb(x + y)}` };
      return { q: `<p class="jb-qa-big">${cb(x + y)} − ☐ = ${cb(x)}</p>`, a: y, steps: `☐ = ${cb(x + y)} − ${cb(x)} = ${cb(y)}` };
    });
    J.answerBox(root.querySelector("[data-qa6]"), ctx, () => { const [q, a, why] = WORDP[rnd(0, WORDP.length - 1)](); return { q: `<p class="jb-qa-story">${q}</p>`, a, steps: why }; });

    /* রনির খাতা যাচাই */
    const judge = root.querySelector("[data-judge]"); let jn = 0, js = 0;
    const noCarry = (a, b) => { const A = String(a).split("").reverse(), B = String(b).split("").reverse(); return Number(Array.from({ length: Math.max(A.length, B.length) }, (_, i) => ((Number(A[i] || 0) + Number(B[i] || 0)) % 10)).reverse().join("")); };
    const flipSub = (a, b) => { const A = String(a).split("").reverse(), B = String(b).split("").reverse(); return Number(A.map((d, i) => Math.abs(Number(d) - Number(B[i] || 0))).reverse().join("")); };
    const newJudge = () => {
      if (jn >= 8) { judge.innerHTML = `<p class="jb-why">স্কোর ${bn(js)} / ${bn(jn)}। ${js >= 7 ? "তুমি দারুণ হিসাব-পরীক্ষক! 🕵️" : "উল্টো হিসাব করে মেলানোর অভ্যাস করো।"} <button type="button" class="jr-pill" data-ja>আবার খেলি</button></p>`; judge.querySelector("[data-ja]").onclick = () => { jn = 0; js = 0; newJudge(); }; return; }
      const add = Math.random() < 0.5; let a = randN(rnd(4, 5)), b = randN(rnd(3, 5)); if (!add && b > a) [a, b] = [b, a];
      const right = add ? a + b : a - b; let shown = right; const ok = Math.random() < 0.45;
      if (!ok) { const wv = add ? [noCarry(a, b), right + 1000, right - 100] : [flipSub(a, b), right + 100, right - 10]; shown = wv.find((x) => x !== right && x >= 0) ?? right + 10; if (shown === right) shown = right + 10; }
      const check = add ? `যাচাই: ${cb(shown)} − ${cb(b)} = ${cb(shown - b)} ${shown - b === a ? "= যোজ্য ✓" : `≠ ${cb(a)}`}` : `যাচাই: ${cb(shown)} + ${cb(b)} = ${cb(shown + b)} ${shown + b === a ? "= বিয়োজ্য ✓" : `≠ ${cb(a)}`}`;
      judge.innerHTML = `<p class="jb-q">${bn(jn + 1)}) রনির খাতা: <span class="jb-ledger">${cb(a)} ${add ? "+" : "−"} ${cb(b)} = ${cb(shown)}</span></p><div class="jb-opts"><button type="button" class="jb-opt" data-j="1">ঠিক ✓</button><button type="button" class="jb-opt" data-j="0">ভুল ✗</button></div><p class="jb-why" hidden></p>`;
      judge.querySelectorAll("[data-j]").forEach((b2) => (b2.onclick = () => {
        if (judge.dataset.lock) return; judge.dataset.lock = "1";
        const good = (b2.dataset.j === "1") === (shown === right); ctx.tone(good); jn += 1; if (good) js += 1; b2.classList.add(good ? "is-right" : "is-wrong");
        const w = judge.querySelector(".jb-why"); w.hidden = false; w.innerHTML = `${good ? "✓ ঠিক ধরেছ! " : ""}${check}। ${shown === right ? "উত্তরটি সঠিক।" : `সঠিক উত্তর ${cb(right)}।`} <button type="button" class="jr-pill" data-jn>পরেরটি →</button>`;
        w.querySelector("[data-jn]").onclick = () => { delete judge.dataset.lock; newJudge(); };
      }));
    };
    newJudge();

    /* অনুশীলনের পাতা */
    J.sheet(root.querySelector("[data-sheet]"), ctx, (lv) => {
      const t = rnd(0, lv === 3 ? 3 : 1);
      if (t === 0) { const nums = Array.from({ length: lv === 1 ? 2 : rnd(2, 3) }, () => randN(lv === 1 ? 4 : rnd(5, 6))); return { q: nums.map(cb).join(" + ") + " = ☐", a: cb(nums.reduce((x, y) => x + y, 0)) }; }
      if (t === 1) { const a = lv === 1 ? randN(4) : Number(String(rnd(2, 9)) + Array.from({ length: rnd(4, 5) }, () => (Math.random() < 0.4 ? 0 : rnd(0, 9))).join("")); const b = rnd(Math.floor(a / 5), a - 1); return { q: `${cb(a)} − ${cb(b)} = ☐`, a: cb(a - b) }; }
      if (t === 2) { const x = randN(5), y = randN(4); return Math.random() < 0.5 ? { q: `☐ + ${cb(y)} = ${cb(x + y)}`, a: cb(x) } : { q: `☐ − ${cb(y)} = ${cb(x)}`, a: cb(x + y) }; }
      const [q, a] = WORDP[rnd(0, WORDP.length - 1)](); return { q, a: cb(a) };
    });

    J.finalTest(root.querySelector("[data-final]"), ctx, FINAL, 10);
    if (window.JBX) {
      window.JBX.story(root.querySelector("[data-story]"), { ctx, id: lessonId + "-story", pages: PLAY.story, endHtml: PLAY.storyEnd });
      window.JBX.arena(root.querySelector("[data-arena]"), PLAY.games(ctx, window.JBX));
    }
    J.can(root, ctx);
  }

  /* ---------- গল্প: হাটবারের হিসাব ---------- */
  const art = (board, sub = "", extra = "") => `<svg viewBox="0 0 400 230" role="img" aria-label="হাটের দোকানের ছবি, খাতায় লেখা: ${board}">
    <rect width="400" height="230" fill="#fff4dc"/><rect y="180" width="400" height="50" fill="#d9b48a"/>
    <path d="M20 40h250l-16 30H36z" fill="#e8573a"/><rect x="40" y="70" width="6" height="110" fill="#7a4b28"/><rect x="244" y="70" width="6" height="110" fill="#7a4b28"/><rect x="30" y="150" width="230" height="30" rx="5" fill="#a8693a"/>
    <circle cx="70" cy="146" r="10" fill="#c9844a"/><circle cx="88" cy="144" r="10" fill="#b9763e"/><ellipse cx="140" cy="145" rx="16" ry="7" fill="#5aa04b"/><circle cx="196" cy="144" r="11" fill="#e04b3a"/><circle cx="214" cy="146" r="10" fill="#e8613d"/>
    <g transform="translate(150 84) rotate(-2)"><rect x="-120" y="-30" width="240" height="${sub ? 58 : 44}" rx="5" fill="#fffdf6" stroke="#c0392b" stroke-width="2"/><path d="M-100 -30v${sub ? 58 : 44}" stroke="#e57373"/>
      <text x="10" y="${sub ? -6 : -1}" font-size="${board.length > 24 ? 14 : board.length > 18 ? 17 : 20}" font-weight="800" text-anchor="middle" fill="#7a2e0e" font-family="'Baloo Da 2',system-ui,sans-serif">${board}</text>
      ${sub ? `<text x="10" y="18" font-size="13" text-anchor="middle" fill="#5b4632" font-family="'Hind Siliguri',system-ui,sans-serif">${sub}</text>` : ""}</g>
    <g transform="translate(318 128)"><rect x="-14" y="26" width="28" height="44" rx="10" fill="#2f7d5b"/><circle cy="12" r="16" fill="#b07a52"/><path d="M-16 8c0-14 8-20 16-20s16 6 16 20c-4-6-8-8-16-8s-12 2-16 8z" fill="#eee"/></g>
    <g transform="translate(356 146)"><rect x="-11" y="20" width="22" height="32" rx="8" fill="#f2a93b"/><circle cy="8" r="13" fill="#c98b5e"/><path d="M-14 6c-1-13 7-18 14-18s15 5 14 18c-3-6-7-8-14-8s-10 2-14 8z" fill="#2b2230"/></g>
    <g transform="translate(386 146)"><rect x="-11" y="20" width="22" height="32" rx="8" fill="#3b8fd9"/><circle cy="8" r="13" fill="#c98b5e"/><path d="M-13 5c0-12 7-17 13-17s14 5 13 17c-3-5-7-7-13-7s-9 2-13 7z" fill="#2b2230"/></g>
    ${extra}</svg>`;
  const STORY = [
    { title: "সকালের বিক্রি", art: art("১,২৫০ + ৮৭৫ = ?", "আলু আর পটল"), text: "শুক্রবার হাটবার। ভোরেই নানুর সবজির দোকানে মিতু আর রনি হাজির। নানু হিসাবখাতা মিতুর হাতে দিয়ে বললেন, “আজ হিসাব তোদের দায়িত্বে।” সকাল দশটার মধ্যে আলু বিক্রি হলো <b>১,২৫০</b> টাকার আর পটল <b>৮৭৫</b> টাকার।", q: ["সকালে মোট কত টাকার বিক্রি হলো?", ["২,১২৫", "২,০২৫", "১,১২৫", "২,২২৫"], "১,২৫০ + ৮৭৫: এককে ০+৫=৫, দশকে ৫+৭=১২ (২ লিখি, ১ হাতে), শতকে ২+৮+১=১১ (১ লিখি, ১ হাতে), হাজারে ১+১=২। মোট ২,১২৫।"], hint: "দশকের ঘরে ৫ + ৭ = ১২ — হাতে ১ যাবে।" },
    { title: "দুপুরের ভিড়", art: art("২,৩৪০ + ১,৫৬০ + ৯০৫", "তিনজন বড়ো ক্রেতা"), text: "দুপুরে ভিড় বাড়ল। তিনজন হোটেল-মালিক একসাথে অনেক সবজি নিলেন: <b>২,৩৪০</b>, <b>১,৫৬০</b> আর <b>৯০৫</b> টাকার। রনি বলল, “তিনটা সংখ্যা একসাথে? কঠিন!” মিতু হেসে বলল, “নিয়ম একই — একক বরাবর সাজা।”", q: ["তিন ক্রেতার কাছে মোট কত টাকার বিক্রি?", ["৪,৮০৫", "৪,৭০৫", "৩,৮০৫", "৪,৮১৫"], "২,৩৪০ + ১,৫৬০ = ৩,৯০০; তার সাথে ৯০৫ যোগ করে ৪,৮০৫।"], hint: "আগে প্রথম দুটি যোগ করো: ২,৩৪০ + ১,৫৬০ = ৩,৯০০।" },
    { title: "খরচ উঠল কি?", art: art("১০,০০০ − ৬,৯৩০ = ?", "পাইকারি খরচ বাকি"), text: "নানু সবজি কিনেছিলেন <b>১০,০০০</b> টাকায়। এ পর্যন্ত বিক্রি ২,১২৫ + ৪,৮০৫ = <b>৬,৯৩০</b> টাকা। নানু জিজ্ঞেস করলেন, “খরচ পুরো উঠতে আর কত টাকার বিক্রি লাগবে?”", q: ["আর কত টাকার বিক্রি লাগবে?", ["৩,০৭০", "৪,০৭০", "৩,১৭০", "১৬,৯৩০"], "১০,০০০ − ৬,৯৩০ = ৩,০৭০। শূন্যের ঘরগুলো বাঁ পাশ থেকে ধার এনে ৯ হয়।"], hint: "‘আর কত লাগবে’ — বড়ো থেকে ছোট বিয়োগ।" },
    { title: "ভাংতি ফেরত", art: art("৫০০ − ৩৬৫ = ?", "ক্রেতার ভাংতি"), text: "এক খালা ৫০০ টাকার একটা নোট দিয়ে <b>৩৬৫</b> টাকার সবজি নিলেন। ভিড়ের মধ্যে রনি ভাংতি গুনতে গিয়ে ঘাবড়ে গেল। মিতু ফিসফিস করে বলল, “৩৬৫ থেকে ৫০০ — কত বাকি, ভাব।”", q: ["খালাকে কত টাকা ফেরত দিতে হবে?", ["১৩৫", "২৩৫", "১৪৫", "৮৬৫"], "৫০০ − ৩৬৫ = ১৩৫। যাচাই: ১৩৫ + ৩৬৫ = ৫০০।"], hint: "৩৬৫ থেকে ৪০০ পর্যন্ত ৩৫, আর ৪০০ থেকে ৫০০ পর্যন্ত ১০০।" },
    { title: "রনির ভুল", art: art("৪,৮০৫ − ২,৩৪০ = ২,৫৬৫ ?", "রনির হিসাব"), text: "বিকেলে রনি দেখতে চাইল, দুপুরের বিক্রি থেকে প্রথম ক্রেতার টাকা বাদ দিলে কত থাকে। সে লিখল <b>৪,৮০৫ − ২,৩৪০ = ২,৫৬৫</b>। মিতু যোগ করে যাচাই করল: ২,৫৬৫ + ২,৩৪০ = ৪,৯০৫। “মেলেনি!”", q: ["সঠিক উত্তর কোনটি?", ["২,৪৬৫", "২,৫৬৫", "৭,১৪৫", "২,৪৫৫"], "৪,৮০৫ − ২,৩৪০ = ২,৪৬৫। যাচাই: ২,৪৬৫ + ২,৩৪০ = ৪,৮০৫ ✓। রনি শতকের ঘরে ধার নিতে ভুলেছিল।"], hint: "শতকের ঘরে ৮ − ৩ নয়; দশকে ০ − ৪-এর জন্য শতক থেকে ১ ধার গেছে।" },
    { title: "ক্যাশবাক্সের রহস্য", art: art("☐ + ১,৫০০ = ১২,৮৫০", "ক্যাশবাক্সে মোট"), text: "সন্ধ্যায় ক্যাশবাক্সে গুনে দেখা গেল মোট <b>১২,৮৫০</b> টাকা। নানু মনে করলেন, সকালে বাক্সে খুচরা হিসেবে <b>১,৫০০</b> টাকা রেখে এসেছিলেন। তাহলে সারা দিনে বিক্রি কত হলো?", q: ["সারা দিনের বিক্রি কত?", ["১১,৩৫০", "১৪,৩৫০", "১১,৪৫০", "১২,৩৫০"], "অজানা অংশ = পুরো − জানা অংশ = ১২,৮৫০ − ১,৫০০ = ১১,৩৫০।"], hint: "পুরো টাকা ১২,৮৫০, তার মধ্যে ১,৫০০ খুচরা — বাকিটা বিক্রি।" },
    { title: "আগামী হাটের ভাবনা", art: art("১১,৩৫০ + ৯,৮২০ ≈ ?", "দুই হাটবারের বিক্রি"), text: "ফেরার পথে নানু বললেন, “গত হাটবারে বিক্রি ছিল <b>৯,৮২০</b> টাকা, আজ <b>১১,৩৫০</b>। দুই হাট মিলিয়ে মোটামুটি কত হলো, মনে মনে বল তো?” রনি এবার ভুল করল না — সে কাছের হাজারে নিয়ে হিসাব করল।", q: ["দুই হাটের মোট বিক্রি মোটামুটি কত?", ["প্রায় ২১,০০০", "প্রায় ১২,০০০", "প্রায় ৩০,০০০", "প্রায় ১৫,০০০"], "১১,৩৫০ ≈ ১১,০০০ আর ৯,৮২০ ≈ ১০,০০০ → প্রায় ২১,০০০। আসল যোগফল ২১,১৭০।"], hint: "৯,৮২০ প্রায় ১০,০০০; ১১,৩৫০ প্রায় ১১,০০০।" },
  ];

  function games(ctx, JBX) {
    const near = (ans, extra) => { const s = new Set([ans]); extra.forEach((x) => { if (s.size < 4 && x > 0 && x !== ans) s.add(x); }); let t = 1; while (s.size < 4) { s.add(ans + t * 100); t += 1; } return sh([...s]); };
    const noCarry = (a, b) => { const A = String(a).split("").reverse(), B = String(b).split("").reverse(); return Number(Array.from({ length: Math.max(A.length, B.length) }, (_, i) => ((Number(A[i] || 0) + Number(B[i] || 0)) % 10)).reverse().join("")); };
    const flipSub = (a, b) => { const A = String(a).split("").reverse(), B = String(b).split("").reverse(); return Number(A.map((d, i) => Math.abs(Number(d) - Number(B[i] || 0))).reverse().join("")); };
    return [
      { name: "যোগ দৌড়", icon: "➕", desc: "৬০ সেকেন্ডে যত পারো: দুটি সংখ্যার যোগফল কোনটি? ভুল বিকল্পগুলো সাধারণ ভুল থেকে বানানো — সাবধান!", run: (box) => JBX.timed(box, { ctx, best: "best:c4m2-add", intro: "দুটি সংখ্যা আসবে, সঠিক যোগফল বাছো। হাতের সংখ্যা ভুলো না!", make: () => {
        const a = randN(rnd(3, 5)), b = randN(rnd(3, 4)), ans = a + b;
        return { q: `<p class="jbt-num">${cb(a)} + ${cb(b)}</p>`, opts: near(ans, [noCarry(a, b), ans + 10, ans - 10, ans + 100]).map(cb), ans: cb(ans), why: `${cb(a)} + ${cb(b)} = ${cb(ans)}` };
      } }) },
      { name: "ধার দৌড়", icon: "➖", desc: "৬০ সেকেন্ডে যত পারো: সঠিক বিয়োগফল বাছো। শূন্যের ঘরে ধার খেয়াল রাখো!", run: (box) => JBX.timed(box, { ctx, best: "best:c4m2-sub", intro: "বড়ো সংখ্যা থেকে ছোট সংখ্যা বিয়োগ — সঠিক উত্তর বাছো।", make: () => {
        const a = Number(String(rnd(2, 9)) + Array.from({ length: rnd(2, 3) }, () => (Math.random() < 0.4 ? 0 : rnd(0, 9))).join("")), b = rnd(Math.floor(a / 5), a - 1), ans = a - b;
        return { q: `<p class="jbt-num">${cb(a)} − ${cb(b)}</p>`, opts: near(ans, [flipSub(a, b), ans + 10, ans - 10, ans + 100]).map(cb), ans: cb(ans), why: `${cb(a)} − ${cb(b)} = ${cb(ans)}; যাচাই ${cb(ans)} + ${cb(b)} = ${cb(a)}` };
      } }) },
      { name: "জোড়া মেলাও", icon: "🃏", desc: "কার্ড উল্টে অঙ্ক আর তার উত্তর জোড়া মেলাও। মনে মনে হিসাব করো!", run: (box) => {
        const P = sh([[375, 625], [2500, 1500], [999, 1001], [4800, 1200], [1250, 1750], [3600, 1400], [6450, 1550], [8125, 875]]).slice(0, 4).map(([x, y]) => [`${cb(x)} + ${cb(y)}`, cb(x + y)]);
        const S = sh([[10000, 4500], [5000, 2875], [1000, 375], [2000, 999]]).slice(0, 2).map(([x, y]) => [`${cb(x)} − ${cb(y)}`, cb(x - y)]);
        const pairs = [...P, ...S];
        JBX.memory(box, { ctx, pairs, best: "best:c4m2-mem" });
      } },
    ];
  }

  window.JB_PLAY["c4-math-2"] = { story: STORY, games, storyEnd: "<p>নানু খুশি হয়ে দুজনকে বললেন, “আজ থেকে তোরা আমার ‘হিসাবরক্ষক’!” 📒 গল্পের প্রতিটি অঙ্ক খাতায় আরেকবার করে দেখো।</p>" };
  window.JB_LESSONS["c4-math-2"] = { rich: true, render, hero: { scene: HERO, hello: "হাটবারে নানুর সবজির দোকানে হিসাব রাখার দায়িত্ব মিতু আর রনির! চলো, বড়ো সংখ্যা হাতে রেখে যোগ, ধার নিয়ে বিয়োগ আর উত্তর যাচাই করা শিখি।" }, _test: { work } };
})();

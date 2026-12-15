/* খুদে পাঠশালা · আমার বই — ৪র্থ শ্রেণি প্রাথমিক গণিত, অধ্যায় ৩: গুণ। থিম: “আমবাগানের সারি”।
   অধ্যায়ের বিষয় ও ক্রম NCTB পাঠ্যবই (২০২৬) অনুসারে; ব্যাখ্যা, উদাহরণ, ছবি, গল্প, খেলা ও প্রশ্ন প্রশ্নপাঠের নিজস্ব। */
(() => {
  window.JB_LESSONS = window.JB_LESSONS || {};
  window.JB_PLAY = window.JB_PLAY || {};
  const C = () => window.JBC;
  const BN = "০১২৩৪৫৬৭৮৯";
  const bn = (n) => String(n).replace(/\d/g, (d) => BN[d]);
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const sh = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const cb = (n) => { const s = String(n); if (s.length <= 3) return bn(s); const last = s.slice(-3); let r = s.slice(0, -3); const g = []; while (r.length > 2) { g.unshift(r.slice(-2)); r = r.slice(0, -2); } if (r) g.unshift(r); return bn(g.join(",") + "," + last); };
  // গুণকের এককের ঘরে ০ হলে প্রথম আংশিক গুণফল পুরোটা শূন্য হয়ে যায়, তাই কলামের গুণে এমন গুণক বাদ
  const rndMul = (lo, hi) => { let b; do b = rnd(lo, hi); while (b % 10 === 0); return b; };
  const randN = (len) => { let s = String(rnd(1, 9)); while (s.length < len) s += rnd(0, 9); return Number(s); };
  const PL = ["একক", "দশক", "শতক", "হাজার", "অযুত", "লক্ষ", "নিযুত"];

  /* ---------- দৃশ্য: আমবাগান ---------- */
  const tree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-3" y="4" width="6" height="16" fill="#7a4b28"/><circle cy="-4" r="15" fill="#2f8a4a"/><circle cx="-8" cy="2" r="10" fill="#3a9c55"/><circle cx="8" cy="1" r="10" fill="#34934f"/><circle cx="-5" cy="-2" r="3" fill="#ffc531"/><circle cx="6" cy="-8" r="3" fill="#ffb21f"/><circle cx="3" cy="4" r="3" fill="#ffc531"/></g>`;
  const HERO = `<svg viewBox="0 0 560 300" role="img" aria-label="আমবাগান: চার সারিতে ছয়টি করে আমগাছ, সামনে আমের ঝুড়ি আর মিতু-রনি; বোর্ডে লেখা ৪ সারি × ৬ গাছ">
    <rect width="560" height="300" fill="#eaf7d9"/><circle cx="500" cy="48" r="26" fill="#ffd54a"/>
    <path d="M0 120q140-30 280-6t280-8v194H0z" fill="#bfe39a"/>
    ${[0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4, 5].map((c) => tree(150 + c * 52 + r * 10, 128 + r * 34, 0.9 + r * 0.06)).join("")).join("")}
    <g transform="translate(18 18)"><rect width="200" height="64" rx="10" fill="#fffdf2" stroke="#2f8a4a" stroke-width="3"/>
      <text x="100" y="30" font-size="20" font-weight="800" text-anchor="middle" fill="#1f5a2f" font-family="'Baloo Da 2',system-ui,sans-serif">৪ সারি × ৬ গাছ</text>
      <text x="100" y="54" font-size="17" font-weight="800" text-anchor="middle" fill="#c27a00" font-family="'Baloo Da 2',system-ui,sans-serif">= কতগুলো গাছ?</text></g>
    <g transform="translate(60 232)"><path d="M-30 0h60l-8 36h-44z" fill="#b5793d"/><path d="M-30 0h60" stroke="#8a5a2b" stroke-width="4"/>${[-18, -6, 6, 18, -12, 0, 12].map((x, i) => `<circle cx="${x}" cy="${i < 4 ? -4 : -12}" r="7" fill="${i % 2 ? "#ffb21f" : "#ffc531"}"/>`).join("")}</g>
    <g transform="translate(470 196)"><rect x="-12" y="24" width="24" height="36" rx="9" fill="#f2a93b"/><circle cy="10" r="15" fill="#c98b5e"/><path d="M-16 8c-1-16 9-22 16-22s18 6 16 22c-4-7-8-10-16-10s-12 3-16 10z" fill="#2b2230"/><rect x="-9" y="58" width="7" height="20" rx="3" fill="#3a3f58"/><rect x="2" y="58" width="7" height="20" rx="3" fill="#3a3f58"/></g>
    <g transform="translate(518 196)"><rect x="-12" y="24" width="24" height="36" rx="9" fill="#3b8fd9"/><circle cy="10" r="15" fill="#c98b5e"/><path d="M-15 6c0-14 8-20 15-20s16 6 15 20c-4-6-8-8-15-8s-11 2-15 8z" fill="#2b2230"/><rect x="-9" y="58" width="7" height="20" rx="3" fill="#3a3f58"/><rect x="2" y="58" width="7" height="20" rx="3" fill="#3a3f58"/></g>
  </svg>`;

  /* এক অঙ্কের গুণকের ব্যাখ্যা (হাতে রাখাসহ) */
  function oneRow(a, d) {
    const A = String(a).split("").reverse().map(Number); let carry = 0; const say = [];
    A.forEach((x, i) => { const p = x * d + carry; say.push(`${bn(d)} × ${bn(x)}${carry ? ` + ${bn(carry)} (হাতে)` : ""} = ${bn(p)} → ${i === A.length - 1 ? bn(p) : bn(p % 10)} লিখি${i < A.length - 1 && p >= 10 ? `, ${bn(Math.floor(p / 10))} হাতে` : ""}`); carry = Math.floor(p / 10); });
    return say.join("; ");
  }
  /* কলামে গুণ: আংশিক গুণফলের সারি, তারপর যোগ */
  function mwork(a, b) {
    const B = String(b).split("").reverse().map(Number);
    const rows = B.map((d, i) => ({ d, i, val: a * d * 10 ** i }));
    const say = rows.map((r) => r.i === 0 ? `এককের অঙ্ক ${bn(r.d)} দিয়ে গুণ: ${oneRow(a, r.d)}। প্রথম সারি = ${cb(a * r.d)}।`
      : `${PL[r.i]} স্থানের অঙ্ক ${bn(r.d)}, অর্থাৎ ${cb(r.d * 10 ** r.i)} দিয়ে গুণ: আগে ডান দিকে ${bn(r.i)}টি শূন্য বসাই, তারপর ${cb(a)} × ${bn(r.d)} = ${cb(a * r.d)} লিখি → ${cb(r.val)}।`);
    if (rows.length > 1) say.push(`সারিগুলো যোগ করি: ${rows.map((r) => cb(r.val)).join(" + ")} = ${cb(a * b)}।`);
    return { rows, say, ans: a * b };
  }

  function mboard(el, ctx, get, o = {}) {
    let k = 0, a, b, w;
    const draw = () => {
      const total = w.rows.length + (w.rows.length > 1 ? 1 : 0);
      const L = String(w.ans).length + 1;
      const line = (txt, cls = "") => { const s = String(txt); const pad = L - s.length; return `<div class="jb-mrow ${cls}" style="--n:${L}">${Array.from({ length: L }, (_, j) => `<span>${j < pad ? "" : bn(s[j - pad])}</span>`).join("")}</div>`; };
      let g = `<div class="jb-mwork">` + line(a) + `<div class="jb-mrow-op">×</div>` + line(b, "is-op") + `<div class="jb-mline"></div>`;
      w.rows.forEach((r, i) => { g += i < k ? line(r.val, i === k - 1 && k <= w.rows.length ? "is-now" : "") : line("", "is-blank"); });
      if (w.rows.length > 1) g += `<div class="jb-mline"></div>` + (k > w.rows.length ? line(w.ans, "is-ans") : line("", "is-blank"));
      g += `</div>`;
      el.innerHTML = `<p class="jb-colw-sum">${cb(a)} × ${cb(b)} = ${k >= total ? `<b>${cb(w.ans)}</b>` : "?"}</p>${g}<p class="jb-colw-say" aria-live="polite">${k === 0 ? "গুণকের এককের অঙ্ক থেকে শুরু। “পরের ধাপ” চাপো।" : w.say[k - 1]}</p>`
        + `<p class="jb-colw-bar"><button type="button" class="jr-pill" data-step ${k >= total ? "disabled" : ""}>পরের ধাপ →</button> <button type="button" class="jr-pill" data-all>সব ধাপ</button> <button type="button" class="jr-pill" data-new>নতুন গুণ</button></p>`
        + (o.own ? `<details class="jb-own"><summary>নিজের সংখ্যা দিয়ে দেখি</summary><p><label>গুণ্য <input inputmode="numeric" maxlength="4" data-oa value="${bn(a)}"></label> × <label>গুণক <input inputmode="numeric" maxlength="3" data-ob value="${bn(b)}"></label> <button type="button" class="jr-pill" data-go>দেখাও</button></p><p class="jb-small" data-err></p></details>` : "");
      el.querySelector("[data-step]").onclick = () => { k = Math.min(total, k + 1); ctx.tone(true); draw(); };
      el.querySelector("[data-all]").onclick = () => { k = total; draw(); };
      el.querySelector("[data-new]").onclick = () => start(...get());
      el.querySelector("[data-go]")?.addEventListener("click", () => {
        const x = Number(C().toEn(el.querySelector("[data-oa]").value).replace(/\D/g, "")), y = Number(C().toEn(el.querySelector("[data-ob]").value).replace(/\D/g, ""));
        if (!x || !y) { el.querySelector("[data-err]").textContent = "দুটি ঘরেই সংখ্যা লেখো (গুণ্য ৪ অঙ্ক, গুণক ৩ অঙ্ক পর্যন্ত)।"; return; }
        start(x, y, true);
      });
    };
    const start = (x, y, open) => { a = x; b = y; w = mwork(a, b); k = 0; draw(); if (open) el.querySelector(".jb-own")?.setAttribute("open", ""); };
    start(...get());
  }

  /* ক্ষেত্র মডেল: সংখ্যা ভেঙে আয়তক্ষেত্রে আংশিক গুণফল */
  const split = (n) => String(n).split("").map((d, i, s) => Number(d) * 10 ** (s.length - 1 - i)).filter((x) => x > 0);
  function area(el, ctx) {
    let a = 23, b = 14;
    const draw = () => {
      const A = split(a), B = split(b);
      const parts = B.map((y) => A.map((x) => x * y));
      el.innerHTML = `<p class="jb-area-in"><label>প্রথম সংখ্যা <select data-a>${[12, 15, 23, 34, 46, 58, 125, 243, 316].map((x) => `<option value="${x}" ${x === a ? "selected" : ""}>${bn(x)}</option>`).join("")}</select></label> × <label>দ্বিতীয় সংখ্যা <select data-b>${[3, 6, 8, 12, 14, 25, 36, 47].map((x) => `<option value="${x}" ${x === b ? "selected" : ""}>${bn(x)}</option>`).join("")}</select></label></p>`
        + `<div class="jb-area" style="--c:${A.length}"><span></span>${A.map((x) => `<span class="jb-area-h">${cb(x)}</span>`).join("")}`
        + B.map((y, r) => `<span class="jb-area-h">${cb(y)}</span>${A.map((x, c) => `<span class="jb-area-cell" style="--h:${(r * 3 + c) % 4}"><small>${cb(x)} × ${cb(y)}</small><b>${cb(parts[r][c])}</b></span>`).join("")}`).join("") + `</div>`
        + `<p class="jb-area-sum">${parts.flat().map(cb).join(" + ")} = <b>${cb(a * b)}</b></p><p class="jb-small">${cb(a)}-কে ${A.map(cb).join(" + ")} আর ${cb(b)}-কে ${B.map(cb).join(" + ")} — এভাবে ভেঙে প্রতিটি ছোট ঘরের গুণফল বের করে যোগ করলেই পুরো গুণফল।</p>`;
      el.querySelector("[data-a]").onchange = (e) => { a = Number(e.target.value); draw(); };
      el.querySelector("[data-b]").onchange = (e) => { b = Number(e.target.value); draw(); };
    };
    draw();
  }

  /* ---------- বিষয়বস্তু ---------- */
  const OUTCOMES = [
    "গুণ্য, গুণক আর গুণফল চিনে বলতে পারব; ১০, ১০০ আর ১০০০ দিয়ে মুহূর্তে গুণ করতে পারব।",
    "গুণের নিয়মগুলো (ক্রম বদলালেও গুণফল একই, ১ ও ০ দিয়ে গুণ, সুবিধামতো জোড়া) কাজে লাগাতে পারব।",
    "সংখ্যা ভেঙে (ক্ষেত্র মডেলে) গুণ করার কারণ বুঝতে পারব।",
    "তিন অঙ্কের সংখ্যাকে দুই অঙ্কের সংখ্যা দিয়ে কলামে গুণ করতে পারব।",
    "তিন বা চার অঙ্কের সংখ্যাকে তিন অঙ্কের সংখ্যা দিয়ে গুণ করতে আর আনুমানিক গুণফল দিয়ে উত্তর যাচাই করতে পারব।",
    "কথায় লেখা সমস্যায় কখন গুণ করতে হয় বুঝে সমাধান করতে পারব।",
  ];
  const WARMUP = [
    ["৭ × ৮ = ?", ["৫৬", "৫৪", "৬৪", "৪৮"], "সাতের নামতা: ৭ × ৮ = ৫৬।"],
    ["৪৬ × ৩ = ?", ["১৩৮", "১২৮", "১৪৮", "১২৯"], "৩ × ৬ = ১৮ (৮ লিখি, ১ হাতে); ৩ × ৪ + ১ = ১৩।"],
    ["৫ + ৫ + ৫ + ৫ + ৫ + ৫ কে গুণ আকারে লিখলে কোনটি?", ["৫ × ৬", "৬ × ৬", "৫ × ৫", "৫ + ৬"], "একই সংখ্যা ৬ বার যোগ = ৫ × ৬ = ৩০।"],
  ];
  const FINAL = [
    ["সহজ", "৩৪৮ × ১০০ = ?", ["৩৪,৮০০", "৩,৪৮০", "৩,৪৮,০০০", "৩৪৮"], "১০০ দিয়ে গুণ করলে ডান দিকে দুটি শূন্য বসে।"],
    ["সহজ", "৯৩৬ × ১ = ?", ["৯৩৬", "১", "০", "৯৩৭"], "১ দিয়ে গুণ করলে সংখ্যা একই থাকে।"],
    ["সহজ", "৫৭৮ × ০ = ?", ["০", "৫৭৮", "১", "৫৭৮০"], "০ দিয়ে গুণ করলে গুণফল সবসময় ০।"],
    ["সহজ", "২৫ × ১৮ = ৪৫০ হলে ১৮ × ২৫ = ?", ["৪৫০", "৪৩", "১৮২৫", "২৫১৮"], "ক্রম বদলালেও গুণফল একই থাকে।"],
    ["মাঝারি", "৩০০ × ৪০ = ?", ["১২,০০০", "১,২০০", "১,২০,০০০", "৭০০"], "৩ × ৪ = ১২, তারপর মোট তিনটি শূন্য: ১২,০০০।"],
    ["মাঝারি", "২৫ × ৭ × ৪ সবচেয়ে সহজে কীভাবে করা যায়?", ["(২৫ × ৪) × ৭ = ১০০ × ৭ = ৭০০", "(২৫ × ৭) × ৪ = ১৭৫ × ৪", "২৫ + ৭ + ৪ = ৩৬", "২৫ × ৭৪"], "গুণের ক্রম বদলানো যায়; ২৫ × ৪ = ১০০ আগে করলে হিসাব খুব সহজ।"],
    ["মাঝারি", "৩৪৭ × ২৬ = ?", ["৯,০২২", "৮,৯২২", "২,৭৭৬", "৯,১২২"], "৩৪৭ × ৬ = ২,০৮২ আর ৩৪৭ × ২০ = ৬,৯৪০; যোগ ৯,০২২।"],
    ["মাঝারি", "৪৫ × ৩২ এর ক্ষেত্র মডেলে কোন চারটি ঘর হবে?", ["৪০×৩০, ৫×৩০, ৪০×২, ৫×২", "৪×৩, ৫×২, ৪×২, ৫×৩", "৪৫×৩, ৪৫×২", "৪০×৩২, ৫×৩২, ৪৫"], "৪৫ = ৪০ + ৫ আর ৩২ = ৩০ + ২। প্রতিটি অংশ অন্যটির প্রতিটি অংশের সাথে গুণ।"],
    ["মাঝারি", "প্রতি বাক্সে ২৪টি ডিম থাকে। ১৩৫টি বাক্সে মোট কতটি ডিম?", ["৩,২৪০", "৩,১৪০", "১৫৯", "৮১০"], "১৩৫ × ২৪ = ১৩৫ × ৪ + ১৩৫ × ২০ = ৫৪০ + ২,৭০০ = ৩,২৪০।"],
    ["মাঝারি", "৪৯৮ × ২১ এর গুণফল মোটামুটি কত?", ["প্রায় ১০,০০০", "প্রায় ১,০০০", "প্রায় ১,০০,০০০", "প্রায় ৫,০০০"], "৫০০ × ২০ = ১০,০০০। আসল গুণফল ১০,৪৫৮।"],
    ["চ্যালেঞ্জ", "২,৩০৫ × ১২৪ = ?", ["২,৮৫,৮২০", "২,৮৪,৮২০", "৩৬,৮৮০", "২,৮৫,৭২০"], "২,৩০৫ × ৪ = ৯,২২০; × ২০ = ৪৬,১০০; × ১০০ = ২,৩০,৫০০। যোগ ২,৮৫,৮২০।"],
    ["চ্যালেঞ্জ", "রনি ৩২৪ × ২৩ করতে গিয়ে দ্বিতীয় সারিতে শূন্য না বসিয়ে ৬৪৮ লিখেছে। সঠিক গুণফল কত?", ["৭,৪৫২", "১,৬২০", "৬,৪৮০", "৭,৩৫২"], "দ্বিতীয় সারি আসলে ৩২৪ × ২০ = ৬,৪৮০। ৯৭২ + ৬,৪৮০ = ৭,৪৫২।"],
  ];
  const MISTAKES = [
    ["দ্বিতীয় সারিতে শূন্য ভুলে যাওয়া", "দশকের অঙ্ক দিয়ে গুণ মানে আসলে ১০-এর গুণিতক দিয়ে গুণ। তাই দ্বিতীয় সারির এককের ঘরে ০ বসাতেই হবে, তৃতীয় সারিতে দুটি ০।"],
    ["হাতের সংখ্যা আগে যোগ করা", "৭ × ৬ + ৩ (হাতে) — আগে গুণ, তারপর হাতের সংখ্যা যোগ। আগে ৬ + ৩ করে ৭ দিয়ে গুণ করলে ভুল।"],
    ["শূন্যের সংখ্যা গুনতে ভুল", "৪০০ × ৫০ — ৪ × ৫ = ২০, তার সাথে গুণ্য ও গুণকের মোট তিনটি শূন্য: ২০,০০০। ২০-এর নিজের শূন্যটাও আলাদা!"],
    ["০ দিয়ে গুণে সংখ্যা রেখে দেওয়া", "যেকোনো সংখ্যা × ০ = ০। আর যেকোনো সংখ্যা × ১ = সেই সংখ্যা। এ দুটো গুলিয়ে ফেলো না।"],
  ];
  const CAN = ["গুণ্য, গুণক, গুণফল চিনি", "১০, ১০০, ১০০০ দিয়ে মুখে মুখে গুণ করতে পারি", "শূন্যযুক্ত সংখ্যা (৩০০ × ৪০) সহজে গুণ করতে পারি", "সংখ্যা ভেঙে ক্ষেত্র মডেলে গুণ বুঝি", "তিন অঙ্ক × দুই অঙ্ক কলামে গুণ করতে পারি", "তিন/চার অঙ্ক × তিন অঙ্ক গুণ করতে পারি", "আনুমানিক গুণফল দিয়ে উত্তর যাচাই করি", "কথার অঙ্কে কখন গুণ বুঝতে পারি"];
  const PLAN = [
    ["দিন ১", "আগে যাচাই + পাঠ ১ (১০, ১০০, ১০০০ দিয়ে গুণ)", "ঘরে ১০ টাকার, ১০০ টাকার নোট গুনে মোট টাকা হিসাব করা।"],
    ["দিন ২", "পাঠ ২ ও ৩ (গুণের নিয়ম, ক্ষেত্র মডেল)", "খাতায় ছক কেটে ২৩ × ১৪ ক্ষেত্র মডেলে করা।"],
    ["দিন ৩", "পাঠ ৪ (তিন অঙ্ক × দুই অঙ্ক)", "প্রতিদিন ৫টি গুণ; একটি অভিভাবক মিলিয়ে দেখবেন।"],
    ["দিন ৪", "পাঠ ৫ (তিন/চার অঙ্ক × তিন অঙ্ক, আনুমানিক)", "দোকানে এক ডজন/এক বাক্সের দাম দেখে অনেক বাক্সের দাম হিসাব।"],
    ["দিন ৫", "পাঠ ৬ + গল্প + খেলা + চূড়ান্ত যাচাই", "আরও অনুশীলনের পাতা থেকে ১০টি গুণ।"],
  ];
  const WORDP = [
    () => { const r = rnd(12, 48), c = rnd(15, 65); return [`একটি অডিটোরিয়ামে ${bn(r)}টি সারিতে প্রতি সারিতে ${bn(c)}টি চেয়ার। মোট কতটি চেয়ার?`, r * c, `সমান সমান সারি — গুণ: ${bn(r)} × ${bn(c)} = ${cb(r * c)}।`]; },
    () => { const p = rnd(120, 480), n = rnd(12, 45); return [`একটি গল্পের বইয়ের দাম ${cb(p)} টাকা। একটি পাঠাগারের জন্য ${bn(n)}টি বই কিনলে মোট দাম কত?`, p * n, `একটির দাম × সংখ্যা: ${cb(p)} × ${bn(n)} = ${cb(p * n)} টাকা।`]; },
    () => { const d = rnd(115, 365), k = rnd(12, 28); return [`একটি বাস প্রতিদিন ${cb(d)} কিলোমিটার চলে। ${bn(k)} দিনে বাসটি কত কিলোমিটার চলবে?`, d * k, `প্রতিদিন সমান পথ — গুণ: ${cb(d)} × ${bn(k)} = ${cb(d * k)} কিলোমিটার।`]; },
    () => { const s = rnd(105, 750), m = rnd(102, 245); return [`একটি কারখানায় প্রতি ঘণ্টায় ${cb(s)}টি বোতল তৈরি হয়। ${cb(m)} ঘণ্টায় কতটি বোতল তৈরি হবে?`, s * m, `${cb(s)} × ${cb(m)} = ${cb(s * m)}টি বোতল।`]; },
    () => { const b = rnd(18, 36), e = rnd(125, 480); return [`একটি স্কুলের প্রত্যেক শিক্ষার্থী বৃক্ষমেলার জন্য ${bn(b)} টাকা দিল। শিক্ষার্থী ${cb(e)} জন হলে মোট কত টাকা উঠল?`, b * e, `${cb(e)} × ${bn(b)} = ${cb(b * e)} টাকা।`]; },
  ];

  /* ---------- রেন্ডার ---------- */
  function render(ctx) {
    const { root, esc, head, foot, lessonId } = ctx;
    const J = C(); const PLAY = window.JB_PLAY[lessonId];
    document.querySelector("main")?.classList.add("jb-th-c4m3");
    const mcq = (q, o, n, w) => J.mcq(esc, q, o, n, w);
    const think = (q, a) => `<details class="jb-think"><summary>🤔 আগে ভাবো: ${q}</summary><p>${a}</p></details>`;
    const steps = ["আগে যাচাই", "পাঠ ১", "পাঠ ২", "পাঠ ৩", "পাঠ ৪", "পাঠ ৫", "পাঠ ৬", "চূড়ান্ত যাচাই"];

    root.innerHTML = head
      + `<nav class="jb-path" aria-label="অধ্যায়ের ধাপ">${steps.map((s, i) => `<a href="#s${i}">${s}</a>`).join("")}<a href="#story">📖 গল্প</a><a href="#games">🎮 খেলা</a><a href="#more">✍️ আরও অনুশীলন</a></nav>`
      + `<section class="jb-sec jb-outcomes"><h2>এই অধ্যায় শেষে আমি পারব</h2><ol>${OUTCOMES.map((o) => `<li>${esc(o)}</li>`).join("")}</ol>`
      + `<p class="jb-meta"><span>⏱ মোট ৫ দিন, রোজ ২০–২৫ মিনিট</span><span>📌 আগে জানা দরকার: ১০ পর্যন্ত নামতা, অধ্যায় ২-এর যোগ</span><span>📒 খাতা-পেনসিল পাশে রাখো</span></p></section>`

      + `<section class="jb-sec" id="s0"><h2>আগে যাচাই করি</h2><p class="jb-note">নামতা আর ৩য় শ্রেণির গুণ মনে আছে তো?</p>`
      + WARMUP.map((w, i) => mcq(w[0], w[1], "w" + i, w[2])).join("") + `<p class="jb-result" data-warm hidden></p></section>`

      /* পাঠ ১ */
      + `<section class="jb-sec jb-lesson" id="s1"><p class="jb-step">পাঠ ১</p><h2>গুণের নাম আর ১০, ১০০, ১০০০ দিয়ে গুণ</h2>`
      + think("এক ঝুড়িতে ১০০টি আম। ৩৭টি ঝুড়িতে কতটি আম? খাতায় লম্বা গুণ না করে বলতে পারো?", "৩৭ × ১০০ = <b>৩,৭০০</b>। ১০০ দিয়ে গুণ মানে ৩৭-এর ডান দিকে দুটি শূন্য বসানো — কারণ প্রতিটি অঙ্ক দুই ঘর বাঁয়ে সরে যায় (একক → শতক)।")
      + `<div class="jb-terms"><span><b>গুণ্য</b> ৩৭</span><span>×</span><span><b>গুণক</b> ১০০</span><span>=</span><span><b>গুণফল</b> ৩,৭০০</span></div>`
      + `<p>যে সংখ্যাকে গুণ করা হয় সেটি <b>গুণ্য</b>, যে সংখ্যা দিয়ে গুণ করা হয় সেটি <b>গুণক</b>। গুণ আসলে একই সংখ্যা বারবার যোগের ছোট রূপ।</p>`
      + `<h3>শূন্যের যন্ত্র</h3><p class="jb-note">একটি সংখ্যা বেছে বোতাম চাপো — দেখো অঙ্কগুলো কীভাবে বাঁয়ে সরে আর ডানে শূন্য বসে।</p><div class="jb-zero" data-zero></div>`
      + `<ul class="jb-facts"><li>× ১০ → ডানে একটি শূন্য</li><li>× ১০০ → ডানে দুটি শূন্য</li><li>× ১,০০০ → ডানে তিনটি শূন্য</li></ul>`
      + mcq("৫০৬ × ১,০০০ = ?", ["৫,০৬,০০০", "৫০,৬০০", "৫,০৬০", "৫০,৬০,০০০"], "l1a", "তিনটি শূন্য বসাই: ৫০৬০০০ = ৫,০৬,০০০।") + `</section>`

      /* পাঠ ২ */
      + `<section class="jb-sec jb-lesson" id="s2"><p class="jb-step">পাঠ ২</p><h2>গুণের মজার নিয়ম</h2>`
      + think("বাগানে ৪ সারিতে ৬টি করে গাছ, আর পাশের বাগানে ৬ সারিতে ৪টি করে গাছ। কোন বাগানে গাছ বেশি?", "দুটিতেই সমান — <b>২৪টি</b>। ৪ × ৬ = ৬ × ৪। বাগানটা ঘুরিয়ে দেখলেই সারি আর কলাম বদলে যায়, গাছ তো একই থাকে!")
      + `<div class="jb-rulegrid">
          <div><h3>🔄 ক্রম বদলালেও গুণফল একই</h3><p class="jb-big">৪ × ৬ = ৬ × ৪ = ২৪</p><div class="jb-dots" aria-hidden="true">${"<span>🥭</span>".repeat(24)}</div></div>
          <div><h3>1️⃣ ১ দিয়ে গুণ</h3><p class="jb-big">৯৩৬ × ১ = ৯৩৬</p><p>একবার নিলে সংখ্যা যা ছিল তা-ই।</p></div>
          <div><h3>0️⃣ ০ দিয়ে গুণ</h3><p class="jb-big">৯৩৬ × ০ = ০</p><p>একবারও না নিলে কিছুই থাকে না।</p></div>
          <div><h3>🤝 সুবিধামতো জোড়া</h3><p class="jb-big">২৫ × ৭ × ৪ = (২৫ × ৪) × ৭ = ৭০০</p><p>তিনটি সংখ্যা গুণে যেকোনো দুটি আগে করা যায়।</p></div>
          <div><h3>0️⃣0️⃣ শূন্যযুক্ত সংখ্যা</h3><p class="jb-big">৩০০ × ৪০ = ৩ × ৪ = ১২, তারপর ০০০ → ১২,০০০</p><p>আগে শূন্য ছাড়া অঙ্কগুলো গুণ, তারপর মোট যতটি শূন্য, ততটি বসাও।</p></div>
        </div>`
      + mcq("৫০ × ৬০ = ?", ["৩,০০০", "৩০০", "৩০,০০০", "১১০"], "l2a", "৫ × ৬ = ৩০, তার সাথে আরও দুটি শূন্য: ৩,০০০।")
      + mcq("২ × ৮৭ × ৫ = ? (সহজ জোড়া খোঁজো)", ["৮৭০", "৮৭০০", "১৭৪", "৪৩৫"], "l2b", "২ × ৫ = ১০; ১০ × ৮৭ = ৮৭০।") + `</section>`

      /* পাঠ ৩ */
      + `<section class="jb-sec jb-lesson" id="s3"><p class="jb-step">পাঠ ৩</p><h2>সংখ্যা ভেঙে গুণ: ক্ষেত্র মডেল</h2>`
      + think("২৩ × ১৪ — বড়ো লাগছে? ২৩-কে ২০ আর ৩-এ, ১৪-কে ১০ আর ৪-এ ভাঙলে কোন চারটি ছোট গুণ পাবে?", "২০ × ১০ = ২০০, ৩ × ১০ = ৩০, ২০ × ৪ = ৮০, ৩ × ৪ = ১২। যোগ করলে <b>৩২২</b>।")
      + `<p>একটি আয়তাকার আমবাগানের এক বাহুতে ২৩টি, অন্য বাহুতে ১৪টি গাছ ধরো। বাগানটাকে স্থানীয় মান অনুযায়ী চার টুকরো করলে প্রতিটি টুকরোর গাছ সহজে গোনা যায়। নিচে সংখ্যা বদলে দেখো:</p><div data-area></div>`
      + `<div class="jb-example"><h3>কেন কলামের গুণ ঠিক কাজ করে?</h3><p>কলামে ৩৪৭ × ২৬ করার সময় প্রথম সারি = ৩৪৭ × ৬, দ্বিতীয় সারি = ৩৪৭ × ২০। এটাই ক্ষেত্র মডেলের দুটি টুকরো — তাই দ্বিতীয় সারির এককে ০ বসে।</p></div>`
      + mcq("৩৪ × ১২ ক্ষেত্র মডেলে করলে আংশিক গুণফলগুলো কী কী?", ["৩০০, ৪০, ৬০, ৮", "৩০, ৪, ১০, ২", "৩৪০, ৬৮", "৩০০, ৪০০, ৬০, ৮০"], "l3a", "৩০×১০=৩০০, ৪×১০=৪০, ৩০×২=৬০, ৪×২=৮; যোগ ৪০৮।") + `</section>`

      /* পাঠ ৪ */
      + `<section class="jb-sec jb-lesson" id="s4"><p class="jb-step">পাঠ ৪</p><h2>তিন অঙ্ক × দুই অঙ্ক — কলামে গুণ</h2>`
      + think("প্রতি ঝুড়িতে ৩৪৭টি লিচু। ২৬টি ঝুড়িতে কতটি লিচু?", "৩৪৭ × ৬ = ২,০৮২ আর ৩৪৭ × ২০ = ৬,৯৪০। যোগ করলে <b>৯,০২২</b>টি লিচু।")
      + `<ol class="jb-rules"><li>গুণ্য ওপরে, গুণক নিচে — একক বরাবর।</li><li><b>প্রথম সারি:</b> গুণকের এককের অঙ্ক দিয়ে পুরো গুণ্য গুণ করি (হাতে রেখে)।</li><li><b>দ্বিতীয় সারি:</b> এককের ঘরে <b>০</b> বসিয়ে গুণকের দশকের অঙ্ক দিয়ে গুণ করি।</li><li>দুই সারি যোগ করি — সেটিই গুণফল।</li></ol>`
      + `<h3>বাগানের খাতায় ধাপে ধাপে</h3><div class="jb-board" data-m2></div>`
      + `<h3>নিজে করো</h3><div data-qa4></div></section>`

      /* পাঠ ৫ */
      + `<section class="jb-sec jb-lesson" id="s5"><p class="jb-step">পাঠ ৫</p><h2>বড়ো গুণ: তিন অঙ্কের গুণক আর আনুমানিক গুণফল</h2>`
      + think("২,৩০৫ × ১২৪ করতে কয়টি সারি লাগবে? তৃতীয় সারির ডানে কয়টি শূন্য?", "গুণকের তিনটি অঙ্ক, তাই <b>তিনটি সারি</b>। তৃতীয় সারি আসলে ১০০ দিয়ে গুণ, তাই ডানে <b>দুটি শূন্য</b>। উত্তর ২,৮৫,৮২০।")
      + `<div class="jb-board" data-m3></div>`
      + `<div class="jb-example"><h3>আনুমানিক গুণফল: উত্তর কি ঠিক পথে?</h3><p>দুটি সংখ্যাকে কাছের ১০, ১০০ বা ১,০০০-এ নিয়ে গুণ করি: ৪৯৮ × ২১ ≈ ৫০০ × ২০ = <b>১০,০০০</b>। আসল উত্তর ১০,৪৫৮ — কাছাকাছি। কেউ ১,০৪৫ বা ১,০৪,৫৮০ লিখলে সাথে সাথে বোঝা যাবে শূন্যের হিসাবে গোলমাল।</p></div>`
      + mcq("৬১২ × ৩৯ এর উত্তর মোটামুটি কোনটির কাছাকাছি?", ["২৪,০০০", "২,৪০০", "২,৪০,০০০", "১৮,০০০"], "l5a", "৬০০ × ৪০ = ২৪,০০০। আসল গুণফল ২৩,৮৬৮।")
      + `<h3>নিজে করো</h3><div data-qa5></div></section>`

      /* পাঠ ৬ */
      + `<section class="jb-sec jb-lesson" id="s6"><p class="jb-step">পাঠ ৬</p><h2>কথার অঙ্কে গুণ</h2>`
      + `<div class="jb-two"><div><h3>✖️ গুণ বোঝায় যখন…</h3><p>সমান সমান দল বা সারি; “প্রতিটিতে”, “প্রতিদিন”, “একটির দাম … হলে অনেকগুলোর দাম”, “… গুণ”।</p></div><div><h3>🧭 সমাধানের তিন ধাপ</h3><p>১) প্রতি দলে কত? ২) কয়টি দল? ৩) দলে কত × দলের সংখ্যা = মোট। শেষে আনুমানিক হিসাবে মিলিয়ে নাও।</p></div></div>`
      + `<h3>কথার অঙ্ক সমাধান করো</h3><div data-qa6></div></section>`

      + `<section class="jb-sec jb-story" id="story"><p class="jb-step">গল্প</p><h2>📖 আমবাগানের হিসাব</h2><p class="jb-note">জ্যৈষ্ঠ মাসে মিতু আর রনি গেল চাচার আমবাগানে। প্রতিটি পাতা পড়ে প্রশ্নের উত্তর দিলে পরের পাতা খুলবে।</p><div data-story></div></section>`
      + `<section class="jb-sec jb-arena" id="games"><p class="jb-step">খেলার মাঠ</p><h2>🎮 খেলতে খেলতে অনুশীলন</h2><div data-arena></div></section>`
      + `<section class="jb-sec jb-mistakes"><h2>যে ভুলগুলো সাবধানে এড়াব</h2><div class="jb-mgrid">${MISTAKES.map(([t, d]) => `<div><h3>⚠️ ${esc(t)}</h3><p>${esc(d)}</p></div>`).join("")}</div></section>`
      + `<section class="jb-sec jb-game" id="s7"><h2>চূড়ান্ত যাচাই: ${bn(FINAL.length)}টি প্রশ্ন</h2><p class="jb-note">সহজ → মাঝারি → চ্যালেঞ্জ। প্রতিটির পর ব্যাখ্যা দেখাবে। ১০টি বা বেশি ঠিক হলে স্টিকার!</p><div data-final></div></section>`
      + `<section class="jb-sec jb-more" id="more"><p class="jb-step">আরও অনুশীলন</p><h2>✍️ খাতায় করার পাতা</h2><p class="jb-note">স্তর বেছে নাও। প্রতিবার নতুন ১০টি গুণ আসবে। খাতায় করে তারপর “উত্তর দেখাও” চাপো। চাইলে প্রিন্ট করে নাও।</p><div data-sheet></div></section>`
      + `<section class="jb-sec"><h2>আমি পারি ✓</h2><p class="jb-note">নিজে যাচাই করে টিক দাও।</p><div class="jb-can">${CAN.map((c, i) => `<label><input type="checkbox" data-can-i="${i}"> ${esc(c)}</label>`).join("")}</div></section>`
      + `<section class="jb-sec jb-home"><h2>অভিভাবক ও শিক্ষকের জন্য: ৫ দিনের পরিকল্পনা</h2>
        <div class="jb-table" role="table">${PLAN.map(([d, a, h]) => `<div role="row"><b role="cell">${d}</b><span role="cell">${esc(a)}</span><span role="cell">🏠 ${esc(h)}</span></div>`).join("")}</div>
        <h3>শ্রেণিকক্ষে পড়ানোর ধাপ</h3><ol class="jb-rules"><li><b>সারি দিয়ে শুরু:</b> বেঞ্চ বা খাতার ছক দিয়ে সারি × কলাম দেখান; ৪ × ৬ আর ৬ × ৪ একই কেন, শিক্ষার্থীরা নিজে বলুক।</li><li><b>শূন্যের রহস্য:</b> স্থানীয় মানের ঘরে সংখ্যা লিখে ×১০ করলে অঙ্ক এক ঘর বাঁয়ে সরে — বোর্ডে সরিয়ে দেখান।</li><li><b>ক্ষেত্র মডেল থেকে কলাম:</b> একই গুণ আগে ক্ষেত্র মডেলে, তারপর কলামে করে দুটোর সারি মিলিয়ে দেখান।</li><li><b>অনুমান আগে:</b> প্রতিটি বড়ো গুণের আগে শিক্ষার্থীরা আনুমানিক উত্তর লিখবে, শেষে মিলাবে।</li></ol>
        <p>বাড়িতে: দোকানের দামের তালিকা দিয়ে খেলা — “এক কেজি চালের দাম ৬৫ টাকা হলে ২৫ কেজির দাম কত?” শিশু আগে অনুমান বলুক, তারপর খাতায় করুক।</p></section>`
      + foot;

    J.wire(root, ctx, { warmOut: "[data-warm]", warmAll: "চমৎকার! নামতা পাকা। এবার পাঠ ১।", warmSome: "নামতাগুলো একবার ঝালিয়ে নাও, তারপর পাঠ ১ শুরু করো।" });

    /* শূন্যের যন্ত্র */
    const zero = root.querySelector("[data-zero]"); let zn = 37, zm = 1;
    const drawZero = () => {
      const r = zn * zm, s = String(r), L = Math.max(s.length, 7);
      zero.innerHTML = `<div class="jr-levels" role="group" aria-label="সংখ্যা">${[37, 506, 4, 82, 1250].map((x) => `<button type="button" data-zn="${x}" aria-pressed="${x === zn}">${cb(x)}</button>`).join("")}</div>`
        + `<div class="jb-ladder jb-zero-row">${Array.from({ length: L }, (_, j) => { const i = L - 1 - j; const d = s.length > i ? s[s.length - 1 - i] : ""; return `<span class="${d === "" ? "is-empty" : i < String(zm).length - 1 ? "is-zero" : ""}"><small>${PL[i] || "কোটি"}</small><b>${d === "" ? "" : bn(d)}</b></span>`; }).join("")}</div>`
        + `<p class="jb-zero-out">${cb(zn)} × ${cb(zm)} = <b>${cb(r)}</b></p>`
        + `<div class="jr-levels" role="group" aria-label="গুণক">${[1, 10, 100, 1000].map((m) => `<button type="button" data-zm="${m}" aria-pressed="${m === zm}">× ${cb(m)}</button>`).join("")}</div>`;
      zero.querySelectorAll("[data-zn]").forEach((b) => (b.onclick = () => { zn = Number(b.dataset.zn); drawZero(); }));
      zero.querySelectorAll("[data-zm]").forEach((b) => (b.onclick = () => { zm = Number(b.dataset.zm); ctx.tone(true); drawZero(); }));
    };
    drawZero();
    area(root.querySelector("[data-area]"), ctx);
    mboard(root.querySelector("[data-m2]"), ctx, () => [randN(3), rndMul(12, 98)], { own: true });
    mboard(root.querySelector("[data-m3]"), ctx, () => [Math.random() < 0.5 ? randN(3) : randN(4), rndMul(102, 498)]);
    const qaMul = (fa, fb) => () => { const a = fa(), b = fb(), w = mwork(a, b); return { q: `<p class="jb-qa-big">${cb(a)} × ${cb(b)} = ?</p>`, a: a * b, steps: `<ol>${w.say.map((x) => `<li>${x}</li>`).join("")}</ol>` }; };
    J.answerBox(root.querySelector("[data-qa4]"), ctx, qaMul(() => randN(3), () => rndMul(12, 98)));
    J.answerBox(root.querySelector("[data-qa5]"), ctx, qaMul(() => (Math.random() < 0.5 ? randN(3) : randN(4)), () => rndMul(102, 345)));
    J.answerBox(root.querySelector("[data-qa6]"), ctx, () => { const [q, a, why] = WORDP[rnd(0, WORDP.length - 1)](); return { q: `<p class="jb-qa-story">${q}</p>`, a, steps: why }; });

    J.sheet(root.querySelector("[data-sheet]"), ctx, (lv) => {
      if (lv === 1) { const t = rnd(0, 2); if (t === 0) { const a = randN(rnd(2, 3)), m = [10, 100, 1000][rnd(0, 2)]; return { q: `${cb(a)} × ${cb(m)} = ☐`, a: cb(a * m) }; } if (t === 1) { const a = rnd(2, 9) * 10 ** rnd(1, 2), b = rnd(2, 9) * 10 ** rnd(1, 2); return { q: `${cb(a)} × ${cb(b)} = ☐`, a: cb(a * b) }; } const a = randN(3), b = rnd(2, 9); return { q: `${cb(a)} × ${bn(b)} = ☐`, a: cb(a * b) }; }
      if (lv === 2) { const a = randN(3), b = rndMul(12, 98); return { q: `${cb(a)} × ${bn(b)} = ☐`, a: cb(a * b) }; }
      if (Math.random() < 0.3) { const [q, a] = WORDP[rnd(0, WORDP.length - 1)](); return { q, a: cb(a) }; }
      const a = Math.random() < 0.5 ? randN(3) : randN(4), b = rndMul(102, 498); return { q: `${cb(a)} × ${cb(b)} = ☐`, a: cb(a * b) };
    });

    J.finalTest(root.querySelector("[data-final]"), ctx, FINAL, 10);
    if (window.JBX) {
      window.JBX.story(root.querySelector("[data-story]"), { ctx, id: lessonId + "-story", pages: PLAY.story, endHtml: PLAY.storyEnd });
      window.JBX.arena(root.querySelector("[data-arena]"), PLAY.games(ctx, window.JBX));
    }
    J.can(root, ctx);
  }

  /* ---------- গল্প: আমবাগানের হিসাব ---------- */
  const art = (board, sub = "") => `<svg viewBox="0 0 400 230" role="img" aria-label="আমবাগানের ছবি, বোর্ডে লেখা: ${board}">
    <rect width="400" height="230" fill="#eaf7d9"/><path d="M0 130q100-20 200-4t200-6v110H0z" fill="#bfe39a"/>
    ${[0, 1, 2].map((r) => [0, 1, 2, 3, 4].map((c) => tree(210 + c * 38 + r * 6, 120 + r * 30, 0.7 + r * 0.06)).join("")).join("")}
    <g transform="translate(14 14)"><rect width="190" height="${sub ? 70 : 52}" rx="10" fill="#fffdf2" stroke="#2f8a4a" stroke-width="3"/>
      <text x="95" y="32" font-size="${board.length > 20 ? 15 : board.length > 14 ? 18 : 22}" font-weight="800" text-anchor="middle" fill="#1f5a2f" font-family="'Baloo Da 2',system-ui,sans-serif">${board}</text>
      ${sub ? `<text x="95" y="56" font-size="13" text-anchor="middle" fill="#5a6b3a" font-family="'Hind Siliguri',system-ui,sans-serif">${sub}</text>` : ""}</g>
    <g transform="translate(60 176)"><path d="M-26 0h52l-7 30h-38z" fill="#b5793d"/>${[-14, -2, 10, -8, 4].map((x, i) => `<circle cx="${x}" cy="${i < 3 ? -4 : -11}" r="6" fill="${i % 2 ? "#ffb21f" : "#ffc531"}"/>`).join("")}</g>
    <g transform="translate(130 150)"><rect x="-11" y="22" width="22" height="34" rx="8" fill="#f2a93b"/><circle cy="9" r="13" fill="#c98b5e"/><path d="M-14 7c-1-13 7-18 14-18s15 5 14 18c-3-6-7-8-14-8s-10 2-14 8z" fill="#2b2230"/></g>
    <g transform="translate(160 150)"><rect x="-11" y="22" width="22" height="34" rx="8" fill="#3b8fd9"/><circle cy="9" r="13" fill="#c98b5e"/><path d="M-13 5c0-12 7-17 13-17s14 5 13 17c-3-5-7-7-13-7s-9 2-13 7z" fill="#2b2230"/></g>
  </svg>`;
  const STORY = [
    { title: "চাচার বাগান", art: art("১২ সারি × ১৫ গাছ", "চাঁপাইনবাবগঞ্জের আমবাগান"), text: "জ্যৈষ্ঠের ছুটিতে মিতু আর রনি এল চাঁপাইনবাবগঞ্জে, চাচার আমবাগানে। চাচা বললেন, “আমার বাগানে <b>১২টি সারি</b>, প্রতিটি সারিতে <b>১৫টি</b> গাছ। গুনে গুনে ক্লান্ত না হয়ে বল তো, মোট কতটি গাছ?”", q: ["বাগানে মোট কতটি গাছ?", ["১৮০", "২৭", "১৫০", "১৬০"], "১২ × ১৫ = ১২ × ১০ + ১২ × ৫ = ১২০ + ৬০ = ১৮০।"], hint: "১৫-কে ১০ আর ৫-এ ভেঙে গুণ করো।" },
    { title: "শত শত আম", art: art("২৪ ঝুড়ি × ১০০", "প্রতি ঝুড়িতে ১০০টি আম"), text: "সকালে শ্রমিকেরা আম পেড়ে ঝুড়িতে ভরছেন। প্রতিটি ঝুড়িতে ঠিক <b>১০০টি</b> আম। দুপুর পর্যন্ত ভরা হলো <b>২৪টি</b> ঝুড়ি। রনি হাসল, “এটা তো শূন্যের যন্ত্র!”", q: ["২৪টি ঝুড়িতে মোট কতটি আম?", ["২,৪০০", "২৪০", "২৪,০০০", "১২৪"], "১০০ দিয়ে গুণ: ২৪-এর ডানে দুটি শূন্য = ২,৪০০।"], hint: "১০০ দিয়ে গুণ করলে কয়টি শূন্য বসে?" },
    { title: "ঝুড়ির দাম", art: art("৩৫ × ১,২০০ = ?", "প্রতি ঝুড়ি ১,২০০ টাকা"), text: "বিকেলে এক পাইকার এলেন। প্রতিটি ঝুড়ির দাম <b>১,২০০</b> টাকা। তিনি নিলেন <b>৩৫টি</b> ঝুড়ি। চাচা মিতুর দিকে তাকালেন, “হিসাবটা তুই কর।” মিতু শূন্যগুলো আলাদা করে রাখল।", q: ["পাইকার মোট কত টাকা দেবেন?", ["৪২,০০০", "৪,২০০", "৩৬,০০০", "৪,২০,০০০"], "৩৫ × ১২ = ৪২০; তারপর দুটি শূন্য: ৪২,০০০।"], hint: "আগে ৩৫ × ১২ করো, তারপর শূন্য দুটি বসাও।" },
    { title: "ট্রাকে ক্যারেট", art: art("১৫০ ক্যারেট × ২০ কেজি", "ঢাকাগামী ট্রাক"), text: "রাতে ঢাকার ট্রাকে আম উঠবে প্লাস্টিকের ক্যারেটে। প্রতিটি ক্যারেটে <b>২০ কেজি</b> আম, আর ট্রাকে উঠল <b>১৫০টি</b> ক্যারেট। ট্রাকচালক জানতে চাইলেন, “মোট কত কেজি নিচ্ছি?”", q: ["ট্রাকে মোট কত কেজি আম?", ["৩,০০০", "৩০০", "১৭০", "৩০,০০০"], "১৫ × ২ = ৩০; তারপর দুটি শূন্য (১৫০-এর একটি, ২০-এর একটি): ৩,০০০ কেজি।"], hint: "১৫০ × ২০ = ১৫ × ২, তারপর মোট শূন্য কয়টি?" },
    { title: "রনির খাতায় গোলমাল", art: art("৩২৪ × ২৩ = ১,৬২০ ?", "রনির হিসাব"), text: "পরদিন এক দোকানে প্রতিদিন <b>৩২৪টি</b> আম যায়, <b>২৩</b> দিনের হিসাব দরকার। রনি লিখল: প্রথম সারি ৯৭২, দ্বিতীয় সারি ৬৪৮, যোগ ১,৬২০। মিতু বলল, “আনুমানিক ৩০০ × ২০ = ৬,০০০ — তোর উত্তর অনেক ছোট!”", q: ["সঠিক গুণফল কোনটি?", ["৭,৪৫২", "১,৬২০", "৬,৪৮০", "৭,৩৫২"], "দ্বিতীয় সারি আসলে ৩২৪ × ২০ = ৬,৪৮০ (এককে ০)। ৯৭২ + ৬,৪৮০ = ৭,৪৫২।"], hint: "দ্বিতীয় সারির এককের ঘরে কী বসাতে হয়?" },
    { title: "বাগানের মজুরি", art: art("১৮ জন × ৪৫০ টাকা", "দৈনিক মজুরি"), text: "বাগানে কাজ করেন <b>১৮ জন</b> শ্রমিক। প্রত্যেকের দৈনিক মজুরি <b>৪৫০</b> টাকা। চাচা বললেন, “আজকের মজুরির টাকা আলাদা খামে রাখতে হবে। কত টাকা লাগবে?”", q: ["আজ মোট কত টাকা মজুরি?", ["৮,১০০", "৭,২০০", "৮,০০০", "৪৬৮"], "৪৫০ × ১৮ = ৪৫০ × ৮ + ৪৫০ × ১০ = ৩,৬০০ + ৪,৫০০ = ৮,১০০।"], hint: "১৮-কে ১০ আর ৮-এ ভাঙো।" },
    { title: "আগামী বছরের স্বপ্ন", art: art("৪৯৮ × ২১ ≈ ?", "নতুন চারা"), text: "ফেরার আগে চাচা জানালেন, পাশের জমিতে <b>২১টি</b> সারিতে <b>৪৯৮টি</b> করে চারা লাগানোর পরিকল্পনা। “কাগজ-কলম ছাড়া মোটামুটি কতটি চারা লাগবে বল তো?” রনি এবার কাছের সংখ্যায় নিয়ে চট করে বলল।", q: ["মোটামুটি কতটি চারা লাগবে?", ["প্রায় ১০,০০০", "প্রায় ১,০০০", "প্রায় ১,০০,০০০", "প্রায় ৫০০"], "৫০০ × ২০ = ১০,০০০। আসল গুণফল ৪৯৮ × ২১ = ১০,৪৫৮।"], hint: "৪৯৮ প্রায় ৫০০, ২১ প্রায় ২০।" },
  ];

  function games(ctx, JBX) {
    const opts4 = (ans, extra) => { const s = new Set([ans]); extra.forEach((x) => { if (s.size < 4 && x > 0 && x !== ans) s.add(x); }); let t = 1; while (s.size < 4) { s.add(ans + t * 10); t += 1; } return sh([...s]); };
    return [
      { name: "নামতা দৌড়", icon: "⚡", desc: "৬০ সেকেন্ডে যত পারো: দুই অঙ্ক × এক অঙ্ক মনে মনে।", run: (box) => JBX.timed(box, { ctx, best: "best:c4m3-fast", intro: "যেমন ১৪ × ৬ — দশক আর একক আলাদা গুণ করে যোগ করো!", make: () => {
        const a = rnd(11, 39), b = rnd(3, 9), ans = a * b;
        return { q: `<p class="jbt-num">${bn(a)} × ${bn(b)}</p>`, opts: opts4(ans, [ans + b, ans - b, ans + 10, (a + 1) * b]).map(bn), ans: bn(ans), why: `${bn(a)} × ${bn(b)} = ${bn(Math.floor(a / 10) * 10)} × ${bn(b)} + ${bn(a % 10)} × ${bn(b)} = ${bn(ans)}` };
      } }) },
      { name: "শূন্যের খেলা", icon: "0️⃣", desc: "৬০ সেকেন্ডে যত পারো: শূন্যযুক্ত সংখ্যার গুণ — শূন্য গুনতে ভুল কোরো না!", run: (box) => JBX.timed(box, { ctx, best: "best:c4m3-zero", intro: "আগে শূন্য ছাড়া অঙ্ক গুণ, তারপর সব শূন্য বসাও।", make: () => {
        const x = rnd(2, 9), y = rnd(2, 9), p = rnd(1, 2), q = rnd(0, 2), a = x * 10 ** p, b = q ? y * 10 ** q : y, ans = a * b;
        return { q: `<p class="jbt-num">${cb(a)} × ${cb(b)}</p>`, opts: opts4(ans, [ans * 10, ans / 10, x * y * 10 ** Math.max(p, q)]).map(cb), ans: cb(ans), why: `${bn(x)} × ${bn(y)} = ${bn(x * y)}, তারপর ${bn(p + q)}টি শূন্য: ${cb(ans)}` };
      } }) },
      { name: "জোড়া মেলাও", icon: "🃏", desc: "কার্ড উল্টে গুণ আর তার গুণফল জোড়া মেলাও।", run: (box) => {
        const pool = sh([[25, 4], [12, 15], [50, 60], [125, 8], [30, 40], [16, 5], [45, 20], [11, 13], [24, 25], [9, 14]]);
        const seen = new Set(); const pairs = [];
        for (const [x, y] of pool) { if (pairs.length >= 6) break; if (seen.has(x * y)) continue; seen.add(x * y); pairs.push([`${cb(x)} × ${cb(y)}`, cb(x * y)]); }
        JBX.memory(box, { ctx, pairs, best: "best:c4m3-mem" });
      } },
    ];
  }

  window.JB_PLAY["c4-math-3"] = { story: STORY, games, storyEnd: "<p>চাচা দুজনকে দুটি করে সবচেয়ে মিষ্টি হিমসাগর দিলেন — “গুণের হিসাবে তোরা পাকা!” 🥭 গল্পের প্রতিটি গুণ খাতায় কলামে করে দেখো।</p>" };
  window.JB_LESSONS["c4-math-3"] = { rich: true, render, hero: { scene: HERO, hello: "চাচার আমবাগানে সারি সারি গাছ, ঝুড়ি ঝুড়ি আম! গুনে শেষ হবে না — চলো গুণ দিয়ে চটপট হিসাব করি: ১০-১০০-১০০০ দিয়ে গুণ, সংখ্যা ভেঙে গুণ আর কলামে বড়ো গুণ।" }, _test: { mwork } };
})();

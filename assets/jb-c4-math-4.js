/* খুদে পাঠশালা · আমার বই — ৪র্থ শ্রেণি প্রাথমিক গণিত, অধ্যায় ৪: ভাগ। থিম: “বনভোজনের ভাগাভাগি”।
   অধ্যায়ের বিষয় ও ক্রম NCTB পাঠ্যবই (২০২৬, পৃষ্ঠা ৪৯–৬৬) অনুসারে; ব্যাখ্যা, উদাহরণ, ছবি, গল্প, খেলা ও প্রশ্ন প্রশ্নপাঠের নিজস্ব। */
(() => {
  window.JB_LESSONS = window.JB_LESSONS || {};
  window.JB_PLAY = window.JB_PLAY || {};
  const C = () => window.JBC;
  const BN = "০১২৩৪৫৬৭৮৯";
  const bn = (n) => String(n).replace(/\d/g, (d) => BN[d]);
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const sh = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const cb = (n) => { const s = String(n); if (s.length <= 3) return bn(s); const last = s.slice(-3); let r = s.slice(0, -3); const g = []; while (r.length > 2) { g.unshift(r.slice(-2)); r = r.slice(0, -2); } if (r) g.unshift(r); return bn(g.join(",") + "," + last); };
  const PL = ["একক", "দশক", "শতক", "হাজার", "অযুত", "লক্ষ"];
  const PLG = ["একক", "দশক", "শতক", "হাজার", "অযুত", "লক্ষ"];

  /* ---------- দৃশ্য: বনভোজন ---------- */
  const kid = (x, y, shirt, hair = "#2b2230") => `<g transform="translate(${x} ${y})"><rect x="-11" y="22" width="22" height="34" rx="8" fill="${shirt}"/><circle cy="9" r="13" fill="#c98b5e"/><path d="M-14 7c-1-13 7-18 14-18s15 5 14 18c-3-6-7-8-14-8s-10 2-14 8z" fill="${hair}"/><rect x="-8" y="54" width="6" height="16" rx="3" fill="#3a3f58"/><rect x="2" y="54" width="6" height="16" rx="3" fill="#3a3f58"/></g>`;
  const plate = (x, y, n, col = "#ff8a3d") => `<g transform="translate(${x} ${y})"><ellipse rx="26" ry="10" fill="#fff" stroke="#9db7c9" stroke-width="2"/>${Array.from({ length: n }, (_, i) => `<circle cx="${(i % 4) * 10 - 15}" cy="${Math.floor(i / 4) * -7 - 2}" r="4.5" fill="${col}"/>`).join("")}</g>`;
  const HERO = `<svg viewBox="0 0 560 300" role="img" aria-label="স্কুলের বনভোজন: চাদরে পাঁচটি থালা, প্রতিটিতে সমান সংখ্যক কমলা; মিতু আর রনি ভাগ করছে">
    <rect width="560" height="300" fill="#e3f3fb"/><circle cx="505" cy="50" r="26" fill="#ffd54a"/>
    <path d="M0 150q140-34 280-8t280-10v168H0z" fill="#a9dc8a"/>
    <g transform="translate(70 92)"><rect x="-4" y="10" width="8" height="54" fill="#7a4b28"/><circle cy="0" r="30" fill="#2f8a4a"/><circle cx="-20" cy="12" r="20" fill="#3a9c55"/><circle cx="22" cy="10" r="22" fill="#3a9c55"/></g>
    <g transform="translate(470 96)"><rect x="-4" y="10" width="8" height="50" fill="#7a4b28"/><circle cy="0" r="28" fill="#2f8a4a"/><circle cx="18" cy="12" r="20" fill="#3a9c55"/></g>
    <path d="M120 200l320 0 40 70H80z" fill="#f05a5a"/><path d="M120 200l320 0 40 70H80z" fill="url(#chk4)" opacity=".5"/>
    <defs><pattern id="chk4" width="28" height="28" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#fff"/><rect x="14" y="14" width="14" height="14" fill="#fff"/></pattern></defs>
    ${[150, 215, 280, 345, 410].map((x) => plate(x, 236, 3)).join("")}
    <g transform="translate(280 150)"><path d="M-30 0h60l-8 30h-44z" fill="#b5793d"/>${[-18, -6, 6, 18, -12, 0, 12].map((x, i) => `<circle cx="${x}" cy="${i < 4 ? -4 : -12}" r="7" fill="#ff8a3d"/>`).join("")}</g>
    ${kid(190, 118, "#f2a93b")}${kid(372, 118, "#3b8fd9")}
    <g transform="translate(18 16)"><rect width="230" height="62" rx="10" fill="#fffdf6" stroke="#1b6fa8" stroke-width="3"/>
      <text x="115" y="30" font-size="20" font-weight="800" text-anchor="middle" fill="#124c75" font-family="'Baloo Da 2',system-ui,sans-serif">১৫টি কমলা ÷ ৫ জন</text>
      <text x="115" y="53" font-size="17" font-weight="800" text-anchor="middle" fill="#c2410c" font-family="'Baloo Da 2',system-ui,sans-serif">প্রত্যেকে কয়টি পাবে?</text></g>
  </svg>`;

  /* ---------- উপর-নিচে ভাগের হিসাব ও ব্যাখ্যা ---------- */
  function dwork(a, b) {
    const D = String(a).split("").map(Number), n = D.length, steps = [], say = [];
    let cur = 0, started = false;
    const est2 = (c) => { const t = Math.floor(b / 10); return Math.min(9, Math.floor(Math.floor(c / 10) / t)); };
    for (let i = 0; i < n; i++) {
      cur = cur * 10 + D[i];
      if (!started && cur < b) {
        if (i < n - 1) { say.push({ pre: true, text: `${bn(String(a).slice(0, i + 1))}-কে ${bn(b)} দিয়ে ভাগ করা যায় না (${bn(String(a).slice(0, i + 1))} < ${bn(b)}), তাই পাশের অঙ্কটিও সঙ্গে নিই: এখন ${bn(String(a).slice(0, i + 2))}।` }); continue; }
      }
      started = true;
      const q = Math.floor(cur / b), prod = q * b, rem = cur - prod;
      const place = PLG[n - 1 - i];
      let hint = "";
      if (b >= 10 && cur >= b) {
        const e = est2(cur);
        if (e > q) hint = `আনুমানিক: ${bn(Math.floor(cur / 10))} ÷ ${bn(Math.floor(b / 10))} ≈ ${bn(e)}। কিন্তু ${bn(b)} × ${bn(e)} = ${cb(b * e)}, যা ${cb(cur)}-এর চেয়ে বড়ো — তাই এক এক করে কমিয়ে ${bn(q)} নিই। `;
        else if (e < q) hint = `আনুমানিক ${bn(e)} নিলে ভাগশেষ ${bn(b)}-এর সমান বা বড়ো হয়ে যায়, তাই বাড়িয়ে ${bn(q)} নিই। `;
        else hint = `আনুমানিক: ${bn(Math.floor(cur / 10))} ÷ ${bn(Math.floor(b / 10))} ≈ ${bn(e)} — ঠিক মিলেছে। `;
      }
      const tbl = q === 0 ? `${cb(cur)}-এর মধ্যে ${bn(b)} একবারও নেই, তাই ভাগফলের ${place} স্থানে <b>০</b> লিখি (${bn(b)} × ০ = ০)।`
        : `${hint}${bn(b)} × ${bn(q)} = ${cb(prod)}${q < 9 ? ` (আর ${bn(b)} × ${bn(q + 1)} = ${cb(b * (q + 1))} হলে বড়ো হয়ে যায়)` : ""}। তাই ভাগফলের ${place} স্থানে <b>${bn(q)}</b> লিখি, নিচে ${cb(prod)} লিখে বিয়োগ করি: ${cb(cur)} − ${cb(prod)} = ${cb(rem)}।`;
      steps.push({ pos: i, cur, q, prod, rem });
      say.push({ text: `${cb(cur)} ÷ ${bn(b)}: ${tbl}${i < n - 1 ? ` এবার ${PLG[n - 2 - i]} স্থানের ${bn(D[i + 1])} নিচে নামিয়ে আনি → ${cb(rem * 10 + D[i + 1])}।` : ""}` });
      cur = rem;
    }
    const Q = Math.floor(a / b), R = a % b;
    return { a, b, D, n, steps, say, Q, R };
  }
  /* সারণি: কোন ঘরে কী বসবে (ধাপ k পর্যন্ত) */
  function dgrid(w, k) {
    const { D, n, steps } = w; const rows = [];
    const blank = () => new Array(n).fill("");
    const qr = blank(); steps.slice(0, k).forEach((s) => (qr[s.pos] = bn(s.q))); rows.push({ cls: "q", cells: qr });
    rows.push({ cls: "d", cells: D.map(bn) });
    steps.slice(0, k).forEach((s, j) => {
      const pr = blank(); const ps = String(s.prod).padStart(String(s.cur).length, "0").split(""); // শূন্য গুণফলও কলাম ধরে
      const shown = s.q === 0 ? ["০"] : String(s.prod).split("");
      shown.forEach((d, t) => (pr[s.pos - shown.length + 1 + t] = bn(d)));
      rows.push({ cls: "p", cells: pr, from: s.pos - ps.length + 1, to: s.pos });
      const rr = blank(); const rs = String(s.rem).split("");
      rs.forEach((d, t) => (rr[s.pos - rs.length + 1 + t] = bn(d)));
      const last = j === steps.length - 1;
      if (!last && j < k - 1) rr[s.pos + 1] = bn(D[s.pos + 1]);
      else if (!last && j === k - 1) rr[s.pos + 1] = `<i class="is-down">${bn(D[s.pos + 1])}</i>`;
      rows.push({ cls: last ? "r is-final" : "r", cells: rr });
    });
    return rows;
  }
  function dboard(el, ctx, get, o = {}) {
    const { tone } = ctx; let k = 0, w, pair;
    const draw = () => {
      const S = w.steps.length, rows = dgrid(w, k), divw = String(w.b).length;
      let g = `<div class="jb-ld" style="--n:${w.n};--dv:${divw}">`;
      rows.forEach((r, ri) => {
        const left = r.cls === "d" ? `<span class="jb-ld-dv">${bn(w.b)})</span>` : `<span class="jb-ld-dv"></span>`;
        g += left + r.cells.map((c, ci) => `<span class="jb-ld-c jb-ld-${r.cls.split(" ")[0]}${r.cls === "p" && ci >= r.from && ci <= r.to ? " has-line" : ""}${r.cls === "d" ? " is-top" : ""}${r.cls.includes("is-final") && c ? " is-final" : ""}">${c}</span>`).join("");
      });
      g += "</div>";
      const pre = w.say.filter((s) => s.pre).map((s) => s.text).join(" ");
      const main = w.say.filter((s) => !s.pre);
      const done = k >= S;
      el.innerHTML = `<p class="jb-colw-sum">${cb(w.a)} ÷ ${bn(w.b)} = ${done ? `<b>${cb(w.Q)}</b>${w.R ? `, ভাগশেষ <b>${bn(w.R)}</b>` : ""}` : "?"}</p>${g}`
        + `<p class="jb-colw-say" aria-live="polite">${k === 0 ? (pre || `সবচেয়ে বাঁয়ের অঙ্ক থেকে শুরু করি।`) + " “পরের ধাপ” চাপো।" : main[k - 1].text}${done ? `<br><b>উত্তর: ভাগফল ${cb(w.Q)}, ভাগশেষ ${bn(w.R)}।</b> যাচাই: ${bn(w.b)} × ${cb(w.Q)}${w.R ? ` + ${bn(w.R)}` : ""} = ${cb(w.a)} ✓${w.R === 0 ? " — ভাগশেষ ০, তাই নিঃশেষে বিভাজ্য।" : ""}` : ""}</p>`
        + `<p class="jb-colw-bar"><button type="button" class="jr-pill" data-step ${done ? "disabled" : ""}>পরের ধাপ →</button> <button type="button" class="jr-pill" data-all>সব ধাপ একসাথে</button> <button type="button" class="jr-pill" data-new>নতুন অঙ্ক</button></p>`
        + (o.own ? `<details class="jb-own"><summary>নিজের অঙ্ক দিয়ে দেখি</summary><p><label>ভাজ্য <input inputmode="numeric" maxlength="5" data-own="0" value="${bn(pair[0])}"></label> <label>ভাজক <input inputmode="numeric" maxlength="2" data-own="1" value="${bn(pair[1])}"></label> <button type="button" class="jr-pill" data-go>দেখাও</button></p><p class="jb-own-err" data-own-err></p></details>` : "");
      el.querySelector("[data-step]").onclick = () => { k = Math.min(S, k + 1); tone(true); draw(); };
      el.querySelector("[data-all]").onclick = () => { k = S; draw(); };
      el.querySelector("[data-new]").onclick = () => start(get());
      el.querySelector("[data-go]")?.addEventListener("click", () => {
        const v = [...el.querySelectorAll("[data-own]")].map((x) => Number(C().toEn(x.value).replace(/\D/g, "")));
        const err = el.querySelector("[data-own-err]");
        if (!v[0] || !v[1] || v[1] < 2) { err.textContent = "ভাজ্য (৫ অঙ্ক পর্যন্ত) আর ভাজক (২ থেকে ৯৯) লেখো।"; return; }
        if (v[0] < v[1]) { err.textContent = "ভাজ্য ভাজকের চেয়ে বড়ো হতে হবে।"; return; }
        start(v, true);
      });
    };
    const start = (p, keepOpen) => { pair = p; w = dwork(p[0], p[1]); k = 0; draw(); if (keepOpen) el.querySelector(".jb-own")?.setAttribute("open", ""); };
    start(get());
  }

  /* ---------- সমান ভাগের ছবি-যন্ত্র ---------- */
  function sharer(el, ctx) {
    let tot = 17, grp = 5;
    const draw = () => {
      const q = Math.floor(tot / grp), r = tot % grp;
      el.innerHTML = `<div class="jb-share-ctl"><label>কমলা <input type="range" min="6" max="30" value="${tot}" data-t> <b>${bn(tot)}</b>টি</label><label>জন <input type="range" min="2" max="6" value="${grp}" data-g> <b>${bn(grp)}</b> জন</label></div>`
        + `<div class="jb-share-row">${Array.from({ length: grp }, (_, i) => `<div class="jb-share-plate"><small>${bn(i + 1)} নং</small><div>${"🍊".repeat(q) || "—"}</div></div>`).join("")}</div>`
        + (r ? `<div class="jb-share-left"><small>বেঁচে গেল (ভাগশেষ)</small><div>${"🍊".repeat(r)}</div></div>` : "")
        + `<p class="jb-colw-say">${bn(tot)} ÷ ${bn(grp)} = <b>${bn(q)}</b>${r ? `, ভাগশেষ <b>${bn(r)}</b>। প্রত্যেকে ${bn(q)}টি করে পেল, ${bn(r)}টি বেঁচে গেল — ${bn(r)} < ${bn(grp)}, তাই আর সবাইকে সমান দেওয়া যায় না। এটি <b>নিঃশেষে বিভাজ্য নয়</b>।` : `। কোনোটি বাঁচেনি, ভাগশেষ ০ — তাই ${bn(tot)} সংখ্যাটি ${bn(grp)} দিয়ে <b>নিঃশেষে বিভাজ্য</b>।`} যাচাই: ${bn(grp)} × ${bn(q)}${r ? ` + ${bn(r)}` : ""} = ${bn(tot)}</p>`;
      el.querySelector("[data-t]").oninput = (e) => { tot = Number(e.target.value); draw(); el.querySelector("[data-t]").focus(); };
      el.querySelector("[data-g]").oninput = (e) => { grp = Number(e.target.value); draw(); el.querySelector("[data-g]").focus(); };
    };
    draw();
  }

  /* ---------- বিষয়বস্তু ---------- */
  const OUTCOMES = [
    "ভাগ মানে সমান ভাগে ভাগ করা বা সমান দলে সাজানো — বুঝিয়ে বলতে পারব; ভাজ্য, ভাজক, ভাগফল আর ভাগশেষ চিনতে পারব।",
    "কোনো ভাগ নিঃশেষে বিভাজ্য কি না (ভাগশেষ ০ কি না) বলতে পারব।",
    "চার অঙ্ক পর্যন্ত সংখ্যাকে এক অঙ্কের সংখ্যা দিয়ে উপর-নিচে (দীর্ঘ পদ্ধতিতে) ভাগ করতে পারব — ভাগফলে শূন্য এলেও।",
    "১০-এর দল ধরে ৮০ ÷ ২০, ২৪০ ÷ ৬০-এর মতো ভাগ মনে মনে করতে পারব।",
    "আনুমানিক ভাগফল ধরে দুই অঙ্কের সংখ্যা দিয়ে ভাগ করতে পারব; আনুমানিক ভাগফল বড়ো হলে ঠিক করে নিতে পারব।",
    "ভাজ্য = ভাজক × ভাগফল + ভাগশেষ সম্পর্ক দিয়ে উত্তর যাচাই করতে এবং খালি ঘর পূরণ করতে পারব।",
    "গুণ ও ভাগ একসাথে আছে এমন বাক্য বাঁ থেকে ডানে সমাধান করতে আর কথার অঙ্কে (একটির দাম, প্রত্যেকে কত) ভাগ ব্যবহার করতে পারব।",
  ];
  const WARMUP = [
    ["৬ × ৭ = ?", ["৪২", "৩৬", "৪৮", "৪৯"], "৬-এর নামতা: ৬, ১২, ১৮, ২৪, ৩০, ৩৬, ৪২। নামতা পাকা থাকলে ভাগ অনেক সহজ।"],
    ["২৪ ÷ ৪ = ?", ["৬", "৫", "৮", "২০"], "৪ × ৬ = ২৪, তাই ২৪ ÷ ৪ = ৬। ভাগ মানে গুণের উল্টো।"],
    ["৮ × ☐ = ৫৬ হলে ☐ = ?", ["৭", "৬", "৮", "৯"], "৮ × ৭ = ৫৬।"],
  ];
  const FINAL = [
    ["সহজ", "৪৮ ÷ ৬ = ?", ["৮", "৭", "৯", "৬"], "৬ × ৮ = ৪৮।"],
    ["সহজ", "নিঃশেষে বিভাজ্য হলে ভাগশেষ কত হয়?", ["শূন্য", "ভাজকের সমান", "ভাজ্যের সমান", "ভাগফলের সমান"], "কিছুই বাঁচে না, তাই ভাগশেষ ০।"],
    ["সহজ", "৪২ ÷ ৫ = ৮, ভাগশেষ ২ — এখানে ভাজক কোনটি?", ["৫", "৪২", "৮", "২"], "যে সংখ্যা দিয়ে ভাগ করা হয় সেটি ভাজক।"],
    ["সহজ", "৮০ ÷ ২০ = ?", ["৪", "৪০", "৬০", "৮"], "১০-এর দল ধরে: ৮ দশ ÷ ২ দশ = ৪।"],
    ["মাঝারি", "৭৫৬ ÷ ৬ = ?", ["১২৬", "১২৫", "১১৬", "১৩৬"], "৭ ÷ ৬ = ১ (১ বাকি); ১৫ ÷ ৬ = ২ (৩ বাকি); ৩৬ ÷ ৬ = ৬। যাচাই ৬ × ১২৬ = ৭৫৬।"],
    ["মাঝারি", "৮১৬ ÷ ৪ = ?", ["২০৪", "২৪", "২১৪", "২০৮"], "১ ÷ ৪ সম্ভব নয়, তাই ভাগফলের দশক স্থানে ০ বসাতেই হবে: ২০৪।"],
    ["মাঝারি", "১,৭৫২ ÷ ৮ = ?", ["২১৯", "২১৮", "২২৯", "২০৯"], "১৭ ÷ ৮ = ২ (১ বাকি), ১৫ ÷ ৮ = ১ (৭ বাকি), ৭২ ÷ ৮ = ৯।"],
    ["মাঝারি", "৯৫ ÷ ৩৪ — আনুমানিক ৯ ÷ ৩ = ৩ নিলে কী হয়?", ["৩৪ × ৩ = ১০২ বড়ো, তাই ২ নিতে হবে", "৩ই ঠিক উত্তর", "৪ নিতে হবে", "ভাগই করা যায় না"], "১০২ > ৯৫, তাই এক কম ২ নিই: ৯৫ − ৬৮ = ২৭, ভাগশেষ ২৭।"],
    ["মাঝারি", "ভাজক ১২, ভাগফল ১৫, ভাগশেষ ৭ হলে ভাজ্য কত?", ["১৮৭", "১৮০", "১৯৭", "১৭৭"], "ভাজ্য = ১২ × ১৫ + ৭ = ১৮০ + ৭ = ১৮৭।"],
    ["মাঝারি", "১৬৫ ÷ ৫৫ = ?", ["৩", "২", "৪", "৩০"], "আনুমানিক ১৬ ÷ ৫ ≈ ৩; ৫৫ × ৩ = ১৬৫, ভাগশেষ ০।"],
    ["মাঝারি", "১৪৪ ÷ ১২ × ৩ = ?", ["৩৬", "৪", "১২", "৪৮"], "বাঁ থেকে ডানে: ১৪৪ ÷ ১২ = ১২, তারপর ১২ × ৩ = ৩৬।"],
    ["চ্যালেঞ্জ", "৯৪১ ÷ ২৩ = ?", ["৪০, ভাগশেষ ২১", "৪১, ভাগশেষ ০", "৪, ভাগশেষ ২১", "৪০, ভাগশেষ ১"], "৯৪ ÷ ২৩ = ৪ (২ বাকি); ১ নামালে ২১, যা ২৩-এর চেয়ে ছোট — তাই ভাগফলে ০ বসাই।"],
    ["চ্যালেঞ্জ", "২৫ কেজি চালের দাম ২,২৭৫ টাকা হলে ৩ কেজির দাম কত?", ["২৭৩ টাকা", "৯১ টাকা", "৭৫৮ টাকা", "২৭৯ টাকা"], "আগে ১ কেজি: ২,২৭৫ ÷ ২৫ = ৯১ টাকা; তারপর ৯১ × ৩ = ২৭৩ টাকা।"],
    ["চ্যালেঞ্জ", "রনি লিখেছে ৬৪২ ÷ ৬ = ১৭। ভুলটা কোথায়?", ["৪ ÷ ৬ সম্ভব নয় বলে ভাগফলে ০ বসাতে ভুলে গেছে; সঠিক ১০৭", "ভাগটি ঠিক আছে", "সঠিক উত্তর ১০৮", "ভাজক ভুল লিখেছে"], "যাচাই: ৬ × ১৭ = ১০২ ≠ ৬৪২। ৬ × ১০৭ = ৬৪২।"],
  ];
  const MISTAKES = [
    ["ভাগফলে শূন্য বাদ পড়া", "নামানো অঙ্কসহ সংখ্যা ভাজকের চেয়ে ছোট হলে ভাগফলের ঘরে ০ লিখতেই হবে। না লিখলে ১০৭ হয়ে যায় ১৭। যাচাই করলেই ধরা পড়ে।"],
    ["ভাগশেষ ভাজকের চেয়ে বড়ো", "বিয়োগের পর যা থাকল তা ভাজকের সমান বা বড়ো হলে বুঝবে ভাগফলের অঙ্কটি ছোট নেওয়া হয়েছে — এক বাড়িয়ে নাও।"],
    ["অঙ্ক নামাতে ভুলে যাওয়া", "প্রতিটি বিয়োগের পর ঠিক পরের একটি অঙ্কই নামাও। প্রতিটি অঙ্ক নামালেই ভাগফলে একটি অঙ্ক বসে — ভাজ্যে যতটি অঙ্ক বাকি, ভাগফলে তত ঘর।"],
    ["গুণ-ভাগ মেশানো বাক্যে ক্রম", "১৪৪ ÷ ১২ × ৩-এ আগে ১২ × ৩ করলে উত্তর ভুল (৪)। গুণ ও ভাগ পাশাপাশি থাকলে বাঁ থেকে ডানে যেটি আগে আসে সেটি আগে।"],
  ];
  const CAN = ["ভাজ্য, ভাজক, ভাগফল, ভাগশেষ চিনি", "নিঃশেষে বিভাজ্য কি না বলতে পারি", "চার অঙ্কের সংখ্যাকে এক অঙ্কের সংখ্যা দিয়ে উপর-নিচে ভাগ করতে পারি", "ভাগফলে শূন্য বসাতে ভুলি না", "আনুমানিক ভাগফল ধরে দুই অঙ্কের সংখ্যা দিয়ে ভাগ করতে পারি", "ভাজ্য = ভাজক × ভাগফল + ভাগশেষ দিয়ে যাচাই করি", "কথার অঙ্কে ভাগ চিনে সমাধান করি"];
  const PLAN = [
    ["দিন ১", "আগে যাচাই + পাঠ ১ (ভাগের অর্থ, ভাগশেষ)", "১৫–২০টি বোতাম বা দানা পরিবারের সবার মধ্যে সমান ভাগ করা; কয়টি বাঁচল তা লেখা।"],
    ["দিন ২", "পাঠ ২ (উপর-নিচে ভাগ: দুই ও তিন অঙ্ক)", "খাতায় ৮টি ভাগ, প্রতিটি গুণ করে যাচাই।"],
    ["দিন ৩", "পাঠ ৩ (চার অঙ্ক, ভাগফলে শূন্য) + পাঠ ৪ (দশকের দল)", "দোকানের দাম দিয়ে: ৮০০ টাকায় ২০০ টাকার কয়টি জিনিস?"],
    ["দিন ৪", "পাঠ ৫ (দুই অঙ্কের ভাজক, আনুমানিক ভাগফল)", "আঙুলের কৌশলে ৫টি ভাগ; আনুমানিক বড়ো হলে কমানো অভ্যাস।"],
    ["দিন ৫", "পাঠ ৬ ও ৭ (সম্পর্ক, যাচাই, মিশ্র বাক্য, কথার অঙ্ক)", "নিজে একটি ভাগের গল্প বানিয়ে সমাধান করা।"],
    ["দিন ৬", "গল্প + খেলা + চূড়ান্ত যাচাই", "আরও অনুশীলনের পাতা থেকে চ্যালেঞ্জ স্তরের ১০টি অঙ্ক।"],
  ];

  /* কথার অঙ্ক: [গল্প, উত্তর, ব্যাখ্যা] — সংখ্যা প্রতিবার বদলায় */
  const WORDP = [
    () => { const b = rnd(3, 9), q = rnd(12, 98), t = b * q; return [`বনভোজনে ${cb(t)}টি কমলা ${bn(b)}টি দলে সমান ভাগ করা হলো। প্রতিটি দল কয়টি কমলা পেল?`, q, `‘সমান ভাগ’ — তাই ভাগ: ${cb(t)} ÷ ${bn(b)} = ${bn(q)}। যাচাই ${bn(b)} × ${bn(q)} = ${cb(t)}।`]; },
    () => { const b = rnd(4, 9), q = rnd(20, 150), r = rnd(1, b - 1), t = b * q + r; return [`${cb(t)}টি চকলেট প্রতি প্যাকেটে ${bn(b)}টি করে রাখা হলো। কয়টি প্যাকেট পুরো ভরল? (শুধু ভরা প্যাকেটের সংখ্যা লেখো)`, q, `${cb(t)} ÷ ${bn(b)} = ${bn(q)}, ভাগশেষ ${bn(r)}। ${bn(q)}টি প্যাকেট ভরল, ${bn(r)}টি চকলেট বেঁচে গেল।`]; },
    () => { const b = rnd(12, 35), q = rnd(11, 60), t = b * q; return [`${cb(t)} মিটার লম্বা ফিতা ${bn(b)} জন শিক্ষার্থীর মধ্যে সমান ভাগ করা হলো। প্রত্যেকে কত মিটার পেল?`, q, `${cb(t)} ÷ ${bn(b)} = ${bn(q)} মিটার। আনুমানিক ভাগফল ধরে উপর-নিচে ভাগ করো; যাচাই ${bn(b)} × ${bn(q)} = ${cb(t)}।`]; },
    () => { const n = rnd(12, 30), u = rnd(25, 95), m = rnd(2, 9); return [`${bn(n)} কেজি আলুর দাম ${cb(n * u)} টাকা হলে ${bn(m)} কেজি আলুর দাম কত টাকা?`, u * m, `আগে ১ কেজির দাম: ${cb(n * u)} ÷ ${bn(n)} = ${bn(u)} টাকা। তারপর ${bn(m)} কেজি: ${bn(u)} × ${bn(m)} = ${cb(u * m)} টাকা।`]; },
    () => { const per = rnd(15, 45), k = rnd(12, 28); return [`একটি বাসে ${bn(per)} জন বসতে পারে। ${cb(per * k)} জন শিক্ষার্থীকে বনভোজনে নিতে কয়টি বাস লাগবে?`, k, `${cb(per * k)} ÷ ${bn(per)} = ${bn(k)}টি বাস।`]; },
    () => { const b = rnd(6, 9), q = rnd(30, 90), r = rnd(1, b - 1), t = b * q + r; return [`${cb(t)}টি চারাগাছ প্রতি সারিতে ${bn(b)}টি করে লাগানো হলো। পুরো সারি সাজানোর পর কয়টি চারা বাকি থাকল?`, r, `${cb(t)} ÷ ${bn(b)} = ${bn(q)}, ভাগশেষ ${bn(r)}। তাই ${bn(r)}টি চারা বাকি।`]; },
    () => { let p = rnd(20, 40), k = rnd(10, 18); const ds = [3, 4, 5, 6, 8, 9].filter((d) => (p * k) % d === 0); if (!ds.length) { p = 24; } const g = ds.length ? ds[rnd(0, ds.length - 1)] : 6, tot = p * k; return [`প্রতিটি প্যাকেটে ${bn(p)}টি মার্বেল। ${bn(k)}টি প্যাকেটের সব মার্বেল ${bn(g)} জনের মধ্যে সমান ভাগ করলে প্রত্যেকে কয়টি পাবে?`, tot / g, `আগে মোট: ${bn(p)} × ${bn(k)} = ${cb(tot)}টি; তারপর ভাগ: ${cb(tot)} ÷ ${bn(g)} = ${cb(tot / g)}।`]; },
  ];

  /* ---------- রেন্ডার ---------- */
  function render(ctx) {
    const { root, esc, head, foot, lessonId } = ctx;
    const J = C(); const PLAY = window.JB_PLAY[lessonId];
    document.querySelector("main")?.classList.add("jb-th-c4m4");
    const mcq = (q, o, n, w) => J.mcq(esc, q, o, n, w);
    const think = (q, a) => `<details class="jb-think"><summary>🤔 আগে ভাবো: ${q}</summary><p>${a}</p></details>`;
    const steps = ["আগে যাচাই", "পাঠ ১", "পাঠ ২", "পাঠ ৩", "পাঠ ৪", "পাঠ ৫", "পাঠ ৬", "পাঠ ৭", "চূড়ান্ত যাচাই"];

    root.innerHTML = head
      + `<nav class="jb-path" aria-label="অধ্যায়ের ধাপ">${steps.map((s, i) => `<a href="#s${i}">${s}</a>`).join("")}<a href="#story">📖 গল্প</a><a href="#games">🎮 খেলা</a><a href="#more">✍️ আরও অনুশীলন</a></nav>`
      + `<section class="jb-sec jb-outcomes"><h2>এই অধ্যায় শেষে আমি পারব</h2><ol>${OUTCOMES.map((o) => `<li>${esc(o)}</li>`).join("")}</ol>`
      + `<p class="jb-meta"><span>⏱ মোট ৬ দিন, রোজ ২০–২৫ মিনিট</span><span>📌 আগে জানা দরকার: নামতা (১ থেকে ১০) আর অধ্যায় ৩-এর গুণ</span><span>📒 খাতা-পেনসিল সাথে রাখো</span></p></section>`

      + `<section class="jb-sec" id="s0"><h2>আগে যাচাই করি</h2><p class="jb-note">নামতা আর ছোট ভাগ মনে আছে তো?</p>`
      + WARMUP.map((w, i) => mcq(w[0], w[1], "w" + i, w[2])).join("") + `<p class="jb-result" data-warm hidden></p></section>`

      /* পাঠ ১ */
      + `<section class="jb-sec jb-lesson" id="s1"><p class="jb-step">পাঠ ১</p><h2>ভাগ মানে কী? ভাগশেষ আর নিঃশেষে বিভাজ্য</h2>`
      + think("বনভোজনে ১৫টি কমলা ৫ জনের মধ্যে সমান ভাগ করলে প্রত্যেকে কয়টি পাবে? আর ১৭টি হলে?", "১৫টি: প্রত্যেককে একটা একটা করে দিতে থাকলে তিন দফায় শেষ হয় — প্রত্যেকে <b>৩টি</b>। ১৭টি হলে প্রত্যেকে ৩টি পায়, আর <b>২টি বেঁচে যায়</b>; ২টি দিয়ে ৫ জনকে আর সমান দেওয়া যায় না।")
      + `<p>যখন কোনো কিছু <b>সমান ভাগে ভাগ</b> করি, বা <b>সমান দলে সাজাই</b>, তখন ভাগ করি। চিহ্ন <b>÷</b>।</p>`
      + `<div class="jb-terms"><span><b>ভাজ্য</b> ১৭</span><span>÷</span><span><b>ভাজক</b> ৫</span><span>=</span><span><b>ভাগফল</b> ৩</span><span>,</span><span><b>ভাগশেষ</b> ২</span></div>`
      + `<ol class="jb-rules"><li><b>ভাজ্য</b> — যাকে ভাগ করা হয় (মোট কমলা)।</li><li><b>ভাজক</b> — যা দিয়ে ভাগ করা হয় (কতজন, বা প্রতি দলে কয়টি)।</li><li><b>ভাগফল</b> — প্রত্যেকে কয়টি পেল (বা কয়টি দল হলো)।</li><li><b>ভাগশেষ</b> — সমান ভাগের পর যা বেঁচে থাকে। ভাগশেষ সবসময় <b>ভাজকের চেয়ে ছোট</b>।</li></ol>`
      + `<h3>ছবিতে ভাগ: স্লাইডার নাড়িয়ে দেখো</h3><div class="jb-board" data-share></div>`
      + `<div class="jb-two"><div><h3>✅ নিঃশেষে বিভাজ্য</h3><p>ভাগশেষ <b>০</b>। যেমন ১৫ ÷ ৫ = ৩। কিছুই বাঁচে না।</p></div><div><h3>❌ নিঃশেষে বিভাজ্য নয়</h3><p>ভাগশেষ ০ নয়। যেমন ১৭ ÷ ৫ = ৩, ভাগশেষ ২।</p></div></div>`
      + `<div class="jb-example"><h3>ভাগ মানে বারবার বিয়োগ</h3><p>১২ ÷ ৪: ১২ − ৪ = ৮, ৮ − ৪ = ৪, ৪ − ৪ = ০। তিনবার বিয়োগ করা গেল, তাই ১২ ÷ ৪ = <b>৩</b>। আর গুণ মানে বারবার যোগ: ৪ + ৪ + ৪ = ১২, অর্থাৎ ৪ × ৩ = ১২। তাই গুণ আর ভাগ একে অপরের <b>উল্টো কাজ</b>।</p></div>`
      + mcq("২৩ ÷ ৪ = ৫, ভাগশেষ ৩। কোনটি সঠিক?", ["২৩ নিঃশেষে বিভাজ্য নয়, কারণ ভাগশেষ ৩", "২৩ নিঃশেষে বিভাজ্য", "ভাগশেষ ৩ ভুল, কারণ ৩ > ৪", "ভাজক ৫"], "l1a", "ভাগশেষ ০ নয়, তাই নিঃশেষে বিভাজ্য নয়। ভাগশেষ ৩ < ভাজক ৪ — ঠিক আছে।")
      + mcq("কোন ভাগের উত্তরে ভাগশেষ ভুল লেখা হয়েছে?", ["৩০ ÷ ৭ = ৩, ভাগশেষ ৯", "৩০ ÷ ৭ = ৪, ভাগশেষ ২", "২৫ ÷ ৬ = ৪, ভাগশেষ ১", "১৯ ÷ ৫ = ৩, ভাগশেষ ৪"], "l1b", "ভাগশেষ ৯ ভাজক ৭-এর চেয়ে বড়ো — তার মানে আরও একবার ৭ দেওয়া যেত। সঠিক: ৩০ ÷ ৭ = ৪, ভাগশেষ ২।")
      + `<h3>নিজে করো</h3><div data-qa1></div></section>`

      /* পাঠ ২ */
      + `<section class="jb-sec jb-lesson" id="s2"><p class="jb-step">পাঠ ২</p><h2>উপর-নিচে ভাগ (দীর্ঘ পদ্ধতি): দুই ও তিন অঙ্কের সংখ্যা</h2>`
      + think("৬৫ ÷ ৫ — ৬৫টি দানা আঙুলে গুনে ভাগ করতে অনেক সময় লাগবে। দ্রুত করার উপায় কী?", "৬৫ = ৬ দশক ৫ একক। আগে দশকগুলো ভাগ করি (৬ দশক ÷ ৫ = ১ দশক, ১ দশক বাকি), বাকি দশক ভেঙে এককের সাথে মেলাই (১৫ একক ÷ ৫ = ৩)। উত্তর <b>১৩</b>। এটাই উপর-নিচে ভাগ।")
      + `<ol class="jb-rules"><li>ভাজক বাঁ দিকে, ভাজ্য দাগের ডানে লিখি: <b>৫) ৬৫</b>।</li><li><b>বাঁ দিক থেকে</b> শুরু করি (যোগ-বিয়োগ-গুণের উল্টো!)।</li><li>প্রতিটি ধাপে চারটি কাজ: <b>ভাগ → গুণ → বিয়োগ → নামানো</b>। মনে রাখার ছড়া: <i>“ভাগ করো, গুণ করো, বিয়োগ করো, নামাও — আবার ঘোরাও।”</i></li><li>ভাগফলের অঙ্ক ভাজ্যের যে অঙ্কের <b>ঠিক ওপরে</b> বসে, সেটি সেই স্থানের মান।</li><li>প্রথম অঙ্কটি ভাজকের চেয়ে ছোট হলে (যেমন ১২৯ ÷ ৩-এ ১), পাশের অঙ্ক সঙ্গে নিয়ে শুরু করি।</li></ol>`
      + `<h3>বোর্ডে ধাপে ধাপে</h3><p class="jb-note">“পরের ধাপ” চাপলে একটি করে ভাগফলের অঙ্ক বসবে; লাল অঙ্কটি নিচে নামানো অঙ্ক।</p><div class="jb-board" data-d2></div>`
      + mcq("৯৮ ÷ ৮ = ?", ["১২, ভাগশেষ ২", "১১, ভাগশেষ ১০", "১২, ভাগশেষ ০", "১৩, ভাগশেষ ২"], "l2a", "৯ ÷ ৮ = ১ (১ বাকি); ৮ নামিয়ে ১৮; ১৮ ÷ ৮ = ২ (২ বাকি)। যাচাই ৮ × ১২ + ২ = ৯৮।")
      + mcq("১২৯ ÷ ৩ = ?", ["৪৩", "৪৩০", "৩৩", "৪২"], "l2b", "১ ÷ ৩ সম্ভব নয়, তাই ১২ ÷ ৩ = ৪ (দশক স্থানে); ৯ ÷ ৩ = ৩। উত্তর ৪৩।")
      + `<h3>নিজে করো</h3><div data-qa2></div></section>`

      /* পাঠ ৩ */
      + `<section class="jb-sec jb-lesson" id="s3"><p class="jb-step">পাঠ ৩</p><h2>চার অঙ্কের ভাজ্য আর ভাগফলে শূন্য</h2>`
      + think("১,৭৫২ মিটার ফিতা ৮ জনের মধ্যে সমান ভাগ করলে প্রত্যেকে কত মিটার পাবে? ভাগফল কয় অঙ্কের হবে আগে অনুমান করো।", "১ ÷ ৮ সম্ভব নয়, তাই ১৭ দিয়ে শুরু — ভাগফলের প্রথম অঙ্ক বসবে শতক স্থানে। তাই উত্তর তিন অঙ্কের: <b>২১৯ মিটার</b>।")
      + `<p>অঙ্ক যত বড়োই হোক, নিয়ম একই: <b>ভাগ → গুণ → বিয়োগ → নামানো</b>। শুধু একটি বিষয়ে সাবধান —</p>`
      + `<div class="jb-example"><h3>⚠️ নামানোর পর সংখ্যা ভাজকের চেয়ে ছোট হলে ভাগফলে ০</h3><p>৮১৬ ÷ ৪: ৮ ÷ ৪ = ২ (০ বাকি)। ১ নামালাম → ১। কিন্তু ১ ÷ ৪ হয় না! তখন ভাগফলের দশক স্থানে <b>০</b> লিখি, তারপর ৬ নামাই → ১৬ ÷ ৪ = ৪। উত্তর <b>২০৪</b> (২৪ নয়)।</p><p><b>নিয়ম:</b> প্রতিবার একটি অঙ্ক নামালে ভাগফলে একটি অঙ্ক বসবেই — দরকার হলে ০।</p></div>`
      + `<h3>বোর্ডে ধাপে ধাপে</h3><div class="jb-board" data-d3></div>`
      + mcq("৬,০৩০ ÷ ৬ = ?", ["১,০০৫", "১০৫", "১,০৫", "১,০৫০"], "l3a", "৬ ÷ ৬ = ১; ০ নামালে ০ ÷ ৬ = ০; ৩ নামালে ৩ ÷ ৬ = ০ (৩ বাকি); ৩০ ÷ ৬ = ৫। উত্তর ১,০০৫।")
      + `<h3>নিজে করো</h3><div data-qa3></div></section>`

      /* পাঠ ৪ */
      + `<section class="jb-sec jb-lesson" id="s4"><p class="jb-step">পাঠ ৪</p><h2>১০-এর দল ধরে ভাগ: ৮০ ÷ ২০, ৮০ ÷ ৩০</h2>`
      + think("৮০টি চকলেট, প্রত্যেক বন্ধুকে ২০টি করে দেবে। কতজনকে দিতে পারবে?", "৮০ মানে ৮টি দশের প্যাকেট, ২০ মানে ২টি দশের প্যাকেট। ৮ ÷ ২ = <b>৪ জন</b>।")
      + `<figure class="jb-barfig"><svg viewBox="0 0 440 110" role="img" aria-label="আটটি দশের প্যাকেট, তিনটি করে দলে: দুটি দল আর দুটি প্যাকেট বাকি">${Array.from({ length: 8 }, (_, i) => `<g transform="translate(${16 + i * 52 + (i >= 6 ? 16 : Math.floor(i / 3) * 8)} 22)"><rect width="44" height="34" rx="7" fill="${i >= 6 ? "#ffe2c2" : "#cfe6f5"}" stroke="${i >= 6 ? "#c2410c" : "#1b6fa8"}" stroke-width="2"/><text x="22" y="23" font-size="15" font-weight="800" text-anchor="middle" fill="#124c75" font-family="'Baloo Da 2',system-ui,sans-serif">১০</text></g>`).join("")}<text x="90" y="86" font-size="14" font-weight="700" text-anchor="middle" fill="#124c75" font-family="'Hind Siliguri',system-ui,sans-serif">১ম বন্ধু: ৩০</text><text x="252" y="86" font-size="14" font-weight="700" text-anchor="middle" fill="#124c75" font-family="'Hind Siliguri',system-ui,sans-serif">২য় বন্ধু: ৩০</text><text x="384" y="86" font-size="14" font-weight="700" text-anchor="middle" fill="#c2410c" font-family="'Hind Siliguri',system-ui,sans-serif">ভাগশেষ: ২০</text></svg><figcaption>৮০ ÷ ৩০: ৮ দশ ÷ ৩ দশ = ২, বাকি ২ দশ। তাই ভাগফল ২, ভাগশেষ <b>২০</b> (২ নয়!)।</figcaption></figure>`
      + `<ol class="jb-rules"><li>ভাজ্য আর ভাজক দুটির শেষে শূন্য থাকলে দুটি থেকেই <b>একটি করে শূন্য</b> ঢেকে দিয়ে ভাগ করা যায়: ২৪০ ÷ ৬০ → ২৪ ÷ ৬ = ৪।</li><li>ভাগফল একই থাকে, কিন্তু <b>ভাগশেষের শেষে শূন্যটি ফিরিয়ে দিতে হয়</b>: ৮০ ÷ ৩০ → ৮ ÷ ৩ = ২, ভাগশেষ ২ দশ = <b>২০</b>।</li></ol>`
      + mcq("৫০০ ÷ ৯০ = ?", ["৫, ভাগশেষ ৫০", "৫, ভাগশেষ ৫", "৫৫", "৬, ভাগশেষ ২০"], "l4a", "৫০ দশ ÷ ৯ দশ = ৫, বাকি ৫ দশ = ৫০। যাচাই ৯০ × ৫ + ৫০ = ৫০০।")
      + `<h3>নিজে করো</h3><div data-qa4></div></section>`

      /* পাঠ ৫ */
      + `<section class="jb-sec jb-lesson" id="s5"><p class="jb-step">পাঠ ৫</p><h2>দুই অঙ্কের ভাজক: আনুমানিক ভাগফল</h2>`
      + think("৮৫টি চকলেট, প্রতি বন্ধুকে ২১টি করে। কতজন পাবে? ২১-এর নামতা তো মুখস্থ নেই!", "২১ প্রায় ২০, ৮৫ প্রায় ৮০। ৮০ ÷ ২০ = ৮ ÷ ২ = ৪। এবার মিলিয়ে দেখি: ২১ × ৪ = ৮৪ ≤ ৮৫ ✓। তাই <b>৪ জন</b> পাবে, ভাগশেষ ১।")
      + `<ol class="jb-rules"><li><b>অনুমান:</b> ভাজকের শুধু দশকের অঙ্কটি নাও (২১ → ২, ৩৪ → ৩, ৫৫ → ৫), আর ভাজ্যের অংশ থেকে শেষ অঙ্কটি বাদ দাও (৮৫ → ৮)। ৮ ÷ ২ = ৪ — এটি আনুমানিক ভাগফল।</li><li><b>যাচাই:</b> ভাজক × আনুমানিক ভাগফল করো। গুণফল <b>বড়ো হয়ে গেলে</b> এক কম নাও; আবার দেখো।</li><li>বিয়োগের পর যা থাকল তা ভাজকের <b>সমান বা বড়ো</b> হলে এক বেশি নাও।</li><li><b>আঙুলের কৌশল:</b> ভাজ্যের ডান দিকের অঙ্কগুলো আঙুলে ঢেকে দেখো — বাকি অংশে ভাজক কয়বার আছে? ৪৫) ৯৪-এ শুধু ৯ দেখলে ৯ ÷ ৪৫ হয় না; ৯৪ দেখলে ৯৪ ÷ ৪৫ হয়।</li></ol>`
      + `<div class="jb-example"><h3>আনুমানিক বড়ো হয়ে গেলে</h3><p>৯৫ ÷ ৩৪: অনুমান ৯ ÷ ৩ = ৩। কিন্তু ৩৪ × ৩ = ১০২ > ৯৫ — বিয়োগ করা যাবে না! তাই এক কম: ৩৪ × ২ = ৬৮। ৯৫ − ৬৮ = ২৭। উত্তর <b>২, ভাগশেষ ২৭</b>।</p></div>`
      + `<h3>বোর্ডে ধাপে ধাপে</h3><p class="jb-note">নিজের অঙ্কও বসাতে পারো — বই থেকে অঙ্ক নিয়ে মিলিয়ে নাও।</p><div class="jb-board" data-d5></div>`
      + mcq("৩,২৬৬ ÷ ২৩ = ?", ["১৪২", "১৪৩", "১৪১, ভাগশেষ ২৩", "১৩২"], "l5a", "৩২ ÷ ২৩ = ১ (৯ বাকি); ৯৬ ÷ ২৩ = ৪ (৪ বাকি); ৪৬ ÷ ২৩ = ২। যাচাই ২৩ × ১৪২ = ৩,২৬৬।")
      + `<h3>নিজে করো</h3><div data-qa5></div></section>`

      /* পাঠ ৬ */
      + `<section class="jb-sec jb-lesson" id="s6"><p class="jb-step">পাঠ ৬</p><h2>ভাজ্য = ভাজক × ভাগফল + ভাগশেষ</h2>`
      + think("২০টি বিস্কুট প্রত্যেককে ৩টি করে দিলে ৬ জন পায়, ২টি বাঁচে। ৬ জনের হাতে আর বাঁচা বিস্কুট এক করলে কত হবে?", "৩ × ৬ = ১৮টি হাতে, আর ২টি বাঁচা — মোট ১৮ + ২ = <b>২০</b>, অর্থাৎ শুরুতে যত ছিল।")
      + `<p class="jb-big">ভাজ্য = ভাজক × ভাগফল + ভাগশেষ</p>`
      + `<div class="jb-two"><div><h3>✔️ ভাগের উত্তর যাচাই</h3><p>ভাজক × ভাগফল + ভাগশেষ করে যদি ভাজ্য ফিরে পাও, তবে ভাগ ঠিক। ভাগশেষ না থাকলে: ভাজক × ভাগফল = ভাজ্য।</p></div><div><h3>🔁 গুণ ও ভাগ উল্টো কাজ</h3><p>১২ × ৪ = ৪৮ হলে ৪৮ ÷ ৪ = ১২ এবং ৪৮ ÷ ১২ = ৪।<br>গুণ্য × গুণক = গুণফল ↔ ভাজ্য ÷ ভাজক = ভাগফল।</p></div></div>`
      + `<div class="jb-table" role="table"><div role="row"><b role="cell">অজানা ভাজ্য</b><span role="cell">ভাজ্য = ভাজক × ভাগফল + ভাগশেষ</span><span role="cell">৩৪ দিয়ে ভাগে ভাগফল ৩, ভাগশেষ ১০ → ৩৪ × ৩ + ১০ = ১১২</span></div><div role="row"><b role="cell">অজানা ভাজক</b><span role="cell">ভাজক = (ভাজ্য − ভাগশেষ) ÷ ভাগফল</span><span role="cell">৩৪০ ÷ ☐ = ১৭ → ☐ = ৩৪০ ÷ ১৭ = ২০</span></div><div role="row"><b role="cell">অজানা ভাগফল</b><span role="cell">ভাগফল = (ভাজ্য − ভাগশেষ) ÷ ভাজক</span><span role="cell">৬২৫ ÷ ☐ = ২৫ → ☐ = ২৫</span></div></div>`
      + `<h3>খেলা: রনির খাতা ঠিক না ভুল?</h3><p class="jb-note">প্রতিটি ভাগ যাচাই সূত্রে মিলিয়ে দেখো।</p>`
      + mcq("৮৭২ ÷ ২৮ = ৩১, ভাগশেষ ৪ — ঠিক?", ["ঠিক, কারণ ২৮ × ৩১ + ৪ = ৮৭২", "ভুল, ভাগশেষ ২৮ হবে", "ভুল, ভাগফল ৩২", "ঠিক বলা যায় না"], "l6a", "২৮ × ৩১ = ৮৬৮; ৮৬৮ + ৪ = ৮৭২ ✓")
      + mcq("৯৯৬ ÷ ৯ = ১১, ভাগশেষ ৬ — ঠিক?", ["ভুল; সঠিক ১১০, ভাগশেষ ৬", "ঠিক", "ভুল; সঠিক ১১১", "ভুল; ভাগশেষ ০"], "l6b", "৯ × ১১ + ৬ = ১০৫ ≠ ৯৯৬। ৯৯ ÷ ৯ = ১১, তারপর ৬ ÷ ৯ হয় না বলে ভাগফলে ০: ১১০, ভাগশেষ ৬।")
      + `<h3>নিজে করো: খালি ঘর পূরণ</h3><div data-qa6></div></section>`

      /* পাঠ ৭ */
      + `<section class="jb-sec jb-lesson" id="s7"><p class="jb-step">পাঠ ৭</p><h2>গুণ-ভাগ একসাথে আর কথার অঙ্ক</h2>`
      + think("১৪৪টি কাগজ সমান ১২ ভাগ করে ৩ ভাগ ভাইকে দিলে ভাই কয়টি পাবে?", "আগে এক ভাগ: ১৪৪ ÷ ১২ = ১২টি। তিন ভাগ: ১২ × ৩ = <b>৩৬টি</b>। এক লাইনে: ১৪৪ ÷ ১২ × ৩ = ১২ × ৩ = ৩৬।")
      + `<ol class="jb-rules"><li>একটি বাক্যে গুণ ও ভাগ দুটিই থাকলে <b>বাঁ থেকে ডানে</b> যেটি আগে আসে সেটি আগে করি।</li><li><b>একক পদ্ধতি:</b> “২৫ কেজির দাম জানা, ৩ কেজির দাম কত?” — আগে <b>১টির</b> দাম বের করো (ভাগ), তারপর যতগুলো চাই তত দিয়ে গুণ।</li><li>কথার অঙ্কে ভাগ চেনার শব্দ: <i>সমান ভাগ, প্রত্যেকে, প্রতিটিতে, কয়টি দল, কয়টি প্যাকেট লাগবে, একটির দাম</i>।</li></ol>`
      + `<div class="jb-example"><h3>উদাহরণ (একক পদ্ধতি)</h3><p>এক ডজন (১২টি) কমলার দাম ৩১২ টাকা। ২৫টির দাম কত?<br>১টির দাম = ৩১২ ÷ ১২ = ২৬ টাকা → ২৫টির দাম = ২৬ × ২৫ = <b>৬৫০ টাকা</b>।</p></div>`
      + mcq("৬৩৮ ÷ ২২ × ৩৫ = ?", ["১,০১৫", "১০", "৯২৮", "২৯"], "l7a", "৬৩৮ ÷ ২২ = ২৯; ২৯ × ৩৫ = ১,০১৫।")
      + `<h3>কথার অঙ্ক সমাধান করো</h3><div data-qa7></div>`
      + `<div class="jb-example"><h3>নিজে গল্প বানাও ✍️</h3><p>৩৬৫ ÷ ১২-এর জন্য একটি গল্প: <i>“রিয়াদদের বাগান থেকে ৩৬৫টি লিচু পেড়ে ১২ জন বন্ধুর মধ্যে সমান ভাগ করলে প্রত্যেকে কয়টি পাবে, কয়টি বাঁচবে?”</i> (উত্তর: ৩০টি করে, ৫টি বাঁচবে)। এবার তুমি ৫,৬২৫ ÷ ২৫ × ৫-এর গল্প বানাও আর সমাধান করো (উত্তর ১,১২৫)।</p></div>`
      + `</section>`

      + `<section class="jb-sec jb-story" id="story"><p class="jb-step">গল্প</p><h2>📖 বনভোজনের ভাগাভাগি</h2><p class="jb-note">মিতু আর রনির স্কুলের বনভোজন। সব জিনিস সমান ভাগ করার দায়িত্ব ওদের! প্রতিটি পাতার প্রশ্নের উত্তর দাও।</p><div data-story></div></section>`
      + `<section class="jb-sec jb-arena" id="games"><p class="jb-step">খেলার মাঠ</p><h2>🎮 খেলতে খেলতে অনুশীলন</h2><div data-arena></div></section>`
      + `<section class="jb-sec jb-mistakes"><h2>যে ভুলগুলো সাবধানে এড়াব</h2><div class="jb-mgrid">${MISTAKES.map(([t, d]) => `<div><h3>⚠️ ${esc(t)}</h3><p>${esc(d)}</p></div>`).join("")}</div></section>`
      + `<section class="jb-sec jb-game" id="s8"><h2>চূড়ান্ত যাচাই: ${bn(FINAL.length)}টি প্রশ্ন</h2><p class="jb-note">সহজ → মাঝারি → চ্যালেঞ্জ। প্রতিটির পর ব্যাখ্যা দেখাবে। খাতায় হিসাব করে তারপর উত্তর বাছো।</p><div data-final></div></section>`
      + `<section class="jb-sec jb-more" id="more"><p class="jb-step">আরও অনুশীলন</p><h2>✍️ খাতায় করার পাতা</h2><p class="jb-note">স্তর বেছে নাও। প্রতিবার নতুন ১০টি অঙ্ক আসবে; খাতায় করে তারপর “উত্তর দেখাও” চাপো। প্রিন্টও করা যায়।</p><div data-sheet></div></section>`
      + `<section class="jb-sec"><h2>আমি পারি ✓</h2><p class="jb-note">নিজে যাচাই করে টিক দাও।</p><div class="jb-can">${CAN.map((c, i) => `<label><input type="checkbox" data-can-i="${i}"> ${esc(c)}</label>`).join("")}</div></section>`
      + `<section class="jb-sec jb-home"><h2>অভিভাবক ও শিক্ষকের জন্য: ৬ দিনের পরিকল্পনা</h2>
        <div class="jb-table" role="table">${PLAN.map(([d, a, h]) => `<div role="row"><b role="cell">${d}</b><span role="cell">${esc(a)}</span><span role="cell">🏠 ${esc(h)}</span></div>`).join("")}</div>
        <h3>শ্রেণিকক্ষে পড়ানোর ধাপ</h3><ol class="jb-rules"><li><b>হাতে-কলমে শুরু:</b> দানা, বোতাম বা কাঠি দিয়ে সমান ভাগ করিয়ে ভাগশেষের ধারণা দিন — ভাগশেষ কেন ভাজকের চেয়ে ছোট, শিশু নিজেই বলবে।</li><li><b>দশ-এক মডেল:</b> ৬৫ ÷ ৫-এ ৬টি দশের বান্ডিল আর ৫টি কাঠি দিন; বান্ডিল খুলে ভাগ করার কাজটিই উপর-নিচে ভাগের অর্থ।</li><li><b>ছড়ায় ক্রম:</b> “ভাগ-গুণ-বিয়োগ-নামাও” বোর্ডের কোণে লিখে রাখুন।</li><li><b>প্রতিটি উত্তর যাচাই:</b> ভাজক × ভাগফল + ভাগশেষ — এটি অভ্যাসে পরিণত হলে শূন্য বাদ পড়ার ভুল আর হয় না।</li><li><b>দুই অঙ্কের ভাজক:</b> আনুমানিক ভাগফল ধরে বেশি হলে কমানো — ভুল হওয়া এখানে স্বাভাবিক; প্রশংসা করুন যে শিশু নিজে ধরতে পারছে।</li></ol>
        <p>বাড়িতে: বাজারের হিসাবে “১২টি ডিমের দাম ১৫৬ টাকা হলে ১টির দাম কত?” জাতীয় প্রশ্ন করুন; ক্যালকুলেটর নয়, খাতায় ভাগ করতে দিন।</p></section>`
      + foot;

    J.wire(root, ctx, { warmOut: "[data-warm]", warmAll: "চমৎকার! নামতা পাকা। এবার পাঠ ১।", warmSome: "ভাগের আগে ৬, ৭, ৮, ৯-এর নামতা একবার ঝালিয়ে নাও, তারপর পাঠ ১।" });

    sharer(root.querySelector("[data-share]"), ctx);
    dboard(root.querySelector("[data-d2]"), ctx, () => { const b = rnd(3, 9); const a = Math.random() < 0.5 ? rnd(b * 10 + 1, 99) : rnd(100, 999); return [a, b]; }, { own: true });
    dboard(root.querySelector("[data-d3]"), ctx, () => { const b = rnd(3, 9); let q = rnd(101, 999); if (Math.random() < 0.6) { const s = String(q).split(""); s[1] = "0"; q = Number(s.join("")); } return [b * q + rnd(0, b - 1), b]; });
    dboard(root.querySelector("[data-d5]"), ctx, () => { const b = rnd(12, 48); const q = rnd(11, 140); return [b * q + rnd(0, b - 1), b]; }, { own: true });

    const qaDiv = (fa, fb, ask) => () => { const b = fb(), a = fa(b), w = dwork(a, b); const which = ask || (w.R && Math.random() < 0.35 ? "r" : "q");
      return { q: `<p class="jb-qa-big">${cb(a)} ÷ ${bn(b)}</p><p class="jb-note">${which === "r" ? "ভাগশেষ কত?" : `ভাগফল কত?${w.R ? " (ভাগশেষ আলাদা — শুধু ভাগফল লেখো)" : ""}`}</p>`, a: which === "r" ? w.R : w.Q,
        steps: `<ol>${w.say.map((s) => `<li>${s.text}</li>`).join("")}</ol><p>উত্তর: ভাগফল ${cb(w.Q)}, ভাগশেষ ${bn(w.R)}। যাচাই: ${bn(b)} × ${cb(w.Q)} + ${bn(w.R)} = ${cb(a)}</p>` }; };
    J.answerBox(root.querySelector("[data-qa1]"), ctx, () => { const b = rnd(3, 9), q = rnd(2, 9), r = Math.random() < 0.4 ? 0 : rnd(1, b - 1), a = b * q + r; const ask = Math.random() < 0.5 ? "q" : "r";
      return { q: `<p class="jb-qa-story">${bn(a)}টি মার্বেল ${bn(b)} জনের মধ্যে সমান ভাগ করা হলো। ${ask === "q" ? "প্রত্যেকে কয়টি পেল?" : "কয়টি বেঁচে গেল? (না বাঁচলে ০ লেখো)"}</p>`, a: ask === "q" ? q : r, steps: `${bn(b)} × ${bn(q)} = ${bn(b * q)}${r ? ` আর ${bn(b)} × ${bn(q + 1)} = ${bn(b * (q + 1))} হলে বেশি হয়ে যায়` : ""}। তাই প্রত্যেকে ${bn(q)}টি, বাঁচে ${bn(a)} − ${bn(b * q)} = ${bn(r)}টি।${r ? "" : " ভাগশেষ ০ — নিঃশেষে বিভাজ্য।"}` }; });
    J.answerBox(root.querySelector("[data-qa2]"), ctx, qaDiv((b) => (Math.random() < 0.5 ? rnd(b * 10 + 1, 99) : rnd(100, 999)), () => rnd(3, 9)));
    J.answerBox(root.querySelector("[data-qa3]"), ctx, qaDiv((b) => { let q = rnd(101, 999); if (Math.random() < 0.6) { const s = String(q).split(""); s[rnd(1, 2)] = "0"; q = Number(s.join("")); } return b * q + rnd(0, b - 1); }, () => rnd(3, 9)));
    J.answerBox(root.querySelector("[data-qa4]"), ctx, () => { const d = rnd(2, 9), q = rnd(2, 9), rr = Math.random() < 0.5 ? 0 : rnd(1, d - 1); const b = d * 10, a = (d * q + rr) * 10; const ask = rr && Math.random() < 0.4 ? "r" : "q";
      return { q: `<p class="jb-qa-big">${cb(a)} ÷ ${cb(b)}</p><p class="jb-note">${ask === "r" ? "ভাগশেষ কত?" : "ভাগফল কত?"}</p>`, a: ask === "r" ? rr * 10 : q, steps: `দুটি থেকেই একটি শূন্য ঢেকে: ${bn(a / 10)} ÷ ${bn(d)} = ${bn(q)}${rr ? `, ভাগশেষ ${bn(rr)} দশ = ${bn(rr * 10)}` : ""}। যাচাই: ${cb(b)} × ${bn(q)}${rr ? ` + ${bn(rr * 10)}` : ""} = ${cb(a)}।` }; });
    J.answerBox(root.querySelector("[data-qa5]"), ctx, qaDiv((b) => b * rnd(3, 140) + rnd(0, b - 1), () => rnd(12, 58)));
    J.answerBox(root.querySelector("[data-qa6]"), ctx, () => {
      const t = rnd(0, 2), b = rnd(6, 45), q = rnd(3, 60), r = rnd(0, b - 1), a = b * q + r;
      if (t === 0) return { q: `<p class="jb-qa-big">☐ ÷ ${bn(b)} = ${bn(q)}, ভাগশেষ ${bn(r)}</p><p class="jb-note">ভাজ্য কত?</p>`, a, steps: `ভাজ্য = ভাজক × ভাগফল + ভাগশেষ = ${bn(b)} × ${bn(q)} + ${bn(r)} = ${cb(b * q)} + ${bn(r)} = ${cb(a)}।` };
      if (t === 1) return { q: `<p class="jb-qa-big">${cb(b * q)} ÷ ☐ = ${bn(q)}</p><p class="jb-note">খালি ঘরে কোন সংখ্যা?</p>`, a: b, steps: `ভাজক = ভাজ্য ÷ ভাগফল = ${cb(b * q)} ÷ ${bn(q)} = ${bn(b)}। যাচাই ${bn(q)} × ${bn(b)} = ${cb(b * q)}।` };
      return { q: `<p class="jb-qa-big">${cb(a)} = ${bn(b)} × ☐ + ${bn(r)}</p><p class="jb-note">খালি ঘরে কোন সংখ্যা?</p>`, a: q, steps: `${cb(a)} − ${bn(r)} = ${cb(b * q)}; তারপর ${cb(b * q)} ÷ ${bn(b)} = ${bn(q)}।` };
    });
    J.answerBox(root.querySelector("[data-qa7]"), ctx, () => { const [q, a, why] = WORDP[rnd(0, WORDP.length - 1)](); return { q: `<p class="jb-qa-story">${q}</p>`, a, steps: why }; });

    J.sheet(root.querySelector("[data-sheet]"), ctx, (lv) => {
      if (lv === 1) { const t = rnd(0, 2); if (t === 0) { const b = rnd(2, 9), q = rnd(2, 10); return { q: `${bn(b * q)} ÷ ${bn(b)} = ☐`, a: bn(q) }; } if (t === 1) { const b = rnd(3, 9), a = rnd(b * 10 + 1, 99), w = dwork(a, b); return { q: `${bn(a)} ÷ ${bn(b)} = ভাগফল ☐, ভাগশেষ ☐`, a: `${bn(w.Q)}, ${bn(w.R)}` }; } const d = rnd(2, 9), q = rnd(2, 9); return { q: `${bn(d * q * 10)} ÷ ${bn(d * 10)} = ☐`, a: bn(q) }; }
      if (lv === 2) { if (Math.random() < 0.3) { const b = rnd(6, 30), q = rnd(5, 40), r = rnd(0, b - 1); return { q: `ভাজক ${bn(b)}, ভাগফল ${bn(q)}, ভাগশেষ ${bn(r)} হলে ভাজ্য = ☐`, a: cb(b * q + r) }; } const b = rnd(3, 9), a = rnd(1000, 9999), w = dwork(a, b); return { q: `${cb(a)} ÷ ${bn(b)} = ভাগফল ☐, ভাগশেষ ☐`, a: `${cb(w.Q)}, ${bn(w.R)}` }; }
      if (Math.random() < 0.35) { const [q, a] = WORDP[rnd(0, WORDP.length - 1)](); return { q, a: cb(a) }; }
      const b = rnd(12, 58), a = b * rnd(11, 180) + rnd(0, b - 1), w = dwork(a, b); return { q: `${cb(a)} ÷ ${bn(b)} = ভাগফল ☐, ভাগশেষ ☐`, a: `${cb(w.Q)}, ${bn(w.R)}` };
    });

    J.finalTest(root.querySelector("[data-final]"), ctx, FINAL, 10);
    if (window.JBX) {
      window.JBX.story(root.querySelector("[data-story]"), { ctx, id: lessonId + "-story", pages: PLAY.story, endHtml: PLAY.storyEnd });
      window.JBX.arena(root.querySelector("[data-arena]"), PLAY.games(ctx, window.JBX));
    }
    J.can(root, ctx);
  }

  /* ---------- গল্প: বনভোজনের ভাগাভাগি ---------- */
  const art = (board, sub = "") => `<svg viewBox="0 0 400 230" role="img" aria-label="বনভোজনের ছবি, বোর্ডে লেখা: ${board}">
    <rect width="400" height="230" fill="#e3f3fb"/><path d="M0 130q100-24 200-6t200-8v114H0z" fill="#a9dc8a"/>
    <g transform="translate(345 92)"><rect x="-4" y="8" width="8" height="40" fill="#7a4b28"/><circle r="24" fill="#2f8a4a"/><circle cx="-14" cy="10" r="16" fill="#3a9c55"/></g>
    <path d="M150 180h170l24 40H126z" fill="#f05a5a"/>${[175, 225, 275].map((x) => plate(x, 200, 3)).join("")}
    <g transform="translate(14 14)"><rect width="200" height="${sub ? 70 : 52}" rx="10" fill="#fffdf6" stroke="#1b6fa8" stroke-width="3"/>
      <text x="100" y="32" font-size="${board.length > 20 ? 15 : board.length > 14 ? 18 : 22}" font-weight="800" text-anchor="middle" fill="#124c75" font-family="'Baloo Da 2',system-ui,sans-serif">${board}</text>
      ${sub ? `<text x="100" y="56" font-size="13" text-anchor="middle" fill="#3d5a6b" font-family="'Hind Siliguri',system-ui,sans-serif">${sub}</text>` : ""}</g>
    ${kid(70, 140, "#f2a93b")}${kid(104, 140, "#3b8fd9")}
  </svg>`;
  const STORY_RAW = [
    { title: "বাস ঠিক করা", art: art("১৮০ জন ÷ ৪৫ আসন", "কয়টি বাস লাগবে?"), text: "স্কুলের <b>১৮০ জন</b> শিক্ষার্থী বনভোজনে যাবে। প্রতিটি বাসে <b>৪৫টি</b> আসন। হেডস্যার জিজ্ঞেস করলেন, “কয়টি বাস লাগবে?” রনি ভাবল: ১৮ ÷ ৪ ≈ ৪; ৪৫ × ৪ = ১৮০ ✓।", q: "কয়টি বাস লাগবে?", opts: ["৪টি", "৫টি", "৩টি", "৪০টি"], why: "১৮০ ÷ ৪৫ = ৪, ভাগশেষ ০ — ঠিক ৪টি বাস ভরে যাবে।" },
    { title: "কমলার ঝুড়ি", art: art("৪৭৫ ÷ ৫ = ?", "পাঁচটি দল"), text: "মাঠে পৌঁছে শিক্ষার্থীদের <b>৫টি দলে</b> ভাগ করা হলো। ঝুড়িতে <b>৪৭৫টি</b> কমলা। মিতু উপর-নিচে ভাগ করল: ৪ ÷ ৫ হয় না, তাই ৪৭ দিয়ে শুরু…", q: "প্রতিটি দল কয়টি কমলা পাবে?", opts: ["৯৫টি", "৯৪টি", "৮৫টি", "৯৫০টি"], why: "৪৭ ÷ ৫ = ৯ (২ বাকি), ২৫ ÷ ৫ = ৫। উত্তর ৯৫। যাচাই ৫ × ৯৫ = ৪৭৫।" },
    { title: "চকলেটের প্যাকেট", art: art("৮৫ ÷ ২১ = ?", "প্রতি প্যাকেটে ২১টি"), text: "শিক্ষক রনিকে <b>৮৫টি</b> চকলেট দিয়ে বললেন, “প্রতি প্যাকেটে <b>২১টি</b> করে রাখো।” রনি ৮০ ÷ ২০ ভেবে অনুমান করল ৪।", q: "কয়টি প্যাকেট ভরবে, আর কয়টি চকলেট বাঁচবে?", opts: ["৪টি প্যাকেট, ১টি বাঁচবে", "৪টি প্যাকেট, কিছুই বাঁচবে না", "৫টি প্যাকেট", "৩টি প্যাকেট, ২২টি বাঁচবে"], why: "২১ × ৪ = ৮৪; ৮৫ − ৮৪ = ১। ভাগশেষ ১ < ২১ ✓।" },
    { title: "রনির খাতায় শূন্য উধাও", art: art("৬৪২ ÷ ৬ = ১৭ ?", "রনির হিসাব"), text: "দুপুরে <b>৬৪২টি</b> পিঠা <b>৬টি</b> থালায় সমান রাখতে হবে। রনি লিখল, “প্রতি থালায় ১৭টি।” মিতু হেসে বলল, “যাচাই করো তো!” ৬ × ১৭ = ১০২… এত কম?", q: "সঠিক উত্তর কোনটি?", opts: ["১০৭টি", "১৭টি", "১০৮টি", "১১৭টি"], why: "৬ ÷ ৬ = ১; ৪ নামালে ৪ ÷ ৬ হয় না — ভাগফলে ০; ৪২ ÷ ৬ = ৭। তাই ১০৭।" },
    { title: "খেলার পুরস্কার", art: art("৯৬০ টাকা ÷ ৮০ টাকা", "একটি বলের দাম ৮০ টাকা"), text: "খেলার পুরস্কার কিনতে <b>৯৬০ টাকা</b> আছে। একটি ফুটবলের দাম <b>৮০ টাকা</b>। মিতু দুটি সংখ্যা থেকেই একটি শূন্য ঢেকে দিল: ৯৬ ÷ ৮।", q: "কয়টি ফুটবল কেনা যাবে?", opts: ["১২টি", "১২০টি", "১১টি", "৮টি"], why: "৯৬ ÷ ৮ = ১২। যাচাই ৮০ × ১২ = ৯৬০।" },
    { title: "আলুর দাম", art: art("২৫ কেজি = ২,২৭৫ টাকা", "৩ কেজির দাম?"), text: "রান্নার জন্য <b>২৫ কেজি</b> আলু কেনা হয়েছিল <b>২,২৭৫ টাকায়</b>। পরের সপ্তাহে আরও <b>৩ কেজি</b> লাগবে। মিতু বলল, “আগে ১ কেজির দাম বের করি।”", q: "৩ কেজি আলুর দাম কত?", opts: ["২৭৩ টাকা", "৯১ টাকা", "৭৫৮ টাকা", "৩০০ টাকা"], why: "১ কেজি: ২,২৭৫ ÷ ২৫ = ৯১ টাকা; ৩ কেজি: ৯১ × ৩ = ২৭৩ টাকা।" },
    { title: "ফেরার পথে ধাঁধা", art: art("☐ ÷ ৩৪ = ৩, শেষ ১০", "শিক্ষকের ধাঁধা"), text: "বাসে শিক্ষক ধাঁধা দিলেন: “আমি একটি সংখ্যা ভেবেছি। একে <b>৩৪</b> দিয়ে ভাগ করলে ভাগফল <b>৩</b> আর ভাগশেষ <b>১০</b>। সংখ্যাটি কত?”", q: "সংখ্যাটি কত?", opts: ["১১২", "১০২", "৯২", "১৩৬"], why: "ভাজ্য = ভাজক × ভাগফল + ভাগশেষ = ৩৪ × ৩ + ১০ = ১০২ + ১০ = ১১২।" },
  ];

  const STORY = STORY_RAW.map((p) => ({ title: p.title, art: p.art, text: p.text, q: [p.q, p.opts, p.why] }));

  function games(ctx, JBX) {
    const opts4 = (ans, extra) => { const s = new Set([ans]); extra.forEach((x) => { if (s.size < 4 && x > 0 && x !== ans) s.add(x); }); let t = 1; while (s.size < 4) { s.add(ans + t); t += 1; } return sh([...s]); };
    return [
      { name: "নামতা-ভাগ দৌড়", icon: "⚡", desc: "৬০ সেকেন্ডে যত পারো: নামতা উল্টে ভাগ।", run: (box) => JBX.timed(box, { ctx, best: "best:c4m4-fast", intro: "যেমন ৫৬ ÷ ৮ — ৮-এর নামতায় কোথায় ৫৬ আছে?", make: () => {
        const b = rnd(2, 9), q = rnd(2, 12), a = b * q;
        return { q: `<p class="jbt-num">${bn(a)} ÷ ${bn(b)}</p>`, opts: opts4(q, [q + 1, q - 1, q + 2, b]).map(bn), ans: bn(q), why: `${bn(b)} × ${bn(q)} = ${bn(a)}, তাই ${bn(a)} ÷ ${bn(b)} = ${bn(q)}।` };
      } }) },
      { name: "ভাগশেষ শিকারি", icon: "🎯", desc: "৬০ সেকেন্ডে যত পারো: ভাগশেষ কত বলো।", run: (box) => JBX.timed(box, { ctx, best: "best:c4m4-rem", intro: "ভাজকের নামতায় সবচেয়ে কাছের ছোট সংখ্যাটি খোঁজো, বাকিটাই ভাগশেষ।", make: () => {
        const b = rnd(3, 9), q = rnd(2, 11), r = rnd(0, b - 1), a = b * q + r;
        const s = new Set([r]); while (s.size < 4) s.add(rnd(0, b));
        return { q: `<p class="jbt-num">${bn(a)} ÷ ${bn(b)}</p><p>ভাগশেষ?</p>`, opts: sh([...s]).map(bn), ans: bn(r), why: `${bn(b)} × ${bn(q)} = ${bn(b * q)}; ${bn(a)} − ${bn(b * q)} = ${bn(r)}।` };
      } }) },
      { name: "জোড়া মেলাও", icon: "🃏", desc: "কার্ড উল্টে ভাগ আর তার ভাগফল জোড়া মেলাও।", run: (box) => {
        const pool = sh([[96, 8], [125, 5], [144, 12], [180, 45], [240, 60], [816, 4], [72, 6], [165, 55], [490, 7], [300, 25]]);
        const seen = new Set(); const pairs = [];
        for (const [x, y] of pool) { if (pairs.length >= 6) break; if (seen.has(x / y)) continue; seen.add(x / y); pairs.push([`${cb(x)} ÷ ${bn(y)}`, cb(x / y)]); }
        JBX.memory(box, { ctx, pairs, best: "best:c4m4-mem" });
      } },
    ];
  }

  window.JB_PLAY["c4-math-4"] = { story: STORY, games, storyEnd: "<p>দিন শেষে হেডস্যার বললেন, “আজ একটাও ঝগড়া হয়নি, কারণ সবকিছু সমান ভাগ হয়েছে!” 🎉 গল্পের প্রতিটি ভাগ খাতায় উপর-নিচে করে যাচাই করো।</p>" };
  window.JB_LESSONS["c4-math-4"] = { rich: true, render, hero: { scene: HERO, hello: "স্কুলের বনভোজনে কমলা, চকলেট, পিঠা — সব সমান ভাগ করার দায়িত্ব মিতু আর রনির! চলো, ভাগ, ভাগশেষ, উপর-নিচে ভাগ আর আনুমানিক ভাগফল শিখি।" }, _test: { dwork, dgrid } };
})();

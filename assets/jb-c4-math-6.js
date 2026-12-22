/* খুদে পাঠশালা · আমার বই — ৪র্থ শ্রেণি প্রাথমিক গণিত, অধ্যায় ৬: গুণিতক ও গুণনীয়ক। থিম: “মৌচাকের সংখ্যা”।
   অধ্যায়ের বিষয় ও ক্রম NCTB পাঠ্যবই (২০২৬, পৃষ্ঠা ৮১–৯৬) অনুসারে; ব্যাখ্যা, উদাহরণ, ছবি, গল্প, খেলা ও প্রশ্ন প্রশ্নপাঠের নিজস্ব। */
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
  const list = (a, sep = ", ") => a.map(bn).join(sep);

  /* ---------- সংখ্যার হিসাব ---------- */
  const factors = (n) => { const f = []; for (let i = 1; i <= n; i++) if (n % i === 0) f.push(i); return f; };
  const pairs = (n) => { const p = []; for (let i = 1; i * i <= n; i++) if (n % i === 0) p.push([i, n / i]); return p; };
  const isPrime = (n) => n > 1 && factors(n).length === 2;
  const pf = (n) => { const out = []; let m = n, p = 2; while (m > 1) { while (m % p === 0) { out.push(p); m /= p; } p += 1; } return out; };
  const PRIMES100 = Array.from({ length: 100 }, (_, i) => i + 1).filter(isPrime);
  const multiples = (n, k = 10) => Array.from({ length: k }, (_, i) => n * (i + 1));
  const kind = (n) => (n === 1 ? "কোনোটিই নয়" : isPrime(n) ? "মৌলিক" : "যৌগিক");

  /* ---------- দৃশ্য: মৌচাক ---------- */
  const hexPath = (cx, cy, r) => { const p = []; for (let i = 0; i < 6; i++) { const a = Math.PI / 180 * (60 * i - 30); p.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`); } return `M${p.join("L")}Z`; };
  const bee = (x, y, s = 1, flip = false) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})"><ellipse cx="-4" cy="-12" rx="9" ry="12" fill="#e8f4ff" opacity=".85" transform="rotate(-20)"/><ellipse cx="6" cy="-12" rx="8" ry="11" fill="#e8f4ff" opacity=".85" transform="rotate(20)"/><ellipse rx="15" ry="10" fill="#ffc83d"/><path d="M-5-9v18M3-9.5v19" stroke="#3b2a12" stroke-width="4"/><circle cx="14" cy="-2" r="6" fill="#3b2a12"/><circle cx="16" cy="-4" r="1.6" fill="#fff"/><path d="M-15 0l-6 2" stroke="#3b2a12" stroke-width="2"/></g>`;
  const comb = (x0, y0, nums, hi = []) => nums.map((n, i) => { const r = 22, row = Math.floor(i / 5), col = i % 5, cx = x0 + col * r * 1.75 + (row % 2) * r * 0.875, cy = y0 + row * r * 1.52; return `<path d="${hexPath(cx, cy, r)}" fill="${hi.includes(n) ? "#ffb703" : "#fff3c4"}" stroke="#c98a00" stroke-width="2.5"/><text x="${cx}" y="${cy + 7}" font-size="19" font-weight="800" text-anchor="middle" fill="#5a3b00" font-family="'Baloo Da 2',system-ui,sans-serif">${bn(n)}</text>`; }).join("");
  const HERO = `<svg viewBox="0 0 560 300" role="img" aria-label="মৌচাকের ঘরে ১ থেকে ১৫ সংখ্যা; ৩-এর গুণিতকের ঘরগুলো মধুতে ভরা; মৌমাছিরা উড়ছে, রিয়া আর রনি দেখছে">
    <rect width="560" height="300" fill="#fff8e1"/><path d="M0 220q140-30 280-8t280-10v98H0z" fill="#b7e4a0"/>
    <path d="M300 0c0 40-10 52 0 70" stroke="#7a4b28" stroke-width="10" fill="none"/>
    <g>${comb(230, 92, Array.from({ length: 15 }, (_, i) => i + 1), [3, 6, 9, 12, 15])}</g>
    ${bee(160, 70, 1.1)}${bee(470, 110, 1, true)}${bee(520, 40, .8, true)}
    <g transform="translate(20 18)"><rect width="190" height="64" rx="12" fill="#fffdf6" stroke="#c98a00" stroke-width="3"/>
      <text x="95" y="30" font-size="18" font-weight="800" text-anchor="middle" fill="#7a4f00" font-family="'Baloo Da 2',system-ui,sans-serif">৩, ৬, ৯, ১২, ১৫ …</text>
      <text x="95" y="53" font-size="15" font-weight="700" text-anchor="middle" fill="#c2410c" font-family="'Hind Siliguri',system-ui,sans-serif">মধু কোন ঘরগুলোতে?</text></g>
    <g transform="translate(80 210)"><rect x="-11" y="22" width="22" height="34" rx="8" fill="#e85d8a"/><circle cy="9" r="13" fill="#c98b5e"/><path d="M-14 7c-1-13 7-18 14-18s15 5 14 18c-3-6-7-8-14-8s-10 2-14 8z" fill="#2b2230"/></g>
    <g transform="translate(118 212)"><rect x="-11" y="22" width="22" height="34" rx="8" fill="#3b8fd9"/><circle cy="9" r="13" fill="#c98b5e"/><path d="M-14 7c-1-13 7-18 14-18s15 5 14 18c-3-6-7-8-14-8s-10 2-14 8z" fill="#2b2230"/></g>
  </svg>`;

  /* ---------- যন্ত্র ১: ১–১০০ চার্টে গুণিতক ---------- */
  function chart100(el, ctx) {
    let a = 3, b = 0;
    const draw = () => {
      const ma = (n) => n % a === 0, mb = (n) => b && n % b === 0;
      const cells = Array.from({ length: 100 }, (_, i) => { const n = i + 1, x = ma(n), y = mb(n); return `<span class="jb-c100${x && y ? " is-both" : x ? " is-a" : y ? " is-b" : ""}">${bn(n)}</span>`; }).join("");
      const la = Array.from({ length: 100 }, (_, i) => i + 1).filter(ma), lb = b ? Array.from({ length: 100 }, (_, i) => i + 1).filter(mb) : [], both = la.filter((n) => lb.includes(n));
      el.innerHTML = `<div class="jb-c100-ctl"><label>প্রথম সংখ্যা <select data-a>${[2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => `<option value="${n}" ${n === a ? "selected" : ""}>${bn(n)}</option>`).join("")}</select></label><label>দ্বিতীয় সংখ্যা <select data-b><option value="0">— নেই —</option>${[2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => `<option value="${n}" ${n === b ? "selected" : ""}>${bn(n)}</option>`).join("")}</select></label></div>`
        + `<div class="jb-c100-grid" role="img" aria-label="১ থেকে ১০০ পর্যন্ত সংখ্যার চার্ট">${cells}</div>`
        + `<p class="jb-c100-key"><span class="is-a"></span>${bn(a)}-এর গুণিতক${b ? ` <span class="is-b"></span>${bn(b)}-এর গুণিতক <span class="is-both"></span>দুটিরই গুণিতক` : ""}</p>`
        + `<p class="jb-colw-say">১০০ পর্যন্ত ${bn(a)}-এর গুণিতক <b>${bn(la.length)}টি</b>: প্রতি ${bn(a)} ঘর পরপর রং — ${bn(a)} × ১, ${bn(a)} × ২, ${bn(a)} × ৩ …। ${b ? `${bn(b)}-এর গুণিতক ${bn(lb.length)}টি। দুটিরই গুণিতক (<b>সাধারণ গুণিতক</b>): ${both.length ? list(both) : "১০০-এর মধ্যে নেই"}।` : "দ্বিতীয় একটি সংখ্যা বাছলে দুটিরই গুণিতক কোনগুলো তাও দেখবে।"}</p>`;
      el.querySelector("[data-a]").onchange = (e) => { a = Number(e.target.value); draw(); el.querySelector("[data-a]").focus(); };
      el.querySelector("[data-b]").onchange = (e) => { b = Number(e.target.value); draw(); el.querySelector("[data-b]").focus(); };
    };
    draw();
  }

  /* ---------- যন্ত্র ২: ছিপি সাজিয়ে গুণনীয়ক ---------- */
  function arrayer(el, ctx) {
    let n = 12;
    const grid = (r, c) => { const s = Math.min(14, Math.floor(150 / Math.max(r, c))); return `<svg viewBox="0 0 ${c * s + 4} ${r * s + 4}" width="${c * s + 4}" height="${r * s + 4}" aria-hidden="true">${Array.from({ length: r * c }, (_, i) => `<circle cx="${2 + (i % c) * s + s / 2}" cy="${2 + Math.floor(i / c) * s + s / 2}" r="${s / 2 - 1.2}" fill="#e63946" stroke="#9d0208"/>`).join("")}</svg>`; };
    const draw = () => {
      const P = pairs(n), F = factors(n);
      const arr = P.flatMap(([r, c]) => (r === c ? [[r, c]] : [[r, c], [c, r]]));
      el.innerHTML = `<div class="jb-share-ctl"><label>ছিপি <input type="range" min="2" max="40" value="${n}" data-n> <b>${bn(n)}</b>টি</label></div>`
        + `<div class="jb-arr-row">${arr.map(([r, c]) => `<figure class="jb-arr">${grid(r, c)}<figcaption>${bn(r)} সারি × ${bn(c)}টি</figcaption></figure>`).join("")}</div>`
        + `<p class="jb-colw-say">${bn(n)}টি ছিপি সমান সারিতে, কোনো ছিপি বাকি না রেখে সাজানো যায় <b>${bn(arr.length)}ভাবে</b>। সারির সংখ্যাগুলোই ${bn(n)}-এর <b>গুণনীয়ক</b>: <b>${list(F)}</b>। জোড়ায় জোড়ায়: ${P.map(([x, y]) => `${bn(x)} × ${bn(y)}`).join(", ")}।${F.length === 2 ? ` <b>মাত্র দুটি গুণনীয়ক (১ ও ${bn(n)}) — তাই ${bn(n)} মৌলিক সংখ্যা!</b> শুধু একটি লম্বা সারিতেই সাজানো যায়।` : ""}</p>`;
      el.querySelector("[data-n]").oninput = (e) => { n = Number(e.target.value); draw(); el.querySelector("[data-n]").focus(); };
    };
    draw();
  }

  /* ---------- যন্ত্র ৩: মৌলিক সংখ্যার ছাঁকনি ---------- */
  function sieve(el, ctx) {
    const { tone } = ctx; let k = 0;
    const STEPS = [
      ["শুরু", "১ থেকে ১০০ পর্যন্ত সব সংখ্যা। এবার ধাপে ধাপে যৌগিক সংখ্যাগুলো কেটে দেব — যা বাকি থাকবে সেগুলোই মৌলিক।"],
      ["১ বাদ", "১-এর গুণনীয়ক মাত্র একটি (১ নিজেই)। তাই ১ মৌলিকও নয়, যৌগিকও নয় — বাদ দিলাম।"],
      ["২", "২ মৌলিক (গুণনীয়ক ১ ও ২) — গোল করলাম। ২-এর চেয়ে বড়ো ২-এর সব গুণিতক (৪, ৬, ৮ …) কেটে দিলাম, কারণ এদের ২ দিয়ে ভাগ যায়।"],
      ["৩", "৩ কাটা পড়েনি, তাই মৌলিক — গোল। ৩-এর বড়ো গুণিতকগুলো (৯, ১৫, ২১ …; ৬, ১২ আগেই কাটা) কেটে দিলাম।"],
      ["৫", "৪ আগেই কাটা (২-এর গুণিতক)। পরের না-কাটা সংখ্যা ৫ — মৌলিক। ৫-এর বড়ো গুণিতক (২৫, ৩৫, ৫৫ …) কাটলাম।"],
      ["৭", "৭ মৌলিক — গোল। ৭-এর বড়ো গুণিতক (৪৯, ৭৭, ৯১ …) কাটলাম।"],
      ["বাকিগুলো", "পরের না-কাটা সংখ্যা ১১। কিন্তু ১১-এর যেসব গুণিতক ১০০-এর মধ্যে (২২, ৩৩ … ৯৯), সেগুলো আগেই কাটা পড়েছে, কারণ তারা ২, ৩, ৫ বা ৭-এরও গুণিতক। তাই না-কাটা সব সংখ্যাই মৌলিক!"],
    ];
    const state = (n) => {
      if (k >= 1 && n === 1) return "x";
      const ps = [2, 3, 5, 7].slice(0, Math.max(0, k - 1));
      if (ps.includes(n)) return "p";
      if (ps.some((p) => n % p === 0)) return "x";
      if (k >= 6 && n > 1) return "p";
      return "";
    };
    const draw = () => {
      const cells = Array.from({ length: 100 }, (_, i) => { const s = state(i + 1); return `<span class="jb-c100${s === "p" ? " is-prime" : s === "x" ? " is-cut" : ""}">${bn(i + 1)}</span>`; }).join("");
      const done = k >= STEPS.length - 1;
      el.innerHTML = `<div class="jb-c100-grid jb-sieve">${cells}</div><p class="jb-colw-say" aria-live="polite"><b>ধাপ ${bn(k)} (${STEPS[k][0]}):</b> ${STEPS[k][1]}${done ? `<br>১০০ পর্যন্ত মৌলিক সংখ্যা <b>${bn(PRIMES100.length)}টি</b>: ${list(PRIMES100)}।` : ""}</p>`
        + `<p class="jb-colw-bar"><button type="button" class="jr-pill" data-step ${done ? "disabled" : ""}>পরের ধাপ →</button> <button type="button" class="jr-pill" data-all>সব ধাপ</button> <button type="button" class="jr-pill" data-reset>আবার শুরু</button></p>`;
      el.querySelector("[data-step]").onclick = () => { k = Math.min(STEPS.length - 1, k + 1); tone(true); draw(); };
      el.querySelector("[data-all]").onclick = () => { k = STEPS.length - 1; draw(); };
      el.querySelector("[data-reset]").onclick = () => { k = 0; draw(); };
    };
    draw();
  }

  /* ---------- যন্ত্র ৪: উৎপাদক গাছ ---------- */
  function treeSvg(n, k) {
    const P = pf(n), L = P.length - 1, show = Math.min(k, L);
    const dx = 48, dy = 58, W = 120 + (L + 1) * dx, H = 56 + show * dy;
    let g = "", cur = n, x = 70, y = 30;
    const node = (cx, cy, v, prime) => prime ? `<rect x="${cx - 20}" y="${cy - 16}" width="40" height="32" rx="6" fill="#ffe08a" stroke="#c98a00" stroke-width="2.5"/><text x="${cx}" y="${cy + 7}" font-size="18" font-weight="800" text-anchor="middle" fill="#5a3b00" font-family="'Baloo Da 2',system-ui,sans-serif">${bn(v)}</text>`
      : `<circle cx="${cx}" cy="${cy}" r="20" fill="#fff" stroke="#2a7f62" stroke-width="2.5"/><text x="${cx}" y="${cy + 7}" font-size="${v > 99 ? 15 : 18}" font-weight="800" text-anchor="middle" fill="#1f4e3d" font-family="'Baloo Da 2',system-ui,sans-serif">${bn(v)}</text>`;
    for (let i = 0; i < show; i++) {
      const p = P[i], rest = cur / p;
      g += `<path d="M${x - 10} ${y + 17}L${x - dx + 8} ${y + dy - 17}M${x + 10} ${y + 17}L${x + dx - 8} ${y + dy - 17}" stroke="#7a5a2a" stroke-width="2.5"/>`;
      g += node(x, y, cur, false) + node(x - dx, y + dy, p, true);
      cur = rest; x += dx; y += dy;
    }
    g += node(x, y, cur, isPrime(cur));
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" style="max-width:100%" role="img" aria-label="${bn(n)}-এর উৎপাদক গাছ">${g}</svg>`;
  }
  function ftree(el, ctx, get, o = {}) {
    const { tone } = ctx; let n, k = 0;
    const draw = () => {
      const P = pf(n), L = P.length - 1, done = k >= L;
      let cur = n; for (let i = 0; i < Math.min(k, L); i++) cur /= P[i];
      const say = k === 0 ? `${bn(n)}-কে সবচেয়ে ছোট কোন মৌলিক সংখ্যা দিয়ে নিঃশেষে ভাগ করা যায়? ২ দিয়ে শুরু করো, না হলে ৩, তারপর ৫ …` : `${bn(cur * P[k - 1])} = ${bn(P[k - 1])} × ${bn(cur)}। ${bn(P[k - 1])} মৌলিক — হলুদ বাক্সে থামল।${isPrime(cur) ? ` ${bn(cur)}-ও মৌলিক — গাছ শেষ!` : ` ${bn(cur)} যৌগিক — আরও ভাঙতে হবে।`}`;
      el.innerHTML = `<div class="jb-tree">${treeSvg(n, k)}</div><p class="jb-colw-say" aria-live="polite">${say}${done ? `<br><b>${bn(n)} = ${list(P, " × ")}</b> — সব গুণনীয়ক মৌলিক, তাই এটিই মৌলিক উৎপাদকে বিশ্লেষণ। মৌলিক গুণনীয়ক: <b>${list([...new Set(P)])}</b>।` : ""}</p>`
        + `<p class="jb-colw-bar"><button type="button" class="jr-pill" data-step ${done ? "disabled" : ""}>পরের ভাঙন →</button> <button type="button" class="jr-pill" data-all>পুরো গাছ</button> <button type="button" class="jr-pill" data-new>নতুন সংখ্যা</button></p>`
        + (o.own ? `<details class="jb-own"><summary>নিজের সংখ্যা দিয়ে দেখি</summary><p><label>সংখ্যা <input inputmode="numeric" maxlength="3" data-own value="${bn(n)}"></label> <button type="button" class="jr-pill" data-go>দেখাও</button></p><p class="jb-own-err" data-own-err></p></details>` : "");
      el.querySelector("[data-step]").onclick = () => { k = Math.min(L, k + 1); tone(true); draw(); };
      el.querySelector("[data-all]").onclick = () => { k = L; draw(); };
      el.querySelector("[data-new]").onclick = () => start(get());
      el.querySelector("[data-go]")?.addEventListener("click", () => {
        const v = Number(toEn(el.querySelector("[data-own]").value).replace(/\D/g, "")), err = el.querySelector("[data-own-err]");
        if (!v || v < 4 || v > 999) { err.textContent = "৪ থেকে ৯৯৯-এর মধ্যে একটি সংখ্যা লেখো।"; return; }
        if (isPrime(v)) { err.textContent = `${bn(v)} মৌলিক সংখ্যা — একে আর ভাঙা যায় না (গুণনীয়ক শুধু ১ ও ${bn(v)})।`; return; }
        start(v, true);
      });
    };
    const start = (v, keep) => { n = v; k = 0; draw(); if (keep) el.querySelector(".jb-own")?.setAttribute("open", ""); };
    start(get());
  }

  /* ---------- যন্ত্র ৫: ২, ৫, ১০ দিয়ে বিভাজ্য? ---------- */
  function divBoard(el, ctx) {
    const { tone } = ctx; let n, sel, cnt = 0, ok = 0;
    const next = () => {
      const last = pick([0, 0, 5, rnd(1, 9), 2 * rnd(1, 4)]); n = rnd(1, 99) * 10 + last; if (Math.random() < 0.3) n = rnd(10, 99) * 100 + rnd(0, 9) * 10 + last; sel = new Set();
      el.innerHTML = `<p class="jb-qa-big">${bn(n)}</p><p class="jb-note">সংখ্যাটি কোন কোনটি দিয়ে নিঃশেষে বিভাজ্য? সবগুলো বাছো (একটিও না হলে কিছু না বেছেই যাচাই চাপো)।</p>`
        + `<div class="jb-relbtns jb-div3">${[2, 5, 10].map((d) => `<button type="button" class="jb-relbtn" data-d="${d}" aria-pressed="false"><b>${bn(d)}</b><small>দিয়ে বিভাজ্য</small></button>`).join("")}</div>`
        + `<p class="jb-colw-bar"><button type="button" class="jr-pill" data-chk>যাচাই করো</button> <span class="jb-note">${cnt ? `ঠিক: ${bn(ok)} / ${bn(cnt)}` : ""}</span></p><div class="jb-why" data-why hidden></div>`;
      el.querySelectorAll("[data-d]").forEach((b) => (b.onclick = () => { const d = Number(b.dataset.d); if (sel.has(d)) sel.delete(d); else sel.add(d); b.setAttribute("aria-pressed", sel.has(d)); b.classList.toggle("is-on", sel.has(d)); }));
      el.querySelector("[data-chk]").onclick = () => {
        const right = [2, 5, 10].filter((d) => n % d === 0), good = right.length === sel.size && right.every((d) => sel.has(d));
        tone(good); cnt += 1; if (good) ok += 1;
        el.querySelectorAll("[data-d]").forEach((b) => { b.disabled = true; const d = Number(b.dataset.d); b.classList.add(n % d === 0 ? "is-ok" : sel.has(d) ? "is-bad" : "is-off"); });
        el.querySelector("[data-chk]").disabled = true;
        const u = n % 10, w = el.querySelector("[data-why]"); w.hidden = false;
        w.innerHTML = `${good ? "✓ ঠিক!" : "✗ পুরোপুরি মেলেনি।"} একক স্থানের অঙ্ক <b>${bn(u)}</b>। ${u % 2 === 0 ? `জোড় (০, ২, ৪, ৬, ৮-এর একটি) → ২ দিয়ে বিভাজ্য।` : "বিজোড় → ২ দিয়ে বিভাজ্য নয়।"} ${u === 0 || u === 5 ? "০ বা ৫ → ৫ দিয়ে বিভাজ্য।" : "০ বা ৫ নয় → ৫ দিয়ে বিভাজ্য নয়।"} ${u === 0 ? "০ → ১০ দিয়েও বিভাজ্য।" : "০ নয় → ১০ দিয়ে বিভাজ্য নয়।"} <button type="button" class="jr-pill" data-nx>পরেরটি →</button>`;
        w.querySelector("[data-nx]").onclick = next;
      };
    };
    next();
  }

  /* ---------- বিষয়বস্তু ---------- */
  const OUTCOMES = [
    "কোনো সংখ্যার গুণিতক কী, তা বলতে এবং যেকোনো সংখ্যার প্রথম কয়েকটি গুণিতক লিখতে পারব; বুঝব গুণিতক অসীম।",
    "কোনো সংখ্যার গুণনীয়ক (উৎপাদক) কী, তা বলতে এবং সব গুণনীয়ক জোড়ায় জোড়ায় খুঁজে বের করতে পারব; বুঝব গুণনীয়ক নির্দিষ্ট।",
    "গুণিতক ও গুণনীয়কের সম্পর্ক বুঝিয়ে বলতে পারব: ১২ = ৩ × ৪ হলে ৩ ও ৪ হলো ১২-এর গুণনীয়ক, আর ১২ হলো ৩ ও ৪-এর গুণিতক।",
    "মৌলিক ও যৌগিক সংখ্যা চিনতে পারব; ১০০ পর্যন্ত মৌলিক সংখ্যা ছাঁকনি পদ্ধতিতে বের করতে পারব; জানব ১ মৌলিকও নয়, যৌগিকও নয়।",
    "উৎপাদক গাছ এঁকে যৌগিক সংখ্যাকে মৌলিক উৎপাদকে বিশ্লেষণ করতে পারব (যেমন ৩০ = ২ × ৩ × ৫)।",
    "একক স্থানের অঙ্ক দেখে বলতে পারব সংখ্যাটি ২, ৫ বা ১০ দিয়ে বিভাজ্য কি না।",
  ];
  const WARMUP = [
    ["৬ × ৭ = ?", ["৪২", "৩৬", "৪৮", "১৩"], "৬-এর নামতা: …৩০, ৩৬, ৪২।"],
    ["২৪ ÷ ৬ = ?", ["৪", "৩", "৬", "১৮"], "৬ × ৪ = ২৪।"],
    ["২৫ ÷ ৪ করলে ভাগশেষ কত?", ["১", "০", "৪", "৬"], "৪ × ৬ = ২৪; ২৫ − ২৪ = ১। ভাগশেষ ০ নয়, তাই ২৫ সংখ্যাটি ৪ দিয়ে নিঃশেষে বিভাজ্য নয়।"],
  ];
  const FINAL = [
    ["সহজ", "৮-এর প্রথম পাঁচটি গুণিতক কোনগুলো?", ["৮, ১৬, ২৪, ৩২, ৪০", "১, ২, ৪, ৮", "৮, ১৮, ২৮, ৩৮, ৪৮", "০, ৮, ১৬, ২৪, ৩২"], "৮ × ১, ৮ × ২ … ৮ × ৫। ০-কে আমরা গুণিতক হিসেবে গুনি না।"],
    ["সহজ", "১৮-এর গুণনীয়ক কোনগুলো?", ["১, ২, ৩, ৬, ৯, ১৮", "১৮, ৩৬, ৫৪", "২, ৩, ৬, ৯", "১, ২, ৩, ৪, ৬, ৯, ১৮"], "জোড়ায়: ১ × ১৮, ২ × ৯, ৩ × ৬। ৪ দিয়ে ১৮ নিঃশেষে ভাগ যায় না।"],
    ["সহজ", "কোনটি মৌলিক সংখ্যা?", ["২৯", "২৭", "৩৯", "৫১"], "২৯-এর গুণনীয়ক শুধু ১ ও ২৯। ২৭ = ৩ × ৯, ৩৯ = ৩ × ১৩, ৫১ = ৩ × ১৭।"],
    ["সহজ", "১ সম্পর্কে কোনটি সঠিক?", ["১ মৌলিকও নয়, যৌগিকও নয়", "১ মৌলিক", "১ যৌগিক", "১ জোড় মৌলিক"], "১-এর গুণনীয়ক মাত্র একটি।"],
    ["মাঝারি", "একমাত্র জোড় মৌলিক সংখ্যা কোনটি?", ["২", "৪", "০", "১০"], "অন্য সব জোড় সংখ্যা ২ দিয়েও ভাগ যায়, তাই তাদের দুইয়ের বেশি গুণনীয়ক।"],
    ["মাঝারি", "১২ = ৩ × ৪ — কোনটি সঠিক?", ["১২ হলো ৩-এর গুণিতক", "৩ হলো ১২-এর গুণিতক", "১২ হলো ৩-এর গুণনীয়ক", "৪ হলো ৩-এর গুণনীয়ক"], "ছোটগুলো (৩, ৪) বড়োটির গুণনীয়ক; বড়োটি (১২) ছোটগুলোর গুণিতক।"],
    ["মাঝারি", "৪২০ সংখ্যাটি কোনগুলো দিয়ে বিভাজ্য?", ["২, ৫ ও ১০ তিনটিই", "শুধু ২", "শুধু ৫ ও ১০", "কোনোটিই নয়"], "একক স্থানে ০ — তাই ২, ৫, ১০ তিনটি দিয়েই বিভাজ্য।"],
    ["মাঝারি", "৩৫৫ সংখ্যাটি সম্পর্কে কোনটি সঠিক?", ["৫ দিয়ে বিভাজ্য, ২ দিয়ে নয়", "২ ও ৫ দুটি দিয়েই বিভাজ্য", "১০ দিয়ে বিভাজ্য", "কোনোটি দিয়েই বিভাজ্য নয়"], "একক স্থানে ৫ (বিজোড়) — ৫ দিয়ে বিভাজ্য, কিন্তু ২ ও ১০ দিয়ে নয়।"],
    ["মাঝারি", "৩০-এর মৌলিক উৎপাদকে বিশ্লেষণ কোনটি?", ["২ × ৩ × ৫", "২ × ১৫", "৫ × ৬", "১ × ২ × ৩ × ৫"], "২ × ১৫-এ ১৫ যৌগিক; ১ মৌলিক নয়। শুধু মৌলিক সংখ্যার গুণ: ২ × ৩ × ৫।"],
    ["মাঝারি", "২৪-এর গুণনীয়ক কয়টি?", ["৮টি", "৬টি", "৪টি", "১০টি"], "১, ২, ৩, ৪, ৬, ৮, ১২, ২৪ — জোড়ায়: ১ × ২৪, ২ × ১২, ৩ × ৮, ৪ × ৬।"],
    ["চ্যালেঞ্জ", "একটি সংখ্যা ৪ ও ৬ দুটিরই গুণিতক এবং ২০ থেকে ৩০-এর মধ্যে। সংখ্যাটি কত?", ["২৪", "২০", "২৮", "৩০"], "৪-এর গুণিতক: ২০, ২৪, ২৮; ৬-এর গুণিতক: ২৪, ৩০। দুটিতেই আছে ২৪।"],
    ["চ্যালেঞ্জ", "৩৬টি ছিপি কোনো ছিপি বাকি না রেখে সমান সারিতে কতভাবে সাজানো যায়? (৪ × ৯ আর ৯ × ৪ আলাদা ধরো)", ["৯ভাবে", "৫ভাবে", "৮ভাবে", "৬ভাবে"], "৩৬-এর গুণনীয়ক ৯টি: ১, ২, ৩, ৪, ৬, ৯, ১২, ১৮, ৩৬ — প্রতিটি সারির সংখ্যা হতে পারে।"],
    ["চ্যালেঞ্জ", "৮৪-এর মৌলিক গুণনীয়কগুলো কোনগুলো?", ["২, ৩, ৭", "২, ৪, ৭", "২, ৩, ৪, ৭", "১, ২, ৩, ৭"], "৮৪ = ২ × ২ × ৩ × ৭। আলাদা মৌলিক গুণনীয়ক ২, ৩, ৭।"],
    ["চ্যালেঞ্জ", "রনি বলল, “সব বিজোড় সংখ্যাই মৌলিক।” কোন সংখ্যাটি দেখালে প্রমাণ হয় রনি ভুল?", ["৯", "৭", "১১", "৩"], "৯ বিজোড়, কিন্তু ৯ = ৩ × ৩ — যৌগিক।"],
  ];
  const MISTAKES = [
    ["গুণিতক আর গুণনীয়ক গুলিয়ে ফেলা", "গুণিতক = সংখ্যাটিকে ১, ২, ৩ … দিয়ে গুণ করে পাই (বড়ো হতে থাকে, শেষ নেই)। গুণনীয়ক = যা দিয়ে সংখ্যাটি নিঃশেষে ভাগ যায় (সংখ্যার সমান বা ছোট, সংখ্যায় নির্দিষ্ট)।"],
    ["১ ও সংখ্যাটি নিজেকে বাদ দেওয়া", "প্রতিটি সংখ্যার গুণনীয়কের তালিকায় ১ আর সংখ্যাটি নিজে থাকবেই। ১৮-এর গুণনীয়ক লিখতে ১ ও ১৮ লিখতে ভুলো না।"],
    ["১-কে মৌলিক ভাবা", "মৌলিক সংখ্যার ঠিক দুটি গুণনীয়ক থাকে। ১-এর একটিই — তাই ১ মৌলিক নয়, যৌগিকও নয়।"],
    ["বিজোড় মানেই মৌলিক ভাবা", "৯, ১৫, ২১, ২৫, ২৭ … বিজোড় কিন্তু যৌগিক। প্রতিটি সংখ্যা ৩, ৫, ৭ দিয়ে ভাগ করে দেখো।"],
    ["মৌলিক উৎপাদকে যৌগিক রেখে দেওয়া", "২৪ = ২ × ১২ লিখে থামলে হবে না — ১২ যৌগিক। গাছ ততক্ষণ ভাঙো যতক্ষণ সব পাতা মৌলিক: ২৪ = ২ × ২ × ২ × ৩।"],
  ];
  const CAN = ["যেকোনো সংখ্যার গুণিতক লিখতে পারি", "গুণনীয়ক জোড়ায় জোড়ায় খুঁজে পাই", "গুণিতক অসীম, গুণনীয়ক নির্দিষ্ট — বুঝিয়ে বলতে পারি", "মৌলিক ও যৌগিক সংখ্যা চিনি, ১-এর কথা জানি", "ছাঁকনি দিয়ে ১০০ পর্যন্ত মৌলিক সংখ্যা বের করতে পারি", "উৎপাদক গাছ এঁকে মৌলিক উৎপাদকে বিশ্লেষণ করতে পারি", "একক স্থান দেখে ২, ৫, ১০ দিয়ে বিভাজ্যতা বলতে পারি"];
  const PLAN = [
    ["দিন ১", "আগে যাচাই + পাঠ ১ (গুণিতক)", "সিঁড়ি দুই ধাপ করে উঠলে কোন কোন ধাপে পা পড়ে — লিখে দেখা (২-এর গুণিতক)।"],
    ["দিন ২", "পাঠ ২ (গুণনীয়ক) + পাঠ ৩ (সম্পর্ক)", "১২, ১৮ বা ২৪টি বোতাম/ছিপি সমান সারিতে সাজিয়ে সব উপায় লেখা।"],
    ["দিন ৩", "পাঠ ৪ (মৌলিক ও যৌগিক, ছাঁকনি)", "কাগজে ১–১০০ চার্ট এঁকে নিজে ছাঁকনি করা।"],
    ["দিন ৪", "পাঠ ৫ (মৌলিক উৎপাদক, উৎপাদক গাছ)", "৫টি সংখ্যার উৎপাদক গাছ খাতায় আঁকা।"],
    ["দিন ৫", "পাঠ ৬ (২, ৫, ১০ দিয়ে বিভাজ্যতা)", "বাসার জিনিসের দামে কোনগুলো ৫ দিয়ে বিভাজ্য খোঁজা।"],
    ["দিন ৬", "গল্প + খেলা + চূড়ান্ত যাচাই + আরও অনুশীলন", "চ্যালেঞ্জ স্তরের ১০টি অঙ্ক।"],
  ];

  /* কথার অঙ্ক: [গল্প, উত্তর, ব্যাখ্যা] */
  const WORDP = [
    () => { const h = rnd(3, 9), k = rnd(4, 12); return [`প্রতিটি চকলেটের বাক্স ${bn(h)} সেমি উঁচু। ${bn(k)}টি বাক্স একটির ওপর আরেকটি রাখলে উচ্চতা কত সেমি হবে?`, h * k, `উচ্চতাগুলো ${bn(h)}-এর গুণিতক: ${list(multiples(h, Math.min(k, 4)))}…। ${bn(k)}টিতে ${bn(h)} × ${bn(k)} = ${bn(h * k)} সেমি।`]; },
    () => { const n = pick([12, 16, 18, 20, 24, 30, 36]); const F = factors(n); return [`তুমার কাছে ${bn(n)}টি মিষ্টি। কোনো মিষ্টি বাকি না রেখে সমান ভাগে দিতে চাইলে কতজনকে দেওয়া যায় — মোট কয়টি ভিন্ন উপায় আছে? (১ জনকে দেওয়াও একটি উপায়)`, F.length, `যতজনকে সমান দেওয়া যায় তারা ${bn(n)}-এর গুণনীয়ক: ${list(F)} — মোট ${bn(F.length)}টি।`]; },
    () => { const a = pick([2, 3, 4, 5, 6]); let b = pick([3, 4, 6, 8, 9, 10]); if (b === a) b = a + 1; let l = a; while (l % b) l += a; const lo = l - rnd(1, Math.min(a, b) - 0) , hi = l + rnd(1, Math.min(a, b)); return [`আমি একটি সংখ্যা। আমি ${bn(a)}-এরও গুণিতক, ${bn(b)}-এরও গুণিতক, আর আমি ${bn(lo)} থেকে ${bn(hi)}-এর মধ্যে আছি। আমি কে?`, l, `${bn(a)}-এর গুণিতক আর ${bn(b)}-এর গুণিতক লিখে মিলিয়ে দেখো — দুটিতেই আছে ${bn(l)}।`]; },
    () => { const g = rnd(6, 15), T = pick([60, 90, 100, 120]); return [`একটি ট্রেন স্টেশন থেকে প্রতি ${bn(g)} মিনিট পরপর ছাড়ে (প্রথমটি ${bn(g)} মিনিটে)। ${bn(T)} মিনিটের মধ্যে কয়টি ট্রেন ছাড়বে?`, Math.floor(T / g), `ছাড়ার সময়গুলো ${bn(g)}-এর গুণিতক: ${list(multiples(g, 3))} …। ${bn(T)}-এর মধ্যে ${bn(g)}-এর গুণিতক ${bn(Math.floor(T / g))}টি (${bn(g)} × ${bn(Math.floor(T / g))} = ${bn(g * Math.floor(T / g))})।`]; },
    () => { const lo = rnd(10, 60), hi = lo + rnd(8, 15); const P = []; for (let i = lo + 1; i < hi; i++) if (isPrime(i)) P.push(i); return [`${bn(lo)} ও ${bn(hi)}-এর মাঝে কয়টি মৌলিক সংখ্যা আছে?`, P.length, P.length ? `মাঝের মৌলিক সংখ্যা: ${list(P)} — মোট ${bn(P.length)}টি।` : "এই মাঝে কোনো মৌলিক সংখ্যা নেই — উত্তর ০।"]; },
    () => { const n = pick([24, 30, 36, 40, 48, 60]); const big = factors(n).filter((f) => f < 10); const m = Math.max(...big.filter((f) => f > 1)); return [`${bn(n)}টি চেয়ার সমান সারিতে সাজাতে হবে, প্রতি সারিতে ১০টির কম চেয়ার, কোনো চেয়ার বাকি থাকবে না। প্রতি সারিতে সবচেয়ে বেশি কয়টি চেয়ার রাখা যাবে?`, m, `${bn(n)}-এর গুণনীয়কের মধ্যে ১০-এর ছোট সবচেয়ে বড়োটি ${bn(m)} (${bn(n)} = ${bn(m)} × ${bn(n / m)})।`]; },
  ];

  /* ---------- রেন্ডার ---------- */
  function render(ctx) {
    const { root, esc, head, foot, lessonId } = ctx;
    const J = C(); const PLAY = window.JB_PLAY[lessonId];
    document.querySelector("main")?.classList.add("jb-th-c4m6");
    const mcq = (q, o, n, w) => J.mcq(esc, q, o, n, w);
    const think = (q, a) => `<details class="jb-think"><summary>🤔 আগে ভাবো: ${q}</summary><p>${a}</p></details>`;
    const steps = ["আগে যাচাই", "পাঠ ১", "পাঠ ২", "পাঠ ৩", "পাঠ ৪", "পাঠ ৫", "পাঠ ৬", "চূড়ান্ত যাচাই"];

    root.innerHTML = head
      + `<nav class="jb-path" aria-label="অধ্যায়ের ধাপ">${steps.map((s, i) => `<a href="#s${i}">${s}</a>`).join("")}<a href="#story">📖 গল্প</a><a href="#games">🎮 খেলা</a><a href="#more">✍️ আরও অনুশীলন</a></nav>`
      + `<section class="jb-sec jb-outcomes"><h2>এই অধ্যায় শেষে আমি পারব</h2><ol>${OUTCOMES.map((o) => `<li>${esc(o)}</li>`).join("")}</ol>`
      + `<p class="jb-meta"><span>⏱ মোট ৬ দিন, রোজ ২০–২৫ মিনিট</span><span>📌 আগে জানা দরকার: নামতা ও নিঃশেষে বিভাজ্য (অধ্যায় ৪)</span><span>📒 খাতা-পেনসিল সাথে রাখো</span></p></section>`

      + `<section class="jb-sec" id="s0"><h2>আগে যাচাই করি</h2><p class="jb-note">নামতা আর ভাগশেষ মনে আছে তো?</p>`
      + WARMUP.map((w, i) => mcq(w[0], w[1], "w" + i, w[2])).join("") + `<p class="jb-result" data-warm hidden></p></section>`

      /* পাঠ ১ */
      + `<section class="jb-sec jb-lesson" id="s1"><p class="jb-step">পাঠ ১</p><h2>গুণিতক</h2>`
      + think("রিয়া, রনি আর রাইসা — তিন ভাইবোন। বাবা লিচু কিনবেন যেন তিনজন সমান ভাগ পায়, একটিও বাকি না থাকে। বাবা কয়টি লিচু কিনতে পারেন?", "প্রত্যেকে ১টি পেলে ৩টি, ২টি পেলে ৬টি, ৩টি পেলে ৯টি … — অর্থাৎ <b>৩, ৬, ৯, ১২, ১৫ …</b>টি। এগুলো ৩ × ১, ৩ × ২, ৩ × ৩ … — এদের বলে <b>৩-এর গুণিতক</b>। ১০টি কিনলে? ১০ ÷ ৩ = ৩, ভাগশেষ ১ — একটি বাকি থাকে, তাই ১০ চলবে না।")
      + `<p class="jb-big">কোনো সংখ্যাকে ১, ২, ৩, ৪ … দিয়ে গুণ করলে যে সংখ্যাগুলো পাই, সেগুলো ওই সংখ্যার <b>গুণিতক</b>।</p>`
      + `<div class="jb-table" role="table"><div role="row"><b role="cell">৩ × ১ = ৩</b><span role="cell">৩টি লিচু</span><span role="cell">প্রত্যেকে ১টি</span></div><div role="row"><b role="cell">৩ × ২ = ৬</b><span role="cell">৬টি লিচু</span><span role="cell">প্রত্যেকে ২টি</span></div><div role="row"><b role="cell">৩ × ৩ = ৯</b><span role="cell">৯টি লিচু</span><span role="cell">প্রত্যেকে ৩টি</span></div><div role="row"><b role="cell">৩ × ৪ = ১২</b><span role="cell">১২টি লিচু</span><span role="cell">প্রত্যেকে ৪টি</span></div></div>`
      + `<ol class="jb-rules"><li>গুণিতক বের করতে সংখ্যাটির <b>নামতা</b> লিখলেই হয়: ৪-এর গুণিতক ৪, ৮, ১২, ১৬ …।</li><li>প্রতিটি সংখ্যা <b>নিজেই নিজের প্রথম গুণিতক</b> (৪ × ১ = ৪)।</li><li>গুণিতকের <b>শেষ নেই</b> — যত বড়ো সংখ্যা দিয়েই গুণ করি, আরও বড়ো গুণিতক পাওয়া যায়। তাই গুণিতক <b>অসীম</b>।</li><li>সাধারণত <b>০-কে গুণিতক হিসেবে ধরি না</b>।</li><li><b>যাচাই:</b> কোনো সংখ্যা ৪-এর গুণিতক কি না জানতে ৪ দিয়ে ভাগ করো — ভাগশেষ ০ হলে গুণিতক।</li></ol>`
      + `<h3>১–১০০ চার্টে গুণিতকের নকশা</h3><p class="jb-note">একটি বা দুটি সংখ্যা বাছো; তাদের গুণিতকের ঘর রং হবে। কোন নকশা তৈরি হয় দেখো — যেমন ৫-এর গুণিতক দুটি খাড়া সারিতে, ৯-এর গুণিতক কোনাকুনি!</p><div class="jb-board" data-c100></div>`
      + mcq("কোনটি ৭-এর গুণিতক নয়?", ["৫৭", "৪৯", "৬৩", "৭০"], "l1a", "৫৭ ÷ ৭ = ৮, ভাগশেষ ১। বাকিগুলো ৭ × ৭, ৭ × ৯, ৭ × ১০।")
      + mcq("৬-এর গুণিতক কয়টি আছে?", ["অসংখ্য (শেষ নেই)", "৬টি", "১০টি", "৪টি"], "l1b", "৬, ১২, ১৮ … যত দূর ইচ্ছা চলে — গুণিতক অসীম।")
      + `<h3>নিজে করো</h3><div data-qa1></div></section>`

      /* পাঠ ২ */
      + `<section class="jb-sec jb-lesson" id="s2"><p class="jb-step">পাঠ ২</p><h2>গুণনীয়ক (উৎপাদক)</h2>`
      + think("রুমির কাছে ৮টি মিষ্টি। কোনো মিষ্টি বাকি না রেখে সে কতজন বন্ধুকে সমান ভাগ করে দিতে পারবে?", "১ জনকে ৮টি, ২ জনকে ৪টি করে, ৪ জনকে ২টি করে, ৮ জনকে ১টি করে — হয়। কিন্তু ৩ জনকে দিলে ২টি বাকি থাকে, ৫, ৬, ৭ জনেও বাকি থাকে। তাই উত্তর: <b>১, ২, ৪ বা ৮ জন</b>। এগুলো ৮-এর <b>গুণনীয়ক</b>।")
      + `<p class="jb-big">যেসব সংখ্যা দিয়ে কোনো সংখ্যাকে <b>নিঃশেষে ভাগ</b> করা যায়, সেগুলো ওই সংখ্যার <b>গুণনীয়ক</b> বা <b>উৎপাদক</b>।</p>`
      + `<h3>জোড়ায় জোড়ায় খোঁজার কৌশল</h3><ol class="jb-rules"><li>১ থেকে শুরু করো: সংখ্যা = ১ × সংখ্যা। ১৮ = <b>১ × ১৮</b>।</li><li>এবার ২, তারপর ৩ … দিয়ে ভাগ করে দেখো: ১৮ = <b>২ × ৯</b>, ১৮ = <b>৩ × ৬</b>। ৪ দিয়ে হয় না, ৫ দিয়ে হয় না।</li><li>পরের সংখ্যা ৬ আগেই জোড়ায় এসে গেছে — <b>এখানেই থামো</b>। জোড়ার দুই পাশ মিলিয়ে লেখো: ১, ২, ৩, ৬, ৯, ১৮।</li></ol>`
      + `<figure class="jb-rainbow"><svg viewBox="0 0 420 120" role="img" aria-label="১২-এর গুণনীয়ক ১, ২, ৩, ৪, ৬, ১২ সারিতে; ১ ও ১২, ২ ও ৬, ৩ ও ৪ রংধনুর মতো বাঁকা রেখায় যুক্ত">${[1, 2, 3, 4, 6, 12].map((v, i) => `<rect x="${20 + i * 66}" y="70" width="50" height="38" rx="8" fill="#fff3c4" stroke="#c98a00" stroke-width="2.5"/><text x="${45 + i * 66}" y="96" font-size="20" font-weight="800" text-anchor="middle" fill="#5a3b00" font-family="'Baloo Da 2',system-ui,sans-serif">${bn(v)}</text>`).join("")}${[[0, 5, "#e63946", 62], [1, 4, "#2a9d8f", 44], [2, 3, "#ffb703", 26]].map(([i, j, c, h]) => `<path d="M${45 + i * 66} 68 Q${(90 + (i + j) * 66) / 2} ${68 - h * 2} ${45 + j * 66} 68" stroke="${c}" stroke-width="4" fill="none"/>`).join("")}</svg><figcaption>১২-এর গুণনীয়কের “রংধনু”: দুই প্রান্তের জোড়ার গুণফল সবসময় ১২ — ১ × ১২, ২ × ৬, ৩ × ৪।</figcaption></figure>`
      + `<ol class="jb-rules"><li>প্রতিটি সংখ্যার গুণনীয়কে <b>১ আর সংখ্যাটি নিজে</b> থাকবেই।</li><li>গুণনীয়ক সংখ্যাটির <b>সমান বা ছোট</b> — তাই গুণনীয়কের সংখ্যা <b>নির্দিষ্ট</b> (গুনে শেষ করা যায়)।</li></ol>`
      + `<h3>ছিপি সাজানোর খেলা</h3><p class="jb-note">স্লাইডার নাড়াও। ছিপিগুলো সমান সারিতে, একটিও বাকি না রেখে যতভাবে সাজানো যায়, সবগুলো দেখাবে।</p><div class="jb-board" data-arr></div>`
      + mcq("২০-এর গুণনীয়ক কোনগুলো?", ["১, ২, ৪, ৫, ১০, ২০", "২০, ৪০, ৬০", "১, ২, ৩, ৪, ৫, ১০, ২০", "২, ৪, ৫, ১০"], "l2a", "১ × ২০, ২ × ১০, ৪ × ৫। ৩ দিয়ে ২০ ভাগ যায় না; ১ ও ২০ বাদ দেওয়া যাবে না।")
      + `<h3>নিজে করো</h3><div data-qa2></div></section>`

      /* পাঠ ৩ */
      + `<section class="jb-sec jb-lesson" id="s3"><p class="jb-step">পাঠ ৩</p><h2>গুণিতক আর গুণনীয়কের সম্পর্ক</h2>`
      + think("১২ = ৪ × ৩। এখানে কে কার গুণিতক, কে কার গুণনীয়ক?", "৩ আর ৪ দিয়ে ১২ নিঃশেষে ভাগ যায় — তাই <b>৩ ও ৪ হলো ১২-এর গুণনীয়ক</b>। আবার ৩ × ৪ = ১২ — তাই <b>১২ হলো ৩-এর এবং ৪-এর গুণিতক</b>। একই গুণ, দুই দিক থেকে দেখা!")
      + `<div class="jb-rel3"><div><b>৩</b><small>গুণনীয়ক</small></div><span>×</span><div><b>৪</b><small>গুণনীয়ক</small></div><span>=</span><div class="is-big"><b>১২</b><small>গুণিতক</small></div></div>`
      + `<div class="jb-two"><div><h3>🔢 গুণিতক</h3><p>বড়ো হতে থাকে: ৩, ৬, ৯, ১২ …<br>সংখ্যাটির সমান বা <b>বড়ো</b>।<br>শেষ নেই — <b>অসীম</b>।</p></div><div><h3>🧩 গুণনীয়ক</h3><p>সংখ্যাটিকে ভাঙে: ১২ → ১, ২, ৩, ৪, ৬, ১২।<br>সংখ্যাটির সমান বা <b>ছোট</b>।<br>গুনে শেষ করা যায় — <b>নির্দিষ্ট</b>।</p></div></div>`
      + `<p class="jb-note">মনে রাখো: <b>কোনো সংখ্যার যেকোনো গুণিতক, তার প্রতিটি গুণনীয়ক দিয়ে নিঃশেষে বিভাজ্য।</b> ২৪ হলো ৬-এর গুণিতক; ৬-এর গুণনীয়ক ১, ২, ৩, ৬ — চারটি দিয়েই ২৪ ভাগ যায়।</p>`
      + `<h3>গাছ এঁকে গুণনীয়ক খুঁজি</h3><div class="jb-example"><p>৮ → ১ ও ৮ (৮ = ১ × ৮); আবার ৮ → ২ ও ৪ (৮ = ২ × ৪)। তাই ৮-এর গুণনীয়ক <b>১, ২, ৪, ৮</b>।<br>১৫ → ১ × ১৫, ৩ × ৫ → গুণনীয়ক <b>১, ৩, ৫, ১৫</b>।<br>১১ → শুধু ১ × ১১ → গুণনীয়ক <b>১, ১১</b>।</p></div>`
      + mcq("কোন বাক্যটি সঠিক?", ["৫ হলো ৩৫-এর গুণনীয়ক", "৩৫ হলো ৫-এর গুণনীয়ক", "৫ হলো ৩৫-এর গুণিতক", "৭ হলো ৩৫-এর গুণিতক"], "l3a", "৩৫ = ৫ × ৭। ৫ ও ৭ গুণনীয়ক; ৩৫ গুণিতক।")
      + mcq("৮ × ৯ = ৭২, তাই ৭২ কোন কোন সংখ্যার গুণিতক (এখান থেকে নিশ্চিত বলা যায়)?", ["৮ এবং ৯", "শুধু ৮", "শুধু ৭২", "১৭"], "l3b", "গুণফল তার দুই গুণনীয়কেরই গুণিতক।")
      + `</section>`

      /* পাঠ ৪ */
      + `<section class="jb-sec jb-lesson" id="s4"><p class="jb-step">পাঠ ৪</p><h2>মৌলিক ও যৌগিক সংখ্যা</h2>`
      + think("২, ৩, ৫, ৭ — এই সংখ্যাগুলোর গুণনীয়ক লেখো। ৪, ৬, ৮, ৯-এর সাথে কী পার্থক্য?", "২ → ১, ২; ৩ → ১, ৩; ৫ → ১, ৫; ৭ → ১, ৭ — প্রত্যেকের <b>ঠিক দুটি</b> গুণনীয়ক। কিন্তু ৪ → ১, ২, ৪; ৬ → ১, ২, ৩, ৬ — <b>দুইয়ের বেশি</b>।")
      + `<div class="jb-two"><div><h3>⭐ মৌলিক সংখ্যা</h3><p>যার গুণনীয়ক <b>শুধু ১ আর সংখ্যাটি নিজে</b> (ঠিক দুটি)।<br>যেমন: ২, ৩, ৫, ৭, ১১, ১৩ …</p></div><div><h3>🧱 যৌগিক সংখ্যা</h3><p>যার গুণনীয়ক <b>দুইয়ের বেশি</b>।<br>যেমন: ৪, ৬, ৮, ৯, ১০, ১২ …</p></div></div>`
      + `<div class="jb-example"><h3>১ কোন দলে?</h3><p>১-এর গুণনীয়ক মাত্র <b>একটি</b> (১ নিজেই)। তাই <b>১ মৌলিকও নয়, যৌগিকও নয়</b>।</p><h3>একমাত্র জোড় মৌলিক</h3><p><b>২</b> হলো একমাত্র জোড় মৌলিক সংখ্যা। অন্য প্রতিটি জোড় সংখ্যা ২ দিয়েও ভাগ যায়, তাই তাদের গুণনীয়ক দুইয়ের বেশি।</p></div>`
      + `<h3>ছাঁকনি দিয়ে ১০০ পর্যন্ত মৌলিক সংখ্যা</h3><p class="jb-note">প্রাচীন গ্রিসের গণিতবিদ এরাটোস্থেনিসের পদ্ধতি — যৌগিক সংখ্যাগুলো ছেঁকে ফেলে দাও, মৌলিকগুলো থেকে যায়।</p><div class="jb-board" data-sieve></div>`
      + mcq("কোনটি যৌগিক সংখ্যা?", ["৫১", "৫৩", "৪৭", "৬১"], "l4a", "৫১ = ৩ × ১৭ (অঙ্কগুলোর যোগফল ৫ + ১ = ৬, তাই ৩ দিয়ে ভাগ যায়)।")
      + `<h3>নিজে করো</h3><div data-qa4></div></section>`

      /* পাঠ ৫ */
      + `<section class="jb-sec jb-lesson" id="s5"><p class="jb-step">পাঠ ৫</p><h2>মৌলিক উৎপাদকে বিশ্লেষণ</h2>`
      + think("৩০ = ২ × ১৫। এখানে কি সব গুণনীয়ক মৌলিক?", "২ মৌলিক, কিন্তু ১৫ যৌগিক (১৫ = ৩ × ৫)। আরও ভাঙলে: <b>৩০ = ২ × ৩ × ৫</b> — এখন সবগুলো মৌলিক। যৌগিক সংখ্যা আসলে মৌলিক সংখ্যার গুণ দিয়ে তৈরি — যেন মৌলিক সংখ্যাগুলো ইট!")
      + `<p>যৌগিক সংখ্যাকে শুধু <b>মৌলিক সংখ্যার গুণফল</b> হিসেবে লেখাকে বলে <b>মৌলিক উৎপাদকে বিশ্লেষণ</b>। সেই মৌলিক সংখ্যাগুলো হলো <b>মৌলিক গুণনীয়ক</b>।</p>`
      + `<ol class="jb-rules"><li>সংখ্যাটিকে সবচেয়ে ছোট মৌলিক সংখ্যা দিয়ে ভাগ করো (আগে ২, না হলে ৩, তারপর ৫, ৭ …)।</li><li>মৌলিক গুণনীয়কটি একটি <b>বাক্সে</b> রাখো (গাছের পাতা), ভাগফলটি <b>গোলে</b> লিখে আবার ভাঙো।</li><li>যতক্ষণ না গোলের সংখ্যাটিও মৌলিক হয়, ততক্ষণ চালাও।</li><li><b>১-কে মৌলিক গুণনীয়ক লিখবে না</b> — ১ মৌলিক নয়।</li></ol>`
      + `<h3>উৎপাদক গাছ</h3><div class="jb-board" data-tree></div>`
      + `<div class="jb-table" role="table"><div role="row"><b role="cell">১০</b><span role="cell">২ × ৫</span><span role="cell">মৌলিক গুণনীয়ক: ২, ৫</span></div><div role="row"><b role="cell">১২</b><span role="cell">২ × ২ × ৩</span><span role="cell">মৌলিক গুণনীয়ক: ২, ৩</span></div><div role="row"><b role="cell">২০</b><span role="cell">২ × ২ × ৫</span><span role="cell">মৌলিক গুণনীয়ক: ২, ৫</span></div><div role="row"><b role="cell">২৪</b><span role="cell">২ × ২ × ২ × ৩</span><span role="cell">মৌলিক গুণনীয়ক: ২, ৩</span></div></div>`
      + mcq("৩৬-এর মৌলিক উৎপাদকে বিশ্লেষণ কোনটি?", ["২ × ২ × ৩ × ৩", "৪ × ৯", "২ × ১৮", "৬ × ৬"], "l5a", "৩৬ = ২ × ১৮ = ২ × ২ × ৯ = ২ × ২ × ৩ × ৩।")
      + `<h3>নিজে করো</h3><div data-qa5></div></section>`

      /* পাঠ ৬ */
      + `<section class="jb-sec jb-lesson" id="s6"><p class="jb-step">পাঠ ৬</p><h2>২, ৫ ও ১০ দিয়ে বিভাজ্যতা</h2>`
      + think("৩,৫৭৮ কি ২ দিয়ে নিঃশেষে বিভাজ্য? পুরো ভাগ না করে বলা যায়?", "শুধু <b>একক স্থানের অঙ্ক</b> দেখলেই হয়! একক স্থানে ৮ (জোড়) — তাই ৩,৫৭৮ সংখ্যাটি ২ দিয়ে বিভাজ্য।")
      + `<div class="jb-div-rules"><div><b>২</b><p>একক স্থানে <b>০, ২, ৪, ৬ বা ৮</b> (জোড় অঙ্ক) থাকলে ২ দিয়ে বিভাজ্য।</p><small>যেমন ৩৬, ১৫০, ৪৭৪</small></div><div><b>৫</b><p>একক স্থানে <b>০ বা ৫</b> থাকলে ৫ দিয়ে বিভাজ্য।</p><small>যেমন ৪৫, ৯০, ৩৬৫</small></div><div><b>১০</b><p>একক স্থানে <b>০</b> থাকলে ১০ দিয়ে বিভাজ্য।</p><small>যেমন ৭০, ৮০০, ১২৩০</small></div></div>`
      + `<div class="jb-example"><h3>কেন একক স্থান দেখলেই হয়?</h3><p>৩৬ = ৩০ + ৬। দশক স্থানের অংশ (৩০, ১৫০, ৪৭০ …) সবসময় ১০-এর গুণিতক, আর ১০ নিজেই ২ ও ৫ দিয়ে বিভাজ্য। তাই শুধু বাকি এককটুকু (৬) ২ বা ৫ দিয়ে ভাগ যায় কি না দেখলেই চলে।</p><p><b>লক্ষ করো:</b> যে সংখ্যা ১০ দিয়ে বিভাজ্য, তা ২ ও ৫ দিয়েও বিভাজ্য। কিন্তু ২ দিয়ে বিভাজ্য হলেই ১০ দিয়ে বিভাজ্য নয় (যেমন ১৪)।</p></div>`
      + `<h3>খেলা: কোন কোনটি দিয়ে বিভাজ্য?</h3><div class="jb-board" data-div></div>`
      + mcq("কোন সংখ্যাটি ৫ দিয়ে বিভাজ্য কিন্তু ১০ দিয়ে নয়?", ["২৩৫", "২৩০", "২৩৪", "২৩৮"], "l6a", "একক স্থানে ৫ — ৫ দিয়ে হয়, ০ নয় বলে ১০ দিয়ে হয় না।")
      + `<h3>কথার অঙ্ক</h3><div data-qa6></div></section>`

      + `<section class="jb-sec jb-story" id="story"><p class="jb-step">গল্প</p><h2>📖 মৌচাকের ধাঁধা</h2><p class="jb-note">রিয়া আর রনি দাদুর বাগানে মৌচাক দেখতে গেল। রানি মৌমাছি “মধুমতী” প্রতিটি ঘরের দরজায় একটি করে সংখ্যার ধাঁধা রেখেছে! প্রতিটি পাতার প্রশ্নের উত্তর দাও।</p><div data-story></div></section>`
      + `<section class="jb-sec jb-arena" id="games"><p class="jb-step">খেলার মাঠ</p><h2>🎮 খেলতে খেলতে অনুশীলন</h2><div data-arena></div></section>`
      + `<section class="jb-sec jb-mistakes"><h2>যে ভুলগুলো সাবধানে এড়াব</h2><div class="jb-mgrid">${MISTAKES.map(([t, d]) => `<div><h3>⚠️ ${esc(t)}</h3><p>${esc(d)}</p></div>`).join("")}</div></section>`
      + `<section class="jb-sec jb-game" id="s7"><h2>চূড়ান্ত যাচাই: ${bn(FINAL.length)}টি প্রশ্ন</h2><p class="jb-note">সহজ → মাঝারি → চ্যালেঞ্জ। প্রতিটির পর ব্যাখ্যা দেখাবে।</p><div data-final></div></section>`
      + `<section class="jb-sec jb-more" id="more"><p class="jb-step">আরও অনুশীলন</p><h2>✍️ খাতায় করার পাতা</h2><p class="jb-note">স্তর বেছে নাও। প্রতিবার নতুন ১০টি অঙ্ক আসবে; খাতায় করে তারপর “উত্তর দেখাও” চাপো। প্রিন্টও করা যায়।</p><div data-sheet></div></section>`
      + `<section class="jb-sec"><h2>আমি পারি ✓</h2><p class="jb-note">নিজে যাচাই করে টিক দাও।</p><div class="jb-can">${CAN.map((c, i) => `<label><input type="checkbox" data-can-i="${i}"> ${esc(c)}</label>`).join("")}</div></section>`
      + `<section class="jb-sec jb-home"><h2>অভিভাবক ও শিক্ষকের জন্য: ৬ দিনের পরিকল্পনা</h2>
        <div class="jb-table" role="table">${PLAN.map(([d, a, h]) => `<div role="row"><b role="cell">${d}</b><span role="cell">${esc(a)}</span><span role="cell">🏠 ${esc(h)}</span></div>`).join("")}</div>
        <h3>শ্রেণিকক্ষে পড়ানোর ধাপ</h3><ol class="jb-rules"><li><b>লাফ দেওয়ার খেলা:</b> মেঝেতে ১–৩০ লিখে শিশুদের ৩ ঘর করে লাফাতে দিন — যেসব ঘরে পা পড়ে সেগুলো ৩-এর গুণিতক।</li><li><b>ছিপি বা বোতাম সাজানো:</b> প্রতি দলকে ১২টি করে ছিপি দিয়ে সমান সারিতে সব উপায়ে সাজাতে বলুন — গুণনীয়কের ধারণা হাতে-কলমে আসে; ৭ বা ১১টি দিলে শিশু নিজেই মৌলিক সংখ্যা “আবিষ্কার” করবে।</li><li><b>রং করা ছক:</b> বর্গাকার ঘরের কাগজে ওপরে ও পাশে ১–১৫ লিখে প্রতিটি সারিতে সেই সংখ্যার গুণিতক রং করান — খাড়া দেখলে গুণিতক, পাশাপাশি দেখলে গুণনীয়ক।</li><li><b>ছাঁকনি:</b> প্রত্যেককে ১–১০০ চার্ট দিয়ে নিজ হাতে ছাঁকনি করান; শেষে ২৫টি মৌলিক সংখ্যা মিলিয়ে নিন।</li><li><b>উৎপাদক গাছ:</b> একই সংখ্যার গাছ দুইভাবে শুরু করান (২৪ = ২ × ১২ বা ৪ × ৬) — শেষে মৌলিক পাতাগুলো একই হয়, এটি শিশুরা দেখে অবাক হয়।</li></ol>
        <p>বাড়িতে: সিঁড়ি ভাঙা, টাকার নোট (৫, ১০ টাকা) গোনা বা ক্যালেন্ডারে প্রতি ৭ দিনের তারিখ দেখিয়ে গুণিতকের ধারণা দিন।</p></section>`
      + foot;

    J.wire(root, ctx, { warmOut: "[data-warm]", warmAll: "চমৎকার! এবার পাঠ ১।", warmSome: "নামতা আর ভাগশেষ একবার ঝালিয়ে নাও (অধ্যায় ৩ ও ৪), তারপর পাঠ ১।" });

    chart100(root.querySelector("[data-c100]"), ctx);
    arrayer(root.querySelector("[data-arr]"), ctx);
    sieve(root.querySelector("[data-sieve]"), ctx);
    ftree(root.querySelector("[data-tree]"), ctx, () => pick([12, 18, 20, 24, 28, 30, 36, 40, 42, 45, 48, 50, 54, 56, 60, 63, 72, 75, 84, 90, 96, 100]), { own: true });
    divBoard(root.querySelector("[data-div]"), ctx);

    J.answerBox(root.querySelector("[data-qa1]"), ctx, () => {
      const t = rnd(0, 2), n = rnd(3, 12);
      if (t === 0) { const k = rnd(3, 10); return { q: `<p class="jb-qa-big">${bn(n)}-এর ${bn(k)}ম গুণিতক কত?</p>`, a: n * k, steps: `${bn(n)}-এর গুণিতক: ${list(multiples(n, Math.min(k, 5)))}${k > 5 ? " …" : ""}। ${bn(k)}ম গুণিতক = ${bn(n)} × ${bn(k)} = ${bn(n * k)}।` }; }
      if (t === 1) { const lo = rnd(10, 60), hi = lo + rnd(15, 35); const M = []; for (let i = lo; i <= hi; i++) if (i % n === 0) M.push(i); return { q: `<p class="jb-qa-story">${bn(lo)} থেকে ${bn(hi)} পর্যন্ত সংখ্যাগুলোর মধ্যে ${bn(n)}-এর গুণিতক কয়টি?</p>`, a: M.length, steps: M.length ? `${list(M)} — মোট ${bn(M.length)}টি। (প্রতিটি ${bn(n)} দিয়ে ভাগ করলে ভাগশেষ ০)` : "একটিও নেই — উত্তর ০।" }; }
      const x = n * rnd(4, 12) + (Math.random() < 0.5 ? 0 : rnd(1, n - 1)); const yes = x % n === 0;
      return { q: `<p class="jb-qa-story">${bn(x)} কি ${bn(n)}-এর গুণিতক? গুণিতক হলে ১, না হলে ০ লেখো।</p>`, a: yes ? 1 : 0, steps: `${bn(x)} ÷ ${bn(n)} = ${bn(Math.floor(x / n))}, ভাগশেষ ${bn(x % n)}। ${yes ? "ভাগশেষ ০ — তাই গুণিতক।" : "ভাগশেষ ০ নয় — গুণিতক নয়।"}` };
    });
    J.answerBox(root.querySelector("[data-qa2]"), ctx, () => {
      const n = pick([6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 24, 25, 27, 28, 30, 32, 36, 40, 42, 45, 48]), F = factors(n), P = pairs(n), t = rnd(0, 2);
      const why = `জোড়ায় জোড়ায়: ${P.map(([a, b]) => `${bn(a)} × ${bn(b)}`).join(", ")}। গুণনীয়ক: ${list(F)} (মোট ${bn(F.length)}টি)।`;
      if (t === 0) return { q: `<p class="jb-qa-story">${bn(n)}-এর সব গুণনীয়ক ছোট থেকে বড়ো ক্রমে কমা দিয়ে লেখো।</p>`, a: F.join(","), steps: why };
      if (t === 1) return { q: `<p class="jb-qa-story">${bn(n)}-এর গুণনীয়ক কয়টি?</p>`, a: F.length, steps: why };
      return { q: `<p class="jb-qa-story">${bn(n)}-এর গুণনীয়কগুলোর মধ্যে ${bn(n)} ছাড়া সবচেয়ে বড়োটি কোনটি?</p>`, a: F[F.length - 2], steps: why };
    });
    J.answerBox(root.querySelector("[data-qa4]"), ctx, () => {
      const t = rnd(0, 1);
      if (t === 0) { const lo = rnd(1, 80), hi = lo + rnd(8, 18); const P = PRIMES100.filter((p) => p >= lo && p <= Math.min(hi, 100)); return { q: `<p class="jb-qa-story">${bn(lo)} থেকে ${bn(Math.min(hi, 100))} পর্যন্ত মৌলিক সংখ্যাগুলো ছোট থেকে বড়ো ক্রমে কমা দিয়ে লেখো। (একটিও না থাকলে ০ লেখো)</p>`, a: P.length ? P.join(",") : 0, steps: P.length ? `মৌলিক: ${list(P)}। বাকিগুলোর ২, ৩, ৫ বা ৭ দিয়ে ভাগ যায় (অথবা সংখ্যাটি ১)।` : "এই পরিসরে কোনো মৌলিক সংখ্যা নেই।" }; }
      const n = rnd(2, 99), F = factors(n); return { q: `<p class="jb-qa-story">${bn(n)} সংখ্যাটির গুণনীয়ক কয়টি? সেই অনুযায়ী এটি মৌলিক, যৌগিক না কোনোটিই নয় তা ভাবো — উত্তরে গুণনীয়কের সংখ্যা লেখো।</p>`, a: F.length, steps: `গুণনীয়ক: ${list(F)} — ${bn(F.length)}টি। তাই ${bn(n)} <b>${kind(n)}</b>।` };
    });
    J.answerBox(root.querySelector("[data-qa5]"), ctx, () => {
      let n; do n = rnd(8, 120); while (isPrime(n) || pf(n).length < 2);
      const P = pf(n); let cur = n; const tr = P.slice(0, -1).map((p) => { const s = `${bn(cur)} = ${bn(p)} × ${bn(cur / p)}`; cur /= p; return s; });
      return { q: `<p class="jb-qa-story">${bn(n)}-কে মৌলিক উৎপাদকে বিশ্লেষণ করো। মৌলিক গুণনীয়কগুলো ছোট থেকে বড়ো ক্রমে কমা দিয়ে লেখো (একই সংখ্যা যতবার আসে ততবার)।</p>`, a: P.join(","), steps: `${tr.join("; ")}। ∴ ${bn(n)} = <b>${list(P, " × ")}</b>` };
    });
    J.answerBox(root.querySelector("[data-qa6]"), ctx, () => { const [q, a, why] = pick(WORDP)(); return { q: `<p class="jb-qa-story">${q}</p>`, a, steps: why }; });

    J.sheet(root.querySelector("[data-sheet]"), ctx, (lv) => {
      if (lv === 1) { const t = rnd(0, 2), n = rnd(3, 12); if (t === 0) return { q: `${bn(n)}-এর প্রথম পাঁচটি গুণিতক লেখো।`, a: list(multiples(n, 5)) }; if (t === 1) { const m = pick([8, 10, 12, 14, 15, 16, 18, 20, 21, 24]); return { q: `${bn(m)}-এর সব গুণনীয়ক লেখো।`, a: list(factors(m)) }; } const x = rnd(10, 999); return { q: `${bn(x)} সংখ্যাটি ২, ৫, ১০-এর কোনগুলো দিয়ে বিভাজ্য?`, a: [2, 5, 10].filter((d) => x % d === 0).map(bn).join(", ") || "কোনোটি দিয়েই নয়" }; }
      if (lv === 2) { if (Math.random() < 0.5) { const n = rnd(1, 99); return { q: `${bn(n)} মৌলিক, যৌগিক না কোনোটিই নয়? কারণ লেখো।`, a: `${kind(n)} (গুণনীয়ক: ${list(factors(n))})` }; } let n; do n = rnd(12, 150); while (isPrime(n)); return { q: `${bn(n)}-কে মৌলিক উৎপাদকে বিশ্লেষণ করো।`, a: `${bn(n)} = ${list(pf(n), " × ")}` }; }
      const [q, a] = pick(WORDP)(); return { q, a: bn(a) };
    });

    J.finalTest(root.querySelector("[data-final]"), ctx, FINAL, 10);
    if (window.JBX) {
      window.JBX.story(root.querySelector("[data-story]"), { ctx, id: lessonId + "-story", pages: PLAY.story, endHtml: PLAY.storyEnd });
      window.JBX.arena(root.querySelector("[data-arena]"), PLAY.games(ctx, window.JBX));
    }
    J.can(root, ctx);
  }

  /* ---------- গল্প: মৌচাকের ধাঁধা ---------- */
  const art = (nums, hi, board) => `<svg viewBox="0 0 400 230" role="img" aria-label="মৌচাকের ঘর; বোর্ডে লেখা: ${board}">
    <rect width="400" height="230" fill="#fff8e1"/><path d="M0 180q100-18 200-4t200-6v60H0z" fill="#b7e4a0"/>
    <g>${comb(190, 70, nums, hi)}</g>${bee(360, 40, .9, true)}
    <g transform="translate(12 12)"><rect width="160" height="54" rx="10" fill="#fffdf6" stroke="#c98a00" stroke-width="3"/>
      <text x="80" y="34" font-size="${board.length > 14 ? 15 : 19}" font-weight="800" text-anchor="middle" fill="#7a4f00" font-family="'Baloo Da 2',system-ui,sans-serif">${board}</text></g>
    <g transform="translate(60 150)"><rect x="-11" y="22" width="22" height="34" rx="8" fill="#e85d8a"/><circle cy="9" r="13" fill="#c98b5e"/><path d="M-14 7c-1-13 7-18 14-18s15 5 14 18c-3-6-7-8-14-8s-10 2-14 8z" fill="#2b2230"/></g>
    <g transform="translate(96 152)"><rect x="-11" y="22" width="22" height="34" rx="8" fill="#3b8fd9"/><circle cy="9" r="13" fill="#c98b5e"/><path d="M-14 7c-1-13 7-18 14-18s15 5 14 18c-3-6-7-8-14-8s-10 2-14 8z" fill="#2b2230"/></g>
  </svg>`;
  const STORY_RAW = [
    { title: "প্রথম দরজা", art: art([4, 8, 12, 16, 20, 22, 24, 26, 28, 30], [4, 8, 12, 16, 20, 24, 28], "৪-এর গুণিতক?"), text: "মৌচাকের প্রথম দরজায় লেখা: “যেসব ঘর <b>৪-এর গুণিতক</b>, শুধু সেগুলোতে মধু রাখা আছে।” রনি গুনতে শুরু করল: ৪, ৮, ১২ …", q: "কোন ঘরে মধু নেই?", opts: ["২২", "২৪", "২৮", "২০"], why: "২২ ÷ ৪ = ৫, ভাগশেষ ২ — ৪-এর গুণিতক নয়। ২০, ২৪, ২৮ — ৪ × ৫, ৪ × ৬, ৪ × ৭।" },
    { title: "মধুমতীর ভোজ", art: art([1, 2, 3, 4, 6, 12], [1, 2, 3, 4, 6, 12], "১২ ফোঁটা মধু"), text: "রানি মৌমাছি মধুমতী <b>১২ ফোঁটা</b> মধু কিছু মৌমাছির মধ্যে সমান ভাগ করবে, এক ফোঁটাও বাঁচবে না। রিয়া বলল, “এটা তো ১২-এর গুণনীয়কের প্রশ্ন!”", q: "কতজন মৌমাছিকে সমান ভাগ করা যাবে না?", opts: ["৫ জন", "৪ জন", "৬ জন", "৩ জন"], why: "১২-এর গুণনীয়ক ১, ২, ৩, ৪, ৬, ১২। ৫ গুণনীয়ক নয় — ১২ ÷ ৫ = ২, ভাগশেষ ২।" },
    { title: "একা থাকা ঘর", art: art([11, 13, 15, 17, 19, 21, 23, 25, 27, 29], [11, 13, 17, 19, 23, 29], "মৌলিক ঘর"), text: "কিছু ঘরের দরজায় লেখা “আমি একা — আমাকে শুধু ১ আর আমি নিজে ভাগ করতে পারি।” রনি বুঝল, এগুলো <b>মৌলিক</b> সংখ্যার ঘর।", q: "এর মধ্যে কোনটি মৌলিক নয়?", opts: ["২৭", "২৩", "২৯", "১৯"], why: "২৭ = ৩ × ৯ — গুণনীয়ক ১, ৩, ৯, ২৭। বাকিগুলোর গুণনীয়ক শুধু ১ ও সংখ্যাটি।" },
    { title: "বিশেষ দরজা", art: art([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], [1], "আমি কোন দলে?"), text: "একটি দরজায় শুধু “<b>১</b>” লেখা আর নিচে প্রশ্ন: “আমি মৌলিক না যৌগিক?” রিয়া হেসে বলল, “এটা একটা ফাঁদ!”", q: "সঠিক উত্তর কোনটি?", opts: ["মৌলিকও নয়, যৌগিকও নয়", "মৌলিক", "যৌগিক", "জোড় মৌলিক"], why: "১-এর গুণনীয়ক মাত্র একটি — মৌলিক হতে ঠিক দুটি লাগে, যৌগিক হতে দুইয়ের বেশি।" },
    { title: "মধুর গাছ", art: art([30, 2, 15, 3, 5], [2, 3, 5], "৩০ = ? × ? × ?"), text: "মৌচাকের মাঝখানে একটি গাছের ছবি: ওপরে <b>৩০</b>, নিচে ২ আর ১৫, ১৫-এর নিচে আরও দুটি খালি ঘর। “সব পাতা মৌলিক হলে মধু পাবে!”", q: "৩০-এর মৌলিক উৎপাদকে বিশ্লেষণ কোনটি?", opts: ["২ × ৩ × ৫", "২ × ১৫", "৩ × ১০", "১ × ২ × ৩ × ৫"], why: "১৫ = ৩ × ৫। তাই ৩০ = ২ × ৩ × ৫; ১ মৌলিক নয় বলে লিখি না।" },
    { title: "মধুর দাম", art: art([110, 115, 120, 125, 130], [110, 120, 130], "১০ দিয়ে বিভাজ্য?"), text: "দাদু মধুর বোতল বিক্রি করবেন। তিনি চান দাম এমন হোক যা <b>১০ টাকার নোটে</b> খুচরা ছাড়াই দেওয়া যায়, অর্থাৎ দাম ১০ দিয়ে বিভাজ্য।", q: "কোন দামটি চলবে না?", opts: ["১২৫ টাকা", "১২০ টাকা", "১১০ টাকা", "১৩০ টাকা"], why: "১০ দিয়ে বিভাজ্য হতে একক স্থানে ০ চাই। ১২৫-এর এককে ৫ — ৫ দিয়ে হয়, ১০ দিয়ে নয়।" },
    { title: "শেষ ধাঁধা", art: art([18, 20, 22, 24, 26, 28], [24], "৪ ও ৬ দুটিরই"), text: "শেষ দরজায় মধুমতী লিখেছে: “আমার বয়স (দিনে) <b>৪-এরও গুণিতক, ৬-এরও গুণিতক</b>, আর ২০ থেকে ২৮-এর মধ্যে। আমার বয়স কত?”", q: "মধুমতীর বয়স কত দিন?", opts: ["২৪ দিন", "২০ দিন", "২৮ দিন", "২২ দিন"], why: "৪-এর গুণিতক: ২০, ২৪, ২৮; ৬-এর গুণিতক: ২৪। দুটিতেই আছে শুধু ২৪।" },
  ];
  const STORY = STORY_RAW.map((p) => ({ title: p.title, art: p.art, text: p.text, q: [p.q, p.opts, p.why] }));

  function games(ctx, JBX) {
    return [
      { name: "মৌলিক না যৌগিক", icon: "⭐", desc: "৬০ সেকেন্ডে যত পারো: সংখ্যাটি কোন দলে?", run: (box) => JBX.timed(box, { ctx, best: "best:c4m6-prime", intro: "গুণনীয়ক মাত্র দুটি? তাহলে মৌলিক। বেশি? যৌগিক। আর ১?", make: () => {
        const n = Math.random() < 0.06 ? 1 : Math.random() < 0.45 ? pick(PRIMES100) : rnd(4, 99); const k = kind(n);
        return { q: `<p class="jbt-num">${bn(n)}</p>`, opts: ["মৌলিক", "যৌগিক", "কোনোটিই নয়"], ans: k, why: `${bn(n)}-এর গুণনীয়ক: ${list(factors(n))} — ${k}।` };
      } }) },
      { name: "গুণিতক ধরো", icon: "🐝", desc: "৬০ সেকেন্ডে যত পারো: কোন সংখ্যাটি গুণিতক?", run: (box) => JBX.timed(box, { ctx, best: "best:c4m6-mult", intro: "চারটি সংখ্যার মধ্যে ঠিক একটি গুণিতক।", make: () => {
        const n = rnd(3, 9), ans = n * rnd(3, 11); const s = new Set([ans]); while (s.size < 4) { const v = ans + rnd(-9, 9); if (v > 1 && v % n) s.add(v); }
        return { q: `<p>কোনটি <b>${bn(n)}</b>-এর গুণিতক?</p>`, opts: sh([...s]).map(bn), ans: bn(ans), why: `${bn(n)} × ${bn(ans / n)} = ${bn(ans)}।` };
      } }) },
      { name: "উৎপাদক জোড়া", icon: "🃏", desc: "কার্ড উল্টে সংখ্যা আর তার মৌলিক উৎপাদক জোড়া মেলাও।", run: (box) => {
        const pool = sh([12, 18, 20, 24, 28, 30, 36, 40, 42, 45, 50, 63]).slice(0, 6);
        JBX.memory(box, { ctx, pairs: pool.map((n) => [bn(n), list(pf(n), "×")]), best: "best:c4m6-mem" });
      } },
    ];
  }

  window.JB_PLAY["c4-math-6"] = { story: STORY, games, storyEnd: "<p>সব দরজার ধাঁধা মিলে যেতেই মধুমতী রিয়া আর রনিকে এক বোতল মধু উপহার দিল! 🍯 এবার তুমি ১–৩০ সংখ্যা দিয়ে নিজের একটি মৌচাক এঁকে মৌলিক ঘরগুলো হলুদ রং করো।</p>" };
  window.JB_LESSONS["c4-math-6"] = { rich: true, render, hero: { scene: HERO, hello: "দাদুর বাগানের মৌচাকে প্রতিটি ঘরে একটি সংখ্যা! কোন ঘরে মধু, কোন ঘর একা? চলো শিখি গুণিতক, গুণনীয়ক, মৌলিক-যৌগিক সংখ্যা আর ২, ৫, ১০ দিয়ে বিভাজ্যতা।" }, _test: { factors, pairs, isPrime, pf, PRIMES100, WORDP } };
})();

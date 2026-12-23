/* খুদে পাঠশালা · আমার বই — ২য় ও ৩য় শ্রেণির অধ্যায়ের সাধারণ ইঞ্জিন।
   প্রতিটি অধ্যায়ের তথ্য (পাঠ, প্রশ্ন, খেলা) আলাদা ফাইলে থাকে; এখানে শুধু সাজানো আর চালানো।
   ছবি, ব্যাখ্যা ও প্রশ্ন প্রশ্নপাঠের নিজস্ব। */
(() => {
  const BN = "০১২৩৪৫৬৭৮৯";
  const bn = (n) => String(n).replace(/\d/g, (d) => BN[d]);
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

  /* ---------- সংখ্যার কথা ---------- */
  const W = ("শূন্য এক দুই তিন চার পাঁচ ছয় সাত আট নয় দশ এগারো বারো তেরো চৌদ্দ পনেরো ষোলো সতেরো আঠারো উনিশ বিশ "
    + "একুশ বাইশ তেইশ চব্বিশ পঁচিশ ছাব্বিশ সাতাশ আটাশ ঊনত্রিশ ত্রিশ একত্রিশ বত্রিশ তেত্রিশ চৌত্রিশ পঁয়ত্রিশ ছত্রিশ সাঁইত্রিশ আটত্রিশ ঊনচল্লিশ চল্লিশ "
    + "একচল্লিশ বিয়াল্লিশ তেতাল্লিশ চুয়াল্লিশ পঁয়তাল্লিশ ছেচল্লিশ সাতচল্লিশ আটচল্লিশ ঊনপঞ্চাশ পঞ্চাশ একান্ন বায়ান্ন তিপ্পান্ন চুয়ান্ন পঞ্চান্ন ছাপ্পান্ন সাতান্ন আটান্ন ঊনষাট ষাট "
    + "একষট্টি বাষট্টি তেষট্টি চৌষট্টি পঁয়ষট্টি ছেষট্টি সাতষট্টি আটষট্টি ঊনসত্তর সত্তর একাত্তর বাহাত্তর তিয়াত্তর চুয়াত্তর পঁচাত্তর ছিয়াত্তর সাতাত্তর আটাত্তর ঊনআশি আশি "
    + "একাশি বিরাশি তিরাশি চুরাশি পঁচাশি ছিয়াশি সাতাশি আটাশি ঊননব্বই নব্বই একানব্বই বিরানব্বই তিরানব্বই চুরানব্বই পঁচানব্বই ছিয়ানব্বই সাতানব্বই আটানব্বই নিরানব্বই").split(" ");
  function wordsBn(n) { // ০ থেকে ৯৯,৯৯৯
    if (n < 100) return W[n];
    const parts = [], th = Math.floor(n / 1000), h = Math.floor(n / 100) % 10, r = n % 100;
    if (th) parts.push(W[th] + " হাজার");
    if (h) parts.push(W[h] + "শত");
    if (r) parts.push(W[r]);
    return parts.join(" ");
  }
  const EN = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
  const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
  const wordsEn = (n) => n === 100 ? "one hundred" : n < 20 ? EN[n] : TENS[Math.floor(n / 10)] + (n % 10 ? "-" + EN[n % 10] : "");
  const comma = (n) => { const s = String(n); return bn(s.length > 3 ? s.slice(0, -3) + "," + s.slice(-3) : s); };

  /* ---------- ছবি (নিজস্ব SVG) ---------- */
  const kid = (x, y, shirt, girl, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-20" y="32" width="40" height="52" rx="15" fill="${shirt}"/><rect x="-16" y="80" width="12" height="28" rx="6" fill="#3a3f58"/><rect x="4" y="80" width="12" height="28" rx="6" fill="#3a3f58"/>
    <circle cy="12" r="22" fill="#c98b5e"/>
    ${girl ? '<path d="M-23 12c-2-24 13-33 23-33s26 8 23 33c-6-11-11-16-23-16s-17 5-23 16z" fill="#2b2230"/><path d="M-23 10c-6 16-2 30 4 36l4-27z" fill="#2b2230"/><path d="M23 10c6 16 2 30-4 36l-4-27z" fill="#2b2230"/>' : '<path d="M-22 8c0-20 11-29 22-29s23 8 22 29c-6-8-12-12-22-12s-16 4-22 12z" fill="#2b2230"/>'}
    <circle cx="-7" cy="13" r="2.8" fill="#2b2230"/><circle cx="7" cy="13" r="2.8" fill="#2b2230"/><path d="M-8 22q8 7 16 0" stroke="#7a3b2a" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
  const bubble = (x, y, w, text, col = "#3fa7e0") => `<g transform="translate(${x} ${y})"><rect width="${w}" height="36" rx="14" fill="#fff" stroke="${col}" stroke-width="3"/><text x="${w / 2}" y="24" font-size="16" font-weight="800" text-anchor="middle" fill="#24324a" font-family="system-ui,sans-serif">${text}</text></g>`;
  const scene = (label, inner, bg = "#eaf6ff") => `<svg viewBox="0 0 560 300" role="img" aria-label="${label}"><rect width="560" height="300" rx="24" fill="${bg}"/>${inner}</svg>`;

  /* দশের আঁটি আর একক কাঠি: দশকের আঁটি লম্বা, একক ছোট বর্গ */
  function sticks(t, o, cap = "") {
    const w = Math.max(160, t * 26 + o * 22 + 60);
    let g = "";
    for (let i = 0; i < t; i++) { const x = 18 + i * 26; g += `<g transform="translate(${x} 14)"><rect width="18" height="110" rx="4" fill="#f2b23a" stroke="#a8711a" stroke-width="2"/>${Array.from({ length: 9 }, (_, k) => `<line x1="0" x2="18" y1="${11 * (k + 1)}" y2="${11 * (k + 1)}" stroke="#a8711a" stroke-width="1.5"/>`).join("")}</g>`; }
    for (let i = 0; i < o; i++) { const x = 30 + t * 26 + i * 22; g += `<rect x="${x}" y="110" width="16" height="14" rx="3" fill="#4fb36a" stroke="#2c7a43" stroke-width="2"/>`; }
    return `<svg viewBox="0 0 ${w} 150" class="jb-fig" role="img" aria-label="${bn(t)}টি দশের আঁটি আর ${bn(o)}টি এককের কাঠি"><rect width="${w}" height="150" rx="14" fill="#fff8e8"/>${g}<text x="${w / 2}" y="144" text-anchor="middle" font-size="13" font-weight="700" fill="#7a4100" font-family="system-ui,sans-serif">${cap}</text></svg>`;
  }
  /* সমান দল: প্রতি থালায় per টি, groups টি থালা */
  function plates(per, groups, fruit = "#e94e3c") {
    const cols = Math.min(groups, 5), rows = Math.ceil(groups / 5), w = cols * 104 + 16, h = rows * 74 + 12;
    let g = "";
    for (let i = 0; i < groups; i++) {
      const cx = 60 + (i % 5) * 104, cy = 44 + Math.floor(i / 5) * 74;
      g += `<ellipse cx="${cx}" cy="${cy + 14}" rx="46" ry="16" fill="#e8eef4" stroke="#b8c6d4" stroke-width="2"/>`;
      for (let k = 0; k < per; k++) { const a = per === 1 ? 0 : (k / per) * Math.PI * 2, r = per <= 1 ? 0 : per <= 4 ? 13 : 20; g += `<circle cx="${(cx + Math.cos(a) * r * 1.3).toFixed(1)}" cy="${(cy + Math.sin(a) * r * 0.5).toFixed(1)}" r="8" fill="${fruit}" stroke="#7a1f14" stroke-width="1.2"/>`; }
    }
    return `<svg viewBox="0 0 ${w} ${h}" class="jb-fig" role="img" aria-label="${bn(groups)}টি থালা, প্রতিটিতে ${bn(per)}টি ফল"><rect width="${w}" height="${h}" rx="14" fill="#fff4f0"/>${g}</svg>`;
  }
  /* হাজার-শতক-দশক-একক ব্লক */
  function blocks(th, h, t, o) {
    const items = [];
    for (let i = 0; i < th; i++) items.push(["k", 54]); for (let i = 0; i < h; i++) items.push(["h", 40]);
    for (let i = 0; i < t; i++) items.push(["t", 12]); for (let i = 0; i < o; i++) items.push(["o", 12]);
    let x = 14, g = "";
    for (const [k, w] of items) {
      if (k === "k") g += `<g transform="translate(${x} 30)"><rect width="46" height="46" fill="#6aa9e9" stroke="#24578f" stroke-width="2"/><path d="M0 0l10-10h46l-10 10z" fill="#9cc7f3" stroke="#24578f" stroke-width="2"/><path d="M46 0l10-10v46l-10 10z" fill="#3d7fc4" stroke="#24578f" stroke-width="2"/></g>`;
      if (k === "h") g += `<rect x="${x}" y="40" width="34" height="34" fill="#f5c24c" stroke="#9b6c12" stroke-width="2"/>`;
      if (k === "t") g += `<rect x="${x}" y="22" width="8" height="52" fill="#4fb36a" stroke="#2c7a43" stroke-width="1.5"/>`;
      if (k === "o") g += `<rect x="${x}" y="66" width="8" height="8" fill="#e94e3c" stroke="#7a1f14" stroke-width="1.5"/>`;
      x += w;
    }
    const w = Math.max(200, x + 10);
    return `<svg viewBox="0 0 ${w} 92" class="jb-fig" role="img" aria-label="${bn(th)} হাজার, ${bn(h)} শতক, ${bn(t)} দশক, ${bn(o)} একক"><rect width="${w}" height="92" rx="12" fill="#f3f8ff"/>${g}</svg>`;
  }
  /* উল্লম্ব যোগ-বিয়োগের ছক (HTML) */
  function column(a, b, op, cols) {
    const res = op === "+" ? a + b : a - b;
    const pad = (n) => String(n).padStart(cols, " ").split("");
    const row = (arr, cls = "") => `<tr class="${cls}">${arr.map((d) => `<td>${d === " " ? "" : bn(d)}</td>`).join("")}</tr>`;
    const head = ["একক", "দশক", "শতক", "হাজার", "অযুত"].slice(0, cols).reverse();
    return `<table class="jb-col" aria-label="${bn(a)} ${op === "+" ? "যোগ" : "বিয়োগ"} ${bn(b)}"><thead><tr><th></th>${head.map((x) => `<th>${x}</th>`).join("")}</tr></thead>`
      + `<tbody><tr><td></td>${pad(a).map((d) => `<td>${d === " " ? "" : bn(d)}</td>`).join("")}</tr><tr><td>${op === "+" ? "+" : "−"}</td>${pad(b).map((d) => `<td>${d === " " ? "" : bn(d)}</td>`).join("")}</tr>`
      + `<tr class="jb-col-res"><td>=</td>${pad(res).map((d) => `<td>${d === " " ? "" : bn(d)}</td>`).join("")}</tr></tbody></table>`;
    // (row helper রাখা হলো ভবিষ্যতের জন্য)
  }

  const say = (t, label) => `<button type="button" class="jb-line" data-say="${t.replace(/"/g, "&quot;")}">${label || t} <span aria-hidden="true">🔊</span></button>`;
  const talk = (title, lines) => `<article class="jb-talk"><h3>${title}</h3>${lines.map(([who, line, bnx], j) =>
    `<button type="button" class="jb-bubble ${j % 2 ? "is-right" : ""}" data-say="${line.replace(/"/g, "&quot;")}"><small>${who}</small>${line} <span aria-hidden="true">🔊</span>${bnx ? `<i class="jb-gl">${bnx}</i>` : ""}</button>`).join("")}</article>`;
  const chips = (words) => `<div class="jb-chips">${words.map((w) => { const [e, b] = Array.isArray(w) ? w : [w, ""]; return `<button type="button" class="jb-chip" data-say="${e.replace(/"/g, "&quot;")}">${e}${b ? `<small> ${b}</small>` : ""}</button>`; }).join("")}</div>`;

  /* ---------- রেন্ডার ---------- */
  function render(def, ctx) {
    const { root, esc, head, foot } = ctx;
    const C = window.JBC;
    const L = def.lessons;
    const steps = ["আগে যাচাই", ...L.map((_, i) => "পাঠ " + bn(i + 1)), "খাতার অনুশীলনী", "চূড়ান্ত যাচাই"];
    const ids = ["s0", ...L.map((_, i) => "s" + (i + 1)), "sheet", "final"];
    let html = head
      + `<nav class="jb-path" aria-label="অধ্যায়ের ধাপ">${steps.map((s, i) => `<a href="#${ids[i]}">${s}</a>`).join("")}</nav>`
      + `<section class="jb-sec jb-outcomes"><h2>এই ${def.en ? "ইউনিট" : "অধ্যায়"} শেষে আমি পারব</h2><ol>${def.outcomes.map((o) => `<li>${esc(o)}</li>`).join("")}</ol>`
      + `<p class="jb-meta"><span>⏱ ${def.time || "মোট ৫ দিন, রোজ ১৫–২০ মিনিট"}</span>${def.before ? `<span>📌 আগে জানা দরকার: ${esc(def.before)}</span>` : ""}</p></section>`
      + `<section class="jb-sec" id="s0"><h2>আগে যাচাই করি</h2><p class="jb-note">পাঠ শুরুর আগে দেখি, আগের শ্রেণির কথা মনে আছে কি না।</p>`
      + def.warmup.map((w, i) => C.mcq(esc, w[0], w[1], "w" + i, w[2] || "")).join("") + `<p class="jb-result" data-warm-result hidden></p></section>`;

    L.forEach((ls, i) => {
      html += `<section class="jb-sec jb-lesson" id="s${i + 1}"><p class="jb-step">পাঠ ${bn(i + 1)}</p><h2>${esc(ls.title)}</h2>`
        + (ls.think ? `<details class="jb-think"><summary>🤔 আগে ভাবো: ${esc(ls.think[0])}</summary><p>${ls.think[1]}</p></details>` : "")
        + ls.html
        + (ls.mcq || []).map((m, j) => C.mcq(esc, m[0], m[1], `l${i}_${j}`, m[2] || "")).join("")
        + (ls.practice ? `<h3>${esc(ls.practice.title || "নিজে করি")}</h3><div class="jb-ab" data-ab="${i}"></div>` : "")
        + "</section>";
    });

    html += `<section class="jb-sec" id="sheet"><p class="jb-step">খাতার অনুশীলনী</p><h2>📝 খাতায় করি: প্রতিবার নতুন ১০টি প্রশ্ন</h2><p class="jb-note">স্তর বেছে নাও, খাতায় লেখো, তারপর “উত্তর দেখাও” চেপে মিলিয়ে নাও। প্রিন্টও করা যায়।</p><div data-sheet></div></section>`
      + `<section class="jb-sec jb-mistakes"><h2>যে ভুলগুলো সাবধানে এড়াব</h2><div class="jb-mgrid">${def.mistakes.map(([t, d]) => `<div><h3>⚠️ ${esc(t)}</h3><p>${esc(d)}</p></div>`).join("")}</div></section>`
      + `<section class="jb-sec jb-game" id="final"><h2>চূড়ান্ত যাচাই: ${bn(def.final.length)}টি প্রশ্ন</h2><p class="jb-note">সহজ → মাঝারি → চ্যালেঞ্জ। প্রতিটির পর ব্যাখ্যা দেখাবে। ${bn(def.need)}টি বা বেশি ঠিক হলে স্টিকার!</p><div data-final></div></section>`
      + `<section class="jb-sec"><h2>আমি পারি ✓</h2><p class="jb-note">নিজে যাচাই করে টিক দাও। অভিভাবক বা শিক্ষক মিলিয়ে দেখতে পারেন।</p><div class="jb-can" data-can>${def.can.map((c, i) => `<label><input type="checkbox" data-can-i="${i}"> ${esc(c)}</label>`).join("")}</div></section>`
      + `<section class="jb-sec jb-home"><h2>অভিভাবক ও শিক্ষকের জন্য: ${bn(def.plan.length)} দিনের পরিকল্পনা</h2>`
      + `<div class="jb-table" role="table">${def.plan.map(([d, a, h]) => `<div role="row"><b role="cell">${d}</b><span role="cell">${esc(a)}</span><span role="cell">🏠 ${esc(h)}</span></div>`).join("")}</div>`
      + (def.tips ? `<h3>সহজে শেখানোর কৌশল</h3><ul class="jb-rules">${def.tips.map((t) => `<li>${t}</li>`).join("")}</ul>` : "") + "</section>"
      + foot;
    root.innerHTML = html;

    C.wire(root, ctx, { lang: "en-GB", warmOut: "[data-warm-result]", warmAll: "দারুণ! সবগুলো ঠিক। এবার পাঠ ১ শুরু করি।", warmSome: def.warmSome || "যেগুলো ভুল হলো, পাঠে সেগুলো আবার দেখে নেব।" });
    L.forEach((ls, i) => { if (ls.practice) C.answerBox(root.querySelector(`[data-ab="${i}"]`), ctx, ls.practice.gen, { text: ls.practice.text, ph: ls.practice.ph, alwaysSteps: true }); });
    C.sheet(root.querySelector("[data-sheet]"), ctx, def.sheet, { en: def.en });
    C.finalTest(root.querySelector("[data-final]"), ctx, def.final, def.need);
    C.can(root, ctx);
  }

  /* অধ্যায় নিবন্ধন: def.render-এর দরকার নেই, ইঞ্জিনই সাজায় */
  function add(id, def) {
    window.JB_LESSONS = window.JB_LESSONS || {};
    window.JB_LESSONS[id] = { rich: true, hero: def.hero, render: (ctx) => render(def, ctx), _def: def };
  }

  window.JBR = { add, bn, rnd, pick, shuffle, wordsBn, wordsEn, comma, kid, bubble, scene, sticks, plates, blocks, column, say, talk, chips };
})();

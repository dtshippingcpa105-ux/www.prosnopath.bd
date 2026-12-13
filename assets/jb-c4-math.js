/* খুদে পাঠশালা · আমার বই — ৪র্থ শ্রেণি প্রাথমিক গণিত।
   অধ্যায়ের বিষয় ও ক্রম NCTB পাঠ্যবই (২০২৬) অনুসারে; ব্যাখ্যা, উদাহরণ, ছবি, খেলা ও প্রশ্ন প্রশ্নপাঠের নিজস্ব। */
(() => {
  window.JB_LESSONS = window.JB_LESSONS || {};
  const BN = "০১২৩৪৫৬৭৮৯";
  const bn = (n) => String(n).replace(/\d/g, (d) => BN[d]);
  const toEn = (s) => String(s).replace(/[০-৯]/g, (d) => BN.indexOf(d)).replace(/[^\d]/g, "");
  const PLACES = ["একক", "দশক", "শতক", "হাজার", "অযুত", "লক্ষ", "নিযুত", "কোটি"];
  const PV = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000];

  const W = ("শূন্য এক দুই তিন চার পাঁচ ছয় সাত আট নয় দশ এগারো বারো তেরো চৌদ্দ পনেরো ষোলো সতেরো আঠারো উনিশ বিশ "
    + "একুশ বাইশ তেইশ চব্বিশ পঁচিশ ছাব্বিশ সাতাশ আটাশ ঊনত্রিশ ত্রিশ একত্রিশ বত্রিশ তেত্রিশ চৌত্রিশ পঁয়ত্রিশ ছত্রিশ সাঁইত্রিশ আটত্রিশ ঊনচল্লিশ চল্লিশ "
    + "একচল্লিশ বিয়াল্লিশ তেতাল্লিশ চুয়াল্লিশ পঁয়তাল্লিশ ছেচল্লিশ সাতচল্লিশ আটচল্লিশ ঊনপঞ্চাশ পঞ্চাশ একান্ন বায়ান্ন তিপ্পান্ন চুয়ান্ন পঞ্চান্ন ছাপ্পান্ন সাতান্ন আটান্ন ঊনষাট ষাট "
    + "একষট্টি বাষট্টি তেষট্টি চৌষট্টি পঁয়ষট্টি ছেষট্টি সাতষট্টি আটষট্টি ঊনসত্তর সত্তর একাত্তর বাহাত্তর তিয়াত্তর চুয়াত্তর পঁচাত্তর ছিয়াত্তর সাতাত্তর আটাত্তর ঊনআশি আশি "
    + "একাশি বিরাশি তিরাশি চুরাশি পঁচাশি ছিয়াশি সাতাশি আটাশি ঊননব্বই নব্বই একানব্বই বিরানব্বই তিরানব্বই চুরানব্বই পঁচানব্বই ছিয়ানব্বই সাতানব্বই আটানব্বই নিরানব্বই").split(" ");
  const w3 = (n) => [n >= 100 ? W[Math.floor(n / 100)] + "শত" : "", n % 100 ? W[n % 100] : ""].filter(Boolean).join(" ");
  function wordsBD(n) { // দেশীয় রীতি
    if (n === 0) return "শূন্য";
    const parts = [];
    const k = Math.floor(n / 1e7), l = Math.floor(n / 1e5) % 100, h = Math.floor(n / 1e3) % 100, r = n % 1000;
    if (k) parts.push((k < 100 ? W[k] : wordsBD(k)) + " কোটি");
    if (l) parts.push(W[l] + " লক্ষ");
    if (h) parts.push(W[h] + " হাজার");
    if (r) parts.push(w3(r));
    return parts.join(" ");
  }
  function wordsIntl(n) { // আন্তর্জাতিক রীতি (মিলিয়ন পর্যন্ত)
    if (n === 0) return "শূন্য";
    const m = Math.floor(n / 1e6), t = Math.floor(n / 1e3) % 1000, r = n % 1000, parts = [];
    if (m) parts.push(w3(m) + " মিলিয়ন");
    if (t) parts.push(w3(t) + " হাজার");
    if (r) parts.push(w3(r));
    return parts.join(" ");
  }
  const commaBD = (n) => { const s = String(n); if (s.length <= 3) return bn(s); const last = s.slice(-3); let rest = s.slice(0, -3); const g = []; while (rest.length > 2) { g.unshift(rest.slice(-2)); rest = rest.slice(0, -2); } if (rest) g.unshift(rest); return bn(g.join(",") + "," + last); };
  const commaIntl = (n) => bn(String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","));
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const randDigits = (len) => { let s = String(rnd(1, 9)); while (s.length < len) s += rnd(0, 9); return Number(s); };

  /* ---------- দৃশ্য: সংখ্যার রেলগাড়ি ---------- */
  const TRAIN = `<svg viewBox="0 0 560 300" role="img" aria-label="সংখ্যার রেলগাড়ি: ইঞ্জিনের পেছনে কোটি থেকে একক পর্যন্ত আটটি বগি, প্রতিটিতে একটি অঙ্ক">
    <rect width="560" height="300" fill="#e3f4ff"/><circle cx="500" cy="54" r="28" fill="#ffd54a"/>
    <path d="M0 196q140-34 280-8t280-10v122H0z" fill="#a7dc8a"/>
    <path d="M0 250h560" stroke="#7d4b22" stroke-width="6"/><path d="M0 262h560" stroke="#7d4b22" stroke-width="3" stroke-dasharray="10 14"/>
    <g transform="translate(14 168)"><rect width="58" height="66" rx="8" fill="#ef5b3b"/><rect x="38" y="-26" width="14" height="30" fill="#3b3b3b"/><rect x="8" y="10" width="26" height="22" rx="4" fill="#bde6ff"/><circle cx="16" cy="74" r="10" fill="#333"/><circle cx="44" cy="74" r="10" fill="#333"/>
      <circle cx="47" cy="-36" r="8" fill="#fff" opacity=".8"/><circle cx="60" cy="-48" r="11" fill="#fff" opacity=".7"/></g>
    ${["কোটি", "নিযুত", "লক্ষ", "অযুত", "হাজার", "শতক", "দশক", "একক"].map((p, i) => {
      const x = 80 + i * 59, colors = ["#8f6cf0", "#3fa7e0", "#2f9e62", "#f6a623", "#ef5b3b", "#17a3a3", "#ff7aa8", "#6b7a90"];
      const d = "৩৫৬০৭২০৪"[i];
      return `<g transform="translate(${x} 176)"><rect width="54" height="58" rx="7" fill="${colors[i]}"/><rect x="5" y="22" width="44" height="30" rx="5" fill="#fff"/>
        <text x="27" y="46" text-anchor="middle" font-size="24" font-weight="800" fill="#24324a">${d}</text>
        <text x="27" y="16" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fff">${p}</text>
        <circle cx="13" cy="66" r="8" fill="#333"/><circle cx="41" cy="66" r="8" fill="#333"/></g>`;
    }).join("")}
    <rect x="18" y="18" width="300" height="44" rx="14" fill="#fff" stroke="#8f6cf0" stroke-width="3"/>
    <text x="34" y="48" font-size="21" font-weight="800" fill="#24324a">৩,৫৬,০৭,২০৪ — পড়তে পারবে?</text>
  </svg>`;

  /* ---------- বিষয়বস্তু ---------- */
  const OUTCOMES = [
    "আট অঙ্ক পর্যন্ত সংখ্যা জোরে পড়তে, অঙ্কে লেখা সংখ্যা কথায় আর কথায় লেখা সংখ্যা অঙ্কে লিখতে পারব।",
    "নিযুত ও কোটি স্থান চিনে প্রতিটি অঙ্কের স্থানীয় মান বলতে পারব, আর স্থানীয় মানগুলো যোগ করে মূল সংখ্যা বের করতে পারব।",
    "দেশীয় ও আন্তর্জাতিক রীতিতে সংখ্যা পড়তে আর সঠিক জায়গায় কমা বসাতে পারব।",
    "সংখ্যা তুলনা করে <, > বা = চিহ্ন বসাতে আর ছোট-বড়ো ক্রমে সাজাতে পারব।",
    "অঙ্ক কার্ড দিয়ে বৃহত্তম ও ক্ষুদ্রতম সংখ্যা তৈরি করতে পারব।",
    "সংখ্যা প্যাটার্নের নিয়ম খুঁজে খালি ঘরের সংখ্যা বের করতে পারব।",
  ];
  const WARMUP = [
    ["৪৫৩০৭ সংখ্যায় ৩ এর স্থানীয় মান কত?", ["৩০০", "৩০", "৩০০০", "৩"]],
    ["১০টি হাজার মিলে কোন স্থান হয়?", ["অযুত", "লক্ষ", "শতক", "নিযুত"]],
    ["৯৯৯৯৯ এর ঠিক পরের সংখ্যা কোনটি?", ["১০০০০০", "৯৯৯৯৮", "১০০০০", "৯১০০০০"]],
  ];
  const FINAL = [
    ["সহজ", "৫,৩৭,২৯,০৪৬ সংখ্যায় ৭ এর স্থানীয় মান কত?", ["৭,০০,০০০", "৭০,০০০", "৭০,০০,০০০", "৭,০০০"], "৭ আছে লক্ষ স্থানে, তাই মান ৭ লক্ষ = ৭,০০,০০০।"],
    ["সহজ", "এক নিযুত সমান কত?", ["দশ লক্ষ", "এক লক্ষ", "দশ হাজার", "এক কোটি"], "১০ লক্ষ = ১ নিযুত, আর ১০ নিযুত = ১ কোটি।"],
    ["সহজ", "৮০৫০৬০ সংখ্যাটি কথায় কী হবে?", ["আট লক্ষ পাঁচ হাজার ষাট", "আট লক্ষ পঞ্চাশ হাজার ছয়শত", "আশি হাজার পাঁচশত ছয়", "আট লক্ষ পাঁচশত ষাট"], "কমা দিলে ৮,০৫,০৬০ — আট লক্ষ, পাঁচ হাজার, শতকে শূন্য, তারপর ষাট।"],
    ["সহজ", "৪৫৬৭৮৯ ☐ ৪৫৬৭৯৮ — খালি ঘরে কোন চিহ্ন বসবে?", ["<", ">", "="], "বাঁ দিক থেকে মেলাতে মেলাতে দশক স্থানে এসে ৮ < ৯, তাই প্রথমটি ছোট।"],
    ["সহজ", "‘দুই কোটি পাঁচ লক্ষ চল্লিশ হাজার নয়’ অঙ্কে কোনটি?", ["২,০৫,৪০,০০৯", "২,৫০,৪০,০০৯", "২,০৫,৪০,৯০০", "২০,৫৪,০০৯"], "কোটির ঘরে ২, লক্ষের দুই ঘরে ০৫, হাজারের দুই ঘরে ৪০, শতকে ০, শেষ দুই ঘরে ০৯।"],
    ["মাঝারি", "৪০,০০,০০০ + ৩০,০০০ + ৫০০ + ৭ = কত?", ["৪০,৩০,৫০৭", "৪৩,৫০,৭০০", "৪,০৩,০৫,০৭০", "৪০,০৩,৫০৭"], "প্রতিটি স্থানীয় মান নিজের ঘরে বসাই: নিযুতে ৪, অযুতে ৩, শতকে ৫, এককে ৭, বাকি ঘরে ০।"],
    ["মাঝারি", "দেশীয় রীতিতে ৩০৬৫০৯১২ সংখ্যায় কমা বসালে কোনটি হবে?", ["৩,০৬,৫০,৯১২", "৩০,৬৫০,৯১২", "৩০,৬৫,০৯,১২", "৩০৬,৫০,৯১২"], "ডান দিক থেকে প্রথমে ৩টি অঙ্ক, তারপর ২টি করে অঙ্ক পরপর কমা।"],
    ["মাঝারি", "আন্তর্জাতিক রীতিতে ৪৫,২৩০,৬১৮ কীভাবে পড়ব?", ["পঁয়তাল্লিশ মিলিয়ন দুইশত ত্রিশ হাজার ছয়শত আঠারো", "চার মিলিয়ন বায়ান্ন হাজার তিনশত আঠারো", "পঁয়তাল্লিশ লক্ষ তেইশ হাজার ছয়শত আঠারো", "চারশত বায়ান্ন মিলিয়ন ত্রিশ হাজার ছয়শত আঠারো"], "আন্তর্জাতিক রীতিতে ৩টি করে অঙ্কের দল: ৪৫ মিলিয়ন, ২৩০ হাজার, ৬১৮।"],
    ["মাঝারি", "ছোট থেকে বড়ো ক্রমে কোনটি সঠিক?", ["৯৮,৭৬৫ < ৯৯,০০১ < ১,০২,৩৪৫", "১,০২,৩৪৫ < ৯৮,৭৬৫ < ৯৯,০০১", "৯৯,০০১ < ৯৮,৭৬৫ < ১,০২,৩৪৫", "৯৮,৭৬৫ < ১,০২,৩৪৫ < ৯৯,০০১"], "ছয় অঙ্কের ১,০২,৩৪৫ সবচেয়ে বড়ো। পাঁচ অঙ্কের দুটির মধ্যে হাজার স্থানে ৮ < ৯।"],
    ["মাঝারি", "০, ৩, ৫, ৮, ১ অঙ্কগুলো একবার করে ব্যবহার করে ক্ষুদ্রতম পাঁচ অঙ্কের সংখ্যা কোনটি?", ["১০৩৫৮", "০১৩৫৮", "১৩৫৮০", "১০৫৩৮"], "০ দিয়ে কোনো সংখ্যা শুরু হয় না, তাই সবচেয়ে ছোট অশূন্য অঙ্ক ১ আগে, তারপর ০, তারপর বাকিগুলো ছোট থেকে বড়ো।"],
    ["চ্যালেঞ্জ", "৭, ১৪, ২৮, ৫৬, ☐ — খালি ঘরে কত বসবে?", ["১১২", "৬৩", "৭০", "১০৪"], "প্রতিবার আগের সংখ্যা ২ দিয়ে গুণ হচ্ছে: ৫৬ × ২ = ১১২।"],
    ["চ্যালেঞ্জ", "২, ৭, ০, ৪, ৯, ৬ অঙ্কগুলো একবার করে ব্যবহার করে বৃহত্তম ছয় অঙ্কের জোড় সংখ্যা কোনটি?", ["৯৭৬৪২০", "৯৭৬৪০২", "৯৭৬২৪০", "৯৬৭৪২০"], "বড়ো থেকে ছোট সাজালে ৯৭৬৪২০, আর এর শেষ অঙ্ক ০ — তাই এটি জোড়ও।"],
  ];
  const MISTAKES = [
    ["শূন্য বাদ পড়ে যাওয়া", "‘সাত লক্ষ পাঁচ’ লিখতে গিয়ে ৭০০০৫ লেখা। লক্ষ মানে ছয় অঙ্ক — সঠিক ৭,০০,০০৫। খালি স্থানে ০ বসাতেই হবে।"],
    ["বাঁ দিক থেকে কমা গোনা", "কমা সবসময় ডান দিক (একক) থেকে গুনে বসাতে হয়।"],
    ["প্রথম অঙ্ক দেখে তুলনা", "৮৯,৫০০ আর ১,২০,৩০০ — ৮ বড়ো দেখে প্রথমটিকে বড়ো ভাবা ভুল। আগে অঙ্কের সংখ্যা গুনি; বেশি অঙ্কের সংখ্যাই বড়ো।"],
    ["০ দিয়ে ক্ষুদ্রতম সংখ্যা শুরু", "০৫৬৮ আসলে চার অঙ্কের সংখ্যা নয়। ক্ষুদ্রতম সংখ্যায় ০ যাবে দ্বিতীয় ঘরে।"],
  ];
  const CAN = ["আট অঙ্কের সংখ্যা জোরে পড়তে পারি", "কথায় লেখা সংখ্যা অঙ্কে লিখতে পারি", "যেকোনো অঙ্কের স্থানীয় মান বলতে পারি", "দুই রীতিতে কমা বসাতে পারি", "দুটি সংখ্যা তুলনা করে চিহ্ন বসাতে পারি", "অঙ্ক কার্ড দিয়ে বৃহত্তম-ক্ষুদ্রতম সংখ্যা বানাতে পারি", "প্যাটার্নের নিয়ম খুঁজে পরের সংখ্যা বলতে পারি"];
  const PLAN = [
    ["দিন ১", "আগে যাচাই + পাঠ ১ (লক্ষ, নিযুত, কোটি)", "খবরের কাগজ থেকে ৩টি বড়ো সংখ্যা খুঁজে জোরে পড়া।"],
    ["দিন ২", "পাঠ ২ (দুই রীতি ও কমা)", "একই সংখ্যা দেশীয় ও আন্তর্জাতিক রীতিতে খাতায় লেখা।"],
    ["দিন ৩", "পাঠ ৩ ও ৪ (তুলনা ও ক্রমে সাজানো)", "পরিবারের সদস্যদের জন্মসাল বা দোকানের দাম ছোট-বড়ো ক্রমে সাজানো।"],
    ["দিন ৪", "পাঠ ৫ ও ৬ (অঙ্ক কার্ড ও প্যাটার্ন)", "কাগজে ০–৯ কার্ড বানিয়ে বৃহত্তম-ক্ষুদ্রতম খেলা।"],
    ["দিন ৫", "চূড়ান্ত যাচাই + ‘আমি পারি’ তালিকা", "যে অংশে ভুল বেশি, সেই পাঠের খেলাটি আবার।"],
  ];

  /* ---------- রেন্ডার ---------- */
  function render(ctx) {
    const { root, esc, say, tone, store, award, head, foot, lessonId } = ctx;
    const PLAY = (window.JB_PLAY || {})[lessonId];
    const mcq = (q, opts, name, why) => {
      const order = shuffle(opts.map((o, i) => [o, i === 0]));
      return `<div class="jb-mcq" data-mcq="${name}"><p class="jb-q">${esc(q)}</p><div class="jb-opts">`
        + order.map(([o, ok]) => `<button type="button" class="jb-opt" data-ok="${ok}">${esc(o)}</button>`).join("")
        + `</div>${why ? `<p class="jb-why" hidden>💡 ${esc(why)}</p>` : ""}</div>`;
    };
    const pathSteps = ["আগে যাচাই", "পাঠ ১", "পাঠ ২", "পাঠ ৩", "পাঠ ৪", "পাঠ ৫", "পাঠ ৬", "চূড়ান্ত যাচাই"];

    let html = head
      + `<nav class="jb-path" aria-label="অধ্যায়ের ধাপ">${pathSteps.map((s, i) => `<a href="#s${i}">${s}</a>`).join("")}${PLAY ? '<a href="#story">📖 গল্প</a><a href="#games">🎮 খেলা</a>' : ""}</nav>`
      + `<section class="jb-sec jb-outcomes"><h2>এই অধ্যায় শেষে আমি পারব</h2><ol>${OUTCOMES.map((o) => `<li>${esc(o)}</li>`).join("")}</ol>`
      + `<p class="jb-meta"><span>⏱ মোট ৫ দিন, রোজ ২০–২৫ মিনিট</span><span>📌 আগে জানা দরকার: ৩য় শ্রেণির অযুত পর্যন্ত স্থানীয় মান</span></p></section>`

      + `<section class="jb-sec jb-video" id="video"><h2>🎬 ভিডিও পাঠ: সংখ্যার রেলগাড়ি (৫ মিনিট)</h2><p class="jb-note">পুরো অধ্যায়ের সারকথা। "আগে ভাবো" আর "নিজে করো" এলে ভিডিও থামিয়ে খাতায় চেষ্টা করো।</p><video controls preload="none" playsinline poster="assets/c4-math-1-poster.jpg" width="960" height="540"><source src="assets/video/c4-math-1.mp4?v=voice2" type="video/mp4"></video></section>`
      + `<section class="jb-sec" id="s0"><h2>আগে যাচাই করি</h2><p class="jb-note">পাঠ শুরুর আগে দেখে নিই, আগের শ্রেণির কথা মনে আছে কি না।</p>`
      + WARMUP.map((w, i) => mcq(w[0], w[1], "w" + i)).join("") + `<p class="jb-result" data-warm-result hidden></p></section>`

      // পাঠ ১
      + `<section class="jb-sec jb-lesson" id="s1"><p class="jb-step">পাঠ ১</p><h2>লক্ষ, নিযুত আর কোটি</h2>
        <details class="jb-think"><summary>🤔 আগে ভাবো: স্কুলের ছাপাখানায় ১০টি বান্ডিল কাগজ আছে, প্রতিটিতে ১০,০০০ পাতা। মোট কত পাতা? খাতায় হিসাব করে তারপর খোলো।</summary><p>১০ × ১০,০০০ = ১,০০,০০০ পাতা। দশটি অযুত মিলে নতুন স্থান হয় — <b>লক্ষ</b>।</p></details>
        <p>প্রতিটি স্থান তার ডানের স্থানের <b>১০ গুণ</b>। অযুতের পরে নতুন তিনটি স্থান চিনি:</p>
        <div class="jb-ladder">${PLACES.map((p, i) => `<span><b>${p}</b><small>${bn(PV[i].toLocaleString("en-IN"))}</small></span>`).reverse().join("")}</div>
        <ul class="jb-facts"><li>১০ অযুত = ১ লক্ষ (১,০০,০০০)</li><li>১০ লক্ষ = ১ নিযুত (১০,০০,০০০)</li><li>১০ নিযুত = ১ কোটি (১,০০,০০,০০০)</li></ul>
        <h3>সংখ্যার রেলগাড়ি — নিজে বানাও</h3>
        <p class="jb-note">আট অঙ্ক পর্যন্ত যেকোনো সংখ্যা লেখো। বগিতে অঙ্ক বসবে, নিচে কথায় পড়া আর প্রতিটি অঙ্কের স্থানীয় মান দেখাবে।</p>
        <div class="jb-pv" data-pv><div class="jb-pv-in"><input inputmode="numeric" maxlength="8" aria-label="সংখ্যা লেখো" value="35607204" data-pv-in>
          <button type="button" class="jr-pill" data-pv-rand>নতুন সংখ্যা দাও</button><button type="button" class="jr-pill" data-pv-say>🔊 শুনি</button></div>
          <div class="jb-train" data-pv-train></div><p class="jb-pv-words" data-pv-words></p><p class="jb-pv-vals" data-pv-vals></p><p class="jb-small" data-pv-note hidden></p></div>
        <div class="jb-example"><h3>উদাহরণ</h3><p><b>৩,৫৬,০৭,২০৪</b> পড়ি: <i>তিন কোটি ছাপ্পান্ন লক্ষ সাত হাজার দুইশত চার</i>।</p><p>এখানে ৬ বসেছে লক্ষ স্থানে, তাই ৬ এর স্থানীয় মান ৬,০০,০০০। আর অযুত ও দশক স্থানে ০ — সেখানে কিছু পড়ি না, কিন্তু লিখতে ০ বসাতেই হয়।</p></div>
        ${mcq("১ কোটি সমান কত নিযুত?", ["১০", "১০০", "১", "১০০০"], "l1a", "১০ নিযুত = ১ কোটি।")}
        ${mcq("৪২৫০৬৭৮১ সংখ্যায় ৫ এর স্থানীয় মান কত?", ["৫,০০,০০০", "৫০,০০০", "৫০,০০,০০০", "৫,০০০"], "l1b", "ডান দিক থেকে গুনলে ৫ ষষ্ঠ ঘরে, অর্থাৎ লক্ষ স্থানে।")}
      </section>`

      // পাঠ ২
      + `<section class="jb-sec jb-lesson" id="s2"><p class="jb-step">পাঠ ২</p><h2>দেশীয় আর আন্তর্জাতিক রীতি, সাথে কমা</h2>
        <details class="jb-think"><summary>🤔 আগে ভাবো: ৫২৩০৬১৮৪ — কমা ছাড়া এক নজরে পড়তে পারছ? কোথায় ভাগ করলে সহজ হয়?</summary><p>ডান দিক থেকে ভাগ করলে সহজ: দেশীয় রীতিতে ৫,২৩,০৬,১৮৪ (পাঁচ কোটি তেইশ লক্ষ ছয় হাজার একশত চুরাশি)।</p></details>
        <div class="jb-two"><div><h3>🇧🇩 দেশীয় রীতি</h3><p>ডান দিক থেকে প্রথমে <b>৩টি</b> অঙ্ক, তারপর <b>২টি করে</b> অঙ্ক পরপর কমা।</p><p class="jb-big">৪,৫২,৩০,৬১৮</p><p>চার কোটি বায়ান্ন লক্ষ ত্রিশ হাজার ছয়শত আঠারো</p></div>
        <div><h3>🌍 আন্তর্জাতিক রীতি</h3><p>ডান দিক থেকে <b>৩টি করে</b> অঙ্ক পরপর কমা। ১০ লক্ষ = ১ মিলিয়ন।</p><p class="jb-big">৪৫,২৩০,৬১৮</p><p>পঁয়তাল্লিশ মিলিয়ন দুইশত ত্রিশ হাজার ছয়শত আঠারো</p></div></div>
        <p class="jb-note">ওপরের রেলগাড়িতে যে সংখ্যা লিখেছ, তা দুই রীতিতে এমন হবে:</p><p class="jb-both" data-pv-both></p>
        ${mcq("৭৬৫৪৩২১ দেশীয় রীতিতে কমাসহ কোনটি?", ["৭৬,৫৪,৩২১", "৭,৬৫৪,৩২১", "৭৬৫,৪৩,২১", "৭,৬৫,৪৩,২১"], "l2a", "ডান থেকে ৩টি (৩২১), তারপর ২টি (৫৪), তারপর বাকি (৭৬)।")}
        ${mcq("১ মিলিয়ন সমান কত?", ["১০ লক্ষ", "১ লক্ষ", "১ কোটি", "১০ হাজার"], "l2b", "১ মিলিয়ন = ১০,০০,০০০ = ১০ লক্ষ = ১ নিযুত।")}
      </section>`

      // পাঠ ৩
      + `<section class="jb-sec jb-lesson" id="s3"><p class="jb-step">পাঠ ৩</p><h2>কোন সংখ্যাটি বড়ো?</h2>
        <details class="jb-think"><summary>🤔 আগে ভাবো: রনি বলল, ‘৯৮,০০০ বড়ো, কারণ এর প্রথম অঙ্ক ৯।’ মিতু বলল, ‘১,০২,০০০ বড়ো।’ কে ঠিক?</summary><p>মিতু ঠিক। ১,০২,০০০ ছয় অঙ্কের, ৯৮,০০০ পাঁচ অঙ্কের — আগে অঙ্কের সংখ্যা দেখতে হয়।</p></details>
        <ol class="jb-rules"><li>আগে অঙ্ক গুনি — যার অঙ্ক বেশি, সেটিই বড়ো।</li><li>অঙ্ক সমান হলে বাঁ দিকের সবচেয়ে বড়ো স্থান থেকে একটি একটি করে মেলাই।</li><li>যে স্থানে প্রথম অমিল, সেখানে যার অঙ্ক বড়ো, পুরো সংখ্যাটিই বড়ো।</li><li>সব স্থানে মিল থাকলে সংখ্যা দুটি সমান।</li></ol>
        <h3>তুলনার খেলা</h3><div class="jb-cmp" data-cmp></div>
      </section>`

      // পাঠ ৪
      + `<section class="jb-sec jb-lesson" id="s4"><p class="jb-step">পাঠ ৪</p><h2>ছোট থেকে বড়ো ক্রমে সাজাই</h2>
        <p>অনেকগুলো সংখ্যা সাজাতে আগে কমা দিই বা উপরে-নিচে একক বরাবর লিখি। তারপর পাঠ ৩-এর নিয়মে একে একে তুলনা করি।</p>
        <p class="jb-note">মিতুর স্কুলের পাঁচটি শাখা বইমেলায় এত টাকার বই বিক্রি করেছে। <b>সবচেয়ে কম থেকে শুরু করে</b> একে একে ছুঁয়ে সাজাও।</p>
        <div class="jb-order" data-order></div>
      </section>`

      // পাঠ ৫
      + `<section class="jb-sec jb-lesson" id="s5"><p class="jb-step">পাঠ ৫</p><h2>অঙ্ক কার্ডে বৃহত্তম আর ক্ষুদ্রতম</h2>
        <details class="jb-think"><summary>🤔 আগে ভাবো: ৩, ০, ৭ কার্ড দিয়ে সবচেয়ে ছোট তিন অঙ্কের সংখ্যা কত?</summary><p>৩০৭। ০৩৭ হলে সংখ্যাটি আসলে দুই অঙ্কের (৩৭) হয়ে যায়।</p></details>
        <ul class="jb-facts"><li><b>বৃহত্তম:</b> অঙ্কগুলো বড়ো থেকে ছোট সাজাই।</li><li><b>ক্ষুদ্রতম:</b> ছোট থেকে বড়ো সাজাই — কিন্তু ০ কখনো প্রথমে নয়; সবচেয়ে ছোট অশূন্য অঙ্ক আগে, তারপর ০।</li></ul>
        <div class="jb-cards" data-cards></div>
      </section>`

      // পাঠ ৬
      + `<section class="jb-sec jb-lesson" id="s6"><p class="jb-step">পাঠ ৬</p><h2>সংখ্যা প্যাটার্ন</h2>
        <details class="jb-think"><summary>🤔 আগে ভাবো: ১০০, ২০০, ৪০০, ৮০০ — পরেরটি কত?</summary><p>১৬০০। প্রতিবার আগের সংখ্যার দ্বিগুণ (× ২)।</p></details>
        <p>প্রতিটি প্যাটার্নের একটি নিয়ম থাকে। পাশাপাশি দুটি সংখ্যার মধ্যে কী বদলাচ্ছে দেখি: যোগ হচ্ছে, বিয়োগ হচ্ছে, গুণ হচ্ছে, নাকি একই অঙ্ক ঘুরে ঘুরে আসছে?</p>
        <div class="jb-pat" data-pat></div>
      </section>`

      + (PLAY ? `<section class="jb-sec jb-story" id="story"><p class="jb-step">গল্প</p><h2>📖 স্টেশনের সংখ্যা-গোয়েন্দা</h2><p class="jb-note">মিতু আর রনির রেলস্টেশন-অভিযান। প্রতিটি পাতা পড়ে প্রশ্নের উত্তর দিলে পরের পাতা খুলবে — গল্পের ভেতরে এই অধ্যায়ের সব পাঠ লুকিয়ে আছে!</p><div data-story></div></section>`
        + `<section class="jb-sec jb-arena" id="games"><p class="jb-step">খেলার মাঠ</p><h2>🎮 খেলতে খেলতে অনুশীলন</h2><div data-arena></div></section>` : "")
      + `<section class="jb-sec jb-mistakes"><h2>যে ভুলগুলো সাবধানে এড়াব</h2><div class="jb-mgrid">${MISTAKES.map(([t, d]) => `<div><h3>⚠️ ${esc(t)}</h3><p>${esc(d)}</p></div>`).join("")}</div></section>`

      + `<section class="jb-sec jb-game" id="s7"><h2>চূড়ান্ত যাচাই: ${bn(FINAL.length)}টি প্রশ্ন</h2><p class="jb-note">সহজ → মাঝারি → চ্যালেঞ্জ। প্রতিটির পর ব্যাখ্যা দেখাবে। ১০টি বা বেশি ঠিক হলে স্টিকার!</p><div data-final></div></section>`

      + `<section class="jb-sec"><h2>আমি পারি ✓</h2><p class="jb-note">নিজে যাচাই করে টিক দাও। অভিভাবক বা শিক্ষক মিলিয়ে দেখতে পারেন।</p><div class="jb-can" data-can>${CAN.map((c, i) => `<label><input type="checkbox" data-can-i="${i}"> ${esc(c)}</label>`).join("")}</div></section>`

      + `<section class="jb-sec jb-home"><h2>অভিভাবক ও শিক্ষকের জন্য: ৫ দিনের পরিকল্পনা</h2>
        <div class="jb-table" role="table">${PLAN.map(([d, a, h]) => `<div role="row"><b role="cell">${d}</b><span role="cell">${esc(a)}</span><span role="cell">🏠 ${esc(h)}</span></div>`).join("")}</div>
        <h3>শ্রেণিকক্ষে পড়ানোর ধাপ (প্রতিটি পাঠে)</h3>
        <ol class="jb-rules"><li><b>সমস্যা আগে:</b> পাঠের ‘আগে ভাবো’ প্রশ্নটি বোর্ডে লিখুন; কিছু বলে দেবেন না।</li><li><b>নিজে চেষ্টা (৫ মিনিট):</b> শিক্ষার্থীরা খাতায় বা জোড়ায় সমাধান করুক; আপনি ঘুরে ঘুরে দেখুন, পিছিয়ে পড়াদের আলাদা করে সাহায্য করুন।</li><li><b>আলোচনা:</b> কয়েকজনকে বোর্ডে ব্যাখ্যা করতে দিন। সাথে সাথে ‘ঠিক/ভুল’ না বলে জিজ্ঞেস করুন — ‘তোমরা কী মনে করো?’, ‘কারো কি অন্য মত আছে?’</li><li><b>সারসংক্ষেপ:</b> খালি স্থানীয় মানের ছক এঁকে মূল কথাটি সবাই মিলে বলুন।</li><li><b>অনুশীলন:</b> এখানকার খেলা ও প্রশ্ন দিয়ে যাচাই; কাঠি বা কাগজের বান্ডিল (১০, ১০০, ১০০০) দিয়ে হাতে-কলমে গোনা আরও ভালো।</li></ol>
        <p>শ্রেণিকক্ষে: বোর্ডে স্থানীয় মানের ঘর এঁকে শিক্ষার্থীদের হাতে অঙ্ক কার্ড দিন; একজন সংখ্যা বলবে, অন্যরা ঠিক ঘরে দাঁড়াবে। ভুল হলে বকা নয় — “আরেকবার ডান দিক থেকে গুনি” বলুন।</p></section>`
      + foot;
    root.innerHTML = html;

    /* MCQ */
    root.addEventListener("click", (e) => {
      const b = e.target.closest(".jb-opt"); if (!b) return;
      const box = b.closest(".jb-mcq"); if (!box || box.dataset.done || box.closest("[data-final]")) return;
      const ok = b.dataset.ok === "true"; tone(ok);
      b.classList.add(ok ? "is-right" : "is-wrong");
      if (ok) { box.dataset.done = "1"; const w = box.querySelector(".jb-why"); if (w) w.hidden = false; }
      else setTimeout(() => b.classList.remove("is-wrong"), 700);
      if (box.dataset.mcq.startsWith("w")) {
        box.dataset.done = "1"; box.dataset.right = ok ? "1" : "0";
        if (!ok) box.querySelector('[data-ok="true"]').classList.add("is-right");
        const all = [...root.querySelectorAll('[data-mcq^="w"]')];
        if (all.every((x) => x.dataset.done)) {
          const r = all.filter((x) => x.dataset.right === "1").length, out = root.querySelector("[data-warm-result]");
          out.hidden = false;
          out.textContent = r === all.length ? `চমৎকার! ${bn(r)}টিই ঠিক। এবার পাঠ ১ শুরু করো।`
            : `${bn(r)} / ${bn(all.length)} ঠিক। পাঠ ১-এর ‘স্থানের সিঁড়ি’ মন দিয়ে দেখো — সেখানে আগের কথাগুলোও আছে।`;
        }
      }
    });

    /* রেলগাড়ি */
    const pvIn = root.querySelector("[data-pv-in]");
    const COLORS = ["#6b7a90", "#ff7aa8", "#17a3a3", "#ef5b3b", "#f6a623", "#2f9e62", "#3fa7e0", "#8f6cf0"];
    function drawPV() {
      const n = Number(toEn(pvIn.value).slice(0, 8)) || 0;
      const s = String(n).padStart(8, " ");
      root.querySelector("[data-pv-train]").innerHTML = s.split("").map((d, i) => {
        const pi = 7 - i;
        return `<span class="jb-car ${d === " " ? "is-empty" : ""}" style="--c:${COLORS[pi]}"><small>${PLACES[pi]}</small><b>${d === " " ? "" : bn(d)}</b></span>`;
      }).join("");
      root.querySelector("[data-pv-words]").textContent = wordsBD(n);
      const digits = String(n).split("").reverse();
      root.querySelector("[data-pv-vals]").innerHTML = digits.map((d, i) => d === "0" ? "" : `<span>${bn(d)} → ${PLACES[i]} → <b>${commaBD(Number(d) * PV[i])}</b></span>`).filter(Boolean).reverse().join("");
      root.querySelector("[data-pv-both]").innerHTML = `<span>দেশীয়: <b>${commaBD(n)}</b> — ${wordsBD(n)}</span><span>আন্তর্জাতিক: <b>${commaIntl(n)}</b> — ${wordsIntl(n)}</span>`;
    }
    pvIn.addEventListener("input", () => { pvIn.value = bn(toEn(pvIn.value).slice(0, 8)); drawPV(); });
    pvIn.value = bn(pvIn.value);
    root.querySelector("[data-pv-rand]").addEventListener("click", () => { pvIn.value = bn(randDigits(rnd(6, 8))); drawPV(); });
    root.querySelector("[data-pv-say]").addEventListener("click", () => {
      const okSay = say(root.querySelector("[data-pv-words]").textContent, "bn-BD");
      const note = root.querySelector("[data-pv-note]");
      note.hidden = okSay; note.textContent = "এই ফোন বা কম্পিউটারে বাংলা কণ্ঠ নেই, তাই শোনা যাচ্ছে না। লেখাটি জোরে পড়ে নাও।";
    });
    drawPV();

    /* তুলনা */
    const cmp = root.querySelector("[data-cmp]");
    let cmpScore = 0, cmpN = 0;
    function newCmp() {
      const len = rnd(5, 7);
      let a = randDigits(len), b;
      const kind = Math.random();
      if (kind < 0.25) b = randDigits(len + (Math.random() < 0.5 ? -1 : 1) || len);
      else if (kind < 0.35) b = a;
      else {
        const s = String(a).split(""); const pos = rnd(0, s.length - 1);
        let nd; do { nd = rnd(pos === 0 ? 1 : 0, 9); } while (String(nd) === s[pos]); s[pos] = String(nd); b = Number(s.join(""));
      }
      const ans = a > b ? ">" : a < b ? "<" : "=";
      let why;
      const sa = String(a), sb = String(b);
      if (sa.length !== sb.length) why = `${bn(sa.length)} অঙ্ক বনাম ${bn(sb.length)} অঙ্ক — বেশি অঙ্কের সংখ্যাটি বড়ো।`;
      else if (a === b) why = "সব স্থানের অঙ্ক এক, তাই সংখ্যা দুটি সমান।";
      else { const i = [...sa].findIndex((c, k) => c !== sb[k]); why = `বাঁ দিক থেকে প্রথম অমিল ${PLACES[sa.length - 1 - i]} স্থানে: ${bn(sa[i])} আর ${bn(sb[i])}।`; }
      cmp.innerHTML = `<p class="jb-cmp-nums"><span>${commaBD(a)}</span><b data-slot>☐</b><span>${commaBD(b)}</span></p>`
        + `<div class="jb-opts jb-sym">${["<", ">", "="].map((s) => `<button type="button" class="jb-opt" data-sym="${s}">${s}</button>`).join("")}</div>`
        + `<p class="jb-why" hidden></p><p class="jb-small">স্কোর: ${bn(cmpScore)} / ${bn(cmpN)}</p>`;
      cmp.querySelectorAll("[data-sym]").forEach((btn) => btn.addEventListener("click", () => {
        if (cmp.dataset.lock) return; cmp.dataset.lock = "1";
        const ok = btn.dataset.sym === ans; tone(ok); cmpN += 1; if (ok) cmpScore += 1;
        btn.classList.add(ok ? "is-right" : "is-wrong"); cmp.querySelector("[data-slot]").textContent = ans;
        const w = cmp.querySelector(".jb-why"); w.hidden = false; w.textContent = (ok ? "✓ ঠিক! " : `সঠিক চিহ্ন ${ans}। `) + why;
        setTimeout(() => { delete cmp.dataset.lock; newCmp(); }, 2600);
      }));
    }
    newCmp();

    /* ক্রমে সাজানো */
    const ord = root.querySelector("[data-order]");
    function newOrder() {
      const base = randDigits(5);
      const set = new Set([base, base + rnd(1, 900), base - rnd(1000, 9000), randDigits(6), randDigits(5)]);
      while (set.size < 5) set.add(randDigits(rnd(5, 6)));
      const nums = shuffle([...set].slice(0, 5)), sorted = [...nums].sort((x, y) => x - y);
      let k = 0;
      ord.innerHTML = `<div class="jb-tiles">${nums.map((n) => `<button type="button" class="jb-tile" data-n="${n}">৳ ${commaBD(n)}</button>`).join("")}</div><p class="jb-line-out" data-line></p><p class="jb-why" hidden></p>`;
      ord.querySelectorAll("[data-n]").forEach((t) => t.addEventListener("click", () => {
        if (t.disabled) return;
        if (Number(t.dataset.n) === sorted[k]) {
          tone(true); t.disabled = true; t.classList.add("is-right"); k += 1;
          ord.querySelector("[data-line]").textContent = sorted.slice(0, k).map(commaBD).join("  <  ");
          if (k === 5) { const w = ord.querySelector(".jb-why"); w.hidden = false; w.innerHTML = 'সব ঠিক! সবচেয়ে কম বিক্রি ' + commaBD(sorted[0]) + ' টাকা, সবচেয়ে বেশি ' + commaBD(sorted[4]) + ' টাকা। <button type="button" class="jr-pill" data-again>নতুন সংখ্যা</button>'; w.querySelector("[data-again]").onclick = newOrder; }
        } else { tone(false); t.classList.add("is-wrong"); setTimeout(() => t.classList.remove("is-wrong"), 600);
          const w = ord.querySelector(".jb-why"); w.hidden = false; w.textContent = "এটি এখনো সবচেয়ে ছোট নয়। বাকিগুলোর অঙ্ক গুনে আবার দেখো।"; }
      }));
    }
    newOrder();

    /* অঙ্ক কার্ড */
    const cardsBox = root.querySelector("[data-cards]");
    function newCards(mode = "big") {
      const ds = new Set([0]); while (ds.size < 6) ds.add(rnd(1, 9));
      const digits = shuffle([...ds]);
      const desc = [...digits].sort((a, b) => b - a), asc = [...digits].sort((a, b) => a - b);
      const nz = asc.findIndex((d) => d > 0); const small = [asc[nz], ...asc.filter((_, i) => i !== nz)];
      const target = (mode === "big" ? desc : small).join("");
      let built = [];
      cardsBox.innerHTML = `<div class="jr-levels jb-mode" role="group" aria-label="কী বানাবে"><button type="button" data-mode="big" aria-pressed="${mode === "big"}">বৃহত্তম বানাও</button><button type="button" data-mode="small" aria-pressed="${mode === "small"}">ক্ষুদ্রতম বানাও</button></div>`
        + `<div class="jb-tiles">${digits.map((d, i) => `<button type="button" class="jb-card" data-d="${d}" data-i="${i}">${bn(d)}</button>`).join("")}</div>`
        + `<div class="jb-slots" data-slots>${digits.map(() => "<span></span>").join("")}</div><p class="jb-why" hidden></p>`
        + `<p><button type="button" class="jr-pill" data-reset>আবার সাজাই</button> <button type="button" class="jr-pill" data-newc>নতুন কার্ড</button></p>`;
      const slots = [...cardsBox.querySelectorAll("[data-slots] span")];
      cardsBox.querySelectorAll("[data-mode]").forEach((m) => (m.onclick = () => newCards(m.dataset.mode)));
      cardsBox.querySelector("[data-reset]").onclick = () => newCardsSame();
      cardsBox.querySelector("[data-newc]").onclick = () => newCards(mode);
      function newCardsSame() { built = []; slots.forEach((s) => { s.textContent = ""; s.className = ""; }); cardsBox.querySelectorAll("[data-d]").forEach((c) => (c.disabled = false)); cardsBox.querySelector(".jb-why").hidden = true; }
      cardsBox.querySelectorAll("[data-d]").forEach((c) => c.addEventListener("click", () => {
        if (c.disabled || built.length >= digits.length) return;
        c.disabled = true; slots[built.length].textContent = bn(c.dataset.d); built.push(c.dataset.d);
        if (built.length === digits.length) {
          const got = built.join(""), ok = got === target, w = cardsBox.querySelector(".jb-why"); tone(ok); w.hidden = false;
          slots.forEach((s) => s.classList.add(ok ? "is-right" : "is-wrong"));
          if (ok) w.textContent = `✓ ঠিক! ${commaBD(Number(target))} — ${mode === "big" ? "বড়ো থেকে ছোট সাজিয়েছ।" : "০ দ্বিতীয় ঘরে বসিয়েছ।"}`;
          else if (got[0] === "0") w.textContent = "০ দিয়ে শুরু করলে সংখ্যাটি ছয় অঙ্কের থাকে না। সবচেয়ে ছোট অশূন্য অঙ্কটি আগে বসাও।";
          else w.textContent = `প্রায় হয়েছে! সঠিক উত্তর ${bn(target)}। ${mode === "big" ? "সবচেয়ে বড়ো অঙ্ক থেকে শুরু করো।" : "ছোট থেকে বড়ো, কিন্তু ০ প্রথমে নয়।"}`;
        }
      }));
    }
    newCards();

    /* প্যাটার্ন */
    const pat = root.querySelector("[data-pat]");
    function newPat() {
      const t = rnd(0, 3); let seq = [], rule;
      if (t === 0) { const k = [5, 25, 50, 100, 250][rnd(0, 4)], s = rnd(1, 20) * 5; seq = [0, 1, 2, 3, 4, 5].map((i) => s + i * k); rule = `আগের সংখ্যা + ${bn(k)}`; }
      if (t === 1) { const k = [4, 9, 50, 100, 1000][rnd(0, 4)], s = k * rnd(8, 15); seq = [0, 1, 2, 3, 4, 5].map((i) => s - i * k); rule = `আগের সংখ্যা − ${bn(k)}`; }
      if (t === 2) { const k = [2, 3, 10][rnd(0, 2)], s = rnd(1, 5); seq = [0, 1, 2, 3, 4, 5].map((i) => s * k ** i); rule = `আগের সংখ্যা × ${bn(k)}`; }
      if (t === 3) { const c = [rnd(1, 9), rnd(1, 9), rnd(1, 9)]; seq = [0, 1, 2, 3, 4, 5].map((i) => c[i % 3]); rule = `${bn(c.join(", "))} — এই তিনটি অঙ্ক ঘুরে ঘুরে আসে`; }
      const ans = seq[5], opts = new Set([ans]);
      [ans + (seq[1] - seq[0]) || ans + 1, ans + 1, ans - 1, seq[4] * 2, seq[4] + 10, ans + 10].forEach((x) => { if (opts.size < 4 && x !== ans && x >= 0) opts.add(x); });
      pat.innerHTML = `<p class="jb-pat-seq">${seq.slice(0, 5).map(bn).join(", ")}, <b>☐</b></p><div class="jb-opts">${shuffle([...opts]).map((o) => `<button type="button" class="jb-opt" data-v="${o}">${bn(o)}</button>`).join("")}</div><p class="jb-why" hidden></p>`;
      pat.querySelectorAll("[data-v]").forEach((b) => b.addEventListener("click", () => {
        if (pat.dataset.lock) return; pat.dataset.lock = "1";
        const ok = Number(b.dataset.v) === ans; tone(ok); b.classList.add(ok ? "is-right" : "is-wrong");
        pat.querySelector("b").textContent = bn(ans);
        const w = pat.querySelector(".jb-why"); w.hidden = false; w.innerHTML = (ok ? "✓ ঠিক! " : `উত্তর ${bn(ans)}। `) + `নিয়ম: ${rule}। <button type="button" class="jr-pill" data-next>পরের প্যাটার্ন</button>`;
        w.querySelector("[data-next]").onclick = () => { delete pat.dataset.lock; newPat(); };
      }));
    }
    newPat();

    /* চূড়ান্ত যাচাই */
    const fin = root.querySelector("[data-final]");
    let fi = 0, fr = 0;
    function showFinal() {
      if (fi >= FINAL.length) {
        const sticker = award(lessonId, fr, FINAL.length, 10);
        fin.innerHTML = `<div class="jb-win"><p class="jb-stars">${"★".repeat(fr >= 11 ? 3 : fr >= 8 ? 2 : 1)}</p><p><b>${bn(fr)} / ${bn(FINAL.length)}</b> সঠিক!</p>`
          + (sticker ? `<p>নতুন স্টিকার: <span class="jb-sticker">${sticker}</span> — স্টিকার খাতায় জমা হলো।</p>` : fr < 10 ? "<p>১০টি ঠিক হলে স্টিকার। ভুলের ব্যাখ্যাগুলো আবার পড়ে চেষ্টা করো!</p>" : "")
          + '<button type="button" class="jr-pill" data-again>আবার দিই</button></div>';
        fin.querySelector("[data-again]").onclick = () => { fi = 0; fr = 0; showFinal(); };
        return;
      }
      const [lvl, q, opts, why] = FINAL[fi];
      fin.innerHTML = `<p class="jb-qn"><span class="jb-lvl jb-lvl-${lvl === "সহজ" ? 1 : lvl === "মাঝারি" ? 2 : 3}">${lvl}</span> প্রশ্ন ${bn(fi + 1)} / ${bn(FINAL.length)}</p>` + mcq(q, opts, "f" + fi, why);
      fin.querySelectorAll(".jb-opt").forEach((b) => b.addEventListener("click", () => {
        if (fin.dataset.lock) return; fin.dataset.lock = "1";
        const ok = b.dataset.ok === "true"; tone(ok); if (ok) fr += 1;
        b.classList.add(ok ? "is-right" : "is-wrong"); if (!ok) fin.querySelector('[data-ok="true"]').classList.add("is-right");
        const w = fin.querySelector(".jb-why"); w.hidden = false;
        w.insertAdjacentHTML("afterend", '<p><button type="button" class="jr-pill" data-nextq>পরের প্রশ্ন →</button></p>');
        fin.querySelector("[data-nextq]").onclick = () => { delete fin.dataset.lock; fi += 1; showFinal(); };
      }));
    }
    showFinal();
    if (PLAY && window.JBX) {
      window.JBX.story(root.querySelector("[data-story]"), { ctx, id: lessonId + "-story", pages: PLAY.story, lang: PLAY.lang || "bn", endHtml: PLAY.storyEnd });
      window.JBX.arena(root.querySelector("[data-arena]"), PLAY.games(ctx, window.JBX));
    }

    /* আমি পারি */
    const canKey = "can:" + lessonId, canState = store.get(canKey, []);
    root.querySelectorAll("[data-can-i]").forEach((c) => {
      c.checked = canState.includes(Number(c.dataset.canI));
      c.addEventListener("change", () => { const s = [...root.querySelectorAll("[data-can-i]")].filter((x) => x.checked).map((x) => Number(x.dataset.canI)); store.set(canKey, s); });
    });
  }

  window.JB_LESSONS["c4-math-1"] = {
    rich: true, render,
    hero: { scene: TRAIN, hello: "চলো, সংখ্যার রেলগাড়িতে চড়ে বড়ো বড়ো সংখ্যা পড়তে, লিখতে, তুলনা করতে আর প্যাটার্ন খুঁজতে শিখি।" },
    _test: { wordsBD, wordsIntl, commaBD, commaIntl },
  };
})();

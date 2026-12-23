// গণিত অনুশীলনীর ধাপে ধাপে সমাধান: ডেটা আসে window.MSOL{শ্রেণি}[অধ্যায়] থেকে (msol{শ্রেণি}-chN.js, দরকারি অধ্যায়টিই লোড হয়)।
(() => {
  const root = document.querySelector("[data-msol]");
  if (!root) return;
  // READY: যে অধ্যায়ের সমাধান তৈরি, তার ফাইলের সংস্করণ (বিল্ড স্ক্রিপ্ট হালনাগাদ করে)
  const CLS = root.dataset.msol || "7";
  const ALL = /*READY*/{"6":{"1":"mKfL3qBIBP","2":"3DTmIsyf0L","3":"0rArRZTtoQ","4":"gW8lxBkA1a","5":"xG_6pI65Aw","6":"6_0iK54oIT","7":"h1aElQQgXw","8":"SpdPmuzU1i"},"7":{"1":"laWM8gZaIL","2":"vQQWjn1ytZ","3":"LiKB4rrFd2","4":"W8aL9zoj8H","5":"0z7N5hrqD7","6":"x8PB53trOV","7":"bUa6QtZocc","8":"f7jAS4NZ5m","9":"riH2ZdE9c-","10":"_XPE4VKsTN","11":"rVeEoVPb2-"}}/*/READY*/;
  const READY = ALL[CLS] || {};
  const KEY = "MSOL" + CLS;
  const CW = { "6": "৬ষ্ঠ", "7": "৭ম" }[CLS] || CLS;
  const want = +new URLSearchParams(location.search).get("ch") || 1;
  const n0 = READY[want] ? want : +Object.keys(READY)[0];
  if (n0 && !(window[KEY] || {})[n0]) {
    const s = document.createElement("script");
    s.src = `msol${CLS}-ch${n0}.js?v=${READY[n0]}`;
    s.onload = render; s.onerror = render;
    document.head.appendChild(s);
  } else render();
  function render() {
  const CHAPTERS = CLS === "6" ? ["স্বাভাবিক সংখ্যা ও ভগ্নাংশ", "অনুপাত ও শতকরা", "পূর্ণসংখ্যা", "বীজগণিতীয় রাশি", "সরল সমীকরণ", "জ্যামিতির মৌলিক ধারণা", "ব্যাবহারিক জ্যামিতি", "তথ্য ও উপাত্ত"] : ["মূলদ ও অমূলদ সংখ্যা", "সমানুপাত ও লাভ-ক্ষতি", "পরিমাপ", "বীজগাণিতিক রাশির গুণ ও ভাগ", "বীজগাণিতিক সূত্রাবলি ও প্রয়োগ", "বীজগাণিতিক ভগ্নাংশ", "সরল সমীকরণ", "সমান্তরাল সরলরেখা", "ত্রিভুজ", "সর্বসমতা ও সদৃশতা", "তথ্য ও উপাত্ত"];
  const DATA = window[KEY] || {};
  const BN = "০১২৩৪৫৬৭৮৯";
  const bn = (n) => String(n).replace(/[0-9]/g, (d) => BN[d]);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  // x² ধরনের লেখা ঠিক রাখি; √ চিহ্নের পরের অংশে ওপরে দাগ দেখাতে span
  const fmt = (s) => esc(String(s).replace(/([A-Za-z][A-Za-z0-9⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ᵐⁿˣʸ]*)/g, "\u0001$1\u0002")).replace(/\u0001/g, '<i class="ms-m">').replace(/\u0002/g, "</i>").replace(/√\(([^)]+)\)/g, '√<span class="ms-rad">$1</span>').replace(/√([০-৯·\/a-z0-9]+)/g, '√<span class="ms-rad">$1</span>').replace(/\[\[(.+?)\/\/(.+?)\]\]/g, '<span class="ms-fr"><span>$1</span><span>$2</span></span>');
  let ch = n0 || 1;
  const C = DATA[ch];

  const divTable = (t) => `<figure class="ms-div" aria-label="ভাগ পদ্ধতির চিত্র"><table><tbody>
    <tr class="ms-div-head"><td></td><td class="ms-div-num">${t.head}</td><td class="ms-div-root">${t.root}</td></tr>
    ${t.rows.map(([d, v, line]) => `<tr${line ? ' class="ms-div-sub"' : ""}><td class="ms-div-d">${d}</td><td class="ms-div-num">${line ? "−" : ""}${v}</td><td></td></tr>`).join("")}
  </tbody></table><figcaption>ভাগ পদ্ধতিতে খাতায় যেভাবে লিখবে</figcaption></figure>`;
  const steps = (arr) => `<ol class="ms-steps">${arr.map((s) => typeof s === "string" ? `<li>${fmt(s)}</li>` : s.div ? `<li class="ms-li-div">${divTable(s.div)}</li>` : "").join("")}</ol>`;
  const solution = (o) => `<details class="ms-sol"><summary>ধাপে ধাপে সমাধান দেখো</summary>${steps(o.steps)}<p class="ms-ans"><span>উত্তর</span> <b>${fmt(o.ans)}</b></p></details>`;
  const opts = (o) => o ? `<ol class="ms-opts">${o.map((x, i) => `<li><b>(${"কখগঘ"[i]})</b> ${fmt(x)}</li>`).join("")}</ol>` : "";

  const question = (q, ex) => `<article class="ms-q" id="q-${ex.id}-${q.n}">
    <header><span class="ms-qno">${q.n}</span><p>${fmt(q.q)}</p></header>${opts(q.opts)}
    ${q.parts ? `<div class="ms-parts">${q.parts.map((p) => `<div class="ms-part"><p class="ms-part-q"><b>(${p.k})</b> ${fmt(p.q)}</p>${solution(p)}</div>`).join("")}</div>` : solution(q)}
  </article>`;

  const shelf = () => `<nav class="ms-shelf" aria-label="অধ্যায়"><ol>${CHAPTERS.map((t, i) => { const n = i + 1, ok = !!READY[n]; return `<li class="${n === ch ? "is-current" : ""}${ok ? "" : " is-soon"}">${ok ? `<a href="?ch=${n}"${n === ch ? ' aria-current="page"' : ""}>` : "<span>"}<b>${bn(n)}</b> ${esc(t)}${ok ? "</a>" : "<small>শীঘ্রই</small></span>"}</li>`; }).join("")}</ol></nav>`;

  if (!C) { root.innerHTML = `<div class="wrap"><h1>সমাধান শীঘ্রই আসছে</h1>${shelf()}</div>`; return; }
  document.title = `${CW} শ্রেণি গণিত অধ্যায় ${bn(ch)}: ${C.title} — অনুশীলনীর সমাধান | প্রশ্নপাঠ`;
  const count = C.exercises.reduce((n, e) => n + e.qs.reduce((m, q) => m + (q.parts ? q.parts.length : 1), 0), 0);
  root.innerHTML = `<div class="wrap">
    <section class="ms-hero">
      <p class="ms-crumb"><a href="index.html#classes">${CW} শ্রেণি</a> / গণিত / অধ্যায় ${bn(ch)}</p>
      <h1>${esc(C.title)}<small>অনুশীলনীর ধাপে ধাপে সমাধান</small></h1>
      <p class="ms-intro">${esc(C.intro)}</p>
      <ul class="ms-facts"><li>📖 পাঠ্যবইয়ের পৃষ্ঠা ${esc(C.pages)}</li><li>✏️ ${bn(count)}টি প্রশ্নের সমাধান</li></ul>
      <p class="ms-how">কীভাবে পড়বে: আগে খাতায় নিজে করো। আটকে গেলে “ধাপে ধাপে সমাধান দেখো” খোলো, প্রতিটি ধাপের কারণ বুঝে আবার নিজে করো।</p>
      <nav class="ms-jump" aria-label="অনুশীলনী">${C.exercises.map((e) => `<a href="#ex-${esc(e.id)}">অনুশীলনী ${esc(e.id)}</a>`).join("")}<a href="notes/c${CLS}-math-${ch}">অধ্যায়ের নোট</a><a href="quiz.html?class=c${CLS}&amp;subject=math&amp;chapter=${encodeURIComponent(C.title)}">কুইজ</a><button type="button" class="ms-print" data-print>🖨️ প্রিন্ট</button></nav>
    </section>
    ${C.exercises.map((e) => `<section class="ms-ex" id="ex-${esc(e.id)}" aria-labelledby="exh-${esc(e.id)}">
      <h2 id="exh-${esc(e.id)}">${esc(e.title)}${e.page ? `<small>পৃষ্ঠা ${esc(e.page)}</small>` : ""}</h2>
      ${e.learn ? `<aside class="ms-learn"><h3>এই অনুশীলনীর অঙ্ক করতে যা জানতে হবে</h3><ul>${e.learn.map((x) => `<li>${fmt(x)}</li>`).join("")}</ul></aside>` : ""}
      ${e.qs.map((q) => question(q, e)).join("")}
    </section>`).join("")}
    <p class="ms-fine">সমাধান, ব্যাখ্যা ও ধাপগুলো প্রশ্নপাঠের নিজস্ব লেখা; প্রতিটি হিসাব প্রোগ্রাম দিয়ে মিলিয়ে দেখা এবং পাঠ্যবইয়ের উত্তরমালার সঙ্গে মেলানো। পাঠ্যবইয়ের স্বত্ব এনসিটিবির। ভুল পেলে <a href="contact.html">আমাদের জানান</a>।</p>
    <h2 class="ms-shelf-h">সব অধ্যায়</h2>${shelf()}
  </div>`;
  root.addEventListener("click", (e) => {
    if (e.target.closest("[data-print]")) { root.querySelectorAll("details").forEach((d) => { d.open = true; }); window.print(); }
  });
  if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
}
})();

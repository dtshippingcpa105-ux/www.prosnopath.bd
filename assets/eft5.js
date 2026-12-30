// ৫ম শ্রেণি English for Today: ইউনিটভিত্তিক পাঠ। প্রতিটি অনুশীলন শেষ করলে লাইব্রেরি কার্ডে একটি সিল পড়ে।
(() => {
  const root = document.querySelector("[data-eft5]");
  const BOOK = window.EFT5_BOOK, UNITS = window.EFT5_UNITS || {};
  if (!root || !BOOK) return;

  const bnDigits = (n) => String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

  // ── উচ্চারণ ──
  const synth = "speechSynthesis" in window ? window.speechSynthesis : null;
  let voices = [];
  const loadVoices = () => { voices = synth ? synth.getVoices() : []; };
  if (synth) { loadVoices(); synth.addEventListener?.("voiceschanged", loadVoices); }
  function say(text, rate = 0.85) {
    if (!synth) return;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const v = voices.find((x) => /en[-_](GB|IN)/i.test(x.lang)) || voices.find((x) => /^en/i.test(x.lang));
    u.lang = v?.lang || "en-GB"; if (v) u.voice = v;
    u.rate = rate;
    synth.speak(u);
  }
  const hear = (text, label = "শোনো") => synth ? `<button class="eft-hear" type="button" data-say="${esc(text)}" aria-label="${label}: ${esc(text)}">🔊</button>` : "";

  // ── শব্দ ──
  let actx;
  function tone(freqs, dur = 0.12) {
    try {
      actx ||= new (window.AudioContext || window.webkitAudioContext)();
      freqs.forEach((f, i) => {
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = "triangle"; o.frequency.value = f;
        const t = actx.currentTime + i * dur;
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.18, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g).connect(actx.destination); o.start(t); o.stop(t + dur + 0.02);
      });
    } catch { /* শব্দ না হলেও চলবে */ }
  }
  const good = () => tone([660, 880]);
  const oops = () => tone([300, 240], 0.15);
  const stampSound = () => tone([520, 660, 880, 1040], 0.09);

  const BIRD = `<svg viewBox="0 0 130 130" aria-hidden="true">
    <path d="M44 74 L24 20 Q30 14 38 22 L56 68 Z" fill="#6f9a35"/>
    <ellipse cx="64" cy="80" rx="31" ry="26" fill="#94c450"/><ellipse cx="72" cy="88" rx="19" ry="15" fill="#f6efd2"/>
    <ellipse cx="56" cy="78" rx="17" ry="12" fill="#7fae40" transform="rotate(-18 56 78)"/>
    <circle cx="82" cy="50" r="21" fill="#94c450"/><path d="M64 40c6-9 18-12 30-6" stroke="#d9622b" stroke-width="7" fill="none" stroke-linecap="round"/>
    <circle cx="88" cy="48" r="7" fill="#fff"/><circle cx="90" cy="48" r="3.6" fill="#24324a"/><circle cx="91.4" cy="46.4" r="1.2" fill="#fff"/>
    <path d="M100 51 L126 55 L100 59 Z" fill="#f0a020"/>
    <rect x="50" y="94" width="30" height="20" rx="3" fill="#1f5a6e" transform="rotate(-8 65 104)"/><path d="M65 95 v18" stroke="#f3e3c3" stroke-width="2" transform="rotate(-8 65 104)"/>
  </svg>`;

  // ── অগ্রগতি ──
  const ALL_STAMPS = [
    ["vocab", "শব্দ", "🔤"], ["blanks", "শূন্যস্থান", "✏️"], ["truefalse", "সত্য/মিথ্যা", "✅"], ["choose", "নিয়মের খেলা", "🧩"], ["order", "বাক্য সাজাও", "🔀"],
    ["intonation", "স্বর ↗↘", "🎵"], ["stress", "জোর", "👏"], ["short", "প্রশ্নোত্তর", "💬"], ["write", "লেখা", "📝"], ["speak", "বলা", "🗣️"]
  ];
  const CLS = BOOK.cls || "৫ম শ্রেণি", UL = BOOK.unitLabel || "ইউনিট";
  const params = new URLSearchParams(location.search);
  const unitNo = Number(params.get("unit")) || 1;
  const U = UNITS[unitNo];
  const STAMPS = U ? ALL_STAMPS.filter(([id]) => id === "vocab" || id === "speak" || (U.practice[id] && (U.practice[id].length || U.practice[id].prompt))) : [];
  const key = `${BOOK.key || "eft5"}:u${unitNo}`;
  const load = () => { try { return JSON.parse(localStorage.getItem(key)) || {}; } catch { return {}; } };
  let progress = load();
  const save = () => { try { localStorage.setItem(key, JSON.stringify(progress)); } catch { /* ব্যক্তিগত মোডে সংরক্ষণ না হলেও চলবে */ } };

  function stamp(id, score, total) {
    const activity = (ALL_STAMPS.find(([k]) => k === id) || [id, id])[1];
    PB.progress?.record({
      source: "english", itemId: (BOOK.key || "eft5") + ":u" + unitNo + ":" + id,
      title: CLS + " ইংরেজি · " + UL + " " + bnDigits(unitNo) + ": " + U.title + " · " + activity, subject: "ইংরেজি",
      classId: "c" + ((BOOK.key || "eft5").match(/\d+/) || ["5"])[0],
      link: (location.pathname.split("/").pop() || "english-five.html") + "?unit=" + unitNo, total, correct: score
    });
    const prev = progress[id];
    const stars = score === total ? 3 : score >= total * 0.6 ? 2 : 1;
    if (!prev || stars > prev) { progress[id] = stars; save(); }
    renderCard(id);
    stampSound();
    cheer(stars === 3 ? "দারুণ! পুরো নম্বর, কার্ডে তিন তারার সিল পড়ল ⭐⭐⭐" : stars === 2 ? "বেশ ভালো! আরেকবার চেষ্টা করলে তিন তারা পাবে।" : "শুরু হলো! আবার খেললে আরও তারা জিততে পারবে।");
  }
  function cheer(text) {
    const b = root.querySelector("[data-cheer]");
    if (!b) return;
    b.textContent = text;
    b.parentElement.classList.remove("is-pop"); void b.offsetWidth; b.parentElement.classList.add("is-pop");
  }
  function renderCard(justStamped) {
    const box = root.querySelector("[data-stamps]");
    if (!box) return;
    let total = 0;
    box.innerHTML = STAMPS.map(([id, label, icon]) => {
      const s = progress[id] || 0; total += s;
      return `<li class="eft-slot${s ? " is-done" : ""}${id === justStamped ? " is-new" : ""}"><a href="#${id}"><span class="eft-slot-icon" aria-hidden="true">${icon}</span><span class="eft-slot-label">${label}</span><span class="eft-slot-stars" aria-label="${bnDigits(s)}টি তারা">${"★".repeat(s)}${"☆".repeat(3 - s)}</span></a></li>`;
    }).join("");
    root.querySelector("[data-total]").textContent = bnDigits(total);
  }

  // ── অংশগুলো ──
  const section = (id, icon, title, sub, inner, cls = "") =>
    `<section class="eft-sec ${cls}" id="${id}" aria-labelledby="${id}-h"><header class="eft-sec-head"><span class="eft-sec-icon" aria-hidden="true">${icon}</span><div><h2 id="${id}-h">${title}</h2>${sub ? `<p>${sub}</p>` : ""}</div></header>${inner}</section>`;

  function shelf() {
    return `<nav class="eft-shelf" aria-label="${UL} তালিকা"><ol>${BOOK.units.map(([n, t]) => {
      const ready = !!UNITS[n];
      return `<li class="${n === unitNo ? "is-current" : ""}${ready ? "" : " is-soon"}">${ready ? `<a href="?unit=${n}"${n === unitNo ? ' aria-current="page"' : ""}>` : "<span>"}<b>${bnDigits(n)}</b><span class="eft-spine-title">${esc(t)}</span>${ready ? "</a>" : '<small>শীঘ্রই</small></span>'}</li>`;
    }).join("")}</ol></nav>`;
  }

  function hero() {
    const unitPage = BOOK.units.find((u) => u[0] === unitNo);
    return `<section class="eft-hero">
      <div class="eft-hero-text">
        <p class="eft-crumb"><a href="index.html#classes">${CLS}</a> / English for Today / ${UL} ${bnDigits(unitNo)}</p>
        <h1><span lang="en">${esc(U.title)}</span><small>${U.emoji} ${esc(U.bn)}</small></h1>
        <ul class="eft-goals">${U.goals.map((g) => `<li>${esc(g)}</li>`).join("")}</ul>
        <div class="eft-book">
          <span>📖 পাঠ্যবইয়ের পৃষ্ঠা ${U.pages}</span>
          <a href="${BOOK.pdf}" target="_blank" rel="noopener">এনসিটিবির বই খুলুন (PDF)</a>
        </div>
        <p class="eft-book-note">আগে বই থেকে পৃষ্ঠা ${U.pages} একবার পড়ে নাও, তারপর এখানে খেলতে খেলতে শেখো।</p>
      </div>
      <aside class="eft-card" aria-label="আমার লাইব্রেরি কার্ড">
        <div class="eft-card-top"><span>লাইব্রেরি কার্ড</span><span class="eft-card-no">${UL} ${bnDigits(unitNo)}</span></div>
        <div class="eft-card-buddy"><div class="eft-bird">${BIRD}</div><p class="eft-bubble"><span data-cheer>প্রতিটি অনুশীলন শেষ করলে কার্ডে একটা সিল পড়বে। চলো শুরু করি!</span></p></div>
        <ol class="eft-stamps" data-stamps></ol>
        <p class="eft-card-total">মোট তারা: <b data-total>০</b> / ${bnDigits(STAMPS.length * 3)}</p>
      </aside>
    </section>`;
  }

  function videoSec() {
    if (!U.video) return "";
    return section("video", "🎬", "ভিডিও পাঠ", `টুনটুনির সাথে পুরো পাঠ এক নজরে (${U.video.length} মিনিট)। ভিডিওতে "এবার তুমি বলো" এলে থেমে জোরে বলো।`,
      `<div class="eft-video"><video controls preload="none" playsinline poster="${U.video.poster}" src="${U.video.src}"></video></div>`);
  }

  function storySec() {
    return section("story", "🦜", "গল্পটা কী নিয়ে?", "সহজ বাংলায় মূলভাব। আসল কথোপকথন বইয়ের পৃষ্ঠায় পড়ো।",
      `<div class="eft-story"><ol class="eft-story-steps">${U.story.map((p) => `<li>${esc(p)}</li>`).join("")}</ol>
      <div class="eft-people">${(U.people || []).map(([e, en, bn, like]) => `<figure><span aria-hidden="true">${e}</span><figcaption><b lang="en">${en}</b> <small>${bn}</small><em>${BOOK.peopleLabel ?? "পছন্দ: "}${esc(like)}</em></figcaption></figure>`).join("")}</div></div>`);
  }

  function sentencesSec() {
    return section("lines", "🔑", "কাজের বাক্যগুলো", "বাক্যে চাপ দিলে বাংলা অর্থ দেখাবে। 🔊 চেপে শোনো, তারপর নিজে বলো।",
      `<ul class="eft-lines">${U.sentences.map(([en, bn, tip]) => `<li><button class="eft-line" type="button" aria-expanded="false"><span lang="en">${esc(en)}</span><span class="eft-line-bn">${esc(bn)}<small>${esc(tip)}</small></span></button>${hear(en)}</li>`).join("")}</ul>
      <div class="eft-phrases"><h3>${esc(U.phrasesTitle || "কথা বলতে কাজে লাগবে")}</h3><ul>${U.phrases.map(([en, bn]) => `<li><span lang="en">${esc(en)}</span> ${hear(en)}<small>${esc(bn)}</small></li>`).join("")}</ul></div>`);
  }

  function vocabSec() {
    return section("vocab", "📚", "শব্দের ঝুড়ি", "কার্ড উল্টে দেখো অর্থ, বাক্য, সমার্থক আর বিপরীত শব্দ। সব কার্ড দেখা হলে মিলিয়ে দেখার খেলা খোলো।",
      `<ul class="eft-words">${U.vocab.map((v, i) => `<li><div class="eft-flip" data-flip="${i}">
        <button class="eft-face eft-front" type="button" aria-label="${esc(v.w)} কার্ড উল্টাও"><span class="eft-emoji" aria-hidden="true">${v.emoji}</span><b lang="en">${esc(v.w)}</b><small lang="en">${esc(v.say)}</small><i>${esc(v.pos)}</i></button>
        <div class="eft-face eft-back"><p class="eft-mean">${esc(v.bn)}</p><p lang="en" class="eft-ex">${esc(v.ex)}</p><p class="eft-exbn">${esc(v.exbn)}</p>
        <dl><div><dt>সমার্থক</dt><dd lang="en">${esc(v.syn)}</dd></div><div><dt>বিপরীত</dt><dd lang="en">${esc(v.ant)}</dd></div></dl>
        <div class="eft-back-actions">${hear(v.w)}${hear(v.ex, "বাক্য শোনো").replace("🔊", "🔊 বাক্য")}<button class="eft-turn" type="button">↩ উল্টাও</button></div></div>
      </div></li>`).join("")}</ul>
      <div class="eft-game" data-game="vocab"><button class="eft-start" type="button" data-start="vocab">🎯 শব্দ মেলাও খেলা শুরু করো</button></div>`);
  }

  function rulesSec() {
    return section("rules", "✏️", "ভাষার মজার নিয়ম", esc(U.rulesIntro || "এই পাঠের ভাষার নিয়মগুলো উদাহরণসহ দেখো, 🔊 চেপে শোনো।"),
      `<div class="eft-rules">${U.rules.map((r) => { const i = r.syll ? 0 : 1; return `<article class="eft-rule"><h3>${esc(r.title)}</h3><p>${esc(r.body)}</p>
        <ul>${r.examples.map(([a, b]) => `<li><span lang="en" class="${i === 0 ? "eft-syll" : ""}">${i === 0 ? a.split("-").map((p) => p === p.toUpperCase() ? `<b>${p}</b>` : p).join("·") : esc(a)}</span>${hear(i === 0 ? b : a.replace(/[↗↘]/g, ""))}<small>${esc(b)}</small></li>`).join("")}</ul></article>`; }).join("")}</div>`);
  }

  function practiceSec() {
    const P = U.practice;
    const g = (id, icon, title, sub) => section(id, icon, title, sub, `<div class="eft-game" data-game="${id}"><button class="eft-start" type="button" data-start="${id}">শুরু করো</button></div>`, "eft-sec-game");
    const meta = {
      blanks: ["✏️", "শূন্যস্থান পূরণ", () => `${bnDigits(P.blanks.length)}টি বাক্য। ঠিক শব্দটা বেছে নাও।`],
      truefalse: ["✅", "সত্য না মিথ্যা?", () => "পাঠটা মনে আছে তো? বলো তো কোনটা ঠিক।"],
      choose: ["🧩", P.chooseTitle || "নিয়মের খেলা", () => P.chooseSub || "এই পাঠের নিয়ম কাজে লাগিয়ে ঠিক উত্তরটা বাছো।"],
      order: ["🔀", "এলোমেলো শব্দে বাক্য", () => "শব্দগুলো ঠিক ক্রমে চাপো, বাক্য তৈরি হবে।"],
      intonation: ["🎵", "স্বর উঠবে না নামবে?", () => "বাক্যটা শোনো, তারপর বলো শেষে গলা ওঠে ↗ নাকি নামে ↘।"],
      stress: ["👏", "জোরটা কোথায়?", () => "শব্দের যে টুকরায় জোর পড়ে, সেটায় চাপ দাও।"],
      short: ["💬", "ছোট প্রশ্নের উত্তর", () => "আগে নিজে উত্তর ভাবো বা লেখো, তারপর মিলিয়ে দেখো।"],
      write: ["📝", "নিজে লেখো", () => esc(P.write.prompt)],
      speak: ["🗣️", "জোরে বলার চ্যালেঞ্জ", () => "বাক্যগুলো জোরে পড়ো। ফোন শুনতে পারলে মিলিয়েও দেবে।"]
    };
    return `<div class="eft-practice">${STAMPS.filter(([id]) => meta[id]).map(([id]) => g(id, meta[id][0], meta[id][1], meta[id][2]())).join("")}</div>`;
  }

  // ── পড়াশোনার গভীর অংশ: লেসনভিত্তিক সমাধান, গ্রামার, মডেল প্রশ্ন (যে ইউনিটে ডেটা আছে শুধু সেখানে) ──
  const isEn = (t) => { const s = String(t); const lat = (s.match(/[A-Za-z]/g) || []).length; const bn = (s.match(/[\u0980-\u09FF]/g) || []).length; return lat > bn; };
  const line = (t) => `<span${isEn(t) ? ' lang="en"' : ""}>${esc(t).replace(/\n/g, "<br>")}</span>`;
  const list = (arr, tag = "ul") => `<${tag}>${arr.map((t) => `<li>${line(t)}</li>`).join("")}</${tag}>`;
  const reveal = (label, inner) => `<details class="eft-ans"><summary>${label}</summary><div class="eft-ans-body">${inner}</div></details>`;

  function lessonsSec() {
    if (!U.lessons) return "";
    return section("lessons", "📖", "লেসন ধরে ধরে: পাঠ, ব্যাখ্যা ও বইয়ের সব অনুশীলনের সমাধান",
      "প্রতিটি লেসন খুলে আগে বাংলায় কী আছে বুঝে নাও, তারপর বইয়ের অনুশীলন নিজে করে সমাধান মিলিয়ে দেখো।",
      `<div class="eft-lessons">${U.lessons.map((l, i) => `<details class="eft-lesson"${i === 0 ? " open" : ""}><summary><b>Lesson ${bnDigits(l.n)}</b> <span lang="en">${esc(l.t)}</span>${l.p ? `<small>পৃষ্ঠা ${l.p}</small>` : ""}</summary>
        <div class="eft-lesson-body"><p class="eft-lesson-about">${esc(l.bn)}</p>
        ${l.learn ? `<div class="eft-learn"><h4>এই লেসনে যা শিখব</h4>${list(l.learn)}</div>` : ""}
        ${(l.acts || []).map((a) => `<article class="eft-act"><h4><span class="eft-act-k" lang="en">${esc(a.k)}</span> ${esc(a.q)}</h4>${a.hint ? `<p class="eft-act-hint">${esc(a.hint)}</p>` : ""}${reveal("✅ সমাধান দেখো", list(a.a, a.ol ? "ol" : "ul") + (a.note ? `<p class="eft-act-note">${esc(a.note)}</p>` : ""))}</article>`).join("")}
        </div></details>`).join("")}</div>`);
  }

  function grammarSec() {
    if (!U.grammar) return "";
    return section("grammar", "🧠", "গ্রামার ধাপে ধাপে", "এই ইউনিটের প্রতিটি গ্রামার বিষয়: কখন বসে, গঠন কী, অনেক উদাহরণ, সাধারণ ভুল, আর শেষে নিজে যাচাই।",
      `<div class="eft-grammar">${U.grammar.map((g, i) => `<details class="eft-gram"${i === 0 ? " open" : ""}><summary>${bnDigits(i + 1)}. ${esc(g.t)}</summary><div class="eft-gram-body">
        <p>${esc(g.use)}</p>${g.form ? `<p class="eft-form" lang="en">${esc(g.form).replace(/\n/g, "<br>")}</p>` : ""}
        ${g.pts ? list(g.pts) : ""}
        ${g.ex ? `<h4>উদাহরণ</h4><ul class="eft-ex-list">${g.ex.map(([en, bn]) => `<li><span lang="en">${esc(en)}</span>${hear(en)}<small>${esc(bn)}</small></li>`).join("")}</ul>` : ""}
        ${g.err ? `<h4>যে ভুলগুলো সবাই করে</h4><ul class="eft-err">${g.err.map(([w, r, why]) => `<li><s lang="en">${esc(w)}</s> <b lang="en">✔ ${esc(r)}</b><small>${esc(why)}</small></li>`).join("")}</ul>` : ""}
        ${g.drill ? `<h4>নিজে যাচাই করো</h4><ol class="eft-drill">${g.drill.map(([q, a]) => `<li>${line(q)}${reveal("উত্তর", line(a))}</li>`).join("")}</ol>` : ""}
      </div></details>`).join("")}</div>`);
  }

  function examSec() {
    const X = U.exam;
    if (!X) return "";
    return section("exam", "📝", "পরীক্ষার প্রস্তুতি: মডেল প্রশ্ন ও সমাধান", esc(X.intro),
      `<div class="eft-exam">${X.parts.map((part) => `<h3 class="eft-exam-part">${esc(part.h)}</h3>${part.items.map((it) => `<article class="eft-q">
        <header><b>${it.no ? bnDigits(it.no) + ". " : ""}<span lang="en">${esc(it.t)}</span></b>${it.m ? `<span class="eft-marks" lang="en">${esc(it.m)}</span>` : ""}</header>
        ${it.note ? `<p class="eft-q-note">${esc(it.note)}</p>` : ""}
        ${it.text ? `<blockquote lang="en">${esc(it.text).replace(/\n/g, "<br>")}</blockquote>` : ""}
        ${it.box ? `<p class="eft-q-box" lang="en">${esc(it.box)}</p>` : ""}
        ${it.qs ? list(it.qs, it.ul ? "ul" : "ol") : ""}
        ${reveal("✅ সমাধান দেখো", list(it.ans, it.ansUl ? "ul" : "ol") + (it.tip ? `<p class="eft-act-note">${esc(it.tip)}</p>` : ""))}
      </article>`).join("")}`).join("")}${BOOK.key === "eft7" ? (() => { const ch = encodeURIComponent(`Unit ${U.no}: ${U.title}`); const q = `class=c7&subject=english&chapter=${ch}`; return `<p class="eft-exam-more">আরও অনুশীলন: <a href="quiz.html?${q}">এই ইউনিটের কুইজ</a> · <a href="question-bank.html?${q}">প্রশ্নব্যাংক</a> · <a href="paper-builder.html?${q}">প্রশ্নপত্র তৈরি</a></p>`; })() : ""}</div>`);
  }


  // ── গভীর পাঠ (৬ষ্ঠ শ্রেণি): থিম, এক নজরে ধারণা, ধাপে ধাপে বাংলা, বাক্য গঠন, বইয়ের সমাধান, বাড়তি অনুশীলন, বাড়তি গল্প ──
  function themeSec() {
    const T = U.theme;
    if (!T) return "";
    return `<section class="eft-theme" aria-label="এই লেসনের থিম: ${esc(T.name)}"><div class="eft-theme-art">${T.svg}</div>
      <div class="eft-theme-text"><p class="eft-theme-kicker">এই লেসনের দৃশ্য</p><h2>${esc(T.name)}</h2><p>${esc(T.line)}</p></div></section>`;
  }

  function conceptSec() {
    const C = U.concept;
    if (!C) return "";
    return section("concept", "💡", "এক নজরে পুরো লেসন", esc(C.intro || "লেসনটা কী শেখায়, কোন অংশে কী আছে আর শেষে কী পারতে হবে।"),
      `<div class="eft-concept">${C.cards.map(([icon, h, body]) => `<article><span aria-hidden="true">${icon}</span><h3>${esc(h)}</h3><p>${line(body)}</p></article>`).join("")}</div>
      ${C.big ? `<p class="eft-bigidea"><b>মূল কথা:</b> ${esc(C.big)}</p>` : ""}`);
  }

  function stepsSec() {
    if (!U.steps) return "";
    return section("steps", "🪜", "ধাপে ধাপে বাংলা ব্যাখ্যা",
      "বইয়ের প্রতিটি অংশ ধরে ধরে বাংলায় বোঝানো হলো। আগে বইয়ের ইংরেজি অংশটা পড়ো, তারপর এখানে মিলিয়ে নাও। চাবি-বাক্যে 🔊 চাপলে উচ্চারণ শুনবে।",
      `<ol class="eft-steps">${U.steps.map((s) => `<li><header><span class="eft-step-k" lang="en">${esc(s.k)}</span><h3>${esc(s.t)}</h3></header>
        ${s.bn.map((p) => `<p>${esc(p)}</p>`).join("")}
        ${s.keys ? `<div class="eft-keys"><h4>চাবি-বাক্য ও অর্থ</h4><ul>${s.keys.map(([en, bn]) => `<li><span lang="en">${esc(en)}</span>${hear(en)}<small>${esc(bn)}</small></li>`).join("")}</ul></div>` : ""}
        ${s.note ? `<p class="eft-step-note">${esc(s.note)}</p>` : ""}</li>`).join("")}</ol>`);
  }

  function makeSec() {
    if (!U.make) return "";
    return section("make", "🧱", "শব্দ দিয়ে বাক্য গঠন", "প্রতিটি শব্দের অর্থ, বাক্যে বসানোর ছাঁচ আর উদাহরণ দেখো। তারপর নিজে একটা বাক্য লিখে নমুনার সাথে মিলাও।",
      `<div class="eft-make">${U.make.map((m) => `<article><header><b lang="en">${esc(m.w)}</b>${hear(m.w)}<span>${esc(m.bn)}</span></header>
        <p class="eft-pattern" lang="en">${esc(m.pat)}</p>
        <ul>${m.ex.map(([en, bn]) => `<li><span lang="en">${esc(en)}</span>${hear(en)}<small>${esc(bn)}</small></li>`).join("")}</ul>
        <p class="eft-make-task">✍️ ${esc(m.task)}</p>${reveal("নমুনা বাক্য", line(m.model))}</article>`).join("")}</div>`);
  }

  const actList = (acts) => acts.map((a) => `<article class="eft-act"><h4><span class="eft-act-k" lang="en">${esc(a.k)}</span> ${esc(a.q)}</h4>${a.hint ? `<p class="eft-act-hint">${esc(a.hint)}</p>` : ""}${a.items ? list(a.items, "ol") : ""}${reveal("✅ সমাধান দেখো", list(a.a, a.ol ? "ol" : "ul") + (a.note ? `<p class="eft-act-note">${esc(a.note)}</p>` : ""))}</article>`).join("");

  function solveSec() {
    if (!U.solve) return "";
    return section("solve", "✅", "বইয়ের অনুশীলনীর সমাধান", "বইয়ের প্রতিটি কাজ বাংলায় বুঝিয়ে উত্তর দেওয়া হলো। আগে নিজে চেষ্টা করো, তারপর সমাধান খুলে মিলিয়ে দেখো।",
      `<div class="eft-solve">${actList(U.solve)}</div>`);
  }

  function moreSec() {
    if (!U.more) return "";
    return section("more", "🏋️", "বাড়তি অনুশীলনী (বইয়ের ধাঁচে)", "বইয়ের প্রশ্নগুলোর মতো করেই নতুন প্রশ্ন। খাতায় লিখে উত্তর মিলিয়ে নাও।",
      `<div class="eft-solve">${actList(U.more)}</div>`);
  }

  function taleSec() {
    const S = U.tale;
    if (!S) return "";
    return section("tale", "📗", "বাড়তি গল্প: " + esc(S.bnTitle), "লেসনের ভাষা আর ধারণা নতুন এক গল্পে। আগে ইংরেজিটা পড়ো, না বুঝলে পাশের বাংলা দেখো।",
      `<article class="eft-tale"><h3 lang="en">${esc(S.title)}</h3>
        <div class="eft-tale-paras">${S.en.map((p, i) => `<div class="eft-tale-row"><p lang="en">${esc(p)} ${hear(p)}</p><details class="eft-tale-bn"><summary>বাংলা</summary><p>${esc(S.bn[i])}</p></details></div>`).join("")}</div>
        ${S.words ? `<p class="eft-tale-words"><b>গল্পের শব্দ:</b> ${S.words.map(([w, b]) => `<span><i lang="en">${esc(w)}</i> = ${esc(b)}</span>`).join("")}</p>` : ""}
        <h4>গল্প থেকে প্রশ্ন</h4><ol class="eft-drill">${S.qs.map(([q, a]) => `<li>${line(q)}${reveal("উত্তর", line(a))}</li>`).join("")}</ol>
        ${S.link ? `<p class="eft-tale-link">🔗 ${esc(S.link)}</p>` : ""}</article>`);
  }

  function tipSec() {
    return `<aside class="eft-tip"><h2>অভিভাবক ও শিক্ষকদের জন্য</h2><p>${esc(U.tip)}</p><p class="eft-fine">পাঠ্যবইয়ের স্বত্ব এনসিটিবির। এখানে মূল পাঠ পুনর্মুদ্রণ করা হয়নি; বইয়ের পাশে অনুশীলনের জন্য সহায়িকা দেওয়া হয়েছে।</p></aside>`;
  }

  // ── খেলাগুলো ──
  function runner(box, items, renderQ, id) {
    let i = 0, score = 0;
    const next = () => {
      if (i >= items.length) {
        box.innerHTML = `<div class="eft-done"><p>${bnDigits(items.length)}টির মধ্যে <b>${bnDigits(score)}</b>টি প্রথমবারেই ঠিক!</p><button class="eft-start" type="button" data-start="${id}">আবার খেলো</button></div>`;
        stamp(id, score, items.length);
        return;
      }
      const it = items[i];
      box.innerHTML = `<div class="eft-q"><p class="eft-count">${bnDigits(i + 1)} / ${bnDigits(items.length)}</p><div data-q></div><p class="eft-fb" role="status" aria-live="polite"></p></div>`;
      let first = true;
      renderQ(box.querySelector("[data-q]"), it, (ok, msg) => {
        const fb = box.querySelector(".eft-fb");
        if (ok) { if (first) score++; good(); fb.className = "eft-fb is-ok"; fb.textContent = msg || "ঠিক হয়েছে!"; box.querySelectorAll("[data-choice]").forEach((b) => (b.disabled = true)); setTimeout(() => { i++; next(); }, 1300); }
        else { first = false; oops(); fb.className = "eft-fb is-no"; fb.textContent = msg || "আরেকবার চেষ্টা করো।"; }
      });
    };
    next();
  }
  const choices = (opts, cls = "") => `<div class="eft-choices ${cls}">${opts.map((o) => `<button type="button" data-choice="${esc(o)}">${o}</button>`).join("")}</div>`;
  function bindChoices(el, check) {
    el.addEventListener("click", (e) => {
      const b = e.target.closest("[data-choice]"); if (!b || b.disabled) return;
      const res = check(b.dataset.choice);
      b.classList.add(res.ok ? "is-right" : "is-wrong"); if (!res.ok) b.disabled = true;
      res.report(res.ok, res.msg);
    });
  }

  const GAMES = {
    vocab(box) {
      const items = shuffle(U.vocab).slice(0, 8).map((v) => ({ v, opts: shuffle([v.bn, ...shuffle(U.vocab.filter((x) => x !== v)).slice(0, 2).map((x) => x.bn)]) }));
      runner(box, items, (q, it, report) => {
        q.innerHTML = `<p class="eft-prompt"><b lang="en">${esc(it.v.w)}</b> ${hear(it.v.w)} শব্দের অর্থ কী?</p>${choices(it.opts.map(esc), "is-bn")}`;
        bindChoices(q, (c) => ({ ok: c === esc(it.v.bn), report, msg: c === esc(it.v.bn) ? `ঠিক! ${it.v.w} = ${it.v.bn}` : "উঁহু, আরেকটা দেখো।" }));
        say(it.v.w);
      }, "vocab");
    },
    blanks(box) {
      runner(box, shuffle(U.practice.blanks), (q, [s, ans, opts], report) => {
        q.innerHTML = `<p class="eft-prompt" lang="en">${esc(s).replace("___", '<span class="eft-gap">_____</span>')}</p>${choices(shuffle(opts).map(esc))}`;
        bindChoices(q, (c) => {
          const ok = c === ans;
          if (ok) { q.querySelector(".eft-gap").textContent = ans; q.querySelector(".eft-gap").classList.add("is-filled"); say(s.replace("___", ans)); }
          return { ok, report };
        });
      }, "blanks");
    },
    truefalse(box) {
      runner(box, shuffle(U.practice.truefalse), (q, [s, val, why], report) => {
        q.innerHTML = `<p class="eft-prompt" lang="en">${esc(s)} ${hear(s)}</p>${choices(["True ✔", "False ✘"], "is-tf")}`;
        bindChoices(q, (c) => { const ok = (c.startsWith("True")) === val; return { ok, report, msg: ok ? `ঠিক! ${why}` : "আরেকবার ভাবো, গল্পটা মনে করো।" }; });
      }, "truefalse");
    },
    intonation(box) {
      runner(box, shuffle(U.practice.intonation), (q, [s, dir], report) => {
        q.innerHTML = `<p class="eft-prompt" lang="en">${esc(s)} ${hear(s)}</p>${choices(["↗ উঠবে", "↘ নামবে"], "is-tf")}`;
        bindChoices(q, (c) => { const ok = c.includes(dir === "up" ? "উঠবে" : "নামবে"); return { ok, report, msg: ok ? (dir === "up" ? "ঠিক! হ্যাঁ/না প্রশ্ন বা সম্ভাষণে গলা ওঠে ↗" : "ঠিক! সাধারণ বাক্য আর Wh- প্রশ্নে গলা নামে ↘") : "আবার শোনো, শেষে গলাটা কোন দিকে যায়?" }; });
        say(s);
      }, "intonation");
    },
    stress(box) {
      runner(box, shuffle(U.practice.stress), (q, [w, parts, k], report) => {
        q.innerHTML = `<p class="eft-prompt"><b lang="en">${esc(w)}</b> ${hear(w)} শব্দের কোন টুকরায় জোর?</p><div class="eft-choices is-syll">${parts.map((p, i) => `<button type="button" data-choice="${i}" lang="en">${p.toLowerCase()}</button>`).join("")}</div>`;
        bindChoices(q, (c) => { const ok = Number(c) === k; return { ok, report, msg: ok ? `ঠিক! ${parts.map((p, i) => (i === k ? p.toUpperCase() : p.toLowerCase())).join("-")} 👏` : "আবার বলে দেখো, কোথায় গলা একটু জোরে হয়?" }; });
      }, "stress");
    },
    choose(box) {
      runner(box, shuffle(U.practice.choose), (q, [p, ans, opts, why], report) => {
        q.innerHTML = `<p class="eft-prompt">${esc(p).replace("___", '<span class="eft-gap">_____</span>')}</p>${choices(shuffle(opts).map(esc))}`;
        bindChoices(q, (c) => {
          const ok = c === esc(ans);
          const gap = q.querySelector(".eft-gap");
          if (ok && gap) { gap.textContent = ans; gap.classList.add("is-filled"); }
          return { ok, report, msg: ok ? (why ? `ঠিক! ${why}` : "ঠিক হয়েছে!") : "উঁহু, নিয়মটা আরেকবার মনে করো।" };
        });
      }, "choose");
    },
    order(box) {
      runner(box, shuffle(U.practice.order), (q, sentence, report) => {
        const words = sentence.replace(/[.?!]$/, "").split(" ");
        const end = sentence.match(/[.?!]$/)?.[0] || ".";
        let pos = 0, bad = false;
        q.innerHTML = `<p class="eft-built" lang="en" aria-live="polite"><span class="eft-ph">শব্দে চাপ দিয়ে বাক্য বানাও…</span></p><div class="eft-choices is-order">${shuffle(words.map((w, i) => [w, i])).map(([w, i]) => `<button type="button" lang="en" data-w="${esc(w)}">${esc(w)}</button>`).join("")}</div>`;
        const built = q.querySelector(".eft-built");
        q.addEventListener("click", (e) => {
          const b = e.target.closest("[data-w]"); if (!b || b.disabled) return;
          if (b.dataset.w === words[pos]) {
            if (pos === 0) built.innerHTML = "";
            built.insertAdjacentHTML("beforeend", `<span>${esc(words[pos])}</span> `); b.disabled = true; b.classList.add("is-right"); pos++;
            if (pos === words.length) { built.insertAdjacentText("beforeend", end); say(sentence); report(true, bad ? "হয়ে গেছে! পরের বার এক চাপেই পারবে।" : "চমৎকার! একদম ঠিক বাক্য।"); }
          } else { bad = true; b.classList.add("is-wrong"); setTimeout(() => b.classList.remove("is-wrong"), 400); report(false, "এই শব্দটা এখন নয়, আরেকটা দেখো।"); }
        });
      }, "order");
    },
    short(box) {
      const items = U.practice.short;
      let shown = new Set();
      box.innerHTML = `<ol class="eft-qa">${items.map(([q, a, bn], i) => `<li><p lang="en"><b>${esc(q)}</b> ${hear(q)}</p><label class="eft-sr" for="qa${i}">তোমার উত্তর</label><input id="qa${i}" lang="en" autocomplete="off" placeholder="Write your answer…"><button type="button" class="eft-reveal" data-reveal="${i}">উত্তর মিলিয়ে দেখো</button><p class="eft-ans" hidden><span lang="en">${esc(a)}</span> ${hear(a)}<small>${esc(bn)}</small></p></li>`).join("")}</ol><p class="eft-fb" role="status" aria-live="polite"></p>`;
      box.addEventListener("click", function onReveal(e) {
        const b = e.target.closest("[data-reveal]"); if (!b) return;
        const li = b.closest("li"); li.querySelector(".eft-ans").hidden = false; b.disabled = true;
        shown.add(b.dataset.reveal);
        if (shown.size === items.length) { box.removeEventListener("click", onReveal); stamp("short", items.length, items.length); }
      });
    },
    write(box) {
      const W = U.practice.write;
      box.innerHTML = `<label class="eft-sr" for="eftWrite">তোমার লেখা</label><textarea id="eftWrite" lang="en" rows="4" placeholder="${esc(W.help)}"></textarea>
        <p class="eft-hint">${esc(W.help)}</p><button class="eft-start" type="button" data-check-write>লেখা শেষ, দেখাও</button>
        <div class="eft-model" hidden><h3>একটি নমুনা</h3><ol>${W.model.map((m) => `<li lang="en">${esc(m)} ${hear(m)}</li>`).join("")}</ol><p>প্রতিটি বাক্য বড় হাতের অক্ষরে শুরু আর দাঁড়ি (.) দিয়ে শেষ হয়েছে কিনা দেখে নাও।</p></div>`;
      box.querySelector("[data-check-write]").addEventListener("click", () => {
        const text = box.querySelector("textarea").value.trim();
        const sentences = text.split(/[.!?]+/).map((s) => s.trim()).filter((s) => s.split(/\s+/).length >= 3);
        box.querySelector(".eft-model").hidden = false;
        if (sentences.length >= 3) stamp("write", 3, 3);
        else cheer(sentences.length ? `তুমি ${bnDigits(sentences.length)}টি বাক্য লিখেছ। আরেকটু লিখে ৩টি করো, তারপর আবার চাপো।` : "আগে অন্তত তিনটি ছোট বাক্য লেখো, তারপর চাপো।");
      });
    },
    speak(box) {
      const lines = U.sentences.map((s) => s[0]).slice(0, 5);
      const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
      let done = new Set();
      const norm = (s) => s.toLowerCase().replace(/[^a-z ]/g, "").replace(/\s+/g, " ").trim();
      box.innerHTML = `<ol class="eft-speak">${lines.map((l, i) => `<li><p lang="en">${esc(l)}</p>${hear(l)}${Rec ? `<button type="button" class="eft-mic" data-mic="${i}">🎤 বলো</button>` : `<button type="button" class="eft-mic" data-said="${i}">✔ বলেছি</button>`}<span class="eft-said" aria-live="polite"></span></li>`).join("")}</ol>${Rec ? "" : '<p class="eft-hint">এই ব্রাউজারে কথা শোনার সুবিধা নেই। জোরে বলে "বলেছি" চাপো।</p>'}`;
      const mark = (i, li, msg) => { done.add(i); li.classList.add("is-done"); li.querySelector(".eft-said").textContent = msg; if (done.size === lines.length) stamp("speak", lines.length, lines.length); };
      box.addEventListener("click", (e) => {
        const s = e.target.closest("[data-said]");
        if (s) { mark(s.dataset.said, s.closest("li"), "শাবাশ! 👏"); return; }
        const m = e.target.closest("[data-mic]"); if (!m) return;
        const li = m.closest("li"), out = li.querySelector(".eft-said"), target = norm(lines[m.dataset.mic]);
        const r = new Rec(); r.lang = "en-GB"; r.interimResults = false; r.maxAlternatives = 3;
        out.textContent = "শুনছি… এখন বলো"; m.disabled = true;
        r.onresult = (ev) => {
          const heard = [...ev.results[0]].map((x) => norm(x.transcript));
          const words = target.split(" ");
          const best = Math.max(...heard.map((h) => words.filter((w) => h.split(" ").includes(w)).length / words.length));
          if (best >= 0.7) mark(m.dataset.mic, li, "চমৎকার উচ্চারণ! ⭐");
          else out.textContent = `শুনলাম: “${heard[0] || "…"}”। আরেকবার ধীরে বলো।`;
        };
        r.onerror = () => { out.textContent = "মাইক চালু করা যায়নি। জোরে বলে আবার চাপো।"; m.outerHTML = `<button type="button" class="eft-mic" data-said="${m.dataset.mic}">✔ বলেছি</button>`; };
        r.onend = () => { m.disabled = false; };
        try { r.start(); } catch { out.textContent = "আবার চাপো।"; m.disabled = false; }
      });
    }
  };

  // ── পৃষ্ঠা গঠন ──
  if (!U) {
    root.innerHTML = `<div class="wrap eft-empty"><h1>এই ${UL}টি শীঘ্রই আসছে</h1><p>আপাতত <a href="?unit=1">${UL} ১: ${esc(BOOK.units[0][1])}</a> দেখে নাও।</p></div>${shelf()}`;
    return;
  }
  document.title = `${CLS} ইংরেজি ${UL} ${bnDigits(unitNo)}: ${U.title} | প্রশ্নপাঠ`;
  root.innerHTML = `<div class="wrap">${hero()}
    <nav class="eft-jump" aria-label="এই পাতায়">${U.video ? '<a href="#video">ভিডিও</a>' : ""}${U.concept ? '<a href="#concept">এক নজরে</a>' : ""}<a href="#story">মূলভাব</a>${U.steps ? '<a href="#steps">ধাপে ধাপে বাংলা</a>' : ""}<a href="#lines">বাক্য</a><a href="#vocab">শব্দ</a><a href="#rules">নিয়ম</a>${U.lessons ? '<a href="#lessons">লেসন ও সমাধান</a>' : ""}${U.make ? '<a href="#make">বাক্য গঠন</a>' : ""}${U.grammar ? '<a href="#grammar">গ্রামার</a>' : ""}${U.solve ? '<a href="#solve">বইয়ের সমাধান</a>' : ""}${U.more ? '<a href="#more">বাড়তি অনুশীলনী</a>' : ""}${U.tale ? '<a href="#tale">বাড়তি গল্প</a>' : ""}<a href="#blanks">অনুশীলন</a>${U.exam ? '<a href="#exam">মডেল প্রশ্ন</a>' : ""}<a href="kothapakhi.html?unit=${U.no}" class="eft-speak">🎤 Speak with KothaPakhi</a></nav>
    ${themeSec()}${videoSec()}${conceptSec()}${storySec()}${stepsSec()}${lessonsSec()}${sentencesSec()}${vocabSec()}${makeSec()}${rulesSec()}${grammarSec()}${solveSec()}${moreSec()}${taleSec()}${practiceSec()}${examSec()}${tipSec()}
    <h2 class="eft-shelf-h">বইয়ের সব ${UL}</h2>${shelf()}</div>`;
  if (U.theme?.pal) { const pg = root.closest(".eft-page") || root; for (const [k, v] of Object.entries(U.theme.pal)) pg.style.setProperty("--" + k, v); pg.classList.add("eft-themed"); }
  renderCard();

  root.addEventListener("click", (e) => {
    const sayBtn = e.target.closest("[data-say]");
    if (sayBtn) { say(sayBtn.dataset.say); return; }
    const line = e.target.closest(".eft-line");
    if (line) { const open = line.getAttribute("aria-expanded") === "true"; line.setAttribute("aria-expanded", String(!open)); return; }
    const front = e.target.closest(".eft-front");
    if (front) { front.closest(".eft-flip").classList.add("is-flipped"); front.closest(".eft-flip").querySelector(".eft-turn").focus(); return; }
    const turn = e.target.closest(".eft-turn");
    if (turn) { const f = turn.closest(".eft-flip"); f.classList.remove("is-flipped"); f.querySelector(".eft-front").focus(); return; }
    const start = e.target.closest("[data-start]");
    if (start) { const id = start.dataset.start; const box = root.querySelector(`[data-game="${id}"]`); box.replaceWith(box.cloneNode(false)); GAMES[id](root.querySelector(`[data-game="${id}"]`)); }
  });
})();

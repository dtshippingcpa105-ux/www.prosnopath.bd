// পরীক্ষার প্রস্তুতি গাইড: অধ্যায়ভিত্তিক আত্মমূল্যায়ন, দুর্বল অধ্যায়ের তালিকা, বিষয়ভিত্তিক কৌশল ও চেকলিস্ট।
(() => {
  const root = document.querySelector("[data-exam-prep]");
  if (!root || typeof PB === "undefined") return;
  const esc = (s) => PB.escape(s), bn = (n) => PB.bn(n);
  const KEY = "proshnopath-exam-prep-v1";
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) ?? {}; } catch { return {}; } };
  const write = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* উপেক্ষা */ } };
  const state = read();
  state.ratings ??= {}; state.checks ??= {};
  const params = PB.params();
  const entries = PB.entries();
  const classes = CLASSES.filter((c) => entries.some((e) => e.classId === c.id));
  let classId = classes.some((c) => c.id === params.get("class")) ? params.get("class") : state.classId ?? classes[0]?.id;
  let subjectId = params.get("subject") ?? state.subjectId;

  const RATES = [["ready", "পারি", "✅"], ["partly", "কিছুটা", "🟡"], ["weak", "পারি না", "🔴"]];

  const TIPS = {
    bangla: ["গদ্য-পদ্যের লেখক পরিচিতি, মূলভাব ও কঠিন শব্দের অর্থ আলাদা খাতায় লিখে রাখো।", "সৃজনশীলে উদ্দীপকের সাথে পাঠের মিল-অমিল স্পষ্ট করে দেখাও।", "ব্যাকরণে নিয়ম মুখস্থের চেয়ে উদাহরণ দিয়ে অনুশীলন বেশি করো।", "লেখার অংশে কাঠামো মেনে লেখো: পত্র, আবেদন, রচনা, ভাব-সম্প্রসারণ।"],
    bangla1: ["লেখক পরিচিতি, মূলভাব আর গুরুত্বপূর্ণ পঙ্‌ক্তির ব্যাখ্যা নিজের ভাষায় লিখে অনুশীলন করো।", "সৃজনশীলের গ ও ঘ অংশে উদ্দীপক ও পাঠ—দুটোরই উল্লেখ করো।", "বিগত বছরের প্রশ্নের ধরন দেখে সময় ধরে লিখে দেখো।"],
    english: ["Seen passage-এর শব্দার্থ আর প্রশ্নোত্তর নিজে লেখো, মুখস্থ নয়।", "Grammar: প্রতিটি নিয়মের ৫টি করে উদাহরণ বানাও।", "Writing-এ ফরম্যাট আগে, তারপর বিষয়: letter, application, paragraph।", "প্রতিদিন ১০টি নতুন শব্দ উদাহরণ বাক্যসহ।"],
    english1: ["Unseen passage আগে প্রশ্ন পড়ে তারপর passage পড়ো—সময় বাঁচবে।", "Writing অংশে নির্দিষ্ট শব্দসীমা মানো।", "প্রতিদিন একটা করে paragraph বা email লেখার অভ্যাস করো।"],
    math: ["প্রতিটি অধ্যায়ের সূত্র এক পাতায় লিখে দেওয়ালে লাগাও।", "পড়ে নয়, খাতায় অঙ্ক করে প্রস্তুতি নাও; ভুলগুলো আলাদা ‘ভুলের খাতায়’ লেখো।", "উত্তর মিলিয়ে দেখার অভ্যাস করো (প্রতিস্থাপন বা আনুমানিক হিসাব)।", "জ্যামিতিতে চিত্র পরিষ্কার আর চিহ্নিত করে আঁকো।"],
    science: ["চিত্রসহ প্রশ্ন (উদ্ভিদ, প্রাণী, যন্ত্র) আঁকা অনুশীলন করো।", "সংজ্ঞা আর ‘কেন হয়’ ধরনের ব্যাখ্যা নিজের ভাষায় বলতে পারো কি না যাচাই করো।", "রাসায়নিক সংকেত ও এককের তালিকা আলাদা করে রাখো।"],
    physics: ["সূত্র, একক আর মাত্রা একসাথে শেখো।", "গাণিতিক সমস্যায় ধাপগুলো লিখে নম্বর নিশ্চিত করো।", "চিত্র ও লেখচিত্র পরিষ্কার করে আঁকো।"],
    chemistry: ["পর্যায় সারণির প্রথম ২০টি মৌল আর যোজনী মুখস্থ রাখো।", "বিক্রিয়া সমতা করার অনুশীলন প্রতিদিন।", "ব্যবহারিক পরীক্ষার পদ্ধতি ধাপে ধাপে লিখতে পারো কি না দেখো।"],
    biology: ["চিত্র আঁকা ও চিহ্নিত করা সবচেয়ে বেশি নম্বর আনে।", "পার্থক্য লেখার প্রশ্ন ছক আকারে লেখো।", "বৈজ্ঞানিক নাম শুদ্ধ বানানে লেখো।"],
    bgs: ["সাল, ঘটনা আর ব্যক্তির নাম একটা টাইমলাইনে সাজাও।", "মানচিত্রের প্রশ্নের জন্য বাংলাদেশের বিভাগ, নদী ও সীমানা চিনে রাখো।", "সৃজনশীলে উদ্দীপকের ঘটনা পাঠের কোন অংশের সাথে মেলে তা প্রথম লাইনেই বলো।"],
    religion: ["আয়াত/বাণীর অর্থ ও শিক্ষা নিজের ভাষায় লেখো।", "পরিভাষাগুলোর সংজ্ঞা আলাদা তালিকায় রাখো।", "জীবনের সাথে মিলিয়ে উদাহরণ দাও।"],
    ict: ["সংজ্ঞা আর ব্যবহার একসাথে শেখো (যেমন ইন্টারনেট কী, কোথায় ব্যবহার হয়)।", "নিরাপদ ব্যবহারের নিয়মগুলো তালিকা করে মনে রাখো।", "চিত্র বা ধাপভিত্তিক প্রশ্ন (যেমন ফাইল সংরক্ষণ) ধাপে ধাপে লেখো।"],
    agriculture: ["ফসলের নাম, মৌসুম আর চাষপদ্ধতি একটা ছকে সাজাও।", "নিজের এলাকার উদাহরণ দিলে উত্তর জোরালো হয়।"]
  };

  const STRATEGY = [
    ["📅 পরীক্ষার ৭ দিন আগে", ["প্রতিটি বিষয়ের সব অধ্যায়ে নিচের তালিকায় ‘পারি/কিছুটা/পারি না’ চিহ্ন দাও।", "‘পারি না’ অধ্যায়গুলো আগে, তারপর ‘কিছুটা’—এই ক্রমে পড়ো।", "প্রতিদিন একটা অধ্যায় শেষে দ্রুত কুইজ দিয়ে যাচাই করো।", "পড়ার পরিকল্পনা পাতায় তারিখ দিয়ে দিনভিত্তিক রুটিন বানিয়ে নাও।"]],
    ["🌙 পরীক্ষার আগের রাত", ["নতুন অধ্যায় শুরু কোরো না; শুধু সূত্র, সংজ্ঞা আর নিজের নোটে চোখ বুলাও।", "প্রবেশপত্র, রেজিস্ট্রেশন কার্ড, কলম, পেনসিল, স্কেল, ক্যালকুলেটর (অনুমোদিত হলে) ব্যাগে গুছিয়ে রাখো।", "কমপক্ষে ৭–৮ ঘণ্টা ঘুমাও।"]],
    ["📝 পরীক্ষার হলে", ["প্রথম ৫ মিনিট পুরো প্রশ্নপত্র পড়ো; সহজগুলো আগে দাগাও।", "প্রতি নম্বরে কত মিনিট খরচ করবে আগে হিসাব করে নাও।", "MCQ-তে নিশ্চিত না হলে ভুল বিকল্প বাদ দিয়ে দিয়ে উত্তর খোঁজো।", "সৃজনশীলে ক→খ→গ→ঘ ধাপে নম্বর বাড়ে; ঘ অংশে নিজের মত ও যুক্তি দাও।", "শেষ ১০ মিনিট রোল নম্বর, প্রশ্ন নম্বর আর বানান মিলিয়ে নাও।"]],
    ["💚 মন ও শরীর", ["পড়ার মাঝে প্রতি ৪৫–৫০ মিনিটে ছোট বিরতি নাও।", "ঠিকমতো খাও, পানি পান করো; রাত জেগে পড়া এড়িয়ে চলো।", "অন্যের প্রস্তুতির সাথে নিজেকে তুলনা কোরো না; নিজের তালিকা ধরে এগোও।"]]
  ];
  const CHECKLIST = ["প্রবেশপত্র / আইডি কার্ড", "দুটি কলম আর একটি পেনসিল", "স্কেল, ইরেজার, শার্পনার", "ক্যালকুলেটর (অনুমোদিত হলে)", "পানির বোতল", "ঘড়ি (স্মার্টওয়াচ নয়)", "পরীক্ষাকেন্দ্রের পথ ও সময় জানা"];

  function save() { state.classId = classId; state.subjectId = subjectId; write(state); }

  function subjectsFor(cid) {
    const ids = [...new Set(entries.filter((e) => e.classId === cid).map((e) => e.subjectId))];
    return (SUBJECTS_BY_CLASS[cid] || ids).filter((id) => ids.includes(id));
  }

  function chapterCard(e) {
    const k = classId + "|" + subjectId + "|" + e.chapter;
    const r = state.ratings[k];
    const q = (e.mcq?.length || 0) + (e.short?.length || 0);
    return '<li class="ep-chapter" data-rate-state="' + (r || "none") + '"><div class="ep-ch-name"><b>' + esc(e.chapter) + '</b><small>' + bn(q) + 'টি প্রশ্ন</small></div>'
      + '<div class="ep-rate" role="group" aria-label="' + esc(e.chapter) + ': প্রস্তুতি">' + RATES.map(([id, label, icon]) =>
        '<button type="button" data-rate="' + id + '" data-key="' + esc(k) + '" aria-pressed="' + (r === id) + '"><span aria-hidden="true">' + icon + '</span> ' + label + '</button>').join("") + '</div>'
      + '<div class="ep-links">'
      + (e.mcq?.length ? '<a href="' + esc(PB.href("quiz.html", { class: classId, subject: subjectId, chapter: e.chapter })) + '">কুইজ</a>' : '')
      + (e.noteId ? '<a href="' + esc(PB.href("notes.html", { note: e.noteId })) + '">নোট</a>' : '')
      + '<a href="' + esc(PB.href("paper-builder.html", { class: classId, subject: subjectId, chapter: e.chapter })) + '">প্রশ্নপত্র</a></div></li>';
  }

  function render(focusSel) {
    const subs = subjectsFor(classId);
    if (!subs.includes(subjectId)) subjectId = subs[0];
    save();
    const chapters = entries.filter((e) => e.classId === classId && e.subjectId === subjectId);
    const keys = chapters.map((e) => classId + "|" + subjectId + "|" + e.chapter);
    const counts = Object.fromEntries(RATES.map(([id]) => [id, keys.filter((k) => state.ratings[k] === id).length]));
    const rated = counts.ready + counts.partly + counts.weak;
    const score = chapters.length ? Math.round((counts.ready + counts.partly * .5) / chapters.length * 100) : 0;
    const weak = chapters.filter((e) => state.ratings[classId + "|" + subjectId + "|" + e.chapter] === "weak");
    const partly = chapters.filter((e) => state.ratings[classId + "|" + subjectId + "|" + e.chapter] === "partly");
    const tips = TIPS[subjectId] || [];
    root.innerHTML =
      '<section class="ep-panel"><h2>১. শ্রেণি ও বিষয় বেছে নাও</h2><div class="ep-pick">'
      + '<label>শ্রেণি<select id="epClass">' + classes.map((c) => '<option value="' + c.id + '"' + (c.id === classId ? " selected" : "") + '>' + esc(c.name) + '</option>').join("") + '</select></label>'
      + '<label>বিষয়<select id="epSubject">' + subs.map((s) => '<option value="' + s + '"' + (s === subjectId ? " selected" : "") + '>' + esc(SUBJECTS[s].name) + '</option>').join("") + '</select></label></div></section>'
      + '<section class="ep-panel"><h2>২. প্রতিটি অধ্যায়ে নিজের প্রস্তুতি চিহ্নিত করো</h2>'
      + '<div class="ep-meter" role="img" aria-label="প্রস্তুতি ' + bn(score) + ' শতাংশ"><div class="ep-bar"><span style="width:' + score + '%"></span></div><p><b>' + bn(score) + '%</b> প্রস্তুত · '
      + bn(rated) + '/' + bn(chapters.length) + ' অধ্যায়ে চিহ্ন দেওয়া · ✅ ' + bn(counts.ready) + ' · 🟡 ' + bn(counts.partly) + ' · 🔴 ' + bn(counts.weak) + '</p></div>'
      + '<ol class="ep-chapters">' + chapters.map(chapterCard).join("") + '</ol></section>'
      + '<section class="ep-panel ep-focus"><h2>৩. আগে কোনগুলো পড়বে</h2>'
      + (weak.length || partly.length
        ? '<ol class="ep-order">' + [...weak, ...partly].map((e) => '<li><span aria-hidden="true">' + (weak.includes(e) ? "🔴" : "🟡") + '</span> ' + esc(e.chapter) + '</li>').join("") + '</ol>'
          + '<div class="actions"><a class="btn btn-primary" href="' + esc(PB.href("paper-builder.html", { class: classId, subject: subjectId })) + '">এই বিষয়ের প্রশ্নপত্র বানিয়ে অনুশীলন</a>'
          + '<a class="btn btn-secondary" href="planner.html">তারিখ দিয়ে রুটিন বানাও</a></div>'
        : '<p class="muted">ওপরের তালিকায় ‘কিছুটা’ বা ‘পারি না’ চিহ্ন দিলে এখানে পড়ার ক্রম তৈরি হবে—দুর্বল অধ্যায় আগে।</p>')
      + '</section>'
      + (tips.length ? '<section class="ep-panel"><h2>' + esc(SUBJECTS[subjectId].name) + ' বিষয়ের কৌশল</h2><ul class="ep-tips">' + tips.map((t) => '<li>' + esc(t) + '</li>').join("") + '</ul></section>' : '')
      + '<section class="ep-panel"><h2>সব পরীক্ষার জন্য কৌশল</h2><div class="ep-strategy">' + STRATEGY.map(([h, list]) => '<article><h3>' + h + '</h3><ul>' + list.map((t) => '<li>' + esc(t) + '</li>').join("") + '</ul></article>').join("") + '</div></section>'
      + '<section class="ep-panel"><h2>পরীক্ষার দিনের চেকলিস্ট</h2><ul class="ep-check">' + CHECKLIST.map((t, i) => '<li><label><input type="checkbox" data-check="' + i + '"' + (state.checks[i] ? " checked" : "") + '> ' + esc(t) + '</label></li>').join("")
      + '</ul><button type="button" class="text-button" id="epReset">চেকলিস্ট খালি করো</button></section>'
      + '<p class="muted ep-note">এই গাইড কোনো প্রশ্ন ‘কমন’ পড়ার নিশ্চয়তা দেয় না; পুরো সিলেবাস পড়ে নিজের দুর্বল জায়গা খুঁজে ঠিক করাই এর উদ্দেশ্য। তোমার চিহ্নগুলো শুধু এই ব্রাউজারে সংরক্ষিত থাকে।</p>';
    if (focusSel) root.querySelector(focusSel)?.focus();
  }

  root.addEventListener("change", (e) => {
    if (e.target.id === "epClass") { classId = e.target.value; subjectId = null; render("#epClass"); }
    else if (e.target.id === "epSubject") { subjectId = e.target.value; render("#epSubject"); }
    else if (e.target.dataset.check !== undefined) { state.checks[e.target.dataset.check] = e.target.checked; write(state); }
  });
  root.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.rate) {
      const k = b.dataset.key;
      state.ratings[k] = state.ratings[k] === b.dataset.rate ? undefined : b.dataset.rate;
      if (!state.ratings[k]) delete state.ratings[k];
      write(state);
      const y = scrollY;
      render('[data-key="' + CSS.escape(k) + '"][data-rate="' + b.dataset.rate + '"]');
      scrollTo({ top: y });
    } else if (b.id === "epReset") { state.checks = {}; write(state); render("#epReset"); }
  });
  render();
})();

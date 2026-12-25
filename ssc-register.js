// ৯ম-১০ম শ্রেণির বাড়তি বিষয়ের অধ্যায় যোগ করার সহায়ক। ssc-data.js-এর পরে লোড হয়।
// বিষয়ের ফাইলগুলো sscRegister([...]) ডেকে নিজেদের অধ্যায় যোগ করে।
if (!SUBJECTS.bangla2) SUBJECTS.bangla2 = { name: "বাংলা ২য় পত্র", en: "Bangla 2nd" };
if (!SUBJECTS.english2) SUBJECTS.english2 = { name: "ইংরেজি ২য় পত্র", en: "English 2nd" };
for (const id of ["bangla2", "english2"]) {
  if (!SUBJECTS_BY_CLASS.c9.includes(id)) {
    const after = SUBJECTS_BY_CLASS.c9.indexOf(id === "bangla2" ? "bangla1" : "english1");
    SUBJECTS_BY_CLASS.c9.splice(after + 1, 0, id);
  }
}

const SSC_BOOK = (name) => ({ label: "এনসিটিবি · নবম-দশম শ্রেণির " + name + " পাঠ্যবই (২০২৫ শিক্ষাবর্ষ থেকে নির্ধারিত)" });
const sscM = (q, options, answer, explain) => ({ q, options, answer, explain });
const sscS = (q, marks, solution, criteria) => ({ q, marks, solution, criteria });

function sscRegister(chapters) {
  const fixedLast = /সবগুলো|সব কটি|কোনোটিই|উভয়|i, ii ও iii|All of|None of/;
  for (const chapter of chapters) {
    chapter.classId = "c9";
    for (const item of chapter.mcq) {
      if (item.options.some((option) => fixedLast.test(option))) continue;
      let hash = 0;
      for (const char of item.q) hash = (hash * 31 + char.codePointAt(0)) >>> 0;
      const shift = hash % 4;
      item.options = item.options.map((_, i) => item.options[(i + shift) % 4]);
      item.answer = (item.answer - shift + 4) % 4;
    }
  }
  const ids = new Set(chapters.map((chapter) => chapter.id));
  for (let i = STUDY_CHAPTERS.length - 1; i >= 0; i--) if (ids.has(STUDY_CHAPTERS[i].id)) STUDY_CHAPTERS.splice(i, 1);
  STUDY_CHAPTERS.push(...chapters);
  for (const subjectId of new Set(chapters.map((chapter) => chapter.subjectId))) {
    const key = "c9|" + subjectId;
    const old = QUESTION_BANK[key]?.chapters ?? {};
    const ordered = {};
    // অধ্যায়ের ক্রম: এই ডাকের নতুন অধ্যায় আর আগে থেকে থাকা অধ্যায় মিলিয়ে অধ্যায় নম্বর অনুযায়ী
    const fresh = new Set(chapters.filter((c) => c.subjectId === subjectId).map((c) => c.chapter));
    const known = STUDY_CHAPTERS.filter((c) => c.classId === "c9" && c.subjectId === subjectId && (fresh.has(c.chapter) || old[c.chapter]));
    for (const chapter of known.sort((a, b) => a.number - b.number)) {
      ordered[chapter.chapter] = old[chapter.chapter] ?? { mcq: [], short: [] };
    }
    for (const [name, value] of Object.entries(old)) if (!ordered[name]) ordered[name] = value;
    QUESTION_BANK[key] = { ...(QUESTION_BANK[key] ?? {}), chapters: ordered };
  }
}

// নতুন অধ্যায়ের বহুনির্বাচনীতে সঠিক উত্তরের অবস্থান (ক/খ/গ/ঘ) সমানভাবে ছড়িয়ে দেয়।
// প্রশ্নে সঠিক উত্তর যেকোনো স্থানে দেওয়া যায়; sscRegister-এর ঘোরানোর পর উত্তর ক্রমানুসারে ০,১,২,৩ অবস্থানে পড়ে।
function sscBalance(chapters) {
  const fixedLast = /সবগুলো|সব কটি|কোনোটিই|উভয়|i, ii ও iii|All of|None of/;
  for (const chapter of chapters) {
    let target = 0;
    for (const item of chapter.mcq) {
      if (item.options.some((option) => fixedLast.test(option))) continue;
      let hash = 0;
      for (const char of item.q) hash = (hash * 31 + char.codePointAt(0)) >>> 0;
      const shift = hash % 4, want = (target + shift) % 4;
      const correct = item.options[item.answer];
      const rest = item.options.filter((_, i) => i !== item.answer);
      const out = [];
      for (let i = 0, r = 0; i < 4; i++) out.push(i === want ? correct : rest[r++]);
      item.options = out; item.answer = want;
      target = (target + 1) % 4;
    }
  }
  return chapters;
}

// এসএসসি মডেল টেস্টের সৃজনশীল প্রশ্ন: উদ্দীপক + ক (জ্ঞান ১), খ (অনুধাবন ২), গ (প্রয়োগ ৩), ঘ (উচ্চতর দক্ষতা ৪)
function sscCq(subject, chapter, stimulus, parts, answers) {
  const labels = ["ক", "খ", "গ", "ঘ"];
  return {
    type: "short", kind: "creative", classId: "c9", subjectId: subject, chapter, marks: 10,
    q: stimulus + "\n" + parts.map((part, i) => labels[i] + ". " + part).join("\n"),
    solution: answers.map((answer, i) => labels[i] + ". " + answer).join("\n"),
    criteria: [["ক · জ্ঞান", 1], ["খ · অনুধাবন", 2], ["গ · প্রয়োগ", 3], ["ঘ · উচ্চতর দক্ষতা", 4]]
      .map(([text, marks]) => ({ text, marks })),
    reference: chapter
  };
}

// অধ্যায়ভিত্তিক সৃজনশীল প্রশ্ন: নোট পাতায় দেখায় (CREATIVE_QUESTIONS) এবং প্রশ্নব্যাংক ও প্রশ্নপত্র তৈরিতেও যোগ হয়।
// sets: { অধ্যায়-id: [{ stem, parts: [[ক-প্রশ্ন, উত্তর], [খ, …], [গ, …], [ঘ, …]] }] }
function sscCreative(subjectId, sets) {
  // একই অধ্যায়ে পরে আরও প্রশ্ন যোগ হলে আগেরগুলো মুছে না গিয়ে পাশে যুক্ত হয়
  const all = window.CREATIVE_QUESTIONS = window.CREATIVE_QUESTIONS || {};
  for (const [id, list] of Object.entries(sets)) {
    all[id] = (all[id] || []).concat(list.filter((item) => !(all[id] || []).some((old) => old.stem === item.stem)));
  }
  for (const [id, list] of Object.entries(sets)) {
    const chapter = STUDY_CHAPTERS.find((c) => c.id === id && c.classId === "c9");
    const bank = chapter && QUESTION_BANK["c9|" + subjectId]?.chapters?.[chapter.chapter];
    if (!bank) { console.warn("sscCreative: অধ্যায় পাওয়া যায়নি", id); continue; }
    for (const item of list) {
      if (bank.short.some((q) => q.kind === "creative" && q.q.startsWith(item.stem))) continue;
      bank.short.push(sscCq(subjectId, chapter.chapter, item.stem, item.parts.map((p) => p[0]), item.parts.map((p) => p[1])));
    }
  }
}

// অধ্যায়ে বাড়তি বহুনির্বাচনী যোগ: একই প্রশ্ন (ফাঁকা স্থান ও যতিচিহ্ন বাদে) আগে থাকলে বাদ যায়।
// sets: { অধ্যায়-id: [sscM(প্রশ্ন, [ক, খ, গ, ঘ], সঠিক-সূচক, ব্যাখ্যা), …] }
function sscMoreMcq(subjectId, sets) {
  const norm = (text) => text.replace(/[\s?？।,]/g, "");
  const fixedLast = /সবগুলো|সব কটি|কোনোটিই|উভয়|i, ii ও iii|All of|None of/;
  for (const [id, items] of Object.entries(sets)) {
    const chapter = STUDY_CHAPTERS.find((c) => c.classId === "c9" && c.subjectId === subjectId && c.id === id);
    if (!chapter) { console.warn("sscMoreMcq: অধ্যায় পাওয়া যায়নি", id); continue; }
    const seen = new Set(chapter.mcq.map((m) => norm(m.q)));
    for (const item of items) {
      if (seen.has(norm(item.q))) continue;
      seen.add(norm(item.q));
      if (!item.options.some((option) => fixedLast.test(option))) {
        let hash = 0;
        for (const char of item.q) hash = (hash * 31 + char.codePointAt(0)) >>> 0;
        const shift = hash % 4;
        item.options = item.options.map((_, i) => item.options[(i + shift) % 4]);
        item.answer = (item.answer - shift + 4) % 4;
      }
      chapter.mcq.push(item);
    }
  }
}

// অধ্যায়ে বাড়তি সংক্ষিপ্ত প্রশ্ন যোগ: একই প্রশ্ন আগে থাকলে বাদ যায়।
// sets: { অধ্যায়-id: [sscS(প্রশ্ন, নম্বর, উত্তর, [মূল্যায়নের দিক]), …] }
function sscMoreShort(subjectId, sets) {
  const norm = (text) => text.replace(/[\s?？।,]/g, "");
  for (const [id, items] of Object.entries(sets)) {
    const chapter = STUDY_CHAPTERS.find((c) => c.classId === "c9" && c.subjectId === subjectId && c.id === id);
    if (!chapter) { console.warn("sscMoreShort: অধ্যায় পাওয়া যায়নি", id); continue; }
    chapter.short = chapter.short || [];
    const seen = new Set(chapter.short.map((x) => norm(x.q)));
    for (const item of items) {
      if (seen.has(norm(item.q))) continue;
      seen.add(norm(item.q));
      chapter.short.push(item);
    }
  }
}

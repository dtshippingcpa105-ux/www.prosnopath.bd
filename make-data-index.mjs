// ব্যবহার: node make-data-index.mjs   (যাচাই: --check)
// হোমপেজ ও কুইজ পাতা আগে সব শ্রেণির সব প্রশ্ন (প্রায় ৭ MB জাভাস্ক্রিপ্ট) নামাত, অথচ প্রথমে লাগে শুধু সংখ্যা আর অধ্যায়ের তালিকা।
// এই স্ক্রিপ্ট assets/data-index.js বানায়: প্রতিটি অধ্যায়ের MCQ ও লিখিত প্রশ্নের সংখ্যা, আর প্রতিটি শ্রেণি-বিষয়ের কুইজের জন্য
// কোন ডেটা ফাইল লাগবে তার তালিকা। তালিকাটি ছোট করে আবার চালিয়ে মিলিয়ে দেখা হয়; না মিললে সব ফাইল রাখা হয়।
import { readFile, writeFile } from "node:fs/promises";
import vm from "node:vm";

const html = await readFile("notes.html", "utf8");
const tags = [...html.matchAll(/<script defer src="([a-z0-9-]+\.js)\?v=([^"]*)"><\/script>/g)];
const files = tags.map((m) => m[1]);
const versions = Object.fromEntries(tags.map((m) => [m[1], m[2]]));
const sources = new Map();
for (const file of files) sources.set(file, await readFile(file, "utf8"));
const noteScripts = JSON.parse(await readFile("note-scripts.json", "utf8"));
const quiet = { log() {}, warn() {}, error() {}, info() {} };

// app.js-এর PB.entries()-এর মতো: প্রশ্নব্যাংক আর নোট মিলিয়ে অধ্যায়ের তালিকা
const ENTRIES = `(() => {
  const entries = new Map();
  for (const [key, subject] of Object.entries(QUESTION_BANK)) {
    const [classId, subjectId] = key.split("|");
    for (const [chapter, questions] of Object.entries(subject.chapters)) entries.set([classId, subjectId, chapter].join("|"), { classId, subjectId, chapter, ...questions });
  }
  for (const note of (typeof STUDY_CHAPTERS === "undefined" ? [] : STUDY_CHAPTERS)) {
    const { classId, subjectId, chapter, id, mcq, short, figure } = note;
    const key = [classId, subjectId, chapter].join("|");
    const existing = entries.get(key);
    entries.set(key, { ...existing, classId, subjectId, chapter, noteId: id,
      mcq: [...(existing?.mcq ?? []), ...mcq.map((item) => item.useFigure ? { ...item, figure } : item)],
      short: [...(existing?.short ?? []), ...short] });
  }
  return [...entries.values()];
})()`;

function run(list) {
  const context = vm.createContext({ console: quiet });
  context.window = context;
  for (const file of list) vm.runInContext(sources.get(file), context, { filename: file });
  return context;
}
const entriesOf = (context) => vm.runInContext(ENTRIES, context);

// কোন ফাইল প্রশ্নব্যাংকের কোন শ্রেণি-বিষয় বদলায়
const bankTouch = new Map();
{
  const context = vm.createContext({ console: quiet });
  context.window = context;
  let before = new Map();
  for (const file of files) {
    vm.runInContext(sources.get(file), context, { filename: file });
    let bank = {};
    try { bank = vm.runInContext("typeof QUESTION_BANK === 'undefined' ? {} : QUESTION_BANK", context); } catch { bank = {}; }
    const now = new Map(Object.entries(bank).map(([key, value]) => [key, JSON.stringify(value)]));
    bankTouch.set(file, new Set([...now].filter(([key, text]) => before.get(key) !== text).map(([key]) => key)));
    before = now;
  }
}

const full = run(files);
const fullEntries = entriesOf(full);
const groups = [...new Set(fullEntries.map((entry) => entry.classId + "|" + entry.subjectId))].sort();
const sig = (list, group) => JSON.stringify(list.filter((entry) => entry.classId + "|" + entry.subjectId === group).map((entry) => [entry.chapter, entry.noteId, entry.mcq]));

const base = ["data.js"];
const plan = {};
let fallback = 0;
for (const group of groups) {
  const want = new Set([...base, ...(noteScripts[group] ?? []), ...files.filter((file) => bankTouch.get(file).has(group))]);
  const list = files.filter((file) => want.has(file));
  let ok = false;
  try { ok = sig(entriesOf(run(list)), group) === sig(fullEntries, group); } catch { ok = false; }
  if (!ok) fallback += 1;
  plan[group] = ok ? list : files;
}

const used = files.filter((file) => Object.values(plan).some((list) => list.includes(file)));
const index = {
  files: used.map((file) => file + "?v=" + versions[file]),
  groups: Object.fromEntries(Object.entries(plan).map(([group, list]) => [group, list.map((file) => used.indexOf(file))])),
  // [শ্রেণি, বিষয়, অধ্যায়, MCQ সংখ্যা, লিখিত প্রশ্নের সংখ্যা, নোটের id]
  entries: fullEntries.map((entry) => [entry.classId, entry.subjectId, entry.chapter, (entry.mcq ?? []).length, (entry.short ?? []).length, entry.noteId ?? ""]),
  resources: vm.runInContext("STUDY_CHAPTERS.length", full),
  // data.js-এ নেই এমন বিষয়ের নাম (যেমন বাংলা ২য় পত্র), যাতে প্রশ্ন না নামিয়েও নাম দেখানো যায়
  subjects: (() => {
    const own = vm.runInContext("SUBJECTS", run(base));
    const all = vm.runInContext("SUBJECTS", full);
    return Object.fromEntries(Object.entries(all).filter(([id]) => !own[id]).map(([id, value]) => [id, { name: value.name, en: value.en }]));
  })()
};
const text = "// স্বয়ংক্রিয়ভাবে তৈরি (make-data-index.mjs) — হাতে বদলাবেন না।\nwindow.PB_INDEX = " + JSON.stringify(index) + ";\n"
  + "if (typeof SUBJECTS !== \"undefined\") for (const [id, value] of Object.entries(window.PB_INDEX.subjects)) SUBJECTS[id] ??= value;\n";
if (process.argv.includes("--check")) {
  const old = await readFile("assets/data-index.js", "utf8").catch(() => "");
  if (old !== text) { console.error("assets/data-index.js পুরোনো। `node make-data-index.mjs` চালান।"); process.exit(1); }
  process.exit(0);
}
await writeFile("assets/data-index.js", text);
console.log(`data-index.js: ${index.entries.length}টি অধ্যায়, ${groups.length}টি শ্রেণি-বিষয়, পুরো তালিকায় ফিরেছে ${fallback}টি, ${Math.round(text.length / 1024)} KB।`);

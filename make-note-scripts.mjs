// ব্যবহার: node make-note-scripts.mjs   (যাচাই: --check)
// /notes/<id> পাতায় সব শ্রেণির সব ডেটা ফাইল লাগে না। এই স্ক্রিপ্ট প্রতিটি শ্রেণি-বিষয়ের জন্য বের করে কোন ডেটা ফাইলগুলো রাখতে হবে,
// তারপর ছোট তালিকা দিয়ে আবার চালিয়ে মিলিয়ে দেখে যে ওই বিষয়ের প্রতিটি অধ্যায় ও সব গ্লোবাল নাম হুবহু একই থাকে।
// না মিললে সেই বিষয়ের জন্য পুরো তালিকাই রাখা হয়। ফল note-scripts.json-এ যায়; সার্ভার এটি দেখে বাড়তি <script> বাদ দেয়।
import { readFile, writeFile } from "node:fs/promises";
import vm from "node:vm";

const html = await readFile("notes.html", "utf8");
const files = [...html.matchAll(/<script defer src="([a-z0-9-]+\.js)\?v=[^"]*"><\/script>/g)].map((m) => m[1]);
const sources = new Map();
for (const file of files) sources.set(file, await readFile(file, "utf8"));
const pageScripts = [...html.matchAll(/<script defer src="(assets\/[a-z0-9-]+\.js)\?v=[^"]*"><\/script>/g)].map((m) => m[1]);
let pageText = "";
for (const file of pageScripts) pageText += "\n" + await readFile(file, "utf8");
const quiet = { log() {}, warn() {}, error() {}, info() {} };

function run(list) {
  const context = vm.createContext({ console: quiet });
  context.window = context;
  for (const file of list) vm.runInContext(sources.get(file), context, { filename: file });
  return context;
}
// ফাইলের শীর্ষে const/let/class দিয়ে ঘোষিত নাম globalThis-এ থাকে না, তাই আলাদা করে খোঁজা হয়
const lexical = new Map(files.map((file) => [file, [...sources.get(file).matchAll(/^(?:const|let|class)\s+([A-Za-z_$][\w$]*)/gm)].map((m) => m[1])]));
const allLexical = [...new Set([...lexical.values()].flat())];
const globalsOf = (context) => vm.runInContext("Object.getOwnPropertyNames(globalThis)", context)
  .concat(allLexical.filter((name) => vm.runInContext("typeof " + name + " !== 'undefined'", context))).sort().join(",");
const chaptersOf = (context) => vm.runInContext("STUDY_CHAPTERS", context);
// অধ্যায়ের সাথে id দিয়ে জোড়া যেকোনো গ্লোবাল মানচিত্র (ভিডিও, সৃজনশীল, চিত্র ইত্যাদি)
function extrasOf(context, id) {
  return vm.runInContext(`(() => { const out = {}; for (const name of Object.getOwnPropertyNames(globalThis)) {
    let value; try { value = globalThis[name]; } catch { continue; }
    if (value && typeof value === "object" && !Array.isArray(value) && Object.hasOwn(value, ${JSON.stringify(id)})) {
      try { out[name] = JSON.stringify(value[${JSON.stringify(id)}]); } catch { out[name] = "?"; } } }
    return JSON.stringify(out); })()`, context);
}

// কোন ফাইল কোন অধ্যায় বদলায়
const touches = new Map();
const defines = new Map();
{
  const context = vm.createContext({ console: quiet });
  context.window = context;
  let before = new Map();
  let names = new Set(vm.runInContext("Object.getOwnPropertyNames(globalThis)", context));
  for (const file of files) {
    vm.runInContext(sources.get(file), context, { filename: file });
    const after = new Set(vm.runInContext("Object.getOwnPropertyNames(globalThis)", context));
    defines.set(file, [...after].filter((name) => !names.has(name) && name !== "window").concat(lexical.get(file)));
    names = after;
    let list = [];
    try { list = vm.runInContext("typeof STUDY_CHAPTERS === 'undefined' ? [] : STUDY_CHAPTERS", context); } catch { list = []; }
    const now = new Map(list.map((c) => [c.id, JSON.stringify(c)]));
    const changed = new Set();
    for (const [id, text] of now) if (before.get(id) !== text) changed.add(id);
    touches.set(file, changed);
    before = now;
  }
}

const full = run(files);
const fullChapters = chaptersOf(full);
const groups = new Map();
for (const c of fullChapters) {
  const key = c.classId + "|" + c.subjectId;
  if (!groups.has(key)) groups.set(key, []);
  groups.get(key).push(c);
}

// পাতার স্ক্রিপ্ট যে গ্লোবাল নামগুলো ব্যবহার করে
const declared = [...new Set([...defines.values()].flat())];
const needed = declared.filter((name) => name.length > 2 && new RegExp("(^|[^\\w$.])" + name.replace(/\$/g, "\\$") + "(?![\\w$])").test(pageText));
const result = {};
let saved = 0;
for (const [key, own] of [...groups].sort(([a], [b]) => a.localeCompare(b))) {
  const ids = new Set(own.map((c) => c.id));
  // প্রথমে: এই বিষয়ের অধ্যায় বদলায় এমন ফাইল আর যেগুলো কোনো অধ্যায়ই ছোঁয় না (সহায়ক ফাইল)
  const chosen = new Set(files.filter((file) => {
    const changed = touches.get(file);
    return changed.size === 0 || [...changed].some((id) => ids.has(id));
  }));
  // তারপর: পাতার স্ক্রিপ্ট বা বাছাই করা ফাইল যে নাম ব্যবহার করে, সেই নাম যে ফাইল ঘোষণা করে সেটিও রাখা হয়
  const uses = (text, name) => new RegExp("(^|[^\\w$.])" + name.replace(/\$/g, "\\$") + "(?![\\w$])").test(text);
  let grew = true;
  while (grew) {
    grew = false;
    const texts = [pageText, ...[...chosen].map((file) => sources.get(file))];
    for (const file of files) {
      if (chosen.has(file)) continue;
      if (defines.get(file).some((name) => name.length > 2 && texts.some((text) => uses(text, name)))) { chosen.add(file); grew = true; }
    }
  }
  const keep = files.filter((file) => chosen.has(file));
  const wide = files.filter((file) => chosen.has(file) || defines.get(file).length);
  const pick = (list) => JSON.stringify(list.filter((c) => ids.has(c.id)));
  const same = (list) => {
    try {
      const small = run(list);
      const g = needed.every((name) => vm.runInContext("typeof " + name, small) === vm.runInContext("typeof " + name, full));
      const ok = g && pick(chaptersOf(small)) === pick(fullChapters) && own.every((c) => extrasOf(small, c.id) === extrasOf(full, c.id));
      if (process.env.DEBUG && !ok) console.error(key, list.length, "মেলেনি");
      return ok;
    } catch (error) {
      if (process.env.DEBUG) console.error(key, list.length, error.message);
      return false;
    }
  };
  let best = [keep, wide].find(same) ?? files;
  // বড় সহায়ক ফাইল (যেগুলো এই বিষয়ের অধ্যায় ছোঁয় না) একে একে বাদ দিয়ে দেখা হয়
  if (best === keep) {
    for (const file of [...keep].sort((a, b) => sources.get(b).length - sources.get(a).length)) {
      if (sources.get(file).length < 3_000 || [...touches.get(file)].some((id) => ids.has(id))) continue;
      const trial = best.filter((x) => x !== file);
      if (same(trial)) best = trial;
    }
  }
  result[key] = best;
  saved += files.length - best.length;
}

const text = JSON.stringify(result) + "\n";
if (process.argv.includes("--check")) {
  const old = await readFile("note-scripts.json", "utf8").catch(() => "");
  if (old !== text) { console.error("note-scripts.json পুরোনো। `node make-note-scripts.mjs` চালান।"); process.exit(1); }
  process.exit(0);
}
await writeFile("note-scripts.json", text);
const fallbacks = Object.values(result).filter((list) => list.length === files.length).length;
console.log(`note-scripts.json: ${groups.size}টি শ্রেণি-বিষয়, গড়ে ${Math.round(saved / groups.size)}টি ফাইল কম; পুরো তালিকায় ফিরেছে ${fallbacks}টি।`);

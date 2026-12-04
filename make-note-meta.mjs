// ব্যবহার: node make-note-meta.mjs
// notes.html যে ডেটা ফাইলগুলো লোড করে, সেগুলো চালিয়ে প্রতিটি অধ্যায়ের শিরোনাম ও বিবরণ note-meta.json-এ লেখে।
// সার্ভার এই ফাইল দিয়ে /notes/<id> ঠিকানার পাতায় সঠিক শিরোনাম বসায়, আর sitemap-এ অধ্যায়ের লিংক যায়।
import { readFile, writeFile } from "node:fs/promises";
import vm from "node:vm";

const html = await readFile("notes.html", "utf8");
const files = [...html.matchAll(/<script defer src="([a-z0-9-]+\.js)\?v=[^"]*"><\/script>/g)].map((m) => m[1]);
const context = vm.createContext({ console });
context.window = context;
for (const file of files) vm.runInContext(await readFile(file, "utf8"), context, { filename: file });
const chapters = vm.runInContext("STUDY_CHAPTERS", context);
const classes = vm.runInContext("CLASSES", context);
const subjects = vm.runInContext("SUBJECTS", context);
const bn = (n) => String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);
const meta = {};
for (const c of chapters) {
  if (!/^[a-z0-9-]+$/.test(c.id)) continue;
  const className = classes.find((x) => x.id === c.classId)?.name || "";
  const subject = subjects[c.subjectId]?.name || c.subjectId;
  meta[c.id] = {
    title: (c.number ? "অধ্যায় " + bn(c.number) + ": " : "") + c.chapter + " — " + className + " " + subject,
    description: (className + " " + subject + " · " + c.chapter + "। " + (c.goal || "")).slice(0, 300),
    classId: c.classId
  };
}
const text = JSON.stringify(meta) + "\n";
if (process.argv.includes("--check")) {
  const saved = await readFile("note-meta.json", "utf8").catch(() => "");
  if (saved !== text) { console.error("note-meta.json পুরোনো। `node make-note-meta.mjs` চালান।"); process.exit(1); }
  process.exit(0);
}
await writeFile("note-meta.json", text);
console.log(`note-meta.json-এ ${Object.keys(meta).length}টি অধ্যায়।`);

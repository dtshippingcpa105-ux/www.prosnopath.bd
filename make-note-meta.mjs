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
    classId: c.classId,
    subjectId: c.subjectId
  };
}
// প্রতিটি অধ্যায়ের মূল লেখা সাধারণ HTML-এ (note-static.json)। সার্ভার /notes/<id> পাতায় এটি বসায়,
// ফলে জাভাস্ক্রিপ্ট চলার আগেই সার্চ ইঞ্জিন ও ধীর ফোনে অধ্যায়ের লেখা দেখা যায়। পরে notes.js একই জায়গা নতুন করে আঁকে।
const esc = (value) => String(value ?? "").replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ch]);
const helpers = { escape: esc, bn };
vm.runInContext(await readFile("assets/note-static.js", "utf8"), context, { filename: "assets/note-static.js" });
const NoteStatic = vm.runInContext("NoteStatic", context);
const creativeSets = vm.runInContext("typeof CREATIVE_QUESTIONS !== 'undefined' ? CREATIVE_QUESTIONS : (window.CREATIVE_QUESTIONS || {})", context);
const letters = ["ক", "খ", "গ", "ঘ"];
const origin = "https://prosnopath.com";
const statics = {};
for (const c of chapters) {
  if (!meta[c.id]) continue;
  const className = classes.find((x) => x.id === c.classId)?.name || "";
  const subject = subjects[c.subjectId]?.name || c.subjectId;
  const shelf = "/notes.html?class=" + c.classId + "&subject=" + c.subjectId;
  const book = chapters.filter((x) => x.classId === c.classId && x.subjectId === c.subjectId && x.number && meta[x.id]);
  const at = book.indexOf(c);
  const neighbors = at >= 0 ? [[book[at - 1], "আগের অধ্যায়"], [book[at + 1], "পরের অধ্যায়"]].filter(([x]) => x) : [];
  const important = new Set(c.important ?? []);
  const list = (tag, items) => "<" + tag + ">" + items.map((item) => "<li>" + esc(item) + "</li>").join("") + "</" + tag + ">";
  const creative = (creativeSets[c.id] ?? []).map((item) => '<article class="creative-item"><p class="creative-stem"><strong>উদ্দীপক:</strong> ' + esc(item.stem) + '</p>'
    + item.parts.map(([q, a], i) => '<details class="creative-part"><summary>' + letters[i] + '. ' + esc(q) + '</summary><div class="creative-answer"><strong>নমুনা উত্তর:</strong> ' + esc(a) + '</div></details>').join("")
    + '</article>').join("");
  const body = '<nav class="note-breadcrumb muted" aria-label="অবস্থান"><a href="/">প্রশ্নপাঠ</a> › <a href="/notes.html?class=' + c.classId + '">' + esc(className) + '</a> › <a href="' + esc(shelf) + '">' + esc(subject) + '</a></nav>'
    + '<p class="note-subject">' + esc(className) + ' · ' + esc(subject) + '</p>'
    + '<h1>' + (c.number ? 'অধ্যায় ' + bn(c.number) + ': ' : '') + esc(c.chapter) + '</h1><p><strong>শিখনলক্ষ্য</strong> ' + esc(c.goal) + '</p>'
    + (c.hook ? '<p class="note-hook"><strong>কেন শিখব?</strong> ' + esc(c.hook) + '</p>' : '')
    + '<section class="note-section"><h2>মূল ধারণা</h2><ul>' + c.keyPoints.map((item, i) => important.has(i) ? '<li class="note-important"><span class="note-star">★ পরীক্ষায় গুরুত্বপূর্ণ</span> ' + esc(item) + '</li>' : '<li>' + esc(item) + '</li>').join("") + '</ul></section>'
    + (c.tables ?? []).map((table) => '<section class="note-section"><div class="note-table"><table><caption>' + esc(table.title) + '</caption><thead><tr>'
      + table.headings.map((x) => '<th scope="col">' + esc(x) + '</th>').join("") + '</tr></thead><tbody>'
      + table.rows.map(([label, ...cells]) => '<tr><th scope="row">' + esc(label) + '</th>' + cells.map((x) => '<td>' + esc(x) + '</td>').join("") + '</tr>').join("")
      + '</tbody></table></div></section>').join("")
    + (c.tips?.length ? '<section class="note-section note-tips"><h2>💡 মনে রাখার কৌশল</h2>' + list("ul", c.tips) + '</section>' : '')
    + (c.example ? '<section class="note-section note-example"><h2>সমাধানসহ উদাহরণ</h2><p>' + esc(c.example.prompt) + '</p>' + list("ol", c.example.steps ?? []) + '</section>' : '')
    + (c.examples ?? []).map((ex, i) => '<section class="note-section note-example note-worked"><h2>ধাপে ধাপে অংক ' + bn(i + 1) + (ex.title ? ': ' + esc(ex.title) : '') + '</h2><p>' + esc(ex.prompt) + '</p>' + list("ol", ex.steps ?? []) + (ex.answer ? '<p class="worked-answer"><strong>উত্তর:</strong> ' + esc(ex.answer) + '</p>' : '') + '</section>').join("")
    + '<section class="note-section"><h2>এ ভুলটি এড়ান</h2><p>' + esc(c.commonMistake) + '</p></section>'
    + (creative ? '<section class="note-section note-creative"><h2>সৃজনশীল প্রশ্ন</h2>' + creative + '</section>' : '')
    + NoteStatic.shortQuestions(c, helpers) + NoteStatic.mcqPractice(c, helpers)
    + '<div class="actions"><a class="btn btn-primary" href="/question-bank.html?class=' + c.classId + '&amp;subject=' + c.subjectId + '">অনুশীলনী ও সমাধান</a>'
    + '<a class="btn btn-secondary" href="/quiz.html?class=' + c.classId + '&amp;subject=' + c.subjectId + '">কুইজ দিন</a></div>'
    + (neighbors.length ? '<nav class="actions" aria-label="পাঠ্যবইয়ের অধ্যায়">' + neighbors.map(([x, label]) => '<a class="btn btn-secondary" href="/notes/' + x.id + '">' + label + ' · ' + esc(x.chapter) + '</a>').join("") + '</nav>' : '')
    + '<p class="source-extra"><a href="' + esc(shelf) + '">' + esc(className) + ' ' + esc(subject) + ' — সব অধ্যায়</a></p>';
  const ld = [{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "প্রশ্নপাঠ", item: origin + "/" },
      { "@type": "ListItem", position: 2, name: className, item: origin + "/notes.html?class=" + c.classId },
      { "@type": "ListItem", position: 3, name: subject, item: origin + shelf },
      { "@type": "ListItem", position: 4, name: c.chapter, item: origin + "/notes/" + c.id }] },
    { "@context": "https://schema.org", "@type": "LearningResource", name: meta[c.id].title, description: meta[c.id].description,
      url: origin + "/notes/" + c.id, inLanguage: "bn", educationalLevel: className, about: subject, isAccessibleForFree: true,
      learningResourceType: "নোট ও অনুশীলনী", publisher: { "@type": "Organization", name: "প্রশ্নপাঠ", url: origin + "/" } }];
  statics[c.id] = { body, ld: JSON.stringify(ld).replace(/</g, "\\u003c") };
}

const text = JSON.stringify(meta) + "\n";
const staticText = JSON.stringify(statics) + "\n";
if (process.argv.includes("--check")) {
  const saved = await readFile("note-meta.json", "utf8").catch(() => "");
  const savedStatic = await readFile("note-static.json", "utf8").catch(() => "");
  if (saved !== text || savedStatic !== staticText) { console.error("note-meta.json বা note-static.json পুরোনো। `node make-note-meta.mjs` চালান।"); process.exit(1); }
  process.exit(0);
}
await writeFile("note-meta.json", text);
await writeFile("note-static.json", staticText);
console.log(`note-meta.json ও note-static.json-এ ${Object.keys(meta).length}টি অধ্যায়।`);

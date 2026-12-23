// msol{শ্রেণি}-ch{অধ্যায়}.js ফাইলগুলোর হ্যাশ assets/msol.js-এর READY তালিকায় বসায়।
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
const all = {};
for (const f of readdirSync(".").sort()) {
  const m = /^msol(\d+)-ch(\d+)\.js$/.exec(f);
  if (!m) continue;
  (all[m[1]] ||= {})[m[2]] = createHash("sha256").update(readFileSync(f)).digest("base64url").slice(0, 10);
}
for (const k of Object.keys(all)) all[k] = Object.fromEntries(Object.entries(all[k]).sort((a, b) => a[0] - b[0]));
const p = "assets/msol.js";
const s = readFileSync(p, "utf8").replace(/\/\*READY\*\/.*?\/\*\/READY\*\//, "/*READY*/" + JSON.stringify(all) + "/*/READY*/");
writeFileSync(p, s);
console.log(Object.entries(all).map(([k, v]) => `${k}: ${Object.keys(v).join(",")}`).join(" | "));

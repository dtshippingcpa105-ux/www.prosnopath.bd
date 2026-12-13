/* ৪র্থ শ্রেণি গণিত অধ্যায় ১ — গল্প “স্টেশনের সংখ্যা-গোয়েন্দা” আর খেলার মাঠ। সব লেখা, ছবি ও খেলা প্রশ্নপাঠের নিজস্ব। */
(() => {
  window.JB_PLAY = window.JB_PLAY || {};
  const BN = "০১২৩৪৫৬৭৮৯";
  const bn = (n) => String(n).replace(/\d/g, (d) => BN[d]);
  const PLACES = ["একক", "দশক", "শতক", "হাজার", "অযুত", "লক্ষ", "নিযুত", "কোটি"];
  const commaBD = (n) => { const s = String(n); if (s.length <= 3) return bn(s); const last = s.slice(-3); let r = s.slice(0, -3); const g = []; while (r.length > 2) { g.unshift(r.slice(-2)); r = r.slice(0, -2); } if (r) g.unshift(r); return bn(g.join(",") + "," + last); };
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const sh = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const randN = (len) => { let s = String(rnd(1, 9)); while (s.length < len) s += rnd(0, 9); return Number(s); };

  /* ছবি: স্টেশনের দৃশ্য, বোর্ডে লেখা বদলায় */
  const kid = (x, shirt, girl, flip) => `<g transform="translate(${x} 150)${flip ? " scale(-1 1)" : ""}"><rect x="-14" y="22" width="28" height="36" rx="10" fill="${shirt}"/><rect x="-11" y="56" width="8" height="18" rx="4" fill="#3a3f58"/><rect x="3" y="56" width="8" height="18" rx="4" fill="#3a3f58"/><circle cy="8" r="15" fill="#c98b5e"/>${girl ? '<path d="M-16 8c-1-17 9-23 16-23s17 6 16 23c-4-8-8-11-16-11s-12 3-16 11z" fill="#2b2230"/><path d="M-16 7c-4 12-1 21 3 25l2-19z" fill="#2b2230"/>' : '<path d="M-15 5c0-14 8-20 15-20s16 6 15 20c-4-6-8-8-15-8s-11 2-15 8z" fill="#2b2230"/>'}<circle cx="-5" cy="9" r="2" fill="#2b2230"/><circle cx="5" cy="9" r="2" fill="#2b2230"/><path d="M-5 15q5 4 10 0" stroke="#7a3b2a" stroke-width="2" fill="none"/></g>`;
  const art = (board, sub = "", extra = "") => `<svg viewBox="0 0 400 230" role="img" aria-label="রেলস্টেশনের ছবি, বোর্ডে লেখা: ${board.replace(/<[^>]+>/g, "")}">
    <rect width="400" height="230" fill="#e7f3ff"/><rect y="176" width="400" height="54" fill="#c9b49a"/><path d="M0 214h400" stroke="#6b4a2b" stroke-width="5"/>
    <rect x="18" y="16" width="250" height="88" rx="8" fill="#1d2b4a" stroke="#f2b632" stroke-width="5"/>
    <text x="143" y="${sub ? 54 : 70}" font-size="${board.length > 20 ? 17 : board.length > 14 ? 22 : 30}" font-weight="800" text-anchor="middle" fill="#ffd257" font-family="'Baloo Da 2',system-ui,sans-serif">${board}</text>
    ${sub ? `<text x="143" y="86" font-size="15" text-anchor="middle" fill="#cfe3ff" font-family="'Hind Siliguri',system-ui,sans-serif">${sub}</text>` : ""}
    <g transform="translate(290 112)"><rect width="104" height="62" rx="10" fill="#ef5b3b"/><rect x="10" y="10" width="24" height="20" rx="3" fill="#bde6ff"/><rect x="42" y="10" width="24" height="20" rx="3" fill="#bde6ff"/><rect x="74" y="10" width="22" height="20" rx="3" fill="#bde6ff"/><circle cx="22" cy="66" r="9" fill="#333"/><circle cx="82" cy="66" r="9" fill="#333"/></g>
    ${kid(70, "#f2a93b", true)}${kid(118, "#3b8fd9", false)}
    <g transform="translate(206 128)"><rect x="-14" y="22" width="30" height="42" rx="10" fill="#2b5c3f"/><circle cy="8" r="15" fill="#b07a52"/><rect x="-17" y="-12" width="34" height="10" rx="3" fill="#1d2b4a"/><rect x="-11" y="-20" width="22" height="10" rx="3" fill="#1d2b4a"/><circle cx="-5" cy="9" r="2" fill="#222"/><circle cx="5" cy="9" r="2" fill="#222"/><path d="M-7 17h14" stroke="#5a3a2a" stroke-width="3"/></g>
    ${extra}</svg>`;

  const STORY = [
    { title: "বিশাল বোর্ড", art: art("২৩৫৪০৮১৬", "গত বছরের মোট যাত্রী"),
      text: "ঈদের ছুটিতে মিতু আর রনি নানুর সাথে রেলস্টেশনে এসেছে। প্ল্যাটফর্মের বড় বোর্ডে জ্বলজ্বল করছে একটা লম্বা সংখ্যা। রনি মাথা চুলকায়, “এত বড় সংখ্যা পড়ব কীভাবে?” মিতু হাসে, “ডান দিক থেকে ঘর গুনি — একক, দশক, শতক, হাজার, অযুত, লক্ষ, নিযুত, কোটি। আটটা অঙ্ক, মানে কোটির ঘর পর্যন্ত!”",
      q: ["বোর্ডের সংখ্যাটি কথায় কী হবে?", ["দুই কোটি পঁয়ত্রিশ লক্ষ চল্লিশ হাজার আটশত ষোলো", "তেইশ লক্ষ চুয়ান্ন হাজার আটশত ষোলো", "দুই কোটি তিন লক্ষ চুয়ান্ন হাজার ষোলো", "তেইশ কোটি চুয়ান্ন লক্ষ আটশত ষোলো"], "কোটিতে ২, লক্ষে ৩৫, হাজারে ৪০, তারপর ৮১৬ — দুই কোটি পঁয়ত্রিশ লক্ষ চল্লিশ হাজার আটশত ষোলো।"], hint: "আটটি অঙ্ক — প্রথম অঙ্কটি কোটির ঘরে।" },
    { title: "স্টেশন মাস্টারের ধাঁধা", art: art("২,৩৫,৪০,৮১৬", "৫ কোন ঘরে?"),
      text: "স্টেশন মাস্টার রহমান চাচা এগিয়ে এলেন। “বাহ, তোমরা তো ভালো পড়তে পারো! এবার বলো তো, এই সংখ্যায় ৫-এর আসল দাম কত?” রনি বলে, “পাঁচ!” মিতু ফিসফিস করে, “না রে, ৫ কোন ঘরে বসেছে, সেটা দেখ।”",
      q: ["২,৩৫,৪০,৮১৬ সংখ্যায় ৫-এর স্থানীয় মান কত?", ["৫,০০,০০০", "৫০,০০০", "৫০,০০,০০০", "৫"], "৫ বসেছে লক্ষের ঘরে, তাই তার মান ৫ লক্ষ = ৫,০০,০০০।"], hint: "ডান দিক থেকে গুনে দেখো ৫ কততম ঘরে।" },
    { title: "বিদেশি অতিথি", art: art("23,540,816", "International", `<g transform="translate(250 128)"><rect x="-14" y="22" width="28" height="40" rx="10" fill="#7d6ae0"/><circle cy="8" r="15" fill="#f1c9a5"/><path d="M-15 4c0-12 8-18 15-18s15 6 15 18c-4-5-8-7-15-7s-11 2-15 7z" fill="#e0b450"/></g>`),
      text: "পাশে দাঁড়ানো এক বিদেশি পর্যটক অ্যানা তাঁর ফোনে একই সংখ্যা লিখলেন, কিন্তু কমা অন্যভাবে: তিনটি করে অঙ্ক পরপর। তিনি পড়লেন, “twenty-three million…” রহমান চাচা বুঝিয়ে দিলেন, “আমাদের দেশীয় রীতি আর ওঁর আন্তর্জাতিক রীতি — সংখ্যা একটাই, পড়ার নিয়ম আলাদা।”",
      q: ["এক মিলিয়ন সমান কত?", ["দশ লক্ষ", "এক লক্ষ", "এক কোটি", "দশ হাজার"], "১ মিলিয়ন = ১০,০০,০০০ = দশ লক্ষ = এক নিযুত।"], hint: "মিলিয়নে ৬টি শূন্য থাকে।" },
    { title: "কোন ট্রেনে বেশি যাত্রী?", art: art("৮৭,৬৫,৪৩০ | ১,০২,৩৪,৫০০", "সবুজ এক্সপ্রেস | নদী এক্সপ্রেস"),
      text: "বোর্ডে এবার দুই ট্রেনের বছরের যাত্রী দেখা গেল। রনি চেঁচিয়ে বলে, “সবুজ এক্সপ্রেসে বেশি, কারণ ৮ বড়!” মিতু আঙুলে গোনে, “দাঁড়া, আগে দেখি কোনটায় অঙ্ক বেশি।”",
      q: ["কোন ট্রেনে বেশি যাত্রী?", ["নদী এক্সপ্রেস (১,০২,৩৪,৫০০)", "সবুজ এক্সপ্রেস (৮৭,৬৫,৪৩০)", "দুটিতে সমান"], "১,০২,৩৪,৫০০ আট অঙ্কের, ৮৭,৬৫,৪৩০ সাত অঙ্কের — বেশি অঙ্কের সংখ্যাটিই বড়ো। রনির ভুলটা ছিল প্রথম অঙ্ক দেখে তুলনা করা।"], hint: "আগে দুটো সংখ্যার অঙ্ক গুনে দেখো।" },
    { title: "টিকিট বিক্রির হিসাব", art: art("শনি · রবি · সোম · মঙ্গল", "টিকিট বিক্রি (টাকা)", `<g font-family="'Baloo Da 2',sans-serif" font-size="13" font-weight="700" fill="#1d2b4a"><rect x="250" y="20" width="140" height="84" rx="8" fill="#fff" stroke="#f2b632" stroke-width="3"/><text x="260" y="40">শনি ৪,৫৬,২০০</text><text x="260" y="58">রবি ৪,০৯,৯৯০</text><text x="260" y="76">সোম ৫,০১,০০০</text><text x="260" y="94">মঙ্গল ৪,৫৬,০২০</text></g>`),
      text: "রহমান চাচা খাতা খুলে চার দিনের টিকিট বিক্রির হিসাব দেখালেন। “কম থেকে বেশি সাজিয়ে দিতে পারবে? রিপোর্টে লাগবে।” মিতু বলে, “সবগুলো ছয় অঙ্কের, তাই বাঁ দিক থেকে ঘর ধরে মেলাব।”",
      q: ["কম থেকে বেশি ক্রমে কোনটি ঠিক?", ["রবি < মঙ্গল < শনি < সোম", "রবি < শনি < মঙ্গল < সোম", "সোম < শনি < মঙ্গল < রবি", "মঙ্গল < রবি < শনি < সোম"], "৪,০৯,৯৯০ < ৪,৫৬,০২০ < ৪,৫৬,২০০ < ৫,০১,০০০। শনি আর মঙ্গল শতকের ঘর পর্যন্ত এক — শতকে ২ > ০, তাই শনি বড়ো।"], hint: "শনি আর মঙ্গলে অনেক অঙ্ক মিল — প্রথম অমিলের ঘরটা খোঁজো।" },
    { title: "লকারের গোপন কোড", art: art("৩ · ০ · ৮ · ১ · ৬", "লকার কোড?"),
      text: "হঠাৎ রহমান চাচা চিন্তিত, “পার্সেল-লকারের কোড ভুলে গেছি! শুধু মনে আছে — এই পাঁচটা কার্ড দিয়ে বানানো সবচেয়ে ছোট পাঁচ অঙ্কের সংখ্যা।” রনি তাড়াতাড়ি বলে, “০১৩৬৮!” মিতু মাথা নাড়ে, “তাহলে তো সংখ্যাটা পাঁচ অঙ্কেরই থাকে না।”",
      q: ["লকারের কোড কোনটি?", ["১০৩৬৮", "০১৩৬৮", "১৩৬৮০", "১০৮৬৩"], "০ প্রথমে বসে না। সবচেয়ে ছোট অশূন্য অঙ্ক ১ আগে, তারপর ০, তারপর ৩, ৬, ৮।"], hint: "০ দিয়ে শুরু করলে অঙ্ক কমে যায়।" },
    { title: "ট্রেন নম্বরের রহস্য", art: art("৭০১ → ৭০৩ → ৭০৫ → ?", "আজকের ট্রেন"),
      text: "লকার খুলতেই ভেতরে একটা চিরকুট: “পরের ট্রেনের নম্বর বলতে পারলে পুরস্কার!” বোর্ডে ট্রেনগুলোর নম্বর একটা নিয়মে বাড়ছে। মিতু আর রনি একসাথে ভাবে — পাশাপাশি দুটো নম্বরের ফারাক কত?",
      q: ["পরের ট্রেনের নম্বর কত?", ["৭০৭", "৭০৬", "৭১০", "৭০৯"], "প্রতিবার ২ করে বাড়ছে: ৭০৫ + ২ = ৭০৭।"], hint: "৭০১ থেকে ৭০৩ — কত বাড়ল?" },
  ];

  function games(ctx, JBX) {
    return [
      { name: "ঘর চেনো", icon: "🎯", desc: "৬০ সেকেন্ডে যত পারো: রঙিন অঙ্কটি কোন ঘরে বসেছে?", run: (box) => JBX.timed(box, { ctx, best: "best:c4m1-place", intro: "সংখ্যার একটি অঙ্ক রঙিন থাকবে — সেটি কোন ঘরে, তাড়াতাড়ি বেছে নাও!", make: () => {
        const n = randN(rnd(5, 8)), s = String(n), i = rnd(0, s.length - 1), place = PLACES[s.length - 1 - i];
        const shown = [...commaBD(n)]; let k = -1; const html = shown.map((c) => (c === "," ? c : (k += 1, k === i ? `<mark>${c}</mark>` : c))).join("");
        const opts = new Set([place]); while (opts.size < 4) opts.add(PLACES[rnd(0, Math.min(7, s.length))]);
        return { q: `<p class="jbt-num">${html}</p>`, opts: sh([...opts]), ans: place, why: `ডান দিক থেকে গুনলে রঙিন অঙ্কটি ${place}-এর ঘরে।` };
      } }) },
      { name: "কমা দৌড়", icon: "⚡", desc: "৬০ সেকেন্ডে যত পারো: দেশীয় রীতিতে ঠিক কমা কোনটিতে?", run: (box) => JBX.timed(box, { ctx, best: "best:c4m1-comma", intro: "একটি সংখ্যা আর চারভাবে কমা — দেশীয় রীতির ঠিকটা বেছে নাও!", make: () => {
        const n = randN(rnd(6, 8)), s = bn(String(n)), ok = commaBD(n);
        const intl = bn(String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","));
        const opts = new Set([ok, intl]); let t = 0; while (opts.size < 4 && t++ < 40) { const r = [...String(n)]; const a1 = rnd(1, r.length - 2), a2 = rnd(a1 + 1, r.length - 1); r.splice(a2, 0, ","); r.splice(a1, 0, ","); opts.add(bn(r.join(""))); }
        return { q: `<p class="jbt-num">${s}</p>`, opts: sh([...opts]), ans: ok, why: `ডান থেকে প্রথমে ৩টি, তারপর ২টি করে: ${ok}` };
      } }) },
      { name: "কথা থেকে অঙ্ক", icon: "🧩", desc: "কথায় লেখা সংখ্যাটিকে অঙ্কের টাইল সাজিয়ে লেখো — শূন্যের ঘর ভুলো না!", run: (box) => {
        const W = "শূন্য এক দুই তিন চার পাঁচ ছয় সাত আট নয় দশ এগারো বারো তেরো চৌদ্দ পনেরো ষোলো সতেরো আঠারো উনিশ বিশ".split(" ");
        const words = (n) => { const k = Math.floor(n / 1e7), l = Math.floor(n / 1e5) % 100, h = Math.floor(n / 1e3) % 100, sh2 = Math.floor(n / 100) % 10, r = n % 100; return [k && W[k] + " কোটি", l && W[l] + " লক্ষ", h && W[h] + " হাজার", sh2 && W[sh2] + "শত", r && W[r]].filter(Boolean).join(" "); };
        const mk = () => { const parts = [rnd(1, 9) * 1e7 * (Math.random() < .5 ? 1 : 0), rnd(0, 20) * 1e5, rnd(0, 20) * 1e3, rnd(0, 9) * 100, rnd(0, 20)]; let n = parts.reduce((a, b) => a + b, 0); if (n < 1e5) n += rnd(1, 9) * 1e5; return n; };
        const items = Array.from({ length: 6 }, () => { const n = mk(); return { prompt: `“${words(n)}” — অঙ্কে লেখো (বাঁ থেকে ডানে টাইল ছোঁও)`, parts: [...bn(String(n))], hint: `ঠিক উত্তর ${commaBD(n)}। খালি ঘরে ০ বসাতে হয়। ↺ চেপে আবার সাজাও।` }; });
        JBX.tiles(box, { ctx, items, lang: "bn" });
      } },
    ];
  }

  window.JB_PLAY["c4-math-1"] = { story: STORY, games, storyEnd: "<p>রহমান চাচা দুজনকে “সংখ্যা-গোয়েন্দা” ব্যাজ দিলেন! 🕵️ গল্পের প্রতিটি পাতায় এই অধ্যায়ের একটি করে পাঠ লুকিয়ে ছিল — খুঁজে পেয়েছ?</p>" };
})();

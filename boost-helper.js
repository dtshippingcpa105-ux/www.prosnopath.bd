// অধ্যায়ভিত্তিক প্রশ্ন বাড়ানোর সহায়ক (৫০ MCQ, ২০ সংক্ষিপ্ত, ১০ সৃজনশীল লক্ষ্য)। সব প্রশ্ন প্রশ্নপাঠের নিজস্ব লেখা।
// BOOST(noteId, { mcq: [[প্রশ্ন, [সঠিক, ভুল, ভুল, ভুল], ব্যাখ্যা]], short: [[প্রশ্ন, উত্তর, নম্বর]], cq: [[উদ্দীপক, [[ক, উত্তর], [খ, উত্তর], [গ, উত্তর], [ঘ, উত্তর]]]] })
// MCQ-তে প্রথম বিকল্পটি সঠিক; অবস্থান প্রশ্নভেদে ঘোরানো হয়। একই প্রশ্ন আগে থাকলে বাদ যায়।
(function () {
  const norm = (t) => String(t).replace(/[\s?？।,.:;'"‘’“”!—-]/g, "");
  const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.codePointAt(0)) >>> 0, 11);
  const fixedLast = /সবগুলো|সব কটি|কোনোটিই|উভয়|i, ii ও iii|All of|None of/;
  window.BOOST = function (id, data) {
    if (data.cq && data.cq.length) {
      window.CREATIVE_QUESTIONS = window.CREATIVE_QUESTIONS || {};
      const list = (window.CREATIVE_QUESTIONS[id] = window.CREATIVE_QUESTIONS[id] || []);
      const seenStem = new Set(list.map((x) => norm(x.stem)));
      for (const [stem, parts] of data.cq) if (!seenStem.has(norm(stem))) { seenStem.add(norm(stem)); list.push({ stem, parts }); }
    }
    if (typeof STUDY_CHAPTERS === "undefined") return;
    const chapter = STUDY_CHAPTERS.find((c) => c.id === id);
    if (!chapter) { if (typeof console !== "undefined") console.warn("BOOST: অধ্যায় পাওয়া যায়নি", id); return; }
    chapter.mcq = chapter.mcq || [];
    chapter.short = chapter.short || [];
    const seen = new Set(chapter.mcq.map((m) => norm(m.q)));
    for (const [q, opts, explain] of data.mcq || []) {
      if (seen.has(norm(q))) continue;
      seen.add(norm(q));
      const n = opts.length;
      const shift = fixedLast.test(opts.join(" ")) ? 0 : hash(q) % n;
      chapter.mcq.push({ q, options: opts.map((_, i) => opts[(i + shift) % n]), answer: (n - shift) % n, explain: explain || "" });
    }
    const seenS = new Set(chapter.short.map((m) => norm(m.q)));
    for (const [q, solution, marks] of data.short || []) {
      if (seenS.has(norm(q))) continue;
      seenS.add(norm(q));
      chapter.short.push({ q, marks: marks || 2, solution });
    }
  };
})();

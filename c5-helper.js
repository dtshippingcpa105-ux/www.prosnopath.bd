// শ্রেণিভিত্তিক অধ্যায়-নোট ও অনুশীলনী যোগ করার সহায়ক (৫ম, ৬ষ্ঠ…)।
// প্রতিটি MCQ-তে প্রথম বিকল্পটি সঠিক লেখা হয়; এখানে নির্দিষ্ট ক্রমে এলোমেলো করে সঠিক উত্তরের অবস্থান বদলানো হয়।
window.C5_ADD = function (subjectId, book, list) { window.STUDY_ADD("c5", "পঞ্চম", subjectId, book, list); };
window.STUDY_ADD = function (classId, classWord, subjectId, book, list) {
  if (typeof STUDY_CHAPTERS === "undefined") return;
  const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 17);
  for (const [number, chapter, goal, keyPoints, commonMistake, mcq, short, pages] of list) {
    STUDY_CHAPTERS.push({
      id: classId + "-" + subjectId + "-" + number, number, classId, subjectId, chapter, goal, keyPoints, commonMistake,
      source: { label: "এনসিটিবি · " + classWord + " শ্রেণির " + book.name, url: book.url, pages },
      mcq: mcq.map(([q, opts, explain]) => {
        const shift = hash(q) % opts.length;
        const options = opts.map((_, i) => opts[(i + shift) % opts.length]);
        return { q, options, answer: (opts.length - shift) % opts.length, explain: explain || "" };
      }),
      short: short.map(([q, solution, marks]) => ({ q, marks: marks || 2, solution }))
    });
  }
};

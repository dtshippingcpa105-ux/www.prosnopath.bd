// এসএসসি মডেল টেস্ট: ২০২৭ সালের এসএসসির (জাতীয় শিক্ষাক্রম ২০১২, পূর্ণ সিলেবাস) প্রশ্নকাঠামো অনুযায়ী সেট।
// বহুনির্বাচনি অংশ প্রশ্নপাঠের অধ্যায়ভিত্তিক ভান্ডার থেকে এমনভাবে নেওয়া হয় যাতে দুই সেটে প্রশ্ন পুনরাবৃত্তি না হয়।
// সৃজনশীল ও লিখিত অংশ ssc-model-*.js ফাইলগুলোতে (SSC_CONTENT) লেখা।
const SSC_MODELS = (() => {
  const content = window.SSC_CONTENT ?? {};
  const bn = (n) => String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);
  const notesOf = (subject) => STUDY_CHAPTERS.filter((note) => note.classId === "c9" && note.subjectId === subject)
    .sort((a, b) => a.number - b.number);

  // প্রতিটি অধ্যায় থেকে পালাক্রমে প্রশ্ন; সেট ১ জোড় অবস্থানের, সেট ২ বিজোড় অবস্থানের প্রশ্ন পায়
  function pickMcq(subject, setIndex, count, sets = 2) {
    const notes = notesOf(subject);
    const picked = [];
    for (let round = 0; picked.length < count && round < 20; round++) {
      for (const note of notes) {
        const item = note.mcq[setIndex + round * sets];
        if (!item || picked.length >= count) continue;
        picked.push({ type: "mcq", classId: "c9", subjectId: subject, chapter: note.chapter, marks: 1,
          q: item.q, options: item.options, answer: item.answer, explain: item.explain,
          reference: note.number + ". " + note.chapter });
      }
    }
    if (picked.length < count) console.warn("SSC model: not enough MCQ for", subject, picked.length, count);
    const order = new Map(notes.map((note, i) => [note.chapter, i]));
    return picked.sort((a, b) => order.get(a.chapter) - order.get(b.chapter));
  }

  // সেটের নিজস্ব বহুনির্বাচনি প্রশ্ন (সঠিক উত্তর লেখা থাকে প্রথম বিকল্পে; এখানে নির্দিষ্ট ক্রমে ছড়িয়ে দেওয়া হয়)
  const spots = [2, 0, 3, 1, 1, 3, 0, 2, 3, 2, 0, 1];
  function ownMcq(subject, list) {
    return list.map(([chapter, q, options, explain], i) => {
      const rest = options.slice(1), answer = spots[i % spots.length];
      rest.splice(answer, 0, options[0]);
      return { type: "mcq", classId: "c9", subjectId: subject, chapter, marks: 1, q, options: rest, answer, explain, reference: chapter };
    });
  }

  const codes = { bangla1: 101, bangla2: 102, english1: 107, english2: 108, math: 109, bgs: 150, ict: 154,
    physics: 136, chemistry: 137, biology: 138 };
  const base = (subject, number, groups, totalMarks, minutes, extra) => ({
    id: "ssc-" + subject + "-" + number, level: "ssc", subject, number, subjectCode: codes[subject],
    minutes, totalMarks, groups, ...extra });

  const papers = [];
  // ১. সৃজনশীল + বহুনির্বাচনি বিষয়
  const cqSpecs = {
    bangla1: { mcq: 30, answer: 7, minutes: 180, mcqMinutes: 30 },
    math: { mcq: 30, answer: 7, minutes: 180, mcqMinutes: 30 },
    bgs: { mcq: 30, answer: 7, minutes: 180, mcqMinutes: 30 },
    physics: { mcq: 25, answer: 5, minutes: 180, mcqMinutes: 25 },
    chemistry: { mcq: 25, answer: 5, minutes: 180, mcqMinutes: 25 },
    biology: { mcq: 25, answer: 5, minutes: 180, mcqMinutes: 25 }
  };
  for (const [subject, spec] of Object.entries(cqSpecs)) {
    for (const [index, set] of (content[subject] ?? []).entries()) {
      const cqTotal = spec.answer * 10;
      const theory = spec.mcq + cqTotal;
      const mcqs = set.mcq ? ownMcq(subject, set.mcq) : pickMcq(subject, index, spec.mcq);
      if (mcqs.length !== spec.mcq) console.warn("SSC model: MCQ count", subject, index + 1, mcqs.length);
      let start = 1;
      const cqGroups = set.sections.map((section, i) => {
        const group = { label: (i === 0 ? "খ অংশ · সৃজনশীল প্রশ্ন" : "") + (section.title ? (i === 0 ? " · " : "") + section.title : ""),
          start, items: section.items, note: section.note };
        start += section.items.length;
        return group;
      });
      if (cqGroups.length === 1) { cqGroups[0].answer = spec.answer; cqGroups[0].marks = 10; delete cqGroups[0].note; }
      const cqCount = cqGroups.reduce((n, g) => n + g.items.length, 0);
      papers.push(base(subject, index + 1, [
        { label: "ক অংশ · বহুনির্বাচনি প্রশ্ন (সময় " + bn(spec.mcqMinutes) + " মিনিট)", start: 1, count: spec.mcq, marks: 1, items: mcqs },
        ...cqGroups
      ], theory, spec.minutes, {
        summary: (spec.mcq === 25 ? "তত্ত্বীয় অংশ " + bn(theory) + " নম্বর (ব্যবহারিক ২৫ আলাদা): " : "")
          + bn(spec.mcq) + "টি বহুনির্বাচনি এবং " + bn(cqCount) + "টি সৃজনশীল প্রশ্ন থেকে " + bn(spec.answer) + "টির উত্তর · ",
        instructions: "ক অংশের " + bn(spec.mcq) + "টি বহুনির্বাচনি প্রশ্নের উত্তর " + bn(spec.mcqMinutes)
          + " মিনিটে আলাদা উত্তরপত্রে দাও। খ অংশে " + bn(cqCount) + "টি সৃজনশীল প্রশ্ন থেকে "
          + (set.rule || "যেকোনো " + bn(spec.answer) + "টি") + " প্রশ্নের উত্তর দাও। ডান পাশের সংখ্যা প্রশ্নের পূর্ণমান জ্ঞাপক।",
        keyInstructions: "সৃজনশীল প্রশ্নের নম্বর বোর্ডের নিয়মে: ক জ্ঞান ১, খ অনুধাবন ২, গ প্রয়োগ ৩, ঘ উচ্চতর দক্ষতা ৪। নমুনা উত্তরের মূল ধারণা মিললে নিজস্ব ভাষার উত্তরও পূর্ণ নম্বর পাবে।"
      }));
    }
  }

  // ২. তথ্য ও যোগাযোগ প্রযুক্তি: তত্ত্বীয় অংশে শুধু ২৫টি বহুনির্বাচনি (ব্যবহারিক ২৫ আলাদা)
  for (const index of [0, 1]) {
    papers.push(base("ict", index + 1, [
      { label: "বহুনির্বাচনি প্রশ্ন", start: 1, count: 25, marks: 1, items: pickMcq("ict", index, 25) }
    ], 25, 25, {
      summary: "তত্ত্বীয় অংশ: ২৫টি বহুনির্বাচনি প্রশ্ন (ব্যবহারিক ২৫ নম্বর আলাদা) · ",
      instructions: "সব প্রশ্নের উত্তর দাও। প্রতিটি প্রশ্নের মান ১। সঠিক উত্তরের বৃত্ত বলপয়েন্ট কলম দিয়ে সম্পূর্ণ ভরাট করো।",
      keyInstructions: "প্রতিটি সঠিক উত্তরের জন্য ১ নম্বর।"
    }));
  }

  // ৩. বাংলা ২য় পত্র: ৩০টি বহুনির্বাচনি (ব্যাকরণ) + ৭০ নম্বরের নির্মিতি
  for (const [index, set] of (content.bangla2 ?? []).entries()) {
    papers.push(base("bangla2", index + 1, [
      { label: "ক অংশ · বহুনির্বাচনি প্রশ্ন (সময় ৩০ মিনিট)", start: 1, count: 30, marks: 1, items: pickMcq("bangla2", index, 30) },
      { label: "খ অংশ · রচনামূলক (নির্মিতি)", start: 1, items: set.items }
    ], 100, 180, {
      summary: "৩০টি বহুনির্বাচনি (ব্যাকরণ) ও ৭০ নম্বরের নির্মিতি · ",
      instructions: "ক অংশের ৩০টি বহুনির্বাচনি প্রশ্নের উত্তর ৩০ মিনিটে দাও। খ অংশে প্রতিটি প্রশ্নের বিকল্পগুলো থেকে একটি করে উত্তর দাও।",
      keyInstructions: "প্রতিটি নির্মিতির নমুনা উত্তর একটি বিকল্পের জন্য দেওয়া; অন্য বিকল্পের উত্তর একই নম্বর বণ্টনে মূল্যায়ন করো।"
    }));
  }

  // ৪. ইংরেজি ১ম ও ২য় পত্র: সম্পূর্ণ লিখিত, ১০০ নম্বর
  for (const subject of ["english1", "english2"]) {
    for (const [index, set] of (content[subject] ?? []).entries()) {
      papers.push(base(subject, index + 1, set.groups, 100, 180, {
        summary: (subject === "english1" ? "Reading ৫০ ও Writing ৫০" : "Grammar ৬০ ও Writing ৪০") + " নম্বর · ",
        instructions: "Answer all the questions. Figures in the right margin indicate full marks.",
        keyInstructions: "Accept any correct alternative answer. Follow the marking guide for writing tasks."
      }));
    }
  }
  return papers;
})();

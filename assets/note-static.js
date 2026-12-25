// নোট পাতার যে অংশ ব্রাউজারে (notes.js) ও বিল্ডের সময় (make-note-meta.mjs) একইভাবে তৈরি হয়।
// একই কোড দুই জায়গায় চলে, তাই জাভাস্ক্রিপ্ট চলার আগে ও পরে পাতার লেখা মিলে যায়।
(function (root) {
  const letters = ["ক", "খ", "গ", "ঘ", "ঙ"];
  const MCQ_SHOWN = 10;

  function shortQuestions(note, h) {
    const items = (note.short ?? []).filter((item) => item?.q && item?.solution);
    if (!items.length) return "";
    return '<section class="note-section note-short" aria-labelledby="noteShortTitle"><h2 id="noteShortTitle">সংক্ষিপ্ত প্রশ্ন ও উত্তর</h2>'
      + '<p class="muted">আগে নিজে খাতায় উত্তর লিখুন, তারপর খুলে মিলিয়ে নিন।</p>'
      + items.map((item, n) => '<details class="short-item"><summary><strong>' + h.bn(n + 1) + '.</strong> ' + h.escape(item.q)
        + (item.marks ? ' <span class="creative-marks">' + h.bn(item.marks) + '</span>' : '') + '</summary>'
        + '<p><strong>উত্তর:</strong> ' + h.escape(item.solution) + '</p></details>').join("")
      + '</section>';
  }

  function mcqPractice(note, h) {
    const items = (note.mcq ?? []).filter((item) => !item.useFigure && item.options?.[item.answer] !== undefined).slice(0, MCQ_SHOWN);
    if (!items.length) return "";
    const total = (note.mcq ?? []).length;
    return '<section class="note-section note-mcq-list" aria-labelledby="noteMcqTitle"><h2 id="noteMcqTitle">বহুনির্বাচনি প্রশ্ন (উত্তরসহ)</h2>'
      + '<p class="muted">এই অধ্যায়ের ' + h.bn(total) + 'টি প্রশ্নের প্রথম ' + h.bn(items.length) + 'টি। সবগুলো কুইজে অনুশীলন করুন।</p>'
      + '<details><summary>প্রশ্ন ও উত্তর দেখুন</summary><ol>'
      + items.map((item) => '<li><p>' + h.escape(item.q) + '</p><p class="mcq-options">'
        + item.options.map((text, i) => letters[i] + '. ' + h.escape(text)).join(" &nbsp; ") + '</p>'
        + '<p><strong>উত্তর:</strong> ' + letters[item.answer] + '. ' + h.escape(item.options[item.answer])
        + (item.explain ? ' — ' + h.escape(item.explain) : '') + '</p></li>').join("")
      + '</ol></details></section>';
  }

  root.NoteStatic = { shortQuestions, mcqPractice };
})(typeof window !== "undefined" ? window : globalThis);

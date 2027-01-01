(() => {
  const index = PB.id("noteIndex");
  const detail = PB.id("noteDetail");
  const filters = PB.id("noteFilters");
  const cards = PB.id("noteCards");
  const escape = PB.escape;
  const notesUrl = PB.href("notes.html");
  const params = PB.params();
  const classId = params.get("class");
  const catalog = STUDY_CHAPTERS.filter((note) => !classId || note.classId === classId);
  const subjects = [...new Set(catalog.map((note) => note.subjectId))];
  const pathNote = /^\/notes\/([a-z0-9-]+)\/?$/.exec(location.pathname)?.[1];
  const requestedNote = pathNote || params.get("note");
  const current = STUDY_CHAPTERS.find((note) => note.id === requestedNote);

  const scholarshipSubjects = ["science", "math", "bgs"];
  const scholarship = (subject) => PB.href("paper-builder.html", { exam: subject + "-britti-1" });

  const readKey = "proshnopath-notes-read-v1";
  function readMap() {
    try { return JSON.parse(localStorage.getItem(readKey)) ?? {}; } catch { return {}; }
  }
  function setRead(id, value) {
    const map = readMap();
    if (value) map[id] = new Date().toISOString().slice(0, 10); else delete map[id];
    try { localStorage.setItem(readKey, JSON.stringify(map)); } catch { /* সংরক্ষণ না হলেও চলবে */ }
  }
  const letters = ["ক", "খ", "গ", "ঘ", "ঙ"];

  function readingMinutes(note) {
    const text = [note.goal, ...note.keyPoints, note.example?.prompt, ...(note.example?.steps ?? []), ...(note.examples ?? []).flatMap((ex) => [ex.title, ex.prompt, ...ex.steps, ex.answer]), note.commonMistake, ...(note.tips ?? []),
      ...(note.tables ?? []).flatMap((t) => t.rows.flat())].join(" ");
    return Math.max(3, Math.round(text.length / 550));
  }

  function keyPointList(note) {
    const important = new Set(note.important ?? []);
    return "<ul>" + note.keyPoints.map((item, i) => important.has(i)
      ? '<li class="note-important"><span class="note-star">★ পরীক্ষায় গুরুত্বপূর্ণ</span> ' + escape(item) + "</li>"
      : "<li>" + escape(item) + "</li>").join("") + "</ul>";
  }

  function quickCheck(note) {
    const pool = (note.mcq ?? []).filter((item) => !item.useFigure);
    if (!pool.length) return "";
    const picked = [...pool].sort(() => Math.random() - .5).slice(0, 3);
    return '<section class="note-section note-check" aria-labelledby="noteCheckTitle"><h2 id="noteCheckTitle">ঝটপট যাচাই</h2>'
      + '<p class="muted">নোট পড়া শেষ? ' + PB.bn(picked.length) + 'টি প্রশ্নে নিজেকে যাচাই করুন।</p>'
      + picked.map((item, n) => '<div class="note-check-item" data-answer="' + item.answer + '" data-explain="' + escape(item.explain ?? "") + '">'
        + '<p><strong>' + PB.bn(n + 1) + '.</strong> ' + escape(item.q) + '</p><div class="q-options">'
        + item.options.map((text, i) => '<button type="button" class="option" data-option="' + i + '"><span>' + letters[i] + '. ' + escape(text) + '</span></button>').join("")
        + '</div><p class="note-check-explain" hidden></p></div>').join("")
      + '<p class="note-check-score" id="noteCheckScore" role="status"></p></section>';
  }

  // অধ্যায়ের ভিডিও পাঠ (NOTE_VIDEOS)
  function lessonVideo(note) {
    const v = (window.NOTE_VIDEOS || {})[note.id];
    if (!v) return "";
    return '<section class="note-section note-video" id="video" aria-labelledby="noteVideoTitle"><h2 id="noteVideoTitle">🎬 ভিডিও পাঠ (' + escape(v.length) + ' মিনিট)</h2>'
      + '<p class="muted">' + (v.practice ? 'ভিডিওতে "এবার তুমি করো" এলে ভিডিও থামিয়ে খাতায় অঙ্কটি করো, তারপর মিলিয়ে নাও।' : 'পুরো অধ্যায় এক নজরে: মূল কথা, চিত্র, কুইজ ও লেখার প্রশ্ন।') + '</p>'
      + '<video controls preload="none" playsinline poster="' + escape(v.poster) + '" src="' + escape(v.src) + '"></video></section>';
  }

  // চলমান ও ছোঁয়া-যায় এমন চিত্র (NOTE_DIAGRAMS)
  function diagram(note) {
    const d = (window.NOTE_DIAGRAMS || {})[note.id];
    if (!d) return "";
    return '<section class="note-section note-diagram" aria-labelledby="noteDiagramTitle"><h2 id="noteDiagramTitle">চিত্রে দেখি: ' + escape(d.title) + '</h2>'
      + '<p class="muted">' + escape(d.intro) + '</p><div class="diagram-stage">' + d.svg + '</div>'
      + '<div class="diagram-bar">' + (d.animated ? '<button type="button" class="btn btn-primary" id="diagramPlay">▶ চালাও</button>' : '')
      + '<p class="diagram-info" id="diagramInfo" aria-live="polite">ছবির যেকোনো অংশে চাপ দাও, তার নাম ও কাজ এখানে দেখাবে।</p></div></section>';
  }
  function wireDiagram(note) {
    const d = (window.NOTE_DIAGRAMS || {})[note.id];
    const stage = detail.querySelector(".diagram-stage");
    if (!d || !stage) return;
    const svg = stage.querySelector("svg");
    const info = PB.id("diagramInfo");
    for (const el of svg.querySelectorAll("[data-part]")) {
      if (el.parentElement.closest("[data-part]")?.dataset.part === el.dataset.part) continue;
      const part = d.parts[el.dataset.part];
      if (!part) continue;
      el.setAttribute("tabindex", "0"); el.setAttribute("role", "button"); el.setAttribute("aria-label", part[0]);
    }
    const show = (el) => {
      const part = d.parts[el.dataset.part];
      if (!part) return;
      svg.querySelectorAll(".is-picked").forEach((x) => x.classList.remove("is-picked"));
      svg.querySelectorAll('[data-part="' + el.dataset.part + '"]').forEach((x) => x.classList.add("is-picked"));
      info.innerHTML = "<strong>" + escape(part[0]) + ":</strong> " + escape(part[1]);
    };
    svg.addEventListener("click", (event) => { const el = event.target.closest("[data-part]"); if (el) show(el); });
    svg.addEventListener("keydown", (event) => {
      if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-part]")) { event.preventDefault(); show(event.target); }
    });
    const play = PB.id("diagramPlay");
    const run = () => {
      for (const item of d.start || []) {
        const [id, delay] = item.split("@");
        const anim = svg.querySelector("#" + id);
        if (anim?.beginElement) setTimeout(() => anim.beginElement(), (Number(delay) || 0) * 1000);
      }
    };
    play?.addEventListener("click", () => { svg.setCurrentTime?.(0); run(); play.textContent = "↻ আবার চালাও"; });
    // যারা কম নড়াচড়া পছন্দ করেন, তাঁদের জন্য অ্যানিমেশন নিজে থেকে চলে না; বোতাম চাপলে চলে।
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
      const seen = new IntersectionObserver((entries) => { if (entries[0].isIntersecting) { seen.disconnect(); run(); if (play) play.textContent = "↻ আবার চালাও"; } }, { threshold: 0.5 });
      seen.observe(stage);
    }
  }

  // সূত্র সহজ করে বুঝি: সহজ কথায়, কেন সত্য, মনে রাখার কৌশল, মুখস্থ নাকি বের করে নেওয়া যায়
  function formulaCards(note) {
    const cards = note.formulaCards;
    if (!cards?.length) return "";
    const badge = (c) => c.memorize === "must"
      ? '<span class="fc-badge fc-must">মুখস্থ রাখো</span>'
      : '<span class="fc-badge fc-derive">ভুলে গেলে বের করে নাও</span>';
    return '<section class="note-section formula-cards" aria-labelledby="fcTitle"><h2 id="fcTitle">সূত্র সহজ করে বুঝি</h2>'
      + '<p class="muted">প্রতিটি সূত্র আগে বুঝে নাও, তারপর মনে রাখো। "মুখস্থ রাখো" চিহ্নের সূত্রগুলো পরীক্ষায় সরাসরি লাগে; বাকিগুলো বুঝলে নিজেই বের করে নেওয়া যায়।</p>'
      + cards.map((c, i) => '<article class="fc-card"><div class="fc-head"><span class="fc-name">' + PB.bn(i + 1) + '. ' + escape(c.name) + '</span>' + badge(c) + '</div>'
        + '<p class="fc-formula">' + escape(c.f) + '</p>'
        + (c.svg ? '<figure class="fc-figure">' + c.svg + '</figure>' : '')
        + '<dl class="fc-parts"><div><dt>সহজ কথায়</dt><dd>' + escape(c.plain) + '</dd></div>'
        + '<div><dt>কেন সত্য</dt><dd>' + escape(c.why) + '</dd></div>'
        + '<div class="fc-trick"><dt>মনে রাখার কৌশল</dt><dd>' + escape(c.trick) + '</dd></div></dl></article>').join("")
      + '<div class="fc-recall"><h3>নিজেকে যাচাই: সূত্রটা মনে আছে?</h3><p class="muted">নাম দেখে খাতায় সূত্রটা লেখো, তারপর খুলে মিলিয়ে নাও।</p>'
      + cards.map((c) => '<details><summary>' + escape(c.name) + '</summary><p class="fc-formula">' + escape(c.f) + '</p></details>').join("")
      + '</div></section>';
  }

  // অধ্যায়ভিত্তিক সৃজনশীল প্রশ্ন: উদ্দীপক, চার অংশ, প্রতিটির উত্তর ভাঁজ করা থাকে।
  function creative(note) {
    const set = (window.CREATIVE_QUESTIONS || {})[note.id];
    if (!set?.length) return "";
    const marks = ["১", "২", "৩", "৪"];
    return '<section class="note-section note-creative" aria-labelledby="noteCreativeTitle"><h2 id="noteCreativeTitle">সৃজনশীল প্রশ্ন</h2>'
      + '<p class="muted">উদ্দীপক পড়ে আগে নিজে খাতায় উত্তর লিখুন, তারপর নমুনা উত্তর মিলিয়ে নিন। উদ্দীপক ও উত্তর প্রশ্নপাঠের নিজস্ব।</p>'
      + set.map((item, n) => '<article class="creative-item"><p class="creative-stem"><strong>' + (set.length > 1 ? PB.bn(n + 1) + '. ' : '') + 'উদ্দীপক:</strong> ' + escape(item.stem) + '</p>'
        + item.parts.map(([q, a], i) => '<details class="creative-part"><summary><span class="creative-letter">' + letters[i] + '.</span> ' + escape(q)
          + ' <span class="creative-marks">' + marks[i] + '</span></summary><div class="creative-answer"><strong>নমুনা উত্তর:</strong> ' + escape(a) + '</div></details>').join("")
        + '</article>').join("")
      + '</section>';
  }

  // কোন শিক্ষাবর্ষের বই ধরে নোট লেখা হয়েছে। বই বদলালে শুধু এখানে বদলাতে হবে।
  const BOOK_EDITION = { c5: "২০২৫ শিক্ষাবর্ষের পরিমার্জিত সংস্করণ", c6: "২০২৬ শিক্ষাবর্ষ", "c6-bgs": "২০২৫ শিক্ষাবর্ষ", c8: "২০২৬ শিক্ষাবর্ষ", c9: "২০২৫ শিক্ষাবর্ষ থেকে নির্ধারিত সংস্করণ" };
  function citation(note) {
    if (/প্রশ্নকাঠামো/.test(note.source?.label || "")) {
      return '<aside class="note-citation" aria-label="তথ্যসূত্র"><p><strong>তথ্যসূত্র:</strong> ' + escape(note.source.label.replace(/^এনসিটিবি · /, "জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ড (NCTB), ")) + '।</p>'
        + '<p class="muted">অনুচ্ছেদ, ব্যাখ্যা ও প্রশ্ন প্রশ্নপাঠের নিজস্ব লেখা।</p></aside>';
    }
    const book = PB.classById(note.classId).name + "র " + subjectName(note);
    const edition = (BOOK_EDITION[note.classId + "-" + note.subjectId] || BOOK_EDITION[note.classId]);
    const where = [note.number ? "অধ্যায় " + PB.bn(note.number) : "", note.source?.pages ? "পৃষ্ঠা " + note.source.pages : ""].filter(Boolean).join(", ");
    return '<aside class="note-citation" aria-label="তথ্যসূত্র"><p><strong>তথ্যসূত্র:</strong> জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ড (NCTB), '
      + escape(book) + ' পাঠ্যবই' + (edition ? ' (' + escape(edition) + ')' : '') + (where ? ', ' + escape(where) : '') + '।</p>'
      + '<p class="muted">নোট, ব্যাখ্যা ও প্রশ্ন প্রশ্নপাঠের নিজস্ব লেখা। পরীক্ষার উত্তরে পাঠ্যবইয়ের ভাষা অনুসরণ করুন, সন্দেহ হলে শিক্ষকের সাথে মিলিয়ে নিন।</p></aside>';
  }

  function subjectName(note) {
    return SUBJECTS[note.subjectId].name;
  }

  function renderCards(subject) {
    for (const button of filters.querySelectorAll("button")) {
      button.setAttribute("aria-pressed", String(button.dataset.subject === subject));
    }
    cards.innerHTML = catalog.filter((note) => !subject || note.subjectId === subject)
      .map((note) => '<a class="tool-card note-card" href="' + escape(PB.href("notes.html", { note: note.id })) + '">'
        + '<span class="note-subject">' + escape(PB.classById(note.classId).name) + ' · ' + escape(subjectName(note))
        + '</span><h3>' + (note.number ? PB.bn(note.number) + '. ' : '') + escape(note.chapter) + '</h3><p>'
        + escape(note.goal) + '</p><span class="card-link">' + (readMap()[note.id] ? "✓ পড়া হয়েছে · আবার পড়ুন" : "নোট পড়ুন") + '</span></a>').join("")
      || '<p class="status-box">এই শ্রেণি ও বিষয়ের কোনো নোট নেই।</p>';
    for (const link of index.querySelectorAll("[data-scholarship-subject]")) {
      link.hidden = (classId && classId !== "c8") || (subject && subject !== link.dataset.scholarshipSubject);
    }
  }

  function list(tag, items) {
    return "<" + tag + ">" + items.map((item) => "<li>" + escape(item) + "</li>").join("") + "</" + tag + ">";
  }

  function comparison(table) {
    return '<section class="note-section"><div class="note-table" role="region" tabindex="0" aria-label="' + escape(table.title)
      + '"><table><caption>' + escape(table.title) + '</caption><thead><tr>'
      + table.headings.map((heading) => '<th scope="col">' + escape(heading) + '</th>').join("")
      + '</tr></thead><tbody>' + table.rows.map(([label, ...cells]) => '<tr><th scope="row">' + escape(label)
        + '</th>' + cells.map((cell) => '<td>' + escape(cell) + '</td>').join("") + '</tr>').join("")
      + '</tbody></table></div></section>';
  }

  function visualExample(example) {
    return '<section class="note-section science-visual" id="science-visual" tabindex="-1">'
      + '<h2>চিত্রে বাস্তব উদাহরণ</h2><p>' + escape(example.context) + '</p>'
      + PB.figure(example) + '<p>' + escape(example.explanation) + '</p>'
      + '<div class="science-recall"><p><strong>ভেবে দেখো</strong> ' + escape(example.check[0]) + '</p>'
      + '<details><summary>উত্তর মিলিয়ে দেখো</summary><p>' + escape(example.check[1]) + '</p></details></div></section>';
  }

  if (current) {
    const hasPollinationLesson = current.id === "plant-reproduction";
    const visual = SCIENCE_EIGHT_VISUALS[current.id];
    PB.id("notesOverview").hidden = true;
    index.hidden = true;
    detail.hidden = false;
    document.title = (current.number ? "অধ্যায় " + PB.bn(current.number) + ": " : "") + current.chapter + " — " + PB.classById(current.classId).name + " " + subjectName(current) + " | " + SITE.name;
    const selection = { class: current.classId, subject: current.subjectId, chapter: current.chapter };
    const savedQuiz = PB.id("studentNavLink")?.dataset.quizzes?.split(",").includes(current.id);
    const book = STUDY_CHAPTERS.filter((note) => note.classId === current.classId && note.subjectId === current.subjectId && note.number);
    const chapterIndex = book.indexOf(current);
    const neighbors = chapterIndex >= 0 ? [[book[chapterIndex - 1], "আগের অধ্যায়"], [book[chapterIndex + 1], "পরের অধ্যায়"]]
      .filter(([note]) => note) : [];
    const nextLinks = neighbors.length ? '<nav class="actions" aria-label="পাঠ্যবইয়ের অধ্যায়">'
      + neighbors.map(([note, label]) => '<a class="btn btn-secondary" href="'
        + escape(PB.href("notes.html", { note: note.id })) + '">' + label + ' · ' + escape(note.chapter) + '</a>').join("")
      + '</nav>' : '';
    const className = PB.classById(current.classId).name;
    detail.innerHTML = '<nav class="note-breadcrumb muted" aria-label="অবস্থান"><a href="' + escape(PB.href("index.html")) + '">প্রশ্নপাঠ</a> › <a href="'
      + escape(PB.href("notes.html", { class: current.classId })) + '">' + escape(className) + '</a> › <a href="'
      + escape(PB.href("notes.html", { class: current.classId, subject: current.subjectId })) + '">' + escape(subjectName(current)) + '</a></nav>'
      + '<p class="note-subject">' + escape(className) + ' · ' + escape(subjectName(current)) + '</p>'
      + '<h1>' + (current.number ? 'অধ্যায় ' + PB.bn(current.number) + ': ' : '') + escape(current.chapter) + '</h1><p><strong>শিখনলক্ষ্য</strong> ' + escape(current.goal) + '</p>'
      + (current.hook ? '<p class="note-hook"><strong>কেন শিখব?</strong> ' + escape(current.hook) + '</p>' : '')
      + '<p class="muted">প্রশ্নপাঠের নিজস্ব অনুশীলনী। বিষয়শিক্ষকের পর্যালোচনার জন্য প্রস্তুত।</p>'
      + '<div class="note-tools"><span>⏱ প্রায় ' + PB.bn(readingMinutes(current)) + ' মিনিট · ' + PB.bn(current.keyPoints.length) + 'টি মূল ধারণা</span>'
      + '<button type="button" class="btn btn-secondary" id="noteRead" aria-pressed="false">✓ পড়া শেষ চিহ্ন দিন</button>'
      + '<button type="button" class="btn btn-secondary" id="notePrint">🖨️ প্রিন্ট / PDF</button></div>'
      + (hasPollinationLesson ? '<p><a href="#pollination">পরাগায়নের চিত্রপাঠ দেখুন</a></p>' : '')
      + (visual ? '<p><a href="#science-visual">চিত্রসহ বাস্তব উদাহরণ দেখো</a></p>' : '')
      + lessonVideo(current)
      + '<section class="note-section"><h2>মূল ধারণা</h2>' + keyPointList(current) + '</section>'
      + formulaCards(current)
      + diagram(current)
      + (visual ? visualExample(visual) : '')
      + (current.tables ?? []).map(comparison).join("")
      + (current.tips?.length ? '<section class="note-section note-tips"><h2>💡 মনে রাখার কৌশল</h2>' + list("ul", current.tips) + '</section>' : '')
      + PB.figure(current.figure)
      + (current.example ? '<section class="note-section note-example"' + (hasPollinationLesson ? ' id="pollination-types" tabindex="-1"' : '')
        + '><h2>সমাধানসহ উদাহরণ</h2><p>' + escape(current.example.prompt)
        + '</p>' + list("ol", current.example.steps) + '</section>' : '')
      + (current.examples ?? []).map((ex, i) => '<section class="note-section note-example note-worked"><h2>ধাপে ধাপে অংক ' + PB.bn(i + 1) + (ex.title ? ': ' + escape(ex.title) : '') + '</h2><p>' + escape(ex.prompt)
        + '</p>' + list("ol", ex.steps) + (ex.answer ? '<p class="worked-answer"><strong>উত্তর:</strong> ' + escape(ex.answer) + '</p>' : '') + '</section>').join("")
      + '<section class="note-section"><h2>এ ভুলটি এড়ান</h2><p>' + escape(current.commonMistake) + '</p></section>'
      + quickCheck(current)
      + creative(current)
      + (window.NoteStatic ? NoteStatic.shortQuestions(current, PB) + NoteStatic.mcqPractice(current, PB) : '')
      + '<div class="actions"><a class="btn btn-primary" href="' + escape(PB.href("question-bank.html", selection)) + '">অনুশীলনী ও সমাধান</a>'
      + '<a class="btn btn-secondary" href="' + escape(PB.href("quiz.html", selection)) + '">কুইজ দিন</a>'
      + (savedQuiz ? '<a class="btn btn-secondary" href="'
        + escape(PB.href("quiz.html", { student: current.id }) + "#quizWorkspace") + '">আইডিতে ফল সেভ করে কুইজ দিন</a>' : '')
      + '<a class="btn btn-secondary" href="' + escape(PB.href("paper-builder.html", selection)) + '">এই অধ্যায়ের প্রশ্নপত্র</a></div>'
      + citation(current)
      + nextLinks
      + '<p class="source-extra"><a href="' + escape(notesUrl) + '">সব নোট</a>'
      + (chapterIndex >= 0 && current.classId === "c8" && scholarshipSubjects.includes(current.subjectId)
        ? '<a href="' + escape(scholarship(current.subjectId)) + '">পূর্ণ বইয়ের বৃত্তি মডেল সেট</a>' : '')
      + '<a href="' + escape(current.source?.url || PB.href("textbooks.html")) + '">'
      + escape(current.source?.label || "পাঠ্যবইয়ের সরকারি উৎস") + '</a>'
      + (current.source?.pages ? '<span>পাঠ্যবইয়ের পৃষ্ঠা ' + escape(current.source.pages) + '</span>' : '') + '</p>'
      + '<p class="question-feedback"><a href="' + escape(PB.feedbackHref(PB.href("notes.html", { note: current.id })))
      + '">এই নোটে ভুল জানান</a></p>';
    window.ChapterTheme?.apply(current, detail);
    wireDiagram(current);
    if (hasPollinationLesson) {
      const lesson = PB.id("pollinationLesson").content.cloneNode(true);
      lesson.querySelector("[data-pollination-quiz]").href = PB.href("quiz.html", selection);
      detail.querySelector(".note-section").after(lesson);
    }
    const readButton = PB.id("noteRead");
    const showRead = () => {
      const done = Boolean(readMap()[current.id]);
      readButton.setAttribute("aria-pressed", String(done));
      readButton.textContent = done ? "✓ পড়া শেষ হয়েছে" : "✓ পড়া শেষ চিহ্ন দিন";
    };
    readButton.addEventListener("click", () => { setRead(current.id, !readMap()[current.id]); showRead(); });
    showRead();
    PB.id("notePrint").addEventListener("click", () => window.print());
    let checked = 0;
    let right = 0;
    for (const item of detail.querySelectorAll(".note-check-item")) {
      item.addEventListener("click", (event) => {
        const button = event.target.closest("button[data-option]");
        if (!button || item.dataset.done) return;
        item.dataset.done = "1";
        const answer = Number(item.dataset.answer);
        const choice = Number(button.dataset.option);
        PB.showAnswer([...item.querySelectorAll("button[data-option]")], answer, choice);
        const explain = item.querySelector(".note-check-explain");
        if (item.dataset.explain) { explain.textContent = item.dataset.explain; explain.hidden = false; }
        checked += 1;
        if (choice === answer) right += 1;
        const total = detail.querySelectorAll(".note-check-item").length;
        if (checked === total) {
          PB.id("noteCheckScore").textContent = PB.bn(right) + " / " + PB.bn(total) + " সঠিক। "
            + (right === total ? "চমৎকার! পড়া শেষ চিহ্ন দেওয়া হলো।" : "ভুলগুলোর ব্যাখ্যা দেখে নিন, তারপর পুরো কুইজ দিন।");
          if (right === total) { setRead(current.id, true); showRead(); }
        }
      });
    }
    return;
  }

  if (requestedNote) {
    const alert = document.createElement("p");
    alert.className = "status-box";
    alert.textContent = "এই নামে কোনো অধ্যায়ের নোট পাওয়া যায়নি। নিচের তালিকা থেকে বেছে নিন।";
    index.prepend(alert);
  }
  if (classId && subjects.length > 1) {
    // শ্রেণি বাছাই করা থাকলে বিষয়গুলো বইয়ের তাকের মতো দেখায়
    filters.classList.add("art-shelf", "note-art-shelf");
    filters.setAttribute("role", "group");
    filters.innerHTML = '<button type="button" class="shelf-all" data-subject="" aria-pressed="false">সব বই<span>' + PB.bn(catalog.length) + 'টি অধ্যায়</span></button>'
      + subjects.map((id) => PB.bigCover(id, PB.bn(catalog.filter((n) => n.subjectId === id).length) + 'টি অধ্যায়', "", true)).join("");
  } else {
    filters.innerHTML = [["", "সব বিষয়"], ...subjects.map((id) => [id, SUBJECTS[id].name])]
      .map(([id, name]) => '<button type="button" class="btn btn-secondary" data-subject="' + escape(id)
        + '" aria-pressed="false">' + escape(name) + "</button>").join("");
  }
  const extraLinks = document.createElement("div");
  extraLinks.className = "actions note-filters";
  filters.after(extraLinks);
  filters.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-subject]");
    if (button) renderCards(button.dataset.subject);
  });
  for (const subject of scholarshipSubjects) {
    const modelLink = document.createElement("a");
    modelLink.className = "btn btn-secondary";
    modelLink.href = scholarship(subject);
    modelLink.dataset.scholarshipSubject = subject;
    modelLink.textContent = "৮ম শ্রেণির " + SUBJECTS[subject].name + " · বৃত্তি মডেল প্রশ্নপত্র";
    extraLinks.append(modelLink);
  }
  const initial = params.get("subject");
  renderCards(subjects.includes(initial) ? initial : "");
})();

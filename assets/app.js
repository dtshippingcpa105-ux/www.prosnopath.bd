// পুরোনো GitHub ঠিকানা থেকে এলে একই পাতার নতুন ঠিকানায় পাঠানো হয়।
if (location.hostname.endsWith("github.io")) {
  const page = location.pathname.replace(/^\/www\.prosnopath\.bd/, "") || "/";
  location.replace("https://prosnopath.com" + page + location.search + location.hash);
}

const PB = {
  id(id) {
    return document.getElementById(id);
  },

  bn(number) {
    return String(number).replace(/\d/g, (digit) => "০১২৩৪৫৬৭৮৯"[digit]);
  },

  escape(value) {
    const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return String(value).replace(/[&<>"']/g, (character) => entities[character]);
  },

  normalize(value) {
    return String(value).normalize("NFC").toLowerCase()
      .replace(/[০-৯]/g, (digit) => "০১২৩৪৫৬৭৮৯".indexOf(digit))
      .replace(/[\u200b-\u200d\ufeff]/g, "")
      .replace(/[^\p{L}\p{M}\p{N}]+/gu, " ").trim();
  },

  matches(value, term) {
    const text = this.normalize(value);
    return this.normalize(term).split(" ").every((word) => text.includes(word));
  },

  href(page, filters = {}) {
    // অধ্যায়ের নোটের নিজস্ব ঠিকানা: /notes/<id>
    const keys = Object.keys(filters).filter((key) => filters[key]);
    if (page === "notes.html" && !window.PP_ROUTES && keys.length === 1 && keys[0] === "note" && /^[a-z0-9-]+$/.test(filters.note)
      && /^https?:$/.test(location.protocol)) return "/notes/" + filters.note;
    const route = window.PP_ROUTES?.[page] || page;
    const params = new URLSearchParams();
    const prefix = window.PP_ROUTES ? "pp_" : "";
    for (const [key, value] of Object.entries(filters)) {
      if (value) params.set(prefix + key, value);
    }
    if (!params.size) return route;
    return route + (route.includes("?") ? "&" : "?") + params;
  },

  params() {
    const params = new URLSearchParams(location.search);
    if (window.PP_ROUTES) {
      for (const [key, value] of [...params]) {
        if (key.startsWith("pp_")) params.set(key.slice(3), value);
      }
    }
    return params;
  },

  // প্রশ্নপাঠের নিজস্ব বই-কার্ড: বিষয়ের রং ও আইকন। পাঠ্যবইয়ের আসল প্রচ্ছদ ব্যবহার করা হয় না।
  bookStyle(subjectId) {
    const base = String(subjectId).replace(/\d+$/, "");
    const styles = {
      bangla: ["#9f2f3f", "#d9546a", "অ"], english: ["#24486f", "#4a7fb5", "Aa"], math: ["#1f6b44", "#3fa36b", "π"],
      highermath: ["#245a3a", "#5aa06f", "∫"], science: ["#16697a", "#38a3b8", "atom"], physics: ["#2f4c94", "#5b7fd6", "atom"],
      chemistry: ["#5e3a8c", "#9b6fd0", "flask"], biology: ["#3f7323", "#79b04b", "leaf"], bgs: ["#a2600f", "#e09a3c", "globe"],
      religion: ["#155e4f", "#3c9c85", "moon"], ict: ["#2d3e50", "#5d7a96", "screen"], agriculture: ["#5b7a1c", "#9cbc3f", "sprout"],
      gscience: ["#16707a", "#3fb0b8", "heart"], geography: ["#22705a", "#4fae8a", "globe"], history: ["#8a4a1c", "#c98a4a", "pillar"],
      civics: ["#2f4a8a", "#5f7fcf", "scale"], economics: ["#8f6410", "#d9a53a", "chart"], accounting: ["#2d5a86", "#5a8ac0", "ledger"],
      finance: ["#1f6a46", "#4fa874", "chart"], business: ["#b4472a", "#e07a4a", "bulb"]
    };
    return styles[base] || ["#3c4a63", "#7a8aa6", "book"];
  },

  bookIcon(name) {
    const icons = {
      atom: '<circle cx="24" cy="24" r="3.2" fill="currentColor"/><ellipse cx="24" cy="24" rx="17" ry="6.5"/><ellipse cx="24" cy="24" rx="17" ry="6.5" transform="rotate(60 24 24)"/><ellipse cx="24" cy="24" rx="17" ry="6.5" transform="rotate(-60 24 24)"/>',
      flask: '<path d="M19 7h10M21 7v12L11 37a4 4 0 0 0 3.5 6h19a4 4 0 0 0 3.5-6L27 19V7"/><path d="M15 31h18"/>',
      leaf: '<path d="M10 38C10 20 22 9 39 9c0 18-11 29-29 29Z"/><path d="M10 38 30 18"/>',
      globe: '<circle cx="24" cy="24" r="16"/><path d="M8 24h32M24 8c-6 5-6 27 0 32M24 8c6 5 6 27 0 32"/>',
      moon: '<path d="M30 8a16 16 0 1 0 10 25A13 13 0 0 1 30 8Z"/><path d="m35 13 1.5 3 3 .5-2.2 2 .6 3-2.9-1.5-2.8 1.5.5-3-2.2-2 3-.5Z" fill="currentColor"/>',
      screen: '<rect x="7" y="10" width="34" height="22" rx="2"/><path d="M18 40h12M24 32v8"/>',
      sprout: '<path d="M24 40V22M24 24c0-8-6-12-14-12 0 8 6 12 14 12ZM24 22c0-7 5-11 13-11 0 7-5 11-13 11Z"/><path d="M14 40h20"/>',
      heart: '<path d="M24 40C13 32 7 26 7 18a8 8 0 0 1 17-4 8 8 0 0 1 17 4c0 8-6 14-17 22Z"/><path d="M9 24h9l3-5 4 9 3-4h11"/>',
      pillar: '<path d="M8 14 24 6l16 8Z"/><path d="M10 14h28M10 40h28M14 14v26M24 14v26M34 14v26"/>',
      scale: '<path d="M24 8v32M16 40h16M10 14h28"/><path d="M10 14 5 26h10ZM38 14l-5 12h10Z"/>',
      chart: '<path d="M8 8v32h32"/><path d="M14 32l8-8 6 4 10-12"/><path d="M33 16h5v5"/>',
      ledger: '<path d="M10 8h28v32H10Z"/><path d="M24 8v32M14 16h6M28 16h6M14 23h6M28 23h6M14 30h6M28 30h6"/>',
      bulb: '<path d="M24 7a11 11 0 0 1 7 19v6H17v-6A11 11 0 0 1 24 7Z"/><path d="M19 37h10M21 42h6"/>',
      book: '<path d="M8 10h12a4 4 0 0 1 4 4v26a3 3 0 0 0-3-3H8ZM40 10H28a4 4 0 0 0-4 4v26a3 3 0 0 1 3-3h13Z"/>'
    };
    if (!icons[name]) return '<span class="shelf-glyph" lang="' + (/^[A-Za-z]/.test(name) ? "en" : "bn") + '">' + this.escape(name) + '</span>';
    return '<svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' + icons[name] + '</svg>';
  },

  bookCover(subjectId, classId) {
    const [deep, light, icon] = this.bookStyle(subjectId);
    const subject = (typeof SUBJECTS !== "undefined" && SUBJECTS[subjectId]?.name) || subjectId;
    return '<span class="shelf-cover" style="--book:' + deep + ';--book-light:' + light + '" aria-hidden="true">'
      + '<span class="shelf-class">' + this.escape(this.classById(classId)?.name || "") + '</span>'
      + '<span class="shelf-icon">' + this.bookIcon(icon) + '</span>'
      + '<span class="shelf-title">' + this.escape(subject) + '</span><span class="shelf-brand">প্রশ্নপাঠ</span></span>';
  },

  feedbackHref(page, { type = "content", question = "" } = {}) {
    const url = new URL(page, location.href);
    return this.href("contact.html", { page: url.href, type, question: question.slice(0, 250) }) + "#feedbackForm";
  },

  async studentRequest(path, body, signal) {
    const response = await fetch("/api/student" + path, body === undefined ? { signal } : {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal
    }).catch(() => {
      throw new Error("শিক্ষার্থী সার্ভারের সঙ্গে যোগাযোগ হয়নি। সংযোগ দেখে আবার চেষ্টা করুন।");
    });
    const type = response.headers.get("Content-Type");
    const data = type?.startsWith("application/json") ? await response.json() : null;
    if (!response.ok || !data) {
      const error = new Error(data?.error || "লোকাল শিক্ষার্থী সার্ভারের সঙ্গে যোগাযোগ হয়নি।");
      error.status = response.status;
      throw error;
    }
    return data;
  },

  quizReview(items) {
    return items.map(({ q, options, answer, explain, figure, choice, position }, index) => {
      const tag = choice === null ? "বাদ" : choice === answer ? "সঠিক" : "ভুল";
      return '<details class="panel review"><summary>' + this.bn(position ?? index + 1) + '. ' + this.escape(q)
        + ' <span class="review-tag">(' + tag + ')</span></summary>' + this.figure(figure)
        + '<p>আপনার উত্তর — ' + (choice === null ? "উত্তর দেওয়া হয়নি" : this.escape(options[choice]))
        + '</p><p>সঠিক উত্তর — ' + this.escape(options[answer]) + '</p><p>'
        + this.escape(explain) + '</p></details>';
    }).join("");
  },

  classById(id) {
    return CLASSES.find((entry) => entry.id === id);
  },

  questionSources: {
    bank: "প্রশ্নপাঠ প্রশ্নব্যাংক",
    nctb: "এনসিটিবি",
    board: "বিগত বোর্ড পরীক্ষা"
  },

  questionSource(item) {
    const source = item.source;
    return source?.verified === true && ["nctb", "board"].includes(source.type) ? source.type : "bank";
  },

  figure(figure) {
    if (!figure) return "";
    const image = /^[a-z0-9-]+\.png$/.test(figure.image ?? "")
      ? '<img src="' + this.escape((window.PP_MEDIA?.assets || "assets/") + figure.image)
        + '" alt="" width="720" height="320" decoding="async">'
      : "";
    return '<figure class="study-figure"><figcaption>' + this.escape(figure.title)
      + '</figcaption>' + image + '<ul>' + figure.labels.map((label) => '<li>' + this.escape(label) + '</li>').join("")
      + '</ul></figure>';
  },

  rubric(criteria = []) {
    return criteria.map((step) => {
      const { text, marks } = typeof step === "string" ? { text: step, marks: 1 } : step;
      return '<li>' + this.escape(text) + ' · ' + this.bn(marks) + ' নম্বর</li>';
    }).join("");
  },

  entries() {
    const entries = new Map();
    for (const [key, subject] of Object.entries(QUESTION_BANK)) {
      const [classId, subjectId] = key.split("|");
      for (const [chapter, questions] of Object.entries(subject.chapters)) {
        entries.set([classId, subjectId, chapter].join("|"), { classId, subjectId, chapter, ...questions });
      }
    }
    const notes = typeof STUDY_CHAPTERS === "undefined" ? [] : STUDY_CHAPTERS;
    for (const note of notes) {
      const { classId, subjectId, chapter, id, mcq, short, figure } = note;
      const key = [classId, subjectId, chapter].join("|");
      const existing = entries.get(key);
      entries.set(key, { ...existing, classId, subjectId, chapter, noteId: id,
        mcq: [...(existing?.mcq ?? []), ...mcq.map((item) => item.useFigure ? { ...item, figure } : item)],
        short: [...(existing?.short ?? []), ...short] });
    }
    return [...entries.values()];
  },

  // হালকা সূচি (assets/data-index.js): প্রশ্ন না নামিয়েই অধ্যায় ও প্রশ্নের সংখ্যা।
  // mcq/short-এ শুধু length থাকে; আসল প্রশ্ন লাগলে আগে loadGroup() ডাকতে হয়।
  indexEntries() {
    const index = window.PB_INDEX;
    if (!index) return this.entries();
    return index.entries.map(([classId, subjectId, chapter, mcq, short, noteId]) =>
      ({ classId, subjectId, chapter, mcq: { length: mcq }, short: { length: short }, ...(noteId ? { noteId } : {}) }));
  },

  // একটি শ্রেণি-বিষয়ের প্রশ্নের ডেটা ফাইলগুলো ক্রমানুসারে নামায় (যেগুলো আগে থেকে পাতায় নেই)
  loadGroup(classId, subjectId) {
    const index = window.PB_INDEX;
    const list = index?.groups[classId + "|" + subjectId];
    if (!list) return Promise.resolve();
    this.groupLoads ??= new Map();
    const key = classId + "|" + subjectId;
    if (this.groupLoads.has(key)) return this.groupLoads.get(key);
    const present = new Set([...document.scripts].map((script) => (script.getAttribute("src") || "").split("?")[0]));
    const wanted = list.map((n) => index.files[n]).filter((src) => !present.has(src.split("?")[0]));
    const loads = wanted.map((src) => new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = src;
      script.async = false;
      script.onload = resolve;
      script.onerror = () => reject(new Error("প্রশ্ন লোড করা যায়নি। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।"));
      document.head.append(script);
    }));
    const done = Promise.all(loads).catch((error) => { this.groupLoads.delete(key); throw error; });
    this.groupLoads.set(key, done);
    return done;
  },

  // কোনো শ্রেণির বিষয়ের অবস্থা: "ready" (নোট বা পূর্ণ সেট আছে), "sample" (শুধু কয়েকটি নমুনা প্রশ্ন), "none"
  subjectStatus(classId, subjectId, entries = this.entries()) {
    const own = entries.filter((entry) => entry.classId === classId && entry.subjectId === subjectId);
    if (!own.length) return "none";
    const questions = own.reduce((sum, entry) => sum + entry.mcq.length + entry.short.length, 0);
    return own.some((entry) => entry.noteId) || questions >= 20 ? "ready" : "sample";
  },

  // যেসব বিষয়ের প্রশ্নব্যাংক নমুনা পর্যায়ে, কিন্তু আলাদা পূর্ণ পাঠের পাতা আছে
  lessonPages: { "c5|english": "english-five.html", "c6|english": "english-six.html", "c7|english": "english-seven.html" },

  select(select, options, selected) {
    select.replaceChildren(...options.map(([value, label]) => new Option(label, value)));
    if (options.some(([value]) => value === selected)) select.value = selected;
  },

  bookLevels: {
    "pre-primary": "প্রাক-প্রাথমিক", primary: "প্রাথমিক", secondary: "মাধ্যমিক",
    dakhil: "মাদ্রাসা", vocational: "কারিগরি"
  },

  bookClass(value) {
    const names = {
      "pre-primary": "প্রাক-প্রাথমিক", "1": "১ম শ্রেণি", "4": "৪র্থ শ্রেণি",
      "5": "৫ম শ্রেণি", "6": "৬ষ্ঠ শ্রেণি", "7": "৭ম শ্রেণি",
      "8": "৮ম শ্রেণি", "9": "৯ম–১০ম শ্রেণি", general: "সাধারণ"
    };
    return Object.hasOwn(names, value) ? names[value] : this.bn(value);
  },

  archive() {
    const seen = new Set();
    return (window.TEXTBOOK_LINKS ?? []).filter((item) => {
      if (item.year !== 2024 && item.year !== 2025) return false;
      if (!/^https:\/\//i.test(item.url) || !/^https:\/\//i.test(item.source)) return false;
      const key = [item.year, item.level, item.class, item.url].join("|");
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  },

  showAnswer(buttons, answer, selected) {
    buttons.forEach((button) => {
      const index = Number(button.dataset.option);
      button.setAttribute("aria-disabled", "true");
      if (index === selected) button.setAttribute("aria-pressed", "true");
      if (index === answer || index === selected) {
        const correct = index === answer;
        button.classList.add(correct ? "correct" : "wrong");
        const status = document.createElement("span");
        status.className = "option-status";
        status.textContent = correct ? "সঠিক" : "ভুল";
        button.append(status);
      }
    });
  }
};

(function initNavigation() {
  const toggle = PB.id("navToggle");
  const nav = PB.id("mainNav");
  if (!toggle || !nav) return;
  const mobile = matchMedia("(max-width: 980px)");
  const more = nav.querySelector(".nav-more");

  function setOpen(open) {
    nav.hidden = mobile.matches && !open;
    toggle.hidden = !mobile.matches;
    toggle.setAttribute("aria-expanded", String(mobile.matches && open));
  }

  toggle.addEventListener("click", () => setOpen(nav.hidden));
  nav.addEventListener("click", (event) => {
    if (!event.target.closest("a")) return;
    if (more) more.open = false;
    if (mobile.matches) setOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (more?.open && more.contains(document.activeElement)) {
      more.open = false;
      more.querySelector("summary").focus();
    } else if (mobile.matches && !nav.hidden) {
      setOpen(false);
      toggle.focus();
    }
  });
  mobile.addEventListener("change", () => setOpen(false));
  setOpen(false);
})();

// প্রশ্নপাঠ সহায়কের ভাসমান বোতাম (শিক্ষার্থীদের পড়ার পাতায়)
(() => {
  const page = location.pathname.split("/").pop() || "index.html";
  const show = ["index.html", "notes.html", "question-bank.html", "quiz.html", "visual.html", "vocabulary.html", "planner.html", "search.html", "student.html"];
  if (!show.includes(page) || !document.querySelector(".site-header")) return;
  const link = document.createElement("a");
  link.className = "assistant-fab";
  link.href = "assistant.html";
  link.innerHTML = '<span aria-hidden="true">✦</span> সহায়ক';
  link.setAttribute("aria-label", "প্রশ্নপাঠ সহায়কের কাছে প্রশ্ন করুন");
  document.body.append(link);
})();

// /notes/<id> পাতায় <base href="/"> থাকে; তাই "#..." লিংক যেন হোমে না গিয়ে একই পাতার অংশে যায়।
if (document.querySelector("base[href]") && location.pathname !== "/") {
  document.addEventListener("click", (event) => {
    const link = event.target.closest?.('a[href^="#"]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    const id = decodeURIComponent(link.getAttribute("href").slice(1));
    const target = id ? document.getElementById(id) : document.body;
    history.pushState(null, "", location.pathname + location.search + "#" + id);
    target?.scrollIntoView();
    if (target && target.tabIndex < 0 && !/^(a|button|input|select|textarea)$/i.test(target.tagName)) target.setAttribute("tabindex", "-1");
    target?.focus({ preventScroll: true });
  });
}

// সমস্যা রিপোর্ট: প্রতিটি পাতার কোণে একটি ছোট বোতাম। নাম বা ইমেইল চাওয়া হয় না।
(() => {
  const page = location.pathname.split("/").pop() || "index.html";
  if (["admin.html", "offline.html"].includes(page) || !document.body) return;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "report-fab";
  button.innerHTML = '<span aria-hidden="true">⚑</span> সমস্যা জানান';
  button.setAttribute("aria-haspopup", "dialog");
  const dialog = document.createElement("dialog");
  dialog.className = "report-dialog";
  dialog.setAttribute("aria-labelledby", "reportTitle");
  dialog.innerHTML = `<form method="dialog" class="report-form" novalidate>
    <div class="report-head"><h2 id="reportTitle">এই পাতায় কোনো সমস্যা?</h2><button type="button" class="report-close" aria-label="বন্ধ করুন">×</button></div>
    <p class="muted">ভুল তথ্য, বানান ভুল, কাজ না করা বোতাম বা কোনো পরামর্শ জানান। আপনার নাম বা ইমেইল লাগবে না।</p>
    <fieldset class="report-kinds"><legend>কী ধরনের সমস্যা</legend>
      <label><input type="radio" name="kind" value="wrong-info" checked> ভুল তথ্য বা উত্তর</label>
      <label><input type="radio" name="kind" value="typo"> বানান বা লেখার ভুল</label>
      <label><input type="radio" name="kind" value="broken"> কিছু কাজ করছে না</label>
      <label><input type="radio" name="kind" value="suggestion"> পরামর্শ</label>
    </fieldset>
    <label class="report-text">কী সমস্যা দেখলেন, লিখুন
      <textarea name="message" rows="4" maxlength="1200" required placeholder="যেমন: ৩ নম্বর প্রশ্নের সঠিক উত্তর 'খ' হবে, 'গ' নয়।"></textarea></label>
    <label class="report-trap" aria-hidden="true">ওয়েবসাইট<input name="website" tabindex="-1" autocomplete="off"></label>
    <p class="report-status" role="status" aria-live="polite"></p>
    <div class="report-actions"><button type="submit" class="btn btn-primary">রিপোর্ট পাঠান</button><a class="text-button report-alt" href="#">যোগাযোগ পাতায় লিখুন</a></div>
  </form>`;
  document.body.append(button, dialog);
  const form = dialog.querySelector("form");
  const status = dialog.querySelector(".report-status");
  const send = form.querySelector('[type="submit"]');
  // নির্বাচিত লেখা থাকলে সেটি প্রসঙ্গ হিসেবে যায়, যাতে কোন প্রশ্নের কথা বলা হচ্ছে তা বোঝা যায়।
  let context = "";
  button.addEventListener("click", () => {
    context = String(getSelection?.() || "").trim().slice(0, 250);
    dialog.querySelector(".report-alt").href = PB.feedbackHref(location.href, { question: context });
    status.textContent = context ? "নির্বাচিত লেখাটিও রিপোর্টের সাথে যাবে।" : "";
    form.hidden = false;
    dialog.showModal();
    form.message.focus();
  });
  dialog.querySelector(".report-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const message = form.message.value.trim();
    if ([...message].length < 5) { status.textContent = "সমস্যাটি অন্তত কয়েকটি শব্দে লিখুন।"; form.message.focus(); return; }
    send.disabled = true;
    status.textContent = "পাঠানো হচ্ছে…";
    try {
      await PB.studentRequest("/report", { page: location.pathname + location.search, kind: form.kind.value, message, context, website: form.website.value });
      form.reset();
      status.textContent = "ধন্যবাদ! রিপোর্টটি আমাদের কাছে পৌঁছেছে। আমরা দেখে ঠিক করে দেব।";
      setTimeout(() => dialog.open && dialog.close(), 2500);
    } catch (error) {
      status.innerHTML = PB.escape(error.status === 429 || error.status === 400 ? error.message : "এখন পাঠানো গেল না।") + ' <a href="' + PB.escape(dialog.querySelector(".report-alt").href) + '">যোগাযোগ পাতায় লিখুন</a>।';
    } finally { send.disabled = false; }
  });
})();

// সাইট পরিসংখ্যান: শুধু কোন পাতা কতবার খোলা হলো তা গোনা হয়। কুকি, আইপি বা ব্যক্তিগত তথ্য রাখা হয় না।
(() => {
  if (navigator.doNotTrack === "1" || navigator.webdriver) return;
  const host = location.hostname;
  const base = /(^|\.)prosnopath\.com$|\.hostingersite\.com$/.test(host) ? "" : null;
  if (base === null) return;
  const page = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "") || "index";
  let fresh = "0";
  try { if (!sessionStorage.getItem("pp-visit")) { sessionStorage.setItem("pp-visit", "1"); fresh = "1"; } } catch { /* সংরক্ষণ বন্ধ থাকলেও চলবে */ }
  const mobile = matchMedia("(max-width: 760px)").matches ? "1" : "0";
  fetch(base + "/api/student/hit?p=" + encodeURIComponent(page) + "&s=" + fresh + "&m=" + mobile, { mode: "no-cors", keepalive: true, credentials: "omit" }).catch(() => {});
})();

// অ্যাপের মতো ব্যবহার: একবার খোলা পাতা পরে ইন্টারনেট ছাড়াও খুলবে
if ("serviceWorker" in navigator && location.protocol === "https:") {
  addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}

// আমার অগ্রগতি: সাইটের যেকোনো অনুশীলন বা টেস্টের ফল। লগইন থাকলে অ্যাকাউন্টে, না থাকলে এই ফোনেই জমা থাকে;
// পরে অ্যাকাউন্ট খুললে বা লগইন করলে ফোনে জমা ফল অ্যাকাউন্টে চলে যায়।
PB.progress = {
  key: "pp-guest-results",
  available() { return !!document.getElementById("studentNavLink") || /(^|\.)prosnopath\.com$/.test(location.hostname); },
  queue() { try { const list = JSON.parse(localStorage.getItem(this.key)); return Array.isArray(list) ? list : []; } catch { return []; } },
  store(list) { try { localStorage.setItem(this.key, JSON.stringify(list.slice(-150))); } catch { /* জায়গা না থাকলেও পাতা চলবে */ } },
  async signedIn() {
    if (this.session === undefined) {
      try { this.session = !!(await PB.studentRequest("/session")).student; } catch { this.session = null; }
    }
    return this.session;
  },
  // result: { source, itemId, title, subject?, classId?, link?, total, correct, skipped?, seconds?, mistakes?: [{q, options, answer, choice, explain}] }
  async record(result) {
    if (!this.available() || !result || !(result.total > 0)) return;
    const cut = (v, n) => String(v ?? "").slice(0, n);
    const entry = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 10),
      completedAt: Date.now(), source: result.source, itemId: cut(result.itemId, 120), title: cut(result.title, 120),
      subject: cut(result.subject, 60), classId: cut(result.classId, 12),
      link: result.link && result.link.length <= 210 ? result.link : (result.link || "").split("?")[0],
      total: result.total, correct: result.correct, skipped: result.skipped || 0, seconds: Math.round(result.seconds || 0),
      mistakes: (result.mistakes || []).slice(0, 20).map((m) => ({
        q: cut(m.q, 600), options: m.options.map((o) => cut(o, 300)), answer: m.answer, choice: m.choice ?? null, explain: cut(m.explain, 400)
      }))
    };
    if (await this.signedIn()) {
      try { await PB.studentRequest("/results", { result: entry }); this.toast("saved"); return; } catch { /* না গেলে ফোনে রেখে পরে পাঠানো হবে */ }
    }
    this.store([...this.queue(), entry]);
    this.toast(this.session ? "later" : "guest");
  },
  async importGuest() {
    let list = this.queue();
    let saved = 0;
    while (list.length) {
      const batch = list.slice(0, 20);
      const data = await PB.studentRequest("/results/import", { results: batch });
      saved += data.saved || 0;
      list = list.slice(batch.length);
      this.store(list);
    }
    return saved;
  },
  toast(kind) {
    if (kind === "guest") {
      try {
        const today = new Date().toDateString();
        if (localStorage.getItem("pp-guest-nudge") === today) return;
        localStorage.setItem("pp-guest-nudge", today);
      } catch { /* উপেক্ষা */ }
    }
    document.querySelector(".pp-toast")?.remove();
    const box = document.createElement("div");
    box.className = "pp-toast";
    box.setAttribute("role", "status");
    const n = this.queue().length;
    box.innerHTML = kind === "saved"
      ? '<p>ফলটি তোমার <a href="student.html">আমার অগ্রগতি</a>-তে জমা হয়েছে।</p>'
      : kind === "later"
        ? '<p>এখন সংযোগ নেই, ফলটি এই ফোনে রাখা হলো। পরে আমার অগ্রগতি খুললে জমা হবে।</p>'
        : '<p><strong>ফলটি এই ফোনে জমা হলো</strong>' + (n > 1 ? ' (মোট ' + PB.bn(n) + 'টি)' : '') + '। অ্যাকাউন্ট খুললে সব অগ্রগতি সংরক্ষিত থাকবে, যেকোনো ফোন থেকে দেখা যাবে।</p>'
          + '<p class="pp-toast-actions"><a class="btn btn-primary" href="student.html#join">অ্যাকাউন্ট খোলো</a><button type="button" class="text-button" data-close>পরে</button></p>';
    if (kind !== "guest") box.insertAdjacentHTML("beforeend", '<button type="button" class="pp-toast-x" data-close aria-label="বন্ধ করো">×</button>');
    box.addEventListener("click", (event) => { if (event.target.closest("[data-close]")) box.remove(); });
    document.body.append(box);
    if (kind !== "guest") setTimeout(() => box.remove(), 6000);
  }
};

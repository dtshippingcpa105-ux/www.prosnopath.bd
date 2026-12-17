// দাখিল কর্নার: আজকের পড়া, ১৩ বিষয়ের পথচলা (আমার অগ্রগতি থেকে), পরীক্ষার কাউন্টডাউন ও বোর্ডের নোটিশ
(() => {
  const pathBox = document.querySelector("[data-dk-path]");
  const panel = document.querySelector("[data-dk-panel]");
  if (!pathBox || !panel) return;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const bn = (n) => String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);
  const DAY = 86400000;
  const today = new Date(Date.now() + 6 * 3600000).toISOString().slice(0, 10);
  const todayN = Math.round(Date.parse(today + "T00:00:00Z") / DAY);
  const ICON = {
    pen: "M4 20l4-1 11-11-3-3L5 16zM14 6l3 3",
    book: "M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1zM12 6v14",
    sigma: "M18 5H6l6 7-6 7h12",
    ruler: "M4 20L20 4v16zM9 20v-2M13 20v-3M17 20v-2M14 14h3v3",
    bolt: "M13 3L5 14h6l-1 7 8-11h-6z",
    flask: "M9 3h6M10 3v6L5 19a1.5 1.5 0 0 0 1.3 2h11.4a1.5 1.5 0 0 0 1.3-2L14 9V3M7.5 15h9",
    leaf: "M5 19c0-8 6-14 14-14 0 8-6 14-14 14zM5 19l8-8",
    monitor: "M3 4h18v12H3zM8 20h8M12 16v4",
    globe: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
    lock: "M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5z",
    check: "M5 12l5 5 9-10"
  };
  // বোর্ডের ক্রম অনুযায়ী ১৩টি অভিন্ন বিষয়; id না থাকলে এখনো তৈরি হয়নি
  const SUBJ = [
    ["bangla2", "বাংলা ২য় পত্র", "১০২", "pen"], ["english1", "ইংরেজি ১ম পত্র", "১০৭", "book"], ["english2", "ইংরেজি ২য় পত্র", "১০৮", "book"],
    ["math", "গণিত", "১০৯", "ruler"], ["highermath", "উচ্চতর গণিত", "১২৬", "sigma", "সেট ও ফাংশন, ত্রিকোণমিতি এবং সূচকীয় ও লগারিদমীয় ফাংশন তৈরি, বাকিগুলো ধাপে ধাপে আসছে।"], ["physics", "পদার্থবিজ্ঞান", "১৩৬", "bolt"], ["chemistry", "রসায়ন", "১৩৭", "flask"],
    ["biology", "জীববিজ্ঞান", "১৩৮", "leaf"], ["ict", "তথ্য ও যোগাযোগ প্রযুক্তি", "১৫৪", "monitor"], ["bgs", "বাংলাদেশ ও বিশ্বপরিচয়", "১৫০", "globe"],
    [null, "পৌরনীতি ও নাগরিকতা"], [null, "কৃষিশিক্ষা"], [null, "গার্হস্থ্যবিজ্ঞান"]
  ].map(([id, name, code, icon, note]) => ({ id, name, code, icon, note }));
  const DONE_AT = 3; // কোনো বিষয়ের এতগুলো আলাদা অধ্যায়ের কুইজ দিলে ধাপ সবুজ
  const ready = SUBJ.filter((s) => s.id);
  const link = (page, id) => page + "?class=c9&subject=" + id;

  // আজকের পড়া: প্রতিদিন তৈরি বিষয়গুলোর মধ্যে পালা করে একটি
  const todaySubj = ready[((todayN % ready.length) + ready.length) % ready.length];
  const todayBox = document.querySelector("[data-dk-today]");
  if (todayBox) {
    todayBox.querySelector("h2").textContent = todaySubj.name + ": একটি অধ্যায়ের কুইজ";
    todayBox.querySelector("a").href = link("quiz.html", todaySubj.id);
  }

  // দাখিল পরীক্ষার কাউন্টডাউন: তথ্যকেন্দ্রে dakhil: true তারিখ যোগ হলে
  const exam = (window.INFO_EVENTS || []).filter((e) => e.dakhil && e.date >= today).sort((a, b) => a.date.localeCompare(b.date))[0];
  const examBox = document.querySelector("[data-dk-exam]");
  if (exam && examBox) {
    const left = Math.round(Date.parse(exam.date + "T00:00:00Z") / DAY) - todayN;
    examBox.querySelector(".dk-exam-main").textContent = left ? "আর " + bn(left) + " দিন" : "আজ পরীক্ষা শুরু";
    examBox.querySelector(".dk-exam-sub").textContent = exam.label || "";
  }

  // বোর্ডের নোটিশ: মাদ্রাসা বা দাখিল সংক্রান্ত
  const noticeBox = document.querySelector("[data-dk-notices]");
  if (noticeBox && window.INFO_NOTICES) {
    const months = ["জানু", "ফেব্রু", "মার্চ", "এপ্রি", "মে", "জুন", "জুলা", "আগ", "সেপ্টে", "অক্টো", "নভে", "ডিসে"];
    const list = window.INFO_NOTICES.map((n, i) => ({ n, i }))
      .filter(({ n }) => /মাদ্রাসা|দাখিল/.test(n.source + n.title) && (!n.until || n.until >= today))
      .sort((a, b) => b.n.date.localeCompare(a.n.date)).slice(0, 3);
    if (list.length) noticeBox.innerHTML = '<ul class="dk-notices">' + list.map(({ n, i }) => {
      const [, m, d] = n.date.split("-").map(Number);
      return '<li><a href="info.html#n-' + n.date + "-" + i + '"><span class="dk-nd">' + bn(d) + " " + months[m - 1] + "</span><span>" + esc(n.title) + "</span></a></li>";
    }).join("") + "</ul>";
  }

  // অগ্রগতি: এই ফোনে জমা ফল + লগইন থাকলে অ্যাকাউন্টের ফল
  const counts = {};
  const addLocal = () => {
    const seen = {};
    for (const r of ((typeof PB !== "undefined" && PB.progress?.queue()) || [])) {
      const parts = String(r.itemId || "").split("|");
      if ((r.source === "quiz" || r.source === "exam") && parts.length === 3) (seen[parts[0] + "|" + parts[1]] ??= new Set()).add(parts[2]);
    }
    for (const [k, set] of Object.entries(seen)) counts[k] = Math.max(counts[k] || 0, set.size);
  };
  const chaptersOf = (s) => s.id ? Math.max(counts["c9|" + s.id] || 0, counts["c10|" + s.id] || 0) : 0;
  let state = "guest";
  let sel = null;

  function nodeInfo() {
    const done = SUBJ.map((s) => s.id && chaptersOf(s) >= DONE_AT);
    const next = SUBJ.findIndex((s, i) => s.id && !done[i]);
    return { done, next };
  }

  function curve(pts, vertical) {
    return pts.map((p, i) => {
      if (!i) return "M" + p[0].toFixed(1) + " " + p[1].toFixed(1);
      const q = pts[i - 1];
      if (vertical) { const dy = (p[1] - q[1]) / 2; return "C" + q[0].toFixed(1) + " " + (q[1] + dy).toFixed(1) + " " + p[0].toFixed(1) + " " + (p[1] - dy).toFixed(1) + " " + p[0].toFixed(1) + " " + p[1].toFixed(1); }
      const dx = (p[0] - q[0]) / 2;
      return "C" + (q[0] + dx).toFixed(1) + " " + q[1].toFixed(1) + " " + (p[0] - dx).toFixed(1) + " " + p[1].toFixed(1) + " " + p[0].toFixed(1) + " " + p[1].toFixed(1);
    }).join(" ");
  }

  let lastWidth = 0;
  function renderPath(force) {
    const width = pathBox.clientWidth || pathBox.parentElement.clientWidth;
    if (!force && Math.abs(width - lastWidth) < 4) return;
    lastWidth = width;
    const vertical = width < 640;
    const { done, next } = nodeInfo();
    const n = SUBJ.length;
    const pts = vertical
      ? SUBJ.map((s, i) => [i % 2 ? width * 0.7 : width * 0.3, 46 + i * 92])
      : SUBJ.map((s, i) => [40 + i * ((width - 80) / (n - 1)), 150 + 78 * Math.sin(i * 0.95)]);
    const height = vertical ? 46 * 2 + (n - 1) * 92 : 300;
    let greens = "";
    for (let i = 0; i < n - 1; i++) if (done[i] && done[i + 1]) greens += '<path class="dk-path-done" pathLength="1" d="' + curve([pts[i], pts[i + 1]], vertical) + '"/>';
    let html = '<svg class="dk-path-line" viewBox="0 0 ' + width.toFixed(0) + " " + height + '" width="' + width.toFixed(0) + '" height="' + height + '" aria-hidden="true"><path class="dk-path-base" d="' + curve(pts, vertical) + '"/>' + greens + "</svg>";
    html += '<ol class="dk-nodes">' + SUBJ.map((s, i) => {
      const locked = !s.id, isNext = i === next, ch = chaptersOf(s);
      const cls = done[i] ? "is-done" : locked ? "is-locked" : isNext ? "is-next" : ch ? "is-started" : "is-open";
      const status = done[i] ? "শেষ" : locked ? "শিগগির আসছে" : isNext ? "পরের ধাপ" : ch ? bn(ch) + "টি অধ্যায় দেওয়া হয়েছে" : "";
      const icon = done[i] ? ICON.check : locked ? ICON.lock : ICON[s.icon];
      const side = vertical ? (i % 2 ? " is-left" : " is-right") : (i % 2 ? " is-above" : " is-below");
      return '<li class="dk-node ' + cls + side + '" style="left:' + pts[i][0].toFixed(1) + "px;top:" + pts[i][1].toFixed(1) + "px;--d:" + (0.9 + i * 0.07).toFixed(2) + 's">'
        + '<button type="button" data-i="' + i + '" aria-pressed="' + (sel === i) + '" aria-label="' + esc(s.name + (status ? ", " + status : "")) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + icon + '"/></svg></button>'
        + '<span class="dk-node-name">' + esc(s.name) + "</span></li>";
    }).join("") + "</ol>";
    pathBox.style.height = height + "px";
    pathBox.innerHTML = html;
    pathBox.classList.toggle("is-vertical", vertical);
  }

  function renderPanel(open) {
    const { done, next } = nodeInfo();
    const i = sel ?? next;
    if (i < 0) { panel.hidden = true; return; }
    const s = SUBJ[i], ch = chaptersOf(s);
    const status = done[i] ? "শেষ করেছ, চাইলে আবার অনুশীলন করো" : !s.id ? "শিগগির আসছে" : i === next ? "তোমার পরের ধাপ" : ch ? bn(ch) + "টি অধ্যায়ের কুইজ দেওয়া হয়েছে" : "অনুশীলনের জন্য তৈরি";
    panel.innerHTML = '<button type="button" class="dk-panel-close" data-close aria-label="বন্ধ করো">×</button>'
      + '<div class="dk-panel-head"><p>' + status + (s.note ? " · " + esc(s.note) : "") + "</p><h3>" + esc(s.name) + (s.code ? ' <span class="dk-code">কোড ' + s.code + "</span>" : "") + "</h3></div>"
      + (s.id
        ? '<div class="dk-panel-links"><a class="dk-btn-green" href="' + link("quiz.html", s.id) + '">কুইজ</a><a href="' + link("notes.html", s.id) + '">নোট</a><a href="' + link("question-bank.html", s.id) + '">প্রশ্নব্যাংক</a></div>'
        : '<p class="dk-panel-note">এই বিষয়ের অধ্যায় তৈরি হচ্ছে। আগে চাইলে <a href="contact.html">আমাদের জানাও</a>, তালিকায় এগিয়ে আনব।</p>');
    panel.classList.toggle("is-locked", !s.id);
    panel.hidden = false;
    panel.classList.toggle("is-open", !!open);
  }

  function renderProgress() {
    const box = document.querySelector("[data-dk-prog]");
    if (!box) return;
    const { done } = nodeInfo();
    const doneN = done.filter(Boolean).length;
    const started = SUBJ.filter((s) => chaptersOf(s) > 0).length;
    const main = box.querySelector(".dk-prog-main"), sub = box.querySelector(".dk-prog-sub");
    box.querySelector(".dk-bar span").style.width = (doneN / SUBJ.length * 100).toFixed(1) + "%";
    if (doneN || started) main.textContent = "১৩টির মধ্যে " + bn(doneN) + "টি শেষ";
    if (state === "signed") sub.innerHTML = "তোমার অ্যাকাউন্ট থেকে। কোনো বিষয়ের ৩টি অধ্যায়ের কুইজ দিলে সেই ধাপ সবুজ হবে।";
    else if (started) sub.innerHTML = 'এই ফোনে জমা আছে। <a href="student.html#join">অ্যাকাউন্ট খুললে</a> যেকোনো ফোন থেকে দেখতে পাবে।';
    else sub.innerHTML = 'কোনো বিষয়ের ৩টি অধ্যায়ের কুইজ দিলে সেই ধাপ সবুজ হবে। <a href="student.html#join">অ্যাকাউন্ট খোলো</a>, অগ্রগতি জমা থাকবে।';
  }

  function renderAll() { renderPath(true); renderPanel(false); renderProgress(); }

  pathBox.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-i]");
    if (!b) return;
    sel = Number(b.dataset.i);
    for (const x of pathBox.querySelectorAll("button[data-i]")) x.setAttribute("aria-pressed", String(x === b));
    renderPanel(true);
    if (!matchMedia("(max-width: 639px)").matches) panel.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    else panel.querySelector("a, [data-close]")?.focus();
  });
  panel.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) panel.classList.remove("is-open"); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && panel.classList.contains("is-open")) panel.classList.remove("is-open"); });
  let t;
  addEventListener("resize", () => { clearTimeout(t); t = setTimeout(() => renderPath(false), 150); });

  document.querySelector("[data-dk-fallback]")?.setAttribute("hidden", "");
  pathBox.hidden = false;
  addLocal();
  renderAll();

  // লগইন থাকলে অ্যাকাউন্টের হিসাব
  (async () => {
    try {
      if (typeof PB === "undefined" || !PB.progress?.available() || !(await PB.progress.signedIn())) return;
      const data = await PB.studentRequest("/dashboard");
      const practiced = data?.overview?.practiced || {};
      for (const [k, v] of Object.entries(practiced)) counts[k] = Math.max(counts[k] || 0, v);
      state = "signed";
      renderAll();
    } catch { /* লগইন না থাকলে এই ফোনের হিসাবই থাকবে */ }
  })();
})();

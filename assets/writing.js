// লেখার স্মার্ট ফরম্যাট: ফরম্যাট বাছাই → কাঠামো → নমুনা → নিজে লেখা।
(() => {
  const root = document.querySelector("[data-writing]");
  if (!root || !window.WRITING) return;
  const DATA = window.WRITING, LEVELS = window.WRITING_LEVELS;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const nl = (s) => esc(s).replace(/\n/g, "<br>");
  const bnNum = (n) => String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem("proshnopath-writing-" + k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem("proshnopath-writing-" + k, JSON.stringify(v)); } catch { /* উপেক্ষা */ } }
  };
  const params = new URLSearchParams(location.search);
  let lang = params.get("lang") === "en" ? "en" : "bn";
  let level = LEVELS.some(([id]) => id === params.get("level")) ? params.get("level") : store.get("level", "c68");
  let current = DATA.find((f) => f.id === params.get("f"));
  if (current) lang = current.lang;

  function setUrl() {
    const url = new URL(location.href);
    url.searchParams.set("lang", lang);
    url.searchParams.set("level", level);
    if (current) url.searchParams.set("f", current.id); else url.searchParams.delete("f");
    history.replaceState(null, "", url);
  }

  function levelPicker() {
    return '<div class="wr-levels" role="group" aria-label="শ্রেণি বেছে নাও">' + LEVELS.map(([id, name]) =>
      '<button type="button" class="wr-chip" data-level="' + id + '" aria-pressed="' + (id === level) + '">' + name + '</button>').join("") + '</div>';
  }

  function home() {
    const list = DATA.filter((f) => f.lang === lang);
    root.innerHTML =
      '<div class="wr-tabs" role="tablist" aria-label="ভাষা">'
      + '<button type="button" role="tab" class="wr-tab" data-lang="bn" aria-selected="' + (lang === "bn") + '">বাংলা লেখা</button>'
      + '<button type="button" role="tab" class="wr-tab" data-lang="en" aria-selected="' + (lang === "en") + '" lang="en">English Writing</button></div>'
      + levelPicker()
      + '<ul class="wr-grid">' + list.map((f) => '<li><a class="wr-card" href="?lang=' + lang + '&amp;level=' + level + '&amp;f=' + f.id + '" data-open="' + f.id + '">'
        + '<span class="wr-icon" aria-hidden="true">' + f.icon + '</span><b' + (f.lang === "en" ? ' lang="en"' : "") + '>' + esc(f.title) + '</b>'
        + '<small' + (f.lang === "en" ? ' lang="en"' : "") + '>' + esc(f.sub) + '</small>'
        + '<em>' + bnNum(f.samples.filter((s) => s.levels.includes(level)).length) + 'টি নমুনা · ' + bnNum(f.practice.length) + 'টি অনুশীলন</em></a></li>').join("") + '</ul>';
  }

  function detail(f) {
    const en = f.lang === "en";
    const L = en ? ' lang="en"' : "";
    const samples = f.samples.filter((s) => s.levels.includes(level));
    const drafts = store.get("drafts", {});
    root.innerHTML =
      '<p class="wr-back"><a href="?lang=' + f.lang + '&amp;level=' + level + '" data-home>← সব ফরম্যাট</a></p>'
      + '<header class="wr-head"><span class="wr-icon big" aria-hidden="true">' + f.icon + '</span><div><h2' + L + '>' + esc(f.title) + '</h2><p' + L + '>' + esc(f.sub) + '</p></div></header>'
      + '<p class="wr-idea"' + L + '>' + esc(f.idea) + '</p>'
      + levelPicker()
      + '<p class="wr-length"><b>এই শ্রেণির জন্য দৈর্ঘ্য:</b> <span' + L + '>' + esc(f.levels[level]) + '</span></p>'
      + '<section class="wr-sec"><h3>কাঠামো (ফরম্যাট)</h3><ol class="wr-frame">' + f.parts.map(([label, how, ex], i) =>
        '<li style="--i:' + i + '"><div class="wr-part"><b' + L + '>' + esc(label) + '</b><span' + L + '>' + esc(how) + '</span></div>'
        + '<div class="wr-ex"' + L + '>' + nl(ex) + '</div></li>').join("") + '</ol></section>'
      + '<section class="wr-sec"><h3>মনে রাখো</h3><ul class="wr-tips">' + f.tips.map((t) => '<li' + L + '>' + esc(t) + '</li>').join("") + '</ul></section>'
      + '<section class="wr-sec"><h3>নমুনা লেখা</h3>' + (samples.length ? samples.map((s, i) =>
        '<details class="wr-sample"' + (i === 0 ? " open" : "") + '><summary' + L + '>' + esc(s.title) + '</summary>'
        + '<div class="wr-paper"' + L + '>' + s.text.map((p) => '<p>' + nl(p) + '</p>').join("") + '</div>'
        + '<div class="wr-actions"><button type="button" class="text-button" data-copy="' + i + '">লেখাটা কপি করো</button></div></details>').join("")
        : '<p class="muted">এই শ্রেণির জন্য আলাদা নমুনা নেই; পাশের শ্রেণির নমুনা দেখো, দৈর্ঘ্য ওপরের নির্দেশ অনুযায়ী রাখো।</p>') + '</section>'
      + '<section class="wr-sec"><h3>এবার তুমি লেখো</h3><p class="muted">একটা বিষয় বেছে নাও, সংকেত দেখে ওপরের কাঠামো মেনে লেখো। লেখা এই ব্রাউজারে সংরক্ষিত থাকবে।</p>'
      + f.practice.map((p, i) => {
        const key = f.id + ":" + i;
        return '<div class="wr-practice"><p class="wr-topic"' + L + '><b>' + bnNum(i + 1) + '.</b> ' + esc(p.topic) + '</p>'
          + '<details><summary>সংকেত দেখো</summary><p' + L + '>' + esc(p.hints) + '</p></details>'
          + '<label class="sr-only" for="wr-' + i + '">তোমার লেখা</label><textarea id="wr-' + i + '" rows="6" data-draft="' + key + '"' + L + ' placeholder="' + (en ? "Start writing here…" : "এখানে লেখা শুরু করো…") + '">' + esc(drafts[key] || "") + '</textarea>'
          + '<p class="wr-count" data-count="' + key + '"></p></div>';
      }).join("") + '</section>';
    root.querySelectorAll("textarea[data-draft]").forEach(count);
    root.querySelector("h2").setAttribute("tabindex", "-1");
  }

  function count(area) {
    const words = area.value.trim() ? area.value.trim().split(/\s+/).length : 0;
    const out = root.querySelector('[data-count="' + area.dataset.draft + '"]');
    if (out) out.textContent = bnNum(words) + " শব্দ";
  }

  function render(focus) {
    setUrl();
    if (current) detail(current); else home();
    document.title = (current ? current.title + " | লেখার ফরম্যাট" : "লেখার স্মার্ট ফরম্যাট: পত্র, আবেদন, রচনা, Paragraph") + " | প্রশ্নপাঠ";
    if (focus) root.querySelector(focus)?.focus();
  }

  root.addEventListener("click", (e) => {
    const t = e.target.closest("button, a");
    if (!t) return;
    if (t.dataset.lang) { lang = t.dataset.lang; render('[data-lang="' + lang + '"]'); }
    else if (t.dataset.level) { level = t.dataset.level; store.set("level", level); render('[data-level="' + level + '"]'); }
    else if (t.dataset.open) { e.preventDefault(); current = DATA.find((f) => f.id === t.dataset.open); render("h2"); scrollTo({ top: root.offsetTop - 90 }); }
    else if (t.hasAttribute("data-home")) { e.preventDefault(); lang = current.lang; current = null; render(".wr-card"); }
    else if (t.dataset.copy) {
      const s = current.samples.filter((x) => x.levels.includes(level))[Number(t.dataset.copy)];
      const text = s.title + "\n\n" + s.text.join("\n\n");
      (navigator.clipboard?.writeText(text) ?? Promise.reject()).then(() => { t.textContent = "কপি হয়েছে ✓"; }, () => { t.textContent = "কপি করা গেল না"; });
    }
  });
  root.addEventListener("input", (e) => {
    const area = e.target.closest("textarea[data-draft]");
    if (!area) return;
    const drafts = store.get("drafts", {});
    drafts[area.dataset.draft] = area.value.slice(0, 6000);
    store.set("drafts", drafts);
    count(area);
  });
  render();
})();

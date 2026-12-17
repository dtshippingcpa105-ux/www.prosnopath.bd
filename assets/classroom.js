// ক্লাসে দেখান: অধ্যায়ের MCQ পর্দাজুড়ে একটি একটি করে, ভাবার টাইমার, তারপর উত্তর ও ব্যাখ্যা।
(() => {
  const $ = (s) => document.querySelector(s);
  const bn = PB.bn, esc = PB.escape;
  const letters = ["ক", "খ", "গ", "ঘ", "ঙ"];
  const entries = PB.entries().filter((e) => e.mcq?.length);
  const cls = $("[data-cr-class]"), subj = $("[data-cr-subject]"), chap = $("[data-cr-chapter]"), info = $("[data-cr-info]");
  const setup = $("[data-cr-setup]"), stage = $("[data-cr-stage]");
  const params = PB.params();
  let items = [], i = 0, shown = false, timer = 0, left = 0, perQ = 0, where = "";

  const subjName = (id) => SUBJECTS[id]?.name ?? id;
  function fillClasses() {
    const list = CLASSES.filter((c) => entries.some((e) => e.classId === c.id));
    PB.select(cls, list.map((c) => [c.id, c.name]), params.get("class") ?? "c8");
    fillSubjects(params.get("subject"));
  }
  function fillSubjects(want) {
    const ids = [...new Set(entries.filter((e) => e.classId === cls.value).map((e) => e.subjectId))];
    PB.select(subj, ids.map((id) => [id, subjName(id)]), want);
    fillChapters(params.get("chapter"));
  }
  function fillChapters(want) {
    const list = entries.filter((e) => e.classId === cls.value && e.subjectId === subj.value);
    PB.select(chap, list.map((e) => [e.chapter, e.chapter + " (" + bn(e.mcq.length) + "টি)"]), want);
    const e = current(); info.textContent = e ? "এই অধ্যায়ে " + bn(e.mcq.length) + "টি বহুনির্বাচনি প্রশ্ন আছে।" : "";
  }
  const current = () => entries.find((e) => e.classId === cls.value && e.subjectId === subj.value && e.chapter === chap.value);
  const shuffle = (a) => { const c = a.slice(); for (let k = c.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [c[k], c[j]] = [c[j], c[k]]; } return c; };

  function start(e) {
    e.preventDefault();
    const entry = current(); if (!entry) return;
    const n = Number($("[data-cr-count]").value);
    items = shuffle(entry.mcq).slice(0, n || entry.mcq.length);
    perQ = Number($("[data-cr-time]").value);
    where = (CLASSES.find((c) => c.id === entry.classId)?.name ?? "") + " · " + subjName(entry.subjectId) + " · " + entry.chapter;
    i = 0; setup.hidden = true; stage.hidden = false; document.body.classList.add("cr-on");
    render();
  }
  function render() {
    clearInterval(timer);
    const it = items[i]; shown = false;
    if (!it) { finish(); return; }
    $("[data-cr-where]").textContent = where;
    $("[data-cr-pos]").textContent = bn(i + 1) + " / " + bn(items.length);
    const q = $("[data-cr-q]"); q.textContent = it.q;
    $("[data-cr-fig]").innerHTML = it.figure ? PB.figure(it.figure) : "";
    $("[data-cr-opts]").innerHTML = it.options.map((o, k) => '<li data-k="' + k + '"><span>' + letters[k] + '</span>' + esc(o) + "</li>").join("");
    const ex = $("[data-cr-explain]"); ex.hidden = true; ex.textContent = it.explain || "";
    $("[data-cr-reveal]").textContent = "উত্তর দেখাও"; $("[data-cr-reveal]").disabled = false;
    $("[data-cr-prev]").disabled = i === 0;
    $("[data-cr-next]").textContent = i === items.length - 1 ? "শেষ করুন →" : "পরের →";
    const t = $("[data-cr-timer]");
    if (perQ) {
      left = perQ; t.hidden = false; t.classList.remove("is-up"); t.textContent = "⏳ " + bn(left);
      timer = setInterval(() => {
        left--; t.textContent = left > 0 ? "⏳ " + bn(left) : "⏰ সময় শেষ! হাত তোলো";
        if (left <= 0) { clearInterval(timer); t.classList.add("is-up"); }
      }, 1000);
    } else t.hidden = true;
    q.focus({ preventScroll: true });
  }
  function reveal() {
    if (shown || !items[i]) return; shown = true; clearInterval(timer);
    const it = items[i];
    document.querySelectorAll("[data-cr-opts] li").forEach((li) => li.classList.add(Number(li.dataset.k) === it.answer ? "is-right" : "is-dim"));
    const ex = $("[data-cr-explain]"); ex.hidden = !it.explain;
    $("[data-cr-reveal]").textContent = "উত্তর দেখানো হয়েছে"; $("[data-cr-reveal]").disabled = true;
  }
  function finish() {
    clearInterval(timer);
    $("[data-cr-q]").textContent = "শেষ! " + bn(items.length) + "টি প্রশ্ন দেখানো হলো।";
    $("[data-cr-fig]").innerHTML = "";
    $("[data-cr-opts]").innerHTML = '<li class="cr-end">যে প্রশ্নে বেশি ভুল হয়েছে, সেটি নিয়ে দুই মিনিট আলোচনা করুন। তারপর শিক্ষার্থীদের জিজ্ঞেস করুন, “আজ নতুন কী শিখলে?”</li>';
    $("[data-cr-explain]").hidden = true; $("[data-cr-timer]").hidden = true;
    $("[data-cr-pos]").textContent = ""; $("[data-cr-reveal]").disabled = true; $("[data-cr-next]").textContent = "আবার শুরু ↺";
    i = items.length;
  }
  function next() { if (i >= items.length) { i = 0; items = shuffle(items); render(); return; } i++; render(); }
  function prev() { if (i > 0) { i = Math.min(i, items.length) - 1; render(); } }
  function exit() { clearInterval(timer); if (document.fullscreenElement) document.exitFullscreen(); stage.hidden = true; setup.hidden = false; document.body.classList.remove("cr-on"); }
  function full() { if (document.fullscreenElement) document.exitFullscreen(); else stage.requestFullscreen?.().catch(() => {}); }

  cls.addEventListener("change", () => fillSubjects());
  subj.addEventListener("change", () => fillChapters());
  chap.addEventListener("change", () => fillChapters(chap.value));
  $("[data-cr-form]").addEventListener("submit", start);
  $("[data-cr-reveal]").addEventListener("click", reveal);
  $("[data-cr-next]").addEventListener("click", next);
  $("[data-cr-prev]").addEventListener("click", prev);
  $("[data-cr-full]").addEventListener("click", full);
  $("[data-cr-exit]").addEventListener("click", exit);
  document.addEventListener("keydown", (e) => {
    if (stage.hidden || e.target.closest("select, input, textarea")) return;
    if (e.key === "ArrowRight") { e.preventDefault(); next(); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
    else if (e.key === " " && !e.target.closest("button")) { e.preventDefault(); reveal(); }
    else if (e.key === "f" || e.key === "F") full();
    else if (e.key === "Escape" && !document.fullscreenElement) exit();
  });
  fillClasses();
})();

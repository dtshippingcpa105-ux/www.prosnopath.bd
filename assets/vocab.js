// শব্দভান্ডার: শব্দ-পাতা, ফ্ল্যাশকার্ড (লাইটনার পদ্ধতিতে পুনরাবৃত্তি), পাঁচ রকম কুইজ, তালিকা। অগ্রগতি এই ব্রাউজারে সংরক্ষিত।
(() => {
  const get = PB.id;
  const esc = (v) => PB.escape(v ?? "");
  const storageKey = "proshnopath-vocab-v1";
  const posName = { n: "বিশেষ্য (Noun)", v: "ক্রিয়া (Verb)", adj: "বিশেষণ (Adjective)", adv: "ক্রিয়াবিশেষণ (Adverb)", conj: "সংযোজক (Conjunction)", prep: "পদান্বয়ী অব্যয় (Preposition)", phr: "বাগধারা (Idiom)" };
  const gaps = [0, 1, 3, 7, 14, 30]; // বাক্স অনুযায়ী কত দিন পর আবার আসবে
  const dayMs = 86_400_000;
  const today = () => Math.floor((Date.now() + 6 * 3_600_000) / dayMs); // বাংলাদেশ সময়ে দিনের নম্বর
  const words = VOCAB_TOPICS.flatMap((t) => t.words.map(([word, pos, meaning, say, example, exbn, syn, ant, emoji, family]) => ({
    key: word + "|" + pos, word, pos, meaning, say, example, exbn, syn, ant, emoji, family, topic: t.id, topicName: t.name, topicIcon: t.icon
  })));
  let topic = "";
  let progress = load();
  let queue = [];
  let current = null;
  let flipped = false;
  let pageWord = words[today() % words.length]; // আজকের শব্দ: প্রতিদিন বদলায়
  let quizMode = "mix";
  let quiz = { asked: 0, right: 0, item: null, locked: false, mode: "meaning" };

  function load() { try { return JSON.parse(localStorage.getItem(storageKey)) ?? {}; } catch { return {}; } }
  function save() { try { localStorage.setItem(storageKey, JSON.stringify(progress)); } catch { /* সংরক্ষণ না হলেও কাজ চলবে */ } }
  const inTopic = (w) => !topic || w.topic === topic;
  const pool = () => words.filter(inTopic);
  const state = (w) => progress[w.key] ?? { box: 0, due: 0 };
  const isDue = (w) => state(w).due <= today();
  const learned = (w) => state(w).box >= 3;
  const shuffle = (list) => { const c = [...list]; for (let i = c.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); [c[i], c[j]] = [c[j], c[i]]; } return c; };
  const chips = (text) => (text || "").split(/,\s*/).filter(Boolean).map((s) => '<span lang="en">' + esc(s) + "</span>").join("");
  const familyHtml = (f) => (f || "").split(/;\s*/).filter(Boolean).map((part) => {
    const m = part.match(/^(.+?)\s*\((n|v|adj|adv|conj|prep|phr)\)\s*(.*)$/);
    return m ? '<li><b lang="en">' + esc(m[1]) + '</b> <small>(' + m[2] + ')</small> — ' + esc(m[3]) + "</li>" : "<li>" + esc(part) + "</li>";
  }).join("");
  const sayBtn = (text, label) => '<button type="button" class="vw-say" data-say="' + esc(text) + '" aria-label="' + esc(label) + '">🔊</button>';

  function speak(text) {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const v = speechSynthesis.getVoices().find((x) => /^en[-_](GB|US|IN)/i.test(x.lang));
    if (v) u.voice = v;
    u.lang = v?.lang || "en-US";
    u.rate = .85;
    speechSynthesis.speak(u);
  }

  // ── শব্দ-পাতা ──
  function renderPage() {
    const w = pageWord;
    const s = state(w);
    const level = !progress[w.key] ? "নতুন" : learned(w) ? "আয়ত্তে ✓" : "শিখছি";
    get("vwBody").innerHTML = '<article class="vw-sheet">'
      + '<div class="vw-art" aria-hidden="true"><span>' + esc(w.emoji) + '</span><small>' + esc(w.topicIcon + " " + w.topicName) + "</small></div>"
      + '<div class="vw-head"><p class="vw-level">' + level + (s.box ? " · বাক্স " + PB.bn(s.box) : "") + '</p>'
      + '<h3><span lang="en">' + esc(w.word) + "</span>" + sayBtn(w.word, w.word + " উচ্চারণ শুনুন") + "</h3>"
      + '<p class="vw-say-bn">উচ্চারণ: <b>' + esc(w.say) + '</b></p><span class="vw-pos">' + esc(posName[w.pos]) + "</span></div>"
      + '<div class="vw-box vw-mean"><h4>অর্থ</h4><p>' + esc(w.meaning) + "</p></div>"
      + '<div class="vw-box vw-fam"><h4>শব্দপরিবার</h4>' + (w.family ? "<ul>" + familyHtml(w.family) + "</ul>" : '<p class="muted">এই শব্দের আলাদা কোনো রূপ এখানে নেই।</p>') + "</div>"
      + '<div class="vw-box vw-ex"><h4>উদাহরণ বাক্য</h4><p lang="en">' + esc(w.example) + " " + sayBtn(w.example, "বাক্য শুনুন") + "</p><p>" + esc(w.exbn) + "</p></div>"
      + '<div class="vw-box vw-syn"><h4>সমার্থক</h4><div class="vw-chips">' + (chips(w.syn) || '<span class="muted">—</span>') + "</div></div>"
      + '<div class="vw-box vw-ant"><h4>বিপরীত</h4><div class="vw-chips">' + (chips(w.ant) || '<span class="muted">—</span>') + "</div></div>"
      + "</article>";
  }
  function stepPage(dir) {
    const list = pool();
    let i = list.indexOf(pageWord);
    if (i < 0) i = 0; else i = (i + dir + list.length) % list.length;
    pageWord = list[i];
    renderPage();
  }

  function renderStats() {
    const seen = words.filter((w) => progress[w.key]).length;
    const done = words.filter(learned).length;
    const due = words.filter((w) => progress[w.key] && isDue(w)).length;
    get("vocabStats").innerHTML = [["মোট শব্দ", words.length], ["শুরু করেছেন", seen], ["আয়ত্তে এসেছে", done], ["আজ ঝালাই", due]]
      .map(([label, n]) => "<div><strong>" + PB.bn(n) + "</strong><span>" + label + "</span></div>").join("");
  }

  // বিষয়গুলো দলে দলে (VOCAB_GROUPS); দলে না থাকা বিষয় শেষে "অন্যান্য" দলে
  function renderTopics() {
    const count = (id) => words.filter((w) => w.topic === id && learned(w)).length;
    const btn = ([id, icon, name, total, done]) => '<button type="button" data-topic="' + id + '" aria-pressed="' + (topic === id) + '"><span aria-hidden="true">' + icon + "</span> " + esc(name)
      + ' <small>' + PB.bn(done) + "/" + PB.bn(total) + "</small></button>";
    const row = (t) => [t.id, t.icon, t.name, t.words.length, count(t.id)];
    const groups = window.VOCAB_GROUPS || [];
    const grouped = new Set(groups.flatMap((g) => g[1]));
    const rest = VOCAB_TOPICS.filter((t) => !grouped.has(t.id));
    const sections = [...groups.map(([name, ids]) => [name, ids.map((id) => VOCAB_TOPICS.find((t) => t.id === id)).filter(Boolean)]), ...(rest.length ? [["অন্যান্য", rest]] : [])];
    get("vocabTopics").innerHTML = btn(["", "📚", "সব বিষয়", words.length, words.filter(learned).length])
      + sections.map(([name, list]) => {
        const total = list.reduce((a, t) => a + t.words.length, 0), done = list.reduce((a, t) => a + count(t.id), 0);
        const open = list.some((t) => t.id === topic);
        return '<details class="vocab-group"' + (open || !topic ? " open" : "") + '><summary>' + esc(name) + ' <small>' + PB.bn(list.length) + "টি বিষয় · " + PB.bn(done) + "/" + PB.bn(total) + " আয়ত্তে</small></summary>"
          + '<div class="vocab-group-list">' + list.map((t) => btn(row(t))).join("") + "</div></details>";
      }).join("");
  }

  // ── ফ্ল্যাশকার্ড: আগে যেগুলোর সময় হয়েছে, তারপর নতুন শব্দ (সর্বোচ্চ ১০টি) ──
  function buildQueue() {
    const list = pool();
    const due = shuffle(list.filter((w) => progress[w.key] && isDue(w)));
    const fresh = list.filter((w) => !progress[w.key]).slice(0, 10);
    queue = [...due, ...fresh];
    get("vocabDue").textContent = queue.length
      ? "আজ " + PB.bn(due.length) + "টি ঝালাই, " + PB.bn(fresh.length) + "টি নতুন শব্দ"
      : "আজকের সব শব্দ শেষ! কাল আবার আসুন, বা অন্য বিষয় বেছে নিন।";
    nextCard();
  }
  function nextCard() {
    current = queue.shift() ?? null;
    flipped = false;
    const card = get("vocabCard");
    card.classList.remove("is-flipped");
    get("vocabKnow").disabled = get("vocabAgain").disabled = true;
    get("vocabSpeak").disabled = !current;
    if (!current) {
      get("vcFront").innerHTML = '<span class="vc-emoji">🎉</span><small>আজকের শব্দ শেষ হয়েছে</small>';
      get("vcBack").innerHTML = "";
      return;
    }
    get("vcFront").innerHTML = '<span class="vocab-pos">' + esc(posName[current.pos]) + '</span><span class="vc-emoji" aria-hidden="true">' + esc(current.emoji) + '</span><strong lang="en">' + esc(current.word) + '</strong><em>' + esc(current.say) + "</em><small>কার্ডে চাপ দিয়ে অর্থ দেখুন</small>";
    get("vcBack").innerHTML = "<strong>" + esc(current.meaning) + '</strong><p lang="en">' + esc(current.example) + "</p><p>" + esc(current.exbn) + "</p>"
      + '<p class="vc-pair">' + (current.syn ? "<span>সমার্থক: <b lang=\"en\">" + esc(current.syn) + "</b></span>" : "") + (current.ant ? "<span>বিপরীত: <b lang=\"en\">" + esc(current.ant) + "</b></span>" : "") + "</p>";
  }
  function flip() {
    if (!current) return;
    flipped = !flipped;
    get("vocabCard").classList.toggle("is-flipped", flipped);
    if (flipped) get("vocabKnow").disabled = get("vocabAgain").disabled = false;
  }
  function grade(known) {
    if (!current) return;
    const s = state(current);
    const box = known ? Math.min(gaps.length - 1, s.box + 1) : 0;
    progress[current.key] = { box, due: today() + (known ? gaps[box] : 0) };
    if (!known) queue.splice(Math.min(3, queue.length), 0, current); // একটু পরে আবার
    save(); renderStats(); renderTopics(); renderList();
    if (pageWord === current) renderPage();
    nextCard();
  }

  // ── কুইজ: সাত ধরন ──
  const MODES = [["mix", "🎲 মিশ্র"], ["meaning", "অর্থ বলো"], ["reverse", "ইংরেজি বলো"], ["picture", "🖼️ ছবি দেখে"], ["fill", "✍️ শূন্যস্থান"], ["synonym", "সমার্থক"], ["antonym", "বিপরীত"], ["spell", "🔊 শুনে বানান"]];
  // উদাহরণ বাক্যে শব্দটি ঠিক যেমন আছে তেমন থাকলে শূন্যস্থান-প্রশ্ন বানানো যায়
  const blankRe = (w) => new RegExp("\\b" + w.word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i");
  const canFill = (w) => blankRe(w).test(w.example);
  function renderModes() {
    get("vqModes").innerHTML = MODES.map(([id, label]) => '<button type="button" data-mode="' + id + '" aria-pressed="' + (quizMode === id) + '">' + label + "</button>").join("");
  }
  function nextQuiz() {
    const list = pool();
    let mode = quizMode === "mix" ? shuffle(MODES.map((m) => m[0]).filter((m) => m !== "mix"))[0] : quizMode;
    let item = list[Math.floor(Math.random() * list.length)];
    if (mode === "synonym") {
      const withSyn = list.filter((w) => w.syn);
      item = withSyn[Math.floor(Math.random() * withSyn.length)] || item;
      if (!item.syn) mode = "meaning";
    }
    if (mode === "antonym") {
      const withAnt = list.filter((w) => w.ant);
      item = withAnt[Math.floor(Math.random() * withAnt.length)] || item;
      if (!item.ant) mode = "meaning";
    }
    if (mode === "fill") {
      const fillable = list.filter(canFill);
      item = fillable[Math.floor(Math.random() * fillable.length)] || item;
      if (!canFill(item)) mode = "meaning";
    }
    quiz = { ...quiz, item, mode, locked: false };
    const fb = get("vocabQuizFeedback");
    fb.textContent = ""; fb.className = "";
    const q = get("vocabQuizQ"), opts = get("vocabQuizOptions");
    if (mode === "spell") {
      q.innerHTML = '<p>শব্দটা শুনে ইংরেজি বানান লেখো <button type="button" class="btn btn-secondary vq-hear" data-say="' + esc(item.word) + '">🔊 আবার শোনো</button></p><p class="muted">সংকেত: ' + esc(item.meaning) + " · " + esc(item.emoji) + "</p>";
      opts.innerHTML = '<form class="vq-spell" id="vqSpell"><label class="sr-only" for="vqSpellIn">বানান</label><input id="vqSpellIn" lang="en" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="এখানে লেখো"><button class="btn btn-primary" type="submit">মিলিয়ে দেখো</button></form>';
      speak(item.word);
      return;
    }
    const others = shuffle(list.filter((w) => w.meaning !== item.meaning && w.word !== item.word && (mode !== "picture" || w.emoji !== item.emoji) && !(mode === "synonym" && w.word.toLowerCase() === item.syn.split(",")[0].trim().toLowerCase()) && !(mode === "antonym" && w.word.toLowerCase() === item.ant.split(",")[0].trim().toLowerCase()))).slice(0, 3); // ছবি-কুইজে একই ছবির শব্দ বিকল্পে নয়
    const options = shuffle([item, ...others]);
    const label = (w) => mode === "meaning" ? w.meaning : mode === "synonym" ? (w === item ? item.syn.split(",")[0] : w.word) : mode === "antonym" ? (w === item ? item.ant.split(",")[0] : w.word) : w.word;
    if (mode === "meaning") q.innerHTML = '<p><strong lang="en">' + esc(item.word) + "</strong> <small>(" + esc(item.say) + ")</small> শব্দের অর্থ কী?</p>";
    if (mode === "reverse") q.innerHTML = "<p>“<strong>" + esc(item.meaning) + "</strong>”-এর ইংরেজি কোনটি?</p>";
    if (mode === "picture") q.innerHTML = '<p class="vq-pic" aria-hidden="true">' + esc(item.emoji) + "</p><p>ছবির সাথে কোন শব্দ মেলে?</p>";
    if (mode === "synonym") q.innerHTML = '<p><strong lang="en">' + esc(item.word) + "</strong> শব্দের সমার্থক কোনটি?</p>";
    if (mode === "antonym") q.innerHTML = '<p><strong lang="en">' + esc(item.word) + "</strong> শব্দের বিপরীত কোনটি?</p>";
    if (mode === "fill") q.innerHTML = '<p>শূন্যস্থানে কোন শব্দ বসবে?</p><p class="vq-fill" lang="en">' + esc(item.example.replace(blankRe(item), "_____")) + '</p><p class="muted">' + esc(item.exbn) + "</p>";
    opts.innerHTML = options.map((w) => '<button type="button" data-key="' + esc(w.key) + '"' + (mode === "meaning" ? "" : ' lang="en"') + ">" + esc(label(w)) + "</button>").join("");
  }
  function finish(right, shown) {
    quiz.locked = true;
    quiz.asked += 1;
    if (right) quiz.right += 1;
    const w = quiz.item;
    const fb = get("vocabQuizFeedback");
    fb.className = right ? "vocab-right" : "vocab-wrong";
    fb.innerHTML = (right ? "সঠিক! " : "হয়নি। ") + (shown || "") + '<b lang="en">' + esc(w.word) + "</b> = " + esc(w.meaning) + ' · <span lang="en">' + esc(w.example) + '</span> <button type="button" class="vq-open" data-open="' + esc(w.key) + '">শব্দ-পাতা দেখো</button>';
    get("vocabQuizScore").textContent = "স্কোর " + PB.bn(quiz.right) + " / " + PB.bn(quiz.asked);
    if (!right && progress[w.key]) { progress[w.key] = { box: 0, due: today() }; save(); renderStats(); }
  }
  function answerQuiz(key) {
    if (quiz.locked) return;
    for (const b of get("vocabQuizOptions").querySelectorAll("button")) {
      b.disabled = true;
      if (b.dataset.key === quiz.item.key) b.dataset.state = "right";
      else if (b.dataset.key === key) b.dataset.state = "wrong";
    }
    finish(key === quiz.item.key);
  }
  function answerSpell(value) {
    if (quiz.locked) return;
    const typed = value.trim().toLowerCase();
    if (!typed) return;
    const right = typed === quiz.item.word.toLowerCase();
    get("vqSpellIn").disabled = true;
    finish(right, right ? "" : "তুমি লিখেছ “" + esc(typed) + "”। ঠিক বানান: ");
  }

  // ── তালিকা ──
  function renderList() {
    const term = get("vocabSearch").value;
    const shown = words.filter((w) => inTopic(w) && PB.matches([w.word, w.meaning, w.syn, w.say].join(" "), term));
    get("vocabList").innerHTML = shown.map((w) => '<div class="vocab-row" data-learned="' + learned(w) + '">'
      + '<button type="button" class="vocab-say" data-say="' + esc(w.word) + '" aria-label="' + esc(w.word) + ' উচ্চারণ শুনুন">🔊</button>'
      + '<button type="button" class="vl-open" data-open="' + esc(w.key) + '"><span class="vl-emoji" aria-hidden="true">' + esc(w.emoji) + '</span><strong lang="en">' + esc(w.word) + "</strong> <small>" + esc(w.say) + "</small><span>" + esc(w.meaning) + "</span>"
      + '<em lang="en">' + esc(w.example) + "</em></button>"
      + (learned(w) ? '<span class="vocab-badge">আয়ত্তে</span>' : "") + "</div>").join("")
      || '<p class="muted">এই খোঁজে কোনো শব্দ পাওয়া যায়নি।</p>';
  }
  function openWord(key) {
    const w = words.find((x) => x.key === key);
    if (!w) return;
    pageWord = w;
    get("vwTitle").textContent = "শব্দ-পাতা";
    renderPage();
    get("vocabWord").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // ── ঘটনা ──
  document.querySelector(".vocab-layout").addEventListener("click", (e) => {
    const s = e.target.closest("[data-say]");
    if (s) { e.stopPropagation(); speak(s.dataset.say); return; }
    const o = e.target.closest("[data-open]");
    if (o) openWord(o.dataset.open);
  });
  get("vocabTopics").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-topic]");
    if (!b) return;
    topic = b.dataset.topic;
    if (!inTopic(pageWord)) { pageWord = pool()[0]; renderPage(); }
    renderTopics(); buildQueue(); nextQuiz(); renderList();
  });
  const card = get("vocabCard");
  card.addEventListener("click", flip);
  card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
  get("vocabKnow").addEventListener("click", () => grade(true));
  get("vocabAgain").addEventListener("click", () => grade(false));
  get("vocabSpeak").addEventListener("click", () => current && speak(current.word + ". " + current.example));
  get("vwPrev").addEventListener("click", () => stepPage(-1));
  get("vwNext").addEventListener("click", () => stepPage(1));
  get("vwRandom").addEventListener("click", () => { const l = pool(); pageWord = l[Math.floor(Math.random() * l.length)]; get("vwTitle").textContent = "শব্দ-পাতা"; renderPage(); });
  get("vqModes").addEventListener("click", (e) => { const b = e.target.closest("button[data-mode]"); if (!b) return; quizMode = b.dataset.mode; renderModes(); nextQuiz(); });
  get("vocabQuizOptions").addEventListener("click", (e) => { const b = e.target.closest("button[data-key]"); if (b) answerQuiz(b.dataset.key); });
  get("vocabQuizOptions").addEventListener("submit", (e) => { e.preventDefault(); answerSpell(get("vqSpellIn").value); });
  get("vocabQuizNext").addEventListener("click", nextQuiz);
  get("vocabSearch").addEventListener("input", renderList);
  if (!("speechSynthesis" in window)) { get("vocabSpeak").hidden = true; MODES.splice(MODES.findIndex((m) => m[0] === "spell"), 1); }

  renderTopics(); renderStats(); renderPage(); buildQueue(); renderModes(); nextQuiz(); renderList();
})();

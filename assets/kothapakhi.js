// কথাপাখি: ৫ম শ্রেণির ইংরেজি শব্দ ও বাক্য মুখে বলার অনুশীলন।
// ব্রাউজারের নিজস্ব কণ্ঠ-শোনা (SpeechRecognition) ও কণ্ঠ-পড়া (speechSynthesis) ব্যবহার করে; আমরা কোনো রেকর্ডিং জমা রাখি না।
(() => {
  const root = document.querySelector("[data-kothapakhi]");
  if (!root || typeof EFT5_UNITS === "undefined") return;
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const bn = (n) => String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);
  const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
  const canSpeak = "speechSynthesis" in window;
  const store = {
    get(k) { try { return localStorage.getItem("kp5:" + k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem("kp5:" + k, v); } catch { /* ব্যক্তিগত মোডে জমা না হলেও চলবে */ } }
  };
  const today = new Date().toISOString().slice(0, 10);
  const units = Object.values(EFT5_UNITS).sort((a, b) => a.no - b.no);
  const params = new URLSearchParams(location.search);
  let unitNo = Number(params.get("unit")) || Number(store.get("last")) || 1;
  if (!EFT5_UNITS[unitNo]) unitNo = 1;
  let mode = ["words", "lines", "talk"].includes(params.get("mode")) ? params.get("mode") : "lines";
  let index = 0;

  const BIRD = (mood) => `<svg viewBox="0 0 130 130" aria-hidden="true" class="kp-bird kp-${mood}">
    <path d="M44 74 L24 20 Q30 14 38 22 L56 68 Z" fill="#6f9a35"/>
    <ellipse cx="64" cy="80" rx="31" ry="26" fill="#94c450"/><ellipse cx="72" cy="88" rx="19" ry="15" fill="#f6efd2"/>
    <ellipse class="kp-wing" cx="56" cy="78" rx="17" ry="12" fill="#7fae40" transform="rotate(-18 56 78)"/>
    <circle cx="82" cy="50" r="21" fill="#94c450"/><path d="M64 40c6-9 18-12 30-6" stroke="#d9622b" stroke-width="7" fill="none" stroke-linecap="round"/>
    ${mood === "happy" ? '<path d="M83 49q5-6 10 0" stroke="#24324a" stroke-width="3.4" fill="none" stroke-linecap="round"/>' : '<circle cx="88" cy="48" r="7" fill="#fff"/><circle cx="90" cy="48" r="3.6" fill="#24324a"/><circle cx="91.4" cy="46.4" r="1.2" fill="#fff"/>'}
    <circle cx="84" cy="59" r="3.4" fill="#ffb3a0" opacity=".8"/>
    ${mood === "listen" ? '<path d="M100 49 L124 50 L100 60 Z" fill="#f0a020"/><path d="M100 55 L120 58" stroke="#c97a10" stroke-width="2"/>' : '<path d="M100 51 L126 55 L100 59 Z" fill="#f0a020"/>'}
    <path d="M58 104 l-3 14 M70 104 l3 14" stroke="#c97a2b" stroke-width="3.4" stroke-linecap="round"/>
  </svg>`;

  const clean = (s) => String(s).replace(/[…]+|\.{3}/g, " ").replace(/\s*\/\s*/g, " / ").replace(/\s+/g, " ").trim();
  const words = (s) => clean(s).toLowerCase().replace(/[’']/g, "").split(/[^a-z0-9]+/).filter(Boolean);
  function near(a, b) {
    if (a === b) return true;
    if (Math.min(a.length, b.length) < 4 || Math.abs(a.length - b.length) > 1) return false;
    let i = 0; while (i < a.length && a[i] === b[i]) i++;
    let j = 0; while (j < a.length - i && j < b.length - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j++;
    return Math.max(a.length, b.length) - i - j <= 1;
  }
  // লক্ষ্য বাক্যের প্রতিটি শব্দ শিক্ষার্থীর বলা কথায় ক্রমানুসারে আছে কি না (দীর্ঘতম মিল)
  function compare(target, said) {
    const t = words(target), s = words(said);
    const dp = Array.from({ length: t.length + 1 }, () => new Array(s.length + 1).fill(0));
    for (let i = t.length - 1; i >= 0; i--) for (let j = s.length - 1; j >= 0; j--)
      dp[i][j] = near(t[i], s[j]) ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    const ok = new Array(t.length).fill(false);
    for (let i = 0, j = 0; i < t.length && j < s.length;) {
      if (near(t[i], s[j])) { ok[i] = true; i++; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++;
    }
    return { ok, score: t.length ? ok.filter(Boolean).length / t.length : 0 };
  }

  let voice = null;
  function pickVoice() {
    const list = canSpeak ? speechSynthesis.getVoices() : [];
    voice = list.find((v) => /en-GB/i.test(v.lang) && /Google|Natural|Online/i.test(v.name))
      || list.find((v) => /en-US/i.test(v.lang) && /Google|Natural|Online/i.test(v.name))
      || list.find((v) => /^en[-_](GB|US|IN)/i.test(v.lang)) || list.find((v) => /^en/i.test(v.lang)) || null;
  }
  if (canSpeak) { pickVoice(); speechSynthesis.addEventListener?.("voiceschanged", pickVoice); }
  function say(text, slow, onWord) {
    if (!canSpeak) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(clean(text));
    u.lang = voice?.lang || "en-GB"; if (voice) u.voice = voice;
    u.rate = slow ? 0.62 : 0.88;
    if (onWord) { u.onboundary = (e) => { if (e.name === "word" || e.name === undefined) onWord(e.charIndex); }; u.onend = () => onWord(-1); }
    speechSynthesis.speak(u);
  }

  function items(unit) {
    if (mode === "words") return unit.vocab.map((v) => ({ en: v.w, bn: v.bn, hint: v.say ? "উচ্চারণ: " + v.say.replace(/-/g, " · ") : "", extra: v.ex, emoji: v.emoji || "🔤" }));
    return [...unit.sentences.map(([en, b, tip]) => ({ en, bn: b, hint: tip })), ...(unit.phrases || []).map(([en, b]) => ({ en, bn: b, hint: en.includes("…") ? "… জায়গায় নিজের কথা বসিয়ে বলো" : "" }))];
  }
  const doneKey = (u, m, i) => `d:${u}:${m}:${i}`;
  const doneCount = (u, m, n) => Array.from({ length: n }, (_, i) => store.get(doneKey(u, m, i))).filter(Boolean).length;
  const todayCount = () => Number(store.get("day:" + today)) || 0;

  function shell() {
    const unit = EFT5_UNITS[unitNo];
    const support = Rec ? "" : `<div class="kp-warn" role="status"><strong>এই ব্রাউজারে মাইক দিয়ে বলা কাজ করছে না।</strong> অ্যান্ড্রয়েড ফোন বা কম্পিউটারে <b>Google Chrome</b> বা <b>Microsoft Edge</b> দিয়ে এই পাতা খোলো। ততক্ষণ শুনে শুনে জোরে বলো, তারপর "I said it" চাপো।</div>`;
    root.innerHTML = `
      <section class="kp-hero"><div class="wrap kp-hero-in">
        <div class="kp-hero-bird">${BIRD("happy")}</div>
        <div><p class="kp-kicker">প্রশ্নপাঠ · ৫ম শ্রেণি · English for Today</p>
          <h1 lang="en">KothaPakhi</h1><p class="kp-sub" lang="en">Listen. Speak. Shine!</p>
          <p class="kp-lead">শোনো, মুখে বলো, মিলিয়ে নাও। তুমি যা বলবে KothaPakhi শুনে দেখাবে কোন শব্দ ঠিক হলো আর কোনটা আবার বলতে হবে।</p>
          <p class="kp-today" data-today>আজ বলেছ ${bn(todayCount())}টি বাক্য ও শব্দ</p></div>
      </div></section>
      <div class="wrap kp-body">
        ${support}
        <nav class="kp-units" aria-label="ইউনিট বেছে নাও">${units.map((u) => {
          const n = items(u).length; const d = doneCount(u.no, mode, n);
          return `<button type="button" data-unit="${u.no}" aria-pressed="${u.no === unitNo}"><span>${bn(u.no)}</span><small>${esc(u.title)}</small>${d ? `<i aria-label="${bn(d)}টি হয়েছে">${d >= n ? "★" : bn(d)}</i>` : ""}</button>`;
        }).join("")}</nav>
        <div class="kp-head"><h2 lang="en">Unit ${unit.no}: ${esc(unit.title)} ${unit.emoji || ""}</h2>
          <div class="kp-modes" role="tablist" aria-label="অনুশীলনের ধরন">
            ${[["lines", "💬 Say the Sentence"], ["words", "🔤 Say the Word"], ["talk", "⏱️ One-Minute Talk"]].map(([m, l]) => `<button role="tab" type="button" data-mode="${m}" aria-selected="${m === mode}">${l}</button>`).join("")}
          </div></div>
        <div data-stage></div>
        <details class="kp-help"><summary>কীভাবে ব্যবহার করবে, আর তোমার কথা কোথায় যায়?</summary>
          <ol><li><b>🔊 Listen</b> চেপে বাক্যটা শোনো। ধীরে শুনতে <b>🐢</b> চাপো।</li><li><b>🎤 Speak</b> চেপে জোরে ও পরিষ্কার করে বলো। প্রথমবার ব্রাউজার মাইক ব্যবহারের অনুমতি চাইবে, "Allow" দাও।</li><li>সবুজ শব্দ ঠিক হয়েছে, হলুদ শব্দ আবার বলো। সব সবুজ হলে পরের বাক্যে যাও।</li></ol>
          <p>KothaPakhi তোমার কোনো রেকর্ডিং আমাদের কাছে জমা রাখে না। তবে Chrome-এ কথা লেখায় বদলাতে ব্রাউজার তোমার কণ্ঠ Google-এর সার্ভারে পাঠায়, তাই ইন্টারনেট লাগে। কখনো নিজের নাম-ঠিকানা বা ফোন নম্বর বলো না। তোমার অগ্রগতি শুধু এই ডিভাইসেই থাকে।</p>
          <p>মূল পাঠ পড়ো <a href="english-five.html?unit=${unit.no}">৫ম শ্রেণি ইংরেজি পাঠ</a> পাতায়।</p></details>
      </div>`;
    root.querySelector(".kp-units").addEventListener("click", (e) => { const b = e.target.closest("[data-unit]"); if (b) { unitNo = Number(b.dataset.unit); index = 0; go(); } });
    root.querySelector(".kp-modes").addEventListener("click", (e) => { const b = e.target.closest("[data-mode]"); if (b) { mode = b.dataset.mode; index = 0; go(); } });
    stage();
  }
  function go() {
    store.set("last", unitNo);
    history.replaceState(null, "", "?unit=" + unitNo + (mode !== "lines" ? "&mode=" + mode : ""));
    speechSynthesis?.cancel?.(); stopRec();
    shell();
    root.querySelector(".kp-head").scrollIntoView({ block: "nearest" });
  }

  let rec = null;
  function stopRec() { try { rec?.abort(); } catch { /* ignore */ } rec = null; }
  function bumpToday() { store.set("day:" + today, todayCount() + 1); const el = root.querySelector("[data-today]"); if (el) el.textContent = "আজ বলেছ " + bn(todayCount()) + "টি বাক্য ও শব্দ"; }

  function stage() {
    const box = root.querySelector("[data-stage]");
    const unit = EFT5_UNITS[unitNo];
    if (mode === "talk") return talk(box, unit);
    const list = items(unit); index = Math.min(index, list.length - 1);
    const it = list[index];
    const tw = clean(it.en).split(" ");
    box.innerHTML = `
      <div class="kp-card">
        <div class="kp-top"><span class="kp-count">${bn(index + 1)}/${bn(list.length)}</span>
          <div class="kp-dots">${list.map((_, i) => `<i class="${store.get(doneKey(unitNo, mode, i)) ? "on" : ""}${i === index ? " cur" : ""}"></i>`).join("")}</div></div>
        <div class="kp-main">
          <div class="kp-side">${BIRD("idle")}<p class="kp-bubble" data-bubble aria-live="polite">${mode === "words" ? "শব্দটা শোনো, তারপর বলো!" : "আগে শোনো, তারপর জোরে বলো!"}</p></div>
          <div class="kp-text">
            ${mode === "words" ? `<div class="kp-emoji" aria-hidden="true">${it.emoji}</div>` : ""}
            <p class="kp-en" lang="en" data-target>${tw.map((w, i) => `<span data-w="${i}">${esc(w)}</span>`).join(" ")}</p>
            <p class="kp-bn">${esc(it.bn)}</p>
            ${it.hint ? `<p class="kp-hint">💡 ${esc(it.hint)}</p>` : ""}
            ${it.extra ? `<p class="kp-extra" lang="en">${esc(it.extra)}</p>` : ""}
            <p class="kp-heard" data-heard hidden></p>
          </div>
        </div>
        <div class="kp-actions">
          <button type="button" class="kp-btn kp-listen" data-act="listen" ${canSpeak ? "" : "disabled"}>🔊 Listen</button>
          <button type="button" class="kp-btn kp-slow" data-act="slow" aria-label="ধীরে শোনো" ${canSpeak ? "" : "disabled"}>🐢</button>
          ${Rec ? `<button type="button" class="kp-btn kp-mic" data-act="mic">🎤 Speak</button>` : `<button type="button" class="kp-btn kp-mic" data-act="self">✅ I said it</button>`}
        </div>
        <div class="kp-nav">
          <button type="button" class="kp-link" data-act="prev" ${index ? "" : "disabled"}>← Back</button>
          <button type="button" class="kp-link" data-act="next">${index < list.length - 1 ? "Next →" : "Unit done 🎉"}</button>
        </div>
      </div>`;
    const target = box.querySelector("[data-target]"), bubble = box.querySelector("[data-bubble]"), heard = box.querySelector("[data-heard]");
    const birdBox = box.querySelector(".kp-side");
    const setBird = (m, text) => { birdBox.querySelector("svg").outerHTML = BIRD(m); if (text) bubble.textContent = text; };
    const markSpoken = (ci) => {
      let pos = 0; const text = clean(it.en);
      target.querySelectorAll("[data-w]").forEach((s, i) => { const start = text.indexOf(tw[i], pos); pos = start + tw[i].length; s.classList.toggle("speaking", ci >= 0 && ci >= start && ci < pos + 1); });
    };
    const done = () => { if (!store.get(doneKey(unitNo, mode, index))) { store.set(doneKey(unitNo, mode, index), 1); } bumpToday(); box.querySelectorAll(".kp-dots i")[index]?.classList.add("on"); };
    box.querySelector(".kp-actions").addEventListener("click", (e) => {
      const act = e.target.closest("[data-act]")?.dataset.act;
      if (act === "listen" || act === "slow") { setBird("idle", act === "slow" ? "ধীরে ধীরে শোনো…" : "মন দিয়ে শোনো…"); say(it.en, act === "slow", markSpoken); }
      if (act === "self") { done(); setBird("happy", "শাবাশ! জোরে বলেছ তো? এবার পরেরটা।"); }
      if (act === "mic") listen();
    });
    box.querySelector(".kp-nav").addEventListener("click", (e) => {
      const act = e.target.closest("[data-act]")?.dataset.act;
      if (act === "prev") { index--; stage(); }
      if (act === "next") { if (index < list.length - 1) { index++; stage(); } else { mode = mode === "lines" ? "words" : mode === "words" ? "talk" : "lines"; index = 0; go(); } }
    });
    function listen() {
      const btn = box.querySelector("[data-act=mic]");
      if (rec) { stopRec(); btn.textContent = "🎤 Speak"; btn.classList.remove("on"); return; }
      speechSynthesis?.cancel?.();
      rec = new Rec(); rec.lang = "en-US"; rec.interimResults = true; rec.maxAlternatives = 4; rec.continuous = false;
      let best = null, finalGot = false;
      btn.textContent = "⏹ Stop"; btn.classList.add("on"); setBird("listen", "শুনছি… এবার বলো!"); heard.hidden = false; heard.textContent = "…";
      rec.onresult = (ev) => {
        const r = ev.results[ev.results.length - 1];
        const alts = Array.from(r).map((a) => a.transcript);
        heard.textContent = "তুমি বললে: " + alts[0];
        if (r.isFinal) {
          finalGot = true;
          best = alts.map((a) => ({ a, ...compare(it.en, a) })).sort((x, y) => y.score - x.score)[0];
        }
      };
      rec.onerror = (ev) => {
        const msg = ev.error === "not-allowed" || ev.error === "service-not-allowed" ? "মাইক ব্যবহারের অনুমতি দাওনি। ঠিকানার পাশের 🔒 চিহ্নে চেপে Microphone: Allow করো।"
          : ev.error === "no-speech" ? "কিছু শুনতে পাইনি। একটু জোরে আবার বলো!" : ev.error === "network" ? "ইন্টারনেট সংযোগ লাগবে। সংযোগ দেখে আবার চেষ্টা করো।" : ev.error === "aborted" ? "" : "শুনতে সমস্যা হলো, আবার চেষ্টা করো।";
        if (msg) setBird("idle", msg);
      };
      rec.onend = () => {
        rec = null; btn.textContent = "🎤 Try again"; btn.classList.remove("on");
        if (!finalGot || !best) { if (heard.textContent === "…") heard.hidden = true; return; }
        heard.textContent = "তুমি বললে: " + best.a;
        // শব্দভিত্তিক রং
        const ok = best.ok; let k = 0;
        target.querySelectorAll("[data-w]").forEach((s) => { const n = words(s.textContent).length; if (!n) return; const all = ok.slice(k, k + n).every(Boolean); s.classList.remove("good", "miss"); s.classList.add(all ? "good" : "miss"); k += n; });
        const pct = Math.round(best.score * 100);
        if (best.score >= 0.85) { done(); setBird("happy", pct === 100 ? "দারুণ! একদম ঠিক বলেছ! 🎉" : "খুব ভালো! প্রায় সব ঠিক। ⭐"); }
        else if (best.score >= 0.5) setBird("idle", "ভালো চেষ্টা! হলুদ শব্দগুলো শুনে আবার বলো।");
        else setBird("idle", "আরেকবার চেষ্টা করো। আগে 🔊 শুনে নাও, তারপর ধীরে ধীরে বলো।");
      };
      try { rec.start(); } catch { stopRec(); }
    }
  }

  function talk(box, unit) {
    const w = unit.practice?.write || { prompt: "নিজের সম্পর্কে ইংরেজিতে বলো।", model: ["My name is …", "I read in class five.", "I like to play football."], help: "" };
    box.innerHTML = `
      <div class="kp-card kp-talk">
        <div class="kp-main">
          <div class="kp-side">${BIRD("idle")}<p class="kp-bubble" data-bubble aria-live="polite">এক মিনিট ইংরেজিতে কথা বলো। যত বেশি শব্দ, তত বেশি তারা!</p></div>
          <div class="kp-text">
            <p class="kp-prompt">🎯 ${esc(w.prompt.replace(/লেখো/g, "বলো").replace(/লিখ/g, "বল"))}</p>
            <div class="kp-model"><p>এভাবে শুরু করতে পারো:</p><ul lang="en">${w.model.map((m) => `<li>${esc(m)}</li>`).join("")}</ul>${w.help ? `<p class="kp-hint">💡 ${esc(w.help.replace(/লিখ/g, "বল"))}</p>` : ""}</div>
            <div class="kp-timer" aria-live="off"><span data-time>১:০০</span><div><i data-bar></i></div></div>
            <p class="kp-heard kp-transcript" data-heard hidden></p>
            <p class="kp-result" data-result aria-live="polite"></p>
          </div>
        </div>
        <div class="kp-actions">
          <button type="button" class="kp-btn kp-listen" data-act="model" ${canSpeak ? "" : "disabled"}>🔊 Hear a sample</button>
          ${Rec ? `<button type="button" class="kp-btn kp-mic" data-act="go">🎤 Start</button>` : ""}
        </div>
      </div>`;
    const bubble = box.querySelector("[data-bubble]"), heard = box.querySelector("[data-heard]"), out = box.querySelector("[data-result]");
    const time = box.querySelector("[data-time]"), bar = box.querySelector("[data-bar]");
    const setBird = (m, text) => { box.querySelector(".kp-side svg").outerHTML = BIRD(m); bubble.textContent = text; };
    let timer = null, text = "", t0 = 0, running = false;
    function finish() {
      running = false; clearInterval(timer); stopRec();
      const btn = box.querySelector("[data-act=go]"); if (btn) { btn.textContent = "🎤 Start again"; btn.classList.remove("on"); }
      const n = words(text).length, stars = n >= 40 ? 3 : n >= 20 ? 2 : n >= 8 ? 1 : 0;
      out.innerHTML = n ? `তুমি বলেছ <b>${bn(n)}টি</b> শব্দ ${"⭐".repeat(stars) || "🙂"}` : "";
      const bestK = "talk:" + unitNo; const prev = Number(store.get(bestK)) || 0;
      if (n > prev) store.set(bestK, n);
      if (n) bumpToday();
      setBird(stars >= 2 ? "happy" : "idle", !n ? "কিছু শুনতে পাইনি। মাইকের কাছে মুখ এনে জোরে বলো।" : stars === 3 ? "অসাধারণ! তুমি তো ইংরেজিতে গল্প বলতে পারো! 🎉" : stars === 2 ? "দারুণ! আরেকবার বললে আরও বেশি পারবে।" : "ভালো শুরু! নমুনা বাক্যগুলো দেখে আরেকবার চেষ্টা করো।" + (prev && n <= prev ? ` (তোমার সেরা: ${bn(prev)} শব্দ)` : ""));
    }
    function startRec() {
      rec = new Rec(); rec.lang = "en-US"; rec.interimResults = true; rec.continuous = true;
      let base = text;
      rec.onresult = (ev) => {
        let fin = "", tmp = "";
        for (let i = 0; i < ev.results.length; i++) (ev.results[i].isFinal ? (fin += ev.results[i][0].transcript + " ") : (tmp += ev.results[i][0].transcript));
        text = (base + " " + fin).trim(); heard.hidden = false; heard.textContent = (text + " " + tmp).trim() || "…";
      };
      rec.onerror = (ev) => { if (ev.error === "not-allowed" || ev.error === "service-not-allowed") { setBird("idle", "মাইক ব্যবহারের অনুমতি দাও, তারপর আবার শুরু করো।"); finish(); } };
      rec.onend = () => { if (running) { try { startRec(); } catch { finish(); } } };
      try { rec.start(); } catch { finish(); }
    }
    box.querySelector(".kp-actions").addEventListener("click", (e) => {
      const act = e.target.closest("[data-act]")?.dataset.act;
      if (act === "model") { say(w.model.join(" "), false); setBird("idle", "নমুনাটা শোনো, তারপর নিজের মতো করে বলো।"); }
      if (act === "go") {
        const btn = e.target.closest("[data-act]");
        if (running) return finish();
        speechSynthesis?.cancel?.(); text = ""; out.textContent = ""; heard.hidden = false; heard.textContent = "…";
        running = true; t0 = Date.now(); btn.textContent = "⏹ Finish"; btn.classList.add("on"); setBird("listen", "শুনছি… বলতে থাকো!");
        startRec();
        timer = setInterval(() => {
          const left = Math.max(0, 60 - (Date.now() - t0) / 1000);
          time.textContent = bn("0:" + String(Math.ceil(left)).padStart(2, "0")).replace("০:৬০", "১:০০");
          bar.style.width = (100 - left / 60 * 100) + "%";
          if (left <= 0) finish();
        }, 250);
      }
    });
  }
  shell();
})();

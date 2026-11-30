// খুদে পাঠশালা: ১ম–৪র্থ শ্রেণির জন্য খেলার মাধ্যমে গণিত ও ইংরেজি।
// পদ্ধতি: বস্তু → ছবি → সংখ্যা (CPA)। প্রতিটি খেলা ১০ প্রশ্নের একটি রাউন্ড; শেষে তারা আর স্টিকার।
// সঙ্গী চরিত্র: টুনটুনি পাখি (নিজস্ব আঁকা SVG)।
(() => {
  const root = document.querySelector("[data-junior]");
  if (!root) return;
  const kind = root.dataset.junior;

  // ── সাধারণ সাহায্যকারী ──
  const BN = "০১২৩৪৫৬৭৮৯";
  const bn = (n) => String(n).replace(/\d/g, (d) => BN[d]);
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = (list) => list[Math.floor(Math.random() * list.length)];
  const shuffle = (list) => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const el = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const strip = (html) => { const d = document.createElement("div"); d.innerHTML = html; d.querySelectorAll("small").forEach((x) => x.remove()); return d.textContent.replace(/\s+/g, " ").trim(); };
  const store = {
    get(key, fallback) { try { const v = localStorage.getItem("jr:" + key); return v === null ? fallback : JSON.parse(v); } catch { return fallback; } },
    set(key, value) { try { localStorage.setItem("jr:" + key, JSON.stringify(value)); } catch { /* ব্যক্তিগত মোডে সংরক্ষণ না হলেও খেলা চলবে */ } }
  };
  const calm = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  // ── ছবি (নিজস্ব SVG) ──
  const sv = (body, vb = "0 0 40 40") => `<svg class="jr-sp" viewBox="${vb}" aria-hidden="true">${body}</svg>`;
  const SPRITE = {
    apple: sv('<path d="M20 13c-3-3-12-3-13 6s6 17 13 15c7 2 14-6 13-15s-10-9-13-6z" fill="#e8463a"/><path d="M20 13c0-4 1-7 4-9" stroke="#6b3e1f" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M22 9c3-4 9-3 10-1-3 3-7 3-10 1z" fill="#43a047"/><ellipse cx="13" cy="20" rx="2.4" ry="4.2" fill="#fff" opacity=".4"/>'),
    mango: sv('<path d="M9 25c-1-10 8-17 18-15 7 2 6 13-1 19s-16 6-17-4z" fill="#ffb300"/><path d="M21 31c6-1 11-7 11-13" stroke="#ff7043" stroke-width="5" fill="none" opacity=".45" stroke-linecap="round"/><path d="M26 10c1-4 4-6 8-6-1 4-4 6-8 6z" fill="#43a047"/><ellipse cx="15" cy="20" rx="2" ry="4" fill="#fff" opacity=".4"/>'),
    fish: sv('<path d="M6 20c6-9 18-10 25 0-7 10-19 9-25 0z" fill="#3fa7e0"/><path d="M30 20l8-7v14z" fill="#2b86bf"/><path d="M15 13c3 4 3 10 0 14" stroke="#fff" stroke-width="1.6" fill="none" opacity=".6"/><circle cx="11" cy="18" r="2" fill="#24324a"/>'),
    ball: sv('<circle cx="20" cy="20" r="15" fill="#fff" stroke="#24324a" stroke-width="1.6"/><path d="M20 5a15 15 0 0 1 13 22L20 20z" fill="#ef5b3b"/><path d="M7 27A15 15 0 0 1 20 5v15z" fill="#2f9e62"/><path d="M33 27a15 15 0 0 1-26 0l13-7z" fill="#ffc928"/>'),
    flower: sv('<path d="M20 22v16" stroke="#43a047" stroke-width="2.6"/><g fill="#ff7aa8"><circle cx="20" cy="9" r="6"/><circle cx="29" cy="15" r="6"/><circle cx="26" cy="25" r="6"/><circle cx="14" cy="25" r="6"/><circle cx="11" cy="15" r="6"/></g><circle cx="20" cy="17" r="5" fill="#ffd23f"/>'),
    star: sv('<path d="M20 3l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#ffc928" stroke="#e0a400" stroke-width="1.4" stroke-linejoin="round"/>'),
    balloon: sv('<path d="M20 30c-8-2-12-9-11-16S16 3 20 3s12 4 11 11-3 14-11 16z" fill="#8f6cf0"/><path d="M18 30h4l-2 3z" fill="#7556d6"/><path d="M20 33c-3 3 3 4 0 7" stroke="#7a8794" stroke-width="1.2" fill="none"/><ellipse cx="15" cy="12" rx="2.4" ry="4.4" fill="#fff" opacity=".45"/>'),
    chick: sv('<ellipse cx="20" cy="25" rx="13" ry="11" fill="#ffd84a"/><circle cx="22" cy="13" r="8" fill="#ffd84a"/><path d="M29 13l6 2-6 2z" fill="#f08a24"/><circle cx="24" cy="11" r="1.8" fill="#24324a"/><path d="M12 24c4 3 9 3 12 0" stroke="#f0b400" stroke-width="2" fill="none"/>'),
    egg: sv('<ellipse cx="20" cy="22" rx="11" ry="14" fill="#fff6e6" stroke="#d9c7a8" stroke-width="1.4"/><ellipse cx="16" cy="17" rx="2.4" ry="4" fill="#fff"/>'),
    leaf: sv('<path d="M6 34C6 16 18 6 34 6c0 16-10 28-28 28z" fill="#5cb85c"/><path d="M6 34L26 14" stroke="#3d8b3d" stroke-width="2"/>')
  };
  const THINGS = [["apple", "আপেল"], ["fish", "মাছ"], ["ball", "বল"], ["flower", "ফুল"], ["chick", "ছানা"], ["mango", "আম"], ["star", "তারা"], ["balloon", "বেলুন"], ["egg", "ডিম"]].map(([k, n]) => [SPRITE[k], n, k]);

  // টুনটুনি: দর্জি পাখি, খাড়া লেজ আর লালচে টুপি
  const BUDDY = `<svg class="jr-buddy-svg" viewBox="0 0 130 130" aria-hidden="true">
    <path class="jr-tail" d="M44 74 L24 20 Q30 14 38 22 L56 68 Z" fill="#6f9a35"/>
    <ellipse cx="64" cy="80" rx="31" ry="26" fill="#94c450"/>
    <ellipse cx="72" cy="88" rx="19" ry="15" fill="#f6efd2"/>
    <ellipse class="jr-wing" cx="56" cy="78" rx="17" ry="12" fill="#7fae40" transform="rotate(-18 56 78)"/>
    <g class="jr-head"><circle cx="82" cy="50" r="21" fill="#94c450"/>
    <path d="M62 46c4-14 22-20 36-10-12-4-25-2-36 10z" fill="#d9622b"/><path d="M64 40c6-9 18-12 30-6" stroke="#d9622b" stroke-width="7" fill="none" stroke-linecap="round"/>
    <circle cx="88" cy="48" r="7" fill="#fff"/><circle class="jr-pupil" cx="90" cy="48" r="3.6" fill="#24324a"/><circle cx="91.4" cy="46.4" r="1.2" fill="#fff"/>
    <circle cx="84" cy="59" r="3.4" fill="#ffb3a0" opacity=".8"/>
    <path class="jr-beak" d="M100 51 L126 55 L100 59 Z" fill="#f0a020"/></g>
    <path d="M58 104 l-3 14 M70 104 l3 14" stroke="#c97a2b" stroke-width="3.4" stroke-linecap="round"/>
  </svg>`;
  const BACKDROP = `<svg class="jr-backdrop" viewBox="0 0 1000 560" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs><linearGradient id="jrSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd8ff"/><stop offset="1" stop-color="#e6f6ff"/></linearGradient></defs>
    <rect width="1000" height="560" fill="url(#jrSky)"/>
    <circle cx="880" cy="90" r="46" fill="#ffd54a"/><circle cx="880" cy="90" r="64" fill="#ffd54a" opacity=".25"/>
    <g fill="#fff" class="jr-clouds"><ellipse cx="170" cy="90" rx="70" ry="24"/><ellipse cx="215" cy="74" rx="42" ry="26"/><ellipse cx="600" cy="60" rx="56" ry="18"/><ellipse cx="635" cy="48" rx="32" ry="20"/></g>
    <path d="M0 400 Q150 300 320 370 T640 350 T1000 330 V560 H0Z" fill="#a8df8e"/>
    <path d="M0 450 Q220 390 480 440 T1000 420 V560 H0Z" fill="#7cc96b"/>
    <path d="M0 510 Q260 480 520 505 T1000 495 V560 H0Z" fill="#5fb35a"/>
  </svg>`;

  // ── উচ্চারণ ──
  const synth = "speechSynthesis" in window ? window.speechSynthesis : null;
  let voices = [];
  const loadVoices = () => { voices = synth ? synth.getVoices() : []; };
  if (synth) { loadVoices(); synth.addEventListener?.("voiceschanged", loadVoices); }
  function say(text, lang = "en-US") {
    if (!synth || !text) return false;
    const base = lang.slice(0, 2);
    const voice = voices.find((v) => v.lang === lang) || voices.find((v) => v.lang?.replace("_", "-").startsWith(base));
    if (!voice && base !== "en") return false;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = voice?.lang || lang; if (voice) u.voice = voice;
    u.rate = base === "bn" ? 0.95 : 0.82; u.pitch = 1.1;
    synth.speak(u);
    return true;
  }
  const hasBangla = () => voices.some((v) => v.lang?.replace("_", "-").startsWith("bn"));
  const sayBn = (text) => say(strip(text), "bn-BD");

  // ── শব্দসংকেত ──
  let audio;
  let soundOn = store.get("sound", true);
  function tone(notes, type = "sine", gap = 0.11, vol = 0.16) {
    if (!soundOn) return;
    try {
      audio ??= new (window.AudioContext || window.webkitAudioContext)();
      notes.forEach((f, i) => {
        const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * gap;
        o.type = type; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
        o.connect(g).connect(audio.destination); o.start(t); o.stop(t + 0.32);
      });
    } catch { /* শব্দ না হলেও খেলা চলবে */ }
  }
  const chime = (good) => good ? tone([523, 659, 784]) : tone([330, 262], "triangle");
  const fanfare = () => tone([523, 659, 784, 1047, 784, 1047], "triangle", 0.13, 0.18);
  const pop = () => tone([880], "sine", 0, 0.08);

  // ── কনফেটি ──
  function confetti(host, count = 90) {
    if (calm) return;
    const c = document.createElement("canvas"); c.className = "jr-confetti"; host.append(c);
    const r = host.getBoundingClientRect(); c.width = r.width; c.height = r.height;
    const ctx = c.getContext("2d"), colors = ["#ef5b3b", "#ffc928", "#2f9e62", "#3fa7e0", "#8f6cf0", "#ff7aa8"];
    const bits = Array.from({ length: count }, () => ({ x: r.width / 2 + rnd(-60, 60), y: r.height * 0.45, vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 13 - 4, s: rnd(6, 11), c: pick(colors), a: Math.random() * 6, va: (Math.random() - 0.5) * 0.3 }));
    let t = 0;
    (function frame() {
      ctx.clearRect(0, 0, c.width, c.height);
      bits.forEach((b) => { b.vy += 0.38; b.x += b.vx; b.y += b.vy; b.a += b.va; ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.a); ctx.fillStyle = b.c; ctx.fillRect(-b.s / 2, -b.s / 4, b.s, b.s / 2); ctx.restore(); });
      if (++t < 110) requestAnimationFrame(frame); else c.remove();
    })();
  }

  // ── তারা, স্টিকার ──
  const STICKERS = ["🦁", "🐘", "🦒", "🐢", "🦋", "🐬", "🦉", "🐝", "🦚", "🐙", "🦊", "🐼", "🐯", "🦜", "🐳", "🦄", "🐞", "🐸", "🐰", "🐨"];
  const bestKey = "best:" + kind;
  let best = store.get(bestKey, {});
  let stars = store.get("stars:" + kind, 0);
  const starOut = root.querySelector("[data-stars]");
  const showStars = () => { if (starOut) starOut.textContent = bn(stars); };
  showStars();
  function addStar() { stars += 1; store.set("stars:" + kind, stars); showStars(); const box = starOut?.parentElement; if (box) { box.classList.remove("jr-pop"); void box.offsetWidth; box.classList.add("jr-pop"); } }

  const praise = ["দারুণ!", "বাহ, ঠিক হয়েছে!", "চমৎকার!", "তুমি পারো!", "একদম ঠিক!", "সাবাশ!", "অসাধারণ!"];
  const retry = ["আরেকবার দেখো তো!", "প্রায় হয়েছে, আবার চেষ্টা করো।", "ভেবে দেখো, তুমি পারবে।"];

  // ── খেলার মঞ্চ, টুনটুনি আর রাউন্ড ──
  const ROUND = 10;
  let round = null;          // {id, n, right}
  let advanceTimer;
  let buddy, bubble, pathEl, board;
  function buddySay(html, mood, speak = false) {
    if (!bubble) return;
    bubble.innerHTML = html; bubble.hidden = !html;
    buddy.classList.remove("is-happy", "is-sad"); void buddy.offsetWidth;
    if (mood) buddy.classList.add("is-" + mood);
    if (speak && store.get("voice", true)) sayBn(html);
  }
  function paintPath() {
    if (!pathEl) return;
    pathEl.hidden = !round;
    if (!round) return;
    pathEl.innerHTML = Array.from({ length: ROUND }, (_, i) => `<span class="${i < round.n ? (round.marks[i] ? "is-good" : "is-done") : i === round.n ? "is-now" : ""}"></span>`).join("") + `<b>${bn(Math.min(round.n + 1, ROUND))}/${bn(ROUND)}</b>`;
  }
  // প্রশ্নের সঠিক উত্তর হলে রাউন্ড এগোয়; ১০টি হলে উদযাপন
  function scored(firstTry, next) {
    clearTimeout(advanceTimer);
    if (!round) { advanceTimer = setTimeout(next, 1500); return; }
    round.marks[round.n] = firstTry; round.n += 1; if (firstTry) round.right += 1;
    paintPath();
    advanceTimer = setTimeout(() => round.n >= ROUND ? celebrate(next) : next(), 1500);
  }
  function celebrate(next) {
    const r = round.right, got = r >= 9 ? 3 : r >= 6 ? 2 : 1, id = round.id;
    const prev = best[id] || 0; if (got > prev) { best[id] = got; store.set(bestKey, best); }
    const book = store.get("stickers", []), sticker = STICKERS[(book.length) % STICKERS.length];
    book.push(sticker); store.set("stickers", book);
    const ov = el(`<div class="jr-win" role="dialog" aria-modal="true" aria-label="রাউন্ড শেষ">
      <div class="jr-win-card"><p class="jr-win-stars">${[1, 2, 3].map((i) => `<span class="${i <= got ? "is-on" : ""}">★</span>`).join("")}</p>
      <h3>${got === 3 ? "অসাধারণ! তুমি চ্যাম্পিয়ন!" : got === 2 ? "খুব ভালো খেলেছ!" : "ভালো হয়েছে, আবার খেললে আরও ভালো হবে!"}</h3>
      <p>১০টির মধ্যে প্রথম চেষ্টায় ঠিক: <b>${bn(r)}টি</b></p>
      <div class="jr-sticker"><span>${sticker}</span><small>নতুন স্টিকার পেলে!</small></div>
      <div class="jr-win-actions"><button type="button" class="jr-btn jr-btn-go" data-again>আবার খেলো</button><a class="jr-btn" href="#">অন্য খেলা বেছে নাও</a></div></div></div>`);
    board.closest(".jr-scene").append(ov); fanfare(); confetti(ov, 140);
    buddySay(got === 3 ? "ইয়াহু! তুমি তো দারুণ!" : "শাবাশ! চলো আবার খেলি!", "happy", true);
    ov.querySelector("[data-again]").addEventListener("click", () => { ov.remove(); round = { id, n: 0, right: 0, marks: [] }; paintPath(); next(); });
    ov.querySelector("[data-again]").focus();
  }

  // সাধারণ বহুনির্বাচনি প্রশ্ন
  // opts: {prompt, visual, choices:[{label, value, speak?}], answer, explain, hint, onNext, big}
  function ask(stage, opts) {
    const card = el(`<div class="jr-q">
      <div class="jr-sign"><p class="jr-prompt">${opts.prompt}</p><button type="button" class="jr-hear" aria-label="প্রশ্নটি শোনো">🔊</button></div>
      ${opts.visual ? `<div class="jr-visual">${opts.visual}</div>` : ""}
      <div class="jr-choices ${opts.big ? "is-big" : ""}" role="group" aria-label="উত্তর বেছে নাও"></div>
      <p class="jr-feedback" role="status" aria-live="polite"></p>
    </div>`);
    const box = card.querySelector(".jr-choices"), fb = card.querySelector(".jr-feedback");
    const hear = card.querySelector(".jr-hear");
    hear.hidden = !hasBangla(); hear.addEventListener("click", () => sayBn(opts.prompt));
    let tries = 0, done = false;
    opts.choices.forEach((c, i) => {
      const b = el(`<button type="button" class="jr-choice${strip(String(c.label)).length > 6 ? " is-long" : ""}" style="--i:${i}">${c.label}</button>`);
      b.addEventListener("click", () => {
        if (done) return;
        if (c.speak) say(c.speak);
        if (String(c.value) === String(opts.answer)) {
          done = true; b.classList.add("is-right"); chime(true); if (tries === 0) addStar();
          box.querySelectorAll(".jr-choice").forEach((x) => { if (x !== b) x.disabled = true; });
          fb.innerHTML = opts.explain || ""; fb.className = "jr-feedback is-right";
          buddySay(pick(praise), "happy", !c.speak);
          scored(tries === 0, opts.onNext);
        } else {
          tries += 1; b.classList.add("is-wrong"); b.disabled = true; chime(false);
          const msg = tries >= 2 && opts.hint ? opts.hint : pick(retry);
          fb.textContent = ""; buddySay(msg, "sad", true);
        }
      });
      box.append(b);
    });
    stage.replaceChildren(card);
    opts.after?.(card);
    buddySay(opts.intro || "", null);
    return card;
  }
  // নিজস্ব খেলায় সঠিক হলে
  function win(fb, html, firstTry, next) {
    chime(true); if (firstTry) addStar();
    fb.innerHTML = html; fb.className = "jr-feedback is-right";
    buddySay(pick(praise), "happy", true);
    confetti(board.closest(".jr-scene"), 40);
    scored(firstTry, next);
  }
  function miss(fb, text) { chime(false); fb.textContent = text; fb.className = "jr-feedback is-wrong"; buddySay(text.length < 40 ? text : pick(retry), "sad"); }
  function numberChoices(answer, count = 4, min = 0) {
    const set = new Set([answer]);
    let spread = 1;
    while (set.size < count) { const n = answer + rnd(-spread - 1, spread + 1); if (n >= min && n !== answer) set.add(n); spread++; }
    return shuffle([...set]).map((n) => ({ label: bn(n), value: n }));
  }
  const range = (level) => [10, 20, 50, 100][level - 1];
  const NAMES = ["রিয়া", "সামি", "তানহা", "আয়ান", "মিম", "রাফি", "নুসরাত", "ফাহিম", "লাবিবা", "আরিফ"];

  // ═══════════════ গণিত ═══════════════
  const math = [
    { id: "count", icon: "🔢", title: "গুনে দেখি", desc: "ছবিতে ছুঁয়ে ছুঁয়ে গোনো", run(stage, L) {
      const max = [10, 20, 30, 40][L - 1];
      const n = rnd(L === 1 ? 1 : 5, max), [e, name] = pick(THINGS);
      const items = Array.from({ length: n }, (_, i) => `<button type="button" class="jr-obj" data-i="${i}" aria-label="${name}">${e}</button>`).join("");
      ask(stage, {
        prompt: `কয়টি ${name}? প্রতিটি ছবিতে ছুঁয়ে গোনো, তারপর সংখ্যা বেছে নাও।`,
        visual: `<div class="jr-objs ${n > 20 ? "is-dense" : ""}">${items}</div><p class="jr-tally" aria-live="polite">গোনা: <b>০</b></p>`,
        choices: numberChoices(n, 4, 1), answer: n, explain: `এখানে মোট ${bn(n)}টি ${name}।`, hint: "একটি একটি করে ছুঁয়ে গোনো, ভুলে গেলে আবার শুরু করো।",
        onNext: () => this.run(stage, L),
        after(card) {
          let c = 0; const out = card.querySelector(".jr-tally b");
          card.querySelectorAll(".jr-obj").forEach((o) => o.addEventListener("click", () => {
            if (o.classList.contains("is-counted")) return;
            c += 1; o.classList.add("is-counted"); o.dataset.n = bn(c); out.textContent = bn(c);
            if (!say(bn(c), "bn-BD")) say(String(c));
          }));
        }
      });
    } },
    { id: "tenframe", icon: "🟦", title: "দশের ঘর", desc: "এক নজরে সংখ্যা চিনি, ১০ বানাই", run(stage, L) {
      const frames = L === 1 ? 1 : 2, n = rnd(1, frames * 10 - 1);
      const mode = L === 1 ? pick(["how", "make10"]) : pick(["how", "make10", "how"]);
      const cells = (fill) => Array.from({ length: 10 }, (_, i) => `<span class="jr-cell ${i < fill ? "is-on" : ""}"></span>`).join("");
      const frameHtml = Array.from({ length: frames }, (_, f) => `<div class="jr-frame">${cells(Math.max(0, Math.min(10, n - f * 10)))}</div>`).join("");
      if (mode === "make10" && n < 10) {
        ask(stage, { prompt: `ঘরে ${bn(n)}টি বিন্দু। ১০ বানাতে আর কয়টি লাগবে?`, visual: `<div class="jr-frames">${cells ? `<div class="jr-frame">${cells(n)}</div>` : ""}</div>`,
          choices: numberChoices(10 - n, 4, 0), answer: 10 - n, explain: `${bn(n)} + ${bn(10 - n)} = ১০। খালি ঘরগুলো গুনলেই পাওয়া যায়!`, hint: "খালি ঘরগুলো গুনে দেখো।", onNext: () => this.run(stage, L) });
      } else {
        ask(stage, { prompt: "দশের ঘরে মোট কয়টি বিন্দু আছে? এক এক করে না গুনে ঘর দেখে বলার চেষ্টা করো।", visual: `<div class="jr-frames">${frameHtml}</div>`,
          choices: numberChoices(n, 4, 1), answer: n, explain: n > 10 ? `একটি পূর্ণ ঘর মানে ১০, সাথে আরও ${bn(n - 10)}টি — মোট ${bn(n)}।` : `উপরের সারিতে ৫টি ঘর থাকে, তাই ৫ থেকে গুনলে সহজ হয়।`,
          hint: "একটি সারিতে ৫টি ঘর থাকে। পূর্ণ সারি দেখলেই ৫ ধরে নাও।", onNext: () => this.run(stage, L) });
      }
    } },
    { id: "numberline", icon: "🐸", title: "সংখ্যারেখায় লাফ", desc: "ব্যাঙের লাফে যোগ-বিয়োগ", run(stage, L) {
      const top = [10, 20, 20, 30][L - 1], plus = Math.random() < 0.6;
      let a = rnd(0, top - 2), b = rnd(1, Math.min(L === 1 ? 5 : 10, top - a));
      if (!plus) { a = rnd(2, top); b = rnd(1, Math.min(L === 1 ? 5 : 10, a)); }
      const ans = plus ? a + b : a - b;
      const ticks = Array.from({ length: top + 1 }, (_, i) => `<span class="jr-tick" data-v="${i}"><i></i><b>${bn(i)}</b></span>`).join("");
      ask(stage, {
        prompt: `ব্যাঙ ${bn(a)}-এ বসে আছে। ${plus ? `ডানে ${bn(b)}টি লাফ দিলে` : `বামে ${bn(b)}টি লাফ দিলে`} কোথায় পৌঁছাবে? <span class="jr-eq">${bn(a)} ${plus ? "+" : "−"} ${bn(b)} = ?</span>`,
        visual: `<div class="jr-line" style="--n:${top}">${ticks}<span class="jr-frog" aria-hidden="true">🐸</span></div><button type="button" class="jr-btn jr-hop">লাফ দাও!</button>`,
        choices: numberChoices(ans, 4, 0), answer: ans, explain: `${bn(a)} ${plus ? "+" : "−"} ${bn(b)} = ${bn(ans)}`, hint: "“লাফ দাও” চাপ দিয়ে ব্যাঙের সাথে গুনে দেখো।",
        onNext: () => this.run(stage, L),
        after(card) {
          const frog = card.querySelector(".jr-frog"), line = card.querySelector(".jr-line");
          const place = (v) => { frog.style.left = `calc(${(v / top) * 100}% )`; line.querySelectorAll(".jr-tick").forEach((t) => t.classList.toggle("is-here", +t.dataset.v === v)); };
          place(a);
          card.querySelector(".jr-hop").addEventListener("click", (ev) => {
            ev.target.disabled = true; let pos = a, step = 0;
            const t = setInterval(() => { step += 1; pos += plus ? 1 : -1; place(pos); say(String(step)); if (step >= b) clearInterval(t); }, 650);
          });
        }
      });
    } },
    { id: "addsub", icon: "➕", title: "ছবিতে যোগ-বিয়োগ", desc: "ছবি দেখে হিসাব করি", run(stage, L) {
      const plus = Math.random() < 0.55, [e, name] = pick(THINGS);
      const lim = [5, 9, 12, 15][L - 1];
      let a = rnd(1, lim), b = rnd(1, lim);
      if (!plus && b > a) [a, b] = [b, a];
      const ans = plus ? a + b : a - b;
      const row = (n, cls = "") => `<span class="jr-group ${cls}">${Array.from({ length: n }, () => `<span>${e}</span>`).join("")}</span>`;
      const vis = plus
        ? `${row(a)}<span class="jr-op">+</span>${row(b)}<span class="jr-op">=</span><span class="jr-op">?</span>`
        : `<span class="jr-group">${Array.from({ length: a }, (_, i) => `<span class="${i >= a - b ? "is-gone" : ""}">${e}</span>`).join("")}</span><span class="jr-op">=</span><span class="jr-op">?</span>`;
      ask(stage, {
        prompt: plus ? `${bn(a)}টি ${name} আর ${bn(b)}টি ${name} একসাথে কয়টি? <span class="jr-eq">${bn(a)} + ${bn(b)} = ?</span>`
          : `${bn(a)}টি ${name} থেকে ${bn(b)}টি চলে গেল (কাটা দাগ দেওয়া)। বাকি কয়টি? <span class="jr-eq">${bn(a)} − ${bn(b)} = ?</span>`,
        visual: `<div class="jr-sum">${vis}</div>`, choices: numberChoices(ans, 4, 0), answer: ans,
        explain: `${bn(a)} ${plus ? "+" : "−"} ${bn(b)} = ${bn(ans)}`, hint: plus ? "বড় সংখ্যাটি মনে রেখে ছোট সংখ্যা থেকে গুনে এগোও।" : "কাটা দাগ ছাড়া বাকিগুলো গোনো।",
        onNext: () => this.run(stage, L)
      });
    } },
    { id: "compare", icon: "🐊", title: "বড়-ছোট তুলনা", desc: "কুমির সবসময় বড়টা খায়", run(stage, L) {
      const max = range(L); let a = rnd(0, max), b = rnd(0, max);
      if (Math.random() < 0.15) b = a;
      const ans = a > b ? ">" : a < b ? "<" : "=";
      const dots = (n) => L === 1 ? `<span class="jr-dots">${"●".repeat(n)}</span>` : "";
      ask(stage, {
        prompt: "কোন চিহ্ন বসবে? মনে রাখো: কুমিরের হা-করা মুখ সবসময় বড় সংখ্যার দিকে।",
        visual: `<div class="jr-compare"><div><b>${bn(a)}</b>${dots(a)}</div><span class="jr-box">?</span><div><b>${bn(b)}</b>${dots(b)}</div></div>`,
        choices: [{ label: "&gt; বড়", value: ">" }, { label: "&lt; ছোট", value: "<" }, { label: "= সমান", value: "=" }], answer: ans, big: true,
        explain: ans === "=" ? "দুটি সংখ্যা সমান।" : `${bn(Math.max(a, b))} বড়, তাই ${bn(a)} ${ans} ${bn(b)}।`,
        onNext: () => this.run(stage, L)
      });
    } },
    { id: "shapes", icon: "🔺", title: "আকৃতি চিনি", desc: "বৃত্ত, ত্রিভুজ, বর্গ আর আরও", run(stage, L) {
      const S = [
        ["বৃত্ত", 0, '<circle cx="60" cy="60" r="46"/>', "🍪 রুটি, ঘড়ির মুখ"],
        ["ত্রিভুজ", 3, '<polygon points="60,12 110,104 10,104"/>', "🍕 পিৎজার টুকরা"],
        ["বর্গ", 4, '<rect x="16" y="16" width="88" height="88"/>', "🎲 লুডুর ঘুঁটি"],
        ["আয়ত", 4, '<rect x="6" y="30" width="108" height="60"/>', "📱 মোবাইল, 🚪 দরজা"],
        ["পঞ্চভুজ", 5, '<polygon points="60,10 110,46 91,106 29,106 10,46"/>', "🏠 ঘরের পাশের দেয়াল"],
        ["ষড়ভুজ", 6, '<polygon points="32,12 88,12 114,60 88,108 32,108 6,60"/>', "🐝 মৌচাকের ঘর"],
        ["ডিম্বাকৃতি", 0, '<ellipse cx="60" cy="60" rx="54" ry="36"/>', "🥚 ডিম"]
      ].slice(0, L === 1 ? 4 : 7);
      const [name, corners, svg, life] = pick(S);
      const askCorners = L >= 3 && corners && Math.random() < 0.5;
      const vis = `<svg class="jr-shape" viewBox="0 0 120 120" role="img" aria-label="একটি আকৃতি">${svg}</svg><p class="jr-life">বাস্তবে: ${life}</p>`;
      if (askCorners) {
        ask(stage, { prompt: `এই ${name}টির কয়টি কোণ (কর্নার)?`, visual: vis, choices: numberChoices(corners, 4, 3), answer: corners, explain: `${name}ের ${bn(corners)}টি কোণ ও ${bn(corners)}টি বাহু।`, onNext: () => this.run(stage, L) });
      } else {
        const opts = shuffle([name, ...shuffle(S.map((s) => s[0]).filter((x) => x !== name)).slice(0, 3)]);
        ask(stage, { prompt: "এই আকৃতির নাম কী?", visual: vis.replace(/<p class="jr-life">.*<\/p>/, ""), choices: opts.map((o) => ({ label: o, value: o })), answer: name, explain: `এটি ${name}। বাস্তবে দেখো: ${life}`, onNext: () => this.run(stage, L) });
      }
    } },
    { id: "geoboard", icon: "📌", title: "জিওবোর্ড", desc: "পিন ছুঁয়ে নিজের আকৃতি বানাও", run(stage, L) {
      const N = 5, gap = 56, pad = 28, size = pad * 2 + gap * (N - 1);
      const pins = [];
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) pins.push([x, y]);
      const card = el(`<div class="jr-q">
        <div class="jr-sign"><p class="jr-prompt"><span class="jr-task"></span><small>পিনগুলোতে একে একে ছুঁয়ে রাবার ব্যান্ড টানো। প্রথম পিনে আবার ছুঁলে আকৃতি বন্ধ হবে।</small></p></div>
        <div class="jr-visual"><svg class="jr-geo" viewBox="0 0 ${size} ${size}" role="application" aria-label="জিওবোর্ড">
          <polygon class="jr-geo-fill" points=""/><polyline class="jr-geo-band" points=""/>
          ${pins.map(([x, y]) => `<circle class="jr-pin" tabindex="0" role="button" aria-label="পিন ${bn(x + 1)}, ${bn(y + 1)}" data-x="${x}" data-y="${y}" cx="${pad + x * gap}" cy="${pad + y * gap}" r="9"/>`).join("")}
        </svg></div>
        <p class="jr-feedback" role="status" aria-live="polite">এখনো কোনো পিন বাছা হয়নি।</p>
        <div class="jr-next"><button type="button" class="jr-btn jr-clear">মুছে ফেলো</button></div>
      </div>`);
      const tasks = L <= 2 ? [["একটি ত্রিভুজ বানাও", (p) => p === 3], ["একটি চতুর্ভুজ (৪ বাহু) বানাও", (p) => p === 4], ["একটি পঞ্চভুজ বানাও", (p) => p === 5]]
        : [["ক্ষেত্রফল ৪ বর্গ একক এমন আকৃতি বানাও", (p, a) => a === 4], ["ক্ষেত্রফল ২ বর্গ একক এমন ত্রিভুজ বানাও", (p, a) => p === 3 && a === 2], ["ক্ষেত্রফল ৬ বর্গ একক এমন আয়ত বানাও", (p, a) => p === 4 && a === 6], ["একটি ষড়ভুজ বানাও", (p) => p === 6]];
      const [taskText, check] = pick(tasks);
      card.querySelector(".jr-task").textContent = taskText;
      const band = card.querySelector(".jr-geo-band"), fill = card.querySelector(".jr-geo-fill"), fb = card.querySelector(".jr-feedback");
      let pts = [], closed = false, fails = 0;
      const names = { 3: "ত্রিভুজ", 4: "চতুর্ভুজ", 5: "পঞ্চভুজ", 6: "ষড়ভুজ", 7: "সপ্তভুজ", 8: "অষ্টভুজ" };
      const area = () => Math.abs(pts.reduce((s, [x, y], i) => { const [x2, y2] = pts[(i + 1) % pts.length]; return s + x * y2 - x2 * y; }, 0)) / 2;
      const draw = () => {
        const xy = pts.map(([x, y]) => `${pad + x * gap},${pad + y * gap}`).join(" ");
        band.setAttribute("points", closed ? xy + " " + xy.split(" ")[0] : xy);
        fill.setAttribute("points", closed ? xy : "");
        card.querySelectorAll(".jr-pin").forEach((p) => p.classList.toggle("is-on", pts.some(([x, y]) => x === +p.dataset.x && y === +p.dataset.y)));
      };
      const tap = (p) => {
        if (closed) return;
        const pt = [+p.dataset.x, +p.dataset.y];
        if (pts.length >= 3 && pt[0] === pts[0][0] && pt[1] === pts[0][1]) {
          closed = true; draw();
          const a = area(), n = pts.length;
          const label = `${names[n] || n + " বাহুর আকৃতি"} · ${bn(n)}টি বাহু${L >= 3 ? ` · ক্ষেত্রফল ${bn(a)} বর্গ একক` : ""}`;
          if (check(n, a)) win(fb, `তুমি বানিয়েছ: ${label}`, fails === 0, () => this.run(stage, L));
          else { fails += 1; miss(fb, `তুমি বানিয়েছ: ${label}। চ্যালেঞ্জের সাথে মেলেনি, মুছে আবার চেষ্টা করো।`); }
          return;
        }
        if (pts.some(([x, y]) => x === pt[0] && y === pt[1])) return;
        pts.push(pt); draw(); fb.textContent = `${bn(pts.length)}টি পিন বাছা হয়েছে।`; fb.className = "jr-feedback";
      };
      card.querySelectorAll(".jr-pin").forEach((p) => { p.addEventListener("click", () => tap(p)); p.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tap(p); } }); });
      card.querySelector(".jr-clear").addEventListener("click", () => { pts = []; closed = false; draw(); fb.textContent = "আবার শুরু করো।"; fb.className = "jr-feedback"; });
            stage.replaceChildren(card);
    } },
    { id: "patterns", icon: "🔁", title: "প্যাটার্ন খুঁজি", desc: "পরেরটা কী আসবে?", run(stage, L) {
      let seq, ans, opts, explain;
      if (L <= 2 && Math.random() < 0.6) {
        const S = SPRITE, sets = [[S.apple, S.fish], [S.star, S.star, S.ball], [S.flower, S.mango, S.chick], [S.balloon, S.egg], [S.leaf, S.apple, S.apple]];
        const unit = pick(sets), len = unit.length * 2 + rnd(1, unit.length);
        seq = Array.from({ length: len }, (_, i) => unit[i % unit.length]); ans = unit[len % unit.length];
        opts = shuffle([...new Set([...unit, S.balloon, S.egg, S.leaf])]).slice(0, 4); if (!opts.includes(ans)) opts[0] = ans;
        explain = `প্যাটার্নটি বারবার ফিরে আসে: <span class="jr-inline">${unit.join("")}</span>`;
        seq = seq.map((x) => `<span>${x}</span>`).join("");
        opts = shuffle(opts).map((o) => ({ label: o, value: Object.keys(S).find((k) => S[k] === o) })); ans = Object.keys(S).find((k) => S[k] === ans);
      } else {
        const step = pick(L <= 2 ? [1, 2, 5, 10] : [2, 3, 4, 5, 10, 25]), start = rnd(0, 5) * (L <= 2 ? 1 : step), down = L >= 3 && Math.random() < 0.3;
        const nums = Array.from({ length: 5 }, (_, i) => down ? start + step * 6 - step * i : start + step * i);
        ans = down ? nums[4] - step : nums[4] + step;
        seq = nums.map((x) => `<span class="jr-num">${bn(x)}</span>`).join("");
        opts = numberChoices(ans, 4, 0); explain = `প্রতিবার ${bn(step)} করে ${down ? "কমছে" : "বাড়ছে"}।`;
      }
      ask(stage, { prompt: "প্যাটার্নটা দেখো। পরের ঘরে কী বসবে?", visual: `<div class="jr-pattern">${seq}<span class="jr-box">?</span></div>`, choices: opts, answer: ans, explain, big: true, onNext: () => this.run(stage, L) });
    } },
    { id: "multiply", icon: "✖️", title: "গুণ ও ভাগ", desc: "সারি সাজিয়ে গুণ, সমান ভাগে ভাগ", levels: [2, 3, 4], run(stage, L) {
      const [e, name] = pick(THINGS), lim = L === 2 ? 5 : L === 3 ? 7 : 10;
      if (L === 2 || Math.random() < 0.55) {
        const r = rnd(2, lim), c = rnd(2, lim > 5 ? 6 : 5), grid = Array.from({ length: r }, () => `<div>${e.repeat(c)}</div>`).join("");
        ask(stage, { prompt: `${bn(r)}টি সারিতে ${bn(c)}টি করে ${name}। মোট কয়টি? <span class="jr-eq">${bn(r)} × ${bn(c)} = ?</span>`, visual: `<div class="jr-array">${grid}</div>`,
          choices: numberChoices(r * c, 4, 1), answer: r * c, explain: `${bn(c)} + `.repeat(r - 1) + `${bn(c)} = ${bn(r * c)}। গুণ মানে বারবার যোগ!`, hint: "প্রতিটি সারিতে কয়টি আছে দেখে সারির সংখ্যা দিয়ে বারবার যোগ করো।", onNext: () => this.run(stage, L) });
      } else {
        const k = rnd(2, L === 3 ? 4 : 6), each = rnd(2, L === 3 ? 5 : 8), total = k * each;
        const kids = Array.from({ length: k }, (_, i) => `<div class="jr-share"><span class="jr-kid">${pick(["👦", "👧"])}</span><span>${e.repeat(each)}</span></div>`).join("");
        ask(stage, { prompt: `${bn(total)}টি ${name} ${bn(k)} জন বন্ধুর মধ্যে সমান ভাগে ভাগ করলে প্রত্যেকে কয়টি পাবে? <span class="jr-eq">${bn(total)} ÷ ${bn(k)} = ?</span>`,
          visual: `<button type="button" class="jr-btn jr-reveal">ভাগ করে দেখাও</button><div class="jr-shares" hidden>${kids}</div>`,
          choices: numberChoices(each, 4, 1), answer: each, explain: `${bn(k)} × ${bn(each)} = ${bn(total)}, তাই ${bn(total)} ÷ ${bn(k)} = ${bn(each)}।`,
          onNext: () => this.run(stage, L), after(card) { card.querySelector(".jr-reveal").addEventListener("click", (ev) => { ev.target.hidden = true; card.querySelector(".jr-shares").hidden = false; }); } });
      }
    } },
    { id: "fractions", icon: "🍕", title: "ভগ্নাংশ পিৎজা", desc: "টুকরা রং করে অর্ধেক-চার ভাগের এক বুঝি", levels: [2, 3, 4], run(stage, L) {
      const parts = pick(L === 2 ? [2, 4] : L === 3 ? [2, 3, 4, 6, 8] : [3, 4, 5, 6, 8]), want = rnd(1, parts - 1);
      const R = 90, cx = 100, cy = 100;
      const slices = Array.from({ length: parts }, (_, i) => {
        const a0 = (i / parts) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / parts) * 2 * Math.PI - Math.PI / 2;
        const p = (a) => `${cx + R * Math.cos(a)},${cy + R * Math.sin(a)}`;
        return `<path class="jr-slice" tabindex="0" role="button" aria-label="টুকরা ${bn(i + 1)}" d="M${cx},${cy} L${p(a0)} A${R},${R} 0 ${parts === 1 ? 1 : 0} 1 ${p(a1)} Z"/>`;
      }).join("");
      const label = parts === 2 && want === 1 ? "অর্ধেক (১/২)" : parts === 4 && want === 1 ? "চার ভাগের এক ভাগ (১/৪)" : `${bn(want)}/${bn(parts)}`;
      const card = el(`<div class="jr-q"><div class="jr-sign"><p class="jr-prompt">পিৎজাটি ${bn(parts)} সমান টুকরায় কাটা। টুকরা ছুঁয়ে রং করো: <strong>${label}</strong></p></div>
        <div class="jr-visual"><svg class="jr-pizza" viewBox="0 0 200 200" role="group" aria-label="পিৎজা">${slices}</svg><p class="jr-frac"><span class="jr-frac-n">০</span><span class="jr-frac-d">${bn(parts)}</span></p></div>
        <p class="jr-feedback" role="status" aria-live="polite"></p>
        <div class="jr-next"><button type="button" class="jr-btn jr-check">মিলিয়ে দেখো</button></div></div>`);
      let on = 0, done = false, fails = 0; const out = card.querySelector(".jr-frac-n"), fb = card.querySelector(".jr-feedback");
      card.querySelectorAll(".jr-slice").forEach((s) => { const t = () => { s.classList.toggle("is-on"); on += s.classList.contains("is-on") ? 1 : -1; out.textContent = bn(on); }; s.addEventListener("click", t); s.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); t(); } }); });
      card.querySelector(".jr-check").addEventListener("click", () => {
        if (done) return;
        if (on === want) { done = true; win(fb, `${bn(parts)}টি সমান টুকরার ${bn(want)}টি = ${bn(want)}/${bn(parts)}। উপরের সংখ্যা (লব) রং করা টুকরা, নিচের সংখ্যা (হর) মোট টুকরা।`, fails === 0, () => this.run(stage, L)); }
        else { fails += 1; miss(fb, `তুমি ${bn(on)}টি রং করেছ, দরকার ${bn(want)}টি।`); }
      });
      stage.replaceChildren(card);
    } },
    { id: "money", icon: "💵", title: "টাকা গুনি", desc: "দোকানে কেনাকাটার হিসাব", levels: [2, 3, 4], run(stage, L) {
      const notes = L === 2 ? [1, 2, 5, 10] : [2, 5, 10, 20, 50];
      const items = [["✏️", "পেনসিল"], ["📓", "খাতা"], ["🍬", "চকলেট"], ["🧃", "জুস"], ["🎈", "বেলুন"], ["🍌", "কলা"]];
      if (Math.random() < 0.5) {
        const picks = Array.from({ length: rnd(2, L === 2 ? 3 : 4) }, () => pick(notes)), total = picks.reduce((s, x) => s + x, 0);
        ask(stage, { prompt: "তোমার হাতে এই টাকাগুলো আছে। মোট কত টাকা?", visual: `<div class="jr-money">${picks.map((n) => `<span class="jr-note n${n}">৳${bn(n)}</span>`).join("")}</div>`,
          choices: numberChoices(total, 4, 1).map((c) => ({ ...c, label: "৳" + c.label })), answer: total, explain: picks.map(bn).join(" + ") + ` = ৳${bn(total)}`, onNext: () => this.run(stage, L) });
      } else {
        const [e, name] = pick(items), price = rnd(3, L === 2 ? 9 : 45), paid = [10, 20, 50, 100].find((x) => x > price);
        ask(stage, { prompt: `${bn(price)} টাকার একটি ${name} ${e} কিনতে দোকানিকে ${bn(paid)} টাকার নোট দিলে কত টাকা ফেরত পাবে?`, visual: `<div class="jr-money"><span class="jr-note n${paid}">৳${bn(paid)}</span><span class="jr-op">−</span><span class="jr-price">${e} ৳${bn(price)}</span></div>`,
          choices: numberChoices(paid - price, 4, 0).map((c) => ({ ...c, label: "৳" + c.label })), answer: paid - price, explain: `${bn(paid)} − ${bn(price)} = ${bn(paid - price)} টাকা ফেরত।`, hint: `${bn(price)} থেকে গুনে ${bn(paid)} পর্যন্ত যাও।`, onNext: () => this.run(stage, L) });
      }
    } },
    { id: "stories", icon: "📖", title: "গল্পে অঙ্ক", desc: "ছোট গল্প পড়ে সমস্যা সমাধান", run(stage, L) {
      const n1 = pick(NAMES), n2 = pick(NAMES.filter((x) => x !== n1)), [e, name] = pick(THINGS);
      const lim = [5, 10, 20, 50][L - 1];
      const T = [
        () => { const a = rnd(1, lim), b = rnd(1, lim); return [`${n1}-এর কাছে ${bn(a)}টি ${name} ${e} ছিল। ${n2} তাকে আরও ${bn(b)}টি দিল। এখন ${n1}-এর কাছে কয়টি ${name}?`, a + b, `${bn(a)} + ${bn(b)} = ${bn(a + b)}`]; },
        () => { const a = rnd(2, lim + 2), b = rnd(1, a); return [`গাছে ${bn(a)}টি পাখি 🐦 বসে ছিল। ${bn(b)}টি পাখি উড়ে গেল। গাছে এখন কয়টি পাখি?`, a - b, `${bn(a)} − ${bn(b)} = ${bn(a - b)}`]; },
        () => { const a = rnd(2, lim), b = rnd(a + 1, lim + 5); return [`${n1}-এর ${bn(a)}টি আর ${n2}-এর ${bn(b)}টি ${name} ${e} আছে। ${n2}-এর কয়টি বেশি?`, b - a, `${bn(b)} − ${bn(a)} = ${bn(b - a)}`]; },
        ...(L >= 3 ? [() => { const a = rnd(2, 6), b = rnd(3, 9); return [`এক প্যাকেটে ${bn(b)}টি বিস্কুট 🍪। ${n1} ${bn(a)}টি প্যাকেট কিনল। মোট কয়টি বিস্কুট?`, a * b, `${bn(a)} × ${bn(b)} = ${bn(a * b)}`]; },
          () => { const k = rnd(2, 5), each = rnd(2, 8); return [`${bn(k * each)}টি চকলেট 🍬 ${bn(k)} জন বন্ধুর মধ্যে সমান ভাগ করা হলো। প্রত্যেকে কয়টি পেল?`, each, `${bn(k * each)} ÷ ${bn(k)} = ${bn(each)}`]; }] : [])
      ];
      const [text, ans, exp] = pick(T)();
      ask(stage, { prompt: "গল্পটা পড়ো, তারপর উত্তর দাও।", visual: `<blockquote class="jr-story">${text}</blockquote>`, choices: numberChoices(ans, 4, 0), answer: ans, explain: exp, hint: "গল্পে কী বাড়ল, কী কমল তা খেয়াল করো। “আরও” মানে যোগ, “চলে গেল” মানে বিয়োগ।", onNext: () => this.run(stage, L) });
    } },
    { id: "vocab", free: true, icon: "🗂️", title: "গণিতের শব্দ", desc: "বাংলা-ইংরেজিতে গণিতের শব্দ শিখি", run(stage) {
      const words = [["যোগ", "Add / Plus", "+", "৩ + ২ = ৫"], ["বিয়োগ", "Subtract / Minus", "−", "৫ − ২ = ৩"], ["গুণ", "Multiply / Times", "×", "২ × ৩ = ৬"], ["ভাগ", "Divide", "÷", "৬ ÷ ২ = ৩"], ["সমান", "Equal", "=", "২ + ২ = ৪"],
        ["বড়", "Greater than", ">", "৭ > ৩"], ["ছোট", "Less than", "<", "২ < ৯"], ["জোড় সংখ্যা", "Even number", "২, ৪, ৬", "২ দিয়ে ভাগ যায়"], ["বিজোড় সংখ্যা", "Odd number", "১, ৩, ৫", "২ দিয়ে ভাগ যায় না"], ["অর্ধেক", "Half", "১/২", "🍕 দুই ভাগের এক ভাগ"],
        ["বৃত্ত", "Circle", "⚪", "গোল আকৃতি"], ["ত্রিভুজ", "Triangle", "🔺", "৩টি বাহু"], ["বর্গ", "Square", "🟥", "৪টি সমান বাহু"], ["আয়ত", "Rectangle", "▭", "বিপরীত বাহু সমান"], ["সংখ্যারেখা", "Number line", "০—১—২", "সংখ্যা সাজানো রেখা"], ["মোট", "Total / Sum", "Σ", "সব মিলিয়ে কত"]];
      const card = el(`<div class="jr-q"><p class="jr-prompt">কার্ডে ছুঁলে উল্টে যাবে আর ইংরেজি শব্দটি শোনা যাবে।</p><div class="jr-cards">${words.map(([b, e, s, ex], i) => `<button type="button" class="jr-flip" data-i="${i}"><span class="jr-front"><b>${s}</b>${b}</span><span class="jr-back"><b>${e}</b><small>${ex}</small></span></button>`).join("")}</div></div>`);
      card.querySelectorAll(".jr-flip").forEach((c) => c.addEventListener("click", () => { c.classList.toggle("is-flipped"); if (c.classList.contains("is-flipped")) say(words[c.dataset.i][1].replace(" / ", ", ")); }));
      stage.replaceChildren(card);
    } }
  ];

  // ═══════════════ ইংরেজি ═══════════════
  const ABC = [["A", "Apple", "🍎", "আপেল"], ["B", "Ball", "⚽", "বল"], ["C", "Cat", "🐱", "বিড়াল"], ["D", "Dog", "🐶", "কুকুর"], ["E", "Egg", "🥚", "ডিম"], ["F", "Fish", "🐟", "মাছ"], ["G", "Goat", "🐐", "ছাগল"],
    ["H", "Hat", "🎩", "টুপি"], ["I", "Ice cream", "🍦", "আইসক্রিম"], ["J", "Juice", "🧃", "জুস"], ["K", "Kite", "🪁", "ঘুড়ি"], ["L", "Lion", "🦁", "সিংহ"], ["M", "Mango", "🥭", "আম"], ["N", "Nose", "👃", "নাক"],
    ["O", "Orange", "🍊", "কমলা"], ["P", "Pen", "🖊️", "কলম"], ["Q", "Queen", "👑", "রানি"], ["R", "Rose", "🌹", "গোলাপ"], ["S", "Sun", "☀️", "সূর্য"], ["T", "Tiger", "🐯", "বাঘ"], ["U", "Umbrella", "☂️", "ছাতা"],
    ["V", "Van", "🚐", "ভ্যান"], ["W", "Watch", "⌚", "ঘড়ি"], ["X", "Box", "📦", "বাক্স (x শব্দের শেষে)"], ["Y", "Yellow", "💛", "হলুদ"], ["Z", "Zebra", "🦓", "জেব্রা"]];
  const TOPICS = {
    "পশুপাখি": [["Cat", "🐱", "বিড়াল"], ["Dog", "🐶", "কুকুর"], ["Cow", "🐄", "গরু"], ["Goat", "🐐", "ছাগল"], ["Hen", "🐔", "মুরগি"], ["Duck", "🦆", "হাঁস"], ["Fish", "🐟", "মাছ"], ["Bird", "🐦", "পাখি"], ["Horse", "🐴", "ঘোড়া"], ["Tiger", "🐯", "বাঘ"], ["Elephant", "🐘", "হাতি"], ["Monkey", "🐒", "বানর"]],
    "ফলমূল": [["Apple", "🍎", "আপেল"], ["Banana", "🍌", "কলা"], ["Mango", "🥭", "আম"], ["Orange", "🍊", "কমলা"], ["Grapes", "🍇", "আঙুর"], ["Watermelon", "🍉", "তরমুজ"], ["Pineapple", "🍍", "আনারস"], ["Coconut", "🥥", "নারকেল"], ["Lemon", "🍋", "লেবু"], ["Strawberry", "🍓", "স্ট্রবেরি"]],
    "রং": [["Red", "🔴", "লাল"], ["Blue", "🔵", "নীল"], ["Green", "🟢", "সবুজ"], ["Yellow", "🟡", "হলুদ"], ["Orange", "🟠", "কমলা"], ["Purple", "🟣", "বেগুনি"], ["Black", "⚫", "কালো"], ["White", "⚪", "সাদা"], ["Brown", "🟤", "বাদামি"]],
    "শরীর": [["Eye", "👁️", "চোখ"], ["Ear", "👂", "কান"], ["Nose", "👃", "নাক"], ["Mouth", "👄", "মুখ"], ["Hand", "✋", "হাত"], ["Foot", "🦶", "পা"], ["Tooth", "🦷", "দাঁত"], ["Hair", "💇", "চুল"]],
    "পরিবার": [["Mother", "👩", "মা"], ["Father", "👨", "বাবা"], ["Brother", "👦", "ভাই"], ["Sister", "👧", "বোন"], ["Baby", "👶", "শিশু"], ["Grandmother", "👵", "দাদি / নানি"], ["Grandfather", "👴", "দাদা / নানা"], ["Family", "👨‍👩‍👧‍👦", "পরিবার"]],
    "স্কুল": [["Book", "📕", "বই"], ["Pen", "🖊️", "কলম"], ["Pencil", "✏️", "পেনসিল"], ["Bag", "🎒", "ব্যাগ"], ["Teacher", "🧑‍🏫", "শিক্ষক"], ["School", "🏫", "বিদ্যালয়"], ["Ruler", "📏", "স্কেল"], ["Scissors", "✂️", "কাঁচি"], ["Clock", "🕒", "ঘড়ি"]],
    "খাবার": [["Rice", "🍚", "ভাত"], ["Bread", "🍞", "রুটি"], ["Egg", "🥚", "ডিম"], ["Milk", "🥛", "দুধ"], ["Water", "💧", "পানি"], ["Fish", "🐟", "মাছ"], ["Cake", "🍰", "কেক"], ["Tea", "🍵", "চা"]],
    "কাজ": [["Run", "🏃", "দৌড়ানো"], ["Jump", "🤸", "লাফানো"], ["Eat", "🍽️", "খাওয়া"], ["Drink", "🥤", "পান করা"], ["Read", "📖", "পড়া"], ["Write", "✍️", "লেখা"], ["Sleep", "😴", "ঘুমানো"], ["Swim", "🏊", "সাঁতার কাটা"], ["Sing", "🎤", "গান গাওয়া"], ["Play", "⚽", "খেলা"]],
    "সংখ্যা": [["One", "1️⃣", "এক"], ["Two", "2️⃣", "দুই"], ["Three", "3️⃣", "তিন"], ["Four", "4️⃣", "চার"], ["Five", "5️⃣", "পাঁচ"], ["Six", "6️⃣", "ছয়"], ["Seven", "7️⃣", "সাত"], ["Eight", "8️⃣", "আট"], ["Nine", "9️⃣", "নয়"], ["Ten", "🔟", "দশ"]]
  };
  const ALL = Object.values(TOPICS).flat().filter(([w], i, a) => a.findIndex(([x]) => x === w) === i);
  const speakBtn = (word) => `<button type="button" class="jr-say" data-say="${esc(word)}" aria-label="শোনো: ${esc(word)}">🔊</button>`;
  const wireSay = (scope) => scope.querySelectorAll("[data-say]").forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); say(b.dataset.say); }));
  const SENT = [["This is a cat.", "🐱", "এটি একটি বিড়াল।"], ["I have a red ball.", "🔴⚽", "আমার একটি লাল বল আছে।"], ["I like mangoes.", "🥭", "আমি আম পছন্দ করি।"], ["I can run fast.", "🏃", "আমি দ্রুত দৌড়াতে পারি।"],
    ["The sun is hot.", "☀️", "সূর্য গরম।"], ["My mother is kind.", "👩", "আমার মা দয়ালু।"], ["I go to school.", "🏫", "আমি বিদ্যালয়ে যাই।"], ["The bird can fly.", "🐦", "পাখি উড়তে পারে।"],
    ["I drink milk.", "🥛", "আমি দুধ পান করি।"], ["She is my sister.", "👧", "সে আমার বোন।"], ["The fish is in the water.", "🐟💧", "মাছটি পানিতে আছে।"], ["We play football.", "⚽", "আমরা ফুটবল খেলি।"]];
  const OPP = [["Big", "🐘", "Small", "🐭", "বড়", "ছোট"], ["Hot", "☀️", "Cold", "❄️", "গরম", "ঠান্ডা"], ["Happy", "😀", "Sad", "😢", "খুশি", "দুঃখী"], ["Up", "⬆️", "Down", "⬇️", "উপরে", "নিচে"],
    ["Day", "🌞", "Night", "🌙", "দিন", "রাত"], ["Fast", "🐇", "Slow", "🐢", "দ্রুত", "ধীর"], ["Open", "📖", "Close", "📕", "খোলা", "বন্ধ"], ["Old", "👴", "Young", "👶", "বৃদ্ধ", "তরুণ"], ["Tall", "🦒", "Short", "🐧", "লম্বা", "খাটো"]];

  const english = [
    { id: "abc", free: true, icon: "🔤", title: "ABC বর্ণমালা", desc: "ছুঁলেই শোনো: A for Apple", run(stage) {
      const card = el(`<div class="jr-q"><p class="jr-prompt">অক্ষরে ছুঁয়ে শোনো। বড় হাতের আর ছোট হাতের অক্ষর দুটোই দেখো।</p><div class="jr-abc">${ABC.map(([L, w, e, b], i) => `<button type="button" class="jr-letter" data-i="${i}"><span class="jr-big">${L}${L.toLowerCase()}</span><span class="jr-emo">${e}</span><span class="jr-word">${w}</span><small>${b}</small></button>`).join("")}</div></div>`);
      card.querySelectorAll(".jr-letter").forEach((b) => b.addEventListener("click", () => { const [L, w] = ABC[b.dataset.i]; say(`${L}. ${L} for ${w}`); b.classList.remove("is-pulse"); void b.offsetWidth; b.classList.add("is-pulse"); }));
      stage.replaceChildren(card);
    } },
    { id: "words", free: true, icon: "🖼️", title: "ছবিতে শব্দ", desc: "বিষয়ভিত্তিক সহজ শব্দভান্ডার", run(stage) {
      const keys = Object.keys(TOPICS); let cur = store.get("topic", keys[0]); if (!TOPICS[cur]) cur = keys[0];
      const card = el(`<div class="jr-q"><div class="jr-tabs" role="tablist">${keys.map((k) => `<button type="button" role="tab" class="jr-tab" data-k="${k}">${k}</button>`).join("")}</div><div class="jr-wordgrid"></div></div>`);
      const grid = card.querySelector(".jr-wordgrid");
      const show = (k) => { cur = k; store.set("topic", k); card.querySelectorAll(".jr-tab").forEach((t) => t.setAttribute("aria-selected", t.dataset.k === k));
        grid.innerHTML = TOPICS[k].map(([w, e, b]) => `<button type="button" class="jr-wcard" data-say="${esc(w)}"><span class="jr-emo">${e}</span><b>${w}</b><small>${b}</small></button>`).join(""); wireSay(grid); };
      card.querySelectorAll(".jr-tab").forEach((t) => t.addEventListener("click", () => show(t.dataset.k)));
      show(cur); stage.replaceChildren(card);
    } },
    { id: "listen", icon: "👂", title: "শুনে ছবি বাছো", desc: "শব্দ শুনে সঠিক ছবি খুঁজি", run(stage) {
      const opts = shuffle(ALL).slice(0, 4), target = pick(opts);
      ask(stage, { prompt: `🔊 বোতাম চাপো, শব্দটা শোনো আর সঠিক ছবিতে ছুঁয়ে দাও। ${synth ? "" : "<small>(তোমার ব্রাউজারে শোনার সুবিধা নেই, তাই শব্দটি লেখা দেখানো হলো: <b>" + target[0] + "</b>)</small>"}`,
        visual: `<button type="button" class="jr-btn jr-listen" data-say="${esc(target[0])}">🔊 শব্দটা শোনো</button>`,
        choices: opts.map(([w, e]) => ({ label: `<span class="jr-emo">${e}</span>`, value: w })), answer: target[0], big: true,
        explain: `<b>${target[0]}</b> মানে ${target[2]} ${target[1]}`, onNext: () => this.run(stage),
        after(card) { wireSay(card); setTimeout(() => say(target[0]), 300); } });
    } },
    { id: "picword", icon: "🎯", title: "ছবি দেখে শব্দ", desc: "ছবির সঠিক ইংরেজি নাম বাছো", run(stage) {
      const opts = shuffle(ALL).slice(0, 4), target = pick(opts);
      ask(stage, { prompt: "ছবিটির ইংরেজি নাম কী?", visual: `<span class="jr-emo jr-hero-emo">${target[1]}</span>`, choices: opts.map(([w]) => ({ label: w, value: w, speak: w })), answer: target[0],
        explain: `${target[1]} = <b>${target[0]}</b> (${target[2]})`, onNext: () => this.run(stage) });
    } },
    { id: "spell", icon: "✏️", title: "হারানো অক্ষর", desc: "শব্দের খালি ঘরে অক্ষর বসাও", run(stage) {
      const pool = ALL.filter(([w]) => w.length >= 3 && w.length <= 6 && /^[A-Za-z]+$/.test(w)), [w, e, b] = pick(pool);
      const i = rnd(0, w.length - 1), miss = w[i].toLowerCase(), shown = w.split("").map((c, j) => j === i ? "_" : c).join("");
      const letters = shuffle([...new Set([miss, ...shuffle("abcdefghijklmnoprstuwy".split("")).filter((c) => c !== miss).slice(0, 3)])]);
      ask(stage, { prompt: `ছবি দেখো (${b})। খালি ঘরে কোন অক্ষর বসবে?`, visual: `<span class="jr-emo jr-hero-emo">${e}</span><p class="jr-spell">${shown.split("").map((c) => `<span>${c === "_" ? "&nbsp;" : c}</span>`).join("")}</p>`,
        choices: letters.map((c) => ({ label: c, value: c })), answer: miss, big: true, explain: `শব্দটি <b>${w}</b> — ${w.split("").join("-")}`, onNext: () => this.run(stage), after() { } });
      say(w);
    } },
    { id: "first", icon: "🅰️", title: "প্রথম অক্ষরের খেলা", desc: "কোন শব্দ কোন অক্ষর দিয়ে শুরু?", run(stage) {
      const opts = shuffle(ABC).slice(0, 4), target = pick(opts);
      ask(stage, { prompt: `কোন ছবির নাম <b class="jr-big-inline">${target[0]}</b> অক্ষর দিয়ে শুরু?`, visual: "", choices: opts.map(([, w, e]) => ({ label: `<span class="jr-emo">${e}</span>`, value: w, speak: w })), answer: target[1], big: true,
        explain: `<b>${target[0]}</b> for <b>${target[1]}</b> ${target[2]}`, onNext: () => this.run(stage) });
    } },
    { id: "sentences", free: true, icon: "💬", title: "ছোট বাক্য", desc: "ছবি দিয়ে সহজ ইংরেজি বাক্য", run(stage) {
      const card = el(`<div class="jr-q"><p class="jr-prompt">বাক্যে ছুঁয়ে শোনো, জোরে জোরে বলো। নিচে বাংলা অর্থ দেওয়া আছে।</p><div class="jr-sentences">${SENT.map(([s, e, b]) => `<button type="button" class="jr-sent" data-say="${esc(s)}"><span class="jr-emo">${e}</span><b>${s}</b><small>${b}</small></button>`).join("")}</div>
        <p class="jr-tip">বাক্যের শুরুতে বড় হাতের অক্ষর (Capital letter) আর শেষে দাঁড়ি (.) বসে।</p></div>`);
      wireSay(card); stage.replaceChildren(card);
    } },
    { id: "builder", icon: "🧩", title: "বাক্য সাজাও", desc: "শব্দের টুকরো সাজিয়ে বাক্য বানাও", run(stage) {
      const [s, e, b] = pick(SENT), words = s.replace(/\.$/, "").split(" ");
      let order = shuffle(words); while (order.join(" ") === words.join(" ") && words.length > 1) order = shuffle(words);
      const card = el(`<div class="jr-q"><div class="jr-sign"><p class="jr-prompt">শব্দগুলো ঠিক ক্রমে ছুঁয়ে ইংরেজি বাক্য বানাও<small>${b}</small></p></div>
        <div class="jr-visual"><span class="jr-emo jr-hero-emo">${e}</span><p class="jr-built" aria-live="polite"></p><div class="jr-tiles">${order.map((w, i) => `<button type="button" class="jr-tile" data-i="${i}">${w}</button>`).join("")}</div></div>
        <p class="jr-feedback" role="status" aria-live="polite"></p><div class="jr-next"><button type="button" class="jr-btn jr-undo">মুছে আবার</button></div></div>`);
      const built = card.querySelector(".jr-built"), fb = card.querySelector(".jr-feedback"); let got = [], fails = 0;
      const render = () => { built.textContent = got.join(" ") + (got.length === words.length ? "." : ""); };
      card.querySelectorAll(".jr-tile").forEach((t) => t.addEventListener("click", () => {
        if (t.disabled) return; t.disabled = true; got.push(order[t.dataset.i]); render(); say(order[t.dataset.i]);
        if (got.length === words.length) {
          if (got.join(" ") === words.join(" ")) { win(fb, s, fails === 0, () => this.run(stage)); setTimeout(() => say(s), 400); }
          else { fails += 1; miss(fb, "ক্রমটা মেলেনি। “মুছে আবার” চাপো।"); }
        }
      }));
      card.querySelector(".jr-undo").addEventListener("click", () => { got = []; render(); card.querySelectorAll(".jr-tile").forEach((t) => (t.disabled = false)); fb.textContent = ""; });
      stage.replaceChildren(card);
    } },
    { id: "opposites", icon: "↔️", title: "বিপরীত শব্দ", desc: "Big-Small, Hot-Cold", run(stage) {
      const row = pick(OPP), flip = Math.random() < 0.5;
      const [w, e, o, oe, wb, ob] = flip ? [row[2], row[3], row[0], row[1], row[5], row[4]] : row;
      const others = shuffle(OPP.filter((r) => r !== row)).slice(0, 3).map((r) => r[flip ? 0 : 2]);
      ask(stage, { prompt: `<span class="jr-emo">${e}</span> <b>${w}</b> (${wb}) — এর বিপরীত শব্দ কোনটি?`, visual: "", choices: shuffle([o, ...others]).map((x) => ({ label: x, value: x, speak: x })), answer: o,
        explain: `${w} ${e} ↔ ${o} ${oe} (${ob})`, onNext: () => this.run(stage) });
    } }
  ];


  // ঝুড়িতে রাখো: হাতে-কলমে গোনা (গাছ থেকে ফল তুলে ঝুড়িতে)
  math.splice(1, 0, { id: "basket", icon: "🧺", title: "ঝুড়িতে রাখো", desc: "গাছ থেকে ঠিক কয়টি ফল তুলবে?", run(stage, L) {
    const [e, name] = pick(THINGS.filter((t) => ["apple", "mango", "flower", "egg", "star"].includes(t[2])));
    const want = rnd(L === 1 ? 1 : 4, [8, 12, 15, 18][L - 1]), total = want + rnd(2, 5);
    const card = el(`<div class="jr-q"><div class="jr-sign"><p class="jr-prompt">ঝুড়িতে ঠিক <strong>${bn(want)}টি ${name}</strong> রাখো<small>ফলে ছুঁলে ঝুড়িতে যাবে, ঝুড়ির ফলে ছুঁলে ফেরত আসবে</small></p></div>
      <div class="jr-orchard"><div class="jr-tree">${Array.from({ length: total }, (_, i) => `<button type="button" class="jr-fruit" aria-label="${name}">${e}</button>`).join("")}</div>
      <div class="jr-basket" aria-live="polite"><div class="jr-basket-in"></div><svg viewBox="0 0 200 90" aria-hidden="true"><path d="M8 10h184l-18 74H26z" fill="#c98a45"/><path d="M8 10h184" stroke="#8a5328" stroke-width="10" stroke-linecap="round"/><g stroke="#a8692f" stroke-width="4"><path d="M20 34h160M28 56h144M50 10l10 74M100 10v74M150 10l-10 74"/></g></svg><b class="jr-basket-n">০</b></div></div>
      <p class="jr-feedback" role="status" aria-live="polite"></p>
      <div class="jr-next"><button type="button" class="jr-btn jr-btn-go jr-check">হয়ে গেছে!</button></div></div>`);
    const tree = card.querySelector(".jr-tree"), inside = card.querySelector(".jr-basket-in"), num = card.querySelector(".jr-basket-n"), fb = card.querySelector(".jr-feedback");
    let fails = 0, done = false;
    const count = () => { const n = inside.children.length; num.textContent = bn(n); if (n) say(String(n)); };
    card.querySelectorAll(".jr-fruit").forEach((f) => f.addEventListener("click", () => {
      if (done) return;
      const from = f.getBoundingClientRect();
      (f.parentElement === tree ? inside : tree).append(f);
      const to = f.getBoundingClientRect();
      if (!calm) f.animate([{ transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(1.2)` }, { transform: "none" }], { duration: 380, easing: "cubic-bezier(.3,1.4,.5,1)" });
      pop(); count();
    }));
    card.querySelector(".jr-check").addEventListener("click", () => {
      if (done) return;
      const n = inside.children.length;
      if (n === want) { done = true; win(fb, `ঝুড়িতে ঠিক ${bn(want)}টি ${name}!`, fails === 0, () => this.run(stage, L)); }
      else { fails += 1; miss(fb, n < want ? `ঝুড়িতে ${bn(n)}টি আছে, আরও ${bn(want - n)}টি লাগবে।` : `ঝুড়িতে ${bn(n)}টি হয়ে গেছে, ${bn(n - want)}টি বেশি!`); }
    });
    stage.replaceChildren(card);
  } });

  // ═══════════════ পাতা সাজানো ═══════════════
  const SHELF = {
    math: [["প্রথম ধাপ: গোনা ও সংখ্যা", ["count", "basket", "tenframe", "compare", "numberline"]], ["যোগ, বিয়োগ, গুণ, ভাগ", ["addsub", "stories", "multiply", "money"]], ["আকৃতি, প্যাটার্ন, ভগ্নাংশ", ["shapes", "geoboard", "patterns", "fractions"]], ["শব্দ শিখি", ["vocab"]]],
    english: [["দেখো আর শোনো", ["abc", "words", "sentences"]], ["শব্দের খেলা", ["listen", "picword", "first", "spell", "opposites"]], ["বাক্যের খেলা", ["builder"]]]
  };
  const TINT = ["#ef5b3b", "#f6a623", "#2f9e62", "#3fa7e0", "#8f6cf0", "#ff7aa8", "#17a3a3"];

  if (kind === "hub") {
    const book = store.get("stickers", []), out = root.querySelector("[data-stickers]");
    if (out) out.innerHTML = book.length ? book.map((s) => `<span>${s}</span>`).join("") : `<p>এখনো কোনো স্টিকার নেই। যেকোনো খেলার ১০টি প্রশ্নের রাউন্ড শেষ করলেই একটি স্টিকার পাবে!</p>`;
    root.querySelectorAll("[data-buddy]").forEach((b) => (b.innerHTML = BUDDY));
    const total = (store.get("stars:math", 0) + store.get("stars:english", 0));
    root.querySelectorAll("[data-total-stars]").forEach((x) => (x.textContent = bn(total)));
    return;
  }

  const acts = kind === "math" ? math : english;
  const menu = root.querySelector("[data-menu]"), play = root.querySelector("[data-play]");
  board = play.querySelector("[data-stage]"); pathEl = play.querySelector("[data-path]");
  const title = play.querySelector("[data-stage-title]");
  const buddyBox = play.querySelector("[data-buddy]");
  play.querySelector(".jr-scene").insertAdjacentHTML("afterbegin", BACKDROP);
  buddyBox.innerHTML = BUDDY + `<p class="jr-bubble" hidden></p>`;
  buddy = buddyBox; bubble = buddyBox.querySelector(".jr-bubble");
  buddyBox.addEventListener("click", () => { buddy.classList.remove("is-happy"); void buddy.offsetWidth; buddy.classList.add("is-happy"); pop(); });
  const levelBox = root.querySelector("[data-levels]");
  let level = store.get("level", 1);
  let current = null;

  function drawMenu() {
    const byId = Object.fromEntries(acts.map((a) => [a.id, a]));
    let k = 0;
    menu.innerHTML = SHELF[kind].map(([head, ids]) => `<section class="jr-shelf"><h2>${head}</h2><div class="jr-tiles-grid">${ids.map((id) => {
      const a = byId[id], got = best[id] || 0, locked = a.levels && !a.levels.includes(level);
      return `<a class="jr-tile-link" href="#${id}" style="--tint:${TINT[k++ % TINT.length]}"><span class="jr-tile-ico" aria-hidden="true">${a.icon}</span><b>${a.title}</b><small>${a.desc}</small>${a.free ? `<em class="jr-tag">দেখো ও শোনো</em>` : `<span class="jr-tile-stars" aria-label="${bn(got)}টি তারা">${[1, 2, 3].map((i) => `<i class="${i <= got ? "is-on" : ""}">★</i>`).join("")}</span>`}${locked ? `<em class="jr-tag">${bn(a.levels[0])}য় শ্রেণি থেকে</em>`.replace("২য়", "২য়") : ""}</a>`;
    }).join("")}</div></section>`).join("");
  }
  function open(id) {
    const a = acts.find((x) => x.id === id);
    clearTimeout(advanceTimer); synth?.cancel();
    play.querySelector(".jr-win")?.remove();
    if (!a) { current = null; round = null; play.hidden = true; menu.hidden = false; root.classList.remove("is-playing"); drawMenu(); return; }
    current = a; menu.hidden = true; play.hidden = false; root.classList.add("is-playing");
    title.textContent = `${a.icon} ${a.title}`;
    round = a.free ? null : { id: a.id, n: 0, right: 0, marks: [] };
    paintPath();
    const L = a.levels && !a.levels.includes(level) ? a.levels[0] : level;
    a.run(board, L);
    buddySay(a.free ? "যেকোনো ছবিতে ছুঁয়ে দেখো!" : `চলো খেলি! ${bn(ROUND)}টি প্রশ্ন, পারবে তো?`, "happy");
    play.scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" });
  }
  window.addEventListener("hashchange", () => open(location.hash.slice(1)));

  if (levelBox) {
    const ord = ["১ম", "২য়", "৩য়", "৪র্থ"];
    levelBox.innerHTML = [1, 2, 3, 4].map((n) => `<button type="button" data-l="${n}">${ord[n - 1]} শ্রেণি</button>`).join("");
    const mark = () => levelBox.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.l === level));
    levelBox.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { level = +b.dataset.l; store.set("level", level); mark(); if (current) open(current.id); else drawMenu(); }));
    mark();
  }
  const soundBtn = root.querySelector("[data-sound]");
  if (soundBtn) {
    const paint = () => { soundBtn.textContent = soundOn ? "🔔 শব্দ চালু" : "🔕 শব্দ বন্ধ"; soundBtn.setAttribute("aria-pressed", soundOn); };
    soundBtn.addEventListener("click", () => { soundOn = !soundOn; store.set("sound", soundOn); if (!soundOn) synth?.cancel(); paint(); }); paint();
  }
  if (!synth) root.querySelector("[data-nospeech]")?.removeAttribute("hidden");
  // আগের সংস্করণের #লিংক যেন কাজ করে
  open(location.hash.slice(1));
})();

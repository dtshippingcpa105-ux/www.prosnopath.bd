/* খুদে পাঠশালা · আমার বই — বাংলা ও বিজ্ঞান অধ্যায়ের সাধারণ কাঠামো (window.JBK)। */
(() => {
  const BN = "০১২৩৪৫৬৭৮৯";
  const bn = (n) => String(n).replace(/\d/g, (d) => BN[d]);
  const sh = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const pick = (a) => a[Math.floor(Math.random() * a.length)];

  /* ধারাবাহিক বহুনির্বাচনি খেলা: items = [[প্রশ্ন, [ঠিক, ভুল…], ব্যাখ্যা]] */
  function quiz(el, ctx, items, o = {}) {
    const { esc, tone } = ctx; let i = 0, s = 0; const list = sh(items).slice(0, o.n || 8);
    const next = () => {
      if (i >= list.length) { el.innerHTML = `<p class="jb-why">স্কোর ${bn(s)} / ${bn(list.length)}। <button type="button" class="jr-pill" data-again>আবার খেলি</button></p>`; el.querySelector("[data-again]").onclick = () => { i = 0; s = 0; next(); }; return; }
      const [q, opts, why] = list[i], ans = opts[0];
      el.innerHTML = `<p class="jb-q">${bn(i + 1)}) ${q}</p><div class="jb-opts">${sh(opts).map((x) => `<button type="button" class="jb-opt" data-v="${esc(x)}">${esc(x)}</button>`).join("")}</div><p class="jb-why" hidden></p>`;
      el.querySelectorAll("[data-v]").forEach((b) => (b.onclick = () => {
        if (el.dataset.lock) return; el.dataset.lock = "1"; const ok = b.dataset.v === ans; tone(ok); if (ok) s += 1;
        b.classList.add(ok ? "is-right" : "is-wrong"); if (!ok) [...el.querySelectorAll("[data-v]")].find((x) => x.dataset.v === ans)?.classList.add("is-right");
        const w = el.querySelector(".jb-why"); w.hidden = false; w.innerHTML = `${ok ? "✓ ঠিক!" : "✗ ঠিক উত্তর সবুজ রঙে।"} ${why || ""} <button type="button" class="jr-pill" data-nx>পরেরটি →</button>`;
        w.querySelector("[data-nx]").onclick = () => { delete el.dataset.lock; i += 1; next(); };
      }));
    };
    next();
  }
  /* দলে সাজাও: items = [[লেখা, দলের ক্রম, ব্যাখ্যা]], bins = [নাম…] */
  function sorter(el, ctx, items, bins, o = {}) {
    const { esc, tone } = ctx; let i = 0, s = 0; const list = sh(items).slice(0, o.n || items.length); const placed = bins.map(() => []);
    const draw = () => {
      const done = i >= list.length;
      el.innerHTML = (done ? `<p class="jb-why">সব সাজানো শেষ! ঠিক ${bn(s)} / ${bn(list.length)}। <button type="button" class="jr-pill" data-again>আবার খেলি</button></p>` : `<p class="jb-sort-item" aria-live="polite">${esc(list[i][0])}</p><p class="jb-note">এটি কোন দলে যাবে?</p>`)
        + `<div class="jb-bins">${bins.map((b, k) => `<button type="button" class="jb-bin" data-k="${k}" ${done ? "disabled" : ""}><b>${esc(b)}</b><span>${placed[k].map((x) => `<i>${esc(x)}</i>`).join("")}</span></button>`).join("")}</div><p class="jb-why" data-why hidden></p>`;
      el.querySelector("[data-again]")?.addEventListener("click", () => { i = 0; s = 0; placed.forEach((p) => (p.length = 0)); draw(); });
      el.querySelectorAll("[data-k]").forEach((b) => (b.onclick = () => {
        const [t, right, why] = list[i], k = Number(b.dataset.k), ok = k === right; tone(ok); if (ok) s += 1;
        placed[right].push(t); i += 1; draw();
        const w = el.querySelector("[data-why]"); w.hidden = false; w.innerHTML = `${ok ? "✓ ঠিক!" : `✗ “${esc(t)}” যাবে “${esc(bins[right])}” দলে।`} ${why || ""}`;
      }));
    };
    draw();
  }
  /* ক্রমে সাজাও: steps = [[লেখা, ছোট নোট]] */
  function orderGame(el, ctx, steps, done) {
    const { esc, tone } = ctx; let k = 0;
    el.innerHTML = `<div class="jb-tiles">${sh(steps.map((s, i) => [s, i])).map(([[t, n], i]) => `<button type="button" class="jb-tile" data-i="${i}">${esc(t)}${n ? `<br><small>${esc(n)}</small>` : ""}</button>`).join("")}</div><div class="jb-built" data-built aria-live="polite"></div><p class="jb-why" hidden></p>`;
    el.querySelectorAll("[data-i]").forEach((t) => (t.onclick = () => {
      if (t.disabled) return; const i = Number(t.dataset.i), w = el.querySelector(".jb-why");
      if (i === k) { tone(true); t.disabled = true; t.classList.add("is-right"); el.querySelector("[data-built]").insertAdjacentHTML("beforeend", `<p class="jb-step-line">${bn(k + 1)}. ${esc(steps[k][0])}</p>`); k += 1; if (k === steps.length) { w.hidden = false; w.innerHTML = `${done} <button type="button" class="jr-pill" data-re>আবার সাজাই</button>`; w.querySelector("[data-re]").onclick = () => orderGame(el, ctx, steps, done); } }
      else { tone(false); t.classList.add("is-wrong"); setTimeout(() => t.classList.remove("is-wrong"), 600); w.hidden = false; w.textContent = "এটি এখন নয় — আগে কোনটি ঘটে, ভাবো।"; }
    }));
  }
  const vocabQuiz = (vocab) => vocab.map(([w, m]) => [`“${w}” শব্দের অর্থ কী?`, [m, ...sh(vocab.filter((x) => x[1] !== m)).slice(0, 3).map((x) => x[1])], `${w} = ${m}`]);

  function makeCh(U) {
    function render(ctx) {
      const { root, esc, head, foot, lessonId } = ctx;
      const J = window.JBC; const PLAY = window.JB_PLAY[lessonId];
      document.querySelector("main")?.classList.add(U.theme);
      const mcq = (q, o, n, w) => J.mcq(esc, q, o, n, w);
      const think = (q, a) => `<details class="jb-think"><summary>🤔 আগে ভাবো: ${q}</summary><p>${a}</p></details>`;
      const cards = (v) => `<div class="jb-vocab">${v.map(([w, m, e]) => `<div class="jb-vcard is-bn"><span aria-hidden="true">${e || "📘"}</span><b>${esc(w)}</b><small>${esc(m)}</small></div>`).join("")}</div>`;
      const H = { esc, mcq, think, cards, bn };
      const nav = ["আগে যাচাই", ...U.sections.map((s, i) => "পাঠ " + bn(i + 1)), ...(U.write ? ["লিখি"] : []), "চূড়ান্ত যাচাই"];
      const nS = U.sections.length, wId = nS + 1, fId = nS + (U.write ? 2 : 1);
      root.innerHTML = head
        + `<nav class="jb-path" aria-label="অধ্যায়ের ধাপ">${nav.map((s, i) => `<a href="#s${i}">${s}</a>`).join("")}${U.video ? '<a href="#video">🎬 ভিডিও</a>' : ""}<a href="#story">📖 গল্প</a><a href="#games">🎮 খেলা</a><a href="#more">✍️ আরও অনুশীলন</a></nav>`
        + `<section class="jb-sec jb-outcomes"><h2>এই অধ্যায় শেষে আমি পারব</h2><ol>${U.outcomes.map((o) => `<li>${esc(o)}</li>`).join("")}</ol>`
        + `<p class="jb-meta"><span>⏱ মোট ${bn(U.days)} দিন, রোজ ২০–২৫ মিনিট</span><span>📌 ${esc(U.need)}</span><span>📒 খাতা-পেনসিল সাথে রাখো</span></p></section>`
        + (U.video ? `<section class="jb-sec jb-video" id="video"><h2>🎬 ভিডিও পাঠ: ${esc(U.video.title)}</h2><p class="jb-note">${esc(U.video.note)}</p><video controls preload="none" playsinline poster="${U.video.poster}" width="960" height="540"><source src="${U.video.src}" type="video/mp4"></video></section>` : "")
        + `<section class="jb-sec" id="s0"><h2>আগে যাচাই করি</h2>` + U.warmup.map((w, i) => mcq(w[0], w[1], "w" + i, w[2])).join("") + `<p class="jb-result" data-warm hidden></p></section>`
        + U.sections.map((s, i) => `<section class="jb-sec jb-lesson" id="s${i + 1}"><p class="jb-step">পাঠ ${bn(i + 1)}</p><h2>${s.title}</h2>${s.html(H)}</section>`).join("")
        + (U.write ? `<section class="jb-sec jb-lesson" id="s${wId}"><p class="jb-step">লিখি</p><h2>${U.write.title}</h2><p>ঘরগুলো বাছো — নিচে তোমার লেখা তৈরি হবে। খাতায় সুন্দর করে লেখো, তারপর নিজের ভাষায় আরও দুটি বাক্য যোগ করো। <small>(কিছুই সংরক্ষণ বা কোথাও পাঠানো হয় না।)</small></p>`
          + `<div class="jb-builder" data-wr>${U.write.fields.map(([k, l, opts]) => `<label>${l} <select data-w="${k}">${opts.map((x) => `<option>${esc(x)}</option>`).join("")}</select></label>`).join("")}</div>`
          + `<div class="jb-box jb-out"><h3>${U.write.head}</h3><div class="jb-wrtext" data-wrout></div></div><div class="jb-box"><h3>নিজে যাচাই করো ✓</h3><p>${U.write.check}</p></div></section>` : "")
        + `<section class="jb-sec jb-story" id="story"><p class="jb-step">গল্প</p><h2>📖 ${U.storyTitle}</h2><p class="jb-note">${U.storyNote}</p><div data-story></div></section>`
        + `<section class="jb-sec jb-arena" id="games"><p class="jb-step">খেলার মাঠ</p><h2>🎮 খেলতে খেলতে অনুশীলন</h2><div data-arena></div></section>`
        + `<section class="jb-sec jb-mistakes"><h2>যে ভুলগুলো সাবধানে এড়াব</h2><div class="jb-mgrid">${U.mistakes.map(([t, d]) => `<div><h3>⚠️ ${esc(t)}</h3><p>${esc(d)}</p></div>`).join("")}</div></section>`
        + `<section class="jb-sec jb-game" id="s${fId}"><h2>চূড়ান্ত যাচাই: ${bn(U.final.length)}টি প্রশ্ন</h2><p class="jb-note">সহজ → মাঝারি → চ্যালেঞ্জ। প্রতিটির পর ব্যাখ্যা দেখাবে।</p><div data-final></div></section>`
        + `<section class="jb-sec jb-more" id="more"><p class="jb-step">আরও অনুশীলন</p><h2>✍️ খাতায় লেখার অনুশীলন</h2><p class="jb-note">স্তর বেছে নাও — প্রতি স্তরে ২০টি বা তার বেশি প্রশ্ন আছে, প্রতিবার এলোমেলোভাবে ১০টি আসে। খাতায় উত্তর লিখে তারপর মিলিয়ে নাও। প্রিন্টও করা যায়।</p><div data-sheet></div></section>`
        + `<section class="jb-sec"><h2>আমি পারি ✓</h2><p class="jb-note">নিজে যাচাই করে টিক দাও।</p><div class="jb-can">${U.can.map((c, i) => `<label><input type="checkbox" data-can-i="${i}"> ${esc(c)}</label>`).join("")}</div></section>`
        + `<section class="jb-sec jb-home"><h2>অভিভাবক ও শিক্ষকের জন্য: ${bn(U.days)} দিনের পরিকল্পনা</h2><div class="jb-table" role="table">${U.plan.map(([d, a, h]) => `<div role="row"><b role="cell">${d}</b><span role="cell">${esc(a)}</span><span role="cell">🏠 ${esc(h)}</span></div>`).join("")}</div>`
        + `<h3>শ্রেণিকক্ষে পড়ানোর ধাপ</h3><ol class="jb-rules">${U.teach.map((t) => `<li>${t}</li>`).join("")}</ol><p>${U.home}</p></section>`
        + foot;
      J.wire(root, ctx, { warmOut: "[data-warm]", warmAll: "চমৎকার! এবার পাঠ ১।", warmSome: "কোনো সমস্যা নেই — পাঠ ১ থেকে ধীরে ধীরে শুরু করো।" });
      U.sections.forEach((s) => s.init && s.init(root, ctx));
      if (U.write) { const wr = root.querySelector("[data-wr]"), wout = root.querySelector("[data-wrout]"); const drawWr = () => { const f = Object.fromEntries([...wr.querySelectorAll("[data-w]")].map((x) => [x.dataset.w, x.value])); wout.innerHTML = `<p>${esc(U.write.lines(f).join(" "))}</p>`; }; wr.addEventListener("change", drawWr); drawWr(); }
      const BK = (window.JBK_BANKS && window.JBK_BANKS[U.id]) || U.banks;
      J.sheet(root.querySelector("[data-sheet]"), ctx, (lv) => { const it = pick(BK[lv]); return { q: esc(it[0]), a: esc(it[1]) }; }, { count: 10 });
      J.finalTest(root.querySelector("[data-final]"), ctx, U.final, Math.min(10, U.final.length - 2));
      if (window.JBX) {
        window.JBX.story(root.querySelector("[data-story]"), { ctx, id: lessonId + "-story", pages: PLAY.story, endHtml: PLAY.storyEnd });
        window.JBX.arena(root.querySelector("[data-arena]"), PLAY.games(ctx, window.JBX));
      }
      J.can(root, ctx);
    }
    window.JB_PLAY = window.JB_PLAY || {}; window.JB_LESSONS = window.JB_LESSONS || {};
    window.JB_PLAY[U.id] = { story: U.story.map((p) => ({ title: p[0], art: p[1], text: p[2], q: p[3] })), games: U.games, storyEnd: U.storyEnd };
    window.JB_LESSONS[U.id] = { rich: true, render, hero: { scene: U.hero, hello: U.hello } };
  }
  /* সাধারণ খেলা: প্রশ্নব্যাংক থেকে দৌড় */
  const timedFrom = (JBX, ctx, best, intro, items) => (box) => JBX.timed(box, { ctx, best, intro, make: () => { const [q, opts, why] = pick(items); return { q: `<p class="jbt-sub">${q}</p>`, opts: sh(opts), ans: opts[0], why }; } });
  const kid = (x, y, shirt, girl, s = 0.6) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-18" y="30" width="36" height="48" rx="13" fill="${shirt}"/><rect x="-14" y="74" width="11" height="26" rx="5" fill="#2b4a7a"/><rect x="3" y="74" width="11" height="26" rx="5" fill="#2b4a7a"/><circle cy="12" r="20" fill="#c98b5e"/><path d="M-21 9c-2-20 10-28 21-28s23 8 21 28c-5-9-11-12-21-12s-16 3-21 12z" fill="#2b2230"/>${girl ? `<path d="M-21 8c-4 14-2 26 4 32M21 8c4 14 2 26-4 32" stroke="#2b2230" stroke-width="7" fill="none" stroke-linecap="round"/>` : ""}<circle cx="-7" cy="13" r="2.4" fill="#2b2230"/><circle cx="7" cy="13" r="2.4" fill="#2b2230"/><path d="M-6 21q6 5 12 0" stroke="#7a3b22" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`;
  const board = (x, y, w, t, col) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="46" rx="14" fill="#fffdf6" stroke="${col}" stroke-width="3"/><text x="${w / 2}" y="30" font-size="${t.length > 24 ? 14 : t.length > 18 ? 16 : 19}" font-weight="800" text-anchor="middle" fill="${col}" font-family="'Hind Siliguri',system-ui,sans-serif">${t}</text></g>`;
  window.JBK = { bn, sh, pick, quiz, sorter, orderGame, vocabQuiz, makeCh, timedFrom, kid, board };
})();

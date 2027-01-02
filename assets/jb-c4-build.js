/* খুদে পাঠশালা · আমার বই — ৪র্থ শ্রেণি বাংলা ৪–৮ ও বিজ্ঞান ৫–৯: অধ্যায় সাজানোর ছোট কাঠামো (window.JBM)। */
(() => {
  const K = window.JBK; if (!K) return;
  const { quiz, sorter, orderGame, vocabQuiz, timedFrom, kid, board, sh } = K;
  const FF = "'Hind Siliguri',system-ui,sans-serif";
  /* গল্পের ছবি */
  const scene = (t, e = "", bg = "#e7f7ee", ground = "#9bd38a", col = "#1b6b40") => `<svg viewBox="0 0 400 230" role="img" aria-label="${t}"><rect width="400" height="230" fill="${bg}"/><path d="M0 170q100-14 200-2t200-4v66H0z" fill="${ground}"/><text x="290" y="160" font-size="58" text-anchor="middle">${e}</text>${kid(70, 120, "#2a9d5c", true, 0.6)}${kid(122, 124, "#e76f51", false, 0.58)}${board(146, 14, 242, t, col)}</svg>`;
  /* ট্যাব: items = [[ইমোজি, নাম, html]] */
  const tabsHtml = (k) => `<div class="jb-seasons" data-tb="${k}"></div><div class="jb-box jb-season-out" data-to="${k}" aria-live="polite"></div>`;
  function tabs(root, k, items, col) {
    const a = root.querySelector(`[data-tb="${k}"]`), o = root.querySelector(`[data-to="${k}"]`);
    a.innerHTML = items.map((x, i) => `<button type="button" data-i="${i}" style="--sc:${x[3] || col}"><span>${x[0]}</span>${x[1]}</button>`).join("");
    const show = (i) => { a.querySelectorAll("button").forEach((b, j) => b.setAttribute("aria-pressed", String(i === j))); a.querySelectorAll("button").forEach((b, j) => b.setAttribute("aria-selected", String(i === j))); o.innerHTML = items[i][2]; };
    a.querySelectorAll("button").forEach((b) => (b.onclick = () => show(Number(b.dataset.i)))); show(0);
  }
  /* পাঠ: {t শিরোনাম, think:[প্রশ্ন, উত্তর], h: html, tabs, g: খেলার নাম, q|sort+bins|ord+done, w: নিজস্ব যন্ত্র} */
  const sec = (s, i, col) => ({
    title: s.t,
    html: ({ think }) => (s.think ? think(s.think[0], s.think[1]) : "") + (s.h || "") + (s.tabs ? tabsHtml(i) : "") + (s.w ? `<div class="jb-board" data-wd="${i}"></div>` : "") + (s.h2 || "")
      + (s.q ? `<h3>${s.g || "যাচাই করি"}</h3><div class="jb-game-box" data-g="${i}"></div>` : "") + (s.sort || s.ord ? `<h3>${s.g2 || s.g || "খেলা: সাজাও"}</h3><div data-g2="${i}"></div>` : ""),
    init: (root, ctx) => {
      if (s.tabs) tabs(root, i, s.tabs, col);
      if (s.w) s.w(root.querySelector(`[data-wd="${i}"]`), ctx);
      if (s.q) quiz(root.querySelector(`[data-g="${i}"]`), ctx, s.q, { n: 8 });
      const e = root.querySelector(`[data-g2="${i}"]`);
      if (s.sort) sorter(e, ctx, s.sort, s.bins, { n: 10 });
      if (s.ord) orderGame(e, ctx, s.ord, s.done);
    },
  });
  function mk(o) {
    const secs = o.secs.map((s, i) => sec(s, i, o.col)), n = o.id.replace(/^c4-(.)\w*-/, "c4$1");
    secs.push({ title: "নতুন শব্দ", html: ({ cards }) => cards(o.V) + (o.sent ? `<div class="jb-example"><h3>শব্দ দিয়ে বাক্য</h3><p>${o.sent.map(([w, x]) => `<b>${w}</b> — ${x}`).join("<br>")}</p></div>` : "") + `<h3>খেলা: অর্থ মেলাও</h3><div class="jb-game-box" data-voc></div>`, init: (root, ctx) => quiz(root.querySelector("[data-voc]"), ctx, vocabQuiz(o.V), { n: 8 }) });
    const B = (window.JBK_BANKS || {})[o.id]; if (B) B[1] = B[1].concat(o.V.map(([w, m]) => [`অর্থ লেখো: ${w}`, m]));
    const L = { s: "সহজ", m: "মাঝারি", c: "চ্যালেঞ্জ" };
    K.makeCh({
      id: o.id, theme: o.T, days: o.days, need: "আগে জানা দরকার: " + o.need, hero: o.hero, hello: o.hello, outcomes: o.out, warmup: o.warm, sections: secs, write: o.write,
      storyTitle: o.st[0], storyNote: o.st[1], story: o.story, storyEnd: `<p>${o.st[2]}</p>`,
      games: (ctx, JBX) => [
        { name: o.run[0], icon: "⚡", desc: `৬০ সেকেন্ডে যত পারো: ${o.run[1]}`, run: timedFrom(JBX, ctx, `best:${n}-run`, o.run[2], o.run[3]) },
        { name: o.mem[0], icon: "🃏", desc: o.mem[1], run: (box) => JBX.memory(box, { ctx, best: `best:${n}-mem`, pairs: sh(o.mem[2]).slice(0, 6) }) },
        { name: "বাক্য সাজাও", icon: "🧩", desc: "শব্দ সাজিয়ে ঠিক বাক্য বানাও।", run: (box) => JBX.tiles(box, { ctx, lang: "bn", items: o.tiles.map(([p, t]) => ({ prompt: p, parts: t.split(" ").map((x, i, a) => (i < a.length - 1 ? x + " " : x)) })) }) },
      ],
      mistakes: o.mis, final: o.fin.map(([l, ...r]) => [L[l], ...r]), can: o.can, plan: o.plan.map((p, i) => ["দিন " + K.bn(i + 1), ...p]), teach: o.teach, home: "বাড়িতে: " + o.home,
    });
  }
  window.JBM = { mk, scene, FF };
})();

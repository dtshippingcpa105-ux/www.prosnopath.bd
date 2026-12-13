/* খুদে পাঠশালা · আমার বই — গল্প ও খেলার সাধারণ যন্ত্রপাতি (ছবি-গল্প, সময়ের খেলা, শব্দ সাজানো, মেমরি কার্ড)। */
(() => {
  const BN = "০১২৩৪৫৬৭৮৯";
  const bn = (n) => String(n).replace(/\d/g, (d) => BN[d]);
  const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

  /* ---------- ছবি-গল্প: পাতা উল্টে পড়া, প্রতি পাতায় একটি প্রশ্ন ---------- */
  function story(el, o) {
    const { ctx, id, pages, lang = "bn", endHtml = "" } = o;
    const { esc, say, tone, award } = ctx;
    let p = 0; const got = new Array(pages.length).fill(null);
    const draw = () => {
      if (p >= pages.length) {
        const right = got.filter((x) => x === true).length;
        const st = award(id, right, pages.length, pages.length - 1);
        el.innerHTML = `<div class="jbs-end"><p class="jb-stars">${"★".repeat(right === pages.length ? 3 : right >= pages.length - 2 ? 2 : 1)}</p><p>গল্প শেষ! প্রশ্নে <b>${bn(right)} / ${bn(pages.length)}</b> ঠিক।</p>${st ? `<p>নতুন স্টিকার: <span class="jb-sticker">${st}</span></p>` : ""}${endHtml}<p><button type="button" class="jr-pill" data-s-again>আবার পড়ি</button></p></div>`;
        el.querySelector("[data-s-again]").onclick = () => { p = 0; got.fill(null); draw(); };
        return;
      }
      const pg = pages[p];
      const [q, opts, why] = pg.q;
      const order = shuffle(opts.map((x, i) => [x, i === 0]));
      el.innerHTML = `<div class="jbs-book">
        <div class="jbs-dots" aria-hidden="true">${pages.map((_, i) => `<i class="${i < p ? (got[i] ? "ok" : "no") : i === p ? "on" : ""}"></i>`).join("")}</div>
        <p class="jbs-no">পাতা ${bn(p + 1)} / ${bn(pages.length)}${pg.title ? ` · <b>${esc(pg.title)}</b>` : ""}</p>
        <div class="jbs-page"><figure class="jbs-art">${pg.art}</figure>
          <div class="jbs-text"><div class="jbs-say ${lang === "en" ? "is-en" : ""}">${pg.text}</div>
          ${pg.gloss ? `<details class="jbs-gloss"><summary>বাংলায় বুঝি</summary><p>${pg.gloss}</p></details>` : ""}
          ${lang === "en" ? `<button type="button" class="jr-pill" data-s-read>🔊 Listen</button>` : ""}</div></div>
        <div class="jbs-q"><p class="jb-q">🔎 ${esc(q)}</p><div class="jb-opts">${order.map(([x, ok]) => `<button type="button" class="jb-opt" data-ok="${ok}">${esc(x)}</button>`).join("")}</div><p class="jb-why" hidden></p></div>
        <p class="jbs-nav"><button type="button" class="jr-pill" data-s-prev ${p ? "" : "disabled"}>← আগের পাতা</button> <button type="button" class="jr-pill" data-s-next disabled>পরের পাতা →</button></p></div>`;
      el.querySelector("[data-s-read]")?.addEventListener("click", () => say(el.querySelector(".jbs-say").innerText, "en-GB"));
      el.querySelector("[data-s-prev]").onclick = () => { p -= 1; draw(); };
      const next = el.querySelector("[data-s-next]");
      next.onclick = () => { p += 1; draw(); el.scrollIntoView({ block: "start", behavior: "smooth" }); };
      if (got[p] !== null) next.disabled = false;
      el.querySelectorAll(".jbs-q .jb-opt").forEach((b) => b.addEventListener("click", () => {
        if (el.dataset.lock) return;
        const ok = b.dataset.ok === "true"; tone(ok);
        if (got[p] === null) got[p] = ok;
        b.classList.add(ok ? "is-right" : "is-wrong");
        if (!ok) { setTimeout(() => b.classList.remove("is-wrong"), 700); const w = el.querySelector(".jb-why"); w.hidden = false; w.textContent = "আরেকবার ভাবো — " + (pg.hint || "গল্পটা আবার পড়ে দেখো।"); return; }
        el.dataset.lock = "1";
        const w = el.querySelector(".jb-why"); w.hidden = false; w.innerHTML = "✓ " + esc(why);
        next.disabled = false; next.focus(); delete el.dataset.lock;
        el.querySelectorAll(".jbs-q .jb-opt").forEach((x) => (x.disabled = true));
      }));
    };
    draw();
  }

  /* ---------- সময়ের খেলা: ৬০ সেকেন্ডে যত পারো ---------- */
  function timed(el, o) {
    const { ctx, make, secs = 60, best, intro } = o; // make() -> {q:html, opts:[...], ans, why}
    const { tone, store } = ctx;
    const start = () => {
      let left = secs, score = 0, tries = 0, timer;
      const tick = () => { if (!el.isConnected) { clearInterval(timer); return; } left -= 1; const t = el.querySelector("[data-left]"); if (t) t.textContent = bn(left); if (left <= 0) end(); };
      const end = () => {
        clearInterval(timer);
        const b = store.get(best, 0); const nb = Math.max(b, score); store.set(best, nb);
        el.innerHTML = `<div class="jbs-end"><p>⏰ সময় শেষ!</p><p>এই বার: <b>${bn(score)}</b> ঠিক (${bn(tries)}টির মধ্যে)</p><p>তোমার সেরা: <b>${bn(nb)}</b>${score > b && b ? " — নতুন রেকর্ড! 🎉" : ""}</p><button type="button" class="jr-pill" data-go>আবার খেলি</button></div>`;
        el.querySelector("[data-go]").onclick = start;
      };
      const round = () => {
        const r = make();
        el.innerHTML = `<p class="jbt-bar"><span>⏱ <b data-left>${bn(left)}</b> সেকেন্ড</span><span>✓ <b>${bn(score)}</b></span></p><div class="jbt-q">${r.q}</div><div class="jb-opts">${r.opts.map((x) => `<button type="button" class="jb-opt" data-v="${String(x).replace(/"/g, "&quot;")}">${x}</button>`).join("")}</div><p class="jb-why" hidden></p>`;
        el.querySelectorAll("[data-v]").forEach((b) => (b.onclick = () => {
          if (el.dataset.lock) return; el.dataset.lock = "1"; tries += 1;
          const ok = b.dataset.v === String(r.ans); tone(ok); if (ok) score += 1;
          b.classList.add(ok ? "is-right" : "is-wrong");
          if (!ok) { el.querySelector(`[data-v="${String(r.ans).replace(/"/g, "&quot;")}"]`)?.classList.add("is-right"); const w = el.querySelector(".jb-why"); w.hidden = false; w.textContent = r.why || ""; }
          setTimeout(() => { delete el.dataset.lock; if (left > 0) round(); }, ok ? 450 : 1500);
        }));
      };
      timer = setInterval(tick, 1000); round();
    };
    el.innerHTML = `<div class="jbs-end"><p>${intro}</p><p>সেরা স্কোর: <b>${bn(store.get(best, 0))}</b></p><button type="button" class="jr-pill" data-go>▶ শুরু করি</button></div>`;
    el.querySelector("[data-go]").onclick = start;
  }

  /* ---------- শব্দ/অঙ্ক সাজানো: টাইলে ছুঁয়ে ঠিক ক্রমে বসাও ---------- */
  function tiles(el, o) {
    const { ctx, items, lang = "en", title } = o; // items: [{prompt, parts:[...]}]
    const { esc, tone, say } = ctx;
    let i = 0, score = 0; const list = shuffle(items);
    const draw = () => {
      if (i >= list.length) { el.innerHTML = `<div class="jbs-end"><p>সব শেষ! <b>${bn(score)} / ${bn(list.length)}</b> প্রথম চেষ্টাতেই ঠিক।</p><button type="button" class="jr-pill" data-go>আবার খেলি</button></div>`; el.querySelector("[data-go]").onclick = () => { i = 0; score = 0; draw(); }; return; }
      const it = list[i]; let built = [], miss = false;
      el.innerHTML = `<p class="jb-q">${bn(i + 1)}) ${it.prompt}</p><div class="jbt-slot" data-slot aria-live="polite"></div><div class="jb-tiles">${shuffle(it.parts.map((w, k) => [w, k])).map(([w, k]) => `<button type="button" class="jb-tile ${lang === "en" ? "is-en" : ""}" data-k="${k}">${esc(w)}</button>`).join("")}</div><p class="jb-why" hidden></p><p><button type="button" class="jr-pill" data-undo>↺ মুছে আবার</button></p>`;
      const slot = el.querySelector("[data-slot]");
      el.querySelector("[data-undo]").onclick = () => { built = []; slot.textContent = ""; el.querySelectorAll("[data-k]").forEach((t) => (t.disabled = false)); el.querySelector(".jb-why").hidden = true; };
      el.querySelectorAll("[data-k]").forEach((t) => (t.onclick = () => {
        t.disabled = true; built.push(Number(t.dataset.k)); slot.textContent = built.map((k) => it.parts[k]).join(lang === "en" ? " " : "");
        if (built.length < it.parts.length) return;
        const ok = built.every((k, n) => it.parts[k] === it.parts[n]); tone(ok);
        const w = el.querySelector(".jb-why"); w.hidden = false;
        if (ok) { if (!miss) score += 1; const full = it.parts.join(lang === "en" ? " " : ""); if (lang === "en") say(full, "en-GB"); w.innerHTML = `✓ ঠিক! <b>${esc(full)}</b> <button type="button" class="jr-pill" data-nx>পরেরটি →</button>`; w.querySelector("[data-nx]").onclick = () => { i += 1; draw(); }; }
        else { miss = true; w.textContent = it.hint || "ক্রমটা ঠিক হয়নি। ↺ চেপে আবার সাজাও।"; }
      }));
    };
    draw();
  }

  /* ---------- মেমরি কার্ড: জোড়া মেলাও ---------- */
  function memory(el, o) {
    const { ctx, pairs, best } = o; // pairs: [[a,b],...]
    const { esc, tone, store } = ctx;
    const start = () => {
      const cards = shuffle(pairs.flatMap(([a, b], k) => [{ t: a, k }, { t: b, k }]));
      let open = [], found = 0, moves = 0;
      el.innerHTML = `<p class="jbt-bar"><span>চাল: <b data-mv>০</b></span><span>জোড়া: <b data-fd>০</b> / ${bn(pairs.length)}</span></p><div class="jbm-grid">${cards.map((c, i) => `<button type="button" class="jbm-card" data-i="${i}" aria-label="কার্ড ${bn(i + 1)}"><span>${esc(c.t)}</span></button>`).join("")}</div><p class="jb-why" hidden></p>`;
      const btns = [...el.querySelectorAll(".jbm-card")];
      btns.forEach((b) => (b.onclick = () => {
        if (b.classList.contains("is-open") || open.length === 2) return;
        b.classList.add("is-open"); open.push(b);
        if (open.length < 2) return;
        moves += 1; el.querySelector("[data-mv]").textContent = bn(moves);
        const [x, y] = open; const ok = cards[x.dataset.i].k === cards[y.dataset.i].k; tone(ok);
        if (ok) { x.classList.add("is-done"); y.classList.add("is-done"); x.disabled = y.disabled = true; open = []; found += 1; el.querySelector("[data-fd]").textContent = bn(found);
          if (found === pairs.length) { const b0 = store.get(best, 0); if (!b0 || moves < b0) store.set(best, moves); const w = el.querySelector(".jb-why"); w.hidden = false; w.innerHTML = `🎉 সব জোড়া মিলেছে ${bn(moves)} চালে! ${b0 && moves < b0 ? "নতুন রেকর্ড!" : b0 ? `তোমার সেরা ${bn(b0)} চাল।` : ""} <button type="button" class="jr-pill" data-go>আবার খেলি</button>`; w.querySelector("[data-go]").onclick = start; } }
        else setTimeout(() => { x.classList.remove("is-open"); y.classList.remove("is-open"); open = []; }, 900);
      }));
    };
    start();
  }

  /* ---------- খেলার মাঠ: ট্যাবে খেলা বাছাই ---------- */
  function arena(el, games) { // games: [{name, icon, desc, run(box)}]
    el.innerHTML = `<div class="jr-levels jbg-tabs" role="group" aria-label="খেলা বাছাই">${games.map((g, i) => `<button type="button" data-g="${i}" aria-pressed="${i === 0}">${g.icon} ${g.name}</button>`).join("")}</div><p class="jb-note" data-gd></p><div class="jbg-box" data-gb></div>`;
    const pick = (i) => {
      el.querySelectorAll("[data-g]").forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.g) === i)));
      el.querySelector("[data-gd]").textContent = games[i].desc;
      const box = el.querySelector("[data-gb]"); const fresh = box.cloneNode(false); box.replaceWith(fresh); games[i].run(fresh);
    };
    el.querySelectorAll("[data-g]").forEach((b) => (b.onclick = () => pick(Number(b.dataset.g))));
    pick(0);
  }

  window.JBX = { story, timed, tiles, memory, arena, bn, shuffle };
})();

/* খুদে পাঠশালা · আমার বই — পূর্ণাঙ্গ অধ্যায়ের সাধারণ অংশ: বহুনির্বাচনি প্রশ্ন, চূড়ান্ত যাচাই, "আমি পারি", অনুশীলনী পাতা, উত্তর লিখে যাচাই। */
(() => {
  const BN = "০১২৩৪৫৬৭৮৯";
  const bn = (n) => String(n).replace(/\d/g, (d) => BN[d]);
  const toEn = (s) => String(s).replace(/[০-৯]/g, (d) => BN.indexOf(d));
  const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const commaBD = (n) => { const neg = n < 0; const s = String(Math.abs(n)); let out; if (s.length <= 3) out = s; else { const last = s.slice(-3); let r = s.slice(0, -3); const g = []; while (r.length > 2) { g.unshift(r.slice(-2)); r = r.slice(0, -2); } if (r) g.unshift(r); out = g.join(",") + "," + last; } return (neg ? "−" : "") + bn(out); };

  /* প্রথম বিকল্পটি সবসময় সঠিক; দেখানোর সময় এলোমেলো হয় */
  const mcq = (esc, q, opts, name, why, cls = "") => {
    const order = shuffle(opts.map((o, i) => [o, i === 0]));
    return `<div class="jb-mcq" data-mcq="${name}"><p class="jb-q">${esc(q)}</p><div class="jb-opts">`
      + order.map(([o, ok]) => `<button type="button" class="jb-opt ${cls}" data-ok="${ok}">${esc(o)}</button>`).join("")
      + `</div>${why ? `<p class="jb-why" hidden>💡 ${esc(why)}</p>` : ""}</div>`;
  };

  /* পাতার সব MCQ আর 🔊 বোতাম; আগে-যাচাই (w*) প্রশ্নে ফল দেখায় */
  function wire(root, ctx, o = {}) {
    const { tone, say } = ctx; const lang = o.lang || "en-GB";
    root.addEventListener("click", (e) => {
      const s = e.target.closest("[data-say]");
      if (s) { say(s.dataset.say, s.dataset.lang || lang); s.classList.add("is-on"); setTimeout(() => s.classList.remove("is-on"), 900); }
      const b = e.target.closest(".jb-mcq .jb-opt"); const box = b?.closest(".jb-mcq");
      if (!box || box.closest("[data-final]") || box.dataset.done) return;
      const ok = b.dataset.ok === "true"; tone(ok); b.classList.add(ok ? "is-right" : "is-wrong");
      const warm = box.dataset.mcq.startsWith("w");
      if (ok || warm) { box.dataset.done = "1"; box.dataset.right = ok ? "1" : "0"; const w = box.querySelector(".jb-why"); if (w) w.hidden = false; if (!ok) box.querySelector('[data-ok="true"]').classList.add("is-right"); }
      else setTimeout(() => b.classList.remove("is-wrong"), 700);
      if (warm && o.warmOut) {
        const all = [...root.querySelectorAll('[data-mcq^="w"]')];
        if (all.every((x) => x.dataset.done)) {
          const r = all.filter((x) => x.dataset.right === "1").length, out = root.querySelector(o.warmOut);
          if (out) { out.hidden = false; out.textContent = r === all.length ? o.warmAll : `${bn(r)} / ${bn(all.length)} ঠিক। ${o.warmSome}`; }
        }
      }
    });
  }

  /* চূড়ান্ত যাচাই: [স্তর, প্রশ্ন, বিকল্প (প্রথমটি সঠিক), ব্যাখ্যা] */
  function finalTest(el, ctx, FINAL, need, cls = "") {
    const { esc, tone, award, lessonId } = ctx;
    let fi = 0, fr = 0;
    const show = () => {
      if (fi >= FINAL.length) {
        const sticker = award(lessonId, fr, FINAL.length, need);
        el.innerHTML = `<div class="jb-win"><p class="jb-stars">${"★".repeat(fr >= FINAL.length - 1 ? 3 : fr >= need ? 2 : 1)}</p><p><b>${bn(fr)} / ${bn(FINAL.length)}</b> সঠিক!</p>`
          + (sticker ? `<p>নতুন স্টিকার: <span class="jb-sticker">${sticker}</span> — স্টিকার খাতায় জমা হলো।</p>` : fr < need ? `<p>${bn(need)}টি ঠিক হলে স্টিকার। ব্যাখ্যাগুলো আবার পড়ে চেষ্টা করো!</p>` : "")
          + '<button type="button" class="jr-pill" data-again>আবার দিই</button></div>';
        el.querySelector("[data-again]").onclick = () => { fi = 0; fr = 0; show(); };
        return;
      }
      const [lvl, q, opts, why] = FINAL[fi];
      el.innerHTML = `<p class="jb-qn"><span class="jb-lvl jb-lvl-${lvl === "সহজ" ? 1 : lvl === "মাঝারি" ? 2 : 3}">${lvl}</span> প্রশ্ন ${bn(fi + 1)} / ${bn(FINAL.length)}</p>` + mcq(esc, q, opts, "f" + fi, why, cls);
      el.querySelectorAll(".jb-opt").forEach((b) => b.addEventListener("click", () => {
        if (el.dataset.lock) return; el.dataset.lock = "1";
        const ok = b.dataset.ok === "true"; tone(ok); if (ok) fr += 1;
        b.classList.add(ok ? "is-right" : "is-wrong"); if (!ok) el.querySelector('[data-ok="true"]').classList.add("is-right");
        const w = el.querySelector(".jb-why"); w.hidden = false;
        w.insertAdjacentHTML("afterend", '<p><button type="button" class="jr-pill" data-nextq>পরের প্রশ্ন →</button></p>');
        el.querySelector("[data-nextq]").onclick = () => { delete el.dataset.lock; fi += 1; show(); };
      }));
    };
    show();
  }

  /* "আমি পারি" টিক, ব্রাউজারে মনে থাকে */
  function can(root, ctx) {
    const { store, lessonId } = ctx; const key = "can:" + lessonId, st = store.get(key, []);
    root.querySelectorAll("[data-can-i]").forEach((c) => {
      c.checked = st.includes(Number(c.dataset.canI));
      c.addEventListener("change", () => store.set(key, [...root.querySelectorAll("[data-can-i]")].filter((x) => x.checked).map((x) => Number(x.dataset.canI))));
    });
  }

  /* উত্তর লিখে যাচাই: gen() -> {q (html), a (সংখ্যা বা লেখা), steps (html, ভুল হলে দেখায়), unit} */
  function answerBox(el, ctx, gen, o = {}) {
    const { tone } = ctx; let score = 0, n = 0;
    const norm = (s) => toEn(String(s)).replace(/[,\s]/g, "").toLowerCase();
    const draw = () => {
      const p = gen();
      el.innerHTML = `<div class="jb-qa"><div class="jb-qa-q">${p.q}</div><p class="jb-qa-in"><label><span class="sr-only">উত্তর</span><input inputmode="${o.text ? "text" : "numeric"}" autocomplete="off" placeholder="${o.ph || "উত্তর লেখো"}" data-ans></label>${p.unit ? ` <span>${p.unit}</span>` : ""} <button type="button" class="jr-pill" data-chk>যাচাই করি</button></p><div class="jb-why" hidden></div><p class="jb-small">স্কোর: ${bn(score)} / ${bn(n)}</p></div>`;
      const inp = el.querySelector("[data-ans]"); const w = el.querySelector(".jb-why");
      const check = () => {
        if (!inp.value.trim() || el.dataset.lock) return; el.dataset.lock = "1";
        const ok = norm(inp.value) === norm(p.a); tone(ok); n += 1; if (ok) score += 1;
        inp.classList.add(ok ? "is-right" : "is-wrong"); inp.readOnly = true; w.hidden = false;
        w.innerHTML = (ok ? "✓ ঠিক! " : `উত্তর হবে <b>${typeof p.a === "number" ? commaBD(p.a) : p.a}</b>। `) + (p.steps && (!ok || o.alwaysSteps) ? `<div class="jb-steps">${p.steps}</div>` : "") + '<p><button type="button" class="jr-pill" data-nx>পরেরটি →</button></p>';
        w.querySelector("[data-nx]").onclick = () => { delete el.dataset.lock; draw(); el.querySelector("[data-ans]")?.focus(); };
      };
      el.querySelector("[data-chk]").onclick = check;
      inp.addEventListener("keydown", (e) => { if (e.key === "Enter") check(); });
    };
    draw();
  }

  /* খাতার অনুশীলনী: স্তর বেছে ১০টি নতুন প্রশ্ন, উত্তর লুকানো, প্রিন্ট করা যায়। gen(level) -> {q (html), a (html)} */
  function sheet(el, ctx, gen, o = {}) {
    const levels = o.levels || [["সহজ", 1], ["মাঝারি", 2], ["চ্যালেঞ্জ", 3]];
    let lv = levels[0][1];
    const draw = () => {
      const want = o.count || 10, items = [], seen = new Set();
      for (let t = 0; items.length < want && t < want * 8; t++) { const it = gen(lv); if (!seen.has(it.q)) { seen.add(it.q); items.push(it); } }
      el.innerHTML = `<div class="jr-levels jb-sheet-lv" role="group" aria-label="স্তর">${levels.map(([t, v]) => `<button type="button" data-lv="${v}" aria-pressed="${v === lv}">${t}</button>`).join("")}</div>`
        + `<ol class="jb-sheet ${o.en ? "is-en" : ""}">${items.map((it) => `<li><span class="jb-sheet-q">${it.q}</span><span class="jb-sheet-a" hidden>${it.a}</span></li>`).join("")}</ol>`
        + `<p class="jb-sheet-bar"><button type="button" class="jr-pill" data-show>উত্তর দেখাও</button> <button type="button" class="jr-pill" data-new>নতুন প্রশ্ন</button> <button type="button" class="jr-pill" data-print>🖨 প্রিন্ট করি</button></p>`;
      el.querySelector("[data-show]").onclick = (e) => { const hid = el.querySelector(".jb-sheet-a").hidden; el.querySelectorAll(".jb-sheet-a").forEach((a) => (a.hidden = !hid)); e.target.textContent = hid ? "উত্তর লুকাও" : "উত্তর দেখাও"; };
      el.querySelector("[data-new]").onclick = draw;
      el.querySelector("[data-print]").onclick = () => { document.body.classList.add("jb-printing"); el.classList.add("jb-print-me"); window.print(); setTimeout(() => { document.body.classList.remove("jb-printing"); el.classList.remove("jb-print-me"); }, 500); };
      el.querySelectorAll("[data-lv]").forEach((b) => (b.onclick = () => { lv = Number(b.dataset.lv); draw(); }));
    };
    draw();
  }

  window.JBC = { bn, toEn, shuffle, rnd, commaBD, mcq, wire, finalTest, can, answerBox, sheet };
})();

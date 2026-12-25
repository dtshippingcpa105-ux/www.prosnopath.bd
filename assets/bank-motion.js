// ব্যাংক জব পাতা: ভল্ট খুলে কয়েন ছয় স্তূপে জমার অ্যানিমেশন, আর নেগেটিভ মার্কিংয়ের পাসবই হিসাব।
(function () {
  "use strict";
  const BN = "০১২৩৪৫৬৭৮৯";
  const bn = (v) => String(v).replace(/\d/g, (d) => BN[d]);
  const still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- ভল্ট ও কয়েন (১০ সেকেন্ডের চক্র) ----------
  const svg = document.querySelector(".bk-scene svg");
  if (svg) {
    const door = svg.querySelector(".bk-door"), wheel = svg.querySelector(".bk-wheel");
    const glow = svg.querySelector(".bk-glow"), total = svg.querySelector(".bk-total");
    const coins = Array.from(svg.querySelectorAll(".bk-coin"));
    if (still || !door.animate) {
      door.style.display = "none"; // স্থির দৃশ্য: ভল্ট খোলা, কয়েন জমা
    } else {
      const T = { duration: 10000, iterations: Infinity, easing: "linear" };
      wheel.animate([
        { transform: "rotate(0deg)", offset: 0 },
        { transform: "rotate(540deg)", offset: 0.15, easing: "ease-out" },
        { transform: "rotate(540deg)", offset: 0.95 },
        { transform: "rotate(0deg)", offset: 1 }
      ], T);
      door.animate([
        { transform: "scaleX(1)", offset: 0 },
        { transform: "scaleX(1)", offset: 0.16, easing: "cubic-bezier(.5,0,.3,1)" },
        { transform: "scaleX(.12) skewY(-6deg)", offset: 0.3 },
        { transform: "scaleX(.12) skewY(-6deg)", offset: 0.88, easing: "ease-in-out" },
        { transform: "scaleX(1)", offset: 0.96 },
        { transform: "scaleX(1)", offset: 1 }
      ], T);
      glow.animate([
        { opacity: 0, offset: 0 }, { opacity: 0, offset: 0.2 }, { opacity: 1, offset: 0.32 },
        { opacity: 1, offset: 0.86 }, { opacity: 0, offset: 0.94 }, { opacity: 0, offset: 1 }
      ], T);
      coins.forEach((c, i) => {
        const x = +c.getAttribute("x"), y = +c.getAttribute("y");
        const from = "translate(" + (122 - x) + "px," + (175 - y) + "px) scale(.35)";
        const t = 0.32 + i * 0.022;
        c.animate([
          { opacity: 0, transform: from, offset: 0 },
          { opacity: 0, transform: from, offset: t, easing: "cubic-bezier(.3,.7,.4,1)" },
          { opacity: 1, transform: "translate(0px,-16px) scale(1)", offset: t + 0.04, easing: "ease-in" },
          { opacity: 1, transform: "translate(0px,0px) scale(1)", offset: t + 0.055 },
          { opacity: 1, transform: "translate(0px,0px) scale(1)", offset: 0.9 },
          { opacity: 0, transform: "translate(0px,0px) scale(1)", offset: 0.95 },
          { opacity: 0, transform: from, offset: 1 }
        ], T);
      });
      total.animate([
        { opacity: 0, transform: "scale(.6)", offset: 0 },
        { opacity: 0, transform: "scale(.6)", offset: 0.78, easing: "cubic-bezier(.3,1.6,.5,1)" },
        { opacity: 1, transform: "scale(1)", offset: 0.84 },
        { opacity: 1, transform: "scale(1)", offset: 0.92 },
        { opacity: 0, transform: "scale(1)", offset: 0.96 },
        { opacity: 0, transform: "scale(.6)", offset: 1 }
      ], T);
    }
  }

  // ---------- নেগেটিভ মার্কিংয়ের পাসবই ----------
  const r = document.querySelector("[data-r]"), w = document.querySelector("[data-w]");
  if (!r || !w) return;
  const out = (k) => document.querySelector('[data-out="' + k + '"]');
  const cr = document.querySelector("[data-cr]"), dr = document.querySelector("[data-dr]");
  const bal = document.querySelector("[data-bal]"), skip = document.querySelector("[data-skip]"), tip = document.querySelector("[data-tip]");
  const fx = (n) => bn(n.toFixed(2));
  let shown = null, raf = 0;
  const roll = (to) => {
    if (still || shown === null) { shown = to; bal.textContent = fx(to); return; }
    const from = shown, start = performance.now();
    cancelAnimationFrame(raf);
    const step = (now) => {
      const k = Math.min(1, (now - start) / 350);
      const v = from + (to - from) * (1 - Math.pow(1 - k, 3));
      bal.textContent = fx(v);
      if (k < 1) raf = requestAnimationFrame(step); else { shown = to; bal.textContent = fx(to); }
    };
    raf = requestAnimationFrame(step);
    bal.classList.remove("is-bump"); void bal.offsetWidth; bal.classList.add("is-bump");
  };
  const update = (moved) => {
    let a = +r.value, b = +w.value;
    if (a + b > 100) { if (moved === r) { b = 100 - a; w.value = b; } else { a = 100 - b; r.value = a; } }
    const lost = b * 0.25, score = a - lost;
    out("r").textContent = bn(a); out("w").textContent = bn(b);
    cr.textContent = fx(a); dr.textContent = fx(lost);
    skip.textContent = "উত্তর দাওনি: " + bn(100 - a - b) + "টি — এগুলোর জন্য কিছু কাটা যায়নি।";
    tip.textContent = b
      ? "ভুলের কারণে কাটা গেছে " + fx(lost) + " নম্বর, অর্থাৎ প্রায় " + bn(Math.round(lost)) + "টি সঠিক উত্তরের সমান। মনে রেখো: চার বিকল্পে পুরো অন্ধ অনুমানে গড় লাভ প্রতি প্রশ্নে মাত্র +০.০৬; কিন্তু দুটি বিকল্প নিশ্চিতভাবে বাদ দিতে পারলে গড় লাভ দাঁড়ায় +০.৩৭৫।"
      : "কোনো ভুল নেই, তাই কিছুই কাটা যায়নি। চার বিকল্পে পুরো অন্ধ অনুমানে গড় লাভ প্রতি প্রশ্নে মাত্র +০.০৬; দুটি বিকল্প বাদ দিতে পারলে +০.৩৭৫।";
    roll(score);
  };
  r.addEventListener("input", () => update(r));
  w.addEventListener("input", () => update(w));
  update(null);
})();

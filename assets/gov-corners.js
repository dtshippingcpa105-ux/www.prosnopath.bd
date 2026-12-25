// ক্যারিয়ার কর্নারের পাঁচ পাতার ছোট টুল: টাইপিং গতি, সংকেত-চাকতি, দিক চেনা, ছেঁড়া-পাতা ক্যালেন্ডার।
(function () {
  "use strict";
  const BN = "০১২৩৪৫৬৭৮৯";
  const bn = n => String(n).replace(/\d/g, d => BN[d]);
  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  // ১. টাইপিং গতি যাচাই (১১–২০তম গ্রেড)
  const ty = $("[data-typing]");
  if (ty) {
    const SAMPLES = {
      en: [
        "The office will remain closed on Friday and Saturday. All section officers are requested to send their monthly reports to the record room before noon on Thursday. Files that need the signature of the director must be placed in the red folder. Please check every page carefully, number the pages in order and keep a photocopy for the office record.",
        "A data entry operator must type quickly but must never sacrifice accuracy. Before saving a file, check the names, dates and figures once again. Keep a backup of important documents on a separate drive and update it every evening. If you find a mistake in an old record, inform your supervisor instead of changing it on your own.",
        "Applications for the post of office assistant cum computer typist will be received online until the last date mentioned in the circular. Candidates must upload a recent photograph and a scanned signature in the required size. Incomplete applications will not be accepted. Admit cards can be downloaded from the website after the application period ends."
      ],
      bn: [
        "অফিস সহকারী কাম কম্পিউটার মুদ্রাক্ষরিক পদের প্রার্থীদের ব্যবহারিক পরীক্ষা আগামী সপ্তাহে অনুষ্ঠিত হবে। পরীক্ষার্থীদের নির্ধারিত সময়ের আধা ঘণ্টা আগে পরীক্ষাকেন্দ্রে উপস্থিত থাকতে হবে। প্রবেশপত্র ও জাতীয় পরিচয়পত্রের মূলকপি সঙ্গে আনা বাধ্যতামূলক। পরীক্ষাকক্ষে মোবাইল ফোন, ক্যালকুলেটর কিংবা অন্য কোনো ইলেকট্রনিক যন্ত্র সম্পূর্ণ নিষিদ্ধ।",
        "দাপ্তরিক কাজে স্বচ্ছতা ও জবাবদিহি নিশ্চিত করতে প্রতিটি নথি যথাযথভাবে সংরক্ষণ করা প্রয়োজন। আগত চিঠির স্মারক নম্বর, তারিখ ও বিষয় রেজিস্টারে লিপিবদ্ধ করে সংশ্লিষ্ট কর্মকর্তার কাছে উপস্থাপন করতে হবে। জরুরি ও অতীব জরুরি চিঠি অগ্রাধিকার ভিত্তিতে নিষ্পত্তি করতে হবে। কোনো অস্পষ্টতা থাকলে ঊর্ধ্বতন কর্মকর্তার পরামর্শ নিন।",
        "স্বাধীনতার পর বাংলাদেশ কৃষি, শিক্ষা ও স্বাস্থ্য ক্ষেত্রে উল্লেখযোগ্য অগ্রগতি অর্জন করেছে। গ্রামাঞ্চলে বিদ্যুৎ সংযোগ সম্প্রসারিত হয়েছে এবং ডিজিটাল প্রযুক্তির ব্যবহার দ্রুত বাড়ছে। তবে জলবায়ু পরিবর্তন, নদীভাঙন ও অপরিকল্পিত নগরায়ণ এখনো বড় চ্যালেঞ্জ। টেকসই উন্নয়নের জন্য দক্ষ জনশক্তি ও সুশৃঙ্খল প্রশাসনের বিকল্প নেই।",
        "সংক্ষিপ্ত বক্তব্যে মন্ত্রণালয়ের অতিরিক্ত সচিব বলেন, সরকারি সেবা দ্রুত ও স্বচ্ছভাবে জনগণের দোরগোড়ায় পৌঁছাতে প্রত্যেক কর্মচারীকে আন্তরিক হতে হবে। ই-নথির মাধ্যমে ফাইল নিষ্পত্তির হার উল্লেখযোগ্যভাবে বেড়েছে। ভবিষ্যতে প্রশিক্ষণ কর্মসূচি আরও সম্প্রসারিত হবে, যাতে কম্পিউটার দক্ষতায় কেউ পিছিয়ে না থাকে।"
      ]
    };
    const sampleEl = $(".gr-sample", ty), box = $("textarea", ty);
    const out = { wpm: $("[data-wpm]", ty), acc: $("[data-acc]", ty), time: $("[data-time]", ty) };
    let lang = "en", idx = 0, text = "", t0 = 0, timer = 0, done = false;
    const segs = s => (window.Intl && Intl.Segmenter) ? Array.from(new Intl.Segmenter("bn", { granularity: "grapheme" }).segment(s), x => x.segment) : Array.from(s);
    function paint() {
      const a = segs(text), b = segs(box.value);
      sampleEl.innerHTML = "";
      a.forEach((ch, i) => {
        const sp = document.createElement("span");
        sp.textContent = ch;
        if (i < b.length) sp.className = b[i] === ch ? "ok" : "bad";
        else if (i === b.length) sp.className = "cur";
        sampleEl.appendChild(sp);
      });
    }
    function stats() {
      const a = segs(text), b = segs(box.value);
      const secs = t0 ? (Date.now() - t0) / 1000 : 0;
      let ok = 0; b.forEach((ch, i) => { if (ch === a[i]) ok++; });
      const wpm = secs > 1 ? Math.round((ok / 5) / (secs / 60)) : 0;
      const acc = b.length ? Math.round(ok / b.length * 100) : 100;
      out.wpm.textContent = bn(wpm); out.acc.textContent = bn(acc) + "%"; out.time.textContent = bn(Math.floor(secs)) + " সে.";
      if (!done && b.length >= a.length) { done = true; clearInterval(timer); box.setAttribute("readonly", ""); $("[data-typing-msg]", ty).textContent = "শেষ! প্রতি মিনিটে " + bn(wpm) + " শব্দ, নির্ভুলতা " + bn(acc) + "%। আবার চেষ্টা করতে ‘নতুন লেখা’ চাপো।"; }
    }
    function load() {
      text = SAMPLES[lang][idx % SAMPLES[lang].length];
      box.value = ""; box.removeAttribute("readonly"); t0 = 0; done = false; clearInterval(timer);
      box.setAttribute("lang", lang === "bn" ? "bn" : "en");
      $("[data-typing-msg]", ty).textContent = "নিচের ঘরে লেখা শুরু করলেই সময় গোনা শুরু হবে।";
      paint(); stats();
    }
    box.addEventListener("input", () => {
      if (!t0) { t0 = Date.now(); timer = setInterval(stats, 500); }
      paint(); stats();
    });
    box.addEventListener("paste", e => e.preventDefault());
    $$("[data-lang]", ty).forEach(b => b.addEventListener("click", () => {
      lang = b.dataset.lang; idx = 0;
      $$("[data-lang]", ty).forEach(x => x.setAttribute("aria-pressed", x === b ? "true" : "false"));
      load(); box.focus();
    }));
    $("[data-next]", ty).addEventListener("click", () => { idx++; load(); box.focus(); });
    load();
  }

  // ২. সংকেত-চাকতি (এনএসআই)
  const cw = $("[data-cipher]");
  if (cw) {
    const A = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const word = $("input[type=text]", cw), shift = $("input[type=range]", cw), sOut = $("[data-shift]", cw), res = $(".ns-out", cw), strip = $(".ns-strip", cw);
    const enc = (w, k) => w.toUpperCase().replace(/[A-Z]/g, c => A[(A.indexOf(c) + k + 26) % 26]);
    function run() {
      const k = +shift.value;
      sOut.textContent = bn(k);
      res.textContent = enc(word.value.replace(/[^A-Za-z ]/g, ""), k) || "—";
      strip.innerHTML = A.split("").map(c => "<span>" + c + "<b>" + enc(c, k) + "</b></span>").join("");
    }
    word.addEventListener("input", run); shift.addEventListener("input", run); run();
    const WORDS = ["FILE", "CODE", "MAP", "RIVER", "TRAIN", "PAPER", "LIGHT", "WATER", "HOUSE", "BOARD"];
    const q = $(".ns-quiz", cw); let cur = null;
    function newQ() {
      const w = WORDS[Math.floor(Math.random() * WORDS.length)], k = 1 + Math.floor(Math.random() * 3);
      cur = { w, k };
      $("[data-q]", q).textContent = "প্রতিটি অক্ষর " + bn(k) + " ঘর সামনে সরিয়ে লেখা হয়েছে: " + enc(w, k) + "। মূল শব্দটি কী?";
      $("[data-a]", q).textContent = "";
    }
    $("[data-reveal]", q).addEventListener("click", () => { $("[data-a]", q).textContent = "উত্তর: " + cur.w + " (প্রতিটি অক্ষর " + bn(cur.k) + " ঘর পেছনে নিলেই পাওয়া যায়)"; });
    $("[data-newq]", q).addEventListener("click", newQ);
    newQ();
  }
  const scr = $(".ns-word");
  if (scr && !reduce) {
    const target = scr.textContent, pool = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789";
    let f = 0;
    setInterval(() => {
      f = (f + 1) % 60;
      const n = Math.min(target.length, Math.max(0, f - 12));
      scr.textContent = target.split("").map((c, i) => (i < n || c === " ") ? c : pool[Math.floor(Math.random() * pool.length)]).join("");
    }, 90);
  }

  // ৩. দিক চেনো (ডিজিএফআই)
  const cp = $("[data-compass]");
  if (cp) {
    const D = [
      ["উত্তর", "উত্তর"], ["ঈশান", "উত্তর-পূর্ব"], ["পূর্ব", "পূর্ব"], ["অগ্নি", "দক্ষিণ-পূর্ব"],
      ["দক্ষিণ", "দক্ষিণ"], ["নৈঋত", "দক্ষিণ-পশ্চিম"], ["পশ্চিম", "পশ্চিম"], ["বায়ু", "উত্তর-পশ্চিম"]
    ];
    const ring = $(".dg-compass", cp), ask = $(".dg-ask", cp), msg = $(".dg-msg", cp);
    D.forEach(([, label], i) => {
      const a = (i * 45 - 90) * Math.PI / 180, r = 41;
      const b = document.createElement("button");
      b.type = "button"; b.textContent = label; b.dataset.i = i;
      b.style.left = (50 + r * Math.cos(a)) + "%"; b.style.top = (50 + r * Math.sin(a)) + "%";
      ring.appendChild(b);
    });
    let want = 0, score = 0, tries = 0;
    function next() {
      let n; do { n = Math.floor(Math.random() * 8); } while (n === want && tries);
      want = n;
      ask.textContent = (n % 2 ? "‘" + D[n][0] + "’ কোণ কোনটি?" : "এই দিকটি দেখাও: " + D[n][0]);
      $$("button", ring).forEach(b => b.classList.remove("is-right", "is-wrong"));
    }
    ring.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      tries++;
      if (+b.dataset.i === want) {
        score++; b.classList.add("is-right");
        msg.textContent = "ঠিক! " + D[want][0] + " = " + D[want][1] + "। মোট ঠিক " + bn(score) + "/" + bn(tries);
        setTimeout(next, 900);
      } else {
        b.classList.add("is-wrong");
        msg.textContent = "এটি " + D[+b.dataset.i][1] + " (" + D[+b.dataset.i][0] + ")। আবার চেষ্টা করো।";
      }
    });
    next();
  }

  // ৪. ছেঁড়া-পাতা ক্যালেন্ডার (সাম্প্রতিক)
  const cal = $("[data-calendar]");
  if (cal && !reduce) {
    const num = $("[data-day]", cal), page = $(".ca-flip", cal);
    let d = 1;
    setInterval(() => {
      page.classList.add("is-off");
      setTimeout(() => { d = d % 31 + 1; num.textContent = bn(d); page.classList.remove("is-off"); }, 950);
    }, 2600);
  }
  const counts = $("[data-ca-counts]");
  if (counts && window.CA_LIST) {
    const names = { bd: "বাংলাদেশ", world: "আন্তর্জাতিক", sport: "খেলাধুলা", prize: "পুরস্কার ও সম্মাননা" };
    const c = {}; window.CA_LIST.forEach(r => { c[r[0]] = (c[r[0]] || 0) + 1; });
    counts.innerHTML = Object.keys(names).map(k => "<li><b>" + bn(c[k] || 0) + "</b>" + names[k] + "</li>").join("")
      + "<li><b>" + bn(window.CA_LIST.length) + "</b>মোট প্রশ্ন</li>";
  }
})();

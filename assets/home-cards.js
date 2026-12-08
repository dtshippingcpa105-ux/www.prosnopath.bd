// হোমপেজ: আজকের দোয়া (দোয়ার পাতার ১০টি দোয়া থেকে প্রতিদিন একটি) ও খুদে পাঠশালার আপেল গোনার ছোট খেলা।
(() => {
  // ── আজকের দোয়া ──
  const box = document.querySelector("[data-home-dua]");
  if (box) {
    const DUAS = [["dua-start", "পড়া শুরুর আগে", "رَبِّ زِدْنِي عِلْمًا", "রাব্বি যিদনী ইলমা", "হে আমার রব, আমার জ্ঞান বাড়িয়ে দিন।", "সূরা ত্বহা, আয়াত ১১৪"], ["dua-fajr", "ফজরের পর", "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا", "আল্লাহুম্মা ইন্নী আসআলুকা ইলমান নাফিআ, ওয়া রিযকান তাইয়িবা, ওয়া আমালান মুতাকাব্বালা", "হে আল্লাহ, আমি আপনার কাছে উপকারী জ্ঞান, পবিত্র রিজিক ও কবুলযোগ্য আমল চাই।", "সুনানে ইবনে মাজাহ, হাদিস ৯২৫"], ["dua-lazy", "অলসতা লাগলে", "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ", "আল্লাহুম্মা ইন্নী আঊযু বিকা মিনাল হাম্মি ওয়াল হাযানি, ওয়াল আজযি ওয়াল কাসাল", "হে আল্লাহ, আমি আপনার কাছে আশ্রয় চাই দুশ্চিন্তা ও দুঃখ থেকে, অক্ষমতা ও অলসতা থেকে।", "সহিহ বুখারি, হাদিস ৬৩৬৯"], ["dua-hard", "কঠিন পড়া দেখলে", "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ", "লা হাওলা ওয়ালা কুওয়াতা ইল্লা বিল্লাহ", "আল্লাহর সাহায্য ছাড়া কোনো শক্তি নেই, কোনো ক্ষমতা নেই।", "সহিহ বুখারি, হাদিস ৬৩৮৪"], ["dua-forget", "ভুলে গেলে", "وَاذْكُرْ رَبَّكَ إِذَا نَسِيتَ", "ওয়াযকুর রাব্বাকা ইযা নাসীত", "আর যখন ভুলে যাও, তখন তোমার রবকে স্মরণ করো।", "সূরা আল-কাহফ, আয়াত ২৪"], ["dua-exam", "পরীক্ষার আগে", "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ", "হাসবুনাল্লাহু ওয়া নি‘মাল ওয়াকীল", "আল্লাহই আমাদের জন্য যথেষ্ট, আর তিনিই উত্তম কর্মবিধায়ক।", "সূরা আলে ইমরান, আয়াত ১৭৩; সহিহ বুখারি, হাদিস ৪৫৬৩"], ["dua-speak", "কথা বলার আগে", "رَبِّ اشْرَحْ لِي صَدْرِي، وَيَسِّرْ لِي أَمْرِي، وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي، يَفْقَهُوا قَوْلِي", "রাব্বিশরাহলী সাদরী, ওয়া ইয়াসসিরলী আমরী, ওয়াহলুল উকদাতাম মিল লিসানী, ইয়াফকাহু কাওলী", "হে আমার রব, আমার বুক প্রশস্ত করে দিন, আমার কাজ সহজ করে দিন, আমার জিহ্বার জড়তা দূর করে দিন, যেন তারা আমার কথা বুঝতে পারে।", "সূরা ত্বহা, আয়াত ২৫–২৮"], ["dua-answer", "উত্তর লেখার সময়", "اللَّهُمَّ اهْدِنِي وَسَدِّدْنِي", "আল্লাহুম্মাহদিনী ওয়া সাদ্দিদনী", "হে আল্লাহ, আমাকে সঠিক পথ দেখান এবং আমাকে সঠিক রাখুন।", "সহিহ মুসলিম, হাদিস ২৭২৫"], ["dua-hope", "হতাশ লাগলে", "اللَّهُمَّ رَحْمَتَكَ أَرْجُو فَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ، وَأَصْلِحْ لِي شَأْنِي كُلَّهُ، لَا إِلَهَ إِلَّا أَنْتَ", "আল্লাহুম্মা রাহমাতাকা আরজূ, ফালা তাকিলনী ইলা নাফসী তারফাতা আইন, ওয়া আসলিহ লী শা’নী কুল্লাহ, লা ইলাহা ইল্লা আনতা", "হে আল্লাহ, আমি আপনার রহমতই আশা করি; এক পলকের জন্যও আমাকে আমার নিজের ওপর ছেড়ে দেবেন না, আমার সব কাজ ঠিক করে দিন। আপনি ছাড়া কোনো ইলাহ নেই।", "সুনানে আবু দাউদ, হাদিস ৫০৯০ (হাসান)"], ["dua-result", "ফলাফলের পর", "قَدَرُ اللَّهِ وَمَا شَاءَ فَعَلَ", "কাদারুল্লাহি ওয়া মা শা-আ ফাআল", "আল্লাহ যা নির্ধারণ করেছেন তা-ই হয়েছে; তিনি যা চান, তা-ই করেন।", "সহিহ মুসলিম, হাদিস ২৬৬৪"]];
    const dayIndex = Math.floor((Date.now() + 6 * 3600000) / 86400000) % DUAS.length;
    let i = dayIndex;
    const $ = (k) => box.querySelector("[data-dua-" + k + "]");
    const status = $("status");
    const show = (n, animate) => {
      const [, when, ar, tr, mean, ref] = DUAS[n];
      const apply = () => {
        $("when").textContent = when; $("ar").textContent = ar; $("tr").textContent = tr;
        $("mean").textContent = mean; $("ref").textContent = ref;
        box.classList.toggle("is-long", ar.length > 70);
      };
      if (!animate || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();
      box.classList.add("is-changing");
      setTimeout(() => { apply(); box.classList.remove("is-changing"); }, 220);
    };
    show(i, false);
    $("next").addEventListener("click", () => { i = (i + 1) % DUAS.length; status.textContent = ""; show(i, true); });
    $("copy").addEventListener("click", async () => {
      const [, when, ar, tr, mean, ref] = DUAS[i];
      const text = ar + "\n" + tr + "\nঅর্থ: " + mean + "\n(" + ref + ")\n\n" + when + "-এর দোয়া · prosnopath.com/duas.html";
      try { await navigator.clipboard.writeText(text); status.textContent = "কপি হয়েছে"; }
      catch { status.textContent = "কপি করা যায়নি; দোয়ার পাতা থেকে কপি করুন"; }
      setTimeout(() => { status.textContent = ""; }, 2500);
    });
  }

  // ── আপেল গোনার খেলা ──
  const game = document.querySelector("[data-kids-game]");
  if (!game) return;
  const digits = "০১২৩৪৫৬৭৮৯";
  const bn = (n) => String(n).replace(/\d/g, (x) => digits[x]);
  const sumEl = game.querySelector("[data-kids-sum]");
  const ansEl = game.querySelector("[data-kids-answers]");
  const msgEl = game.querySelector("[data-kids-msg]");
  const apple = '<svg class="kid-apple" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 9c-3-3-10-2-10 6 0 7 5 13 8 13 1 0 1.4-.6 2-.6s1 .6 2 .6c3 0 8-6 8-13 0-8-7-9-10-6Z" fill="#e53935"/><path d="M11 13c-1 2-1 4 0 6" stroke="#fff" stroke-opacity=".55" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M16 9c0-3 1-5 3-6" stroke="#6d4c2f" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M17 6c3-2 6-1 7 1-3 2-5 1-7-1Z" fill="#43a047"/></svg>';
  let score = 0, answer = 0, locked = false;
  const round = () => {
    locked = false;
    const a = 1 + Math.floor(Math.random() * 4), b = 1 + Math.floor(Math.random() * 4);
    answer = a + b;
    const group = (n) => '<span class="kid-group">' + apple.repeat(n) + "</span>";
    sumEl.innerHTML = group(a) + '<b class="kid-op">+</b>' + group(b) + '<b class="kid-op">=</b><b class="kid-op kid-q">?</b>';
    sumEl.setAttribute("aria-label", bn(a) + "টি আপেল যোগ " + bn(b) + "টি আপেল সমান কত?");
    const opts = new Set([answer]);
    while (opts.size < 3) { const d = answer + (Math.random() < .5 ? -1 : 1) * (1 + Math.floor(Math.random() * 2)); if (d > 0) opts.add(d); }
    ansEl.innerHTML = [...opts].sort(() => Math.random() - .5).map((n) => '<button type="button" data-n="' + n + '">' + bn(n) + "</button>").join("");
    msgEl.textContent = score ? "ঠিক উত্তর: " + bn(score) + "টি" : "";
    game.classList.remove("is-right");
  };
  ansEl.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn || locked) return;
    if (Number(btn.dataset.n) === answer) {
      locked = true; score++;
      btn.classList.add("is-right"); game.classList.add("is-right");
      sumEl.querySelector(".kid-q").textContent = bn(answer);
      msgEl.innerHTML = 'শাবাশ! <a href="junior-math.html">আরও খেলতে চাও?</a>';
      setTimeout(round, 2600);
    } else {
      btn.classList.add("is-wrong"); btn.disabled = true;
      msgEl.textContent = "আরেকবার গুনে দেখো!";
    }
  });
  round();
})();

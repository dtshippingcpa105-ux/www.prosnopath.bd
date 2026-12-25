// ৬ষ্ঠ, ৭ম ও ৮ম শ্রেণি: অধ্যায়ভিত্তিক বাড়তি MCQ (প্রশ্নপাঠের নিজস্ব প্রশ্ন, বিকল্প ও ব্যাখ্যা)।
// প্রতিটি আইটেম: [প্রশ্ন, [বিকল্প ৪টি], সঠিক বিকল্পের সূচক, ব্যাখ্যা]। একই প্রশ্ন আগে থাকলে বাদ যায়;
// সঠিক উত্তরের অবস্থান প্রশ্নভেদে ঘুরিয়ে দেওয়া হয়।
(function () {
  if (typeof STUDY_CHAPTERS === "undefined") return;
  const norm = (t) => String(t).replace(/[\s?？।,]/g, "");
  const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.codePointAt(0)) >>> 0, 7);
  const fixedLast = /সবগুলো|সব কটি|কোনোটিই|উভয়|i, ii ও iii|All of|None of/;
  const add = (id, items) => {
    const chapter = STUDY_CHAPTERS.find((c) => c.id === id);
    if (!chapter) { if (typeof console !== "undefined") console.warn("class68-more-mcq: অধ্যায় পাওয়া যায়নি", id); return; }
    chapter.mcq = chapter.mcq || [];
    const seen = new Set(chapter.mcq.map((m) => norm(m.q)));
    for (const [q, options, answer, explain] of items) {
      if (seen.has(norm(q))) continue;
      seen.add(norm(q));
      let opts = options.slice(), ans = answer;
      if (!opts.some((o) => fixedLast.test(o))) {
        const shift = hash(q) % 4;
        opts = opts.map((_, i) => options[(i + shift) % 4]);
        ans = (answer - shift + 4) % 4;
      }
      chapter.mcq.push({ q, options: opts, answer: ans, explain: explain || "" });
    }
  };

  /* ===================== ৬ষ্ঠ শ্রেণি · বিজ্ঞান ===================== */
  add("c6-science-1", [
    ["সময়ের এসআই একক কোনটি?", ["মিনিট", "ঘণ্টা", "সেকেন্ড", "দিন"], 2, "আন্তর্জাতিক পদ্ধতিতে সময়ের মৌলিক একক সেকেন্ড।"],
    ["তাপমাত্রার এসআই একক কোনটি?", ["সেলসিয়াস", "কেলভিন", "ফারেনহাইট", "জুল"], 1, "তাপমাত্রার এসআই একক কেলভিন; দৈনন্দিন জীবনে সেলসিয়াস বেশি ব্যবহৃত হয়।"],
    ["১ কিলোমিটার সমান কত মিটার?", ["১০", "১০০", "১০০০", "১০,০০০"], 2, "কিলো মানে হাজার; ১ কিমি = ১০০০ মিটার।"],
  ]);
  add("c6-science-2", [
    ["মাছ কীসের সাহায্যে শ্বাস নেয়?", ["ফুসফুস", "ফুলকা", "ত্বক মাত্র", "নাক"], 1, "মাছ পানিতে দ্রবীভূত অক্সিজেন ফুলকার সাহায্যে গ্রহণ করে।"],
    ["নিচের কোনটি স্তন্যপায়ী প্রাণী?", ["কাক", "বাদুড়", "কুমির", "ব্যাঙ"], 1, "বাদুড় উড়তে পারলেও বাচ্চা প্রসব করে দুধ খাওয়ায়, তাই এটি স্তন্যপায়ী।"],
  ]);
  add("c6-science-3", [
    ["কোষপর্দা কেমন পর্দা?", ["সম্পূর্ণ অভেদ্য", "অর্ধভেদ্য বা নির্বাচিত ভেদ্য", "সম্পূর্ণ ভেদ্য", "কঠিন প্রাচীর"], 1, "কোষপর্দা কিছু পদার্থকে যেতে দেয়, কিছুকে দেয় না; তাই একে নির্বাচিত ভেদ্য পর্দা বলে।"],
    ["উদ্ভিদকোষকে নির্দিষ্ট আকৃতি ও দৃঢ়তা দেয় কোনটি?", ["কোষপর্দা", "কোষপ্রাচীর", "নিউক্লিয়াস", "মাইটোকন্ড্রিয়া"], 1, "সেলুলোজের তৈরি শক্ত কোষপ্রাচীর উদ্ভিদকোষকে আকৃতি ও সুরক্ষা দেয়।"],
    ["বহুকোষী জীবের দেহে একই ধরনের কোষ মিলে কী গঠন করে?", ["অঙ্গাণু", "টিস্যু বা কলা", "নিউক্লিয়াস", "প্রোটোপ্লাজম"], 1, "একই উৎপত্তি ও কাজের কোষসমষ্টিকে টিস্যু বা কলা বলে।"],
    ["সবুজ পাতার রং সবুজ হয় কেন?", ["ক্রোমোপ্লাস্টের জন্য", "ক্লোরোপ্লাস্টের ক্লোরোফিলের জন্য", "লিউকোপ্লাস্টের জন্য", "কোষরসের জন্য"], 1, "ক্লোরোপ্লাস্টে থাকা সবুজ রঞ্জক ক্লোরোফিলের কারণে পাতা সবুজ দেখায়।"],
    ["এককোষী জীবের উদাহরণ কোনটি?", ["অ্যামিবা", "আমগাছ", "মানুষ", "ব্যাঙ"], 0, "অ্যামিবার দেহ একটিমাত্র কোষে গঠিত।"],
    ["কোষের সব জৈবিক কাজ নিয়ন্ত্রণ করে এবং বংশগত বৈশিষ্ট্য বহন করে কোনটি?", ["কোষপ্রাচীর", "নিউক্লিয়াস", "কোষগহ্বর", "প্লাস্টিড"], 1, "নিউক্লিয়াসে ক্রোমোজোম থাকে, যা বংশগত বৈশিষ্ট্য বহন করে এবং কোষের কাজ নিয়ন্ত্রণ করে।"],
  ]);
  add("c6-science-4", [
    ["পাতার যে চ্যাপ্টা সবুজ অংশে খাদ্য তৈরি হয় তাকে কী বলে?", ["বৃন্ত", "পত্রফলক", "পত্রমূল", "শিরা"], 1, "পাতার প্রসারিত সবুজ অংশ পত্রফলক; এখানেই বেশিরভাগ সালোকসংশ্লেষণ হয়।"],
    ["আদা উদ্ভিদের কোন অংশ?", ["মূল", "রূপান্তরিত কাণ্ড", "পাতা", "ফল"], 1, "আদা মাটির নিচের রূপান্তরিত কাণ্ড (রাইজোম); এতে পর্ব ও পর্বমধ্য থাকে।"],
    ["পেঁয়াজের খাওয়া অংশটি মূলত কী?", ["মূল", "রসালো শল্কপত্র", "ফল", "ফুল"], 1, "পেঁয়াজের খাওয়া অংশ খাদ্য জমা রাখা রসালো শল্কপত্র।"],
    ["জবা পাতার কিনারা কেমন?", ["মসৃণ", "খাঁজকাটা", "কাঁটাযুক্ত", "গোলাকার"], 1, "জবা পাতার কিনারা করাতের মতো খাঁজকাটা।"],
    ["পাতার শিরাবিন্যাস জালের মতো হলে উদ্ভিদটি সাধারণত কোন ধরনের?", ["একবীজপত্রী", "দ্বিবীজপত্রী", "অপুষ্পক", "নগ্নবীজী"], 1, "দ্বিবীজপত্রী উদ্ভিদের পাতায় সাধারণত জালিকা শিরাবিন্যাস থাকে; একবীজপত্রীতে সমান্তরাল।"],
    ["ধান গাছের পাতায় কোন ধরনের শিরাবিন্যাস দেখা যায়?", ["জালিকা", "সমান্তরাল", "শাখান্বিত জালিকা", "শিরাবিহীন"], 1, "একবীজপত্রী ধানের পাতায় শিরাগুলো পাশাপাশি সমান্তরালে থাকে।"],
  ]);
  add("c6-science-5", [
    ["সালোকসংশ্লেষণ হয় না কখন?", ["দিনের বেলা", "রাতে আলোর অভাবে", "রোদে", "সকালে রোদ উঠলে"], 1, "সালোকসংশ্লেষণে আলো অপরিহার্য, তাই অন্ধকার রাতে এটি হয় না।"],
    ["পাতায় শ্বেতসার আছে কি না পরীক্ষা করতে কোন দ্রবণ ব্যবহার করা হয়?", ["চুনের পানি", "আয়োডিন দ্রবণ", "লবণ পানি", "লেবুর রস"], 1, "শ্বেতসার আয়োডিনের সংস্পর্শে নীল-কালো রং ধারণ করে।"],
    ["পত্ররন্ধ্র সাধারণত পাতার কোন দিকে বেশি থাকে?", ["ওপরের দিকে", "নিচের দিকে", "কিনারায়", "বোঁটায়"], 1, "বেশিরভাগ উদ্ভিদে পাতার নিচের দিকে পত্ররন্ধ্র বেশি থাকে, এতে পানির অপচয় কমে।"],
    ["সালোকসংশ্লেষণ উদ্ভিদের জন্য গুরুত্বপূর্ণ কেন?", ["এতে উদ্ভিদ নিজের খাদ্য তৈরি করে", "এতে উদ্ভিদ পানি হারায়", "এতে উদ্ভিদ ফুল ফোটায় মাত্র", "এতে উদ্ভিদের মূল বড় হয় মাত্র"], 0, "সালোকসংশ্লেষণের মাধ্যমেই সবুজ উদ্ভিদ শর্করা জাতীয় খাদ্য তৈরি করে।"],
    ["প্রাণীরা খাদ্যের জন্য প্রত্যক্ষ বা পরোক্ষভাবে কিসের ওপর নির্ভরশীল?", ["পাথরের ওপর", "সবুজ উদ্ভিদের ওপর", "বাতাসের ওপর মাত্র", "পানির ওপর মাত্র"], 1, "উদ্ভিদ খাদ্য তৈরি করে; তৃণভোজী উদ্ভিদ খায় আর মাংসাশী তৃণভোজীকে খায়, তাই সবাই উদ্ভিদের ওপর নির্ভরশীল।"],
    ["মেঘলা দিনে সালোকসংশ্লেষণের হার কেমন হয়?", ["বাড়ে", "কমে", "অপরিবর্তিত থাকে", "শূন্য হয়ে যায় সবসময়"], 1, "আলো কম থাকায় খাদ্য তৈরির হার কমে যায়।"],
    ["সবুজ উদ্ভিদকে উৎপাদক বলা হয় কেন?", ["এরা খাদ্য তৈরি করে", "এরা অন্য প্রাণী খায়", "এরা মাটি তৈরি করে", "এরা পানি তৈরি করে"], 0, "সূর্যের আলো ব্যবহার করে খাদ্য উৎপাদন করে বলে সবুজ উদ্ভিদ বাস্তুতন্ত্রের উৎপাদক।"],
  ]);

  /* ===================== ৬ষ্ঠ শ্রেণি · গণিত ===================== */
  add("c6-math-1", [
    ["৩৬ এর গুণনীয়ক কয়টি?", ["৬টি", "৮টি", "৯টি", "১২টি"], 2, "৩৬ এর গুণনীয়ক: ১, ২, ৩, ৪, ৬, ৯, ১২, ১৮, ৩৬ — মোট ৯টি।"],
    ["২৪ ও ৩৬ এর ল.সা.গু. কত?", ["১২", "৪৮", "৭২", "৮৬৪"], 2, "২৪ = ২³ × ৩, ৩৬ = ২² × ৩²; ল.সা.গু. = ২³ × ৩² = ৭২।"],
    ["৩/৫ কে দশমিকে প্রকাশ করলে কত?", ["০.৩৫", "০.৫", "০.৬", "০.৬৫"], 2, "৩ ÷ ৫ = ০.৬।"],
    ["২ ৩/৪ কে অপ্রকৃত ভগ্নাংশে লিখলে কোনটি?", ["৯/৪", "১১/৪", "১০/৪", "৫/৪"], 1, "২ × ৪ + ৩ = ১১, তাই ১১/৪।"],
    ["২০ পর্যন্ত মৌলিক সংখ্যা কয়টি?", ["৬টি", "৭টি", "৮টি", "৯টি"], 2, "২, ৩, ৫, ৭, ১১, ১৩, ১৭, ১৯ — মোট ৮টি।"],
  ]);
  add("c6-math-2", [
    ["১২ : ১৮ এর সরল রূপ কোনটি?", ["৪ : ৬", "২ : ৩", "৩ : ২", "৬ : ৯"], 1, "উভয়কে গ.সা.গু. ৬ দিয়ে ভাগ করলে ২ : ৩।"],
    ["৪০ এর ২৫% কত?", ["৮", "১০", "১২", "১৫"], 1, "৪০ × ২৫/১০০ = ১০।"],
    ["৩/৪ কে শতকরায় প্রকাশ করলে কত?", ["৩৪%", "৪৩%", "৭৫%", "৮০%"], 2, "৩/৪ × ১০০% = ৭৫%।"],
    ["১ মিটার ও ২৫ সেন্টিমিটারের অনুপাত কত?", ["১ : ২৫", "৪ : ১", "২৫ : ১", "১ : ৪"], 1, "১ মিটার = ১০০ সেমি; ১০০ : ২৫ = ৪ : ১। অনুপাতের আগে একক এক করতে হয়।"],
    ["কোনটি লঘু অনুপাত?", ["৫ : ৩", "৭ : ৪", "৩ : ৮", "৯ : ২"], 2, "পূর্ব রাশি উত্তর রাশির চেয়ে ছোট হলে লঘু অনুপাত।"],
    ["৫ কেজি চালের দাম ৩৫০ টাকা হলে ৮ কেজির দাম কত?", ["৪৫০ টাকা", "৫২০ টাকা", "৫৬০ টাকা", "৬০০ টাকা"], 2, "১ কেজি = ৭০ টাকা; ৮ কেজি = ৫৬০ টাকা।"],
    ["একটি পরীক্ষায় ৬০ নম্বরের মধ্যে ৪৫ পেলে শতকরা কত নম্বর পাওয়া হলো?", ["৬০%", "৭০%", "৭৫%", "৮০%"], 2, "৪৫/৬০ × ১০০% = ৭৫%।"],
    ["একটি জিনিসের দাম ২০০ টাকা থেকে ১০% কমলে নতুন দাম কত?", ["১৮০ টাকা", "১৯০ টাকা", "২১০ টাকা", "১৬০ টাকা"], 0, "২০০ এর ১০% = ২০; ২০০ − ২০ = ১৮০ টাকা।"],
    ["৪ জন লোক একটি দেয়াল ১০ দিনে তৈরি করে। একই কাজ ৮ জন লোক কত দিনে করবে?", ["২০ দিন", "৮ দিন", "৫ দিন", "৪ দিন"], 2, "লোক বেশি হলে সময় কম লাগে (ব্যস্ত অনুপাত): ৪ × ১০ ÷ ৮ = ৫ দিন।"],
    ["২০% কে দশমিকে প্রকাশ করলে কত?", ["২.০", "০.২", "০.০২", "২০"], 1, "২০% = ২০/১০০ = ০.২।"],
  ]);
  add("c6-math-3", [
    ["(−৯) + ৪ = কত?", ["−১৩", "−৫", "৫", "১৩"], 1, "ভিন্ন চিহ্নের দুটি সংখ্যা যোগ করলে বড় পরমমান থেকে ছোটটি বাদ দিয়ে বড়টির চিহ্ন বসে: −৫।"],
    ["(−৬) + (−৪) = কত?", ["−১০", "−২", "২", "১০"], 0, "দুটি ঋণাত্মক সংখ্যার যোগফল ঋণাত্মক: −১০।"],
    ["৩ − ৮ = কত?", ["৫", "−৫", "১১", "−১১"], 1, "৩ থেকে ৮ বিয়োগ করলে সংখ্যারেখায় বামে যেতে হয়: −৫।"],
    ["(−৪) − (−৯) = কত?", ["−১৩", "−৫", "৫", "১৩"], 2, "−(−৯) = +৯; −৪ + ৯ = ৫।"],
    ["−১২ এর বিপরীত সংখ্যা কোনটি?", ["−১২", "১২", "০", "১/১২"], 1, "কোনো সংখ্যা ও তার বিপরীত সংখ্যার যোগফল শূন্য; −১২ এর বিপরীত ১২।"],
    ["কোনটি সঠিক?", ["−৫ > −২", "−৫ < −২", "−৫ = −২", "০ < −১"], 1, "সংখ্যারেখায় −৫ থাকে −২ এর বামে, তাই −৫ ছোট।"],
    ["সমুদ্রপৃষ্ঠ থেকে ৫০ মিটার নিচের অবস্থান কীভাবে লেখা হয়?", ["+৫০ মিটার", "−৫০ মিটার", "০ মিটার", "৫০০ মিটার"], 1, "সমুদ্রপৃষ্ঠের নিচের উচ্চতা ঋণাত্মক সংখ্যা দিয়ে লেখা হয়।"],
    ["সংখ্যারেখায় ০ থেকে ৪ ঘর বামে গেলে কোন সংখ্যা পাওয়া যায়?", ["৪", "−৪", "০", "৮"], 1, "০ এর বামে ঋণাত্মক সংখ্যা থাকে; ৪ ঘর বামে −৪।"],
    ["−২, ৩, −৭, ০ সংখ্যাগুলোর মধ্যে সবচেয়ে বড় কোনটি?", ["৩", "০", "−২", "−৭"], 0, "ধনাত্মক সংখ্যা ০ ও সব ঋণাত্মক সংখ্যার চেয়ে বড়।"],
    ["রাতে তাপমাত্রা ৪°C থেকে ৭° কমলে কত হবে?", ["৩°C", "−৩°C", "১১°C", "−১১°C"], 1, "৪ − ৭ = −৩, তাই −৩°C।"],
  ]);
  add("c6-math-4", [
    ["৭x²y পদের সাংখ্যিক সহগ কত?", ["৭", "২", "x²y", "১"], 0, "পদের সংখ্যাটুকুই সাংখ্যিক সহগ: ৭।"],
    ["২a + ৩b + ৪a − b = কত?", ["৬a + ২b", "৬a + ৪b", "২a + ২b", "৫ab"], 0, "সদৃশ পদ যোগ: (২a + ৪a) + (৩b − b) = ৬a + ২b।"],
    ["x = ৩ হলে x² + ২x এর মান কত?", ["১১", "১৫", "৯", "১২"], 1, "৯ + ৬ = ১৫।"],
    ["কোনো সংখ্যা x এর অর্ধেক থেকে ২ কম — রাশিটি কোনটি?", ["২ − x/২", "x/২ − ২", "২x − ২", "x − ২/২"], 1, "x এর অর্ধেক x/২; তা থেকে ২ কম: x/২ − ২।"],
    ["একটি আয়তক্ষেত্রের দৈর্ঘ্য a মিটার ও প্রস্থ b মিটার হলে পরিসীমা কত?", ["ab মিটার", "২(a + b) মিটার", "a + b মিটার", "২ab মিটার"], 1, "পরিসীমা = ২ × (দৈর্ঘ্য + প্রস্থ)।"],
    ["a = ২, b = −১ হলে ৩a − ২b এর মান কত?", ["৪", "৮", "৬", "২"], 1, "৩ × ২ − ২ × (−১) = ৬ + ২ = ৮।"],
    ["x⁴ এর অর্থ কী?", ["x × ৪", "x + x + x + x", "x × x × x × x", "৪x"], 2, "সূচক ৪ মানে x কে ৪ বার গুণ করা।"],
    ["৩x − (x − ৫) = কত?", ["২x − ৫", "২x + ৫", "৪x + ৫", "২x"], 1, "বন্ধনী খুললে চিহ্ন বদলায়: ৩x − x + ৫ = ২x + ৫।"],
    ["কোন জোড়া সদৃশ পদ নয়?", ["৩x ও ৭x", "৫ab ও −২ab", "৪x² ও ৪x", "y ও ৯y"], 2, "x² ও x এর ঘাত আলাদা, তাই ৪x² ও ৪x সদৃশ পদ নয়।"],
    ["১২টি খাতার দাম p টাকা হলে ১টি খাতার দাম কত?", ["১২p টাকা", "p/১২ টাকা", "p + ১২ টাকা", "১২/p টাকা"], 1, "মোট দামকে খাতার সংখ্যা দিয়ে ভাগ করতে হয়: p/১২।"],
  ]);
  add("c6-math-5", [
    ["x + ৮ = ১৫ হলে x = কত?", ["৬", "৭", "২৩", "৮"], 1, "উভয় পক্ষ থেকে ৮ বিয়োগ করলে x = ৭।"],
    ["২x = ১৪ হলে x = কত?", ["৫", "৭", "১২", "২৮"], 1, "উভয় পক্ষকে ২ দিয়ে ভাগ করলে x = ৭।"],
    ["x/৫ = ৩ হলে x = কত?", ["৮", "১৫", "৩/৫", "৫/৩"], 1, "উভয় পক্ষকে ৫ দিয়ে গুণ করলে x = ১৫।"],
    ["৩x + ৪ = ১৯ হলে x = কত?", ["৪", "৫", "৬", "৭"], 1, "৩x = ১৫, তাই x = ৫।"],
    ["২(x + ৩) = ১৬ হলে x = কত?", ["৪", "৫", "৬", "৮"], 1, "x + ৩ = ৮, তাই x = ৫।"],
    ["কোনো সংখ্যা থেকে ৭ বিয়োগ করলে ১৩ হয়। সংখ্যাটি কত?", ["৬", "১৯", "২০", "২১"], 2, "x − ৭ = ১৩, তাই x = ২০।"],
    ["একটি আয়তক্ষেত্রের পরিসীমা ৩০ সেমি এবং দৈর্ঘ্য ৯ সেমি। প্রস্থ কত?", ["৫ সেমি", "৬ সেমি", "১২ সেমি", "২১ সেমি"], 1, "২(৯ + প্রস্থ) = ৩০, ৯ + প্রস্থ = ১৫, প্রস্থ = ৬ সেমি।"],
    ["বাবার বয়স ছেলের বয়সের ৩ গুণ। ছেলের বয়স ১২ বছর হলে বাবার বয়স কত?", ["১৫ বছর", "২৪ বছর", "৩৬ বছর", "৪৮ বছর"], 2, "৩ × ১২ = ৩৬ বছর।"],
    ["x − ৩ = ০ সমীকরণের মূল কোনটি?", ["০", "৩", "−৩", "১"], 1, "x = ৩ বসালে ৩ − ৩ = ০, তাই মূল ৩।"],
    ["সমীকরণের এক পক্ষ থেকে অন্য পক্ষে পদ নিলে চিহ্নের কী হয়?", ["চিহ্ন অপরিবর্তিত থাকে", "যোগ চিহ্ন বিয়োগ এবং বিয়োগ চিহ্ন যোগ হয়", "সব চিহ্ন গুণ হয়", "পদটি বাদ পড়ে"], 1, "পক্ষান্তরের নিয়মে যোগ হলে বিয়োগ এবং বিয়োগ হলে যোগ হয়।"],
  ]);
  add("c6-math-6", [
    ["রেখাংশের দৈর্ঘ্য কেমন?", ["অসীম", "নির্দিষ্ট", "শূন্য", "অনির্দিষ্ট"], 1, "রেখাংশের দুটি প্রান্তবিন্দু আছে, তাই এর দৈর্ঘ্য নির্দিষ্ট।"],
    ["৯০° কোণকে কী বলে?", ["সূক্ষ্মকোণ", "সমকোণ", "স্থূলকোণ", "সরলকোণ"], 1, "ঠিক ৯০° কোণকে সমকোণ বলে।"],
    ["১৮০° কোণকে কী বলে?", ["সমকোণ", "সরলকোণ", "প্রবৃদ্ধ কোণ", "পূর্ণকোণ"], 1, "একটি সরলরেখার ওপর এক বিন্দুতে উৎপন্ন ১৮০° কোণকে সরলকোণ বলে।"],
    ["২৫° কোণের পূরক কোণ কত?", ["৫৫°", "৬৫°", "১৫৫°", "৭৫°"], 1, "পূরক কোণের যোগফল ৯০°; ৯০ − ২৫ = ৬৫°।"],
    ["১২০° কোণের সম্পূরক কোণ কত?", ["৩০°", "৬০°", "২৪০°", "৮০°"], 1, "সম্পূরক কোণের যোগফল ১৮০°; ১৮০ − ১২০ = ৬০°।"],
    ["একটি ত্রিভুজের দুটি কোণ ৬০° ও ৭০° হলে তৃতীয় কোণ কত?", ["৪০°", "৫০°", "৬০°", "১৩০°"], 1, "১৮০ − (৬০ + ৭০) = ৫০°।"],
    ["চারটি বাহু সমান এবং চারটি কোণ সমকোণ — চতুর্ভুজটি কী?", ["আয়তক্ষেত্র", "রম্বস", "বর্গক্ষেত্র", "ট্রাপিজিয়াম"], 2, "সব বাহু সমান ও সব কোণ সমকোণ হলে তা বর্গক্ষেত্র।"],
    ["বৃত্তের কেন্দ্র থেকে পরিধি পর্যন্ত দূরত্বকে কী বলে?", ["ব্যাস", "ব্যাসার্ধ", "জ্যা", "চাপ"], 1, "কেন্দ্র থেকে পরিধির যেকোনো বিন্দুর দূরত্ব ব্যাসার্ধ।"],
    ["তিনটি বাহুই সমান এমন ত্রিভুজকে কী বলে?", ["সমদ্বিবাহু", "সমবাহু", "বিষমবাহু", "সমকোণী"], 1, "তিন বাহু সমান হলে সমবাহু ত্রিভুজ; এর প্রতিটি কোণ ৬০°।"],
    ["দুটি সরলরেখা পরস্পর লম্ব হলে তাদের মধ্যবর্তী কোণ কত?", ["৪৫°", "৯০°", "১৮০°", "৬০°"], 1, "লম্ব রেখা পরস্পরের সঙ্গে সমকোণ (৯০°) তৈরি করে।"],
  ]);
  add("c6-math-7", [
    ["সরলরেখা আঁকতে কোন যন্ত্র ব্যবহৃত হয়?", ["চাঁদা", "রুলার (স্কেল)", "কম্পাস", "সেটস্কয়ার মাত্র"], 1, "সোজা রেখা আঁকার জন্য রুলার ব্যবহার করা হয়।"],
    ["চাঁদায় সাধারণত কত ডিগ্রি পর্যন্ত দাগ থাকে?", ["৯০°", "১৮০°", "২৭০°", "৩৬০°"], 1, "অর্ধবৃত্তাকার চাঁদায় ০° থেকে ১৮০° পর্যন্ত দাগ থাকে।"],
    ["৬০° কোণ এঁকে তার সমদ্বিখণ্ডকের সমদ্বিখণ্ডক আঁকলে কোন কোণ পাওয়া যায়?", ["৩০°", "১৫°", "২০°", "৪৫°"], 1, "৬০° এর অর্ধেক ৩০°, তার অর্ধেক ১৫°।"],
    ["৪৫° কোণ আঁকার সহজ উপায় কোনটি?", ["৬০° কোণকে সমদ্বিখণ্ডিত করা", "৯০° কোণকে সমদ্বিখণ্ডিত করা", "১২০° কোণ আঁকা", "৩০° কোণ দুবার আঁকা"], 1, "লম্ব এঁকে ৯০° কোণ তৈরি করে তা সমদ্বিখণ্ডিত করলে ৪৫° পাওয়া যায়।"],
    ["২ সেমি, ৩ সেমি ও ৬ সেমি বাহু দিয়ে ত্রিভুজ আঁকা যাবে কি?", ["হ্যাঁ", "না, কারণ ২ + ৩ < ৬", "হ্যাঁ, সমকোণী হবে", "হ্যাঁ, সমবাহু হবে"], 1, "দুই বাহুর যোগফল তৃতীয় বাহুর চেয়ে বড় না হলে ত্রিভুজ হয় না।"],
    ["সমবাহু ত্রিভুজের প্রতিটি কোণ কত?", ["৪৫°", "৬০°", "৯০°", "১২০°"], 1, "১৮০° তিনটি সমান ভাগে: ৬০° করে।"],
    ["ত্রিভুজের একটি বাহু ও তার দুই প্রান্তের কোণ দেওয়া থাকলে প্রথমে কী আঁকতে হয়?", ["বৃত্ত", "প্রদত্ত বাহুটি ভূমি হিসেবে", "লম্ব", "সমদ্বিখণ্ডক"], 1, "প্রদত্ত বাহুকে ভূমি ধরে তার দুই প্রান্তে কোণগুলো আঁকা হয়।"],
    ["একটি বর্গ আঁকতে কয়টি উপাত্ত যথেষ্ট?", ["একটি বাহুর দৈর্ঘ্য", "দুটি কোণ", "তিনটি বাহু", "কর্ণ ও কোণ দুটিই লাগে"], 0, "বর্গের সব বাহু সমান ও সব কোণ সমকোণ, তাই একটি বাহুর দৈর্ঘ্য জানলেই আঁকা যায়।"],
    ["কম্পাসের কাঁটা কোথায় বসিয়ে বৃত্ত আঁকা হয়?", ["পরিধিতে", "কেন্দ্রে", "ব্যাসের প্রান্তে", "যেকোনো জ্যায়"], 1, "কম্পাসের কাঁটা কেন্দ্রে রেখে পেনসিলের দিকটি ঘুরিয়ে বৃত্ত আঁকা হয়।"],
    ["৯০° কোণ আঁকতে কোনটি সবচেয়ে সহায়ক?", ["রেখার কোনো বিন্দুতে লম্ব আঁকা", "বৃত্ত আঁকা", "৬০° কোণ দ্বিগুণ করা", "১৫° কোণ আঁকা"], 0, "কোনো রেখার একটি বিন্দুতে লম্ব আঁকলে ৯০° কোণ পাওয়া যায়।"],
  ]);
  add("c6-math-8", [
    ["৫, ১০, ১৫, ২০, ২৫ এর গড় কত?", ["১০", "১৫", "২০", "৭৫"], 1, "যোগফল ৭৫; ৭৫ ÷ ৫ = ১৫।"],
    ["১, ৩, ৩, ৬, ৭ উপাত্তের মধ্যক কত?", ["১", "৩", "৪", "৬"], 1, "সাজানো উপাত্তের মাঝের মান (তৃতীয়টি) ৩।"],
    ["স্তম্ভলেখ আঁকার আগে কী ঠিক করতে হয়?", ["রং", "স্কেল বা মাপ", "কাগজের দাম", "শিরোনাম না রাখা"], 1, "উপাত্ত অনুযায়ী উপযুক্ত স্কেল ঠিক না করলে স্তম্ভের উচ্চতা ঠিকমতো দেখানো যায় না।"],
    ["ট্যালি চিহ্নে ৫ বোঝাতে কী করা হয়?", ["৫টি দাগ পাশাপাশি", "৪টি দাগের ওপর আড়াআড়ি ১টি দাগ", "একটি বৃত্ত", "একটি তারা"], 1, "চারটি খাড়া দাগের ওপর একটি আড়াআড়ি দাগ টেনে ৫ বোঝানো হয়, এতে গোনা সহজ হয়।"],
    ["একটি শ্রেণির ১০ জনের গড় বয়স ১২ বছর। তাদের মোট বয়স কত?", ["২২ বছর", "১২০ বছর", "১০০ বছর", "১.২ বছর"], 1, "মোট = গড় × সংখ্যা = ১২ × ১০ = ১২০ বছর।"],
  ]);
  /* ===================== ৭ম শ্রেণি · English ===================== */
  add("c7-english-1", [
    ["Which sentence makes a polite request?", ["Give me your pen.", "Could you please give me your pen?", "Your pen, now.", "I take your pen."], 1, "“Could you please …?” is a polite way to request something."],
    ["A: Thank you for your help. B: ___", ["Not at all. / You’re welcome.", "Yes, I know.", "Go away.", "Sorry, I can’t."], 0, "“You’re welcome” or “Not at all” is the usual reply to thanks."],
    ["Which sentence gives an instruction?", ["She is reading.", "Turn off the fan before you leave.", "Are you ready?", "What a nice day!"], 1, "Instructions begin with a verb in its base form (turn)."],
    ["‘Attention, please!’ is usually said to ___.", ["start an announcement", "end a letter", "say sorry", "ask the time"], 0, "Announcers say this to make people listen."],
    ["Choose the correct direction: ‘The library is ___ the school and the mosque.’", ["between", "among", "under", "into"], 0, "“Between” is used for a position in the middle of two places."],
    ["Which word means ‘to say sorry’?", ["apologise", "announce", "invite", "complain"], 0, "To apologise means to say that you are sorry."],
    ["A: May I come in? B: ___", ["Yes, please.", "No, I am fine.", "Thank you.", "Bye."], 0, "“Yes, please (come in)” gives permission politely."],
    ["‘Mind the gap’ in a train station means ___.", ["be careful of the space between the train and the platform", "buy a ticket", "sit down", "wait for a friend"], 0, "It warns passengers about the space between the train door and the platform edge."],
    ["Which is the correct offer of help?", ["Shall I carry your bag?", "Carry my bag.", "You carry bag.", "Bag carry I?"], 0, "“Shall I …?” is used to offer help."],
    ["‘Queue’ means ___.", ["a line of people waiting", "a type of ticket", "a loud voice", "a closed shop"], 0, "People stand in a queue (line) to wait their turn."],
  ]);
  add("c7-english-2", [
    ["The plural of ‘leaf’ is ___.", ["leafs", "leaves", "leafes", "leaf"], 1, "Many nouns ending in -f change to -ves in the plural."],
    ["The plural of ‘mouse’ is ___.", ["mouses", "mice", "mices", "mouse"], 1, "“Mouse” has an irregular plural: mice."],
    ["Which word comes last in alphabetical order? (apple, banana, cherry, date)", ["apple", "banana", "cherry", "date"], 3, "a, b, c, d — “date” comes last."],
    ["In a dictionary, ‘adj.’ stands for ___.", ["adverb", "adjective", "article", "addition"], 1, "“adj.” is the short form of adjective."],
    ["In a dictionary, ‘v.’ stands for ___.", ["vowel", "verb", "very", "voice"], 1, "“v.” is the short form of verb."],
    ["Which noun is countable?", ["water", "rice", "book", "milk"], 2, "We can count books: one book, two books."],
    ["The index of a book is usually found ___.", ["on the first page", "at the end of the book", "on the cover only", "in the middle"], 1, "An index is an alphabetical list of topics at the back of a book."],
    ["‘Dr’ is an abbreviation for ___.", ["Driver", "Doctor", "Director only", "Dear"], 1, "“Dr” is written before a doctor's name."],
    ["Which shows how to say a word in a dictionary?", ["pronunciation symbols", "page number", "the publisher", "the price"], 0, "Dictionaries show pronunciation using special symbols."],
    ["Which word has the same meaning as ‘guide’ (verb)?", ["lead", "lose", "hide", "break"], 0, "To guide someone is to lead or show them the way."],
  ]);
  add("c7-english-3", [
    ["A true friend is someone who ___.", ["helps you in times of need", "leaves you in trouble", "never talks to you", "laughs at your problems"], 0, "A real friend stands by you when you need help."],
    ["The past form of ‘go’ is ___.", ["goed", "went", "gone", "going"], 1, "“Go” is irregular: go – went – gone."],
    ["The past form of ‘write’ is ___.", ["writed", "wrote", "written", "writes"], 1, "write – wrote – written."],
    ["Which question is correct?", ["Did you went there?", "Did you go there?", "Do you went there?", "Went you there?"], 1, "After “did”, we use the base form of the verb."],
    ["‘Share’ means ___.", ["keep everything for yourself", "give part of something to others", "throw away", "hide"], 1, "To share is to let others have or use part of something."],
    ["Choose the correct sentence.", ["She have a best friend.", "She has a best friend.", "She having a best friend.", "She haves a best friend."], 1, "Third person singular subject takes “has”."],
    ["‘Forgive’ means ___.", ["stop being angry with someone", "remember a mistake forever", "fight", "punish"], 0, "To forgive is to stop blaming or being angry with someone."],
    ["The opposite of ‘happy’ is ___.", ["glad", "sad", "joyful", "cheerful"], 1, "“Sad” is the opposite of “happy”."],
    ["We wrote our names in the sand because sand ___.", ["keeps writing forever", "lets writing be washed away", "is hard like stone", "is very hot"], 1, "Writing in sand disappears easily, just as small hurts should be forgotten."],
    ["Which sentence is in the past continuous tense?", ["I play football.", "I was playing football.", "I will play football.", "I have played football."], 1, "Past continuous: was/were + verb-ing."],
  ]);
  add("c7-english-4", [
    ["A person who teaches poor children for free ___ a difference in society.", ["makes", "does", "takes", "gives"], 0, "The phrase is “make a difference”."],
    ["‘Honest’ means ___.", ["telling the truth", "telling lies", "being lazy", "being rude"], 0, "An honest person does not lie or cheat."],
    ["Which word is the opposite of ‘generous’?", ["kind", "selfish", "helpful", "friendly"], 1, "A generous person gives freely; a selfish person thinks only of himself."],
    ["‘Volunteer’ means a person who ___.", ["works without payment by choice", "works only for high pay", "never works", "is forced to work"], 0, "A volunteer offers to help without expecting payment."],
    ["He is ___ university student.", ["a", "an", "the", "no article"], 0, "“University” begins with a “yu” sound, so we use “a”."],
    ["Choose the correct form: ‘She ___ (help) poor people since 2015.’", ["helps", "has been helping", "helped", "will help"], 1, "“Since 2015” shows an action that began in the past and is still going on."],
    ["In an honesty (morality) shop, there is no ___.", ["shopkeeper to collect money", "food", "price list", "shelf"], 0, "Buyers pay by themselves, so there is no shopkeeper watching."],
    ["Which word describes a person who never gives up?", ["determined", "careless", "lazy", "afraid"], 0, "A determined person keeps trying until success."],
    ["‘Inspire’ means ___.", ["make someone want to do something good", "make someone sleep", "make someone angry", "stop someone"], 0, "To inspire is to give someone the wish or energy to do something good."],
    ["Which is a compound word?", ["teacher", "classroom", "quickly", "happiness"], 1, "“Classroom” = class + room, two words joined together."],
  ]);
  add("c7-english-5", [
    ["Begum Rokeya is famous for her work on ___.", ["women's education", "space travel", "cricket", "film making"], 0, "She worked all her life to spread education among women."],
    ["Helen Keller lost her sight and hearing when she was ___.", ["a very young child", "a teenager", "an old woman", "a university student"], 0, "An illness in early childhood left her blind and deaf."],
    ["Anne Sullivan taught Helen words by ___.", ["spelling them on her hand", "showing pictures only", "playing music", "writing on the board"], 0, "She spelled words into Helen's palm, starting with “water”."],
    ["Florence Nightingale is remembered as a pioneer of modern ___.", ["nursing", "engineering", "architecture", "farming"], 0, "She improved care for wounded soldiers and founded modern nursing."],
    ["‘Determination’ means ___.", ["firm decision to do something", "fear of work", "lack of interest", "laziness"], 0, "Determination is the quality of continuing to try despite difficulties."],
    ["Choose the correct sentence (preposition with a year):", ["She was born on 1880.", "She was born in 1880.", "She was born at 1880.", "She born in 1880."], 1, "We use “in” with years."],
    ["Which word means ‘a person who works to reduce suffering of others’?", ["humanitarian", "musician", "politician only", "magician"], 0, "A humanitarian works to improve people's lives."],
    ["Braille is read by ___.", ["touching raised dots with fingers", "listening to music", "looking at colours", "smelling paper"], 0, "Braille uses patterns of raised dots that are felt with the fingertips."],
    ["Rokeya wrote her books in Bangla and ___.", ["English", "French", "Chinese", "Russian"], 0, "She wrote in both Bangla and English; ‘Sultana's Dream’ is in English."],
    ["Which is an example of a great woman's quality?", ["courage", "cruelty", "jealousy", "greed"], 0, "Courage helped these women face many difficulties."],
  ]);
})();

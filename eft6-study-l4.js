// ৬ষ্ঠ শ্রেণি English for Today (২০২৬) · Lesson ১০–১২: গভীর পাঠ ও স্কুল-পরীক্ষার ধাঁচে প্রশ্নসেট।
// সব ব্যাখ্যা, সমাধান, প্রশ্ন, অনুচ্ছেদ ও গল্প প্রশ্নপাঠের নিজস্ব লেখা; পাঠ্যবইয়ের গদ্য ও সংলাপ হুবহু পুনর্মুদ্রণ করা হয়নি।
(() => {
const U = window.EFT5_UNITS;
if (!U) return;
const EXAM_INTRO = "স্কুলের অর্ধবার্ষিক ও বার্ষিক পরীক্ষার ধাঁচে সাজানো: Part A (Reading) — পাঠ্যবইয়ের অংশ (Seen) ও নতুন অনুচ্ছেদ (Unseen), Part B (Writing), আর দ্বিতীয় পত্রের গ্রামার। প্রতিটি প্রশ্নের পাশে নম্বর-বিভাজন দেওয়া আছে। আগে খাতায় উত্তর লেখো, তারপর সমাধান খুলে মিলাও।";
const CARE = "সতর্কতা: এগুলো ছোটখাটো সমস্যার প্রচলিত ঘরোয়া উপায়। ব্যথা বা অসুখ বাড়লে, বেশি দিন থাকলে, বা কারও কোনো খাবারে অ্যালার্জি থাকলে দেরি না করে ডাক্তার দেখাবে; ওষুধ বড়দের পরামর্শ ছাড়া খাবে না।";

/* ═══════════════ Lesson 10: Remedies: Modern and Traditional ═══════════════ */
if (U[10]) Object.assign(U[10], {
  theme: {
    name: "দাদির ভেষজ তাক আর ফার্মেসির শেলফ",
    line: "একপাশে তুলসী, অ্যালোভেরা, হলুদ আর মধুর বয়াম; অন্যপাশে মলমের টিউব আর ওষুধের বোতল — প্রাচীন আর আধুনিক চিকিৎসা পাশাপাশি।",
    pal: { ink: "#56701f", "ink-2": "#3a4d12", accent: "#d98a1e", "accent-soft": "#fbecd6", wash: "#f2f6e8", stamp: "#c2452d" },
    svg: `<svg viewBox="0 0 480 260" role="img" aria-label="ছবির বাঁ অর্ধে কাঠের তাকে টবে তুলসী গাছ, অ্যালোভেরা, হলুদের বাটি, মধুর বয়াম আর হামানদিস্তা, ওপরে Traditional লেখা; ডান অর্ধে সাদা ফার্মেসির শেলফে ওষুধের বোতল, মলমের টিউব আর ব্যান্ডেজের বাক্স, ওপরে Modern লেখা; মাঝে দুই দিকেই তীর">
  <rect width="240" height="260" fill="#f6f1dc"/><rect x="240" width="240" height="260" fill="#eef5f8"/>
  <text x="120" y="30" text-anchor="middle" font-size="16" font-weight="900" fill="#3a4d12" font-family="Nunito,sans-serif">Traditional</text>
  <text x="360" y="30" text-anchor="middle" font-size="16" font-weight="900" fill="#1f5f8b" font-family="Nunito,sans-serif">Modern</text>
  ${[110, 200].map((y) => `<rect x="14" y="${y}" width="212" height="10" fill="#8a5a2b"/><rect x="254" y="${y}" width="212" height="10" fill="#b8c7d0"/>`).join("")}
  <g transform="translate(40 60)"><path d="M-10 50h40l-6 0" /><rect x="-12" y="30" width="44" height="20" rx="3" fill="#b5562b"/><g fill="#4f8b3b">${[[0, 20], [10, 8], [20, 18], [6, 0], [16, 4]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="5"/>`).join("")}</g></g>
  <g transform="translate(110 56)"><rect x="-14" y="34" width="44" height="20" rx="3" fill="#b5562b"/><g fill="#7cb342">${[-20, -8, 4, 16, 28].map((r, i) => `<path d="M8 34q${r / 2} -30 ${r} -40q-4 20 4 40z" />`).join("")}</g></g>
  <g transform="translate(180 76)"><path d="M-14 0h40q-4 30-20 30t-20-30z" fill="#e0a526"/><ellipse cx="6" cy="0" rx="20" ry="6" fill="#f2c94c"/></g>
  <g transform="translate(46 150)"><rect width="40" height="50" rx="6" fill="#f0b43c" opacity=".9"/><rect x="-2" y="-8" width="44" height="10" rx="3" fill="#8a5a2b"/><text x="20" y="32" text-anchor="middle" font-size="9" font-weight="900" fill="#6b3d00" font-family="Nunito,sans-serif">HONEY</text></g>
  <g transform="translate(140 160)"><path d="M0 0h50l-8 40H8z" fill="#8a6239"/><rect x="34" y="-28" width="8" height="40" rx="4" fill="#6b4a2c" transform="rotate(20 38 -8)"/></g>
  <g transform="translate(270 56)">${[0, 34, 68, 102, 136].map((x, i) => `<g transform="translate(${x} 0)"><rect y="${10 + (i % 2) * 6}" width="24" height="${44 - (i % 2) * 6}" rx="4" fill="${["#fff", "#e3f1fb", "#fff", "#fde3e3", "#fff"][i]}" stroke="#7aa0b8"/><rect x="4" y="${4 + (i % 2) * 6}" width="16" height="8" rx="2" fill="${["#1f5f8b", "#ef5b5b", "#3d8b4f", "#1f5f8b", "#e0a526"][i]}"/></g>`).join("")}</g>
  <g transform="translate(270 150)"><rect width="70" height="18" rx="9" fill="#fff" stroke="#7aa0b8"/><rect x="58" y="4" width="16" height="10" rx="2" fill="#1f5f8b"/><text x="30" y="13" text-anchor="middle" font-size="8" font-weight="800" fill="#1f5f8b" font-family="Nunito,sans-serif">OINTMENT</text></g>
  <g transform="translate(360 140)"><rect width="80" height="56" rx="4" fill="#fff" stroke="#7aa0b8"/><path d="M40 12v30M25 27h30" stroke="#ef5b5b" stroke-width="8"/></g>
  <path d="M214 236h52M226 228l-12 8 12 8M254 228l12 8-12 8" stroke="#d98a1e" stroke-width="4" fill="none" stroke-linecap="round"/>
</svg>`
  },
  concept: {
    intro: "সাধারণ অসুখে আধুনিক ওষুধ আর প্রাকৃতিক বা ভেষজ প্রতিকার — দুটোর পরিচয়, ওষুধের দোকানে কথা বলা আর পরিমাণের শব্দ।",
    cards: [
      ["🌿", "A: ছবি চেনা", "নিম, হলুদ, স্যাভলন, মধু, অ্যান্টাসিড, তুলসী, অ্যালোভেরা আর প্যারাসিটামল — ছবির সাথে নাম মেলানো।"],
      ["📜", "B: প্রাকৃতিক চিকিৎসার কথা", "সারা বিশ্বে মানুষ আবার প্রাকৃতিক প্রতিকারের দিকে ঝুঁকছে। ভেষজ চিকিৎসা নতুন নয় — প্রাচীন ভারত, চীন, গ্রিস, মিশর ও রোমে এর চল ছিল। এগুলো সহজলভ্য, সস্তা আর সাধারণত পার্শ্বপ্রতিক্রিয়াহীন।"],
      ["💊", "C–D: ফার্মেসিতে", "a tube of ointment, a bottle of aspirin — পরিমাণের শব্দ; আর can, could, may, should দিয়ে ওষুধের দোকানে কিছু চাওয়া, প্রস্তাব বা পরামর্শ দেওয়া।"],
      ["🍯", "E: ঘরোয়া প্রতিকার", "কাশিতে তুলসীর রস ও মধু, সর্দিতে লেবু-পানি-মধু, দাঁতব্যথায় লবঙ্গ, মাথাব্যথায় আপেল বা দারুচিনির প্রলেপ।"]
    ],
    big: "প্রাকৃতিক প্রতিকার (natural cures) গাছপালা ও ভেষজ থেকে তৈরি, আর আধুনিক ওষুধ সাধারণত রাসায়নিক (chemicals)। ছোট সমস্যায় ঘরোয়া উপায় কাজে দিতে পারে, কিন্তু বড় অসুখে ডাক্তারের পরামর্শই আসল।"
  },
  steps: [
    { k: "A", t: "ছবি দেখে নাম মেলাও",
      bn: ["বইয়ের আটটি ছবিতে আটটি জিনিস — কিছু গাছপালা বা প্রাকৃতিক জিনিস, কিছু দোকানের ওষুধ। সঙ্গীর সাথে আলোচনা করে বাক্সের নাম মেলাতে হবে: ডাল-পাতা, হলুদের গুঁড়ার বাটি, স্যাভলনের বোতল, মধুর বয়াম, ওষুধের বোতল, তুলসী গাছ, অ্যালোভেরা আর ট্যাবলেটের পাতা।"] },
    { k: "B (১ম অনুচ্ছেদ)", t: "পুরনো চিকিৎসার নতুন কদর",
      bn: ["সারা পৃথিবীর মানুষ ধীরে ধীরে ওষুধের ব্যাপারে মনোভাব বদলাচ্ছে — তারা ক্রমেই প্রাকৃতিক প্রতিকারের দিকে ঝুঁকছে। প্রাকৃতিক প্রতিকার তৈরি হয় প্রাকৃতিক জিনিস, বিশেষ করে ভেষজ ও গাছপালা দিয়ে।",
        "ইতিহাস বলে, এই চিকিৎসা নতুন কিছু নয় — যুগে যুগে মানুষ এগুলো ব্যবহার করেছে। প্রাচীন ভারত, চীন, গ্রিস, মিশর ও রোমে ভেষজ ওষুধ চলত। কিছু প্রাচীন চিকিৎসাপদ্ধতি প্রজন্মের পর প্রজন্ম ধরে আজও টিকে আছে।"],
      keys: [["More and more they are turning to natural cures.", "ক্রমেই তারা প্রাকৃতিক প্রতিকারের দিকে ঝুঁকছে।"], ["They have come down through generations.", "এগুলো প্রজন্মের পর প্রজন্ম ধরে চলে এসেছে।"]] },
    { k: "B (২য় অনুচ্ছেদ)", t: "ডাক্তার বনাম দাদির উপায়",
      bn: ["সামান্য পুড়ে গেলে ডাক্তার হয়তো এক টিউব মলম লিখে দেবেন, কিন্তু দাদি হয়তো অ্যালোভেরা লাগাবেন বা ঠান্ডা পানি ঢালবেন। আমাদের দেশে শিশুদের সর্দি হলে দাদিরা মধু আর তুলসীপাতা খাওয়ান — এবং তাতে কাজও হয়।",
        "ছোটখাটো কাটা-ছেঁড়ায় বড়রা হলুদ, গাঁদাফুল বা অ্যালোভেরা লাগান। গ্রামের মানুষ চর্মরোগ সারাতে রসুন, নিম বা হলুদ ব্যবহার করেন। অভিজ্ঞতা থেকে তাঁরা দেখেছেন এগুলো কাজ করে। তাছাড়া এগুলো সহজে পাওয়া যায়, সস্তা, আর বেশিরভাগ সময় পার্শ্বপ্রতিক্রিয়া নেই।"],
      keys: [["The doctor may prescribe you a tube of ointment.", "ডাক্তার হয়তো তোমাকে এক টিউব মলম লিখে দেবেন।"], ["They are easy to get, are cheap and most often are without any side effects.", "এগুলো সহজলভ্য, সস্তা এবং বেশিরভাগ সময় পার্শ্বপ্রতিক্রিয়াহীন।"]],
      note: CARE },
    { k: "B1–B2", t: "প্রাকৃতিক না রাসায়নিক",
      bn: ["B1: অনুচ্ছেদ আর A-এর ছবি থেকে জিনিসগুলো দুই কলামে ভাগ করতে হবে — প্রাকৃতিক প্রতিকার (যেমন মধু) আর রাসায়নিক (যেমন স্যাভলন)। B2: অনুচ্ছেদ থেকে পাঁচটি প্রশ্নের উত্তর।"] },
    { k: "C–D", t: "পরিমাণের শব্দ আর ওষুধের দোকানের সংলাপ",
      bn: ["C-তে bottle, box, can, package, tube দিয়ে পাঁচটি পরিমাণ পূরণ করে বাক্য লিখতে হবে। D-তে ফার্মেসিতে আরমান সাহেব শুষ্ক ত্বকের জন্য কিছু চান; বিক্রেতা নতুন বডি লোশন বা অলিভ অয়েল প্রস্তাব করেন, আর তিনি লোশন নিয়ে দাম জানতে চান। D1-এ চারটি পরিস্থিতিতে can, could, may, should দিয়ে এমন ছোট সংলাপ বানাতে হবে।"],
      keys: [["Do you have anything for dry skin?", "শুষ্ক ত্বকের জন্য কিছু আছে?"], ["You may try this new body lotion.", "আপনি এই নতুন বডি লোশনটা ব্যবহার করে দেখতে পারেন।"]] },
    { k: "E", t: "চার সমস্যার ঘরোয়া প্রতিকার",
      bn: ["কাশি: শিশুদের কাশিতে দাদিরা দুই চা-চামচ তুলসীপাতার রসের সাথে এক চামচ মধু দেন। আঙুরের রস ও মধু শুকনো কাশিতে ভালো; গরম দুধে মধু বা আদা-চা-ও উপকারী।",
        "সর্দি: লেবুর রসে ভিটামিন সি থাকে, যা শরীরের রোগ প্রতিরোধ ক্ষমতা বাড়ায়; লেবুর রস, গরম পানি আর মধু একসাথে সাধারণ সর্দি সারাতে ভালো।",
        "দাঁতব্যথা: ব্যথার দাঁতের মাঝে একটা লবঙ্গ রেখে চুষতে হয়, বা লবঙ্গ-তেল লাগানো যায়। রসুনের কোয়া আলতো চিবালে রসে আরাম মেলে। এক চিমটি গোলমরিচের গুঁড়া আর লবণ দাঁতের শিরশিরানিতে কাজ দেয়।",
        "মাথাব্যথা: একটু লবণ দিয়ে আপেল খেলে ভালো ফল পাওয়া যায়। ঠান্ডা বাতাসে মাথাব্যথা হলে দারুচিনি পানিতে মিশিয়ে কপালে প্রলেপ দেওয়া যায়।"],
      keys: [["Vitamin C increases body resistance.", "ভিটামিন সি শরীরের রোগ প্রতিরোধ ক্ষমতা বাড়ায়।"], ["Place it in between the aching teeth and suck on it.", "ব্যথার দাঁতের মাঝে রেখে চুষতে থাকো।"]],
      note: CARE }
  ],
  make: [
    { w: "remedy", bn: "প্রতিকার, চিকিৎসা", pat: "a (home/natural) remedy for + illness",
      ex: [["Honey is a good remedy for a cough.", "মধু কাশির ভালো প্রতিকার।"], ["My grandmother knows many home remedies.", "আমার দাদি অনেক ঘরোয়া প্রতিকার জানেন।"]],
      task: "remedy দিয়ে একটি বাক্য লেখো।", model: "Ginger tea is a popular home remedy for a cold." },
    { w: "natural", bn: "প্রাকৃতিক", pat: "natural + noun",
      ex: [["Aloe vera is a natural cure for minor burns.", "অ্যালোভেরা ছোটখাটো পোড়ার প্রাকৃতিক প্রতিকার।"]],
      task: "natural দিয়ে একটি বাক্য লেখো।", model: "Bangladesh is rich in natural beauty." },
    { w: "prescribe", bn: "(ডাক্তারের) ওষুধ লিখে দেওয়া", pat: "The doctor prescribes + medicine (+ for someone)",
      ex: [["The doctor prescribed some tablets for my fever.", "ডাক্তার আমার জ্বরের জন্য কিছু ট্যাবলেট লিখে দিলেন।"]],
      task: "prescribe দিয়ে একটি বাক্য লেখো।", model: "The dentist prescribed a mouthwash for my sore gums." },
    { w: "side effect", bn: "পার্শ্বপ্রতিক্রিয়া", pat: "have (no) side effects",
      ex: [["Some medicines have side effects like sleepiness.", "কিছু ওষুধের পার্শ্বপ্রতিক্রিয়া হিসেবে ঘুম পায়।"]],
      task: "side effect দিয়ে একটি বাক্য লেখো।", model: "Always ask a doctor about the side effects of a medicine." },
    { w: "resistance", bn: "প্রতিরোধ ক্ষমতা", pat: "increase/build body resistance",
      ex: [["Fruits and vegetables increase our body resistance.", "ফল ও সবজি আমাদের রোগ প্রতিরোধ ক্ষমতা বাড়ায়।"]],
      task: "resistance দিয়ে একটি বাক্য লেখো।", model: "Regular exercise builds resistance against diseases." },
    { w: "a pinch of", bn: "এক চিমটি", pat: "a pinch of + salt/pepper/sugar",
      ex: [["Add a pinch of salt to the soup.", "স্যুপে এক চিমটি লবণ দাও।"]],
      task: "a pinch of দিয়ে বাক্য লেখো।", model: "Mother adds a pinch of turmeric to the milk." },
    { w: "munch", bn: "শব্দ করে চিবানো", pat: "munch + something / munch on + something",
      ex: [["The rabbit was munching a carrot.", "খরগোশটি একটা গাজর চিবোচ্ছিল।"]],
      task: "munch দিয়ে একটি বাক্য লেখো।", model: "We munched peanuts while watching the match." },
    { w: "sensitive", bn: "সংবেদনশীল, শিরশিরে", pat: "be sensitive to + something",
      ex: [["My teeth are sensitive to cold water.", "আমার দাঁত ঠান্ডা পানিতে শিরশির করে।"], ["Babies have sensitive skin.", "শিশুদের ত্বক কোমল ও সংবেদনশীল।"]],
      task: "sensitive দিয়ে একটি বাক্য লেখো।", model: "Some people's eyes are sensitive to bright light." }
  ],
  grammar: [
    { t: "can, could, may, should — দোকানে ও পরামর্শে",
      use: "কিছু চাওয়া, অনুমতি নেওয়া, প্রস্তাব দেওয়া আর পরামর্শ দিতে modal verb।",
      form: "Can/Could I have …? (চাওয়া)\nYou may/can try … (প্রস্তাব)\nYou should … (পরামর্শ)\nmodal-এর পরে verb-এর মূলরূপ",
      ex: [["Could I have a tube of toothpaste, please?", "এক টিউব টুথপেস্ট পেতে পারি?"], ["You may try this one. It's good for strong teeth.", "এটা চেষ্টা করে দেখতে পারেন, দাঁত শক্ত রাখে।"], ["You should put a Band-Aid on it.", "এতে একটা ব্যান্ডেড লাগানো উচিত।"]],
      err: [["Can I to have some honey?", "Can I have some honey?", "modal-এর পরে to নয়।"], ["You may tries this.", "You may try this.", "modal-এর পরে মূলরূপ।"]],
      drill: [["অনুরোধ বানাও: give me a bottle of cough syrup", "Could you give me a bottle of cough syrup, please?"], ["পরামর্শ দাও (dry skin): use olive oil", "You should use olive oil."]] },
    { t: "পরিমাণের শব্দ (containers)",
      use: "uncountable বা প্যাকেটের জিনিস গুনতে a + container + of।",
      pts: ["a tube of ointment / toothpaste", "a bottle of aspirin / syrup / water", "a box of bandages / tissues", "a can of foot spray / coke", "a package/packet of tissues / biscuits"],
      drill: [["a ___ of honey (বয়াম)", "jar"], ["a ___ of cough syrup", "bottle"]] }
  ],
  solve: [
    { k: "A", q: "ছবির সাথে নাম মেলাও (বইয়ের ক্রমে: বাঁ কলাম ওপর থেকে, তারপর ডান কলাম)", ol: true,
      a: ["পাতাসহ ডাল → neem", "বাটিতে হলুদের গুঁড়া → turmeric", "প্লাস্টিকের বোতলে জীবাণুনাশক → savlon", "কাচের বয়াম → honey", "সাদা ওষুধের বোতল → antacid", "পাতাসহ গাছ → holy basil/tulsi", "লম্বা পুরু পাতার গাছ → aloe vera", "ট্যাবলেটের পাতা → paracetamol"],
      note: "বইয়ের ছবিগুলো সাদাকালো ও অস্পষ্ট; বিশেষ করে নিম আর তুলসী একটু মিলে যেতে পারে। পাতার আকার দেখে মিলাও — তুলসীর পাতা ছোট ও খাঁজকাটা, নিমের পাতা সরু ও করাতের মতো।" },
    { k: "B1", q: "প্রাকৃতিক প্রতিকার আর রাসায়নিক আলাদা করো", ol: true,
      a: ["Column A (Natural cures): honey, neem, holy basil/tulsi, turmeric, aloe vera, garlic, marigold, cold water", "Column B (Chemicals): savlon, paracetamol, antacid, ointment"] },
    { k: "B2", q: "অনুচ্ছেদ থেকে প্রশ্নের উত্তর", ol: true,
      a: ["Natural cures are made of natural things, most often herbs and plants.", "No, herbal cures are not modern inventions. History tells us that people used them in different ages, and they were used in ancient civilisations. Some of those old systems are still practised today.", "The ancient civilisations of India, China, Greece, Egypt and Rome are known for herbal treatments.", "Honey and tulsi leaves are used for a cold. We can also add lemon juice with hot water and honey, or ginger tea.", "Garlic, neem and turmeric are used for skin problems."] },
    { k: "C", q: "box-এর শব্দ দিয়ে পরিমাণ পূরণ করো ও বাক্য লেখো", ol: true,
      a: ["a tube of ointment — Please buy a tube of ointment for the burn.", "a bottle of aspirin — There is a bottle of aspirin in the first-aid box.", "a box of bandage — The nurse opened a box of bandage.", "a can of foot spray — My uncle bought a can of foot spray.", "a package of tissue — I always keep a package of tissue in my bag."] },
    { k: "D1", q: "চারটি পরিস্থিতির সংলাপ (নমুনা)", ol: true,
      a: ["A: Good morning. Could you give me a good toothpaste? I want my teeth to be strong. — B: Sure. You may try this one. It has calcium and fluoride. — A: Thank you. I'll take it.", "A: Do you have any mosquito cream? — B: Sorry, we don't have any cream, but we have a mosquito spray. It works well too. — A: OK, I'll take the spray.", "A: I have slightly cut my finger. Can I have something to put on it? — B: You should put a Bandaid on it. Here you are. — A: Thanks.", "A: My mother has a headache. Can you give me a medicine for her? — B: You may try Vicks. Rub a little on her forehead. If the headache continues, she should see a doctor. — A: Thank you."] },
    { k: "E1", q: "শব্দগুলোর অর্থ (পাঠে যেভাবে এসেছে)", ol: true,
      a: ["ginger — আদা", "resistance — রোগ প্রতিরোধ ক্ষমতা", "clove — লবঙ্গ (রসুনের ক্ষেত্রে ‘কোয়া’)", "garlic — রসুন", "pepper — গোলমরিচ", "cinnamon — দারুচিনি", "sensitive — শিরশিরে, সংবেদনশীল", "munch — আলতো করে চিবানো", "pinch — এক চিমটি"] },
    { k: "E2", q: "বইয়ের বাইরের কয়েকটি ঘরোয়া প্রতিকার (বড়দের কাছ থেকে জেনে তালিকা)", ol: true,
      a: ["Diarrhoea → oral saline and green coconut water", "Indigestion → a little ajwain (জোয়ান) with warm water", "Sore throat → gargling with warm salt water", "Mosquito bite → applying cold water or a little lemon juice", "Small cuts → washing with clean water and applying turmeric paste"],
      note: CARE }
  ],
  more: [
    { k: "১", q: "প্রাকৃতিক (N) না রাসায়নিক (C)?", ol: true, items: ["clove", "antiseptic cream", "lemon juice", "cough syrup", "neem leaves"],
      a: ["N", "C", "N", "C", "N"] },
    { k: "২", q: "container শব্দ বসাও (bottle, tube, box, jar, packet):", ol: true,
      items: ["a ___ of jam", "a ___ of toothpaste", "a ___ of chocolates", "a ___ of mineral water", "a ___ of biscuits"],
      a: ["jar", "tube", "box", "bottle", "packet"] },
    { k: "৩", q: "সমস্যার সাথে ঘরোয়া প্রতিকার মেলাও (বইয়ের E অংশ অনুযায়ী):", ol: true,
      items: ["children's cough", "common cold", "toothache", "headache from cold winds"],
      a: ["tulsi juice with honey", "lemon juice, hot water and honey", "a clove kept between the aching teeth", "a paste of cinnamon on the forehead"] },
    { k: "৪", q: "ফার্মেসিতে মাথাব্যথার ওষুধ কেনার ৬ লাইনের সংলাপ লেখো (নমুনা)",
      a: ["Pharmacist: Good evening. Can I help you?", "Me: Yes, please. Do you have anything for a headache?", "Pharmacist: You may take paracetamol. Is it for you?", "Me: It's for my father. How much is a strip?", "Pharmacist: Twelve taka a strip. He should take it after food.", "Me: Thank you. I'll take one strip."] }
  ],
  tale: {
    title: "Grandma's Green Box", bnTitle: "দাদির সবুজ বাক্স",
    en: ["Every summer, Arpita visits her grandmother in a village near Kushtia. Grandma has a green wooden box in her kitchen. Inside it are dry tulsi leaves, cloves, cinnamon sticks, a jar of honey and a small bottle of mustard oil.",
      "One evening, Arpita's little cousin Bappi touched a hot pan and cried loudly. Grandma quickly held his hand under cold running water. Then she cut a fresh aloe vera leaf from the yard and gently put the cool gel on the burn. Soon Bappi stopped crying.",
      "The next morning, Arpita woke up with a sore throat. Grandma opened her green box. She mixed two spoons of tulsi juice with a spoon of honey. \"Drink this, and gargle with warm salt water,\" she said. By the afternoon Arpita felt much better.",
      "\"Grandma, your box is like a pharmacy!\" Arpita laughed. Grandma smiled. \"These remedies came to me from my mother. But remember, dear, if a fever stays or a pain grows, we must go to the doctor. Nature helps, and doctors help too.\"",
      "When Arpita returned to Dhaka, she made a small green box of her own — and wrote Grandma's advice on the lid."],
    bn: ["প্রতি গ্রীষ্মে অর্পিতা কুষ্টিয়ার কাছে এক গ্রামে দাদির কাছে বেড়াতে যায়। দাদির রান্নাঘরে একটা সবুজ কাঠের বাক্স। ভেতরে শুকনো তুলসীপাতা, লবঙ্গ, দারুচিনি, এক বয়াম মধু আর ছোট এক বোতল সরিষার তেল।",
      "এক সন্ধ্যায় অর্পিতার ছোট চাচাতো ভাই বাপ্পি গরম কড়াই ছুঁয়ে জোরে কেঁদে উঠল। দাদি দ্রুত তার হাত কলের ঠান্ডা পানির নিচে ধরলেন। তারপর উঠোন থেকে টাটকা অ্যালোভেরার পাতা কেটে ঠান্ডা জেল আলতো করে পোড়া জায়গায় লাগালেন। একটু পরেই বাপ্পির কান্না থামল।",
      "পরদিন সকালে অর্পিতার গলাব্যথা নিয়ে ঘুম ভাঙল। দাদি সবুজ বাক্স খুললেন। দুই চামচ তুলসীর রসের সাথে এক চামচ মধু মেশালেন। বললেন, \"এটা খাও, আর গরম লবণ-পানিতে গড়গড়া করো।\" বিকেলের মধ্যে অর্পিতার অনেক ভালো লাগল।",
      "\"দাদি, তোমার বাক্সটা তো একটা ফার্মেসি!\" হাসল অর্পিতা। দাদি হেসে বললেন, \"এই প্রতিকারগুলো আমি পেয়েছি আমার মায়ের কাছ থেকে। কিন্তু মনে রেখো সোনা, জ্বর না ছাড়লে বা ব্যথা বাড়লে ডাক্তারের কাছে যেতেই হবে। প্রকৃতিও সাহায্য করে, ডাক্তারও করেন।\"",
      "ঢাকায় ফিরে অর্পিতা নিজের জন্য একটা ছোট সবুজ বাক্স বানাল — আর ঢাকনায় লিখে রাখল দাদির উপদেশ।"],
    words: [["mustard oil", "সরিষার তেল"], ["gel", "জেল, আঠালো রস"], ["sore throat", "গলাব্যথা"], ["lid", "ঢাকনা"]],
    qs: [["What does Grandma keep in her green box?", "Dry tulsi leaves, cloves, cinnamon sticks, a jar of honey and a small bottle of mustard oil."], ["How did Grandma treat Bappi's burn?", "She held his hand under cold running water and then put fresh aloe vera gel on the burn."], ["What did Grandma give Arpita for her sore throat?", "Tulsi juice with honey, and she told her to gargle with warm salt water."], ["What important advice did Grandma give?", "If a fever stays or a pain grows, we must go to the doctor."], ["গল্পের কোন দুটি প্রতিকার বইয়ের B অনুচ্ছেদেও আছে?", "পোড়ায় ঠান্ডা পানি ও অ্যালোভেরা, আর ঠান্ডা-কাশিতে তুলসী ও মধু।"]],
    link: "বইয়ের ‘ডাক্তারের মলম বনাম দাদির অ্যালোভেরা’ এখানে এক গল্পে — আর শেষে মনে করিয়ে দেওয়া, প্রকৃতি আর ডাক্তার দুজনেরই প্রয়োজন।"
  },
  exam: {
    intro: EXAM_INTRO,
    parts: [
      { h: "Part A: Reading (Seen) — পাঠ্যবইয়ের Lesson 10, অংশ B", items: [
        { no: 1, t: "Choose the correct answer from the alternatives.", m: "1 × 6 = 6", note: "পাঠ্যবইয়ের পৃষ্ঠা ৩৪-এর অনুচ্ছেদ পড়ে উত্তর দাও।",
          qs: ["People are now turning to — (a) chemical medicines (b) natural cures (c) surgery (d) injections", "Natural cures are mostly made of — (a) metals (b) herbs and plants (c) plastic (d) salt", "Herbal medicine was used in ancient — (a) America (b) Australia (c) Egypt (d) Japan", "For a minor burn, grandma may use — (a) savlon (b) aloe vera (c) paracetamol (d) antacid", "Rural people use ___ to cure skin problems. (a) neem (b) sugar (c) milk (d) lemon", "Natural remedies are — (a) costly (b) hard to get (c) cheap (d) harmful"],
          ans: ["(b) natural cures", "(b) herbs and plants", "(c) Egypt", "(b) aloe vera", "(a) neem", "(c) cheap"] },
        { no: 2, t: "Answer the following questions.", m: "2 × 5 = 10",
          qs: ["How are people changing their attitude towards medicine?", "Are herbal remedies something new? Why?", "What do grandmas give children for a cold?", "What do grown-ups put on a minor cut?", "Why do people like natural remedies?"],
          ans: ["They are slowly turning more and more to natural cures.", "No. People used them in different ages, and ancient civilisations like India, China, Greece, Egypt and Rome used herbal medicines.", "They give them honey and tulsi leaves.", "They may put turmeric, marigold or aloe vera on it.", "Because they are easy to get, cheap and most often have no side effects."] },
        { no: 3, t: "Fill in the gaps with the words from the box. (There are more words than needed.)", m: "1 × 5 = 5", box: "herbs, ancient, cheap, ointment, generations, chemicals, burn",
          text: "Natural cures are made from (a) ___ and plants. They were used in (b) ___ civilisations. These systems have come down through (c) ___. For a minor (d) ___, a doctor may prescribe a tube of (e) ___.",
          ans: ["herbs", "ancient", "generations", "burn", "ointment"] }
      ] },
      { h: "Part A: Reading (Unseen) — নিচের অনুচ্ছেদ পড়ে ৪ থেকে ৮ নম্বর প্রশ্নের উত্তর দাও", items: [
        { no: 4, t: "Read the text and fill in the table.", m: "1 × 5 = 5",
          text: "Neem is often called the ‘village pharmacy’ of South Asia. It is a tall evergreen tree that grows easily in hot, dry places. Almost every part of the tree is useful. People use neem twigs to clean their teeth. Neem leaves are boiled in water for bathing to cure itching and other skin problems. Neem oil is used in soaps and creams. Farmers also use neem leaves to keep insects away from stored rice.",
          qs: ["Other name of neem → (a) ___", "Type of tree → (b) ___", "Use of twigs → (c) ___", "Use of boiled leaves → (d) ___", "Use by farmers → (e) ___"],
          ans: ["(a) the village pharmacy of South Asia", "(b) a tall evergreen tree", "(c) to clean teeth", "(d) bathing to cure itching and skin problems", "(e) to keep insects away from stored rice"] },
        { no: 5, t: "Write True or False. If false, give the correct answer.", m: "1 × 5 = 5",
          qs: ["Neem grows only in cold places.", "Almost every part of the neem tree is useful.", "Neem oil is used in soaps.", "Neem leaves are boiled to make tea for headaches.", "Farmers use neem leaves to protect stored rice."],
          ans: ["False. It grows easily in hot, dry places.", "True.", "True.", "False. They are boiled in water for bathing to cure skin problems.", "True."] },
        { no: 6, t: "Match the parts of sentences in column A with column B.", m: "1 × 4 = 4",
          qs: ["Neem is called | (a) to clean their teeth.", "People use neem twigs | (b) in soaps and creams.", "Neem oil is used | (c) the village pharmacy.", "Neem leaves keep insects | (d) away from stored rice."],
          ans: ["Neem is called the village pharmacy.", "People use neem twigs to clean their teeth.", "Neem oil is used in soaps and creams.", "Neem leaves keep insects away from stored rice."] },
        { no: 7, t: "Write a summary of the text in your own words (about 35 words).", m: "5",
          ans: ["Neem, known as South Asia's village pharmacy, is an evergreen tree of hot, dry areas. Its twigs clean teeth, its boiled leaves treat skin problems, its oil goes into soaps, and farmers use its leaves to protect stored rice."] },
        { no: 8, t: "Rearrange the sentences to make a meaningful dialogue.", m: "1 × 6 = 6",
          qs: ["(a) You may try this cough syrup.", "(b) Good morning. Can I help you?", "(c) How much is it?", "(d) Yes, please. Do you have anything for a cough?", "(e) Eighty-five taka.", "(f) Here you are. Thank you."],
          ans: ["(b) → (d) → (a) → (c) → (e) → (f)"] }
      ] },
      { h: "Part B: Writing", items: [
        { no: 9, t: "Write a paragraph on ‘Home Remedies’ answering: What are they? Who uses them? Give some examples. What are their advantages? When should we see a doctor?", m: "10",
          ans: ["Home remedies are simple treatments made from things found at home, like herbs, spices and fruits. In our country, grandmothers and village people use them for common health problems. For example, honey and tulsi leaves are given for a cold and cough, a clove is kept on an aching tooth, and aloe vera or cold water is used for minor burns. Turmeric and neem are used for cuts and skin problems. Home remedies are cheap, easy to find and usually have no side effects. These remedies have come down from our forefathers. But they are useful only for minor problems. If an illness becomes serious or lasts long, we must see a doctor without delay."] },
        { no: 10, t: "Write a dialogue between you and a pharmacist about buying something for a cold.", m: "10",
          ans: ["Pharmacist: Good evening. How can I help you?", "Me: Good evening. I have a bad cold. Do you have anything for it?", "Pharmacist: Do you have a fever too?", "Me: No, only a runny nose and a sore throat.", "Pharmacist: You may take this antihistamine tablet at night. And you should drink lemon juice with warm water and honey.", "Me: Can I have some throat lozenges too?", "Pharmacist: Sure. Here is a packet.", "Me: How much is it altogether?", "Pharmacist: That's sixty taka altogether.", "Me: Here you are. Thank you.", "Pharmacist: You're welcome. If it gets worse, please see a doctor."] }
      ] },
      { h: "দ্বিতীয় পত্র (Grammar)", items: [
        { no: 11, t: "Fill in the gaps with can, could, may or should.", m: "1 × 4 = 4",
          text: "A: (a) ___ I have a bottle of cough syrup, please? B: Sure. You (b) ___ also try ginger tea. A: My brother has a toothache. B: He (c) ___ see a dentist. A: (d) ___ you show me some bandages?",
          ans: ["Could / Can", "may / can", "should", "Could / Can"] },
        { no: 12, t: "Write the Bangla meanings.", m: "1 × 4 = 4",
          qs: ["remedy", "side effect", "resistance", "prescribe"],
          ans: ["প্রতিকার", "পার্শ্বপ্রতিক্রিয়া", "রোগ প্রতিরোধ ক্ষমতা", "ওষুধ লিখে দেওয়া"] }
      ] }
    ]
  }
});

/* ═══════════════ Lesson 11: Are You Listening?-1 ═══════════════ */
if (U[11]) Object.assign(U[11], {
  theme: {
    name: "শব্দের জোড়া-বাগান",
    line: "pen আর pain, wet আর wait, man আর mane — শুনতে প্রায় এক, কিন্তু মাঝের স্বরধ্বনি একটু বদলালেই অর্থ পুরো আলাদা।",
    pal: { ink: "#3b4cc0", "ink-2": "#25318a", accent: "#f2a516", "accent-soft": "#fdf0d4", wash: "#eef0fc", stamp: "#e0557f" },
    svg: `<svg viewBox="0 0 480 260" role="img" aria-label="মাঝে বড় হেডফোন থেকে বেরোচ্ছে ঢেউখেলানো শব্দতরঙ্গ; চারপাশে জোড়ায় জোড়ায় কার্ড: pen ও pain, wet ও wait, test ও taste, man ও mane — বাঁয়ের কার্ড নীল /e/, ডানের কার্ড হলুদ /eɪ/">
  <rect width="480" height="260" fill="#f1f2fd"/>
  <g transform="translate(240 120)"><path d="M-50 10a50 50 0 0 1 100 0" fill="none" stroke="#25318a" stroke-width="10"/><rect x="-64" y="4" width="26" height="44" rx="10" fill="#3b4cc0"/><rect x="38" y="4" width="26" height="44" rx="10" fill="#3b4cc0"/>
  ${[1, 2, 3].map((i) => `<path d="M${-76 - i * 14} ${-6}q-10 32 0 64" fill="none" stroke="#3b4cc0" stroke-width="3" opacity="${1 - i * 0.25}"/><path d="M${76 + i * 14} ${-6}q10 32 0 64" fill="none" stroke="#f2a516" stroke-width="3" opacity="${1 - i * 0.25}"/>`).join("")}</g>
  ${[["pen", "pain", 30], ["wet", "wait", 86], ["test", "taste", 142], ["man", "mane", 198]].map(([a, b, y]) => `<g><rect x="20" y="${y}" width="84" height="40" rx="10" fill="#3b4cc0"/><text x="62" y="${y + 26}" text-anchor="middle" font-size="18" font-weight="900" fill="#fff" font-family="Nunito,sans-serif">${a}</text><rect x="376" y="${y}" width="84" height="40" rx="10" fill="#f2a516"/><text x="418" y="${y + 26}" text-anchor="middle" font-size="18" font-weight="900" fill="#25318a" font-family="Nunito,sans-serif">${b}</text></g>`).join("")}
  <text x="62" y="20" text-anchor="middle" font-size="13" font-weight="900" fill="#3b4cc0" font-family="Nunito,sans-serif">/e/</text>
  <text x="418" y="20" text-anchor="middle" font-size="13" font-weight="900" fill="#b57a00" font-family="Nunito,sans-serif">/eɪ/</text>
  <text x="240" y="232" text-anchor="middle" font-size="13" font-weight="800" fill="#25318a" font-family="Nunito,sans-serif">Listen carefully!</text>
</svg>`
  },
  concept: {
    intro: "শোনা আর উচ্চারণের লেসন — দুটি কাছাকাছি স্বরধ্বনি /e/ (pen) আর /eɪ/ (pain) চেনা, ঠিকভাবে বলা আর বানানে ‘e’ যোগ করলে কী বদলায় তা বোঝা।",
    cards: [
      ["👂", "A–A1: শব্দজোড়া শোনা", "shed–shade, pepper–paper, test–taste, wet–wait, pen–pain, man–mane — বাঁয়ের শব্দে ছোট /e/ (বা man-এ /æ/), ডানের শব্দে লম্বা দ্বিস্বর /eɪ/।"],
      ["🔁", "A2: বাক্যে অনুশীলন", "বেনু ও তার রুমমেটের ছোট গল্প — met, pens, friend-এ /e/; mate, papers, face, name, same, station, waiting-এ /eɪ/।"],
      ["🗣️", "A3: আরও জোড়া", "west–waste, debt–date, let–late, get–gate, tell–tail।"],
      ["✏️", "A4: শেষে ‘e’ যোগ", "can → cane, hat → hate, at → ate, Sam → same, mad → made — শেষে নীরব ‘e’ বসলে আগের a লম্বা /eɪ/ হয়ে যায়।"]
    ],
    big: "Magic ‘e’ নিয়ম: ব্যঞ্জনবর্ণের পরে শব্দের শেষে নীরব e এলে আগের স্বরবর্ণ নিজের নামের মতো উচ্চারিত হয় — a → ‘এই’ (cane, made, same)। আর ai, ay, a_e বানানে সাধারণত /eɪ/, e বা ea-তে প্রায়ই /e/।"
  },
  steps: [
    { k: "A", t: "ছবির সাথে শব্দজোড়া",
      bn: ["বইয়ে ছবিসহ ছয় জোড়া শব্দ। বাঁ দিকে: shed (ছাউনি — ছাউনির নিচে বসা মানুষ), pepper (ক্যাপসিকাম/মরিচ), test (পরীক্ষা লেখা), wet (ভেজা মেয়ে), pen (কলম), man (পুরুষ)। ডান দিকে: shade (গাছের ছায়া), paper (কাগজ), taste (খেয়ে স্বাদ নেওয়া), wait (বেঞ্চে অপেক্ষা), pain (ব্যথায় কাতর), mane (সিংহ বা ঘোড়ার কেশর)।",
        "শিক্ষক বা অডিও থেকে শুনে নিজে বলতে হবে। খেয়াল করো, বাঁয়ের শব্দগুলোর স্বর ছোট আর এক ধাক্কার, ডানেরগুলো লম্বা — ‘এ’ থেকে শুরু হয়ে ‘ই’-এর দিকে গড়িয়ে যায়।"],
      keys: [["shed /ʃed/ — shade /ʃeɪd/", "শেড — শেইড"], ["pen /pen/ — pain /peɪn/", "পেন — পেইন"], ["wet /wet/ — wait /weɪt/", "ওয়েট — ওয়েইট"], ["man /mæn/ — mane /meɪn/", "ম্যান — মেইন"]],
      note: "man-এর স্বর আসলে /æ/ (‘অ্যা’), /e/ নয় — তবু জোড়াটা দেখায় শেষে e যোগ হলে (mane) কীভাবে /eɪ/ হয়ে যায়।" },
    { k: "A1", t: "স্বরের পার্থক্য খোঁজা",
      bn: ["প্রশ্ন: বাঁ আর ডান কলামের শব্দের স্বরধ্বনিতে কোনো পার্থক্য পাচ্ছ? উত্তর হ্যাঁ — বাঁয়ে বিশুদ্ধ ছোট স্বর /e/, ডানে দ্বিস্বর (diphthong) /eɪ/। বানানেও সূত্র আছে: ডানের শব্দে a_e (shade, taste, mane), ai (wait, pain) বা a + একটি ব্যঞ্জন (paper)।"] },
    { k: "A2", t: "বাক্যে শব্দ বলো",
      bn: ["পাঁচ বাক্যের ছোট গল্প: বক্তা বইয়ের দোকানে বেনু আর তার রুমমেটের দেখা পায়, তারা কাগজ আর কলম কিনছিল। বক্তার বন্ধুর মুখ মনে আছে, নাম মনে নেই। সেদিনই আবার বাসস্টেশনে দেখা, তারা কয়েকজন বন্ধুর জন্য অপেক্ষা করছিল।",
        "দাগ দেওয়া শব্দগুলো সঠিক স্বরে বলতে হবে: /e/ — met, Benu, pens, friend, remember, again, friends; /eɪ/ — mate, papers, face, name, later, same, day, station, waiting।"] },
    { k: "A3", t: "আরও পাঁচ জোড়া",
      bn: ["west (পশ্চিম) – waste (অপচয়), debt (ঋণ; b নীরব) – date (তারিখ), let (দেওয়া/অনুমতি) – late (দেরি), get (পাওয়া) – gate (দরজা), tell (বলা) – tail (লেজ)। প্রতিটি জোড়া পাশাপাশি জোরে বলো, যেন শ্রোতা পার্থক্য বুঝতে পারে।"] },
    { k: "A4", t: "‘e’ যোগ করে নতুন শব্দ",
      bn: ["প্রতিটি বাক্যে একটি দাগ দেওয়া শব্দ আছে; তার শেষে ‘e’ যোগ করলে যে নতুন শব্দ হয়, সেটি বাক্যের ফাঁকে বসাতে হবে। প্রথমটি করে দেওয়া: Can → cane (ছড়ি/লাঠি)। বাকিগুলো: hat → hate, at → ate, Sam → same, mad → made।"] }
  ],
  make: [
    { w: "pain", bn: "ব্যথা", pat: "have a pain in + body part",
      ex: [["I have a pain in my back.", "আমার পিঠে ব্যথা।"]],
      task: "pain দিয়ে একটি বাক্য লেখো।", model: "He felt a sharp pain in his knee after the fall." },
    { w: "wait", bn: "অপেক্ষা করা", pat: "wait for + someone/something",
      ex: [["We waited for the bus for an hour.", "আমরা এক ঘণ্টা বাসের জন্য অপেক্ষা করলাম।"]],
      task: "wait দিয়ে একটি বাক্য লেখো।", model: "Please wait for me at the school gate." },
    { w: "taste", bn: "স্বাদ নেওয়া / স্বাদ", pat: "taste + food / food + tastes + adjective",
      ex: [["Taste this curry.", "এই তরকারিটা চেখে দেখো।"]],
      task: "taste দিয়ে একটি বাক্য লেখো।", model: "The green mango tastes sour." },
    { w: "shade", bn: "ছায়া", pat: "in the shade of + tree",
      ex: [["The cows were resting in the shade of a banyan tree.", "গরুগুলো বটগাছের ছায়ায় বিশ্রাম নিচ্ছিল।"]],
      task: "shade দিয়ে একটি বাক্য লেখো।", model: "We had lunch in the shade of a mango tree." },
    { w: "waste", bn: "অপচয় করা / বর্জ্য", pat: "waste + time/money/food",
      ex: [["Don't waste water.", "পানি অপচয় কোরো না।"]],
      task: "waste দিয়ে একটি উপদেশ লেখো।", model: "We should not waste food when many people are hungry." },
    { w: "debt", bn: "ঋণ, দেনা", pat: "be in debt / pay a debt (b নীরব: ‘ডেট’)",
      ex: [["He worked hard to pay his debt.", "দেনা শোধ করতে সে কঠোর পরিশ্রম করল।"]],
      task: "debt দিয়ে একটি বাক্য লেখো।", model: "The farmer is free from debt now." },
    { w: "hate", bn: "ঘৃণা করা, একদম অপছন্দ করা", pat: "hate + noun / to + verb / verb-ing",
      ex: [["I hate to wake up early on Fridays.", "শুক্রবারে ভোরে উঠতে আমার একদম ভালো লাগে না।"]],
      task: "hate দিয়ে একটি বাক্য লেখো।", model: "My sister hates cockroaches." },
    { w: "same", bn: "একই", pat: "the same + noun (as …)",
      ex: [["We read in the same class.", "আমরা একই ক্লাসে পড়ি।"]],
      task: "same দিয়ে একটি বাক্য লেখো।", model: "Rina and I were born on the same day." }
  ],
  grammar: [
    { t: "Magic ‘e’ (নীরব e) — বানান ও উচ্চারণ",
      use: "শব্দের শেষে নীরব e আগের স্বরবর্ণকে লম্বা করে, নিজে উচ্চারিত হয় না।",
      form: "a + ব্যঞ্জন → /æ/: can, hat, mad\na + ব্যঞ্জন + e → /eɪ/: cane, hate, made",
      pts: ["অন্য স্বরেও একই নিয়ম: kit → kite, hop → hope, cut → cute", "শব্দে e যোগ করলে অর্থ পুরো বদলে যায়, তাই বানানে সাবধান।"],
      ex: [["tap → tape", "কল → ফিতা"], ["plan → plane", "পরিকল্পনা → বিমান"], ["pan → pane", "কড়াই → জানালার কাচ"]],
      drill: [["e যোগ করে নতুন শব্দ: rat", "rate"], ["e যোগ করে নতুন শব্দ: fat", "fate"], ["e যোগ করে নতুন শব্দ: pin", "pine"]] },
    { t: "/e/ বনাম /eɪ/ — বানান দেখে চেনা",
      use: "সাধারণ সূত্র (ব্যতিক্রমও আছে)।",
      pts: ["/e/: e (pen, wet, tell), ea (head, bread), ie (friend)", "/eɪ/: a_e (date, gate), ai (wait, tail), ay (day, play), ea (great, break), ei/ey (eight, they)"],
      drill: [["কোন স্বর? rain", "/eɪ/"], ["কোন স্বর? bread", "/e/"], ["কোন স্বর? play", "/eɪ/"]] }
  ],
  solve: [
    { k: "A1", q: "বাঁ আর ডান কলামের স্বরধ্বনিতে কী পার্থক্য?",
      a: ["Yes, there is a difference. The words on the left have a short single vowel sound /e/ (shed, pepper, test, wet, pen; man has /æ/).", "The words on the right have a long double vowel sound /eɪ/ (shade, paper, taste, wait, pain, mane). It starts like ‘e’ and moves towards ‘i’."] },
    { k: "A2", q: "বাক্যে দাগ দেওয়া শব্দ সঠিক স্বরে বলা (কোন শব্দে কোন স্বর)", ol: true,
      a: ["/e/ শব্দ: met, Benu, pens, friend, remember, again, friends", "/eɪ/ শব্দ: room-mate, papers, face, name, later, same, day, station, waiting"],
      note: "বইয়ের ঠিক কোন শব্দে দাগ দেওয়া তা স্ক্যানে স্পষ্ট নয়; এখানে বাক্যগুলোর সব /e/ আর /eɪ/ শব্দ দেওয়া হলো, যাতে যেকোনোটি অনুশীলন করা যায়।" },
    { k: "A3", q: "শব্দজোড়ার উচ্চারণ ও অর্থ", ol: true,
      a: ["west /west/ পশ্চিম — waste /weɪst/ অপচয়", "debt /det/ ঋণ — date /deɪt/ তারিখ", "let /let/ দেওয়া — late /leɪt/ দেরি", "get /ɡet/ পাওয়া — gate /ɡeɪt/ ফটক", "tell /tel/ বলা — tail /teɪl/ লেজ"] },
    { k: "A4", q: "দাগ দেওয়া শব্দে ‘e’ যোগ করে শূন্যস্থান পূরণ", ol: true,
      a: ["a. Can you please buy me a new cane? (উদাহরণ)", "b. I hate to ask you, but can you buy me a hat, too?", "c. I lost both at the canteen where I ate lunch yesterday.", "d. Sam, my friend, was having lunch at the same canteen.", "e. He was mad at me because I made him go back and look for my things later."] }
  ],
  more: [
    { k: "১", q: "/e/ না /eɪ/?", ol: true, items: ["bed", "bake", "sell", "sail", "ten", "train"],
      a: ["/e/", "/eɪ/", "/e/", "/eɪ/", "/e/", "/eɪ/"] },
    { k: "২", q: "সঠিক শব্দ বেছে বাক্য পূর্ণ করো:", ol: true,
      items: ["Please ___ for me. (wet / wait)", "I have a ___ in my tooth. (pen / pain)", "Don't ___ your time. (west / waste)", "The dog wagged its ___. (tell / tail)", "Open the ___, please. (get / gate)"],
      a: ["wait", "pain", "waste", "tail", "gate"] },
    { k: "৩", q: "শেষে e যোগ করে নতুন শব্দ ও অর্থ লেখো:", ol: true, items: ["tap", "plan", "kit", "hop", "not"],
      a: ["tape — ফিতা", "plane — বিমান", "kite — ঘুড়ি", "hope — আশা", "note — চিরকুট/নোট"] },
    { k: "৪", q: "উচ্চারণ ঠিক রেখে জোরে পড়ো (tongue twister):",
      a: ["Ten men waited for the late train in the rain.", "/e/: ten, men — /eɪ/: waited, late, train, rain। প্রথমে ধীরে, তারপর দ্রুত বলো।"] }
  ],
  tale: {
    title: "The Pen and the Pain", bnTitle: "কলম আর ব্যথা",
    en: ["Jamal had just come to Dhaka from his village. His English was good, but sometimes he mixed up words that sounded almost the same.",
      "On his first day at school, he raised his hand. \"Sir, I have a pen in my head,\" he said. The whole class laughed. The teacher smiled and asked, \"A pen? Or a pain?\" Jamal's face turned red. \"A pain, sir. A headache!\"",
      "At tiffin time, his new friend Liza helped him. \"Listen,\" she said. \"Pen is short — pen. Pain is long — pa-in, like ‘a’ saying its own name.\" Jamal repeated: \"pen, pain, pen, pain.\"",
      "Liza gave him more pairs: wet and wait, test and taste, let and late. Every evening Jamal practised in front of a mirror. He even wrote a list and stuck it on his wall.",
      "A month later, the teacher asked, \"Who is late today?\" Jamal answered clearly, \"Nobody is late, sir. But I am waiting for the test results!\" The class clapped, and Liza gave him a thumbs-up."],
    bn: ["জামাল সবে গ্রাম থেকে ঢাকায় এসেছে। তার ইংরেজি ভালো, তবে মাঝে মাঝে প্রায় একই রকম শোনানো শব্দগুলো গুলিয়ে ফেলত।",
      "স্কুলের প্রথম দিন সে হাত তুলল। \"স্যার, আমার মাথায় একটা কলম (pen),\" বলল সে। পুরো ক্লাস হেসে উঠল। শিক্ষক হেসে জিজ্ঞেস করলেন, \"কলম? নাকি ব্যথা (pain)?\" জামালের মুখ লাল হয়ে গেল। \"ব্যথা, স্যার। মাথাব্যথা!\"",
      "টিফিনের সময় নতুন বন্ধু লিজা তাকে সাহায্য করল। বলল, \"শোনো, pen ছোট — পেন। pain লম্বা — পে-ইন, যেন ‘a’ নিজের নাম বলছে।\" জামাল বারবার বলল: \"পেন, পেইন, পেন, পেইন।\"",
      "লিজা তাকে আরও জোড়া দিল: wet আর wait, test আর taste, let আর late। প্রতি সন্ধ্যায় জামাল আয়নার সামনে অনুশীলন করত। এমনকি একটা তালিকা লিখে দেয়ালে সেঁটে দিল।",
      "এক মাস পর শিক্ষক জিজ্ঞেস করলেন, \"আজ কে দেরি (late) করেছে?\" জামাল স্পষ্ট উত্তর দিল, \"কেউ দেরি করেনি, স্যার। তবে আমি পরীক্ষার (test) ফলের জন্য অপেক্ষা (waiting) করছি!\" ক্লাস হাততালি দিল, আর লিজা বুড়ো আঙুল উঁচিয়ে বাহবা দিল।"],
    words: [["mix up", "গুলিয়ে ফেলা"], ["repeat", "পুনরাবৃত্তি করা"], ["mirror", "আয়না"], ["thumbs-up", "বুড়ো আঙুল তুলে বাহবা"]],
    qs: [["Why did the class laugh at Jamal?", "Because he said ‘pen’ instead of ‘pain’ — he meant he had a headache."], ["How did Liza explain the difference between pen and pain?", "She said pen is short, but pain is long, like ‘a’ saying its own name."], ["How did Jamal practise?", "He practised in front of a mirror every evening and stuck a list of word pairs on his wall."], ["Find two /eɪ/ words in Jamal's last answer.", "late, waiting (also ‘pain’ earlier)."], ["গল্পের শিক্ষা কী?", "উচ্চারণের ছোট পার্থক্যে অর্থ বদলে যায়; নিয়মিত শুনে আর বলে অনুশীলন করলে ভুল দূর হয়।"]],
    link: "Lesson 11-এর pen–pain, wet–wait, test–taste, let–late জোড়াগুলোই জামালের গল্পে — মজার ভুল থেকে সঠিক উচ্চারণে।"
  },
  exam: {
    intro: "এই লেসনটি শোনা ও উচ্চারণের, তাই পরীক্ষায় এ থেকে সাধারণত শব্দ চেনা, বানান ও শূন্যস্থান পূরণ ধরনের প্রশ্ন আসে। সাথে স্কুলের ধাঁচে একটি Unseen অনুচ্ছেদ ও লেখার প্রশ্ন দেওয়া হলো।",
    parts: [
      { h: "Part A: Seen — পাঠ্যবইয়ের Lesson 11", items: [
        { no: 1, t: "Choose the word that has a different vowel sound.", m: "1 × 5 = 5",
          qs: ["(a) pen (b) ten (c) pain (d) men", "(a) wait (b) late (c) gate (d) wet", "(a) tell (b) sell (c) tail (d) bell", "(a) paper (b) taste (c) shade (d) pepper", "(a) date (b) debt (c) let (d) get"],
          ans: ["(c) pain", "(d) wet", "(c) tail", "(d) pepper", "(a) date"] },
        { no: 2, t: "Add ‘e’ to the underlined word and fill in the gap with the new word.", m: "1 × 5 = 5",
          qs: ["I can't eat this. I ___ bitter gourd. (hat)", "Sam and I study in the ___ class. (Sam)", "Rafi ___ two bananas for breakfast. (at)", "Mother ___ a cake for my birthday. (mad)", "The old man walks with a ___. (can)"],
          ans: ["hate", "same", "ate", "made", "cane"] },
        { no: 3, t: "Write the meanings of the word pairs.", m: "1 × 4 = 4",
          qs: ["shed – shade", "west – waste", "tell – tail", "man – mane"],
          ans: ["ছাউনি – ছায়া", "পশ্চিম – অপচয়", "বলা – লেজ", "পুরুষ – কেশর"] }
      ] },
      { h: "Part A: Reading (Unseen) — নিচের অনুচ্ছেদ পড়ে ৪ থেকে ৭ নম্বর প্রশ্নের উত্তর দাও", items: [
        { no: 4, t: "Read the text and fill in the table.", m: "1 × 5 = 5",
          text: "Every Thursday, Ms. Shirin runs an English club at Comilla Zilla School. About thirty students join it. They play listening games, read poems aloud and practise tongue twisters. Last week they practised the sounds in ‘pen’ and ‘pain’. The best speaker of the week gets a small storybook as a prize. This week the prize went to Tanvir of Class Six.",
          qs: ["Day of the club → (a) ___", "Club leader → (b) ___", "Number of members → (c) ___", "Last week's practice → (d) ___", "This week's winner → (e) ___"],
          ans: ["(a) Thursday", "(b) Ms. Shirin", "(c) about thirty", "(d) the sounds in ‘pen’ and ‘pain’", "(e) Tanvir of Class Six"] },
        { no: 5, t: "Write True or False. If false, give the correct answer.", m: "1 × 5 = 5",
          qs: ["The club meets every Friday.", "Students read poems aloud in the club.", "The best speaker gets a pen as a prize.", "Last week they practised ‘pen’ and ‘pain’.", "Tanvir reads in Class Seven."],
          ans: ["False. It meets every Thursday.", "True.", "False. The best speaker gets a small storybook.", "True.", "False. Tanvir reads in Class Six."] },
        { no: 6, t: "Answer the following questions.", m: "2 × 2 = 4",
          qs: ["What do the students do in the English club?", "Why do you think such clubs are useful?"],
          ans: ["They play listening games, read poems aloud and practise tongue twisters.", "Such clubs help students to listen carefully, speak English with correct pronunciation and gain confidence."] },
        { no: 7, t: "Rearrange the sentences to make a meaningful paragraph.", m: "1 × 5 = 5",
          qs: ["(a) Then we repeated the words after her.", "(b) Our teacher played some word pairs on her phone.", "(c) Finally, we made sentences with them.", "(d) Yesterday we had a listening class.", "(e) First, we listened carefully."],
          ans: ["(d) → (b) → (e) → (a) → (c)"] }
      ] },
      { h: "Part B: Writing", items: [
        { no: 8, t: "Write a paragraph on ‘How I Can Improve My English Pronunciation’.", m: "10",
          ans: ["Good pronunciation helps us speak clearly and be understood. I can improve my English pronunciation in several ways. First, I will listen carefully to my teacher, to English news and to audio stories, and repeat the words after them. Second, I will practise word pairs like pen–pain and wet–wait, because a small change in a vowel can change the meaning. Third, I will read aloud for ten minutes every day and record my voice on a phone to check my mistakes. I will also use a dictionary to learn the correct stress of new words. Finally, I will speak English with my friends in our English club. If I practise regularly, I am sure my pronunciation will improve."] }
      ] },
      { h: "দ্বিতীয় পত্র (Grammar)", items: [
        { no: 9, t: "Correct the spelling mistakes.", m: "1 × 4 = 4",
          text: "We wated for the trane. It was lait. We had a long tim to wait at the stashon.",
          ans: ["waited", "train", "late", "station (এবং tim → time)"] }
      ] }
    ]
  }
});

/* ═══════════════ Lesson 12: An Unseen Beauty of Bangladesh ═══════════════ */
if (U[12]) Object.assign(U[12], {
  theme: {
    name: "সোমেশ্বরীর নীল পানি",
    line: "সীমান্তের ওপারে মেঘালয়ের পাহাড়, সামনে সাদা চীনামাটির টিলা, তার কোলে নীলচে-সবুজ জল আর স্বচ্ছ সোমেশ্বরী — বিরিশিরির অদেখা সৌন্দর্য।",
    pal: { ink: "#1e6e9e", "ink-2": "#134a6b", accent: "#e7a33e", "accent-soft": "#fcefd9", wash: "#e8f3f9", stamp: "#3d8b4f" },
    svg: `<svg viewBox="0 0 480 260" role="img" aria-label="পেছনে নীলচে ঢেউখেলানো পাহাড়সারি; মাঝে সাদা-গোলাপি চীনামাটির টিলা, তার নিচে গাঢ় নীল-সবুজ পানির হ্রদ; সামনে স্বচ্ছ নদীতে একটি নৌকা, তীরে শালগাছ আর একটি রিকশা">
  <rect width="480" height="260" fill="#e8f4fb"/><circle cx="410" cy="40" r="22" fill="#ffd56b"/>
  <path d="M0 110q60-60 120-20t120-30 120 20 120-30v60H0z" fill="#8fb3cc"/>
  <path d="M0 130q80-40 160-10t160-20 160 10v40H0z" fill="#6f98b5"/>
  <path d="M150 170q40-70 90-80t90 80z" fill="#f4ece6"/><path d="M190 170q20-40 50-46t50 46z" fill="#e8d6cc"/>
  <ellipse cx="240" cy="176" rx="96" ry="16" fill="#1f8a8a"/><ellipse cx="240" cy="174" rx="70" ry="8" fill="#2fb3a8" opacity=".7"/>
  <rect y="186" width="480" height="74" fill="#9fd38a"/>
  <path d="M0 214q120-14 240 0t240 0v22q-120 14-240 0t-240 0z" fill="#9fd8e8"/><path d="M40 222h40M200 226h50M360 220h40" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
  <g transform="translate(300 206)"><path d="M0 10q30 10 60 0l-6 10q-24 6-48 0z" fill="#6b4226"/><path d="M30 10v-26" stroke="#4a2e1a" stroke-width="3"/><path d="M32-14q18 10 12 24H32z" fill="#e7a33e"/></g>
  ${[30, 70, 420, 455].map((x) => `<g><path d="M${x} 196v-34" stroke="#5b3a22" stroke-width="5"/><ellipse cx="${x}" cy="156" rx="16" ry="22" fill="#3f7d3a"/></g>`).join("")}
  <g transform="translate(110 236)"><circle cx="0" cy="12" r="8" fill="none" stroke="#333" stroke-width="3"/><circle cx="34" cy="12" r="8" fill="none" stroke="#333" stroke-width="3"/><path d="M0 12h34M14 12l6-16h14" stroke="#333" stroke-width="3" fill="none"/><path d="M20-14h20v12H20z" fill="#e7a33e"/></g>
</svg>`
  },
  concept: {
    intro: "অল্প-চেনা একটি পর্যটনকেন্দ্রের বর্ণনা পড়া — কোথায়, কী দেখার আছে, কারা থাকে, কীভাবে যেতে হয় — আর নিজে একটি দর্শনীয় স্থানের বর্ণনা লেখা।",
    cards: [
      ["🧭", "A: আলোচনা", "কোনো পর্যটনকেন্দ্রে গিয়েছ কি? কী দেখেছ? না গেলে কোথায় যেতে চাও? বেড়াতে গিয়ে কী করতে ভালো লাগে — দেখা, ছবি তোলা, পিকনিক, কেনাকাটা, স্মারক সংগ্রহ।"],
      ["🏞️", "B: বিরিশিরির বর্ণনা", "নেত্রকোনার দুর্গাপুরে, ঢাকা থেকে প্রায় ১৭০ কিমি উত্তরে সুসং দুর্গাপুর। স্বচ্ছ সোমেশ্বরী নদী, গারো পাহাড়, চীনামাটির টিলা, নীল জলের উপত্যকা, পরিত্যক্ত কয়লাখনি আর কংস নদী।"],
      ["🪘", "মানুষ ও সংস্কৃতি", "এখানে হাজং, গারো (আচিক/মান্দি) ইত্যাদি ক্ষুদ্র নৃগোষ্ঠীর বাস; দুর্গাপুরের কালচারাল একাডেমি তাদের সংস্কৃতি সংরক্ষণ ও প্রচার করে।"],
      ["🚌", "B1–D: যাতায়াত ও লেখা", "ঢাকার মহাখালী থেকে সরাসরি বাসে ৫–৬ ঘণ্টা, শহরে ঘোরার জন্য রিকশা। শেষে শব্দগুচ্ছের অর্থ মেলানো আর নিজের জানা কোনো দর্শনীয় স্থান নিয়ে লেখা।"]
    ],
    big: "কোনো স্থানের বর্ণনার কাঠামো: অবস্থান ও দূরত্ব → প্রাকৃতিক সৌন্দর্য → প্রধান আকর্ষণ → মানুষ ও সংস্কৃতি → কীভাবে যাবে → শেষ অনুভূতি। Is there …? / Are there any …? দিয়ে কোনো জায়গার জিনিস সম্পর্কে প্রশ্ন করা যায়।"
  },
  steps: [
    { k: "A", t: "বেড়ানোর গল্প দিয়ে শুরু",
      bn: ["জোড়ায় আলোচনা: বাংলাদেশের কোনো মজার পর্যটনকেন্দ্রে গেছ কি না, গেলে সেখানে বিশেষ কী দেখেছ; না গেলে কোথায় যেতে চাও আর সেখানে কী দেখবে। তারপর তালিকা থেকে বলতে হবে বেড়াতে গিয়ে কোন কাজগুলো করতে চাও।"] },
    { k: "B (১ম অনুচ্ছেদ)", t: "ছোট দেশ, অসীম সৌন্দর্য",
      bn: ["বাংলাদেশ ছোট দেশ হলেও প্রকৃতির অফুরন্ত সৌন্দর্যে ভরা। চোখ জুড়ানো জায়গাগুলোর মাত্র কয়েকটি আমরা চিনি; সবুজ, দূরের গ্রামাঞ্চলে আরও অনেক জায়গা রয়ে গেছে, যেগুলো আমাদের কাছে কম পরিচিত। বিরিশিরির সুসং দুর্গাপুর তেমনই একটি জায়গা।"],
      keys: [["Bangladesh is gifted with unlimited natural attractions.", "বাংলাদেশ অফুরন্ত প্রাকৃতিক সৌন্দর্যে সমৃদ্ধ।"]] },
    { k: "B (২য় অনুচ্ছেদ)", t: "প্রকৃতির রূপ",
      bn: ["সুসং দুর্গাপুরের দৃশ্য অসাধারণ। জায়গাটি স্ফটিকের মতো স্বচ্ছ সোমেশ্বরী নদীর তীরে, গারো পাহাড়ের কাছে; এখান থেকে ভারতের মেঘালয় রাজ্যের পাহাড় দেখা যায়। এই ছোট গ্রামীণ এলাকায় প্রকৃতি যেন তার মহিমা মেলে ধরেছে।",
        "এখানে দেখা যায় আকাশে হেলান দেওয়া চীনামাটির পাহাড়, ছবির মতো পাহাড়ি উপত্যকার নীল পানি, সোমেশ্বরীর শান্ত প্রবাহ আর পরিত্যক্ত কয়লাখনি। কংস নামে আরেকটি নদী আছে, যাকে পুরনো সোমেশ্বরীও বলে।"],
      keys: [["It is located on the bank of crystal clear Someshwari river.", "এটি স্ফটিকস্বচ্ছ সোমেশ্বরী নদীর তীরে অবস্থিত।"], ["You can see the hills of Meghalaya from here.", "এখান থেকে মেঘালয়ের পাহাড় দেখা যায়।"]] },
    { k: "B (৩য় অনুচ্ছেদ)", t: "অবস্থান ও মানুষ",
      bn: ["সুসং দুর্গাপুর নেত্রকোনা জেলায়, ঢাকা থেকে প্রায় ১৭০ কিলোমিটার উত্তরে। প্রাকৃতিক সৌন্দর্যের পাশাপাশি এটি হাজং, গারো, আচিক ও মান্দি — বিভিন্ন ক্ষুদ্র নৃগোষ্ঠীর আবাস। দুর্গাপুরের কালচারাল একাডেমি এই জনগোষ্ঠীগুলোর সংস্কৃতি ও ঐতিহ্য সংরক্ষণ ও প্রচারের দায়িত্বে আছে।"],
      note: "বইয়ে গোষ্ঠীগুলোর নাম যেভাবে আছে সেভাবেই রাখা হলো; ‘আচিক’ ও ‘মান্দি’ গারোদের নিজেদের ভাষায় নিজেদের পরিচয়বাচক নাম হিসেবেও ব্যবহৃত হয়।" },
    { k: "B (৪র্থ অনুচ্ছেদ)", t: "প্রধান আকর্ষণ",
      bn: ["বিরিশিরির প্রধান আকর্ষণ দুর্গাপুরের চীনামাটির পাহাড় আর সোমেশ্বরীর তীরের মনোরম দৃশ্য। ঋতু বদলের সাথে নদীর রংও বদলায়। অন্য আকর্ষণের মধ্যে আছে সুসং রাজার বাড়ি, দশভুজা মন্দির, কমলার বাগান, শালবন, আর রামকৃষ্ণ ও লোকনাথ বাবার মন্দির।"],
      keys: [["The river changes its colour as the seasons change.", "ঋতু বদলের সাথে নদী তার রং বদলায়।"]] },
    { k: "B (৫ম অনুচ্ছেদ)", t: "কীভাবে যাবে",
      bn: ["ঢাকা থেকে সড়কপথে যাওয়াই সবচেয়ে ভালো। মহাখালী বাসস্ট্যান্ড থেকে বিরিশিরির সরাসরি বাস পাওয়া যায়; সাধারণত ৫–৬ ঘণ্টা লাগে। সেখানে পৌঁছে রিকশায় শহর ঘোরা যায় — রিকশাচালকেরা সব জায়গা ভালো চেনেন।"],
      keys: [["It usually takes 5 to 6 hours to get there.", "সেখানে পৌঁছাতে সাধারণত ৫–৬ ঘণ্টা লাগে।"]] },
    { k: "B1–D", t: "অনুশীলনীগুলো",
      bn: ["B1: Is there / Are there any দিয়ে বিরিশিরি নিয়ে সংলাপ পূর্ণ করে অভিনয়। B2: পাঁচটি প্রশ্নে আলোচনা। C: সাতটি শব্দগুচ্ছের সাথে অর্থ মেলানো (একটি অর্থ বাড়তি)। D: নিজের জানা একটি পর্যটনকেন্দ্র নিয়ে অনুচ্ছেদ লেখা।"],
      note: "বইয়ে নদীর নাম কোথাও Someshwari, কোথাও Shomeshwari লেখা — একই নদী।" }
  ],
  make: [
    { w: "attraction", bn: "আকর্ষণ, দর্শনীয় জিনিস", pat: "a (main/tourist) attraction",
      ex: [["The sea beach is the main attraction of Cox's Bazar.", "সমুদ্রসৈকত কক্সবাজারের প্রধান আকর্ষণ।"]],
      task: "attraction দিয়ে একটি বাক্য লেখো।", model: "The Sundarbans is a great tourist attraction of Bangladesh." },
    { w: "remote", bn: "দূরবর্তী, প্রত্যন্ত", pat: "a remote + place",
      ex: [["They live in a remote village in the hills.", "তারা পাহাড়ের এক প্রত্যন্ত গ্রামে থাকে।"]],
      task: "remote দিয়ে একটি বাক্য লেখো।", model: "There is no hospital in that remote char area." },
    { w: "located", bn: "অবস্থিত", pat: "be located in/on/near + place",
      ex: [["Our school is located near the river.", "আমাদের স্কুল নদীর কাছে অবস্থিত।"]],
      task: "তোমার বাড়ি কোথায় অবস্থিত, লেখো।", model: "My house is located on the outskirts of Pabna town." },
    { w: "landscape", bn: "প্রাকৃতিক দৃশ্য, ভূদৃশ্য", pat: "a beautiful/rural landscape",
      ex: [["The landscape of Sylhet is full of tea gardens.", "সিলেটের দৃশ্যপট চা-বাগানে ভরা।"]],
      task: "landscape দিয়ে একটি বাক্য লেখো।", model: "The green landscape of our village looks beautiful after the rain." },
    { w: "crystal clear", bn: "স্ফটিকের মতো স্বচ্ছ", pat: "crystal clear + water/sky",
      ex: [["The water of the Jaflong river is crystal clear.", "জাফলংয়ের নদীর পানি স্ফটিকস্বচ্ছ।"]],
      task: "crystal clear দিয়ে একটি বাক্য লেখো।", model: "We could see the fish in the crystal clear water." },
    { w: "abandoned", bn: "পরিত্যক্ত", pat: "an abandoned + building/mine/house",
      ex: [["There is an abandoned house at the end of the road.", "রাস্তার শেষে একটা পরিত্যক্ত বাড়ি আছে।"]],
      task: "abandoned দিয়ে একটি বাক্য লেখো।", model: "Birds have made nests in the abandoned factory." },
    { w: "preserve", bn: "সংরক্ষণ করা", pat: "preserve + culture/tradition/food",
      ex: [["We should preserve our folk songs.", "আমাদের লোকগান সংরক্ষণ করা উচিত।"]],
      task: "preserve দিয়ে একটি বাক্য লেখো।", model: "Museums preserve the history of a nation." },
    { w: "indigenous", bn: "আদিবাসী, ক্ষুদ্র নৃগোষ্ঠীর", pat: "indigenous + people/groups/culture",
      ex: [["Many indigenous groups live in the hill districts.", "পার্বত্য জেলাগুলোতে অনেক ক্ষুদ্র নৃগোষ্ঠীর বাস।"]],
      task: "indigenous দিয়ে একটি বাক্য লেখো।", model: "The indigenous people of Birishiri have their own colourful festivals." }
  ],
  grammar: [
    { t: "Is there / Are there any …?",
      use: "কোনো জায়গায় কিছু আছে কি না জানতে আর উত্তর দিতে।",
      form: "Is there a/an + একবচন? — Yes, there is. / No, there isn't.\nAre there any + বহুবচন? — Yes, there are (some). / No, there aren't (any).",
      ex: [["Are there any rivers in Birishiri? — Yes, there are.", "বিরিশিরিতে কোনো নদী আছে? — হ্যাঁ, আছে।"], ["Is there a hill there? — Yes, there is.", "সেখানে কোনো পাহাড় আছে? — হ্যাঁ, আছে।"]],
      err: [["Are there any river?", "Are there any rivers?", "any-এর পরে বহুবচন।"], ["Is there any temples?", "Are there any temples?", "বহুবচনে Are।"]],
      drill: [["প্রশ্ন বানাও: orange gardens / in Birishiri", "Are there any orange gardens in Birishiri?"], ["ছোট উত্তর: Is there a museum? (না)", "No, there isn't."]] },
    { t: "Passive-এর সহজ রূপ: be + located/known/gifted",
      use: "বর্ণনায় প্রায়ই be + past participle আসে — কে করল তা গুরুত্বপূর্ণ নয়।",
      ex: [["It is located on the bank of a river.", "এটি নদীর তীরে অবস্থিত।"], ["Bangladesh is gifted with natural beauty.", "বাংলাদেশ প্রাকৃতিক সৌন্দর্যে সমৃদ্ধ।"], ["Kangsa is also known as old Someshwari.", "কংস পুরনো সোমেশ্বরী নামেও পরিচিত।"]],
      drill: [["পূর্ণ করো: Paharpur ___ (locate) in Naogaon.", "Paharpur is located in Naogaon."]] }
  ],
  solve: [
    { k: "A", q: "জোড়ায় আলোচনা (নমুনা উত্তর)", ol: true,
      a: ["Yes, I have visited Kuakata. It is a sea beach in Patuakhali. I saw both the sunrise and the sunset from the same beach. I also saw a Buddhist temple and fishermen's boats.", "I would like to go sight-seeing, take photos and collect souvenirs like shell necklaces."] },
    { k: "B1", q: "বিরিশিরি নিয়ে সংলাপ পূর্ণ করো", ol: true,
      a: ["A: Are there any rivers in Birishiri?", "B: Yes, there are. There are two rivers, the Shomeshwari and Kangsa.", "A: Are there any hills in Birishiri?", "B: Yes, there is one. It's called the ceramic hill (of Durgapur).", "A: Can I see any other hills from there?", "B: Yes, you can. You can see the hills of the Indian state of Meghalaya and the Garo Hills.", "A: Are there any temples there?", "B: Yes, there are some temples there — the Dasha Busha Temple, and the Ramkrishna and Loknath Baba Temples."],
      note: "বইয়ে ‘Yes, ... is’ লেখা, তাই একবচনে উত্তর: there is one (the ceramic hill)।" },
    { k: "B2", q: "আলোচনার প্রশ্নের উত্তর", ol: true,
      a: ["Shusong Durgapur is located in Netrokona district.", "It is about 170 km north of Dhaka.", "The cultural academy preserves and promotes the culture and traditions of the indigenous groups living there.", "We can go there by road. Direct buses to Birishiri leave from Mohakhali bus stand, and the journey takes 5 to 6 hours.", "It is called an unseen beauty because it is a quiet, remote and less-known place, though it is full of natural beauty — hills, a crystal clear river, a ceramic hill and blue water."] },
    { k: "C", q: "শব্দগুচ্ছের সাথে অর্থ মেলাও", ol: true,
      a: ["1. eye-catching destinations → c. places that draw one's attention", "2. green, remote countryside → e. a rural and distant place full of plants and trees", "3. crystal clear → a. see-through", "4. pictorial mountain-valley → f. a plain land between two hills that looks like a picture", "5. modest movement → d. gentle flow", "6. alluring natural loveliness → g. the loveliness of nature that appeals to a viewer", "7. modes of transportation → b. means of travelling from one place to another"],
      note: "সাতটি শব্দগুচ্ছ, সাতটি অর্থ (a–g)। দু-একটি শব্দগুচ্ছ (যেমন modes of transportation) অনুচ্ছেদে হুবহু না-ও থাকতে পারে; অর্থ দেখে মেলাও।" },
    { k: "D", q: "একটি দর্শনীয় স্থান নিয়ে অনুচ্ছেদ (নমুনা: লালাখাল)",
      a: ["Lalakhal: The Blue River of Sylhet\nLalakhal is a beautiful tourist spot in Jaintiapur upazila of Sylhet, about 35 km from Sylhet town. It lies near the Meghalaya hills on the border. The main attraction of Lalakhal is its river, the Sari. Its water looks deep blue and green, especially in winter. Tourists hire small engine boats and travel on the river, enjoying the green hills, tea gardens and forests on both sides. There is also a tea garden near the river where visitors can walk. The best time to visit Lalakhal is from November to March. We can go there by bus or car from Sylhet town. When I visited Lalakhal last winter, the calm blue water and the green hills filled my heart with joy."] }
  ],
  more: [
    { k: "১", q: "Is there / Are there any দিয়ে প্রশ্ন ও ছোট উত্তর লেখো:", ol: true,
      items: ["a sea beach / in Cox's Bazar (হ্যাঁ)", "mountains / in Dhaka (না)", "tea gardens / in Sylhet (হ্যাঁ)", "a zoo / in our village (না)"],
      a: ["Is there a sea beach in Cox's Bazar? — Yes, there is.", "Are there any mountains in Dhaka? — No, there aren't.", "Are there any tea gardens in Sylhet? — Yes, there are.", "Is there a zoo in our village? — No, there isn't."] },
    { k: "২", q: "অনুচ্ছেদ থেকে তথ্য দিয়ে টেবিল পূরণ করো (বিরিশিরি):", ol: true,
      items: ["District", "Distance from Dhaka", "Two rivers", "Main attraction", "How to go"],
      a: ["Netrokona", "about 170 km north", "the Someshwari and the Kangsa", "the ceramic hill and the landscape along the Someshwari", "by direct bus from Mohakhali, Dhaka (5–6 hours)"] },
    { k: "৩", q: "সমার্থক শব্দ লেখো:", ol: true, items: ["remote", "abandoned", "attraction", "preserve", "gentle"],
      a: ["distant / far-off", "deserted / left", "charm / tourist spot", "protect / save", "mild / modest"] },
    { k: "৪", q: "বিরিশিরি ভ্রমণের পরিকল্পনা নিয়ে বন্ধুকে ছোট ই-মেইল লেখো (নমুনা)",
      a: ["To: sabbir.k@example.com\nSubject: Let's visit Birishiri!\n\nDear Sabbir,\nOur winter holidays are coming. Shall we visit Birishiri in Netrokona? It has a crystal clear river, a white ceramic hill and blue water lakes. We can take a direct bus from Mohakhali; it takes about six hours. My uncle lives in Durgapur, so we can stay with him. Let me know if your parents agree.\nYour friend,\nTamal"] }
  ],
  tale: {
    title: "The River That Changed Its Colour", bnTitle: "যে নদী রং বদলায়",
    en: ["Nijhum lived in Dhaka and had never seen a hill. When her father said they would visit Birishiri in winter, she jumped with joy. They left Mohakhali bus stand at seven in the morning and reached Durgapur after six long hours.",
      "The next day, a rickshaw-puller named Matin Chacha took them around. \"I know every corner here,\" he said proudly. First they went to the bank of the Someshwari. The water was so clear that Nijhum could count the pebbles on the riverbed.",
      "Then they climbed the white ceramic hill. Below it lay a small lake of deep blue-green water. \"Why is it so blue?\" Nijhum asked. \"The clay and the minerals make it look like that,\" said her father. Far away, the hills of Meghalaya stood like a blue wall.",
      "In the evening they visited the cultural academy. Garo and Hajong girls were practising a dance with drums. One girl, Mitali, taught Nijhum a few steps. They laughed together and became friends.",
      "When they were leaving, Matin Chacha said, \"Come back in the rainy season. The Someshwari will look completely different.\" Nijhum promised. On the bus home, she wrote in her diary: \"Some beautiful places are hidden. You only have to go and find them.\""],
    bn: ["নিঝুম ঢাকায় থাকত, কখনো পাহাড় দেখেনি। বাবা যখন বললেন শীতে তারা বিরিশিরি যাবে, সে খুশিতে লাফিয়ে উঠল। সকাল সাতটায় মহাখালী বাসস্ট্যান্ড থেকে রওনা দিয়ে লম্বা ছয় ঘণ্টা পর তারা দুর্গাপুর পৌঁছাল।",
      "পরদিন মতিন চাচা নামের এক রিকশাচালক তাদের ঘুরিয়ে দেখালেন। গর্ব করে বললেন, \"এখানকার প্রতিটি কোনা আমি চিনি।\" প্রথমে তারা গেল সোমেশ্বরীর তীরে। পানি এত স্বচ্ছ যে নিঝুম নদীর তলার নুড়িগুলো গুনতে পারছিল।",
      "তারপর তারা সাদা চীনামাটির টিলায় উঠল। নিচে গাঢ় নীল-সবুজ পানির ছোট্ট একটা হ্রদ। \"এত নীল কেন?\" নিঝুম জিজ্ঞেস করল। বাবা বললেন, \"মাটি আর খনিজের কারণে এমন দেখায়।\" দূরে মেঘালয়ের পাহাড় দাঁড়িয়ে ছিল নীল দেয়ালের মতো।",
      "সন্ধ্যায় তারা কালচারাল একাডেমিতে গেল। গারো আর হাজং মেয়েরা ঢোলের তালে নাচের মহড়া দিচ্ছিল। মিতালি নামের এক মেয়ে নিঝুমকে কয়েকটা তাল শিখিয়ে দিল। দুজনে একসাথে হেসে বন্ধু হয়ে গেল।",
      "ফেরার সময় মতিন চাচা বললেন, \"বর্ষায় আবার এসো। সোমেশ্বরীকে তখন একেবারে অন্যরকম লাগবে।\" নিঝুম কথা দিল। ফেরার বাসে সে ডায়েরিতে লিখল: \"কিছু সুন্দর জায়গা লুকিয়ে থাকে। শুধু গিয়ে খুঁজে নিতে হয়।\""],
    words: [["pebble", "নুড়িপাথর"], ["riverbed", "নদীর তলদেশ"], ["mineral", "খনিজ"], ["promise", "কথা দেওয়া"]],
    qs: [["Where did Nijhum's family take the bus from?", "From Mohakhali bus stand in Dhaka."], ["How clear was the water of the Someshwari?", "It was so clear that Nijhum could count the pebbles on the riverbed."], ["What did they see from the ceramic hill?", "A small deep blue-green lake below and the hills of Meghalaya far away."], ["Whom did Nijhum meet at the cultural academy?", "She met Garo and Hajong girls practising a dance; one girl, Mitali, taught her some steps."], ["Why did Matin Chacha ask them to come back in the rainy season?", "Because the Someshwari changes its colour with the seasons and would look completely different."]],
    link: "বইয়ের বিরিশিরি — মহাখালীর বাস, রিকশাচালকের পথচেনা, স্বচ্ছ সোমেশ্বরী, চীনামাটির টিলা আর কালচারাল একাডেমি — এখানে নিঝুমের চোখে দেখা।"
  },
  exam: {
    intro: EXAM_INTRO,
    parts: [
      { h: "Part A: Reading (Seen) — পাঠ্যবইয়ের Lesson 12, অংশ B", items: [
        { no: 1, t: "Choose the correct answer from the alternatives.", m: "1 × 7 = 7", note: "পাঠ্যবইয়ের পৃষ্ঠা ৩৯–৪০-এর অনুচ্ছেদ পড়ে উত্তর দাও।",
          qs: ["Birishiri is located in the — (a) south-west (b) north-east (c) south-east (d) west", "Shusong Durgapur is on the bank of the river — (a) Padma (b) Someshwari (c) Meghna (d) Jamuna", "From Shusong Durgapur you can see the hills of — (a) Assam (b) Tripura (c) Meghalaya (d) Mizoram", "Kangsa is also known as — (a) new Someshwari (b) old Someshwari (c) Surma (d) Kushiyara", "Shusong Durgapur is about ___ km from Dhaka. (a) 117 (b) 150 (c) 170 (d) 200", "Buses to Birishiri leave from — (a) Gabtoli (b) Sayedabad (c) Mohakhali (d) Kamalapur", "‘Crystal clear’ means — (a) see-through (b) muddy (c) deep (d) cold"],
          ans: ["(b) north-east", "(b) Someshwari", "(c) Meghalaya", "(b) old Someshwari", "(c) 170", "(c) Mohakhali", "(a) see-through"] },
        { no: 2, t: "Answer the following questions.", m: "2 × 5 = 10",
          qs: ["Why is Shusong Durgapur less known to us?", "What can you see in Shusong Durgapur?", "Which indigenous groups live there?", "What is special about the river Someshwari?", "How can you go around Birishiri town?"],
          ans: ["Because it lies in the green, remote countryside far from the well-known tourist spots.", "We can see the ceramic hill, the blue water of the mountain-valley, the gentle flow of the Someshwari and abandoned coal mines.", "Hajong, Garo, Achik and Mandi groups live there.", "It is crystal clear, and its colour changes as the seasons change.", "We can go around the town by rickshaw, because the rickshaw-pullers know all the places very well."] },
        { no: 3, t: "Fill in the gaps with the words from the box. (There are more words than needed.)", m: "1 × 5 = 5", box: "remote, ceramic, located, preserving, colour, abandoned, rickshaws",
          text: "Shusong Durgapur is (a) ___ in Netrokona district. Its main attraction is the (b) ___ hill. There are some (c) ___ coal mines too. The Someshwari changes its (d) ___ with the seasons. The cultural academy is responsible for (e) ___ the culture of the indigenous groups.",
          ans: ["located", "ceramic", "abandoned", "colour", "preserving"] }
      ] },
      { h: "Part A: Reading (Unseen) — নিচের অনুচ্ছেদ পড়ে ৪ থেকে ৮ নম্বর প্রশ্নের উত্তর দাও", items: [
        { no: 4, t: "Read the text and fill in the table.", m: "1 × 5 = 5",
          text: "Ratargul is the only freshwater swamp forest in Bangladesh. It is located in Gowainghat upazila of Sylhet, about 26 km from Sylhet town. During the rainy season, the trees stand half under water, and visitors move through the forest in small wooden boats. The forest is home to snakes, monkeys and many kinds of birds. The best time to visit is from July to October. Visitors are requested not to throw plastic in the water.",
          qs: ["Type of forest → (a) ___", "Location → (b) ___", "Distance from Sylhet town → (c) ___", "How visitors move → (d) ___", "Best time to visit → (e) ___"],
          ans: ["(a) freshwater swamp forest", "(b) Gowainghat upazila of Sylhet", "(c) about 26 km", "(d) in small wooden boats", "(e) July to October"] },
        { no: 5, t: "Write True or False. If false, give the correct answer.", m: "1 × 5 = 5",
          qs: ["Ratargul is a saltwater forest.", "In the rainy season the trees stand half under water.", "Visitors walk through the forest in the rainy season.", "Monkeys live in the forest.", "Visitors may throw plastic in the water."],
          ans: ["False. It is a freshwater swamp forest.", "True.", "False. They move through the forest in small boats.", "True.", "False. They are requested not to throw plastic in the water."] },
        { no: 6, t: "Match the parts of sentences in column A with column B.", m: "1 × 4 = 4",
          qs: ["Ratargul is located | (a) snakes, monkeys and birds.", "Visitors use | (b) in Gowainghat upazila.", "The forest is home to | (c) from July to October.", "The best time to visit is | (d) small wooden boats."],
          ans: ["Ratargul is located in Gowainghat upazila.", "Visitors use small wooden boats.", "The forest is home to snakes, monkeys and birds.", "The best time to visit is from July to October."] },
        { no: 7, t: "Write a summary of the text in your own words (about 35 words).", m: "5",
          ans: ["Ratargul, in Gowainghat near Sylhet, is Bangladesh's only freshwater swamp forest. In the monsoon its trees stand half-submerged, and tourists explore by boat among snakes, monkeys and birds. July–October is ideal, and plastic must not be thrown."] },
        { no: 8, t: "Rearrange the sentences to make a meaningful paragraph.", m: "1 × 6 = 6",
          qs: ["(a) After six hours we reached Birishiri.", "(b) Last winter my family decided to visit Birishiri.", "(c) In the evening we came back to our hotel, tired but happy.", "(d) We took a direct bus from Mohakhali.", "(e) The next morning a rickshaw-puller showed us the ceramic hill.", "(f) Then we enjoyed the clear water of the Someshwari."],
          ans: ["(b) → (d) → (a) → (e) → (f) → (c)"] }
      ] },
      { h: "Part B: Writing", items: [
        { no: 9, t: "Write a paragraph on ‘A Tourist Spot of Bangladesh’ answering: Where is it? What are its attractions? How can you go there? Why do people like it?", m: "10",
          ans: ["Cox's Bazar is the most famous tourist spot of Bangladesh. It is located in Chattogram division, about 400 km south of Dhaka. It has the longest natural sea beach in the world, about 120 km long. The golden sand, the blue waves of the Bay of Bengal and the beautiful sunset attract thousands of tourists every year. Visitors can also see Himchari waterfall, Inani beach and the Buddhist temples of Ramu. They can go to St. Martin's Island from there. People can go to Cox's Bazar by bus, train or plane from Dhaka. There are many hotels and restaurants for tourists. People love this place for its natural beauty, fresh air and fresh seafood. Everyone should visit Cox's Bazar at least once."] },
        { no: 10, t: "Write a letter to your friend describing a tour to a place of natural beauty.", m: "10",
          ans: ["Rajshahi\n2 February 2027\nDear Nadia,\nI hope you are well. I have just returned from a wonderful trip to Birishiri in Netrokona with my family, and I want to share my experience with you. We went there by a direct bus from Mohakhali. The crystal clear water of the Someshwari river amazed me. We climbed the white ceramic hill and saw a lake of blue-green water below it. From there we could even see the hills of Meghalaya. We also visited the cultural academy and enjoyed a Garo dance. The people were very friendly. I wish you had been with us. Let's go there together next time.\nYour loving friend,\nSadia"] }
      ] },
      { h: "দ্বিতীয় পত্র (Grammar)", items: [
        { no: 11, t: "Complete the sentences with Is there / Are there / there is / there are.", m: "1 × 4 = 4",
          text: "A: (a) ___ any rivers near your village? B: Yes, (b) ___ two. A: (c) ___ a hospital? B: No, but (d) ___ a health complex nearby.",
          ans: ["Are there", "there are", "Is there", "there is"] },
        { no: 12, t: "Fill in the gaps with suitable words (without clues).", m: "1 × 4 = 4",
          text: "Birishiri is located (a) ___ Netrokona district. It is about 170 km north (b) ___ Dhaka. It usually takes 5 to 6 hours to get (c) ___. You can go around the town (d) ___ rickshaw.",
          ans: ["in", "of / from", "there", "by"] }
      ] }
    ]
  }
});
})();

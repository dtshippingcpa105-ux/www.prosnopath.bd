// ৬ষ্ঠ শ্রেণি English for Today (২০২৬) · Lesson ১–৩: গভীর পাঠ।
// থিম, এক নজরে ধারণা, ধাপে ধাপে বাংলা ব্যাখ্যা, বাক্য গঠন, গ্রামার, বইয়ের অনুশীলনীর সমাধান, বাড়তি অনুশীলনী ও বাড়তি গল্প।
// সব ব্যাখ্যা, সমাধান, বাড়তি প্রশ্ন ও গল্প প্রশ্নপাঠের নিজস্ব লেখা; পাঠ্যবইয়ের গদ্য ও সংলাপ হুবহু পুনর্মুদ্রণ করা হয়নি।
// ব্যতিক্রম: Kate Greenaway (১৮৪৬–১৯০১)-এর কবিতা “Let's Play” কপিরাইটমুক্ত বলে পুরোটা উদ্ধৃত ও অনুবাদ করা হয়েছে।
(() => {
const U = window.EFT5_UNITS;
if (!U) return;

/* ═══════════════ Lesson 1: Going to a New School ═══════════════ */
if (U[1]) Object.assign(U[1], {
  theme: {
    name: "নতুন স্কুলের গেট",
    line: "রিকশায় বাবার সাথে পনেরো মিনিটের পথ, গেটে বিদায়, তারপর অচেনা ক্লাসরুমে বন্ধুসুলভ মুখ — আর হাতে নিজের পরিচয়ের ফরম।",
    pal: { ink: "#1f5f8b", "ink-2": "#123f5e", accent: "#2b8fd6", "accent-soft": "#e3f1fb", wash: "#e6f2fa", stamp: "#d2463b" },
    svg: `<svg viewBox="0 0 480 260" role="img" aria-label="নীল আকাশের নিচে লাল ইটের স্কুল ভবন, ওপরে লেখা New School; সামনে খোলা লোহার গেট, পাশে একটি রিকশা থেকে নামছে স্কুলব্যাগ কাঁধে এক ছেলে, বাবা হাত নাড়ছেন; ডান কোণে My name is লেখা একটি ফরম">
  <rect width="480" height="260" fill="#dff0fb"/><circle cx="410" cy="44" r="24" fill="#ffd84d"/>
  <path d="M0 200h480v60H0z" fill="#b9dc8e"/><path d="M0 214h480" stroke="#9cc66f" stroke-width="3"/>
  <rect x="150" y="70" width="230" height="130" fill="#c8553d"/><path d="M140 72l125-40 125 40z" fill="#8f3527"/>
  <rect x="196" y="44" width="138" height="24" rx="6" fill="#fff"/><text x="265" y="61" text-anchor="middle" font-size="15" font-weight="800" fill="#123f5e" font-family="Nunito,sans-serif">NEW SCHOOL</text>
  ${[170, 216, 300, 346].map((x) => `<rect x="${x}" y="96" width="30" height="34" fill="#fef6d8" stroke="#8f3527" stroke-width="3"/>`).join("")}
  <rect x="246" y="140" width="38" height="60" fill="#5b3a22"/>
  <g stroke="#3c4a55" stroke-width="4"><path d="M120 200v-86M150 200v-86"/>${[128, 136, 144].map((x) => `<path d="M${x} 200v-74"/>`).join("")}<path d="M120 128h30"/></g>
  <g transform="translate(36 150)"><circle cx="18" cy="44" r="14" fill="none" stroke="#333" stroke-width="4"/><circle cx="78" cy="44" r="14" fill="none" stroke="#333" stroke-width="4"/><path d="M18 44h60M40 44l10-30h30" stroke="#333" stroke-width="4" fill="none"/><path d="M46 0h40v18H46z" fill="#2b8fd6"/><path d="M50 18v14h32V18" fill="#fff" stroke="#2b8fd6" stroke-width="3"/></g>
  <g transform="translate(120 150)"><circle cx="0" cy="-8" r="9" fill="#c08457"/><path d="M0 1v26M0 10l-10 10M0 10l12-14M0 27l-8 18M0 27l8 18" stroke="#2c5d86" stroke-width="5" stroke-linecap="round"/></g>
  <g transform="translate(176 156)"><circle cx="0" cy="-6" r="8" fill="#c08457"/><path d="M0 2v20M0 22l-6 14M0 22l6 14" stroke="#123f5e" stroke-width="5" stroke-linecap="round"/><rect x="-12" y="2" width="9" height="15" rx="2" fill="#d2463b"/></g>
  <g transform="translate(396 140) rotate(6)"><rect width="70" height="86" rx="6" fill="#fff" stroke="#2b8fd6" stroke-width="2"/>${[18, 32, 46, 60, 74].map((y) => `<path d="M10 ${y}h50" stroke="#bcd8ec" stroke-width="3"/>`).join("")}<text x="10" y="14" font-size="9" font-weight="800" fill="#123f5e" font-family="Nunito,sans-serif">My name is…</text></g>
</svg>`
  },
  concept: {
    intro: "নতুন জায়গায় নিজেকে চেনানো আর নতুন অভিজ্ঞতার অনুভূতি প্রকাশ করা — এই লেসনের মূল কাজ।",
    cards: [
      ["📝", "A: নিজের পরিচয়ের ফরম", "তরুণ সাতটি ছোট বাক্যে নিজের নাম, বয়স, চেহারা, দক্ষতা, শখ, পছন্দ আর অপছন্দ লিখেছে। A1-এ তোমাকেও একই ছাঁচে নিজের কথা লিখতে হবে।"],
      ["🏫", "B: প্রথম দিনের অভিজ্ঞতা", "তরুণ নতুন স্কুলে প্রথম দিন কেমন কাটাল, কী দেখল আর কেমন লাগল — সেই ছোট অনুচ্ছেদ। এরপর আছে মূলভাব বাছাই, সমার্থক শব্দ মেলানো, আলোচনা ও অনুচ্ছেদ লেখা।"],
      ["😊", "অনুভূতির শব্দ", "interesting, frightened, happy, excited, shy, thrilled — অনুভূতি বোঝানোর শব্দ আর তাদের সমার্থক শব্দ শেখা।"],
      ["🎈", "C: কবিতা “Let's Play”", "স্কুল ছুটির পর খেলার আনন্দের ছোট্ট কবিতা। এখানে দেখতে হবে কোথায় !, ? আর . বসেছে এবং কেন।"]
    ],
    big: "নিজের পরিচয় দিতে Simple Present Tense (I am…, I have…, I like…), আর অতীতের অভিজ্ঞতা বলতে Simple Past Tense (I went…, I found…) লাগে। অনুভূতি বলার সময় কারণও বলতে হয় — I was happy because…"
  },
  steps: [
    { k: "A", t: "তরুণের নতুন শহর, নতুন স্কুল",
      bn: ["তরুণ মা-বাবার সাথে নতুন এক শহরে এসেছে, তাই তাকে নতুন স্কুলে ভর্তি হতে হয়েছে। নতুন শিক্ষক তাকে ভালোভাবে চিনতে চান, তাই একটি ফরম দিয়েছেন। ফরমে সাতটি অসম্পূর্ণ বাক্য, তরুণ ফাঁকা জায়গায় নিজের তথ্য বসিয়ে দিয়েছে।",
        "ফরম থেকে আমরা জানি: তরুণের বয়স ১১ বছর, চোখ আর চুল বাদামি, উচ্চতা ৪ ফুট ৩ ইঞ্চি। সে ফুটবল খেলা আর ছবি আঁকায় ভালো। তার শখ ডাকটিকিট জমানো আর বই পড়া। কমিক বই পড়তে আর বাদাম খেতে তার ভালো লাগে, কিন্তু কোনো ধরনের কোমল পানীয় তার একদম পছন্দ নয়।"],
      keys: [["I am good at playing football and drawing.", "আমি ফুটবল খেলা আর ছবি আঁকায় দক্ষ।"], ["My hobbies are collecting stamps and reading.", "আমার শখ ডাকটিকিট জমানো আর বই পড়া।"], ["I really don't like any kind of soft drinks.", "আমি কোনো ধরনের কোমল পানীয় একদমই পছন্দ করি না।"]],
      note: "লক্ষ করো: be good at, like to-র পরে verb-এর -ing রূপ বা to + verb বসে। তরুণ লিখেছে good at playing, hobbies are collecting, like to read।" },
    { k: "A1", t: "এবার তোমার পালা",
      bn: ["বই একই সাতটি বাক্যের শুরু দিয়েছে, শেষটা তোমার। প্রতিটি লাইনে নিজের সত্যিকারের তথ্য বসাবে: নাম, বয়স, চোখ-চুলের রং ও উচ্চতা, কোন দুটি কাজে ভালো, দুটি শখ, দুটি পছন্দের কাজ, আর একটি অপছন্দের জিনিস।"] },
    { k: "B", t: "প্রথম দিনের গল্প",
      bn: ["এবার তরুণ নিজেই তার নতুন স্কুলের প্রথম দিনের কথা বলছে। সে বলছে, দিনটা মজার ছিল। বাবার সাথে রিকশায় চড়ে পনেরো মিনিটে স্কুলে পৌঁছায়। বাবা গেটে বিদায় নিয়ে চলে যান।",
        "ভেতরে ঢুকে তরুণ দেখে, সবাই আগেই ক্লাসে চলে গেছে। সে ক্লাসরুমে গিয়ে একটি আসন খুঁজে বসে। কিছুক্ষণ পর একজন শিক্ষক এসে সবাইকে আন্তরিকভাবে শুভেচ্ছা জানান। শেষে তরুণ বলে, নতুন ক্লাসের ছাত্রছাত্রীদের সে খুব বন্ধুসুলভ পেয়েছে।",
        "অর্থাৎ ভয় পাওয়ার মতো পরিস্থিতি থাকলেও (দেরি হয়ে যাওয়া, অচেনা জায়গা) দিনটি শেষে তার ভালো লেগেছে, কারণ শিক্ষক আর সহপাঠীরা আন্তরিক ছিল।"],
      keys: [["My first day at the new school was interesting.", "নতুন স্কুলে আমার প্রথম দিনটা মজার ছিল।"], ["My father said goodbye and left me at the school gate.", "বাবা বিদায় বলে আমাকে স্কুলের গেটে রেখে গেলেন।"], ["I found the students very friendly in my new class.", "নতুন ক্লাসের ছাত্রছাত্রীদের আমি খুব বন্ধুসুলভ পেলাম।"]],
      note: "পুরো অনুচ্ছেদ অতীতের ঘটনা, তাই verb-গুলো Past Tense-এ: was, reached, said, left, went, found, came, greeted। আর ‘everyone had gone to class’ মানে তরুণ পৌঁছানোর আগেই সবাই ক্লাসে চলে গিয়েছিল (Past Perfect)।" },
    { k: "B1–B4", t: "B অংশের কাজগুলো কী চায়",
      bn: ["B1: অনুচ্ছেদটা মূলত কী নিয়ে, তিনটি বিকল্প থেকে সবচেয়ে ভালোটা বাছতে হবে। B2: কলাম A-এর অনুভূতির শব্দের সাথে কলাম B-এর সমার্থক শব্দ মেলাতে হবে। B3: দলে বসে নিজের স্কুলের প্রথম দিন কেমন লেগেছিল (খুশি, ভয়, রোমাঞ্চ বা লজ্জা) তা বলতে হবে। B4: প্রথম দিনের অনুভূতি ও তার কারণ নিয়ে একটি অনুচ্ছেদ লিখতে হবে।"] },
    { k: "C", t: "কবিতা: Let's Play (Kate Greenaway)",
      bn: ["স্কুল ছুটি হয়ে গেছে, পড়া শেষ, এবার খেলার পালা — এই আনন্দ নিয়ে কবিতা। শেষ দুই স্তবকে কবি খেলার সাথীকে চ্যালেঞ্জ করছেন: কে সবচেয়ে জোরে দৌড়াবে, তুমি না আমি? কে সবচেয়ে জোরে হাসবে? চলো চেষ্টা করে দেখি!",
        "কবিতাটি প্রায় দেড়শো বছর আগের এবং কপিরাইটমুক্ত, তাই নিচে পুরোটা অর্থসহ দেওয়া হলো।"],
      keys: [["School is over, / Oh, what fun!", "স্কুল শেষ, / আহা, কী মজা!"], ["Lessons finished, / Play begun.", "পড়া শেষ, / খেলা শুরু।"], ["Who'll run fastest, / You or I?", "কে সবচেয়ে জোরে দৌড়াবে, / তুমি না আমি?"], ["Who'll laugh loudest? / Let us try.", "কে সবচেয়ে জোরে হাসবে? / চলো চেষ্টা করি।"]] }
  ],
  make: [
    { w: "be good at", bn: "কোনো কাজে দক্ষ হওয়া", pat: "Subject + am/is/are + good at + noun / verb-ing",
      ex: [["Rima is good at singing.", "রিমা গানে দক্ষ।"], ["I am good at maths.", "আমি অঙ্কে ভালো।"]],
      task: "তুমি কোন দুটি কাজে ভালো, একটি বাক্যে লেখো।", model: "I am good at swimming and drawing." },
    { w: "hobby", bn: "শখ", pat: "My hobby is + verb-ing / My hobbies are + verb-ing and verb-ing",
      ex: [["My hobby is gardening.", "আমার শখ বাগান করা।"], ["Her hobbies are reading and cycling.", "তার শখ বই পড়া আর সাইকেল চালানো।"]],
      task: "তোমার দুটি শখ লেখো।", model: "My hobbies are collecting coins and watching birds." },
    { w: "interesting", bn: "মজার, আকর্ষণীয়", pat: "Something + was/is + interesting",
      ex: [["The science fair was very interesting.", "বিজ্ঞান মেলাটা খুব আকর্ষণীয় ছিল।"], ["It is an interesting book.", "এটি একটি মজার বই।"]],
      task: "তোমার দেখা একটি আকর্ষণীয় জিনিস নিয়ে বাক্য লেখো।", model: "The visit to the zoo was really interesting." },
    { w: "frightened", bn: "ভীত", pat: "Subject + was/felt + frightened + of / because …",
      ex: [["The little boy was frightened of the dark.", "ছোট ছেলেটি অন্ধকারে ভয় পেত।"], ["I felt frightened because the road was empty.", "রাস্তা ফাঁকা ছিল বলে আমি ভয় পেয়েছিলাম।"]],
      task: "কখন তুমি ভয় পেয়েছিলে, কারণসহ লেখো।", model: "I felt frightened when the lights went out during the storm." },
    { w: "excited", bn: "উত্তেজিত, রোমাঞ্চিত", pat: "Subject + am/was + excited + about / to + verb",
      ex: [["We are excited about the picnic.", "আমরা পিকনিক নিয়ে উত্তেজিত।"], ["She was excited to meet her cousin.", "চাচাতো বোনের সাথে দেখা হবে বলে সে রোমাঞ্চিত ছিল।"]],
      task: "আগামী কোন ঘটনা নিয়ে তুমি উত্তেজিত, লেখো।", model: "I am excited about our school sports day." },
    { w: "warmly", bn: "আন্তরিকভাবে", pat: "Verb + warmly (কাজটা কীভাবে হলো বোঝায়)",
      ex: [["Grandma welcomed us warmly.", "দাদি আমাদের আন্তরিকভাবে স্বাগত জানালেন।"], ["The headteacher smiled warmly at the new students.", "প্রধান শিক্ষক নতুন শিক্ষার্থীদের দিকে আন্তরিক হাসি দিলেন।"]],
      task: "কেউ তোমাকে আন্তরিকভাবে কিছু করেছে — এমন একটি বাক্য লেখো।", model: "My new classmates greeted me warmly on the first day." },
    { w: "friendly", bn: "বন্ধুসুলভ", pat: "Subject + is/are + friendly / a friendly + noun",
      ex: [["The shopkeeper is very friendly.", "দোকানদার খুব বন্ধুসুলভ।"], ["Our new neighbour is a friendly man.", "আমাদের নতুন প্রতিবেশী একজন বন্ধুসুলভ মানুষ।"]],
      task: "তোমার ক্লাসের কাউকে বর্ণনা করো।", model: "Nabil is the most friendly boy in our class." },
    { w: "leave (left)", bn: "রেখে যাওয়া, চলে যাওয়া", pat: "Subject + left + someone/something + place",
      ex: [["Mother left me at the bus stop.", "মা আমাকে বাসস্টপে রেখে গেলেন।"], ["The train left at six.", "ট্রেন ছয়টায় ছেড়ে গেল।"]],
      task: "left দিয়ে অতীতের একটি বাক্য লেখো।", model: "My uncle left his umbrella in our house yesterday." }
  ],
  grammar: [
    { t: "নিজের পরিচয়: Simple Present Tense",
      use: "যা সবসময় সত্য বা অভ্যাস — নাম, বয়স, চেহারা, দক্ষতা, শখ, পছন্দ — বলতে Simple Present ব্যবহার হয়।",
      form: "I am / I have / I like + …\nHe/She is / has / likes + … (তৃতীয় পুরুষ একবচনে verb-এ s/es)",
      pts: ["বয়স: I am 11 years old. (I have 11 years ভুল)", "চেহারা: I have brown eyes. / I am 4 feet tall.", "পছন্দ: I like to read. / I like reading.", "অপছন্দ: I don't like soft drinks. → He doesn't like soft drinks."],
      ex: [["Tarun is eleven years old.", "তরুণের বয়স এগারো বছর।"], ["He has brown hair.", "তার চুল বাদামি।"], ["He likes comic books.", "সে কমিক বই পছন্দ করে।"]],
      err: [["I have 12 years old.", "I am 12 years old.", "বয়স বলতে be verb লাগে।"], ["He like drawing.", "He likes drawing.", "He/She-এর পরে verb-এ s।"], ["I am good in football.", "I am good at football.", "good-এর সাথে at বসে।"]],
      drill: [["তরুণকে নিয়ে লেখো: (have) black eyes → He ___ brown eyes.", "He has brown eyes."], ["সঠিক রূপ: She (not like) cold drinks.", "She doesn't like cold drinks."], ["অনুবাদ: আমি দাবা খেলায় ভালো।", "I am good at playing chess."]] },
    { t: "অতীতের অভিজ্ঞতা: Simple Past Tense",
      use: "শেষ হয়ে যাওয়া ঘটনা — যেমন প্রথম দিনের গল্প — বলতে Simple Past ব্যবহার হয়। verb-এর দ্বিতীয় রূপ বসে।",
      form: "Subject + verb-এর past form (went, found, reached, was/were)",
      ex: [["We reached school after fifteen minutes.", "পনেরো মিনিট পর আমরা স্কুলে পৌঁছালাম।"], ["A teacher came and greeted us.", "একজন শিক্ষক এসে আমাদের শুভেচ্ছা জানালেন।"]],
      err: [["I go to school yesterday.", "I went to school yesterday.", "yesterday থাকলে past form।"], ["I was find a seat.", "I found a seat.", "was + verb-এর মূলরূপ একসাথে বসে না।"]],
      drill: [["Past form লেখো: say, leave, come, find", "said, left, came, found"], ["বাক্যটি অতীতে নাও: I feel shy.", "I felt shy."]] },
    { t: "বিরামচিহ্ন: ! ? .",
      use: "কবিতার শেষ কাজ (C1) এই তিন চিহ্নের ব্যবহার বোঝা।",
      pts: ["Full stop ( . ) — সাধারণ বিবৃতি বা কথা শেষ হলে: Play begun. / Let us try.", "Question mark ( ? ) — প্রশ্ন করলে: Who'll run fastest, you or I?", "Exclamation mark ( ! ) — আনন্দ, বিস্ময় বা জোরালো অনুভূতি প্রকাশে: Oh, what fun!"],
      drill: [["চিহ্ন বসাও: What a beautiful day", "What a beautiful day!"], ["চিহ্ন বসাও: Where is your new school", "Where is your new school?"]] }
  ],
  solve: [
    { k: "A1", q: "তরুণের মতো নিজের সম্পর্কে সাতটি তথ্য লেখো (নমুনা উত্তর)", ol: true,
      a: ["My name is Sumaiya Akter.", "I am 11 years old.", "I have black eyes, black hair, and I am 4 feet, 5 inches tall.", "I am good at reciting poems and solving puzzles.", "My hobbies are gardening and painting.", "I like to ride a bicycle and eat mangoes.", "I really don't like noisy places."],
      note: "এটি একটি নমুনা। নিজের সত্যিকারের তথ্য দিয়ে লিখবে। ৩ নম্বরে চোখ ও চুলের রং আর উচ্চতা — তিনটিই দিতে হবে।" },
    { k: "B1", q: "অনুচ্ছেদটি কী নিয়ে? সবচেয়ে ভালো উত্তর বাছো।",
      a: ["(b) how Tarun felt on the first day in school and why he felt so."],
      note: "অনুচ্ছেদ শুরু হয় ‘দিনটা মজার ছিল’ দিয়ে, শেষ হয় ‘ছাত্রছাত্রীরা খুব বন্ধুসুলভ’ দিয়ে — অর্থাৎ অনুভূতি আর তার কারণই মূল কথা। (a) শুধু একটা ছোট তথ্য, আর (c) স্কুলে কী ঘটেছে তা নয়, তরুণের অভিজ্ঞতাই মুখ্য।" },
    { k: "B2", q: "কলাম A-এর শব্দের সাথে কলাম B-এর সমার্থক শব্দ মেলাও", ol: true,
      a: ["interesting → amusing (মজার)", "frightened → afraid (ভীত)", "happy → glad (খুশি)", "excited → thrilled (রোমাঞ্চিত)", "warmly → lovingly (আন্তরিকভাবে / স্নেহের সাথে)"] },
    { k: "B3", q: "দলে নিজের প্রথম স্কুল-দিনের অনুভূতি নিয়ে আলোচনা (নমুনা সংলাপ)",
      a: ["Rafi: How did you feel on your first day at school?", "Mitu: I felt shy because I didn't know anyone.", "Rafi: I was thrilled. My elder brother was in the same school, so I wasn't afraid.", "Mitu: But after the tiffin break I felt happy. A girl shared her snacks with me."],
      note: "প্রতিটি অনুভূতির সাথে because/so দিয়ে কারণ বলবে। অতীতের ঘটনা, তাই felt, was ব্যবহার করবে।" },
    { k: "B4", q: "প্রথম স্কুল-দিনের অনুভূতি ও তার কারণ নিয়ে অনুচ্ছেদ (নমুনা)",
      a: ["My First Day at School\nI still remember my first day at school. I was six years old then. My mother took me to the school in the morning. At first I felt frightened because there were so many unknown faces around me. When my mother left, I almost started crying. Then our class teacher came and talked to me warmly. She gave me a colourful pencil and asked me to draw a flower. Soon a boy sitting beside me smiled and showed me his drawing. We became friends at once. By the end of the day my fear was gone and I felt really happy. I went home excited and told my parents everything."],
      note: "কাঠামো: শুরুতে কখন-কোথায় → প্রথমে কী অনুভূতি ও কেন → কী ঘটল যাতে অনুভূতি বদলাল → শেষে কেমন লাগল।" },
    { k: "C1", q: "কবিতায় !, ? আর . কেন ওই জায়গাগুলোয় বসেছে?",
      a: ["Exclamation mark (!) বসেছে ‘Oh, what fun!’-এর পরে, কারণ এখানে স্কুল ছুটির আনন্দ ও উচ্ছ্বাস প্রকাশ পেয়েছে।", "Question mark (?) বসেছে ‘Who'll run fastest, You or I?’ আর ‘Who'll laugh loudest?’-এর পরে, কারণ এ দুটি প্রশ্ন।", "Full stop (.) বসেছে ‘Play begun.’ আর ‘Let us try.’-এর পরে, কারণ এ দুটি সাধারণ বিবৃতি বা প্রস্তাব — কথা সেখানে শেষ হয়েছে।"] }
  ],
  more: [
    { k: "১", q: "নিচের তথ্য দিয়ে রিনার পরিচয়ে পাঁচটি বাক্য লেখো: Rina / 12 / black hair, 4 feet 6 inches / good at singing / hobby: gardening / dislikes: spicy food",
      a: ["Her name is Rina.", "She is 12 years old.", "She has black hair and she is 4 feet, 6 inches tall.", "She is good at singing.", "Her hobby is gardening. She doesn't like spicy food."],
      note: "He/She দিয়ে লিখলে has, is, doesn't like — তৃতীয় পুরুষের রূপ মনে রাখো।" },
    { k: "২", q: "সমার্থক শব্দ লেখো:", items: ["glad", "afraid", "amusing", "thrilled", "lovingly"], ol: true,
      a: ["happy", "frightened / scared", "interesting / funny", "excited", "warmly / affectionately"] },
    { k: "৩", q: "সঠিক অনুভূতির শব্দ বসাও (shy, frightened, excited, interesting, happy):", ol: true,
      items: ["Tomorrow is Eid, so the children are very ___.", "The film about space was really ___.", "She felt ___ to sing in front of so many people.", "The dog barked loudly and the baby was ___.", "I was ___ because I got a new bicycle."],
      a: ["excited", "interesting", "shy", "frightened", "happy"] },
    { k: "৪", q: "অনুচ্ছেদটি পড়ে প্রশ্নের উত্তর দাও: “Mitu started her new school last Sunday. Her mother took her there on foot. She was nervous at first, but her class teacher introduced her to the class. In the tiffin break two girls invited her to play. Mitu came home smiling.”", ol: true,
      items: ["When did Mitu start her new school?", "How did she go there?", "How did she feel at first?", "Who introduced her to the class?", "Why did Mitu come home smiling?"],
      a: ["She started her new school last Sunday.", "She went there on foot with her mother.", "She felt nervous at first.", "Her class teacher introduced her to the class.", "She came home smiling because two girls invited her to play and she made new friends."] },
    { k: "৫", q: "বিরামচিহ্ন বসাও:", ol: true, items: ["hurrah we have won the match", "who will come with me", "the school is over"],
      a: ["Hurrah! We have won the match!", "Who will come with me?", "The school is over."] }
  ],
  tale: {
    title: "Nadia and the Empty Bench", bnTitle: "নাদিয়া আর ফাঁকা বেঞ্চ",
    en: ["Nadia's family moved from Sylhet to Khulna in January. On Sunday morning she walked into Class Six of Rupsha Girls' School. Her heart was beating fast. She did not know a single face.",
      "She saw an empty bench near the window and sat down quietly. The girls around her were laughing and talking. Nadia felt shy, so she opened her book and pretended to read.",
      "Then the class teacher came in. She smiled warmly and said, \"We have a new friend today. Nadia, can you tell us something about yourself?\" Nadia stood up. Her voice was small, but she said, \"My name is Nadia. I am eleven. I am good at drawing birds, and my hobby is collecting leaves.\"",
      "In the tiffin break, a girl named Ritu came to her bench. \"I collect leaves too!\" she said, and showed Nadia a dry maple leaf. Nadia's face lit up. They talked until the bell rang.",
      "That evening Nadia told her mother, \"I was frightened in the morning, but now I am happy. The bench is not empty anymore.\""],
    bn: ["জানুয়ারিতে নাদিয়ার পরিবার সিলেট থেকে খুলনায় চলে আসে। রবিবার সকালে সে রূপসা গার্লস স্কুলের ষষ্ঠ শ্রেণিতে ঢোকে। তার বুক ধুকপুক করছিল। একটা মুখও তার চেনা ছিল না।",
      "জানালার পাশে একটা ফাঁকা বেঞ্চ দেখে সে চুপচাপ বসে পড়ে। চারপাশের মেয়েরা হাসছিল, কথা বলছিল। নাদিয়ার লজ্জা লাগছিল, তাই সে বই খুলে পড়ার ভান করে।",
      "তারপর শ্রেণিশিক্ষক এলেন। তিনি আন্তরিক হাসি দিয়ে বললেন, \"আজ আমাদের একজন নতুন বন্ধু এসেছে। নাদিয়া, নিজের সম্পর্কে কিছু বলবে?\" নাদিয়া দাঁড়াল। গলা ছোট হয়ে এলেও সে বলল, \"আমার নাম নাদিয়া। আমার বয়স এগারো। আমি পাখি আঁকায় ভালো, আর আমার শখ গাছের পাতা জমানো।\"",
      "টিফিনের ছুটিতে ঋতু নামের একটি মেয়ে তার বেঞ্চে এল। \"আমিও পাতা জমাই!\" বলে সে নাদিয়াকে একটা শুকনো ম্যাপল পাতা দেখাল। নাদিয়ার মুখ উজ্জ্বল হয়ে উঠল। ঘণ্টা বাজা পর্যন্ত তারা গল্প করল।",
      "সন্ধ্যায় নাদিয়া মাকে বলল, \"সকালে আমার ভয় লাগছিল, কিন্তু এখন আমি খুশি। বেঞ্চটা আর ফাঁকা নেই।\""],
    words: [["pretend", "ভান করা"], ["heart was beating fast", "বুক ধুকপুক করছিল"], ["lit up", "উজ্জ্বল হয়ে উঠল"], ["anymore", "আর (এখন থেকে নয়)"]],
    qs: [["Where did Nadia's family move to?", "They moved from Sylhet to Khulna."], ["Why did Nadia open her book and pretend to read?", "Because she felt shy and did not know anyone."], ["What is Nadia good at? What is her hobby?", "She is good at drawing birds. Her hobby is collecting leaves."], ["How did Ritu become Nadia's friend?", "Ritu also collected leaves. She came to Nadia's bench in the tiffin break and showed her a dry maple leaf, and they talked happily."], ["How did Nadia's feelings change from morning to evening?", "In the morning she was frightened and shy, but in the evening she was happy because she had found a friend."], ["‘The bench is not empty anymore.’ — এর মানে কী?", "এখন নাদিয়ার পাশে বসার মতো একজন বন্ধু আছে; সে আর একা নয়।"]],
    link: "তরুণের মতো নাদিয়াও প্রথম দিনে ভয় আর লজ্জা থেকে আনন্দে পৌঁছেছে। শিক্ষকের সামনে সে ঠিক Lesson 1-এর ফরমের ছাঁচে নিজের পরিচয় দিয়েছে: নাম, বয়স, দক্ষতা, শখ।"
  }
});

/* ═══════════════ Lesson 2: Congratulations! Well Done! ═══════════════ */
if (U[2]) Object.assign(U[2], {
  theme: {
    name: "সুখবর আর দুঃসংবাদের আকাশ",
    line: "বাঁ দিকে রোদ-ঝলমলে আকাশে ট্রফি আর ‘Well done!’, ডান দিকে মেঘলা আকাশে ‘I'm sorry to hear that’ — কোন খবরে কী বলতে হয়, তারই লেসন।",
    pal: { ink: "#7a3e9d", "ink-2": "#4f2468", accent: "#e0731d", "accent-soft": "#fdebd9", wash: "#f6edf9", stamp: "#c2337a" },
    svg: `<svg viewBox="0 0 480 260" role="img" aria-label="ছবি দুই ভাগে: বাঁয়ে হলুদ রোদের আকাশে সোনালি ট্রফি, কনফেটি আর বুদবুদে Congratulations ও Well done; ডানে ধূসর মেঘ আর বৃষ্টির নিচে ভাঙা কলমের পাশে বুদবুদে I'm sorry to hear that ও That's bad luck; মাঝে দুটি মোবাইল ফোন">
  <rect width="240" height="260" fill="#fff4cf"/><rect x="240" width="240" height="260" fill="#dfe4ee"/>
  <circle cx="60" cy="52" r="30" fill="#ffc83d"/>${Array.from({ length: 8 }, (_, i) => `<path d="M60 52l${Math.round(48 * Math.cos(i * 0.785))} ${Math.round(48 * Math.sin(i * 0.785))}" stroke="#ffc83d" stroke-width="4" stroke-linecap="round"/>`).join("")}
  <g fill="#e0731d">${[[130, 30], [170, 60], [110, 80], [200, 24], [150, 110]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="8" height="8" transform="rotate(${i * 25} ${x} ${y})" fill="${["#e0731d", "#c2337a", "#2b8fd6", "#3d8b4f", "#7a3e9d"][i]}"/>`).join("")}</g>
  <g transform="translate(70 120)"><path d="M10 0h60v34q0 30-30 30T10 34z" fill="#f2b632" stroke="#b57d0c" stroke-width="3"/><path d="M10 10H-6q0 24 18 26M70 10h16q0 24-18 26" fill="none" stroke="#b57d0c" stroke-width="5"/><rect x="32" y="64" width="16" height="20" fill="#b57d0c"/><rect x="18" y="84" width="44" height="12" rx="3" fill="#7a4a10"/></g>
  <g transform="translate(130 150)"><rect width="100" height="34" rx="16" fill="#fff" stroke="#e0731d" stroke-width="3"/><text x="50" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="#b2560e" font-family="Nunito,sans-serif">Well done!</text></g>
  <g transform="translate(110 200)"><rect width="120" height="34" rx="16" fill="#e0731d"/><text x="60" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="#fff" font-family="Nunito,sans-serif">Congratulations!</text></g>
  <g fill="#9aa6bb">${[[300, 40, 36], [340, 30, 44], [390, 44, 34], [430, 36, 30]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>
  <g stroke="#5b8bd0" stroke-width="3" stroke-linecap="round">${[280, 310, 340, 370, 400, 430, 460].map((x, i) => `<path d="M${x} ${78 + (i % 2) * 10}l-6 16M${x - 10} ${110 + (i % 2) * 8}l-6 16"/>`).join("")}</g>
  <g transform="translate(286 140) rotate(-20)"><rect width="70" height="10" rx="4" fill="#2b4f9a"/><path d="M70 0l14 5-14 5z" fill="#ccc"/></g><g transform="translate(330 150) rotate(30)"><rect width="34" height="10" rx="4" fill="#2b4f9a"/></g>
  <g transform="translate(300 186)"><rect width="160" height="30" rx="14" fill="#fff" stroke="#4f2468" stroke-width="3"/><text x="80" y="20" text-anchor="middle" font-size="11" font-weight="800" fill="#4f2468" font-family="Nunito,sans-serif">I'm sorry to hear that.</text></g>
  <g transform="translate(320 224)"><rect width="120" height="28" rx="14" fill="#4f2468"/><text x="60" y="19" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" font-family="Nunito,sans-serif">That's bad luck!</text></g>
  <g transform="translate(222 98)"><rect width="36" height="62" rx="7" fill="#33384a"/><rect x="4" y="8" width="28" height="44" rx="2" fill="#9fd3ff"/><circle cx="18" cy="56" r="3" fill="#777"/></g>
</svg>`
  },
  concept: {
    intro: "প্রতিদিনের কথাবার্তায় অন্যের ভালো বা খারাপ খবর শুনে ঠিক কথাটা বলা — এটাই এই লেসনের দক্ষতা।",
    cards: [
      ["🎉", "A: সুখবরের তিনটি সংলাপ", "লিলির ইংরেজিতে A, রাহুলের লালনগীতির অ্যালবাম হিট, আর মানজুরের রচনা প্রতিযোগিতায় প্রথম পুরস্কার — প্রত্যেকে অভিনন্দন পায় আর ‘Thanks’ বলে।"],
      ["😔", "B: দুঃসংবাদের তিনটি সংলাপ", "সুজনের জ্বর, মানিকের প্রিয় কলম হারানো আর মুনিরার অঙ্কে ফেল — বন্ধুরা সহানুভূতি জানায়।"],
      ["🗣️", "Language Focus", "সুখবরে: Congratulations! Well done! That's marvellous/wonderful! Great! — উত্তরে Thanks/Thank you। দুঃসংবাদে: I'm sorry to hear that. / That's bad luck. — উত্তরে সাধারণত কিছু বলা হয় না।"],
      ["📚", "শব্দের একাধিক অর্থ", "generation, album, hit — সংলাপে এক অর্থে এসেছে, কিন্তু album আর hit-এর অন্য অর্থও আছে।"]
    ],
    big: "পরিস্থিতি বুঝে প্রতিক্রিয়া: খুশির খবরে অভিনন্দন, কষ্টের খবরে সহানুভূতি — আর যাকে অভিনন্দন জানানো হলো সে বলবে Thank you।"
  },
  steps: [
    { k: "A (i)", t: "লিলি আর বাবার ফোনালাপ",
      bn: ["লিলি ঢাকার একটি স্কুলে পড়ে, তার মা-বাবা থাকেন টাঙ্গাইলের এক ছোট শহরে। লিলি ফোনে বাবাকে জানায়, ইংরেজি পরীক্ষায় সে A পেয়েছে। বাবা খুশি হয়ে ‘শাবাশ’ বলেন, আর জানান মেয়েকে নিয়ে তিনি গর্বিত। লিলি ধন্যবাদ দিয়ে পরে আবার ফোন করবে বলে বিদায় নেয়।"],
      keys: [["I've got an A in my English test!", "ইংরেজি পরীক্ষায় আমি A পেয়েছি!"], ["Well done! I'm so proud of you!", "শাবাশ! তোমাকে নিয়ে আমি খুব গর্বিত!"], ["Take care.", "ভালো থেকো / নিজের যত্ন নিও।"]] },
    { k: "A (ii)", t: "রাহুলের অ্যালবাম হিট",
      bn: ["রাহুল ভালো গায়ক, লোকগান গাইতে ভালোবাসে, তরুণদের মধ্যে বেশ জনপ্রিয়। সদ্য তার লালনগীতির নতুন অ্যালবাম বেরিয়েছে এবং দারুণ জনপ্রিয় হয়েছে। নিনা তাকে হাসিখুশি দেখে কারণ জানতে চায়, খবর শুনে অভিনন্দন জানায়। রাহুল বলে, সে কতটা খুশি তা বলে বোঝাতে পারবে না।"],
      keys: [["My new album has been a hit!", "আমার নতুন অ্যালবাম দারুণ জনপ্রিয় হয়েছে!"], ["I can't tell you how happy I am!", "আমি কত খুশি, বলে বোঝাতে পারব না!"]] },
    { k: "A (iii)", t: "মানজুরের প্রথম পুরস্কার",
      bn: ["রাজবাড়ীর একটি সরকারি উচ্চ বিদ্যালয়ের ষষ্ঠ শ্রেণির ছাত্র মানজুর স্বাধীনতা দিবস উপলক্ষে আন্তঃস্কুল রচনা প্রতিযোগিতায় অংশ নিয়েছিল। বন্ধু রাজ তাকে উত্তেজিত দেখে জিজ্ঞেস করে কী হয়েছে। মানজুর জানায়, সে প্রতিযোগিতা জিতেছে, প্রথম পুরস্কার পেয়েছে। রাজ বলে ‘চমৎকার! অভিনন্দন!’"],
      keys: [["What's the matter? You look excited!", "কী ব্যাপার? তোমাকে উত্তেজিত দেখাচ্ছে!"], ["That's marvellous! Congratulations!", "চমৎকার! অভিনন্দন!"]],
      note: "বইয়ে marvelous বানানটি আমেরিকান রীতিতে; ব্রিটিশ রীতিতে marvellous। দুটিই শুদ্ধ।" },
    { k: "A1–A2", t: "শব্দের অর্থ আলোচনা",
      bn: ["A1-এ সংলাপের generation, album আর hit শব্দের অর্থ বের করতে হবে। A2 বলছে album আর hit-এর আরও অর্থ আছে — দলে বসে সেগুলো খুঁজতে হবে। শেষে সংলাপগুলো জোড়ায় অভিনয় করে অনুশীলন।"] },
    { k: "B (i)", t: "সুজনের জ্বর",
      bn: ["ববি জানতে চায়, সুজন গত সপ্তাহে স্কুলে আসেনি কেন। সুজন বলে, তার ফ্লু হয়েছিল, বেশিরভাগ সময় বিছানায় ছিল। ববি দুঃখ প্রকাশ করে জানতে চায় এখন কেমন লাগছে।"],
      keys: [["I had the flu.", "আমার ফ্লু (ইনফ্লুয়েঞ্জা) হয়েছিল।"], ["I'm sorry to hear that. How do you feel now?", "শুনে খারাপ লাগল। এখন কেমন লাগছে?"]] },
    { k: "B (ii)", t: "মানিকের হারানো কলম",
      bn: ["শাকিল লক্ষ করে মানিক আজ খুব চুপচাপ। মানিক জানায়, বাবার দেওয়া প্রিয় কলমটা সে হারিয়ে ফেলেছে, সম্ভবত কোথাও পড়ে গেছে। শাকিল দুঃখ প্রকাশ করে জানতে চায় কীভাবে হারাল।"],
      keys: [["It was very dear to me!", "ওটা আমার খুব প্রিয় ছিল!"], ["Oh, I'm so sorry!", "আহা, খুব দুঃখিত!"]] },
    { k: "B (iii)", t: "মুনিরার অঙ্কে ফেল",
      bn: ["শানু ফল দেখেছে কি না জিজ্ঞেস করলে মুনিরা জানায় সে অঙ্কে ফেল করেছে, মা-বাবাকে কীভাবে বলবে বুঝতে পারছে না। শানু বলে ‘ভাগ্য খারাপ’, আর সাহস দেয় যে মা-বাবা বুঝবেন এবং পরের বার সে ভালো করবে।"],
      keys: [["That's bad luck!", "ভাগ্যটা খারাপ!"], ["I know you'll do better next time.", "আমি জানি, পরের বার তুমি ভালো করবে।"]],
      note: "দুঃসংবাদে শুধু ‘sorry’ বলে থেমে না গিয়ে শানুর মতো সাহস দেওয়া বা ববির মতো খোঁজ নেওয়া আরও ভালো আচরণ।" },
    { k: "B1–B3", t: "B অংশের কাজগুলো",
      bn: ["B1: জোড়ায় সংলাপগুলো বলা। B2: পাঁচটি পরিস্থিতিতে তুমি কী বলবে লিখতে হবে। B3: সঙ্গীর সাথে ওই পরিস্থিতিগুলো নিয়ে ছোট সংলাপ বানাতে হবে।"] }
  ],
  make: [
    { w: "Congratulations!", bn: "অভিনন্দন!", pat: "Congratulations! / Congratulations on + noun/verb-ing",
      ex: [["Congratulations on your result!", "ফলাফলের জন্য অভিনন্দন!"], ["Congratulations on winning the race!", "দৌড়ে জেতার জন্য অভিনন্দন!"]],
      task: "বন্ধু ছবি আঁকা প্রতিযোগিতায় জিতেছে — অভিনন্দন জানাও।", model: "Congratulations on winning the art competition! Your painting was wonderful." },
    { w: "proud of", bn: "কাউকে/কিছু নিয়ে গর্বিত", pat: "Subject + am/is/are + proud of + someone/something",
      ex: [["We are proud of our country.", "আমরা আমাদের দেশকে নিয়ে গর্বিত।"], ["The teacher is proud of her students.", "শিক্ষিকা তাঁর ছাত্রছাত্রীদের নিয়ে গর্বিত।"]],
      task: "তুমি কাকে নিয়ে গর্বিত, লেখো।", model: "I am proud of my elder sister because she is a doctor." },
    { w: "hit", bn: "দারুণ জনপ্রিয় কিছু (noun); আঘাত করা (verb)", pat: "be a hit / hit + something",
      ex: [["The new cartoon film is a big hit.", "নতুন কার্টুন ছবিটা দারুণ জনপ্রিয়।"], ["The ball hit the window.", "বলটা জানালায় লাগল।"]],
      task: "hit শব্দটি দুই অর্থে দুটি বাক্যে লেখো।", model: "Her song became a hit on the radio. / Don't hit your little brother." },
    { w: "album", bn: "গানের সংকলন; ছবি বা ডাকটিকিট রাখার খাতা", pat: "a music album / a photo album / a stamp album",
      ex: [["The band released a new album.", "দলটি নতুন অ্যালবাম প্রকাশ করেছে।"], ["Grandpa keeps old pictures in a photo album.", "দাদা পুরনো ছবি একটি ফটো অ্যালবামে রাখেন।"]],
      task: "album দিয়ে একটি বাক্য লেখো।", model: "I keep my stamps in a blue album." },
    { w: "generation", bn: "প্রজন্ম", pat: "the young / new / older generation",
      ex: [["The young generation loves mobile games.", "তরুণ প্রজন্ম মোবাইল গেম ভালোবাসে।"], ["Three generations live in our house.", "আমাদের বাড়িতে তিন প্রজন্ম একসাথে থাকে।"]],
      task: "generation দিয়ে একটি বাক্য লেখো।", model: "My grandparents' generation listened to the radio, not to podcasts." },
    { w: "sorry to hear", bn: "শুনে দুঃখিত", pat: "I'm (so) sorry to hear that / about + noun",
      ex: [["I'm sorry to hear about your grandmother's illness.", "তোমার দাদির অসুখের কথা শুনে দুঃখিত।"], ["I'm so sorry to hear that you lost your bag.", "তোমার ব্যাগ হারানোর কথা শুনে খুব খারাপ লাগল।"]],
      task: "বন্ধুর সাইকেল চুরি হয়েছে — তাকে কী বলবে?", model: "Oh, I'm so sorry to hear that. Did you tell the police?" },
    { w: "bad luck", bn: "দুর্ভাগ্য", pat: "That's bad luck! / Bad luck!",
      ex: [["Bad luck! You missed the bus by a minute.", "দুর্ভাগ্য! এক মিনিটের জন্য বাস মিস করলে।"], ["It was bad luck that it rained on sports day.", "ক্রীড়া দিবসে বৃষ্টি হওয়াটা দুর্ভাগ্যই ছিল।"]],
      task: "বন্ধুর দল এক রানে হেরেছে — কী বলবে?", model: "That's bad luck! You played really well." },
    { w: "take part (in)", bn: "অংশ নেওয়া", pat: "Subject + take(s)/took part in + event",
      ex: [["I took part in the quiz contest.", "আমি কুইজ প্রতিযোগিতায় অংশ নিয়েছিলাম।"], ["All students should take part in sports.", "সব শিক্ষার্থীর খেলাধুলায় অংশ নেওয়া উচিত।"]],
      task: "তুমি কোন অনুষ্ঠানে অংশ নিয়েছ, লেখো।", model: "Last year I took part in the Victory Day parade." }
  ],
  grammar: [
    { t: "সুখবর ও দুঃসংবাদে প্রতিক্রিয়া",
      use: "পরিস্থিতি অনুযায়ী ঠিক প্রকাশভঙ্গি বেছে নেওয়া (functional English)।",
      pts: ["সুখবর → Congratulations! / Well done! / That's marvellous! / That's wonderful! / Great!", "অভিনন্দনের উত্তর → Thanks. / Thank you (so much).", "দুঃসংবাদ → I'm sorry to hear that. / I'm so sorry! / That's bad luck!", "দুঃসংবাদের পরে যোগ করা যায় → How do you feel now? / Don't worry. / You'll do better next time."],
      ex: [["A: I passed my driving test. B: Great! Well done!", "সুখবরের জবাব"], ["A: My cat is missing. B: Oh, I'm sorry to hear that.", "দুঃসংবাদের জবাব"]],
      err: [["A: I've won the prize! B: I'm sorry to hear that.", "B: Congratulations!", "সুখবরে sorry বলা চলে না।"], ["A: Congratulations! B: Congratulations!", "B: Thank you!", "অভিনন্দনের জবাবে ধন্যবাদ।"]],
      drill: [["A: I've got a scholarship. B: ___", "Congratulations! That's wonderful!"], ["A: I hurt my leg playing football. B: ___", "Oh, I'm sorry to hear that. Does it still hurt?"]] },
    { t: "Present Perfect: সদ্য ঘটে যাওয়া ঘটনা",
      use: "যে ঘটনা এইমাত্র বা সম্প্রতি ঘটেছে এবং যার ফল এখনো আছে — এই লেসনে সংলাপগুলোর বেশিরভাগ খবর এভাবে দেওয়া।",
      form: "Subject + have/has + verb-এর past participle\nI've = I have, She's = She has",
      ex: [["I've got an A in English.", "আমি ইংরেজিতে A পেয়েছি।"], ["I've lost my pen.", "আমি আমার কলম হারিয়ে ফেলেছি।"], ["His album has just come out.", "তার অ্যালবাম এইমাত্র বেরিয়েছে।"]],
      err: [["I have lose my pen.", "I have lost my pen.", "have-এর পরে past participle।"], ["She have won.", "She has won.", "She/He/It-এর সাথে has।"]],
      drill: [["সঠিক রূপ: Manzoor (win) the first prize.", "Manzoor has won the first prize."], ["সঠিক রূপ: I (fail) in my maths test.", "I have failed in my maths test."]] }
  ],
  solve: [
    { k: "A1", q: "সংলাপে generation, album ও hit কোন অর্থে এসেছে?", ol: true,
      a: ["generation: একই সময়ে জন্ম নেওয়া ও বেড়ে ওঠা মানুষের দল — young generation মানে তরুণ প্রজন্ম (People who were born and live around the same time).", "album: একসাথে প্রকাশিত কয়েকটি গানের সংকলন (A collection of songs released together).", "hit: যা খুব জনপ্রিয় ও সফল হয়েছে (Something that is very popular and successful)."] },
    { k: "A2", q: "album ও hit শব্দের অন্য অর্থ", ol: true,
      a: ["album: ছবি, ডাকটিকিট ইত্যাদি সাজিয়ে রাখার খাতা — a photo album, a stamp album.", "hit (verb): আঘাত করা বা ধাক্কা দেওয়া — The ball hit the window.", "hit (noun): আঘাত বা ক্রিকেটে বলে মারা শট — He scored four runs with one hit."] },
    { k: "B2", q: "কাকে কী বলবে?", ol: true,
      a: ["a. লটারি জিতেছে → Congratulations! That's wonderful news!", "b. ফুটবল ম্যাচ হেরেছে → Oh, that's bad luck! I'm sure you'll win next time.", "c. তোমার ভালো ফলের জন্য অভিনন্দন জানিয়েছে → Thank you very much!", "d. অসুস্থ ছিল → I'm sorry to hear that. How do you feel now?", "e. টিভির সংগীত অনুষ্ঠানের জন্য নির্বাচিত হয়েছে → Congratulations! That's marvellous!"] },
    { k: "B3", q: "B2-এর পরিস্থিতি নিয়ে ছোট সংলাপ (নমুনা)",
      a: ["(a) Karim: I've won a lottery! — Joy: Really? Congratulations! — Karim: Thanks!", "(b) Toma: Our team lost the football match. — Rina: Oh, that's bad luck! You'll do better next time.", "(c) Rafi: Congratulations on your good result! — Me: Thank you, Rafi.", "(d) Me: Why were you absent, Mitu? — Mitu: I was ill with a fever. — Me: I'm sorry to hear that. How do you feel now?", "(e) Sumon: I've been selected for a music programme on TV! — Me: That's marvellous! Congratulations!"],
      note: "পরীক্ষায় সংলাপ লেখার সময় নাম দিয়ে শুরু করবে, আর প্রতিক্রিয়ার পরে ছোট একটা প্রশ্ন বা শুভকামনা যোগ করলে সংলাপ স্বাভাবিক হয়।" }
  ],
  more: [
    { k: "১", q: "সুখবর না দুঃসংবাদ? ঠিক প্রতিক্রিয়া লেখো:", ol: true,
      items: ["My sister got married yesterday.", "I couldn't catch the train.", "Our school won the debate competition.", "My grandfather is in hospital.", "I've found my lost watch."],
      a: ["Congratulations to your sister! That's wonderful!", "Oh, that's bad luck!", "Well done! That's marvellous!", "I'm sorry to hear that. I hope he gets well soon.", "Great! I'm glad to hear that."] },
    { k: "২", q: "সংলাপটি পূর্ণ করো:", items: ["Rina: Hi, Tisha! Why do you look so happy?", "Tisha: I've got the first prize in the art competition!", "Rina: (a) ___", "Tisha: (b) ___", "Rina: What did you draw?", "Tisha: (c) ___"],
      a: ["(a) Wow! Congratulations! That's wonderful!", "(b) Thanks, Rina.", "(c) I drew a picture of a village fair."] },
    { k: "৩", q: "শব্দটি কোন অর্থে এসেছে? (জনপ্রিয় সাফল্য / আঘাত করা / ছবি রাখার খাতা / গানের সংকলন)", ol: true,
      items: ["The stone hit the car.", "Her first song was a hit.", "I have a family album at home.", "Rahul's new album has ten songs."],
      a: ["আঘাত করা", "জনপ্রিয় সাফল্য", "ছবি রাখার খাতা", "গানের সংকলন"] },
    { k: "৪", q: "Present Perfect দিয়ে খবর দাও:", ol: true, items: ["I / lose / my library card", "My brother / pass / the exam", "We / just / finish / our project"],
      a: ["I have lost my library card.", "My brother has passed the exam.", "We have just finished our project."] }
  ],
  tale: {
    title: "Two Phone Calls for Grandma", bnTitle: "দাদির দুটি ফোনকল",
    en: ["Grandma Rokeya lives alone in a village near Bogura. Every Friday evening, her two grandchildren call her from Dhaka.",
      "This Friday, Tanvir called first. \"Dadi, I've got a scholarship for my good result!\" he shouted. Grandma smiled so widely that her eyes nearly closed. \"Well done, my dear! That's wonderful news! I'm so proud of you.\" \"Thank you, Dadi,\" said Tanvir.",
      "An hour later the phone rang again. It was Nupur. Her voice was low. \"Dadi, I fell off my bicycle and broke my arm. I can't play in the cricket match next week.\"",
      "\"Oh, I'm so sorry to hear that, my sweet,\" said Grandma softly. \"Does it hurt a lot? Don't worry about the match. There will be many more matches. Get well soon.\" Nupur felt a little better.",
      "That night Grandma wrote two words in her diary: 'Congratulations' and 'Get well'. \"One family, two pieces of news,\" she said to herself, \"and both need a kind word.\""],
    bn: ["দাদি রোকেয়া বগুড়ার কাছে একটি গ্রামে একা থাকেন। প্রতি শুক্রবার সন্ধ্যায় ঢাকা থেকে তাঁর দুই নাতি-নাতনি ফোন করে।",
      "এই শুক্রবার তানভীর আগে ফোন করল। \"দাদি, ভালো ফলের জন্য আমি বৃত্তি পেয়েছি!\" সে চিৎকার করে বলল। দাদি এত চওড়া হাসলেন যে চোখ প্রায় বুজে এল। \"শাবাশ, সোনা! খুব ভালো খবর! তোমাকে নিয়ে আমি গর্বিত।\" \"ধন্যবাদ, দাদি,\" বলল তানভীর।",
      "এক ঘণ্টা পর আবার ফোন বাজল। এবার নূপুর। তার গলা নিচু। \"দাদি, সাইকেল থেকে পড়ে আমার হাত ভেঙে গেছে। পরের সপ্তাহের ক্রিকেট ম্যাচে খেলতে পারব না।\"",
      "\"আহা, শুনে খুব খারাপ লাগল, সোনা,\" দাদি নরম গলায় বললেন। \"খুব ব্যথা করছে? ম্যাচ নিয়ে ভেবো না, আরও অনেক ম্যাচ আসবে। তাড়াতাড়ি সেরে ওঠো।\" নূপুরের একটু ভালো লাগল।",
      "সে রাতে দাদি ডায়েরিতে দুটি শব্দ লিখলেন: ‘অভিনন্দন’ আর ‘সেরে ওঠো’। মনে মনে বললেন, \"এক পরিবার, দুটি খবর — দুটোতেই দরকার একটা মমতার কথা।\""],
    words: [["scholarship", "বৃত্তি"], ["widely", "চওড়াভাবে"], ["broke (break)", "ভেঙে গেল"], ["Get well soon", "তাড়াতাড়ি সেরে ওঠো"]],
    qs: [["Who are Tanvir and Nupur?", "They are Grandma Rokeya's grandchildren who live in Dhaka."], ["What good news did Tanvir give?", "He got a scholarship for his good result."], ["How did Grandma respond to the good news?", "She said, “Well done! That's wonderful news! I'm so proud of you.”"], ["What bad news did Nupur give?", "She fell off her bicycle, broke her arm and could not play in the cricket match."], ["What did Grandma say to comfort Nupur?", "She said she was sorry to hear it, told her not to worry about the match and wished her to get well soon."], ["গল্পের শেষ বাক্যের শিক্ষা কী?", "খুশির খবরে অভিনন্দন আর কষ্টের খবরে সহানুভূতি — দুই ক্ষেত্রেই একটি সদয় কথা মানুষকে ভালো রাখে।"]],
    link: "Lesson 2-এর দুই ভাগ — সুখবরে Well done/Congratulations, দুঃসংবাদে I'm sorry to hear that — এক গল্পে দাদির দুটি ফোনকলে।"
  }
});

/* ═══════════════ Lesson 3: At a Railway Station ═══════════════ */
if (U[3]) Object.assign(U[3], {
  theme: {
    name: "প্ল্যাটফর্ম নম্বর এক",
    line: "টিকিট কাউন্টারে লম্বা লাইন, চায়ের দোকানে আড্ডা, ভারী স্যুটকেস, বেঞ্চে ম্যাগাজিন — আর হুইসেল বাজিয়ে ছেড়ে যাচ্ছে ঢাকার ট্রেন।",
    pal: { ink: "#2d6a4f", "ink-2": "#1b4332", accent: "#d4a017", "accent-soft": "#fbf1d0", wash: "#e8f3ec", stamp: "#c0392b" },
    svg: `<svg viewBox="0 0 480 260" role="img" aria-label="রেলস্টেশনের প্ল্যাটফর্ম: সবুজ-হলুদ ট্রেন ছাড়ছে, ইঞ্জিন থেকে ধোঁয়া আর Whistle লেখা; ওপরে দেয়ালঘড়ি আর Platform 1 সাইনবোর্ড; বাঁয়ে Tickets লেখা কাউন্টারের সামনে লাইন, মাঝে চায়ের দোকানে কাপ, ডানে বেঞ্চে ম্যাগাজিন হাতে এক নারী ও পাশে স্যুটকেস">
  <rect width="480" height="260" fill="#eaf4ee"/>
  <rect x="0" y="40" width="480" height="12" fill="#1b4332"/>${[40, 160, 280, 400].map((x) => `<rect x="${x}" y="52" width="10" height="150" fill="#3c6e57"/>`).join("")}
  <g transform="translate(206 14)"><rect width="68" height="24" rx="5" fill="#1b4332"/><text x="34" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" font-family="Nunito,sans-serif">Platform 1</text></g>
  <g transform="translate(330 76)"><circle r="18" fill="#fff" stroke="#1b4332" stroke-width="4"/><path d="M0 0V-11M0 0h8" stroke="#1b4332" stroke-width="3" stroke-linecap="round"/></g>
  <g transform="translate(60 96)"><rect width="330" height="66" rx="10" fill="#2d6a4f"/><rect y="50" width="330" height="8" fill="#d4a017"/>${[20, 80, 140, 200, 260].map((x) => `<rect x="${x}" y="12" width="40" height="28" rx="4" fill="#cfe8f5"/>`).join("")}<circle cx="40" cy="70" r="9" fill="#333"/><circle cx="290" cy="70" r="9" fill="#333"/></g>
  <g transform="translate(390 100)"><rect width="70" height="62" rx="10" fill="#1b4332"/><rect x="10" y="10" width="30" height="24" rx="4" fill="#cfe8f5"/><circle cx="56" cy="66" r="9" fill="#333"/><circle cx="20" cy="66" r="9" fill="#333"/><rect x="48" y="-22" width="14" height="22" fill="#1b4332"/></g>
  <g fill="#d8dde0" opacity=".9"><circle cx="455" cy="62" r="12"/><circle cx="440" cy="44" r="10"/><circle cx="460" cy="30" r="8"/></g>
  <text x="410" y="92" font-size="12" font-weight="900" fill="#c0392b" font-family="Nunito,sans-serif">Whistle!</text>
  <rect y="178" width="480" height="82" fill="#c9b99a"/><path d="M0 178h480" stroke="#d4a017" stroke-width="6" stroke-dasharray="20 10"/>
  <g transform="translate(12 186)"><rect width="74" height="60" rx="5" fill="#8b5a2b"/><rect x="6" y="6" width="62" height="18" rx="3" fill="#fff"/><text x="37" y="19" text-anchor="middle" font-size="10" font-weight="800" fill="#8b5a2b" font-family="Nunito,sans-serif">TICKETS</text>${[92, 112, 132].map((x, i) => `<g transform="translate(${x} 8)"><circle cx="0" cy="0" r="6" fill="#c08457"/><path d="M0 6v22M0 28l-5 16M0 28l5 16" stroke="${["#c0392b", "#2d6a4f", "#7a3e9d"][i]}" stroke-width="5" stroke-linecap="round"/></g>`).join("")}</g>
  <g transform="translate(200 196)"><rect width="70" height="44" rx="6" fill="#d4a017"/><text x="35" y="16" text-anchor="middle" font-size="10" font-weight="800" fill="#5a3d00" font-family="Nunito,sans-serif">TEA</text>${[14, 34, 54].map((x) => `<path d="M${x - 6} 24h12v12h-12z" fill="#fff"/>`).join("")}</g>
  <g transform="translate(330 214)"><rect width="110" height="10" rx="3" fill="#5b3a22"/><path d="M8 10v22M102 10v22" stroke="#5b3a22" stroke-width="5"/><circle cx="50" cy="-16" r="8" fill="#c08457"/><path d="M50 -8v18" stroke="#c0392b" stroke-width="8" stroke-linecap="round"/><rect x="58" y="-10" width="18" height="14" fill="#2b8fd6"/><rect x="80" y="-14" width="26" height="22" rx="3" fill="#7a3e9d"/></g>
</svg>`
  },
  concept: {
    intro: "চোখে দেখা একটি ব্যস্ত জায়গার ছবি শব্দে আঁকা — কে কোথায় কী করছিল — এটাই এই লেসনের মূল দক্ষতা।",
    cards: [
      ["🚉", "পাঠ: স্টেশনের ভিড়", "বক্তা বন্ধু সাজ্জাদকে বিদায় দিতে স্টেশনে এসেছে। চারপাশে কে কী করছিল তার বর্ণনা, শেষে ট্রেন ছাড়ে আর দুই বন্ধু বিদায় নেয়।"],
      ["⏳", "Past Continuous", "was/were + verb-ing — অতীতের কোনো মুহূর্তে চলমান কাজ: A woman was standing in the queue."],
      ["↔️", "বিপরীত শব্দ", "see off ↔ receive, long ↔ short, quiet ↔ busy, heavy ↔ light, pick up ↔ drop।"],
      ["🖼️", "ছবি ও অভিজ্ঞতা বর্ণনা", "A3-এ ছবির স্টেশন বর্ণনা, A4-এ নিজের দেখা দোকানপাট, বাসস্ট্যান্ড বা মেলার বর্ণনা।"]
    ],
    big: "কোনো জায়গা বর্ণনার কৌশল: প্রথমে জায়গা ও উপলক্ষ, তারপর একে একে মানুষ আর তাদের কাজ (Past Continuous), শেষে নিজে কী করলে আর কী ঘটল (Simple Past)।"
  },
  steps: [
    { k: "পাঠ ১", t: "কেন স্টেশনে আসা",
      bn: ["বক্তা আর তার বন্ধু সাজ্জাদ রেলস্টেশনে বসে আছে। সাজ্জাদ ঢাকায় বড় বোনের বাসায় যাচ্ছে, আর বক্তা এসেছে তাকে বিদায় জানাতে (see off)।"],
      keys: [["I came to see him off.", "আমি তাকে বিদায় জানাতে এসেছিলাম।"]] },
    { k: "পাঠ ২", t: "ভিড়ের ছবি — কে কী করছিল",
      bn: ["স্টেশন ছিল খুব ভিড়। টিকিট কাউন্টারে মানুষের লম্বা লাইন। লাইনে দাঁড়ানো এক মহিলা সন্তানের হাত শক্ত করে ধরে আছেন। চায়ের দোকানের সামনে একদল তরুণ জোরে জোরে কথা বলছে আর চা খাচ্ছে। এক বৃদ্ধ দম্পতি বসে বিশ্রাম নেওয়ার মতো নিরিবিলি জায়গা খুঁজছেন।",
        "বিশ্রামকক্ষও (waiting room) ভিড়ে ঠাসা। এক লোক তিনটি ভারী স্যুটকেস বয়ে নিতে চেষ্টা করছে। এক কোণে মালপত্র নিয়ে বেঞ্চে বসে এক তরুণী ম্যাগাজিন পড়ছেন।"],
      keys: [["There was a long line of people at the ticket counter.", "টিকিট কাউন্টারে মানুষের লম্বা লাইন ছিল।"], ["A woman was standing in the queue.", "একজন মহিলা লাইনে দাঁড়িয়ে ছিলেন।"], ["An old couple was trying to find a quiet place.", "এক বৃদ্ধ দম্পতি একটা নিরিবিলি জায়গা খোঁজার চেষ্টা করছিলেন।"]],
      note: "লক্ষ করো, প্রায় প্রতিটি বর্ণনা was/were + -ing দিয়ে — ওই মুহূর্তে কাজগুলো চলছিল। queue = line (লাইন)।" },
    { k: "পাঠ ৩", t: "বিদায়ের মুহূর্ত",
      bn: ["দুই বন্ধু একটা খবরের কাগজের দোকানের কাছে দাঁড়িয়ে গল্প করছিল আর চারপাশের ভিড় দেখছিল। একটু পরেই সাজ্জাদের ট্রেন ছাড়তে শুরু করে। ট্রেনের হুইসেল বাজতেই সাজ্জাদ স্যুটকেস তুলে নেয়, আর দুজন একে অপরকে বিদায় জানায়।"],
      keys: [["As the train whistled, he picked up his suitcase.", "ট্রেনের হুইসেল বাজতেই সে স্যুটকেসটা তুলে নিল।"], ["We said goodbye to each other.", "আমরা একে অপরকে বিদায় জানালাম।"]] },
    { k: "A1–A4", t: "অনুশীলনীগুলো কী চায়",
      bn: ["A1: বক্তা স্টেশনে কী দেখল আর কী করল, নিজের ভাষায় বলতে হবে। A2: কলাম A-এর শব্দের বিপরীত শব্দ কলাম B থেকে মেলাতে হবে। A3: বইয়ের ছবির প্ল্যাটফর্মে কী কী দেখা যাচ্ছে আর কী ঘটছে বলতে হবে। A4: দোকানপাট, বাসস্ট্যান্ড বা মেলা — যেকোনো একটিতে গিয়ে কী দেখেছ, কী ঘটছিল আর তুমি কী করেছিলে, বর্ণনা করতে হবে।"] }
  ],
  make: [
    { w: "see off", bn: "বিদায় জানাতে যাওয়া", pat: "Subject + see/saw + someone + off (at place)",
      ex: [["We saw Uncle off at the airport.", "আমরা চাচাকে বিমানবন্দরে বিদায় জানালাম।"], ["Will you come to see me off tomorrow?", "কাল আমাকে বিদায় জানাতে আসবে?"]],
      task: "কাউকে বিদায় জানানোর একটি বাক্য লেখো।", model: "My father and I went to the launch terminal to see my cousin off." },
    { w: "crowded", bn: "ভিড়পূর্ণ", pat: "Place + is/was + crowded (with people)",
      ex: [["The market was crowded before Eid.", "ঈদের আগে বাজার ভিড়ে ঠাসা ছিল।"], ["The bus is too crowded today.", "আজ বাসে অনেক ভিড়।"]],
      task: "তোমার দেখা একটি ভিড়ের জায়গা নিয়ে লেখো।", model: "The book fair was crowded with children and parents." },
    { w: "queue", bn: "লাইন, সারি", pat: "stand in a queue / wait in the queue",
      ex: [["People were standing in a queue at the bank.", "ব্যাংকে মানুষ লাইনে দাঁড়িয়ে ছিল।"], ["Please wait in the queue.", "দয়া করে লাইনে অপেক্ষা করুন।"]],
      task: "queue দিয়ে একটি বাক্য লেখো।", model: "We stood in a long queue to buy tickets for the zoo." },
    { w: "tightly", bn: "শক্ত করে", pat: "hold / tie + something + tightly",
      ex: [["Hold the rope tightly.", "দড়িটা শক্ত করে ধরো।"], ["She tied the parcel tightly.", "সে পার্সেলটা শক্ত করে বাঁধল।"]],
      task: "tightly দিয়ে একটি বাক্য লেখো।", model: "The little girl held her father's hand tightly in the crowd." },
    { w: "luggage", bn: "মালপত্র (ব্যাগ, স্যুটকেস)", pat: "luggage (uncountable) — a lot of luggage, two pieces of luggage",
      ex: [["We had too much luggage for the rickshaw.", "রিকশার জন্য আমাদের মালপত্র অনেক বেশি ছিল।"], ["Keep your luggage with you.", "মালপত্র নিজের কাছে রাখো।"]],
      task: "luggage দিয়ে বাক্য লেখো (luggages লিখবে না!)।", model: "The porter carried our luggage to the train." },
    { w: "pick up", bn: "তুলে নেওয়া", pat: "pick up + something / pick something up",
      ex: [["Pick up the paper from the floor.", "মেঝে থেকে কাগজটা তুলে নাও।"], ["He picked up his bag and ran.", "সে ব্যাগটা তুলে নিয়ে দৌড় দিল।"]],
      task: "pick up দিয়ে অতীতের বাক্য লেখো।", model: "I picked up the fallen mango and washed it." },
    { w: "whistle", bn: "বাঁশি বাজানো; হুইসেল", pat: "The train / referee + whistled",
      ex: [["The referee whistled and the game started.", "রেফারি বাঁশি বাজালেন, খেলা শুরু হলো।"], ["We heard the whistle of the train.", "আমরা ট্রেনের হুইসেল শুনলাম।"]],
      task: "whistle দিয়ে একটি বাক্য লেখো।", model: "The guard whistled and the train began to move." }
  ],
  grammar: [
    { t: "Past Continuous: অতীতে চলমান কাজ",
      use: "অতীতের কোনো নির্দিষ্ট মুহূর্তে কোন কাজ চলছিল, তা বোঝাতে — বর্ণনার পটভূমি তৈরিতে খুব কাজে লাগে।",
      form: "I/He/She/It + was + verb-ing\nWe/You/They + were + verb-ing",
      pts: ["একবচন subject (a woman, an old couple, a group) → was", "বহুবচন subject (people, students, they) → were", "‘a group of young people was talking’ — group একটি দল ধরে was এসেছে।", "চলমান কাজের মাঝে হঠাৎ ঘটনা: I was reading when the train whistled. (চলমান → Past Continuous, হঠাৎ ঘটনা → Simple Past)"],
      ex: [["A young lady was reading a magazine.", "এক তরুণী ম্যাগাজিন পড়ছিলেন।"], ["Some boys were playing on the platform.", "কয়েকটি ছেলে প্ল্যাটফর্মে খেলছিল।"], ["We were talking when the train started.", "ট্রেন যখন ছাড়ল, আমরা তখন কথা বলছিলাম।"]],
      err: [["The children was shouting.", "The children were shouting.", "children বহুবচন → were।"], ["She was read a magazine.", "She was reading a magazine.", "was-এর পরে verb-ing।"]],
      drill: [["সঠিক রূপ: A man (carry) three suitcases.", "A man was carrying three suitcases."], ["সঠিক রূপ: The passengers (wait) for the train.", "The passengers were waiting for the train."], ["জোড়া লাগাও: I / sleep — the phone / ring (when)", "I was sleeping when the phone rang."]] },
    { t: "There was / There were: কী ছিল",
      use: "কোনো জায়গায় কী ছিল বা কত মানুষ ছিল তা বর্ণনা করতে।",
      form: "There was + একবচন / uncountable\nThere were + বহুবচন",
      ex: [["There was a long line at the counter.", "কাউন্টারে লম্বা লাইন ছিল।"], ["There were many people in the waiting room.", "বিশ্রামকক্ষে অনেক মানুষ ছিল।"]],
      drill: [["There ___ two tea stalls on the platform.", "were"], ["There ___ a lot of noise.", "was"]] }
  ],
  solve: [
    { k: "A1", q: "বক্তা স্টেশনে কী দেখল ও কী করল — নিজের ভাষায় (নমুনা)",
      a: ["The speaker went to the railway station to see off his friend Sajjad, who was going to his elder sister's house in Dhaka. The station was full of people. He saw a long queue at the ticket counter, where a mother was holding her child's hand. Some young men were chatting loudly over cups of tea, and an old couple was looking for a calm place to rest. In the busy waiting room, one man was struggling with three heavy suitcases, and a young woman was reading a magazine in a corner. The two friends stood near a newspaper stall, talking and watching the crowd. When the train whistled, Sajjad picked up his suitcase and they said goodbye."],
      note: "নিজের ভাষায় বলতে মানে বইয়ের বাক্য হুবহু না তুলে একই তথ্য অন্য শব্দে বলা — যেমন long line → long queue, talking loudly → chatting loudly।" },
    { k: "A2", q: "বিপরীত শব্দ মেলাও", ol: true,
      a: ["see off → receive (বিদায় দেওয়া ↔ অভ্যর্থনা জানানো)", "long → short", "quiet → busy", "heavy → light", "pick up → drop"],
      note: "বইয়ে see off–receive মেলানো উদাহরণ হিসেবে দেওয়া আছে।" },
    { k: "A3", q: "ছবি দেখে বলো কী দেখা যাচ্ছে ও কী ঘটছে (নমুনা)", ol: true,
      a: ["This is a busy railway platform. A train is standing beside it.", "Many passengers are getting on the train.", "A woman in a sari is walking towards the train with her little daughter.", "A man is helping a small boy to climb into the compartment.", "A porter is carrying heavy luggage on his head.", "A vendor is selling things from a tray near a pillar.", "Some people are looking out of the train windows."],
      note: "ছবির বর্ণনা বর্তমানে চলমান, তাই Present Continuous (is/are + -ing) ব্যবহার করবে।" },
    { k: "A4", q: "একটি জায়গায় গিয়ে কী দেখেছ, কী ঘটছিল ও তুমি কী করেছিলে (নমুনা: মেলা)",
      a: ["A Visit to a Village Fair\nLast Pahela Baishakh I went to a village fair with my cousins. It was very crowded. Children were riding the merry-go-round and shouting with joy. Some women were buying glass bangles and clay pots. A man was selling colourful balloons, and a group of boys was watching a puppet show. Near a big banyan tree, an old man was playing a flute. The air smelt of jilapi and fried snacks. I bought a clay horse for my little sister and ate some sweets. We came back home in the evening, tired but very happy."],
      note: "চাইলে shopping place বা bus station নিয়েও একই কাঠামোয় লিখতে পারো: জায়গা ও সময় → মানুষ কী করছিল (was/were + -ing) → তুমি কী করলে (Simple Past) → অনুভূতি।" }
  ],
  more: [
    { k: "১", q: "Past Continuous দিয়ে বাক্য পূর্ণ করো (verb বন্ধনীতে):", ol: true,
      items: ["A porter ___ (carry) a big box.", "Two girls ___ (eat) chips.", "The station master ___ (talk) on the phone.", "Some people ___ (sleep) on the benches."],
      a: ["was carrying", "were eating", "was talking", "were sleeping"] },
    { k: "২", q: "বিপরীত শব্দ লেখো:", ol: true, items: ["arrive", "crowded", "loudly", "young", "inside"],
      a: ["leave / depart", "empty", "quietly / softly", "old", "outside"] },
    { k: "৩", q: "অনুচ্ছেদ পড়ে উত্তর দাও: “Last Friday I went to the bus terminal to receive my aunt. Her bus was late. Hawkers were shouting, and a little boy was crying for an ice cream. When the bus arrived, my aunt waved at me from the window.”", ol: true,
      items: ["Why did the writer go to the bus terminal?", "Was the bus on time?", "What were the hawkers doing?", "Why was the little boy crying?", "What did the aunt do when the bus arrived?"],
      a: ["The writer went there to receive his/her aunt.", "No, the bus was late.", "They were shouting.", "He was crying for an ice cream.", "She waved at the writer from the window."] },
    { k: "৪", q: "‘A Bus Station’ নিয়ে ৮–১০ বাক্যের বর্ণনা লেখো (নমুনা উত্তর আছে)",
      a: ["Last month I went to Gabtoli bus station with my father. It was very noisy and crowded. Buses were coming in and going out every minute. Ticket sellers were calling out the names of different towns. A woman was sitting on her bag and feeding her baby. Some students were standing in a queue at a counter. A hawker was selling water and peanuts. We bought our tickets and waited for twenty minutes. At last our bus arrived and we got on it. It was a tiring but interesting experience."] }
  ],
  tale: {
    title: "The Red Suitcase", bnTitle: "লাল স্যুটকেস",
    en: ["Kamalapur Railway Station was full of noise on Thursday evening. Mim and her father had come to receive her grandmother from Chattogram.",
      "While they were waiting on Platform 3, Mim looked around. A tea seller was pouring tea from a big kettle. Two porters were arguing about a trolley. A little boy was chasing a pigeon, and his mother was calling him back.",
      "Then Mim noticed something strange. A red suitcase was standing alone near a bench. Nobody was sitting there. \"Baba, whose suitcase is that?\" she asked.",
      "Her father went to the station office and told a railway police officer. The officer made an announcement. A few minutes later, an old man came running. \"Thank you! I was buying a newspaper and I forgot it!\" he said, picking up the suitcase.",
      "Just then the Chattogram train whistled into the station. Grandma stepped down, and Mim ran to hug her. \"Dadu, I have a station story for you,\" she said with a smile."],
    bn: ["বৃহস্পতিবার সন্ধ্যায় কমলাপুর রেলস্টেশন কোলাহলে ভরা। মিম আর তার বাবা চট্টগ্রাম থেকে আসা দাদিকে আনতে (receive) এসেছে।",
      "তারা যখন ৩ নম্বর প্ল্যাটফর্মে অপেক্ষা করছিল, মিম চারপাশে তাকাল। এক চা-বিক্রেতা বড় কেতলি থেকে চা ঢালছিল। দুজন কুলি একটা ট্রলি নিয়ে তর্ক করছিল। ছোট্ট এক ছেলে একটা কবুতরের পেছনে ছুটছিল, আর তার মা তাকে ডেকে ফেরাচ্ছিলেন।",
      "তখন মিম অদ্ভুত একটা জিনিস লক্ষ করল। একটা বেঞ্চের পাশে একটা লাল স্যুটকেস একা দাঁড়িয়ে আছে, কেউ সেখানে বসে নেই। \"বাবা, স্যুটকেসটা কার?\" সে জিজ্ঞেস করল।",
      "বাবা স্টেশন অফিসে গিয়ে রেল পুলিশের এক কর্মকর্তাকে জানালেন। কর্মকর্তা মাইকে ঘোষণা দিলেন। কয়েক মিনিট পর এক বৃদ্ধ দৌড়ে এলেন। \"ধন্যবাদ! আমি খবরের কাগজ কিনছিলাম আর এটার কথা ভুলে গিয়েছিলাম!\" বলে তিনি স্যুটকেসটা তুলে নিলেন।",
      "ঠিক তখনই হুইসেল বাজিয়ে চট্টগ্রামের ট্রেন স্টেশনে ঢুকল। দাদি নেমে এলেন, মিম দৌড়ে গিয়ে তাঁকে জড়িয়ে ধরল। হেসে বলল, \"দাদু, তোমার জন্য একটা স্টেশনের গল্প আছে।\""],
    words: [["receive", "কাউকে আনতে যাওয়া, অভ্যর্থনা জানানো"], ["porter", "কুলি"], ["arguing", "তর্ক করছিল"], ["announcement", "ঘোষণা"]],
    qs: [["Why did Mim and her father go to the station?", "They went there to receive Mim's grandmother, who was coming from Chattogram."], ["What were the porters doing?", "They were arguing about a trolley."], ["What strange thing did Mim notice?", "She noticed a red suitcase standing alone near a bench with nobody around."], ["What did her father do?", "He told a railway police officer at the station office, and the officer made an announcement."], ["Why did the old man forget his suitcase?", "He was buying a newspaper and forgot it."], ["Lesson 3-এর বক্তা এসেছিল see off করতে, মিম কেন এসেছিল? দুটির পার্থক্য কী?", "মিম এসেছিল receive করতে — কাউকে আনতে বা অভ্যর্থনা জানাতে। see off মানে বিদায় দেওয়া; এ দুটি পরস্পরের বিপরীত।"]],
    link: "Lesson 3-এর মতোই এখানে স্টেশনের মানুষজন Past Continuous-এ বর্ণিত (was pouring, were arguing, was chasing), আর A2-এর see off ↔ receive গল্পে উল্টো দিক থেকে এসেছে।"
  }
});
})();

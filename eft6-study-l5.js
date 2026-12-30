// ৬ষ্ঠ শ্রেণি English for Today (২০২৬) · Lesson ১৩–১৫: গভীর পাঠ ও স্কুল-পরীক্ষার ধাঁচে প্রশ্নসেট।
// সব ব্যাখ্যা, সমাধান, প্রশ্ন, অনুচ্ছেদ ও গল্প প্রশ্নপাঠের নিজস্ব লেখা; পাঠ্যবইয়ের গদ্য, গল্প ও সংলাপ হুবহু পুনর্মুদ্রণ করা হয়নি।
(() => {
const U = window.EFT5_UNITS;
if (!U) return;
const EXAM_INTRO = "স্কুলের অর্ধবার্ষিক ও বার্ষিক পরীক্ষার ধাঁচে সাজানো: Part A (Reading) — পাঠ্যবইয়ের অংশ (Seen) ও নতুন অনুচ্ছেদ (Unseen), Part B (Writing), আর দ্বিতীয় পত্রের গ্রামার। প্রতিটি প্রশ্নের পাশে নম্বর-বিভাজন দেওয়া আছে। আগে খাতায় উত্তর লেখো, তারপর সমাধান খুলে মিলাও।";
const LISTEN = "এই শূন্যস্থানগুলো শিক্ষকের পড়া বা অডিও থেকে পূরণ করার কথা, যা পাঠ্যবইয়ে ছাপা নেই। তাই প্রসঙ্গ দেখে সবচেয়ে সম্ভাব্য শব্দ দেওয়া হলো; অডিওর শব্দ একটু আলাদা হতে পারে।";

/* ═══════════════ Lesson 13: Our Pride ═══════════════ */
if (U[13]) Object.assign(U[13], {
  theme: {
    name: "বিজয়ের সকাল",
    line: "ভোরের লাল সূর্য, সাভারের স্মৃতিসৌধের দিকে ফুল হাতে লম্বা সারি, আকাশে লাল-সবুজ পতাকা — ১৬ ডিসেম্বর, আমাদের গৌরব।",
    pal: { ink: "#006a4e", "ink-2": "#004a36", accent: "#e8323f", "accent-soft": "#fde3e5", wash: "#e8f4ef", stamp: "#e8323f" },
    svg: `<svg viewBox="0 0 480 260" role="img" aria-label="ভোরের আকাশে বড় লাল সূর্য; মাঝে ত্রিভুজাকার কয়েকটি ধাপে উঁচু হয়ে ওঠা স্মৃতিসৌধের ধূসর অবয়ব; সামনে সবুজ মাঠ আর লাল-সবুজ পতাকা হাতে ফুলের তোড়া নিয়ে সারিবদ্ধ মানুষ; বেদিতে ফুলের মালা">
  <defs><linearGradient id="l13sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9c2"/><stop offset="1" stop-color="#fff4ea"/></linearGradient></defs>
  <rect width="480" height="260" fill="url(#l13sky)"/><circle cx="240" cy="110" r="46" fill="#e8323f" opacity=".9"/>
  ${[[240, 30, 60], [222, 52, 76], [258, 52, 76], [206, 74, 92], [274, 74, 92], [192, 96, 108], [288, 96, 108]].map(([x, top, w], i) => `<path d="M${x} ${top}L${x - w / 6} 190h${w / 3}z" fill="${i ? "#9aa3ab" : "#7d868f"}" opacity="${1 - i * 0.07}"/>`).join("")}
  <rect y="190" width="480" height="70" fill="#4fa36b"/><rect x="170" y="186" width="140" height="10" fill="#c9cfd4"/>
  ${[[184, "#e8323f"], [206, "#f2c94c"], [228, "#e8323f"], [250, "#fff"], [272, "#e8323f"], [294, "#f2c94c"]].map(([x, c]) => `<circle cx="${x}" cy="184" r="7" fill="${c}"/>`).join("")}
  ${[60, 100, 140, 340, 380, 420].map((x, i) => `<g transform="translate(${x} 214)"><circle cx="0" cy="-10" r="7" fill="#c08457"/><path d="M0-3v22" stroke="${i % 2 ? "#006a4e" : "#2b4f9a"}" stroke-width="8" stroke-linecap="round"/><path d="M6 2l10-6" stroke="#c08457" stroke-width="4" stroke-linecap="round"/><circle cx="18" cy="-8" r="5" fill="#e8323f"/></g>`).join("")}
  ${[[30, 40], [440, 46]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="M0 0v80" stroke="#5b3a22" stroke-width="3"/><rect x="2" y="0" width="36" height="22" fill="#006a4e"/><circle cx="18" cy="11" r="7" fill="#e8323f"/></g>`).join("")}
</svg>`
  },
  concept: {
    intro: "আমাদের জাতীয় গৌরবের দিন বিজয় দিবস — কেন গুরুত্বপূর্ণ, কীভাবে পালন করি, আর নিজের অভিজ্ঞতা ইংরেজিতে বলা ও লেখা।",
    cards: [
      ["🇧🇩", "A: বিজয় দিবসের অনুচ্ছেদ", "১৯৭১ সালের ১৬ ডিসেম্বর নয় মাসের রক্তক্ষয়ী যুদ্ধের পর বাংলাদেশ স্বাধীন হয়। দিনটি জাতীয় গৌরবের, আবার লাখো মানুষের আত্মত্যাগ স্মরণেরও দিন।"],
      ["🌅", "পালনের ধরন", "ভোরে ৩১ বার তোপধ্বনি, পতাকা উত্তোলন, নানা অনুষ্ঠান, কুচকাওয়াজ; সাভারের জাতীয় স্মৃতিসৌধে ফুল দিয়ে শহিদদের শ্রদ্ধা জানানো।"],
      ["🎧", "B: শান্তার সংলাপ", "শিক্ষক আর শান্তার কথোপকথন শুনে শূন্যস্থান পূরণ — শান্তা পরিবারের সাথে স্মৃতিসৌধে গিয়েছিল, ফুল দিয়েছিল, মুক্তিযোদ্ধাদের সাথে হাত মিলিয়েছিল।"],
      ["🎤", "C–F: শব্দ, সাক্ষাৎকার, লেখা", "শব্দের অর্থ মেলানো, সঙ্গীর সাক্ষাৎকার নেওয়া, তার জাতীয় দিবস পালন নিয়ে অনুচ্ছেদ আর নিজের অভিজ্ঞতা লেখা।"]
    ],
    big: "অতীতের অভিজ্ঞতা বলতে Simple Past (went, placed, saw, felt)। আর কাউকে শ্রদ্ধা জানানোর ভাষা: pay homage/tribute/respect to, commemorate the sacrifice, place a wreath।"
  },
  steps: [
    { k: "A (১ম অনুচ্ছেদ)", t: "১৬ ডিসেম্বরের তাৎপর্য",
      bn: ["বাংলাদেশের মানুষের জন্য ১৬ ডিসেম্বর এক স্মরণীয় দিন। ১৯৭১ সালের এই দিনে পাকিস্তানি সেনাবাহিনীর বিরুদ্ধে নয় মাসের রক্তক্ষয়ী যুদ্ধের পর বাংলাদেশ স্বাধীনতা অর্জন করে। দিনটি জাতীয় গৌরবের, আবার লাখো মানুষের আত্মত্যাগ স্মরণেরও দিন। বইয়ের তথ্য অনুযায়ী, এ যুদ্ধে ত্রিশ লাখ মানুষকে হত্যা করা হয় এবং হাজার হাজার নারী নির্যাতনের শিকার হন।"],
      keys: [["December 16 is a remarkable day for Bangladeshi people.", "১৬ ডিসেম্বর বাংলাদেশের মানুষের জন্য এক স্মরণীয় দিন।"], ["It is a day of national pride.", "এটি জাতীয় গৌরবের দিন।"]] },
    { k: "A (২য় অনুচ্ছেদ)", t: "সারা দেশে উদ্‌যাপন",
      bn: ["সারা দেশে বিজয় দিবস খুব উৎসাহের সাথে পালিত হয়। দিন শুরু হয় ভোরে ৩১ বার তোপধ্বনি দিয়ে, তারপর সরকারি ভবন ও বেসরকারি প্রতিষ্ঠানে জাতীয় পতাকা ওঠানো হয়। যুদ্ধের শহিদদের শ্রদ্ধা জানাতে নানা রাজনৈতিক, সাংস্কৃতিক ও শিক্ষামূলক অনুষ্ঠান হয়। রঙিন পতাকা, ব্যানার আর শোভাযাত্রায় পুরো জাতি দিনটি উদ্‌যাপন করে।"],
      keys: [["The day begins with a 31-gun salute at dawn.", "ভোরে ৩১ বার তোপধ্বনির মাধ্যমে দিনের শুরু হয়।"], ["…to pay homage to the martyrs of the war.", "…যুদ্ধের শহিদদের প্রতি শ্রদ্ধা জানাতে।"]] },
    { k: "A (৩য় অনুচ্ছেদ)", t: "কুচকাওয়াজ আর স্মৃতিসৌধ",
      bn: ["জাতীয় প্যারেড গ্রাউন্ডে বড় সামরিক কুচকাওয়াজ হয়, যেখানে রাষ্ট্রপতি, প্রধানমন্ত্রী এবং সরকারি-বেসরকারি খাতের বিশিষ্টজনেরা যোগ দেন। সাভারের জাতীয় স্মৃতিসৌধ — যুদ্ধে প্রাণ দেওয়া সৈনিক ও সাধারণ মানুষের স্মরণে নির্মিত — সেদিন মানুষের শ্রদ্ধা জানানোর কেন্দ্র হয়ে ওঠে। সব শ্রেণি-পেশার মানুষ সেখানে ফুল দেন, দেশাত্মবোধক গান গান, আর জাতির বীরদের আত্মত্যাগ স্মরণ করেন।"],
      keys: [["People from all walks of life gather to offer flowers.", "সব শ্রেণি-পেশার মানুষ ফুল দিতে সমবেত হন।"]],
      note: "বইয়ে ‘colurful’ ছাপা — শুদ্ধ বানান colourful (ব্রিটিশ) বা colorful (আমেরিকান)।" },
    { k: "A1–A3", t: "শব্দার্থ, প্রশ্ন, গানের তালিকা",
      bn: ["A1-এ ছয়টি শব্দের অর্থ, A2-এ চারটি প্রশ্নের উত্তর, আর A3-এ মুক্তিযুদ্ধের সময় মানুষকে প্রেরণা দেওয়া দেশাত্মবোধক গানের তালিকা বানাতে হবে।"] },
    { k: "B", t: "শান্তার স্মৃতিসৌধ ভ্রমণ (শুনে পূরণ)",
      bn: ["শিক্ষক জানতে চান আমরা জাতীয় দিবস কীভাবে পালন করি। শান্তা জানায়, তারা শহিদ মিনারে যায়, সাভারের জাতীয় স্মৃতিসৌধে যায়। শিক্ষক জাতীয় স্মৃতিসৌধের ইংরেজি নাম জানতে চান, শান্তা বলে দেয়।",
        "শান্তা গত বছর ১৬ ডিসেম্বর বিজয় দিবসে মা-বাবা আর ভাইয়ের সাথে সেখানে গিয়েছিল। অনেক মানুষ এসেছিলেন শহিদদের শ্রদ্ধা জানাতে; তারা লম্বা সারিতে দাঁড়িয়ে ফুলের মালা দিয়েছিল। মা-বাবা তাকে গণকবর দেখিয়ে স্বাধীনতার জন্য মানুষের আত্মত্যাগের কথা বলেন; তার খুব কষ্ট লাগে, সে শহিদদের আত্মার জন্য দোয়া করে।",
        "সেখানে সব ধরনের মানুষ ছিলেন, মুক্তিযোদ্ধারাও। শান্তা তাঁদের সাথে হাত মেলায়, ফুল দেয়। শিক্ষক বলেন, তার নিশ্চয়ই খুব গর্ব হয়েছে; মুক্তিযোদ্ধারা আমাদের অনুপ্রেরণা।"],
      keys: [["We placed wreaths of flowers before the mausoleum.", "আমরা সৌধের সামনে ফুলের মালা অর্পণ করলাম।"], ["We should never forget their sacrifice.", "তাঁদের আত্মত্যাগ আমাদের কখনো ভোলা উচিত নয়।"], ["They are our source of inspiration.", "তাঁরা আমাদের অনুপ্রেরণার উৎস।"]] },
    { k: "C–F", t: "শব্দ মেলানো, সাক্ষাৎকার ও লেখা",
      bn: ["C-তে সাতটি শব্দ (celebrate, wreath, graveyard, independence, martyr, sacrifice, inspiration) অর্থের সাথে মেলাতে হবে। D-তে ছয়টি প্রশ্নে সঙ্গীর সাক্ষাৎকার: কোনো মহান দিনের অভিজ্ঞতা আছে কি, দিনটি কীসের, কোথায় গিয়েছিলে, কে সঙ্গে ছিল, কী করেছিলে, কেন দিনটি বিশেষ। E-তে সেই উত্তর দিয়ে সঙ্গীর জাতীয় দিবস পালন নিয়ে অনুচ্ছেদ, আর F-এ নিজের অভিজ্ঞতা।"] }
  ],
  make: [
    { w: "pay homage to", bn: "শ্রদ্ধা নিবেদন করা", pat: "pay homage/tribute/respect to + someone",
      ex: [["We pay homage to the martyrs on Victory Day.", "বিজয় দিবসে আমরা শহিদদের শ্রদ্ধা জানাই।"]],
      task: "pay homage to দিয়ে একটি বাক্য লেখো।", model: "Students went to the Shaheed Minar to pay homage to the language martyrs." },
    { w: "martyr", bn: "শহিদ", pat: "the martyrs of + war/movement",
      ex: [["The martyrs gave their lives for our freedom.", "শহিদেরা আমাদের স্বাধীনতার জন্য জীবন দিয়েছেন।"]],
      task: "martyr দিয়ে একটি বাক্য লেখো।", model: "We should never forget the martyrs of 1971." },
    { w: "sacrifice", bn: "আত্মত্যাগ / ত্যাগ করা", pat: "make a sacrifice / sacrifice + something for + someone",
      ex: [["Mothers sacrifice a lot for their children.", "মায়েরা সন্তানের জন্য অনেক ত্যাগ করেন।"]],
      task: "sacrifice দিয়ে একটি বাক্য লেখো।", model: "The freedom fighters sacrificed their lives for the country." },
    { w: "commemorate", bn: "স্মরণ করা (অনুষ্ঠান করে)", pat: "commemorate + event/person",
      ex: [["We commemorate 21 February as International Mother Language Day.", "আমরা ২১ ফেব্রুয়ারিকে আন্তর্জাতিক মাতৃভাষা দিবস হিসেবে স্মরণ করি।"]],
      task: "commemorate দিয়ে একটি বাক্য লেখো।", model: "Our school held a programme to commemorate the martyred intellectuals." },
    { w: "dedicate", bn: "উৎসর্গ করা", pat: "be dedicated to + someone/something",
      ex: [["The monument is dedicated to the freedom fighters.", "স্মৃতিস্তম্ভটি মুক্তিযোদ্ধাদের উদ্দেশে উৎসর্গ করা।"]],
      task: "dedicate দিয়ে একটি বাক্য লেখো।", model: "The poet dedicated his book to his mother." },
    { w: "patriotic", bn: "দেশপ্রেমিক, দেশাত্মবোধক", pat: "a patriotic + song/person",
      ex: [["We sang patriotic songs on Victory Day.", "বিজয় দিবসে আমরা দেশাত্মবোধক গান গাইলাম।"]],
      task: "patriotic দিয়ে একটি বাক্য লেখো।", model: "My grandfather is a patriotic man who loves the country deeply." },
    { w: "wreath", bn: "ফুলের মালা/তোড়া (শ্রদ্ধার্ঘ্য)", pat: "place/lay a wreath at + place",
      ex: [["The president placed a wreath at the memorial.", "রাষ্ট্রপতি স্মৃতিসৌধে পুষ্পস্তবক অর্পণ করলেন।"]],
      task: "wreath দিয়ে একটি বাক্য লেখো।", model: "Our class placed a wreath at the Shaheed Minar on 21 February." },
    { w: "inspiration", bn: "অনুপ্রেরণা", pat: "a source of inspiration / an inspiration to + someone",
      ex: [["The freedom fighters are an inspiration to us.", "মুক্তিযোদ্ধারা আমাদের অনুপ্রেরণা।"]],
      task: "inspiration দিয়ে একটি বাক্য লেখো।", model: "My teacher is my greatest source of inspiration." }
  ],
  grammar: [
    { t: "Simple Past দিয়ে অভিজ্ঞতা বলা",
      use: "কোনো বিশেষ দিনে কী করেছিলে — অতীতের শেষ হয়ে যাওয়া ঘটনা।",
      form: "Subject + verb-এর past form\nপ্রশ্ন: Did + subject + মূলরূপ? / Wh + did + subject + মূলরূপ?",
      ex: [["I went to the National Memorial last year.", "গত বছর আমি জাতীয় স্মৃতিসৌধে গিয়েছিলাম।"], ["Where did you go on Victory Day?", "বিজয় দিবসে তুমি কোথায় গিয়েছিলে?"], ["Who accompanied you?", "তোমার সাথে কে ছিল?"]],
      err: [["Where did you went?", "Where did you go?", "did-এর পরে মূলরূপ।"], ["I feel very proud that day.", "I felt very proud that day.", "অতীতের দিন → felt।"]],
      drill: [["Past form: place, see, pray, shake, give", "placed, saw, prayed, shook, gave"], ["প্রশ্ন বানাও: She went to Savar.", "Where did she go?"]] },
    { t: "Passive ও be + adjective/verb-ed",
      use: "অনুষ্ঠানের বর্ণনায় প্রায়ই passive — কে করল তার চেয়ে কী হলো সেটা গুরুত্বপূর্ণ।",
      ex: [["Victory Day is celebrated with great enthusiasm.", "বিজয় দিবস খুব উৎসাহের সাথে পালিত হয়।"], ["Different programmes are organised.", "নানা অনুষ্ঠানের আয়োজন করা হয়।"]],
      drill: [["Passive করো: People hoist the national flag.", "The national flag is hoisted."]] }
  ],
  solve: [
    { k: "A1", q: "শব্দের অর্থ লেখো", ol: true,
      a: ["Homage — special honour or respect shown publicly (শ্রদ্ধা)", "Martyrs — people who die for their country, religion or a cause (শহিদ)", "Dedicate — to give something to honour someone (উৎসর্গ করা)", "Patriotic — having or showing great love for one's country (দেশপ্রেমিক)", "Sacrifice — giving up something valuable, even life, for others (আত্মত্যাগ)", "Commemorate — to remember and show respect for someone or an event (স্মরণ করা)"] },
    { k: "A2", q: "প্রশ্নের উত্তর", ol: true,
      a: ["a. Victory Day is significant because on 16 December 1971 Bangladesh became independent after a nine-month-long war. It is a day of national pride and a day to remember the sacrifice of millions of people.", "b. We pay homage to our martyrs because they gave their lives for our independence. We are free today because of their sacrifice.", "c. The monument at Savar is the National Martyrs' Memorial (Jatiya Smriti Saudha).", "d. According to the text, three million people sacrificed their lives for our country's liberation."] },
    { k: "A3", q: "মুক্তিযুদ্ধে প্রেরণা দেওয়া কয়েকটি দেশাত্মবোধক গানের নাম", ol: true,
      a: ["Amar Sonar Bangla (আমার সোনার বাংলা)", "Joy Bangla Banglar Joy (জয় বাংলা বাংলার জয়)", "Mora Ekti Phulke Bachabo Bole Juddho Kori (মোরা একটি ফুলকে বাঁচাবো বলে যুদ্ধ করি)", "Teer Hara Ei Dheuer Sagor (তীরহারা এই ঢেউয়ের সাগর)", "Purbo Digante Surjo Utheche (পূর্ব দিগন্তে সূর্য উঠেছে)", "Salam Salam Hajar Salam (সালাম সালাম হাজার সালাম)", "Karar Oi Louho Kopat (কারার ঐ লৌহকপাট)"],
      note: "এখানে শুধু গানের নাম দেওয়া হলো। মুক্তিযুদ্ধের সময় স্বাধীন বাংলা বেতার কেন্দ্র থেকে এ ধরনের গান প্রচারিত হতো। বড়দের কাছ থেকে আরও নাম জেনে তালিকা বড় করো।" },
    { k: "B", q: "শুনে সংলাপের শূন্যস্থান (সম্ভাব্য উত্তর)", ol: true,
      a: ["Shaheed Minar (We go to the Shaheed Minar.)", "Savar (Jatiya Smritisaudha at Savar)", "National Martyrs' (It's National Martyrs' Mausoleum / Memorial.)", "Memorial / Mausoleum (Have you ever been to our National Memorial?)", "Victory Day (on the Victory Day on 16 December)", "parents (with my parents and my brother)", "homage / tribute (to pay homage to the martyrs)", "placed (We placed wreaths of flowers)", "independence / freedom (sacrifice … for our independence)", "sad / moved (I was very sad to see the mass graves.)", "sacrifice (never forget their sacrifice)", "freedom fighters (… diplomats, freedom fighters)", "respect / tribute (All came to pay respect …)", "proud / lucky (You must have felt very proud.)"],
      note: LISTEN },
    { k: "C", q: "শব্দের সাথে অর্থ মেলাও", ol: true,
      a: ["celebrate → observe", "wreath → garland", "graveyard → cemetery", "independence → freedom", "martyr → a person who died for a religious or political belief or cause", "sacrifice → to give up", "inspiration → encouragement"] },
    { k: "D", q: "সঙ্গীর সাক্ষাৎকার (নমুনা উত্তর)", ol: true,
      a: ["i) Yes, I have a wonderful experience of a great day.", "ii) It was for International Mother Language Day, 21 February.", "iii) I went to our school Shaheed Minar at dawn.", "iv) My classmates and our class teacher accompanied me.", "v) We joined the barefoot Prabhat Feri, placed flowers at the Shaheed Minar and sang ‘Amar bhaier rokte rangano’.", "vi) It was special because I felt how much our language martyrs sacrificed for our mother tongue."] },
    { k: "E", q: "সঙ্গী কীভাবে জাতীয় দিবস পালন করল — অনুচ্ছেদ (নমুনা)",
      a: ["My friend Sadia celebrated International Mother Language Day in a special way. On 21 February she woke up before dawn and went to the school Shaheed Minar with her classmates and their class teacher. They joined the Prabhat Feri barefoot, carrying flowers. They placed the flowers at the Shaheed Minar and sang the famous song of Ekushey. Later, they took part in a drawing competition and a discussion about the language movement. Sadia says the day was special because she felt deeply how our language martyrs gave their lives for Bangla."] },
    { k: "F", q: "নিজের অভিজ্ঞতা: একটি জাতীয় দিবস (নমুনা: বিজয় দিবস)",
      a: ["How I Celebrated Victory Day\nLast 16 December I celebrated Victory Day with great joy. Early in the morning I heard the gun salute on the radio. Then I went to school wearing a red and green dress. Our headteacher hoisted the national flag, and we sang the national anthem together. Our teachers talked about the Liberation War and the sacrifice of the freedom fighters. My friends and I took part in a parade and a patriotic song competition. In the afternoon, a freedom fighter from our area told us stories of the war. I shook hands with him and gave him a bunch of flowers. I felt very proud and grateful that day. I promised myself to love and serve my country."] }
  ],
  more: [
    { k: "১", q: "সঠিক শব্দ বসাও (homage, wreath, martyrs, patriotic, independence):", ol: true,
      items: ["Bangladesh achieved ___ in 1971.", "We sing ___ songs on national days.", "The ___ gave their lives for the country.", "People place a ___ at the memorial.", "We pay ___ to the freedom fighters."],
      a: ["independence", "patriotic", "martyrs", "wreath", "homage"] },
    { k: "২", q: "Passive করো:", ol: true, items: ["People celebrate Victory Day all over the country.", "The army holds a parade.", "Students offer flowers."],
      a: ["Victory Day is celebrated all over the country.", "A parade is held by the army.", "Flowers are offered by students."] },
    { k: "৩", q: "মিলাও (জাতীয় দিবস ও তারিখ):", ol: true, items: ["Independence Day", "Victory Day", "International Mother Language Day", "Pahela Baishakh"],
      a: ["26 March", "16 December", "21 February", "14 April"] },
    { k: "৪", q: "D অংশের ছয়টি প্রশ্ন দিয়ে স্বাধীনতা দিবস নিয়ে একটি সাক্ষাৎকার লেখো (নমুনা)",
      a: ["Q: Do you have any experience of a great day? A: Yes, I do.", "Q: What was it for? A: It was for our Independence Day, 26 March.", "Q: Where did you go? A: I went to the upazila stadium.", "Q: Who accompanied you? A: My father and my cousin.", "Q: What did you do? A: We watched the parade and the display by students.", "Q: Why was it special to you? A: Because our school team won the first prize in the display."] }
  ],
  tale: {
    title: "Grandpa's Old Radio", bnTitle: "দাদার পুরনো রেডিও",
    en: ["On the evening of 15 December, Shuvo found an old radio in Grandpa's trunk. \"Does it still work?\" he asked. Grandpa smiled and turned the knob. A soft crackle filled the room.",
      "\"In 1971, I was nineteen,\" Grandpa said. \"Every night we sat around a radio like this one in our village in Cumilla. We listened to songs and news from Swadhin Bangla Betar Kendra. The songs gave us courage.\"",
      "\"Were you a freedom fighter, Dadu?\" Shuvo asked. Grandpa nodded slowly. \"Many of my friends never came back. That is why 16 December is a day of joy and also a day to remember.\"",
      "The next morning, Shuvo and Grandpa went to the local Shaheed Minar. Shuvo carried a wreath of red and white flowers. They stood in a long queue with students, farmers and teachers. When Shuvo placed the wreath, Grandpa's eyes were wet.",
      "At home, Shuvo wrote in his diary: \"Today I met history. It sat next to me, held my hand, and told me never to forget.\""],
    bn: ["১৫ ডিসেম্বর সন্ধ্যায় শুভ দাদার ট্রাঙ্কে একটা পুরনো রেডিও পেল। \"এটা কি এখনো চলে?\" সে জিজ্ঞেস করল। দাদা হেসে নবটা ঘোরালেন। ঘরে মৃদু খসখস শব্দ ভরে গেল।",
      "\"১৯৭১ সালে আমার বয়স ছিল উনিশ,\" দাদা বললেন। \"কুমিল্লার আমাদের গ্রামে প্রতি রাতে এরকম একটা রেডিও ঘিরে বসতাম। স্বাধীন বাংলা বেতার কেন্দ্রের গান আর খবর শুনতাম। গানগুলো আমাদের সাহস দিত।\"",
      "\"দাদু, তুমি কি মুক্তিযোদ্ধা ছিলে?\" শুভ জিজ্ঞেস করল। দাদা ধীরে মাথা নাড়লেন। \"আমার অনেক বন্ধু আর ফিরে আসেনি। তাই ১৬ ডিসেম্বর আনন্দের দিন, আবার স্মরণেরও দিন।\"",
      "পরদিন সকালে শুভ আর দাদা স্থানীয় শহিদ মিনারে গেল। শুভর হাতে লাল-সাদা ফুলের মালা। ছাত্রছাত্রী, কৃষক আর শিক্ষকদের সাথে তারা লম্বা সারিতে দাঁড়াল। শুভ যখন মালাটা রাখল, দাদার চোখ ভিজে উঠল।",
      "বাড়ি ফিরে শুভ ডায়েরিতে লিখল: \"আজ আমি ইতিহাসের সাথে দেখা করলাম। সে আমার পাশে বসল, আমার হাত ধরল, আর বলল কখনো না ভুলতে।\""],
    words: [["knob", "নব, ঘোরানোর হাতল"], ["crackle", "খসখস শব্দ"], ["courage", "সাহস"], ["nod", "মাথা নাড়া (সম্মতিতে)"]],
    qs: [["What did Shuvo find in Grandpa's trunk?", "He found an old radio."], ["What did Grandpa listen to in 1971?", "He listened to songs and news from Swadhin Bangla Betar Kendra."], ["Why is 16 December a day of joy and also a day to remember for Grandpa?", "Because the country became free, but many of his friends died in the war."], ["What did Shuvo do the next morning?", "He went to the local Shaheed Minar with Grandpa and placed a wreath of flowers."], ["‘Today I met history.’ — এখানে ‘history’ বলতে কাকে বোঝানো হয়েছে?", "শুভর দাদাকে — একজন মুক্তিযোদ্ধা, যিনি নিজেই ইতিহাসের অংশ।"]],
    link: "বইয়ের শান্তা মুক্তিযোদ্ধাদের সাথে হাত মিলিয়েছিল; শুভর গল্পে সেই মুক্তিযোদ্ধা তার নিজের দাদা — আর দেশাত্মবোধক গানের সাহস জোগানোর কথাটা A3-এর সাথে মিলে যায়।"
  },
  exam: {
    intro: EXAM_INTRO,
    parts: [
      { h: "Part A: Reading (Seen) — পাঠ্যবইয়ের Lesson 13, অংশ A", items: [
        { no: 1, t: "Choose the correct answer from the alternatives.", m: "1 × 6 = 6", note: "পাঠ্যবইয়ের পৃষ্ঠা ৪২–৪৩-এর অনুচ্ছেদ পড়ে উত্তর দাও।",
          qs: ["Bangladesh got independence on — (a) 26 March 1971 (b) 16 December 1971 (c) 21 February 1952 (d) 7 March 1971", "The war lasted for — (a) six months (b) nine months (c) one year (d) two years", "Victory Day begins with a — (a) 21-gun salute (b) 31-gun salute (c) 41-gun salute (d) parade", "The National Martyrs' Memorial is at — (a) Dhaka University (b) Savar (c) Gazipur (d) Mirpur", "‘Homage’ means — (a) home (b) respect (c) victory (d) parade", "The grand military parade is held at the — (a) National Parade ground (b) Shaheed Minar (c) Savar (d) stadium"],
          ans: ["(b) 16 December 1971", "(b) nine months", "(b) 31-gun salute", "(b) Savar", "(b) respect", "(a) National Parade ground"] },
        { no: 2, t: "Answer the following questions.", m: "2 × 5 = 10",
          qs: ["Why is 16 December a remarkable day?", "How does Victory Day begin?", "Why are different programmes organised on this day?", "Who join the military parade?", "What do people do at the National Martyrs' Memorial?"],
          ans: ["Because on this day in 1971 Bangladesh got independence after a nine-month-long war.", "It begins with a 31-gun salute at dawn, followed by the hoisting of the national flag.", "They are organised to pay homage to the martyrs of the war.", "The president, the prime minister and dignitaries from government and non-government sectors join it.", "They offer flowers, sing patriotic songs and recall the sacrifices of the nation's heroes."] },
        { no: 3, t: "Fill in the gaps with the words from the box. (There are more words than needed.)", m: "1 × 5 = 5", box: "pride, homage, flag, martyrs, flowers, parade, sacrifice",
          text: "Victory Day is a day of national (a) ___. On this day the national (b) ___ is hoisted everywhere. People pay (c) ___ to the (d) ___ of the war. At Savar, people from all walks of life offer (e) ___.",
          ans: ["pride", "flag", "homage", "martyrs", "flowers"] }
      ] },
      { h: "Part A: Reading (Unseen) — নিচের অনুচ্ছেদ পড়ে ৪ থেকে ৮ নম্বর প্রশ্নের উত্তর দাও", items: [
        { no: 4, t: "Read the text and fill in the table.", m: "1 × 5 = 5",
          text: "The Central Shaheed Minar stands near Dhaka Medical College. It was built to honour the students who were killed on 21 February 1952 while demanding Bangla as a state language. Every year on 21 February, people walk barefoot to the Shaheed Minar at midnight and place flowers. Since 2000, the day has been observed all over the world as International Mother Language Day after UNESCO declared it in 1999.",
          qs: ["Location of the Central Shaheed Minar → (a) ___", "Whom it honours → (b) ___", "Demand of the students → (c) ___", "How people go there → (d) ___", "Who declared the international day → (e) ___"],
          ans: ["(a) near Dhaka Medical College", "(b) the students killed on 21 February 1952", "(c) Bangla as a state language", "(d) barefoot", "(e) UNESCO"] },
        { no: 5, t: "Write True or False. If false, give the correct answer.", m: "1 × 5 = 5",
          qs: ["The Shaheed Minar is near Dhaka University library.", "The students were killed in 1952.", "People place flowers at the Shaheed Minar at noon.", "UNESCO declared International Mother Language Day in 1999.", "The day is observed only in Bangladesh."],
          ans: ["False. It is near Dhaka Medical College.", "True.", "False. They go at midnight.", "True.", "False. It is observed all over the world."] },
        { no: 6, t: "Match the parts of sentences in column A with column B.", m: "1 × 4 = 4",
          qs: ["The Shaheed Minar was built | (a) barefoot to the Minar.", "The students demanded | (b) in 1999.", "People walk | (c) to honour the language martyrs.", "UNESCO declared the day | (d) Bangla as a state language."],
          ans: ["The Shaheed Minar was built to honour the language martyrs.", "The students demanded Bangla as a state language.", "People walk barefoot to the Minar.", "UNESCO declared the day in 1999."] },
        { no: 7, t: "Write a summary of the text in your own words (about 35 words).", m: "5",
          ans: ["The Central Shaheed Minar near Dhaka Medical College honours the students killed in 1952 for demanding Bangla as a state language. Every 21 February people walk barefoot there at midnight with flowers, and since 2000 the world observes the day."] },
        { no: 8, t: "Rearrange the sentences to make a meaningful paragraph.", m: "1 × 6 = 6",
          qs: ["(a) Then we placed flowers at the memorial.", "(b) Last Victory Day I went to Savar with my parents.", "(c) We reached there early in the morning.", "(d) After that, my father told me about the war.", "(e) There was a long queue of people.", "(f) I felt proud of our martyrs."],
          ans: ["(b) → (c) → (e) → (a) → (d) → (f)"] }
      ] },
      { h: "Part B: Writing", items: [
        { no: 9, t: "Write a paragraph on ‘Victory Day’ answering: When is it observed? Why is it important? How is it celebrated? What do you do on this day?", m: "10",
          ans: ["Victory Day is observed on 16 December every year. On this day in 1971, Bangladesh became independent after a nine-month-long war against the Pakistani army. It is the most glorious day in our history, but it also reminds us of the sacrifice of millions of martyrs. The day begins with a 31-gun salute at dawn. The national flag is hoisted on all buildings. People go to the National Martyrs' Memorial at Savar and place flowers. A grand parade is held at the National Parade ground. Schools and colleges arrange discussions, sports, cultural programmes and art competitions. On this day I go to school, join the parade and sing patriotic songs. Victory Day inspires us to love our country and build a better Bangladesh."] },
        { no: 10, t: "Write a letter to your friend describing how you celebrated Victory Day.", m: "10",
          ans: ["Barishal\n18 December 2026\nDear Raju,\nHope you are well. I am writing to tell you how I celebrated Victory Day this year. I woke up early and went to our school with my younger brother. Our headteacher hoisted the national flag and we sang the national anthem. Then we went in a colourful rally to the town's Shaheed Minar and placed a wreath. In the afternoon there was a discussion meeting where two freedom fighters told us about the war. Their stories moved me deeply. In the evening we enjoyed a cultural programme of patriotic songs and drama. It was a day full of pride. How did you spend the day? Write to me soon.\nYour friend,\nTanim"] }
      ] },
      { h: "দ্বিতীয় পত্র (Grammar)", items: [
        { no: 11, t: "Fill in the gaps with the right form of verbs.", m: "1 × 5 = 5",
          text: "Last year I (a) ___ (go) to Savar on Victory Day. We (b) ___ (stand) in a long queue. My father (c) ___ (tell) me about the war. I (d) ___ (feel) very proud. We should never (e) ___ (forget) their sacrifice.",
          ans: ["went", "stood", "told", "felt", "forget"] },
        { no: 12, t: "Use capital letters and punctuation marks where necessary.", m: "4",
          text: "on 16 december 1971 bangladesh became free said the teacher",
          ans: ["\"On 16 December 1971, Bangladesh became free,\" said the teacher."] }
      ] }
    ]
  }
});

/* ═══════════════ Lesson 14: The Lion's Mane ═══════════════ */
if (U[14]) Object.assign(U[14], {
  theme: {
    name: "সিংহের আয়না-নদী",
    line: "নদীর জলে নিজের এলোমেলো কেশর দেখে চিন্তিত সিংহ, পাশে পরামর্শ দিতে ভিড় করা জেব্রা, জিরাফ আর শকুন — আর মাথা উঁচিয়ে আসল কথা বলা সাপ।",
    pal: { ink: "#a8641a", "ink-2": "#6e3f0c", accent: "#2f8f83", "accent-soft": "#dcf1ee", wash: "#fbf2e3", stamp: "#2f8f83" },
    svg: `<svg viewBox="0 0 480 260" role="img" aria-label="নদীর ধারে বসা একটি সিংহ, তার বড় এলোমেলো কেশর; নিচে পানিতে তার উল্টো প্রতিচ্ছবি; পেছনে লম্বা গলার জিরাফ আর ডোরাকাটা জেব্রা, গাছের ডালে শকুন; ডান কোণে ফণা তোলা সাপ, পাশে বুদবুদে Be wise">
  <rect width="480" height="260" fill="#fdf3e2"/><rect y="150" width="480" height="20" fill="#e3c98f"/><rect y="170" width="480" height="90" fill="#8fcfd8"/>
  <g transform="translate(60 40)"><path d="M30 110V20" stroke="#e2b04a" stroke-width="12"/><path d="M30 20l6-14" stroke="#e2b04a" stroke-width="5"/><ellipse cx="44" cy="8" rx="14" ry="8" fill="#e2b04a"/><ellipse cx="30" cy="110" rx="26" ry="14" fill="#e2b04a"/>${[[22, 40], [36, 60], [26, 82], [36, 100], [18, 108]].map(([x, y]) => `<rect x="${x}" y="${y}" width="8" height="8" rx="2" fill="#8a5a14"/>`).join("")}</g>
  <g transform="translate(120 104)"><ellipse cx="20" cy="22" rx="28" ry="16" fill="#fff" stroke="#333" stroke-width="2"/>${[0, 10, 20, 30].map((x) => `<path d="M${x + 4} 8v28" stroke="#222" stroke-width="4"/>`).join("")}<circle cx="50" cy="10" r="10" fill="#fff" stroke="#333" stroke-width="2"/></g>
  <g transform="translate(170 14)"><path d="M-30 60h80" stroke="#6b4a2c" stroke-width="5"/><ellipse cx="10" cy="48" rx="14" ry="12" fill="#5b4a3a"/><circle cx="20" cy="36" r="6" fill="#e8b0a0"/><path d="M24 36l8 3-8 2z" fill="#c9a24a"/></g>
  <g transform="translate(240 110)"><ellipse cx="0" cy="30" rx="40" ry="20" fill="#e3a64a"/>${Array.from({ length: 14 }, (_, i) => `<path d="M0 0l${Math.round(34 * Math.cos(i * 0.45))} ${Math.round(34 * Math.sin(i * 0.45))}" stroke="#a8641a" stroke-width="10" stroke-linecap="round"/>`).join("")}<circle r="20" fill="#f2c06a"/><circle cx="-7" cy="-4" r="2.5" fill="#222"/><circle cx="7" cy="-4" r="2.5" fill="#222"/><path d="M-5 8q5 4 10 0" stroke="#6e3f0c" stroke-width="2" fill="none"/></g>
  <g transform="translate(240 210) scale(1 -0.6)" opacity=".45"><circle r="20" fill="#f2c06a"/>${Array.from({ length: 14 }, (_, i) => `<path d="M0 0l${Math.round(34 * Math.cos(i * 0.45))} ${Math.round(34 * Math.sin(i * 0.45))}" stroke="#a8641a" stroke-width="10" stroke-linecap="round"/>`).join("")}</g>
  <g transform="translate(410 148)"><path d="M-20 30q20-20 0-40q-10-10 4-20" fill="none" stroke="#3f8a4a" stroke-width="9" stroke-linecap="round"/><ellipse cx="-14" cy="-32" rx="12" ry="9" fill="#3f8a4a"/><circle cx="-18" cy="-34" r="2" fill="#fff"/></g>
  <g transform="translate(330 50)"><rect width="86" height="28" rx="14" fill="#2f8f83"/><text x="43" y="19" text-anchor="middle" font-size="12" font-weight="900" fill="#fff" font-family="Nunito,sans-serif">Be wise!</text></g>
</svg>`
  },
  concept: {
    intro: "একটি মজার রূপকথা — সাজগোজের চেয়ে জ্ঞান আর ভালো কাজই আসল। সাথে প্রাণীর বিশেষ বৈশিষ্ট্য আর উদ্ধৃতি চিহ্নের ব্যবহার।",
    cards: [
      ["🦁", "A: গল্প “The Lion's Mane”", "জ্যানেট অ্যালিসন ব্রাউনের লেখা। নদীতে নিজের ছায়া দেখে সিংহ ভাবে তার কেশর বেমানান, নতুন চুলের ছাঁট দরকার।"],
      ["🦓", "বন্ধুদের পরামর্শ", "জেব্রা, জিরাফ, শকুন আর হায়েনা একেক রকম মজার সাজের পরামর্শ দেয় — চুল ফুলিয়ে তোলা, রং, ফিতা, কাগজের মুকুট।"],
      ["🐍", "সাপের জ্ঞানী কথা", "সাপ বলে, রাজা জ্ঞানী হলে কেউ তার চুলের ছাঁট নিয়ে মাথা ঘামায় না। সিংহ বুঝতে পারে, নিজের রূপ নিয়ে অহংকার বোকামি।"],
      ["🐘", "A1–B: শব্দ, প্রশ্ন, প্রাণী ও ধাঁধা", "শব্দের অর্থ মেলানো, প্রশ্নের উত্তর, কোন প্রাণীর কী বিশেষ চিহ্ন (হাতির শুঁড়, জেব্রার ডোরা), আর গোঁফ নিয়ে জন্মানো ছানার ধাঁধা।"]
    ],
    big: "গল্পের শিক্ষা: বাহ্যিক রূপের চেয়ে গুণ ও জ্ঞান বড় (Beauty lies in wisdom and good deeds)। ভাষার দিক থেকে: উদ্ধৃতি চিহ্নের ভেতরে সরাসরি কথা, আর said, asked, added, cried, roared — বলার নানা ক্রিয়া।"
  },
  steps: [
    { k: "অংশ ১", t: "নদীর জলে নিজের মুখ",
      bn: ["একদিন এক সিংহ নদীর ধারে বসে ছিল। হঠাৎ পানিতে নিজের প্রতিচ্ছবি দেখে তার মনে হলো, কেশরটা বড্ড পুরনো হয়ে গেছে — নতুন চুলের ছাঁট দরকার। সিংহ গর্জন করে বলল, সে বনের রাজা, এমন এলোমেলো কেশর রাজাকে মানায় না। তারপর থাবা নদীতে ডুবিয়ে প্রাণপণে কেশর সমান করার চেষ্টা করল।"],
      keys: [["He looked at his own reflection.", "সে নিজের প্রতিচ্ছবির দিকে তাকাল।"], ["This unruly mane does not fit a king.", "এই এলোমেলো কেশর রাজাকে মানায় না।"]] },
    { k: "অংশ ২", t: "সবার নানা পরামর্শ",
      bn: ["এবার বন্ধুরা যার যার পরামর্শ দিল। জেব্রা বলল, পুরোটা ফুলিয়ে তোলো, তাতেই মানাবে। জিরাফ যোগ করল, গোঁফের সাথে মিলিয়ে একটু রং দিলে আরও ভালো লাগবে। শকুন জিজ্ঞেস করল, কয়েকটা ফিতা লাগালে কেমন হয়? হায়েনা চেঁচিয়ে বলল, তোমার দরকার একটা কাগজের মুকুট!",
        "এ সময় একটা সাপ চুপচাপ পাশ দিয়ে যাচ্ছিল; রাজাকে দেখে সে শুধু মাথা উঁচু করল।"],
      note: "সবার পরামর্শই বাহ্যিক সাজ নিয়ে — রং, ফিতা, মুকুট। এগুলো আসলে হাসির, কারণ রাজা হওয়ার আসল গুণ এগুলো নয়।" },
    { k: "অংশ ৩", t: "সাপের কথা আর সিংহের উপলব্ধি",
      bn: ["সিংহ সাপের কাছে জানতে চাইল, তার কী করা উচিত। সাপ হিসহিস শব্দে বলল, রাজা যদি জ্ঞানী হয়, তবে কেউ তার চুলের ছাঁট নিয়ে মাথা ঘামায় না।",
        "সিংহ কিছুক্ষণ সাপের দিকে তাকিয়ে রইল, তারপর হেসে সাপকে চুমু খেল। গর্জন করে বলল — আমি কেন এত অহংকারী? আমি কি বনের রাজা নই? মাথা এদিক-ওদিক ঝাঁকিয়ে কেশরটা আগের জায়গায় ফিরিয়ে আনল, আর প্রতিজ্ঞা করল — এখন থেকে সে জ্ঞানী রাজা হবে, চেহারা নিয়ে আর মাথা ঘামাবে না।"],
      keys: [["If a king is a wise king, nobody cares about his hairstyle.", "রাজা জ্ঞানী হলে কেউ তার চুলের ছাঁট নিয়ে মাথা ঘামায় না।"], ["Oh, why am I so vain?", "হায়, আমি কেন এত অহংকারী (রূপ-গর্বী)?"]],
      note: "গল্পটি কপিরাইটযুক্ত, তাই এখানে পুরো গল্প তুলে দেওয়া হয়নি; বইয়ের পৃষ্ঠা ৪৬–৪৭ থেকে পড়ো। vain মানে নিজের রূপ বা গুণ নিয়ে অতিরিক্ত গর্বিত।" },
    { k: "A1–B", t: "অনুশীলনীগুলো",
      bn: ["A1-এ সাতটি শব্দ (mane, roar, unruly, flap, moustache, raise, hissing sound) অর্থের সাথে মেলাতে হবে। A2-এ তিনটি প্রশ্ন — সিংহ কেন চুলের ছাঁট বদলাতে চাইল, জিরাফের পরামর্শ কী, আর সাপের কথার সাথে তুমি একমত কি না। A3-এ আটটি প্রাণীর বিশেষ চিহ্ন মেলাতে হবে (একটি করে দেওয়া: fish → scale)। B-তে ধাঁধা — কোন প্রাণীর ছানা গোঁফ নিয়ে জন্মায়?"] }
  ],
  make: [
    { w: "reflection", bn: "প্রতিচ্ছবি", pat: "see/look at + one's reflection (in …)",
      ex: [["She saw her reflection in the mirror.", "সে আয়নায় নিজের প্রতিচ্ছবি দেখল।"]],
      task: "reflection দিয়ে একটি বাক্য লেখো।", model: "The moon's reflection was shining in the pond." },
    { w: "roar", bn: "গর্জন করা", pat: "Subject + roars/roared",
      ex: [["The tiger roared loudly in the forest.", "বাঘটি বনে জোরে গর্জন করল।"]],
      task: "roar দিয়ে একটি বাক্য লেখো।", model: "The crowd roared when our team scored a goal." },
    { w: "unruly", bn: "এলোমেলো, অবাধ্য", pat: "unruly + hair/children/crowd",
      ex: [["The teacher calmed the unruly class.", "শিক্ষক অশান্ত ক্লাসকে শান্ত করলেন।"]],
      task: "unruly দিয়ে একটি বাক্য লেখো।", model: "After the storm, my hair looked unruly." },
    { w: "desperately", bn: "প্রাণপণে, মরিয়া হয়ে", pat: "verb + desperately",
      ex: [["The boy tried desperately to catch the bus.", "ছেলেটি প্রাণপণে বাস ধরার চেষ্টা করল।"]],
      task: "desperately দিয়ে একটি বাক্য লেখো।", model: "The cat was desperately looking for its kittens." },
    { w: "suit", bn: "মানানো", pat: "Something + suits + someone",
      ex: [["This red dress suits you.", "এই লাল জামা তোমাকে মানায়।"]],
      task: "suit দিয়ে একটি বাক্য লেখো।", model: "Short hair really suits my sister." },
    { w: "wise", bn: "জ্ঞানী, বিচক্ষণ", pat: "a wise + person / It is wise to + verb",
      ex: [["A wise man thinks before he speaks.", "জ্ঞানী মানুষ বলার আগে ভাবেন।"]],
      task: "wise দিয়ে একটি বাক্য লেখো।", model: "It is wise to save some money every month." },
    { w: "vain", bn: "রূপ-গর্বী, অহংকারী", pat: "be vain (about …)",
      ex: [["The peacock is vain about its feathers.", "ময়ূর তার পালক নিয়ে অহংকারী।"]],
      task: "vain দিয়ে একটি বাক্য লেখো।", model: "Don't be vain; good manners matter more than looks." },
    { w: "bother about", bn: "মাথা ঘামানো", pat: "not bother about + something",
      ex: [["Don't bother about small mistakes.", "ছোট ভুল নিয়ে মাথা ঘামিয়ো না।"]],
      task: "bother about দিয়ে একটি বাক্য লেখো।", model: "My grandfather never bothers about expensive clothes." }
  ],
  grammar: [
    { t: "উদ্ধৃতি চিহ্ন ও বলার ক্রিয়া (reporting verbs)",
      use: "গল্পে চরিত্রের সরাসরি কথা উদ্ধৃতি চিহ্নের (“ ”) ভেতরে থাকে, আর said, asked, added, cried, roared ইত্যাদি দিয়ে কে কীভাবে বলল তা বোঝানো হয়।",
      pts: ["প্রশ্ন হলে → asked: “What do you think?” the king asked.", "আগের কথার সাথে যোগ → added", "চেঁচিয়ে/উত্তেজনায় → cried / shouted", "গর্জন করে → roared; ফিসফিস → whispered", "উদ্ধৃতির প্রথম অক্ষর বড় হাতের, আর শেষের কমা/প্রশ্নচিহ্ন উদ্ধৃতি চিহ্নের ভেতরে।"],
      ex: [["“That will suit you!” the zebra said.", "জেব্রা বলল…"], ["“What about a few ribbons?” the vulture asked.", "শকুন জিজ্ঞেস করল…"]],
      err: [["The lion said “I am the king”.", "The lion said, “I am the king.”", "said-এর পরে কমা, আর পূর্ণচ্ছেদ উদ্ধৃতির ভেতরে।"]],
      drill: [["বিরামচিহ্ন বসাও: what should i do asked the lion", "“What should I do?” asked the lion."], ["ঠিক ক্রিয়া বাছো: “Help!” the boy (cried / asked).", "cried"]] },
    { t: "Simple Past-এর irregular verb",
      use: "গল্প অতীতে বলা, তাই অনেক অনিয়মিত ক্রিয়া এসেছে।",
      pts: ["sit → sat, think → thought, shake → shook, say → said", "see → saw, cry → cried (regular, y → ied)", "kiss → kissed, try → tried, stare → stared"],
      drill: [["Past form: think, shake, see, raise", "thought, shook, saw, raised"]] }
  ],
  solve: [
    { k: "A1", q: "কলাম A-র শব্দের সাথে কলাম B-র অর্থ মেলাও", ol: true,
      a: ["mane → the long hair on the neck of a horse or a lion", "roar → to make a very loud, deep sound", "unruly → difficult to control or manage", "flap → move quickly", "moustache → a line of hair that some people have on their upper lip", "raise → lift or move upwards", "hissing sound → a sound like a long ‘s’"] },
    { k: "A2", q: "প্রশ্নের উত্তর", ol: true,
      a: ["1. The lion wanted to change his hairstyle because when he saw his reflection in the river, he thought his mane was too old and unruly, and it did not suit the king of the jungle.", "2. The giraffe suggested adding a bit of colour to the mane to match the lion's moustache.", "3. Yes, I agree with the snake. A king is respected for his wisdom, justice and good work, not for his hairstyle. If a king is wise and kind, people love him whatever he looks like. Outer beauty fades, but good qualities last."] },
    { k: "A3", q: "প্রাণীর বিশেষ চিহ্ন মেলাও", ol: true,
      a: ["lion → mane", "elephant → trunk", "zebra → stripes", "sheep → wool", "buffalo → horns", "horse → pony tail", "dog → curved tail", "fish → scale (উদাহরণ)"],
      note: "বইয়ে buffalo-কে ‘buffalow’ ছাপা — শুদ্ধ বানান buffalo।" },
    { k: "B", q: "ধাঁধা: কোন প্রাণীর ছানা গোঁফ নিয়ে জন্মায়?",
      a: ["A kitten (বিড়ালছানা)! বিড়ালের মুখের লম্বা গোঁফ (whiskers) জন্মের সময়ই থাকে।"],
      note: "এটি মজার ধাঁধা — ‘moustache’ বলতে এখানে whiskers বোঝানো হয়েছে। কেউ সিংহ বা বাঘের ছানাও বলতে পারে, কারণ তাদেরও জন্ম থেকে গোঁফ থাকে।" }
  ],
  more: [
    { k: "১", q: "কে কী পরামর্শ দিল? মেলাও:", ol: true, items: ["the zebra", "the giraffe", "the vulture", "the hyena", "the snake"],
      a: ["fluff the mane all up", "add a bit of colour to match the moustache", "put on a few ribbons", "wear a paper crown", "be a wise king; nobody cares about hairstyle"] },
    { k: "২", q: "True or False লেখো, ভুল হলে শুদ্ধ করো:", ol: true,
      items: ["The lion was sitting beside a river.", "The lion liked his old mane.", "The snake suggested a paper crown.", "The lion kissed the snake.", "At the end, the lion decided to change his hairstyle."],
      a: ["True.", "False. He thought his mane was too old and unruly.", "False. The hyena suggested a paper crown.", "True.", "False. He decided to be a wise king and not bother about his looks."] },
    { k: "৩", q: "উদ্ধৃতি চিহ্ন ও বিরামচিহ্ন বসাও:", ol: true, items: ["i am the king of the jungle roared the lion", "what do you think i should do the king asked", "you look fine said the snake"],
      a: ["“I am the king of the jungle!” roared the lion.", "“What do you think I should do?” the king asked.", "“You look fine,” said the snake."] },
    { k: "৪", q: "গল্পের শিক্ষা নিয়ে ৪–৫ বাক্য লেখো (নমুনা)",
      a: ["The story teaches us that wisdom is more important than looks. The lion was worried about his hairstyle, and his friends gave him silly ideas. Only the snake showed him the truth. A good leader is loved for his wisdom and kindness, not for his appearance. So we should not be vain about our looks."] }
  ],
  tale: {
    title: "The Peacock Who Wanted Gold", bnTitle: "সোনা চাওয়া ময়ূর",
    en: ["In a forest near the Madhupur hills lived a peacock named Mayur. He had beautiful blue and green feathers, but he always looked at his reflection in the pond and sighed. \"My feathers are not shiny enough. A king of birds must shine like gold!\"",
      "He flew to the parrot. \"Paint them yellow,\" said the parrot. He went to the crow. \"Cover them with mud — that's what I do,\" the crow laughed. The monkey said, \"Stick some shiny wrappers on them!\"",
      "Mayur tried everything. Soon his feathers were yellow, muddy and full of noisy wrappers. When he danced, the other birds laughed at him. Mayur felt ashamed.",
      "Then it began to rain. The rain washed away the paint, the mud and the wrappers. An old owl watched from a tree. \"Mayur,\" she said gently, \"when you danced in the rain last year, the whole forest stopped to watch. Your beauty is in your dance and your kindness, not in gold.\"",
      "Mayur spread his clean feathers and danced. This time nobody laughed. They clapped. \"I was so vain,\" he said softly. \"From today, I'll be happy with who I am.\""],
    bn: ["মধুপুরের পাহাড়ের কাছে এক বনে থাকত ময়ূর নামের এক ময়ূর। তার নীল-সবুজ পালক ছিল অপূর্ব, কিন্তু সে সবসময় পুকুরে নিজের ছায়া দেখে দীর্ঘশ্বাস ফেলত। \"আমার পালক যথেষ্ট ঝলমলে নয়। পাখিদের রাজার তো সোনার মতো ঝলমল করা উচিত!\"",
      "সে উড়ে গেল টিয়ার কাছে। \"হলুদ রং করে নাও,\" বলল টিয়া। গেল কাকের কাছে। \"কাদা মেখে নাও — আমি তো তা-ই করি,\" হেসে বলল কাক। বানর বলল, \"কিছু চকচকে মোড়ক সেঁটে দাও!\"",
      "ময়ূর সব চেষ্টা করল। অল্প দিনেই তার পালক হলুদ, কাদামাখা আর খসখসে মোড়কে ভরে গেল। সে নাচলে অন্য পাখিরা হাসত। ময়ূরের লজ্জা লাগল।",
      "তারপর বৃষ্টি নামল। বৃষ্টিতে রং, কাদা আর মোড়ক সব ধুয়ে গেল। গাছ থেকে এক বুড়ো পেঁচা দেখছিল। সে আলতো করে বলল, \"ময়ূর, গত বছর তুমি যখন বৃষ্টিতে নেচেছিলে, পুরো বন থেমে গিয়ে দেখেছিল। তোমার সৌন্দর্য তোমার নাচে আর দয়ায়, সোনায় নয়।\"",
      "ময়ূর তার পরিষ্কার পালক মেলে নাচল। এবার কেউ হাসল না, সবাই হাততালি দিল। সে নরম গলায় বলল, \"আমি খুব অহংকারী ছিলাম। আজ থেকে আমি যেমন আছি, তাতেই খুশি থাকব।\""],
    words: [["sigh", "দীর্ঘশ্বাস ফেলা"], ["wrapper", "মোড়ক"], ["ashamed", "লজ্জিত"], ["spread", "মেলে ধরা"]],
    qs: [["Why was Mayur unhappy with his feathers?", "He thought they were not shiny enough and that a king of birds must shine like gold."], ["What did the crow suggest?", "The crow suggested covering the feathers with mud."], ["What happened when it rained?", "The rain washed away the paint, the mud and the wrappers."], ["What did the owl tell Mayur?", "She told him that his beauty was in his dance and kindness, not in gold."], ["সিংহের গল্পের সাথে এই গল্পের মিল কোথায়?", "দুজনেই নিজের চেহারা নিয়ে অসন্তুষ্ট ছিল, বন্ধুরা হাস্যকর সাজের পরামর্শ দিয়েছিল, আর একজন জ্ঞানী প্রাণী আসল সত্যটা বুঝিয়েছিল — দুজনেই শেষে বলে ‘I was so vain’।"]],
    link: "সিংহের কেশর আর ময়ূরের পালক — দুই গল্পেই অহংকার ভাঙে এক জ্ঞানী কথায়: সৌন্দর্য গুণে, সাজে নয়।"
  },
  exam: {
    intro: EXAM_INTRO,
    parts: [
      { h: "Part A: Reading (Seen) — পাঠ্যবইয়ের Lesson 14", items: [
        { no: 1, t: "Choose the correct answer from the alternatives.", m: "1 × 6 = 6", note: "পাঠ্যবইয়ের পৃষ্ঠা ৪৬–৪৭-এর গল্প পড়ে উত্তর দাও।",
          qs: ["The lion was sitting beside a — (a) tree (b) river (c) cave (d) hill", "The lion saw his own — (a) shadow (b) reflection (c) friend (d) crown", "The lion thought his mane was — (a) beautiful (b) too old (c) golden (d) short", "‘A paper crown’ was suggested by the — (a) zebra (b) giraffe (c) vulture (d) hyena", "The snake spoke with a — (a) roaring sound (b) hissing sound (c) whistling sound (d) singing sound", "At the end, the lion promised to be — (a) handsome (b) wise (c) angry (d) vain"],
          ans: ["(b) river", "(b) reflection", "(b) too old", "(d) hyena", "(b) hissing sound", "(b) wise"] },
        { no: 2, t: "Answer the following questions.", m: "2 × 5 = 10",
          qs: ["What did the lion think after seeing his reflection?", "What did the lion do to smooth his mane?", "What did the vulture suggest?", "What did the snake say to the lion?", "What did the lion realise at the end?"],
          ans: ["He thought his mane was too old and he needed a new hairstyle.", "He dipped his paw into the river and tried desperately to smooth his mane.", "The vulture suggested a few ribbons.", "The snake said that if a king is wise, nobody cares about his hairstyle.", "He realised that he was being vain, and decided to be a wise king instead of bothering about his looks."] },
        { no: 3, t: "Fill in the gaps with the words from the box. (There are more words than needed.)", m: "1 × 5 = 5", box: "reflection, mane, wise, ribbons, vain, crown, roared",
          text: "The lion saw his (a) ___ in the river. He thought his (b) ___ was unruly. The vulture suggested some (c) ___. The snake told him to be a (d) ___ king. The lion felt that he was (e) ___.",
          ans: ["reflection", "mane", "ribbons", "wise", "vain"] }
      ] },
      { h: "Part A: Reading (Unseen) — নিচের অনুচ্ছেদ পড়ে ৪ থেকে ৮ নম্বর প্রশ্নের উত্তর দাও", items: [
        { no: 4, t: "Read the text and fill in the table.", m: "1 × 5 = 5",
          text: "The Royal Bengal Tiger is our national animal. It lives mainly in the Sundarbans, the largest mangrove forest in the world. A male tiger can be about 3 metres long, including its tail. It has orange fur with black stripes, and no two tigers have the same pattern. Tigers are good swimmers and can cross wide rivers. Sadly, they are in danger because of hunting and the loss of forest. According to the 2024 survey, about 125 tigers live in the Bangladesh part of the Sundarbans.",
          qs: ["National animal → (a) ___", "Home → (b) ___", "Length of a male → (c) ___", "Special mark → (d) ___", "Number in Bangladesh (2024) → (e) ___"],
          ans: ["(a) the Royal Bengal Tiger", "(b) the Sundarbans", "(c) about 3 metres, including its tail", "(d) orange fur with black stripes", "(e) about 125"] },
        { no: 5, t: "Write True or False. If false, give the correct answer.", m: "1 × 5 = 5",
          qs: ["The Sundarbans is the largest mangrove forest in the world.", "All tigers have the same stripe pattern.", "Tigers cannot swim.", "Hunting is a threat to tigers.", "About 525 tigers live in the Bangladesh Sundarbans."],
          ans: ["True.", "False. No two tigers have the same pattern.", "False. Tigers are good swimmers.", "True.", "False. About 125 tigers live there."] },
        { no: 6, t: "Match the parts of sentences in column A with column B.", m: "1 × 4 = 4",
          qs: ["The Royal Bengal Tiger is | (a) wide rivers.", "Tigers can cross | (b) orange fur with black stripes.", "It has | (c) our national animal.", "They are in danger | (d) because of hunting."],
          ans: ["The Royal Bengal Tiger is our national animal.", "Tigers can cross wide rivers.", "It has orange fur with black stripes.", "They are in danger because of hunting."] },
        { no: 7, t: "Write a summary of the text in your own words (about 35 words).", m: "5",
          ans: ["Our national animal, the Royal Bengal Tiger, lives mainly in the Sundarbans. It is up to three metres long, has a unique striped orange coat and swims well. Hunting and forest loss threaten it; about 125 remain in Bangladesh."] },
        { no: 8, t: "Rearrange the sentences to make a meaningful story.", m: "1 × 6 = 6",
          qs: ["(a) The crow dropped pebbles into the pot one by one.", "(b) A thirsty crow was looking for water.", "(c) At last the water came up and the crow drank it.", "(d) But the water was too low to reach.", "(e) He found a pot with a little water.", "(f) Then he had an idea."],
          ans: ["(b) → (e) → (d) → (f) → (a) → (c)"] }
      ] },
      { h: "Part B: Writing", items: [
        { no: 9, t: "Write a paragraph on ‘My Favourite Animal’ answering: Which animal? What does it look like? Where does it live? What does it eat? Why do you like it?", m: "10",
          ans: ["My favourite animal is the elephant. It is the largest land animal. It has a huge grey body, four strong legs like pillars, two large ears like fans and a long trunk. Some elephants also have long white tusks. Elephants live in forests and hills in groups called herds. In Bangladesh, wild elephants are found in the hill forests of Chattogram. They eat grass, leaves, bananas and sugarcane, and drink a lot of water. Elephants are intelligent and remember things for a long time. They are also very caring towards their babies. I like elephants because they are strong yet gentle, and they live together like a family."] },
        { no: 10, t: "Complete the story: ‘Once a fox saw some ripe grapes hanging from a vine …’", m: "10",
          ans: ["Once a fox saw some ripe grapes hanging from a vine. They looked juicy and sweet, and the fox was very hungry. He jumped high to catch them, but he could not reach them. He tried again and again, jumping higher each time. At last he became tired and sat down. He looked at the grapes once more and said, \"Those grapes are sour. I don't want them anyway.\" Then he walked away with his head held high. A little bird on the tree laughed and said, \"He can't get them, so he says they are sour!\" Moral: It is easy to dislike what we cannot get."] }
      ] },
      { h: "দ্বিতীয় পত্র (Grammar)", items: [
        { no: 11, t: "Use capital letters and punctuation marks where necessary.", m: "4",
          text: "why am i so vain roared the lion am i not the king of the jungle",
          ans: ["“Why am I so vain?” roared the lion. “Am I not the king of the jungle?”"] },
        { no: 12, t: "Fill in the gaps with the right form of verbs.", m: "1 × 4 = 4",
          text: "The lion (a) ___ (look) at the river. He (b) ___ (think) about his mane. The snake (c) ___ (raise) his head. The lion (d) ___ (shake) his head.",
          ans: ["looked", "thought", "raised", "shook"] }
      ] }
    ]
  }
});

/* ═══════════════ Lesson 15: An Old People's Home ═══════════════ */
if (U[15]) Object.assign(U[15], {
  theme: {
    name: "শান্তিনীড়",
    line: "বাগানঘেরা এক বাড়ির বারান্দায় চায়ের কাপ হাতে গল্প করছেন কয়েকজন বয়স্ক মানুষ, আর পাশে বসে হাসছে স্কুলপড়ুয়া মরিয়ম — নিঃসঙ্গদের জন্য একটা পরিবার।",
    pal: { ink: "#7b4a7f", "ink-2": "#4f2a53", accent: "#e8a317", "accent-soft": "#fcefd5", wash: "#f6eef6", stamp: "#3f8f3a" },
    svg: `<svg viewBox="0 0 480 260" role="img" aria-label="সবুজ বাগানের মাঝে টালির ছাদের একতলা বাড়ি, দরজার ওপরে Home লেখা ফলক; বারান্দার বেঞ্চে দুজন বয়স্ক মানুষ, একজনের হাতে লাঠি, আরেকজনের হাতে চায়ের কাপ; পাশে মাটিতে বসা এক কিশোরী বই হাতে; চারপাশে ফুলগাছ আর একটি বড় গাছ">
  <rect width="480" height="260" fill="#f8f1f7"/><circle cx="420" cy="44" r="22" fill="#ffd56b"/>
  <rect y="200" width="480" height="60" fill="#9fd38a"/>
  <path d="M90 100l140-60 140 60z" fill="#b5562b"/><rect x="110" y="100" width="240" height="100" fill="#fff3df" stroke="#7b4a7f" stroke-width="3"/>
  <rect x="208" y="130" width="44" height="70" fill="#7b4a7f"/><rect x="200" y="106" width="60" height="18" rx="4" fill="#e8a317"/><text x="230" y="119" text-anchor="middle" font-size="10" font-weight="900" fill="#4f2a53" font-family="Nunito,sans-serif">HOME</text>
  ${[130, 290].map((x) => `<rect x="${x}" y="120" width="40" height="34" fill="#cfe8f5" stroke="#7b4a7f" stroke-width="3"/><path d="M${x + 20} 120v34M${x} 137h40" stroke="#7b4a7f" stroke-width="2"/>`).join("")}
  <rect x="120" y="182" width="80" height="8" fill="#8a5a2b"/><path d="M126 190v12M194 190v12" stroke="#8a5a2b" stroke-width="4"/>
  <g transform="translate(140 158)"><circle cx="0" cy="0" r="8" fill="#d7b49a"/><path d="M-8-4q8-8 16 0" fill="#ddd"/><path d="M0 8v18" stroke="#6d7380" stroke-width="10" stroke-linecap="round"/><path d="M10 14l8 30" stroke="#5b3a22" stroke-width="3"/></g>
  <g transform="translate(176 158)"><circle cx="0" cy="0" r="8" fill="#d7b49a"/><path d="M-9 2q9-16 18 0" fill="#eee"/><path d="M0 8v18" stroke="#7b4a7f" stroke-width="10" stroke-linecap="round"/><rect x="8" y="12" width="8" height="8" rx="2" fill="#fff" stroke="#e8a317"/></g>
  <g transform="translate(290 196)"><circle cx="0" cy="-20" r="8" fill="#c08457"/><path d="M-8-26q8-8 16 0" fill="#222"/><path d="M0-12v12" stroke="#2b8fd6" stroke-width="10" stroke-linecap="round"/><rect x="6" y="-12" width="14" height="10" fill="#e8a317"/></g>
  <g transform="translate(410 120)"><path d="M0 80V20" stroke="#6b4a2c" stroke-width="10"/><circle cx="0" cy="10" r="34" fill="#4f8b3b"/></g>
  ${[40, 70, 380].map((x, i) => `<g transform="translate(${x} 200)"><path d="M0 0v-24" stroke="#3f8a4a" stroke-width="3"/><circle cx="0" cy="-28" r="7" fill="${["#e8323f", "#e8a317", "#e0557f"][i]}"/></g>`).join("")}
</svg>`
  },
  concept: {
    intro: "সমাজের নিঃসঙ্গ বয়স্ক মানুষের পাশে দাঁড়ানো — একটি অনুচ্ছেদ আর একটি চিঠি পড়ে বোঝা, শব্দার্থ, সত্য-মিথ্যা, আর নিজে কোনো ভালো কাজের পরিকল্পনা লেখা।",
    cards: [
      ["👧", "A: মরিয়ম আর ফুপু", "রাজশাহীর ষষ্ঠ শ্রেণির মরিয়ম তার ফুপু সুরাইয়া বেগমকে খুব ভালোবাসে। ফুপু অবসরপ্রাপ্ত শিক্ষক, বিধবা, একা থাকেন; মেয়েরা বিদেশে।"],
      ["🏡", "সুরাইয়া বেগমের স্বপ্ন", "অবসর সময়ে আরও অর্থপূর্ণ কিছু করতে তিনি এলাকায় একটি বৃদ্ধাশ্রম গড়তে চান; তাই বাড়ি বাড়ি গিয়ে বয়স্কদের সমস্যা জানছেন, শুক্রবারে মরিয়মকেও সঙ্গে নেন।"],
      ["✉️", "B: বন্ধুকে চিঠি", "পরিকল্পনায় সাহায্য চেয়ে সুরাইয়া বেগম পুরনো সহকর্মী শর্মিলাকে চিঠি লেখেন — বয়স্করা যেন পরিবারের মতো থাকতে পারেন, এমন একটি ঘর।"],
      ["🤝", "B1–B2: প্রশ্ন ও সমাজসেবা", "চিঠি থেকে প্রশ্নের উত্তর — এটা কি পেশা না সমাজসেবা? — আর আমরা আশপাশের কারও জন্য কী ভালো কাজ করতে পারি।"]
    ],
    big: "সমাজসেবা (community work) মানে টাকার জন্য নয়, অন্যের ভালোর জন্য স্বেচ্ছায় কাজ। আর দৈনন্দিন রুটিন ও সাধারণ সত্য বলতে Simple Present: She lives alone. / They need care."
  },
  steps: [
    { k: "A (১ম অনুচ্ছেদ)", t: "মরিয়মের প্রিয় ফুপু",
      bn: ["মরিয়ম রাজশাহীর একটি সরকারি স্কুলে ষষ্ঠ শ্রেণিতে পড়ে। তার মা অফিসে চাকরি করেন, বাবা ব্যবসায়ী। মরিয়ম তার ফুপু — বাবার বোন — সুরাইয়া বেগমকে খুব ভালোবাসে; তিনি একই শহরের অন্য এলাকায় থাকেন। শুক্রবারে মরিয়ম প্রায়ই ফুপুর বাসায় গিয়ে সময় কাটায়।"],
      keys: [["Mariam is very fond of her aunt.", "মরিয়ম তার ফুপুকে খুব ভালোবাসে।"]] },
    { k: "A (২য়–৩য় অনুচ্ছেদ)", t: "একা থাকা আর নতুন ভাবনা",
      bn: ["সুরাইয়া বেগম অবসরপ্রাপ্ত স্কুলশিক্ষক। তিনি বিধবা, একা থাকেন — তিন বছর আগে স্বামী মারা গেছেন। দুই মেয়ে বিবাহিত, পরিবার নিয়ে বিদেশে থাকেন; ফোনে কথা বলেন আর সময় পেলে দেখতে আসেন।",
        "তাঁর হাতে অনেক অবসর সময় — বই পড়েন, টিভি দেখেন, বন্ধু-আত্মীয়দের বাসায় যান, কখনো পুরনো সহকর্মীদের চিঠি লেখেন। কিন্তু ইদানীং এসবে তাঁর একঘেয়েমি লাগে। তিনি আরও অর্থপূর্ণ কিছু করতে চান, যা অন্যের উপকারে আসবে। তাই এলাকায় একটি বৃদ্ধাশ্রম প্রতিষ্ঠার পরিকল্পনা করছেন। তিনি জানেন, কিছু বয়স্ক মানুষ একা থাকেন, দেখাশোনার কেউ নেই; তাঁরা অসহায় ও কষ্টে থাকেন — তাঁদের যত্ন আর সহায়তা দরকার।"],
      keys: [["She is a widow and lives alone.", "তিনি বিধবা এবং একা থাকেন।"], ["She wants to do something more meaningful.", "তিনি আরও অর্থপূর্ণ কিছু করতে চান।"], ["They often feel helpless and miserable.", "তাঁরা প্রায়ই অসহায় ও দুঃখী বোধ করেন।"]] },
    { k: "A (৪র্থ–৫ম অনুচ্ছেদ)", t: "বাড়ি বাড়ি খোঁজ, মরিয়মের বন্ধুত্ব",
      bn: ["পরিকল্পনার অংশ হিসেবে সুরাইয়া বেগম বিভিন্ন পরিবারে যান, অনেকের সাথে কথা বলেন, পরিবারে বয়স্কদের কী সমস্যা তা জানার চেষ্টা করেন। তিনি বোঝেন, বয়স্করা নিঃসঙ্গ, প্রায়ই অসুস্থ হন, আর তাঁদের দেখার কেউ নেই।",
        "শুক্রবারে তিনি প্রায়ই মরিয়মকে সঙ্গে নেন। মরিয়ম এর মধ্যেই কয়েকজন বৃদ্ধ-বৃদ্ধার সাথে বন্ধুত্ব করে ফেলেছে; তাঁরা সবাই তাকে খুব ভালোবাসেন। মরিয়ম তাঁদের স্কুল, বন্ধু, পড়াশোনা আর পরিবারের গল্প বলে; আর তাঁরা তাকে মজার গল্প, রূপকথা আর ভূতের গল্প শোনান।"],
      keys: [["She tries to find out the problems of elderly people.", "তিনি বয়স্কদের সমস্যাগুলো জানার চেষ্টা করেন।"], ["They all love her very much.", "তাঁরা সবাই তাকে খুব ভালোবাসেন।"]] },
    { k: "B (চিঠি)", t: "শর্মিলাকে সুরাইয়ার চিঠি",
      bn: ["স্বপ্ন পূরণে অনেকের সাহায্য লাগবে, তাই সুরাইয়া বেগম পাশের শহরে থাকা পুরনো সহকর্মী-বন্ধু শর্মিলাকে চিঠি লেখেন। তিনি জানান, শহরে কিছু বয়স্ক, দুর্বল ও নিঃসঙ্গ মানুষকে তিনি চেনেন — কেউ সচ্ছল, কেউ নন, কিন্তু সবার মিল একটাই: তাঁরা একা থাকেন, অসুখে দেখার কেউ নেই, কখনো কথা বলারও কেউ থাকে না।",
        "তাঁর পরিকল্পনা — এমন একটি ঘর, যেখানে বয়স্করা পরিবারের মতো থাকবেন, আর তাঁরাও সেই পরিবারের অংশ হবেন। একসাথে অনেক কিছু করা সম্ভব বলে তিনি শর্মিলার সাহায্য চান এবং দ্রুত উত্তরের অপেক্ষায় থাকার কথা লেখেন।"],
      keys: [["They all share one common thing.", "তাঁদের সবার মধ্যে একটা মিল আছে।"], ["Together we can do a lot.", "একসাথে আমরা অনেক কিছু করতে পারি।"], ["I'll wait eagerly for your reply.", "আমি আগ্রহ নিয়ে তোমার উত্তরের অপেক্ষায় থাকব।"]],
      note: "লক্ষ করো: গল্পে সুরাইয়া বেগম রাজশাহীতে থাকেন, কিন্তু বইয়ে ছাপা চিঠির ঠিকানা ‘170, Gulshan, Dhaka-1212’ — এটি বইয়ের একটি অসংগতি। নিজে চিঠি লেখার সময় গল্পের সাথে মিলিয়ে ঠিকানা দেবে।" },
    { k: "A1–B2", t: "অনুশীলনীগুলো",
      bn: ["A1-এ পাঁচটি শব্দের সমার্থক অর্থ মেলাতে হবে। A2-এ পাঁচটি বাক্য সত্য না মিথ্যা বলতে হবে, মিথ্যা হলে শুদ্ধ উত্তর। B1-এ চিঠি থেকে চারটি প্রশ্ন, আর B2-এ দলে আলোচনা করে আশপাশের কারও জন্য কী ভালো কাজ করা যায় তা দুই-তিন বাক্যে লেখা।"] }
  ],
  make: [
    { w: "be fond of", bn: "কারও/কিছুর প্রতি অনুরাগী হওয়া", pat: "Subject + am/is/are + fond of + noun/verb-ing",
      ex: [["My brother is fond of fishing.", "আমার ভাই মাছ ধরতে ভালোবাসে।"]],
      task: "be fond of দিয়ে একটি বাক্য লেখো।", model: "I am very fond of my grandmother's stories." },
    { w: "retired", bn: "অবসরপ্রাপ্ত", pat: "a retired + profession",
      ex: [["My grandfather is a retired police officer.", "আমার দাদা অবসরপ্রাপ্ত পুলিশ কর্মকর্তা।"]],
      task: "retired দিয়ে একটি বাক্য লেখো।", model: "Our neighbour is a retired headteacher who still teaches poor children." },
    { w: "meaningful", bn: "অর্থপূর্ণ", pat: "something meaningful / a meaningful + noun",
      ex: [["She wants to do something meaningful for society.", "তিনি সমাজের জন্য অর্থপূর্ণ কিছু করতে চান।"]],
      task: "meaningful দিয়ে একটি বাক্য লেখো।", model: "Helping the poor gives a meaningful purpose to life." },
    { w: "establish", bn: "প্রতিষ্ঠা করা", pat: "establish + school/home/organisation",
      ex: [["The villagers established a library.", "গ্রামবাসী একটি পাঠাগার প্রতিষ্ঠা করলেন।"]],
      task: "establish দিয়ে একটি বাক্য লেখো।", model: "Our school was established in 1965." },
    { w: "elderly", bn: "বয়স্ক", pat: "elderly people / an elderly man/woman",
      ex: [["We should help elderly people cross the road.", "বয়স্কদের রাস্তা পার হতে সাহায্য করা উচিত।"]],
      task: "elderly দিয়ে একটি বাক্য লেখো।", model: "An elderly woman sells flowers near our school gate." },
    { w: "take care of / look after", bn: "যত্ন নেওয়া, দেখাশোনা করা", pat: "take care of / look after + someone",
      ex: [["Nurses take care of patients.", "নার্সরা রোগীদের যত্ন নেন।"], ["Who looks after your grandmother?", "তোমার দাদির দেখাশোনা কে করেন?"]],
      task: "look after দিয়ে একটি বাক্য লেখো।", model: "I look after my little sister when my mother is busy." },
    { w: "lonely", bn: "নিঃসঙ্গ, একাকী", pat: "feel lonely / a lonely + person/place",
      ex: [["The old man felt lonely after his wife died.", "স্ত্রী মারা যাওয়ার পর বৃদ্ধ নিঃসঙ্গ বোধ করতেন।"]],
      task: "lonely দিয়ে একটি বাক্য লেখো।", model: "When my best friend moved away, I felt lonely for weeks." },
    { w: "community work", bn: "সমাজসেবা", pat: "do community work",
      ex: [["The students did community work by cleaning the market.", "শিক্ষার্থীরা বাজার পরিষ্কার করে সমাজসেবা করল।"]],
      task: "community work দিয়ে একটি বাক্য লেখো।", model: "Planting trees on the roadside is good community work." }
  ],
  grammar: [
    { t: "Simple Present: অভ্যাস, রুটিন ও অবস্থা",
      use: "পুরো অনুচ্ছেদ Simple Present-এ — চরিত্রদের নিয়মিত কাজ আর বর্তমান অবস্থা।",
      ex: [["On Fridays, she often goes to her aunt's place.", "শুক্রবারে সে প্রায়ই ফুপুর বাসায় যায়।"], ["They often tell her funny stories.", "তাঁরা প্রায়ই তাকে মজার গল্প বলেন।"], ["She doesn't have anyone to talk to.", "তাঁর কথা বলার কেউ নেই।"]],
      err: [["She live alone.", "She lives alone.", "She-এর সাথে s।"], ["They doesn't have anyone.", "They don't have anyone.", "They-এর সাথে don't।"]],
      drill: [["সঠিক রূপ: Suraiya Begum (spend) her time reading.", "Suraiya Begum spends her time reading."], ["না-বাচক করো: The old people like children.", "The old people don't like children."]] },
    { t: "want to / plan to / need to + verb",
      use: "ইচ্ছা, পরিকল্পনা আর প্রয়োজন বোঝাতে।",
      ex: [["She wants to do something meaningful.", "তিনি অর্থপূর্ণ কিছু করতে চান।"], ["She is planning to establish an old people's home.", "তিনি একটি বৃদ্ধাশ্রম প্রতিষ্ঠার পরিকল্পনা করছেন।"], ["They need care and support.", "তাঁদের যত্ন ও সহায়তা দরকার।"]],
      drill: [["পূর্ণ করো: We are planning ___ (visit) the old people's home.", "to visit"]] }
  ],
  solve: [
    { k: "A1", q: "সমার্থক অর্থ মেলাও", ol: true,
      a: ["bored → feeling tired because one does not find interest in something", "miserable → very unhappy", "colleague → a person with whom one works in a profession", "widow → woman whose husband has died and who hasn't married again", "support → help"] },
    { k: "A2", q: "True or False লেখো; মিথ্যা হলে শুদ্ধ উত্তর দাও", ol: true,
      a: ["a. False. Suraiya Begum lives alone. She spends her time reading books, watching TV and visiting friends and relatives.", "b. False. She wants to set up an old people's home.", "c. False. There is no old people's home there yet; Suraiya Begum is planning to establish one in her locality.", "d. True.", "e. False. The old people love Mariam very much and tell her stories."] },
    { k: "B1", q: "চিঠি থেকে প্রশ্নের উত্তর", ol: true,
      a: ["a. Suraiya Begum is the writer of the letter.", "b. She is writing to Sharmila. Sharmila is her friend and former colleague who now lives in the next town.", "c. Yes. She wants to share her plan of setting up a home for lonely old people and to ask for Sharmila's help.", "d. It is community work, not her profession. She is a retired teacher, and she is not doing it to earn money. She wants to help lonely and sick old people out of love and a sense of duty to society."] },
    { k: "B2", q: "আশপাশের কারও জন্য কী ভালো কাজ করতে পারি (নমুনা)", ol: true,
      a: ["I can teach the little son of our housekeeper to read and write for half an hour every evening.", "I can help my elderly neighbour by buying her medicine and reading the newspaper to her.", "Our group can clean the area around our school and plant some trees there."] }
  ],
  more: [
    { k: "১", q: "অনুচ্ছেদ থেকে তথ্য দিয়ে টেবিল পূরণ করো (সুরাইয়া বেগম):", ol: true,
      items: ["Relationship with Mariam", "Former profession", "Where her daughters live", "Her plan", "Why old people need help"],
      a: ["Mariam's aunt (father's sister)", "school teacher (now retired)", "abroad, with their families", "to establish an old people's home", "they are lonely, often sick and have no one to look after them"] },
    { k: "২", q: "সঠিক রূপ বসাও:", ol: true,
      items: ["Mariam ___ (read) in Class Six.", "Her mother ___ (work) in an office.", "The old people ___ (tell) her ghost stories.", "Suraiya Begum ___ (not have) anyone at home."],
      a: ["reads", "works", "tell", "doesn't have"] },
    { k: "৩", q: "সমার্থক/বিপরীত লেখো:", ol: true, items: ["miserable (সমার্থক)", "lonely (বিপরীত)", "elderly (বিপরীত)", "establish (সমার্থক)", "help (সমার্থক)"],
      a: ["very unhappy / sad", "accompanied / with company", "young", "set up / found", "support / assist"] },
    { k: "৪", q: "শর্মিলার পক্ষ থেকে সুরাইয়াকে উত্তর-চিঠি লেখো (নমুনা)",
      a: ["Natore\n25 April 2025\nDear Suraiya,\nThank you for your letter. I am really happy to know about your wonderful plan. Many old people in our society live alone, and they need love and care. I would love to be a part of your work. I can collect donations from our old colleagues, and I can come every weekend to look after the residents. My son is a doctor; he has agreed to give free check-ups once a month. Let us meet next Friday and discuss the details.\nYour friend,\nSharmila"] }
  ],
  tale: {
    title: "The Friday Storyteller", bnTitle: "শুক্রবারের গল্পদাদু",
    en: ["Every Friday after lunch, Rakib visits Shantinir, the old people's home near his house in Bogura. He carries a bag of oranges and his storybook.",
      "There he meets Amin Dadu, who once worked as a railway guard. Amin Dadu cannot see well anymore, so Rakib reads the newspaper to him. In return, Dadu tells him exciting stories about night trains, foggy stations and a lost goat that once travelled to Santahar.",
      "One Friday, Rakib found Dadu sitting alone, looking sad. \"Nobody called me on my birthday,\" he said quietly. Rakib felt a lump in his throat. He ran home and told his mother.",
      "The next Friday, Rakib came with ten classmates. They brought a small cake, colourful paper flowers and a card that said ‘Happy Birthday, Dadu!’. They sang together, and Amin Dadu laughed so much that tears rolled down his cheeks.",
      "\"I thought I had no family,\" Dadu said. \"But today I have eleven grandchildren.\" From then on, Rakib's whole class visited Shantinir once a month."],
    bn: ["প্রতি শুক্রবার দুপুরের খাবারের পর রাকিব বগুড়ায় তার বাসার কাছের বৃদ্ধাশ্রম ‘শান্তিনীড়’-এ যায়। সাথে থাকে এক ব্যাগ কমলা আর তার গল্পের বই।",
      "সেখানে তার দেখা হয় আমিন দাদুর সাথে, যিনি একসময় রেলের গার্ড ছিলেন। আমিন দাদু এখন ভালো চোখে দেখেন না, তাই রাকিব তাঁকে খবরের কাগজ পড়ে শোনায়। বিনিময়ে দাদু তাকে শোনান রাতের ট্রেন, কুয়াশাঢাকা স্টেশন আর একবার সান্তাহার পর্যন্ত ভ্রমণ করা এক হারানো ছাগলের রোমাঞ্চকর গল্প।",
      "এক শুক্রবার রাকিব দেখল দাদু একা বসে আছেন, মুখ মলিন। নিচু গলায় বললেন, \"আমার জন্মদিনে কেউ ফোন করেনি।\" রাকিবের গলায় কান্না আটকে এল। সে দৌড়ে বাসায় গিয়ে মাকে সব বলল।",
      "পরের শুক্রবার রাকিব এল দশজন সহপাঠী নিয়ে। তারা আনল ছোট্ট একটা কেক, রঙিন কাগজের ফুল আর একটা কার্ড, তাতে লেখা ‘শুভ জন্মদিন, দাদু!’। সবাই মিলে গান গাইল, আর আমিন দাদু এত হাসলেন যে তাঁর গাল বেয়ে চোখের পানি গড়িয়ে পড়ল।",
      "\"ভেবেছিলাম আমার কোনো পরিবার নেই,\" দাদু বললেন। \"কিন্তু আজ আমার এগারোজন নাতি-নাতনি।\" এরপর থেকে রাকিবের পুরো ক্লাস মাসে একবার শান্তিনীড়ে যেত।"],
    words: [["in return", "বিনিময়ে"], ["foggy", "কুয়াশাঢাকা"], ["a lump in his throat", "গলায় কান্না আটকে আসা"], ["roll down", "গড়িয়ে পড়া"]],
    qs: [["What does Rakib take with him to Shantinir?", "He takes a bag of oranges and his storybook."], ["How do Rakib and Amin Dadu help each other?", "Rakib reads the newspaper to Dadu, and Dadu tells him exciting stories."], ["Why was Amin Dadu sad one Friday?", "Because nobody called him on his birthday."], ["What did Rakib and his classmates do the next Friday?", "They brought a cake, paper flowers and a birthday card, and sang together for Dadu."], ["মরিয়মের সাথে রাকিবের মিল কোথায়?", "দুজনেই শুক্রবারে বয়স্কদের সাথে সময় কাটায়, নিজের কথা বলে আর তাঁদের গল্প শোনে — আর তাঁরা দুজনকেই খুব ভালোবাসেন।"]],
    link: "সুরাইয়া বেগম যে ‘পরিবারের মতো ঘরের’ স্বপ্ন দেখেছেন, রাকিবের শান্তিনীড়ে সেটাই সত্যি — একটা ছোট্ট উদ্যোগ পুরো ক্লাসকে বয়স্কদের পরিবার বানিয়ে দেয়।"
  },
  exam: {
    intro: EXAM_INTRO,
    parts: [
      { h: "Part A: Reading (Seen) — পাঠ্যবইয়ের Lesson 15, অংশ A", items: [
        { no: 1, t: "Choose the correct answer from the alternatives.", m: "1 × 6 = 6", note: "পাঠ্যবইয়ের পৃষ্ঠা ৪৯–৫০-এর অনুচ্ছেদ পড়ে উত্তর দাও।",
          qs: ["Mariam reads in a government school in — (a) Dhaka (b) Rajshahi (c) Khulna (d) Sylhet", "Suraiya Begum is Mariam's — (a) mother (b) teacher (c) aunt (d) grandmother", "Suraiya Begum is a retired — (a) doctor (b) school teacher (c) banker (d) nurse", "Her husband died — (a) a year ago (b) two years ago (c) three years ago (d) five years ago", "She is planning to establish — (a) a school (b) a hospital (c) an old people's home (d) a library", "The old people tell Mariam — (a) jokes only (b) fairy tales and ghost stories (c) news (d) poems"],
          ans: ["(b) Rajshahi", "(c) aunt", "(b) school teacher", "(c) three years ago", "(c) an old people's home", "(b) fairy tales and ghost stories"] },
        { no: 2, t: "Answer the following questions.", m: "2 × 5 = 10",
          qs: ["What do Mariam's parents do?", "Where do Suraiya Begum's daughters live?", "How does Suraiya Begum spend her free time?", "Why does she want to set up an old people's home?", "What does Mariam do with the old people?"],
          ans: ["Her mother works in an office and her father is a businessman.", "They are married and live abroad with their families.", "She reads books, watches TV, visits friends and relatives and sometimes writes letters to her old colleagues.", "Because some elderly people live alone with no one to take care of them; they feel helpless and miserable and need care and support.", "She tells them about her school, friends, studies and family, and listens to their funny stories, fairy tales and ghost stories."] },
        { no: 3, t: "Fill in the gaps with the words from the box. (There are more words than needed.)", m: "1 × 5 = 5", box: "widow, bored, retired, establish, lonely, colleagues, abroad",
          text: "Suraiya Begum is a (a) ___ teacher. She is a (b) ___ and lives alone. Her daughters live (c) ___. Nowadays she often gets (d) ___. So she wants to (e) ___ an old people's home.",
          ans: ["retired", "widow", "abroad", "bored", "establish"] }
      ] },
      { h: "Part A: Reading (Unseen) — নিচের অনুচ্ছেদ পড়ে ৪ থেকে ৮ নম্বর প্রশ্নের উত্তর দাও", items: [
        { no: 4, t: "Read the text and fill in the table.", m: "1 × 5 = 5",
          text: "Mr. Habibur Rahman, a retired banker from Jamalpur, started a free evening school for poor children in 2019. He holds classes in his own drawing room from 6 to 8 p.m. Now forty-five children study there. He teaches English and maths, and two university students teach science on weekends. Every year he gives books and school bags to his students. Last year three of his students got scholarships.",
          qs: ["Founder → (a) ___", "Year started → (b) ___", "Class time → (c) ___", "Number of students → (d) ___", "Success last year → (e) ___"],
          ans: ["(a) Mr. Habibur Rahman", "(b) 2019", "(c) 6 to 8 p.m.", "(d) forty-five", "(e) three students got scholarships"] },
        { no: 5, t: "Write True or False. If false, give the correct answer.", m: "1 × 5 = 5",
          qs: ["Mr. Rahman was a teacher before retirement.", "The classes are held in his drawing room.", "The school charges a small fee.", "University students teach science on weekends.", "He gives books and bags every year."],
          ans: ["False. He was a banker.", "True.", "False. It is a free school.", "True.", "True."] },
        { no: 6, t: "Match the parts of sentences in column A with column B.", m: "1 × 4 = 4",
          qs: ["Mr. Rahman started | (a) English and maths.", "He teaches | (b) on weekends.", "Two university students come | (c) got scholarships.", "Three of his students | (d) a free evening school."],
          ans: ["Mr. Rahman started a free evening school.", "He teaches English and maths.", "Two university students come on weekends.", "Three of his students got scholarships."] },
        { no: 7, t: "Write a summary of the text in your own words (about 35 words).", m: "5",
          ans: ["Retired banker Habibur Rahman of Jamalpur has run a free evening school in his drawing room since 2019. Forty-five poor children learn there with help from university students, receive free books and bags, and three won scholarships last year."] },
        { no: 8, t: "Rearrange the sentences to make a meaningful paragraph.", m: "1 × 6 = 6",
          qs: ["(a) They told us stories of their young days.", "(b) Last Friday our class visited an old people's home.", "(c) We felt that they needed more love than money.", "(d) We gave them fruits and flowers.", "(e) At first, the old people looked quiet and sad.", "(f) But soon they started smiling and talking with us."],
          ans: ["(b) → (e) → (d) → (f) → (a) → (c)"] }
      ] },
      { h: "Part B: Writing", items: [
        { no: 9, t: "Write a paragraph on ‘Our Duties to Elderly People’ answering: Who are elderly people? What problems do they face? What should we do for them?", m: "10",
          ans: ["Elderly people are the old members of our families and society. They spent their youth working hard for us, and now they need our care. In old age, many of them become physically weak and often fall sick. Some cannot see or hear well. Many feel lonely because their children live far away or are busy. Some even have no one to look after them. We have many duties to them. We should respect them, talk to them and listen to their stories. We should help them with their medicine, shopping and daily work. We should spend time with them on holidays. Society should also build good old people's homes for those who have nobody. If we care for the elderly today, our children will learn to care for us tomorrow."] },
        { no: 10, t: "Write a letter to your friend telling him/her about a good work you have done for someone.", m: "10",
          ans: ["Bogura\n10 March 2027\nDear Fahim,\nI hope you are fine. Today I want to share something that made me very happy. There is an old woman in our area who lives alone. Her eyesight is weak, and she cannot go to the market. For the last two months, I have been buying her vegetables and medicine every Friday. I also read the Holy Quran and the newspaper to her. She calls me ‘my little helper’ and blesses me every time. Last week she made pitha for me. I have learnt that a little help can bring great joy to someone. I hope you will also do something like this in your area.\nYour friend,\nArif"] }
      ] },
      { h: "দ্বিতীয় পত্র (Grammar)", items: [
        { no: 11, t: "Fill in the gaps with the right form of verbs.", m: "1 × 5 = 5",
          text: "Mariam (a) ___ (be) very fond of her aunt. She often (b) ___ (go) to her aunt's place. Her aunt (c) ___ (want) to help old people. The old people (d) ___ (love) Mariam. They (e) ___ (not, like) to live alone.",
          ans: ["is", "goes", "wants", "love", "don't like"] },
        { no: 12, t: "Fill in the gaps with suitable words (without clues).", m: "1 × 4 = 4",
          text: "Suraiya Begum lives (a) ___ her own. Her daughters talk to her (b) ___ telephone. She is planning (c) ___ establish an old people's home. Old people need someone to look (d) ___ them.",
          ans: ["on", "over / on the", "to", "after"] }
      ] }
    ]
  }
});
})();

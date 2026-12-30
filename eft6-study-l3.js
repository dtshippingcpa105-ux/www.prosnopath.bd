// ৬ষ্ঠ শ্রেণি English for Today (২০২৬) · Lesson ৭–৯: গভীর পাঠ ও স্কুল-পরীক্ষার ধাঁচে প্রশ্নসেট।
// থিম, এক নজরে ধারণা, ধাপে ধাপে বাংলা ব্যাখ্যা, বাক্য গঠন, গ্রামার, বইয়ের অনুশীলনীর সমাধান, বাড়তি অনুশীলনী, বাড়তি গল্প ও মডেল প্রশ্ন।
// সব ব্যাখ্যা, সমাধান, প্রশ্ন, অনুচ্ছেদ ও গল্প প্রশ্নপাঠের নিজস্ব লেখা; পাঠ্যবইয়ের কবিতা, গদ্য ও সংলাপ হুবহু পুনর্মুদ্রণ করা হয়নি।
(() => {
const U = window.EFT5_UNITS;
if (!U) return;
const EXAM_INTRO = "স্কুলের অর্ধবার্ষিক ও বার্ষিক পরীক্ষার ধাঁচে সাজানো: Part A (Reading) — পাঠ্যবইয়ের অংশ (Seen) ও নতুন অনুচ্ছেদ (Unseen), Part B (Writing), আর দ্বিতীয় পত্রের গ্রামার। প্রতিটি প্রশ্নের পাশে নম্বর-বিভাজন দেওয়া আছে। আগে খাতায় উত্তর লেখো, তারপর সমাধান খুলে মিলাও।";
const LISTEN = "এই শূন্যস্থানগুলো শিক্ষকের পড়া বা অডিও থেকে পূরণ করার কথা, যা পাঠ্যবইয়ে ছাপা নেই। তাই এখানে প্রসঙ্গ দেখে সবচেয়ে সম্ভাব্য শব্দ দেওয়া হলো; অডিওর শব্দ একটু আলাদা হতে পারে।";

/* ═══════════════ Lesson 7: Holding Hands ═══════════════ */
if (U[7]) Object.assign(U[7], {
  theme: {
    name: "সার্কাসের হাতির সারি",
    line: "লাল-সাদা তাঁবুর নিচে সার্কাসের গোল মঞ্চে হাতিরা হাঁটছে একে অপরের লেজ শুঁড়ে ধরে — যেন হাত ধরাধরি করে চলা বন্ধুরা।",
    pal: { ink: "#4a3f9c", "ink-2": "#2f2770", accent: "#e0557f", "accent-soft": "#fde4ec", wash: "#efedfa", stamp: "#e0557f" },
    svg: `<svg viewBox="0 0 480 260" role="img" aria-label="লাল-সাদা ডোরাকাটা সার্কাসের তাঁবু, ওপরে পতাকা; নিচে হলুদ গোল মঞ্চে তিনটি ধূসর হাতি এক সারিতে হাঁটছে, প্রত্যেকে শুঁড় দিয়ে সামনের হাতির লেজ ধরে আছে; মঞ্চের ধারে দর্শকদের মাথা">
  <rect width="480" height="260" fill="#f4f1ff"/>
  <path d="M40 120L240 20l200 100z" fill="#e0557f"/>${[80, 140, 200, 260, 320, 380].map((x, i) => `<path d="M240 20L${x} 120h30z" fill="${i % 2 ? "#e0557f" : "#fff"}"/>`).join("")}
  <path d="M240 20V2" stroke="#2f2770" stroke-width="3"/><path d="M240 2l22 7-22 7z" fill="#f2b632"/>
  <rect x="40" y="120" width="400" height="10" fill="#2f2770"/>
  <ellipse cx="240" cy="214" rx="210" ry="38" fill="#f2c94c" stroke="#c8962a" stroke-width="5"/>
  ${[70, 110, 370, 410].map((x) => `<circle cx="${x}" cy="252" r="11" fill="#2f2770"/>`).join("")}
  ${[[120, "#9aa0ad"], [220, "#a7adb9"], [320, "#9aa0ad"]].map(([x, c]) => `<g transform="translate(${x} 150)"><ellipse cx="0" cy="22" rx="44" ry="30" fill="${c}"/><circle cx="40" cy="6" r="20" fill="${c}"/><path d="M58 10q14 20 2 44" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round"/><path d="M28-2q-10 12 0 24" fill="#c5cad3"/><circle cx="46" cy="0" r="2.5" fill="#222"/>${[-28, -10, 12, 30].map((lx) => `<rect x="${lx - 6}" y="42" width="12" height="24" rx="4" fill="${c}"/>`).join("")}<path d="M-44 18q-14 6-18 22" fill="none" stroke="#6d7380" stroke-width="4" stroke-linecap="round"/><path d="M-20-6h34" stroke="#e0557f" stroke-width="7" stroke-linecap="round"/></g>`).join("")}
</svg>`
  },
  concept: {
    intro: "ছোট্ট একটি মজার কবিতা — উপভোগ করা, ছন্দে আবৃত্তি করা, আর একই শব্দের একাধিক অর্থ চেনা এই লেসনের কাজ।",
    cards: [
      ["🐘", "A: কবিতা “Holding Hands”", "লিওনোর এম. লিংকের কবিতা। হাতিরা পথ দিয়ে হাঁটার সময় শুঁড় দিয়ে সামনের হাতির লেজ ধরে চলে — কবি একে বলেছেন ‘হাত ধরাধরি করে হাঁটা’।"],
      ["🎤", "A1: আবৃত্তি", "দলে, জোড়ায়, তারপর একা আবৃত্তি — ছন্দ (rhythm) আর জোর দেওয়া শব্দ (stress) খেয়াল করে।"],
      ["🔁", "A2–A3: এক শব্দ, অনেক অর্থ", "trunk = হাতির শুঁড়, গাছের কাণ্ড, বড় বাক্স। ring = সার্কাসের মঞ্চ, আংটি, ফোন বা ঘণ্টা বাজা।"],
      ["✍️", "A4: বাক্য রচনা", "trunk আর ring শব্দ দুটি ভিন্ন ভিন্ন অর্থে বাক্যে ব্যবহার।"]
    ],
    big: "একই শব্দ ভিন্ন প্রসঙ্গে ভিন্ন অর্থ দেয় (homonym)। বাক্যের বাকি শব্দ দেখে অর্থ ঠিক করতে হয় — circus ring মানে মঞ্চ, gold ring মানে আংটি।"
  },
  steps: [
    { k: "স্তবক ১", t: "পথে হাঁটা হাতির সারি",
      bn: ["প্রথম স্তবকে কবি একটা মজার দৃশ্য দেখান: কিছু হাতি বনের সরু পথ ধরে (trails) হাঁটছে। তারা যেন হাত ধরাধরি করে চলছে — আসলে প্রত্যেকে শুঁড় দিয়ে সামনের হাতির লেজ ধরে আছে। হাতির তো হাত নেই, তাই কবির চোখে লেজ ধরাটাই তাদের ‘হাত ধরা’।"],
      keys: [["trail", "বন বা পাহাড়ের সরু পায়ে-চলা পথ"], ["by holding tails", "লেজ ধরার মাধ্যমে"]] },
    { k: "স্তবক ২", t: "শুঁড় আর লেজ — কাজের জিনিস",
      bn: ["দ্বিতীয় স্তবকে কবি বলেন, সার্কাসের গোল মঞ্চে (circus ring) হাতিরা যখন হাঁটে, তখন শুঁড় আর লেজ খুব কাজে লাগে (handy)। শুঁড় দিয়ে সামনের জনের লেজ ধরে সারি ঠিক রাখা যায়, কেউ দল থেকে ছিটকে পড়ে না।"],
      keys: [["handy", "কাজের, সুবিধাজনক"], ["circus ring", "সার্কাসের গোল মঞ্চ"]] },
    { k: "স্তবক ৩", t: "কখনো ভুল হয় না",
      bn: ["শেষ স্তবকে কবি মজা করে বলেন — হাতিরা যখনই হাঁটে, এটা কখনো ভুল হয় না (it never fails): তারা সবসময় লেজ ধরে ‘হাত ধরাধরি’ করে চলে। প্রথম স্তবকের কথাটাই আবার ফিরে আসে, যা কবিতাকে গানের মতো ছন্দময় করে।",
        "কবিতার ভাবনা: একতা, শৃঙ্খলা আর বন্ধুত্ব। হাতিরা যেমন একে অপরকে ধরে চলে, আমরাও যদি পরস্পরের পাশে থাকি, কেউ পিছিয়ে পড়ে না।"],
      keys: [["It never fails", "কখনো এর ব্যত্যয় হয় না / সবসময়ই ঘটে"]],
      note: "কবিতার নিচে (Abridged) লেখা — মানে মূল কবিতাটি সংক্ষেপ করে বইয়ে দেওয়া হয়েছে। কবিতাটি কপিরাইটযুক্ত হতে পারে বলে এখানে পুরোটা তুলে দেওয়া হয়নি; বইয়ের পৃষ্ঠা ১৯ থেকে পড়ো।" },
    { k: "A2–A4", t: "শব্দের অন্য অর্থ খোঁজা",
      bn: ["A2-এ কবিতায় trunk মানে হাতির লম্বা নাক (শুঁড়), আর ring মানে গোল ঘেরা জায়গা যেখানে মানুষ বা প্রাণী খেলা দেখায় বা প্রতিযোগিতা করে, চারপাশে দর্শকের আসন থাকে — যেমন সার্কাস বা বক্সিংয়ের রিং। এখন এদের অন্য অর্থ ভাবতে হবে।",
        "A3-এ চারটি ছবি: একটি বাজতে থাকা টেলিফোন, একটি বড় বাক্স, একটি পাথর বসানো আংটি আর একটি গাছ — প্রতিটির সাথে trunk বা ring মেলাতে হবে। A4-এ শব্দ দুটি দিয়ে বাক্য লিখতে হবে।"] }
  ],
  make: [
    { w: "trunk (শুঁড়)", bn: "হাতির শুঁড়", pat: "an elephant's trunk",
      ex: [["An elephant uses its trunk to drink water.", "হাতি শুঁড় দিয়ে পানি খায়।"], ["The baby elephant held its mother's tail with its trunk.", "হাতির ছানা শুঁড় দিয়ে মায়ের লেজ ধরল।"]],
      task: "হাতির শুঁড় অর্থে একটি বাক্য লেখো।", model: "The elephant lifted the log with its strong trunk." },
    { w: "trunk (কাণ্ড)", bn: "গাছের কাণ্ড/গুঁড়ি", pat: "the trunk of a tree",
      ex: [["The trunk of the banyan tree is very thick.", "বটগাছের কাণ্ড খুব মোটা।"], ["We sat with our backs against the trunk.", "আমরা কাণ্ডে হেলান দিয়ে বসলাম।"]],
      task: "গাছের কাণ্ড অর্থে একটি বাক্য লেখো।", model: "A squirrel ran up the trunk of the mango tree." },
    { w: "trunk (বাক্স)", bn: "বড় বাক্স, ট্রাঙ্ক", pat: "an old/tin trunk",
      ex: [["Grandma keeps her saris in an old trunk.", "দাদি তাঁর শাড়ি পুরনো ট্রাঙ্কে রাখেন।"]],
      task: "বাক্স অর্থে trunk দিয়ে বাক্য লেখো।", model: "We packed our winter clothes in a big tin trunk." },
    { w: "ring (মঞ্চ)", bn: "খেলা দেখানোর গোল জায়গা", pat: "a circus ring / a boxing ring",
      ex: [["The clown ran around the circus ring.", "জোকারটি সার্কাসের মঞ্চে দৌড়ে বেড়াল।"]],
      task: "মঞ্চ অর্থে ring দিয়ে বাক্য লেখো।", model: "The two boxers entered the ring." },
    { w: "ring (আংটি)", bn: "আংটি", pat: "a gold/silver ring",
      ex: [["My aunt wears a gold ring.", "আমার খালা সোনার আংটি পরেন।"]],
      task: "আংটি অর্থে ring দিয়ে বাক্য লেখো।", model: "Mother gave me a small silver ring on my birthday." },
    { w: "ring (বাজা)", bn: "ফোন বা ঘণ্টা বাজা (verb)", pat: "The phone/bell + rings / rang",
      ex: [["The school bell rings at nine.", "স্কুলের ঘণ্টা নয়টায় বাজে।"], ["The phone rang twice.", "ফোন দুবার বাজল।"]],
      task: "বাজা অর্থে ring দিয়ে বাক্য লেখো।", model: "When the doorbell rang, my little sister ran to the door." },
    { w: "handy", bn: "কাজের, সুবিধাজনক", pat: "be handy (for …)",
      ex: [["A torch is handy during load-shedding.", "লোডশেডিংয়ের সময় টর্চ খুব কাজের।"]],
      task: "handy দিয়ে একটি বাক্য লেখো।", model: "A small knife is handy on a picnic." },
    { w: "trail", bn: "সরু পথ", pat: "walk along a trail",
      ex: [["We walked along a forest trail in Lawachara.", "আমরা লাউয়াছড়ার বনের পথ ধরে হাঁটলাম।"]],
      task: "trail দিয়ে একটি বাক্য লেখো।", model: "The hill trail was narrow and slippery after the rain." }
  ],
  grammar: [
    { t: "Homonym: এক শব্দের একাধিক অর্থ",
      use: "বানান ও উচ্চারণ এক, কিন্তু অর্থ আলাদা — বাক্যের প্রসঙ্গ দেখে অর্থ ঠিক করতে হয়।",
      pts: ["trunk: শুঁড় / কাণ্ড / বড় বাক্স", "ring: মঞ্চ / আংটি / বাজা", "bank: নদীর তীর / ব্যাংক", "bat: বাদুড় / ক্রিকেট ব্যাট", "light: আলো / হালকা"],
      ex: [["We sat on the bank of the river.", "আমরা নদীর তীরে বসলাম।"], ["My father works in a bank.", "আমার বাবা একটি ব্যাংকে চাকরি করেন।"]],
      drill: [["অর্থ লেখো: The bat flew out of the cave.", "বাদুড়"], ["অর্থ লেখো: This bag is very light.", "হালকা"], ["অর্থ লেখো: Did the phone ring?", "বাজা"]] },
    { t: "Present Continuous দিয়ে দৃশ্য বর্ণনা",
      use: "কবিতায় হাতিরা ‘walking’, ‘holding’ — চলমান দৃশ্য বোঝায়। চোখের সামনে যা ঘটছে, তা বর্ণনায় am/is/are + verb-ing।",
      ex: [["The elephants are walking in a line.", "হাতিরা সারি বেঁধে হাঁটছে।"], ["The clown is making the children laugh.", "জোকার শিশুদের হাসাচ্ছে।"]],
      drill: [["সঠিক রূপ: The elephants (hold) each other's tails.", "The elephants are holding each other's tails."]] }
  ],
  solve: [
    { k: "A1", q: "কবিতাটি দলে, জোড়ায় ও একা আবৃত্তি করো",
      a: ["প্রতিটি লাইনে ২টি করে জোর পড়ে: E-le-phants WALK-ing / a-LONG the TRAILS", "লাইনের শেষের মিল (rhyme) খেয়াল করো: trails–tails, things–rings, fails–tails।", "শেষ স্তবক প্রথম স্তবকের ভাবনা ফিরিয়ে আনে — তাই একটু ধীরে, হাসিমুখে আবৃত্তি করো।"] },
    { k: "A2", q: "trunk ও ring-এর অন্য অর্থ", ol: true,
      a: ["trunk: (১) গাছের কাণ্ড — the trunk of a tree; (২) জিনিসপত্র রাখার বড় বাক্স — an old trunk; (৩) মানুষের দেহের মধ্যভাগ (ধড়)।", "ring: (১) আঙুলের আংটি — a gold ring; (২) ফোন বা ঘণ্টার বাজা (verb/noun) — The phone is ringing; (৩) বৃত্ত বা গোলাকার কিছু — a ring of smoke."] },
    { k: "A3", q: "ছবির সাথে শব্দ মেলাও", ol: true,
      a: ["বাজতে থাকা টেলিফোন → ring (বাজা)", "বড় বাক্স → trunk (ট্রাঙ্ক)", "পাথর বসানো আংটি → ring (আংটি)", "গাছ → trunk (কাণ্ড)"] },
    { k: "A4", q: "প্রতিটি শব্দ দিয়ে বাক্য রচনা (নমুনা)", ol: true,
      a: ["The elephant sprayed water with its trunk.", "The trunk of the old jackfruit tree is hollow.", "My grandfather brought his books in a big trunk.", "The lion jumped through a fire hoop in the circus ring.", "My sister got a beautiful ring as a gift.", "Please answer the phone when it rings."] }
  ],
  more: [
    { k: "১", q: "বাক্যে trunk/ring কোন অর্থে এসেছে?", ol: true,
      items: ["The bell rang and the class ended.", "He hid behind the trunk of a coconut tree.", "The acrobat walked on a rope above the ring.", "She lost her diamond ring.", "The elephant raised its trunk and trumpeted."],
      a: ["বাজা", "গাছের কাণ্ড", "সার্কাসের মঞ্চ", "আংটি", "হাতির শুঁড়"] },
    { k: "২", q: "কবিতার ভাব থেকে উত্তর দাও:", ol: true,
      items: ["What are the elephants doing in the poem?", "How do they ‘hold hands’?", "Where else do elephants walk like this, according to the poem?", "What lesson can we learn from the elephants?"],
      a: ["They are walking along the trails.", "They hold hands by holding one another's tails with their trunks.", "They walk like this in circus rings.", "We learn to stay together, help one another and move in order — unity is strength."] },
    { k: "৩", q: "মিল-শব্দ (rhyming words) লেখো:", ol: true, items: ["trails", "things", "hands", "walk", "ring"],
      a: ["tails / fails / mails", "rings / sings / kings", "lands / bands / stands", "talk / chalk", "sing / king / swing"] }
  ],
  tale: {
    title: "The Little Elephant Who Got Lost", bnTitle: "হারিয়ে যাওয়া হাতির ছানা",
    en: ["In the forest of Lawachara, a family of elephants was walking to the river. Big Mother Elephant was in front. Behind her walked the aunts, and last of all came Tuni, the smallest calf.",
      "Tuni loved to look at butterflies. One morning she saw a bright yellow one and stopped to watch it. When she looked up, the family was gone. The trail was empty. Tuni was frightened and began to cry.",
      "Mother Elephant heard her from far away. She came back quickly and touched Tuni gently with her trunk. \"Don't be afraid, my dear. Hold my tail with your trunk. Then you will never get lost.\"",
      "From that day, Tuni always held her mother's tail. Soon every elephant in the family did the same. They walked in a long line, trunk to tail, like friends holding hands.",
      "Children who visited the forest laughed and waved. \"Look! The elephants are holding hands!\" they shouted. And Tuni, safe in the line, flapped her ears happily."],
    bn: ["লাউয়াছড়ার বনে একটি হাতির পরিবার নদীর দিকে হাঁটছিল। বড় মা-হাতি সবার সামনে। তার পেছনে খালারা, আর সবার শেষে সবচেয়ে ছোট ছানা টুনি।",
      "টুনি প্রজাপতি দেখতে ভালোবাসত। এক সকালে উজ্জ্বল হলুদ একটা প্রজাপতি দেখে সে দাঁড়িয়ে গেল। মাথা তুলে দেখে, পরিবারের কেউ নেই। পথ ফাঁকা। টুনি ভয় পেয়ে কাঁদতে শুরু করল।",
      "মা-হাতি দূর থেকে শুনতে পেল। দ্রুত ফিরে এসে শুঁড় দিয়ে আলতো করে টুনিকে ছুঁয়ে বলল, \"ভয় পেয়ো না, সোনা। শুঁড় দিয়ে আমার লেজ ধরো। তাহলে আর কখনো হারাবে না।\"",
      "সেদিন থেকে টুনি সবসময় মায়ের লেজ ধরে চলত। শিগগিরই পরিবারের সব হাতি একই কাজ করতে লাগল। তারা লম্বা সারি বেঁধে হাঁটত — শুঁড় থেকে লেজ, যেন বন্ধুরা হাত ধরাধরি করে চলছে।",
      "বনে বেড়াতে আসা শিশুরা হেসে হাত নাড়ত। চেঁচিয়ে বলত, \"দেখো! হাতিরা হাত ধরাধরি করে হাঁটছে!\" আর সারির ভেতর নিরাপদে থেকে টুনি খুশিতে কান দোলাত।"],
    words: [["calf", "হাতির ছানা"], ["gently", "আলতো করে"], ["flap", "ঝাপটানো, দোলানো"], ["safe", "নিরাপদ"]],
    qs: [["Who was walking at the end of the line?", "Tuni, the smallest calf, was walking at the end."], ["Why did Tuni get lost?", "She stopped to watch a yellow butterfly, and the family went away."], ["What did Mother Elephant tell Tuni to do?", "She told Tuni to hold her tail with her trunk so that she would never get lost."], ["Why did the children say the elephants were holding hands?", "Because the elephants walked in a line, each holding the tail of the one in front with its trunk."], ["কবিতার সাথে গল্পের মিল কী?", "দুটিতেই হাতিরা শুঁড় দিয়ে লেজ ধরে সারি বেঁধে চলে — একতা আর নিরাপত্তার ছবি।"]],
    link: "কবিতা বলে হাতিরা কীভাবে ‘হাত ধরে’, আর এই গল্প বলে কেন — যাতে কেউ হারিয়ে না যায়।"
  },
  exam: {
    intro: EXAM_INTRO,
    parts: [
      { h: "Part A: Reading (Seen) — পাঠ্যবইয়ের Lesson 7-এর কবিতা", items: [
        { no: 1, t: "Choose the correct answer from the alternatives.", m: "1 × 5 = 5", note: "পাঠ্যবইয়ের পৃষ্ঠা ১৯-এর কবিতা পড়ে উত্তর দাও।",
          qs: ["The poem ‘Holding Hands’ is written by — (a) Kate Greenaway (b) Leonore M Link (c) Rabindranath Tagore (d) Kazi Nazrul Islam", "The elephants hold hands by holding — (a) trunks (b) ears (c) tails (d) legs", "The word ‘trails’ means — (a) rivers (b) paths (c) trees (d) tents", "‘Handy’ means — (a) useful (b) heavy (c) beautiful (d) dangerous", "Elephants walk in — (a) boxing rings (b) circus rings (c) gold rings (d) phone rings"],
          ans: ["(b) Leonore M Link", "(c) tails", "(b) paths", "(a) useful", "(b) circus rings"] },
        { no: 2, t: "Answer the following questions.", m: "2 × 5 = 10",
          qs: ["What are the elephants doing in the poem?", "How do the elephants hold hands?", "What are handy things for the elephants?", "Where do the elephants walk in the second stanza?", "What does the poet mean by ‘It never fails’?"],
          ans: ["The elephants are walking along the trails, holding hands.", "They hold hands by holding one another's tails with their trunks.", "Trunks and tails are handy things for the elephants.", "They walk in circus rings.", "The poet means that the elephants always walk like this — every time they walk, they hold each other's tails."] },
        { no: 3, t: "Fill in the gaps with the words from the box.", m: "1 × 5 = 5", box: "tails, trunks, line, circus, together",
          text: "Elephants are big but friendly animals. When they walk, they stay (a) ___. Each elephant holds the (b) ___ of the one in front with its trunk. So their (c) ___ and tails are very useful. In a (d) ___ ring, they walk in a long (e) ___ and the audience claps.",
          ans: ["together", "tails", "trunks", "circus", "line"] }
      ] },
      { h: "Part A: Reading (Unseen) — নিচের অনুচ্ছেদ পড়ে ৪ থেকে ৭ নম্বর প্রশ্নের উত্তর দাও", items: [
        { no: 4, t: "Read the text and fill in the table.", m: "1 × 5 = 5",
          text: "Elephants are the largest land animals in the world. An adult elephant can weigh about 5,000 kilograms. It eats grass, leaves and fruits for nearly 16 hours a day and drinks up to 150 litres of water. Elephants live in groups called herds. The oldest female leads the herd. In Bangladesh, wild Asian elephants are found in the hill forests of Chattogram and Sherpur. Sadly, their number is falling because forests are being cut down.",
          qs: ["Largest land animal → (a) ___", "Weight of an adult elephant → (b) ___", "Food → (c) ___", "Leader of a herd → (d) ___", "Where found in Bangladesh → (e) ___"],
          ans: ["(a) the elephant", "(b) about 5,000 kilograms", "(c) grass, leaves and fruits", "(d) the oldest female", "(e) the hill forests of Chattogram and Sherpur"] },
        { no: 5, t: "Write True or False. If false, give the correct answer.", m: "1 × 5 = 5",
          qs: ["Elephants eat for about 16 hours a day.", "An elephant drinks only 15 litres of water a day.", "A group of elephants is called a herd.", "The youngest male leads the herd.", "The number of elephants in Bangladesh is increasing."],
          ans: ["True.", "False. It drinks up to 150 litres of water.", "True.", "False. The oldest female leads the herd.", "False. Their number is falling because forests are being cut down."] },
        { no: 6, t: "Match the parts of sentences in column A with column B.", m: "1 × 4 = 4",
          qs: ["Elephants are | (a) called herds.", "They live in groups | (b) because forests are cut down.", "The oldest female | (c) the largest land animals.", "Their number is falling | (d) leads the herd."],
          ans: ["Elephants are the largest land animals.", "They live in groups called herds.", "The oldest female leads the herd.", "Their number is falling because forests are cut down."] },
        { no: 7, t: "Write a summary of the text in your own words (about 40 words).", m: "5",
          ans: ["Elephants, the biggest land animals, weigh about 5,000 kg and spend most of the day eating plants and drinking a lot of water. They live in herds led by the oldest female. In Bangladesh they live in the Chattogram and Sherpur hills, but deforestation is reducing their number."] }
      ] },
      { h: "Part B: Writing", items: [
        { no: 8, t: "Write a paragraph on ‘An Elephant’ answering the questions: What does it look like? What does it eat? Where does it live? How is it useful? Why should we protect it?", m: "10",
          ans: ["The elephant is the largest land animal. It has a huge body, four pillar-like legs, two big fan-like ears, a small tail and a long trunk. Some elephants also have two long white tusks. It eats grass, leaves, bananas and sugarcane, and drinks a lot of water. Wild elephants live in herds in hill forests, while tame ones live in zoos and circuses. Elephants are very useful. They can carry heavy logs and people, and they help keep forests healthy. But their number is falling because people are cutting down forests. We should protect elephants by saving their forests."] },
        { no: 9, t: "Complete the story: ‘A little elephant lost its way in the forest. It was getting dark …’", m: "10",
          ans: ["A little elephant lost its way in the forest. It was getting dark, and the little elephant was very afraid. It called for its mother, but no one answered. Suddenly it saw a monkey on a tree. \"Have you seen my herd?\" it asked. The kind monkey climbed to the top of the tree and looked around. \"Yes! They are near the river,\" he said, and showed the way. The little elephant ran towards the river and soon heard its mother trumpeting. The mother hugged it with her trunk. From that day, the little elephant always held its mother's tail while walking. Moral: Help others, and stay with your family."] }
      ] },
      { h: "দ্বিতীয় পত্র (Grammar)", items: [
        { no: 10, t: "Fill in the gaps with the right form of verbs.", m: "1 × 4 = 4",
          text: "Look! The elephants (a) ___ (walk) in a line. Each one (b) ___ (hold) the tail of another. The audience (c) ___ (clap) now. Elephants (d) ___ (love) to stay together.",
          ans: ["are walking", "is holding", "is clapping", "love"] },
        { no: 11, t: "Use capital letters and punctuation marks where necessary.", m: "4",
          text: "look said rina the elephants are holding hands",
          ans: ["\"Look!\" said Rina. \"The elephants are holding hands.\""] }
      ] }
    ]
  }
});

/* ═══════════════ Lesson 8: Grocery Shopping ═══════════════ */
if (U[8]) Object.assign(U[8], {
  theme: {
    name: "বাজারের ফর্দ",
    line: "মায়ের হাতে লেখা ফর্দ, দোকানে সবজির ঝুড়ি, পাটের ব্যাগে টমেটো-আলু-ডিম — আর ৫৫০ টাকা দিয়ে ১৫ টাকা ফেরত।",
    pal: { ink: "#8a5a14", "ink-2": "#5e3c08", accent: "#2f9e6e", "accent-soft": "#dcf3e8", wash: "#fbf3e4", stamp: "#c2452d" },
    svg: `<svg viewBox="0 0 480 260" role="img" aria-label="মুদি দোকানের কাউন্টার: ওপরে সবুজ-সাদা ডোরাকাটা ছাউনি আর Grocer's সাইনবোর্ড; কাউন্টারে আলু, টমেটো, ফুলকপি আর ডিমের ঝুড়ি; ডানে পাটের ব্যাগ, পাশে মায়ের লেখা টিক চিহ্নসহ শপিং লিস্ট আর ৫৩৫ টাকার রসিদ">
  <rect width="480" height="260" fill="#fff6e6"/>
  ${Array.from({ length: 10 }, (_, i) => `<path d="M${i * 48} 20h48l-6 34h-36z" fill="${i % 2 ? "#2f9e6e" : "#fff"}"/>`).join("")}
  <g transform="translate(176 0)"><rect width="128" height="22" rx="4" fill="#5e3c08"/><text x="64" y="16" text-anchor="middle" font-size="12" font-weight="900" fill="#fff" font-family="Nunito,sans-serif">THE GROCER'S</text></g>
  <rect x="20" y="150" width="300" height="90" fill="#a47434"/><rect x="20" y="146" width="300" height="10" fill="#7a5320"/>
  <g transform="translate(40 116)"><ellipse cx="30" cy="30" rx="34" ry="12" fill="#8a5a14"/>${[[14, 18], [30, 12], [46, 18], [22, 26], [40, 26]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="10" ry="8" fill="#d9b26b"/>`).join("")}</g>
  <g transform="translate(120 116)"><ellipse cx="30" cy="30" rx="34" ry="12" fill="#8a5a14"/>${[[14, 18], [30, 12], [46, 18], [22, 26], [40, 26]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#e23c2c"/>`).join("")}</g>
  <g transform="translate(200 110)"><circle cx="30" cy="22" r="22" fill="#f4f1e0"/><g fill="#e8e1c0">${[[20, 14], [36, 12], [28, 26], [42, 26], [16, 28]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7"/>`).join("")}</g><path d="M8 30q22 22 44 0" fill="#3f8f3a"/></g>
  <g transform="translate(262 124)"><rect width="50" height="22" rx="4" fill="#d9c49a"/>${[8, 20, 32, 44].map((x) => `<ellipse cx="${x - 2}" cy="6" rx="6" ry="7" fill="#fff8ec" stroke="#c9b48a"/>`).join("")}</g>
  <g transform="translate(340 120)"><path d="M0 20h70l-8 100H8z" fill="#c9a66b"/><path d="M14 20q21-30 42 0" fill="none" stroke="#8a5a14" stroke-width="5"/><path d="M8 50h62M10 80h58" stroke="#a88648" stroke-width="2"/><text x="35" y="70" text-anchor="middle" font-size="10" font-weight="900" fill="#5e3c08" font-family="Nunito,sans-serif">JUTE</text></g>
  <g transform="translate(360 52) rotate(5)"><rect width="96" height="62" rx="4" fill="#fff" stroke="#c2452d" stroke-width="2"/><text x="10" y="16" font-size="10" font-weight="900" fill="#c2452d" font-family="Nunito,sans-serif">LIST</text>${["potatoes", "tomatoes", "eggs"].map((t, i) => `<text x="22" y="${30 + i * 12}" font-size="9" fill="#333" font-family="Nunito,sans-serif">${t}</text><path d="M10 ${26 + i * 12}l3 3 6-6" stroke="#2f9e6e" stroke-width="2" fill="none"/>`).join("")}</g>
  <g transform="translate(40 60)"><rect width="110" height="36" rx="6" fill="#fff" stroke="#5e3c08" stroke-width="2"/><text x="55" y="16" text-anchor="middle" font-size="9" font-weight="800" fill="#5e3c08" font-family="Nunito,sans-serif">Total: Tk 535</text><text x="55" y="29" text-anchor="middle" font-size="9" font-weight="800" fill="#2f9e6e" font-family="Nunito,sans-serif">Change: Tk 15</text></g>
</svg>`
  },
  concept: {
    intro: "বাজার করার ইংরেজি — কী লাগবে তা ঠিক করা, পরিমাণ বলা, দাম জিজ্ঞেস করা আর some/any-র সঠিক ব্যবহার।",
    cards: [
      ["📝", "A ও A1: ফর্দ তৈরি", "অতিথি আসবে, তাই মা রান্না করবেন। ইমরান প্রায়ই জিনিস কিনতে ভুলে যায়, তাই মা-ছেলে মিলে ঘরে কী আছে দেখে ফর্দ বানায়। A1-এ টেবিলে ✓/✗ আর পরিমাণ লিখতে হবে।"],
      ["🛒", "B, B1–B2: দোকানে কেনাকাটা", "ইমরান দোকানে ফর্দ দেখে জিনিস কেনে, পাটের ব্যাগ চায়, মোট ৫৩৫ টাকা দিয়ে ৫৫০ দেয় আর ১৫ টাকা ফেরত পায়। B2-এ আইসক্রিম কেনার এলোমেলো সংলাপ সাজাতে হবে।"],
      ["⚖️", "C, C1: পরিমাণের শব্দ ও দোকানের ধরন", "a loaf of bread, a tube of toothpaste, a dozen eggs — পরিমাণ বোঝানোর শব্দ; আর কোন জিনিস মুদি, বেকারি না স্টেশনারি দোকানে পাওয়া যায়।"],
      ["❓", "D ও Language Focus", "ক্লাসে নকল বাজার বানিয়ে দাম জিজ্ঞেস করা। some — হ্যাঁ-বাচক বাক্যে; any — না-বাচক ও প্রশ্নবোধক বাক্যে।"]
    ],
    big: "কেনাকাটার মূল বাক্য: Do you have …? / How much is it? / How much are they? / Can I have …? / Here you are. — আর some হ্যাঁ-বাচক বাক্যে, any না-বাচক ও প্রশ্নে।"
  },
  steps: [
    { k: "A", t: "অতিথি আসছে, ফর্দ বানাও",
      bn: ["আজ রাতে ইমরানদের বাসায় কয়েকজন অতিথি আসবেন, তাই মা রাতের খাবার রাঁধবেন। মা ইমরানকে স্থানীয় বাজারে পাঠাচ্ছেন। ইমরান প্রায়ই দরকারি জিনিস কিনতে ভুলে যায়, তাই মা তার জন্য একটি ফর্দ লিখছেন, আর ইমরান সাহায্য করছে।",
        "দুজনে ঘরে কী আছে মিলিয়ে দেখে: আলু কিছু আছে কিন্তু যথেষ্ট নয় — আধা কেজি আনতে হবে। টমেটো একেবারেই নেই — এক কেজি। শিম, গাজর, শসা আর বেগুন আছে, তবে শিম আধা কেজি আর দুটি ফুলকপি লাগবে। ডিম মাত্র তিনটা — এক ডজন। আরও লাগবে চিনি, দুধ আর এক লিটার তেল; ইমরান মিলিয়ে নেয় এক লিটার দুধ আর এক কেজি চিনি। শেষে মা মজা করে মনে করিয়ে দেন — ফর্দটাই তো ফেলে যাচ্ছ!"],
      keys: [["See if we have enough potatoes.", "দেখো তো যথেষ্ট আলু আছে কি না।"], ["Are there any eggs, dear?", "ডিম আছে কি, সোনা?"], ["You are forgetting your list!", "তুমি তোমার ফর্দটাই ভুলে যাচ্ছ!"]] },
    { k: "B", t: "দোকানে ইমরান",
      bn: ["বিক্রেতা সাহায্য করতে চাইলে ইমরান শিম আছে কি না জানতে চায়, আধা কেজি নেয়। তারপর এক কেজি টমেটো, দুই কেজি আলু, দুটি ফুলকপি, এক ডজন ডিম আর কিছু লবণ চায়। বিক্রেতা তেল লাগবে কি না জিজ্ঞেস করলে ইমরান এক লিটার তেল নেয়। ফর্দ দেখে মনে পড়ে চিনি আর দুধ — এক লিটার দুধ আর এক কেজি চিনি।",
        "ইমরান অনুরোধ করে জিনিসগুলো কাগজ বা পাটের ব্যাগে দিতে; বিক্রেতা জানান তাঁরা প্লাস্টিক ব্যাগ ব্যবহার করেন না। মোট দাম ৫৩৫ টাকা; ইমরান ৫৫০ টাকা দেয়, বিক্রেতা ১৫ টাকা ফেরত দিয়ে শুভকামনা জানান।"],
      keys: [["How much would you like?", "কতটুকু নেবেন?"], ["Please put them in a paper or jute bag.", "দয়া করে কাগজ বা পাটের ব্যাগে দিন।"], ["The total comes to taka five hundred and thirty-five.", "মোট দাম পাঁচশো পঁয়ত্রিশ টাকা।"], ["Here is the change, fifteen taka.", "এই নিন ফেরত, পনেরো টাকা।"]],
      note: "লক্ষ করো, ফর্দে আলু ছিল আধা কেজি, কিন্তু দোকানে ইমরান দুই কেজি নিয়েছে আর লবণও কিনেছে — A1 টেবিলের উত্তর A অংশের সংলাপ থেকে দিতে হবে।" },
    { k: "B1–B2", t: "আলোচনা ও আইসক্রিমের সংলাপ",
      bn: ["B1-এ জোড়ায় আলোচনা: ইমরান কয়টি জিনিস কিনল, বাজারে কী কী সবজি ছিল, কেন সে কাগজের ব্যাগ চাইল, আর ‘change’ শব্দের মানে কী। B2-এ ছবিতে একটি মেয়ে আইসক্রিম কিনছে; আটটি এলোমেলো কথার বুদবুদ ঠিক ক্রমে সাজাতে হবে।"] },
    { k: "C–C1", t: "পরিমাণের শব্দ আর দোকান",
      bn: ["C-এ কলাম A-র পরিমাণসূচক শব্দ (a loaf of, a packet of, a tube of, half a kilo of, a dozen, a box of, a can of) কলাম B-র জিনিসের সাথে মিলিয়ে কাল্পনিক ফর্দ বানাতে হবে; একটি শব্দ একাধিক জিনিসে বসতে পারে। C1-এ জিনিসগুলো মুদি দোকান (grocer's), রুটি-কেকের দোকান (baker's) আর খাতা-কলমের দোকান (stationer's) — তিন ভাগে সাজাতে হবে।"] },
    { k: "D", t: "ক্লাসে মিনি বাজার",
      bn: ["দলে ভাগ হয়ে ক্লাসে নকল দোকান বানাতে হবে — কেউ বিক্রেতা, কেউ ক্রেতা। মডেল সংলাপের মতো করে জিজ্ঞেস করতে হবে জিনিস আছে কি না, দাম কত, কয়টা নেবে, আর মোট কত হলো। বইয়ের ছবিতে কয়েকটি জিনিসের দাম দেওয়া: পেনসিল বক্স ১৮০, বিস্কুট ৩৫/প্যাকেট, ডিম ১৩০/ডজন, টুথপেস্ট ৪০/টিউব, পেনসিল সেট ৯০, ক্যালকুলেটর ২৫০, পাউরুটি ৩৫, পেঁয়াজ ৪০/কেজি, কেক ৪০০/কেজি টাকা।"],
      keys: [["How much are they? — Taka twenty-five a packet.", "এগুলোর দাম কত? — প্রতি প্যাকেট পঁচিশ টাকা।"], ["That's taka fifty altogether.", "সব মিলিয়ে পঞ্চাশ টাকা।"]] },
    { k: "Language Focus", t: "some আর any",
      bn: ["some বসে হ্যাঁ-বাচক বাক্যে: I need some milk। any বসে না-বাচক বাক্যে: I don't see any student there — আর প্রশ্নে: Is there any water in the jug? তবে কিছু দিতে বা চাইতে প্রস্তাব-অনুরোধে প্রশ্ন হলেও some বসে: Would you like some tea?"] }
  ],
  make: [
    { w: "need", bn: "প্রয়োজন হওয়া", pat: "Subject + need(s) + noun / to + verb",
      ex: [["We need some rice.", "আমাদের কিছু চাল দরকার।"], ["What do I need to buy?", "আমাকে কী কী কিনতে হবে?"]],
      task: "আজ তোমার কী কী দরকার, লেখো।", model: "I need two pencils and an eraser for my exam." },
    { w: "enough", bn: "যথেষ্ট", pat: "enough + noun / adjective + enough",
      ex: [["We have enough potatoes.", "আমাদের যথেষ্ট আলু আছে।"], ["The room is big enough for ten people.", "ঘরটা দশজনের জন্য যথেষ্ট বড়।"]],
      task: "enough দিয়ে একটি বাক্য লেখো।", model: "There is not enough milk for everyone." },
    { w: "a dozen", bn: "এক ডজন (১২টি)", pat: "a dozen + plural noun",
      ex: [["Mother bought a dozen bananas.", "মা এক ডজন কলা কিনলেন।"], ["Two dozen eggs cost 260 taka.", "দুই ডজন ডিমের দাম ২৬০ টাকা।"]],
      task: "a dozen দিয়ে বাক্য লেখো।", model: "I need a dozen pens for my class." },
    { w: "a loaf of", bn: "একটি গোটা পাউরুটি", pat: "a loaf of bread (বহুবচন: loaves)",
      ex: [["Please get a loaf of bread from the baker's.", "বেকারি থেকে একটা পাউরুটি এনো।"]],
      task: "a loaf of দিয়ে বাক্য লেখো।", model: "We bought two loaves of bread for breakfast." },
    { w: "How much …?", bn: "কত দাম? / কতটুকু?", pat: "How much is/are …? / How much + uncountable noun?",
      ex: [["How much is this pen?", "এই কলমটার দাম কত?"], ["How much milk do you want?", "কতটুকু দুধ চান?"]],
      task: "দোকানে দাম জিজ্ঞেস করো।", model: "How much are these mangoes, please?" },
    { w: "change", bn: "ফেরত টাকা; বদলানো", pat: "Here is your change. / change + something",
      ex: [["The shopkeeper gave me ten taka change.", "দোকানদার আমাকে দশ টাকা ফেরত দিলেন।"], ["Please change your wet clothes.", "ভেজা কাপড় বদলে নাও।"]],
      task: "ফেরত টাকা অর্থে change দিয়ে বাক্য লেখো।", model: "I paid one hundred taka and got thirty taka change." },
    { w: "altogether", bn: "সব মিলিয়ে", pat: "That's + amount + altogether",
      ex: [["That's taka ninety altogether.", "সব মিলিয়ে নব্বই টাকা।"]],
      task: "altogether দিয়ে বাক্য লেখো।", model: "Two notebooks and a pen cost sixty taka altogether." },
    { w: "available", bn: "পাওয়া যায় এমন", pat: "be available (in/at …)",
      ex: [["Fresh fish is available in this market.", "এই বাজারে তাজা মাছ পাওয়া যায়।"]],
      task: "available দিয়ে একটি বাক্য লেখো।", model: "Mangoes are available only in summer." }
  ],
  grammar: [
    { t: "some ও any",
      use: "অনির্দিষ্ট পরিমাণ বোঝাতে — countable বহুবচন (some eggs) ও uncountable (some milk) দুইয়ের সাথেই।",
      pts: ["হ্যাঁ-বাচক → some: There are some beans.", "না-বাচক → any: There aren't any tomatoes.", "প্রশ্ন → any: Are there any eggs?", "প্রস্তাব ও অনুরোধ → some: Would you like some tea? / Could I have some sugar?"],
      ex: [["I have some photographs.", "আমার কাছে কিছু ছবি আছে।"], ["I don't have any money.", "আমার কাছে কোনো টাকা নেই।"], ["Do you have any beans?", "আপনার কাছে শিম আছে?"]],
      err: [["I don't have some money.", "I don't have any money.", "না-বাচকে any।"], ["Are there some eggs?", "Are there any eggs?", "সাধারণ প্রশ্নে any।"]],
      drill: [["There is ___ water in the bottle.", "some"], ["We haven't got ___ sugar.", "any"], ["Can I have ___ biscuits, please?", "some (অনুরোধ)"]] },
    { t: "Countable ও Uncountable noun",
      use: "যা গোনা যায় (egg, potato) আর যা গোনা যায় না (milk, sugar, oil, rice) — প্রশ্ন ও পরিমাণ বলার ধরন আলাদা।",
      form: "How many + countable plural? (How many eggs?)\nHow much + uncountable? (How much milk?)",
      pts: ["uncountable-এর পরিমাণ: a litre of oil, a kilo of sugar, a cup of tea", "countable-এর পরিমাণ: a dozen eggs, two cauliflowers"],
      err: [["How many milk do you want?", "How much milk do you want?", "milk uncountable।"], ["two sugars", "two kilos of sugar", "uncountable-এ সংখ্যা সরাসরি নয়।"]],
      drill: [["How ___ potatoes do you need?", "many"], ["How ___ oil is in the bottle?", "much"]] }
  ],
  solve: [
    { k: "A1", q: "ইমরান কী কিনবে (✓) আর কী কিনবে না (✗), পরিমাণসহ — A অংশের সংলাপ অনুযায়ী", ol: true,
      a: ["Potatoes ✓ — ½ kg", "Tomatoes ✓ — 1 kg", "Onions ✗", "Cauliflower ✓ — 2 (two)", "Beans ✓ — ½ kg", "Eggplants ✗", "Eggs ✓ — 1 dozen", "Oil ✓ — 1 litre", "Salt ✗", "Sugar ✓ — 1 kg", "Milk ✓ — 1 litre", "Carrots ✗", "Cucumber ✗"],
      note: "গাজর, শসা আর বেগুন ঘরে আছে, তাই কিনবে না। পেঁয়াজ আর লবণের কথা A-র সংলাপে নেই। (B অংশে দোকানে গিয়ে সে লবণ ও দুই কেজি আলু কিনেছে — সেটা আলাদা।)" },
    { k: "B1", q: "জোড়ায় আলোচনার প্রশ্নের উত্তর", ol: true,
      a: ["a. Imran bought nine items: beans, tomatoes, potatoes, cauliflowers, eggs, salt, oil, milk and sugar.", "b. Beans, tomatoes, potatoes and cauliflowers were available in the market.", "c. Imran asked for a paper bag because plastic bags are harmful to the environment. They do not rot, they block drains and cause waterlogging, and they pollute soil and rivers. Besides, polythene shopping bags are banned in Bangladesh.", "d. Here ‘change’ means the money that is given back when you pay more than the price. Imran paid 550 taka for 535 taka, so he got 15 taka change."] },
    { k: "B2", q: "আইসক্রিম কেনার সংলাপ ঠিক ক্রমে সাজাও", ol: true,
      a: ["Girl: Excuse me!", "Seller: Yes, how can I help you?", "Girl: I want to buy an ice-cream.", "Seller: Sure! There you go.", "Girl: How much is it?", "Seller: 20 taka.", "Girl: Here you are.", "Seller: Thank you!"] },
    { k: "C", q: "পরিমাণের শব্দের সাথে জিনিস মেলাও (কাল্পনিক ফর্দ)", ol: true,
      a: ["a loaf of → bread, cake", "a packet of → facial tissue, chocolates, pencils, poster paper", "a tube of → toothpaste, paint", "half a kilo of → cake, honey", "a dozen → eggs, pencils, notebooks", "a box of → chocolates, pencils, facial tissue", "a can of → coke"],
      note: "বই নিজেই বলেছে একটি শব্দ একাধিক জিনিসের সাথে বসতে পারে। honey সাধারণত a jar of honey বলা হয়।" },
    { k: "C1", q: "জিনিসগুলো দোকান অনুযায়ী সাজাও", ol: true,
      a: ["Grocer's: a dozen eggs, half a kilo of honey, a can of coke, a box of facial tissue, a tube of toothpaste, a box of chocolates", "Baker's: a loaf of bread, half a kilo of cake", "Stationer's: a tube of paint, a packet of poster paper, a dozen notebooks, a box of pencils"] },
    { k: "D", q: "ছবির জিনিস কেনার সংলাপ (নমুনা)",
      a: ["A: Have you got any biscuits?", "B: Yes, I have.", "A: How much are they?", "B: Taka thirty-five a packet.", "A: Can I have two packets and a tube of toothpaste, please?", "B: Here you are. That's taka one hundred and ten altogether.", "A: Thank you."],
      note: "হিসাব: ২ × ৩৫ = ৭০ + টুথপেস্ট ৪০ = ১১০ টাকা।" },
    { k: "Language Focus", q: "some বা any বসাও", ol: true,
      a: ["Are there any flowers in the garden?", "Yes, there are some roses and some lilies.", "What about jasmine? Are there any jasmines?", "No, there aren't any jasmines.", "Do you have any idea why I'm asking you all these?"] }
  ],
  more: [
    { k: "১", q: "some / any বসাও:", ol: true, items: ["I'd like ___ tea, please.", "There isn't ___ salt in the curry.", "Have you got ___ brothers?", "She bought ___ apples from the market.", "We don't need ___ more chairs."],
      a: ["some", "any", "any", "some", "any"] },
    { k: "২", q: "How much / How many:", ol: true, items: ["___ eggs are there in a dozen?", "___ sugar do you need?", "___ is this shirt?", "___ students are in your class?"],
      a: ["How many", "How much", "How much", "How many"] },
    { k: "৩", q: "হিসাব করে উত্তর দাও (বইয়ের দাম অনুযায়ী):", ol: true,
      items: ["Two packets of biscuits = ?", "Half a dozen eggs = ?", "One pencil box and one calculator = ?", "You give Tk 100 for two loaves of bread. Change = ?"],
      a: ["Tk 70", "Tk 65", "Tk 430", "Tk 30"] },
    { k: "৪", q: "স্টেশনারি দোকানে খাতা-কলম কেনার ৬–৮ লাইনের সংলাপ লেখো (নমুনা)",
      a: ["Shopkeeper: Good afternoon. Can I help you?", "Me: Yes, please. Do you have any geometry boxes?", "Shopkeeper: Yes, we do. This one is 120 taka.", "Me: OK. I'll also need two notebooks.", "Shopkeeper: Here you are. They are 40 taka each.", "Me: How much is it altogether?", "Shopkeeper: That's 200 taka altogether.", "Me: Here is 200 taka. Thank you."] }
  ],
  tale: {
    title: "Rafi's Forgotten List", bnTitle: "রাফির ভুলে যাওয়া ফর্দ",
    en: ["On Friday morning, Rafi's mother gave him a list and three hundred taka. \"Uncle and Auntie are coming for lunch,\" she said. \"Don't forget anything.\" Rafi put the list in his pocket and ran to Hatirpul Bazar.",
      "At the bazar, the noise was everywhere. A fish seller was shouting, and a boy was selling green chillies. Rafi wanted to check his list, but his pocket was empty! The list had fallen somewhere on the way.",
      "Rafi did not panic. He closed his eyes and tried to remember. \"There weren't any onions at home. We had some rice, but not enough. And Ma said something about eggs.\" He bought one kilo of onions, two kilos of rice and a dozen eggs.",
      "\"Do you have any coriander leaves?\" he asked an old seller. \"Yes, son. Ten taka a bunch.\" He took one bunch. The total came to two hundred and seventy taka, and he got thirty taka change.",
      "At home, Mother checked the bag and smiled. \"Everything is here — even the coriander I forgot to write!\" Rafi laughed. \"I lost the list, Ma, but I didn't lose my memory.\""],
    bn: ["শুক্রবার সকালে রাফির মা তাকে একটা ফর্দ আর তিনশো টাকা দিলেন। \"চাচা-চাচি দুপুরে খেতে আসছেন,\" তিনি বললেন। \"কিছু ভুলো না।\" রাফি ফর্দটা পকেটে রেখে দৌড়ে হাতিরপুল বাজারে গেল।",
      "বাজারে চারদিকে হইচই। এক মাছওয়ালা চেঁচাচ্ছিল, এক ছেলে কাঁচা মরিচ বেচছিল। রাফি ফর্দ দেখতে চাইল, কিন্তু পকেট খালি! পথে কোথাও ফর্দটা পড়ে গেছে।",
      "রাফি ঘাবড়াল না। চোখ বুজে মনে করার চেষ্টা করল। \"বাসায় কোনো পেঁয়াজ ছিল না। কিছু চাল ছিল, কিন্তু যথেষ্ট না। আর মা ডিমের কথা কী যেন বলছিলেন।\" সে এক কেজি পেঁয়াজ, দুই কেজি চাল আর এক ডজন ডিম কিনল।",
      "\"আপনার কাছে ধনেপাতা আছে?\" সে এক বৃদ্ধ বিক্রেতাকে জিজ্ঞেস করল। \"আছে বাবা, দশ টাকা আঁটি।\" সে এক আঁটি নিল। মোট হলো দুশো সত্তর টাকা, ফেরত পেল ত্রিশ টাকা।",
      "বাসায় মা ব্যাগ দেখে হাসলেন। \"সবই আছে — এমনকি যে ধনেপাতা লিখতে ভুলে গিয়েছিলাম, সেটাও!\" রাফি হেসে বলল, \"ফর্দ হারিয়েছি মা, কিন্তু স্মৃতি হারাইনি।\""],
    words: [["panic", "ঘাবড়ে যাওয়া"], ["coriander leaves", "ধনেপাতা"], ["a bunch", "এক আঁটি / গোছা"], ["memory", "স্মৃতি"]],
    qs: [["Why did Rafi's mother send him to the bazar?", "Because his uncle and aunt were coming for lunch."], ["What happened to the list?", "It fell out of his pocket somewhere on the way."], ["What did Rafi buy?", "He bought one kilo of onions, two kilos of rice, a dozen eggs and a bunch of coriander leaves."], ["How much change did he get?", "He got thirty taka change (300 − 270 = 30)."], ["গল্প থেকে some আর any-এর দুটি বাক্য খুঁজে বের করো।", "“There weren't any onions at home.” আর “We had some rice, but not enough.”"]],
    link: "ইমরান ফর্দ প্রায় ভুলে যাচ্ছিল, রাফি সত্যিই হারিয়েছে — কিন্তু দুজনেই শেষে দাম মিলিয়ে ঠিকঠাক ফেরত পেয়েছে।"
  },
  exam: {
    intro: EXAM_INTRO,
    parts: [
      { h: "Part A: Reading (Seen) — পাঠ্যবইয়ের Lesson 8", items: [
        { no: 1, t: "Choose the correct answer from the alternatives.", m: "1 × 7 = 7", note: "পাঠ্যবইয়ের পৃষ্ঠা ২১–২৩-এর সংলাপ পড়ে উত্তর দাও।",
          qs: ["Imran's mother will cook dinner because — (a) it is Eid (b) some guests will come (c) Imran is ill (d) father is away", "Imran often — (a) forgets to buy necessary items (b) loses money (c) goes late (d) buys too much", "How many eggs are there at home? (a) one (b) two (c) three (d) twelve", "Imran wants the items in a — (a) plastic bag (b) paper or jute bag (c) box (d) basket", "The total price is — (a) Tk 515 (b) Tk 535 (c) Tk 550 (d) Tk 555", "Imran pays — (a) Tk 500 (b) Tk 535 (c) Tk 550 (d) Tk 600", "The word ‘change’ here means — (a) to alter (b) new clothes (c) money given back (d) coins only"],
          ans: ["(b) some guests will come", "(a) forgets to buy necessary items", "(c) three", "(b) paper or jute bag", "(b) Tk 535", "(c) Tk 550", "(c) money given back"] },
        { no: 2, t: "Answer the following questions.", m: "2 × 5 = 10",
          qs: ["Why does Imran's mother make a shopping list for him?", "Which vegetables are there at home?", "Why does the shop not use plastic bags?", "How much milk and sugar does Imran buy?", "How much change does Imran get? Why?"],
          ans: ["Because Imran often forgets to buy the necessary items.", "There are some potatoes, beans, carrots, cucumber and eggplants at home.", "Because plastic bags harm the environment; they block drains and pollute soil and water.", "He buys one litre of milk and one kilo of sugar.", "He gets fifteen taka change because the total was 535 taka and he paid 550 taka."] },
        { no: 3, t: "Fill in the gaps with the words from the box. (There are more words than needed.)", m: "1 × 5 = 5", box: "list, dozen, change, guests, jute, plastic, total",
          text: "Some (a) ___ are coming to Imran's house. His mother makes a shopping (b) ___ for him. He buys a (c) ___ eggs and other things. The shopkeeper puts everything in a (d) ___ bag. Imran pays 550 taka and gets 15 taka (e) ___.",
          ans: ["guests", "list", "dozen", "jute", "change"] }
      ] },
      { h: "Part A: Reading (Unseen) — নিচের অনুচ্ছেদ পড়ে ৪ থেকে ৮ নম্বর প্রশ্নের উত্তর দাও", items: [
        { no: 4, t: "Read the text and fill in the table.", m: "1 × 5 = 5",
          text: "Mrs. Nasrin runs a small grocery shop near Rupnagar Bazar. She opens the shop at 7 o'clock every morning and closes it at 10 at night. She sells rice, lentils, oil, sugar, eggs and biscuits. Her son Sakib helps her after school. Last month she stopped using polythene bags and started giving paper bags made by village women. Her customers liked the change, and now she sells more than before.",
          qs: ["Owner of the shop → (a) ___", "Opening time → (b) ___", "Who helps her → (c) ___", "New type of bag → (d) ___", "Result of the change → (e) ___"],
          ans: ["(a) Mrs. Nasrin", "(b) 7 o'clock in the morning", "(c) her son Sakib", "(d) paper bags made by village women", "(e) she sells more than before"] },
        { no: 5, t: "Write True or False. If false, give the correct answer.", m: "1 × 5 = 5",
          qs: ["The shop is near Rupnagar Bazar.", "The shop stays open till midnight.", "Sakib helps his mother before school.", "Mrs. Nasrin still uses polythene bags.", "The customers did not like the paper bags."],
          ans: ["True.", "False. It closes at 10 at night.", "False. He helps her after school.", "False. She stopped using polythene bags last month.", "False. The customers liked the change."] },
        { no: 6, t: "Match the parts of sentences in column A with column B.", m: "1 × 4 = 4",
          qs: ["Mrs. Nasrin runs | (a) made by village women.", "She sells | (b) a small grocery shop.", "The paper bags are | (c) more than before.", "Now she sells | (d) rice, lentils, oil and eggs."],
          ans: ["Mrs. Nasrin runs a small grocery shop.", "She sells rice, lentils, oil and eggs.", "The paper bags are made by village women.", "Now she sells more than before."] },
        { no: 7, t: "Write a summary of the text in your own words (about 40 words).", m: "5",
          ans: ["Mrs. Nasrin runs a grocery shop near Rupnagar Bazar from 7 a.m. to 10 p.m., and her son helps her after school. Last month she replaced polythene bags with paper bags made by village women. Customers liked it, and her sales have increased."] },
        { no: 8, t: "Rearrange the sentences to make a meaningful dialogue.", m: "1 × 6 = 6",
          qs: ["(a) That's eighty taka altogether.", "(b) Do you have any lentils?", "(c) Yes, we do. How much would you like?", "(d) Here you are. Thank you.", "(e) Excuse me.", "(f) One kilo, please."],
          ans: ["(e) → (b) → (c) → (f) → (a) → (d)"],
          tip: "শুরু Excuse me দিয়ে, তারপর জিনিস আছে কি না, পরিমাণ, দাম, শেষে টাকা দেওয়া।" }
      ] },
      { h: "Part B: Writing", items: [
        { no: 9, t: "Write a dialogue between you and a shopkeeper about buying some groceries.", m: "10",
          ans: ["Shopkeeper: Good morning. What can I do for you?", "Me: Good morning. Do you have any fresh eggs?", "Shopkeeper: Yes, we do. They are 130 taka a dozen.", "Me: I'll take one dozen. I also need one kilo of sugar and a litre of soybean oil.", "Shopkeeper: Sure. Anything else?", "Me: Do you have any brown bread?", "Shopkeeper: Sorry, we don't have any today.", "Me: No problem. How much is it altogether?", "Shopkeeper: That's 450 taka altogether.", "Me: Here is 500 taka.", "Shopkeeper: Thank you. Here is your change, 50 taka.", "Me: Thanks. Please put them in a jute bag."] },
        { no: 10, t: "Write a paragraph on ‘A Visit to a Kitchen Market’ answering: When did you go? With whom? What did you see? What did you buy? How did you feel?", m: "10",
          ans: ["Last Friday I went to our local kitchen market with my father. It was crowded and noisy. Sellers were shouting to attract customers. There were heaps of fresh vegetables like tomatoes, beans, cauliflowers and potatoes. In the fish corner, I saw big hilsa and rui fish. We bought two kilos of potatoes, a kilo of tomatoes, a dozen eggs and a medium-sized rui. My father bargained with the sellers, and I helped him check the list and count the change. We carried everything in a jute bag. I felt tired, but I learnt how to buy things wisely."] },
        { no: 11, t: "Write an e-mail to your friend telling him/her about your first time shopping alone.", m: "10",
          ans: ["To: tisha.rahman@example.com\nSubject: My first shopping trip alone!\n\nDear Tisha,\nHope you are well. Guess what? Yesterday I went shopping alone for the first time! Ma gave me a list and 300 taka. I bought rice, lentils, onions and a dozen eggs from Karim Uncle's shop near our house. I checked the prices and counted the change carefully. I even asked him to put the things in a paper bag. When I came back, Ma said I did a great job. I felt really grown up.\nWrite to me about your holidays.\nLove,\nMitu"] }
      ] },
      { h: "দ্বিতীয় পত্র (Grammar)", items: [
        { no: 12, t: "Fill in the gaps with some or any.", m: "1 × 5 = 5",
          text: "There are (a) ___ apples in the basket, but there aren't (b) ___ oranges. Do you want (c) ___ juice? Sorry, there isn't (d) ___ milk. Could you buy (e) ___ bread on your way home?",
          ans: ["some", "any", "some (প্রস্তাব)", "any", "some (অনুরোধ)"] },
        { no: 13, t: "Make questions with How much or How many.", m: "1 × 3 = 3",
          qs: ["I need three kilos of rice.", "There are twelve eggs in the box.", "The pen costs twenty taka."],
          ans: ["How much rice do you need?", "How many eggs are there in the box?", "How much does the pen cost?"] }
      ] }
    ]
  }
});

/* ═══════════════ Lesson 9: Health is Wealth ═══════════════ */
if (U[9]) Object.assign(U[9], {
  theme: {
    name: "সুস্থ থাকার চাবি",
    line: "ভোরের দৌড়, পরিষ্কার হাত, সুষম খাবারের থালা আর প্রাথমিক চিকিৎসার বাক্স — স্বাস্থ্যই সম্পদ, আর সেই সম্পদ রাখার নিয়মই হাইজিন।",
    pal: { ink: "#0f6f7a", "ink-2": "#094a52", accent: "#ef5b5b", "accent-soft": "#fde3e3", wash: "#e6f5f6", stamp: "#ef5b5b" },
    svg: `<svg viewBox="0 0 480 260" role="img" aria-label="সবুজ মাঠে ভোরের আলোয় একজন দৌড়াচ্ছে; মাঝে একটি থালায় ভাত, সবজি, মাছ ও ফল — Balanced diet; ডানে লাল ক্রস আঁকা প্রাথমিক চিকিৎসার বাক্স; ওপরে সাবানের ফেনায় ধোয়া দুটি হাত আর Health is Wealth লেখা ব্যানার">
  <rect width="480" height="260" fill="#e9f7f7"/><circle cx="70" cy="60" r="30" fill="#ffd56b"/>
  <path d="M0 190q120-30 240 0t240 0v70H0z" fill="#9fd38a"/>
  <g transform="translate(150 12)"><rect width="180" height="30" rx="8" fill="#0f6f7a"/><text x="90" y="20" text-anchor="middle" font-size="14" font-weight="900" fill="#fff" font-family="Nunito,sans-serif">Health is Wealth</text></g>
  <g transform="translate(70 150)"><circle cx="0" cy="-26" r="10" fill="#c08457"/><path d="M0-16l-4 26M-2-8l-16 8M-2-8l16-12M-4 10l-14 22M-4 10l16 16" stroke="#ef5b5b" stroke-width="6" stroke-linecap="round"/></g>
  <g transform="translate(240 160)"><ellipse rx="70" ry="24" fill="#fff" stroke="#0f6f7a" stroke-width="3"/><path d="M-60 0a60 18 0 0 0 120 0z" fill="#f6f1df"/><circle cx="-30" cy="-4" r="14" fill="#f5f0d8"/><path d="M-6-10h28l-6 14H0z" fill="#e2a04a"/><g fill="#3f8f3a"><circle cx="34" cy="-2" r="7"/><circle cx="44" cy="4" r="6"/></g><circle cx="16" cy="10" r="6" fill="#ef5b5b"/><text y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#094a52" font-family="Nunito,sans-serif">Balanced diet</text></g>
  <g transform="translate(370 120)"><rect width="80" height="58" rx="8" fill="#fff" stroke="#ef5b5b" stroke-width="3"/><rect x="28" y="-10" width="24" height="10" rx="3" fill="#ef5b5b"/><path d="M40 14v30M25 29h30" stroke="#ef5b5b" stroke-width="10"/></g>
  <g transform="translate(380 60)"><path d="M0 30q-6-20 4-26q6 0 6 10V0q0-6 6-6t6 6v14q0-6 6-6t6 6v18q0 16-16 18H10Q0 48 0 30z" fill="#f1c9a5"/>${[[-6, 0], [10, -14], [36, -8], [48, 10]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#fff" stroke="#9fd8e0" stroke-width="2"/>`).join("")}</g>
</svg>`
  },
  concept: {
    intro: "সাধারণ অসুখের নাম, অসুখে কী করা উচিত সে পরামর্শ দেওয়া (should, it's a good idea to …), আর সুস্থ থাকার নিয়ম — হাইজিন।",
    cards: [
      ["🤒", "A–A1: অসুখের নাম", "জ্বর, মাথাব্যথা, কাশি, সর্দি, পিঠব্যথা, দাঁতব্যথা, পেটব্যথা, কেটে-ছড়ে যাওয়া — ছবির সাথে মেলানো আর নিজের অসুখের অভিজ্ঞতা বলা।"],
      ["💊", "B–D: পরামর্শ দেওয়া", "কোন অসুখে কী করতে হয়, তা should / It's a good idea to … / Sometimes it helps to … দিয়ে বলা; আর পোকার কামড়, পেটব্যথা, পোড়া, ক্ষতের প্রতিকার নিয়ে সংলাপ।"],
      ["🧼", "E: স্বাস্থ্যই সম্পদ", "সুস্থ থাকা মানে শরীর ও মন দুটোই ভালো থাকা। হাইজিন মানে সুস্থ থাকার নিয়ম ও অভ্যাস — সুষম খাদ্য, ব্যক্তিগত পরিচ্ছন্নতা, পরিষ্কার ঘর, বিশুদ্ধ খাবার-পানি, ব্যায়াম আর ঘুম।"],
      ["🏓", "F: সাইমনের ব্যায়াম", "সোহান আর সাইমনের ব্যায়াম নিয়ে সংলাপ; সাইমনের দৈনিক রুটিন পড়ে নিজের ব্যায়ামের কথা লেখা, আর সুস্বাস্থ্যের নিয়ম নিয়ে অনুচ্ছেদ।"]
    ],
    big: "পরামর্শ দেওয়ার ভাষা: You should …, You shouldn't …, It's a good idea to …, If it continues, you should see a doctor। আর হাইজিন মেনে চললে অনেক অসুখই এড়ানো যায় — Prevention is better than cure।"
  },
  steps: [
    { k: "A–A1", t: "ছবি দেখে অসুখ চেনো",
      bn: ["বইয়ের আটটি ছবিতে আটটি স্বাস্থ্য-সমস্যা: কেউ দুই হাতে মাথা চেপে ধরেছে, কেউ টিস্যুতে হাঁচি দিচ্ছে, কেউ মুঠো মুখে নিয়ে কাশছে, কারও মুখে থার্মোমিটার আর কপালে হাত, কেউ পিঠে হাত দিয়ে আছে, কেউ গালে হাত দিয়ে আছে, কেউ পেট চেপে ধরেছে, আর এক শিশু পড়ে গিয়ে হাঁটু ছড়ে ফেলেছে। বাক্সে নয়টি নাম — একটি বাড়তি থাকবে।",
        "A1-এ জোড়ায় কথা বলতে হবে: সম্প্রতি কোনো অসুখ হয়েছিল কি না, এ বছর কতবার অসুস্থ হয়েছ, আর মাথাব্যথা, সর্দি বা দাঁতব্যথা হলে কী করো।"] },
    { k: "B–C", t: "কোন অসুখে কোন পরামর্শ",
      bn: ["B অংশে সাতটি সমস্যা (কাশি, পিঠব্যথা, জ্বর, দাঁতব্যথা, মাথাব্যথা, পোড়া, ফ্লু) আর দশটি পরামর্শ — প্রতিটি সমস্যার জন্য একাধিক উপযুক্ত পরামর্শ বাছতে হবে। C-তে দলে মডেলের মতো করে আলোচনা: কেউ জিজ্ঞেস করবে কাশিতে কী করা উচিত, অন্যরা একের পর এক পরামর্শ দেবে — গরম পানিতে গড়গড়া, ভিটামিন সি, বেশি দিন থাকলে ডাক্তার দেখানো, ঠান্ডা পানীয় এড়ানো।"],
      keys: [["What should you do for a cough?", "কাশি হলে কী করা উচিত?"], ["It's a good idea to take some vitamin C.", "কিছু ভিটামিন সি খাওয়া ভালো।"], ["If it continues for long, you should see a doctor.", "বেশি দিন চললে ডাক্তার দেখানো উচিত।"]],
      note: "বইয়ে ‘gurgle’ লেখা; গড়গড়া করা অর্থে শুদ্ধ শব্দ ‘gargle’। gurgle মানে কলকল শব্দ করা।" },
    { k: "D", t: "সমস্যা আর প্রতিকারের সংলাপ",
      bn: ["চারটি সমস্যা ও প্রতিকার: পোকার কামড়ে অ্যান্টিসেপটিক, পেটব্যথায় অ্যান্টাসিড, পোড়ায় বার্নল মলম, আর কেটে-ছড়ে গেলে অ্যান্টিসেপটিক। মডেল সংলাপে একজন জিজ্ঞেস করে কখনো পোকা কামড়েছে কি না; অন্যজন বলে গত রাতেই কামড়েছিল, আর সে অ্যান্টিসেপটিক লাগিয়েছিল। বাকি তিনটি নিয়ে একই ধাঁচে সংলাপ বানাতে হবে।"],
      keys: [["Have you ever had an insect bite?", "তোমাকে কখনো পোকা কামড়েছে?"], ["I put some antiseptic on it.", "আমি এতে কিছু অ্যান্টিসেপটিক লাগিয়েছিলাম।"]] },
    { k: "E (১ম অংশ)", t: "স্বাস্থ্যই সম্পদ",
      bn: ["একটি প্রবাদ আছে — স্বাস্থ্যই সম্পদ। সুস্থ থাকা মানে রোগ আর দুশ্চিন্তা থেকে মুক্ত থাকা; শরীরের সব অঙ্গ ঠিকভাবে কাজ করা, আর শরীর ও মন দুটোতেই ভালো বোধ করা। সুস্থ মানুষ কর্মঠ, হাসিখুশি ও সুখী থাকে, আর সমাজে অন্যদেরও সাহায্য করতে পারে।",
        "সুস্থ থাকতে আমাদের হাইজিনের ব্যাপারে সচেতন হতে হবে। সুস্বাস্থ্য রক্ষার নিয়ম ও চর্চাকে হাইজিন বলে। সঠিক খাদ্য ও পুষ্টি, শরীরচর্চা, বিশ্রাম ও ঘুম, পরিচ্ছন্নতা আর প্রয়োজনমতো চিকিৎসা — এগুলো সুস্বাস্থ্যের জন্য অপরিহার্য।"],
      keys: [["Health is wealth.", "স্বাস্থ্যই সম্পদ।"], ["The rules and practices of keeping good health are called hygiene.", "সুস্বাস্থ্য রক্ষার নিয়ম ও চর্চাকে হাইজিন বলে।"]] },
    { k: "E (২য় অংশ)", t: "ব্যক্তিগত স্বাস্থ্যের ছয় নিয়ম",
      bn: ["১. সুষম খাদ্য: খাবারে শর্করা, চর্বি, আমিষ, ভিটামিন, খনিজ লবণ আর পানি সঠিক অনুপাতে থাকবে। ২. ব্যক্তিগত পরিচ্ছন্নতা: খাওয়ার আগে হাত ধোয়া, নিয়মিত গোসল ও পরিষ্কার জামা, দিনে দুবার দাঁত মাজা, নখ বড় না রাখা, ঘুমানোর আগে হাত-পা ধোয়া। ৩. ঘর ও পরিবেশ পরিষ্কার রাখা। ৪. টাটকা, পরিষ্কার ও ভালোভাবে রান্না করা খাবার আর বিশুদ্ধ পানি খাওয়া। ৫. খেলাধুলা ও নিয়মিত ব্যায়াম। ৬. পর্যাপ্ত ঘুম ও বিশ্রাম।"],
      keys: [["balanced diet", "সুষম খাদ্য"], ["personal hygiene", "ব্যক্তিগত পরিচ্ছন্নতা"], ["Brush your teeth twice regularly.", "নিয়মিত দিনে দুবার দাঁত মাজো।"]] },
    { k: "F", t: "সাইমনের ফিটনেস",
      bn: ["F1-এ সোহান সাইমনকে বলে, তাকে খুব ফিট দেখাচ্ছে — সে কি নিয়মিত ব্যায়াম করে? সাইমন জানায় সে ফিটনেস নিয়ে বেশ সচেতন: প্রতিদিন সকালে জগিং করে, বিকেলে টেবিল টেনিস খেলে। সোহানও টেবিল টেনিস পছন্দ করে; সাইমন তাকে খেলতে ডাকে। সোহান জানতে চায় সাইমন কেমন খেলে, আর বলে সে নিজে খুব ভালো নয় — সাইমন আশ্বাস দেয়, সে জোরে খেলবে না।",
        "F2-তে সাইমনের রুটিন: সে ব্যায়াম ভালোবাসে, প্রায় প্রতিদিন ভোরে আধা ঘণ্টা জগিং করে, প্রায় নিয়মিত বিকেলে টেবিল টেনিস, মাঝে মাঝে ফুটবল, আর সপ্তাহে একদিন যোগব্যায়াম। এবার তোমাকে নিজের ব্যায়ামের কথা লিখতে হবে। F3-এ E অংশ থেকে সূত্র নিয়ে সুস্বাস্থ্যের নিয়ম নিয়ে অনুচ্ছেদ লিখতে হবে।"],
      keys: [["I do jogging every day in the morning.", "আমি প্রতিদিন সকালে জগিং করি।"], ["Once a week, I do yoga.", "সপ্তাহে একবার আমি যোগব্যায়াম করি।"]] }
  ],
  make: [
    { w: "should", bn: "উচিত", pat: "Subject + should / shouldn't + verb",
      ex: [["You should drink lots of water.", "তোমার প্রচুর পানি খাওয়া উচিত।"], ["You shouldn't eat ice-cream with a cold.", "সর্দিতে আইসক্রিম খাওয়া উচিত নয়।"]],
      task: "মাথাব্যথায় বন্ধুকে পরামর্শ দাও।", model: "You should take some rest in a quiet room." },
    { w: "It's a good idea to", bn: "… করা ভালো", pat: "It's a good idea to + verb",
      ex: [["It's a good idea to wash your hands before eating.", "খাওয়ার আগে হাত ধোয়া ভালো।"]],
      task: "এই কাঠামোয় একটি পরামর্শ লেখো।", model: "It's a good idea to sleep early before an exam." },
    { w: "hygiene", bn: "স্বাস্থ্যবিধি", pat: "personal/food hygiene; practise hygiene",
      ex: [["Good hygiene keeps diseases away.", "ভালো স্বাস্থ্যবিধি রোগ দূরে রাখে।"]],
      task: "hygiene দিয়ে একটি বাক্য লেখো।", model: "We should teach young children about personal hygiene." },
    { w: "balanced diet", bn: "সুষম খাদ্য", pat: "eat/have a balanced diet",
      ex: [["A balanced diet keeps our body strong.", "সুষম খাদ্য আমাদের শরীর শক্তিশালী রাখে।"]],
      task: "balanced diet দিয়ে বাক্য লেখো।", model: "Rice, fish, vegetables and fruits together make a balanced diet." },
    { w: "regularly", bn: "নিয়মিত", pat: "verb + regularly",
      ex: [["She exercises regularly.", "সে নিয়মিত ব্যায়াম করে।"], ["Cut your nails regularly.", "নিয়মিত নখ কাটো।"]],
      task: "regularly দিয়ে নিজের একটি অভ্যাস লেখো।", model: "I brush my teeth regularly, twice a day." },
    { w: "avoid", bn: "এড়িয়ে চলা", pat: "avoid + noun / verb-ing",
      ex: [["Avoid oily food if you have a stomachache.", "পেটব্যথা থাকলে তৈলাক্ত খাবার এড়িয়ে চলো।"], ["Avoid going out in the hot sun.", "কড়া রোদে বাইরে যাওয়া এড়িয়ে চলো।"]],
      task: "avoid দিয়ে একটি পরামর্শ লেখো।", model: "You should avoid cold drinks when you have a sore throat." },
    { w: "fit", bn: "সুস্থ-সবল, ফিট", pat: "look/keep/stay + fit",
      ex: [["My grandfather keeps fit by walking every day.", "দাদা প্রতিদিন হেঁটে নিজেকে ফিট রাখেন।"]],
      task: "fit দিয়ে একটি বাক্য লেখো।", model: "Playing football keeps me fit and active." },
    { w: "continue", bn: "চলতে থাকা", pat: "If + it continues, …",
      ex: [["If the fever continues, see a doctor.", "জ্বর চলতে থাকলে ডাক্তার দেখাও।"]],
      task: "continue দিয়ে একটি বাক্য লেখো।", model: "If the cough continues for a week, you should go to the hospital." }
  ],
  grammar: [
    { t: "পরামর্শ দেওয়া: should, shouldn't ও অন্যান্য",
      use: "কাউকে কী করা ভালো বা উচিত তা বলতে।",
      form: "Subject + should + verb-এর মূলরূপ\nIt's a good idea to + verb / Sometimes it helps to + verb\nWhy don't you + verb?",
      ex: [["You should see a dentist.", "তোমার দাঁতের ডাক্তার দেখানো উচিত।"], ["Why don't you put a heating pad on it?", "ওখানে একটা গরম প্যাড দাও না কেন?"], ["Sometimes it helps to drink warm water.", "কখনো কখনো গরম পানি খেলে উপকার হয়।"]],
      err: [["You should to take rest.", "You should take rest.", "should-এর পরে to নয়।"], ["He shoulds see a doctor.", "He should see a doctor.", "should-এর রূপ বদলায় না।"]],
      drill: [["পরামর্শ দাও: I have a burn on my hand.", "You should put it under cold water and then put some Burnol on it."], ["পরামর্শ দাও: I have the flu.", "You should take enough rest and drink lots of liquid."]] },
    { t: "Frequency adverb: কত ঘন ঘন",
      use: "always, usually, often, sometimes, never, every day, once a week — কাজটা কতবার হয়।",
      form: "Subject + frequency adverb + verb (I usually exercise.)\nbe-verb-এর পরে: He is always active.",
      ex: [["I usually exercise every day.", "আমি সাধারণত প্রতিদিন ব্যায়াম করি।"], ["Sometimes, I play football.", "মাঝে মাঝে ফুটবল খেলি।"]],
      drill: [["ঠিক জায়গায় বসাও: I brush my teeth before bed. (always)", "I always brush my teeth before bed."], ["প্রশ্ন বানাও: Simon jogs every day.", "How often does Simon jog?"]] }
  ],
  solve: [
    { k: "A", q: "ছবির পাশে উপযুক্ত অসুখের নাম লেখো (বইয়ের ক্রমে, বাঁ কলাম ওপর থেকে, তারপর ডান কলাম)", ol: true,
      a: ["দুই হাতে মাথা চেপে ধরা → a headache", "মুঠো মুখের কাছে নিয়ে কাশি → a cough", "পিঠে হাত → a backache", "পেট চেপে ধরা → a stomachache", "টিস্যুতে হাঁচি/নাক মোছা → a cold", "মুখে থার্মোমিটার, কপালে হাত → a fever", "গালে হাত → a toothache", "পড়ে গিয়ে হাঁটু ছড়ে যাওয়া → a skin injury"],
      note: "বাক্সের ‘a burn’ বাড়তি — কোনো ছবিতে বসবে না।" },
    { k: "A1", q: "জোড়ায় প্রশ্নোত্তর (নমুনা)", ol: true,
      a: ["Yes, I had a bad cold last month. I sneezed a lot and had a runny nose.", "I have been sick two times this year — once with a cold and once with a fever.", "When I have a headache, I take some rest in a dark room. For a cold, I drink warm water with lemon and honey. For a toothache, I gargle with warm salt water and see a dentist."] },
    { k: "B", q: "প্রতিটি সমস্যার জন্য একাধিক উপযুক্ত পরামর্শ", ol: true,
      a: ["1. a cough → a, c, h, j (vitamin C, lots of liquid, gargle with warm salt water, see a doctor if it continues)", "2. a backache → d, e, j (enough rest, a heating pad, see a doctor)", "3. a fever → c, d, g, j (lots of liquid, rest, paracetamol, see a doctor)", "4. a toothache → h, i (gargle with warm salt water, see a dentist)", "5. a headache → d, g (rest, paracetamol)", "6. a burn → f, b (put it under cold water, then ointment)", "7. the flu → a, c, d, g, j (vitamin C, liquid, rest, paracetamol, doctor)"],
      note: "ওষুধ (paracetamol, ointment) বড়দের পরামর্শ নিয়ে খাবে বা লাগাবে।" },
    { k: "C", q: "দলে পরামর্শের আলোচনা (নমুনা: জ্বর)",
      a: ["A: What should you do for a fever?", "B: You should take enough rest.", "C: It's a good idea to drink lots of liquid like water, soup and juice.", "D: You may take some paracetamol after asking an adult.", "E: Yes. And if the fever continues for more than two days, you should see a doctor.", "F: Sometimes it helps to sponge the body with a wet towel."] },
    { k: "D", q: "বাকি তিনটি সমস্যা নিয়ে সংলাপ", ol: true,
      a: ["A: Have you ever had a stomachache? — B: Yes, I had one after eating street food. — A: What did you do? — B: I took an antacid and avoided oily food.", "A: Have you ever had a burn? — B: Oh, yes! I burnt my finger while making tea. — A: What did you do? — B: I put it under cold water and then put some Burnol ointment on it.", "A: Have you ever had a skin injury? — B: Yes, I cut my knee while playing football. — A: What did you do? — B: I cleaned it and put some antiseptic on it."] },
    { k: "E1", q: "অনুচ্ছেদ থেকে প্রশ্নের উত্তর", ol: true,
      a: ["Hygiene means the rules and practices of keeping good health.", "Proper food and nutrition, physical exercise, rest and sleep, cleanliness and proper medical care are essential for good health.", "A balanced diet is food that has carbohydrates, fat, protein, vitamins, minerals and water in the correct proportion.", "The rules of personal hygiene are: wash your hands before eating, bathe regularly and wear clean clothes, brush your teeth twice a day, cut your nails regularly, and wash your hands and feet before going to bed."] },
    { k: "F1", q: "সংলাপের শূন্যস্থান (সম্ভাব্য উত্তর)", ol: true,
      a: ["serious (I'm quite serious about fitness.)", "often (So, how often do you exercise?)", "morning (I do jogging every day in the morning.)", "with me (will you come to play with me then?)", "how well (But how well do you play?)", "hard (I won't play hard.)"],
      note: LISTEN },
    { k: "F2", q: "নিজে ফিট থাকতে কী করো বা করতে চাও (নমুনা)",
      a: ["I'm Nusrat. I try to keep myself fit. I usually get up at six and walk on the school field for twenty minutes. In the afternoon, I often play badminton with my cousins. Sometimes, I ride my bicycle around our area. Once a week, I go swimming in the pond with my father. I would also like to learn karate next year."] },
    { k: "F3", q: "সুস্বাস্থ্যের নিয়ম নিয়ে অনুচ্ছেদ (E থেকে সূত্র নিয়ে)",
      a: ["Rules of Good Health\nHealth is wealth. A healthy person can work well and live happily. To keep good health, we must follow some rules, which are called hygiene. First, we should eat a balanced diet with the right amount of carbohydrates, protein, fat, vitamins, minerals and water. Second, we should keep ourselves clean. We must wash our hands before eating, bathe regularly, wear clean clothes, brush our teeth twice a day and cut our nails. Third, we should keep our house and surroundings clean. We should also eat fresh, properly cooked food and drink pure water. Besides, regular exercise and games keep our body active. Finally, enough sleep and rest refresh our body and mind. If we follow these rules, we can stay free from many diseases."] }
  ],
  more: [
    { k: "১", q: "অসুখের সাথে প্রতিকার মেলাও:", ol: true,
      items: ["a sore throat", "a cut on the finger", "an upset stomach", "a sunburn", "a sprained ankle"],
      a: ["gargle with warm salt water", "clean it and put on a bandage", "take oral saline and avoid oily food", "stay out of the sun and use cool water", "rest the foot and put ice on it"] },
    { k: "২", q: "should / shouldn't বসাও:", ol: true,
      items: ["You ___ wash your hands before meals.", "You ___ eat stale food.", "Children ___ sleep for at least nine hours.", "You ___ keep your nails long."],
      a: ["should", "shouldn't", "should", "shouldn't"] },
    { k: "৩", q: "অনুচ্ছেদ পড়ে উত্তর দাও: “Dengue is a disease spread by the Aedes mosquito. The mosquito lays eggs in clean, still water in flower tubs, tyres and buckets. Dengue causes high fever, headache and body pain. To stay safe, we should not keep water standing anywhere and should sleep under a mosquito net.”", ol: true,
      items: ["What spreads dengue?", "Where does the mosquito lay eggs?", "Write two symptoms of dengue.", "How can we stay safe from dengue?"],
      a: ["The Aedes mosquito spreads dengue.", "It lays eggs in clean, still water in flower tubs, tyres and buckets.", "High fever and headache (also body pain).", "We should not keep water standing anywhere and should sleep under a mosquito net."] },
    { k: "৪", q: "অসুস্থ বন্ধুকে ৪–৫ বাক্যে পরামর্শ দিয়ে ছোট চিরকুট লেখো (নমুনা)",
      a: ["Dear Rafi,\nI'm sorry to hear about your fever. You should take enough rest and drink lots of water and juice. Don't eat oily food. If the fever doesn't go down in two days, please see a doctor. Get well soon!\nYour friend,\nTamim"] }
  ],
  tale: {
    title: "The Champion Who Forgot to Wash", bnTitle: "যে চ্যাম্পিয়ন হাত ধুতে ভুলত",
    en: ["Sabbir was the fastest runner in Class Six. He won the 100-metre race every year. But he had one bad habit — he never washed his hands before eating. \"I'm strong. Germs can't hurt me,\" he always said.",
      "Two days before the inter-school sports, Sabbir bought fried snacks from a roadside stall. He ate them with dirty hands after playing football. That night he had a terrible stomachache and a fever.",
      "The doctor checked him and said, \"You have a stomach infection. You must drink oral saline, eat light food and take enough rest. And from now on, wash your hands with soap before every meal.\"",
      "Sabbir could not run in the sports. He watched from the gallery as his friend Nayeem won the race. Nayeem was not as fast as Sabbir, but he was healthy.",
      "From that day, Sabbir changed. He washed his hands, cut his nails and stopped eating dirty food. The next year he won the race again. When the teacher gave him the medal, he smiled and said, \"Health is wealth — and clean hands are the first step.\""],
    bn: ["সাব্বির ষষ্ঠ শ্রেণির সবচেয়ে দ্রুতগামী দৌড়বিদ। প্রতি বছর সে ১০০ মিটার দৌড়ে জিতত। কিন্তু তার একটা বদ অভ্যাস ছিল — খাওয়ার আগে কখনো হাত ধুত না। \"আমি শক্তিশালী, জীবাণু আমার কিছু করতে পারবে না,\" সে সবসময় বলত।",
      "আন্তঃস্কুল ক্রীড়ার দুদিন আগে সাব্বির রাস্তার পাশের দোকান থেকে ভাজাপোড়া কিনল। ফুটবল খেলার পর নোংরা হাতেই খেয়ে ফেলল। সে রাতে তার ভীষণ পেটব্যথা আর জ্বর হলো।",
      "ডাক্তার দেখে বললেন, \"তোমার পেটে সংক্রমণ হয়েছে। খাওয়ার স্যালাইন খেতে হবে, হালকা খাবার আর যথেষ্ট বিশ্রাম নিতে হবে। আর এখন থেকে প্রতিবার খাওয়ার আগে সাবান দিয়ে হাত ধোবে।\"",
      "সাব্বির ক্রীড়ায় দৌড়াতে পারল না। গ্যালারি থেকে দেখল তার বন্ধু নাঈম দৌড়ে জিতছে। নাঈম সাব্বিরের মতো দ্রুত না হলেও সুস্থ ছিল।",
      "সেদিন থেকে সাব্বির বদলে গেল। সে হাত ধুত, নখ কাটত, নোংরা খাবার খাওয়া ছেড়ে দিল। পরের বছর সে আবার দৌড়ে জিতল। শিক্ষক যখন পদক দিলেন, সে হেসে বলল, \"স্বাস্থ্যই সম্পদ — আর পরিষ্কার হাত তার প্রথম ধাপ।\""],
    words: [["germ", "জীবাণু"], ["infection", "সংক্রমণ"], ["oral saline", "খাওয়ার স্যালাইন"], ["gallery", "গ্যালারি, দর্শকাসন"]],
    qs: [["What was Sabbir's bad habit?", "He never washed his hands before eating."], ["Why did he get sick before the sports?", "He ate fried snacks from a roadside stall with dirty hands after playing football."], ["What did the doctor advise?", "To drink oral saline, eat light food, take enough rest and wash hands with soap before every meal."], ["Why could Nayeem win the race?", "Because he was healthy, while Sabbir was sick."], ["গল্পটি E অংশের কোন নিয়মের গুরুত্ব দেখায়?", "ব্যক্তিগত পরিচ্ছন্নতা (খাওয়ার আগে হাত ধোয়া, নখ কাটা) আর পরিষ্কার খাবার খাওয়া।"]],
    link: "শক্তি থাকলেও হাইজিন না মানলে স্বাস্থ্য-সম্পদ হারায় — Lesson 9-এর মূল কথা সাব্বিরের দৌড়ে।"
  },
  exam: {
    intro: EXAM_INTRO,
    parts: [
      { h: "Part A: Reading (Seen) — পাঠ্যবইয়ের Lesson 9, অংশ E", items: [
        { no: 1, t: "Choose the correct answer from the alternatives.", m: "1 × 7 = 7", note: "পাঠ্যবইয়ের পৃষ্ঠা ৩০–৩১-এর ‘Health is Wealth’ অনুচ্ছেদ পড়ে উত্তর দাও।",
          qs: ["‘Health is Wealth’ is a — (a) poem (b) proverb (c) story (d) rule", "People in good health are — (a) lazy (b) worried (c) cheerful (d) angry", "The rules and practices of keeping good health are called — (a) diet (b) hygiene (c) exercise (d) medicine", "A balanced diet must have — (a) only protein (b) only rice (c) all food elements in correct proportion (d) lots of sugar", "We should brush our teeth — (a) once a week (b) twice a day (c) once a month (d) only at night", "Before going to bed we should wash our — (a) hair (b) clothes (c) feet and hands (d) face only", "Our water should be — (a) pure (b) cold (c) sweet (d) salty"],
          ans: ["(b) proverb", "(c) cheerful", "(b) hygiene", "(c) all food elements in correct proportion", "(b) twice a day", "(c) feet and hands", "(a) pure"] },
        { no: 2, t: "Answer the following questions.", m: "2 × 5 = 10",
          qs: ["What does it mean to keep healthy?", "What can a healthy person do for society?", "What things are essential for good health?", "What should our food be like?", "Why should we take regular exercise?"],
          ans: ["To keep healthy means to keep free from disease and anxiety and to feel well both in body and in mind.", "A healthy person can be happy and help others in society.", "Proper food and nutrition, physical exercise, rest and sleep, cleanliness and proper medical care are essential.", "Our food should be fresh, clean and properly cooked.", "We should take regular exercise to keep our body active, strong and fit."] },
        { no: 3, t: "Fill in the gaps with the words from the box. (There are more words than needed.)", m: "1 × 5 = 5", box: "hygiene, wealth, nails, balanced, rest, sick, clean",
          text: "Health is (a) ___. To stay healthy, we must follow the rules of (b) ___. We should eat a (c) ___ diet and keep our house (d) ___. We should also cut our (e) ___ regularly.",
          ans: ["wealth", "hygiene", "balanced", "clean", "nails"] }
      ] },
      { h: "Part A: Reading (Unseen) — নিচের অনুচ্ছেদ পড়ে ৪ থেকে ৮ নম্বর প্রশ্নের উত্তর দাও", items: [
        { no: 4, t: "Read the text and fill in the table.", m: "1 × 5 = 5",
          text: "Dr. Farhana Islam works at Netrokona Sadar Hospital. Every Saturday she visits a village school to check the health of the students. Last week she found that many children had worms because they walked barefoot and did not wash their hands. She gave them medicine and taught them to wear sandals and wash their hands with soap. The headteacher thanked her and set up two hand-washing basins in the school.",
          qs: ["Name of the doctor → (a) ___", "Day of school visit → (b) ___", "Problem found → (c) ___", "Causes of the problem → (d) ___", "What the headteacher did → (e) ___"],
          ans: ["(a) Dr. Farhana Islam", "(b) every Saturday", "(c) many children had worms", "(d) walking barefoot and not washing hands", "(e) set up two hand-washing basins in the school"] },
        { no: 5, t: "Write True or False. If false, give the correct answer.", m: "1 × 5 = 5",
          qs: ["Dr. Farhana works at a hospital in Netrokona.", "She visits the school every Friday.", "The children had worms because they wore shoes.", "She taught them to wash their hands with soap.", "The headteacher set up a new library."],
          ans: ["True.", "False. She visits every Saturday.", "False. They had worms because they walked barefoot and did not wash their hands.", "True.", "False. He set up two hand-washing basins."] },
        { no: 6, t: "Match the parts of sentences in column A with column B.", m: "1 × 4 = 4",
          qs: ["Dr. Farhana checks | (a) two hand-washing basins.", "Many children walked | (b) the health of the students.", "She taught them | (c) barefoot.", "The headteacher set up | (d) to wear sandals."],
          ans: ["Dr. Farhana checks the health of the students.", "Many children walked barefoot.", "She taught them to wear sandals.", "The headteacher set up two hand-washing basins."] },
        { no: 7, t: "Write a summary of the text in your own words (about 40 words).", m: "5",
          ans: ["Dr. Farhana Islam of Netrokona Sadar Hospital checks village schoolchildren every Saturday. She found many had worms from walking barefoot and not washing hands, so she treated them and taught good habits. The headteacher then installed two hand-washing basins."] },
        { no: 8, t: "Rearrange the sentences to make a meaningful dialogue.", m: "1 × 6 = 6",
          qs: ["(a) You should take some rest and drink warm water.", "(b) Thank you for your advice.", "(c) You look pale, Rina. What's wrong?", "(d) And if it continues, see a doctor.", "(e) I have a bad headache and a cold.", "(f) You're welcome. Get well soon."],
          ans: ["(c) → (e) → (a) → (d) → (b) → (f)"] }
      ] },
      { h: "Part B: Writing", items: [
        { no: 9, t: "Write a dialogue between a doctor and a patient who has a fever.", m: "10",
          ans: ["Doctor: Good morning. What's the problem?", "Patient: Good morning, doctor. I've had a fever since yesterday.", "Doctor: Do you have any other problems?", "Patient: Yes, I have a headache and body pain.", "Doctor: Let me check your temperature. Hmm, it's 102 degrees.", "Patient: Is it serious, doctor?", "Doctor: Don't worry. It's a viral fever. You should take paracetamol three times a day after meals.", "Patient: What else should I do?", "Doctor: Take enough rest and drink lots of water, soup and juice.", "Patient: Should I go to school?", "Doctor: No, stay at home for three days. If the fever continues, come back.", "Patient: Thank you, doctor."] },
        { no: 10, t: "Write a paragraph on ‘Personal Hygiene’ answering: What is it? Why is it important? What are the rules? What happens if we don't follow them?", m: "10",
          ans: ["Personal hygiene means keeping our body and surroundings clean to stay healthy. It is very important because most common diseases like diarrhoea, worms and skin problems come from dirt and germs. To maintain personal hygiene, we should wash our hands with soap before eating and after using the toilet. We should bathe regularly and wear clean clothes. We must brush our teeth twice a day and cut our nails regularly. We should also wash our hands and feet before going to bed. If we do not follow these rules, germs will enter our body and we will fall sick. So, we should practise personal hygiene every day."] },
        { no: 11, t: "Write a letter to your younger brother advising him to take regular exercise.", m: "10",
          ans: ["Dhaka\n12 March 2027\nMy dear Rafin,\nI hope you are well. Mother wrote to me that you spend most of your free time on the mobile phone and don't go out to play. I am a little worried about you. Regular exercise is very important for good health. It makes our muscles strong, helps us digest food and keeps our mind fresh. A person who exercises regularly can study better too. I advise you to get up early and walk or jog for half an hour. In the afternoon, play football or badminton with your friends. You can also ride a bicycle. Please follow my advice, and you will feel the difference soon.\nYour loving sister,\nRiya"] }
      ] },
      { h: "দ্বিতীয় পত্র (Grammar)", items: [
        { no: 12, t: "Give advice using should/shouldn't.", m: "1 × 4 = 4",
          qs: ["I have a toothache.", "I always feel tired.", "I eat a lot of fast food.", "I have burnt my finger."],
          ans: ["You should see a dentist.", "You should sleep enough and eat a balanced diet.", "You shouldn't eat so much fast food. You should eat fruits and vegetables.", "You should put it under cold water at once."] },
        { no: 13, t: "Fill in the gaps with suitable words (without clues).", m: "1 × 4 = 4",
          text: "We should wash our hands (a) ___ eating. We must brush our teeth (b) ___ a day. It is good (c) ___ take regular exercise. If the fever continues, you should (d) ___ a doctor.",
          ans: ["before", "twice", "to", "see"] }
      ] }
    ]
  }
});
})();

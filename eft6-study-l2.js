// ৬ষ্ঠ শ্রেণি English for Today (২০২৬) · Lesson ৪–৬: গভীর পাঠ।
// থিম, এক নজরে ধারণা, ধাপে ধাপে বাংলা ব্যাখ্যা, বাক্য গঠন, গ্রামার, বইয়ের অনুশীলনীর সমাধান, বাড়তি অনুশীলনী ও বাড়তি গল্প।
// সব ব্যাখ্যা, সমাধান, বাড়তি প্রশ্ন ও গল্প প্রশ্নপাঠের নিজস্ব লেখা; পাঠ্যবইয়ের গদ্য ও সংলাপ হুবহু পুনর্মুদ্রণ করা হয়নি।
(() => {
const U = window.EFT5_UNITS;
if (!U) return;

/* ═══════════════ Lesson 4: Where are You From? ═══════════════ */
if (U[4]) Object.assign(U[4], {
  theme: {
    name: "বইমেলায় নতুন পরিচয়",
    line: "বইয়ের স্টলের ভিড়ে হাত মেলানো, বিমানবন্দরে পাসপোর্টে সিল, আর ছবিতে ছুটির দিনের ডাক্তার-উকিল — ‘কোথা থেকে’ আর ‘কী করো’ প্রশ্নের লেসন।",
    pal: { ink: "#9b2f4f", "ink-2": "#6b1d36", accent: "#1f8a8a", "accent-soft": "#dcf2f1", wash: "#f8ecf0", stamp: "#1f8a8a" },
    svg: `<svg viewBox="0 0 480 260" role="img" aria-label="বইমেলার রঙিন স্টলের সামনে দুজন মানুষ হাত মেলাচ্ছে, মাথার ওপরে বুদবুদে Nice to meet you ও Where are you from; ডানে একটি গ্লোব আর লাল পাসপোর্টে Welcome to Bangladesh লেখা সিল">
  <rect width="480" height="260" fill="#fdf2f5"/><path d="M0 214h480v46H0z" fill="#e8d3b8"/>
  ${[[10, "#9b2f4f"], [110, "#1f8a8a"], [210, "#e0a526"]].map(([x, c]) => `<g transform="translate(${x} 60)"><path d="M0 26l45-26 45 26z" fill="${c}"/><rect y="26" width="90" height="128" fill="#fff" stroke="${c}" stroke-width="3"/><rect x="6" y="34" width="78" height="10" fill="${c}" opacity=".25"/>${[52, 80, 108].map((y) => `<g>${[10, 26, 42, 58, 74].map((bx, i) => `<rect x="${bx}" y="${y}" width="12" height="22" fill="${["#9b2f4f", "#1f8a8a", "#e0a526", "#5a6cc7", "#3d8b4f"][(i + y) % 5]}"/>`).join("")}</g>`).join("")}</g>`).join("")}
  <g transform="translate(118 150)"><circle cx="0" cy="0" r="10" fill="#c08457"/><path d="M0 10v34M0 44l-8 20M0 44l8 20" stroke="#1f8a8a" stroke-width="7" stroke-linecap="round"/><path d="M0 20l22 6" stroke="#1f8a8a" stroke-width="6" stroke-linecap="round"/></g>
  <g transform="translate(170 150)"><circle cx="0" cy="0" r="10" fill="#f1c9a5"/><path d="M0 10v34M0 44l-8 20M0 44l8 20" stroke="#9b2f4f" stroke-width="7" stroke-linecap="round"/><path d="M0 20l-26 6" stroke="#9b2f4f" stroke-width="6" stroke-linecap="round"/></g>
  <g transform="translate(40 108)"><rect width="104" height="26" rx="13" fill="#fff" stroke="#1f8a8a" stroke-width="2"/><text x="52" y="17" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1f6f6f" font-family="Nunito,sans-serif">Nice to meet you!</text></g>
  <g transform="translate(158 108)"><rect width="118" height="26" rx="13" fill="#9b2f4f"/><text x="59" y="17" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff" font-family="Nunito,sans-serif">Where are you from?</text></g>
  <g transform="translate(372 74)"><circle r="40" fill="#bfe6f2" stroke="#1f6f8a" stroke-width="3"/><path d="M-26-16q14 6 10 20t14 18M8-34q-4 16 10 22t16 6M-10 20q10-4 20 10" fill="none" stroke="#3d8b4f" stroke-width="7" stroke-linecap="round"/><path d="M0 40v14M-20 58h40" stroke="#6b1d36" stroke-width="5"/></g>
  <g transform="translate(318 150) rotate(-8)"><rect width="74" height="96" rx="6" fill="#9b2f4f"/><circle cx="37" cy="40" r="16" fill="none" stroke="#e0a526" stroke-width="3"/><text x="37" y="80" text-anchor="middle" font-size="9" font-weight="800" fill="#e0a526" font-family="Nunito,sans-serif">PASSPORT</text></g>
  <g transform="translate(400 160) rotate(10)"><circle r="34" fill="none" stroke="#1f8a8a" stroke-width="4" stroke-dasharray="4 3"/><text y="-4" text-anchor="middle" font-size="8" font-weight="900" fill="#1f8a8a" font-family="Nunito,sans-serif">WELCOME TO</text><text y="9" text-anchor="middle" font-size="8" font-weight="900" fill="#1f8a8a" font-family="Nunito,sans-serif">BANGLADESH</text></g>
</svg>`
  },
  concept: {
    intro: "নতুন কারও সাথে পরিচয়ের প্রথম তিন প্রশ্ন — নাম কী, কোথা থেকে, আর কী করেন — আর প্রশ্নের সামান্য পার্থক্যে অর্থের বড় পার্থক্য।",
    cards: [
      ["🤝", "A (i): বইমেলায় পরিচয়", "ভিড়ের শব্দে আকাশ নতুন মানুষের নাম শুনতে পায়নি, তাই ভদ্রভাবে আবার জানতে চায়। জানা যায়, তিনি ইংল্যান্ডের জেমস কলিন্স।"],
      ["🛂", "A (ii): বিমানবন্দরে", "ইমিগ্রেশন অফিসার দুবার ‘কোথা থেকে’ জানতে চান — একবার যাত্রীর দেশ (অস্ট্রেলিয়া), আরেকবার এই মুহূর্তে কোথা থেকে আসছেন (লন্ডন)।"],
      ["🏫", "A (iii): নতুন সহপাঠী", "খুলনার ক্লাস ক্যাপ্টেন জয় নতুন ছাত্র সাজেদের সাথে পরিচিত হয়; বাবার বদলির কারণে সে সিলেট থেকে এসেছে।"],
      ["👩‍💼", "A (iv–v) ও B: কী করো বনাম কী করছ", "What does she do? = পেশা কী (স্থায়ী)। What is she doing? = এখন কী করছে (চলমান)। ছবিতে চারজন পেশাজীবী — কিন্তু এই মুহূর্তে কেউই নিজের পেশার কাজ করছেন না।"]
    ],
    big: "Where are you from? / Where do you come from? = তোমার দেশ বা এলাকা কোথায়। Where are you coming from now? = এখন কোথা থেকে আসছ। What do you do? = পেশা (Simple Present)। What are you doing? = এখনকার কাজ (Present Continuous)।"
  },
  steps: [
    { k: "A (i)", t: "বইমেলায় আকাশ আর জেমস",
      bn: ["মামুন আর তার বন্ধু আকাশ বইমেলায় গেছে। চারদিকে মানুষ কথা বলছে, হাসছে, বই কিনছে — বেশ শোরগোল। মামুন আকাশকে একজনের সাথে পরিচয় করিয়ে দেয়, কিন্তু শব্দের কারণে আকাশ নামটা শুনতে পায় না।",
        "আকাশ নিজের নাম বলে ভদ্রভাবে দুঃখ প্রকাশ করে জানায় যে নামটা ধরতে পারেনি। নতুন মানুষটি আবার নাম বলেন — জেমস কলিন্স — আর পরিচয়ে খুশি হওয়ার কথা জানান। আকাশও একই কথা ফিরিয়ে দিয়ে জানতে চায় তিনি কোথা থেকে এসেছেন; জেমস জানান, ইংল্যান্ড।"],
      keys: [["I'd like you to meet …", "আমি চাই তুমি … -এর সাথে পরিচিত হও।"], ["I'm sorry, I couldn't catch your name.", "দুঃখিত, আপনার নামটা ঠিক শুনতে পাইনি।"], ["Nice to meet you. — Nice to meet you, too.", "আপনার সাথে পরিচিত হয়ে ভালো লাগল। — আমারও।"]],
      note: "catch someone's name = কারও নাম শুনে ধরতে পারা। নাম শুনতে না পেলে ‘What?’ না বলে এভাবে ভদ্রভাবে বলা উচিত।" },
    { k: "A1", t: "স্টেশনে পরিচয়ের সংলাপ",
      bn: ["এবার তোমাকে বাস বা রেলস্টেশনের ভিড়ে একই ধরনের সংলাপ বানাতে হবে — বন্ধু কারও সাথে পরিচয় করিয়ে দেবে, শব্দের কারণে তুমি নাম শুনবে না, তারপর ভদ্রভাবে আবার জানতে চাইবে।"] },
    { k: "A (ii)", t: "শাহজালাল বিমানবন্দরে ইমিগ্রেশন",
      bn: ["ইমিগ্রেশন অফিসার এক যাত্রীর নাম জানতে চান — তিনি রবার্ট স্মিথ। তারপর জানতে চান তিনি কোন দেশের মানুষ — অস্ট্রেলিয়ার। এরপর অফিসার আবার জানতে চান তিনি এখন কোথা থেকে আসছেন — লন্ডন থেকে। শেষে অফিসার তাঁকে বাংলাদেশে স্বাগত জানিয়ে সুন্দর সময় কাটানোর শুভকামনা করেন।"],
      keys: [["Where do you come from?", "আপনি কোথাকার মানুষ? (দেশ/এলাকা)"], ["Where are you coming from now?", "আপনি এখন কোথা থেকে আসছেন? (যাত্রা শুরুর জায়গা)"], ["Welcome to Bangladesh. Have a nice stay.", "বাংলাদেশে স্বাগতম। সময়টা ভালো কাটুক।"]] },
    { k: "A (iii)", t: "জয় আর নতুন ছাত্র সাজেদ",
      bn: ["বার্ষিক পরীক্ষার পর নতুন ক্লাসের প্রথম দিন। জয়ের পাশে বসা ছেলেটি নতুন। জয় নিজেকে ক্লাস ক্যাপ্টেন বলে পরিচয় দেয়; ছেলেটির নাম সাজেদ। জয় জানতে চায় সে কোথাকার — সাজেদ জানায় সে সিলেটের, বাবার বদলির কারণে খুলনায় এসেছে।",
        "জয় আশ্বাস দেয় যে খুলনা আর নতুন স্কুল তার ভালো লাগবে। সাজেদ জানতে চায় জয় তার বন্ধু হবে কি না — জয় হেসে বলে, সে তো ইতিমধ্যেই বন্ধু!"],
      keys: [["My father got transferred here.", "আমার বাবা এখানে বদলি হয়েছেন।"], ["Will you be my friend? — I'm already your friend!", "তুমি কি আমার বন্ধু হবে? — আমি তো এর মধ্যেই তোমার বন্ধু!"]] },
    { k: "A (iv)", t: "মামুনের কাজিন রুমা কী করেন",
      bn: ["আকাশ জানতে চায় মামুনের কাজিন রুমার পেশা কী। মামুন জানায়, রুমা একজন স্থপতি (architect) — সাধারণত অফিস আর শপিং কমপ্লেক্সের নকশা করেন। আকাশ আবার জানতে চায়, এই মুহূর্তে তিনি কী করছেন। মামুন জানায়, এখন তিনি একটু অন্যরকম কাজ করছেন — ঢাকার উপকণ্ঠে একটি স্কুল ভবনের নকশা।"],
      keys: [["What does your cousin do?", "তোমার কাজিন কী করেন? (পেশা)"], ["What is she doing at the moment?", "এই মুহূর্তে তিনি কী করছেন?"]] },
    { k: "A (v)", t: "পাশের বাসার কান্না",
      bn: ["মেরি আর তার মা রাবেয়া বেগম বসার ঘরে — মা টিভি দেখছেন, মেরি গল্পের বই পড়ছে। প্রতিবেশীর ছোট ছেলেটি গলা ফাটিয়ে কাঁদছে। মা ভাবেন ছেলেটার হয়তো খিদে পেয়েছে; মেরির মনে হয়, সে মায়ের জন্য কাঁদছে।",
        "মা জানতে চান ছেলেটির মা কী করেন। মেরি জানায়, তিনি টাউন হল লাইব্রেরিতে খণ্ডকালীন (part-time) চাকরি করেন — অর্থাৎ এখন বাসায় নেই।"],
      keys: [["He is crying at the top of his voice.", "সে গলা ফাটিয়ে কাঁদছে।"], ["She works part-time at the library.", "তিনি লাইব্রেরিতে খণ্ডকালীন কাজ করেন।"]] },
    { k: "Language Focus", t: "প্রশ্নের সূক্ষ্ম পার্থক্য",
      bn: ["‘Where do you come from?’ বা ‘Where are you from?’-এর উত্তর সাধারণত নিজের দেশের নাম। কিন্তু দুজন একই দেশের হলে এর মানে দাঁড়ায় দেশের কোন অঞ্চল বা জেলা থেকে।",
        "‘What do you do?’ মানে ‘What's your profession?’ — তোমার পেশা কী। আর ‘What are you doing?’ মানে এই মুহূর্তে বা এই সময়ে কী করছ।"] },
    { k: "B", t: "ছবি দেখে প্রশ্নোত্তর",
      bn: ["চারটি ছবিতে চারজন পেশাজীবী, কিন্তু কেউই এখন নিজের পেশার কাজ করছেন না: পাইলট ক্যাপ্টেন হারুন দোকানে জামা কিনছেন, ছাত্রী নাদিয়া সুলতানা ব্যাডমিন্টন খেলছে, ডাক্তার রশিদ আহমেদ খাবার টেবিলে খাচ্ছেন, আর উকিল সুমনা চৌধুরী ফল কিনছেন। মডেল অনুযায়ী নাম, পেশা, এখন কী করছেন আর কী করছেন না — চারটি প্রশ্নোত্তর বানাতে হবে।"] }
  ],
  make: [
    { w: "introduce", bn: "পরিচয় করিয়ে দেওয়া", pat: "introduce + someone + to + someone",
      ex: [["Let me introduce my friend Rafi to you.", "আমার বন্ধু রাফির সাথে তোমার পরিচয় করিয়ে দিই।"], ["The teacher introduced the new student to the class.", "শিক্ষক নতুন ছাত্রকে ক্লাসের সাথে পরিচয় করিয়ে দিলেন।"]],
      task: "তোমার এক আত্মীয়কে বন্ধুর সাথে পরিচয় করিয়ে দাও।", model: "Mitu, I'd like to introduce my uncle to you. He is a doctor." },
    { w: "catch (a name)", bn: "নাম শুনে ধরতে পারা", pat: "I couldn't catch + your name / what you said",
      ex: [["Sorry, I couldn't catch your name.", "দুঃখিত, তোমার নামটা ধরতে পারিনি।"], ["I didn't catch the last word. Please say it again.", "শেষ শব্দটা ধরতে পারিনি। আবার বলবে?"]],
      task: "শিক্ষকের কথা শুনতে না পেলে ভদ্রভাবে কী বলবে?", model: "Sorry, sir, I couldn't catch what you said. Could you repeat it, please?" },
    { w: "come from", bn: "কোনো দেশ/এলাকার মানুষ হওয়া", pat: "Subject + come(s) from + place / be from + place",
      ex: [["Maria comes from Spain.", "মারিয়া স্পেনের মানুষ।"], ["I'm from Barishal.", "আমি বরিশালের।"]],
      task: "তুমি কোথাকার, দুইভাবে লেখো।", model: "I come from Cumilla. / I am from Cumilla." },
    { w: "transfer", bn: "বদলি হওয়া / করা", pat: "get transferred to + place / be transferred",
      ex: [["My aunt got transferred to Rangpur.", "আমার খালা রংপুরে বদলি হয়েছেন।"], ["The officer was transferred last month.", "কর্মকর্তা গত মাসে বদলি হয়েছেন।"]],
      task: "transfer দিয়ে একটি বাক্য লেখো।", model: "We moved to Bogura because my father got transferred there." },
    { w: "profession", bn: "পেশা", pat: "What's your profession? / by profession",
      ex: [["My mother is a teacher by profession.", "পেশায় আমার মা একজন শিক্ষক।"], ["Medicine is a noble profession.", "চিকিৎসা একটি মহৎ পেশা।"]],
      task: "তোমার পছন্দের পেশা নিয়ে একটি বাক্য লেখো।", model: "I want to choose engineering as my profession." },
    { w: "at the moment", bn: "এই মুহূর্তে", pat: "Subject + am/is/are + verb-ing + at the moment",
      ex: [["At the moment she is cooking.", "এই মুহূর্তে তিনি রান্না করছেন।"], ["I'm busy at the moment.", "এখন আমি ব্যস্ত।"]],
      task: "এই মুহূর্তে তোমার পরিবারের কেউ কী করছেন, লেখো।", model: "At the moment my grandfather is reading the newspaper." },
    { w: "architect", bn: "স্থপতি (ভবনের নকশাকার)", pat: "an architect + designs + buildings",
      ex: [["An architect designed our school building.", "একজন স্থপতি আমাদের স্কুলভবনের নকশা করেছেন।"], ["Muzharul Islam was a famous architect.", "মাজহারুল ইসলাম একজন বিখ্যাত স্থপতি ছিলেন।"]],
      task: "architect দিয়ে একটি বাক্য লেখো।", model: "My cousin wants to be an architect and design green buildings." },
    { w: "outskirts", bn: "শহরের উপকণ্ঠ, প্রান্ত", pat: "on the outskirts of + town/city",
      ex: [["They live on the outskirts of Rajshahi.", "তারা রাজশাহীর উপকণ্ঠে থাকে।"], ["A new hospital is being built on the outskirts of the town.", "শহরের প্রান্তে একটি নতুন হাসপাতাল তৈরি হচ্ছে।"]],
      task: "outskirts দিয়ে একটি বাক্য লেখো।", model: "There is a big lake on the outskirts of our town." }
  ],
  grammar: [
    { t: "Simple Present বনাম Present Continuous",
      use: "স্থায়ী সত্য, পেশা, অভ্যাস → Simple Present। এই মুহূর্তে বা এই সময়ে চলমান কাজ → Present Continuous।",
      form: "Simple Present: She designs offices. / What does she do?\nPresent Continuous: She is designing a school. / What is she doing?",
      pts: ["usually, always, every day, mostly → সাধারণত Simple Present", "now, at the moment, today, these days → সাধারণত Present Continuous", "প্রশ্ন বানাতে: Simple Present-এ do/does, Present Continuous-এ am/is/are আগে আসে।"],
      ex: [["Rashid Ahmed is a doctor. He sees patients every day.", "রশিদ আহমেদ ডাক্তার। তিনি প্রতিদিন রোগী দেখেন।"], ["At the moment he is having his lunch.", "এই মুহূর্তে তিনি দুপুরের খাবার খাচ্ছেন।"], ["He is not seeing a patient now.", "তিনি এখন রোগী দেখছেন না।"]],
      err: [["What do you doing?", "What are you doing? / What do you do?", "do আর -ing একসাথে নয়।"], ["She is work in a bank.", "She works in a bank.", "পেশা = Simple Present।"], ["Look! The baby cries.", "Look! The baby is crying.", "এই মুহূর্তের কাজ = Present Continuous।"]],
      drill: [["সঠিক রূপ: My uncle (fly) planes. Now he (buy) clothes.", "My uncle flies planes. Now he is buying clothes."], ["প্রশ্ন বানাও (পেশা): your father / do", "What does your father do?"], ["প্রশ্ন বানাও (এখনকার কাজ): Nadia / do / now", "What is Nadia doing now?"]] },
    { t: "Where are you from? / Where are you coming from?",
      use: "প্রথমটি স্থায়ী পরিচয় (দেশ বা জেলা), দ্বিতীয়টি এই মুহূর্তের যাত্রার শুরু।",
      ex: [["A: Where are you from? B: I'm from Dinajpur.", "আমি দিনাজপুরের।"], ["A: Where are you coming from now? B: I'm coming from the market.", "আমি বাজার থেকে আসছি।"]],
      drill: [["একই দেশের দুজন হলে ‘Where are you from?’-এর উত্তর কী ধরনের হবে?", "দেশের কোন অঞ্চল বা জেলা — যেমন I'm from Sylhet."]] }
  ],
  solve: [
    { k: "A1", q: "স্টেশনে বন্ধু কারও সাথে পরিচয় করাল, শব্দে নাম শুনতে পাওনি — তিনজনের সংলাপ (নমুনা)",
      a: ["Rafi: Tamim, I'd like you to meet my cousin …", "Tamim: Hello! I'm Tamim. Sorry, I couldn't catch your name. It's so noisy here.", "Cousin: It's Nabila. Nabila Karim. Nice to meet you.", "Tamim: Nice to meet you, too. Where are you from, Nabila?", "Nabila: I'm from Cox's Bazar. I'm here to visit Rafi's family.", "Tamim: Oh, great! I hope you enjoy your stay in Dhaka."] },
    { k: "A2", q: "অফিসার কেন দুবার ‘কোথা থেকে’ জানতে চাইলেন?",
      a: ["‘Where do you come from?’ দিয়ে অফিসার জানতে চেয়েছেন যাত্রী কোন দেশের মানুষ — উত্তর: Australia।", "‘Where are you coming from now?’ দিয়ে জানতে চেয়েছেন এই যাত্রা তিনি কোথা থেকে শুরু করেছেন — উত্তর: London।", "অর্থাৎ যাত্রীর জাতীয়তা আর যাত্রার শুরুর জায়গা আলাদা হতে পারে, তাই অফিসারের দুটি তথ্যই দরকার।"] },
    { k: "A3", q: "‘Where do you come from, Sajed?’-এর বদলে জয় আর কী জিজ্ঞেস করতে পারত?",
      a: ["Where are you from, Sajed?", "Which district are you from?", "Which part of Bangladesh do you come from?"],
      note: "দুজনই বাংলাদেশি, তাই প্রশ্নটার আসল মানে — দেশের কোন অঞ্চল থেকে।" },
    { k: "A4", q: "‘What is she doing at the moment?’ আর ‘What does she do?’-এর পার্থক্য",
      a: ["What does she do? — তাঁর পেশা বা নিয়মিত কাজ কী, তা জানতে চায় (Simple Present)। মেরির উত্তর: তিনি লাইব্রেরিতে খণ্ডকালীন কাজ করেন।", "What is she doing at the moment? — এই মুহূর্তে বা এই সময়ে তিনি কী কাজ করছেন, তা জানতে চায় (Present Continuous)। মামুনের উত্তর: তিনি এখন একটি স্কুল ভবনের নকশা করছেন।"] },
    { k: "B", q: "ছবির চারজনকে নিয়ে প্রশ্নোত্তর", ol: true,
      a: ["Q: What's his name? A: His name is Captain Harun. Q: What does he do? A: He is a pilot. Q: What is he doing now? A: At the moment he is buying clothes in a shop. He is not flying a plane.",
        "Q: What's her name? A: Her name is Nadia Sultana. Q: What does she do? A: She is a student. Q: What is she doing now? A: At the moment she is playing badminton. She is not studying in her class.",
        "Q: What's his name? A: His name is Rashid Ahmed. Q: What does he do? A: He is a doctor. Q: What is he doing now? A: At the moment he is having his meal at home. He is not seeing a patient.",
        "Q: What's her name? A: Her name is Sumana Chowdhury. Q: What does she do? A: She is a lawyer. Q: What is she doing now? A: At the moment she is buying fruits. She is not working in the court."] }
  ],
  more: [
    { k: "১", q: "Where are you from? নাকি Where are you coming from now? — কোনটির উত্তর?", ol: true,
      items: ["I'm coming from my grandmother's house.", "I'm from Japan.", "I'm coming from the school library.", "I come from Chattogram."],
      a: ["Where are you coming from now?", "Where are you from?", "Where are you coming from now?", "Where are you from? / Where do you come from?"] },
    { k: "২", q: "সঠিক রূপ বেছে নাও:", ol: true,
      items: ["My aunt (teaches / is teaching) English in a college.", "Shh! The baby (sleeps / is sleeping).", "What (does your brother do / is your brother doing)? — He is an engineer.", "What (do you do / are you doing) now? — I'm watering the plants."],
      a: ["teaches", "is sleeping", "does your brother do", "are you doing"] },
    { k: "৩", q: "তথ্য দেখে B অংশের মডেলে লেখো: Mr. Alam / farmer / now: reading a newspaper at a tea stall",
      a: ["His name is Mr. Alam. He is a farmer. At the moment he is reading a newspaper at a tea stall. He is not working in the field."] },
    { k: "৪", q: "সংলাপ পূর্ণ করো:", items: ["Lima: Hi! I'm Lima. (a) ___?", "Tom: I'm Tom. I'm from Canada.", "Lima: (b) ___, Tom.", "Tom: Nice to meet you, too. (c) ___?", "Lima: My father? He is a banker."],
      a: ["(a) What's your name? / Who are you", "(b) Nice to meet you", "(c) What does your father do"] }
  ],
  tale: {
    title: "The Pilot Who Rode a Rickshaw", bnTitle: "রিকশায় চড়া পাইলট",
    en: ["On a Friday morning, Tuli and her father went to Mohammadpur market. A tall man in a blue shirt was buying vegetables. He was bargaining for a pumpkin with a big smile.",
      "\"Do you know him?\" asked Father. Tuli shook her head. \"He is Captain Faruk. He lives on our road,\" Father said. \"What does he do?\" asked Tuli. \"He is a pilot. He flies big planes to Singapore and Dubai.\"",
      "Tuli was surprised. \"But what is he doing now? He is buying a pumpkin!\" Father laughed. \"Today is his day off. Pilots also eat pumpkins, you know.\"",
      "Captain Faruk came over. \"Hello! I'm Faruk,\" he said. Tuli whispered her name. \"Sorry, I couldn't catch your name,\" he said kindly. \"Tuli,\" she said again, this time louder. \"Nice to meet you, Tuli.\"",
      "Then the pilot got on a rickshaw with his bag of vegetables. Tuli watched him go. \"Baba,\" she said, \"a pilot riding a rickshaw — now I know the difference between what people do and what they are doing!\""],
    bn: ["এক শুক্রবার সকালে তুলি আর তার বাবা মোহাম্মদপুর বাজারে গেল। নীল শার্ট পরা এক লম্বা লোক সবজি কিনছিলেন। বড় হাসি দিয়ে তিনি একটা কুমড়ার দরদাম করছিলেন।",
      "\"ওনাকে চেনো?\" বাবা জিজ্ঞেস করলেন। তুলি মাথা নাড়ল। \"উনি ক্যাপ্টেন ফারুক, আমাদের রাস্তাতেই থাকেন,\" বাবা বললেন। \"উনি কী করেন?\" তুলি জানতে চাইল। \"উনি পাইলট। সিঙ্গাপুর আর দুবাইয়ে বড় বড় বিমান চালান।\"",
      "তুলি অবাক। \"কিন্তু উনি এখন কী করছেন? কুমড়া কিনছেন!\" বাবা হাসলেন। \"আজ ওনার ছুটির দিন। পাইলটরাও কুমড়া খান, বুঝলে।\"",
      "ক্যাপ্টেন ফারুক এগিয়ে এলেন। \"হ্যালো! আমি ফারুক,\" বললেন তিনি। তুলি ফিসফিস করে নিজের নাম বলল। \"দুঃখিত, তোমার নামটা ধরতে পারিনি,\" তিনি সদয়ভাবে বললেন। \"তুলি,\" এবার সে জোরে বলল। \"তোমার সাথে পরিচিত হয়ে ভালো লাগল, তুলি।\"",
      "তারপর পাইলট সবজির ব্যাগ নিয়ে একটা রিকশায় উঠলেন। তুলি তাকিয়ে রইল। \"বাবা,\" সে বলল, \"রিকশায় চড়া পাইলট — এখন বুঝলাম মানুষ কী করে আর এখন কী করছে, তার পার্থক্য!\""],
    words: [["bargain", "দরদাম করা"], ["day off", "ছুটির দিন"], ["whisper", "ফিসফিস করে বলা"], ["get on", "(যানবাহনে) ওঠা"]],
    qs: [["What does Captain Faruk do?", "He is a pilot. He flies big planes to Singapore and Dubai."], ["What was he doing at the market?", "He was buying vegetables and bargaining for a pumpkin."], ["Why was he not flying a plane that day?", "Because it was his day off."], ["Why did he say, “Sorry, I couldn't catch your name”?", "Because Tuli whispered her name and he could not hear it."], ["গল্পে কোন দুটি প্রশ্ন Lesson 4-এর মূল পার্থক্য দেখায়?", "“What does he do?” (পেশা) আর “What is he doing now?” (এখনকার কাজ)।"]],
    link: "ঠিক B অংশের ছবির মতো — পেশায় পাইলট, কিন্তু এই মুহূর্তে বাজার করছেন। সাথে A (i)-এর ‘I couldn't catch your name’।"
  }
});

/* ═══════════════ Lesson 5: Thanks for Your Work ═══════════════ */
if (U[5]) Object.assign(U[5], {
  theme: {
    name: "শহরের ভোরের নায়কেরা",
    line: "ভোর পাঁচটায় বুলবুলের ময়লার ভ্যান, কাঁধে চিঠির ঝোলা পোস্টম্যান, হাতে খবরের কাগজ হকার — যাঁদের কাজে আমাদের দিন সহজ হয়।",
    pal: { ink: "#3d5a3a", "ink-2": "#263b24", accent: "#e08a1e", "accent-soft": "#fdeedb", wash: "#eef4ea", stamp: "#c2452d" },
    svg: `<svg viewBox="0 0 480 260" role="img" aria-label="ভোরের কমলা আকাশে আধা-ওঠা সূর্য আর পাঁচটা বাজার ঘড়ি; রাস্তায় সবুজ ভ্যান ঠেলছে ময়লা সংগ্রাহক, পাশে নীল ডাস্টবিন; ডানে কাঁধে ঝোলা নিয়ে পোস্টম্যান আর হাতে খবরের কাগজ উঁচিয়ে হকার; ওপরে Thank you লেখা ব্যানার">
  <defs><linearGradient id="l5sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd59a"/><stop offset="1" stop-color="#fff2df"/></linearGradient></defs>
  <rect width="480" height="260" fill="url(#l5sky)"/><circle cx="240" cy="150" r="46" fill="#ffb13b"/>
  <rect y="150" width="480" height="110" fill="#b9c4b1"/><path d="M0 196h480" stroke="#fff" stroke-width="4" stroke-dasharray="26 16"/>
  ${[[10, 80, 70], [90, 60, 90], [370, 70, 80], [430, 90, 60]].map(([x, h, w]) => `<rect x="${x}" y="${150 - h}" width="${w - 14}" height="${h}" fill="#7e8f78"/>`).join("")}
  <g transform="translate(176 24)"><rect width="128" height="30" rx="8" fill="#c2452d"/><text x="64" y="20" text-anchor="middle" font-size="14" font-weight="900" fill="#fff" font-family="Nunito,sans-serif">Thank you!</text></g>
  <g transform="translate(60 44)"><circle r="22" fill="#fff" stroke="#263b24" stroke-width="3"/><path d="M0 0V-14M0 0l6 10" stroke="#263b24" stroke-width="3" stroke-linecap="round"/><text y="38" text-anchor="middle" font-size="11" font-weight="800" fill="#263b24" font-family="Nunito,sans-serif">5:00 AM</text></g>
  <g transform="translate(40 168)"><rect width="90" height="34" rx="4" fill="#3d8b4f"/><circle cx="20" cy="40" r="10" fill="#333"/><circle cx="74" cy="40" r="10" fill="#333"/><path d="M90 10h22" stroke="#555" stroke-width="5"/></g>
  <g transform="translate(140 158)"><circle cx="0" cy="0" r="9" fill="#8d5a34"/><path d="M0 9v26M0 18l-18 4M0 35l-7 18M0 35l7 18" stroke="#e08a1e" stroke-width="6" stroke-linecap="round"/></g>
  <g transform="translate(178 176)"><rect width="26" height="34" rx="3" fill="#2b6fb3"/><rect x="-2" y="-4" width="30" height="6" rx="2" fill="#1f4f80"/></g>
  <g transform="translate(320 156)"><circle cx="0" cy="0" r="9" fill="#c08457"/><path d="M0 9v28M0 37l-7 18M0 37l7 18" stroke="#2b4f9a" stroke-width="7" stroke-linecap="round"/><path d="M-6 12l20 24" stroke="#7a4a10" stroke-width="4"/><rect x="8" y="30" width="22" height="16" rx="3" fill="#7a4a10"/><rect x="-10" y="-12" width="20" height="6" fill="#2b4f9a"/></g>
  <g transform="translate(400 156)"><circle cx="0" cy="0" r="9" fill="#a46b44"/><path d="M0 9v28M0 37l-7 18M0 37l7 18" stroke="#c2452d" stroke-width="7" stroke-linecap="round"/><path d="M0 14l16-20" stroke="#c2452d" stroke-width="5" stroke-linecap="round"/><rect x="10" y="-30" width="26" height="20" fill="#fff" stroke="#555"/>${[-25, -20, -15].map((y) => `<path d="M13 ${y}h20" stroke="#999" stroke-width="2"/>`).join("")}</g>
</svg>`
  },
  concept: {
    intro: "আমাদের চারপাশের পরিশ্রমী মানুষদের পেশা চেনা, তাঁদের কাজের গুরুত্ব বোঝা আর কৃতজ্ঞতা জানানো — সাথে Simple Present আর Simple Past-এর পার্থক্য।",
    cards: [
      ["🧹", "A ও A1: ছয়টি পেশা", "পরিচ্ছন্নতাকর্মী, পোস্টম্যান, নার্স, ওয়েট্রেস, রিকশাচালক আর পত্রিকার হকার — ছবি দেখে পেশা চেনা আর কে কী কাজ করেন তা বলা।"],
      ["🚛", "B: বুলবুলের গল্প", "ঢাকার শংকর এলাকার ময়লা সংগ্রাহক বুলবুল রোজ ভোর পাঁচটায় ওঠেন। তিনি অসুস্থ হলে পুরো এলাকা নোংরা হয়ে যায় — বোঝা যায় তাঁর কাজ কত জরুরি।"],
      ["✍️", "B1–B2: প্রশ্নোত্তর ও রচনা", "বুলবুলের গল্প থেকে প্রশ্নোত্তর, আর যিনি তোমাকে ভালো থাকতে সাহায্য করেন, তাঁকে নিয়ে রচনা।"],
      ["⏱️", "Language Focus ও B3", "রোজকার রুটিন → Simple Present (collects, wakes up)। অতীতের ঘটনা → Simple Past (became, got)। গল্পের verb-গুলোর রূপ বদলানো।"]
    ],
    big: "সব কাজই গুরুত্বপূর্ণ (all jobs are important)। যিনি আমাদের জন্য কাজ করেন, তাঁকে ধন্যবাদ জানানো উচিত — Thanks for your work।"
  },
  steps: [
    { k: "A", t: "ছবি দেখে পেশা চেনো",
      bn: ["বইয়ের ছয়টি ছবিতে ছয়জন কর্মজীবী মানুষ। বাক্সের শব্দ থেকে প্রত্যেকের পেশার নাম বলতে হবে: ঝাড়ু হাতে পরিচ্ছন্নতাকর্মী (cleaner), দরজায় চিঠি দিচ্ছেন পোস্টম্যান, রোগীকে ইনজেকশন দিচ্ছেন নার্স, টেবিলে খাবার পরিবেশন করছেন ওয়েট্রেস, রিকশা চালাচ্ছেন রিকশাচালক, আর কাগজ উঁচিয়ে ধরেছে পত্রিকার হকার।"] },
    { k: "A1", t: "কে কী কাজ করেন — সংলাপ",
      bn: ["প্রশ্নোত্তর আকারে পাঁচটি পেশার কাজ বলা হয়েছে, ফাঁকা জায়গায় বাক্সের শব্দ বসাতে হবে। পরিচ্ছন্নতাকর্মী বাড়ি, অফিস আর রাস্তা পরিষ্কার করেন; হকার প্রতিদিন সকালে পত্রিকা দেন; পোস্টম্যান চিঠি পৌঁছে দেন; রিকশাচালক এক জায়গা থেকে আরেক জায়গায় নিয়ে যান; ওয়েটার রেস্তোরাঁয় খাবার পরিবেশন করেন।"],
      keys: [["What does a postman do?", "একজন পোস্টম্যান কী করেন?"], ["A postman delivers letters to us.", "পোস্টম্যান আমাদের চিঠি পৌঁছে দেন।"]],
      note: "পেশার কাজ সবসময়ের সত্য, তাই Simple Present — আর একবচন subject (a cleaner, a postman) বলে verb-এ s: cleans, delivers, serves।" },
    { k: "B (১ম অংশ)", t: "বুলবুলের রোজকার কাজ",
      bn: ["বুলবুল ঢাকার শংকর এলাকা থেকে ময়লা সংগ্রহ করেন। প্রতিদিন ভোর পাঁচটায় উঠে তিনি রাস্তায় রাস্তায় হাঁটেন। এলাকার মানুষ প্লাস্টিকের বিনে ময়লা রেখে বাড়ির সামনে রেখে দেন, আর বুলবুল দরজায় দরজায় গিয়ে সেগুলো নেন।",
        "কখনো কখনো বিনগুলো খুব নোংরা থাকে, দুর্গন্ধ ছড়ায় — তবু বুলবুল কিছু মনে করেন না। সব ময়লা বের করে নিজের ভ্যানে তোলেন। তিনি বিশ্বাস করেন, সব কাজই গুরুত্বপূর্ণ। এলাকা পরিষ্কার রাখতে তিনি রোজ কঠোর পরিশ্রম করেন।"],
      keys: [["He walks from door to door.", "তিনি দরজায় দরজায় হেঁটে যান।"], ["But Bulbul does not mind.", "কিন্তু বুলবুল কিছু মনে করেন না।"], ["He believes that all jobs are important.", "তিনি বিশ্বাস করেন, সব কাজই গুরুত্বপূর্ণ।"]] },
    { k: "B (২য় অংশ)", t: "বুলবুল অসুস্থ হলে কী হলো",
      bn: ["গত মাসে বুলবুল দুদিন অসুস্থ ছিলেন, ময়লা নিতে আসতে পারেননি। শংকরের মানুষ বিপদে পড়েন — বাড়ির সামনে ময়লার স্তূপ জমে যায়, পুরো এলাকা নোংরা আর অস্বাস্থ্যকর হয়ে ওঠে।",
        "সুস্থ হয়ে বুলবুল আবার এসে সব বিন খালি করেন। তিনি আর অসুস্থ হতে চান না, কারণ বুঝতে পারেন — মাত্র কয়েক দিন কাজ বন্ধ থাকলেই পুরো এলাকা একটা বিশাল ডাস্টবিনে পরিণত হবে।"],
      keys: [["The whole area became dirty and unhygienic.", "পুরো এলাকা নোংরা আর অস্বাস্থ্যকর হয়ে গেল।"], ["The whole area will turn into a big dustbin.", "পুরো এলাকা একটা বড় ডাস্টবিনে পরিণত হবে।"]],
      note: "প্রথম অংশ রোজকার রুটিন — Simple Present (collects, wakes up, walks)। দ্বিতীয় অংশ গত মাসের ঘটনা — Simple Past (was, could not, got, became, came back)।" },
    { k: "B1–B3", t: "কাজগুলো কী চায়",
      bn: ["B1: গল্প থেকে ছয়টি প্রশ্নের উত্তর জোড়ায় বলা। B2: তোমার জীবন সহজ করেন এমন একজন মানুষকে নিয়ে প্রশ্নগুলোর উত্তর দিয়ে রচনা লেখা। B3: বুলবুলের গল্পের সব verb চিহ্নিত করে বর্তমান কালের verb-এর অতীত রূপ আর অতীত কালের verb-এর বর্তমান রূপ লেখা।"] }
  ],
  make: [
    { w: "occupation", bn: "পেশা, জীবিকা", pat: "What is your/his occupation? / by occupation",
      ex: [["Farming is the main occupation in our village.", "আমাদের গ্রামের প্রধান পেশা কৃষি।"], ["What is your father's occupation?", "তোমার বাবার পেশা কী?"]],
      task: "occupation দিয়ে একটি বাক্য লেখো।", model: "My uncle's occupation is fishing." },
    { w: "deliver", bn: "পৌঁছে দেওয়া, বিলি করা", pat: "deliver + something + to + someone",
      ex: [["The postman delivers letters every day.", "পোস্টম্যান প্রতিদিন চিঠি বিলি করেন।"], ["They delivered the parcel to our house.", "তারা পার্সেলটা আমাদের বাসায় পৌঁছে দিল।"]],
      task: "deliver দিয়ে একটি বাক্য লেখো।", model: "A boy delivers milk to our house every morning." },
    { w: "collect", bn: "সংগ্রহ করা", pat: "collect + something + from + place",
      ex: [["Bulbul collects rubbish from Sankar.", "বুলবুল শংকর থেকে ময়লা সংগ্রহ করেন।"], ["I collect old coins.", "আমি পুরনো মুদ্রা জমাই।"]],
      task: "collect দিয়ে একটি বাক্য লেখো।", model: "Our class collected money for the flood victims." },
    { w: "rubbish", bn: "ময়লা, আবর্জনা", pat: "rubbish (uncountable) — put rubbish in the bin",
      ex: [["Don't throw rubbish on the road.", "রাস্তায় ময়লা ফেলো না।"], ["Put the rubbish in the bin.", "ময়লা বিনে ফেলো।"]],
      task: "rubbish দিয়ে একটি উপদেশমূলক বাক্য লেখো।", model: "We should not throw rubbish into the river." },
    { w: "mind", bn: "কিছু মনে করা, আপত্তি করা", pat: "does not mind + noun/verb-ing",
      ex: [["He does not mind the bad smell.", "দুর্গন্ধে তিনি কিছু মনে করেন না।"], ["I don't mind waiting.", "অপেক্ষা করতে আমার আপত্তি নেই।"]],
      task: "mind দিয়ে একটি বাক্য লেখো।", model: "My mother doesn't mind cooking for guests." },
    { w: "unhygienic", bn: "অস্বাস্থ্যকর", pat: "be/become + unhygienic",
      ex: [["Eating street food can be unhygienic.", "রাস্তার খাবার খাওয়া অস্বাস্থ্যকর হতে পারে।"], ["The drain made the area unhygienic.", "নালাটা এলাকাকে অস্বাস্থ্যকর করে তুলেছিল।"]],
      task: "unhygienic দিয়ে একটি বাক্য লেখো।", model: "Dirty water makes the kitchen unhygienic." },
    { w: "fall sick", bn: "অসুস্থ হয়ে পড়া", pat: "Subject + fall(s)/fell + sick",
      ex: [["She fell sick after eating stale food.", "বাসি খাবার খেয়ে সে অসুস্থ হয়ে পড়ল।"], ["Wash your hands so that you don't fall sick.", "হাত ধোও, যাতে অসুস্থ না হও।"]],
      task: "fall sick দিয়ে অতীতের বাক্য লেখো।", model: "Last winter my grandfather fell sick with a cold." },
    { w: "realise", bn: "উপলব্ধি করা, বুঝতে পারা", pat: "Subject + realise(s) + that + sentence",
      ex: [["I realised that I had left my bag.", "বুঝলাম, ব্যাগটা ফেলে এসেছি।"], ["He realises that his work is important.", "তিনি বোঝেন যে তাঁর কাজ গুরুত্বপূর্ণ।"]],
      task: "realise দিয়ে একটি বাক্য লেখো।", model: "After the storm, we realised how important electricity is." }
  ],
  grammar: [
    { t: "Simple Present: রুটিন ও সাধারণ সত্য",
      use: "প্রতিদিনের অভ্যাস, পেশার কাজ আর সাধারণ সত্য বলতে।",
      form: "I/We/You/They + verb\nHe/She/It/একজন ব্যক্তি + verb + s/es",
      pts: ["-s: collect → collects, wake → wakes", "-es: s, sh, ch, x, o-তে শেষ হলে: wash → washes, go → goes", "ব্যঞ্জন + y → ies: carry → carries", "না-বাচক: does not + verb-এর মূলরূপ (does not minds ভুল)"],
      ex: [["Bulbul wakes up at 5 o'clock.", "বুলবুল ভোর পাঁচটায় ওঠেন।"], ["People put their rubbish in bins.", "মানুষ বিনে ময়লা রাখে।"]],
      err: [["He collect rubbish.", "He collects rubbish.", "He-এর পরে s।"], ["He does not minds.", "He does not mind.", "does-এর পরে মূলরূপ।"]],
      drill: [["সঠিক রূপ: The nurse (look) after patients.", "The nurse looks after patients."], ["সঠিক রূপ: A waiter (carry) food to the table.", "A waiter carries food to the table."]] },
    { t: "Simple Past: অতীতের ঘটনা",
      use: "যা অতীতে ঘটে শেষ হয়ে গেছে — last month, yesterday, ago থাকলে।",
      form: "Subject + verb-এর past form (regular: -ed; irregular: আলাদা রূপ)",
      pts: ["regular: collect → collected, walk → walked, realise → realised", "irregular: wake → woke, get → got, become → became, come → came, put → put", "না-বাচক: did not + মূলরূপ; could not + মূলরূপ"],
      ex: [["Last month Bulbul was sick.", "গত মাসে বুলবুল অসুস্থ ছিলেন।"], ["He could not come to collect the rubbish.", "তিনি ময়লা নিতে আসতে পারেননি।"]],
      err: [["Yesterday he collect the bins.", "Yesterday he collected the bins.", "yesterday → past form।"], ["He did not came.", "He did not come.", "did-এর পরে মূলরূপ।"]],
      drill: [["Past form লেখো: wake up, take out, believe, stop", "woke up, took out, believed, stopped"], ["বাক্যটি অতীতে নাও: The area becomes dirty.", "The area became dirty."]] }
  ],
  solve: [
    { k: "A", q: "ছবি দেখে প্রত্যেকের পেশা বলো", ol: true,
      a: ["1. He is a cleaner.", "2. He is a postman.", "3. He is a nurse.", "4. She is a waitress.", "5. He is a rickshaw-puller.", "6. He is a newspaper hawker."],
      note: "ছবির ক্রম বইয়ের পৃষ্ঠা ১৩ অনুযায়ী: ঝাড়ু হাতে, দরজায় চিঠি, ইনজেকশন, খাবার পরিবেশন, রিকশা, পত্রিকা।" },
    { k: "A1", q: "বাক্সের শব্দ বসিয়ে সংলাপ পূর্ণ করো (letters, restaurant, streets, place, morning)", ol: true,
      a: ["A cleaner cleans our houses, offices and streets etc.", "A hawker gives us newspapers every morning.", "A postman delivers letters and other items to us.", "A rickshaw-puller takes us from one place to another.", "A waiter serves food at the restaurant."] },
    { k: "B1", q: "বুলবুলের গল্প থেকে প্রশ্নের উত্তর", ol: true,
      a: ["a) Bulbul wakes up at 5 o'clock every morning.", "b) The people of Sankar put their rubbish in plastic bins and leave them in front of their houses.", "c) Bulbul thinks all jobs are important because every job helps people live well. His own work keeps the whole area clean and healthy.", "d) When Bulbul became sick, he could not collect the rubbish for two days. Piles of rubbish gathered in front of the houses and the whole area became dirty and unhygienic.", "e) If Bulbul falls sick again, the rubbish will not be collected and the whole area will turn into a big dustbin.", "f) I will say, “Thank you very much for your hard work, Bulbul bhai. You keep our area clean. Please take care of your health.”"] },
    { k: "B2", q: "যিনি তোমাকে ভালো থাকতে সাহায্য করেন — রচনা (নমুনা: আমাদের এলাকার নৈশপ্রহরী)",
      a: ["Our Night Guard, Kashem Chacha\nKashem Chacha is the night guard of our road. He guards our houses at night so that we can sleep safely. He starts his work at ten o'clock at night and finishes at six in the morning. He walks up and down the road with a torch and a whistle, and he checks every gate. In the rainy season he wears a raincoat but never stops his round. He likes his job because he feels that people trust him. If he stops working, thieves may enter our houses and we will live in fear. I think his job is very important. He gets little rest, but he never complains. I respect him a lot and I always say thanks for his work."],
      note: "বইয়ের সাতটি প্রশ্নের (a–g) উত্তর ক্রমানুসারে সাজালেই রচনা দাঁড়িয়ে যায়। নিজের এলাকার পরিচ্ছন্নতাকর্মী, দারোয়ান, দুধওয়ালা বা অন্য কাউকে নিয়েও লিখতে পারো।" },
    { k: "B3", q: "গল্পের verb-গুলোর অন্য কালের রূপ (উদাহরণ: wakes up → woke up)",
      a: ["বর্তমান → অতীত: collects → collected, wakes up → woke up, walks → walked, put → put, leave → left, are → were, smell → smelt/smelled, does not mind → did not mind, takes out → took out, puts → put, believes → believed, are → were, works → worked, does not want → did not want, realises → realised, stops → stopped, will turn → would turn",
        "অতীত → বর্তমান: was → is, could not come → cannot come, were → are, got → get, became → becomes, got well → gets well, came back → comes back, collected → collects"],
      note: "put-এর তিন রূপই put (put–put–put)। will-এর অতীত রূপ would।" }
  ],
  more: [
    { k: "১", q: "কে কী করেন? মেলাও:", ol: true,
      items: ["A farmer", "A tailor", "A pilot", "A carpenter", "A fisherman"],
      a: ["grows crops in the field.", "makes clothes.", "flies planes.", "makes furniture with wood.", "catches fish from rivers and the sea."] },
    { k: "২", q: "সঠিক রূপ বসাও:", ol: true,
      items: ["The milkman ___ (come) to our house every morning.", "Yesterday he ___ (not come) because of the rain.", "My mother ___ (thank) him every month.", "Last week our area ___ (become) muddy after the flood."],
      a: ["comes", "did not come", "thanks", "became"] },
    { k: "৩", q: "অনুচ্ছেদ পড়ে উত্তর দাও: “Rehana is a nurse at Kurigram Sadar Hospital. She starts work at 8 a.m. She checks patients' temperature and gives them medicine. Last night there was a road accident. Rehana stayed at the hospital till midnight to help the injured.”", ol: true,
      items: ["What is Rehana's occupation?", "When does she start work?", "What does she do for the patients?", "Why did she stay till midnight last night?"],
      a: ["She is a nurse.", "She starts work at 8 a.m.", "She checks their temperature and gives them medicine.", "She stayed to help the people injured in a road accident."] },
    { k: "৪", q: "একজন কর্মজীবী মানুষকে ধন্যবাদ জানিয়ে ৪–৫ বাক্যের ছোট চিরকুট লেখো (নমুনা)",
      a: ["Dear Postman Uncle,\nThank you for bringing our letters every week, even in the rain. Last month you brought my grandmother's parcel from Sylhet on time. It made her very happy. We are thankful for your hard work.\nRiya, House 12"] }
  ],
  tale: {
    title: "The Day the Rickshaws Stopped", bnTitle: "যেদিন রিকশা থেমে গেল",
    en: ["Arif always went to school by rickshaw. Every morning, Moti Mia waited at the corner of his lane at seven o'clock. Arif got on, and Moti Mia pedalled him to school in fifteen minutes. Arif never thought about it much.",
      "One Monday, there were no rickshaws in the whole town. The rickshaw-pullers had a meeting about the new road rules. Arif had to walk. The road was long and the sun was hot. He reached school forty minutes late, tired and sweaty.",
      "On the way, he saw an old woman with two heavy bags. She was waiting and waiting, but no rickshaw came. A boy with a broken leg was trying to reach the hospital. Arif realised how many people need rickshaw-pullers every day.",
      "The next morning, Moti Mia was back at the corner. \"Salam, Moti Chacha,\" said Arif with a big smile. When they reached the school gate, Arif did something new. He said, \"Thank you for your work, Chacha. Yesterday I understood how hard it is without you.\"",
      "Moti Mia was surprised. Then he smiled so brightly that Arif remembered that smile all day."],
    bn: ["আরিফ সবসময় রিকশায় স্কুলে যেত। প্রতিদিন সকাল সাতটায় মতি মিয়া তার গলির মোড়ে অপেক্ষা করতেন। আরিফ উঠত, আর মতি মিয়া পনেরো মিনিটে তাকে স্কুলে পৌঁছে দিতেন। আরিফ এ নিয়ে কখনো তেমন ভাবেনি।",
      "এক সোমবার পুরো শহরে একটাও রিকশা নেই। নতুন সড়ক-নিয়ম নিয়ে রিকশাচালকদের সভা ছিল। আরিফকে হেঁটে যেতে হলো। রাস্তা লম্বা, রোদও কড়া। চল্লিশ মিনিট দেরিতে, ক্লান্ত আর ঘামে ভেজা হয়ে সে স্কুলে পৌঁছাল।",
      "পথে সে দেখল এক বৃদ্ধা দুটি ভারী ব্যাগ নিয়ে দাঁড়িয়ে — অপেক্ষা করছেন তো করছেনই, রিকশা আসছে না। ভাঙা পা নিয়ে একটা ছেলে হাসপাতালে যেতে চেষ্টা করছিল। আরিফ বুঝল, প্রতিদিন কত মানুষের রিকশাচালকদের দরকার হয়।",
      "পরদিন সকালে মতি মিয়া আবার মোড়ে। \"সালাম, মতি চাচা,\" বড় হাসি দিয়ে বলল আরিফ। স্কুলের গেটে পৌঁছে আরিফ নতুন একটা কাজ করল। বলল, \"আপনার কাজের জন্য ধন্যবাদ, চাচা। কাল বুঝেছি আপনাকে ছাড়া কত কষ্ট।\"",
      "মতি মিয়া অবাক হলেন। তারপর এত উজ্জ্বল হাসলেন যে সারাদিন আরিফের সেই হাসিটা মনে রইল।"],
    words: [["pedal", "প্যাডেল মেরে চালানো"], ["sweaty", "ঘামে ভেজা"], ["realise", "বুঝতে পারা"], ["brightly", "উজ্জ্বলভাবে"]],
    qs: [["How did Arif usually go to school?", "He usually went to school by Moti Mia's rickshaw."], ["Why were there no rickshaws on Monday?", "Because the rickshaw-pullers had a meeting about the new road rules."], ["What problems did Arif see on the way?", "An old woman with heavy bags could not get a rickshaw, and a boy with a broken leg was trying to reach the hospital."], ["What did Arif say to Moti Mia the next day?", "He said, “Thank you for your work, Chacha. Yesterday I understood how hard it is without you.”"], ["বুলবুলের গল্পের সাথে এই গল্পের মিল কোথায়?", "দুই গল্পেই কাজ কয়েক দিন বন্ধ থাকলে মানুষ বিপদে পড়ে — তখনই বোঝা যায় সব কাজই গুরুত্বপূর্ণ।"]],
    link: "বুলবুল দুদিন না আসায় শংকর নোংরা হয়েছিল, আর এখানে একদিন রিকশা না থাকায় শহর থমকে গেল। দুই গল্পের শিক্ষা একটাই: Thanks for your work।"
  }
});

/* ═══════════════ Lesson 6: It Smells Good! ═══════════════ */
if (U[6]) Object.assign(U[6], {
  theme: {
    name: "শনিবারের রান্নাঘর",
    line: "হাঁড়ি থেকে উঠছে মোরগ-পোলাওয়ের সুবাস, বাবার হাতে খুন্তি, দরজায় স্কুলফেরত মিলা — ‘It smells good!’ আর ‘It tastes delicious!’-এর লেসন।",
    pal: { ink: "#b4441c", "ink-2": "#7a2c10", accent: "#3f8f3a", "accent-soft": "#e3f3df", wash: "#fbefe6", stamp: "#3f8f3a" },
    svg: `<svg viewBox="0 0 480 260" role="img" aria-label="উষ্ণ রান্নাঘর: চুলার ওপর বড় হাঁড়ি থেকে ঢেউখেলানো সুবাসের রেখা উঠছে, তার ভেতর লেখা It smells good; পাশে অ্যাপ্রন পরা বাবা খুন্তি হাতে; টেবিলে পোলাওয়ের প্লেট, পাশে বুদবুদে It tastes delicious; দেয়ালঘড়িতে দুপুর দুইটা">
  <rect width="480" height="260" fill="#fff1e4"/><rect y="184" width="480" height="76" fill="#d9a77a"/>
  ${[0, 40, 80, 120, 160, 200, 240, 280, 320, 360, 400, 440].map((x, i) => `<rect x="${x}" y="40" width="40" height="40" fill="${i % 2 ? "#fbe3cf" : "#fff7ef"}"/>`).join("")}
  <g transform="translate(420 30)"><circle r="20" fill="#fff" stroke="#7a2c10" stroke-width="3"/><path d="M0 0V-12M0 0l8-5" stroke="#7a2c10" stroke-width="3" stroke-linecap="round"/><text y="34" text-anchor="middle" font-size="10" font-weight="800" fill="#7a2c10" font-family="Nunito,sans-serif">2:00</text></g>
  <rect x="60" y="150" width="150" height="34" rx="4" fill="#555"/><g fill="#ff7a2f">${[90, 130, 170].map((x) => `<path d="M${x} 150q-6-10 0-16q6 6 0 16z"/>`).join("")}</g>
  <g transform="translate(78 92)"><rect width="114" height="58" rx="8" fill="#9aa3ad"/><rect x="-6" y="-6" width="126" height="10" rx="4" fill="#7c858f"/><rect x="48" y="-16" width="18" height="10" rx="3" fill="#7c858f"/></g>
  <g fill="none" stroke="#c9792f" stroke-width="4" stroke-linecap="round">${[100, 135, 170].map((x) => `<path d="M${x} 80q-12-14 0-28t0-28"/>`).join("")}</g>
  <g transform="translate(26 6)"><rect width="140" height="26" rx="13" fill="#3f8f3a"/><text x="70" y="17" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fff" font-family="Nunito,sans-serif">It smells good!</text></g>
  <g transform="translate(250 104)"><circle cx="0" cy="0" r="12" fill="#a46b44"/><path d="M-12-10q12-14 24 0" fill="#fff"/><path d="M0 12v40M0 52l-8 26M0 52l8 26" stroke="#2b4f9a" stroke-width="8" stroke-linecap="round"/><path d="M-12 18h24v34h-24z" fill="#fff" opacity=".9"/><path d="M0 22l-34 14" stroke="#a46b44" stroke-width="6" stroke-linecap="round"/><path d="M-34 36l-14 4" stroke="#7a2c10" stroke-width="4" stroke-linecap="round"/></g>
  <rect x="300" y="160" width="160" height="12" rx="4" fill="#7a2c10"/><path d="M314 172v40M446 172v40" stroke="#7a2c10" stroke-width="6"/>
  <g transform="translate(360 144)"><ellipse rx="40" ry="10" fill="#fff" stroke="#c9792f" stroke-width="2"/><ellipse cy="-6" rx="28" ry="12" fill="#f5d98f"/><circle cx="-8" cy="-10" r="5" fill="#b4441c"/><circle cx="10" cy="-8" r="4" fill="#3f8f3a"/></g>
  <g transform="translate(306 82)"><rect width="150" height="28" rx="14" fill="#fff" stroke="#b4441c" stroke-width="3"/><text x="75" y="19" text-anchor="middle" font-size="11" font-weight="900" fill="#b4441c" font-family="Nunito,sans-serif">It tastes delicious!</text></g>
</svg>`
  },
  concept: {
    intro: "ইন্দ্রিয়ের অনুভূতি প্রকাশ (smell, taste, look, sound, feel) আর কোন verb সাধারণত -ing নেয় না — এই লেসনের মূল ভাষাজ্ঞান।",
    cards: [
      ["🍲", "A: বাবার রান্নার দিন", "শনিবার বাবার ছুটি, তিনি সবার জন্য বিশেষ খাবার রাঁধেন। স্কুল থেকে ফিরে মিলা সুবাস পেয়ে বলে ‘It smells good!’, আর হাত ধুয়ে খেয়ে বলে ‘It tastes so delicious!’"],
      ["🗣️", "A1–A2: প্রিয় খাবার নিয়ে কথা", "সঙ্গীর সাথে প্রিয় খাবার, কোথায় খাও, কে রাঁধে, স্বাদ কেমন — প্রশ্নোত্তর; আর সঠিক জোর ও স্বরভঙ্গিতে সংলাপ অনুশীলন।"],
      ["👃", "A3: অনুভূতির verb", "smell, see, look, know, like, want — এগুলো সাধারণত continuous রূপে বসে না: It smells sweet. (It is smelling ভুল)"],
      ["👩‍🍳", "A4: শিখা বানুর দিন", "রুটিন → Simple Present (works), আজকের ব্যতিক্রমী কাজ → Present Continuous (is helping, is making), আর অনুভূতি/মনের অবস্থা → Simple Present (loves, wants, hears)।"]
    ],
    big: "অনুভূতি ও মনের অবস্থার verb (stative verbs) — like, love, want, know, see, hear, smell, taste — সাধারণত -ing নেয় না। আর smell/taste/look-এর পরে adjective বসে: It smells good, not well।"
  },
  steps: [
    { k: "A (অনুচ্ছেদ)", t: "শনিবার দুপুর দুটো",
      bn: ["আজ শনিবার। মিলার স্কুল খোলা, কিন্তু শুক্র-শনি বাবার সাপ্তাহিক ছুটি। শনিবারে বাবা মাঝে মাঝে সবার জন্য বিশেষ খাবার রাঁধতে ভালোবাসেন। দুপুর দুটো — মিলার স্কুল থেকে ফেরার সময়। মা টেবিল সাজাচ্ছেন, মিলার ছোট দুই বোন বসার ঘরে খেলছে। কলিংবেল বাজে, মিলা ঘরে ঢোকে।"],
      keys: [["Mother is setting the table.", "মা খাবার টেবিল সাজাচ্ছেন।"], ["The doorbell rings.", "কলিংবেল বাজে।"]],
      note: "অনুচ্ছেদটা ঘটনা যেন এখনই ঘটছে এভাবে বলা: সাধারণ তথ্য Simple Present (rings, comes in), আর চলমান দৃশ্য Present Continuous (is setting, are playing)।" },
    { k: "A (সংলাপ)", t: "বাবার মোরগ-পোলাও",
      bn: ["মিলা মাকে জানায় সে ফিরেছে, বাবা কোথায় জানতে চায়। মা মনে করিয়ে দেন — আজ শনিবার, বাবা রান্নাঘরে। মিলার মনে পড়ে, আজ বাবার রান্নার দিন! সে রান্নাঘরে গিয়ে জিজ্ঞেস করে বাবা কী রাঁধছেন — খুব সুন্দর গন্ধ বেরোচ্ছে।",
        "বাবা জানান, মিলার প্রিয় খাবার মোরগ-পোলাও। মিলা একটু চেখে দেখতে চাইলে বাবা না বলেন — নিয়মটা তো জানোই, আগে হাত ধুয়ে এসো। মিলা অনুরোধ করে আর তাড়াতাড়ি হাত ধুয়ে আসে। বাবা প্লেট দেন, আর খেয়ে মিলা বলে — ‘আহ! কী দারুণ স্বাদ!’"],
      keys: [["What are you cooking today? It smells good!", "আজ কী রান্না করছ? দারুণ গন্ধ বেরোচ্ছে!"], ["You know the rule, don't you?", "নিয়মটা তো জানো, তাই না?"], ["It tastes so delicious!", "এটার স্বাদ খুব মজার!"]],
      note: "‘You know the rule, don't you?’ — বাক্যের শেষে ছোট প্রশ্ন (tag question), উত্তর হ্যাঁ হবে বলে আশা করে বলা।" },
    { k: "A1–A2", t: "প্রিয় খাবারের আলাপ",
      bn: ["A1: সঙ্গীকে চারটি প্রশ্ন করো আর উত্তর দাও — প্রিয় খাবার কী, সাধারণত কোথায় খাও, কে রাঁধে, স্বাদ কেমন। A2: বন্ধুর সাথে A-র সংলাপটি অভিনয় করো; প্রশ্নে আর আবেগের জায়গায় গলার ওঠানামা (intonation) ঠিক রাখো — যেমন ‘It smells good!’ উচ্ছ্বাসে বলা।"] },
    { k: "A3", t: "অনুভূতির verb দিয়ে শূন্যস্থান",
      bn: ["বাক্সে ছয়টি verb: smell, see, look, know, like, want। এগুলো ইন্দ্রিয়, জানা, পছন্দ বা চাওয়া বোঝায় — তাই সাধারণত Simple Present-এ বসে, -ing নয়। subject একবচন হলে s যোগ হবে।"] },
    { k: "A4", t: "শিখা বানুর ব্যতিক্রমী দিন",
      bn: ["শিখা বানু চট্টগ্রামের একটি রেস্তোরাঁয় ওয়েট্রেস — অর্ডার নেন, খাবার পরিবেশন করেন। কিন্তু আজ প্রধান বাবুর্চি হঠাৎ অসুস্থ, তাই তিনি রান্নাঘরে অন্য বাবুর্চিদের সাহায্য করছেন, পুডিং বানাচ্ছেন। বানাতে বানাতে ছেলে প্রিয়মের কথা ভাবছেন — প্রিয়ম পুডিং খুব ভালোবাসে, তাই বাসায় ফিরে তার জন্য একটা বানাতে চান। হঠাৎ কেউ বলে পুডিং হয়ে গেছে, ওভেন থেকে নামাবে কি না; চমকে উঠে তিনি বলেন, হ্যাঁ, নামাও।",
        "প্রতিটি জোড়া থেকে সঠিক verb বাছতে হবে: স্থায়ী পেশা → Simple Present; আজকের বিশেষ কাজ → Present Continuous; ভালোবাসা, চাওয়া, শোনা → Simple Present; ‘thinking of’ (কারও কথা ভাবা — চলমান মানসিক কাজ) → Present Continuous।"] }
  ],
  make: [
    { w: "smell", bn: "গন্ধ পাওয়া / গন্ধ ছড়ানো", pat: "Something + smells + adjective / smells of + noun",
      ex: [["The roses smell sweet.", "গোলাপগুলোর মিষ্টি গন্ধ।"], ["The kitchen smells of fish.", "রান্নাঘরে মাছের গন্ধ।"]],
      task: "তোমার প্রিয় কোনো গন্ধ নিয়ে লেখো।", model: "Rain on dry soil smells wonderful." },
    { w: "taste", bn: "স্বাদ হওয়া / চেখে দেখা", pat: "Something + tastes + adjective",
      ex: [["The pitha tastes sweet.", "পিঠাটা মিষ্টি লাগে।"], ["Taste the soup before adding salt.", "লবণ দেওয়ার আগে স্যুপটা চেখে দেখো।"]],
      task: "কোনো খাবারের স্বাদ বর্ণনা করো।", model: "My grandmother's chicken curry tastes spicy and delicious." },
    { w: "delicious", bn: "সুস্বাদু", pat: "a delicious + food / food + is/tastes + delicious",
      ex: [["We had a delicious lunch.", "আমরা সুস্বাদু দুপুরের খাবার খেলাম।"], ["The mangoes of Rajshahi are delicious.", "রাজশাহীর আম সুস্বাদু।"]],
      task: "delicious দিয়ে একটি বাক্য লেখো।", model: "Hilsa fish fried in mustard oil is really delicious." },
    { w: "look (+ adjective)", bn: "দেখতে … লাগা", pat: "Subject + look(s) + adjective",
      ex: [["You look tired.", "তোমাকে ক্লান্ত দেখাচ্ছে।"], ["The new dress looks great!", "নতুন জামাটা দারুণ লাগছে!"]],
      task: "কাউকে দেখে কেমন লাগছে, লেখো।", model: "My little brother looks happy in his new shoes." },
    { w: "weekly holiday", bn: "সাপ্তাহিক ছুটি", pat: "Friday is + someone's + weekly holiday",
      ex: [["Friday is our weekly holiday.", "শুক্রবার আমাদের সাপ্তাহিক ছুটি।"], ["The shop is closed on its weekly holiday.", "সাপ্তাহিক ছুটির দিনে দোকান বন্ধ থাকে।"]],
      task: "তোমার পরিবারে কার কবে সাপ্তাহিক ছুটি, লেখো।", model: "Friday and Saturday are my mother's weekly holidays." },
    { w: "set the table", bn: "খাবার টেবিল সাজানো", pat: "Subject + set(s)/is setting + the table",
      ex: [["Please set the table for dinner.", "রাতের খাবারের জন্য টেবিল সাজাও।"], ["I set the table every evening.", "আমি প্রতি সন্ধ্যায় টেবিল সাজাই।"]],
      task: "বাসায় তুমি কোন কাজে সাহায্য করো, লেখো।", model: "I help my mother set the table before lunch." },
    { w: "suddenly", bn: "হঠাৎ", pat: "suddenly + verb / Suddenly, + sentence",
      ex: [["Suddenly it started to rain.", "হঠাৎ বৃষ্টি শুরু হলো।"], ["The chief cook suddenly fell ill.", "প্রধান বাবুর্চি হঠাৎ অসুস্থ হয়ে পড়লেন।"]],
      task: "suddenly দিয়ে একটি বাক্য লেখো।", model: "Suddenly the lights went out and everyone shouted." },
    { w: "favourite", bn: "প্রিয়", pat: "my/your + favourite + noun",
      ex: [["Morog polao is Mila's favourite dish.", "মোরগ-পোলাও মিলার প্রিয় খাবার।"], ["Who is your favourite writer?", "তোমার প্রিয় লেখক কে?"]],
      task: "তোমার প্রিয় খাবার নিয়ে লেখো।", model: "My favourite dish is khichuri with beef curry on a rainy day." }
  ],
  grammar: [
    { t: "Stative verbs: যেগুলো সাধারণত -ing নেয় না",
      use: "যে verb কাজ নয়, অবস্থা বা অনুভূতি বোঝায় — ইন্দ্রিয় (see, hear, smell, taste), মন (know, think = মনে করা, believe), অনুভূতি (like, love, hate, want, need)।",
      form: "Subject + stative verb (Simple Present)\nI know him. / She wants a dictionary. / It smells good.",
      pts: ["I know him very well. (I am knowing ✗)", "Rina likes to collect stamps.", "I can see a butterfly. — see-এর সাথে প্রায়ই can বসে।", "ব্যতিক্রম: think of/about = কারও কথা ভাবা → She is thinking of her son. (চলমান মানসিক কাজ)", "ব্যতিক্রম: smell/taste যখন কাজ — Mila is tasting the polao. (চেখে দেখছে)"],
      ex: [["The flower smells sweet.", "ফুলটার মিষ্টি গন্ধ।"], ["She thinks pudding is easy to make.", "তিনি মনে করেন পুডিং বানানো সহজ। (মত)"], ["She is thinking of her son.", "তিনি ছেলের কথা ভাবছেন। (চলমান)"]],
      err: [["I am wanting a pen.", "I want a pen.", "want সাধারণত -ing নেয় না।"], ["It is smelling good.", "It smells good.", "গন্ধ ছড়ানো অর্থে Simple Present।"], ["The food tastes well.", "The food tastes good.", "taste/smell/look-এর পরে adjective (good), adverb (well) নয়।"]],
      drill: [["সঠিক রূপ: This bag (belong) to Tania.", "This bag belongs to Tania."], ["সঠিক রূপ: Listen! Somebody (sing).", "Somebody is singing."], ["ভুল শোধরাও: He is liking mangoes.", "He likes mangoes."]] },
    { t: "Linking verbs + adjective",
      use: "look, smell, taste, sound, feel-এর পরে কেমন লাগছে বোঝাতে adjective বসে।",
      ex: [["The music sounds nice.", "গানটা শুনতে ভালো লাগছে।"], ["The towel feels soft.", "তোয়ালেটা নরম লাগছে।"]],
      drill: [["ঠিক শব্দ: The soup tastes (bad / badly).", "bad"], ["ঠিক শব্দ: You look (beautiful / beautifully) in this sari.", "beautiful"]] }
  ],
  solve: [
    { k: "A1", q: "প্রিয় খাবার নিয়ে প্রশ্নোত্তর (নমুনা)", ol: true,
      a: ["a. What's your favourite food? — My favourite food is beef khichuri.", "b. Where do you usually have it? — I usually have it at home, mostly on rainy days.", "c. Who prepares it? — My mother prepares it.", "d. How does it taste? — It tastes spicy and very delicious."],
      note: "নিজের সত্যিকারের প্রিয় খাবার দিয়ে উত্তর দেবে। স্বাদ বোঝাতে sweet, sour, spicy, salty, delicious, tasty ব্যবহার করো।" },
    { k: "A2", q: "জোর ও স্বরভঙ্গি ঠিক রেখে সংলাপ অনুশীলন",
      a: ["Wh-প্রশ্নে গলা শেষে নামে ↘: What are you cooking today? ↘", "Yes/No প্রশ্নে গলা শেষে ওঠে ↗: Can I try some? ↗", "Tag question-এ নিশ্চিত হলে গলা নামে ↘: You know the rule, don't you? ↘", "উচ্ছ্বাসে মূল শব্দে জোর: It smells GOOD! / It tastes so deLIcious!"] },
    { k: "A3", q: "বাক্সের verb সঠিক রূপে বসাও (smell, see, look, know, like, want)", ol: true,
      a: ["a. I know him very well.", "b. The new dress looks great!", "c. Rina likes to collect stamps.", "d. I can see a butterfly near the flowers.", "e. The flower smells sweet.", "f. Murad wants to buy a dictionary."],
      note: "can-এর পরে verb-এর মূলরূপ (see)। একবচন subject-এ s (looks, likes, smells, wants)।" },
    { k: "A4", q: "শিখা বানুর অনুচ্ছেদে সঠিক verb বাছো", ol: true,
      a: ["works — তাঁর স্থায়ী পেশা", "is helping — আজকের ব্যতিক্রমী কাজ (today)", "is making — এখন চলমান কাজ", "is thinking — ছেলের কথা ভাবা চলছে (think of = চলমান মানসিক কাজ)", "loves — ভালোবাসা stative verb", "wants — চাওয়া stative verb", "hears — শোনা ইন্দ্রিয়ের stative verb", "says — হঠাৎ একবার বলা (গল্প বলার Simple Present)"] }
  ],
  more: [
    { k: "১", q: "বন্ধনী থেকে সঠিক রূপ বাছো:", ol: true,
      items: ["I (know / am knowing) the answer.", "Look! Mother (makes / is making) pitha.", "This cake (tastes / is tasting) sweet.", "We (want / are wanting) to go to Cox's Bazar.", "Shh! Grandfather (sleeps / is sleeping)."],
      a: ["know", "is making", "tastes", "want", "is sleeping"] },
    { k: "২", q: "smell / taste / look / sound / feel দিয়ে বাক্য পূর্ণ করো:", ol: true,
      items: ["The lemon ___ sour.", "Your idea ___ interesting.", "This blanket ___ warm.", "The garden ___ beautiful in spring.", "The fried fish ___ wonderful."],
      a: ["tastes", "sounds", "feels", "looks", "smells"] },
    { k: "৩", q: "সংলাপ পূর্ণ করো:", items: ["Tuhin: Ma, what (a) ___ you cooking?", "Ma: I'm making payesh.", "Tuhin: It (b) ___ wonderful! Can I have some?", "Ma: Not now. You (c) ___ the rule, don't you?", "Tuhin: Yes, first I (d) ___ wash my hands."],
      a: ["(a) are", "(b) smells", "(c) know", "(d) have to / must"] },
    { k: "৪", q: "প্রিয় খাবার নিয়ে ৫–৬ বাক্যের অনুচ্ছেদ লেখো (নমুনা)",
      a: ["My favourite food is bhuna khichuri. My grandmother cooks it on rainy days. It smells wonderful when it is on the stove. We usually eat it at lunch with fried eggs and salad. It tastes spicy and a little sweet. Whenever I smell khichuri, I feel happy."] }
  ],
  tale: {
    title: "The Pitha Contest", bnTitle: "পিঠা প্রতিযোগিতা",
    en: ["Every winter, the people of Chandpur village hold a pitha contest in the school field. This year, Rupa and her brother Shanto wanted to take part with their grandmother's chitoi pitha.",
      "On the morning of the contest, Grandma was busy at the clay oven. Rupa was mixing the rice flour, and Shanto was grating coconut. \"Hmm, it smells good already!\" said Shanto. \"Don't touch it yet,\" Grandma smiled. \"You know the rule. First we finish, then we taste.\"",
      "At the field, there were twenty tables. Some pithas looked like flowers, some looked like little moons. The judge, Mr. Haque, tasted every one. He looked very serious.",
      "When he reached their table, he broke a chitoi pitha and dipped it in date-molasses. He closed his eyes. \"This tastes like my mother's pitha,\" he said softly. \"It feels soft, it smells of fresh rice, and it tastes just right.\"",
      "They did not win the first prize. They won the second. But on the way home, Rupa said, \"The best prize was Mr. Haque's face when he tasted it.\" Grandma laughed. \"That is what good food does,\" she said."],
    bn: ["প্রতি শীতে চাঁদপুর গ্রামের মানুষ স্কুলমাঠে পিঠা প্রতিযোগিতা করে। এ বছর রূপা আর তার ভাই শান্ত দাদির চিতই পিঠা নিয়ে অংশ নিতে চাইল।",
      "প্রতিযোগিতার সকালে দাদি মাটির চুলায় ব্যস্ত। রূপা চালের গুঁড়া মাখছিল, আর শান্ত নারকেল কোরাচ্ছিল। \"উম, এখনই দারুণ গন্ধ বেরোচ্ছে!\" বলল শান্ত। \"এখনই হাত দিয়ো না,\" দাদি হাসলেন। \"নিয়ম তো জানোই — আগে শেষ, তারপর চাখা।\"",
      "মাঠে বিশটা টেবিল। কোনো পিঠা দেখতে ফুলের মতো, কোনোটা ছোট্ট চাঁদের মতো। বিচারক হক সাহেব প্রতিটি চেখে দেখলেন। তাঁকে খুব গম্ভীর দেখাচ্ছিল।",
      "তাদের টেবিলে এসে তিনি একটা চিতই ভেঙে খেজুরের গুড়ে ডুবালেন। চোখ বুজলেন। নরম গলায় বললেন, \"এর স্বাদ আমার মায়ের পিঠার মতো। নরম লাগছে, নতুন চালের গন্ধ, আর স্বাদ একদম ঠিকঠাক।\"",
      "তারা প্রথম পুরস্কার পায়নি, পেয়েছে দ্বিতীয়। কিন্তু বাড়ি ফেরার পথে রূপা বলল, \"সবচেয়ে বড় পুরস্কার ছিল চাখার সময় হক সাহেবের মুখটা।\" দাদি হেসে বললেন, \"ভালো খাবার এটাই করে।\""],
    words: [["grate", "কোরানো (নারকেল)"], ["clay oven", "মাটির চুলা"], ["judge", "বিচারক"], ["date-molasses", "খেজুরের গুড়"]],
    qs: [["Where is the pitha contest held?", "It is held in the school field of Chandpur village."], ["What were Rupa and Shanto doing in the morning?", "Rupa was mixing the rice flour, and Shanto was grating coconut."], ["What did Grandma mean by “You know the rule”?", "She meant they must finish cooking first and then taste it."], ["How did Mr. Haque describe the chitoi pitha? Use his three sense words.", "He said it feels soft, it smells of fresh rice, and it tastes just right."], ["গল্প থেকে দুটি stative verb-এর বাক্য খুঁজে বের করো।", "“It smells good already!” আর “This tastes like my mother's pitha.” (অথবা “You know the rule.”)"]],
    link: "মিলার বাবার মতোই দাদির নিয়ম — আগে কাজ শেষ, তারপর চাখা। আর বিচারকের কথায় এক সাথে feel, smell, taste — Lesson 6-এর অনুভূতির verb।"
  }
});
})();

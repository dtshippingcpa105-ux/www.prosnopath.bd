// ৭ম শ্রেণি English for Today (NCTB, ২০২৬ সংস্করণ) — ইউনিটভিত্তিক শেখার সহায়িকা।
// মূলভাব, উদাহরণ ও অনুশীলন প্রশ্নপাঠের নিজস্ব লেখা; মূল পাঠ শিক্ষার্থী বই থেকে পড়বে।
window.EFT5_BOOK = {
  key: "eft7", cls: "৭ম শ্রেণি", unitLabel: "ইউনিট", peopleLabel: "",
  title: "English for Today · Class Seven (2026)",
  pdf: "https://drive.google.com/file/d/1Wtqc-MSvKsZoXX_oag7tTZpQ_VB8z8DG/view",
  page: "https://nctb.gov.bd",
  units: [
    [1, "Attention, Please", 1], [2, "My Study Guide", 10], [3, "What are Friends for?", 16],
    [4, "People Who Make a Difference", 26], [5, "Great Women to Remember", 48], [6, "Leisure", 55],
    [7, "Games and Sports", 72], [8, "Likes and Dislikes", 86], [9, "Climate Change", 98]
  ]
};
window.EFT5_UNITS = window.EFT5_UNITS || {};
window.EFT5_V = (rows) => rows.map(([w, say, pos, bn, ex, exbn, syn, ant, emoji]) => ({ w, say, pos, bn, ex, exbn, syn: syn || "—", ant: ant || "—", emoji }));

(() => {
  const V = window.EFT5_V, U = window.EFT5_UNITS;

  U[1] = {
    no: 1, title: "Attention, Please", bn: "মনোযোগ দাও: অনুরোধ, নির্দেশ ও ঘোষণা", pages: "১–৯", emoji: "📢",
    goals: ["ভদ্রভাবে অনুরোধ করতে ও অনুরোধের উত্তর দিতে পারব (Can / Could / Will / Would you …?)", "রাস্তার দিক জিজ্ঞেস করতে ও দিক বলে দিতে পারব", "দোকানে, রেস্তোরাঁয় ও স্টেশনে দরকারি কথা বলতে পারব", "ঘোষণা শুনে মূল তথ্য (কোথায়, কখন, কী করতে হবে) বুঝতে ও লিখতে পারব"],
    story: [
      "এই ইউনিটে সাতটি লেসন, প্রতিটি একেকটা জায়গায়: ক্লাসরুম, স্কুলের বাইরে, বাসা, রাস্তা, বইয়ের দোকান, রেস্তোরাঁ আর রেলস্টেশন। সব জায়গাতেই কাজ একটা: মন দিয়ে শোনা আর ভদ্রভাবে কিছু চাওয়া বা বলা।",
      "লেসন ১-এ শিক্ষক নতুন বছরের প্রথম ক্লাসে সবাইকে স্বাগত জানান, প্রতিদিন ইংরেজি বই আনতে আর সহপাঠীদের সাথে ইংরেজিতে কথা বলতে বলেন। লেসন ২-এ বন্ধু আর ভাইবোনেরা একে অন্যের কাছে কলম ধার চায়, অঙ্কে সাহায্য চায়, টিভি বন্ধ করতে বলে; কেউ রাজি হয়, কেউ বিনয়ের সাথে ‘Sorry, I can’t’ বলে।",
      "লেসন ৩-এ রেজা রান্নাঘর গোছাতে মাকে সাহায্য করে: থালাবাসন তুলে রাখা, ঝাড়ু আর মপ-বালতি এনে দেওয়া। লেসন ৪-এ আসিফ এক পথচারীর কাছে রেলস্টেশনের পথ জানতে চায়, আর পথচারী সোজা গিয়ে চৌরাস্তা থেকে বাঁয়ে ঘুরে বড় দালান পেরিয়ে যেতে বলেন।",
      "লেসন ৫–৭ শোনার পাঠ: বইয়ের দোকানে এক ছাত্রী বই কেনে (কোন বই ‘in stock’, কোনটা ‘out of stock’), রেস্তোরাঁয় এক পরিবার খাবারের অর্ডার দেয়, আর রেলস্টেশনে একটি ট্রেনের ঘোষণা হয়—কোন প্ল্যাটফর্মে ট্রেন দাঁড়াবে, টিকিট কোথায় পাওয়া যাবে, কেন টিকিট ছাড়া ভ্রমণ করা যাবে না।"
    ],
    people: [["👩‍🏫", "Teacher", "শিক্ষক", "প্রথম ক্লাস"], ["👦", "Reza", "রেজা", "মাকে সাহায্য"], ["🧑", "Asif", "আসিফ", "স্টেশনের পথ খোঁজে"]],
    sentences: [
      ["Can I borrow your pen, please?", "তোমার কলমটা কি ধার নিতে পারি?", "নিজে কিছু চাইলে Can I …?"],
      ["Could you help me with my maths?", "অঙ্কে একটু সাহায্য করবে?", "Could you = আরও ভদ্র অনুরোধ।"],
      ["Would you give me a hand?", "একটু হাত লাগাবে?", "give a hand = সাহায্য করা।"],
      ["Sorry, I can't. I'm busy now.", "দুঃখিত, পারছি না। এখন ব্যস্ত।", "না বলার ভদ্র ভঙ্গি: Sorry + কারণ।"],
      ["Excuse me! Could you tell me the way to the post office?", "মাফ করবেন! ডাকঘরের পথটা বলবেন?", "অপরিচিত কারও মনোযোগ চাইতে Excuse me।"],
      ["Go along this road and turn left at the crossroads.", "এই রাস্তা ধরে যান, চৌরাস্তায় বাঁয়ে ঘুরুন।", "দিক বলায় আদেশবাচক বাক্য।"]
    ],
    phrasesTitle: "অনুরোধ আর তার উত্তর",
    phrases: [["Yes, of course. Here it is.", "হ্যাঁ, অবশ্যই। এই নাও।"], ["Certainly, I'll do it.", "নিশ্চয়ই, করে দিচ্ছি।"], ["No problem.", "কোনো সমস্যা নেই।"], ["Sorry, I can't.", "দুঃখিত, পারব না।"], ["It's OK. / You're welcome.", "ঠিক আছে / স্বাগতম (ধন্যবাদের উত্তরে)।"], ["Anything else?", "আর কিছু লাগবে?"]],
    vocab: V([
      ["borrow", "BOR-row", "verb", "ধার নেওয়া", "May I borrow your ruler?", "তোমার স্কেলটা ধার নিতে পারি?", "take on loan", "lend", "🤲"],
      ["lend", "LEND", "verb", "ধার দেওয়া", "Can you lend me your notebook?", "তোমার খাতাটা আমাকে ধার দেবে?", "loan", "borrow", "📓"],
      ["untidy", "un-TI-dy", "adjective", "অগোছালো", "My table was untidy, so I cleaned it.", "টেবিলটা অগোছালো ছিল, তাই গুছিয়েছি।", "messy", "tidy", "🧺"],
      ["sweep", "SWEEP", "verb", "ঝাড়ু দেওয়া", "Grandma sweeps the yard every morning.", "দাদি প্রতিদিন সকালে উঠান ঝাড় দেন।", "brush", "", "🧹"],
      ["mop", "MOP", "noun, verb", "মোছার ন্যাতা; মোছা", "Please mop the wet floor.", "ভেজা মেঝেটা মুছে দাও।", "wipe", "", "🪣"],
      ["detergent", "de-TER-gent", "noun", "পরিষ্কারক গুঁড়া/তরল", "Put some detergent in the water.", "পানিতে একটু ডিটারজেন্ট দাও।", "cleaner", "", "🧴"],
      ["crossroads", "CROSS-roads", "noun", "চৌরাস্তা", "The bank is near the crossroads.", "ব্যাংকটা চৌরাস্তার কাছে।", "junction", "", "🚦"],
      ["passer-by", "pass-er-BY", "noun", "পথচারী", "A passer-by showed me the way.", "এক পথচারী আমাকে পথ দেখালেন।", "pedestrian", "", "🚶"],
      ["in stock", "in STOCK", "phrase", "দোকানে মজুত আছে", "The new dictionary is in stock.", "নতুন অভিধানটা দোকানে আছে।", "available", "out of stock", "📚"],
      ["menu", "MEN-u", "noun", "খাবারের তালিকা", "The waiter brought us the menu.", "ওয়েটার আমাদের মেনু এনে দিলেন।", "", "", "📋"],
      ["announcement", "an-NOUNCE-ment", "noun", "ঘোষণা", "Listen to the announcement carefully.", "ঘোষণাটা মন দিয়ে শোনো।", "notice", "", "📢"],
      ["platform", "PLAT-form", "noun", "রেলস্টেশনের প্ল্যাটফর্ম", "The train will arrive at platform 3.", "ট্রেন ৩ নম্বর প্ল্যাটফর্মে আসবে।", "", "", "🚉"],
      ["passenger", "PAS-sen-ger", "noun", "যাত্রী", "Passengers must buy tickets first.", "যাত্রীদের আগে টিকিট কাটতে হবে।", "traveller", "", "🧳"]
    ]),
    rulesIntro: "অনুরোধ করার চারটি সহজ ছাঁচ আর রাস্তার দিক বলার আদেশবাচক বাক্য—এই ইউনিটের মূল ব্যাকরণ।",
    rules: [
      { title: "অনুরোধের ছাঁচ", body: "Can/Will you …? সাধারণ, পরিচিতদের সাথে। Could/Would you …? বেশি ভদ্র, বড়দের বা অপরিচিতদের সাথে। শেষে please দিলে আরও নম্র শোনায়। প্রশ্নের পরে ক্রিয়ার মূল রূপ (base form) বসে।", examples: [["Will you close the door, please?", "পরিচিতকে"], ["Could you show me the way?", "অপরিচিতকে"], ["Would you like some tea?", "কিছু দিতে চাইলে"]] },
      { title: "হ্যাঁ বা না বলা", body: "রাজি হলে: Yes, of course. / Sure. / Certainly. রাজি না হলে সরাসরি No না বলে Sorry, I can't. এবং সাথে ছোট কারণ বলো।", examples: [["Sure. Here you are.", "রাজি"], ["Sorry, I can't. I need it now.", "বিনয়ী না"]] },
      { title: "দিক বলা (Imperative)", body: "পথ বলার সময় বাক্য ক্রিয়া দিয়ে শুরু হয়: go, turn, walk, cross। দরকারি শব্দ: straight, left, right, past, opposite, next to, on your right/left।", examples: [["Go straight and cross the bridge.", "সোজা যাও"], ["Turn right at the mosque.", "ডানে ঘোরো"], ["The school is on your left.", "অবস্থান"]] },
      { title: "উচ্চারণে জোর (stress)", body: "দুই অংশের শব্দে সাধারণত প্রথম অংশে জোর পড়ে: STA-tion, BUILD-ing, CROSS-roads। প্রশ্নে Yes/No উত্তর চাইলে গলার স্বর শেষে ওঠে।", syll: true, examples: [["STA-tion", "স্টেশন"], ["BUILD-ing", "দালান"], ["CROSS-roads", "চৌরাস্তা"]] }
    ],
    practice: {
      blanks: [
        ["___ I borrow your pen, please?", "Can", ["Can", "Do", "Am"]],
        ["Could you ___ me with my homework?", "help", ["help", "helps", "helping"]],
        ["Sorry, I ___. I don't have any money now.", "can't", ["can't", "won't to", "don't can"]],
        ["Go along this road and ___ left at the crossroads.", "turn", ["turn", "turns", "turning"]],
        ["The book you want is out of ___ today.", "stock", ["stock", "store", "shop"]],
        ["Reza brought his mother a ___ to sweep the floor.", "broom", ["broom", "bucket", "plate"]]
      ],
      truefalse: [
        ["In Lesson 1 the teacher asks students to speak English with classmates.", true, ""],
        ["Reza refused to help his mother in the kitchen.", false, "রেজা খুশি মনে সাহায্য করেছে।"],
        ["‘Excuse me’ is a polite way to get someone's attention.", true, ""],
        ["‘Would you …?’ is less polite than ‘Will you …?’", false, "Would you বেশি ভদ্র।"],
        ["At a railway station, passengers should travel only with a ticket.", true, ""]
      ],
      choose: [
        ["Which request is the most polite?", "Could you open the window, please?", ["Could you open the window, please?", "Open the window.", "You open the window."], ""],
        ["Someone says ‘Thank you.’ You reply:", "You're welcome.", ["You're welcome.", "Excuse me.", "Sorry, I can't."], ""],
        ["‘Lend’ is the opposite of ___", "borrow", ["borrow", "give", "keep"], ""],
        ["Where do you wait for a train?", "on the platform", ["on the platform", "in the menu", "at the counter of a bookshop"], ""],
        ["Will you ___ the TV off, please?", "turn", ["turn", "turned", "turning"], "অনুরোধের পরে base form।"],
        ["Which word has stress on the first part?", "STA-tion", ["STA-tion", "de-TER-gent", "an-NOUNCE-ment"], ""]
      ],
      order: ["Hello. Can I help you?", "Can I have a pencil?", "Sure. Anything else?", "Yes. An eraser too.", "Fifteen taka, please."],
      short: [
        ["What does the teacher ask the students to bring every day?", "Their English book.", "প্রতিদিন ইংরেজি বই।"],
        ["How did Reza help his mother?", "He put the pots and plates away and brought her a broom, a mop, a bucket and detergent.", "থালা তুলে রাখা, ঝাড়ু-মপ এনে দেওয়া।"],
        ["What did Asif want to know?", "The way to the railway station.", "রেলস্টেশনের পথ।"],
        ["How do you say no to a request politely?", "Say ‘Sorry, I can't’ and give a short reason.", "Sorry + কারণ।"]
      ],
      write: { prompt: "বাসস্ট্যান্ডে যাত্রীদের জন্য ৪–৫ বাক্যের একটি ঘোষণা লেখো: বাস কোথায় যাবে, কখন ছাড়বে, কোথায় দাঁড়াবে, কী নিয়ম মানতে হবে।", model: ["Attention, please.", "The luxury bus to Sylhet will leave at 9:30 am from counter 4.", "Passengers are requested to get on the bus by 9:15.", "The bus will stop for lunch at 1 pm.", "Please keep your ticket with you during the journey."], help: "শুরু করো: Attention, please. The bus to … will leave at …" }
    },
    tip: "বাসায় একটা ‘অনুরোধ খেলা’ খেলুন: শিশু Could you / Would you দিয়ে পরিবারের কাউকে ছোট কাজ করতে বলবে, আর অন্যজন Sure বা Sorry, I can't দিয়ে উত্তর দেবে। পথে বেরোলে তাকে দিয়ে ইংরেজিতে দিক বলান।"
  };

  U[2] = {
    no: 2, title: "My Study Guide", bn: "অভিধান আর সূচিপত্র ব্যবহার", pages: "১০–১৫", emoji: "📖",
    goals: ["অভিধানে দ্রুত শব্দ খুঁজে বের করতে পারব (বর্ণানুক্রম বুঝে)", "অভিধানের একটি এন্ট্রি থেকে অর্থ, বানান, উচ্চারণ, পদ ও উদাহরণ আলাদা করতে পারব", "বইয়ের সূচিপত্র (Table of Contents) পড়ে অধ্যায়, লেখক ও পৃষ্ঠা খুঁজে পেতে পারব"],
    story: [
      "লেসন ১-এ শিক্ষক ক্লাসে জানতে চান, সবার অভিধান আছে কি না। রূপা আর আনন্দ দুজনেই বলে, অভিধান আছে কিন্তু শব্দ খুঁজতে অনেক সময় লাগে—এত শব্দ, এত চিহ্ন দেখে গুলিয়ে যায়।",
      "শিক্ষক অভিধানের ‘B’ অক্ষরের একটি পাতা দেখান। মোটা অক্ষরের শব্দগুলো (headwords) একটার পর একটা বর্ণানুক্রমে সাজানো: প্রথম অক্ষর মিললে দ্বিতীয় অক্ষর, তারপর তৃতীয় অক্ষর দেখে ক্রম ঠিক হয়। প্রতিটি এন্ট্রিতে থাকে উচ্চারণ, পদ (noun, verb, adj.), অর্থ, উদাহরণ বাক্য, বহুবচন বা ক্রিয়ার রূপ, আর কোনটা ঘরোয়া (informal) বা সংক্ষেপ (abbreviation)।",
      "লেসন ২-এ ক্লাস শেষে আনন্দ রূপাকে বলে, বইয়ের শুরুতে যে ‘Table of Contents’ থাকে, সেটা সে বোঝে না। রূপা বড় বোনের কাছে শিখেছে, তাই সে বুঝিয়ে দিতে রাজি হয়—বন্ধুরা কঠিন জিনিসে একে অন্যকে সাহায্য করে।",
      "তারপর একটি বইয়ের সূচিপত্র দেখানো হয়: বাঁ দিকে অধ্যায়ের নাম ও লেখকের নাম, ডান দিকে পৃষ্ঠা নম্বর। সূচিপত্র দেখে বলা যায় বইয়ে কী কী বিষয় আছে, কে লিখেছেন, আর কোন পৃষ্ঠা খুলতে হবে। নিজের ইংরেজি বইয়ের সূচিপত্র দেখে প্রশ্ন-উত্তর করাই শেষ কাজ।"
    ],
    people: [["👩‍🏫", "Mrs Barua", "মিসেস বড়ুয়া", "শিক্ষক"], ["👧", "Rupa", "রূপা", "বুঝিয়ে দেয়"], ["👦", "Ananda", "আনন্দ", "শিখতে চায়"]],
    sentences: [
      ["Do you know how to look up a word in a dictionary?", "অভিধানে শব্দ কীভাবে খুঁজতে হয় জানো?", "look up = অভিধানে খোঁজা।"],
      ["The words are arranged in alphabetical order.", "শব্দগুলো বর্ণানুক্রমে সাজানো।", "alphabetical order = বর্ণানুক্রম।"],
      ["‘Bag’ comes before ‘bat’ because g comes before t.", "bag আগে আসে, কারণ g আসে t-এর আগে।", "তৃতীয় অক্ষর তুলনা।"],
      ["The table of contents shows the page numbers.", "সূচিপত্রে পৃষ্ঠা নম্বর দেখানো থাকে।", "table of contents = সূচিপত্র।"],
      ["I can explain it to you if you like.", "চাইলে আমি তোমাকে বুঝিয়ে দিতে পারি।", "সাহায্যের প্রস্তাব।"]
    ],
    phrasesTitle: "অভিধানের সংক্ষেপ চিহ্ন",
    phrases: [["n. / noun", "বিশেষ্য"], ["v. / verb", "ক্রিয়া"], ["adj.", "বিশেষণ"], ["pl.", "বহুবচন"], ["[C] / [U]", "গণনাযোগ্য / অগণনাযোগ্য"], ["informal / abbr.", "ঘরোয়া ব্যবহার / সংক্ষিপ্ত রূপ"]],
    vocab: V([
      ["dictionary", "DIC-tion-a-ry", "noun", "অভিধান", "I keep a dictionary on my desk.", "আমি টেবিলে একটা অভিধান রাখি।", "lexicon", "", "📕"],
      ["look up", "LOOK UP", "phrasal verb", "(অভিধানে) খোঁজা", "Look up the word ‘brook’.", "‘brook’ শব্দটা অভিধানে খোঁজো।", "search", "", "🔍"],
      ["alphabetical", "al-pha-BET-i-cal", "adjective", "বর্ণানুক্রমিক", "Write the names in alphabetical order.", "নামগুলো বর্ণানুক্রমে লেখো।", "", "", "🔤"],
      ["definition", "def-i-NI-tion", "noun", "সংজ্ঞা, অর্থ", "Read the definition of the word.", "শব্দটার সংজ্ঞা পড়ো।", "meaning", "", "📝"],
      ["confused", "con-FUSED", "adjective", "বিভ্রান্ত, গুলিয়ে যাওয়া", "I got confused by so many signs.", "এত চিহ্ন দেখে আমি গুলিয়ে ফেললাম।", "puzzled", "clear", "😵"],
      ["abbreviation", "ab-bre-vi-A-tion", "noun", "সংক্ষিপ্ত রূপ", "‘Dr’ is an abbreviation of ‘Doctor’.", "Dr হলো Doctor-এর সংক্ষিপ্ত রূপ।", "short form", "", "✂️"],
      ["plural", "PLU-ral", "noun", "বহুবচন", "The plural of ‘baby’ is ‘babies’.", "baby-এর বহুবচন babies।", "", "singular", "👶"],
      ["contents", "CON-tents", "noun", "সূচিপত্র; ভেতরের বিষয়", "Check the contents before you read.", "পড়ার আগে সূচিপত্র দেখে নাও।", "index", "", "📑"],
      ["chapter", "CHAP-ter", "noun", "অধ্যায়", "This chapter is about rivers.", "এই অধ্যায়টা নদী নিয়ে।", "section", "", "📄"],
      ["organised", "OR-gan-ised", "adjective", "গোছানো, সুশৃঙ্খল", "Our teacher is very organised.", "আমাদের শিক্ষক খুব গোছানো।", "orderly", "disorganised", "🗂️"],
      ["essay", "ES-say", "noun", "প্রবন্ধ, রচনা", "She wrote an essay on trees.", "সে গাছ নিয়ে একটা রচনা লিখল।", "composition", "", "✍️"]
    ]),
    rulesIntro: "বর্ণানুক্রমে সাজানো আর অভিধান-এন্ট্রি পড়া—দুটোই পরীক্ষায় সরাসরি আসে।",
    rules: [
      { title: "বর্ণানুক্রমে সাজানো", body: "প্রথম অক্ষর দেখো। মিলে গেলে দ্বিতীয় অক্ষর, তাও মিললে তৃতীয় অক্ষর। ছোট শব্দটা যদি বড়টার শুরুর অংশ হয় (bat, batch), ছোটটা আগে বসে।", examples: [["bag, bait, bat, batch, bet, book", "সাজানো রূপ"], ["cap, car, cart, cat", "তৃতীয় অক্ষর অনুযায়ী"]] },
      { title: "এন্ট্রির অংশ", body: "একটি এন্ট্রি সাধারণত এভাবে আসে: মোটা অক্ষরে শব্দ → উচ্চারণ /…/ → পদ → অর্থ (১, ২, ৩ নম্বর দিয়ে একাধিক অর্থ) → তির্যক অক্ষরে উদাহরণ বাক্য।", examples: [["baby /ˈbeɪbi/ noun (pl. babies) a very young child", "এন্ট্রির নমুনা (নিজস্ব)"]] },
      { title: "Guide words", body: "অভিধানের প্রতিটি পাতার ওপরে দুটি শব্দ থাকে—পাতার প্রথম ও শেষ শব্দ। যে শব্দ খুঁজছ তা যদি এ দুটির মাঝে পড়ে, তবে সেটা এই পাতাতেই।", examples: [["bag … bat: ‘bake’ এই পাতায় আছে", "মাঝে পড়ে"], ["bag … bat: ‘bed’ এই পাতায় নেই", "পরে পড়ে"]] }
    ],
    practice: {
      blanks: [
        ["Words in a dictionary are arranged in ___ order.", "alphabetical", ["alphabetical", "number", "size"]],
        ["You can ___ up a new word in a dictionary.", "look", ["look", "see", "watch"]],
        ["The plural of ‘baby’ is ___.", "babies", ["babies", "babys", "babyes"]],
        ["The numbers on the right of a contents page show the ___ numbers.", "page", ["page", "phone", "roll"]],
        ["‘BA’ is an ___ of Bachelor of Arts.", "abbreviation", ["abbreviation", "example", "opposite"]],
        ["Rupa learned about the table of contents from her elder ___.", "sister", ["sister", "brother", "teacher"]]
      ],
      truefalse: [
        ["Rupa and Ananda could find words in the dictionary very quickly.", false, "দুজনেরই অনেক সময় লাগত।"],
        ["In a dictionary, ‘bat’ comes before ‘bet’.", true, ""],
        ["A dictionary entry can show a word's part of speech.", true, ""],
        ["The table of contents is usually at the end of a book.", false, "সাধারণত বইয়ের শুরুতে থাকে।"],
        ["Rupa offered to explain the contents page to Ananda.", true, ""]
      ],
      choose: [
        ["Which word comes first in a dictionary?", "bag", ["bag", "bait", "bat"], "তৃতীয় অক্ষর g আগে।"],
        ["Which comes last: bet, book, batch?", "book", ["book", "bet", "batch"], "o আসে e-র পরে।"],
        ["‘[U]’ in a dictionary means ___", "uncountable", ["uncountable", "useful", "unit"], ""],
        ["What does a contents page NOT show?", "the meaning of words", ["the meaning of words", "chapter names", "page numbers"], ""],
        ["‘Confused’ is the opposite of ___", "clear", ["clear", "puzzled", "mixed"], ""],
        ["Mrs Barua is Ananda's favourite ___", "teacher", ["teacher", "writer", "sister"], ""]
      ],
      order: ["Open the dictionary at the first letter of the word.", "Look at the guide words at the top of the page.", "Find the word in alphabetical order.", "Read the meaning and the example sentence."],
      short: [
        ["Why did Rupa and Ananda take a long time to find a word?", "Because they didn't know how to look up a word quickly.", "পদ্ধতি জানত না বলে।"],
        ["How are the words on a dictionary page arranged?", "In alphabetical order.", "বর্ণানুক্রমে।"],
        ["Name three things a dictionary entry tells you.", "Meaning, part of speech and pronunciation (also spelling and examples).", "অর্থ, পদ, উচ্চারণ।"],
        ["What does a table of contents show?", "The topics/chapters, the writers and the page numbers.", "অধ্যায়, লেখক, পৃষ্ঠা।"]
      ],
      write: { prompt: "তোমার ইংরেজি বইয়ের সূচিপত্র দেখে ৪টি বাক্য লেখো: কয়টি ইউনিট, প্রথম ও শেষ ইউনিটের নাম, আর একটি ইউনিট কত পৃষ্ঠা থেকে শুরু।", model: ["My English book has nine units.", "The first unit is ‘Attention, Please’.", "The last unit is ‘Climate Change’.", "Unit 3 starts on page 16."], help: "শুরু করো: My English book has … units." }
    },
    tip: "অভিধান-রেস খেলুন: একটা শব্দ বলবেন, শিশু কত সেকেন্ডে অভিধানে খুঁজে পায় দেখুন। আগে guide word দেখার কৌশল শিখিয়ে দিন—সময় অর্ধেক হয়ে যাবে।"
  };

  U[3] = {
    no: 3, title: "What are Friends for?", bn: "বন্ধু কিসের জন্য?", pages: "১৬–২৫", emoji: "🤝",
    goals: ["পরিচিত ঘটনা (পুরস্কার বিতরণী, স্কুলের প্রথম দিন) নিয়ে প্রশ্ন-উত্তর করতে পারব", "অতীতের ঘটনা Simple Past Tense-এ বলতে ও লিখতে পারব", "গল্প পড়ে সঠিক উত্তর বাছাই ও শব্দের অর্থ মেলাতে পারব", "নিজের অভিজ্ঞতা নিয়ে ছোট রচনা লিখতে পারব"],
    story: [
      "ফারাবি আর ফ্লোরা একই এলাকায় থাকে, দুজনেই সপ্তম শ্রেণিতে পড়ে, তবে আলাদা স্কুলে। লেসন ১-এ ফারাবি তার স্কুলের পুরস্কার বিতরণী অনুষ্ঠানের গল্প বলে: সাজানো মিলনায়তন, টেবিলে সাজানো পুরস্কার, প্রধান অতিথি এক কলেজের অধ্যক্ষ। প্রধান শিক্ষক বার্ষিক প্রতিবেদন পড়েন, অতিথি স্কুলের ফলের প্রশংসা করেন, তারপর পুরস্কার দেন। ফারাবি দুটি পুরস্কার পায়—নিয়মিত উপস্থিতি আর ভালো ফলের জন্য।",
      "লেসন ২–৩-এ ফ্লোরা তার স্কুলের প্রথম দিনের কথা বলে। ছয় বছর বয়সে আগের রাতে উত্তেজনায় ঘুমই হয়নি; সকালে সেরা জামা পরে মায়ের সাথে হেঁটে স্কুলে যায়। মাঠে কাউকে না চিনে একটু ভয় পায়, কিন্তু প্রধান শিক্ষকের প্রশ্নের চমৎকার উত্তর দেয়, তিনি খুশি হয়ে তাকে প্রথম শ্রেণিতে ভর্তি নেন। ক্লাসে সবাই তাকিয়ে থাকায় প্রথমে অস্বস্তি, পরে পাশের দু-তিনজনের সাথে বন্ধুত্ব।",
      "লেসন ৪-এ ফারাবি মন খারাপ করে বসে আছে, চুল এলোমেলো। ফ্লোরা জোর দিয়ে বলে, দুঃখ মনের বোঝার মতো—কাউকে বললে হালকা হয়, চেপে রাখলে ভারী হয়। ফারাবি জানায়, ফুটবল দলের অধিনায়ক বন্ধু হারুন কোনো কারণ না বলেই তাকে আন্তঃশ্রেণি টুর্নামেন্টের দল থেকে বাদ দিয়েছে।",
      "লেসন ৫-এ ফ্লোরা একটা পুরোনো উপদেশের গল্প শোনায়: মরুভূমিতে দুই বন্ধুর ঝগড়ায় একজন অন্যজনকে চড় মারে; আঘাত পাওয়া বন্ধু কথাটা বালিতে লেখে। পরে মরূদ্যানে চোরাবালিতে ডুবতে থাকলে সেই বন্ধুই তাকে বাঁচায়, আর এবার সে কথাটা পাথরে খোদাই করে। কারণ—কষ্টের কথা বাতাসে মুছে যাক, কিন্তু উপকারের কথা চিরকাল থাকুক। শিক্ষা: আঘাত ভুলে যাও, ভালো কাজ মনে রাখো।"
    ],
    people: [["👦", "Farabi", "ফারাবি", "পুরস্কার পেয়েছে"], ["👧", "Flora", "ফ্লোরা", "বন্ধুকে সান্ত্বনা দেয়"], ["⚽", "Harun", "হারুন", "দলের অধিনায়ক"]],
    sentences: [
      ["Yesterday was our school prize-giving day.", "গতকাল আমাদের স্কুলের পুরস্কার বিতরণী ছিল।", "অতীত দিনের কথা: was।"],
      ["The chief guest gave away the prizes.", "প্রধান অতিথি পুরস্কার বিতরণ করলেন।", "give away = বিতরণ করা; gave = past।"],
      ["I couldn't sleep well that night.", "সে রাতে ভালো ঘুম হয়নি।", "couldn't = পারিনি (অতীত)।"],
      ["It took us half an hour to reach the school.", "স্কুলে পৌঁছাতে আধঘণ্টা লাগল।", "It took … to … = সময় লাগা।"],
      ["If you share your sorrow, it becomes lighter.", "দুঃখ ভাগ করলে হালকা হয়।", "If দিয়ে শর্ত।"],
      ["We should forget our hurts but remember good deeds.", "আঘাত ভুলে ভালো কাজ মনে রাখা উচিত।", "গল্পের শিক্ষা; should = উচিত।"]
    ],
    phrasesTitle: "শব্দ আর সমার্থক",
    phrases: [["eminent = famous, respected", "বিশিষ্ট"], ["outstanding = extremely good", "অসাধারণ"], ["recall = remember", "মনে করা"], ["exactly = precisely", "ঠিক ঠিক"], ["chat = friendly talk", "গল্পগুজব"], ["insist = demand firmly", "জোর দিয়ে বলা"]],
    vocab: V([
      ["ceremony", "CER-e-mo-ny", "noun", "অনুষ্ঠান", "The prize-giving ceremony started at 4 pm.", "পুরস্কার বিতরণী বিকেল ৪টায় শুরু হলো।", "function", "", "🎉"],
      ["eminent", "EM-i-nent", "adjective", "বিশিষ্ট, খ্যাতিমান", "An eminent doctor visited our school.", "একজন বিশিষ্ট চিকিৎসক আমাদের স্কুলে এলেন।", "famous", "unknown", "🎖️"],
      ["praise", "PRAISE", "verb", "প্রশংসা করা", "The teacher praised our drawing.", "শিক্ষক আমাদের আঁকার প্রশংসা করলেন।", "admire", "criticise", "👏"],
      ["outstanding", "out-STAND-ing", "adjective", "অসাধারণ", "She got a prize for outstanding results.", "অসাধারণ ফলের জন্য সে পুরস্কার পেল।", "excellent", "poor", "🏆"],
      ["display", "dis-PLAY", "verb", "প্রদর্শন করা, সাজিয়ে রাখা", "The prizes were displayed on a table.", "পুরস্কারগুলো একটা টেবিলে সাজানো ছিল।", "show", "hide", "🖼️"],
      ["recall", "re-CALL", "verb", "মনে করা", "I can recall my first teacher's face.", "আমার প্রথম শিক্ষকের মুখ মনে করতে পারি।", "remember", "forget", "💭"],
      ["nervous", "NER-vous", "adjective", "ঘাবড়ে যাওয়া, অস্থির", "I felt nervous before the test.", "পরীক্ষার আগে ঘাবড়ে গিয়েছিলাম।", "anxious", "calm", "😬"],
      ["stare", "STARE", "verb", "এক দৃষ্টিতে তাকিয়ে থাকা", "Don't stare at strangers.", "অপরিচিতদের দিকে তাকিয়ে থেকো না।", "gaze", "", "👀"],
      ["intelligent", "in-TEL-li-gent", "adjective", "বুদ্ধিমান", "The intelligent girl solved the puzzle.", "বুদ্ধিমান মেয়েটি ধাঁধাটা মেলাল।", "clever", "foolish", "🧠"],
      ["ruffled", "RUF-fled", "adjective", "এলোমেলো (চুল)", "His hair was ruffled by the wind.", "বাতাসে তার চুল এলোমেলো হয়ে গেল।", "messy", "neat", "💇"],
      ["insist", "in-SIST", "verb", "জোর দিয়ে বলা", "Mother insisted that I eat breakfast.", "মা জোর দিলেন যেন আমি নাশতা খাই।", "demand", "", "☝️"],
      ["oasis", "o-A-sis", "noun", "মরূদ্যান", "The travellers rested at an oasis.", "পথিকেরা এক মরূদ্যানে বিশ্রাম নিল।", "", "", "🌴"],
      ["quicksand", "QUICK-sand", "noun", "চোরাবালি", "Quicksand can pull you down.", "চোরাবালি মানুষকে টেনে নিচে নিতে পারে।", "", "", "⏬"],
      ["erase", "e-RASE", "verb", "মুছে ফেলা", "Erase the wrong answer and write again.", "ভুল উত্তর মুছে আবার লেখো।", "rub out", "write", "🧽"],
      ["engrave", "en-GRAVE", "verb", "খোদাই করা", "His name was engraved on the cup.", "কাপটায় তার নাম খোদাই করা ছিল।", "carve", "", "🪨"]
    ]),
    rulesIntro: "পুরো ইউনিট অতীতের গল্প—তাই Simple Past Tense আর Wh-প্রশ্ন সবচেয়ে জরুরি।",
    rules: [
      { title: "Simple Past Tense", body: "অতীতে ঘটে শেষ হওয়া কাজ। নিয়মিত ক্রিয়ায় -ed (start → started), অনিয়মিত ক্রিয়ার আলাদা রূপ (go → went, give → gave, take → took, feel → felt)।", examples: [["The function started on time.", "নিয়মিত"], ["Flora went to school with her mother.", "অনিয়মিত"], ["I felt a bit nervous.", "অনিয়মিত"]] },
      { title: "অতীতের প্রশ্ন: was না did?", body: "বিশেষণ/অবস্থা বা passive হলে was/were: Who was the chief guest? কাজ বোঝালে did + base form: What did the Head Teacher do? did-এর পরে ক্রিয়া আর past হয় না।", examples: [["Where was the function held?", "was"], ["When did the function start?", "did + start"], ["What did Farabi get?", "did + get"]] },
      { title: "It took … to …", body: "কোনো কাজে কত সময় লেগেছিল বলতে: It took + কার + সময় + to + ক্রিয়া।", examples: [["It took me ten minutes to walk home.", "দশ মিনিট লাগল"], ["It took us an hour to finish.", "এক ঘণ্টা লাগল"]] }
    ],
    practice: {
      blanks: [
        ["Farabi got two ___ at the ceremony.", "prizes", ["prizes", "books", "cups"]],
        ["The chief guest was the ___ of PN College.", "Principal", ["Principal", "Head Teacher", "guardian"]],
        ["Flora was ___ years old on her first day at school.", "six", ["six", "seven", "five"]],
        ["It ___ them half an hour to reach the school.", "took", ["took", "takes", "taken"]],
        ["The friend wrote the bad news in the ___.", "sand", ["sand", "stone", "water"]],
        ["‘Recall’ means ___.", "remember", ["remember", "forget", "praise"]]
      ],
      truefalse: [
        ["Farabi and Flora study at the same school.", false, "দুজন আলাদা স্কুলে পড়ে।"],
        ["Flora went to school by rickshaw on her first day.", false, "মায়ের সাথে হেঁটে গিয়েছিল।"],
        ["The Head Teacher was pleased with Flora's answers.", true, ""],
        ["Harun dropped Farabi's name from the football team.", true, ""],
        ["In the story, the friend engraved the good deed on a stone.", true, ""]
      ],
      choose: [
        ["Why was Flora a little afraid on the campus?", "She didn't know anyone there.", ["She didn't know anyone there.", "The school was far away.", "Her mother left her."], ""],
        ["Who took Flora to her class?", "Ms Laila", ["Ms Laila", "her mother", "the Head Teacher"], ""],
        ["‘His hair was ruffled.’ Ruffled means ___", "not combed", ["not combed", "neat and clean", "very long"], ""],
        ["When did the function ___?", "start", ["start", "started", "starts"], "did-এর পরে base form।"],
        ["Your pain becomes ___ if you share it with a friend.", "less heavy", ["less heavy", "heavier", "more painful"], ""],
        ["What is the moral of the desert story?", "Forget hurts, remember good deeds.", ["Forget hurts, remember good deeds.", "Never walk in a desert.", "Always write on stones."], ""]
      ],
      order: ["Two friends quarrelled in the desert.", "One friend slapped the other.", "The hurt friend wrote it in the sand.", "Later his friend saved him from quicksand.", "He engraved that good deed on a stone."],
      short: [
        ["Why did Farabi get prizes?", "For regular attendance and good results in the annual exams.", "নিয়মিত উপস্থিতি ও ভালো ফল।"],
        ["Why couldn't Flora sleep well the night before school?", "Because she was very excited.", "উত্তেজনায়।"],
        ["Why was Farabi sad?", "Because Harun dropped his name from the football team without telling him why.", "দল থেকে বাদ পড়েছিল।"],
        ["Why should we forgive those who hurt us?", "Because holding on to hurt makes us unhappy; forgiving keeps friendship alive.", "নিজের মতো করে লেখো।"]
      ],
      write: { prompt: "তোমার স্কুলের প্রথম দিন নিয়ে ৫ বাক্যের রচনা লেখো: বয়স, স্কুলের নাম, কী পরেছিলে, কার সাথে গিয়েছিলে, কেমন লেগেছিল।", model: ["I first went to school when I was five.", "The name of my school was Shapla Primary School.", "I put on a new blue dress that morning.", "My father took me to school on his bicycle.", "At first I felt shy, but soon I made a new friend."], help: "Simple Past ব্যবহার করো: went, put on, took, felt।" }
    },
    tip: "বালি আর পাথরের গল্পটা শিশুর সাথে আলোচনা করুন: কেউ কখন তাকে কষ্ট দিয়েছে, আর কখন উপকার করেছে? উপকারের ঘটনাগুলো একটা ছোট ‘ধন্যবাদ খাতা’য় ইংরেজিতে লিখে রাখতে বলুন।"
  };
})();

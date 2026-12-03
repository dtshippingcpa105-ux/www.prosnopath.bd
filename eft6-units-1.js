// ৬ষ্ঠ শ্রেণি English for Today (NCTB, ২০২৬ সংস্করণ) — লেসনভিত্তিক শেখার সহায়িকা।
// মূলভাব, উদাহরণ ও অনুশীলন প্রশ্নপাঠের নিজস্ব লেখা; মূল পাঠ শিক্ষার্থী বই থেকে পড়বে।
window.EFT5_BOOK = {
  key: "eft6", cls: "৬ষ্ঠ শ্রেণি", unitLabel: "লেসন", peopleLabel: "",
  title: "English for Today · Class Six (2026)",
  pdf: "https://drive.google.com/file/d/1MsLUFdmZoZ8qKSVH74rpXm-wQCHEESiB/view",
  page: "https://nctb.gov.bd/pages/static-pages/695b987ac4774958d7b7040b",
  units: [
    [1, "Going to a New School", 1], [2, "Congratulations! Well Done!", 4], [3, "At a Railway Station", 7], [4, "Where are You From?", 9],
    [5, "Thanks for Your Work", 13], [6, "It Smells Good!", 17], [7, "Holding Hands", 19], [8, "Grocery Shopping", 21],
    [9, "Health is Wealth", 28], [10, "Remedies: Modern and Traditional", 33], [11, "Are You Listening?-1", 37], [12, "An Unseen Beauty of Bangladesh", 39],
    [13, "Our Pride", 42], [14, "The Lion's Mane", 46], [15, "An Old People's Home", 49], [16, "Boats Sail on the Rivers", 52],
    [17, "Are You Listening?-2", 53], [18, "Make Your Snacks", 56], [19, "Stop, Look and Listen", 60], [20, "Hason Raja: The Mystic Bard", 61],
    [21, "Wonders of the World-1", 63], [22, "Wonders of the World-2", 65], [23, "We Live in a Global Village", 68], [24, "Our Wage Earners", 71],
    [25, "The Concert for Bangladesh", 75], [26, "Buying Clothes", 78], [27, "Andre", 83], [28, "Are You Listening?-3", 84],
    [29, "Taking a Test", 86], [30, "What Should We Do?", 88], [31, "Too Much or Too Little Water", 90], [32, "An Invitation for Robin", 92],
    [33, "The Garden", 94]
  ]
};
window.EFT5_UNITS = window.EFT5_UNITS || {};
window.EFT5_V = (rows) => rows.map(([w, say, pos, bn, ex, exbn, syn, ant, emoji]) => ({ w, say, pos, bn, ex, exbn, syn: syn || "—", ant: ant || "—", emoji }));

(() => {
  const V = window.EFT5_V, U = window.EFT5_UNITS;

  U[1] = {
    no: 1, title: "Going to a New School", bn: "নতুন স্কুলে যাওয়া", pages: "১–৩", emoji: "🏫",
    goals: ["নিজের সম্পর্কে ইংরেজিতে ছোট ছোট বাক্যে বলতে ও লিখতে পারব", "অনুভূতির শব্দ (happy, frightened, thrilled) চিনে মেলাতে পারব", "স্কুলের প্রথম দিন নিয়ে অনুচ্ছেদ লিখতে পারব", "বিরাম চিহ্ন (! ? .) কেন বসে, বুঝতে পারব"],
    story: [
      "তরুণ মা-বাবার সাথে নতুন শহরে এসে নতুন স্কুলে ভর্তি হয়েছে। নতুন শিক্ষক তাকে একটা ফরম দেন, যাতে সে নিজের সম্পর্কে লেখে: নাম, বয়স, চেহারা, কিসে পারদর্শী, শখ, কী পছন্দ আর কী অপছন্দ।",
      "তরুণ লেখে, সে ফুটবল খেলায় আর ছবি আঁকায় ভালো; ডাকটিকিট জমানো আর বই পড়া তার শখ; কমিক বই আর বাদাম পছন্দ, কিন্তু কোমল পানীয় একদম না।",
      "এরপর আছে স্কুলের প্রথম দিনের কথা: বাবার সাথে রিকশায় স্কুলে আসা, গেটে বিদায়, তারপর নতুন পরিবেশে কেমন লেগেছিল—শুরুতে একটু ভয়, পরে আনন্দ।",
      "পাঠের শেষে কেট গ্রিনঅ্যাওয়ের একটা ছোট্ট আনন্দের কবিতা আছে: স্কুল ছুটি হলে খেলা শুরু, কে আগে দৌড়াবে, কে জোরে হাসবে! এতে বিস্ময়চিহ্ন, প্রশ্নচিহ্ন আর দাঁড়ির ব্যবহার দেখানো হয়েছে।"
    ],
    people: [["👦", "Tarun", "তরুণ", "ফুটবল, আঁকা, ডাকটিকিট"]],
    sentences: [
      ["My name is Tarun Chowdhury.", "আমার নাম তরুণ চৌধুরী।", "নিজের পরিচয়ের প্রথম বাক্য।"],
      ["I am eleven years old.", "আমার বয়স এগারো বছর।", "বয়স বলতে … years old।"],
      ["I am good at drawing.", "আমি ছবি আঁকায় ভালো।", "good at + ing / বিশেষ্য।"],
      ["My hobby is collecting stamps.", "আমার শখ ডাকটিকিট জমানো।", "hobby = শখ।"],
      ["I don't like soft drinks.", "আমি কোমল পানীয় পছন্দ করি না।", "don't like = পছন্দ করি না।"]
    ],
    phrasesTitle: "অনুভূতির শব্দ আর সমার্থক",
    phrases: [["interesting = amusing", "মজার"], ["frightened = afraid", "ভীত"], ["happy = glad", "খুশি"], ["excited = thrilled", "রোমাঞ্চিত"], ["warmly = lovingly", "আন্তরিকভাবে"]],
    vocab: V([
      ["form", "FORM", "noun", "ফরম", "Fill in the admission form.", "ভর্তির ফরম পূরণ করো।", "", "", "📝"],
      ["hobby", "HOB-by", "noun", "শখ", "Gardening is my mother's hobby.", "বাগান করা আমার মায়ের শখ।", "pastime", "", "🎨"],
      ["collect", "col-LECT", "verb", "জমানো, সংগ্রহ করা", "I collect old coins.", "আমি পুরোনো মুদ্রা জমাই।", "gather", "scatter", "🪙"],
      ["interesting", "IN-ter-est-ing", "adjective", "মজার, আকর্ষণীয়", "It was an interesting day.", "দিনটা মজার ছিল।", "amusing", "boring", "🤩"],
      ["frightened", "FRIGHT-ened", "adjective", "ভীত", "The kitten was frightened of the dog.", "বিড়ালছানাটা কুকুর দেখে ভয় পেল।", "afraid, scared", "brave", "😨"],
      ["excited", "ex-CI-ted", "adjective", "রোমাঞ্চিত, উত্তেজিত", "We were excited about the trip.", "সফর নিয়ে আমরা উত্তেজিত ছিলাম।", "thrilled", "bored", "🤗"],
      ["warmly", "WARM-ly", "adverb", "আন্তরিকভাবে", "The teacher greeted us warmly.", "শিক্ষক আমাদের আন্তরিকভাবে স্বাগত জানালেন।", "lovingly", "coldly", "🤝"],
      ["shy", "SHY", "adjective", "লাজুক", "The new boy was a little shy.", "নতুন ছেলেটা একটু লাজুক ছিল।", "timid", "bold", "🙈"],
      ["punctuation", "punc-tu-A-tion", "noun", "বিরাম চিহ্ন", "Use correct punctuation in your writing.", "লেখায় সঠিক বিরাম চিহ্ন ব্যবহার করো।", "", "", "❗"]
    ]),
    rulesIntro: "নিজের পরিচয় লিখতে Simple Present Tense, আর লেখায় ঠিক বিরাম চিহ্ন লাগে।",
    rules: [
      { title: "নিজের পরিচয়", body: "নাম, বয়স, চেহারা, দক্ষতা, শখ, পছন্দ-অপছন্দ—এই ক্রমে বললে পরিচয় গোছানো হয়।", examples: [["I have black eyes and black hair.", "চেহারা"], ["I am good at singing.", "দক্ষতা"], ["I like to read storybooks.", "পছন্দ"]] },
      { title: "বিরাম চিহ্ন", body: "দাঁড়ি (.) সাধারণ বাক্যের শেষে, প্রশ্নচিহ্ন (?) প্রশ্নের শেষে, বিস্ময়চিহ্ন (!) আনন্দ, বিস্ময় বা জোরালো অনুভূতিতে।", examples: [["School is over.", "দাঁড়ি"], ["Who will run fastest?", "প্রশ্নচিহ্ন"], ["What fun!", "বিস্ময়চিহ্ন"]] }
    ],
    practice: {
      blanks: [
        ["Tarun has moved to a new ___ with his parents.", "city", ["city", "village", "country"]],
        ["He is good at playing football and ___.", "drawing", ["drawing", "singing", "cooking"]],
        ["His hobbies are collecting ___ and reading.", "stamps", ["stamps", "coins", "shells"]],
        ["He does not like any kind of soft ___.", "drinks", ["drinks", "toys", "books"]],
        ["He went to school with his father in a ___.", "rickshaw", ["rickshaw", "bus", "boat"]],
        ["‘Frightened’ means ___.", "afraid", ["afraid", "glad", "amusing"]]
      ],
      truefalse: [
        ["Tarun is eleven years old.", true, ""],
        ["Tarun likes soft drinks very much.", false, "সে কোমল পানীয় একদম পছন্দ করে না।"],
        ["Tarun's teacher gave him a form to fill in.", true, ""],
        ["Tarun went to school alone on the first day.", false, "বাবার সাথে রিকশায় গিয়েছিল।"],
        ["In the poem, the children play after school.", true, ""]
      ],
      choose: [
        ["Which is the synonym of ‘happy’?", "glad", ["glad", "afraid", "lovingly"], ""],
        ["Which is the synonym of ‘excited’?", "thrilled", ["thrilled", "amusing", "afraid"], ""],
        ["Which mark ends a question?", "?", ["?", "!", "."], ""],
        ["‘What a beautiful garden___’ needs ___", "!", ["!", "?", ","], "বিস্ময় প্রকাশে।"],
        ["I am good ___ playing chess.", "at", ["at", "in", "on"], "good at।"],
        ["Which sentence is correct?", "My hobby is reading.", ["My hobby is reading.", "My hobby are reading.", "My hobby reading is."], ""]
      ],
      order: ["My name is Tarun.", "I am good at drawing.", "My hobby is collecting stamps.", "I like to read comic books."],
      short: [
        ["Why did Tarun go to a new school?", "Because he moved to a new city with his parents.", "পরিবারের সাথে নতুন শহরে এসেছে বলে।"],
        ["What is Tarun good at?", "He is good at playing football and drawing.", "ফুটবল আর আঁকা।"],
        ["What are his hobbies?", "Collecting stamps and reading.", "ডাকটিকিট জমানো আর পড়া।"],
        ["How did you feel on your first day at school?", "I felt … because … (নিজের উত্তর)", "নিজের অনুভূতি লেখো।"]
      ],
      write: { prompt: "স্কুলে তোমার প্রথম দিন কেমন লেগেছিল আর কেন—৪টি বাক্যে লেখো।", model: ["My first day at school was exciting.", "My mother took me to school.", "At first, I felt a little shy.", "But my teacher greeted me warmly and I made a new friend."], help: "শুরু করো: My first day at school was …" }
    },
    tip: "শিশুকে দিয়ে নিজের একটা ‘About Me’ কার্ড বানান: নাম, বয়স, শখ, পছন্দ-অপছন্দ ইংরেজিতে। তারপর পরিবারের অন্য কারও জন্যও একটা বানাক।"
  };

  U[2] = {
    no: 2, title: "Congratulations! Well Done!", bn: "অভিনন্দন! দারুণ!", pages: "৪–৬", emoji: "🎉",
    goals: ["ভালো খবরে অভিনন্দন জানাতে পারব", "খারাপ খবরে সহানুভূতি জানাতে পারব", "ছোট কথোপকথনে অংশ নিতে পারব"],
    story: [
      "লিলি ঢাকায় পড়ে, মা-বাবা থাকেন টাঙ্গাইলে। ইংরেজি পরীক্ষায় A পেয়ে সে বাবাকে ফোন করে; বাবা বলেন, ‘Well done!’ আর গর্ব প্রকাশ করেন।",
      "লোকগানের শিল্পী রাহুলের লালনের গানের নতুন অ্যালবাম জনপ্রিয় হয়েছে; বন্ধু নিনা অভিনন্দন জানায়। মানজুর স্বাধীনতা দিবসের আন্তঃস্কুল রচনা প্রতিযোগিতায় প্রথম হলে রাজ বলে, ‘That's marvelous!’",
      "আবার খারাপ খবরও আসে: সুজনের ফ্লু হয়েছিল, মানিক বাবার দেওয়া প্রিয় কলম হারিয়েছে, মুনিরা গণিতে খারাপ করেছে। বন্ধুরা বলে ‘I'm sorry to hear that’ বা ‘That's bad luck’, আর সাহস দেয়।",
      "শিক্ষা: ভালো খবরে আনন্দ ভাগ করো, খারাপ খবরে পাশে দাঁড়াও—ছোট্ট ইংরেজি বাক্যেই তা বলা যায়।"
    ],
    sentences: [
      ["Congratulations!", "অভিনন্দন!", "কেউ ভালো কিছু অর্জন করলে।"],
      ["Well done! I'm proud of you.", "দারুণ! তোমার জন্য আমি গর্বিত।", ""],
      ["That's marvelous!", "এটা তো চমৎকার!", "marvelous = অসাধারণ।"],
      ["I'm sorry to hear that.", "এটা শুনে খারাপ লাগল।", "খারাপ খবরে সহানুভূতি।"],
      ["I know you'll do better next time.", "জানি, পরের বার তুমি আরও ভালো করবে।", "সাহস দেওয়া।"]
    ],
    phrasesTitle: "কোন খবরে কী বলব",
    phrases: [["Good news → Congratulations! / Well done! / Great!", "ভালো খবরে"], ["Reply → Thanks. / Thank you.", "উত্তরে ধন্যবাদ"], ["Bad news → I'm sorry to hear that.", "খারাপ খবরে"], ["Bad luck → That's bad luck!", "দুর্ভাগ্যে"], ["Cheer up → Don't worry, you'll do better.", "সাহস দেওয়া"]],
    vocab: V([
      ["congratulate", "con-GRAT-u-late", "verb", "অভিনন্দন জানানো", "We congratulated Rimi on her result.", "আমরা রিমিকে তার ফলাফলের জন্য অভিনন্দন জানালাম।", "praise", "", "🎊"],
      ["proud", "PROUD", "adjective", "গর্বিত", "Parents feel proud of good children.", "ভালো সন্তানের জন্য মা-বাবা গর্বিত হন।", "pleased", "ashamed", "🏅"],
      ["album", "AL-bum", "noun", "গানের সংকলন; ছবির খাতা", "She keeps old photos in an album.", "তিনি পুরোনো ছবি অ্যালবামে রাখেন।", "collection", "", "💿"],
      ["hit", "HIT", "noun", "দারুণ জনপ্রিয় কিছু", "The new song is a hit.", "নতুন গানটা দারুণ জনপ্রিয়।", "success", "flop", "🔥"],
      ["generation", "gen-er-A-tion", "noun", "প্রজন্ম", "The young generation loves technology.", "তরুণ প্রজন্ম প্রযুক্তি ভালোবাসে।", "age group", "", "👨‍👩‍👧"],
      ["competition", "com-pe-TI-tion", "noun", "প্রতিযোগিতা", "I took part in the essay competition.", "আমি রচনা প্রতিযোগিতায় অংশ নিলাম।", "contest", "", "🏆"],
      ["marvelous", "MAR-vel-ous", "adjective", "চমৎকার, অসাধারণ", "What a marvelous painting!", "কী চমৎকার ছবি!", "wonderful", "awful", "✨"],
      ["flu", "FLU", "noun", "ফ্লু, সর্দি-জ্বর", "He stayed home with the flu.", "ফ্লুর কারণে সে বাসায় ছিল।", "influenza", "", "🤧"],
      ["luck", "LUCK", "noun", "ভাগ্য", "Good luck in your exam!", "পরীক্ষার জন্য শুভকামনা!", "fortune", "", "🍀"]
    ]),
    rulesIntro: "দৈনন্দিন কথায় কিছু বাঁধা বুলি (routine expressions) আছে, যেগুলো ঠিক জায়গায় বললে কথা স্বাভাবিক শোনায়।",
    rules: [
      { title: "ভালো খবরে", body: "Congratulations! / Well done! / That's wonderful! / Great! বলি; অন্যজন উত্তরে Thanks বলে।", examples: [["A: I've won the first prize!", "খবর"], ["B: Congratulations!", "অভিনন্দন"], ["A: Thank you.", "উত্তর"]] },
      { title: "খারাপ খবরে", body: "I'm sorry to hear that. / That's bad luck. বলি, চাইলে সাহসও দিই।", examples: [["A: I've lost my pen.", "খবর"], ["B: Oh, I'm so sorry!", "সহানুভূতি"]] }
    ],
    practice: {
      blanks: [
        ["Lily got an A in her ___ test.", "English", ["English", "Math", "Science"]],
        ["Rahul's new album of ___'s songs is a hit.", "Lalon", ["Lalon", "Tagore", "Nazrul"]],
        ["Manzoor won the ___ prize.", "first", ["first", "second", "third"]],
        ["Sujan had the ___.", "flu", ["flu", "fun", "fan"]],
        ["Manik lost the ___ his father gave him.", "pen", ["pen", "watch", "bag"]],
        ["When we hear bad news we say, ‘I'm ___ to hear that.’", "sorry", ["sorry", "glad", "proud"]]
      ],
      truefalse: [
        ["Lily's parents live in Tangail.", true, ""],
        ["Rahul sings modern songs only.", false, "সে লোকগান গায়।"],
        ["Manzoor took part in an essay competition.", true, ""],
        ["Munira passed her math test with good marks.", false, "সে গণিতে খারাপ করেছিল।"],
        ["We usually say ‘Thanks’ after someone congratulates us.", true, ""]
      ],
      choose: [
        ["Your friend has won a prize. You say: ___", "Congratulations!", ["Congratulations!", "That's bad luck.", "I'm sorry."], ""],
        ["Your friend has been ill. You say: ___", "I'm sorry to hear that.", ["I'm sorry to hear that.", "Well done!", "Great!"], ""],
        ["Someone congratulates you. You say: ___", "Thank you.", ["Thank you.", "Sorry.", "Bad luck."], ""],
        ["Your team lost the match. Your friend says: ___", "That's bad luck!", ["That's bad luck!", "Marvelous!", "Well done!"], ""],
        ["‘Hit’ in ‘The album is a hit’ means ___.", "a big success", ["a big success", "to strike", "a mistake"], ""],
        ["Your friend is selected for a TV programme. You say: ___", "That's wonderful!", ["That's wonderful!", "Bad luck!", "I'm sorry."], ""]
      ],
      order: ["Well done, I'm proud of you!", "I'm sorry to hear that.", "That's bad luck!", "I know you will do better next time."],
      short: [
        ["Why did Lily call her father?", "To tell him she got an A in her English test.", "ইংরেজিতে A পাওয়ার খবর দিতে।"],
        ["What did Manzoor win?", "He won the first prize in an essay competition.", "রচনা প্রতিযোগিতায় প্রথম পুরস্কার।"],
        ["Why didn't Sujan come to school?", "Because he had the flu.", "ফ্লু হয়েছিল।"],
        ["What would you say to someone who lost a match?", "That's bad luck! You'll win next time.", "সাহস দেওয়া।"]
      ],
      write: { prompt: "একজন বন্ধুর ভালো খবরে অভিনন্দন জানিয়ে ৪ লাইনের একটা ছোট কথোপকথন লেখো।", model: ["A: I've got the first prize in drawing!", "B: Wow! Congratulations!", "A: Thanks a lot.", "B: You really deserve it."], help: "Congratulations / Well done / Thanks ব্যবহার করো।" }
    },
    tip: "পরিবারে সারাদিনের ভালো-খারাপ খবর নিয়ে ইংরেজিতে ছোট খেলা খেলুন: একজন খবর বলবে, শিশু ঠিক বাক্য দিয়ে উত্তর দেবে।"
  };

  U[3] = {
    no: 3, title: "At a Railway Station", bn: "রেলস্টেশনে", pages: "৭–৮", emoji: "🚉",
    goals: ["রেলস্টেশনের বর্ণনা পড়ে নিজের ভাষায় বলতে পারব", "বিপরীত শব্দ মেলাতে পারব", "কোনো ভিড়ের জায়গায় কী দেখেছি, তা বর্ণনা করতে পারব"],
    story: [
      "বক্তা তার বন্ধু সাজ্জাদকে বিদায় দিতে রেলস্টেশনে আসে; সাজ্জাদ ঢাকায় বড় বোনের বাসায় যাচ্ছে।",
      "স্টেশন ভিড়ে ঠাসা: টিকিট কাউন্টারে লম্বা লাইন, কুলিরা মাল টানছে, হকাররা হাঁকডাক করছে, যাত্রীরা ব্যস্ত।",
      "দুই বন্ধু খবরের কাগজের স্টলের পাশে দাঁড়িয়ে গল্প করে আর চারপাশ দেখে। ট্রেন হুইসেল দিলে সাজ্জাদ স্যুটকেস তুলে নেয়, তারা একে অপরকে বিদায় জানায়।"
    ],
    sentences: [
      ["I came to see my friend off.", "আমি বন্ধুকে বিদায় দিতে এসেছি।", "see off = বিদায় দিতে আসা।"],
      ["The station was very crowded.", "স্টেশনটা খুব ভিড়ে ঠাসা ছিল।", "crowded = ভিড়।"],
      ["There was a long line at the ticket counter.", "টিকিট কাউন্টারে লম্বা লাইন ছিল।", ""],
      ["The train whistled and started to leave.", "ট্রেন হুইসেল দিয়ে ছাড়তে শুরু করল।", ""],
      ["We said goodbye to each other.", "আমরা একে অপরকে বিদায় জানালাম।", ""]
    ],
    phrasesTitle: "বিপরীত শব্দের জোড়া",
    phrases: [["see off ↔ receive", "বিদায় দেওয়া ↔ অভ্যর্থনা"], ["long ↔ short", "লম্বা ↔ ছোট"], ["quiet ↔ busy", "শান্ত ↔ ব্যস্ত"], ["heavy ↔ light", "ভারী ↔ হালকা"], ["pick up ↔ drop", "তোলা ↔ ফেলা"]],
    vocab: V([
      ["station", "STA-tion", "noun", "স্টেশন", "We waited at the bus station.", "আমরা বাসস্টেশনে অপেক্ষা করলাম।", "terminal", "", "🚉"],
      ["crowded", "CROWD-ed", "adjective", "ভিড়ে ঠাসা", "The market is crowded before Eid.", "ঈদের আগে বাজার ভিড়ে ঠাসা থাকে।", "packed", "empty", "👥"],
      ["counter", "COUN-ter", "noun", "কাউন্টার", "Buy tickets from the counter.", "কাউন্টার থেকে টিকিট কেনো।", "desk", "", "🎫"],
      ["porter", "POR-ter", "noun", "কুলি", "The porter carried our bags.", "কুলি আমাদের ব্যাগ বয়ে নিল।", "carrier", "", "🧳"],
      ["stall", "STALL", "noun", "ছোট দোকান, স্টল", "He bought a newspaper from the stall.", "সে স্টল থেকে একটা পত্রিকা কিনল।", "kiosk", "", "📰"],
      ["whistle", "WHIS-tle", "verb", "হুইসেল দেওয়া", "The referee whistled to start the game.", "রেফারি হুইসেল দিয়ে খেলা শুরু করলেন।", "", "", "😗"],
      ["suitcase", "SUIT-case", "noun", "স্যুটকেস", "Pack your clothes in the suitcase.", "স্যুটকেসে কাপড় গুছিয়ে নাও।", "luggage", "", "💼"],
      ["receive", "re-CEIVE", "verb", "অভ্যর্থনা জানানো, গ্রহণ করা", "We went to the airport to receive Uncle.", "আমরা চাচাকে আনতে বিমানবন্দরে গেলাম।", "welcome", "see off", "🤗"]
    ]),
    rulesIntro: "কোনো জায়গার বর্ণনা দিতে Simple Past আর Past Continuous খুব কাজে লাগে।",
    rules: [
      { title: "There was / There were", body: "কোথাও কী ছিল বলতে একবচনে There was, বহুবচনে There were।", examples: [["There was a long line.", "একটা লাইন"], ["There were many people.", "অনেক মানুষ"]] },
      { title: "Past Continuous", body: "অতীতে কোনো সময় চলমান কাজ বোঝাতে was/were + verb-ing।", examples: [["We were sitting at the station.", "বসে ছিলাম"], ["Hawkers were shouting.", "হাঁকছিল"]] }
    ],
    practice: {
      blanks: [
        ["Sajjad was going to his elder ___'s house.", "sister", ["sister", "uncle", "friend"]],
        ["The station was very ___.", "crowded", ["crowded", "empty", "quiet"]],
        ["There was a long line at the ticket ___.", "counter", ["counter", "gate", "stall"]],
        ["They stood near a newspaper ___.", "stall", ["stall", "train", "bench"]],
        ["Sajjad picked up his ___.", "suitcase", ["suitcase", "ticket", "book"]],
        ["Opposite of ‘heavy’ is ___.", "light", ["light", "long", "busy"]]
      ],
      truefalse: [
        ["The speaker was going to Dhaka.", false, "সাজ্জাদ ঢাকা যাচ্ছিল, বক্তা বিদায় দিতে এসেছিল।"],
        ["The station was quiet.", false, "খুব ভিড় ছিল।"],
        ["They stood near a newspaper stall.", true, ""],
        ["The friends said goodbye when the train whistled.", true, ""]
      ],
      choose: [
        ["Opposite of ‘see off’ is ___.", "receive", ["receive", "drop", "busy"], ""],
        ["Opposite of ‘quiet’ is ___.", "busy", ["busy", "short", "light"], ""],
        ["Opposite of ‘pick up’ is ___.", "drop", ["drop", "receive", "long"], ""],
        ["There ___ many people at the fair.", "were", ["were", "was", "is"], "বহুবচন।"],
        ["We ___ talking near the stall.", "were", ["were", "was", "are"], ""],
        ["A person who carries luggage at a station is a ___.", "porter", ["porter", "hawker", "pilot"], ""]
      ],
      order: ["The station was very crowded.", "We were standing near a stall.", "The train started to leave.", "We said goodbye to each other."],
      short: [
        ["Why did the speaker go to the station?", "To see his friend Sajjad off.", "বন্ধুকে বিদায় দিতে।"],
        ["Where was Sajjad going?", "To his elder sister's house in Dhaka.", "ঢাকায় বোনের বাসায়।"],
        ["What did the speaker see at the station?", "A long line at the counter, porters, hawkers and many people.", "লাইন, কুলি, হকার, ভিড়।"],
        ["What did Sajjad do when the train whistled?", "He picked up his suitcase and said goodbye.", "স্যুটকেস তুলে বিদায় নিল।"]
      ],
      write: { prompt: "একটা মেলা, বাসস্ট্যান্ড বা বাজারে গিয়ে কী দেখেছিলে, ৪টি বাক্যে লেখো।", model: ["Last week I went to a village fair.", "It was very crowded.", "There were toy shops and sweet stalls.", "Children were riding the merry-go-round happily."], help: "There was / There were / … were -ing ব্যবহার করো।" }
    },
    tip: "স্টেশন, বাসস্ট্যান্ড বা বাজারে গেলে ফেরার পথে শিশুকে ইংরেজিতে ৩টা জিনিস বলতে দিন যা সে দেখেছে: There were …"
  };

  U[4] = {
    no: 4, title: "Where are You From?", bn: "তুমি কোথা থেকে এসেছ?", pages: "৯–১২", emoji: "🌍",
    goals: ["নতুন কারও সাথে পরিচিত হয়ে কোথা থেকে এসেছে জিজ্ঞেস করতে পারব", "What do you do? আর What are you doing?-এর পার্থক্য বুঝব", "কারও পেশা আর এখন কী করছে, তা বলতে পারব"],
    story: [
      "বইমেলার ভিড়ে মামুন বন্ধু আকাশকে এক বিদেশির সাথে পরিচয় করিয়ে দেয়; শব্দের কারণে আকাশ নাম শুনতে না পেয়ে ভদ্রভাবে আবার জানতে চায়। লোকটি জেমস, ইংল্যান্ড থেকে এসেছেন।",
      "শাহজালাল বিমানবন্দরে ইমিগ্রেশন অফিসার এক যাত্রীকে দুবার জিজ্ঞেস করেন: তিনি কোন দেশের মানুষ (অস্ট্রেলিয়া), আর এখন কোথা থেকে আসছেন (লন্ডন)—দুটো আলাদা প্রশ্ন।",
      "খুলনার স্কুলে ক্লাস ক্যাপ্টেন জয় নতুন ছাত্র সাজেদের সাথে পরিচিত হয়; সাজেদ সিলেট থেকে এসেছে, বাবার বদলির কারণে। তারা বন্ধু হয়ে যায়।",
      "মামুনের কাজিন রুমা স্থপতি, সাধারণত অফিস-মার্কেট নকশা করেন, কিন্তু এখন একটা স্কুল ভবন নকশা করছেন। এখান থেকে শিখি: What do you do? = পেশা; What are you doing? = এখন কী করছ।"
    ],
    people: [["👦", "Akash", "আকাশ", "নাম জানতে চায়"], ["🧔", "James", "জেমস", "ইংল্যান্ড থেকে"], ["👦🏽", "Sajed", "সাজেদ", "সিলেট থেকে নতুন ছাত্র"]],
    sentences: [
      ["Where are you from?", "তুমি কোথাকার মানুষ?", "দেশ বা জেলা জানতে।"],
      ["Sorry, I couldn't catch your name.", "দুঃখিত, আপনার নামটা ঠিক শুনতে পাইনি।", "catch = শুনে বুঝতে পারা।"],
      ["Nice to meet you, too.", "আপনার সাথে পরিচিত হয়েও ভালো লাগল।", ""],
      ["What does your cousin do?", "তোমার কাজিন কী করেন?", "পেশা জানতে।"],
      ["What is she doing at the moment?", "তিনি এখন কী করছেন?", "এই মুহূর্তের কাজ।"]
    ],
    phrasesTitle: "পেশার নাম",
    phrases: [["pilot", "বৈমানিক"], ["doctor", "চিকিৎসক"], ["lawyer", "আইনজীবী"], ["architect", "স্থপতি"], ["student", "শিক্ষার্থী"]],
    vocab: V([
      ["introduce", "in-tro-DUCE", "verb", "পরিচয় করিয়ে দেওয়া", "Let me introduce my cousin.", "আমার কাজিনের সাথে পরিচয় করিয়ে দিই।", "present", "", "🤝"],
      ["stranger", "STRAN-ger", "noun", "অপরিচিত ব্যক্তি", "Don't open the door to a stranger.", "অপরিচিত কারও জন্য দরজা খুলো না।", "outsider", "friend", "🕵️"],
      ["immigration", "im-mi-GRA-tion", "noun", "অভিবাসন (বিমানবন্দরের পাসপোর্ট যাচাই)", "We waited at the immigration desk.", "আমরা ইমিগ্রেশন ডেস্কে অপেক্ষা করলাম।", "", "", "🛂"],
      ["passenger", "PAS-sen-ger", "noun", "যাত্রী", "The passengers boarded the plane.", "যাত্রীরা বিমানে উঠল।", "traveller", "", "🧳"],
      ["transfer", "trans-FER", "verb", "বদলি করা", "My father was transferred to Bogura.", "বাবা বগুড়ায় বদলি হলেন।", "move", "", "🔁"],
      ["architect", "AR-chi-tect", "noun", "স্থপতি", "An architect designs buildings.", "স্থপতি ভবনের নকশা করেন।", "designer", "", "📐"],
      ["design", "de-SIGN", "verb", "নকশা করা", "She designs beautiful dresses.", "তিনি সুন্দর পোশাকের নকশা করেন।", "plan", "", "✏️"],
      ["outskirts", "OUT-skirts", "noun", "শহরতলি", "They live on the outskirts of the city.", "তারা শহরতলিতে থাকে।", "suburbs", "centre", "🏘️"],
      ["profession", "pro-FES-sion", "noun", "পেশা", "Teaching is a noble profession.", "শিক্ষকতা একটি মহৎ পেশা।", "job", "", "💼"]
    ]),
    rulesIntro: "একই রকম শোনালেও দুটো প্রশ্নের অর্থ আলাদা হতে পারে।",
    rules: [
      { title: "What do you do? vs What are you doing?", body: "What do you do? = তোমার পেশা কী (Simple Present)। What are you doing? = এই মুহূর্তে কী করছ (Present Continuous)।", examples: [["What does he do? — He is a doctor.", "পেশা"], ["What is he doing now? — He is reading.", "এখনকার কাজ"]] },
      { title: "Where are you from?", body: "ভিন্ন দেশের মানুষ হলে উত্তরে দেশের নাম; একই দেশের হলে জেলা বা শহরের নাম।", examples: [["I'm from England.", "দেশ"], ["I'm from Sylhet.", "জেলা"]] }
    ],
    practice: {
      blanks: [
        ["Akash couldn't ___ the stranger's name.", "catch", ["catch", "write", "see"]],
        ["James is from ___.", "England", ["England", "Australia", "India"]],
        ["Sajed came to Khulna from ___.", "Sylhet", ["Sylhet", "Dhaka", "Rangpur"]],
        ["Mamun's cousin Ruma is an ___.", "architect", ["architect", "doctor", "pilot"]],
        ["At the moment she is designing a school ___.", "building", ["building", "dress", "road"]],
        ["Joy is the class ___.", "captain", ["captain", "teacher", "monitor's father"]]
      ],
      truefalse: [
        ["Mamun and Akash met James at a book fair.", true, ""],
        ["Mr. Smith is from London.", false, "তিনি অস্ট্রেলিয়ার, লন্ডন থেকে আসছেন।"],
        ["Sajed's father got transferred to Khulna.", true, ""],
        ["Ruma usually designs schools.", false, "সাধারণত অফিস ও শপিং কমপ্লেক্স।"],
        ["‘What do you do?’ asks about a profession.", true, ""]
      ],
      choose: [
        ["‘What do you do?’ means ___.", "What is your profession?", ["What is your profession?", "What are you doing now?", "Where are you from?"], ""],
        ["What ___ she doing now?", "is", ["is", "does", "do"], "Present Continuous।"],
        ["What ___ your father do?", "does", ["does", "is", "are"], "Simple Present প্রশ্ন।"],
        ["He is a doctor, but now he ___ a newspaper.", "is reading", ["is reading", "reads", "read"], ""],
        ["You didn't hear a name. You say: ___", "Sorry, I couldn't catch your name.", ["Sorry, I couldn't catch your name.", "Go away.", "Nice name."], ""],
        ["An architect ___ buildings.", "designs", ["designs", "drives", "cooks"], ""]
      ],
      order: ["Where are you from?", "Nice to meet you too.", "What does your cousin do?", "She is designing a school building."],
      short: [
        ["Why couldn't Akash hear the name?", "Because of the noise at the book fair.", "মেলার শব্দের কারণে।"],
        ["Why did the officer ask two questions?", "To know his country and where he is coming from now.", "দেশ আর এখন কোথা থেকে আসছেন।"],
        ["Why did Sajed come to Khulna?", "Because his father got transferred there.", "বাবার বদলির কারণে।"],
        ["What does your father or mother do?", "My father/mother is a … (নিজের উত্তর)", "পেশা লেখো।"]
      ],
      write: { prompt: "একজন পরিচিত মানুষের পেশা আর এখন সে কী করছে, ৩টি বাক্যে লেখো।", model: ["My uncle is a doctor.", "He works in a hospital in Rajshahi.", "At the moment he is checking a patient."], help: "… is a … / He works … / At the moment he is …" }
    },
    tip: "ছবির বই বা পত্রিকার ছবি দেখিয়ে খেলুন: What does he do? What is he doing now? শিশু দুটো প্রশ্নের আলাদা উত্তর দিক।"
  };

  U[5] = {
    no: 5, title: "Thanks for Your Work", bn: "তোমার কাজের জন্য ধন্যবাদ", pages: "১৩–১৬", emoji: "🧹",
    goals: ["আমাদের সাহায্যকারী নানা পেশার মানুষের কাজ ইংরেজিতে বলতে পারব", "Simple Present আর Simple Past-এর পার্থক্য বুঝব", "একজন পরিশ্রমী মানুষকে নিয়ে রচনা লিখতে পারব"],
    story: [
      "পরিচ্ছন্নতাকর্মী, পত্রিকার হকার, ডাকপিয়ন, রিকশাচালক, ওয়েটার, নার্স—এরা প্রতিদিন আমাদের জীবন সহজ করেন।",
      "বুলবুল ঢাকার শংকর এলাকায় ময়লা সংগ্রহ করেন। প্রতিদিন ভোর ৫টায় উঠে রাস্তায় রাস্তায় ঘুরে মানুষের রেখে দেওয়া ময়লা নিয়ে যান। তিনি মনে করেন, সব কাজই গুরুত্বপূর্ণ।",
      "গত মাসে দুদিন অসুস্থ থাকায় তিনি আসতে পারেননি। বাড়ির সামনে ময়লার স্তূপ জমে, দুর্গন্ধে পুরো এলাকা অতিষ্ঠ হয়। তখন মানুষ বুঝল তার কাজ কত দরকারি।",
      "শিক্ষা: যারা আমাদের জন্য খাটেন, তাদের সম্মান করা আর ধন্যবাদ জানানো উচিত।"
    ],
    people: [["🧑‍🔧", "Bulbul", "বুলবুল", "পরিচ্ছন্নতাকর্মী"]],
    sentences: [
      ["Bulbul collects rubbish every morning.", "বুলবুল প্রতিদিন সকালে ময়লা সংগ্রহ করেন।", "রোজকার কাজ: Simple Present, verb-এ s।"],
      ["He wakes up at five o'clock.", "তিনি পাঁচটায় ঘুম থেকে ওঠেন।", "wakes = wake + s।"],
      ["Last month he was sick for two days.", "গত মাসে তিনি দুদিন অসুস্থ ছিলেন।", "অতীত: Simple Past।"],
      ["All jobs are important.", "সব কাজই গুরুত্বপূর্ণ।", ""],
      ["Thank you for your hard work.", "আপনার কঠোর পরিশ্রমের জন্য ধন্যবাদ।", ""]
    ],
    phrasesTitle: "কে কী করেন",
    phrases: [["A cleaner cleans our streets.", "পরিচ্ছন্নতাকর্মী রাস্তা পরিষ্কার করেন।"], ["A hawker gives us newspapers.", "হকার পত্রিকা দেন।"], ["A postman delivers letters.", "ডাকপিয়ন চিঠি পৌঁছান।"], ["A rickshaw-puller takes us from place to place.", "রিকশাচালক আমাদের পৌঁছে দেন।"], ["A waiter serves food.", "ওয়েটার খাবার পরিবেশন করেন।"]],
    vocab: V([
      ["rubbish", "RUB-bish", "noun", "ময়লা, আবর্জনা", "Put the rubbish in the bin.", "ময়লা ঝুড়িতে ফেলো।", "garbage, waste", "", "🗑️"],
      ["cleaner", "CLEAN-er", "noun", "পরিচ্ছন্নতাকর্মী", "The cleaner sweeps the road.", "পরিচ্ছন্নতাকর্মী রাস্তা ঝাড়ু দেন।", "sweeper", "", "🧹"],
      ["hawker", "HAW-ker", "noun", "হকার, ফেরিওয়ালা", "The hawker sells fruit on the street.", "হকার রাস্তায় ফল বিক্রি করেন।", "vendor", "", "📰"],
      ["deliver", "de-LIV-er", "verb", "পৌঁছে দেওয়া", "The postman delivers letters.", "ডাকপিয়ন চিঠি পৌঁছে দেন।", "bring", "", "📬"],
      ["serve", "SERVE", "verb", "পরিবেশন করা; সেবা করা", "Nurses serve the patients.", "নার্সরা রোগীদের সেবা করেন।", "", "", "🍽️"],
      ["pile", "PILE", "noun", "স্তূপ", "There is a pile of books on the table.", "টেবিলে বইয়ের স্তূপ।", "heap", "", "⛰️"],
      ["upset", "up-SET", "adjective", "বিরক্ত, মনখারাপ", "Mother was upset about the mess.", "এলোমেলো দেখে মা বিরক্ত হলেন।", "unhappy", "pleased", "😣"],
      ["important", "im-POR-tant", "adjective", "গুরুত্বপূর্ণ", "Clean water is important for health.", "স্বাস্থ্যের জন্য বিশুদ্ধ পানি গুরুত্বপূর্ণ।", "necessary", "unimportant", "⭐"],
      ["hard-working", "HARD-work-ing", "adjective", "পরিশ্রমী", "Farmers are hard-working people.", "কৃষকেরা পরিশ্রমী মানুষ।", "diligent", "lazy", "💪"]
    ]),
    rulesIntro: "রোজকার কাজ বলতে Simple Present, আর আগে ঘটে যাওয়া কাজ বলতে Simple Past।",
    rules: [
      { title: "Simple Present", body: "অভ্যাস বা রোজকার কাজে ব্যবহার হয়। he/she/একজনের নামের পরে verb-এ s বা es যোগ হয়।", examples: [["He collects rubbish.", "collect + s"], ["She washes clothes.", "wash + es"], ["They walk to school.", "বহুবচনে s নেই"]] },
      { title: "Simple Past", body: "অতীতের কাজে verb-এর অতীত রূপ বসে।", examples: [["wakes up → woke up", "irregular"], ["becomes → became", "irregular"], ["walks → walked", "regular"]] }
    ],
    practice: {
      blanks: [
        ["Bulbul ___ rubbish from the Sankar area.", "collects", ["collects", "collect", "collecting"]],
        ["Every day he ___ up at 5 o'clock.", "wakes", ["wakes", "wake", "woke"]],
        ["A postman ___ letters to us.", "delivers", ["delivers", "cooks", "sells"]],
        ["Last month Bulbul ___ sick for two days.", "was", ["was", "is", "were"]],
        ["The people of Sankar ___ very upset.", "became", ["became", "become", "becomes"]],
        ["A waiter serves food at the ___.", "restaurant", ["restaurant", "station", "school"]]
      ],
      truefalse: [
        ["Bulbul collects rubbish in the evening.", false, "ভোরে।"],
        ["Bulbul thinks all jobs are important.", true, ""],
        ["When Bulbul was sick, the area stayed clean.", false, "ময়লা জমে গিয়েছিল।"],
        ["People put their rubbish in plastic bags.", true, ""]
      ],
      choose: [
        ["Past form of ‘get’ is ___.", "got", ["got", "getted", "gets"], ""],
        ["Past form of ‘wake up’ is ___.", "woke up", ["woke up", "waked up", "wakes up"], ""],
        ["She ___ to school every day.", "goes", ["goes", "go", "went yesterday"], ""],
        ["Yesterday they ___ a film.", "watched", ["watched", "watch", "watches"], ""],
        ["Who delivers letters?", "a postman", ["a postman", "a waiter", "a nurse"], ""],
        ["Who takes care of patients in a hospital?", "a nurse", ["a nurse", "a hawker", "a cleaner"], ""]
      ],
      order: ["He wakes up at five o'clock.", "All jobs are important.", "He collects rubbish every day.", "Thank you for your work."],
      short: [
        ["What time does Bulbul wake up?", "He wakes up at 5 o'clock.", "ভোর ৫টায়।"],
        ["Where do people put their rubbish?", "In plastic bags in front of their houses.", "বাড়ির সামনে ব্যাগে।"],
        ["What happened when Bulbul was sick?", "Rubbish piled up and the area smelled bad.", "ময়লা জমে দুর্গন্ধ ছড়ায়।"],
        ["What will you say to Bulbul?", "Thank you for keeping our area clean.", "ধন্যবাদ জানাব।"]
      ],
      write: { prompt: "তোমাকে সাহায্য করেন এমন একজন মানুষকে নিয়ে ৪টি বাক্য লেখো।", model: ["Our milkman is Rahim Mia.", "He brings fresh milk every morning at six.", "He works very hard in all weather.", "I always thank him for his work."], help: "শুরু করো: Our … is … / He/She … every day." }
    },
    tip: "পরিচ্ছন্নতাকর্মী, দারোয়ান বা ডাকপিয়নকে দেখলে শিশুকে ধন্যবাদ জানাতে উৎসাহ দিন। বাসায় সে ইংরেজিতে বলুক: He/She … every day."
  };

  U[6] = {
    no: 6, title: "It Smells Good!", bn: "দারুণ গন্ধ!", pages: "১৭–১৮", emoji: "🍲",
    goals: ["প্রিয় খাবার নিয়ে প্রশ্ন-উত্তর করতে পারব", "smell, taste, look-এর মতো অনুভূতির ক্রিয়া ঠিকভাবে ব্যবহার করতে পারব", "Simple Present আর Present Continuous বেছে নিতে পারব"],
    story: [
      "শনিবার মিলার স্কুল খোলা, কিন্তু বাবার সাপ্তাহিক ছুটি। বাবা মাঝে মাঝে শনিবারে সবার জন্য বিশেষ খাবার রাঁধেন।",
      "দুপুর ২টায় মিলা বাসায় ফিরে রান্নাঘর থেকে দারুণ গন্ধ পায়। বাবা রাঁধছেন মোরগ-পোলাও, মিলার প্রিয় খাবার।",
      "মিলা চেখে দেখতে চাইলে বাবা মনে করিয়ে দেন বাড়ির নিয়ম: আগে হাত ধুয়ে আসতে হবে। হাত ধুয়ে খেয়ে মিলা বলে, খুবই সুস্বাদু!"
    ],
    people: [["👧", "Mila", "মিলা", "মোরগ-পোলাও"], ["👨‍🍳", "Baba", "বাবা", "শনিবারের রাঁধুনি"]],
    sentences: [
      ["What are you cooking today?", "আজ কী রাঁধছ?", "এখন চলমান কাজ।"],
      ["It smells good!", "দারুণ গন্ধ আসছে!", "smell + adjective।"],
      ["Go and wash your hands first.", "আগে গিয়ে হাত ধুয়ে এসো।", ""],
      ["It tastes so delicious!", "খেতে কী যে সুস্বাদু!", "taste + adjective।"],
      ["What's your favourite food?", "তোমার প্রিয় খাবার কী?", ""]
    ],
    phrasesTitle: "ইন্দ্রিয়ের ক্রিয়া",
    phrases: [["It looks nice.", "দেখতে সুন্দর।"], ["It smells sweet.", "মিষ্টি গন্ধ।"], ["It tastes delicious.", "খেতে সুস্বাদু।"], ["It sounds great.", "শুনতে দারুণ।"], ["It feels soft.", "ছুঁয়ে নরম লাগে।"]],
    vocab: V([
      ["smell", "SMELL", "verb", "গন্ধ পাওয়া/ছড়ানো", "The roses smell sweet.", "গোলাপের মিষ্টি গন্ধ।", "", "", "👃"],
      ["taste", "TASTE", "verb", "স্বাদ নেওয়া/হওয়া", "This soup tastes salty.", "এই স্যুপটা নোনতা লাগছে।", "", "", "👅"],
      ["dish", "DISH", "noun", "পদ, খাবার", "Biryani is my favourite dish.", "বিরিয়ানি আমার প্রিয় পদ।", "meal", "", "🍛"],
      ["favourite", "FA-vour-ite", "adjective", "সবচেয়ে প্রিয়", "Blue is my favourite colour.", "নীল আমার প্রিয় রং।", "best-loved", "", "💖"],
      ["delicious", "de-LI-cious", "adjective", "সুস্বাদু", "The pitha was delicious.", "পিঠাটা সুস্বাদু ছিল।", "tasty", "tasteless", "😋"],
      ["weekly", "WEEK-ly", "adjective", "সাপ্তাহিক", "Friday is our weekly holiday.", "শুক্রবার আমাদের সাপ্তাহিক ছুটি।", "", "", "📅"],
      ["rule", "RULE", "noun", "নিয়ম", "Follow the school rules.", "স্কুলের নিয়ম মেনে চলো।", "law", "", "📏"],
      ["prepare", "pre-PARE", "verb", "প্রস্তুত করা", "Mother prepares breakfast at seven.", "মা সাতটায় নাশতা তৈরি করেন।", "make", "", "🥣"]
    ]),
    rulesIntro: "কিছু ক্রিয়া কাজ নয়, অনুভূতি বা অবস্থা বোঝায় (look, smell, taste, know, like, want)। এগুলো সাধারণত -ing রূপে বসে না।",
    rules: [
      { title: "অবস্থাবাচক ক্রিয়া (State Verbs)", body: "look, smell, taste, know, like, want, see—এগুলো সাধারণত Simple Present-এ থাকে।", examples: [["The flower smells sweet.", "smelling নয়"], ["I know him very well.", "knowing নয়"], ["Murad wants a dictionary.", "wanting নয়"]] },
      { title: "রোজকার না এখনকার?", body: "রোজকার কাজে Simple Present; এই মুহূর্তের কাজে is/am/are + -ing।", examples: [["She works as a waitress.", "রোজকার"], ["Today she is helping the cook.", "আজকের বিশেষ কাজ"]] }
    ],
    practice: {
      blanks: [
        ["Friday and Saturday are father's weekly ___.", "holidays", ["holidays", "workdays", "exams"]],
        ["Baba is cooking ___.", "moragpolau", ["moragpolau", "khichuri", "biryani"]],
        ["The food ___ good.", "smells", ["smells", "smelling", "smell"]],
        ["Mila has to wash her ___ first.", "hands", ["hands", "plates", "clothes"]],
        ["I ___ him very well.", "know", ["know", "am knowing", "knows"]],
        ["The new dress ___ great!", "looks", ["looks", "is looking at", "look"]]
      ],
      truefalse: [
        ["Mila's school is closed on Saturday.", false, "শনিবার মিলার স্কুল খোলা।"],
        ["Father cooks special dishes on some Saturdays.", true, ""],
        ["Mila ate without washing her hands.", false, "আগে হাত ধুতে হয়েছিল।"],
        ["Moragpolau is Mila's favourite dish.", true, ""]
      ],
      choose: [
        ["Rina ___ to collect stamps.", "likes", ["likes", "is liking", "like"], "state verb।"],
        ["I can ___ a butterfly near the flowers.", "see", ["see", "seeing", "sees"], "can + মূল রূপ।"],
        ["Shikha usually ___ food to customers.", "serves", ["serves", "is serving", "serve"], "রোজকার।"],
        ["Look! The cook ___ the rice now.", "is cooking", ["is cooking", "cooks", "cook"], "এই মুহূর্তে।"],
        ["This mango ___ sweet.", "tastes", ["tastes", "is tasting", "taste"], ""],
        ["Murad ___ to buy a dictionary.", "wants", ["wants", "is wanting", "want"], ""]
      ],
      order: ["What are you cooking today?", "It smells very good.", "Go and wash your hands first.", "It tastes so delicious."],
      short: [
        ["Why does Baba cook on Saturday?", "Because Saturday is his weekly holiday.", "শনিবার তাঁর ছুটি।"],
        ["What is Baba cooking?", "He is cooking moragpolau.", "মোরগ-পোলাও।"],
        ["What is the rule in Mila's house?", "Wash your hands before eating.", "খাওয়ার আগে হাত ধোয়া।"],
        ["What's your favourite food and how does it taste?", "My favourite food is … It tastes … (নিজের উত্তর)", ""]
      ],
      write: { prompt: "তোমার প্রিয় খাবার নিয়ে ৩–৪টি বাক্য লেখো: কী, কে রাঁধেন, কেমন স্বাদ।", model: ["My favourite food is khichuri.", "My mother cooks it on rainy days.", "It smells wonderful.", "It tastes best with fried egg."], help: "My favourite food is … / It smells … / It tastes …" }
    },
    tip: "রান্নার সময় শিশুকে পাশে নিয়ে ইংরেজিতে জিজ্ঞেস করুন: How does it smell? How does it look? সে smell/look/taste দিয়ে উত্তর দিক।"
  };

  U[7] = {
    no: 7, title: "Holding Hands", bn: "হাত ধরাধরি (কবিতা)", pages: "১৯–২০", emoji: "🐘",
    goals: ["কবিতাটি ছন্দ মেনে আবৃত্তি করতে পারব", "একাধিক অর্থের শব্দ (trunk, ring) চিনতে পারব", "নতুন শব্দ দিয়ে বাক্য বানাতে পারব"],
    story: [
      "লেনোর এম. লিংকের এই মজার কবিতায় সার্কাসের হাতিদের কথা আছে। হাতিরা সারি বেঁধে হাঁটার সময় একজন সামনের জনের লেজ শুঁড় দিয়ে ধরে রাখে।",
      "কবি মজা করে বলেন, মানুষ যেমন হাত ধরে হাঁটে, হাতিরা তেমনি লেজ ধরে ‘হাত ধরাধরি’ করে। শুঁড় আর লেজ তাদের কাছে খুব কাজের জিনিস।",
      "সার্কাসের গোল মঞ্চে হাঁটার সময়ও তারা কখনো এই অভ্যাস ভোলে না। কবিতাটি একতা আর বন্ধুত্বের ছবি আঁকে।"
    ],
    sentences: [
      ["Elephants walk in a line.", "হাতিরা সারি বেঁধে হাঁটে।", ""],
      ["They hold tails with their trunks.", "তারা শুঁড় দিয়ে লেজ ধরে।", ""],
      ["A trunk is very handy.", "শুঁড় খুব কাজের জিনিস।", "handy = কাজের।"],
      ["They perform in a circus ring.", "তারা সার্কাসের গোল মঞ্চে খেলা দেখায়।", ""]
    ],
    phrasesTitle: "একাধিক অর্থের শব্দ",
    phrases: [["trunk 🐘 = হাতির শুঁড়", "trunk 🌳 = গাছের কাণ্ড; 🧳 = বড় বাক্স"], ["ring 🎪 = সার্কাস/বক্সিংয়ের গোল মঞ্চ", "ring 💍 = আংটি; 🔔 = ঘণ্টা বাজানো"], ["fail = কখনো ভুল না হওয়া (never fails)", "fail = অকৃতকার্য হওয়া"]],
    vocab: V([
      ["trail", "TRAIL", "noun", "পায়ে চলা পথ", "We walked along a forest trail.", "আমরা বনের পথ ধরে হাঁটলাম।", "path", "", "🥾"],
      ["trunk", "TRUNK", "noun", "হাতির শুঁড়; গাছের কাণ্ড", "The elephant lifted the log with its trunk.", "হাতিটা শুঁড় দিয়ে গুঁড়িটা তুলল।", "", "", "🐘"],
      ["tail", "TAIL", "noun", "লেজ", "The dog wagged its tail.", "কুকুরটা লেজ নাড়ল।", "", "head", "🐕"],
      ["handy", "HAN-dy", "adjective", "কাজের, সুবিধাজনক", "A torch is handy at night.", "রাতে টর্চ খুব কাজের।", "useful", "useless", "🔦"],
      ["circus", "CIR-cus", "noun", "সার্কাস", "We saw clowns at the circus.", "আমরা সার্কাসে জোকার দেখলাম।", "show", "", "🎪"],
      ["ring", "RING", "noun", "গোল মঞ্চ; আংটি", "The boxers entered the ring.", "বক্সাররা রিংয়ে ঢুকলেন।", "arena", "", "💍"],
      ["recite", "re-CITE", "verb", "আবৃত্তি করা", "She recited a poem on stage.", "সে মঞ্চে একটা কবিতা আবৃত্তি করল।", "say aloud", "", "🎤"]
    ]),
    rulesIntro: "কবিতা পড়তে হয় ছন্দ মেনে, আর একই শব্দের অর্থ প্রসঙ্গ দেখে বুঝতে হয়।",
    rules: [
      { title: "প্রসঙ্গ দেখে অর্থ", body: "একই শব্দ বাক্যভেদে ভিন্ন অর্থ দেয়। চারপাশের শব্দ দেখে ঠিক অর্থ ধরো।", examples: [["The elephant raised its trunk.", "শুঁড়"], ["Put the clothes in the trunk.", "বড় বাক্স"], ["She wears a gold ring.", "আংটি"]] },
      { title: "মিলযুক্ত শব্দ", body: "কবিতায় trails—tails, things—rings মিলে যায়; আবৃত্তিতে এগুলোয় একটু জোর দাও।", examples: [["trails — tails", "‘এইলজ’"], ["things — rings", "‘ইংস’"]] }
    ],
    practice: {
      blanks: [
        ["Elephants hold hands by holding ___.", "tails", ["tails", "trunks", "rings"]],
        ["Trunks and tails are ___ things.", "handy", ["handy", "heavy", "noisy"]],
        ["Elephants walk in ___ rings.", "circus", ["circus", "boxing", "gold"]],
        ["The poem was written by Leonore M ___.", "Link", ["Link", "Brown", "Greenaway"]]
      ],
      truefalse: [
        ["The poem is about monkeys.", false, "হাতিদের নিয়ে।"],
        ["Elephants hold each other's tails while walking.", true, ""],
        ["In the poem, ‘ring’ means a gold ornament.", false, "এখানে সার্কাসের গোল মঞ্চ।"],
        ["The poem shows togetherness.", true, ""]
      ],
      choose: [
        ["‘Trunk’ in the poem means ___.", "the long nose of an elephant", ["the long nose of an elephant", "a big box", "a tree"], ""],
        ["Which word rhymes with ‘trails’?", "tails", ["tails", "trunks", "walk"], ""],
        ["Which word rhymes with ‘things’?", "rings", ["rings", "hands", "fails"], ""],
        ["‘Handy’ means ___.", "useful", ["useful", "heavy", "old"], ""],
        ["‘She wears a ring on her finger.’ Here ring means ___.", "an ornament", ["an ornament", "a circus stage", "a bell sound"], ""]
      ],
      short: [
        ["How do elephants hold hands?", "By holding each other's tails.", "লেজ ধরে।"],
        ["Where do the elephants walk?", "Along the trails and in circus rings.", "পথে আর সার্কাসের মঞ্চে।"],
        ["What are handy things for elephants?", "Trunks and tails.", "শুঁড় আর লেজ।"],
        ["Make a sentence with ‘trunk’.", "The elephant drank water with its trunk.", "নিজের বাক্যও লিখতে পারো।"]
      ],
      write: { prompt: "trunk, ring, tail—প্রতিটি দিয়ে একটি করে বাক্য লেখো।", model: ["The elephant sprayed water with its trunk.", "My aunt gave me a silver ring.", "The cat curled its tail."], help: "প্রতিটি শব্দ দিয়ে একটা বাক্য।" }
    },
    tip: "কবিতাটি বই থেকে পড়ার সময় পরিবারের সবাই সারি বেঁধে একে অপরের কাঁধ ধরে হাতির মতো হাঁটুন—শিশু মজা পাবে, ছন্দও মনে থাকবে।"
  };

  U[8] = {
    no: 8, title: "Grocery Shopping", bn: "মুদি বাজার", pages: "২১–২৭", emoji: "🛒",
    goals: ["দোকানে ইংরেজিতে জিনিস চাইতে ও দাম জিজ্ঞেস করতে পারব", "পরিমাণের শব্দ (a dozen, a loaf, a packet) ব্যবহার করতে পারব", "কোন দোকানে কী পাওয়া যায়, বলতে পারব"],
    story: [
      "রাতে ইমরানদের বাসায় অতিথি আসবে। মা ইমরানকে বাজারে পাঠাবেন, কিন্তু সে প্রায়ই জিনিস কিনতে ভুলে যায়, তাই মা একটা তালিকা বানান।",
      "দুজনে মিলে দেখে কী আছে আর কী নেই: আলু আছে কিন্তু কম, টমেটো নেই, ডিম মাত্র তিনটা। তালিকায় ওঠে আলু, টমেটো, শিম, ফুলকপি, এক ডজন ডিম, তেল, চিনি, দুধ, লবণ।",
      "দোকানে ইমরান বিক্রেতার কাছে ভদ্রভাবে জিনিস চায়। দোকানটি প্লাস্টিক ব্যাগ ব্যবহার করে না, কাগজ বা পাটের ব্যাগ দেয়।",
      "মোট দাম ৫৩৫ টাকা; ইমরান ৫৫০ টাকা দিলে বিক্রেতা ১৫ টাকা ফেরত (change) দেন।"
    ],
    people: [["👦", "Imran", "ইমরান", "বাজার করে"], ["🧑‍💼", "Salesperson", "বিক্রেতা", "দোকানদার"]],
    sentences: [
      ["How can I help you?", "আপনাকে কীভাবে সাহায্য করতে পারি?", "দোকানদারের প্রশ্ন।"],
      ["Do you have any beans?", "আপনার কাছে কি শিম আছে?", ""],
      ["I would like half a kilo.", "আমি আধা কেজি চাই।", "would like = ভদ্রভাবে চাওয়া।"],
      ["How much is the total?", "মোট কত হলো?", ""],
      ["Here is the change.", "এই নিন ফেরত টাকা।", "change = ফেরত টাকা।"]
    ],
    phrasesTitle: "পরিমাণের শব্দ",
    phrases: [["a dozen eggs", "এক ডজন ডিম"], ["a loaf of bread", "এক পাউরুটি"], ["a packet of biscuits", "এক প্যাকেট বিস্কুট"], ["a tube of toothpaste", "এক টিউব টুথপেস্ট"], ["a jar of honey", "এক বয়াম মধু"], ["a litre of oil", "এক লিটার তেল"]],
    vocab: V([
      ["grocery", "GRO-cer-y", "noun", "মুদি দ্রব্য", "We buy grocery every Friday.", "আমরা প্রতি শুক্রবার মুদি বাজার করি।", "provisions", "", "🛒"],
      ["necessary", "NEC-es-sar-y", "adjective", "প্রয়োজনীয়", "Water is necessary for life.", "জীবনের জন্য পানি প্রয়োজনীয়।", "needed", "unnecessary", "✅"],
      ["dozen", "DOZ-en", "noun", "ডজন (১২টি)", "Buy a dozen bananas.", "এক ডজন কলা কেনো।", "twelve", "", "🥚"],
      ["quantity", "QUAN-ti-ty", "noun", "পরিমাণ", "Write the quantity next to each item.", "প্রতিটি জিনিসের পাশে পরিমাণ লেখো।", "amount", "", "⚖️"],
      ["salesperson", "SALES-per-son", "noun", "বিক্রেতা", "The salesperson was very polite.", "বিক্রেতা খুব ভদ্র ছিলেন।", "shopkeeper", "customer", "🧑‍💼"],
      ["jute", "JUTE", "noun", "পাট", "Jute bags are good for nature.", "পাটের ব্যাগ প্রকৃতির জন্য ভালো।", "", "", "🧺"],
      ["total", "TO-tal", "noun", "মোট", "The total is five hundred taka.", "মোট পাঁচশো টাকা।", "sum", "", "🧾"],
      ["change", "CHANGE", "noun", "ফেরত টাকা; পরিবর্তন", "Count your change carefully.", "ফেরত টাকা ভালো করে গুনে নাও।", "balance", "", "🪙"],
      ["stationer", "STA-tion-er", "noun", "খাতা-কলমের দোকানি", "Buy a pen from the stationer's.", "খাতা-কলমের দোকান থেকে কলম কেনো।", "", "", "✏️"]
    ]),
    rulesIntro: "গণনা করা যায় না এমন জিনিস (তেল, চিনি, রুটি) গুনতে পরিমাণের শব্দ লাগে।",
    rules: [
      { title: "some / any", body: "সাধারণ বাক্যে some, প্রশ্নে আর না-বোধকে any।", examples: [["I need some sugar.", "সাধারণ"], ["Do you have any beans?", "প্রশ্ন"], ["I don't see any tomatoes.", "না-বোধক"]] },
      { title: "কোন দোকানে কী", body: "Grocer's = মুদি, Baker's = রুটি-কেক, Stationer's = খাতা-কলম, Chemist's = ওষুধ।", examples: [["a dozen eggs → the grocer's", "মুদি"], ["a loaf of bread → the baker's", "বেকারি"], ["a tube of paint → the stationer's", "স্টেশনারি"]] }
    ],
    practice: {
      blanks: [
        ["Some ___ will visit Imran's house tonight.", "guests", ["guests", "teachers", "doctors"]],
        ["There were only three ___ at home.", "eggs", ["eggs", "potatoes", "tomatoes"]],
        ["Imran wanted a ___ of oil.", "litre", ["litre", "dozen", "loaf"]],
        ["The shop does not use plastic ___.", "bags", ["bags", "boxes", "bottles"]],
        ["The total came to taka five hundred and ___.", "thirty-five", ["thirty-five", "fifty", "fifteen"]],
        ["Imran got ___ taka as change.", "fifteen", ["fifteen", "fifty", "five"]]
      ],
      truefalse: [
        ["Imran's mother made a list for him.", true, ""],
        ["There were enough tomatoes at home.", false, "কোনো টমেটো ছিল না।"],
        ["Imran bought a dozen eggs.", true, ""],
        ["The salesperson gave him a plastic bag.", false, "কাগজ/পাটের ব্যাগ।"]
      ],
      choose: [
        ["a ___ of bread", "loaf", ["loaf", "tube", "dozen"], ""],
        ["a ___ of toothpaste", "tube", ["tube", "loaf", "sheet"], ""],
        ["a ___ of honey", "jar", ["jar", "roll", "loaf"], ""],
        ["Do you have ___ milk?", "any", ["any", "some", "a"], "প্রশ্নে any।"],
        ["Where do you buy a pencil box?", "at the stationer's", ["at the stationer's", "at the baker's", "at the grocer's"], ""],
        ["‘Here is the change’ — change means ___.", "money given back", ["money given back", "a new thing", "a bag"], ""]
      ],
      order: ["How can I help you?", "I would like half a kilo of beans.", "How much is the total?", "Here is your change."],
      short: [
        ["Why did Imran's mother make a list?", "Because Imran often forgets to buy things.", "ইমরান প্রায়ই ভুলে যায়।"],
        ["How many eggs did Imran buy?", "A dozen eggs.", "এক ডজন।"],
        ["Why do you think the shop uses paper or jute bags?", "Because plastic bags harm the environment.", "প্লাস্টিক পরিবেশের ক্ষতি করে।"],
        ["How much money did Imran give?", "He gave five hundred and fifty taka.", "৫৫০ টাকা।"]
      ],
      write: { prompt: "দোকানে কিছু কেনার একটা ছোট কথোপকথন লেখো (৪–৬ লাইন)।", model: ["Shopkeeper: How can I help you?", "Me: I want a packet of biscuits.", "Shopkeeper: Here you are.", "Me: How much is it?", "Shopkeeper: Twenty taka.", "Me: Here you are. Thank you!"], help: "How can I help you? / I want … / How much is it?" }
    },
    tip: "পরের বার বাজারে যাওয়ার আগে শিশুকে ইংরেজিতে তালিকা বানাতে দিন: a dozen eggs, half a kilo of onions … দোকানে সে নিজে ইংরেজিতে দাম জিজ্ঞেস করতে পারে।"
  };

  U[9] = {
    no: 9, title: "Health is Wealth", bn: "স্বাস্থ্যই সম্পদ", pages: "২৮–৩২", emoji: "💪",
    goals: ["সাধারণ অসুখের নাম ইংরেজিতে বলতে পারব", "should দিয়ে স্বাস্থ্য-পরামর্শ দিতে পারব", "পরিচ্ছন্নতা ও সুস্বাস্থ্যের নিয়ম নিয়ে অনুচ্ছেদ লিখতে পারব"],
    story: [
      "জ্বর, কাশি, মাথাব্যথা, দাঁতব্যথা, পিঠব্যথা, সর্দি, পুড়ে যাওয়া—এমন সাধারণ সমস্যার নাম আর প্রতিটির জন্য সাধারণ পরামর্শ শেখানো হয়েছে, যেমন বিশ্রাম নেওয়া, বেশি তরল খাওয়া, দরকার হলে ডাক্তার দেখানো।",
      "‘স্বাস্থ্যই সম্পদ’ প্রবাদ দিয়ে লেখাটি বলে, ভালো স্বাস্থ্য মানে শরীর ও মন দুটোই সুস্থ থাকা। সুস্থ মানুষ প্রফুল্ল থাকে, অন্যকেও সাহায্য করতে পারে।",
      "সুস্বাস্থ্যের নিয়মগুলো: সুষম খাদ্য, ব্যক্তিগত পরিচ্ছন্নতা (খাওয়ার আগে হাত ধোয়া, নিয়মিত গোসল, দুবার দাঁত মাজা, নখ কাটা), ঘর পরিষ্কার রাখা, তাজা খাবার ও বিশুদ্ধ পানি, নিয়মিত ব্যায়াম আর পর্যাপ্ত ঘুম।",
      "সাইমন রোজ ভোরে জগিং করে আর বিকেলে টেবিল টেনিস খেলে; বন্ধু সোহানকেও খেলতে ডাকে।"
    ],
    sentences: [
      ["What should you do for a cough?", "কাশি হলে কী করা উচিত?", "should = উচিত।"],
      ["You should take enough rest.", "তোমার যথেষ্ট বিশ্রাম নেওয়া উচিত।", ""],
      ["If it continues, you should see a doctor.", "চলতে থাকলে ডাক্তার দেখানো উচিত।", "গুরুত্বপূর্ণ পরামর্শ।"],
      ["Wash your hands before eating.", "খাওয়ার আগে হাত ধোও।", ""],
      ["Health is wealth.", "স্বাস্থ্যই সম্পদ।", "প্রবাদ।"]
    ],
    phrasesTitle: "অসুখের নাম",
    phrases: [["a fever", "জ্বর"], ["a cough", "কাশি"], ["a headache", "মাথাব্যথা"], ["a toothache", "দাঁতব্যথা"], ["a backache", "পিঠব্যথা"], ["a cold", "সর্দি"]],
    vocab: V([
      ["health", "HEALTH", "noun", "স্বাস্থ্য", "Exercise is good for health.", "ব্যায়াম স্বাস্থ্যের জন্য ভালো।", "fitness", "illness", "💪"],
      ["hygiene", "HY-giene", "noun", "পরিচ্ছন্নতার নিয়ম", "Good hygiene keeps germs away.", "পরিচ্ছন্নতা জীবাণু দূরে রাখে।", "cleanliness", "", "🧼"],
      ["balanced diet", "BAL-anced DI-et", "noun", "সুষম খাদ্য", "A balanced diet has all nutrients.", "সুষম খাদ্যে সব পুষ্টি থাকে।", "", "", "🥗"],
      ["nutrition", "nu-TRI-tion", "noun", "পুষ্টি", "Children need good nutrition.", "শিশুদের ভালো পুষ্টি দরকার।", "nourishment", "", "🍎"],
      ["exercise", "EX-er-cise", "noun", "ব্যায়াম", "I do exercise every morning.", "আমি প্রতিদিন সকালে ব্যায়াম করি।", "workout", "", "🏃"],
      ["advice", "ad-VICE", "noun", "পরামর্শ", "Follow the doctor's advice.", "ডাক্তারের পরামর্শ মেনে চলো।", "suggestion", "", "💬"],
      ["ointment", "OINT-ment", "noun", "মলম", "Put ointment on the cut.", "কাটা জায়গায় মলম লাগাও।", "cream", "", "🧴"],
      ["cheerful", "CHEER-ful", "adjective", "প্রফুল্ল", "She is always cheerful.", "সে সবসময় প্রফুল্ল থাকে।", "happy", "gloomy", "😄"],
      ["anxiety", "anx-I-e-ty", "noun", "দুশ্চিন্তা", "Sleep helps reduce anxiety.", "ঘুম দুশ্চিন্তা কমায়।", "worry", "calm", "😟"]
    ]),
    rulesIntro: "পরামর্শ দিতে should, It's a good idea to … ব্যবহার করি।",
    rules: [
      { title: "পরামর্শ দেওয়া", body: "should + ক্রিয়ার মূল রূপ; না-বোধকে shouldn't। আরও নরমভাবে: It's a good idea to … / It helps to …", examples: [["You should drink lots of water.", "উচিত"], ["You shouldn't eat ice-cream now.", "উচিত না"], ["It's a good idea to rest.", "নরম পরামর্শ"]] },
      { title: "Have you ever …?", body: "কখনো কোনো অভিজ্ঞতা হয়েছে কিনা জানতে Have you ever + V3?", examples: [["Have you ever had an insect bite?", "কখনো হয়েছে?"], ["Yes, I had one last night.", "অতীতে কখন"]] }
    ],
    practice: {
      blanks: [
        ["The rules of keeping good health are called ___.", "hygiene", ["hygiene", "nutrition", "anxiety"]],
        ["Brush your teeth ___ a day.", "twice", ["twice", "once a week", "never"]],
        ["Our food should be fresh and ___.", "clean", ["clean", "stale", "oily"]],
        ["For a fever, you should take enough ___.", "rest", ["rest", "ice-cream", "sugar"]],
        ["Simon goes jogging every ___.", "morning", ["morning", "night", "month"]],
        ["If the problem continues, see a ___.", "doctor", ["doctor", "driver", "teacher"]]
      ],
      truefalse: [
        ["Good health means only a strong body.", false, "শরীর ও মন দুটোই।"],
        ["We should cut our nails regularly.", true, ""],
        ["A balanced diet has only fat.", false, "সব পুষ্টি সঠিক অনুপাতে।"],
        ["Regular sleep is a rule of good health.", true, ""],
        ["Simon plays table tennis in the afternoon.", true, ""]
      ],
      choose: [
        ["You have a toothache. You should ___.", "see a dentist", ["see a dentist", "eat sweets", "play football"], ""],
        ["You have a small burn. First ___.", "put it under cold water", ["put it under cold water", "rub it hard", "cover it with oil"], ""],
        ["You ___ eat junk food every day.", "shouldn't", ["shouldn't", "should", "must"], ""],
        ["___ you ever had a cold?", "Have", ["Have", "Did", "Are"], ""],
        ["‘Hygiene’ means ___.", "rules for keeping clean and healthy", ["rules for keeping clean and healthy", "a kind of food", "a disease"], ""],
        ["Which is a good habit?", "Washing hands before eating", ["Washing hands before eating", "Sleeping very late", "Drinking dirty water"], ""]
      ],
      order: ["Health is wealth.", "You should see a doctor.", "Wash your hands before eating.", "I do exercise every morning."],
      short: [
        ["What do we mean by hygiene?", "The rules and practices of keeping good health.", "সুস্বাস্থ্যের নিয়ম ও চর্চা।"],
        ["What is a balanced diet?", "Food with the right amount of all nutrients and water.", "সব পুষ্টি সঠিক পরিমাণে।"],
        ["Name two rules of personal hygiene.", "Wash hands before eating and brush teeth twice a day.", "হাত ধোয়া, দুবার দাঁত মাজা।"],
        ["What does Simon do to keep fit?", "He jogs every morning and plays table tennis.", "জগিং আর টেবিল টেনিস।"]
      ],
      write: { prompt: "সুস্থ থাকতে তুমি কী করো বা করতে চাও, ৪টি বাক্যে লেখো।", model: ["I wake up early every day.", "I eat fruits and vegetables.", "I play football in the afternoon.", "I go to bed by ten o'clock."], help: "I … every day. / I should …" }
    },
    tip: "পরিবারে একটা ‘হেলথ চার্ট’ বানান: হাত ধোয়া, দাঁত মাজা, ব্যায়াম, ঘুম—শিশু রোজ ইংরেজিতে টিক দিক। অসুস্থ হলে সবসময় চিকিৎসকের পরামর্শ নিন।"
  };

  U[10] = {
    no: 10, title: "Remedies: Modern and Traditional", bn: "চিকিৎসা: আধুনিক ও প্রচলিত", pages: "৩৩–৩৬", emoji: "🌿",
    goals: ["প্রাকৃতিক আর রাসায়নিক প্রতিকারের পার্থক্য বুঝতে পারব", "ফার্মেসিতে ইংরেজিতে কিছু চাইতে পারব", "can, could, may, should দিয়ে অনুরোধ ও পরামর্শ দিতে পারব"],
    story: [
      "লেখাটি বলে, পৃথিবীজুড়ে মানুষ আবার প্রাকৃতিক প্রতিকারের দিকে ঝুঁকছে—যা মূলত গাছপালা ও ভেষজ থেকে তৈরি। ভেষজ চিকিৎসা নতুন নয়, প্রাচীন সভ্যতাগুলোতেও এর চল ছিল।",
      "যেমন ছোটখাটো পোড়ায় ডাক্তার মলম দিতে পারেন, আর দাদি-নানিরা হয়তো অ্যালোভেরা বা ঠান্ডা পানি ব্যবহার করেন। সর্দি-কাশিতে তুলসী, মধু, আদা-চা, লেবুর রসের মতো ঘরোয়া উপায় প্রচলিত।",
      "দোকানে ফার্মাসিস্টের সাথে কথোপকথনে শুষ্ক ত্বকের জন্য লোশন বা অলিভ অয়েলের পরামর্শ দেখানো হয়েছে।",
      "মনে রাখো: ঘরোয়া উপায় ছোটখাটো সমস্যার জন্য; সমস্যা বাড়লে বা না সারলে অবশ্যই ডাক্তারের পরামর্শ নিতে হবে।"
    ],
    sentences: [
      ["Do you have anything for dry skin?", "শুষ্ক ত্বকের জন্য কিছু আছে?", "ফার্মেসিতে জিজ্ঞেস করা।"],
      ["You may try this lotion.", "আপনি এই লোশনটা ব্যবহার করে দেখতে পারেন।", "may = পারেন (পরামর্শ)।"],
      ["Honey is good for a cough.", "কাশিতে মধু উপকারী।", ""],
      ["Lemon juice has vitamin C.", "লেবুর রসে ভিটামিন সি আছে।", ""],
      ["If it gets worse, see a doctor.", "সমস্যা বাড়লে ডাক্তার দেখাও।", ""]
    ],
    phrasesTitle: "প্রাকৃতিক উপাদান",
    phrases: [["ginger", "আদা"], ["garlic", "রসুন"], ["clove", "লবঙ্গ"], ["cinnamon", "দারুচিনি"], ["basil (tulsi)", "তুলসী"], ["aloe vera", "অ্যালোভেরা"]],
    vocab: V([
      ["remedy", "REM-e-dy", "noun", "প্রতিকার", "Rest is the best remedy for tiredness.", "ক্লান্তির সেরা প্রতিকার বিশ্রাম।", "cure", "", "🩹"],
      ["natural", "NAT-u-ral", "adjective", "প্রাকৃতিক", "Honey is a natural food.", "মধু প্রাকৃতিক খাবার।", "", "artificial", "🌿"],
      ["herb", "HERB", "noun", "ভেষজ উদ্ভিদ", "Mint is a useful herb.", "পুদিনা একটি কাজের ভেষজ।", "plant", "", "🌱"],
      ["chemical", "CHEM-i-cal", "noun", "রাসায়নিক", "Keep chemicals away from children.", "রাসায়নিক শিশুদের থেকে দূরে রাখো।", "", "", "🧪"],
      ["prescribe", "pre-SCRIBE", "verb", "(ডাক্তারের) ওষুধ লিখে দেওয়া", "The doctor prescribed some tablets.", "ডাক্তার কিছু ট্যাবলেট লিখে দিলেন।", "", "", "📋"],
      ["pharmacist", "PHAR-ma-cist", "noun", "ফার্মাসিস্ট, ওষুধ বিক্রেতা", "Ask the pharmacist for help.", "ফার্মাসিস্টের সাহায্য নাও।", "chemist", "", "💊"],
      ["resistance", "re-SIS-tance", "noun", "প্রতিরোধক্ষমতা", "Good food builds resistance to disease.", "ভালো খাবার রোগ প্রতিরোধক্ষমতা বাড়ায়।", "immunity", "", "🛡️"],
      ["ginger", "GIN-ger", "noun", "আদা", "Ginger tea is warm and spicy.", "আদা-চা গরম আর ঝাঁঝালো।", "", "", "🫚"],
      ["munch", "MUNCH", "verb", "চিবানো", "The rabbit munched a carrot.", "খরগোশটা গাজর চিবাল।", "chew", "", "🐇"]
    ]),
    rulesIntro: "কিছু চাওয়া, প্রস্তাব দেওয়া আর পরামর্শে can, could, may, should ব্যবহার করি।",
    rules: [
      { title: "চাওয়া ও প্রস্তাব", body: "Can/Could I have …? দিয়ে চাই; You may/can try … দিয়ে প্রস্তাব দিই।", examples: [["Could I have a bandage, please?", "চাওয়া"], ["You can try this toothpaste.", "প্রস্তাব"]] },
      { title: "পরামর্শ", body: "should = উচিত; গুরুতর হলে বলো You should see a doctor.", examples: [["You should drink warm water.", "উপদেশ"], ["You should see a doctor.", "গুরুত্বপূর্ণ"]] }
    ],
    practice: {
      blanks: [
        ["Natural cures are mostly made of herbs and ___.", "plants", ["plants", "plastic", "metals"]],
        ["For a minor burn, a doctor may prescribe an ___.", "ointment", ["ointment", "ice-cream", "injection"]],
        ["Lemon juice contains vitamin ___.", "C", ["C", "D", "K"]],
        ["Mr Arman asked for something for dry ___.", "skin", ["skin", "eyes", "hair"]],
        ["Vitamin C increases body ___.", "resistance", ["resistance", "weight", "heat"]]
      ],
      truefalse: [
        ["Herbal cures are a very new invention.", false, "প্রাচীনকাল থেকেই প্রচলিত।"],
        ["People are turning to natural cures.", true, ""],
        ["Mr Arman chose the lotion.", true, ""],
        ["Home remedies can replace a doctor for serious illness.", false, "গুরুতর হলে ডাক্তার দেখাতে হবে।"]
      ],
      choose: [
        ["Which is a natural remedy?", "honey", ["honey", "plastic", "soap"], ""],
        ["You want a toothpaste. You say: ___", "Could I have a good toothpaste, please?", ["Could I have a good toothpaste, please?", "Toothpaste now!", "I toothpaste."], ""],
        ["The pharmacist suggests: ‘You ___ try this cream.’", "may", ["may", "must not", "did"], ""],
        ["‘Prescribe’ is done by a ___.", "doctor", ["doctor", "farmer", "pilot"], ""],
        ["A cut on your finger needs a ___.", "bandage", ["bandage", "spoon", "comb"], ""],
        ["‘Munch’ means ___.", "chew", ["chew", "run", "sleep"], ""]
      ],
      order: ["Do you have anything for a cough?", "You may try this syrup.", "Honey is good for a cough.", "You should see a doctor."],
      short: [
        ["What are natural cures made of?", "Mostly herbs and plants.", "ভেষজ ও গাছপালা।"],
        ["What did the pharmacist suggest for dry skin?", "A body lotion or olive oil.", "লোশন বা অলিভ অয়েল।"],
        ["Why is lemon juice good for a cold?", "Because it contains vitamin C.", "ভিটামিন সি আছে।"],
        ["When should we see a doctor?", "When a problem is serious or does not get better.", "গুরুতর হলে বা না সারলে।"]
      ],
      write: { prompt: "ফার্মেসিতে কিছু চাওয়ার একটা ছোট কথোপকথন লেখো (৪ লাইন)।", model: ["Pharmacist: Good morning. Can I help you?", "Me: I have cut my finger. Do you have something for it?", "Pharmacist: You can try this bandage.", "Me: Thank you. How much is it?"], help: "Can I help you? / Do you have …? / You can try …" }
    },
    tip: "ঘরোয়া উপায় সম্পর্কে দাদা-দাদির কাছ থেকে শুনে শিশু ইংরেজিতে তালিকা বানাক। মনে রাখবেন, ওষুধ বা চিকিৎসার সিদ্ধান্ত সবসময় চিকিৎসকের পরামর্শে নিন।"
  };
})();

// ৫ম শ্রেণি English for Today: ইউনিট ১১–২০। সব মূলভাব, উদাহরণ ও অনুশীলন প্রশ্নপাঠের নিজস্ব লেখা; মূল পাঠ বইয়ে পড়তে হবে।
(() => {
  const V = window.EFT5_V, U = window.EFT5_UNITS;

  U[11] = {
    no: 11, title: "Making Requests", bn: "অনুরোধ করা", pages: "৫৪–৬০", emoji: "🙏",
    goals: ["Can I / May I / Could you দিয়ে ভদ্রভাবে অনুরোধ করতে পারব", "অনুরোধে হ্যাঁ বা না ভদ্রভাবে বলতে পারব", "পথনির্দেশ (directions) দিতে ও বুঝতে পারব", "next to, opposite to, behind-এর মতো অবস্থানবাচক শব্দ ব্যবহার করতে পারব"],
    story: [
      "সালমা ক্লাসে মামুনের কাছে একটা বাড়তি পেনসিল চায়, মামুন খুশি মনে দেয়। শার্পনারও চাইলে মামুন দুঃখ প্রকাশ করে জানায়, তার কাছে নেই।",
      "মামুন সালমার আঁকার খাতা দেখতে চায় এবং ছবিগুলোর প্রশংসা করে। খাতার মাত্র দুই পাতা বাকি দেখে সালমা নতুন খাতা কেনার দোকানের খোঁজ চায়।",
      "মামুন জানায়, সরকারি কলেজের পাশে কলেজ রোডে ‘সিটি লাইব্রেরি’তে দরকারি জিনিস পাওয়া যায়। সে পথও বুঝিয়ে দেয়: সোজা গিয়ে বাঁয়ে কলেজ রোডে ঢুকলে লাইব্রেরি ডান দিকে।",
      "এই কথোপকথন থেকে আমরা শিখি কীভাবে ভদ্রভাবে কিছু চাইতে হয়, ‘না’ বললে কারণ জানাতে হয়, আর কীভাবে কাউকে পথ দেখাতে হয়।"
    ],
    people: [["👧", "Salma", "সালমা", "অনুরোধ করে"], ["👦", "Mamun", "মামুন", "সাহায্য করে, পথ দেখায়"]],
    sentences: [
      ["Excuse me. Can I use your pen, please?", "শুনছ? আমি কি তোমার কলমটা ব্যবহার করতে পারি?", "Excuse me দিয়ে কারও মনোযোগ নেওয়া।"],
      ["Could you tell me how to get there?", "সেখানে কীভাবে যাব, বলতে পারবে?", "Could you … সবচেয়ে ভদ্র অনুরোধগুলোর একটি।"],
      ["Sure. Here you are.", "অবশ্যই। এই নাও।", "হ্যাঁ বলার ভদ্র উপায়।"],
      ["Sorry, I can't. It's at home.", "দুঃখিত, পারছি না। ওটা বাসায়।", "না বললে কারণ জানানো ভদ্রতা।"],
      ["Go straight and turn left.", "সোজা গিয়ে বাঁয়ে ঘোরো।", "পথনির্দেশ।"]
    ],
    phrasesTitle: "পথ দেখানোর শব্দ",
    phrases: [["Go straight.", "সোজা যাও।"], ["Turn left. / Turn right.", "বাঁয়ে ঘোরো / ডানে ঘোরো।"], ["It's next to the bank.", "এটা ব্যাংকের পাশে।"], ["It's opposite to the park.", "এটা পার্কের উল্টো দিকে।"], ["It's behind the school.", "এটা স্কুলের পেছনে।"], ["It's in front of the mosque.", "এটা মসজিদের সামনে।"]],
    vocab: V([
      ["request", "re-QUEST", "noun/verb", "অনুরোধ", "He made a polite request.", "সে একটা ভদ্র অনুরোধ করল।", "ask", "order (আদেশ)", "🙏"],
      ["extra", "EX-tra", "adjective", "বাড়তি", "Do you have an extra eraser?", "তোমার কাছে কি বাড়তি রাবার আছে?", "spare", "", "➕"],
      ["sharpener", "SHARP-en-er", "noun", "শার্পনার, কাটার", "My sharpener is broken.", "আমার শার্পনার ভেঙে গেছে।", "", "", "✏️"],
      ["suggest", "sug-GEST", "verb", "পরামর্শ দেওয়া", "Can you suggest a good book?", "একটা ভালো বইয়ের কথা বলতে পারো?", "recommend", "", "💡"],
      ["direction", "di-REC-tion", "noun", "পথনির্দেশ, দিক", "He gave me directions to the station.", "তিনি আমাকে স্টেশনের পথ বলে দিলেন।", "way", "", "🧭"],
      ["straight", "STRAIGHT", "adverb", "সোজা", "Walk straight to the gate.", "গেট পর্যন্ত সোজা হাঁটো।", "directly", "", "⬆️"],
      ["opposite", "OP-po-site", "preposition", "উল্টো দিকে, বিপরীতে", "The shop is opposite the school.", "দোকানটা স্কুলের উল্টো দিকে।", "facing", "", "↔️"],
      ["behind", "be-HIND", "preposition", "পেছনে", "The cat is behind the door.", "বিড়ালটা দরজার পেছনে।", "at the back of", "in front of", "🔙"],
      ["polite", "po-LITE", "adjective", "ভদ্র", "Always be polite to elders.", "বড়দের সাথে সবসময় ভদ্র থাকো।", "courteous", "rude (অভদ্র)", "😊"]
    ]),
    rulesIntro: "ভদ্রভাবে কিছু চাইলে মানুষ খুশি মনে সাহায্য করে। আর পথ বোঝাতে অবস্থানবাচক শব্দ (preposition) লাগে।",
    rules: [
      { title: "অনুরোধ করা", body: "নিজে কিছু করতে চাইলে Can I / May I / Could I; অন্যকে কিছু করতে বললে Can you / Could you। শেষে please যোগ করো।", examples: [["May I come in?", "অনুমতি চাওয়া"], ["Could you open the window, please?", "অন্যকে অনুরোধ"]] },
      { title: "উত্তর দেওয়া", body: "হ্যাঁ বলতে Sure / Of course; না বলতে Sorry, I can't / Sorry, I don't + কারণ।", examples: [["Of course. Here it is.", "হ্যাঁ"], ["Sorry, I can't. It's broken.", "না + কারণ"]] },
      { title: "অবস্থান (Prepositions)", body: "next to (পাশে), opposite to (উল্টো দিকে), near (কাছে), behind (পেছনে), in front of (সামনে), outside (বাইরে)।", examples: [["The bank is next to the post office.", "পাশে"], ["The car is in front of the house.", "সামনে"]] }
    ],
    practice: {
      blanks: [
        ["___ me. Do you have an extra pencil?", "Excuse", ["Excuse", "Sorry", "Thank"]],
        ["___ I use your sharpener, please?", "Can", ["Can", "Do", "Am"]],
        ["Sorry, I ___ have a sharpener.", "don't", ["don't", "doesn't", "am"]],
        ["Go ___ and then turn left.", "straight", ["straight", "behind", "under"]],
        ["The library is ___ to the college.", "next", ["next", "behind", "front"]],
        ["The jeep is in ___ of the house.", "front", ["front", "next", "opposite"]]
      ],
      truefalse: [
        ["Mamun gave Salma a pencil.", true, ""],
        ["Mamun had a sharpener.", false, "তার কাছে শার্পনার ছিল না।"],
        ["Salma's drawing book had many pages left.", false, "মাত্র দুই পাতা বাকি।"],
        ["The City Library is on the College Road.", true, ""],
        ["Mamun did not help Salma.", false, "সে পথ দেখিয়ে সাহায্য করল।"]
      ],
      choose: [
        ["You want a glass of water. You say: ___", "Could I have a glass of water, please?", ["Could I have a glass of water, please?", "Give water now!", "Water is good."], "ভদ্র অনুরোধ।"],
        ["You want someone to open the door. You say: ___", "Could you open the door, please?", ["Could you open the door, please?", "Door open.", "I open door."], ""],
        ["The polite way to say ‘no’ is: ___", "Sorry, I can't. I need it now.", ["Sorry, I can't. I need it now.", "No!", "Go away."], "না বললে কারণ দাও।"],
        ["The cow is ___ the cow-shed. (ভেতরে নয়)", "outside", ["outside", "inside", "under"], ""],
        ["‘Opposite to’ means ___.", "facing, on the other side", ["facing, on the other side", "on top", "inside"], ""],
        ["How do you get someone's attention politely?", "Excuse me.", ["Excuse me.", "Hey you!", "Listen!"], ""]
      ],
      order: ["Could you lend me your umbrella?", "May I see your drawing book?", "Go straight and turn right.", "The library is next to the college."],
      short: [
        ["What did Salma first ask for?", "She asked for an extra pencil.", "একটা বাড়তি পেনসিল।"],
        ["Why couldn't Mamun give a sharpener?", "Because he didn't have one.", "কারণ তার কাছে ছিল না।"],
        ["Where is the City Library?", "It is on the College Road, next to the government college.", "কলেজ রোডে, সরকারি কলেজের পাশে।"],
        ["Ask a stranger the time politely.", "Excuse me. Could you tell me the time, please?", "ভদ্রভাবে সময় জিজ্ঞেস করা।"]
      ],
      write: { prompt: "তোমার স্কুল থেকে বাসার পথ ৩টি বাক্যে বুঝিয়ে লেখো।", model: ["Go straight from the school gate.", "Turn left at the mosque.", "My house is next to the big mango tree."], help: "ব্যবহার করো: Go straight / Turn left / next to …" }
    },
    tip: "বাসায় 'দোকান-দোকান' খেলুন: শিশু ক্রেতা সেজে ইংরেজিতে চাইবে (Could I have …, please?), আপনি কখনো হ্যাঁ, কখনো কারণসহ না বলবেন। পরে ঘরের ভেতরে কোনো জিনিস লুকিয়ে ইংরেজিতে পথ বলে খুঁজতে দিন।"
  };

  U[12] = {
    no: 12, title: "Eating Healthy", bn: "স্বাস্থ্যকর খাবার", pages: "৬১–৬৮", emoji: "🥗",
    goals: ["স্বাস্থ্যকর আর অস্বাস্থ্যকর খাবার আলাদা করতে পারব", "খাবারের স্বাদ বোঝাতে Adjective ব্যবহার করতে পারব", "কতবার/কীভাবে বোঝাতে Adverb ব্যবহার করতে পারব", "should, shouldn't, must দিয়ে উপদেশ দিতে পারব"],
    story: [
      "টিফিনের সময় শিহাব, সারাহ আর মং একসাথে খেতে বসে। সারাহ বলে, সে প্রতিদিন চিকেন বার্গার খেতে চায়; মং সতর্ক করে, নিয়মিত খেলে মোটা আর অসুস্থ হওয়ার ভয় আছে।",
      "মং এনেছে রুটি আর কলা, সারাহর টিফিনে ডিম আর সবুজ সবজি দেওয়া নুডলস। শিহাবের টিফিনে মিষ্টি কেক আর জুস দেখে সারাহ বলে, বেশি চিনির খাবার শরীরের জন্য ক্ষতিকর।",
      "শিহাব বলে স্বাস্থ্যকর খাবার সবসময় মজার নয়, কিন্তু মং-এর কাছে ফল আর সবজি খুবই সুস্বাদু। সারাহ মনে করিয়ে দেয়, রান্নার আগে খাবার ভালো করে ধুতে হয়।",
      "টিফিনের সময় শেষ হয়ে আসায় মং তাড়াতাড়ি খেতে চায়, কিন্তু শিহাব বলে তাড়াহুড়ো করে খেলে হজমে সমস্যা হয়, তাই ধীরে খাওয়া উচিত।"
    ],
    people: [["👦", "Shihab", "শিহাব", "কেক আর জুস"], ["👧", "Sarah", "সারাহ", "নুডলস, বার্গার পছন্দ"], ["👦🏻", "Mong", "মং", "রুটি আর কলা"]],
    sentences: [
      ["You shouldn't eat junk food too often.", "জাঙ্ক ফুড বেশি বেশি খাওয়া উচিত না।", "shouldn't = উচিত না।"],
      ["Fruits give us energy.", "ফল আমাদের শক্তি দেয়।", ""],
      ["We must wash food before cooking.", "রান্নার আগে খাবার অবশ্যই ধুতে হবে।", "must = অবশ্যই করতে হবে।"],
      ["We should eat slowly.", "আমাদের ধীরে খাওয়া উচিত।", "slowly একটা adverb।"],
      ["This mango tastes sweet.", "এই আমটার স্বাদ মিষ্টি।", "tastes + স্বাদ।"]
    ],
    phrasesTitle: "স্বাদের শব্দ",
    phrases: [["sweet — mango, sugar", "মিষ্টি"], ["sour — tamarind, olive", "টক"], ["bitter — bitter gourd", "তেতো"], ["spicy — singara, chilli", "ঝাল"], ["salty — chips", "নোনতা"], ["crispy — French fries", "মচমচে"]],
    vocab: V([
      ["healthy", "HEALTH-y", "adjective", "স্বাস্থ্যকর", "Vegetables are healthy food.", "সবজি স্বাস্থ্যকর খাবার।", "nutritious", "unhealthy", "🥦"],
      ["junk food", "JUNK food", "noun", "অস্বাস্থ্যকর ভাজাপোড়া/প্যাকেট খাবার", "Chips and fizzy drinks are junk food.", "চিপস আর কোমল পানীয় জাঙ্ক ফুড।", "fast food", "healthy food", "🍟"],
      ["energy", "EN-er-gy", "noun", "শক্তি", "Rice gives us energy.", "ভাত আমাদের শক্তি দেয়।", "strength", "", "⚡"],
      ["delicious", "de-LI-cious", "adjective", "সুস্বাদু", "Mother's khichuri is delicious.", "মায়ের খিচুড়ি সুস্বাদু।", "tasty, yummy", "tasteless", "😋"],
      ["sugary", "SU-gar-y", "adjective", "চিনিযুক্ত, খুব মিষ্টি", "Too many sugary drinks are bad for teeth.", "বেশি চিনির পানীয় দাঁতের জন্য খারাপ।", "sweet", "", "🍬"],
      ["avoid", "a-VOID", "verb", "এড়িয়ে চলা", "Avoid dirty water.", "ময়লা পানি এড়িয়ে চলো।", "keep away from", "", "🚫"],
      ["properly", "PROP-er-ly", "adverb", "ঠিকভাবে, ভালো করে", "Wash your hands properly.", "ভালো করে হাত ধোও।", "correctly", "carelessly", "🧼"],
      ["hastily", "HAST-i-ly", "adverb", "তাড়াহুড়ো করে", "Don't cross the road hastily.", "তাড়াহুড়ো করে রাস্তা পার হয়ো না।", "quickly", "slowly", "🏃"],
      ["digestion", "di-GES-tion", "noun", "হজম", "Fruits help digestion.", "ফল হজমে সাহায্য করে।", "", "", "🫃"],
      ["fresh", "FRESH", "adjective", "তাজা", "Buy fresh fish from the market.", "বাজার থেকে তাজা মাছ কেনো।", "new", "stale (বাসি)", "🍎"]
    ]),
    rulesIntro: "এই ইউনিটে তিনটি নিয়ম: কেমন (Adjective), কতবার/কীভাবে (Adverb) আর উপদেশ (Modal verb)।",
    rules: [
      { title: "Adjective (বিশেষণ)", body: "মানুষ, জায়গা বা জিনিস কেমন, তা বোঝায়।", examples: [["a small house", "ছোট বাড়ি"], ["a black dog", "কালো কুকুর"], ["Mangoes taste delicious.", "সুস্বাদু"]] },
      { title: "Adverb (ক্রিয়াবিশেষণ)", body: "কাজটা কতবার বা কীভাবে হয়, তা বোঝায়। অনেকগুলোর শেষে -ly থাকে, তবে সবগুলোর না।", examples: [["I always go to school on time.", "কতবার: সবসময়"], ["She sometimes watches cartoons.", "মাঝে মাঝে"], ["Please speak slowly.", "কীভাবে: ধীরে"]] },
      { title: "should / shouldn't / must", body: "should = উচিত, shouldn't = উচিত না, must = অবশ্যই করতে হবে (বাধ্যতামূলক)।", examples: [["You should eat vegetables.", "উপদেশ"], ["You shouldn't eat too much sugar.", "নিষেধমূলক উপদেশ"], ["You must drink safe water.", "বাধ্যতামূলক"]] }
    ],
    practice: {
      blanks: [
        ["Bananas have vitamins to give you ___.", "energy", ["energy", "sugar", "fever"]],
        ["You ___ eat junk food too often.", "shouldn't", ["shouldn't", "should", "must"]],
        ["We ___ wash food properly before cooking.", "must", ["must", "mustn't", "can't"]],
        ["Eating ___ can cause digestion problems.", "hastily", ["hastily", "slowly", "properly"]],
        ["Bitter gourd tastes ___.", "bitter", ["bitter", "sweet", "salty"]],
        ["I ___ brush my teeth before bed.", "always", ["always", "never", "badly"]]
      ],
      truefalse: [
        ["Mong brought bread and a banana.", true, ""],
        ["Sarah wanted a chicken burger every day.", true, ""],
        ["Mong eats junk food every day.", false, "মং সাধারণত জাঙ্ক ফুড এড়িয়ে চলে।"],
        ["Shihab thinks we should eat slowly.", true, "তাড়াহুড়োয় হজমে সমস্যা হয়।"],
        ["Sugary food is very good for health.", false, "বেশি চিনি ক্ষতিকর।"]
      ],
      choose: [
        ["Which is an adjective?", "delicious", ["delicious", "slowly", "eat"], "খাবার কেমন তা বোঝায়।"],
        ["Which is an adverb?", "quickly", ["quickly", "quick", "quickness"], "-ly যোগে adverb।"],
        ["Which food is healthy?", "fruits and vegetables", ["fruits and vegetables", "chips and cola", "sweets every day"], ""],
        ["Tamarind tastes ___.", "sour", ["sour", "sweet", "bitter"], ""],
        ["To give strong advice that you must follow: ___", "You must drink pure water.", ["You must drink pure water.", "You may drink pure water.", "You drank pure water."], ""],
        ["She ___ plays cricket with her brother. (মাঝে মাঝে)", "sometimes", ["sometimes", "never", "properly"], ""],
        ["The French fries were very ___.", "crispy", ["crispy", "sour", "leafy"], ""]
      ],
      order: ["You should eat fresh fruits.", "We must wash our hands.", "Junk food can make us sick.", "Please eat slowly."],
      short: [
        ["What did Mong bring for tiffin?", "Bread and a banana.", "রুটি আর কলা।"],
        ["Why shouldn't we eat junk food often?", "Because it can make us fat and sick.", "মোটা আর অসুস্থ করে।"],
        ["What must we do before cooking?", "We must wash the food properly.", "খাবার ভালো করে ধুতে হবে।"],
        ["Why should we eat slowly?", "Because eating hastily can cause digestion problems.", "তাড়াহুড়োয় হজমে সমস্যা হয়।"]
      ],
      write: { prompt: "জাঙ্ক ফুড বেশি খায় এমন এক কাজিনকে should/shouldn't/must দিয়ে ৩টি উপদেশ লেখো।", model: ["You should eat fruits and vegetables every day.", "You shouldn't drink too many soft drinks.", "You must wash your hands before eating."], help: "শুরু করো: You should … / You shouldn't … / You must …" }
    },
    tip: "বাজার করার সময় বা টিফিন গোছানোর সময় শিশুকে জিজ্ঞেস করুন: Is it healthy? How does it taste? সে ইংরেজিতে sweet/sour/crispy বলে উত্তর দিক।"
  };

  U[13] = {
    no: 13, title: "Quality Time Together", bn: "পরিবারের সাথে ভালো সময়", pages: "৬৯–৭৩", emoji: "👨‍👩‍👧‍👦",
    goals: ["গল্প পড়ে অতিরিক্ত স্ক্রিন ব্যবহারের ক্ষতি বুঝতে পারব", "নতুন শব্দের অর্থ মেলাতে পারব", "Prefix ও Suffix যোগ করে নতুন শব্দ বানাতে পারব"],
    story: [
      "পঞ্চম শ্রেণির যমজ ভাইবোন নাঈমা আর মাসুক। নাঈমা ব্যাডমিন্টন, মাসুক ফুটবল ভালোবাসে; অবসরে মা-বাবার সাথে খেলে, তাদের বাড়ি আনন্দে ভরা।",
      "একদিন ইতালিতে থাকা আত্মীয় একটা ট্যাবলেট পাঠান। প্রথমে পড়া শেষে খেলত, কিন্তু ধীরে ধীরে ট্যাবলেট বাইরে খেলার চেয়েও প্রিয় হয়ে যায়; বন্ধু ডাকলেও তারা যায় না।",
      "তারা খিটখিটে হয়ে যায়, রেগে যায়, রাতে ঠিকমতো ঘুমায় না, সারাদিন ঘুম-ঘুম লাগে। মা ট্যাবলেট নিয়ে নিলে মাসুক কান্নাকাটি করে। মা-বাবা খুব চিন্তিত হয়ে পড়েন।",
      "বাবা নরম গলায় বোঝান, এই যন্ত্র তাদের সময়, ঘুম, পড়াশোনা আর বন্ধুদের কেড়ে নিচ্ছে। লজ্জা পেয়ে তারা কথা দেয়, অনুমতি ছাড়া ট্যাবলেট ধরবে না। এরপর ছুটির দিনে সবাই মিলে গল্প করে, তারা আবার বাইরে খেলে, বাড়িটা আবার আনন্দে ভরে ওঠে।"
    ],
    people: [["👧", "Naima", "নাঈমা", "ব্যাডমিন্টন"], ["👦", "Masuk", "মাসুক", "ফুটবল"]],
    sentences: [
      ["They were twins.", "তারা যমজ ছিল।", "twins = যমজ।"],
      ["The tablet became more exciting than playing outside.", "ট্যাবলেট বাইরে খেলার চেয়েও মজার হয়ে উঠল।", "more … than = …-এর চেয়ে বেশি।"],
      ["They felt ashamed.", "তারা লজ্জা পেল।", "ashamed = লজ্জিত।"],
      ["They promised to use it only with permission.", "তারা কথা দিল, অনুমতি নিয়েই ব্যবহার করবে।", "promise = কথা দেওয়া।"],
      ["Our home became full of joy again.", "আমাদের বাড়ি আবার আনন্দে ভরে উঠল।", ""]
    ],
    phrasesTitle: "স্ক্রিন কমানোর ভালো অভ্যাস",
    phrases: [["I play outside every afternoon.", "আমি প্রতি বিকেলে বাইরে খেলি।"], ["I use the tablet with permission.", "আমি অনুমতি নিয়ে ট্যাবলেট চালাই।"], ["We share stories at dinner.", "রাতের খাবারে আমরা গল্প করি।"], ["I go to bed on time.", "আমি সময়মতো ঘুমাতে যাই।"]],
    vocab: V([
      ["twins", "TWINS", "noun", "যমজ", "Rina and Mina are twins.", "রিনা আর মিনা যমজ।", "", "", "👯"],
      ["tablet", "TAB-let", "noun", "ট্যাবলেট (ডিজিটাল যন্ত্র)", "My uncle reads books on his tablet.", "চাচা তার ট্যাবলেটে বই পড়েন।", "device", "", "📱"],
      ["grumpy", "GRUM-py", "adjective", "খিটখিটে", "He is grumpy when he is hungry.", "ক্ষুধা পেলে সে খিটখিটে হয়ে যায়।", "bad-tempered", "cheerful", "😠"],
      ["ashamed", "a-SHAMED", "adjective", "লজ্জিত", "I felt ashamed of my lie.", "মিথ্যা বলায় আমি লজ্জিত হলাম।", "sorry", "proud", "😳"],
      ["promise", "PROM-ise", "verb", "কথা দেওয়া, প্রতিশ্রুতি", "I promise to finish my homework.", "আমি কথা দিচ্ছি হোমওয়ার্ক শেষ করব।", "give your word", "break a promise", "🤞"],
      ["permission", "per-MIS-sion", "noun", "অনুমতি", "Ask for permission before you go out.", "বাইরে যাওয়ার আগে অনুমতি নাও।", "consent", "", "✅"],
      ["precious", "PRE-cious", "adjective", "মূল্যবান", "Time is precious.", "সময় মূল্যবান।", "valuable", "worthless", "💎"],
      ["realise", "RE-a-lise", "verb", "বুঝতে পারা", "She realised her mistake.", "সে নিজের ভুল বুঝতে পারল।", "understand", "", "💡"],
      ["worried", "WOR-ried", "adjective", "চিন্তিত", "Mother was worried about my fever.", "মা আমার জ্বর নিয়ে চিন্তিত ছিলেন।", "anxious", "relaxed", "😟"]
    ]),
    rulesIntro: "মূল শব্দের আগে বা পরে ছোট অংশ জুড়ে দিলে নতুন অর্থের শব্দ হয়।",
    rules: [
      { title: "Prefix (শব্দের আগে)", body: "un-, dis-, re-, in-, ir- আগে বসে অর্থ বদলায়; প্রায়ই বিপরীত অর্থ হয়।", examples: [["happy → unhappy", "অসুখী"], ["like → dislike", "অপছন্দ"], ["write → rewrite", "আবার লেখা"], ["complete → incomplete", "অসম্পূর্ণ"]] },
      { title: "Suffix (শব্দের পরে)", body: "-er, -ness, -ly, -ful, -ment, -y পরে বসে শব্দের ধরন বা অর্থ বদলায়।", examples: [["sing → singer", "গায়ক"], ["sad → sadness", "দুঃখ"], ["help → helpful", "সহায়ক"], ["agree → agreement", "চুক্তি, সম্মতি"]] }
    ],
    practice: {
      blanks: [
        ["Naima and Masuk were ___.", "twins", ["twins", "cousins", "friends"]],
        ["The tablet came from a relative in ___.", "Italy", ["Italy", "India", "Japan"]],
        ["Using the tablet too much made them ___.", "grumpy", ["grumpy", "cheerful", "strong"]],
        ["They felt ___ when their dad talked to them.", "ashamed", ["ashamed", "proud", "hungry"]],
        ["They promised not to use it without ___.", "permission", ["permission", "money", "light"]],
        ["Every weekend, the family shared funny ___.", "stories", ["stories", "tablets", "games"]]
      ],
      truefalse: [
        ["Naima loved playing badminton.", true, ""],
        ["The twins slept well when they used the tablet a lot.", false, "রাতে ঠিকমতো ঘুমাত না।"],
        ["Their parents were happy with their screen time.", false, "মা-বাবা চিন্তিত ছিলেন।"],
        ["The twins started playing outside again.", true, ""],
        ["Mr. Rakib lived in Bangladesh.", false, "তিনি ইতালিতে থাকতেন।"]
      ],
      choose: [
        ["un + happy = ___", "unhappy", ["unhappy", "happyun", "dishappy"], ""],
        ["sing + er = ___ (যে গান গায়)", "singer", ["singer", "singly", "singness"], ""],
        ["The opposite of ‘agree’ is ___.", "disagree", ["disagree", "unagree", "reagree"], ""],
        ["help + ful = ___", "helpful", ["helpful", "helpness", "unhelp"], ""],
        ["To write again is to ___.", "rewrite", ["rewrite", "miswrite", "writer"], ""],
        ["‘grumpy’ means ___.", "easily annoyed", ["easily annoyed", "very happy", "very tall"], ""]
      ],
      order: ["They were very good students.", "Time is very precious.", "We play outside every afternoon.", "They promised to listen to their parents."],
      short: [
        ["Where did Mr. Rakib live?", "He lived in Italy.", "ইতালিতে।"],
        ["How did the twins change after using the tablet a lot?", "They became grumpy and angry, and couldn't sleep well.", "খিটখিটে, রাগী, ঘুম কম।"],
        ["What did they promise?", "Not to use the tablet without their parents' permission.", "অনুমতি ছাড়া ট্যাবলেট নয়।"],
        ["What do you like to do in your free time?", "I like to … (নিজের উত্তর)", "নিজের মতো লেখো।"]
      ],
      write: { prompt: "স্ক্রিন ছাড়া অবসরে তুমি কী কী করতে চাও, ৩টি বাক্যে লেখো।", model: ["I like to play football with my friends.", "I help my mother water the plants.", "At night, I read storybooks with my father."], help: "শুরু করো: I like to … / I help … / I read …" }
    },
    tip: "পরিবারে একটা 'স্ক্রিন-ছাড়া সময়' ঠিক করুন, যেমন রাতের খাবারের সময়। তখন সবাই ইংরেজিতে একটা করে মজার বাক্য বলবে: Today I … । শিশু নিজেই নিয়মটা ঠিক করতে অংশ নিলে মানতে সহজ হয়।"
  };

  U[14] = {
    no: 14, title: "The Champion Girl", bn: "চ্যাম্পিয়ন মেয়ে", pages: "৭৪–৭৮", emoji: "♟️",
    goals: ["গল্প পড়ে সঠিক উত্তর বাছাই করতে পারব", "want to be দিয়ে ভবিষ্যতের পেশার কথা বলতে পারব", "বিশেষ চাহিদাসম্পন্ন বন্ধুকে কীভাবে সাহায্য করা যায়, তা বলতে পারব"],
    story: [
      "লিপি গ্রামে দাদা-দাদির সাথে থাকে আর কাছের প্রাথমিক বিদ্যালয়ে পড়ে। তার মুখে উজ্জ্বল হাসি, মনে অনেক স্বপ্ন; সে হাঁটতে পারে না, তাই হুইলচেয়ারে চলাফেরা করে।",
      "প্রতিদিন সে সময়মতো তৈরি হয়ে স্কুলে যায়। সহপাঠীরা তাকে সামনের বেঞ্চে বসতে আর চলাফেরায় সাহায্য করে, খেলায় ডাকে। শিক্ষিকা মিস অনিতা তার টেবিল এমনভাবে রাখেন যাতে সে বোর্ড পরিষ্কার দেখতে পায়।",
      "স্কুল লিপির সবচেয়ে প্রিয় জায়গা। গল্প শোনা, ছবি আঁকা আর দাবা খেলা তার ভালো লাগে। স্কুলের দাবা প্রতিযোগিতায় সে মনোযোগ ধরে রেখে জিতে যায়; পুরস্কারে পায় একটা ক্রেস্ট আর কাঠের দাবার সেট।",
      "লিপি মিস অনিতার মতো শিক্ষক হতে চায় এবং এলাকার শিশুদের জন্য একটা স্কুল গড়ার স্বপ্ন দেখে। সে বিশ্বাস করে, বিশেষ চাহিদাসম্পন্ন মানুষও জীবনে অসাধারণ কিছু করতে পারে।"
    ],
    people: [["👧🏽", "Lipi", "লিপি", "দাবা খেলোয়াড়"], ["👩‍🏫", "Ms. Anita", "মিস অনিতা", "শ্রেণিশিক্ষিকা"]],
    sentences: [
      ["She uses a wheelchair to move.", "সে চলাফেরার জন্য হুইলচেয়ার ব্যবহার করে।", ""],
      ["School is her favourite place.", "স্কুল তার সবচেয়ে প্রিয় জায়গা।", "favourite = সবচেয়ে প্রিয়।"],
      ["She won the chess competition.", "সে দাবা প্রতিযোগিতায় জিতল।", "won = win-এর অতীত রূপ।"],
      ["I want to be a teacher.", "আমি শিক্ষক হতে চাই।", "want to be + পেশা।"],
      ["Everyone can achieve amazing things.", "সবাই অসাধারণ কিছু অর্জন করতে পারে।", "achieve = অর্জন করা।"]
    ],
    phrasesTitle: "পেশার নাম",
    phrases: [["teacher", "শিক্ষক"], ["doctor", "চিকিৎসক"], ["engineer", "প্রকৌশলী"], ["farmer", "কৃষক"], ["pilot", "বৈমানিক"], ["painter", "চিত্রশিল্পী"]],
    vocab: V([
      ["champion", "CHAM-pi-on", "noun", "বিজয়ী, চ্যাম্পিয়ন", "Our school became the football champion.", "আমাদের স্কুল ফুটবলে চ্যাম্পিয়ন হলো।", "winner", "loser", "🏆"],
      ["wheelchair", "WHEEL-chair", "noun", "হুইলচেয়ার", "The ramp helps wheelchair users.", "ঢালু পথ হুইলচেয়ার ব্যবহারকারীদের সাহায্য করে।", "", "", "♿"],
      ["comfortable", "COM-fort-a-ble", "adjective", "স্বস্তিদায়ক, আরামদায়ক", "This chair is very comfortable.", "এই চেয়ারটা খুব আরামদায়ক।", "relaxed", "uncomfortable", "🛋️"],
      ["competition", "com-pe-TI-tion", "noun", "প্রতিযোগিতা", "I joined the spelling competition.", "আমি বানান প্রতিযোগিতায় যোগ দিলাম।", "contest", "", "🥇"],
      ["opponent", "op-PO-nent", "noun", "প্রতিপক্ষ", "She shook hands with her opponent.", "সে প্রতিপক্ষের সাথে হাত মেলাল।", "rival", "teammate", "🤺"],
      ["focused", "FO-cused", "adjective", "মনোযোগী", "Stay focused during the exam.", "পরীক্ষার সময় মনোযোগী থাকো।", "attentive", "distracted", "🎯"],
      ["inspiration", "in-spi-RA-tion", "noun", "অনুপ্রেরণা", "My father is my inspiration.", "আমার বাবা আমার অনুপ্রেরণা।", "motivation", "", "🌟"],
      ["congratulate", "con-GRAT-u-late", "verb", "অভিনন্দন জানানো", "We congratulated the winner.", "আমরা বিজয়ীকে অভিনন্দন জানালাম।", "praise", "", "👏"],
      ["achieve", "a-CHIEVE", "verb", "অর্জন করা", "Hard work helps us achieve our goals.", "পরিশ্রম লক্ষ্য অর্জনে সাহায্য করে।", "gain, reach", "fail", "🏅"]
    ]),
    rulesIntro: "ভবিষ্যতে কী হতে চাও, তা বলতে want to be ব্যবহার করি।",
    rules: [
      { title: "want to be / wants to be", body: "I, you, we, they-এর সাথে want to be; he, she বা একজনের নামের সাথে wants to be।", examples: [["I want to be a doctor.", "আমি চিকিৎসক হতে চাই।"], ["She wants to be a painter.", "সে চিত্রশিল্পী হতে চায়।"], ["They want to be farmers.", "তারা কৃষক হতে চায়।"]] },
      { title: "বন্ধুকে সাহায্য করা", body: "যে বন্ধু দেখতে, শুনতে বা হাঁটতে অসুবিধা বোধ করে, তাকে সাহায্যের কথা ইংরেজিতে বলা যায়।", examples: [["I will help her carry her bag.", "ব্যাগ বইতে সাহায্য"], ["I will read the lesson aloud for him.", "জোরে পড়ে শোনানো"]] }
    ],
    practice: {
      blanks: [
        ["Lipi lives with her ___.", "grandparents", ["grandparents", "uncle", "teacher"]],
        ["She uses a ___ to move.", "wheelchair", ["wheelchair", "bicycle", "boat"]],
        ["Lipi loves playing ___.", "chess", ["chess", "football", "cricket"]],
        ["Ms. Anita is her ___.", "inspiration", ["inspiration", "opponent", "sister"]],
        ["Lipi ___ to be a teacher.", "wants", ["wants", "want", "wanting"]],
        ["She received a crest and a set of wooden ___.", "chess", ["chess", "books", "pens"]]
      ],
      truefalse: [
        ["Lipi lives in a big city.", false, "সে একটা ছোট গ্রামে থাকে।"],
        ["Her classmates help her at school.", true, ""],
        ["Lipi does not like going to school.", false, "স্কুল তার প্রিয় জায়গা।"],
        ["Lipi won the chess competition.", true, ""],
        ["She wants to set up a school for local children.", true, ""]
      ],
      choose: [
        ["Where does Lipi live?", "In a small village", ["In a small village", "In a big city", "In a big flat"], ""],
        ["How does her teacher help her?", "By making sure she can see the board", ["By making sure she can see the board", "By giving extra homework", "By letting her leave early"], ""],
        ["He ___ to be a pilot.", "wants", ["wants", "want", "wanted be"], "he-এর সাথে wants।"],
        ["We ___ to be engineers.", "want", ["want", "wants", "wanting"], ""],
        ["Why does Lipi want to set up a school?", "To help other children learn", ["To help other children learn", "To be famous", "To win more chess"], ""],
        ["Opposite of ‘focused’ is ___.", "distracted", ["distracted", "attentive", "careful"], ""]
      ],
      order: ["I want to be a doctor.", "She won the chess competition.", "School is her favourite place.", "Her classmates help her every day."],
      short: [
        ["How does Lipi get to her seat?", "Her classmates help her sit on the front bench.", "সহপাঠীরা সাহায্য করে।"],
        ["What competition did Lipi win?", "She won the chess competition.", "দাবা প্রতিযোগিতা।"],
        ["Why does Lipi want to be a teacher?", "Because Ms. Anita is her inspiration.", "মিস অনিতা তার অনুপ্রেরণা।"],
        ["What do you want to be?", "I want to be a/an … (নিজের উত্তর)", "নিজের স্বপ্নের কথা।"]
      ],
      write: { prompt: "তুমি কী হতে চাও আর কেন, ৩টি বাক্যে লেখো।", model: ["I want to be a doctor.", "I want to help sick people in my village.", "My aunt is a doctor and she is my inspiration."], help: "শুরু করো: I want to be … / I want to …" }
    },
    tip: "শিশুর সাথে কথা বলুন ক্লাসে কেউ বিশেষ সাহায্য চাইলে সে কী করতে পারে। পরিবারের সবাই ইংরেজিতে বলুন I wanted to be … when I was young, শিশুও নিজের স্বপ্নের কথা বলুক।"
  };

  U[15] = {
    no: 15, title: "Poem: The Secret Song", bn: "কবিতা: গোপন গান", pages: "৭৯–৮১", emoji: "🦉",
    goals: ["কবিতাটি ছন্দ মেনে আবৃত্তি করতে পারব", "কবিতায় কে কী দেখেছে, তা বলতে পারব", "প্রকৃতিতে কী দেখি, শুনি আর গন্ধ পাই, ইংরেজিতে তালিকা করতে পারব"],
    story: [
      "মার্কিন শিশুসাহিত্যিক মার্গারেট ওয়াইজ ব্রাউনের এই কবিতায় প্রকৃতির ছোট ছোট গোপন মুহূর্তের কথা আছে, যেগুলো সাধারণত কেউ খেয়াল করে না।",
      "প্রতিটি স্তবকে একটা প্রশ্ন: কে দেখেছে? উত্তরে একেকটা প্রাণী বলে, ‘আমি’। গোলাপের পাপড়ি ঝরে পড়া দেখে মাকড়সা, পাখির গায়ে সূর্যাস্তের ঝিলিক দেখে মাছ, সাগরে কুয়াশা নামা দেখে সামুদ্রিক কবুতর।",
      "ভোরের প্রথম আলো দেখে রাতজাগা পেঁচা, আর পাথরের গায়ে ধীরে ধীরে শ্যাওলা জমা দেখে ধূসর শেয়াল। মানুষ জানে না, শুধু ওরাই জানে।",
      "কবিতাটা আমাদের মনে করিয়ে দেয়: চারপাশে মন দিয়ে তাকালে প্রকৃতির অনেক সুন্দর জিনিস চোখে পড়ে।"
    ],
    sentences: [
      ["Who saw it?", "কে দেখেছে?", "Who দিয়ে মানুষ/প্রাণী সম্পর্কে প্রশ্ন।"],
      ["The spider saw the petals fall.", "মাকড়সা পাপড়ি ঝরতে দেখেছে।", ""],
      ["The owl stays awake at night.", "পেঁচা রাতে জেগে থাকে।", ""],
      ["I can smell the flowers.", "আমি ফুলের গন্ধ পাচ্ছি।", "smell = গন্ধ পাওয়া।"],
      ["Nature is full of beautiful things.", "প্রকৃতি সুন্দর জিনিসে ভরা।", "full of = দিয়ে ভরা।"]
    ],
    phrasesTitle: "কে কী দেখেছে (কবিতা অবলম্বনে)",
    phrases: [["spider 🕷️ → petals falling from a rose", "মাকড়সা → গোলাপের পাপড়ি ঝরা"], ["fish 🐟 → sunset shining on a bird", "মাছ → পাখির গায়ে সূর্যাস্তের আলো"], ["sea pigeon 🕊️ → fog over the sea", "সামুদ্রিক কবুতর → সাগরে কুয়াশা"], ["night owl 🦉 → the first light of the sun", "পেঁচা → ভোরের প্রথম আলো"], ["gray fox 🦊 → moss on a stone", "ধূসর শেয়াল → পাথরে শ্যাওলা"]],
    vocab: V([
      ["secret", "SE-cret", "noun/adjective", "গোপন", "Can you keep a secret?", "তুমি কি গোপন কথা রাখতে পারো?", "hidden", "open, known", "🤫"],
      ["petal", "PET-al", "noun", "পাপড়ি", "A rose has soft petals.", "গোলাপের পাপড়ি নরম।", "", "", "🌹"],
      ["sunset", "SUN-set", "noun", "সূর্যাস্ত", "The sky turns orange at sunset.", "সূর্যাস্তে আকাশ কমলা হয়ে যায়।", "dusk", "sunrise", "🌇"],
      ["fog", "FOG", "noun", "কুয়াশা", "We could not see the road in the fog.", "কুয়াশায় আমরা রাস্তা দেখতে পাইনি।", "mist", "", "🌫️"],
      ["owl", "OWL", "noun", "পেঁচা", "Owls hunt at night.", "পেঁচা রাতে শিকার করে।", "", "", "🦉"],
      ["moss", "MOSS", "noun", "শ্যাওলা", "Green moss grows on wet walls.", "ভেজা দেয়ালে সবুজ শ্যাওলা জন্মায়।", "", "", "🪨"],
      ["creep", "CREEP", "verb", "ধীরে ধীরে এগোনো", "A snail creeps slowly.", "শামুক ধীরে ধীরে এগোয়।", "crawl", "rush", "🐌"],
      ["alone", "a-LONE", "adjective/adverb", "একা", "He sat alone under the tree.", "সে গাছের নিচে একা বসে রইল।", "by oneself", "together", "🧍"],
      ["gray (grey)", "GRAY", "adjective", "ধূসর", "The sky is gray before rain.", "বৃষ্টির আগে আকাশ ধূসর থাকে।", "", "", "🩶"]
    ]),
    rulesIntro: "কবিতাটি প্রশ্ন-উত্তরের ছন্দে লেখা, আর প্রতি স্তবকে লাইনের শেষে শব্দ মিলে যায়।",
    rules: [
      { title: "মিলযুক্ত শব্দ", body: "শেষের আওয়াজ মিলে যায় এমন শব্দজোড়া খোঁজো।", examples: [["rose — knows", "‘ওজ’"], ["bird — heard", "‘আর্ড’"], ["sea — me", "‘ঈ’"], ["sun — one", "‘আন’"], ["stone — alone", "‘ওন’"]] },
      { title: "ইন্দ্রিয় দিয়ে প্রকৃতি", body: "see (দেখা), hear (শোনা), smell (গন্ধ পাওয়া) দিয়ে প্রকৃতির কথা বলো।", examples: [["I can see green leaves.", "দেখা"], ["I can hear the rain.", "শোনা"], ["I can smell the flowers.", "গন্ধ"]] }
    ],
    practice: {
      blanks: [
        ["The ___ saw the petals drop from the rose.", "spider", ["spider", "fish", "owl"]],
        ["The ___ saw the sunset flash on a bird.", "fish", ["fish", "fox", "spider"]],
        ["The sea pigeon saw the ___ over the sea.", "fog", ["fog", "moss", "rose"]],
        ["The night ___ saw the first light of the sun.", "owl", ["owl", "pigeon", "fox"]],
        ["The gray fox saw the moss on the ___.", "stone", ["stone", "tree", "water"]]
      ],
      truefalse: [
        ["Many people saw the petals fall.", false, "শুধু মাকড়সা দেখেছে, কেউ জানে না।"],
        ["The owl saw the first light of the sun.", true, ""],
        ["The poem is about secrets of nature.", true, ""],
        ["The fox saw the fog.", false, "কুয়াশা দেখেছে সামুদ্রিক কবুতর।"]
      ],
      choose: [
        ["Which word rhymes with ‘bird’?", "heard", ["heard", "bed", "sky"], ""],
        ["Which word rhymes with ‘stone’?", "alone", ["alone", "sun", "sea"], ""],
        ["Which word rhymes with ‘sea’?", "me", ["me", "rose", "fox"], ""],
        ["You can ___ the sound of thunder.", "hear", ["hear", "smell", "see"], ""],
        ["You can ___ the perfume of a flower.", "smell", ["smell", "hear", "taste"], ""],
        ["‘Fog’ means ___.", "thick mist near the ground", ["thick mist near the ground", "a kind of bird", "a sweet food"], ""]
      ],
      short: [
        ["Who saw the petals drop from the rose?", "The spider saw it.", "মাকড়সা।"],
        ["What did the night owl see?", "The first green light of the sun.", "ভোরের প্রথম আলো।"],
        ["Who saw the moss creep over the stone?", "The gray fox.", "ধূসর শেয়াল।"],
        ["How do you feel after reading the poem?", "I feel calm and curious about nature.", "শান্ত আর প্রকৃতি নিয়ে কৌতূহলী।"]
      ],
      write: { prompt: "স্কুলের চারপাশে তুমি কী দেখো, শোনো আর গন্ধ পাও—৩টি বাক্যে লেখো।", model: ["I can see tall coconut trees near our school.", "I can hear birds singing in the morning.", "I can smell the flowers in our garden."], help: "ব্যবহার করো: I can see … / I can hear … / I can smell …" }
    },
    tip: "কবিতাটি বই থেকে প্রশ্ন-উত্তরের ঢঙে পড়ুন: আপনি প্রশ্নের লাইন, শিশু প্রাণীর উত্তর। পরে সন্ধ্যায় বারান্দা বা ছাদে বসে ‘আজ আমি কী দেখলাম, যা কেউ খেয়াল করেনি’ ইংরেজিতে বলার খেলা খেলুন।"
  };

  U[16] = {
    no: 16, title: "The Giving Tree", bn: "দানশীল গাছ", pages: "৮২–৯০", emoji: "🌳",
    goals: ["গল্প পড়ে সত্য/মিথ্যা যাচাই করতে পারব", "Who, What, When, Where, Why, Which, How দিয়ে প্রশ্ন বানাতে পারব", "গল্পের শিক্ষা নিজের ভাষায় বলতে পারব"],
    story: [
      "শেল সিলভারস্টাইনের বিখ্যাত গল্প অবলম্বনে। একটা আপেল গাছ একটা ছোট ছেলেকে খুব ভালোবাসত। ছেলেটা পাতা দিয়ে মুকুট বানিয়ে রাজা সাজত, গাছে চড়ত, ডালে দোল খেত, ক্লান্ত হলে ছায়ায় ঘুমাত। গাছটা খুশি থাকত।",
      "ছেলে বড় হলে আর খেলতে আসত না। একদিন টাকা চাইতে এলে গাছ তার আপেলগুলো বিক্রি করতে দিল; পরে বাড়ি বানাতে চাইলে ডালগুলো কেটে নিতে দিল।",
      "আরও পরে দূরে চলে যেতে একটা নৌকা চাইলে গাছ নিজের কাণ্ডটাও দিয়ে দিল। গাছ খুশি হলো, তবে পুরোপুরি নয়।",
      "বহু বছর পর বুড়ো ও ক্লান্ত ছেলেটা ফিরে এলো। গাছের তখন শুধু একটা পুরোনো গুঁড়ি; কিন্তু ছেলেটার তখন শুধু বসে বিশ্রামের একটা জায়গা দরকার। গাছ তাকে বসতে দিল, আর আবার খুশি হলো। গল্পটা আমাদের ভাবায়: শুধু নিলেই চলে না, যারা আমাদের দেয়—গাছ, মা-বাবা—তাদের প্রতিও যত্ন দরকার।"
    ],
    sentences: [
      ["The tree loved the boy very much.", "গাছটা ছেলেটাকে খুব ভালোবাসত।", ""],
      ["He used to climb the tree.", "সে গাছে চড়ত।", "used to = আগে নিয়মিত করত।"],
      ["What did the boy want?", "ছেলেটা কী চাইল?", "What দিয়ে জিনিস সম্পর্কে প্রশ্ন।"],
      ["Why was the tree not really happy?", "গাছটা কেন পুরোপুরি খুশি ছিল না?", "Why দিয়ে কারণ জানতে চাওয়া।"],
      ["Trees give us fruit, shade and wood.", "গাছ আমাদের ফল, ছায়া আর কাঠ দেয়।", ""]
    ],
    phrasesTitle: "ছেলেটা গাছের কাছ থেকে যা পেল",
    phrases: [["leaves → a crown", "পাতা → মুকুট"], ["apples → money", "আপেল → টাকা"], ["branches → a house", "ডাল → বাড়ি"], ["trunk → a boat", "কাণ্ড → নৌকা"], ["stump → a place to rest", "গুঁড়ি → বিশ্রামের জায়গা"]],
    vocab: V([
      ["crown", "CROWN", "noun", "মুকুট", "The king wore a golden crown.", "রাজা সোনার মুকুট পরলেন।", "", "", "👑"],
      ["trunk", "TRUNK", "noun", "গাছের কাণ্ড", "The banyan tree has a thick trunk.", "বটগাছের কাণ্ড মোটা।", "stem", "", "🪵"],
      ["branch", "BRANCH", "noun", "ডাল", "A bird is sitting on the branch.", "ডালে একটা পাখি বসে আছে।", "bough", "", "🌿"],
      ["shade", "SHADE", "noun", "ছায়া", "Cows rest in the shade of trees.", "গরুগুলো গাছের ছায়ায় বিশ্রাম নেয়।", "shadow", "sunlight", "⛱️"],
      ["gather", "GATH-er", "verb", "জড়ো করা", "We gathered dry leaves.", "আমরা শুকনো পাতা জড়ো করলাম।", "collect", "scatter", "🧺"],
      ["stump", "STUMP", "noun", "কাটা গাছের গুঁড়ি", "He sat on an old tree stump.", "সে একটা পুরোনো গাছের গুঁড়িতে বসল।", "", "", "🪵"],
      ["sail", "SAIL", "verb", "নৌকা/জাহাজে চলা", "The fishermen sail at dawn.", "জেলেরা ভোরে নৌকা নিয়ে বের হয়।", "", "", "⛵"],
      ["whisper", "WHIS-per", "verb", "ফিসফিস করে বলা", "She whispered a secret to me.", "সে আমাকে ফিসফিস করে একটা গোপন কথা বলল।", "murmur", "shout", "🤫"],
      ["tired", "TIRED", "adjective", "ক্লান্ত", "I am tired after the long walk.", "লম্বা হাঁটার পর আমি ক্লান্ত।", "exhausted", "fresh", "😴"]
    ]),
    rulesIntro: "নির্দিষ্ট তথ্য জানতে Wh- শব্দ দিয়ে প্রশ্ন করি। প্রশ্ন শেষে সাধারণত স্বর নামে ↘।",
    rules: [
      { title: "কোন Wh- কিসের জন্য", body: "Who = কে, What = কী, When = কখন, Where = কোথায়, Why = কেন, Which = কোনটা, How = কীভাবে/কত, Whose = কার।", examples: [["Who is your best friend?", "কে"], ["When is your birthday?", "কখন"], ["Where do you live?", "কোথায়"], ["Whose book is this?", "কার"]] },
      { title: "বাক্য থেকে প্রশ্ন বানানো", body: "যে তথ্যটা জানতে চাও, তার জায়গায় ঠিক Wh- শব্দ বসাও, তারপর did/does/is দিয়ে বাক্য সাজাও।", examples: [["The boy made a boat. → What did the boy make?", "কী বানাল"], ["He sold the apples in the city. → Where did he sell the apples?", "কোথায়"]] }
    ],
    practice: {
      blanks: [
        ["The boy made a ___ from the leaves.", "crown", ["crown", "boat", "house"]],
        ["When he was tired, he slept in her ___.", "shade", ["shade", "trunk", "house"]],
        ["The tree gave the boy her ___ to sell.", "apples", ["apples", "leaves", "roots"]],
        ["He cut off her ___ to build a house.", "branches", ["branches", "apples", "roots"]],
        ["He made a ___ from her trunk.", "boat", ["boat", "chair", "crown"]],
        ["At last, the tree was just an old ___.", "stump", ["stump", "forest", "flower"]]
      ],
      truefalse: [
        ["The tree did not love the little boy.", false, "গাছটা তাকে খুব ভালোবাসত।"],
        ["The tree gave the boy money.", false, "গাছের টাকা ছিল না, সে আপেল দিল।"],
        ["The boy cut off the branches to build a house.", true, ""],
        ["The boy made furniture from the trunk.", false, "কাণ্ড দিয়ে নৌকা বানায়।"],
        ["At the end, the old boy wanted a quiet place to rest.", true, ""]
      ],
      choose: [
        ["___ loved the tree very much? — The boy.", "Who", ["Who", "What", "Where"], "মানুষ সম্পর্কে প্রশ্ন।"],
        ["___ did the boy make? — A boat.", "What", ["What", "Who", "When"], "জিনিস সম্পর্কে।"],
        ["___ did he sell the apples? — In the city.", "Where", ["Where", "Why", "Which"], "জায়গা সম্পর্কে।"],
        ["___ is your birthday? — In June.", "When", ["When", "Where", "Who"], "সময় সম্পর্কে।"],
        ["___ do you like ice cream? — Because it is sweet.", "Why", ["Why", "How", "Which"], "কারণ সম্পর্কে।"],
        ["___ book is this? — It's Rina's.", "Whose", ["Whose", "Who", "Whom"], "মালিকানা।"],
        ["___ do you go to school? — On foot.", "How", ["How", "What", "Where"], "কীভাবে।"]
      ],
      order: ["What did the boy make?", "Where do you live?", "Why was the tree sad?", "Who is your English teacher?"],
      short: [
        ["What things did the boy take from the tree?", "Apples, branches and the trunk.", "আপেল, ডাল আর কাণ্ড।"],
        ["Was the tree really happy when he took the trunk?", "No, it was happy but not really.", "পুরোপুরি নয়।"],
        ["Did the boy give anything to the tree?", "No, he only took things from it.", "না, সে শুধু নিয়েছে।"],
        ["What can we learn from the story?", "We should love and care for those who give us so much.", "যারা আমাদের দেয়, তাদের যত্ন নেওয়া উচিত।"]
      ],
      write: { prompt: "তোমার কোনো বন্ধুকে জিজ্ঞেস করার জন্য ৩টি Wh- প্রশ্ন লেখো।", model: ["What is your favourite food?", "Where did you go last Eid?", "Who is your best friend?"], help: "ব্যবহার করো: What … / Where … / Who … / When …" }
    },
    tip: "গল্পটা পড়া শেষে শিশুর সাথে আলোচনা করুন: আমাদের জীবনে 'দানশীল গাছ' কারা? তারপর একটা নরম বল ছুড়ে খেলুন: যার হাতে বল, সে ইংরেজিতে একটা Wh- প্রশ্ন করবে, অন্যজন উত্তর দেবে।"
  };

  U[17] = {
    no: 17, title: "The Air We Share", bn: "আমাদের সবার বাতাস", pages: "৯১–৯৬", emoji: "🌬️",
    goals: ["বায়ুদূষণ নিয়ে খবরের লেখা পড়ে বুঝতে পারব", "সঠিক উত্তর বাছাই (MCQ) করতে পারব", "Topic sentence থেকে Closing sentence পর্যন্ত অনুচ্ছেদ লিখতে পারব"],
    story: [
      "বিধান পত্রিকায় বাতাস নিয়ে একটা লেখা পড়ে। বাতাস ছাড়া আমরা বাঁচতে পারি না, কিন্তু ধোঁয়া, ধুলা আর রাসায়নিক মিশে বাতাস নোংরা হয়ে যায়; একে বলে বায়ুদূষণ।",
      "কয়লা, তেল আর প্রাকৃতিক গ্যাসের মতো জীবাশ্ম জ্বালানি পোড়ানো দূষণের বড় কারণ। কলকারখানা, বিদ্যুৎকেন্দ্র আর গাড়ি জ্বালানি পোড়ালে ধোঁয়া ও ক্ষতিকর গ্যাস তৈরি হয়।",
      "দূষিত বাতাসে হাঁপানি, ব্রঙ্কাইটিসের মতো রোগ হতে পারে। এতে পৃথিবীর তাপমাত্রা ধীরে ধীরে বাড়ে (বৈশ্বিক উষ্ণায়ন), আর সূর্যের ক্ষতিকর রশ্মি থেকে আমাদের রক্ষাকারী ওজোন স্তরেরও ক্ষতি হয়।",
      "সমাধান আমাদের হাতেই: গাছ লাগানো, কারণ গাছ ক্ষতিকর গ্যাস শুষে অক্সিজেন দেয়; আর কাছে যেতে হাঁটা বা সাইকেল চালানো। সবার ছোট চেষ্টা মিলে বড় পরিবর্তন আসে।"
    ],
    sentences: [
      ["We cannot live without air.", "বাতাস ছাড়া আমরা বাঁচতে পারি না।", "without = ছাড়া।"],
      ["Smoke and dust pollute the air.", "ধোঁয়া আর ধুলা বাতাস দূষিত করে।", "pollute = দূষিত করা।"],
      ["Trees release oxygen.", "গাছ অক্সিজেন ছাড়ে।", "release = ছেড়ে দেওয়া।"],
      ["We can walk or ride bicycles.", "আমরা হাঁটতে বা সাইকেল চালাতে পারি।", ""],
      ["Together we can make a big difference.", "একসাথে আমরা বড় পরিবর্তন আনতে পারি।", ""]
    ],
    phrasesTitle: "বাতাস পরিষ্কার রাখার উপায়",
    phrases: [["Plant more trees.", "আরও গাছ লাগাও।"], ["Walk or cycle for short trips.", "অল্প দূরত্বে হাঁটো বা সাইকেল চালাও।"], ["Don't burn plastic or waste.", "প্লাস্টিক বা ময়লা পোড়াবে না।"], ["Switch off lights when not needed.", "দরকার না হলে বাতি বন্ধ রাখো।"]],
    vocab: V([
      ["pollution", "pol-LU-tion", "noun", "দূষণ", "Noise pollution is bad for our ears.", "শব্দদূষণ আমাদের কানের জন্য খারাপ।", "contamination", "cleanliness", "🏭"],
      ["breathe", "BREATHE", "verb", "শ্বাস নেওয়া", "Breathe in fresh air in the morning.", "সকালে তাজা বাতাসে শ্বাস নাও।", "inhale", "", "😮‍💨"],
      ["smoke", "SMOKE", "noun", "ধোঁয়া", "Black smoke came out of the bus.", "বাস থেকে কালো ধোঁয়া বের হলো।", "fumes", "", "💨"],
      ["fuel", "FU-el", "noun", "জ্বালানি", "Cars need fuel to run.", "গাড়ি চলতে জ্বালানি লাগে।", "", "", "⛽"],
      ["harmful", "HARM-ful", "adjective", "ক্ষতিকর", "Too much sun is harmful for skin.", "বেশি রোদ ত্বকের জন্য ক্ষতিকর।", "dangerous", "harmless", "☠️"],
      ["disease", "dis-EASE", "noun", "রোগ", "Dirty water causes disease.", "ময়লা পানি রোগ ছড়ায়।", "illness", "health", "🤒"],
      ["absorb", "ab-SORB", "verb", "শুষে নেওয়া", "A sponge absorbs water.", "স্পঞ্জ পানি শুষে নেয়।", "soak up", "release", "🧽"],
      ["oxygen", "OX-y-gen", "noun", "অক্সিজেন", "We need oxygen to live.", "বাঁচতে আমাদের অক্সিজেন লাগে।", "", "", "🫧"],
      ["temperature", "TEM-per-a-ture", "noun", "তাপমাত্রা", "The temperature is high in summer.", "গ্রীষ্মে তাপমাত্রা বেশি থাকে।", "heat level", "", "🌡️"],
      ["reduce", "re-DUCE", "verb", "কমানো", "We should reduce plastic use.", "আমাদের প্লাস্টিকের ব্যবহার কমানো উচিত।", "lessen", "increase", "📉"]
    ]),
    rulesIntro: "একটা বিষয়ের ওপর পরপর কয়েকটা বাক্য মিলে হয় অনুচ্ছেদ (paragraph)।",
    rules: [
      { title: "অনুচ্ছেদের চার ধাপ", body: "১. Topic sentence: বিষয়টা কী। ২. Supporting sentences: মূল কথা। ৩. Details: উদাহরণ/ব্যাখ্যা। ৪. Closing sentence: শেষ কথা।", examples: [["I love playing football.", "Topic sentence"], ["It is a fun team game.", "Supporting"], ["We pass the ball and try to score.", "Details"], ["That is why I like football the most.", "Closing"]] },
      { title: "কারণ আর ফল", body: "কোনো কিছুর কারণে কী হয়, তা বোঝাতে cause, make, lead to ব্যবহার করি।", examples: [["Smoke causes air pollution.", "ধোঁয়া দূষণ ঘটায়।"], ["Polluted air can make us sick.", "অসুস্থ করে।"]] }
    ],
    practice: {
      blanks: [
        ["Smoke, dust and chemicals cause air ___.", "pollution", ["pollution", "rain", "oxygen"]],
        ["Coal, oil and natural gas are fossil ___.", "fuels", ["fuels", "trees", "foods"]],
        ["Polluted air can cause ___.", "asthma", ["asthma", "happiness", "rainbows"]],
        ["Trees absorb harmful gases and release ___.", "oxygen", ["oxygen", "smoke", "dust"]],
        ["The ozone layer protects us from harmful ___ of the sun.", "rays", ["rays", "rains", "roads"]],
        ["We can ___ bicycles for short distances.", "ride", ["ride", "burn", "drink"]]
      ],
      truefalse: [
        ["We can live without air.", false, "বাতাস ছাড়া বাঁচা সম্ভব নয়।"],
        ["Burning fossil fuels causes air pollution.", true, ""],
        ["Global warming means the Earth is getting cooler.", false, "পৃথিবী ধীরে ধীরে গরম হচ্ছে।"],
        ["Planting trees helps to clean the air.", true, ""],
        ["Walking needs fossil fuels.", false, "হাঁটতে জ্বালানি লাগে না।"]
      ],
      choose: [
        ["What is air pollution?", "Smoke, dust and chemicals mixed in the air", ["Smoke, dust and chemicals mixed in the air", "Breathing in and out", "Saving energy"], ""],
        ["What is a great way to reduce air pollution?", "Planting trees", ["Planting trees", "Burning more fuel", "Mixing smoke with air"], ""],
        ["The first sentence of a paragraph is the ___.", "topic sentence", ["topic sentence", "closing sentence", "title"], ""],
        ["The last sentence of a paragraph is the ___.", "closing sentence", ["closing sentence", "topic sentence", "detail"], ""],
        ["Trees ___ harmful gases.", "absorb", ["absorb", "create", "burn"], ""],
        ["Opposite of ‘reduce’ is ___.", "increase", ["increase", "lessen", "cut"], ""]
      ],
      order: ["Trees help to clean the air.", "We cannot live without air.", "Smoke can make us sick.", "Let us plant more trees."],
      short: [
        ["What causes air pollution?", "Smoke, dust, chemicals and burning fossil fuels.", "ধোঁয়া, ধুলা, রাসায়নিক, জ্বালানি পোড়ানো।"],
        ["What diseases can polluted air cause?", "Asthma and bronchitis.", "হাঁপানি ও ব্রঙ্কাইটিস।"],
        ["What does the ozone layer do?", "It protects us from the harmful rays of the sun.", "সূর্যের ক্ষতিকর রশ্মি থেকে রক্ষা।"],
        ["How do trees help us?", "They absorb harmful gases and give oxygen.", "ক্ষতিকর গ্যাস শুষে অক্সিজেন দেয়।"]
      ],
      write: { prompt: "‘Trees’ বিষয়ে চার ধাপ মেনে একটা ছোট অনুচ্ছেদ লেখো (৪ বাক্য)।", model: ["Trees are our best friends.", "They give us oxygen, fruit and shade.", "They also absorb harmful gases and keep the air clean.", "So, we should plant more trees."], help: "Topic → Supporting → Details → Closing" }
    },
    tip: "বাসার আশপাশে কোথায় ধোঁয়া বা ধুলা হয় শিশুর সাথে খুঁজে বের করুন, আর একটা গাছ লাগিয়ে তার যত্নের দায়িত্ব দিন। প্রতি সপ্তাহে সে গাছ নিয়ে ইংরেজিতে একটা বাক্য লিখুক।"
  };

  U[18] = {
    no: 18, title: "Nakshi Kantha", bn: "নকশিকাঁথা", pages: "৯৭–৯৯", emoji: "🧵",
    goals: ["নকশিকাঁথা নিয়ে গল্প পড়ে বুঝতে পারব", "অভিধান দেখে শব্দের অর্থ মেলাতে পারব", "Simple Past Tense-এ regular আর irregular verb ব্যবহার করতে পারব"],
    story: [
      "পঞ্চম শ্রেণিতে পড়ার সময় আদিবা মা-বাবার সাথে নিউইয়র্কে চলে যায়। তার দাদি বাংলাদেশের গ্রামে থাকেন; আদিবা প্রতি বছর একবার তাঁকে দেখতে আসে।",
      "গত বছর আদিবার জন্মদিনে দাদি তাকে বিশেষ কিছু দিতে চাইলেন, তাই একটা নকশিকাঁথা সেলাই শুরু করলেন। পুরোনো শাড়ির রঙিন টুকরো জোগাড় করে যত্ন করে জুড়ে দিলেন, তার ওপর ফুল আর পাখির নকশা আঁকলেন।",
      "অনেক দিন-রাত লেগে কাঁথাটা শেষ হলো, আর জন্মদিনের আগেই আদিবার কাছে পৌঁছাল। বাবার কাছে আদিবা শুনল, কাঁথার সেলাই, রং আর নকশা একেকটা গল্প বলে।",
      "আদিবার কাছে এটা শুধু একটা কাঁথা নয়, দাদির ভালোবাসার চিহ্ন আর নিজের দেশের সমৃদ্ধ ঐতিহ্য। কাঁথাটা গায়ে জড়ালে তার মন আনন্দে ভরে যায়।"
    ],
    people: [["👧", "Adiba", "আদিবা", "নিউইয়র্কে থাকে"], ["👵", "Grandmother", "দাদি", "কাঁথা সেলাই করেন"]],
    sentences: [
      ["She moved to New York with her parents.", "সে মা-বাবার সাথে নিউইয়র্কে চলে গেল।", "moved = move-এর অতীত।"],
      ["Grandmother made a Nakshi Kantha.", "দাদি একটা নকশিকাঁথা বানালেন।", "made = make-এর অতীত।"],
      ["It took many days to finish.", "শেষ করতে অনেক দিন লাগল।", "took = take-এর অতীত।"],
      ["Adiba felt very happy.", "আদিবা খুব খুশি হলো।", "felt = feel-এর অতীত।"],
      ["It is a symbol of love.", "এটা ভালোবাসার প্রতীক।", "symbol = প্রতীক।"]
    ],
    phrasesTitle: "শব্দ আর তার অর্থ",
    phrases: [["stitch", "সুই-সুতায় সেলাই করা"], ["quilt", "কাপড় জুড়ে বানানো গরম চাদর, কাঁথা"], ["wrap", "কিছু দিয়ে ঢেকে জড়ানো"], ["pattern", "বারবার আসা নকশা"], ["tradition", "দীর্ঘদিনের প্রচলিত রীতি"]],
    vocab: V([
      ["quilt", "QUILT", "noun", "কাঁথা", "Grandma sleeps under a soft quilt.", "দাদি নরম কাঁথা গায়ে দিয়ে ঘুমান।", "blanket", "", "🛏️"],
      ["stitch", "STITCH", "verb", "সেলাই করা", "Mother stitched my torn shirt.", "মা আমার ছেঁড়া শার্ট সেলাই করলেন।", "sew", "", "🪡"],
      ["pattern", "PAT-tern", "noun", "নকশা", "The mat has a pattern of stars.", "মাদুরে তারার নকশা আছে।", "design", "", "🔷"],
      ["tradition", "tra-DI-tion", "noun", "ঐতিহ্য, প্রথা", "Eating pitha in winter is our tradition.", "শীতে পিঠা খাওয়া আমাদের ঐতিহ্য।", "custom", "", "🏺"],
      ["wrap", "WRAP", "verb", "জড়ানো, মোড়ানো", "Wrap the gift in coloured paper.", "উপহারটা রঙিন কাগজে মুড়ে দাও।", "cover", "unwrap", "🎁"],
      ["gather", "GATH-er", "verb", "জোগাড় করা", "She gathered old cloth pieces.", "তিনি পুরোনো কাপড়ের টুকরো জোগাড় করলেন।", "collect", "", "🧺"],
      ["symbol", "SYM-bol", "noun", "প্রতীক", "The shapla is a national symbol.", "শাপলা একটি জাতীয় প্রতীক।", "sign", "", "🪷"],
      ["handmade", "HAND-made", "adjective", "হাতে তৈরি", "This basket is handmade.", "এই ঝুড়িটা হাতে তৈরি।", "", "machine-made", "🤲"],
      ["cozy", "CO-zy", "adjective", "আরামদায়ক, উষ্ণ", "The room was warm and cozy.", "ঘরটা উষ্ণ আর আরামদায়ক ছিল।", "snug", "uncomfortable", "☕"]
    ]),
    rulesIntro: "অতীতে যা ঘটে গেছে, তা বলতে Simple Past Tense ব্যবহার করি।",
    rules: [
      { title: "Regular Verb", body: "বেশিরভাগ ক্রিয়ার শেষে -d বা -ed যোগ করলে অতীত রূপ হয়।", examples: [["live → lived", "থাকত"], ["visit → visited", "দেখতে গেল"], ["stitch → stitched", "সেলাই করল"], ["wrap → wrapped", "জড়াল"]] },
      { title: "Irregular Verb", body: "কিছু ক্রিয়ার অতীত রূপ পুরো বদলে যায়, মুখস্থ রাখতে হয়।", examples: [["begin → began", "শুরু করল"], ["make → made", "বানাল"], ["take → took", "নিল/লাগল"], ["feel → felt", "অনুভব করল"], ["tell → told", "বলল"], ["is/am → was", "ছিল"]] }
    ],
    practice: {
      blanks: [
        ["Adiba ___ to New York with her parents.", "moved", ["moved", "moves", "moving"]],
        ["Her grandmother ___ a Nakshi Kantha for her.", "made", ["made", "maked", "make"]],
        ["She ___ colourful pieces of old sarees.", "used", ["used", "use", "using"]],
        ["It ___ many days and nights to finish.", "took", ["took", "taked", "takes"]],
        ["Adiba ___ very happy.", "felt", ["felt", "feeled", "feel"]],
        ["The patterns ___ a story.", "told", ["told", "telled", "tell"]]
      ],
      truefalse: [
        ["Adiba's grandmother lives in New York.", false, "দাদি বাংলাদেশের গ্রামে থাকেন।"],
        ["The Kantha had patterns of flowers and birds.", true, ""],
        ["The Kantha was made in one day.", false, "অনেক দিন-রাত লেগেছে।"],
        ["Adiba got the Kantha before her birthday.", true, ""],
        ["For Adiba, the Kantha was just a quilt.", false, "দাদির ভালোবাসার প্রতীক।"]
      ],
      choose: [
        ["Past form of ‘begin’ is ___.", "began", ["began", "begined", "begun"], "irregular।"],
        ["Past form of ‘visit’ is ___.", "visited", ["visited", "visit", "visitted"], "regular: -ed।"],
        ["Past form of ‘have’ is ___.", "had", ["had", "haved", "has"], ""],
        ["‘Quilt’ means ___.", "a warm blanket made by sewing cloth together", ["a warm blanket made by sewing cloth together", "a kind of bird", "a design"], ""],
        ["‘Tradition’ means ___.", "a way of doing something for a long time", ["a way of doing something for a long time", "a new machine", "a quick trip"], ""],
        ["Yesterday I ___ my grandmother.", "visited", ["visited", "visit", "will visit"], "Yesterday = অতীত।"]
      ],
      order: ["She stitched a beautiful quilt.", "Adiba visited her grandmother.", "It took many days to finish.", "Adiba felt very happy."],
      short: [
        ["What did grandmother gather to make the Kantha?", "Colourful pieces of old sarees.", "পুরোনো শাড়ির রঙিন টুকরো।"],
        ["What patterns did she make?", "Patterns of flowers and birds.", "ফুল আর পাখির নকশা।"],
        ["How long did it take?", "It took many days and nights.", "অনেক দিন-রাত।"],
        ["How did Adiba feel when she wrapped herself in it?", "She felt happy and loved.", "আনন্দ আর ভালোবাসা অনুভব করল।"]
      ],
      write: { prompt: "কেউ তোমাকে একবার একটা বিশেষ উপহার দিয়েছিল—অতীত কাল ব্যবহার করে ৩টি বাক্যে লেখো।", model: ["Last year, my uncle gave me a storybook.", "He wrapped it in red paper.", "I felt very happy and read it in two days."], help: "অতীত রূপ ব্যবহার করো: gave, wrapped, felt, read …" }
    },
    tip: "বাসায় পুরোনো কাঁথা, শাড়ি বা হাতে তৈরি কিছু থাকলে শিশুকে দেখান, কে বানিয়েছিলেন সেই গল্প বলুন। শিশু ইংরেজিতে অতীত কালে বলুক: My grandmother made it …"
  };

  U[19] = {
    no: 19, title: "The Wind and the Sun", bn: "বাতাস আর সূর্য", pages: "১০০–১০৫", emoji: "☀️",
    goals: ["গল্প পড়ে প্রশ্নের উত্তর দিতে পারব", "Adjective-এর তিন রূপ (tall, taller, tallest) ব্যবহার করতে পারব", "দুই বা বহুজনের মধ্যে তুলনা করে বাক্য বলতে পারব"],
    story: [
      "পুরোনো এক উপকথা অবলম্বনে। বাতাস আর সূর্য তর্ক করছিল, কে বেশি শক্তিশালী। বাতাস বড়াই করে বলে, সে গাছ উপড়ে ফেলতে, জাহাজ ঠেলে নিতে আর টর্নেডো বানাতে পারে।",
      "তখন তারা দেখে, গরম জ্যাকেট পরে একজন লোক রাস্তা দিয়ে হাঁটছে। ঠিক হলো, যে আগে লোকটার জ্যাকেট খোলাতে পারবে, সে-ই জিতবে।",
      "বাতাস জোরে ঠান্ডা হাওয়া দিল, বৃষ্টি নামিয়ে ঝড় তুলল। কিন্তু যত জোরে বইল, লোকটা তত শক্ত করে জ্যাকেট আটকে ধরল, এমনকি নাক পর্যন্ত ঢেকে নিল। হার মেনে বাতাস থামল।",
      "এবার সূর্য আলতো করে মেঘ সরিয়ে আলো দিল, ধীরে ধীরে তাপ বাড়াল। লোকটা ঘামতে শুরু করল, জ্যাকেট খুলে গাছের ছায়ায় বিশ্রাম নিল। সূর্য জিতে গেল। শিক্ষা: জোর-জবরদস্তির চেয়ে কোমলতা বেশি কাজ করে।"
    ],
    people: [["🌬️", "The Wind", "বাতাস", "জোর খাটায়"], ["☀️", "The Sun", "সূর্য", "কোমলভাবে কাজ করে"], ["🧥", "The Man", "লোকটি", "জ্যাকেট পরা পথিক"]],
    sentences: [
      ["I am stronger than you!", "আমি তোমার চেয়ে বেশি শক্তিশালী!", "stronger than = …-এর চেয়ে শক্তিশালী।"],
      ["Let's have a contest.", "চলো একটা প্রতিযোগিতা হোক।", ""],
      ["The wind blew harder.", "বাতাস আরও জোরে বইল।", "blew = blow-এর অতীত।"],
      ["He rested under the tallest tree.", "সে সবচেয়ে উঁচু গাছটার নিচে বিশ্রাম নিল।", "tallest = সবচেয়ে উঁচু।"],
      ["Kindness is more powerful than force.", "জোরের চেয়ে কোমলতা বেশি শক্তিশালী।", "গল্পের শিক্ষা।"]
    ],
    phrasesTitle: "তিন রূপ: Positive → Comparative → Superlative",
    phrases: [["tall → taller → tallest", "লম্বা → বেশি লম্বা → সবচেয়ে লম্বা"], ["strong → stronger → strongest", "শক্তিশালী"], ["happy → happier → happiest", "y বদলে i"], ["beautiful → more beautiful → most beautiful", "বড় শব্দে more/most"], ["good → better → best", "পুরো বদলে যায়"]],
    vocab: V([
      ["argument", "AR-gu-ment", "noun", "তর্ক", "The two brothers had an argument.", "দুই ভাইয়ের মধ্যে তর্ক হলো।", "quarrel", "agreement", "🗯️"],
      ["powerful", "POW-er-ful", "adjective", "শক্তিশালী", "An elephant is a powerful animal.", "হাতি একটি শক্তিশালী প্রাণী।", "strong", "weak", "💪"],
      ["contest", "CON-test", "noun", "প্রতিযোগিতা", "She won the singing contest.", "সে গানের প্রতিযোগিতায় জিতল।", "competition", "", "🏁"],
      ["shiver", "SHIV-er", "verb", "কাঁপা (ঠান্ডায়)", "I shivered in the cold wind.", "ঠান্ডা বাতাসে আমি কাঁপছিলাম।", "tremble", "", "🥶"],
      ["gust", "GUST", "noun", "দমকা হাওয়া", "A gust of wind blew my cap away.", "দমকা হাওয়ায় আমার টুপি উড়ে গেল।", "blast", "breeze", "💨"],
      ["gently", "GENT-ly", "adverb", "আলতোভাবে, কোমলভাবে", "Hold the baby gently.", "বাচ্চাকে আলতো করে ধরো।", "softly", "roughly", "🤲"],
      ["sweat", "SWEAT", "verb", "ঘামা", "We sweat on hot days.", "গরমের দিনে আমরা ঘামি।", "perspire", "", "💦"],
      ["remove", "re-MOVE", "verb", "খোলা, সরানো", "Remove your shoes before entering.", "ঢোকার আগে জুতা খোলো।", "take off", "put on", "🧥"],
      ["strange", "STRANGE", "adjective", "অদ্ভুত", "I heard a strange sound at night.", "রাতে একটা অদ্ভুত শব্দ শুনলাম।", "odd, unusual", "normal", "🤨"]
    ]),
    rulesIntro: "Adjective দিয়ে তুলনা করা যায়: দুটোর মধ্যে Comparative, তিন বা তার বেশির মধ্যে Superlative।",
    rules: [
      { title: "ছোট শব্দ: -er / -est", body: "এক সিলেবলের শব্দে দুটোর তুলনায় -er + than, সবার মধ্যে the + -est।", examples: [["Kabir is taller than Rafi.", "দুজনের তুলনা"], ["Farhan is the tallest boy in the class.", "সবার মধ্যে"]] },
      { title: "বড় শব্দ: more / most", body: "দুই বা বেশি সিলেবলের অনেক শব্দে more আর the most বসে।", examples: [["This story is more interesting.", "বেশি মজার"], ["This is the most beautiful picture.", "সবচেয়ে সুন্দর"]] },
      { title: "বিশেষ রূপ", body: "কিছু শব্দ নিয়ম মানে না, মুখস্থ রাখতে হয়। y দিয়ে শেষ হলে y বদলে i হয়।", examples: [["good → better → best", "ভালো"], ["bad → worse → worst", "খারাপ"], ["happy → happier → happiest", "y → i"]] }
    ],
    practice: {
      blanks: [
        ["The wind and the sun were ___ about who was stronger.", "arguing", ["arguing", "sleeping", "singing"]],
        ["The wind said it could blow ___ to the ground.", "trees", ["trees", "jackets", "clouds"]],
        ["The contest was to remove the man's ___.", "jacket", ["jacket", "cap", "shoes"]],
        ["When the wind blew, the man kept ___.", "shivering", ["shivering", "sweating", "laughing"]],
        ["The man took off his jacket because he began to ___.", "sweat", ["sweat", "shiver", "sleep"]],
        ["He rested under the ___ tree.", "tallest", ["tallest", "taller", "tall"]]
      ],
      truefalse: [
        ["The wind went first in the contest.", true, ""],
        ["The man took off his jacket in the storm.", false, "ঝড়ে সে জ্যাকেট আরও শক্ত করে পরল।"],
        ["The sun shone gently at first.", true, ""],
        ["The wind won the contest.", false, "সূর্য জিতল।"],
        ["The story teaches that gentleness works better than force.", true, ""]
      ],
      choose: [
        ["Rina is ___ than her sister.", "taller", ["taller", "tallest", "more tall"], "দুজনের তুলনা।"],
        ["The cheetah is the ___ animal.", "fastest", ["fastest", "faster", "most fast"], "সবার মধ্যে।"],
        ["This is the ___ picture in the gallery.", "most beautiful", ["most beautiful", "beautifulest", "more beautiful"], "বড় শব্দে most।"],
        ["My mango is ___ than yours.", "better", ["better", "gooder", "best"], "good → better।"],
        ["Today I am ___ than yesterday.", "happier", ["happier", "happyer", "more happy"], "y → i।"],
        ["Superlative of ‘careful’ is ___.", "most careful", ["most careful", "carefullest", "more careful"], ""],
        ["Comparative of ‘warm’ is ___.", "warmer", ["warmer", "warmest", "more warm"], ""]
      ],
      order: ["The sun is stronger than the wind.", "This is the tallest tree.", "Kindness is better than force.", "The man began to sweat."],
      short: [
        ["What could the wind do to show its strength?", "It could blow trees down and push ships.", "গাছ উপড়ানো, জাহাজ ঠেলা।"],
        ["What did the man do when the wind blew hard?", "He zipped his jacket higher.", "জ্যাকেট আরও শক্ত করে আটকাল।"],
        ["Why did the man take off his jacket?", "Because it became very hot and he began to sweat.", "গরমে ঘামতে লাগল।"],
        ["What is the lesson of the story?", "Gentleness is stronger than force.", "জোরের চেয়ে কোমলতা শক্তিশালী।"]
      ],
      write: { prompt: "তিনজন বন্ধু বা তিনটা জিনিস তুলনা করে ৩টি বাক্য লেখো (positive, comparative, superlative)।", model: ["Sumon is strong.", "Kabir is stronger than Sumon.", "Farhan is the strongest boy in the class."], help: "… is tall. / … is taller than … / … is the tallest …" }
    },
    tip: "বাসার জিনিস দিয়ে তুলনার খেলা খেলুন: তিনটা কলম, তিনটা ফল বা পরিবারের সবার উচ্চতা। শিশু ইংরেজিতে বলুক: This pen is longer than that one. Father is the tallest."
  };

  U[20] = {
    no: 20, title: "Writing a Story", bn: "গল্প লেখা", pages: "১০৬–১১১", emoji: "✍️",
    goals: ["ছবির ধারাবাহিকতা দেখে গল্প বলতে ও লিখতে পারব", "গল্পের উপাদান (চরিত্র, পটভূমি, সমস্যা, সমাধান, সমাপ্তি) চিনতে পারব", "নিজের একটা ছোট গল্প লিখে শিরোনাম দিতে পারব"],
    story: [
      "এই ইউনিটে ছবি দেখে গল্প লেখা শেখানো হয়েছে। উদাহরণ হিসেবে আছে পরিচিত গল্প ‘তৃষ্ণার্ত কাক’।",
      "এক গরম দিনে ক্লান্ত, তৃষ্ণার্ত একটা কাক পানি খুঁজে বেড়াচ্ছিল। হঠাৎ একটা কলস দেখে নিচে নামল, কিন্তু পানি একেবারে তলায়, ঠোঁট পৌঁছায় না।",
      "কাক আশপাশে তাকিয়ে কিছু নুড়িপাথর দেখল। ঠোঁটে করে একটা একটা পাথর কলসে ফেলতেই পানি ওপরে উঠে এলো। পানি খেয়ে কাক খুশিমনে উড়ে গেল।",
      "এরপর শেখানো হয় ভালো গল্পে কী থাকে: কারা আছে (চরিত্র), কখন-কোথায় (পটভূমি), কী সমস্যা, কীভাবে সমাধান, আর কীভাবে শেষ। শিরোনাম ঠিক করতে মূল চরিত্র বা মূল ঘটনা সাহায্য করে।"
    ],
    sentences: [
      ["Once upon a time, there was a thirsty crow.", "অনেক দিন আগে একটা তৃষ্ণার্ত কাক ছিল।", "গল্প শুরুর জনপ্রিয় উপায়।"],
      ["The crow was looking for water.", "কাকটা পানি খুঁজছিল।", "was looking = খুঁজছিল।"],
      ["Suddenly, it saw a jar.", "হঠাৎ সে একটা কলস দেখল।", "Suddenly = হঠাৎ।"],
      ["It dropped pebbles into the jar one by one.", "সে একটা একটা করে নুড়ি কলসে ফেলল।", "one by one = একটা একটা করে।"],
      ["Finally, it flew away happily.", "শেষে সে খুশিমনে উড়ে গেল।", "Finally = শেষে।"]
    ],
    phrasesTitle: "গল্প সাজানোর শব্দ",
    phrases: [["Once upon a time …", "অনেক দিন আগে …"], ["One day …", "একদিন …"], ["Suddenly …", "হঠাৎ …"], ["Then … / After that …", "তারপর …"], ["Finally … / At last …", "শেষে …"]],
    vocab: V([
      ["thirsty", "THIRS-ty", "adjective", "তৃষ্ণার্ত", "The thirsty dog drank the water.", "তৃষ্ণার্ত কুকুরটা পানি খেল।", "dry", "", "🥵"],
      ["jar", "JAR", "noun", "কলস, বয়াম", "Mother keeps pickles in a jar.", "মা বয়ামে আচার রাখেন।", "pot", "", "🏺"],
      ["pebble", "PEB-ble", "noun", "নুড়িপাথর", "We found smooth pebbles by the river.", "নদীর ধারে আমরা মসৃণ নুড়ি পেলাম।", "small stone", "", "🪨"],
      ["beak", "BEAK", "noun", "ঠোঁট (পাখির)", "The bird held a worm in its beak.", "পাখিটা ঠোঁটে একটা পোকা ধরল।", "bill", "", "🐦"],
      ["brim", "BRIM", "noun", "কানা, কিনারা (পাত্রের)", "The glass is full to the brim.", "গ্লাসটা কানায় কানায় ভরা।", "edge, rim", "bottom", "🥛"],
      ["character", "CHAR-ac-ter", "noun", "চরিত্র", "The main character of the story is a fox.", "গল্পের প্রধান চরিত্র একটা শেয়াল।", "", "", "🦊"],
      ["setting", "SET-ting", "noun", "পটভূমি (কখন, কোথায়)", "The setting is a village at night.", "পটভূমি রাতের এক গ্রাম।", "background", "", "🏞️"],
      ["problem", "PROB-lem", "noun", "সমস্যা", "The crow's problem was low water.", "কাকের সমস্যা ছিল কম পানি।", "challenge", "solution", "❓"],
      ["solution", "so-LU-tion", "noun", "সমাধান", "Dropping pebbles was a clever solution.", "নুড়ি ফেলা ছিল বুদ্ধিমান সমাধান।", "answer", "problem", "💡"],
      ["imagination", "i-mag-i-NA-tion", "noun", "কল্পনা", "Use your imagination to draw.", "কল্পনা খাটিয়ে আঁকো।", "creativity", "", "🌈"]
    ]),
    rulesIntro: "ভালো গল্প লিখতে পাঁচটা প্রশ্নের উত্তর ভাবো, তারপর ক্রম অনুযায়ী লেখো।",
    rules: [
      { title: "গল্পের উপাদান", body: "চরিত্র (কারা), পটভূমি (কখন-কোথায়), সমস্যা (কী অসুবিধা), সমাধান (কীভাবে মিটল), সমাপ্তি (শেষে কী হলো)।", examples: [["a crow", "চরিত্র"], ["a hot day, an open field", "পটভূমি"], ["water at the bottom of the jar", "সমস্যা"], ["dropping pebbles", "সমাধান"], ["it drank and flew away", "সমাপ্তি"]] },
      { title: "শিরোনাম বাছাই", body: "প্রধান চরিত্র, জায়গা, মূল ঘটনা বা গল্পের শিক্ষা থেকে ছোট আর আকর্ষণীয় শিরোনাম দাও।", examples: [["The Clever Crow", "চরিত্র থেকে"], ["Where There Is a Will, There Is a Way", "শিক্ষা থেকে"]] }
    ],
    practice: {
      blanks: [
        ["The crow was tired and ___.", "thirsty", ["thirsty", "hungry", "sleepy"]],
        ["The water was at the ___ of the jar.", "bottom", ["bottom", "top", "side"]],
        ["The crow saw some ___ near the jar.", "pebbles", ["pebbles", "bottles", "leaves"]],
        ["It picked them up with its ___.", "beak", ["beak", "feet", "wings"]],
        ["The water rose to the ___ of the jar.", "brim", ["brim", "bottom", "floor"]],
        ["___, the crow flew away happily.", "Finally", ["Finally", "Suddenly", "Once"]]
      ],
      truefalse: [
        ["The crow found water in a river.", false, "সে একটা কলসে পানি পেল।"],
        ["The crow dropped pebbles into the jar.", true, ""],
        ["The water went down after the pebbles.", false, "পানি ওপরে উঠে এলো।"],
        ["A story's ending tells what happens at last.", true, ""],
        ["Every story needs a character.", true, ""]
      ],
      choose: [
        ["Who is the character in ‘The Thirsty Crow’?", "a crow", ["a crow", "a jar", "pebbles"], ""],
        ["What was the crow's problem?", "It could not reach the water.", ["It could not reach the water.", "It had no friends.", "It was too cold."], ""],
        ["What was the solution?", "It dropped pebbles into the jar.", ["It dropped pebbles into the jar.", "It broke the jar.", "It went home."], ""],
        ["Which word best starts a story?", "Once upon a time", ["Once upon a time", "Finally", "The end"], ""],
        ["Which word shows something happened quickly and unexpectedly?", "Suddenly", ["Suddenly", "Finally", "Slowly"], ""],
        ["‘Setting’ of a story means ___.", "when and where it happens", ["when and where it happens", "the title", "the lesson"], ""]
      ],
      order: ["The crow was looking for water.", "Suddenly it saw a jar.", "The water rose to the brim.", "The crow flew away happily."],
      short: [
        ["What was the crow looking for?", "It was looking for water.", "পানি।"],
        ["Where was the water?", "At the bottom of the jar.", "কলসের তলায়।"],
        ["How did the crow raise the water?", "It dropped pebbles into the jar one by one.", "একটা একটা নুড়ি ফেলে।"],
        ["What can we learn from the story?", "We can solve problems by thinking cleverly.", "বুদ্ধি খাটালে সমস্যার সমাধান হয়।"]
      ],
      write: { prompt: "নিজের একটা ছোট গল্প লেখো (৪–৫ বাক্য): চরিত্র, সমস্যা, সমাধান আর শেষ রাখো, একটা শিরোনামও দাও।", model: ["The Kind Ant", "One day, an ant fell into a pond.", "A dove saw it and dropped a leaf into the water.", "The ant climbed onto the leaf and was saved.", "Finally, the ant thanked the dove happily."], help: "শুরু করো: Once upon a time … / One day … তারপর Suddenly … শেষে Finally …" }
    },
    tip: "শিশুকে চার ঘরের একটা কমিক আঁকতে দিন (শুরু, সমস্যা, সমাধান, শেষ)। তারপর প্রতিটা ছবির নিচে ইংরেজিতে এক বাক্য লিখে নিজের গল্প বানাক, ঘুমের আগে সেটা আপনাকে পড়ে শোনাক।"
  };
})();

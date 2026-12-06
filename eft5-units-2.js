// ৫ম শ্রেণি English for Today: ইউনিট ২–১০। সব মূলভাব, উদাহরণ ও অনুশীলন প্রশ্নপাঠের নিজস্ব লেখা; মূল পাঠ বইয়ে পড়তে হবে।
(() => {
  const V = window.EFT5_V, U = window.EFT5_UNITS;

  U[2] = {
    no: 2, title: "Our School Garden", bn: "আমাদের স্কুলের বাগান", pages: "৭–১১", emoji: "🌻",
    video: { src: "assets/video/eft5-unit2.mp4", poster: "assets/eft5-unit2-poster.jpg", length: "৪:৫১" },
    goals: ["স্কুলের বাগান নিয়ে লেখা পড়ে বুঝতে পারব", "Common noun আর Collective noun চিনতে পারব", "a swarm of, a flock of-এর মতো দলবাচক শব্দ ঠিক জায়গায় বসাতে পারব", "এলোমেলো শব্দ সাজিয়ে অর্থপূর্ণ বাক্য বানাতে পারব"],
    story: [
      "একটি স্কুলের মাঠের সামনে বেড়া দিয়ে ঘেরা সুন্দর একটা বাগান আছে। সেখানে গোলাপ, সূর্যমুখী, জুঁই, গাঁদার মতো নানা ফুল ফোটে, আর ফুলের ওপর প্রজাপতির দল নেচে বেড়ায়।",
      "বাগানের এক কোণে একটা ছোট গর্তে একদল ব্যাঙ থাকে। পাশের গাছে মাঝে মাঝে পাখির ঝাঁক বসে গান গায়।",
      "নির্দিষ্ট দিনে প্রতিটি শ্রেণির শিক্ষার্থীরা মিলে বাগান পরিষ্কার করে। তারা কোদাল, আঁচড়া, কাস্তের মতো যন্ত্র ব্যবহার করে, গাছে পানি দেয়, আগাছা তোলে আর মাটিতে জৈব সার দেয়।",
      "ফুলে-গাছে ভরা বাগানটা সবাইকে আনন্দ দেয়, তাই শিক্ষার্থীরা সেখানে কাজ করতে ভালোবাসে।"
    ],
    sentences: [
      ["Our school has a lovely garden.", "আমাদের স্কুলে একটা সুন্দর বাগান আছে।", "has = আছে (একজন/একটি কিছুর ক্ষেত্রে)।"],
      ["A swarm of bees is flying over the flowers.", "একঝাঁক মৌমাছি ফুলের ওপর উড়ছে।", "swarm = মৌমাছি বা প্রজাপতির ঝাঁক।"],
      ["We water the plants every morning.", "আমরা প্রতিদিন সকালে গাছে পানি দিই।", "water এখানে ক্রিয়া: পানি দেওয়া।"],
      ["We remove the weeds from the garden.", "আমরা বাগান থেকে আগাছা তুলে ফেলি।", "remove = সরানো, তুলে ফেলা।"],
      ["Working in the garden gives us joy.", "বাগানে কাজ করা আমাদের আনন্দ দেয়।", "gives us joy = আমাদের আনন্দ দেয়।"]
    ],
    phrasesTitle: "দলবাচক শব্দ (Collective Nouns)",
    phrases: [["a swarm of bees", "একঝাঁক মৌমাছি"], ["a flock of birds", "একঝাঁক পাখি"], ["a group of students", "একদল শিক্ষার্থী"], ["a set of tools", "এক সেট যন্ত্র"], ["a bunch of flowers", "এক তোড়া ফুল"], ["a herd of cows", "এক পাল গরু"]],
    vocab: V([
      ["garden", "GAR-den", "noun", "বাগান", "My grandmother grows chillies in her garden.", "আমার দাদি তার বাগানে মরিচ চাষ করেন।", "yard", "", "🏡"],
      ["fence", "FENCE", "noun", "বেড়া", "A bamboo fence keeps goats out of the field.", "বাঁশের বেড়া ছাগলকে খেত থেকে দূরে রাখে।", "railing", "", "🚧"],
      ["swarm", "SWARM", "noun", "(পোকামাকড়ের) ঝাঁক", "A swarm of flies sat on the open sweets.", "খোলা মিষ্টির ওপর একঝাঁক মাছি বসল।", "crowd", "", "🐝"],
      ["flock", "FLOCK", "noun", "(পাখি/ভেড়ার) ঝাঁক, পাল", "A flock of ducks is swimming in the pond.", "একঝাঁক হাঁস পুকুরে সাঁতার কাটছে।", "group", "", "🦆"],
      ["ditch", "DITCH", "noun", "খানা, ছোট গর্ত", "Rainwater filled the ditch beside the road.", "রাস্তার পাশের খানাটা বৃষ্টির পানিতে ভরে গেল।", "trench", "", "🕳️"],
      ["spade", "SPADE", "noun", "কোদাল", "Father dug the soil with a spade.", "বাবা কোদাল দিয়ে মাটি খুঁড়লেন।", "shovel", "", "⛏️"],
      ["weed", "WEED", "noun", "আগাছা", "Weeds take food from our plants.", "আগাছা আমাদের গাছের খাবার কেড়ে নেয়।", "wild plant", "crop (ফসল)", "🌿"],
      ["compost", "COM-post", "noun", "জৈব সার", "We make compost from vegetable peels.", "আমরা সবজির খোসা থেকে জৈব সার বানাই।", "natural fertiliser", "", "🪱"],
      ["fertile", "FER-tile", "adjective", "উর্বর", "Fertile soil gives a good harvest.", "উর্বর মাটি ভালো ফসল দেয়।", "rich", "barren (অনুর্বর)", "🌾"],
      ["regularly", "REG-u-lar-ly", "adverb", "নিয়মিত", "Brush your teeth regularly.", "নিয়মিত দাঁত মাজো।", "often", "rarely (কদাচিৎ)", "🔁"]
    ]),
    rulesIntro: "নাম বোঝায় যে শব্দ, তা-ই noun। এর মধ্যে কিছু নাম একটা সাধারণ জিনিসের, আর কিছু নাম পুরো একটা দলের।",
    rules: [
      { title: "Common Noun (সাধারণ নাম)", body: "একই ধরনের সব জিনিস, জায়গা বা প্রাণীকে যে সাধারণ নামে ডাকি, তা Common Noun। এগুলো কোনো নির্দিষ্ট নাম নয়।", examples: [["school, garden, river", "জায়গা"], ["pen, bag, chair", "জিনিস"], ["boy, teacher, farmer", "মানুষ"]] },
      { title: "Collective Noun (দলবাচক নাম)", body: "অনেকগুলো মানুষ, প্রাণী বা জিনিসকে একসাথে একটা দল হিসেবে বোঝাতে যে শব্দ ব্যবহার করি, তা Collective Noun।", examples: [["a team of players", "মানুষের দল"], ["a herd of deer", "প্রাণীর দল"], ["a pair of shoes", "জিনিসের জোড়া"], ["a fleet of ships", "জাহাজের বহর"]] },
      { title: "বাক্যের ক্রম (Word Order)", body: "ইংরেজি বাক্যে সাধারণত আগে কর্তা (Subject), তারপর ক্রিয়া (Verb), তারপর বাকি অংশ বসে।", examples: [["Rina | eats | rice.", "কর্তা + ক্রিয়া + কর্ম"], ["The birds | sing | in the morning.", "কর্তা + ক্রিয়া + কখন"]] }
    ],
    practice: {
      blanks: [
        ["A ___ of bees lives in the old tree.", "swarm", ["swarm", "pair", "herd"]],
        ["I saw a ___ of birds on the roof.", "flock", ["flock", "set", "bunch"]],
        ["Mother bought a ___ of shoes for me.", "pair", ["pair", "flock", "swarm"]],
        ["We need a ___ of tools to clean the garden.", "set", ["set", "herd", "flock"]],
        ["A ___ of students is planting trees.", "group", ["group", "swarm", "pair"]],
        ["Sami gave his mother a ___ of flowers.", "bunch", ["bunch", "fleet", "herd"]]
      ],
      truefalse: [
        ["The school garden is behind the classroom.", false, "বাগানটা মাঠের সামনে।"],
        ["Students clean the garden together.", true, "প্রতি শ্রেণির শিক্ষার্থীরা মিলে কাজ করে।"],
        ["A group of frogs lives near the garden.", true, "বাগানের কোণের গর্তে ব্যাঙেরা থাকে।"],
        ["They put compost in the soil.", true, "মাটি উর্বর করতে জৈব সার দেয়।"],
        ["The students do not like garden work.", false, "তারা বাগানে কাজ করতে ভালোবাসে।"]
      ],
      choose: [
        ["Which one is a collective noun?", "flock", ["flock", "garden", "flower"], "flock একটা দল বোঝায়।"],
        ["Which one is a common noun?", "river", ["river", "herd", "swarm"], "river যেকোনো নদীর সাধারণ নাম।"],
        ["A ___ of cows is grazing in the field.", "herd", ["herd", "swarm", "pair"], "গরু, হরিণের দলকে herd বলে।"],
        ["A ___ of ships is in the sea.", "fleet", ["fleet", "flock", "bunch"], "জাহাজের বহরকে fleet বলে।"],
        ["rose, jasmine, marigold — these are all ___.", "flowers", ["flowers", "tools", "birds"], "সবগুলো ফুলের নাম।"],
        ["spade, rake, sickle — these are all ___.", "tools", ["tools", "fruits", "animals"], "সবগুলো বাগানের যন্ত্র।"]
      ],
      order: ["The birds sing on the tree.", "We water the plants every day.", "Flowers bloom in the garden.", "My sister shares her toys with me.", "I like painting colourful pictures."],
      short: [
        ["Where is the school garden?", "It is in front of the big playground.", "বড় খেলার মাঠের সামনে।"],
        ["What lives in the ditch?", "A group of frogs lives there.", "একদল ব্যাঙ থাকে।"],
        ["Which tools do the students use?", "They use spades, rakes and sickles.", "কোদাল, আঁচড়া আর কাস্তে।"],
        ["Why do they add compost?", "They add compost to make the soil fertile.", "মাটি উর্বর করার জন্য।"]
      ],
      write: { prompt: "চিড়িয়াখানা বা খামারে যা দেখেছ, তা নিয়ে ৩টি বাক্য লেখো (দলবাচক শব্দ ব্যবহার করো)।", model: ["A herd of deer is eating grass.", "A flock of birds is flying over the lake.", "A group of children is watching the monkeys."], help: "শুরু করতে পারো: A herd of … / A flock of … / A group of …" }
    },
    tip: "বাসায় যা দেখা যায় তা দিয়ে খেলুন: 'এক জোড়া জুতা = a pair of shoes', 'এক তোড়া কলা = a bunch of bananas'। জিনিস দেখিয়ে শিশুকে ইংরেজি দলবাচক শব্দ বলতে দিন।"
  };

  U[3] = {
    no: 3, title: "Be Quiet, Please", bn: "দয়া করে চুপ করো", pages: "১২–১৫", emoji: "🤫",
    video: { src: "assets/video/eft5-unit3.mp4", poster: "assets/eft5-unit3-poster.jpg", length: "৪:৫১" },
    goals: ["অনুরোধ, আদেশ আর নিষেধের বাক্য (Imperative) বলতে পারব", "বিপরীত শব্দ (Antonyms) জোড়া মেলাতে পারব", "কাউকে ভদ্রভাবে কিছু করতে বলতে পারব"],
    story: [
      "এরহান বন্ধু রায়ানের বাসায় খেলতে এসে জোরে ডাক দেয়। রায়ান তাকে আস্তে কথা বলতে বলে, কারণ পাশের ঘরে তার ছোট বোন ঘুমাচ্ছে।",
      "এরহান দুঃখ প্রকাশ করে, তারপর তারা ক্যারম খেলার সিদ্ধান্ত নেয়। তৃষ্ণা পেলে এরহান এক গ্লাস পানি চায়; পানিটা একটু ঠান্ডা, যদিও দুজনেই কুসুম গরম পানি পছন্দ করে।",
      "ঘর অন্ধকার থাকায় ক্যারম বোর্ড খুঁজে পাওয়া যায় না, তাই রায়ান বাতি জ্বালায়। বোর্ডটা ময়লা দেখে দুজনে মিলে পরিষ্কার করে।",
      "খেলা শুরুর আগে রায়ান আবার মনে করিয়ে দেয় জোরে কথা না বলতে, আর এরহান চুপচাপ খেলার কথা দেয়।"
    ],
    people: [["👦", "Erhan", "এরহান", "অতিথি বন্ধু"], ["👦🏽", "Rayan", "রায়ান", "বাড়ির ছেলে"]],
    sentences: [
      ["Be quiet, please.", "দয়া করে চুপ করো।", "please যোগ করলে অনুরোধ ভদ্র শোনায়।"],
      ["Speak in a low voice.", "নিচু স্বরে কথা বলো।", "ক্রিয়া (Speak) দিয়ে শুরু, এটাই আদেশের বাক্য।"],
      ["Don't make a noise.", "শব্দ কোরো না।", "Don't দিয়ে নিষেধ করা হয়।"],
      ["Let's play carrom.", "চলো ক্যারম খেলি।", "Let's = Let us, একসাথে কিছু করার প্রস্তাব।"],
      ["Please turn on the light.", "দয়া করে বাতিটা জ্বালাও।", "turn on = চালু করা; turn off = বন্ধ করা।"]
    ],
    phrasesTitle: "বিপরীত শব্দের জোড়া",
    phrases: [["loud ↔ quiet", "জোরে ↔ চুপচাপ"], ["dark ↔ light", "অন্ধকার ↔ আলো"], ["clean ↔ dirty", "পরিষ্কার ↔ ময়লা"], ["near ↔ far", "কাছে ↔ দূরে"], ["warm ↔ cold", "গরম ↔ ঠান্ডা"], ["strong ↔ weak", "শক্তিশালী ↔ দুর্বল"]],
    vocab: V([
      ["quiet", "QUI-et", "adjective", "চুপচাপ, শান্ত", "The library is a quiet place.", "লাইব্রেরি একটা শান্ত জায়গা।", "silent", "loud, noisy", "🤫"],
      ["loud", "LOUD", "adjective", "উঁচু স্বরে, জোরে", "The music was too loud.", "গানটা খুব জোরে বাজছিল।", "noisy", "quiet", "📢"],
      ["thirsty", "THIRS-ty", "adjective", "তৃষ্ণার্ত", "I am thirsty after playing football.", "ফুটবল খেলার পর আমার তেষ্টা পেয়েছে।", "dry", "", "🥤"],
      ["prefer", "pre-FER", "verb", "বেশি পছন্দ করা", "I prefer tea to coffee.", "আমি কফির চেয়ে চা বেশি পছন্দ করি।", "like more", "", "👍"],
      ["dirty", "DIR-ty", "adjective", "ময়লা", "Wash your dirty hands before eating.", "খাওয়ার আগে ময়লা হাত ধুয়ে নাও।", "unclean", "clean", "🧽"],
      ["noisy", "NOI-sy", "adjective", "হৈচৈপূর্ণ", "The market is very noisy in the evening.", "সন্ধ্যায় বাজার খুব হৈচৈপূর্ণ থাকে।", "loud", "quiet", "🔊"],
      ["slowly", "SLOW-ly", "adverb", "ধীরে", "Please walk slowly on the wet floor.", "ভেজা মেঝেতে ধীরে হাঁটো।", "gently", "quickly", "🐢"],
      ["remember", "re-MEM-ber", "verb", "মনে রাখা", "Remember to bring your pencil box.", "পেনসিল বক্স আনতে মনে রেখো।", "recall", "forget", "🧠"],
      ["warm", "WARM", "adjective", "কুসুম গরম, উষ্ণ", "A warm blanket is nice in winter.", "শীতে উষ্ণ কম্বল আরামদায়ক।", "hot", "cold", "♨️"]
    ]),
    rulesIntro: "যে বাক্যে কাউকে কিছু করতে বলা, অনুরোধ করা বা নিষেধ করা হয়, তাকে Imperative Sentence বলে।",
    rules: [
      { title: "আদেশ ও উপদেশ", body: "সাধারণত ক্রিয়া (verb) দিয়ে শুরু হয়; কর্তা (you) লুকানো থাকে।", examples: [["Open your book.", "আদেশ"], ["Wash your hands.", "উপদেশ"], ["Listen carefully.", "নির্দেশ"]] },
      { title: "অনুরোধ ও নিষেধ", body: "please যোগ করলে অনুরোধ হয়। Don't দিয়ে শুরু করলে নিষেধ বোঝায়।", examples: [["Please, keep silent.", "অনুরোধ"], ["Don't touch the fan.", "নিষেধ"]] },
      { title: "প্রস্তাব: Let's / Let me", body: "একসাথে কিছু করার প্রস্তাবে Let's, নিজে কিছু করার অনুমতি চাইতে Let me ব্যবহার করি।", examples: [["Let's play together.", "চলো একসাথে খেলি"], ["Let me help you.", "আমাকে সাহায্য করতে দাও"]] }
    ],
    practice: {
      blanks: [
        ["My baby brother is sleeping. Be ___, please.", "quiet", ["quiet", "loud", "dirty"]],
        ["The room is ___. Please turn on the light.", "dark", ["dark", "warm", "clean"]],
        ["I am ___. Give me some water, please.", "thirsty", ["thirsty", "noisy", "weak"]],
        ["The board is dirty. Let's ___ it.", "clean", ["clean", "break", "hide"]],
        ["___ make a noise in the class.", "Don't", ["Don't", "Let's", "Please"]],
        ["The school is ___, so I walk there.", "near", ["near", "far", "cold"]]
      ],
      truefalse: [
        ["Rayan's little sister was sleeping.", true, "তাই রায়ান চুপ করতে বলে।"],
        ["Erhan wanted to play cricket.", false, "তারা ক্যারম খেলতে চায়।"],
        ["Erhan liked the cold water very much.", false, "দুজনেই কুসুম গরম পানি বেশি পছন্দ করে।"],
        ["The carrom board was dirty.", true, "তারা আগে বোর্ড পরিষ্কার করে।"],
        ["Rayan turned the light on.", true, "ঘর অন্ধকার ছিল।"]
      ],
      choose: [
        ["Which is an imperative sentence?", "Close the door.", ["Close the door.", "The door is closed.", "Is the door closed?"], "ক্রিয়া দিয়ে শুরু, কাউকে কিছু করতে বলা হচ্ছে।"],
        ["Opposite of 'strong' is ___.", "weak", ["weak", "loud", "dark"], ""],
        ["Opposite of 'happy' is ___.", "sad", ["sad", "glad", "kind"], ""],
        ["Your friend wants to play with you. You say: ___", "Let's play together.", ["Let's play together.", "Don't play.", "Play is good."], "Let's দিয়ে প্রস্তাব।"],
        ["To stop your brother going out in the rain, say: ___", "Don't go out in the rain.", ["Don't go out in the rain.", "Go out in the rain.", "Let's go in the rain."], "Don't দিয়ে নিষেধ।"],
        ["Opposite of 'quickly' is ___.", "slowly", ["slowly", "softly", "loudly"], ""]
      ],
      order: ["Please give me a glass of water.", "Don't be noisy.", "Let's clean the board.", "Speak in a low voice."],
      short: [
        ["Why did Rayan ask Erhan to be quiet?", "Because his little sister was sleeping.", "কারণ তার ছোট বোন ঘুমাচ্ছিল।"],
        ["What game did they play?", "They played carrom.", "তারা ক্যারম খেলল।"],
        ["Why couldn't Erhan see the board?", "Because the room was dark.", "কারণ ঘর অন্ধকার ছিল।"],
        ["Ask a friend politely to help carry your bag.", "Please help me carry my bag.", "দয়া করে ব্যাগটা বইতে সাহায্য করো।"]
      ],
      write: { prompt: "ক্লাসরুমের জন্য ৩টি নিয়ম Imperative বাক্যে লেখো।", model: ["Come to class on time.", "Don't throw paper on the floor.", "Please raise your hand to speak."], help: "শুরু করতে পারো: Come … / Don't … / Please …" }
    },
    tip: "বাসায় 'Simon says' খেলার মতো ইংরেজি আদেশ দিন: Stand up. Sit down. Touch your nose. Don't laugh! শিশু ভূমিকা বদলে আপনাকেও আদেশ দিক।"
  };

  U[4] = {
    no: 4, title: "My Home District", bn: "আমার নিজের জেলা", pages: "১৬–২৩", emoji: "🗺️",
    video: { src: "assets/video/eft5-unit4.mp4", poster: "assets/eft5-unit4-poster.jpg", length: "৪:৪৭" },
    goals: ["নিজের জেলা নিয়ে কথা বলতে ও লিখতে পারব", "কোথায় বড় হাতের অক্ষর (Capital Letter) বসে, তা জানব", "a, an, the কোথায় বসে, তা বুঝে ব্যবহার করতে পারব"],
    story: [
      "কিশোরগঞ্জের পঞ্চম শ্রেণির ছাত্রী ফাতিহা দাদার কাছে জানতে চায়, তাদের জেলার নাম কীভাবে হলো। দাদা বলেন, বহু আগে ব্রহ্মপুত্রের তীরে কিশোর নামের এক জমিদার একটা ‘গঞ্জ’ বা ব্যবসাকেন্দ্র গড়ে তুলেছিলেন; সেখান থেকেই নাম কিশোরগঞ্জ।",
      "পরে ফাতিহা নিজের জেলা নিয়ে একটা ছোট লেখা তৈরি করে। কিশোরগঞ্জ দেশের উত্তর-পূর্ব দিকের একটি বড় জেলা; এর ভেতর দিয়ে পুরাতন ব্রহ্মপুত্র, মেঘনা, নরসুন্দাসহ কয়েকটি নদী বয়ে গেছে।",
      "লোকসাহিত্যে এই জেলার অবদান অনেক। প্রথম বাঙালি নারী কবি চন্দ্রাবতী, শিশুসাহিত্যিক উপেন্দ্রকিশোর রায়চৌধুরী ও সুকুমার রায় এবং শিল্পী জয়নুল আবেদিন এই জেলার মানুষ।",
      "দেশের সবচেয়ে বড় ঈদগাহ শোলাকিয়া, ঐতিহাসিক মসজিদ, চন্দ্রাবতীর শিবমন্দির আর জঙ্গলবাড়ীতে ঈশা খাঁর দুর্গ এখানকার দর্শনীয় স্থান। ফাতিহা তার জেলা নিয়ে গর্বিত।"
    ],
    people: [["👧", "Fatiha", "ফাতিহা", "নিজের জেলার ইতিহাস জানতে"], ["👴", "Grandfather", "দাদা", "গল্প শোনাতে"]],
    sentences: [
      ["What is the name of your home district?", "তোমার নিজের জেলার নাম কী?", "home district = নিজের জেলা।"],
      ["I am from Kishoreganj.", "আমি কিশোরগঞ্জের মানুষ।", "I am from … দিয়ে কোথাকার মানুষ বলা যায়।"],
      ["It is in the northeastern part of Bangladesh.", "এটা বাংলাদেশের উত্তর-পূর্ব অংশে।", "north + east = northeast।"],
      ["Many rivers flow through this district.", "এই জেলার ভেতর দিয়ে অনেক নদী বয়ে গেছে।", "flow through = ভেতর দিয়ে বয়ে যাওয়া।"],
      ["I feel proud of my district.", "আমি আমার জেলা নিয়ে গর্ব বোধ করি।", "proud of = কোনো কিছু নিয়ে গর্বিত।"]
    ],
    phrasesTitle: "নিজের জেলার কথা বলতে",
    phrases: [["My home district is …", "আমার জেলার নাম …"], ["It is famous for …", "এটা … এর জন্য বিখ্যাত"], ["Our neighbouring districts are …", "আমাদের পাশের জেলাগুলো …"], ["You can visit …", "তুমি … দেখতে যেতে পারো"]],
    vocab: V([
      ["district", "DIS-trict", "noun", "জেলা", "Bangladesh has sixty-four districts.", "বাংলাদেশে ৬৪টি জেলা আছে।", "zila", "", "🗺️"],
      ["neighbouring", "NEIGH-bour-ing", "adjective", "প্রতিবেশী, পাশের", "Gazipur is a neighbouring district of Dhaka.", "গাজীপুর ঢাকার পাশের জেলা।", "nearby", "distant (দূরের)", "🧭"],
      ["establish", "es-TAB-lish", "verb", "প্রতিষ্ঠা করা", "They established a school in the village.", "তারা গ্রামে একটা স্কুল প্রতিষ্ঠা করলেন।", "set up", "close down", "🏗️"],
      ["situated", "SIT-u-a-ted", "adjective", "অবস্থিত", "Our house is situated near the river.", "আমাদের বাড়ি নদীর কাছে অবস্থিত।", "located", "", "📍"],
      ["folk", "FOLK", "adjective", "লোক-, গ্রামীণ ঐতিহ্যের", "Bhatiali is a kind of folk song.", "ভাটিয়ালি এক ধরনের লোকগান।", "traditional", "modern", "🪕"],
      ["tourist", "TOUR-ist", "noun", "পর্যটক", "Many tourists visit Cox's Bazar.", "অনেক পর্যটক কক্সবাজারে বেড়াতে যান।", "visitor", "", "🧳"],
      ["attraction", "at-TRAC-tion", "noun", "দর্শনীয় স্থান, আকর্ষণ", "The zoo is the main attraction of the town.", "চিড়িয়াখানা শহরের প্রধান আকর্ষণ।", "sight", "", "🎡"],
      ["historical", "his-TOR-i-cal", "adjective", "ঐতিহাসিক", "Lalbagh Fort is a historical place.", "লালবাগ কেল্লা একটি ঐতিহাসিক স্থান।", "old, ancient", "modern", "🏰"],
      ["proud", "PROUD", "adjective", "গর্বিত", "We are proud of our language.", "আমরা আমাদের ভাষা নিয়ে গর্বিত।", "pleased", "ashamed (লজ্জিত)", "🏅"]
    ]),
    rulesIntro: "লেখায় বড় হাতের অক্ষর আর a/an/the ঠিকমতো বসালে ইংরেজি পরিষ্কার আর সুন্দর হয়।",
    rules: [
      { title: "Capital Letter কোথায় বসে", body: "বাক্যের শুরুতে, মানুষ-জায়গা-দেশের নামে, দিন-মাস-উৎসবের নামে, আর I সবসময় বড় হাতের।", examples: [["My name is Fatiha.", "বাক্যের শুরু"], ["I live in Rangpur.", "I আর জায়গার নাম"], ["We go to school on Sunday.", "দিনের নাম"], ["Eid comes in March this year.", "উৎসব আর মাসের নাম"]] },
      { title: "a আর an", body: "একটা কিছু বোঝাতে a বা an বসে। শব্দের শুরুর উচ্চারণ ব্যঞ্জনধ্বনি হলে a, স্বরধ্বনি (a, e, i, o, u-এর মতো আওয়াজ) হলে an।", examples: [["a book, a house", "ব্যঞ্জনধ্বনি"], ["an egg, an orange", "স্বরধ্বনি"], ["an hour", "h উচ্চারণ হয় না, তাই an"]] },
      { title: "the", body: "নির্দিষ্ট বা আগে থেকে জানা জিনিস, একটিমাত্র যা আছে (সূর্য, আকাশ), নদী-সাগরের নামের আগে the বসে।", examples: [["the sun, the sky", "একটিমাত্র"], ["the Meghna, the Padma", "নদীর নাম"]] }
    ],
    practice: {
      blanks: [
        ["Kishoreganj is in the ___ part of Bangladesh.", "northeastern", ["northeastern", "southern", "western"]],
        ["The river Narasunda flows ___ the town.", "through", ["through", "under", "behind"]],
        ["Solakia is a famous ___.", "Eidgah", ["Eidgah", "river", "museum"]],
        ["Fatiha learnt the story from her ___.", "grandfather", ["grandfather", "teacher", "friend"]],
        ["Zainul Abedin was a famous ___.", "painter", ["painter", "singer", "doctor"]],
        ["Fatiha feels ___ of her home district.", "proud", ["proud", "afraid", "tired"]]
      ],
      truefalse: [
        ["The word ‘ganj’ means a business centre.", true, "গঞ্জ মানে ব্যবসাকেন্দ্র বা বাজার।"],
        ["Kishoreganj is a very small district.", false, "এটি দেশের বড় জেলাগুলোর একটি।"],
        ["Chandrabati was a poet.", true, "তিনি প্রথম বাঙালি নারী কবি।"],
        ["Solakia is the only tourist place there.", false, "আরও অনেক দর্শনীয় স্থান আছে।"],
        ["Isha Khan's fort is in Jangalbari.", true, "জঙ্গলবাড়ীতে ঈশা খাঁর দুর্গ।"]
      ],
      choose: [
        ["She is ___ teacher.", "a", ["a", "an", "the"], "teacher ব্যঞ্জনধ্বনি দিয়ে শুরু।"],
        ["I saw ___ elephant in the zoo.", "an", ["an", "a", "the"], "elephant স্বরধ্বনি দিয়ে শুরু।"],
        ["___ Meghna is a big river.", "The", ["The", "A", "An"], "নদীর নামের আগে the।"],
        ["We read ___ story about kindness.", "a", ["a", "an", "the"], "যেকোনো একটা গল্প।"],
        ["Which sentence is correct?", "Bangladesh is my motherland.", ["Bangladesh is my motherland.", "bangladesh is my motherland.", "Bangladesh is my Motherland"], "বাক্যের শুরু আর দেশের নাম বড় হাতের।"],
        ["Which sentence is correct?", "Our class starts on Sunday.", ["Our class starts on Sunday.", "our class starts on sunday.", "Our Class starts on sunday."], "বাক্যের শুরু আর দিনের নাম বড় হাতের।"],
        ["He gave me ___ orange.", "an", ["an", "a", "the"], ""]
      ],
      order: ["I am from Kishoreganj.", "Many rivers flow through my district.", "It is famous for folk songs.", "I feel proud of my home district."],
      short: [
        ["How did Kishoreganj get its name?", "It came from a landlord's name ‘Kishore’ and the word ‘ganj’.", "জমিদার কিশোরের নাম আর ‘গঞ্জ’ শব্দ মিলে।"],
        ["What is Solakia famous for?", "It is the largest Eidgah of the country.", "দেশের সবচেয়ে বড় ঈদগাহ।"],
        ["Name the first female poet of Bangla literature.", "Chandrabati.", "চন্দ্রাবতী।"],
        ["Write the name of your home district.", "My home district is … (তোমার জেলার নাম)", "নিজের জেলার নাম লেখো।"]
      ],
      write: { prompt: "তোমার নিজের জেলা নিয়ে ৩–৫টি বাক্য লেখো (নাম, কোথায়, কী বিখ্যাত, কী দেখার আছে)।", model: ["My home district is Sylhet.", "It is in the northeastern part of Bangladesh.", "It is famous for tea gardens.", "Tourists love to visit Jaflong and Ratargul."], help: "শুরু করতে পারো: My home district is … / It is famous for …" }
    },
    tip: "বাংলাদেশের মানচিত্রে শিশুকে নিজের জেলা খুঁজে বের করতে দিন। জেলার নাম, পাশের জেলা আর একটা বিখ্যাত জিনিস ইংরেজিতে বলুক। নামগুলোতে বড় হাতের অক্ষর আছে কিনা মিলিয়ে নিন।"
  };

  U[5] = {
    no: 5, title: "Student Council", bn: "স্টুডেন্ট কাউন্সিল", pages: "২৪–২৯", emoji: "🗳️",
    video: { src: "assets/video/eft5-unit5.mp4", poster: "assets/eft5-unit5-poster.jpg", length: "৪:৫৫" },
    goals: ["ভবিষ্যতে কী করব, তা Simple Future Tense-এ বলতে পারব", "সাক্ষাৎকারের প্রশ্ন-উত্তর বুঝতে পারব", "প্রধান শিক্ষকের কাছে ছুটির আবেদনপত্র লিখতে পারব"],
    story: [
      "একটি স্কুলে আজ স্টুডেন্ট কাউন্সিল নির্বাচন। একজন টেলিভিশন প্রতিবেদক ছাত্রী উপলার সাক্ষাৎকার নেন।",
      "উপলা জানায়, তৃতীয় থেকে পঞ্চম শ্রেণির যে কেউ প্রার্থী হতে পারে; সাতটি পদের জন্য সতেরো জন লড়ছে, আর সবাই খুব উত্তেজিত।",
      "প্রার্থী সাদিয়া বলে, জিতলে সে স্কুলকে আরও ভালো করতে শিক্ষকদের সাহায্য করবে, স্কুল পরিষ্কার রাখবে আর শিক্ষার্থীদের প্রয়োজনে পাশে থাকবে।",
      "ইউনিটের শেষ অংশে আছে আবেদনপত্র লেখার নিয়ম: তারিখ, প্রাপক, বিষয়, সম্ভাষণ, মূল অংশ আর শেষে নিজের নাম-পরিচয়।"
    ],
    people: [["🎤", "Reporter", "প্রতিবেদক", "প্রশ্ন করেন"], ["👧", "Upala", "উপলা", "নির্বাচনের খবর দেয়"], ["👧🏽", "Sadia", "সাদিয়া", "প্রার্থী"]],
    sentences: [
      ["May I ask you some questions?", "আমি কি তোমাকে কয়েকটা প্রশ্ন করতে পারি?", "May I … দিয়ে ভদ্রভাবে অনুমতি চাওয়া।"],
      ["Today is the student council election.", "আজ স্টুডেন্ট কাউন্সিল নির্বাচন।", "election = নির্বাচন।"],
      ["I will help the students.", "আমি শিক্ষার্থীদের সাহায্য করব।", "will + ক্রিয়া = ভবিষ্যৎ।"],
      ["We will keep our school clean.", "আমরা স্কুল পরিষ্কার রাখব।", "keep … clean = পরিষ্কার রাখা।"],
      ["Good luck!", "শুভকামনা!", "কাউকে শুভেচ্ছা জানাতে।"]
    ],
    phrasesTitle: "আবেদনপত্রের দরকারি অংশ",
    phrases: [["The Headteacher", "প্রাপক: প্রধান শিক্ষক"], ["Subject: Application for leave", "বিষয়: ছুটির আবেদন"], ["Dear Sir / Dear Madam", "সম্ভাষণ"], ["With due respect, I would like to state that …", "সবিনয় নিবেদন এই যে …"], ["Yours obediently,", "আপনার একান্ত অনুগত"]],
    vocab: V([
      ["election", "e-LEC-tion", "noun", "নির্বাচন", "The class captain election is on Monday.", "শ্রেণি ক্যাপ্টেন নির্বাচন সোমবার।", "voting", "", "🗳️"],
      ["candidate", "CAN-di-date", "noun", "প্রার্থী", "Each candidate gave a short speech.", "প্রত্যেক প্রার্থী ছোট বক্তৃতা দিল।", "contestant", "voter (ভোটার)", "🙋"],
      ["vote", "VOTE", "verb", "ভোট দেওয়া", "We vote for a good leader.", "আমরা একজন ভালো নেতাকে ভোট দিই।", "choose", "", "✅"],
      ["position", "po-SI-tion", "noun", "পদ", "Rafi got the position of captain.", "রাফি ক্যাপ্টেনের পদ পেল।", "post", "", "🎖️"],
      ["assist", "as-SIST", "verb", "সাহায্য করা", "I assist my mother in the kitchen.", "আমি রান্নাঘরে মাকে সাহায্য করি।", "help", "hinder (বাধা দেওয়া)", "🤝"],
      ["excited", "ex-CI-ted", "adjective", "উত্তেজিত, খুব আগ্রহী", "We are excited about the picnic.", "পিকনিক নিয়ে আমরা খুব উত্তেজিত।", "thrilled", "bored", "🤩"],
      ["leave", "LEAVE", "noun", "ছুটি", "I need two days' leave.", "আমার দুই দিনের ছুটি দরকার।", "holiday", "", "📝"],
      ["request", "re-QUEST", "verb", "অনুরোধ করা", "I request you to help me.", "আমি তোমাকে সাহায্য করতে অনুরোধ করছি।", "ask", "", "🙏"],
      ["application", "ap-pli-CA-tion", "noun", "আবেদনপত্র", "Write an application to your headteacher.", "প্রধান শিক্ষকের কাছে একটা আবেদনপত্র লেখো।", "letter of request", "", "✉️"]
    ]),
    rulesIntro: "যা পরে ঘটবে, তা বলতে Simple Future Tense ব্যবহার করি।",
    rules: [
      { title: "Simple Future Tense", body: "গঠন: কর্তা + will + ক্রিয়ার মূল রূপ + বাকি অংশ। I will-কে ছোট করে I'll লেখা যায়।", examples: [["I will visit my uncle tomorrow.", "আমি কাল চাচার বাসায় যাব।"], ["She will finish her homework.", "সে হোমওয়ার্ক শেষ করবে।"], ["We'll sing a song.", "We'll = We will"]] },
      { title: "না-বোধক ও প্রশ্ন", body: "না বলতে will not বা won't; প্রশ্নে Will আগে চলে আসে।", examples: [["I won't go out today.", "আজ আমি বাইরে যাব না।"], ["Will you help me?", "তুমি কি আমাকে সাহায্য করবে?"]] },
      { title: "আবেদনপত্রের ক্রম", body: "তারিখ → প্রাপকের নাম-ঠিকানা → বিষয় → সম্ভাষণ → মূল অংশ (কেন, কবে থেকে কবে পর্যন্ত) → সমাপ্তি → নিজের নাম, রোল, শ্রেণি।", examples: [["Subject: Application for leave.", "বিষয় এক লাইনে"], ["Yours obediently,", "সমাপ্তি"]] }
    ],
    practice: {
      blanks: [
        ["Today is the student council ___.", "election", ["election", "picnic", "exam"]],
        ["Seventeen candidates are competing for seven ___.", "positions", ["positions", "prizes", "books"]],
        ["Sadia will ___ the teachers.", "assist", ["assist", "assists", "assisted"]],
        ["The students will ___ for their leaders.", "vote", ["vote", "votes", "voting"]],
        ["I ___ go to school tomorrow because it is Friday.", "won't", ["won't", "will", "am"]],
        ["Please grant me ___ for two days.", "leave", ["leave", "left", "live"]]
      ],
      truefalse: [
        ["Only class five students can be candidates.", false, "তৃতীয় থেকে পঞ্চম শ্রেণির যে কেউ।"],
        ["There are seven positions in the council.", true, "সাতটি পদ।"],
        ["The students feel very bored.", false, "সবাই খুব উত্তেজিত।"],
        ["Sadia wants to keep the school clean.", true, "এটা তার পরিকল্পনার অংশ।"],
        ["An application starts with ‘Your friend’.", false, "শেষে লেখা হয় Yours obediently।"]
      ],
      choose: [
        ["Which sentence is in Simple Future Tense?", "We will go to the museum.", ["We will go to the museum.", "We went to the museum.", "We go to the museum."], "will + go।"],
        ["He ___ finish his homework by tomorrow.", "will", ["will", "was", "is"], ""],
        ["‘I'll’ means ___.", "I will", ["I will", "I all", "I ill"], ""],
        ["___ you help me, please?", "Will", ["Will", "Do", "Are"], "প্রশ্নে Will আগে।"],
        ["In an application, ‘Subject’ tells ___.", "what the letter is about", ["what the letter is about", "your roll number", "the date"], ""],
        ["She ___ be a teacher in future.", "will", ["will", "did", "has"], ""]
      ],
      order: ["I will help my classmates.", "We will plant trees in the school.", "Will you vote for me?", "They will keep the classroom clean."],
      short: [
        ["What is happening at the school today?", "The student council election is happening today.", "আজ স্টুডেন্ট কাউন্সিল নির্বাচন।"],
        ["Who can be a candidate?", "Any student from class three to five can be a candidate.", "তৃতীয় থেকে পঞ্চম শ্রেণির যে কেউ।"],
        ["How many candidates are competing?", "Seventeen candidates are competing.", "সতেরো জন।"],
        ["What will Sadia do if she wins?", "She will help the teachers and keep the school clean.", "শিক্ষকদের সাহায্য করবে, স্কুল পরিষ্কার রাখবে।"]
      ],
      write: { prompt: "তুমি স্টুডেন্ট কাউন্সিলে নির্বাচিত হলে কী করবে? will দিয়ে ৩টি বাক্য লেখো।", model: ["I will keep our classroom clean.", "I will help the new students.", "I will start a reading corner in our school."], help: "শুরু করো: I will …" }
    },
    tip: "পরিবারে ছোট একটা 'নির্বাচন' খেলুন: রাতের খাবারে কী হবে। শিশু প্রার্থী হয়ে ইংরেজিতে বলুক I will … তারপর সবাই ভোট দিন।"
  };

  U[6] = {
    no: 6, title: "An Email from Indonesia", bn: "ইন্দোনেশিয়া থেকে একটি ইমেইল", pages: "৩০–৩৪", emoji: "📧",
    goals: ["ইমেইল পড়ে তথ্য খুঁজে বের করতে পারব", "ইমেইলের অংশগুলো চিনতে পারব", "বন্ধুকে নিজের দেশের উৎসব নিয়ে ইমেইল লিখতে পারব"],
    story: [
      "জাকার্তায় থাকা ইনতান তার বাংলাদেশি বন্ধু শাহিনকে নিজের দেশ ইন্দোনেশিয়া নিয়ে একটা ইমেইল পাঠায়।",
      "সে লেখে, ইন্দোনেশিয়া সতেরো হাজারেরও বেশি দ্বীপ নিয়ে গড়া এক বড় দেশ; বালি, জাভা, সুমাত্রা ও কালিমান্তান প্রধান দ্বীপগুলোর কয়েকটি। আবহাওয়া উষ্ণ ও রোদেলা, তাই মানুষ সমুদ্রসৈকতে যেতে ভালোবাসে।",
      "জাতীয় ভাষা ইন্দোনেশীয়, তবে স্থানীয় ভাষাও চলে। দেশটি ঐতিহ্যবাহী নাচ-গানের জন্য বিখ্যাত; প্রিয় খাবার ‘নাসি গোরেং’, যা অনেকটা ভাজা ভাতের মতো। ঈদুল ফিতর আর স্বাধীনতা দিবস বড় উৎসব।",
      "শেষে ইনতান আশা করে শাহিন একদিন ইন্দোনেশিয়া দেখতে আসবে, আর তাকে তাড়াতাড়ি উত্তর লিখতে বলে।"
    ],
    people: [["👧🏻", "Intan", "ইনতান", "ইমেইল লেখে, জাকার্তা থেকে"], ["👦", "Shahin", "শাহিন", "ইমেইল পায়, বাংলাদেশে"]],
    sentences: [
      ["I am very happy to write to you.", "তোমাকে লিখতে পেরে আমি খুব খুশি।", "ইমেইলের শুরুতে বন্ধুসুলভ বাক্য।"],
      ["Indonesia is made up of many islands.", "ইন্দোনেশিয়া অনেক দ্বীপ নিয়ে গঠিত।", "made up of = দিয়ে গঠিত।"],
      ["The weather is usually warm and sunny.", "আবহাওয়া সাধারণত উষ্ণ আর রোদেলা।", "usually = সাধারণত।"],
      ["I hope you will visit my country someday.", "আশা করি তুমি একদিন আমার দেশে বেড়াতে আসবে।", "I hope … = আশা করি …"],
      ["Take care and write back soon.", "ভালো থেকো, তাড়াতাড়ি উত্তর দিয়ো।", "ইমেইলের শেষে বলা হয়।"]
    ],
    phrasesTitle: "ইমেইলের অংশ, ক্রম অনুযায়ী",
    phrases: [["To: friend@gmail.com", "১. প্রাপকের ইমেইল ঠিকানা"], ["Subject: About our Pohela Boishakh", "২. বিষয় (ছোট্ট এক লাইন)"], ["Dear Intan,", "৩. সম্ভাষণ"], ["I am writing to tell you about …", "৪. কেন লিখছ"], ["Please write back soon.", "৫. উত্তর চাওয়া"], ["Your friend, Shahin", "৬. সমাপ্তি ও নাম, তারপর Send"]],
    vocab: V([
      ["island", "I-land", "noun", "দ্বীপ", "Bhola is the largest island of Bangladesh.", "ভোলা বাংলাদেশের সবচেয়ে বড় দ্বীপ।", "isle", "mainland (মূল ভূখণ্ড)", "🏝️"],
      ["capital", "CAP-i-tal", "noun", "রাজধানী", "Dhaka is the capital of Bangladesh.", "ঢাকা বাংলাদেশের রাজধানী।", "main city", "", "🏙️"],
      ["traditional", "tra-DI-tion-al", "adjective", "ঐতিহ্যবাহী", "Pitha is a traditional winter food.", "পিঠা শীতের ঐতিহ্যবাহী খাবার।", "old-style", "modern", "🎎"],
      ["festival", "FES-ti-val", "noun", "উৎসব", "Pohela Boishakh is a colourful festival.", "পহেলা বৈশাখ একটি রঙিন উৎসব।", "celebration", "", "🎉"],
      ["celebrate", "CEL-e-brate", "verb", "উদযাপন করা", "We celebrate Victory Day on 16 December.", "আমরা ১৬ ডিসেম্বর বিজয় দিবস উদযাপন করি।", "observe", "", "🎊"],
      ["language", "LAN-guage", "noun", "ভাষা", "Bangla is our mother language.", "বাংলা আমাদের মাতৃভাষা।", "tongue", "", "🗣️"],
      ["weather", "WEA-ther", "noun", "আবহাওয়া", "The weather is cold in January.", "জানুয়ারিতে আবহাওয়া ঠান্ডা থাকে।", "climate", "", "⛅"],
      ["beach", "BEACH", "noun", "সমুদ্রসৈকত", "We built a sandcastle on the beach.", "আমরা সৈকতে বালির দুর্গ বানালাম।", "seashore", "", "🏖️"],
      ["famous", "FA-mous", "adjective", "বিখ্যাত", "Rajshahi is famous for mangoes.", "রাজশাহী আমের জন্য বিখ্যাত।", "well-known", "unknown", "⭐"]
    ]),
    rulesIntro: "ইমেইল হলো ইন্টারনেটে পাঠানো চিঠি। ঠিক জায়গায় ঠিক অংশ বসালে পাঠক সহজে বোঝে।",
    rules: [
      { title: "ইমেইলের ধাপ", body: "To বক্সে ঠিকানা, Subject বক্সে বিষয়, তারপর সম্ভাষণ, প্রথম অনুচ্ছেদে কেন লিখছ, মাঝে বিস্তারিত, শেষে উত্তর চাওয়া আর নাম। শেষে Send চাপো।", examples: [["Dear Rafi,", "সম্ভাষণ"], ["Write back soon.", "শেষ অনুচ্ছেদ"], ["Your friend, Mitu", "সমাপ্তি"]] },
      { title: "is famous for", body: "কোনো জায়গা বা জিনিস কী কারণে পরিচিত, তা বলতে be famous for ব্যবহার করি।", examples: [["Bogura is famous for curd.", "বগুড়া দইয়ের জন্য বিখ্যাত।"], ["Indonesia is famous for its dances.", "ইন্দোনেশিয়া নাচের জন্য বিখ্যাত।"]] }
    ],
    practice: {
      blanks: [
        ["Intan lives in ___, the capital of Indonesia.", "Jakarta", ["Jakarta", "Bali", "Dhaka"]],
        ["Indonesia has more than 17,000 ___.", "islands", ["islands", "rivers", "cities"]],
        ["___ is a popular beach.", "Bali", ["Bali", "Java", "Jakarta"]],
        ["Nasi goreng is like fried ___.", "rice", ["rice", "fish", "bread"]],
        ["The weather is usually warm and ___.", "sunny", ["sunny", "snowy", "foggy"]],
        ["In the ‘___’ box, we write the topic of the email.", "Subject", ["Subject", "To", "Send"]]
      ],
      truefalse: [
        ["Intan is writing to Shahin.", true, "ইমেইলটি শাহিনকে লেখা।"],
        ["Indonesia is a small country with one island.", false, "অনেক দ্বীপের বড় দেশ।"],
        ["People in Indonesia speak only one language.", false, "স্থানীয় ভাষাও চলে।"],
        ["Eid-ul-Fitr is a big festival in Indonesia.", true, "স্বাধীনতা দিবসও বড় উৎসব।"],
        ["Intan wants Shahin to write back.", true, "শেষে উত্তর লিখতে বলে।"]
      ],
      choose: [
        ["Which part comes first in an email?", "The email address", ["The email address", "Your name", "The closing"], ""],
        ["How do you begin an email to a friend?", "Dear Nila,", ["Dear Nila,", "Yours obediently,", "Subject:"], ""],
        ["Which is a good subject line?", "About our Eid holidays", ["About our Eid holidays", "Hello hello hello", "Your friend"], "ছোট আর বিষয়ের সাথে মিল।"],
        ["Cox's Bazar is famous ___ its long beach.", "for", ["for", "of", "at"], "famous for।"],
        ["How do you end an email to a friend?", "Your friend, Shahin", ["Your friend, Shahin", "Dear Sir,", "To:"], ""],
        ["What does ‘capital’ mean here: ‘Jakarta is the capital’?", "the main city of a country", ["the main city of a country", "a big letter", "a beach"], ""]
      ],
      order: ["Dhaka is the capital of Bangladesh.", "We celebrate Pohela Boishakh in April.", "Please write back soon.", "I hope you will visit my country."],
      short: [
        ["Where does Intan live?", "She lives in Jakarta.", "জাকার্তায়।"],
        ["Name two main islands of Indonesia.", "Bali and Java.", "বালি আর জাভা।"],
        ["Why do people love going to the beach there?", "Because the weather is warm and sunny.", "আবহাওয়া উষ্ণ ও রোদেলা বলে।"],
        ["What is the purpose of Intan's email?", "To tell Shahin about her country.", "শাহিনকে নিজের দেশের কথা জানানো।"]
      ],
      write: { prompt: "বিদেশি বন্ধুকে ইমেইলে আমাদের একটা উৎসব নিয়ে ৩টি বাক্য লেখো।", model: ["Dear Intan, I want to tell you about Pohela Boishakh.", "It is the first day of the Bangla new year.", "We wear new clothes and enjoy fairs. Write back soon!"], help: "শুরু করো: Dear …, I want to tell you about …" }
    },
    tip: "বাসার ফোন বা কম্পিউটারে একটা খসড়া ইমেইল খুলে শিশুকে To, Subject আর মূল অংশ চিনিয়ে দিন। চাইলে পরিবারের কোনো আত্মীয়কে ইংরেজিতে ছোট একটা ইমেইল পাঠাতে পারে।"
  };

  U[7] = {
    no: 7, title: "The Sundarbans", bn: "সুন্দরবন", pages: "৩৫–৩৮", emoji: "🐅",
    goals: ["সুন্দরবন নিয়ে লেখা পড়ে প্রশ্নের উত্তর দিতে পারব", "সুন্দরবন কীভাবে আমাদের রক্ষা করে, তা ইংরেজিতে বলতে পারব", "এলোমেলো বাক্য সাজিয়ে গল্প বানাতে পারব"],
    story: [
      "সুন্দরবন বাংলাদেশের দক্ষিণ-পশ্চিমে খুলনা, সাতক্ষীরা আর বাগেরহাট জেলায় ছড়ানো এক বিশাল ম্যানগ্রোভ বন। ১৯৯৭ সালে ইউনেস্কো একে বিশ্ব ঐতিহ্য ঘোষণা করে।",
      "এই বনের গাছের শক্ত শিকড় বড় ঢেউ আর উপকূলের ভাঙন থেকে মাটিকে রক্ষা করে। ঘূর্ণিঝড়, জলোচ্ছ্বাস আর সুনামি থেকে সুন্দরবন আমাদের দেশকে আগলে রাখে।",
      "রয়েল বেঙ্গল টাইগার, চিত্রা হরিণ, লোনাপানির কুমির, ইরাবতী ডলফিন আর নানা রঙের পাখি এখানে থাকে। দেশ-বিদেশ থেকে মানুষ বেড়াতে আসে।",
      "স্থানীয় মানুষ গোলপাতা, কাঠ আর মধু সংগ্রহ করে জীবিকা চালায়। প্রাকৃতিক দুর্যোগ থেকে বাঁচতে আমাদের সুন্দরবনকে রক্ষা করতে হবে।"
    ],
    sentences: [
      ["The Sundarbans is a large mangrove forest.", "সুন্দরবন একটি বিশাল ম্যানগ্রোভ বন।", "mangrove = লোনাপানির উপকূলীয় বন।"],
      ["It protects us from cyclones.", "এটা আমাদের ঘূর্ণিঝড় থেকে রক্ষা করে।", "protect … from … = … থেকে রক্ষা করা।"],
      ["The Royal Bengal Tiger lives there.", "রয়েল বেঙ্গল টাইগার সেখানে থাকে।", ""],
      ["People collect honey from the forest.", "মানুষ বন থেকে মধু সংগ্রহ করে।", "collect = সংগ্রহ করা।"],
      ["We should protect the Sundarbans.", "আমাদের সুন্দরবন রক্ষা করা উচিত।", "should = উচিত।"]
    ],
    phrasesTitle: "সুন্দরবন আমাদের যেভাবে সাহায্য করে",
    phrases: [["It saves the land from big waves.", "বড় ঢেউ থেকে মাটি বাঁচায়।"], ["It stops coastal erosion.", "উপকূলের ভাঙন ঠেকায়।"], ["It is a home for wild animals.", "বন্যপ্রাণীর আবাস।"], ["It gives us wood, honey and golpata.", "কাঠ, মধু, গোলপাতা দেয়।"]],
    vocab: V([
      ["forest", "FOR-est", "noun", "বন", "Many birds live in the forest.", "বনে অনেক পাখি থাকে।", "jungle, woods", "desert (মরুভূমি)", "🌳"],
      ["mangrove", "MAN-grove", "noun", "ম্যানগ্রোভ, লোনাপানির বন", "Mangrove trees grow near the sea.", "ম্যানগ্রোভ গাছ সাগরের কাছে জন্মায়।", "", "", "🌿"],
      ["protect", "pro-TECT", "verb", "রক্ষা করা", "A helmet protects your head.", "হেলমেট তোমার মাথা রক্ষা করে।", "guard, save", "harm, destroy", "🛡️"],
      ["root", "ROOT", "noun", "শিকড়", "Roots take water from the soil.", "শিকড় মাটি থেকে পানি নেয়।", "", "", "🌱"],
      ["erosion", "e-RO-sion", "noun", "ভাঙন, ক্ষয়", "River erosion destroyed many houses.", "নদীভাঙনে অনেক বাড়ি হারিয়ে গেল।", "wearing away", "", "🌊"],
      ["wildlife", "WILD-life", "noun", "বন্যপ্রাণী", "We must save our wildlife.", "আমাদের বন্যপ্রাণী বাঁচাতে হবে।", "wild animals", "pets", "🦌"],
      ["cyclone", "CY-clone", "noun", "ঘূর্ণিঝড়", "The cyclone hit the coast at night.", "রাতে ঘূর্ণিঝড় উপকূলে আঘাত হানল।", "storm", "", "🌀"],
      ["endangered", "en-DAN-gered", "adjective", "বিপন্ন, বিলুপ্তির ঝুঁকিতে", "The tiger is an endangered animal.", "বাঘ একটি বিপন্ন প্রাণী।", "at risk", "safe", "⚠️"],
      ["livelihood", "LIVE-li-hood", "noun", "জীবিকা", "Fishing is the livelihood of many people.", "মাছ ধরা অনেক মানুষের জীবিকা।", "living, income", "", "🎣"],
      ["heritage", "HER-i-tage", "noun", "ঐতিহ্য", "Our mosques and temples are our heritage.", "আমাদের মসজিদ-মন্দির আমাদের ঐতিহ্য।", "legacy", "", "🏛️"]
    ]),
    rulesIntro: "গল্প বা ঘটনা লিখতে হলে বাক্যগুলো সঠিক ক্রমে সাজাতে হয়: শুরু, মাঝ আর শেষ।",
    rules: [
      { title: "বাক্য সাজিয়ে গল্প", body: "প্রথমে কে, কোথায় থাকে; তারপর কী সমস্যা হলো; শেষে কীভাবে সমাধান হলো। However, Then, Finally-এর মতো শব্দ ক্রম বুঝতে সাহায্য করে।", examples: [["Suruj lived near the forest.", "শুরু: কে, কোথায়"], ["One night, a cyclone came.", "মাঝ: সমস্যা"], ["However, the forest saved him.", "শেষ: সমাধান"]] },
      { title: "protect … from …", body: "কে কাকে কিসের হাত থেকে রক্ষা করে, তা বলতে protect + কাকে + from + কিসের থেকে।", examples: [["Trees protect us from heat.", "গাছ আমাদের গরম থেকে রক্ষা করে।"], ["An umbrella protects us from rain.", "ছাতা আমাদের বৃষ্টি থেকে রক্ষা করে।"]] }
    ],
    practice: {
      blanks: [
        ["The Sundarbans is a ___ forest.", "mangrove", ["mangrove", "desert", "pine"]],
        ["It is in the ___ part of Bangladesh.", "southwestern", ["southwestern", "northern", "eastern"]],
        ["UNESCO declared it a World ___ Site.", "Heritage", ["Heritage", "Holiday", "Sports"]],
        ["The strong ___ of the trees save the land.", "roots", ["roots", "leaves", "flowers"]],
        ["Local people collect ___ from the forest.", "honey", ["honey", "rice", "milk"]],
        ["It protects us ___ cyclones.", "from", ["from", "with", "on"]]
      ],
      truefalse: [
        ["The Sundarbans is in the north of Bangladesh.", false, "এটা দক্ষিণ-পশ্চিমে।"],
        ["It was declared a World Heritage Site in 1997.", true, "ইউনেস্কো ১৯৯৭ সালে ঘোষণা করে।"],
        ["Irrawaddy dolphins live there.", true, ""],
        ["The forest cannot help us during storms.", false, "ঝড়-জলোচ্ছ্বাসে এটা আমাদের রক্ষা করে।"],
        ["We should cut down the Sundarbans.", false, "আমাদের একে রক্ষা করা উচিত।"]
      ],
      choose: [
        ["Put in order — which comes FIRST in the story?", "Suruj Mian lived in a village near the Sundarbans.", ["Suruj Mian lived in a village near the Sundarbans.", "However, the forest protected him.", "He was scared of the cyclone."], "গল্প শুরু হয় চরিত্রের পরিচয় দিয়ে।"],
        ["Which word shows a change in the story?", "However", ["However", "Village", "Night"], ""],
        ["An endangered animal is one that ___.", "may disappear soon", ["may disappear soon", "lives at home", "is very big"], ""],
        ["Which is a district where the Sundarbans is?", "Khulna", ["Khulna", "Sylhet", "Rangpur"], ""],
        ["Mangrove roots stop ___.", "coastal erosion", ["coastal erosion", "rainfall", "sunlight"], ""],
        ["We should ___ the Sundarbans.", "protect", ["protect", "destroy", "burn"], ""]
      ],
      order: ["The Sundarbans protects our country.", "Tigers live in the forest.", "People collect honey and wood.", "We should save our wildlife."],
      short: [
        ["Where is the Sundarbans located?", "In Khulna, Satkhira and Bagerhat districts.", "খুলনা, সাতক্ষীরা ও বাগেরহাটে।"],
        ["What kind of trees make up the forest?", "Mangrove trees.", "ম্যানগ্রোভ গাছ।"],
        ["Name two animals found there.", "The Royal Bengal Tiger and spotted deer.", "বাঘ আর চিত্রা হরিণ।"],
        ["Why should we protect the Sundarbans?", "Because it keeps us safe from natural disasters.", "এটা আমাদের দুর্যোগ থেকে বাঁচায়।"]
      ],
      write: { prompt: "সুন্দরবন আমাদের কীভাবে সাহায্য করে, তা নিয়ে ৩টি বাক্য লেখো।", model: ["The Sundarbans saves us from cyclones.", "It is a home for many wild animals.", "It gives us honey, wood and golpata."], help: "শুরু করো: The Sundarbans … / It …" }
    },
    tip: "ইউটিউবে সুন্দরবনের একটা ছোট ডকুমেন্টারি একসাথে দেখুন। দেখার পর শিশু ইংরেজিতে ৩টা প্রাণীর নাম আর একটা কাজের কথা বলুক: The forest protects us from …"
  };

  U[8] = {
    no: 8, title: "A Field Trip to Remember", bn: "মনে রাখার মতো শিক্ষাসফর", pages: "৩৯–৪৬", emoji: "🚌",
    goals: ["ঘড়ি দেখে ইংরেজিতে সময় বলতে পারব (half past, quarter to)", "a.m. আর p.m.-এর পার্থক্য বুঝব", "শিক্ষাসফরের অভিজ্ঞতা লিখতে পারব", "রেজিস্ট্রেশন ফরম পূরণ করতে শিখব"],
    story: [
      "ফারহানার স্কুল পঞ্চম শ্রেণির শিক্ষার্থীদের ঢাকার আগারগাঁওয়ে মুক্তিযুদ্ধ জাদুঘরে শিক্ষাসফরে নিয়ে যায়। শ্রেণিশিক্ষক মি. খান তাদের সাথে ছিলেন।",
      "সকাল ৯টায় বাসে রওনা দিয়ে গান-গল্পে তারা ১০টায় জাদুঘরে পৌঁছায়। গাইড মি. কামাল হাসিমুখে তাদের স্বাগত জানান।",
      "প্রথমে তারা মুক্তিযোদ্ধাদের সাহস নিয়ে একটা ছোট প্রামাণ্যচিত্র দেখে। সাড়ে দশটা নাগাদ গ্যালারিগুলোতে পুরোনো ছবি, যোদ্ধাদের হাতে লেখা চিঠি, অস্ত্র আর ব্যক্তিগত জিনিস দেখে মুক্তিযুদ্ধ সম্পর্কে আরও জানার আগ্রহ জাগে।",
      "দুপুর সাড়ে বারোটায় তারা জাদুঘর ছেড়ে দেড়টায় স্কুলে ফেরে। বাসায় গিয়ে সবাই নিজেদের অভিজ্ঞতা পরিবারকে জানায়; সফরটা সত্যিই স্মরণীয় হয়ে থাকে।"
    ],
    people: [["👧", "Farhana", "ফারহানা", "শিক্ষার্থী"], ["👨‍🏫", "Mr. Khan", "মি. খান", "শ্রেণিশিক্ষক"], ["🧑‍💼", "Mr. Kamal", "মি. কামাল", "জাদুঘরের গাইড"]],
    sentences: [
      ["We started from school at 9 a.m.", "আমরা সকাল ৯টায় স্কুল থেকে রওনা দিলাম।", "a.m. = মধ্যরাত থেকে দুপুর ১২টার আগ পর্যন্ত।"],
      ["It's half past ten.", "এখন সাড়ে দশটা।", "half past = সাড়ে।"],
      ["It's quarter to eleven.", "এখন এগারোটা বাজতে পনেরো মিনিট বাকি।", "quarter to = পৌনে।"],
      ["The guide welcomed us warmly.", "গাইড আমাদের আন্তরিকভাবে স্বাগত জানালেন।", "warmly = আন্তরিকভাবে।"],
      ["It was a memorable trip.", "এটা ছিল একটা স্মরণীয় সফর।", "memorable = মনে রাখার মতো।"]
    ],
    phrasesTitle: "সময় বলার কৌশল",
    phrases: [["10:00 → It's ten o'clock.", "দশটা"], ["10:15 → quarter past ten", "সোয়া দশটা"], ["10:30 → half past ten", "সাড়ে দশটা"], ["10:45 → quarter to eleven", "পৌনে এগারোটা"], ["10:10 → ten past ten", "দশটা বেজে দশ"], ["10:50 → ten to eleven", "এগারোটা বাজতে দশ"]],
    vocab: V([
      ["field trip", "FIELD trip", "noun", "শিক্ষাসফর", "Our class went on a field trip to the zoo.", "আমাদের ক্লাস চিড়িয়াখানায় শিক্ষাসফরে গেল।", "study tour", "", "🚌"],
      ["museum", "mu-SE-um", "noun", "জাদুঘর", "We saw old coins in the museum.", "আমরা জাদুঘরে পুরোনো মুদ্রা দেখলাম।", "", "", "🏛️"],
      ["explore", "ex-PLORE", "verb", "ঘুরে ঘুরে দেখা, অনুসন্ধান করা", "Let's explore the new park.", "চলো নতুন পার্কটা ঘুরে দেখি।", "discover", "", "🔎"],
      ["guide", "GUIDE", "noun", "পথপ্রদর্শক", "The guide showed us the way.", "গাইড আমাদের পথ দেখালেন।", "leader", "", "🧭"],
      ["documentary", "doc-u-MEN-ta-ry", "noun", "প্রামাণ্যচিত্র", "We watched a documentary on birds.", "আমরা পাখি নিয়ে একটা প্রামাণ্যচিত্র দেখলাম।", "", "", "🎬"],
      ["bravery", "BRAVE-ry", "noun", "সাহস", "We salute the bravery of our freedom fighters.", "আমরা মুক্তিযোদ্ধাদের সাহসকে সালাম জানাই।", "courage", "fear, cowardice", "🦁"],
      ["curious", "CU-ri-ous", "adjective", "কৌতূহলী", "The curious boy asked many questions.", "কৌতূহলী ছেলেটা অনেক প্রশ্ন করল।", "interested", "uninterested", "🤔"],
      ["memorable", "MEM-o-ra-ble", "adjective", "স্মরণীয়", "My first day at school was memorable.", "স্কুলে আমার প্রথম দিনটা স্মরণীয় ছিল।", "unforgettable", "forgettable", "📸"],
      ["register", "REG-is-ter", "verb", "নাম নিবন্ধন করা", "Register your name for the quiz.", "কুইজের জন্য তোমার নাম নিবন্ধন করো।", "sign up, enrol", "", "📋"]
    ]),
    rulesIntro: "এক ঘণ্টা = ৬০ মিনিট, আধা ঘণ্টা = ৩০ মিনিট, এক চতুর্থাংশ (quarter) = ১৫ মিনিট।",
    rules: [
      { title: "a.m. আর p.m.", body: "রাত ১২টা থেকে দুপুর ১২টার আগ পর্যন্ত a.m.; দুপুর ১২টা থেকে রাত ১২টার আগ পর্যন্ত p.m.", examples: [["7 a.m.", "সকাল ৭টা"], ["7 p.m.", "সন্ধ্যা ৭টা"], ["2 a.m.", "রাত ২টা"], ["2 p.m.", "দুপুর ২টা"]] },
      { title: "past আর to", body: "ঘণ্টা পার হওয়ার পর প্রথম ৩০ মিনিট পর্যন্ত past (পেরিয়ে), তার পরে পরের ঘণ্টা ধরে to (বাকি)।", examples: [["5:20 → twenty past five", "পাঁচটা বেজে বিশ"], ["5:40 → twenty to six", "ছয়টা বাজতে বিশ"]] }
    ],
    practice: {
      blanks: [
        ["They went to the Liberation War ___.", "Museum", ["Museum", "Park", "Zoo"]],
        ["They started from school at ___.", "9 a.m.", ["9 a.m.", "9 p.m.", "12 p.m."]],
        ["The ___ Mr. Kamal greeted them.", "guide", ["guide", "driver", "doctor"]],
        ["The galleries made them ___ to learn more.", "curious", ["curious", "angry", "sleepy"]],
        ["They returned to school at ___.", "1:30 p.m.", ["1:30 p.m.", "1:30 a.m.", "9:30 a.m."]],
        ["It was a ___ trip for them.", "memorable", ["memorable", "boring", "short"]]
      ],
      truefalse: [
        ["They went to the museum by train.", false, "তারা বাসে গিয়েছিল।"],
        ["Mr. Khan was their class teacher.", true, ""],
        ["First, they watched a documentary.", true, "গ্যালারির আগে প্রামাণ্যচিত্র।"],
        ["They reached the museum at 11 a.m.", false, "১০টায় পৌঁছায়।"],
        ["The trip made them sad and bored.", false, "সফরটা স্মরণীয় ছিল।"]
      ],
      choose: [
        ["10:30 is ___.", "half past ten", ["half past ten", "quarter to ten", "half to ten"], ""],
        ["10:15 is ___.", "quarter past ten", ["quarter past ten", "quarter to ten", "half past ten"], ""],
        ["10:45 is ___.", "quarter to eleven", ["quarter to eleven", "quarter past ten", "quarter to ten"], "পৌনে এগারোটা।"],
        ["8:45 at night is ___.", "8:45 p.m.", ["8:45 p.m.", "8:45 a.m.", "9:45 p.m."], ""],
        ["12 o'clock at midnight is ___.", "12 a.m.", ["12 a.m.", "12 p.m.", "0 p.m."], ""],
        ["6:20 is ___.", "twenty past six", ["twenty past six", "twenty to six", "twenty to seven"], ""],
        ["How many minutes make a quarter of an hour?", "15", ["15", "30", "45"], ""]
      ],
      order: ["We started our journey at nine.", "The guide welcomed us warmly.", "It was a memorable trip.", "We returned to school at half past one."],
      short: [
        ["How did the students go to the museum?", "They went by bus.", "বাসে।"],
        ["Who welcomed them at the museum?", "The guide Mr. Kamal welcomed them.", "গাইড মি. কামাল।"],
        ["What did they see in the galleries?", "Old photographs, letters and weapons of the freedom fighters.", "পুরোনো ছবি, চিঠি আর অস্ত্র।"],
        ["When did they leave the museum?", "They left at 12:30 p.m.", "দুপুর সাড়ে বারোটায়।"]
      ],
      write: { prompt: "তোমার একটা সফরের কথা ৩–৪ বাক্যে লেখো, a.m./p.m. ব্যবহার করো।", model: ["We went to Mainamati on a field trip.", "We started at 8 a.m. by bus.", "We saw old Buddhist ruins there.", "We came back home at 5 p.m."], help: "শুরু করো: We went to … / We started at …" }
    },
    tip: "সারাদিন ঘড়ি দেখে খেলুন: শিশু যখনই কিছু করে, জিজ্ঞেস করুন What time is it? সে ইংরেজিতে half past / quarter to দিয়ে বলুক।"
  };

  U[9] = {
    no: 9, title: "Get Ready to Listen", bn: "মন দিয়ে শোনো", pages: "৪৭–৫১", emoji: "📢",
    goals: ["ঘোষণা (announcement) শুনে দরকারি তথ্য বুঝতে পারব", "কোথায়, কখন, কী করতে হবে—তা খুঁজে বের করতে পারব", "দেয়ালপত্রিকার জন্য নোটিশ লিখতে পারব"],
    story: [
      "সুমনের স্কুলে বার্ষিক ক্রীড়া দিবস। মাঠ রঙিন পতাকায় সাজানো, আর মাইকে একটা গুরুত্বপূর্ণ ঘোষণা শুরু হয়।",
      "ঘোষণায় বলা হয়, মেয়েদের ১০০ মিটার দৌড় সাড়ে নয়টায় পশ্চিম দিকের সবুজ পতাকার কাছে, আর ছেলেদের দৌড় পৌনে দশটায় পূর্ব দিকের লাল পতাকার কাছে।",
      "এরপর টেনিস বল নিক্ষেপ: ছেলেরা সোয়া দশটায় দক্ষিণের নীল পতাকায়, মেয়েরা সাড়ে দশটায় উত্তরের হলুদ পতাকায়। কাব স্কাউটরা সাহায্য করবে। ঘোষণা শুনে সুমনরা ঠিক বুঝে যায় কী করতে হবে।",
      "ইউনিটে আরও দুটি ঘোষণা আছে: রেলস্টেশনে কোন প্ল্যাটফর্মে কোন ট্রেন ছাড়বে, আর মেট্রোরেলে পরের স্টেশন কোনটা, দরজা কোন পাশে খুলবে, নিজের জিনিস নিয়ে নামতে হবে।"
    ],
    sentences: [
      ["Attention, please!", "সবাই মনোযোগ দিন!", "ঘোষণার শুরুতে বলা হয়।"],
      ["Please listen carefully.", "দয়া করে মন দিয়ে শুনুন।", "carefully = মনোযোগ দিয়ে।"],
      ["The race will start at half past nine.", "দৌড় শুরু হবে সাড়ে নয়টায়।", ""],
      ["The train is ready on Platform Number 2.", "ট্রেনটি ২ নম্বর প্ল্যাটফর্মে প্রস্তুত।", ""],
      ["Please mind the gap.", "ফাঁকের দিকে খেয়াল রাখুন।", "মেট্রোতে ট্রেন আর প্ল্যাটফর্মের ফাঁক নিয়ে সতর্কতা।"]
    ],
    phrasesTitle: "দিক আর রং",
    phrases: [["north / south / east / west", "উত্তর / দক্ষিণ / পূর্ব / পশ্চিম"], ["on the west side of the field", "মাঠের পশ্চিম দিকে"], ["the red flag area", "লাল পতাকার জায়গা"], ["Next station is …", "পরের স্টেশন …"], ["Doors will open on the left.", "দরজা বাঁ দিকে খুলবে।"]],
    vocab: V([
      ["announcement", "an-NOUNCE-ment", "noun", "ঘোষণা", "The headteacher made an announcement.", "প্রধান শিক্ষক একটা ঘোষণা দিলেন।", "notice", "", "📢"],
      ["annual", "AN-nu-al", "adjective", "বার্ষিক", "Our annual exam is in December.", "আমাদের বার্ষিক পরীক্ষা ডিসেম্বরে।", "yearly", "", "📅"],
      ["participate", "par-TIC-i-pate", "verb", "অংশ নেওয়া", "I will participate in the drawing contest.", "আমি চিত্রাঙ্কন প্রতিযোগিতায় অংশ নেব।", "take part, join", "", "🏃"],
      ["instruction", "in-STRUC-tion", "noun", "নির্দেশনা", "Read the instructions before you start.", "শুরুর আগে নির্দেশনা পড়ো।", "direction", "", "📋"],
      ["platform", "PLAT-form", "noun", "প্ল্যাটফর্ম (স্টেশনে)", "Wait on the platform for the train.", "ট্রেনের জন্য প্ল্যাটফর্মে অপেক্ষা করো।", "", "", "🚉"],
      ["passenger", "PAS-sen-ger", "noun", "যাত্রী", "The bus has forty passengers.", "বাসে চল্লিশজন যাত্রী আছে।", "traveller", "driver", "🧳"],
      ["depart", "de-PART", "verb", "ছেড়ে যাওয়া", "The launch departs at 7 p.m.", "লঞ্চ সন্ধ্যা ৭টায় ছাড়ে।", "leave", "arrive (পৌঁছানো)", "🚆"],
      ["volunteer", "vol-un-TEER", "noun", "স্বেচ্ছাসেবক", "Volunteers helped the flood victims.", "স্বেচ্ছাসেবকেরা বন্যাদুর্গতদের সাহায্য করল।", "helper", "", "🙋"],
      ["belongings", "be-LONG-ings", "noun", "নিজের জিনিসপত্র", "Take your belongings with you.", "নিজের জিনিসপত্র সাথে নাও।", "things", "", "🎒"]
    ]),
    rulesIntro: "ঘোষণা শোনার সময় চারটা প্রশ্নের উত্তর খোঁজো: কী (What), কখন (When), কোথায় (Where), কী করতে হবে (What to do)।",
    rules: [
      { title: "শোনার কৌশল", body: "সময়, জায়গা, রং আর সংখ্যার শব্দগুলো মন দিয়ে ধরো। দরকার হলে খাতায় দ্রুত লিখে রাখো।", examples: [["at quarter past ten", "কখন"], ["on the south side", "কোথায়"], ["Platform Number 2", "কোন জায়গা"]] },
      { title: "নোটিশ লেখা", body: "নোটিশে থাকে শিরোনাম, কী বিষয়ে, কী করতে হবে, শেষ তারিখ, আর কে দিচ্ছে।", examples: [["NOTICE", "শিরোনাম"], ["Submit your writing by 10 May.", "শেষ তারিখ"], ["Class Captain, Class Five", "কে দিচ্ছে"]] }
    ],
    practice: {
      blanks: [
        ["Girls' 100-meter race is near the ___ flag.", "green", ["green", "red", "blue"]],
        ["Boys' 100-meter race starts at ___.", "9:45 a.m.", ["9:45 a.m.", "9:30 a.m.", "10:30 a.m."]],
        ["The boys' tennis ball throw is on the ___ side.", "south", ["south", "north", "east"]],
        ["The cub-scout ___ will help you.", "volunteers", ["volunteers", "passengers", "drivers"]],
        ["The Rangpur Express will ___ in 15 minutes.", "depart", ["depart", "arrive", "sleep"]],
        ["Don't forget to take your ___.", "belongings", ["belongings", "platform", "station"]]
      ],
      truefalse: [
        ["The announcement is about the annual sports day.", true, ""],
        ["The girls' tennis ball throw is at the yellow flag.", true, "উত্তরের হলুদ পতাকায়।"],
        ["The red flag is on the west side.", false, "লাল পতাকা পূর্ব দিকে।"],
        ["The Rangpur Express is going to Chattogram.", false, "ট্রেনটি ঢাকা যাচ্ছে।"],
        ["In the metro, the doors will open on the left.", true, ""]
      ],
      choose: [
        ["‘Attention, please!’ is said ___.", "at the start of an announcement", ["at the start of an announcement", "at the end of a letter", "in a poem"], ""],
        ["Opposite of ‘depart’ is ___.", "arrive", ["arrive", "leave", "start"], ""],
        ["‘Mind the gap’ means ___.", "be careful of the space", ["be careful of the space", "close the door", "buy a ticket"], ""],
        ["The sun rises in the ___.", "east", ["east", "west", "north"], ""],
        ["Which one is NOT needed in a notice?", "your favourite food", ["your favourite food", "the last date", "what to submit"], ""],
        ["Who travels on a train?", "a passenger", ["a passenger", "a platform", "a flag"], ""]
      ],
      order: ["Please listen carefully.", "The race will start soon.", "Go to the green flag area.", "Take your belongings with you."],
      short: [
        ["When is the girls' 100-meter race?", "At half past nine (9:30 a.m.).", "সাড়ে নয়টায়।"],
        ["Where should the boys go for the 100-meter race?", "To the red flag area on the east side.", "পূর্ব দিকের লাল পতাকায়।"],
        ["Which platform is the Rangpur Express on?", "Platform Number 2.", "২ নম্বর প্ল্যাটফর্ম।"],
        ["Where is the metro train going?", "It is going to Uttara North.", "উত্তরা উত্তর।"]
      ],
      write: { prompt: "দেয়ালপত্রিকার জন্য লেখা চেয়ে একটা ছোট নোটিশ লেখো (৩ লাইন)।", model: ["NOTICE: Write for our wall magazine!", "Send a story, poem or joke within 100 words.", "Last date: 15 May. — Class Captain, Class Five"], help: "রাখো: কী পাঠাতে হবে, কত শব্দ, শেষ তারিখ।" }
    },
    tip: "স্টেশন, লঞ্চঘাট বা মার্কেটে কোনো ঘোষণা শুনলে শিশুকে জিজ্ঞেস করুন: কী বলল? কখন? কোথায়? ঘরে একজন ঘোষক সেজে ইংরেজিতে ছোট ঘোষণা দিন, অন্যজন শুনে উত্তর দিক।"
  };

  U[10] = {
    no: 10, title: "Poem: The Swing", bn: "কবিতা: দোলনা", pages: "৫২–৫৩", emoji: "🎠",
    goals: ["কবিতাটি ছন্দ মেনে জোরে আবৃত্তি করতে পারব", "কবিতার ভাব নিজের ভাষায় বলতে পারব", "মিলযুক্ত শব্দ (rhyming words) খুঁজে বের করতে পারব"],
    story: [
      "স্কটিশ কবি রবার্ট লুই স্টিভেনসনের এই কবিতায় একটা শিশু দোলনায় চড়ার আনন্দের কথা বলে। তার মতে, দোলনায় চড়ার চেয়ে মজার কাজ শিশুর জন্য আর হয় না।",
      "দোলনা যখন ওপরে ওঠে, তখন সে দেয়ালের ওপর দিয়ে দূরের নদী, গাছপালা আর গবাদিপশুসহ পুরো গ্রামাঞ্চল দেখতে পায়।",
      "নিচে তাকালে সবুজ বাগান আর বাদামি ছাদ চোখে পড়ে। আর সে বারবার বাতাসে উড়ে ওপরে উঠে আবার নিচে নামে, যেন পাখির মতো উড়ছে।"
    ],
    sentences: [
      ["Do you like to go up in a swing?", "তুমি কি দোলনায় চড়ে ওপরে উঠতে পছন্দ করো?", "প্রশ্ন, শেষে স্বর ওঠে ↗।"],
      ["I can see the river from up here.", "এখান থেকে আমি নদী দেখতে পাচ্ছি।", "up here = এখানে ওপরে।"],
      ["The garden looks green.", "বাগানটা সবুজ দেখাচ্ছে।", "looks + রং/অবস্থা।"],
      ["I feel like a flying bird.", "আমার মনে হয় আমি উড়ন্ত পাখি।", "feel like = মনে হওয়া।"]
    ],
    phrasesTitle: "দোলনা থেকে কী দেখি",
    phrases: [["up in the air", "বাতাসে ওপরে"], ["over the wall", "দেয়ালের ওপারে"], ["the countryside", "গ্রামাঞ্চল"], ["the roof so brown", "বাদামি ছাদ"]],
    vocab: V([
      ["swing", "SWING", "noun", "দোলনা", "There is a swing in our school park.", "আমাদের স্কুলের পার্কে একটা দোলনা আছে।", "", "", "🎠"],
      ["pleasant", "PLEAS-ant", "adjective", "আনন্দদায়ক, মনোরম", "It was a pleasant evening.", "সন্ধ্যাটা মনোরম ছিল।", "nice, lovely", "unpleasant", "😊"],
      ["wide", "WIDE", "adjective/adverb", "চওড়া, অনেক দূর পর্যন্ত", "The Padma is a wide river.", "পদ্মা একটি চওড়া নদী।", "broad", "narrow", "↔️"],
      ["cattle", "CAT-tle", "noun", "গবাদিপশু", "The farmer takes his cattle to the field.", "কৃষক তার গবাদিপশু মাঠে নিয়ে যান।", "cows", "", "🐄"],
      ["countryside", "COUN-try-side", "noun", "গ্রামাঞ্চল", "I love the green countryside.", "আমি সবুজ গ্রামাঞ্চল ভালোবাসি।", "village area", "city", "🌾"],
      ["roof", "ROOF", "noun", "ছাদ", "Rain fell on the tin roof.", "টিনের ছাদে বৃষ্টি পড়ল।", "", "floor", "🏠"],
      ["flying", "FLY-ing", "verb/adjective", "উড়ন্ত, উড়ছে", "A kite is flying in the sky.", "আকাশে একটা ঘুড়ি উড়ছে।", "soaring", "", "🪁"]
    ]),
    rulesIntro: "কবিতায় লাইনের শেষের শব্দগুলোর আওয়াজ মিলে যায়। একেই Rhyme বলে।",
    rules: [
      { title: "মিলযুক্ত শব্দ (Rhyming Words)", body: "যে শব্দগুলোর শেষের আওয়াজ একই রকম, সেগুলো মিলযুক্ত শব্দ। কবিতা পড়ার সময় এগুলোতে একটু জোর দাও।", examples: [["blue — do", "শেষের আওয়াজ ‘উ’"], ["wall — all", "‘অল’"], ["wide — countryside", "‘আইড’"], ["brown — down", "‘আউন’"]] },
      { title: "আবৃত্তির টিপস", body: "প্রতি লাইনের শেষে একটু থামো, দোলনার মতো ওঠানামার ছন্দে পড়ো, আর মুখে আনন্দের ভাব রাখো।", examples: [["Up in the air!", "উচ্ছ্বাস নিয়ে"]] }
    ],
    practice: {
      blanks: [
        ["The child loves to go up in a ___.", "swing", ["swing", "boat", "bus"]],
        ["From the swing, the child sees rivers and ___.", "trees", ["trees", "cars", "shops"]],
        ["The garden is ___.", "green", ["green", "red", "black"]],
        ["The roof is ___.", "brown", ["brown", "blue", "white"]],
        ["The poem was written by Robert Louis ___.", "Stevenson", ["Stevenson", "Brown", "Tagore"]]
      ],
      truefalse: [
        ["The child does not like swinging.", false, "শিশুটি দোলনায় চড়া খুব ভালোবাসে।"],
        ["The child can see far from the swing.", true, "অনেক দূর পর্যন্ত দেখে।"],
        ["The child sees cattle in the countryside.", true, ""],
        ["The poem is about a sad day.", false, "এটা আনন্দের কবিতা।"]
      ],
      choose: [
        ["Which word rhymes with ‘wall’?", "all", ["all", "wide", "tree"], ""],
        ["Which word rhymes with ‘brown’?", "down", ["down", "green", "sky"], ""],
        ["Which word rhymes with ‘blue’?", "do", ["do", "air", "see"], ""],
        ["Which word rhymes with ‘wide’?", "countryside", ["countryside", "garden", "river"], ""],
        ["How does the child feel?", "happy", ["happy", "angry", "afraid"], ""]
      ],
      short: [
        ["What is the poem about?", "It is about the joy of riding a swing.", "দোলনায় চড়ার আনন্দ।"],
        ["What does the child see when the swing goes up?", "Rivers, trees, cattle and the countryside.", "নদী, গাছ, গরু আর গ্রাম।"],
        ["How does the child feel?", "The child feels very happy.", "খুব আনন্দিত।"],
        ["Do you have a swing? What do you see from it?", "Yes, I see … (নিজের উত্তর)", "নিজের অভিজ্ঞতা লেখো।"]
      ],
      write: { prompt: "দোলনায় চড়লে তুমি কী দেখো আর কেমন লাগে, ৩টি বাক্যে লেখো।", model: ["I love to ride the swing in our park.", "When I go up, I can see the pond and the mosque.", "I feel like a bird in the sky."], help: "শুরু করো: When I go up, I can see …" }
    },
    tip: "কবিতাটি বই থেকে শিশুর সাথে একসাথে জোরে পড়ুন, মিলযুক্ত শব্দে হাততালি দিন। পরে উঠানে বা পার্কে দোলনায় চড়ে সে কী দেখে, ইংরেজিতে বলুক।"
  };
})();

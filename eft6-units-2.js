// ৬ষ্ঠ শ্রেণি English for Today: লেসন ১১–২২। মূলভাব, উদাহরণ ও অনুশীলন প্রশ্নপাঠের নিজস্ব লেখা; মূল পাঠ বইয়ে পড়তে হবে।
(() => {
  const V = window.EFT5_V, U = window.EFT5_UNITS;

  U[11] = {
    no: 11, title: "Are You Listening?-1", bn: "মন দিয়ে শোনো—১", pages: "৩৭–৩৮", emoji: "👂",
    goals: ["ছোট ‘এ’ (/e/) আর লম্বা ‘এই’ (/eɪ/) স্বরধ্বনির পার্থক্য শুনে বুঝতে পারব", "শব্দের শেষে নীরব ‘e’ যোগ করলে কীভাবে উচ্চারণ ও অর্থ বদলায়, জানব", "সঠিক উচ্চারণে বাক্য জোরে পড়তে পারব"],
    story: [
      "এই লেসনটি শোনা আর উচ্চারণের অনুশীলন। জোড়ায় জোড়ায় শব্দ দেওয়া আছে, যেগুলো প্রায় একই রকম দেখতে, কিন্তু মাঝের স্বরধ্বনি আলাদা।",
      "যেমন pen (কলম) আর pain (ব্যথা), wet (ভেজা) আর wait (অপেক্ষা), test (পরীক্ষা) আর taste (স্বাদ)। প্রথমটিতে ছোট ‘এ’, দ্বিতীয়টিতে টানা ‘এই’।",
      "শেষ অংশে মজার কৌশল: কিছু শব্দের শেষে নীরব e বসালে স্বর লম্বা হয়ে নতুন শব্দ হয়—can থেকে cane, mad থেকে made, hat থেকে hate।"
    ],
    sentences: [
      ["I met my friend at the book store.", "বইয়ের দোকানে বন্ধুর সাথে দেখা হলো।", "met: ছোট ‘এ’।"],
      ["They were waiting at the station.", "তারা স্টেশনে অপেক্ষা করছিল।", "waiting: ‘এই’।"],
      ["I remember her face but not her name.", "তার চেহারা মনে আছে, নামটা নয়।", "face, name: ‘এই’।"],
      ["Please buy me a pen and some paper.", "আমাকে একটা কলম আর কিছু কাগজ কিনে দাও।", "pen ↔ paper।"]
    ],
    phrasesTitle: "শব্দজোড়া: ছোট ‘এ’ ↔ লম্বা ‘এই’",
    phrases: [["pen ↔ pain", "কলম ↔ ব্যথা"], ["wet ↔ wait", "ভেজা ↔ অপেক্ষা"], ["test ↔ taste", "পরীক্ষা ↔ স্বাদ"], ["shed ↔ shade", "চালাঘর ↔ ছায়া"], ["pepper ↔ paper", "মরিচ ↔ কাগজ"], ["men ↔ mane", "পুরুষেরা ↔ কেশর"]],
    vocab: V([
      ["shade", "SHADE", "noun", "ছায়া", "Let's sit in the shade.", "চলো ছায়ায় বসি।", "shadow", "sunlight", "🌳"],
      ["shed", "SHED", "noun", "চালাঘর, ছাউনি", "The tools are in the shed.", "যন্ত্রগুলো চালাঘরে আছে।", "hut", "", "🛖"],
      ["taste", "TASTE", "noun/verb", "স্বাদ; স্বাদ নেওয়া", "This mango has a sweet taste.", "এই আমটার স্বাদ মিষ্টি।", "flavour", "", "👅"],
      ["wait", "WAIT", "verb", "অপেক্ষা করা", "Please wait for me.", "আমার জন্য অপেক্ষা করো।", "stay", "leave", "⏳"],
      ["mane", "MANE", "noun", "কেশর", "The lion has a thick mane.", "সিংহের ঘন কেশর আছে।", "", "", "🦁"],
      ["cane", "CANE", "noun", "লাঠি, বেত", "Grandfather walks with a cane.", "দাদা লাঠি নিয়ে হাঁটেন।", "stick", "", "🦯"],
      ["vowel", "VOW-el", "noun", "স্বরবর্ণ/স্বরধ্বনি", "A, E, I, O, U are vowels.", "A, E, I, O, U স্বরবর্ণ।", "", "consonant", "🔤"]
    ]),
    rulesIntro: "ইংরেজিতে বানান আর উচ্চারণ সবসময় মেলে না, তাই কান দিয়ে শোনা খুব জরুরি।",
    rules: [
      { title: "ছোট ‘এ’ আর লম্বা ‘এই’", body: "e বা ea দিয়ে লেখা অনেক শব্দে ছোট ‘এ’ (pen, bed)। ai, a_e দিয়ে লেখা শব্দে সাধারণত ‘এই’ (pain, name)।", examples: [["pen", "পেন"], ["pain", "পেইন"], ["bed", "বেড"], ["made", "মেইড"]] },
      { title: "নীরব e-এর জাদু", body: "ছোট শব্দের শেষে e যোগ করলে আগের স্বর নিজের নাম ধরে উচ্চারিত হয়, e নিজে শোনা যায় না।", examples: [["can → cane", "ক্যান → কেইন"], ["mad → made", "ম্যাড → মেইড"], ["hat → hate", "হ্যাট → হেইট"], ["at → ate", "অ্যাট → এইট"]] }
    ],
    practice: {
      blanks: [
        ["Can you buy me a new ___? (can + e)", "cane", ["cane", "can", "cone"]],
        ["I ___ to ask you, but buy me a hat too. (hat + e)", "hate", ["hate", "hat", "heat"]],
        ["I lost it where I ___ lunch yesterday. (at + e)", "ate", ["ate", "at", "eat"]],
        ["He ___ me go back for my things. (mad + e)", "made", ["made", "mad", "mud"]],
        ["Write it on a piece of ___.", "paper", ["paper", "pepper", "pain"]],
        ["They were ___ for their friends.", "waiting", ["waiting", "wetting", "writing"]]
      ],
      truefalse: [
        ["‘pen’ and ‘pain’ have the same vowel sound.", false, "pen-এ ছোট ‘এ’, pain-এ ‘এই’।"],
        ["Adding a silent ‘e’ to ‘can’ makes ‘cane’.", true, ""],
        ["‘wet’ means to wait for someone.", false, "wet = ভেজা।"],
        ["In ‘made’, the final e is not pronounced.", true, ""]
      ],
      choose: [
        ["Which word has the ‘এই’ sound?", "taste", ["taste", "test", "bed"], ""],
        ["Which word has the short ‘এ’ sound?", "pepper", ["pepper", "paper", "name"], ""],
        ["mad + e = ___", "made", ["made", "mead", "mode"], ""],
        ["‘Shade’ means ___.", "a cool dark place out of the sun", ["a cool dark place out of the sun", "a small hut", "a pen"], ""],
        ["Which pair sounds different?", "men — mane", ["men — mane", "pen — pen", "bed — bed"], ""],
        ["‘I feel ___ in my tooth.’", "pain", ["pain", "pen", "pin"], ""]
      ],
      order: ["I met my friend at the book store.", "They were waiting for the bus.", "I remember her face.", "Please give me some paper."],
      short: [
        ["What is the difference between ‘pen’ and ‘pain’?", "‘pen’ has a short ‘e’ sound; ‘pain’ has the ‘ei’ sound.", "স্বরধ্বনির পার্থক্য।"],
        ["Make a new word from ‘hat’ by adding e.", "hate", "হেইট।"],
        ["Write two words with the ‘ei’ sound.", "name, face (অন্যগুলোও হতে পারে)", ""],
        ["Why is listening important in English?", "Because spelling and sound are often different.", "বানান-উচ্চারণ মেলে না।"]
      ],
      write: { prompt: "নীরব e দিয়ে তৈরি ৩টি শব্দ দিয়ে ৩টি বাক্য লেখো।", model: ["Grandfather walks with a cane.", "We ate rice and fish.", "My sister made a cake."], help: "cane, ate, made, hate, rate, late …" }
    },
    tip: "জোড়া শব্দগুলো (pen–pain, wet–wait) কাগজে লিখে আপনি একটা বলুন, শিশু আঙুল দিয়ে দেখাক কোনটা বললেন। তারপর ভূমিকা বদলান।"
  };

  U[12] = {
    no: 12, title: "An Unseen Beauty of Bangladesh", bn: "বাংলাদেশের এক অদেখা সৌন্দর্য", pages: "৩৯–৪১", emoji: "🏞️",
    goals: ["একটি পর্যটনকেন্দ্রের বর্ণনা পড়ে তথ্য খুঁজে বের করতে পারব", "Is there/Are there দিয়ে প্রশ্ন-উত্তর করতে পারব", "নিজের চেনা কোনো দর্শনীয় স্থান নিয়ে লিখতে পারব"],
    story: [
      "বাংলাদেশে অনেক সুন্দর জায়গা আছে যেগুলো এখনো খুব বেশি মানুষ চেনে না। তেমনই একটি নেত্রকোনা জেলার সুসং দুর্গাপুর, যার একটি অংশ বিরিশিরি; ঢাকা থেকে প্রায় ১৭০ কিলোমিটার উত্তরে।",
      "স্বচ্ছ সোমেশ্বরী নদীর তীরে, গারো পাহাড়ের কাছে জায়গাটি; সেখান থেকে ভারতের মেঘালয়ের পাহাড়ও দেখা যায়। ঋতু বদলের সাথে নদীর পানির রংও বদলায়।",
      "এখানে হাজং, গারো (আচিক/মান্দি)সহ নানা আদিবাসী জনগোষ্ঠীর বাস; দুর্গাপুরের কালচারাল একাডেমি তাদের সংস্কৃতি তুলে ধরে। প্রধান আকর্ষণ সাদা মাটির (চীনামাটির) পাহাড় আর নদীর ধারের মনোরম দৃশ্য; আরও আছে মন্দির আর জমিদারবাড়ি।",
      "ঢাকার মহাখালী থেকে সরাসরি বাসে ৫–৬ ঘণ্টায় যাওয়া যায়, সেখানে রিকশা বা মোটরসাইকেলে ঘোরা যায়।"
    ],
    sentences: [
      ["Have you ever visited a tourist spot?", "তুমি কি কখনো কোনো পর্যটনকেন্দ্রে গেছ?", "Have you ever + V3।"],
      ["Are there any hills in Birishiri?", "বিরিশিরিতে কি কোনো পাহাড় আছে?", "Are there … দিয়ে প্রশ্ন।"],
      ["Yes, there are. There are two rivers.", "হ্যাঁ, আছে। দুটি নদী আছে।", ""],
      ["The river changes its colour with the seasons.", "ঋতুর সাথে নদীর রং বদলায়।", ""],
      ["It takes five to six hours by bus.", "বাসে পাঁচ-ছয় ঘণ্টা লাগে।", "It takes … = সময় লাগে।"]
    ],
    phrasesTitle: "ভ্রমণে কী করি",
    phrases: [["sight-seeing", "দর্শনীয় স্থান ঘুরে দেখা"], ["taking photos", "ছবি তোলা"], ["having a picnic", "পিকনিক করা"], ["collecting souvenirs", "স্মারক সংগ্রহ"], ["shopping", "কেনাকাটা"]],
    vocab: V([
      ["tourist spot", "TOUR-ist spot", "noun", "পর্যটনকেন্দ্র", "Kuakata is a famous tourist spot.", "কুয়াকাটা একটি বিখ্যাত পর্যটনকেন্দ্র।", "attraction", "", "📍"],
      ["remote", "re-MOTE", "adjective", "দূরবর্তী, প্রত্যন্ত", "They live in a remote village.", "তারা এক প্রত্যন্ত গ্রামে থাকে।", "far-off", "nearby", "🏔️"],
      ["landscape", "LAND-scape", "noun", "ভূদৃশ্য, প্রাকৃতিক দৃশ্য", "The landscape of Sylhet is green.", "সিলেটের প্রাকৃতিক দৃশ্য সবুজ।", "scenery", "", "🌄"],
      ["crystal clear", "CRYS-tal CLEAR", "adjective", "স্ফটিকের মতো স্বচ্ছ", "The water is crystal clear.", "পানিটা স্ফটিকের মতো স্বচ্ছ।", "transparent", "muddy", "💧"],
      ["indigenous", "in-DIG-e-nous", "adjective", "আদিবাসী, স্থানীয় আদি", "Many indigenous people live in the hills.", "পাহাড়ে অনেক আদিবাসী মানুষ থাকেন।", "native", "", "🪶"],
      ["ceramic", "ce-RAM-ic", "adjective", "চীনামাটির", "The cups are made of ceramic clay.", "কাপগুলো চীনামাটি দিয়ে তৈরি।", "", "", "🏺"],
      ["souvenir", "sou-ve-NIR", "noun", "স্মারক, স্মৃতিচিহ্ন", "I bought a souvenir from Bandarban.", "বান্দরবান থেকে একটা স্মারক কিনলাম।", "keepsake", "", "🎁"],
      ["destination", "des-ti-NA-tion", "noun", "গন্তব্য", "Our destination is Rangamati.", "আমাদের গন্তব্য রাঙামাটি।", "goal", "starting point", "🎯"],
      ["border", "BOR-der", "noun", "সীমান্ত", "Teknaf is near the border.", "টেকনাফ সীমান্তের কাছে।", "boundary", "", "🚩"]
    ]),
    rulesIntro: "কোনো জায়গায় কী আছে জানতে Is there/Are there, আর উত্তরে There is/There are।",
    rules: [
      { title: "Is there / Are there", body: "একটির জন্য Is there, একাধিকের জন্য Are there। উত্তর: Yes, there is/are. No, there isn't/aren't.", examples: [["Is there a hill? — Yes, there is.", "একটি"], ["Are there any temples? — Yes, there are.", "একাধিক"]] },
      { title: "It takes … (সময় লাগা)", body: "কোনো কাজে কত সময় লাগে বলতে It takes + সময়।", examples: [["It takes six hours to get there.", "যেতে ছয় ঘণ্টা লাগে।"], ["It takes ten minutes to walk.", "হাঁটতে দশ মিনিট।"]] }
    ],
    practice: {
      blanks: [
        ["Shusong Durgapur is in ___ district.", "Netrokona", ["Netrokona", "Sylhet", "Mymensingh"]],
        ["It is about ___ km north of Dhaka.", "170", ["170", "70", "700"]],
        ["It is on the bank of the ___ river.", "Someshwari", ["Someshwari", "Padma", "Meghna"]],
        ["You can see the hills of ___ from there.", "Meghalaya", ["Meghalaya", "Assam", "Nepal"]],
        ["The main attraction is the ___ hill.", "ceramic", ["ceramic", "tea", "green"]],
        ["Direct buses go from ___ bus stand.", "Mohakhali", ["Mohakhali", "Gabtoli", "Sayedabad"]]
      ],
      truefalse: [
        ["Birishiri is a very well-known, crowded spot.", false, "এটি শান্ত, কম পরিচিত জায়গা।"],
        ["Indigenous groups like Garo and Hajong live there.", true, ""],
        ["The river water always has the same colour.", false, "ঋতুভেদে রং বদলায়।"],
        ["It takes about 5–6 hours by bus from Dhaka.", true, ""]
      ],
      choose: [
        ["___ there any rivers in Birishiri?", "Are", ["Are", "Is", "Do"], "rivers বহুবচন।"],
        ["___ there a cultural academy?", "Is", ["Is", "Are", "Does"], ""],
        ["Are there any temples? — Yes, there ___.", "are", ["are", "is", "do"], ""],
        ["It ___ six hours to get there.", "takes", ["takes", "take", "took ago"], ""],
        ["‘Remote’ means ___.", "far away from towns", ["far away from towns", "very busy", "very old"], ""],
        ["A thing you buy to remember a trip is a ___.", "souvenir", ["souvenir", "landscape", "border"], ""]
      ],
      order: ["Are there any hills in Birishiri?", "Yes, there are two rivers.", "It takes six hours by bus.", "The landscape is very beautiful."],
      short: [
        ["Where is Shusong Durgapur located?", "In Netrokona district, about 170 km north of Dhaka.", "নেত্রকোনায়, ঢাকা থেকে ১৭০ কিমি উত্তরে।"],
        ["What does the cultural academy do?", "It shows and preserves the culture of indigenous people.", "আদিবাসী সংস্কৃতি তুলে ধরে।"],
        ["How can you get there from Dhaka?", "By direct bus from Mohakhali bus stand.", "মহাখালী থেকে বাসে।"],
        ["Why is it called ‘an unseen beauty’?", "Because it is beautiful but not well known.", "সুন্দর কিন্তু কম পরিচিত।"]
      ],
      write: { prompt: "তোমার চেনা একটা দর্শনীয় স্থান নিয়ে ৪টি বাক্য লেখো।", model: ["Ratargul is a swamp forest in Sylhet.", "There are many trees in the water.", "People go around it by small boats.", "It looks green and peaceful."], help: "… is in … / There are … / People can …" }
    },
    tip: "পরিবারে কোথায় বেড়াতে গিয়েছিলেন তার ছবি দেখিয়ে শিশুকে ইংরেজিতে বলতে দিন: There is a … There are …"
  };

  U[13] = {
    no: 13, title: "Our Pride", bn: "আমাদের গর্ব", pages: "৪২–৪৫", emoji: "🇧🇩",
    goals: ["বিজয় দিবসের তাৎপর্য ইংরেজিতে বলতে পারব", "জাতীয় দিবস উদযাপনের অভিজ্ঞতা নিয়ে সাক্ষাৎকার নিতে ও লিখতে পারব", "homage, martyr, patriotic-এর মতো শব্দ ব্যবহার করতে পারব"],
    story: [
      "১৬ ডিসেম্বর বাংলাদেশের মানুষের জন্য গৌরবের দিন। ১৯৭১ সালে নয় মাসের রক্তক্ষয়ী যুদ্ধের পর এই দিনে দেশ বিজয় অর্জন করে। দিনটি জাতীয় গর্বের, আবার শহিদদের স্মরণেরও।",
      "ভোরে তোপধ্বনি দিয়ে দিন শুরু হয়, সরকারি-বেসরকারি ভবনে জাতীয় পতাকা ওড়ানো হয়। জাতীয় প্যারেড ময়দানে বড় কুচকাওয়াজ হয়, নানা সাংস্কৃতিক ও শিক্ষামূলক অনুষ্ঠান আয়োজিত হয়।",
      "সাভারের জাতীয় স্মৃতিসৌধে সব শ্রেণি-পেশার মানুষ ফুল দিয়ে শ্রদ্ধা জানান, দেশাত্মবোধক গান গান, বীরদের আত্মত্যাগ স্মরণ করেন।",
      "কথোপকথনে শান্তা জানায়, সে পরিবারের সাথে স্মৃতিসৌধে গিয়েছিল, লম্বা লাইনে দাঁড়িয়ে ফুল দিয়েছে, গণকবর দেখে আবেগাপ্লুত হয়েছে আর কয়েকজন মুক্তিযোদ্ধার সাথে দেখা করে ফুল দিয়েছে।"
    ],
    people: [["👧", "Shanta", "শান্তা", "স্মৃতিসৌধে গিয়েছিল"], ["👩‍🏫", "Teacher", "শিক্ষক", "প্রশ্ন করেন"]],
    sentences: [
      ["December 16 is our Victory Day.", "১৬ ডিসেম্বর আমাদের বিজয় দিবস।", ""],
      ["We pay homage to our martyrs.", "আমরা শহিদদের প্রতি শ্রদ্ধা জানাই।", "pay homage = শ্রদ্ধা জানানো।"],
      ["People place wreaths at the National Memorial.", "মানুষ জাতীয় স্মৃতিসৌধে পুষ্পস্তবক অর্পণ করে।", ""],
      ["We should never forget their sacrifice.", "তাঁদের আত্মত্যাগ আমাদের কখনো ভোলা উচিত নয়।", ""],
      ["Freedom fighters are our pride.", "মুক্তিযোদ্ধারা আমাদের গর্ব।", ""]
    ],
    phrasesTitle: "জাতীয় দিবস",
    phrases: [["21 February — International Mother Language Day", "আন্তর্জাতিক মাতৃভাষা দিবস"], ["26 March — Independence Day", "স্বাধীনতা দিবস"], ["16 December — Victory Day", "বিজয় দিবস"], ["the National Memorial, Savar", "জাতীয় স্মৃতিসৌধ, সাভার"], ["the Central Shaheed Minar", "কেন্দ্রীয় শহিদ মিনার"]],
    vocab: V([
      ["remarkable", "re-MARK-a-ble", "adjective", "স্মরণীয়, উল্লেখযোগ্য", "It was a remarkable victory.", "এটি ছিল এক স্মরণীয় বিজয়।", "notable", "ordinary", "⭐"],
      ["independence", "in-de-PEN-dence", "noun", "স্বাধীনতা", "We got independence in 1971.", "আমরা ১৯৭১ সালে স্বাধীনতা পেয়েছি।", "freedom", "dependence", "🕊️"],
      ["martyr", "MAR-tyr", "noun", "শহিদ", "We remember the martyrs of 1952.", "আমরা ১৯৫২ সালের শহিদদের স্মরণ করি।", "", "", "🌹"],
      ["homage", "HOM-age", "noun", "শ্রদ্ধা", "People paid homage at the Shaheed Minar.", "মানুষ শহিদ মিনারে শ্রদ্ধা জানাল।", "respect, tribute", "", "💐"],
      ["patriotic", "pa-tri-OT-ic", "adjective", "দেশপ্রেমমূলক", "We sang patriotic songs.", "আমরা দেশাত্মবোধক গান গাইলাম।", "", "", "🎶"],
      ["sacrifice", "SAC-ri-fice", "noun", "আত্মত্যাগ", "Their sacrifice gave us freedom.", "তাঁদের আত্মত্যাগ আমাদের স্বাধীনতা দিয়েছে।", "", "", "❤️"],
      ["monument", "MON-u-ment", "noun", "স্মৃতিস্তম্ভ", "The monument stands in Savar.", "স্মৃতিস্তম্ভটি সাভারে।", "memorial", "", "🗼"],
      ["wreath", "WREATH", "noun", "পুষ্পস্তবক", "They placed a wreath of flowers.", "তারা পুষ্পস্তবক অর্পণ করল।", "garland", "", "💮"],
      ["commemorate", "com-MEM-o-rate", "verb", "স্মরণ করা", "We commemorate the Language Martyrs.", "আমরা ভাষাশহিদদের স্মরণ করি।", "remember", "forget", "🕯️"]
    ]),
    rulesIntro: "অতীতের অভিজ্ঞতা বলতে Simple Past আর সাক্ষাৎকারে Wh- প্রশ্ন কাজে লাগে।",
    rules: [
      { title: "অভিজ্ঞতা বলা (Simple Past)", body: "went, saw, gave, felt—অতীত রূপ দিয়ে ঘটনা বলো।", examples: [["I went to the memorial last year.", "গেলাম"], ["I saw many freedom fighters.", "দেখলাম"], ["I felt very proud.", "অনুভব করলাম"]] },
      { title: "সাক্ষাৎকারের প্রশ্ন", body: "Where did you go? Who went with you? What did you do? Why was it special?", examples: [["Where did you go on Victory Day?", "কোথায়"], ["Why was it special to you?", "কেন"]] }
    ],
    practice: {
      blanks: [
        ["Bangladesh got independence after a ___-month-long war.", "nine", ["nine", "six", "twelve"]],
        ["The day begins with a ___ salute.", "gun", ["gun", "flag", "song"]],
        ["The National Martyrs' Memorial is in ___.", "Savar", ["Savar", "Gazipur", "Narayanganj"]],
        ["People ___ homage to the martyrs.", "pay", ["pay", "buy", "take"]],
        ["Shanta placed ___ of flowers.", "wreaths", ["wreaths", "baskets", "bags"]],
        ["Shanta shook hands with some ___ fighters.", "freedom", ["freedom", "football", "fire"]]
      ],
      truefalse: [
        ["Victory Day is on 26 March.", false, "বিজয় দিবস ১৬ ডিসেম্বর।"],
        ["People of all walks of life visit the memorial.", true, ""],
        ["Shanta went to the memorial alone.", false, "পরিবারের সাথে গিয়েছিল।"],
        ["Freedom fighters are a source of inspiration.", true, ""]
      ],
      choose: [
        ["‘Martyr’ means ___.", "a person who dies for the country", ["a person who dies for the country", "a teacher", "a monument"], ""],
        ["‘Patriotic’ songs are about ___.", "love for the country", ["love for the country", "food", "sports"], ""],
        ["Where ___ you go on Victory Day?", "did", ["did", "do", "are"], ""],
        ["Yesterday we ___ to the Shaheed Minar.", "went", ["went", "go", "gone"], ""],
        ["International Mother Language Day is on ___.", "21 February", ["21 February", "16 December", "26 March"], ""],
        ["‘Jatiya Smriti Saudha’ in English is ___.", "National Memorial", ["National Memorial", "National Museum", "Parliament House"], ""]
      ],
      order: ["December 16 is our Victory Day.", "We pay homage to the martyrs.", "I felt very proud that day.", "We should never forget their sacrifice."],
      short: [
        ["What is the significance of Victory Day?", "On this day in 1971 Bangladesh won independence.", "১৯৭১ সালে এই দিনে বিজয়।"],
        ["Why do we pay homage to the martyrs?", "Because they gave their lives for our freedom.", "স্বাধীনতার জন্য জীবন দিয়েছেন।"],
        ["What is the monument at Savar called?", "The National Martyrs' Memorial.", "জাতীয় স্মৃতিসৌধ।"],
        ["How do people celebrate the day?", "With flag hoisting, parades, flowers and patriotic songs.", "পতাকা, কুচকাওয়াজ, ফুল, গান।"]
      ],
      write: { prompt: "তুমি কীভাবে একটা জাতীয় দিবস উদযাপন করেছিলে, ৪টি বাক্যে লেখো।", model: ["Last year I celebrated Victory Day at school.", "We hoisted the national flag in the morning.", "Then we sang patriotic songs.", "I felt proud to be a Bangladeshi."], help: "Last year I … / We … / I felt …" }
    },
    tip: "পরিবারের বড় কারও কাছ থেকে মুক্তিযুদ্ধের একটা গল্প শুনে শিশু ইংরেজিতে ৩টি বাক্যে লিখুক। জাতীয় দিবসে স্মৃতিসৌধ বা শহিদ মিনারে নিয়ে যেতে পারেন।"
  };

  U[14] = {
    no: 14, title: "The Lion's Mane", bn: "সিংহের কেশর", pages: "৪৬–৪৮", emoji: "🦁",
    goals: ["গল্প পড়ে চরিত্রদের পরামর্শ আর গল্পের শিক্ষা বুঝতে পারব", "প্রাণীদের আলাদা বৈশিষ্ট্য ইংরেজিতে বলতে পারব", "নতুন শব্দের অর্থ মেলাতে পারব"],
    story: [
      "জ্যানেট অ্যালিসন ব্রাউনের গল্প অবলম্বনে। নদীর ধারে বসে পানিতে নিজের ছায়া দেখে সিংহের মনে হলো, তার কেশর পুরোনো আর এলোমেলো; বনের রাজার জন্য নতুন চুলের ছাঁট দরকার!",
      "সে থাবা ভিজিয়ে কেশর মসৃণ করার চেষ্টা করে। জেব্রা, জিরাফ, শকুন, হায়েনা—সবাই যার যার মতো অদ্ভুত পরামর্শ দেয়: কেউ ফুলিয়ে তুলতে, কেউ রং করতে, কেউ ফিতা বাঁধতে বলে।",
      "শেষে সিংহ সাপের মত জানতে চায়। সাপ বলে, রাজা যদি জ্ঞানী হন, তবে তাঁর চুল কেমন তা নিয়ে কেউ মাথা ঘামায় না।",
      "সিংহ নিজের অহংকার বুঝতে পারে, মাথা ঝাঁকিয়ে কেশর আগের মতো করে নেয় আর প্রতিজ্ঞা করে—এখন থেকে চেহারা নয়, জ্ঞানী রাজা হওয়াতেই মন দেবে।"
    ],
    people: [["🦁", "Lion", "সিংহ", "চেহারা নিয়ে চিন্তিত রাজা"], ["🐍", "Snake", "সাপ", "জ্ঞানী পরামর্শদাতা"]],
    sentences: [
      ["The lion looked at his reflection.", "সিংহ পানিতে নিজের প্রতিবিম্ব দেখল।", "reflection = প্রতিবিম্ব।"],
      ["I need a new hairstyle!", "আমার নতুন চুলের ছাঁট দরকার!", ""],
      ["What do you think I should do?", "তোমার কী মনে হয়, আমার কী করা উচিত?", "পরামর্শ চাওয়া।"],
      ["A wise king does not worry about his looks.", "জ্ঞানী রাজা চেহারা নিয়ে চিন্তা করেন না।", "গল্পের শিক্ষা।"],
      ["From now on, I will be a wise king.", "এখন থেকে আমি জ্ঞানী রাজা হব।", "from now on = এখন থেকে।"]
    ],
    phrasesTitle: "প্রাণীর বিশেষ চিহ্ন",
    phrases: [["lion — mane", "সিংহ — কেশর"], ["zebra — stripes", "জেব্রা — ডোরা"], ["giraffe — long neck", "জিরাফ — লম্বা গলা"], ["elephant — trunk", "হাতি — শুঁড়"], ["peacock — colourful feathers", "ময়ূর — রঙিন পালক"], ["deer — antlers", "হরিণ — শিং"]],
    vocab: V([
      ["mane", "MANE", "noun", "কেশর", "The horse has a long mane.", "ঘোড়ার লম্বা কেশর আছে।", "", "", "🦁"],
      ["reflection", "re-FLEC-tion", "noun", "প্রতিবিম্ব", "I saw my reflection in the mirror.", "আয়নায় নিজের প্রতিবিম্ব দেখলাম।", "image", "", "🪞"],
      ["roar", "ROAR", "verb", "গর্জন করা", "The tiger roared loudly.", "বাঘটা জোরে গর্জন করল।", "growl", "whisper", "🗯️"],
      ["unruly", "un-RU-ly", "adjective", "এলোমেলো, অবাধ্য", "His unruly hair needs combing.", "তার এলোমেলো চুল আঁচড়ানো দরকার।", "messy", "neat", "🌀"],
      ["desperately", "DES-per-ate-ly", "adverb", "মরিয়া হয়ে", "He desperately looked for his keys.", "সে মরিয়া হয়ে চাবি খুঁজল।", "anxiously", "calmly", "😩"],
      ["suggestion", "sug-GES-tion", "noun", "পরামর্শ", "Thanks for your suggestion.", "তোমার পরামর্শের জন্য ধন্যবাদ।", "advice", "", "💡"],
      ["wise", "WISE", "adjective", "জ্ঞানী, বুদ্ধিমান", "My grandmother is very wise.", "আমার দাদি খুব জ্ঞানী।", "clever", "foolish", "🦉"],
      ["vain", "VAIN", "adjective", "নিজের চেহারা নিয়ে অহংকারী", "Don't be vain about your looks.", "চেহারা নিয়ে অহংকার কোরো না।", "proud", "modest", "🪞"],
      ["bother", "BOTH-er", "verb", "মাথা ঘামানো, বিরক্ত করা", "Don't bother about small things.", "ছোট বিষয় নিয়ে মাথা ঘামিয়ো না।", "worry", "", "😒"]
    ]),
    rulesIntro: "গল্প বলতে অতীত কাল আর সংলাপে উদ্ধৃতিচিহ্ন (\"…\") ব্যবহার হয়।",
    rules: [
      { title: "সংলাপ লেখা", body: "কারও মুখের কথা উদ্ধৃতিচিহ্নের ভেতরে লিখি, তারপর said/asked/roared দিয়ে কে বলল জানাই।", examples: [["\"I need a new look,\" the lion said.", "said"], ["\"What should I do?\" the lion asked.", "asked"]] },
      { title: "পরামর্শ দেওয়ার উপায়", body: "What about …? / Why don't you …? / You should … দিয়ে পরামর্শ দেওয়া যায়।", examples: [["What about a few ribbons?", "What about"], ["Why don't you colour it?", "Why don't you"]] }
    ],
    practice: {
      blanks: [
        ["The lion saw his ___ in the river.", "reflection", ["reflection", "friend", "food"]],
        ["He thought his mane was too ___.", "old", ["old", "short", "new"]],
        ["The ___ suggested a few ribbons.", "vulture", ["vulture", "zebra", "snake"]],
        ["The lion asked the ___ for advice at last.", "snake", ["snake", "hyena", "giraffe"]],
        ["A ___ king does not care about his hairstyle.", "wise", ["wise", "vain", "angry"]],
        ["He promised not to ___ about his looks.", "bother", ["bother", "smile", "roar"]]
      ],
      truefalse: [
        ["The lion was happy with his mane at first.", false, "সে কেশর নিয়ে অখুশি ছিল।"],
        ["All the animals gave the same advice.", false, "সবাই আলাদা আলাদা পরামর্শ দিল।"],
        ["The snake's advice was wise.", true, ""],
        ["In the end, the lion decided to be a wise king.", true, ""]
      ],
      choose: [
        ["‘Vain’ means ___.", "too proud of one's looks", ["too proud of one's looks", "very kind", "very strong"], ""],
        ["‘Unruly’ hair is ___.", "messy", ["messy", "neat", "short"], ""],
        ["A zebra is known for its ___.", "stripes", ["stripes", "mane", "trunk"], ""],
        ["\"What about a few ribbons?\" is a ___.", "suggestion", ["suggestion", "question about time", "greeting"], ""],
        ["The lesson of the story is: ___", "Wisdom matters more than looks.", ["Wisdom matters more than looks.", "Always change your hair.", "Never ask for advice."], ""],
        ["‘Roar’ is the sound of a ___.", "lion", ["lion", "snake", "cat only"], ""]
      ],
      order: ["The lion looked at his reflection.", "What do you think I should do?", "A wise king does not care about looks.", "From now on I will be wise."],
      short: [
        ["Why did the lion want to change his hairstyle?", "He thought his mane was old and messy.", "কেশর পুরোনো আর এলোমেলো মনে হলো।"],
        ["What did the snake say?", "Nobody cares about a wise king's hairstyle.", "জ্ঞানী রাজার চুল নিয়ে কেউ ভাবে না।"],
        ["Do you agree with the snake? Why?", "Yes, because good qualities are more important than looks.", "গুণ চেহারার চেয়ে বড়।"],
        ["What did the lion promise?", "To be a wise king and not bother about his looks.", "জ্ঞানী রাজা হবে।"]
      ],
      write: { prompt: "গল্পটির শিক্ষা নিয়ে তোমার মত ৩টি বাক্যে লেখো।", model: ["The lion worried too much about his looks.", "The snake taught him that wisdom is more important.", "We should try to be good and wise, not just good-looking."], help: "The lion … / The snake … / We should …" }
    },
    tip: "আয়নার সামনে মজা করে শিশুর সাথে আলোচনা করুন: মানুষের কোন গুণ চেহারার চেয়ে বেশি জরুরি? সে ইংরেজিতে ৩টি গুণের নাম বলুক (kind, honest, wise)।"
  };

  U[15] = {
    no: 15, title: "An Old People's Home", bn: "বৃদ্ধাশ্রম", pages: "৪৯–৫১", emoji: "👵",
    goals: ["গল্প পড়ে সত্য/মিথ্যা যাচাই করতে পারব", "অনানুষ্ঠানিক চিঠির গঠন বুঝতে পারব", "প্রবীণদের জন্য আমরা কী করতে পারি, ইংরেজিতে লিখতে পারব"],
    story: [
      "রাজশাহীর ষষ্ঠ শ্রেণির ছাত্রী মরিয়ম ফুপু সুরাইয়া বেগমকে খুব ভালোবাসে। ফুপু অবসরপ্রাপ্ত স্কুলশিক্ষক, বিধবা, একা থাকেন; মেয়েরা বিদেশে, মাঝে মাঝে ফোন করে বা বেড়াতে আসে।",
      "অবসরে বই পড়া, টিভি দেখা, আত্মীয়দের বাসায় যাওয়ায় সময় কাটালেও একসময় তিনি একঘেয়েমিতে ভোগেন। তখন ভাবেন, শহরের প্রবীণ মানুষদের জন্য কিছু করবেন—একটা বৃদ্ধাশ্রম গড়বেন, কারণ শহরে কোনো বৃদ্ধাশ্রম নেই।",
      "পরিকল্পনা অনুযায়ী তিনি নানা পরিবারে গিয়ে প্রবীণদের সমস্যা জানেন; বুঝতে পারেন তারা প্রায়ই নিঃসঙ্গ আর অবহেলিত। শুক্রবারে মরিয়মও তাঁর সাথে যায়; প্রবীণেরা তাকে খুব ভালোবাসেন, গল্প শোনান।",
      "স্বপ্ন পূরণে সাহায্য চেয়ে তিনি পাশের শহরে থাকা এক পুরোনো সহকর্মী বন্ধুকে চিঠি লেখেন। এটা তাঁর পেশা নয়, সমাজসেবা।"
    ],
    people: [["👧", "Mariam", "মরিয়ম", "ষষ্ঠ শ্রেণির ছাত্রী"], ["👵", "Suraiya Begum", "সুরাইয়া বেগম", "অবসরপ্রাপ্ত শিক্ষক, ফুপু"]],
    sentences: [
      ["She is a retired school teacher.", "তিনি একজন অবসরপ্রাপ্ত স্কুলশিক্ষক।", "retired = অবসরপ্রাপ্ত।"],
      ["Old people often feel lonely.", "প্রবীণেরা প্রায়ই নিঃসঙ্গ বোধ করেন।", ""],
      ["She wants to set up an old people's home.", "তিনি একটা বৃদ্ধাশ্রম গড়তে চান।", "set up = প্রতিষ্ঠা করা।"],
      ["Mariam enjoys spending time with them.", "মরিয়ম তাঁদের সাথে সময় কাটাতে ভালোবাসে।", ""],
      ["I need your help to make my dream come true.", "আমার স্বপ্ন পূরণে তোমার সাহায্য দরকার।", ""]
    ],
    phrasesTitle: "অনানুষ্ঠানিক চিঠির অংশ",
    phrases: [["Address & date (top right)", "ঠিকানা ও তারিখ"], ["Dear Shahana,", "সম্ভাষণ"], ["Hope you are well.", "শুরুর কুশল"], ["I am writing to tell you …", "কেন লিখছি"], ["With love, / Yours ever,", "সমাপ্তি ও নাম"]],
    vocab: V([
      ["retired", "re-TIRED", "adjective", "অবসরপ্রাপ্ত", "My grandfather is a retired officer.", "আমার দাদা অবসরপ্রাপ্ত কর্মকর্তা।", "", "working", "👴"],
      ["widow", "WID-ow", "noun", "বিধবা", "The widow lives with her son.", "বিধবা মহিলা ছেলের সাথে থাকেন।", "", "", "🖤"],
      ["abroad", "a-BROAD", "adverb", "বিদেশে", "My uncle works abroad.", "আমার চাচা বিদেশে কাজ করেন।", "overseas", "at home", "✈️"],
      ["colleague", "COL-league", "noun", "সহকর্মী", "She met her old colleagues.", "তিনি পুরোনো সহকর্মীদের সাথে দেখা করলেন।", "co-worker", "", "🤝"],
      ["bored", "BORED", "adjective", "একঘেয়েমিতে বিরক্ত", "I get bored on rainy days.", "বৃষ্টির দিনে আমার একঘেয়ে লাগে।", "uninterested", "excited", "🥱"],
      ["lonely", "LONE-ly", "adjective", "নিঃসঙ্গ", "The old man felt lonely.", "বৃদ্ধ লোকটি নিঃসঙ্গ বোধ করলেন।", "alone", "", "😔"],
      ["elderly", "EL-der-ly", "adjective", "প্রবীণ, বয়স্ক", "We should respect elderly people.", "প্রবীণদের সম্মান করা উচিত।", "old", "young", "🧓"],
      ["neglect", "neg-LECT", "verb", "অবহেলা করা", "Don't neglect your health.", "স্বাস্থ্যকে অবহেলা কোরো না।", "ignore", "care for", "🚫"],
      ["community", "com-MU-ni-ty", "noun", "সমাজ, জনগোষ্ঠী", "We cleaned the park for our community.", "আমরা সমাজের জন্য পার্ক পরিষ্কার করলাম।", "society", "", "🏘️"]
    ]),
    rulesIntro: "বন্ধু বা পরিচিতকে লেখা চিঠি অনানুষ্ঠানিক; ভাষা আন্তরিক কিন্তু গোছানো।",
    rules: [
      { title: "অনানুষ্ঠানিক চিঠির ক্রম", body: "ঠিকানা-তারিখ → সম্ভাষণ (Dear …) → কুশল → মূল কথা → শুভেচ্ছা → সমাপ্তি (Yours ever/With love) ও নাম।", examples: [["Dear Shahana,", "সম্ভাষণ"], ["I hope this letter finds you well.", "কুশল"], ["Yours ever, Suraiya", "সমাপ্তি"]] },
      { title: "want to + verb", body: "কী করতে চাই বলতে want to + ক্রিয়ার মূল রূপ।", examples: [["She wants to help old people.", "চান"], ["I want to teach poor children.", "চাই"]] }
    ],
    practice: {
      blanks: [
        ["Mariam is a student of class ___.", "six", ["six", "five", "seven"]],
        ["Suraiya Begum is a ___ school teacher.", "retired", ["retired", "young", "new"]],
        ["Her daughters live ___.", "abroad", ["abroad", "next door", "in Rajshahi"]],
        ["She wants to set up an old people's ___.", "home", ["home", "school", "shop"]],
        ["Old people are often ___.", "lonely", ["lonely", "noisy", "busy"]],
        ["She writes to a friend who was her ___.", "colleague", ["colleague", "student", "sister"]]
      ],
      truefalse: [
        ["Suraiya Begum spends most of her time caring for her family.", false, "তিনি একা থাকেন।"],
        ["She wants to set up a school for adults.", false, "বৃদ্ধাশ্রম গড়তে চান।"],
        ["There is already an old people's home in the town.", false, "শহরে কোনো বৃদ্ধাশ্রম নেই।"],
        ["Mariam enjoys spending time with her aunt.", true, ""],
        ["The old people love Mariam.", true, ""]
      ],
      choose: [
        ["‘Colleague’ means ___.", "a person you work with", ["a person you work with", "a relative", "a student"], ""],
        ["‘Abroad’ means ___.", "in another country", ["in another country", "at home", "in the garden"], ""],
        ["How do you begin an informal letter?", "Dear Shahana,", ["Dear Shahana,", "Sir,", "Subject:"], ""],
        ["She ___ to help elderly people.", "wants", ["wants", "want", "wanting"], ""],
        ["Suraiya Begum's plan is ___.", "community work", ["community work", "her profession", "a business"], "সমাজসেবা।"],
        ["Opposite of ‘elderly’ is ___.", "young", ["young", "old", "retired"], ""]
      ],
      order: ["She is a retired teacher.", "Old people often feel lonely.", "She wants to set up an old people's home.", "I need your help."],
      short: [
        ["Who is Suraiya Begum?", "Mariam's aunt, a retired school teacher.", "মরিয়মের ফুপু, অবসরপ্রাপ্ত শিক্ষক।"],
        ["Why does she feel bored?", "Because she lives alone and has a lot of free time.", "একা থাকেন, অনেক অবসর।"],
        ["What problems did she find among old people?", "They are lonely and often neglected.", "নিঃসঙ্গ ও অবহেলিত।"],
        ["Why did she write the letter?", "To ask her friend for help with her plan.", "পরিকল্পনায় সাহায্য চাইতে।"]
      ],
      write: { prompt: "তোমার আশপাশের প্রবীণ মানুষদের জন্য তুমি কী করতে পারো, ৩টি বাক্যে লেখো।", model: ["I can read the newspaper to my grandfather.", "I can help my neighbour carry her bags.", "I can spend time talking with old people."], help: "I can … for/to …" }
    },
    tip: "পরিবারের প্রবীণ সদস্যের সাথে শিশুকে কিছু সময় কাটাতে উৎসাহ দিন, তারপর ইংরেজিতে বলুক: Today I helped Grandma …"
  };

  U[16] = {
    no: 16, title: "Boats Sail on the Rivers", bn: "নদীতে নৌকা ভাসে (কবিতা)", pages: "৫২", emoji: "⛵",
    goals: ["কবিতাটি ছন্দ মেনে আবৃত্তি করতে পারব", "কবি কোন ‘ধনুক’-এর কথা বলছেন, তা বুঝতে পারব", "মিলযুক্ত শব্দ খুঁজে পাব"],
    story: [
      "ইংরেজ কবি ক্রিস্টিনা রসেটির ছোট্ট কবিতা। কবি বলেন, নদীতে নৌকা চলে, সাগরে জাহাজ; কিন্তু আকাশ জুড়ে ভেসে চলা মেঘ এগুলোর চেয়েও সুন্দর।",
      "নদীর ওপর সুন্দর সেতু আছে, তবে কবির চোখে আরও সুন্দর এক ‘ধনুক’ যা আকাশের ওপর সেতু বানায়, গাছের মাথা ছাড়িয়ে পৃথিবী থেকে আকাশ পর্যন্ত পথ গড়ে।",
      "এই ধনুক আসলে রংধনু! কবিতাটি দেখায়, মানুষের তৈরি জিনিসের চেয়েও প্রকৃতির সৃষ্টি অনেক বেশি মনোহর।"
    ],
    sentences: [
      ["Boats sail on the rivers.", "নদীতে নৌকা ভাসে।", ""],
      ["Clouds float across the sky.", "আকাশ জুড়ে মেঘ ভেসে চলে।", ""],
      ["A rainbow looks like a bridge in the sky.", "রংধনু দেখতে আকাশে সেতুর মতো।", ""],
      ["Nature is prettier than anything we make.", "আমাদের তৈরি সব কিছুর চেয়ে প্রকৃতি সুন্দর।", "prettier = আরও সুন্দর।"]
    ],
    phrasesTitle: "কবিতার ভাব, নিজের ভাষায়",
    phrases: [["boats → rivers, ships → seas", "নৌকা নদীতে, জাহাজ সাগরে"], ["clouds are prettier", "মেঘ আরও সুন্দর"], ["bridges on rivers", "নদীর ওপর সেতু"], ["the bow in the sky = rainbow", "আকাশের ধনুক = রংধনু"]],
    vocab: V([
      ["sail", "SAIL", "verb", "(নৌকা/জাহাজে) ভেসে চলা", "Ships sail across the sea.", "জাহাজ সাগর পাড়ি দেয়।", "float", "", "⛵"],
      ["cloud", "CLOUD", "noun", "মেঘ", "Dark clouds bring rain.", "কালো মেঘ বৃষ্টি আনে।", "", "", "☁️"],
      ["prettier", "PRET-ti-er", "adjective", "আরও সুন্দর", "This flower is prettier than that one.", "এই ফুলটা ওটার চেয়ে সুন্দর।", "lovelier", "uglier", "🌸"],
      ["bridge", "BRIDGE", "noun", "সেতু", "The Padma Bridge is very long.", "পদ্মা সেতু অনেক লম্বা।", "", "", "🌉"],
      ["bow", "BOW (রংধনুর অর্থে)", "noun", "ধনুক; এখানে রংধনু", "A bow looks like a curve.", "ধনুক দেখতে বাঁকা।", "arc", "", "🌈"],
      ["heaven", "HEAV-en", "noun", "আকাশ; স্বর্গ", "Birds fly high in the heavens.", "পাখিরা আকাশে উঁচুতে ওড়ে।", "sky", "earth", "✨"],
      ["recite", "re-CITE", "verb", "আবৃত্তি করা", "Recite the poem with feeling.", "অনুভূতি দিয়ে কবিতা আবৃত্তি করো।", "", "", "🎤"]
    ]),
    rulesIntro: "তুলনা করতে comparative (prettier than) ব্যবহার হয়, আর কবিতায় লাইনের শেষে শব্দ মেলে।",
    rules: [
      { title: "তুলনা (-er than)", body: "pretty → prettier than (y বদলে i + er)।", examples: [["Clouds are prettier than ships.", "আরও সুন্দর"], ["The sky is bigger than the sea.", "আরও বড়"]] },
      { title: "মিলযুক্ত শব্দ", body: "seas — these — please — trees: শেষের আওয়াজ ‘ঈজ’।", examples: [["seas — these", "‘ঈজ’"], ["please — trees", "‘ঈজ’"]] }
    ],
    practice: {
      blanks: [
        ["Boats sail on the ___.", "rivers", ["rivers", "roads", "hills"]],
        ["Ships sail on the ___.", "seas", ["seas", "ponds", "fields"]],
        ["The poet thinks ___ are prettier than boats and ships.", "clouds", ["clouds", "trains", "birds"]],
        ["The ‘bow’ in the poem is a ___.", "rainbow", ["rainbow", "bridge", "boat"]],
        ["The poem was written by Christina ___.", "Rossetti", ["Rossetti", "Brown", "Link"]]
      ],
      truefalse: [
        ["The poet likes man-made bridges more than the rainbow.", false, "রংধনু তাঁর কাছে বেশি সুন্দর।"],
        ["The rainbow builds a road from earth to sky.", true, "কবির কল্পনায়।"],
        ["The poem praises the beauty of nature.", true, ""],
        ["Ships sail on rivers in the poem.", false, "জাহাজ সাগরে।"]
      ],
      choose: [
        ["What is the ‘bow that bridges heaven’?", "a rainbow", ["a rainbow", "a boat", "a tree"], ""],
        ["Which word rhymes with ‘seas’?", "trees", ["trees", "sky", "rivers"], ""],
        ["pretty → ___", "prettier", ["prettier", "prettyer", "more pretty"], ""],
        ["The poem compares man-made things with ___.", "nature", ["nature", "animals", "food"], ""],
        ["Clouds are ___ than ships.", "prettier", ["prettier", "prettiest", "pretty"], ""]
      ],
      short: [
        ["What sails on the rivers?", "Boats.", "নৌকা।"],
        ["What is prettier than boats and ships?", "The clouds in the sky.", "আকাশের মেঘ।"],
        ["What does the poet call ‘the bow’?", "The rainbow.", "রংধনু।"],
        ["What is the main idea of the poem?", "Nature is more beautiful than man-made things.", "প্রকৃতি মানুষের তৈরি জিনিসের চেয়ে সুন্দর।"]
      ],
      write: { prompt: "রংধনু বা মেঘ দেখলে তোমার কেমন লাগে, ৩টি বাক্যে লেখো।", model: ["I saw a rainbow after the rain.", "It had seven lovely colours.", "It looked like a bridge in the sky."], help: "I saw … / It looked like …" }
    },
    tip: "বৃষ্টির পরে রংধনু দেখলে শিশুকে ডেকে দেখান, সে ইংরেজিতে রংগুলোর নাম বলুক আর কবিতাটা বই থেকে আবৃত্তি করুক।"
  };

  U[17] = {
    no: 17, title: "Are You Listening?-2", bn: "মন দিয়ে শোনো—২", pages: "৫৩–৫৫", emoji: "🔊",
    goals: ["একই বানান কিন্তু ভিন্ন উচ্চারণের শব্দ চিনতে পারব", "‘আই’ (/aɪ/) স্বরধ্বনির শব্দ সঠিক উচ্চারণ করতে পারব", "সঠিক স্বরধ্বনিতে অনুচ্ছেদ জোরে পড়তে পারব"],
    story: [
      "এই লেসনে আছে এক ডাচ লেখকের মজার কবিতা ‘The Chaos’-এর সংক্ষিপ্ত রূপ, যেখানে দেখানো হয়েছে ইংরেজি বানান আর উচ্চারণ কত বিভ্রান্তিকর হতে পারে।",
      "যেমন একই রকম বানানের শব্দ ভিন্নভাবে উচ্চারিত হয়: dead আর bead, heard আর beard, mother আর moth। আবার ভিন্ন বানানের শব্দ একই রকম শোনায়।",
      "কবি মজা করে বলেন, ইংরেজি বলা তিনি ছোটবেলায় শিখেছেন, কিন্তু বানান ঠিকঠাক লিখতে বড় হয়েও হিমশিম খান!",
      "এরপর try, nice, ride, sky, child—‘আই’ ধ্বনির শব্দ অনুশীলন, আর একজন হিসাবরক্ষকের দিন নিয়ে একটা ছোট অনুচ্ছেদ পূরণ।"
    ],
    sentences: [
      ["English spelling can be tricky.", "ইংরেজি বানান জটিল হতে পারে।", "tricky = কৌশলী, জটিল।"],
      ["I like to ride my bicycle at night.", "আমি রাতে সাইকেল চালাতে ভালোবাসি।", "ride, bicycle, night: ‘আই’।"],
      ["The child is flying a kite in the sky.", "শিশুটি আকাশে ঘুড়ি ওড়াচ্ছে।", ""],
      ["He works from nine to five.", "তিনি নয়টা থেকে পাঁচটা কাজ করেন।", ""]
    ],
    phrasesTitle: "দেখতে এক, শুনতে আলাদা",
    phrases: [["dead (ডেড) ↔ bead (বিড)", "ea দুইভাবে"], ["heard (হার্ড) ↔ beard (বিয়ার্ড)", "ear দুইভাবে"], ["mother (মাদার) ↔ moth (মথ)", "o দুইভাবে"], ["great (গ্রেইট) ↔ meat (মিট)", "ea দুইভাবে"], ["lose (লুজ) ↔ rose (রোজ)", "ose দুইভাবে"]],
    vocab: V([
      ["tricky", "TRICK-y", "adjective", "জটিল, কৌশলী", "This puzzle is tricky.", "এই ধাঁধাটা জটিল।", "difficult", "easy", "🧩"],
      ["pronounce", "pro-NOUNCE", "verb", "উচ্চারণ করা", "How do you pronounce this word?", "এই শব্দটা কীভাবে উচ্চারণ করো?", "say", "", "🗣️"],
      ["accountant", "ac-COUNT-ant", "noun", "হিসাবরক্ষক", "The accountant checked the bills.", "হিসাবরক্ষক বিলগুলো যাচাই করলেন।", "", "", "🧮"],
      ["shore", "SHORE", "noun", "তীর, সৈকত", "We walked along the shore.", "আমরা তীর ধরে হাঁটলাম।", "coast", "", "🏖️"],
      ["tide", "TIDE", "noun", "জোয়ার-ভাটা", "The tide comes in at night.", "রাতে জোয়ার আসে।", "", "", "🌊"],
      ["rise", "RISE", "verb", "ওঠা, উদিত হওয়া", "The moon rises in the evening.", "সন্ধ্যায় চাঁদ ওঠে।", "go up", "set", "🌙"],
      ["dreadful", "DREAD-ful", "adjective", "ভয়ানক", "The storm was dreadful.", "ঝড়টা ভয়ানক ছিল।", "terrible", "pleasant", "😱"]
    ]),
    rulesIntro: "একই অক্ষরজোট বিভিন্ন শব্দে আলাদা উচ্চারণ পেতে পারে, তাই অভিধানে উচ্চারণ দেখে নেওয়া ভালো অভ্যাস।",
    rules: [
      { title: "‘আই’ ধ্বনি (/aɪ/)", body: "i_e (ride, five), y (sky, fly), igh (night, light), ie (tie)—এগুলো সাধারণত ‘আই’।", examples: [["ride", "রাইড"], ["sky", "স্কাই"], ["night", "নাইট"], ["child", "চাইল্ড"]] },
      { title: "এক বানান, ভিন্ন আওয়াজ", body: "ea কখনো ‘এ’ (dead, bread), কখনো ‘ঈ’ (meat, bead), কখনো ‘এই’ (great)।", examples: [["bread", "ব্রেড"], ["meat", "মিট"], ["great", "গ্রেইট"]] }
    ],
    practice: {
      blanks: [
        ["Mike is a ___ young accountant.", "fine", ["fine", "fin", "fun"]],
        ["He works from ___ to five.", "nine", ["nine", "noon", "none"]],
        ["In his free ___ he rides his bicycle.", "time", ["time", "team", "tame"]],
        ["He loves to ride along the sea ___.", "shore", ["shore", "sure", "share"]],
        ["He watches the moon ___ in the sky.", "rise", ["rise", "rose", "race"]],
        ["He watches the ___ come in.", "tide", ["tide", "tied", "toad"]]
      ],
      truefalse: [
        ["‘dead’ rhymes with ‘bed’.", true, ""],
        ["‘heard’ sounds like ‘beard’.", false, "heard ‘হার্ড’, bird-এর মতো।"],
        ["‘sky’ and ‘fly’ have the same vowel sound.", true, ""],
        ["English spelling always matches the sound.", false, "প্রায়ই মেলে না।"]
      ],
      choose: [
        ["Which word has the ‘আই’ sound?", "child", ["child", "chill", "cheap"], ""],
        ["‘heard’ sounds like ___.", "bird", ["bird", "beard", "bread"], ""],
        ["‘dead’ rhymes with ___.", "bed", ["bed", "bead", "deed"], ""],
        ["‘great’ rhymes with ___.", "straight", ["straight", "meat", "threat"], ""],
        ["Which word does NOT have the ‘আই’ sound?", "sit", ["sit", "site", "sight"], ""],
        ["‘Tricky’ means ___.", "difficult", ["difficult", "easy", "funny"], ""]
      ],
      order: ["English spelling can be tricky.", "I ride my bicycle at night.", "The moon rises in the sky.", "He works from nine to five."],
      short: [
        ["What is the poem ‘The Chaos’ about?", "How English spelling and pronunciation are confusing.", "বানান-উচ্চারণের বিভ্রান্তি।"],
        ["Write two words with the ‘ai’ sound.", "ride, sky (অন্যগুলোও হতে পারে)", ""],
        ["What does Mike do in his free time?", "He rides his bicycle along the sea shore.", "সৈকতে সাইকেল চালায়।"],
        ["How can you learn correct pronunciation?", "By listening carefully and checking a dictionary.", "শোনা ও অভিধান দেখা।"]
      ],
      write: { prompt: "‘আই’ ধ্বনির অন্তত ৪টি শব্দ ব্যবহার করে ২টি বাক্য লেখো।", model: ["I like to fly a kite in the bright sky.", "My child brother rides his bike at five."], help: "kite, sky, fly, ride, five, nice, light …" }
    },
    tip: "অভিধান অ্যাপে শব্দের উচ্চারণ শোনার বোতাম থাকে—নতুন শব্দ পেলে শিশুকে সেখানে শুনে বলতে অভ্যাস করান।"
  };

  U[18] = {
    no: 18, title: "Make Your Snacks", bn: "নিজের নাশতা নিজে বানাও", pages: "৫৬–৫৯", emoji: "🥪",
    goals: ["রেসিপির নির্দেশনা পড়ে ধাপে ধাপে বুঝতে পারব", "First, Then, After that, Finally দিয়ে ধাপ সাজাতে পারব", "রান্নার ক্রিয়া (beat, pour, slice, boil) ব্যবহার করতে পারব"],
    story: [
      "মিসেস নিলুফার আহমেদ ছেলে আদিবকে ঘরে সহজ নাশতা বানানো শেখাচ্ছেন। প্রথমে ডিম স্যান্ডউইচ: লাগবে পাউরুটি, শসা, টমেটো, মাখন বা মেয়োনিজ, সেদ্ধ/ভাজা ডিম, লেটুস আর পনির।",
      "ধাপগুলো সহজ: রুটিতে পাতলা করে মাখন লাগাও, পনির রাখো, তার ওপর ডিম, তারপর শসা-টমেটো, শেষে আরেকটা রুটি চাপা দাও। চাইলে দুই ভাগ করে পরিবেশন করো।",
      "দরকারি টিপস: সবজি আগে ধুয়ে শুকিয়ে নাও, আর ধারালো ছুরি সাবধানে ধরো (ছোটরা বড়দের সাহায্য নেবে)।",
      "এরপর অমলেট আর ইনস্ট্যান্ট নুডলসের রেসিপি পূরণ করার অনুশীলন, যেখানে beat, pour, heat, slice, stir-এর মতো রান্নার শব্দ শেখানো হয়েছে।"
    ],
    people: [["👩", "Mrs. Nilufar", "মিসেস নিলুফার", "শেখাচ্ছেন"], ["👦", "Adib", "আদিব", "শিখছে"]],
    sentences: [
      ["First, take two slices of bread.", "প্রথমে দুই টুকরা রুটি নাও।", "First = প্রথমে।"],
      ["Then, spread the butter thinly.", "তারপর পাতলা করে মাখন লাগাও।", "spread = ছড়িয়ে লাগানো।"],
      ["After that, put the egg on the cheese.", "এরপর পনিরের ওপর ডিম রাখো।", ""],
      ["Finally, place the other slice on top.", "শেষে অন্য টুকরাটা ওপরে রাখো।", ""],
      ["Be careful with the sharp knife.", "ধারালো ছুরি নিয়ে সাবধান।", ""]
    ],
    phrasesTitle: "রান্নার ক্রিয়া",
    phrases: [["slice", "পাতলা টুকরা করা"], ["beat", "ফেটানো"], ["pour", "ঢালা"], ["heat", "গরম করা"], ["boil", "ফোটানো, সেদ্ধ করা"], ["stir", "নাড়া"]],
    vocab: V([
      ["snack", "SNACK", "noun", "হালকা নাশতা", "Muri is a healthy snack.", "মুড়ি একটা স্বাস্থ্যকর নাশতা।", "light meal", "", "🥨"],
      ["recipe", "REC-i-pe", "noun", "রান্নার প্রণালী", "This is my mother's recipe.", "এটা আমার মায়ের রেসিপি।", "", "", "📖"],
      ["ingredient", "in-GRE-di-ent", "noun", "উপকরণ", "Eggs are the main ingredient.", "ডিম প্রধান উপকরণ।", "", "", "🥚"],
      ["slice", "SLICE", "noun/verb", "পাতলা টুকরা; টুকরা করা", "Cut the cucumber into slices.", "শসাটা পাতলা টুকরা করো।", "piece", "", "🔪"],
      ["spread", "SPREAD", "verb", "ছড়িয়ে লাগানো", "Spread jam on the bread.", "রুটিতে জ্যাম লাগাও।", "", "", "🧈"],
      ["arrange", "ar-RANGE", "verb", "সাজানো", "Arrange the books on the shelf.", "তাকে বইগুলো সাজাও।", "organise", "mess up", "🗂️"],
      ["beat", "BEAT", "verb", "ফেটানো", "Beat the eggs with a fork.", "কাঁটাচামচ দিয়ে ডিম ফেটাও।", "whisk", "", "🥣"],
      ["pour", "POUR", "verb", "ঢালা", "Pour the milk into a glass.", "গ্লাসে দুধ ঢালো।", "", "", "🫗"],
      ["stir", "STIR", "verb", "নাড়া", "Stir the soup slowly.", "স্যুপটা আস্তে নাড়ো।", "mix", "", "🥄"]
    ]),
    rulesIntro: "নির্দেশনা লিখতে আদেশসূচক বাক্য (ক্রিয়া দিয়ে শুরু) আর ধাপ বোঝানোর শব্দ লাগে।",
    rules: [
      { title: "ধাপের শব্দ (Sequencing)", body: "First → Second/Then → After that → Next → Later → Finally।", examples: [["First, wash the vegetables.", "প্রথম ধাপ"], ["Next, slice the tomato.", "মাঝের ধাপ"], ["Finally, serve the sandwich.", "শেষ ধাপ"]] },
      { title: "নির্দেশনার বাক্য", body: "রেসিপিতে ক্রিয়া দিয়ে বাক্য শুরু হয়: Take, Put, Add, Mix, Serve।", examples: [["Add a little salt.", "যোগ করো"], ["Mix it well.", "মেশাও"]] }
    ],
    practice: {
      blanks: [
        ["First, take two slices of ___.", "bread", ["bread", "cheese", "egg"]],
        ["Spread the ___ thinly on one side.", "butter", ["butter", "water", "salt"]],
        ["Then put a slice of ___.", "cheese", ["cheese", "bread", "onion"]],
        ["After that, put the ___ on top of the cheese.", "egg", ["egg", "knife", "plate"]],
        ["Wash and dry all ___ before preparing them.", "vegetables", ["vegetables", "plates", "books"]],
        ["___ the eggs with a fork for an omelette.", "Beat", ["Beat", "Pour", "Boil"]]
      ],
      truefalse: [
        ["Mrs. Nilufar is teaching her daughter.", false, "ছেলে আদিবকে শেখাচ্ছেন।"],
        ["We should wash vegetables before using them.", true, ""],
        ["We put cheese after placing the top slice.", false, "পনির আগে, ওপরের রুটি শেষে।"],
        ["We must be careful with a sharp knife.", true, ""]
      ],
      choose: [
        ["Which word comes LAST in a recipe?", "Finally", ["Finally", "First", "Then"], ""],
        ["To mix with a spoon in a pot is to ___.", "stir", ["stir", "slice", "spread"], ""],
        ["To cut into thin pieces is to ___.", "slice", ["slice", "pour", "beat"], ""],
        ["___ water into a pot.", "Pour", ["Pour", "Beat", "Slice"], ""],
        ["‘Ingredients’ are ___.", "things used to make food", ["things used to make food", "cooking pots", "recipes"], ""],
        ["Put the pot on the stove and ___ the water.", "boil", ["boil", "spread", "arrange"], ""]
      ],
      order: ["First take two slices of bread.", "Then spread the butter thinly.", "After that put the egg on top.", "Finally place the other slice on top."],
      short: [
        ["Name three ingredients of the egg sandwich.", "Bread, egg and cheese.", "রুটি, ডিম, পনির।"],
        ["What should we do before preparing vegetables?", "Wash and dry them.", "ধুয়ে শুকানো।"],
        ["Why should we be careful with a knife?", "Because it is sharp and can cut us.", "ধারালো, কেটে যেতে পারে।"],
        ["What is the last step of making the sandwich?", "Place the other slice of bread on top and serve.", "ওপরে রুটি রেখে পরিবেশন।"]
      ],
      write: { prompt: "একটা সহজ খাবার (যেমন মুড়ি মাখা বা ফলের সালাদ) বানানোর ৪টি ধাপ লেখো।", model: ["First, take a bowl of muri.", "Then, add chopped onion and green chilli.", "After that, pour a little mustard oil.", "Finally, mix well and serve."], help: "First … / Then … / After that … / Finally …" }
    },
    tip: "বড়দের তত্ত্বাবধানে শিশুকে দিয়ে একটা সহজ নাশতা বানান, প্রতিটি ধাপ সে ইংরেজিতে বলুক। ছুরি বা চুলার কাজ বড়রা করবেন।"
  };

  U[19] = {
    no: 19, title: "Stop, Look and Listen", bn: "থামো, দেখো, শোনো", pages: "৬০", emoji: "🛑",
    goals: ["ছোট ছড়াটির ভাব বুঝতে পারব", "শুনে শুনে শূন্যস্থান পূরণ করতে পারব", "মনোযোগ দিয়ে শোনার গুরুত্ব বলতে পারব"],
    story: [
      "ছোট্ট এক ছড়ায় বলা হয়েছে, ‘থামো, দেখো, শোনো’—এই নিয়ম শুধু রাস্তা পার হওয়ার জন্য নয়, কোনো কিছুর সূত্র বা উত্তর খোঁজার সময়ও খুব কাজের।",
      "এরপর একটা ছোট লেখা শুনে শূন্যস্থান পূরণ করতে হয়। সেখানে একটি শিশু জন্মদিনে ছোট একটা হোয়াইটবোর্ড আর রঙিন মার্কার পায়।",
      "সে শিক্ষককে বলে, ডেস্কে বসে বোর্ডে লিখে লিখে ভাবলে সে আরও মন দিয়ে কাজ করতে পারবে—অর্থাৎ নিজের শেখার কৌশল নিজেই খুঁজে নেয়।"
    ],
    sentences: [
      ["Stop, look and listen before you cross the road.", "রাস্তা পার হওয়ার আগে থামো, দেখো, শোনো।", ""],
      ["Look both ways.", "দুই দিকে তাকাও।", ""],
      ["Listen carefully to find the clues.", "সূত্র পেতে মন দিয়ে শোনো।", "clue = সূত্র।"],
      ["I can work more carefully this way.", "এভাবে আমি আরও যত্ন করে কাজ করতে পারি।", ""]
    ],
    phrasesTitle: "রাস্তা পারাপারের নিয়ম",
    phrases: [["Use the zebra crossing.", "জেব্রা ক্রসিং ব্যবহার করো।"], ["Wait for the green signal.", "সবুজ সংকেতের অপেক্ষা করো।"], ["Look right, left, then right again.", "ডানে, বাঁয়ে, আবার ডানে তাকাও।"], ["Don't run across the road.", "দৌড়ে রাস্তা পার হয়ো না।"], ["Use the footbridge.", "ফুটওভারব্রিজ ব্যবহার করো।"]],
    vocab: V([
      ["rule", "RULE", "noun", "নিয়ম", "Follow the traffic rules.", "ট্রাফিক নিয়ম মেনে চলো।", "law", "", "📏"],
      ["cross", "CROSS", "verb", "পার হওয়া", "Cross the road carefully.", "সাবধানে রাস্তা পার হও।", "go across", "", "🚸"],
      ["clue", "CLUE", "noun", "সূত্র, ইঙ্গিত", "The detective found a clue.", "গোয়েন্দা একটা সূত্র পেলেন।", "hint", "", "🔍"],
      ["marker", "MARK-er", "noun", "মার্কার কলম", "Write on the board with a marker.", "মার্কার দিয়ে বোর্ডে লেখো।", "", "", "🖍️"],
      ["carefully", "CARE-ful-ly", "adverb", "যত্ন করে, সাবধানে", "Read the question carefully.", "প্রশ্নটা মন দিয়ে পড়ো।", "attentively", "carelessly", "🧐"],
      ["signal", "SIG-nal", "noun", "সংকেত", "Stop at the red signal.", "লাল সংকেতে থামো।", "sign", "", "🚦"]
    ]),
    rulesIntro: "নিয়ম বা উপদেশ দিতে আদেশসূচক বাক্য, আর কোন কাজের আগে কী করব বলতে before + verb-ing / before you …",
    rules: [
      { title: "before you …", body: "কোনো কাজের আগে অন্য কাজ করতে বলতে before you + ক্রিয়া।", examples: [["Look before you cross.", "পার হওয়ার আগে দেখো।"], ["Think before you speak.", "বলার আগে ভাবো।"]] },
      { title: "শুনে লেখার কৌশল", body: "শোনার আগে ফাঁকা জায়গার আগে-পরের শব্দ দেখে নাও; বোঝার চেষ্টা করো কী ধরনের শব্দ বসবে (বিশেষ্য, ক্রিয়া)।", examples: [["a package of coloured ___", "বিশেষ্য: markers"], ["I could ___ more carefully", "ক্রিয়া: work"]] }
    ],
    practice: {
      blanks: [
        ["‘Stop, Look and Listen’ is a very good ___.", "rule", ["rule", "game", "song"]],
        ["We use it before we cross a ___.", "street", ["street", "river", "book"]],
        ["We also use it when we look for ___.", "clues", ["clues", "food", "toys"]],
        ["The child got a little white-___.", "board", ["board", "bird", "bread"]],
        ["Stop at the red ___.", "signal", ["signal", "marker", "clue"]]
      ],
      truefalse: [
        ["The rule is only for crossing roads.", false, "সূত্র খোঁজার সময়ও কাজের।"],
        ["The child got coloured markers.", true, ""],
        ["We should run across the road quickly.", false, "সাবধানে হেঁটে পার হতে হয়।"],
        ["Listening carefully helps us learn.", true, ""]
      ],
      choose: [
        ["Where should we cross the road?", "at the zebra crossing", ["at the zebra crossing", "in the middle of traffic", "anywhere"], ""],
        ["‘Clue’ means ___.", "a hint that helps find an answer", ["a hint that helps find an answer", "a glue", "a road"], ""],
        ["Look ___ you cross.", "before", ["before", "after", "under"], ""],
        ["When the signal is red, we ___.", "stop", ["stop", "run", "cross"], ""],
        ["The poem says the rule also helps us ___.", "find clues", ["find clues", "cook food", "sleep"], ""]
      ],
      order: ["Stop, look and listen.", "Look before you cross the road.", "Wait for the green signal.", "Listen carefully to find clues."],
      short: [
        ["When should we use the rule ‘Stop, Look and Listen’?", "Before crossing a street and when looking for clues.", "রাস্তা পারে আর সূত্র খুঁজতে।"],
        ["What did the child get for the birthday?", "A little white-board and coloured markers.", "হোয়াইটবোর্ড আর মার্কার।"],
        ["How did the child think the board would help?", "It would help the child work more carefully.", "আরও মন দিয়ে কাজ করতে।"],
        ["Write one road safety rule.", "Always use the zebra crossing.", "জেব্রা ক্রসিং ব্যবহার।"]
      ],
      write: { prompt: "স্কুলে যাওয়ার পথে নিরাপদ থাকার ৩টি নিয়ম লেখো।", model: ["Always walk on the footpath.", "Cross the road at the zebra crossing.", "Never play on the road."], help: "Always … / Never … / Don't …" }
    },
    tip: "স্কুলে যাওয়া-আসার পথে শিশুকে দিয়ে ‘Stop, Look, Listen’ চর্চা করান, আর ইংরেজিতে নিয়মগুলো বলতে দিন।"
  };

  U[20] = {
    no: 20, title: "Hason Raja: The Mystic Bard", bn: "হাছন রাজা: মরমি কবি", pages: "৬১–৬২", emoji: "🎶",
    goals: ["হাছন রাজার জীবনী পড়ে প্রশ্নের উত্তর দিতে পারব", "bard, mystic, luxury-এর মতো শব্দ শিখব", "সঠিক উচ্চারণ ও বিরতি মেনে অনুচ্ছেদ পড়তে পারব"],
    story: [
      "‘বার্ড’ মানে যিনি কবিতা ও গান লেখেন, আর ‘মরমি’ মানে যিনি প্রার্থনা ও ধ্যানের মাধ্যমে স্রষ্টার সাথে মিলনের সত্য খোঁজেন। লালন শাহ, হাছন রাজা আর শাহ আবদুল করিম বাংলাদেশের তিন বিখ্যাত মরমি কবি।",
      "হাছন রাজা ১৮৫৪ সালে সিলেটের এক ধনী জমিদার পরিবারে জন্মান। ছোটবেলায় বেশি প্রাতিষ্ঠানিক শিক্ষা পাননি; যৌবনে বিলাসী জীবন কাটিয়েছেন, অর্থ-আরাম সবই ছিল।",
      "একসময় তাঁর মনে হয়, এসব বৈষয়িক জিনিস অর্থহীন। তিনি সম্পত্তি দান করে স্রষ্টা, জীবন-মৃত্যু আর মানুষ নিয়ে গভীর ভাবনায় ডুবে যান এবং সহজ ভাষায় অনেক গান লেখেন।",
      "তাঁর গান প্রথমে সিলেটে জনপ্রিয় ছিল, পরে সারা দেশে ছড়িয়ে পড়ে। তাঁর রচনাসমগ্রে শত শত গান ও কবিতা সংকলিত হয়েছে।"
    ],
    people: [["🎶", "Hason Raja", "হাছন রাজা", "মরমি কবি, সিলেট"]],
    sentences: [
      ["Hason Raja was born in 1854 in Sylhet.", "হাছন রাজা ১৮৫৪ সালে সিলেটে জন্মগ্রহণ করেন।", "was born = জন্মগ্রহণ করেন।"],
      ["In his youth, he lived a life of luxury.", "যৌবনে তিনি বিলাসী জীবন কাটাতেন।", ""],
      ["He gave away all his property.", "তিনি তাঁর সব সম্পত্তি দান করে দেন।", "give away = দান করা।"],
      ["He wrote songs about life and the creator.", "তিনি জীবন আর স্রষ্টা নিয়ে গান লিখেছেন।", ""],
      ["His songs spread all over the country.", "তাঁর গান সারা দেশে ছড়িয়ে পড়ে।", ""]
    ],
    phrasesTitle: "তিন মরমি কবি",
    phrases: [["Lalon Shah", "লালন শাহ"], ["Hason Raja", "হাছন রাজা"], ["Shah Abdul Karim", "শাহ আবদুল করিম"]],
    vocab: V([
      ["bard", "BARD", "noun", "কবি ও গীতিকার", "He was a famous bard of Bengal.", "তিনি বাংলার এক বিখ্যাত কবি ছিলেন।", "poet", "", "🪕"],
      ["mystic", "MYS-tic", "noun/adjective", "মরমি সাধক", "Mystic songs speak of the soul.", "মরমি গান আত্মার কথা বলে।", "spiritual", "", "🕊️"],
      ["wealthy", "WEALTH-y", "adjective", "ধনী", "He was born in a wealthy family.", "তিনি ধনী পরিবারে জন্মেছিলেন।", "rich", "poor", "💰"],
      ["luxury", "LUX-u-ry", "noun", "বিলাসিতা", "They lived in luxury.", "তারা বিলাসিতায় থাকত।", "comfort", "hardship", "💎"],
      ["meaningless", "MEAN-ing-less", "adjective", "অর্থহীন", "Fighting is meaningless.", "ঝগড়া অর্থহীন।", "pointless", "meaningful", "🫥"],
      ["property", "PROP-er-ty", "noun", "সম্পত্তি", "He divided his property among his sons.", "তিনি ছেলেদের মাঝে সম্পত্তি ভাগ করলেন।", "wealth", "", "🏡"],
      ["volume", "VOL-ume", "noun", "খণ্ড (বইয়ের)", "This is the second volume of the book.", "এটি বইয়ের দ্বিতীয় খণ্ড।", "book", "", "📚"],
      ["eminent", "EM-i-nent", "adjective", "বিশিষ্ট, খ্যাতিমান", "He is an eminent scientist.", "তিনি একজন বিশিষ্ট বিজ্ঞানী।", "famous", "unknown", "🌟"]
    ]),
    rulesIntro: "কারও জীবনী লিখতে Simple Past আর সময়ের ধারাবাহিকতা লাগে।",
    rules: [
      { title: "জীবনী লেখার ক্রম", body: "জন্ম (কবে, কোথায়) → শৈশব/শিক্ষা → জীবনের মোড় → কাজ → খ্যাতি।", examples: [["He was born in 1854.", "জন্ম"], ["Later, he gave away his property.", "মোড়"], ["His songs became popular.", "খ্যাতি"]] },
      { title: "was born", body: "জন্ম বলতে সবসময় was/were born।", examples: [["I was born in Dhaka.", "আমি ঢাকায় জন্মেছি।"], ["They were born in 2014.", "তারা ২০১৪ সালে জন্মেছে।"]] }
    ],
    practice: {
      blanks: [
        ["Hason Raja was born in ___.", "1854", ["1854", "1945", "1971"]],
        ["He was born in a wealthy ___ family.", "landlord", ["landlord", "farmer", "fisherman"]],
        ["He was from ___.", "Sylhet", ["Sylhet", "Kushtia", "Barishal"]],
        ["In his youth he lived a life of ___.", "luxury", ["luxury", "poverty", "war"]],
        ["Later he gave away all his ___.", "property", ["property", "songs", "books"]],
        ["A ‘bard’ writes poems and ___.", "songs", ["songs", "letters", "laws"]]
      ],
      truefalse: [
        ["Hason Raja had a lot of formal education.", false, "বেশি প্রাতিষ্ঠানিক শিক্ষা পাননি।"],
        ["He felt material things were meaningless.", true, ""],
        ["Lalon Shah is also a mystic bard.", true, ""],
        ["His songs were popular only in Sylhet forever.", false, "পরে সারা দেশে ছড়িয়ে পড়ে।"]
      ],
      choose: [
        ["‘Mystic’ means a person who ___.", "seeks truth through prayer and meditation", ["seeks truth through prayer and meditation", "sells songs", "builds houses"], ""],
        ["‘Wealthy’ means ___.", "rich", ["rich", "poor", "old"], ""],
        ["I ___ born in 2015.", "was", ["was", "am", "were"], ""],
        ["‘Luxury’ is the opposite of ___.", "hardship", ["hardship", "comfort", "pleasure"], ""],
        ["Who is NOT mentioned as a mystic bard?", "Rabindranath Tagore", ["Rabindranath Tagore", "Lalon Shah", "Shah Abdul Karim"], ""],
        ["‘Give away’ means ___.", "give to others freely", ["give to others freely", "sell", "hide"], ""]
      ],
      order: ["Hason Raja was born in Sylhet.", "He lived a life of luxury.", "He gave away all his property.", "His songs spread all over the country."],
      short: [
        ["When and where was Hason Raja born?", "In 1854, in Sylhet.", "১৮৫৪, সিলেটে।"],
        ["What was his youth like?", "He lived a life of luxury and comfort.", "বিলাসী জীবন।"],
        ["Why did he leave his comfortable life?", "He felt material things were meaningless.", "বৈষয়িক জিনিস অর্থহীন মনে হয়েছিল।"],
        ["What did he write about?", "About the creator, life, death and humankind.", "স্রষ্টা, জীবন, মৃত্যু, মানুষ।"]
      ],
      write: { prompt: "তোমার প্রিয় একজন কবি বা শিল্পী নিয়ে ৪ বাক্যে ছোট জীবনী লেখো।", model: ["Kazi Nazrul Islam was born in 1899.", "He is our National Poet.", "He wrote many songs and poems.", "His poems inspire us to be brave."], help: "… was born in … / He/She wrote … / … is famous for …" }
    },
    tip: "হাছন রাজা বা লালনের একটা গান একসাথে শুনুন, তারপর শিশু ইংরেজিতে ২টি বাক্যে বলুক গানটা শুনে কেমন লাগল।"
  };

  U[21] = {
    no: 21, title: "Wonders of the World-1", bn: "বিশ্বের বিস্ময়—১", pages: "৬৩–৬৪", emoji: "🕌",
    goals: ["পিরামিড, তাজমহল, আইফেল টাওয়ার সম্পর্কে পড়ে তথ্য বলতে পারব", "পাঠ থেকে Wh- প্রশ্ন বানাতে পারব", "ক্রিয়ার সঠিক কাল (tense) বসাতে পারব"],
    story: [
      "মিশরের পিরামিড প্রাচীন রাজা-রানিদের (ফারাও) বিশাল সমাধি। কায়রোর কাছে গিজার পিরামিডগুলো সবচেয়ে বিখ্যাত; প্রাচীন সপ্তাশ্চর্যের মধ্যে কেবল গিজার বড় পিরামিডটিই এখনো টিকে আছে।",
      "ভারতের আগ্রায় সাদা মার্বেলের তাজমহল। মুঘল সম্রাট শাহজাহান স্ত্রী মমতাজ মহলের মৃত্যুতে গভীর শোকে তাঁর স্মৃতিতে এটি নির্মাণ করেন। পারস্য, তুরস্ক ও ভারতের শিল্পরীতি মিলে তৈরি এটি মুঘল স্থাপত্যের শ্রেষ্ঠ নিদর্শন; হাজারো কারিগরের লেগেছিল প্রায় ২১ বছর।",
      "প্যারিসের আইফেল টাওয়ার লোহার জালির মতো কাঠামো, ১৮৮৯ সালে নির্মিত; এখন এটি ফ্রান্সের সাংস্কৃতিক প্রতীক।",
      "শেষে নীরা আর মং প্রু আলোচনা করে, প্রাচীন বিস্ময় যেমন অসাধারণ, আধুনিক যুগের আবিষ্কারও তেমনি বিস্ময়কর।"
    ],
    people: [["👧", "Nira", "নীরা", "আধুনিক বিস্ময়ে আগ্রহী"], ["👦🏻", "Mong Pru", "মং প্রু", "প্রাচীন বিস্ময়ে মুগ্ধ"]],
    sentences: [
      ["The pyramids are huge tombs.", "পিরামিড হলো বিশাল সমাধি।", ""],
      ["The Taj Mahal is made of white marble.", "তাজমহল সাদা মার্বেলে তৈরি।", "made of = দিয়ে তৈরি।"],
      ["Shah Jahan built it in memory of his wife.", "শাহজাহান স্ত্রীর স্মৃতিতে এটি নির্মাণ করেন।", ""],
      ["It took twenty-one years to complete.", "এটি শেষ করতে একুশ বছর লেগেছিল।", ""],
      ["The Eiffel Tower was built in 1889.", "আইফেল টাওয়ার ১৮৮৯ সালে নির্মিত হয়।", "was built = নির্মিত হয়েছিল।"]
    ],
    phrasesTitle: "কোন বিস্ময় কোথায়",
    phrases: [["The Pyramids — Giza, Egypt", "গিজা, মিশর"], ["The Taj Mahal — Agra, India", "আগ্রা, ভারত"], ["The Eiffel Tower — Paris, France", "প্যারিস, ফ্রান্স"], ["The Great Wall — China", "চীন"]],
    vocab: V([
      ["wonder", "WON-der", "noun", "বিস্ময়", "The Taj Mahal is a wonder of the world.", "তাজমহল বিশ্বের এক বিস্ময়।", "marvel", "", "✨"],
      ["tomb", "TOMB", "noun", "সমাধি", "The king was buried in a tomb.", "রাজাকে একটি সমাধিতে সমাহিত করা হয়।", "grave", "", "⚱️"],
      ["ancient", "AN-cient", "adjective", "প্রাচীন", "Mahasthangarh is an ancient city.", "মহাস্থানগড় একটি প্রাচীন নগরী।", "old", "modern", "🏺"],
      ["marble", "MAR-ble", "noun", "মার্বেল পাথর", "The floor is made of marble.", "মেঝেটা মার্বেলের।", "", "", "🪨"],
      ["emperor", "EM-per-or", "noun", "সম্রাট", "Akbar was a great emperor.", "আকবর একজন মহান সম্রাট ছিলেন।", "king", "", "👑"],
      ["token", "TO-ken", "noun", "নিদর্শন, চিহ্ন", "He gave a flower as a token of love.", "ভালোবাসার নিদর্শন হিসেবে সে একটা ফুল দিল।", "sign", "", "💝"],
      ["architecture", "AR-chi-tec-ture", "noun", "স্থাপত্য", "Mughal architecture is beautiful.", "মুঘল স্থাপত্য সুন্দর।", "building design", "", "🏛️"],
      ["artisan", "AR-ti-san", "noun", "কারিগর", "Artisans made the clay pots.", "কারিগরেরা মাটির পাত্র বানালেন।", "craftsman", "", "🛠️"],
      ["icon", "I-con", "noun", "প্রতীক", "The Padma Bridge is a national icon.", "পদ্মা সেতু একটি জাতীয় প্রতীক।", "symbol", "", "🗼"]
    ]),
    rulesIntro: "পাঠ পড়ে প্রশ্ন বানাতে Wh- শব্দ, আর নির্মাণের কথা বলতে Passive (was built) কাজে লাগে।",
    rules: [
      { title: "পাঠ থেকে প্রশ্ন", body: "What is…? Where is…? When…? Why…? How many/How much…? দিয়ে তথ্যভিত্তিক প্রশ্ন বানাও।", examples: [["Where is the Taj Mahal?", "কোথায়"], ["Why did Shah Jahan build it?", "কেন"], ["How long did it take?", "কত সময়"]] },
      { title: "was built (Passive)", body: "কে বানাল তার চেয়ে জিনিসটা গুরুত্বপূর্ণ হলে was/were + V3।", examples: [["The tower was built in 1889.", "নির্মিত হয়েছিল"], ["It is considered an icon.", "বিবেচিত হয়"]] }
    ],
    practice: {
      blanks: [
        ["The pyramids are huge ___ for ancient kings.", "tombs", ["tombs", "palaces", "temples"]],
        ["The most famous pyramids are in ___.", "Giza", ["Giza", "Agra", "Paris"]],
        ["The Taj Mahal is in ___, India.", "Agra", ["Agra", "Delhi", "Kolkata"]],
        ["Shah Jahan built it for his wife ___.", "Mumtaz Mahal", ["Mumtaz Mahal", "Nur Jahan", "Razia"]],
        ["It took ___ years to complete.", "21", ["21", "12", "5"]],
        ["The Eiffel Tower was built in ___.", "1889", ["1889", "1989", "1789"]]
      ],
      truefalse: [
        ["The Taj Mahal is made of red stone.", false, "সাদা মার্বেল।"],
        ["The Giza pyramid is the only ancient wonder still standing.", true, ""],
        ["The Eiffel Tower is in London.", false, "প্যারিসে।"],
        ["The Taj combines Persian, Turkish and Indian art.", true, ""]
      ],
      choose: [
        ["___ is the Taj Mahal? — In Agra.", "Where", ["Where", "When", "Why"], ""],
        ["___ did Shah Jahan build it? — As a token of love.", "Why", ["Why", "Where", "How many"], ""],
        ["The Eiffel Tower ___ built in 1889.", "was", ["was", "is", "were"], ""],
        ["‘Ancient’ means ___.", "very old", ["very old", "very new", "very tall"], ""],
        ["‘Artisans’ are ___.", "skilled workers who make things by hand", ["skilled workers who make things by hand", "kings", "tourists"], ""],
        ["Ancient Egyptian kings are called ___.", "pharaohs", ["pharaohs", "emperors of India", "presidents"], ""]
      ],
      order: ["The Taj Mahal is in Agra.", "It is made of white marble.", "It took twenty-one years to complete.", "The Eiffel Tower is in Paris."],
      short: [
        ["What are the pyramids?", "Huge tombs for the ancient kings and queens of Egypt.", "মিশরের রাজা-রানিদের সমাধি।"],
        ["Why did Shah Jahan build the Taj Mahal?", "As a token of love for his wife Mumtaz.", "স্ত্রীর প্রতি ভালোবাসার নিদর্শন।"],
        ["How long did it take to build the Taj?", "About 21 years.", "প্রায় ২১ বছর।"],
        ["Where is the Eiffel Tower?", "In Paris, France.", "প্যারিস, ফ্রান্স।"]
      ],
      write: { prompt: "বাংলাদেশের একটা ঐতিহাসিক স্থাপনা নিয়ে ৪টি বাক্য লেখো (যেমন ষাট গম্বুজ মসজিদ, লালবাগ কেল্লা)।", model: ["The Sixty Dome Mosque is in Bagerhat.", "It was built in the 15th century.", "It is made of bricks.", "It is a UNESCO World Heritage Site."], help: "… is in … / It was built … / It is made of …" }
    },
    tip: "ইন্টারনেটে বিশ্বের বিস্ময়গুলোর ছবি দেখিয়ে শিশুকে ইংরেজিতে কুইজ দিন: Where is it? Who built it?"
  };

  U[22] = {
    no: 22, title: "Wonders of the World-2", bn: "বিশ্বের বিস্ময়—২", pages: "৬৫–৬৭", emoji: "🚀",
    goals: ["কম্পিউটার, মহাকাশযাত্রা আর মোবাইল ফোনকে আধুনিক বিস্ময় হিসেবে বুঝতে পারব", "সমার্থক ও বিপরীত শব্দ মেলাতে পারব", "নিজের পছন্দের একটি আবিষ্কার নিয়ে অনুচ্ছেদ লিখতে পারব"],
    story: [
      "নীরা আর মং প্রু আধুনিক বিশ্বের বিস্ময় নিয়ে পড়ে। লেখাটি বলে, প্রাচীন বিস্ময় বিশাল স্থাপনা হলেও আজকের আবিষ্কারগুলোও কম অবিশ্বাস্য নয়।",
      "কম্পিউটার মানুষের জীবনযাত্রা বদলে দিয়েছে: পড়াশোনা, যোগাযোগ, বিনোদন, অফিস—সবখানে এর ব্যবহার।",
      "একসময় মানুষ পাখির মতো উড়তে চাইত; রাইট ভাইদের উড়োজাহাজে সেই স্বপ্ন সত্যি হলো, আর এখন মানুষ মহাকাশেও যায়।",
      "মোবাইল ফোন অল্প খরচে সারা বিশ্বের সাথে যোগাযোগ সহজ করেছে; কল, গান, ছবি তোলা, তথ্য রাখা—অনেক কাজ এক যন্ত্রে। আলোচনার শেষে তারা একমত হয়, এগুলো বিলাসিতা নয়, দরকারি আশীর্বাদ।"
    ],
    people: [["👧", "Nira", "নীরা", "মা-বাবার ল্যাপটপে পড়ে"], ["👦🏻", "Mong Pru", "মং প্রু", "মোবাইলের কাজ দেখে অবাক"]],
    sentences: [
      ["The computer has changed our lifestyle.", "কম্পিউটার আমাদের জীবনযাত্রা বদলে দিয়েছে।", "has changed = Present Perfect।"],
      ["People dreamed of flying like birds.", "মানুষ পাখির মতো উড়ার স্বপ্ন দেখত।", ""],
      ["Now people can travel into space.", "এখন মানুষ মহাকাশে যেতে পারে।", ""],
      ["We can contact the whole world at a low cost.", "আমরা অল্প খরচে সারা বিশ্বের সাথে যোগাযোগ করতে পারি।", ""],
      ["These inventions are not a luxury.", "এই আবিষ্কারগুলো বিলাসিতা নয়।", ""]
    ],
    phrasesTitle: "মোবাইল ফোনের কাজ",
    phrases: [["making calls", "কল করা"], ["sending messages", "বার্তা পাঠানো"], ["taking photographs", "ছবি তোলা"], ["listening to music", "গান শোনা"], ["storing information", "তথ্য সংরক্ষণ"]],
    vocab: V([
      ["invention", "in-VEN-tion", "noun", "আবিষ্কার", "The telephone was a great invention.", "টেলিফোন একটি বড় আবিষ্কার ছিল।", "creation", "", "💡"],
      ["incredible", "in-CRED-i-ble", "adjective", "অবিশ্বাস্য", "The view from the hill was incredible.", "পাহাড় থেকে দৃশ্যটা অবিশ্বাস্য ছিল।", "amazing", "ordinary", "🤯"],
      ["awesome", "AWE-some", "adjective", "দারুণ, বিস্ময়কর", "The fireworks were awesome.", "আতশবাজি দারুণ ছিল।", "fabulous", "dull", "🎆"],
      ["sphere", "SPHERE", "noun", "ক্ষেত্র; গোলক", "Computers are used in every sphere of life.", "জীবনের সব ক্ষেত্রে কম্পিউটার ব্যবহৃত হয়।", "area, field", "", "🌐"],
      ["spacecraft", "SPACE-craft", "noun", "মহাকাশযান", "The spacecraft went to the moon.", "মহাকাশযানটি চাঁদে গেল।", "rocket", "", "🚀"],
      ["communication", "com-mu-ni-CA-tion", "noun", "যোগাযোগ", "Mobile phones make communication easy.", "মোবাইল যোগাযোগ সহজ করে।", "contact", "", "📡"],
      ["device", "de-VICE", "noun", "যন্ত্র", "A calculator is a useful device.", "ক্যালকুলেটর একটি কাজের যন্ত্র।", "gadget", "", "📱"],
      ["luxury", "LUX-u-ry", "noun", "বিলাসিতা", "A big car is a luxury for many.", "অনেকের কাছে বড় গাড়ি বিলাসিতা।", "", "necessity (প্রয়োজন)", "💎"],
      ["boredom", "BORE-dom", "noun", "একঘেয়েমি", "Reading helps me avoid boredom.", "পড়া আমাকে একঘেয়েমি থেকে বাঁচায়।", "dullness", "excitement", "🥱"]
    ]),
    rulesIntro: "কোনো পরিবর্তন যা অতীতে শুরু হয়ে এখনো প্রভাব রাখছে, তা বলতে Present Perfect (has/have + V3)।",
    rules: [
      { title: "Present Perfect", body: "has/have + ক্রিয়ার V3: কাজটি ঘটেছে আর তার ফল এখনো আছে।", examples: [["The computer has changed our life.", "বদলে দিয়েছে"], ["Mobile phones have made life easy.", "সহজ করেছে"]] },
      { title: "can দিয়ে সক্ষমতা", body: "কী করা সম্ভব বলতে can + মূল ক্রিয়া।", examples: [["We can talk to people far away.", "পারি"], ["People can travel into space.", "পারে"]] }
    ],
    practice: {
      blanks: [
        ["The invention of the ___ has changed our lifestyle.", "computer", ["computer", "pyramid", "bicycle"]],
        ["The ___ brothers built the first aeroplane.", "Wright", ["Wright", "Right", "White"]],
        ["Now people can travel into ___.", "space", ["space", "sea only", "the past"]],
        ["Mobile phones help us talk at a very low ___.", "cost", ["cost", "speed", "sound"]],
        ["Nira uses her parents' ___.", "laptop", ["laptop", "car", "phone only"]],
        ["They agree these inventions are not a ___.", "luxury", ["luxury", "necessity", "danger"]]
      ],
      truefalse: [
        ["The modern wonders are huge buildings.", false, "এগুলো আবিষ্কার, স্থাপনা নয়।"],
        ["Computers are used in almost every sphere of life.", true, ""],
        ["People never dreamed of flying.", false, "পাখির মতো উড়ার স্বপ্ন দেখত।"],
        ["Mobile phones can take photographs.", true, ""]
      ],
      choose: [
        ["Synonym of ‘incredible’ is ___.", "amazing", ["amazing", "boring", "small"], ""],
        ["Opposite of ‘luxury’ is ___.", "necessity", ["necessity", "comfort", "wealth"], ""],
        ["The computer ___ changed our life.", "has", ["has", "have", "is"], ""],
        ["Mobile phones ___ made communication easy.", "have", ["have", "has", "was"], ""],
        ["A ‘device’ is ___.", "a machine or tool", ["a machine or tool", "a building", "a feeling"], ""],
        ["We ___ talk to people in other countries by phone.", "can", ["can", "cannot ever", "did not"], ""]
      ],
      order: ["The computer has changed our lifestyle.", "People can travel into space.", "Mobile phones are very handy.", "These inventions are not a luxury."],
      short: [
        ["How has the computer changed our life?", "We use it for study, work, communication and fun.", "পড়া, কাজ, যোগাযোগ, বিনোদন।"],
        ["Who built the first aeroplane?", "The Wright brothers.", "রাইট ভাইয়েরা।"],
        ["Name two functions of a mobile phone.", "Making calls and taking photographs.", "কল আর ছবি তোলা।"],
        ["Which modern wonder surprises you most? Why?", "The mobile phone, because it does so many things. (নিজের উত্তর)", ""]
      ],
      write: { prompt: "তোমাকে সবচেয়ে অবাক করে এমন একটা আবিষ্কার নিয়ে ৪টি বাক্য লেখো।", model: ["The internet surprises me the most.", "I can learn anything from it.", "I can talk to my uncle in Italy every week.", "But we should use it carefully and wisely."], help: "… surprises me the most. / I can … / We should …" }
    },
    tip: "বাসায় কোন কোন আধুনিক যন্ত্র আছে তার তালিকা শিশু ইংরেজিতে বানাক, আর প্রতিটির একটা করে কাজ লিখুক। সাথে স্ক্রিন-টাইমের নিয়মও আলোচনা করুন।"
  };
})();

// নবম-দশম শ্রেণি · English For Today (এনসিটিবি, ২০২৫ সংশোধিত সংস্করণ): ১৬টি ইউনিটের আলাদা নোট।
// ইউনিট ও পাঠের নাম পাঠ্যবইয়ের সূচি অনুযায়ী; সারাংশ, শব্দার্থ, প্রশ্ন ও নমুনা উত্তর প্রশ্নপাঠের নিজস্ব লেখা।
// পাঠ্যবইয়ের গল্প-কবিতা হুবহু তোলা হয়নি; মূল পাঠ পাঠ্যবই থেকেই পড়তে হবে।
(() => {
  if (!SUBJECTS.eft) SUBJECTS.eft = { name: "English For Today (ইউনিটভিত্তিক)", en: "English For Today" };
  if (!SUBJECTS_BY_CLASS.c9.includes("eft")) {
    const at = SUBJECTS_BY_CLASS.c9.indexOf("english2");
    SUBJECTS_BY_CLASS.c9.splice(at >= 0 ? at + 1 : SUBJECTS_BY_CLASS.c9.length, 0, "eft");
  }
  const m = sscM, s = sscS;
  const u = (number, id, chapter, body) => ({ id, number, subjectId: "eft", chapter, source: SSC_BOOK("English For Today"), ...body });
  const vocab = (rows) => ({ title: "Word bank · শব্দভান্ডার", headings: ["Word", "Meaning", "বাংলা"], rows });
  const lessons = (rows) => ({ title: "Lessons at a glance · পাঠ এক নজরে", headings: ["Lesson", "Text / Writer", "মূল বিষয়"], rows });

  sscRegister(sscBalance([
    u(1, "eft9-sense-of-self", "Unit 1 · Sense of Self", {
      goal: "নিজের পরিচয়, সমাজ-সংস্কৃতির প্রতি দায়িত্ব এবং মানুষ ও প্রকৃতির সম্পর্ক নিয়ে তিনটি সাহিত্যপাঠ (দুটি গল্প, একটি কবিতা) বুঝে প্রশ্নের উত্তর, শব্দার্থ ও মতামত লিখতে পারা।",
      keyPoints: [
        "Lesson 1 · ‘Mr. Moti’ (Rahad Abir): ১৯৭১ সালের যুদ্ধের সময়ের এক গ্রামীণ পরিবারের গল্প। সতেরো বছরের আমিন যুদ্ধে যাওয়ার সিদ্ধান্ত নেয়; তার বিধবা মা সোনাভান একা হয়ে পড়েন। আমিনের পোষা মোরগ ‘মতি’ মায়ের কাছে ছেলের স্মৃতি ও ভালোবাসার প্রতীক হয়ে ওঠে। মোরগটির মৃত্যুর পর মায়ের নিঃসঙ্গতা চরমে পৌঁছায়।",
        "‘Mr. Moti’-র শিক্ষা: মা-সন্তানের গভীর বন্ধন, যুদ্ধের মানবিক মূল্য, গ্রামীণ জীবনের সংস্কৃতি (হাটবার, হাঁস-মুরগি পালন, মোরগ লড়াই) এবং মানুষ ও প্রাণীর আন্তঃসম্পর্ক।",
        "Lesson 2 · ‘Girl’ (Jamaica Kincaid): ক্যারিবীয় দ্বীপের এক মা মেয়েকে একটানা উপদেশ দিচ্ছেন — কাপড় ধোয়া, রান্না, সেলাই, আচরণ কেমন হবে। গল্পটি প্রায় একটি দীর্ঘ বাক্যে লেখা; এতে সমাজ মেয়েদের কাছে কী প্রত্যাশা করে আর মেয়ের নিজস্ব কণ্ঠ কতটা চাপা পড়ে, তা ফুটে ওঠে।",
        "Lesson 3 · ‘O Me! O Life!’ (Walt Whitman): কবি জীবনের ব্যর্থতা, অর্থহীনতা আর চারপাশের হতাশা নিয়ে প্রশ্ন তোলেন — ‘এত কিছুর মধ্যে আমার জীবনের মূল্য কী?’ উত্তরে বলেন, তুমি যে বেঁচে আছ এবং জীবনের মহান নাটকে নিজের একটি ‘চরণ’ (verse) যোগ করতে পারো — এটাই জীবনের অর্থ।",
        "এ ইউনিটে বিতর্কের বিষয়: “Man is known by his work, not by his looks.” পক্ষে যুক্তি: কাজই মানুষের পরিচয় গড়ে, চেহারা ক্ষণস্থায়ী; উদাহরণসহ লিখলে নম্বর বেশি।",
        "লেখার দক্ষতা: গল্প থেকে সাংস্কৃতিক শব্দ (haat, coop, lungi, veranda) খুঁজে সংলাপ তৈরি এবং মা-সন্তান সম্পর্ক নিয়ে মতামত লেখা।"
      ],
      tables: [
        lessons([["1", "Mr. Moti — Rahad Abir", "যুদ্ধ, মায়ের একাকিত্ব, পোষা মোরগের প্রতীক"], ["2", "Girl — Jamaica Kincaid", "মেয়েদের ওপর সামাজিক প্রত্যাশা"], ["3", "O Me! O Life! — Walt Whitman", "জীবনের অর্থ খোঁজা"]]),
        vocab([["coop", "a cage for poultry", "হাঁস-মুরগির খাঁচা"], ["cockerel", "a young male chicken", "বাচ্চা মোরগ"], ["haat", "village market day", "হাট"], ["stubbornness", "refusal to change one's mind", "একগুঁয়েমি"], ["forlorn", "sad and lonely", "নিঃসঙ্গ, বিষণ্ণ"], ["recurring", "happening again and again", "বারবার ঘটে এমন"], ["sordid", "dirty or immoral", "নোংরা, হীন"], ["identity", "who or what one is", "পরিচয়"]])
      ],
      example: { prompt: "Answer in your own words: Is the writer of ‘Mr. Moti’ comparing the son with the rooster? Why?",
        steps: ["Yes, indirectly. Ameen loves the cockerel Moti, and after he leaves for the war, Moti becomes the mother’s only living link with her son.", "Sonabhan protects Moti as if he were her child — she even refuses to lend him for cockfighting, saying he is her son.", "So the rooster stands for Ameen; Moti’s death deepens her fear and loneliness about her absent son."] },
      commonMistake: "Whitman-এর কবিতার উত্তর ‘life is meaningless’ লিখলে ভুল। কবি প্রশ্ন তোলেন হতাশা নিয়ে, কিন্তু উত্তর আশাবাদী — বেঁচে থাকা ও নিজের অবদান রাখাই জীবনের মূল্য।",
      mcq: [
        m("Who wrote the story ‘Mr. Moti’?", ["Rahad Abir", "Jamaica Kincaid", "Walt Whitman", "Zahir Raihan"], 0, "Bangladeshi writer Rahad Abir."),
        m("In ‘Mr. Moti’, Moti is —", ["a cockerel", "a dog", "a duck", "Ameen’s friend"], 0, "Ameen’s 12-week-old cockerel."),
        m("Ameen decides to go —", ["to war", "abroad for a job", "to a city college", "to a boat race"], 0, "He announces he will join the war."),
        m("Sonabhan is Ameen’s —", ["mother", "sister", "aunt", "neighbour"], 0, "She raised him alone."),
        m("The war referred to in ‘Mr. Moti’ is —", ["the Liberation War of 1971", "the First World War", "the Second World War", "a village fight"], 0, "The story is set in Bangladesh in 1971."),
        m("Why does Sonabhan refuse to lend Moti for cockfighting?", ["She treats him like her son", "He is too small", "She needs money", "He is sick"], 0, "She says Moti is her son."),
        m("‘Girl’ is mostly written as —", ["a long series of instructions from a mother", "a poem in stanzas", "a play with many characters", "a letter to a friend"], 0, "Almost one long sentence of advice."),
        m("The writer of ‘Girl’ is —", ["Jamaica Kincaid", "Kate Chopin", "Maria Edgeworth", "Ella Wheeler Wilcox"], 0, "A Caribbean-American writer."),
        m("‘O Me! O Life!’ was written by —", ["Walt Whitman", "Robert Frost", "Charles Kingsley", "Ralph Hodgson"], 0, "American poet Walt Whitman."),
        m("According to Whitman, the answer to life’s question is that —", ["you exist and can add your own verse", "life is useless", "only the rich are happy", "we should stop asking"], 0, "Life and identity themselves give meaning."),
        m("The word ‘forlorn’ means —", ["sad and lonely", "happy and excited", "angry", "brave"], 0, "নিঃসঙ্গ, বিষণ্ণ।"),
        m("The main idea of the unit ‘Sense of Self’ is —", ["understanding our identity and responsibilities", "learning to cook", "travelling abroad", "playing games"], 0, "Self, society and nature.")
      ],
      short: [
        s("What do you think about the mother-son relationship in ‘Mr. Moti’? (Write 4–5 sentences)", 5, "The relationship between Sonabhan and Ameen is deep and tender. She raised him alone after her husband’s death, and she worries all night when he decides to go to war. She sees her dead husband’s looks and stubbornness in him and still wants to hold him like a baby. When he leaves, she pours her love into his cockerel Moti. The story shows that a mother’s love is selfless and her loneliness is one of the hidden costs of war.", ["Content", "Language"]),
        s("Write a short note on the theme of ‘Girl’.", 3, "‘Girl’ shows how society shapes a girl’s life through endless rules about housework, manners and reputation. The mother’s voice dominates, while the girl can hardly speak. It makes us think about gender roles and a girl’s right to form her own identity.", ["Theme", "Expression"])
      ]
    }),

    u(2, "eft9-climate-change", "Unit 2 · Climate Change", {
      goal: "নদীভাঙন, পরিবেশদূষণ, মানুষের কর্মকাণ্ড ও জলবায়ুর সম্পর্ক, ঘূর্ণিঝড়ের অভিজ্ঞতা এবং পরিবেশ রক্ষার উপায় নিয়ে পাঠগুলো বুঝে উত্তর, সারাংশ, পত্রিকায় চিঠি ও স্লোগান লিখতে পারা।",
      keyPoints: [
        "Lesson 1 · The Greed of the Mighty Rivers: সিরাজগঞ্জ শহর রক্ষা বাঁধের বস্তিতে থাকা মেহেরজান একসময় জমি, গবাদিপশু ও সংসার নিয়ে সুখী ছিলেন। যমুনার ভাঙন ধীরে ধীরে সব কেড়ে নেয়; শেষ বর্ষায় ঘরটুকুও। নদীভাঙন কীভাবে মানুষকে ‘জলবায়ু উদ্বাস্তু’ করে, তার মানবিক ছবি।",
        "Lesson 2 · Environmental Pollution: বাংলাদেশে বায়ু, মাটি ও পানিদূষণ বাড়ছে; শহরের মানুষ সবচেয়ে বেশি ভুক্তভোগী। অপরিকল্পিত শিল্পায়ন, যানবাহনের ধোঁয়া, ইটভাটা, শিল্পবর্জ্য ও পলিথিন প্রধান কারণ।",
        "Lesson 3 · Man and Climate: মানুষ সূর্যের বিকিরণ বা পৃথিবীর কক্ষপথ বদলাতে পারে না, কিন্তু গ্রিনহাউস গ্যাস নিয়ন্ত্রণ করতে পারে। গত শতাব্দীতে জীবাশ্ম জ্বালানি পোড়ানো ও বন উজাড়ে কার্বন ডাইঅক্সাইড আশঙ্কাজনক হারে বেড়েছে; গাছ কার্বন ডাইঅক্সাইড শোষণ করে পরিবেশ বাঁচায়।",
        "Lesson 4 · The Wheel of Cyclone: অমিতাভ ঘোষের ‘The Great Derangement’ থেকে নেওয়া অংশ। ১৯৭৮ সালের মার্চে দিল্লিতে হঠাৎ শিলাবৃষ্টি ও ঘূর্ণিঝড় (টর্নেডো) লেখককে কাছ থেকে ছুঁয়ে যায়; এ অভিজ্ঞতা থেকে প্রকৃতির অস্বাভাবিক ও অপ্রত্যাশিত আচরণের কথা উঠে আসে।",
        "Lesson 5 · A Friend of the Earth: পৃথিবী বাঁচাতে প্রত্যেকের দায়িত্ব — Reduce (অপচয় কমানো), Reuse (পুনর্ব্যবহার), Recycle (পুনঃপ্রক্রিয়াজাতকরণ)। বিদ্যুৎ ও পানি সাশ্রয়, কাপড়ের ব্যাগ ব্যবহার, পুরোনো কাগজ ও বোতল পুনর্ব্যবহার এর উদাহরণ।",
        "লেখার কাজ: পরিবেশদূষণ নিয়ে পত্রিকার সম্পাদককে চিঠি, ‘Save Earth’ ধরনের পোস্টারের স্লোগান, বিতর্ক (“Man is responsible for climate change”) ও রোল-প্লে।"
      ],
      tables: [
        lessons([["1", "The Greed of the Mighty Rivers", "যমুনার ভাঙনে মেহেরজানের সর্বস্ব হারানো"], ["2", "Environmental Pollution", "বায়ু, মাটি, পানিদূষণের কারণ"], ["3", "Man and Climate", "গ্রিনহাউস গ্যাস ও মানুষের দায়"], ["4", "The Wheel of Cyclone — Amitav Ghosh", "দিল্লির আকস্মিক ঘূর্ণিঝড়ের অভিজ্ঞতা"], ["5", "A Friend of the Earth", "Reduce, Reuse, Recycle"]]),
        vocab([["erosion", "wearing away of land by water", "ভাঙন, ক্ষয়"], ["embankment", "a raised bank to stop flooding", "বাঁধ"], ["devour", "to eat or destroy completely", "গ্রাস করা"], ["indiscriminate", "done without careful choice", "নির্বিচার"], ["emission", "release of gas or smoke", "নির্গমন"], ["deforestation", "cutting down forests", "বন উজাড়"], ["squall", "a sudden violent wind", "দমকা ঝড়"], ["recycle", "to process used things for reuse", "পুনঃপ্রক্রিয়াজাত করা"]])
      ],
      example: { prompt: "Write a short letter to the editor of a daily newspaper about air pollution in your city (main body only).",
        steps: ["Opening: I would like to draw the attention of the authorities to the alarming level of air pollution in our city.", "Causes and effects: Smoke from old vehicles, brick kilns and open construction sites fills the air with dust and harmful gases; children and older people suffer from asthma and lung diseases.", "Suggestions: Unfit vehicles should be removed, brick kilns moved away from homes, construction sites covered and more trees planted. I hope the authorities will take quick action."] },
      commonMistake: "‘The Wheel of Cyclone’-এ ঘটনাটি বাংলাদেশের নয় — লেখক অমিতাভ ঘোষ ১৯৭৮ সালে দিল্লিতে এ অভিজ্ঞতার মুখোমুখি হন।",
      mcq: [
        m("Where does Meherjan live now?", ["In a slum on the Sirajganj Town Protection Embankment", "In a village in Rangpur", "In Dhaka city", "On a char in the Padma"], 0, "Lesson 1."),
        m("Which river took away Meherjan’s land?", ["The Jamuna", "The Padma", "The Meghna", "The Karnaphuli"], 0, "River erosion of the Jamuna."),
        m("‘Erosion’ means —", ["wearing away of land", "growth of trees", "heavy rainfall", "building a road"], 0, "ভাঙন বা ক্ষয়।"),
        m("Who are the worst sufferers of pollution in Bangladesh according to Lesson 2?", ["Urban dwellers", "Fishermen at sea", "Hill people only", "Farmers only"], 0, "City people suffer most."),
        m("According to ‘Man and Climate’, humans can control —", ["the increase of greenhouse gases", "the sun’s radiation", "the earth’s orbit", "the moon"], 0, "We cannot change the sun or orbit."),
        m("Which gas has increased alarmingly in the last hundred years?", ["Carbon dioxide", "Oxygen", "Helium", "Nitrogen"], 0, "Due to burning fossil fuels."),
        m("‘The Wheel of Cyclone’ is taken from a book by —", ["Amitav Ghosh", "Rahad Abir", "APJ Abdul Kalam", "Kate Chopin"], 0, "From ‘The Great Derangement’."),
        m("Where did the writer face the storm in ‘The Wheel of Cyclone’?", ["North Delhi", "Chattogram", "Kolkata", "Cox’s Bazar"], 0, "In March 1978."),
        m("The three Rs to save the earth are —", ["Reduce, Reuse, Recycle", "Read, Write, Repeat", "Run, Rest, Return", "Rain, River, Road"], 0, "Lesson 5."),
        m("Which is an example of ‘reuse’?", ["Using an old jar to keep pens", "Throwing bottles away", "Burning plastic", "Leaving lights on"], 0, "Using something again."),
        m("‘Devour’ means —", ["to destroy completely", "to protect", "to plant", "to clean"], 0, "গ্রাস করা।"),
        m("Trees help the environment mainly by —", ["absorbing carbon dioxide", "producing smoke", "increasing heat", "blocking rain"], 0, "They take in CO₂ and give oxygen.")
      ],
      short: [
        s("Write a summary of ‘The Greed of the Mighty Rivers’ (about 60 words).", 5, "Meherjan once had a happy family, land and cattle, but the erosion of the Jamuna gradually swallowed everything. Her husband and family members died, and in the last monsoon the river took her house too. Now she lives in a slum on the Sirajganj embankment. Her story shows how river erosion turns ordinary people into homeless climate victims.", ["Main points", "Own words"]),
        s("Write three slogans for a poster on saving the environment.", 3, "1. Plant a tree, breathe free. 2. Reduce, reuse, recycle — save our only planet. 3. Say no to plastic, say yes to life.", ["Three slogans"])
      ]
    }),

    u(3, "eft9-pastimes", "Unit 3 · Pastimes", {
      goal: "অবসর বিনোদনের ধরন, প্রজন্মভেদে এর পরিবর্তন, জরিপের চার্ট পড়া এবং সংলাপ, বিতর্ক ও অনুচ্ছেদে মত প্রকাশ করতে পারা।",
      keyPoints: [
        "Lesson 1 · Have You any Favourite Pastime?: দুই বন্ধু তিয়া ও অনুশার সংলাপ। অনুশার প্রিয় অবসর জিমে যাওয়া ও খেলাধুলা — সে ফিট থাকতে চায়; তিয়া বই পড়তে ও ইয়োগা নিয়ে জানতে ভালোবাসে। Pastime মানে অবসরে আনন্দের জন্য করা কাজ।",
        "Lesson 2 · Reading Really Helps!: লন্ডন অলিম্পিকের দুই কিংবদন্তি সাঁতারু মাইকেল ফেলপস ও দৌড়বিদ উসাইন বোল্টকে নিয়ে লেখা পড়ে কে বেশি সেরা — এ নিয়ে বিতর্ক। পড়া কীভাবে জ্ঞান ও আলোচনার রসদ জোগায়, তা দেখানো হয়েছে।",
        "Lesson 3 · Change in Pastime: যুক্তরাজ্যের পাখি সংরক্ষণ সংস্থা আরএসপিবির জরিপ — গাছে চড়া, কনকার খেলা, পাখিকে খাওয়ানোর মতো বাইরের খেলা কমে যাচ্ছে; ৩৪ বছরের কম বয়সীরা ৫৫ বছরের বেশি বয়সীদের তুলনায় এমন অভিজ্ঞতা অনেক কম মনে করতে পারেন।",
        "Lesson 4 · Change in Pastimes in Bangladesh: তিয়া ও অনুশা নবম-দশম শ্রেণির ১২০ জন শিক্ষার্থীর (প্রতি শ্রেণিতে ৬০) অবসর অভ্যাস নিয়ে জরিপ করে চার্টে উপস্থাপন করে। চার্ট পড়ে শতাংশ তুলনা করা ও বর্ণনা লেখা এ পাঠের দক্ষতা।",
        "Lesson 5 · Pastimes Vary: সময়, প্রযুক্তি ও নগরায়ণের কারণে অবসর বিনোদন প্রজন্ম থেকে প্রজন্মে বদলায় — খোলা মাঠ কমে যাওয়া, স্যাটেলাইট টিভি, কম্পিউটার ও মোবাইলের প্রভাবে মাঠের খেলা ও পাড়া-প্রতিবেশীর আড্ডা কমেছে।",
        "লেখা ও বলা: নিজের প্রিয় অবসর নিয়ে অনুচ্ছেদ, চার্টের বর্ণনা (‘The chart shows that…’) এবং ‘Indoor games vs outdoor games’ বিতর্ক।"
      ],
      tables: [
        lessons([["1", "Have You any Favourite Pastime?", "তিয়া-অনুশার সংলাপ: জিম, খেলাধুলা, পড়া"], ["2", "Reading Really Helps!", "ফেলপস বনাম বোল্ট বিতর্ক"], ["3", "Change in Pastime", "আরএসপিবি জরিপ: বাইরের খেলা কমছে"], ["4", "Change in Pastimes in Bangladesh", "শ্রেণিকক্ষের জরিপ ও চার্ট"], ["5", "Pastimes Vary", "সময়, প্রযুক্তি ও নগরায়ণের প্রভাব"]]),
        vocab([["pastime", "an activity done for pleasure", "অবসর বিনোদন"], ["fit", "healthy and strong", "সুস্থ-সবল"], ["decline", "decrease", "হ্রাস"], ["survey", "collecting opinions or data", "জরিপ"], ["recall", "remember", "মনে করা"], ["urbanisation", "growth of towns and cities", "নগরায়ণ"], ["incredible", "hard to believe; amazing", "অবিশ্বাস্য"], ["equity", "fairness, equal share", "সমতা"]])
      ],
      example: { prompt: "Describe a chart: In a class survey, 40% students like reading, 30% games, 20% watching TV and 10% gardening. Write 3–4 sentences.",
        steps: ["The chart shows the favourite pastimes of the students of a class.", "Reading is the most popular pastime, liked by 40% of the students, followed by games at 30%.", "Watching TV is chosen by 20%, while gardening is the least popular pastime with only 10%.", "Overall, students prefer reading and games to other activities."] },
      commonMistake: "চার্ট বর্ণনায় শুধু সংখ্যা তালিকা করলে নম্বর কম আসে। তুলনা (most, least, followed by, twice as many) ও উপসংহার বাক্য যোগ করতে হয়।",
      mcq: [
        m("What is Anusha’s favourite pastime in Lesson 1?", ["Going to the gym", "Watching TV", "Gardening", "Fishing"], 0, "She goes twice a week."),
        m("Why does Anusha like sports?", ["She wants to be fit", "She wants to be rich", "Her teacher forces her", "She dislikes reading"], 0, "To stay healthy."),
        m("Michael Phelps is famous as a —", ["swimmer", "sprinter", "cricketer", "footballer"], 0, "Olympic swimming legend."),
        m("Usain Bolt is famous as a —", ["sprinter", "swimmer", "boxer", "tennis player"], 0, "Fastest runner."),
        m("The survey in Lesson 3 was conducted by —", ["the RSPB", "UNESCO", "the WHO", "BRAC"], 0, "Royal Society for the Protection of Birds."),
        m("According to the RSPB survey, traditional outdoor pastimes are —", ["in decline", "increasing", "unchanged", "banned"], 0, "Younger people recall fewer such experiences."),
        m("In Tiya and Anusha’s survey, how many students were there in total?", ["120", "60", "30", "100"], 0, "60 in class 9 and 60 in class 10."),
        m("‘Pastime’ means —", ["an activity for pleasure in free time", "a past event", "a working hour", "a time table"], 0, "অবসর বিনোদন।"),
        m("Which factor is NOT mentioned as changing pastimes?", ["Seasons of mango", "Time", "Technology", "Urbanisation"], 0, "Lesson 5 names time, technology and urbanisation."),
        m("‘Decline’ is closest in meaning to —", ["decrease", "increase", "decide", "describe"], 0, "হ্রাস পাওয়া।"),
        m("Playing in open fields has become less common mainly because of —", ["lack of open spaces in cities", "more rivers", "more schools", "less homework"], 0, "Urbanisation reduces fields."),
        m("A chart description should mainly include —", ["comparison of data", "only your feelings", "a poem", "a dialogue"], 0, "Compare highest, lowest and trends.")
      ],
      short: [
        s("Write a paragraph on ‘Your favourite pastime’ (about 80 words).", 6, "My favourite pastime is gardening. Every afternoon after school, I spend some time in the small garden on our rooftop. I water the plants, remove weeds and loosen the soil. I grow roses, marigolds, chillies and tomatoes. Watching a seed grow into a plant gives me great joy and patience. Gardening also keeps me active and away from too much screen time. Sometimes I share vegetables with neighbours. I believe this pastime has taught me to love nature and to take care of living things.", ["Content", "Organisation", "Language"]),
        s("How do pastimes vary from generation to generation? Answer in 3–4 sentences.", 4, "Pastimes change with time, technology and the environment. Our grandparents played outdoor games in open fields and visited neighbours, but cities now have few open spaces. Television, computers and mobile phones have brought indoor and online entertainment. So the younger generation spends more free time indoors than the older generation did.", ["Factors", "Examples"])
      ]
    }),

    u(4, "eft9-events-festivals", "Unit 4 · Events and Festivals", {
      goal: "মা দিবস, মে দিবস, আন্তর্জাতিক মাতৃভাষা দিবস, স্বাধীনতা দিবস ও পহেলা বৈশাখের ইতিহাস ও তাৎপর্য বুঝে প্রশ্নের উত্তর, অনুচ্ছেদ ও রচনা লিখতে পারা।",
      keyPoints: [
        "Lesson 1 · Mother’s Day: মায়ের প্রতি ভালোবাসা ও কৃতজ্ঞতা জানানোর দিন; শোনার পাঠ (listening) থেকে প্রশ্ন আসে। প্রাচীন গ্রিক পুরাণে দেবতাদের মা রিয়া এবং আধুনিক মা দিবসের প্রচলনে আমেরিকান লেখক জুলিয়া ওয়ার্ড হাওয়ের মতো ব্যক্তিত্বের নাম আসে।",
        "Lesson 2 · May Day: ১ মে আন্তর্জাতিক শ্রমিক দিবস। শিল্পবিপ্লবের পর শ্রমিকদের ১৪–১৬ ঘণ্টা খাটানো হতো। ১৮৮৬ সালের ১ মে শিকাগোর ম্যাককরমিক হারভেস্টিং মেশিন কোম্পানির শ্রমিকসহ অনেকে আট ঘণ্টা কর্মদিবসের দাবিতে ধর্মঘট করেন; পুলিশের হামলায় হতাহত হন। তাঁদের ত্যাগ স্মরণে দিনটি পালিত হয়।",
        "Lesson 3 · International Mother Language Day-1: ১৯৪৮ সালের ২১ মার্চ পাকিস্তানের গভর্নর জেনারেল জিন্নাহ উর্দুকে একমাত্র রাষ্ট্রভাষা ঘোষণা দিলে ভাষা আন্দোলনের বীজ বপন হয়। ১৯৫২ সালের ২১ ফেব্রুয়ারি বাংলার মর্যাদার দাবিতে ছাত্র-জনতার মিছিলে গুলিতে শহিদ হন সালাম, বরকত, রফিক, জব্বারসহ অনেকে।",
        "Lesson 4 · International Mother Language Day-2: ২১ ফেব্রুয়ারি শহিদ দিবস; প্রভাতফেরি, খালি পায়ে শহিদ মিনারে ফুল দেওয়া, কালো ব্যাজ পরা। ১৯৯৯ সালের ১৭ নভেম্বর ইউনেসকো দিনটিকে আন্তর্জাতিক মাতৃভাষা দিবস ঘোষণা করে; ২০০০ সাল থেকে বিশ্বজুড়ে পালিত হচ্ছে।",
        "Lesson 5 · Independence Day: ২৬ মার্চ স্বাধীনতা দিবস, জাতীয় ছুটি। দিনের শুরু ৩১ বার তোপধ্বনিতে; রাষ্ট্রপতি ও প্রধানমন্ত্রী সাভারের জাতীয় স্মৃতিসৌধে পুষ্পস্তবক অর্পণ করেন; কুচকাওয়াজ, আলোকসজ্জা ও সাংস্কৃতিক অনুষ্ঠান হয়।",
        "Lesson 6 · Pahela Boishakh: বাংলা নববর্ষের প্রথম দিন; ধর্ম-বর্ণনির্বিশেষে সবার উৎসব। বৈশাখী মেলা, পান্তা-ভাত ও নানা ঐতিহ্যবাহী খাবার, হালখাতা এবং বর্ণাঢ্য শোভাযাত্রা এর অংশ। দিনটি নতুন আশা নিয়ে জীবন শুরুর অনুপ্রেরণা দেয়।"
      ],
      tables: [
        lessons([["1", "Mother’s Day", "মায়ের প্রতি শ্রদ্ধা (listening)"], ["2", "May Day", "১৮৮৬ শিকাগো, আট ঘণ্টা কর্মদিবস"], ["3–4", "International Mother Language Day", "১৯৫২-র ভাষা আন্দোলন, ইউনেসকোর স্বীকৃতি (১৯৯৯)"], ["5", "Independence Day", "২৬ মার্চ, ৩১ বার তোপধ্বনি, স্মৃতিসৌধ"], ["6", "Pahela Boishakh", "বাংলা নববর্ষ, অসাম্প্রদায়িক উৎসব"]]),
        vocab([["commemorate", "to remember and honour", "স্মরণ করা"], ["martyr", "a person who dies for a cause", "শহিদ"], ["tribute", "an act of respect", "শ্রদ্ধাঞ্জলি"], ["wreath", "a ring of flowers", "পুষ্পস্তবক"], ["fervour", "strong feeling, enthusiasm", "উদ্দীপনা"], ["strike", "refusing to work as a protest", "ধর্মঘট"], ["irrespective of", "without considering", "নির্বিশেষে"], ["procession", "a group moving in a line", "শোভাযাত্রা, মিছিল"]])
      ],
      example: { prompt: "Write a paragraph on ‘International Mother Language Day’ (key sentences).",
        steps: ["21 February is a memorable day in our history and is observed as International Mother Language Day.", "In 1952 students and common people came out in processions demanding Bangla as a state language, and many of them were shot dead.", "On this day people go barefoot to the Shaheed Minar, place wreaths and wear black badges.", "In 1999 UNESCO declared 21 February International Mother Language Day, so now the whole world honours the right to one’s mother tongue."] },
      commonMistake: "জিন্নাহর উর্দু-ঘোষণা ১৯৫২ সালে নয়, ১৯৪৮ সালের ২১ মার্চ; আর ইউনেসকোর ঘোষণা ১৭ নভেম্বর ১৯৯৯।",
      mcq: [
        m("May Day is observed on —", ["1 May", "21 February", "26 March", "14 April"], 0, "International Workers’ Day."),
        m("The workers’ main demand in 1886 was —", ["an eight-hour workday", "free housing", "a new factory", "longer holidays only"], 0, "They worked 14–16 hours."),
        m("The May Day events took place in —", ["Chicago", "London", "Paris", "New York"], 0, "At the McCormick Harvesting Machine Company area."),
        m("Who declared Urdu as the only state language on 21 March 1948?", ["Mohammad Ali Jinnah", "Ayub Khan", "Liaquat Ali Khan", "Iskander Mirza"], 0, "Governor General of Pakistan."),
        m("UNESCO declared 21 February as International Mother Language Day in —", ["1999", "1952", "1971", "2000"], 0, "On 17 November 1999."),
        m("On Shaheed Dibosh people usually go to the Shaheed Minar —", ["barefoot", "by car only", "at midnight only", "wearing white caps"], 0, "In barefoot processions."),
        m("Independence Day begins with a —", ["31-gun salute", "21-gun salute", "boat race", "fireworks show"], 0, "Lesson 5."),
        m("The President and the Prime Minister place wreaths at the —", ["National Mausoleum at Savar", "Lalbagh Fort", "Shaheed Minar only", "Parliament House"], 0, "On 26 March morning."),
        m("Pahela Boishakh is the —", ["first day of the Bangla new year", "last day of Ramadan", "day of victory", "language day"], 0, "বাংলা নববর্ষ।"),
        m("Pahela Boishakh is celebrated —", ["irrespective of religion and ethnicity", "only by farmers", "only in Dhaka", "only by students"], 0, "A universal Bangalee festival."),
        m("‘Commemorate’ means —", ["to remember and honour", "to forget", "to celebrate a birthday", "to complain"], 0, "স্মরণ করা।"),
        m("‘Fervour’ means —", ["enthusiasm", "fear", "fever", "failure"], 0, "উদ্দীপনা।")
      ],
      short: [
        s("Why is May Day observed? Answer in 3–4 sentences.", 4, "May Day is observed to remember the struggle and sacrifice of working people for an eight-hour workday. After the Industrial Revolution, workers had to work fourteen to sixteen hours a day. On 1 May 1886, workers in Chicago went on strike and some were killed in police attacks. Their sacrifice is remembered every year on 1 May as International Workers’ Day.", ["Reason", "History"]),
        s("Write five sentences about how Pahela Boishakh is celebrated in Bangladesh.", 5, "Pahela Boishakh is the first day of the Bangla year and a public holiday. People wear traditional dresses like sharee and panjabi. Colourful processions and fairs are held across the country. Many people enjoy panta bhat and traditional food, and businessmen open new account books called halkhata. People of all religions join the celebration with joy and hope.", ["Five relevant sentences"])
      ]
    }),

    u(5, "eft9-problems-around-us", "Unit 5 · Problems Around Us", {
      goal: "অতিরিক্ত জনসংখ্যা, খাদ্য ও বাসস্থানের সংকট, বাল্যবিবাহ এবং দক্ষ জনশক্তির প্রয়োজনীয়তা নিয়ে পাঠ বুঝে সমস্যা-সমাধান আলোচনা, গল্প বর্ণনা ও চার্ট পড়তে পারা।",
      keyPoints: [
        "Lesson 1 · The Ferry Boat: জামিল ক্লাসে বলে, হাটবারে অতিরিক্ত যাত্রী আর মালপত্র নিয়ে একটি খেয়ানৌকা নদীর মাঝে ডুবে যায়। মাঝির নিষেধ মানেনি কেউ — অতিরিক্ত মানুষ কীভাবে দুর্ঘটনা ঘটায়, তা থেকে জনসংখ্যা সমস্যার আলোচনা শুরু।",
        "Lesson 2 · Are We Too Many?: শান্তি বড়ুয়ার প্রশ্ন — বাসস্ট্যান্ড, রেলস্টেশন, লঞ্চঘাটে উপচে পড়া ভিড়, বাস-ট্রেনের ছাদে যাত্রা — দেশে কি সত্যিই মানুষ বেশি? শিক্ষক আয়তনের তুলনায় জনসংখ্যার চাপ (ঘনত্ব) বুঝিয়ে প্রকল্পকাজ দেন।",
        "Lesson 3 · Our Food and Shelter: জনসংখ্যা দ্বিগুণ হলে খাদ্য ও বাসস্থানের সংকট তীব্র হবে। নতুন ধানের জাতে উৎপাদন বাড়লেও জনসংখ্যা বৃদ্ধির হারের সঙ্গে তাল মেলানো কঠিন; ঘরবাড়ি ও রাস্তা বানাতে কৃষিজমি কমছে।",
        "Lesson 4 · The Story of Lipi: রংপুরের ১৪ বছরের লিপি নবম শ্রেণির মেধাবী ছাত্রী, পাঁচ ভাইবোনের বড়। দারিদ্র্যের কারণে তার বাল্যবিবাহ হয়, পড়াশোনা থেমে যায় এবং অল্প বয়সে মা হওয়ায় স্বাস্থ্যঝুঁকিতে পড়ে। বাল্যবিবাহ বন্ধ, সচেতনতা ও ছোট পরিবারই সমাধান।",
        "Lesson 5 · Let’s become skilled workforce: রুমির ভাই রায়হান ভালো ফল করেও পাঁচ তারকা হোটেলের চাকরির সাক্ষাৎকারে ইংরেজি বুঝতে না পারায় ব্যর্থ হয়। জনসংখ্যাকে জনসম্পদে পরিণত করতে ইংরেজি, কম্পিউটার ও কারিগরি দক্ষতা জরুরি।",
        "লেখার কাজ: ‘Overpopulation in Bangladesh’ অনুচ্ছেদ, বাল্যবিবাহের কুফল নিয়ে প্রতিবেদন, সমস্যা ও সমাধানের সংলাপ।"
      ],
      tables: [
        lessons([["1", "The Ferry Boat", "অতিরিক্ত যাত্রীতে নৌকাডুবি"], ["2", "Are We Too Many?", "জনসংখ্যার চাপ ও ভিড়"], ["3", "Our Food and Shelter", "খাদ্য ও বাসস্থানের সংকট"], ["4", "The Story of Lipi", "বাল্যবিবাহের কুফল"], ["5", "Let’s become skilled workforce", "ইংরেজি ও দক্ষতার গুরুত্ব"]]),
        vocab([["overloaded", "carrying too much weight", "অতিরিক্ত বোঝাই"], ["population density", "number of people per unit area", "জনসংখ্যার ঘনত্ব"], ["scarcity", "shortage", "অভাব"], ["shelter", "a place to live", "আশ্রয়, বাসস্থান"], ["consequence", "result", "পরিণতি"], ["child marriage", "marriage before adulthood", "বাল্যবিবাহ"], ["workforce", "people who work", "কর্মশক্তি"], ["skilled", "trained to do something well", "দক্ষ"]])
      ],
      example: { prompt: "Suggest three ways to turn our large population into human resources.",
        steps: ["Ensure quality education for all and stop school dropout, especially of girls.", "Provide technical and vocational training, along with English and ICT skills, so that young people get jobs at home and abroad.", "Stop child marriage and raise awareness about small families and health, so that every child gets proper care."] },
      commonMistake: "জনসংখ্যা মানেই সমস্যা — এমন লিখলে পূর্ণ নম্বর আসে না। পাঠের মূল বার্তা: শিক্ষা ও দক্ষতা দিলে জনসংখ্যা জনসম্পদে পরিণত হয়।",
      mcq: [
        m("Why did the ferry boat sink in Jamil’s story?", ["It was overloaded with people and goods", "There was a storm", "The boatman was asleep", "It hit a ship"], 0, "Too many passengers."),
        m("Who asked ‘Are there really too many people in our country?’", ["Shanti Barua", "Jamil", "Lipi", "Rumi"], 0, "Lesson 2."),
        m("According to Lesson 3, food production cannot keep pace with —", ["population growth", "rainfall", "exports", "rice prices"], 0, "Population grows faster."),
        m("Lipi lived in —", ["Rangpur", "Sylhet", "Khulna", "Barishal"], 0, "A rural school in Rangpur."),
        m("Lipi was the eldest of —", ["five children", "two children", "three children", "seven children"], 0, "Three daughters and two sons."),
        m("Lipi’s education stopped mainly because of —", ["child marriage", "illness", "moving abroad", "failing exams"], 0, "Lesson 4."),
        m("Raihan failed in the job interview because —", ["he could not understand English questions", "he was late", "his result was poor", "he was rude"], 0, "Lesson 5."),
        m("‘Scarcity’ means —", ["shortage", "plenty", "safety", "scared"], 0, "অভাব।"),
        m("Which is a way to control population growth mentioned in the unit?", ["Stopping child marriage", "Building more launches", "Cutting trees", "Closing schools"], 0, "Along with awareness and small families."),
        m("‘Workforce’ means —", ["people who work", "a police force", "a workshop", "a factory machine"], 0, "কর্মশক্তি।"),
        m("Turning population into human resources needs mainly —", ["education and skills", "more crowds", "fewer schools", "more launches"], 0, "Skilled workforce."),
        m("‘Consequence’ is closest in meaning to —", ["result", "reason", "rule", "request"], 0, "পরিণতি।")
      ],
      short: [
        s("What are the bad effects of child marriage? (4 points)", 4, "Child marriage stops a girl’s education, harms her physical and mental health, increases the risk of early pregnancy and maternal death, and keeps the family trapped in poverty because the girl cannot become skilled or earn.", ["Four effects"]),
        s("Why should we learn English? Write 3–4 sentences.", 4, "English is an international language used in higher studies, technology and business. Many jobs at home and abroad require good English. It helps us communicate with people of other countries and access knowledge on the internet. So learning English makes us a skilled workforce.", ["Reasons"])
      ]
    }),

    u(6, "eft9-our-neighbours", "Unit 6 · Our Neighbours", {
      goal: "নেপাল, শ্রীলঙ্কা, মালদ্বীপ, ভারত ও ভুটানের ভূগোল, সংস্কৃতি ও দর্শনীয় স্থান সম্পর্কে পড়ে প্রশ্নের উত্তর, শিরোনাম নির্বাচন, সারাংশ এবং বন্ধুকে ভ্রমণের চিঠি লিখতে পারা।",
      keyPoints: [
        "Lesson 1 · Nepal, the Land of the Everest: ভারত ও চীনের তিব্বতের মাঝে অবস্থিত ছোট পাহাড়ি দেশ; বিশ্বের সর্বোচ্চ শৃঙ্গ এভারেস্ট এখানে। দক্ষিণে উষ্ণ তরাই সমভূমি, উত্তরে হিমালয়। মন্দির, প্রাকৃতিক সৌন্দর্য ও সংস্কৃতির জন্য বিখ্যাত; রাজধানী কাঠমান্ডু।",
        "Lesson 2 · Sri Lanka: The Pearl of the Indian Ocean: ভারত মহাসাগরের দ্বীপরাষ্ট্র; ঐতিহ্যবাহী অভিবাদন ‘আয়ুবোয়ান’ মানে ‘দীর্ঘায়ু হও’। দেশটিকে সেরেনডিপ, সিলন, ‘ভারতের অশ্রুবিন্দু’ ও ‘ভারত মহাসাগরের মুক্তা’ নামে ডাকা হয়; চা, সৈকত ও প্রাচীন ঐতিহ্যের জন্য বিখ্যাত।",
        "Lesson 3 · The Maldives: ভারত মহাসাগরের দ্বীপদেশ; ১১৯৯টি দ্বীপ ২৬টি প্রধান অ্যাটলে বিভক্ত। অ্যাটল হলো আংটির মতো প্রবাল প্রাচীর বা কাছাকাছি প্রবাল দ্বীপের সারি। সমুদ্রপৃষ্ঠের উচ্চতা বাড়লে দেশটি সবচেয়ে ঝুঁকিতে; পর্যটন অর্থনীতির মূল ভিত্তি।",
        "Lesson 4 · India: Unity in Diversity: দক্ষিণ এশিয়ার সবচেয়ে বড় এবং আয়তনে বিশ্বের সপ্তম বৃহত্তম দেশ; জনসংখ্যায় বিশ্বের শীর্ষ দেশগুলোর একটি। নানা ভাষা, ধর্ম, খাবার ও পোশাকের বৈচিত্র্যের মধ্যেও ঐক্য এর বৈশিষ্ট্য; রাজধানী নয়াদিল্লি।",
        "Lesson 5 · Bhutan: The Land of Happiness: হিমালয়ের দক্ষিণ ঢালে অবস্থিত স্থলবেষ্টিত দেশ; সরকারি নাম ‘দ্রুক ইউল’, মানে ‘বজ্র-ড্রাগনের দেশ’। বৌদ্ধ বিশ্বাসভিত্তিক শান্ত সংস্কৃতি; জিডিপির বদলে ‘গ্রস ন্যাশনাল হ্যাপিনেস’ ধারণার জন্য পরিচিত।",
        "লেখার কাজ: ভ্রমণ বিজ্ঞাপন পড়ে আলোচনা, প্রতিটি অনুচ্ছেদের শিরোনাম বাছাই এবং কোনো প্রতিবেশী দেশ ভ্রমণের বর্ণনা দিয়ে বন্ধুকে চিঠি।"
      ],
      tables: [
        { title: "Neighbours at a glance · প্রতিবেশী দেশ এক নজরে", headings: ["Country", "Known as / Feature", "Capital"], rows: [["Nepal", "Land of the Everest; Terai plains", "Kathmandu"], ["Sri Lanka", "Pearl of the Indian Ocean; ‘Ayubowan’", "Sri Jayawardenepura Kotte (commercial: Colombo)"], ["Maldives", "1199 coral islands in 26 atolls", "Malé"], ["India", "Unity in diversity; 7th largest country", "New Delhi"], ["Bhutan", "Druk Yul — land of the thunder dragon", "Thimphu"]] },
        vocab([["sublime", "of great beauty", "অপরূপ"], ["landlocked", "surrounded by land, no sea", "স্থলবেষ্টিত"], ["atoll", "a ring-shaped coral reef or islands", "প্রবাল বলয়দ্বীপ"], ["coral", "hard sea substance made by tiny animals", "প্রবাল"], ["diversity", "variety", "বৈচিত্র্য"], ["heritage", "traditions passed down", "ঐতিহ্য"], ["drench", "to make very wet", "ভিজিয়ে দেওয়া"], ["fierce", "violent, strong", "প্রচণ্ড"]])
      ],
      example: { prompt: "Write the main body of a letter to a friend describing a visit to Nepal (4–5 sentences).",
        steps: ["Last month I visited Nepal with my family, and it was the most beautiful trip of my life.", "From Kathmandu we saw the snow-covered peaks of the Himalayas shining in the morning sun.", "We visited ancient temples and enjoyed the friendly people and their colourful culture.", "The cool air, green hills and mountain views made me feel close to nature. I wish you could join me next time."] },
      commonMistake: "মালদ্বীপের দ্বীপসংখ্যা আর অ্যাটলসংখ্যা গুলিয়ে ফেলা হয় — দ্বীপ ১১৯৯টি, প্রধান অ্যাটল ২৬টি।",
      mcq: [
        m("Nepal is known as the land of —", ["the Everest", "thunder dragon", "pearls", "happiness only"], 0, "Lesson 1."),
        m("Nepal lies between India and —", ["the Tibetan part of China", "Bhutan", "Bangladesh", "Myanmar"], 0, "A small Himalayan country."),
        m("The southern lowland of Nepal is called —", ["the Terai", "the Deccan", "the Barind", "the Thar"], 0, "Tropical plains."),
        m("‘Ayubowan’ means —", ["May you have the gift of long life", "Welcome to the island", "Good night", "Thank you"], 0, "Sri Lankan greeting."),
        m("Which is NOT a name of Sri Lanka?", ["Druk Yul", "Serendip", "Ceylon", "Pearl of the Indian Ocean"], 0, "Druk Yul is Bhutan."),
        m("The Maldives has how many islands?", ["1199", "26", "365", "1000"], 0, "Grouped into 26 atolls."),
        m("An atoll is —", ["a ring-shaped coral reef or chain of islands", "a high mountain", "a desert", "a river delta"], 0, "প্রবাল বলয়দ্বীপ।"),
        m("India is the — largest country in the world by area.", ["seventh", "first", "third", "tenth"], 0, "3,287,590 sq km."),
        m("The theme of the lesson on India is —", ["Unity in Diversity", "Land of Happiness", "Land of the Everest", "Pearl of the Ocean"], 0, "Lesson 4."),
        m("Bhutan’s official name ‘Druk Yul’ means —", ["land of the thunder dragon", "land of rivers", "land of pearls", "land of tea"], 0, "Because of Himalayan storms."),
        m("Bhutan is a — country.", ["landlocked", "island", "coastal", "desert"], 0, "No sea border."),
        m("‘Diversity’ means —", ["variety", "unity", "division", "distance"], 0, "বৈচিত্র্য।")
      ],
      short: [
        s("Why is Sri Lanka called the Pearl of the Indian Ocean?", 3, "Sri Lanka is a beautiful island surrounded by the Indian Ocean. Its sea beaches, green hills, tea gardens and rich ancient heritage make it shine like a pearl in the ocean. That is why it is called the Pearl of the Indian Ocean.", ["Reason", "Expression"]),
        s("Why is the Maldives in danger from climate change?", 3, "The Maldives is made of low-lying coral islands only a little above sea level. As global warming melts ice and raises the sea level, many islands may go under water. So the country is one of the most threatened by climate change.", ["Cause", "Effect"])
      ]
    }),

    u(7, "eft9-people-who-stand-out", "Unit 7 · People Who Stand Out", {
      goal: "শিল্পাচার্য জয়নুল আবেদিন, মূকাভিনয়শিল্পী পার্থ প্রতিম মজুমদার, মাদার তেরেসা ও স্টিভ জবসের জীবন ও অবদান পড়ে প্রশ্নের উত্তর, সংলাপ ও জীবনী-অনুচ্ছেদ লিখতে পারা।",
      keyPoints: [
        "Lesson 1 · Zainul Abedin, The Great Artist (১৯১৪–১৯৭৬): ব্রিটিশ শাসনামলে ১৯৪৩-এর মানবসৃষ্ট দুর্ভিক্ষ নিয়ে আঁকা চিত্রমালা দিয়ে ১৯৪৪ সালে খ্যাতি পান। বাংলাদেশের চারুকলা আন্দোলনের পথিকৃৎ এবং ঢাকার সরকারি আর্ট ইনস্টিটিউটের প্রতিষ্ঠাতা অধ্যক্ষ; ‘শিল্পাচার্য’ নামে পরিচিত।",
        "Lesson 2 · The Art of Silence: বাংলাদেশের মূকাভিনয় (মাইম) শিল্পী পার্থ প্রতিম মজুমদার দেশ-বিদেশে খ্যাতি ও নানা পুরস্কার পেয়েছেন। মূকাভিনয়ে কথা ছাড়া শুধু অঙ্গভঙ্গি ও মুখভাবে গল্প বলা হয় — ‘নীরবতার শিল্প’।",
        "Lesson 3 · The Beginning: ১৯১০ সালের ২৬ আগস্ট মেসিডোনিয়ার স্কোপিয়েতে জন্ম নেন অ্যাগনেস গনক্সা বোজাক্সিউ — পরবর্তী মাদার তেরেসা। ছোটবেলাতেই সেবার ব্রত নিয়ে তিনি সন্ন্যাসিনী হন এবং ভারতে আসেন।",
        "Lesson 4–5 · Love for Humanity: কলকাতার বস্তিতে দরিদ্র শিশুদের পড়ানো দিয়ে শুরু; ১৯৫০ সালে ‘মিশনারিজ অব চ্যারিটি’ প্রতিষ্ঠা। রাস্তায় মৃত্যুপথযাত্রী অসহায়দের জন্য গড়েন ‘নির্মল হৃদয়’ (Pure Heart) আশ্রম। মানবসেবার জন্য ১৯৭৯ সালে শান্তিতে নোবেল পান।",
        "Lesson 6 · The Wizard of Apple: স্টিভ জবস (১৯৫৫–২০১১) অ্যাপল ইনকের সহপ্রতিষ্ঠাতা, চেয়ারম্যান ও প্রধান নির্বাহী; ব্যক্তিগত কম্পিউটার বিপ্লবের পথিকৃৎ। ম্যাকিনটশ, আইপড, আইফোন, আইপ্যাডের মতো পণ্যে প্রযুক্তি ও নকশাকে বদলে দেন।",
        "Lesson 7 · Jobs’ Childhood: জন্মের পর পরিত্যক্ত স্টিভকে দত্তক নেন গাড়ি মেকানিক পল জবস ও ক্লারা জবস; তাঁরা তাকে ‘বিশেষ’ ও ‘বেছে নেওয়া’ অনুভব করাতেন। স্কুলের আগেই মা তাকে পড়তে-লিখতে শেখান, তাই ক্লাসে তার একঘেয়ে লাগত।"
      ],
      tables: [
        { title: "Who’s who · কে কী জন্য বিখ্যাত", headings: ["Person", "Famous for", "Key fact"], rows: [["Zainul Abedin", "Famine sketches; art movement", "Founding Principal, Government Institute of Arts, Dhaka"], ["Partha Pratim Majumder", "Mime (art of silence)", "National and international awards"], ["Mother Teresa", "Service to the poorest", "Missionaries of Charity (1950); Nobel Peace Prize 1979"], ["Steve Jobs", "Apple; personal computer revolution", "Adopted by Paul and Clara Jobs"]] },
        vocab([["famine", "extreme shortage of food", "দুর্ভিক্ষ"], ["maestro", "a great artist or master", "ওস্তাদ, গুণী শিল্পী"], ["mime", "acting with gestures, no words", "মূকাভিনয়"], ["destitute", "extremely poor, without home", "নিঃস্ব"], ["vow", "a solemn promise", "শপথ, ব্রত"], ["pioneer", "the first to do something", "পথিকৃৎ"], ["abandoned", "left alone, deserted", "পরিত্যক্ত"], ["adopt", "to take another’s child as one’s own", "দত্তক নেওয়া"]])
      ],
      example: { prompt: "Write a short paragraph on ‘Mother Teresa — the mother of humanity’ (key points).",
        steps: ["Mother Teresa was born Agnes Gonxha Bojaxhiu on 26 August 1910 in Skopje.", "She came to India as a nun and started teaching poor children in the slums of Kolkata.", "In 1950 she founded the Missionaries of Charity and later opened ‘Nirmal Hriday’ for the dying destitute.", "For her lifelong service to the poorest of the poor, she won the Nobel Peace Prize in 1979."] },
      commonMistake: "‘Nirmal Hriday’ শিশুদের স্কুল নয় — এটি রাস্তার মৃত্যুপথযাত্রী অসহায় মানুষের সেবাকেন্দ্র।",
      mcq: [
        m("Zainul Abedin became well known in 1944 for his paintings on —", ["the Bengal famine", "the Liberation War", "rivers of Bangladesh", "village fairs"], 0, "Lesson 1."),
        m("Zainul Abedin was the founding Principal of —", ["the Government Institute of Arts, Dhaka", "Dhaka University", "Bangla Academy", "Chittagong College"], 0, "Now Faculty of Fine Arts."),
        m("Partha Pratim Majumder is famous for —", ["miming", "singing", "painting", "writing novels"], 0, "The art of silence."),
        m("Mime means —", ["acting with gestures and no words", "singing loudly", "drawing pictures", "playing music"], 0, "মূকাভিনয়।"),
        m("Mother Teresa’s original name was —", ["Agnes Gonxha Bojaxhiu", "Mary Teresa", "Anna Jarvis", "Rosamond"], 0, "Lesson 3."),
        m("Mother Teresa was born in —", ["Skopje", "Kolkata", "Rome", "Dhaka"], 0, "In 1910."),
        m("The Missionaries of Charity was founded in —", ["1950", "1910", "1979", "1931"], 0, "In Kolkata."),
        m("‘Nirmal Hriday’ means —", ["Pure Heart", "Holy Land", "Golden Home", "Mother’s Love"], 0, "Home for the dying destitute."),
        m("Mother Teresa won the Nobel Peace Prize in —", ["1979", "1950", "1910", "1997"], 0, "For humanitarian work."),
        m("Steve Jobs was the co-founder of —", ["Apple Inc.", "Microsoft", "Google", "Samsung"], 0, "Lesson 6."),
        m("Steve Jobs was adopted by —", ["Paul and Clara Jobs", "Del Yocam", "his teachers", "his uncle"], 0, "Lesson 7."),
        m("‘Destitute’ means —", ["extremely poor", "very rich", "well educated", "very angry"], 0, "নিঃস্ব।")
      ],
      short: [
        s("Why is Zainul Abedin called ‘Shilpacharya’?", 3, "Zainul Abedin was a great painter and the guide of modern art in Bangladesh. He founded the Government Institute of Arts in Dhaka, trained many artists and led the art movement of the country. For this great role as a teacher and leader of art, he is honoured as ‘Shilpacharya’.", ["Reason", "Contribution"]),
        s("How did Steve Jobs’ childhood influence his life?", 3, "Steve was adopted by loving parents who made him feel special. His mother taught him to read early, so he became confident and curious. A colleague felt his strong desire to control what he made came from being abandoned at birth. These experiences shaped his determined and creative personality.", ["Points from text"])
      ]
    }),

    u(8, "eft9-world-heritage", "Unit 8 · World Heritage", {
      goal: "বিশ্ব ঐতিহ্যের ধারণা এবং ষাট গম্বুজ মসজিদ, সোমপুর মহাবিহার, স্ট্যাচু অব লিবার্টি ও বৈকাল হ্রদ সম্পর্কে পড়ে ও শুনে তথ্য সারণি পূরণ, প্রশ্নের উত্তর ও স্থান-বর্ণনা লিখতে পারা।",
      keyPoints: [
        "Heritage হলো অতীত থেকে পাওয়া, বর্তমানে যার সঙ্গে বাঁচি এবং ভবিষ্যৎ প্রজন্মের হাতে তুলে দিই এমন সম্পদ। ইউনেসকো সর্বজনীন গুরুত্বপূর্ণ সাংস্কৃতিক ও প্রাকৃতিক স্থানকে ‘World Heritage’ ঘোষণা করে।",
        "Lesson 1 · The Shat Gambuj Mosque: বাগেরহাটে পঞ্চদশ শতকে খান জাহান আলী নির্মিত মসজিদ; নাম ‘ষাট গম্বুজ’ হলেও গম্বুজ এর চেয়ে বেশি। মসজিদের শহর বাগেরহাট ইউনেসকোর বিশ্ব ঐতিহ্যের তালিকায় রয়েছে।",
        "Lesson 2 · The Somapura Mahavihara: নওগাঁর পাহাড়পুরে জঙ্গলে ঢাকা টিলা খুঁড়ে প্রাচীন বৌদ্ধবিহারের ধ্বংসাবশেষ পাওয়া যায়; ‘পাহাড়’ থেকে নাম পাহাড়পুর। পাল রাজা ধর্মপাল অষ্টম শতকে এটি নির্মাণ করেন; ১৮৭৯ সালে আলেকজান্ডার কানিংহাম স্থানটি পরিদর্শন করেন। এটিও বিশ্ব ঐতিহ্য।",
        "Lesson 3 · The Statue of Liberty: যুক্তরাষ্ট্রের স্বাধীনতার শতবর্ষ উপলক্ষে ফ্রান্সের উপহার; ভাস্কর ফ্রেডেরিক অগাস্ত বার্থোলদি। মূর্তিটি ৩৫০ টুকরায় ২১৪টি বাক্সে জাহাজে নিউইয়র্কে পাঠানো হয়; ১৮৮৬ সালে উদ্বোধন। এটি স্বাধীনতা ও গণতন্ত্রের প্রতীক।",
        "Lesson 4 · Lake Baikal: রাশিয়ার পূর্ব সাইবেরিয়ায় অবস্থিত বিশ্বের গভীরতম ও প্রাচীনতম হ্রদগুলোর একটি; পৃথিবীর হিমায়িত নয় এমন ভূপৃষ্ঠের মিঠা পানির বড় অংশ এখানে। অনন্য উদ্ভিদ ও প্রাণীর জন্য বিশ্ব ঐতিহ্য।",
        "দক্ষতা: শোনার পাঠ (Statue of Liberty) থেকে চার্ট পূরণ, পড়ে তথ্য-সারণি পূরণ এবং নিজের এলাকার একটি ঐতিহাসিক স্থানের বর্ণনা লেখা।"
      ],
      tables: [
        { title: "Heritage sites · ঐতিহ্যবাহী স্থান", headings: ["Site", "Location", "Key facts"], rows: [["Shat Gambuj Mosque", "Bagerhat, Bangladesh", "Built by Khan Jahan Ali, 15th century"], ["Somapura Mahavihara", "Paharpur, Naogaon", "Buddhist monastery of King Dharmapala, 8th century"], ["Statue of Liberty", "New York, USA", "Gift from France; sculptor Bartholdi; 1886"], ["Lake Baikal", "Eastern Siberia, Russia", "Deepest and one of the oldest lakes"]] },
        vocab([["heritage", "what we inherit from the past", "ঐতিহ্য"], ["inherit", "to receive from ancestors", "উত্তরাধিকারসূত্রে পাওয়া"], ["excavate", "to dig out", "খনন করা"], ["ruin", "remains of a destroyed building", "ধ্বংসাবশেষ"], ["monastery", "a place where monks live", "বিহার, মঠ"], ["pedestal", "base of a statue", "বেদি"], ["sculptor", "an artist who makes statues", "ভাস্কর"], ["gigantic", "very large", "বিশাল"]])
      ],
      example: { prompt: "Complete a fact table about the Somapura Mahavihara: Location / Built by / Discovered or visited by / Present status.",
        steps: ["Location: Paharpur village, Naogaon district, northern Bangladesh.", "Built by: the Pala king Dharmapala in the 8th century.", "Visited by: archaeologist Sir Alexander Cunningham in 1879; excavated several times later.", "Present status: an important archaeological site and a UNESCO World Heritage Site."] },
      commonMistake: "স্ট্যাচু অব লিবার্টি যুক্তরাষ্ট্র নিজে বানায়নি — ফ্রান্স উপহার দিয়েছে; যুক্তরাষ্ট্র বানিয়েছে শুধু বেদি (pedestal)।",
      mcq: [
        m("‘Heritage’ is what we —", ["inherit from the past and pass on to the future", "buy from a shop", "build for today only", "throw away"], 0, "Definition in Lesson 1."),
        m("The Shat Gambuj Mosque is in —", ["Bagerhat", "Naogaon", "Sylhet", "Comilla"], 0, "Mosque city."),
        m("The Shat Gambuj Mosque was built by —", ["Khan Jahan Ali", "Dharmapala", "Shah Jalal", "Isa Khan"], 0, "15th century."),
        m("Paharpur is in the district of —", ["Naogaon", "Bogura", "Dinajpur", "Rajshahi"], 0, "Northern Bangladesh."),
        m("The name ‘Paharpur’ comes from —", ["a hill (pahar)", "a river", "a king", "a lake"], 0, "A jungle-covered mound."),
        m("Who visited Paharpur in 1879?", ["Sir Alexander Cunningham", "Bartholdi", "Khan Jahan Ali", "Zainul Abedin"], 0, "Archaeological surveyor."),
        m("The Statue of Liberty was a gift from —", ["France", "England", "Russia", "Italy"], 0, "To the USA."),
        m("The sculptor of the Statue of Liberty was —", ["Frederic Auguste Bartholdi", "Michelangelo", "Leonardo da Vinci", "Rodin"], 0, "Lesson 3."),
        m("The statue was sent to New York in —", ["350 pieces packed in 214 crates", "one piece", "10 pieces", "1000 boxes"], 0, "By a French warship."),
        m("Lake Baikal is located in —", ["Russia", "Canada", "China", "Mongolia"], 0, "Eastern Siberia."),
        m("Lake Baikal is famous as the — lake in the world.", ["deepest", "smallest", "saltiest", "shallowest"], 0, "And one of the oldest."),
        m("‘Excavate’ means —", ["to dig out", "to cover", "to paint", "to sell"], 0, "খনন করা।")
      ],
      short: [
        s("Why should we preserve our heritage? Write 3–4 sentences.", 4, "Heritage connects us with our history and identity. Sites like the Shat Gambuj Mosque and Paharpur show the skill and culture of our ancestors. They also attract tourists and earn money for the country. If we do not preserve them, future generations will lose this source of knowledge and inspiration.", ["Reasons"]),
        s("Describe the Statue of Liberty in 3 sentences.", 3, "The Statue of Liberty stands in New York harbour and was a gift from the people of France to the USA. It was designed by the French sculptor Bartholdi and unveiled in 1886. The statue represents freedom and democracy for people all over the world.", ["Facts"])
      ]
    }),

    u(9, "eft9-unconventional-jobs", "Unit 9 · Unconventional Jobs", {
      goal: "প্রচলিত চাকরির বাইরে ব্যতিক্রমী ও সৃজনশীল পেশা — উদ্যোক্তা, অদ্ভুত পেশা ও ফুলের ব্যবসা — নিয়ে পড়ে স্কিমিং, স্ক্যানিং ও অনুমান করে উত্তর এবং পেশা নিয়ে বিতর্ক ও লেখা তৈরি করতে পারা।",
      keyPoints: [
        "দক্ষতা: Skimming = দ্রুত পড়ে মূল ভাব ধরা; Scanning = দ্রুত পড়ে নির্দিষ্ট তথ্য খোঁজা; Inferring = লেখা থেকে যৌক্তিক সিদ্ধান্তে পৌঁছানো।",
        "Lesson 1 · Jobs that People Do: তরুণ উদ্যোক্তা সাঈদ কামাল ভালো বেতনের একঘেয়ে অফিস-কেরানির চাকরি ছেড়ে নার্সারি গড়েন। তার মতে বড় স্থায়ী চাকরিই সুখের একমাত্র পথ নয়; পছন্দের কাজে স্বাধীনতা ও আনন্দ বেশি।",
        "Lesson 2 · Weird Jobs Around: উচ্চ বেতনের প্রচলিত চাকরির বাইরে মজার, রোমাঞ্চকর বা অদ্ভুত অনেক পেশা আছে — যেমন পার্কের বেঞ্চ থেকে চুইংগাম তোলা, আসবাব কতটা আরামদায়ক তা যাচাই করা ইত্যাদি। পেশা বাছাই ব্যক্তির পছন্দ ও দক্ষতার ব্যাপার।",
        "Lesson 3 · Floral Career: ফুলের ব্যবসা বা ফ্লোরিস্ট পেশা সৃজনশীল ও রঙিন; ফুল চাষ, সাজানো ও বিক্রিতে আয় সম্ভব। বাংলাদেশে যশোরের ঝিকরগাছার গদখালীর মতো এলাকায় ফুল চাষ অনেকের জীবিকা।",
        "বলার কাজ: সঙ্গীর পেশা অনুমানের Yes/No প্রশ্ন খেলা (architect, florist, plumber, chef …) এবং ‘Self-employment is better than a job’ বিতর্ক।",
        "লেখার কাজ: নিজের পছন্দের ব্যতিক্রমী পেশা নিয়ে অনুচ্ছেদ, ‘Job vs entrepreneurship’ তুলনা।"
      ],
      tables: [
        lessons([["1", "Jobs that People Do", "সাঈদ কামাল: চাকরি ছেড়ে নার্সারি"], ["2", "Weird Jobs Around", "অদ্ভুত ও মজার পেশা"], ["3", "Floral career", "ফুলের ব্যবসার সম্ভাবনা"]]),
        vocab([["unconventional", "not usual or traditional", "ব্যতিক্রমী"], ["entrepreneur", "a person who starts a business", "উদ্যোক্তা"], ["weird", "strange, unusual", "অদ্ভুত"], ["nursery", "a place where plants are grown for sale", "চারাগাছের বাগান"], ["florist", "a person who sells flowers", "ফুল বিক্রেতা"], ["fragrance", "pleasant smell", "সুগন্ধ"], ["skim", "read quickly for the main idea", "দ্রুত চোখ বোলানো"], ["infer", "conclude from evidence", "অনুমান করা"]])
      ],
      example: { prompt: "Write 4 sentences giving your opinion: ‘A big job is not the only way to happiness.’",
        steps: ["I agree that a big job is not the only way to happiness.", "Happiness comes from doing work we enjoy and feel proud of, like Sayeed Kamal who left a boring desk job to start a nursery.", "Self-employment gives freedom, creativity and the chance to create jobs for others.", "So we should choose a career that matches our interest and skills, not only the salary."] },
      commonMistake: "Skimming আর scanning উল্টে লেখা সাধারণ ভুল — মূল ভাবের জন্য skimming, নির্দিষ্ট তথ্যের জন্য scanning।",
      mcq: [
        m("Skimming means reading quickly to get —", ["the gist (main idea)", "every detail", "the spelling", "the author’s address"], 0, "Unit introduction."),
        m("Scanning means reading quickly to find —", ["specific information", "the general theme", "grammar mistakes", "new words only"], 0, "E.g., a date or name."),
        m("Sayeed Kamal was earlier a —", ["desk clerk", "doctor", "farmer", "teacher"], 0, "Lesson 1."),
        m("What does Sayeed Kamal own now?", ["A nursery", "A bank", "A school", "A restaurant"], 0, "A plant nursery."),
        m("Why did Sayeed leave his job?", ["He found it boring", "His salary was low", "He was sick", "He was fired"], 0, "Stuck in an office all day."),
        m("‘Entrepreneur’ means —", ["a person who starts a business", "a government officer", "a student", "a labourer"], 0, "উদ্যোক্তা।"),
        m("‘Weird’ means —", ["strange", "wise", "weak", "wide"], 0, "অদ্ভুত।"),
        m("A florist deals with —", ["flowers", "fish", "furniture", "films"], 0, "Floral career."),
        m("The message of Lesson 1 is that happiness —", ["does not depend only on a big job", "comes only from money", "is impossible", "needs a government job"], 0, "Choice and interest matter."),
        m("‘Unconventional’ is opposite to —", ["traditional", "strange", "creative", "new"], 0, "Unconventional = not traditional."),
        m("‘Infer’ means —", ["to reach a conclusion from evidence", "to copy", "to inform", "to ignore"], 0, "অনুমান করা।"),
        m("Which is a Yes/No question?", ["Do you work outdoors?", "Where do you work?", "What do you do?", "Why do you work?"], 0, "Answerable with yes or no.")
      ],
      short: [
        s("Write a paragraph on ‘Self-employment’ (about 70 words).", 6, "Self-employment means earning a living by running one’s own business instead of working for others. In a country like Bangladesh, where jobs are limited, self-employment can reduce unemployment. Poultry, fish farming, nurseries, handicrafts, online business and flower cultivation are good options. It needs hard work, small capital and training. A self-employed person enjoys freedom and can also create jobs for others. Thus self-employment helps both the individual and the nation.", ["Content", "Language"]),
        s("What is the difference between skimming and scanning?", 2, "Skimming is reading quickly to understand the general idea of a text, while scanning is reading quickly to find a particular piece of information such as a name, date or number.", ["Clear difference"])
      ]
    }),

    u(10, "eft9-dreams", "Unit 10 · Dreams", {
      goal: "ব্যক্তিগত ও জাতীয় স্বপ্ন এবং স্বপ্নপূরণে অনুপ্রেরণাদায়ী ব্যক্তিত্ব (প্রীতিলতা ওয়াদ্দেদার, জহির রায়হান) সম্পর্কে পড়ে সাক্ষাৎকার, গ্রিড পূরণ, সমস্যা বর্ণনা ও স্বপ্ন নিয়ে অনুচ্ছেদ লিখতে পারা।",
      keyPoints: [
        "Lesson 1 · I Have a Dream: কয়েকজন কিশোর-কিশোরী নিজের স্বপ্নের কথা বলে — মুক্তিযোদ্ধা বাবা ও শিক্ষক মায়ের অনুপ্রেরণায় মৈত্রী মুৎসুদ্দি দেশের জন্য রাজনীতিবিদ হতে চায়; বস্তিতে বড় হওয়া মোফাক্কার হাসান দারিদ্র্যের বিরুদ্ধে লড়তে সমাজকর্মী হতে চায়। সবার স্বপ্নে দেশ ও মানুষের কল্যাণ।",
        "Lesson 2 · What I Dream to Be: স্বপ্নের সঙ্গে কল্পনা, আবেগ, দৃঢ় ইচ্ছা ও পরিকল্পনার সম্পর্ক; ব্যক্তির স্বপ্ন, জাতির স্বপ্ন ও বিশ্বের অভিন্ন স্বপ্ন (শান্তি, দারিদ্র্যমুক্তি) নিয়ে আলোচনা ও শোনার কাজ।",
        "Lesson 3 · They Had Dreams (Part-1): শান্তা ও বিদেশি বন্ধু জেনির কথোপকথন থেকে প্রীতিলতা ওয়াদ্দেদারের (জন্ম ৫ মে ১৯১১, চট্টগ্রাম) গল্প। তিনি লিঙ্গবৈষম্যহীন সমাজ ও ব্রিটিশমুক্ত দেশের স্বপ্ন দেখতেন; মাস্টারদা সূর্য সেনের নির্দেশে ১৯৩২ সালে ‘কুকুর ও ভারতীয়দের প্রবেশ নিষেধ’ লেখা পাহাড়তলী ইউরোপিয়ান ক্লাবে আক্রমণে নেতৃত্ব দেন এবং ধরা না দিয়ে আত্মবলিদান করেন।",
        "Lesson 4 · They Had Dreams (Part-2): চলচ্চিত্রকার জহির রায়হান (জন্ম ১৯ আগস্ট ১৯৩৫, মজুপুর, ফেনী) ভাষা আন্দোলনে সক্রিয় ছিলেন; ২১ ফেব্রুয়ারি ১৯৫২ নিষেধাজ্ঞা ভেঙে মিছিলে গিয়ে গ্রেপ্তার হন। ১৯৬৯-এর গণ-অভ্যুত্থানে অংশ নেন এবং ১৯৭১-এ ‘Stop Genocide’ প্রামাণ্যচিত্রে পাকিস্তানি বাহিনীর নৃশংসতা বিশ্বকে জানান। ১৯৭২ সালে নিখোঁজ ভাইকে খুঁজতে গিয়ে নিজেও নিখোঁজ হন।",
        "দক্ষতা: সাক্ষাৎকার নেওয়া ও দেওয়া (Interview), শুনে নোট নেওয়া, গ্রিড পূরণ, ‘My dream’ বা ‘Your aim in life’ অনুচ্ছেদ ও রচনা।"
      ],
      tables: [
        { title: "Dreamers · স্বপ্নদ্রষ্টা", headings: ["Person", "Dream", "Key events"], rows: [["Pritilata Waddedar", "A society without gender discrimination; freedom from British rule", "Led the 1932 Pahartali European Club raid under Surja Sen"], ["Zahir Raihan", "A free country and truthful cinema", "Language Movement 1952; documentary ‘Stop Genocide’ in 1971"], ["Moitry Mutsuddi", "To be a politician and serve the country", "Inspired by freedom-fighter father and teacher mother"], ["Mofakkhar Hasan", "To be a social worker against poverty", "Grew up in a slum"]] },
        vocab([["aspire", "to have a strong desire to achieve", "উচ্চাকাঙ্ক্ষা করা"], ["inspire", "to encourage someone", "অনুপ্রাণিত করা"], ["obsession", "an idea that fills the mind", "আচ্ছন্নতা"], ["discrimination", "unfair treatment", "বৈষম্য"], ["colonial", "relating to rule by a foreign country", "ঔপনিবেশিক"], ["notorious", "famous for something bad", "কুখ্যাত"], ["documentary", "a film about real events", "প্রামাণ্যচিত্র"], ["genocide", "mass killing of a people", "গণহত্যা"]])
      ],
      example: { prompt: "Write the main points of a paragraph on ‘Your dream’.",
        steps: ["Everyone has a dream, and mine is to become a doctor.", "In my village many poor people die without proper treatment, which hurts me deeply.", "I study hard, especially science, to fulfil this dream, and I want to open a free clinic in my village.", "I believe that with hard work and the blessings of my parents, my dream will come true and I can serve humanity."] },
      commonMistake: "জহির রায়হানের জন্মস্থান ফেনী জেলার মজুপুর; আর ‘Stop Genocide’ মুক্তিযুদ্ধের সময় (১৯৭১) নির্মিত — অনেকে ভাষা আন্দোলনের চলচ্চিত্র মনে করে ভুল করে।",
      mcq: [
        m("Moitry Mutsuddi dreams of becoming a —", ["politician", "doctor", "pilot", "singer"], 0, "To work for her motherland."),
        m("Mofakkhar Hasan wants to fight against —", ["poverty", "pollution", "terrorism", "illiteracy only"], 0, "He grew up in a slum."),
        m("Pritilata Waddedar was born in —", ["Chattogram", "Dhaka", "Kolkata", "Feni"], 0, "On 5 May 1911."),
        m("Pritilata dreamt of a society without —", ["gender discrimination", "schools", "rivers", "music"], 0, "And freedom from British rule."),
        m("Who assigned Pritilata to lead the attack on the Pahartali European Club?", ["Surja Sen", "Zahir Raihan", "Jinnah", "Mother Teresa"], 0, "Master Da Surja Sen."),
        m("The Pahartali European Club was notorious for its sign —", ["Dogs and Indians not allowed", "Members only", "No smoking", "Welcome to all"], 0, "An insulting colonial sign."),
        m("The raid on the Pahartali European Club took place in —", ["1932", "1947", "1911", "1952"], 0, "Lesson 3."),
        m("Zahir Raihan was born in —", ["Majupur, Feni", "Chattogram", "Sirajganj", "Rangpur"], 0, "On 19 August 1935."),
        m("Zahir Raihan was a famous —", ["film maker", "painter", "mime artist", "scientist"], 0, "Also a writer."),
        m("Zahir Raihan’s documentary made in 1971 was —", ["Stop Genocide", "Jibon Theke Neya", "Pather Panchali", "Matir Moina"], 0, "Exposed war crimes to the world."),
        m("‘Inspire’ means —", ["to encourage", "to inquire", "to insult", "to inspect"], 0, "অনুপ্রাণিত করা।"),
        m("‘Discrimination’ means —", ["unfair treatment", "discussion", "description", "decision"], 0, "বৈষম্য।")
      ],
      short: [
        s("What were the two dreams of Pritilata Waddedar? Did they come true?", 3, "Pritilata dreamt of a society free from gender discrimination and of her motherland free from British colonial rule. She sacrificed her life for that cause. British rule ended in 1947, so her dream of freedom came true, though she could not see it in her lifetime.", ["Two dreams", "Outcome"]),
        s("How did Zahir Raihan contribute to our Liberation War?", 3, "During the Liberation War in 1971, Zahir Raihan made the documentary ‘Stop Genocide’, which showed the brutality of the Pakistani army to the world and helped build international support for Bangladesh. Earlier he had joined the Language Movement and the 1969 mass movement.", ["Contribution"])
      ]
    }),

    u(11, "eft9-english-literature", "Unit 11 · Reading from English Literature", {
      goal: "ইংরেজি সাহিত্যের পাঁচটি কবিতা, ‘The Purple Jar’ গল্প এবং শেক্সপিয়রের ‘The Merchant of Venice’-এর গদ্যরূপ বুঝে মূলভাব, চরিত্র, শিক্ষা ও প্রশ্নের উত্তর লিখতে পারা।",
      keyPoints: [
        "Lesson 1 · Books (Eleanor Farjeon): বই খুললেই নতুন জগৎ, নতুন মানুষ ও ভাবনা জেগে ওঠে; শরীর চেয়ারে থাকলেও মন অন্য দেশে, অন্য যুগে ঘুরে বেড়ায়। বই আমাদের বন্ধু ও কল্পনার দরজা।",
        "Lesson 2 · Two Mothers Remembered (Joann Snow Duncanson): একই নামের ‘দুজন মা’ — একজন জন্ম দিয়ে লালনপালন করেছেন, আরেকজন বার্ধক্য ও অসুস্থতায় শিশুর মতো নির্ভরশীল হয়ে পড়া একই মা। কবি দুজনকেই ভালোবাসেন; মা-মেয়ের ভূমিকা কীভাবে উল্টে যায়, তার আবেগঘন প্রকাশ।",
        "Lesson 3 · The Sands of Dee (Charles Kingsley): মেরিকে দি নদীর বালুচর পেরিয়ে গবাদিপশু ঘরে আনতে পাঠানো হয়; জোয়ার আর কুয়াশায় সে আর ফেরে না। জেলেরা জালে সোনালি চুল দেখতে পায় — প্রকৃতির নিষ্ঠুরতা ও মর্মান্তিক মৃত্যুর গাথা।",
        "Lesson 4 · Time, You Old Gipsy Man (Ralph Hodgson): কবি সময়কে যাযাবর বৃদ্ধের সঙ্গে তুলনা করে একদিনের জন্য থামতে অনুরোধ করেন, নানা উপহারের প্রলোভন দেখান — কিন্তু সময় কখনো থামে না, চলেই যায়।",
        "Lesson 5 · Stopping by Woods on a Snowy Evening (Robert Frost): তুষারঝরা সন্ধ্যায় এক পথিক বনের সৌন্দর্যে মুগ্ধ হয়ে থামেন; কিন্তু তাঁর রক্ষা করার প্রতিশ্রুতি আছে, ঘুমানোর আগে যেতে হবে বহু পথ — সৌন্দর্য উপভোগ বনাম কর্তব্যের টান।",
        "Lesson 6–8 · The Purple Jar (Maria Edgeworth): সাত বছরের রোজামন্ড মায়ের সঙ্গে লন্ডনে হাঁটতে গিয়ে রসায়নবিদের দোকানের বেগুনি জারে মুগ্ধ হয় এবং ছেঁড়া জুতার বদলে সেটিই কেনে। বাড়িতে দেখে জারের রং আসলে ভেতরের তরলের, জারটি সাধারণ কাচের; ওদিকে জুতা না থাকায় সে বাইরে যেতে পারে না। শিক্ষা: বাইরের চাকচিক্য নয়, প্রয়োজন বুঝে সিদ্ধান্ত নিতে হয়।",
        "Lesson 9–11 · A Pound of Flesh, The Three Caskets, The Trial (Shakespeare-এর ‘The Merchant of Venice’ অবলম্বনে): বন্ধু বাসানিওর জন্য বণিক আন্তোনিও সুদখোর শাইলকের কাছ থেকে টাকা ধার নেন; শর্ত — না শোধ করলে এক পাউন্ড মাংস। বাসানিও সোনা-রুপা-সিসার তিন পেটিকার পরীক্ষায় সিসার পেটিকা বেছে পোর্শিয়াকে পান। আদালতে আইনজীবীর ছদ্মবেশে পোর্শিয়া যুক্তি দেন — মাংস নিতে পারবে, কিন্তু এক ফোঁটা রক্তও নয়; ফলে আন্তোনিও রক্ষা পান।"
      ],
      tables: [
        lessons([["1", "Books — Eleanor Farjeon", "বই কল্পনার জগৎ"], ["2", "Two Mothers Remembered — Joann Snow Duncanson", "মায়ের দুই রূপ"], ["3", "The Sands of Dee — Charles Kingsley", "মেরির মর্মান্তিক মৃত্যু"], ["4", "Time, You Old Gipsy Man — Ralph Hodgson", "সময় থামে না"], ["5", "Stopping by Woods on a Snowy Evening — Robert Frost", "সৌন্দর্য বনাম কর্তব্য"], ["6–8", "The Purple Jar — Maria Edgeworth", "চাকচিক্য বনাম প্রয়োজন"], ["9–11", "The Merchant of Venice (retold) — Shakespeare", "বন্ধুত্ব, দয়া ও ন্যায়বিচার"]]),
        vocab([["fancy", "imagination", "কল্পনা"], ["tide", "rise and fall of the sea", "জোয়ার-ভাটা"], ["caravan", "a covered vehicle of travellers", "যাযাবরের গাড়ি"], ["queer", "strange", "অদ্ভুত"], ["fascination", "strong attraction", "মোহ"], ["chemist", "a person who sells medicines", "ওষুধের দোকানি"], ["casket", "a small decorated box", "পেটিকা"], ["bond", "a written agreement", "চুক্তিপত্র"]])
      ],
      example: { prompt: "What lesson do you learn from ‘The Purple Jar’? Answer in 4 sentences.",
        steps: ["Rosamond chose a beautiful purple jar instead of a pair of shoes she badly needed.", "At home she found that the purple colour came from a liquid inside, and the jar itself was plain glass.", "Because her shoes were torn, she could not go out and suffered a lot.", "The story teaches us not to be carried away by outward beauty but to think carefully about our real needs before making a choice."] },
      commonMistake: "‘The Three Caskets’-এ বাসানিও সোনার পেটিকা নয়, সিসার (lead) পেটিকা বেছে পোর্শিয়ার ছবি পান; মরক্কোর রাজপুত্র সোনারটি বেছে ব্যর্থ হন।",
      mcq: [
        m("Who wrote the poem ‘Books’?", ["Eleanor Farjeon", "Robert Frost", "Charles Kingsley", "Ralph Hodgson"], 0, "Lesson 1."),
        m("In ‘Books’, while our body is in the chair, our mind —", ["travels to other lands and ages", "falls asleep", "feels bored", "stops working"], 0, "Books open worlds of wonder."),
        m("In ‘The Sands of Dee’, Mary was sent to —", ["call the cattle home", "catch fish", "bring water", "buy food"], 0, "Across the sands of Dee."),
        m("‘The Sands of Dee’ was written by —", ["Charles Kingsley", "Walt Whitman", "Ella Wheeler Wilcox", "Eleanor Farjeon"], 0, "A tragic ballad."),
        m("In ‘Time, You Old Gipsy Man’, time is compared to —", ["a gipsy man", "a river", "a king", "a bird"], 0, "Always on the move."),
        m("The speaker in Frost’s poem stops to watch —", ["the woods fill up with snow", "a river flood", "a village fair", "the sunset at sea"], 0, "On a snowy evening."),
        m("Why can’t the speaker in Frost’s poem stay long in the woods?", ["He has promises to keep", "He is afraid", "It is raining", "His horse is sick"], 0, "Miles to go before he sleeps."),
        m("In ‘The Purple Jar’, Rosamond bought the jar instead of —", ["a pair of shoes", "a doll", "a book", "chocolates"], 0, "Her shoes were torn."),
        m("The purple colour of the jar came from —", ["a liquid inside it", "the glass itself", "paint outside", "flowers"], 0, "The jar was plain glass."),
        m("‘The Purple Jar’ was written by —", ["Maria Edgeworth", "Kate Chopin", "Jamaica Kincaid", "Shakespeare"], 0, "A moral story."),
        m("Which casket did Bassanio choose?", ["The lead casket", "The gold casket", "The silver casket", "None"], 0, "It contained Portia’s portrait."),
        m("In the trial, Portia said Shylock could take the flesh but not —", ["a drop of blood", "any money", "the ship", "the bond"], 0, "This saved Antonio.")
      ],
      short: [
        s("Write the central idea of ‘Stopping by Woods on a Snowy Evening’.", 4, "In the poem, a traveller stops on a dark snowy evening to enjoy the quiet beauty of the woods. Though he is charmed and wants to stay, he remembers his duties and promises. The poem shows the conflict between the attraction of beauty and rest on one side and responsibility on the other, and finally duty wins.", ["Central idea", "Expression"]),
        s("How was Antonio saved in the trial?", 3, "Portia came to the court disguised as a lawyer. She agreed that Shylock could take a pound of flesh as written in the bond, but warned him that he could not shed a single drop of blood, because the bond said nothing about blood. Shylock could not do this, so Antonio was saved.", ["Sequence of events"])
      ]
    }),

    u(12, "eft9-roots", "Unit 12 · Roots", {
      goal: "শিকড়ের টান, নিজের পরিচয় ও ঐতিহ্যের প্রতি ভালোবাসা নিয়ে পাঠ (ঈদে বাড়ি ফেরা, মাইকেল মধুসূদন দত্তের ফিরে আসা, ছিন্নমূল মানুষের সমস্যা) বুঝে মত প্রকাশ, পত্রিকায় অভিযোগপত্র ও চার্টে তথ্য উপস্থাপন করতে পারা।",
      keyPoints: [
        "Lesson 1 · My Roots: ঈদ মানে আনন্দ; আপনজনের সঙ্গে তা ভাগ করতে শহরের মানুষ দলে দলে গ্রামে ফেরে। বাস, ট্রেন, লঞ্চে প্রচণ্ড ভিড় ও দুর্ঘটনার ঝুঁকি সত্ত্বেও শিকড়ের টান মানুষকে বাড়ি নিয়ে যায়।",
        "Lesson 2 · My Roots-2: শিকড় নিয়ে নানাজনের ভিন্ন মত — কেউ শিকড়কে শ্রদ্ধা না করা মানুষকে সহ্য করতে পারেন না, কেউ গ্রামের বাড়িতে গেলে আপন অনুভব করেন, কেউ শহরের জীবনই পছন্দ করেন। নিজের মত যুক্তি দিয়ে প্রকাশ করা এ পাঠের দক্ষতা।",
        "Lesson 3 · The Return of the Native: মাইকেল মধুসূদন দত্তের জন্ম যশোরের কেশবপুরের সাগরদাঁড়িতে, কপোতাক্ষের তীরে। ছোটবেলা থেকে ইংরেজ হওয়ার স্বপ্নে তিনি খ্রিষ্টধর্ম গ্রহণ করে ইংরেজিতে লেখা শুরু করেন, কিন্তু স্বীকৃতি পাননি। পরে মাতৃভাষায় ফিরে এসে বাংলা সাহিত্যে অমিত্রাক্ষর ছন্দ, সনেট ও ‘মেঘনাদবধ কাব্য’ উপহার দেন — শিকড়ে ফেরাই তাঁকে অমর করেছে।",
        "Lesson 4 · In Search of Identity: পত্রিকার ‘Problem Page’-এ পাঠকের চিঠি — শহরের ফুটপাতে ঝুপড়িতে বাস করা ছিন্নমূল (floating) মানুষের দুর্দশা ও পরিচয়-সংকট নিয়ে উদ্বেগ এবং পরামর্শদাতার উত্তর।",
        "লেখার কাজ: ঈদে যাত্রীদুর্ভোগ বা ছিন্নমূল মানুষের সমস্যা নিয়ে সংবাদপত্রে চিঠি/অভিযোগ, নিজের শিকড় নিয়ে অনুচ্ছেদ, জরিপের তথ্য চার্টে উপস্থাপন।"
      ],
      tables: [
        lessons([["1", "My Roots", "ঈদে বাড়ি ফেরার টান ও দুর্ভোগ"], ["2", "My Roots-2", "শিকড় নিয়ে নানা মত"], ["3", "The Return of the Native", "মাইকেল মধুসূদনের মাতৃভাষায় ফেরা"], ["4", "In Search of Identity", "ছিন্নমূল মানুষের সমস্যা, Problem Page"]]),
        vocab([["roots", "one’s origin, family and native place", "শিকড়"], ["native", "connected with one’s place of birth", "জন্মস্থানীয়"], ["aspire", "to desire strongly", "আকাঙ্ক্ষা করা"], ["ire", "anger", "ক্রোধ"], ["sophisticated", "refined, cultured", "অভিজাত, পরিশীলিত"], ["makeshift", "temporary", "অস্থায়ী"], ["floating people", "people without fixed home", "ছিন্নমূল মানুষ"], ["lodge a complaint", "to make a formal complaint", "অভিযোগ করা"]])
      ],
      example: { prompt: "What does the title ‘The Return of the Native’ mean in Michael Madhusudan Dutt’s life?",
        steps: ["The ‘native’ is Michael himself, a son of Sagardari on the bank of the Kopotaksho.", "He left his roots — religion, language and culture — dreaming of becoming an English poet, but did not get the fame he wanted.", "Later he returned to his mother tongue and wrote great works in Bangla.", "So the title refers to his return to his roots, which brought him true glory."] },
      commonMistake: "মাইকেলের জন্মস্থান যশোরের সাগরদাঁড়ি (কেশবপুর) — অনেকে কলকাতা লিখে ভুল করে।",
      mcq: [
        m("‘Eid’ means —", ["happiness", "holiday", "prayer", "travel"], 0, "Lesson 1."),
        m("During Eid, many city people —", ["rush back to their village homes", "go abroad", "stay at office", "avoid relatives"], 0, "To meet near and dear ones."),
        m("A bad effect of the Eid rush is —", ["transport accidents", "less traffic", "cheaper tickets", "empty launches"], 0, "Overcrowded buses, trains and launches."),
        m("Michael Madhusudan Dutt was born in —", ["Sagardari, Jashore", "Kolkata", "Dhaka", "Sylhet"], 0, "On the bank of the Kopotaksho."),
        m("From an early age Michael wanted to be —", ["an Englishman in form and manner", "a farmer", "a soldier", "a doctor"], 0, "Lesson 3."),
        m("Michael finally achieved fame by writing in —", ["Bangla", "English", "French", "Latin"], 0, "He returned to his mother tongue."),
        m("‘The Return of the Native’ means Michael’s return to —", ["his roots and mother tongue", "England", "his school", "Kolkata"], 0, "Title meaning."),
        m("‘Floating people’ refers to —", ["people without a fixed home", "swimmers", "boatmen", "tourists"], 0, "ছিন্নমূল মানুষ।"),
        m("In ‘In Search of Identity’, the letters are from —", ["a newspaper’s problem page", "a school notice", "a history book", "a diary"], 0, "Avajon’s Problem Page."),
        m("‘Makeshift’ means —", ["temporary", "permanent", "beautiful", "expensive"], 0, "অস্থায়ী।"),
        m("‘Ire’ means —", ["anger", "joy", "iron", "fear"], 0, "ক্রোধ।"),
        m("The main theme of Unit 12 is —", ["love for one’s roots and identity", "space travel", "sports", "cooking"], 0, "Roots.")
      ],
      short: [
        s("Why do people rush home during Eid despite many problems?", 3, "Eid means happiness, and people want to share it with their parents, relatives and friends in their native village. The bond with family and roots is so strong that overcrowded transport, high fares and even the risk of accidents cannot stop them from going home.", ["Reason", "Expression"]),
        s("Write a short letter to the editor about the suffering of passengers during Eid (body only).", 5, "Through your daily I want to draw the attention of the authorities to the terrible suffering of passengers during Eid. Every year thousands of people travel home, but buses, trains and launches become dangerously overcrowded and fares rise unfairly. Many accidents take precious lives. I request the authorities to arrange extra transport, control fares, ensure the fitness of vehicles and launches, and keep strict watch on the roads and rivers.", ["Problem", "Suggestions", "Language"])
      ]
    }),

    u(13, "eft9-loneliness", "Unit 13 · Loneliness", {
      goal: "নিঃসঙ্গতার কারণ, প্রভাব ও প্রতিকার নিয়ে প্রবন্ধ, ‘Solitude’ কবিতা এবং ‘The Story of an Hour’ গল্প বুঝে শব্দভান্ডার বাড়ানো, প্রসঙ্গ থেকে অর্থ অনুমান এবং মত প্রকাশ করতে পারা।",
      keyPoints: [
        "Lesson 1 · Loneliness: Causes, Effects and Prevention (Lindsay Modglin): নিঃসঙ্গতা প্রায় সবার জীবনে কখনো না কখনো আসে; অসুস্থতা বা মহামারির মতো ঘটনায় তা বাড়ে। কারণ: সম্পর্কের অভাব, স্থান বদল, প্রিয়জন হারানো, সামাজিক বিচ্ছিন্নতা। প্রভাব: হতাশা, উদ্বেগ, ঘুমের সমস্যা ও শারীরিক রোগের ঝুঁকি।",
        "প্রতিকার: পরিবার ও বন্ধুদের সঙ্গে যোগাযোগ, সমমনা দলে যুক্ত হওয়া, স্বেচ্ছাসেবা, শখের চর্চা, ব্যায়াম এবং প্রয়োজনে বিশেষজ্ঞের সাহায্য নেওয়া। একা থাকা (alone) আর নিঃসঙ্গ বোধ করা (lonely) এক নয়।",
        "Lesson 2 · Solitude (Ella Wheeler Wilcox): হাসলে পৃথিবী তোমার সঙ্গে হাসে, কাঁদলে কাঁদতে হয় একা — সুখের দিনে সবাই পাশে থাকে, দুঃখের দিনে অনেকে সরে যায়। কবিতাটি মানুষের স্বার্থপরতা ও দুঃখের নিঃসঙ্গতাকে তুলে ধরে।",
        "Lesson 3 · The Story of an Hour (Kate Chopin): হৃদ্‌রোগী মিসেস ম্যালার্ডকে সাবধানে স্বামী ব্রেন্টলির রেল দুর্ঘটনায় মৃত্যুর খবর দেওয়া হয়। প্রথমে শোক, পরে একা ঘরে বসে তিনি এক অপ্রত্যাশিত মুক্তির অনুভূতি পান। কিন্তু শেষে স্বামী জীবিত ফিরে এলে আকস্মিক ধাক্কায় তাঁর মৃত্যু হয় — চিকিৎসকেরা বলেন ‘আনন্দের আঘাতে’। গল্পটি নারীর ব্যক্তিস্বাধীনতার আকাঙ্ক্ষা ও বিদ্রূপময় পরিণতি দেখায়।",
        "দক্ষতা: প্রসঙ্গ থেকে শব্দের অর্থ অনুমান (inferring meaning), কবিতার মূলভাব লেখা, গল্পের শেষের বিদ্রূপ (irony) ব্যাখ্যা।"
      ],
      tables: [
        lessons([["1", "Loneliness: Causes, Effects and Prevention — Lindsay Modglin", "নিঃসঙ্গতার কারণ, প্রভাব ও প্রতিকার"], ["2", "Solitude — Ella Wheeler Wilcox", "সুখে সঙ্গী, দুঃখে একা"], ["3", "The Story of an Hour — Kate Chopin", "এক ঘণ্টার আবেগ ও বিদ্রূপ"]]),
        vocab([["universal", "felt by everyone", "সর্বজনীন"], ["pervasive", "spreading everywhere", "সর্বব্যাপী"], ["isolation", "being separated from others", "বিচ্ছিন্নতা"], ["mirth", "joy and laughter", "আনন্দ"], ["woe", "great sorrow", "দুঃখ"], ["afflicted", "suffering from", "পীড়িত"], ["irony", "an opposite or unexpected outcome", "বিদ্রূপ, পরিহাস"], ["solitude", "the state of being alone", "নির্জনতা"]])
      ],
      example: { prompt: "Write the central idea of ‘Solitude’ in 3–4 sentences.",
        steps: ["The poem says that when we are happy, people gladly join us, but in sorrow we are left alone.", "The world has enough troubles of its own, so it seeks pleasure and avoids sadness.", "Friends crowd around us in success but turn away in grief.", "Thus the poet shows the selfish side of people and the loneliness of suffering."] },
      commonMistake: "‘The Story of an Hour’-এ মিসেস ম্যালার্ড শুধু আনন্দে মারা যাননি — গল্পের বিদ্রূপ হলো, স্বামীকে জীবিত দেখে সদ্য পাওয়া স্বাধীনতার স্বপ্ন ভেঙে যাওয়ার ধাক্কাই তাঁর মৃত্যুর কারণ, যদিও চিকিৎসকেরা বলেন ‘joy that kills’।",
      mcq: [
        m("According to Lesson 1, loneliness is —", ["a universal emotion", "a rare disease", "only for old people", "always good"], 0, "Most people feel it at some time."),
        m("Which can make loneliness feel more pervasive?", ["An illness or a pandemic", "A birthday party", "A sunny day", "A good result"], 0, "As mentioned in the article."),
        m("Which is a way to prevent loneliness?", ["Staying connected with family and friends", "Avoiding everyone", "Sleeping all day", "Staying online all night"], 0, "Social connection helps."),
        m("‘Solitude’ was written by —", ["Ella Wheeler Wilcox", "Kate Chopin", "Robert Frost", "Joann Snow Duncanson"], 0, "Lesson 2."),
        m("According to ‘Solitude’, when you laugh —", ["the world laughs with you", "you laugh alone", "people get angry", "nobody notices"], 0, "But when you weep, you weep alone."),
        m("‘Mirth’ means —", ["joy", "sorrow", "earth", "fear"], 0, "আনন্দ।"),
        m("‘Woe’ means —", ["great sorrow", "wonder", "work", "wealth"], 0, "দুঃখ।"),
        m("‘The Story of an Hour’ was written by —", ["Kate Chopin", "Maria Edgeworth", "Jamaica Kincaid", "Lindsay Modglin"], 0, "Lesson 3."),
        m("Mrs Mallard was afflicted with —", ["heart trouble", "eye disease", "fever", "a broken leg"], 0, "So the news was broken gently."),
        m("Who first told Mrs Mallard about her husband’s death?", ["Her sister Josephine", "Richards", "A doctor", "Her husband"], 0, "In broken sentences."),
        m("Brently Mallard was reported killed in —", ["a railroad disaster", "a fire", "a war", "a flood"], 0, "But he was alive."),
        m("‘Irony’ in a story means —", ["an outcome opposite to what is expected", "a happy ending", "a list of characters", "a long description"], 0, "বিদ্রূপ বা পরিহাস।")
      ],
      short: [
        s("What are the causes of loneliness? Mention three ways to overcome it.", 5, "Loneliness can be caused by lack of close relationships, moving to a new place, losing a loved one, illness or social isolation. To overcome it, one should keep in touch with family and friends, join clubs or volunteer work with like-minded people, and take care of the body through exercise and hobbies. If the feeling continues, talking to a counsellor or doctor is helpful.", ["Causes", "Three remedies"]),
        s("Explain the ending of ‘The Story of an Hour’.", 3, "At the end, Brently Mallard returns home alive because he was not in the accident. Seeing him, Mrs Mallard dies of shock. The doctors say she died of a joy that kills, but the real irony is that she died because her newly felt freedom was suddenly taken away.", ["Event", "Irony"])
      ]
    }),

    u(14, "eft9-renewable-energy", "Unit 14 · Renewable Energy", {
      goal: "শক্তির উৎস, জীবাশ্ম জ্বালানির সংকট এবং সৌর, বায়ু, পানিবিদ্যুৎ, বায়োমাস ও জৈবজ্বালানির মতো নবায়নযোগ্য শক্তি সম্পর্কে পড়ে প্রশ্নের উত্তর, তুলনা ও মতামতধর্মী লেখা তৈরি করতে পারা।",
      keyPoints: [
        "Lesson 1 · Renewable Energy Sources (Part 1): ভারতের সাবেক রাষ্ট্রপতি ও বিজ্ঞানী এ পি জে আবদুল কালাম এক বিজ্ঞান কংগ্রেসে বলেন, কাঠ ও জৈবপদার্থ নির্ভর যুগ প্রায় শেষ; তেল ও প্রাকৃতিক গ্যাসের যুগও শিগগির শেষ হবে। তাই ভবিষ্যতের শক্তি-সংকট মোকাবিলায় নবায়নযোগ্য উৎসে যেতে হবে।",
        "Lesson 2 · Renewable Energy Sources (Part 2): বিশ্ব এখনো পেট্রোলিয়াম, কয়লা ও গ্যাসের ওপর নির্ভরশীল। শক্তির উৎস দুই প্রকার: নবায়নযোগ্য ও অনবায়নযোগ্য। জীবাশ্ম জ্বালানির তিন সমস্যা — সীমিত মজুত, ক্রমশ ব্যয়বহুল হওয়া এবং পোড়ালে পরিবেশদূষণ ও জলবায়ু পরিবর্তন।",
        "নবায়নযোগ্য উৎস: সৌরশক্তি (সোলার প্যানেল), বায়ুশক্তি (উইন্ডমিল), পানিবিদ্যুৎ (বাঁধে পানির প্রবাহ — বাংলাদেশে কাপ্তাই), জৈবশক্তি ও বায়োগ্যাস (গোবর ও জৈব বর্জ্য), ভূতাপীয় শক্তি ও জোয়ার-ভাটার শক্তি। এগুলো অফুরন্ত ও পরিবেশবান্ধব।",
        "বাংলাদেশে প্রাসঙ্গিকতা: গ্রামে সোলার হোম সিস্টেম বিদ্যুৎহীন এলাকায় আলো পৌঁছেছে; বায়োগ্যাসে রান্না ও সার দুটিই মেলে। সীমাবদ্ধতা: শুরুতে খরচ বেশি, আবহাওয়ানির্ভরতা ও সংরক্ষণ প্রযুক্তির প্রয়োজন।",
        "শব্দভান্ডারের কাজ: শক্তি-সম্পর্কিত শব্দ চিনে বেমানান শব্দ (odd one) বাছাই; লেখার কাজ: ‘Renewable energy is the future’ বিষয়ে অনুচ্ছেদ বা বিতর্ক।"
      ],
      tables: [
        { title: "Energy sources · শক্তির উৎস", headings: ["Renewable", "How it works", "Non-renewable"], rows: [["Solar", "Sunlight to electricity by solar panels", "Coal"], ["Wind", "Wind turns turbines", "Petroleum (oil)"], ["Hydro", "Flowing water turns turbines", "Natural gas"], ["Biomass / Biogas", "Organic waste burnt or fermented", "Nuclear fuel (uranium)"], ["Geothermal / Tidal", "Earth’s heat / sea tides", "—"]] },
        vocab([["renewable", "can be replaced naturally", "নবায়নযোগ্য"], ["finite", "limited", "সীমিত"], ["fossil fuel", "fuel formed from ancient remains", "জীবাশ্ম জ্বালানি"], ["era", "a long period of time", "যুগ"], ["crisis", "a time of great difficulty", "সংকট"], ["turbine", "a machine turned by wind or water", "টারবাইন"], ["eco-friendly", "not harmful to the environment", "পরিবেশবান্ধব"], ["rely on", "depend on", "নির্ভর করা"]])
      ],
      example: { prompt: "Why should we depend more on renewable energy? Give three reasons.",
        steps: ["Fossil fuels like oil, gas and coal are finite and will run out one day, but sunlight and wind will never finish.", "Fossil fuels are becoming more expensive, while the cost of solar and wind power is falling.", "Burning fossil fuels pollutes the air and causes climate change, whereas renewable energy is clean and eco-friendly."] },
      commonMistake: "প্রাকৃতিক গ্যাসকে ‘renewable’ লেখা ভুল — এটি জীবাশ্ম জ্বালানি, অনবায়নযোগ্য।",
      mcq: [
        m("Who said that the age of oil and natural gas would soon be over?", ["APJ Abdul Kalam", "Steve Jobs", "Amitav Ghosh", "Zainul Abedin"], 0, "Lesson 1."),
        m("APJ Abdul Kalam was a former — of India.", ["President", "Prime Minister", "Chief Justice", "Army Chief"], 0, "Also a scientist."),
        m("Which is a renewable source of energy?", ["Solar energy", "Coal", "Petroleum", "Natural gas"], 0, "Sunlight is endless."),
        m("Which is a non-renewable source of energy?", ["Coal", "Wind", "Water", "Sunlight"], 0, "A fossil fuel."),
        m("Fossil fuels are called ‘finite’ because they are —", ["limited", "endless", "cheap", "clean"], 0, "They will run out."),
        m("One problem of fossil fuels mentioned in Lesson 2 is that they will —", ["become too expensive", "become free", "never finish", "stop pollution"], 0, "Along with being finite and polluting."),
        m("Wind energy is produced by —", ["wind turning turbines", "burning coal", "solar panels", "digging wells"], 0, "Windmills."),
        m("Hydroelectricity is produced using —", ["flowing water", "sunlight", "gas", "sand"], 0, "Like Kaptai in Bangladesh."),
        m("Biogas is produced from —", ["cow dung and organic waste", "petrol", "sea water", "stones"], 0, "Renewable."),
        m("‘Eco-friendly’ means —", ["not harmful to the environment", "very expensive", "made in factories", "dangerous"], 0, "পরিবেশবান্ধব।"),
        m("‘Rely on’ means —", ["depend on", "reply to", "relax", "remove"], 0, "নির্ভর করা।"),
        m("Solar home systems are especially useful in —", ["remote villages without grid electricity", "deep mines", "underwater", "big power plants only"], 0, "They bring light to off-grid areas.")
      ],
      short: [
        s("Write a paragraph on ‘Solar energy’ (about 70 words).", 6, "Solar energy is the energy we get from sunlight. It is a clean, renewable and almost endless source of power. Solar panels convert sunlight into electricity, which can run lights, fans and even irrigation pumps. In Bangladesh, solar home systems have brought electricity to many remote villages and islands. Though the initial cost is high, it saves money in the long run and does not pollute the air. So solar energy can be a key to our future energy security.", ["Content", "Language"]),
        s("What are the differences between renewable and non-renewable energy?", 3, "Renewable energy comes from sources that are naturally replaced, such as the sun, wind and water, and it is clean. Non-renewable energy comes from limited sources like coal, oil and gas, which take millions of years to form, will run out, and pollute the environment when burnt.", ["Clear contrast"])
      ]
    }),

    u(15, "eft9-media-e-communication", "Unit 15 · Media and Modes of E-communication", {
      goal: "ইলেকট্রনিক যোগাযোগের মাধ্যম, সামাজিক যোগাযোগমাধ্যম ও ই-লার্নিংয়ের সুবিধা-অসুবিধা বুঝে প্রশ্নের উত্তর, ইমেইল লেখা, বিতর্ক ও ঘটনাক্রম বর্ণনা করতে পারা।",
      keyPoints: [
        "Lesson 1 · Media and Modes of E-communication: অফিসে একজন নাগরিকের সাধারণ দিন শুরু হয় চা-কফি আর সহকর্মীদের শুভেচ্ছা দিয়ে, তারপর কম্পিউটারে লগ ইন — ইমেইল, ওয়েবসাইট, ব্লগ, ই-কমার্স, ভিডিও কনফারেন্স এখন দৈনন্দিন। ইন্টারনেটকে ‘তথ্যের মহাসড়ক’ (information superhighway) বলা হয়।",
        "Lesson 2 · Social Network Services: ইন্টারনেট প্রযুক্তিতে তৈরি ওয়েবসাইট যা মানুষের মধ্যে সামাজিক সম্পর্ক গড়তে সাহায্য করে — ফেসবুক, লিংকডইন, এক্স (সাবেক টুইটার) ইত্যাদি। ব্যবহারকারীরা প্রোফাইল তৈরি করে ছবি, ভাবনা ও খবর শেয়ার করে। সুবিধা: যোগাযোগ, তথ্য ও ব্যবসা; ঝুঁকি: আসক্তি, গোপনীয়তা হারানো, গুজব ও সাইবার অপরাধ।",
        "Lesson 3 · E-learning: ব্ল্যাকবোর্ড-বেঞ্চ ছাড়াই কম্পিউটার ও ইন্টারনেটের মাধ্যমে শেখা — অনলাইন কোর্স, ডিজিটাল অভিধান ও বিশ্বকোষ (বাংলাপিডিয়া, উইকিপিডিয়া), টিভি-ক্লাস, মাল্টিমিডিয়া কনটেন্ট। সুবিধা: যেকোনো সময়-স্থানে শেখা, খরচ কম; সীমাবদ্ধতা: ইন্টারনেট ও ডিভাইসের অভাব, মুখোমুখি যোগাযোগ কম।",
        "লেখার কাজ: বন্ধুকে বা প্রতিষ্ঠানে ইমেইল (To, Subject, Greeting, Body, Closing), ‘Social media: a blessing or a curse’ বিতর্ক, ই-লার্নিং নিয়ে অনুচ্ছেদ।",
        "নিরাপদ ব্যবহার: শক্তিশালী পাসওয়ার্ড, ব্যক্তিগত তথ্য গোপন রাখা, যাচাই না করে খবর শেয়ার না করা এবং স্ক্রিন-সময় নিয়ন্ত্রণ।"
      ],
      tables: [
        lessons([["1", "Media and Modes of E-communication", "দৈনন্দিন জীবনে ই-যোগাযোগ"], ["2", "Social Network Services", "সামাজিক যোগাযোগমাধ্যমের সুফল-কুফল"], ["3", "E-learning", "প্রযুক্তিনির্ভর শিক্ষা"]]),
        vocab([["e-communication", "communication through electronic devices", "ইলেকট্রনিক যোগাযোগ"], ["inevitable", "certain to happen", "অনিবার্য"], ["facilitate", "to make easy", "সহজ করা"], ["profile", "a description of a user", "পরিচিতি পাতা"], ["privacy", "freedom from being observed", "গোপনীয়তা"], ["addiction", "inability to stop a habit", "আসক্তি"], ["virtual", "existing online, not physically", "ভার্চুয়াল"], ["access", "the right or chance to use", "প্রবেশাধিকার"]])
      ],
      example: { prompt: "Write an email to your friend telling him about an online course you have joined (key parts).",
        steps: ["To: rafi@example.com · Subject: My new online course", "Dear Rafi, hope you are well. I have recently joined a free online course on basic computer programming.", "I watch short video lessons every evening, do quizzes and even ask questions to the teacher in a forum. It saves time and money, and I can learn at my own pace.", "You may join too; I will send you the link. Best wishes, Tanim."] },
      commonMistake: "ইমেইলে Subject লাইন বাদ দেওয়া বা চিঠির মতো ঠিকানা-তারিখ লেখা সাধারণ ভুল; ইমেইলে To, Subject, অভিবাদন, মূল অংশ ও সমাপ্তি থাকলেই যথেষ্ট।",
      mcq: [
        m("For many office workers today, logging in the computer has become —", ["an automatic behaviour", "impossible", "a holiday task", "rare"], 0, "Lesson 1."),
        m("The internet is often called the —", ["information superhighway", "world library", "global market only", "digital river"], 0, "A common phrase."),
        m("Social network services help people to —", ["build social relations online", "repair cars", "grow crops", "cook food"], 0, "Lesson 2."),
        m("The most popular social media site mentioned in Lesson 2 is —", ["Facebook", "Wikipedia", "Banglapedia", "Google Maps"], 0, "Along with LinkedIn and X."),
        m("X was formerly known as —", ["Twitter", "Facebook", "Google+", "LinkedIn"], 0, "Renamed."),
        m("Which is a risk of social media?", ["Loss of privacy", "Better communication", "Easy sharing", "Learning new things"], 0, "Also addiction and rumours."),
        m("E-learning means learning through —", ["electronic media and the internet", "blackboard only", "letters by post", "radio only"], 0, "Lesson 3."),
        m("Which is a digital educational resource mentioned in Lesson 3?", ["Banglapedia", "A newspaper hawker", "A bicycle", "A chalk"], 0, "Also Wikipedia and Oxford Dictionary."),
        m("An advantage of e-learning is —", ["learning anytime and anywhere", "no need of devices", "no electricity required", "always face-to-face"], 0, "Flexible learning."),
        m("‘Facilitate’ means —", ["to make easy", "to make difficult", "to face", "to finish"], 0, "সহজ করা।"),
        m("‘Inevitable’ means —", ["certain to happen", "invisible", "impossible", "unfair"], 0, "অনিবার্য।"),
        m("Which part is essential in an email?", ["Subject", "Postal stamp", "Envelope", "Signature by pen"], 0, "Tells the topic.")
      ],
      short: [
        s("Is social media a blessing or a curse? Give your opinion with reasons (4–5 sentences).", 5, "In my opinion, social media is a blessing if used wisely. It helps us stay connected with family and friends, share knowledge and even run online businesses. During emergencies, information spreads quickly through it. However, it becomes a curse when people get addicted, spread rumours or lose their privacy. So the key is responsible and limited use.", ["Opinion", "Reasons", "Language"]),
        s("Write three advantages and two limitations of e-learning.", 5, "Advantages: students can learn anytime and anywhere; good teachers and resources reach remote areas; it often costs less. Limitations: many students lack internet and devices; there is less face-to-face interaction and discipline.", ["Three advantages", "Two limitations"])
      ]
    }),

    u(16, "eft9-graffiti", "Unit 16 · Graffiti", {
      goal: "বাংলাদেশের গণআন্দোলনে গ্রাফিতির ভূমিকা, শিল্পরূপ হিসেবে গ্রাফিতি ও দেয়ালচিত্রের পার্থক্য এবং নাগরিক দায়িত্ব নিয়ে পাঠ বুঝে প্রশ্নের উত্তর ও লিখিত মতামত দিতে পারা।",
      keyPoints: [
        "গ্রাফিতি হলো দেয়াল বা প্রকাশ্য স্থানে আঁকা বা লেখা বার্তা ও ছবি। পাঠের শুরুতে বেনামি স্ট্রিট আর্টিস্ট ব্যাংকসির ভাবনা আসে — শিল্প বিচলিতকে স্বস্তি দেয় আর স্বস্তিতে থাকা ক্ষমতাবানকে বিচলিত করে।",
        "পাঠ্যবই অনুযায়ী ১৯৬০-এর দশক থেকে বাংলাদেশে গ্রাফিতি প্রতিবাদের হাতিয়ার: ১৯৬৬ সালে ছাত্রকর্মীরা দেয়ালে স্বৈরশাসনবিরোধী স্লোগান লিখতেন; ১৯৮৭ সালের ১০ নভেম্বর গণতন্ত্রের দাবিতে বুকে-পিঠে স্লোগান লিখে মিছিলে আসা নূর হোসেনের ছবি পরে দেয়ালচিত্রের প্রতীক হয়ে ওঠে।",
        "২০২৪ সালের জুলাই অভ্যুত্থানের সময় কোটা সংস্কার আন্দোলনে রংপুরের বেগম রোকেয়া বিশ্ববিদ্যালয়ের শিক্ষার্থী আবু সাঈদ নিহত হওয়ার ঘটনা এবং দেয়ালে দেয়ালে স্প্রে-রঙের স্লোগান ও দেয়ালচিত্র পাঠে উঠে এসেছে। অনেক দেয়ালচিত্রে সব সম্প্রদায়ের অন্তর্ভুক্তি ও বৈচিত্র্যের বার্তা ছিল।",
        "গ্রাফিতি বনাম দেয়ালচিত্র (wall art): দেয়ালচিত্র সাধারণত অনুমতি নিয়ে, পরিকল্পিতভাবে ও সময় নিয়ে আঁকা হয়; গ্রাফিতি দ্রুত, তাৎক্ষণিক ও প্রায়ই বেনামে আঁকা হয় — এর উদ্দেশ্য ক্ষমতাকে প্রশ্ন করা ও প্রতিবাদ লিপিবদ্ধ করা।",
        "গ্রাফিতির শক্তি তার স্থায়িত্বে — এটি সমষ্টিগত স্মৃতি ধরে রাখে, প্রান্তিক মানুষের কণ্ঠ তুলে ধরে। পাঠের শেষে নাগরিক হিসেবে আমাদের দায়িত্ব নতুন করে ভাবার আহ্বান।",
        "পরীক্ষার প্রস্তুতি: পাঠ থেকে তথ্যভিত্তিক প্রশ্ন (সাল, ব্যক্তি, স্থান), গ্রাফিতি ও দেয়ালচিত্রের পার্থক্য এবং ‘Graffiti as a form of art’ বিষয়ে মতামতধর্মী লেখা। উত্তরে পাঠ্যবইয়ের তথ্যই ব্যবহার করো।"
      ],
      tables: [
        { title: "Graffiti vs wall art · গ্রাফিতি বনাম দেয়ালচিত্র", headings: ["Point", "Graffiti", "Wall art"], rows: [["Creation", "Quick, spontaneous", "Planned, takes time and care"], ["Permission", "Usually without permission", "Usually organised and sanctioned"], ["Identity", "Often anonymous", "Artist often known"], ["Purpose", "Protest, challenge power", "Decoration, message, memory"]] },
        vocab([["graffiti", "writing or drawing on public walls", "দেয়াললিখন"], ["dissent", "disagreement with authority", "ভিন্নমত, প্রতিবাদ"], ["defiance", "open resistance", "অবাধ্যতা, প্রতিরোধ"], ["spontaneous", "done without planning", "স্বতঃস্ফূর্ত"], ["anonymous", "with name unknown", "বেনামি"], ["subversive", "trying to weaken established power", "প্রচলিত ক্ষমতাবিরোধী"], ["marginalised", "pushed to the edge of society", "প্রান্তিক"], ["collective memory", "memory shared by a group", "সমষ্টিগত স্মৃতি"]])
      ],
      example: { prompt: "How is graffiti different from wall art? Answer in 3–4 sentences using the text.",
        steps: ["Wall art is usually organised and sanctioned, and artists can take time and care to create it.", "Graffiti, on the other hand, is quick and spontaneous and is often made anonymously because of the risk of being caught.", "Its main purpose is to challenge power and record protest, while wall art often decorates or preserves memories.", "That is why graffiti is called a more subversive, guerrilla form of expression."] },
      commonMistake: "এ ইউনিটের উত্তরে নিজের রাজনৈতিক মত বা পাঠের বাইরের তথ্য যোগ করার দরকার নেই; প্রশ্ন অনুযায়ী পাঠ্যবইয়ে দেওয়া ঘটনা, সাল ও ব্যাখ্যা দিয়ে লেখো।",
      mcq: [
        m("Graffiti is —", ["writing or drawing on public walls", "a kind of music", "a newspaper column", "a sports event"], 0, "Definition."),
        m("The quotation about art comforting the disturbed is linked to —", ["Banksy", "Shakespeare", "Robert Frost", "Zainul Abedin"], 0, "A pseudonymous street artist."),
        m("According to the text, graffiti has served as a voice of resistance in Bangladesh since the —", ["1960s", "1990s", "2010s", "1800s"], 0, "From the 1960s."),
        m("Abu Sayeed was a student of —", ["Begum Rokeya University, Rangpur", "Dhaka University", "Chittagong University", "Rajshahi University"], 0, "As described in the unit."),
        m("Noor Hossain’s photograph was taken on —", ["10 November 1987", "21 February 1952", "16 December 1971", "26 March 1971"], 0, "During a pro-democracy protest."),
        m("Compared with wall art, graffiti is usually —", ["quick and spontaneous", "slow and planned", "always paid for", "made only in museums"], 0, "Graffiti vs wall art."),
        m("Graffiti artists often remain anonymous because of —", ["the risk of persecution", "lack of paint", "bad weather", "too much fame"], 0, "Threat of detection."),
        m("‘Dissent’ means —", ["disagreement with authority", "descent", "agreement", "decoration"], 0, "ভিন্নমত।"),
        m("‘Anonymous’ means —", ["with name unknown", "very famous", "angry", "ancient"], 0, "বেনামি।"),
        m("‘Spontaneous’ means —", ["done without planning", "done slowly", "done by machines", "done secretly at home"], 0, "স্বতঃস্ফূর্ত।"),
        m("According to the text, graffiti helps preserve —", ["collective memory", "food", "electricity", "money"], 0, "Memory of struggles."),
        m("One learning outcome of the unit is to —", ["recognise graffiti as a form of art", "learn painting tools only", "write a poem", "learn cooking"], 0, "Also to redefine citizens’ responsibilities.")
      ],
      short: [
        s("How does graffiti contribute to collective memory? (3–4 sentences, based on the text)", 4, "Graffiti records the slogans, pain and hopes of people during movements on public walls. These images and words remind people of the struggles long after the events, as seen from the 1960s to the July uprising. They also keep alive the voices of marginalised people. So graffiti becomes an enduring record of collective memory.", ["Points from text", "Expression"]),
        s("Why is graffiti called a ‘guerrilla’ form of expression?", 3, "Graffiti is made quickly and secretly, often at night and without permission, and the artists usually stay anonymous to avoid being caught. Like guerrilla fighters, they act suddenly to challenge power and then disappear. That is why it is called a guerrilla form of expression.", ["Reason"])
      ]
    })
  ]));
})();

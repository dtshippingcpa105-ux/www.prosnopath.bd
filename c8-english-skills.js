// ৮ম শ্রেণি ইংরেজি: পুরোনো প্রশ্ন-অধ্যায়গুলোর (Connectors, Articles and Prepositions, Right Form of Verbs, Sentence Transformation and Punctuation, Email and Composition, Vocabulary in Context, Reading: The Little Bird) পূর্ণ নোট ও প্রশ্ন।
// অধ্যায়ের নাম data.js-এর প্রশ্নব্যাংকের নামের সঙ্গে হুবহু মিল রাখা হয়েছে, যাতে আগের প্রশ্নও একই অধ্যায়ে থাকে। প্রশ্নপাঠের নিজস্ব লেখা; MCQ-তে প্রথম বিকল্পটি সঠিক।
(() => {
  if (typeof STUDY_CHAPTERS === "undefined") return;
  const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 17);
  const url = "https://nctb.gov.bd/pages/static-pages/695b9858c4774958d7b703d8";
  const GR = "এনসিটিবি · অষ্টম শ্রেণির English Grammar and Composition";
  const EFT = "এনসিটিবি · অষ্টম শ্রেণির English For Today";
  const add = (list) => {
    for (const [slug, chapter, book, pages, goal, keyPoints, commonMistake, mcq, short] of list) {
      STUDY_CHAPTERS.push({
        id: "c8-english-skill-" + slug, number: null, classId: "c8", subjectId: "english", chapter, goal, keyPoints, commonMistake,
        source: { label: book, url, pages },
        mcq: mcq.map(([q, opts, explain]) => { const s = hash(q) % opts.length; return { q, options: opts.map((_, i) => opts[(i + s) % opts.length]), answer: (opts.length - s) % opts.length, explain: explain || "" }; }),
        short: short.map(([q, solution, marks]) => ({ q, marks: marks || 2, solution }))
      });
    }
  };

  add([
  ["connectors", "Connectors", GR, "৭০–৮৯, ১৩৬–১৪৯",
    "and, but, so, because, although, however, therefore-এর মতো connector দিয়ে বাক্য ও ভাবের মধ্যে সঠিক সম্পর্ক (যোগ, বিপরীত, কারণ, ফল, সময়, শর্ত) তৈরি করতে পারবে।",
    [
      "Connector (linking word) দুটি শব্দ, বাক্যাংশ বা বাক্যকে যুক্ত করে এবং তাদের মধ্যে সম্পর্ক বোঝায়। পরীক্ষায় শূন্যস্থানে connector বসানো ও বাক্য জোড়া—দুই ধরনের প্রশ্ন আসে।",
      "যোগ (addition): and, also, besides, moreover, in addition, as well as। He is clever; moreover, he is hardworking।",
      "বিপরীত (contrast): but, yet, though/although, however, nevertheless, on the other hand, whereas। He is rich, but he is not happy।",
      "কারণ (reason): because, as, since, because of/due to (+ noun)। I stayed home because I was ill / because of illness।",
      "ফল (result): so, therefore, thus, as a result, consequently। It rained heavily; therefore, the match was cancelled।",
      "সময় (time): when, while, before, after, until/till, as soon as। He left as soon as the bell rang।",
      "শর্ত (condition): if, unless (= if not), provided that, in case। Unless you study, you will fail (unless-এর পরে not বসে না)।",
      "উদ্দেশ্য ও উদাহরণ: so that, in order to; for example, such as। ক্রম: first, then, next, finally। উপসংহার: in short, in conclusion।",
      "বিরামচিহ্ন: however, therefore, moreover বাক্যের মাঝে এলে আগে semicolon বা full stop এবং পরে comma বসে। although/because দিয়ে বাক্য শুরু হলে প্রথম clause-এর পরে comma।"
    ],
    "although ও but, because ও so একই বাক্যে একসঙ্গে বসবে না। আর because-এর পরে clause (subject + verb) বসে, because of-এর পরে noun: because of rain (because of it rained নয়)।",
    [
      ["He was ill; ___, he went to school.", ["however", "therefore", "because", "so that"], "বিপরীত ভাব।"],
      ["She studied hard; ___, she got a golden A+.", ["therefore", "however", "although", "but"], "ফল বোঝায়।"],
      ["___ it was raining, they played football.", ["Although", "Because", "So", "Unless"], "বিপরীত ভাব, বাক্যের শুরুতে।"],
      ["The match was postponed ___ bad weather.", ["because of", "because", "although", "so"], "noun-এর আগে because of।"],
      ["You will miss the bus ___ you hurry.", ["unless", "if", "because", "so"], "unless = if not।"],
      ["He is intelligent; ___, he is very polite.", ["moreover", "however", "therefore", "unless"], "যোগ।"],
      ["Wait here ___ I come back.", ["until", "unless", "although", "so"], "সময়।"],
      ["He saved money ___ he could buy a bicycle.", ["so that", "because", "although", "unless"], "উদ্দেশ্য।"],
      ["I like fruits ___ mangoes and bananas.", ["such as", "therefore", "however", "unless"], "উদাহরণ।"],
      ["Which sentence is correct?", ["Although he was poor, he was honest.", "Although he was poor, but he was honest.", "Although he was poor, so he was honest.", "He was poor, although but honest."], "although ও but একসঙ্গে নয়।"],
      ["Rina likes tea, ___ her brother likes coffee.", ["whereas", "because", "so", "therefore"], "তুলনামূলক বিপরীত।"],
      ["___ the bell rang, the students ran out.", ["As soon as", "Unless", "Although", "So that"], "সময়—যেই মাত্র।"],
      ["Which connector shows result?", ["consequently", "although", "while", "unless"], "ফল বোঝায়।"],
      ["Take an umbrella ___ it rains.", ["in case", "although", "because of", "however"], "সম্ভাব্য অবস্থার জন্য সতর্কতা।"]
    ],
    [
      ["Connector কী? ব্যবহারের দিক থেকে চারটি ভাগ উদাহরণসহ লেখো।", "যে শব্দ বাক্য বা ভাবকে যুক্ত করে সম্পর্ক বোঝায় তা connector। যোগ—and, moreover; বিপরীত—but, however; কারণ—because, as; ফল—so, therefore।"],
      ["because ও because of-এর পার্থক্য লেখো।", "because-এর পরে clause বসে: He was absent because he was sick। because of-এর পরে noun বা phrase: He was absent because of sickness।"],
      ["Connector দিয়ে জোড়া দাও: (a) He is poor. He is happy. (b) It was late. We took a taxi. (c) Study hard. You will fail.", "(a) Though he is poor, he is happy. (b) It was late, so we took a taxi. (c) Unless you study hard, you will fail.", 3],
      ["উপযুক্ত connector দিয়ে অনুচ্ছেদটি সম্পূর্ণ করো: Plastic is cheap ___ useful. ___, it is harmful to the environment. ___, we should reduce its use.", "Plastic is cheap and useful. However, it is harmful to the environment. Therefore, we should reduce its use.", 3]
    ]
  ],

  ["articles-prepositions", "Articles and Prepositions", GR, "৭০–৮৯",
    "a/an/the-এর নিয়ম এবং সময়, স্থান, দিক ও বিশেষ শব্দের সঙ্গে ব্যবহৃত preposition (appropriate preposition) নির্ভুলভাবে বসাতে পারবে।",
    [
      "Article: a/an (অনির্দিষ্ট), the (নির্দিষ্ট)। a/an নির্ভর করে পরের শব্দের উচ্চারণের ধ্বনির ওপর: an hour, an MP, a university, a European।",
      "the বসে: নির্দিষ্ট বা আগে বলা noun, অদ্বিতীয় বস্তু (the sun), নদী-সাগর-পর্বতমালা (the Jamuna), superlative ও ordinal-এর আগে (the best, the first), বাদ্যযন্ত্রে (play the flute)।",
      "সময়ের preposition: at—নির্দিষ্ট সময় (at 9 o’clock, at night, at noon); on—দিন ও তারিখ (on Friday, on 21 February); in—মাস, বছর, ঋতু, দিনের অংশ (in May, in 2026, in winter, in the morning)।",
      "স্থানের preposition: at—নির্দিষ্ট বিন্দু (at the gate, at the bus stop); in—ভেতরে বা বড় এলাকা (in the room, in Dhaka); on—উপরিতলে (on the table, on the wall)।",
      "দিক ও গতি: to (গন্তব্য—go to school), into (বাইরে থেকে ভেতরে—jump into the river), from (উৎস), towards (দিকে), across (এপার থেকে ওপার), along (পাশ ধরে), through (ভেতর দিয়ে)।",
      "between দুজনের মধ্যে, among দুয়ের বেশির মধ্যে: Divide it between the two brothers / among the students।",
      "since—নির্দিষ্ট সময় থেকে (since Monday, since 2020); for—সময়ের পরিমাণ (for two hours, for three years)।",
      "Appropriate preposition (নির্দিষ্ট শব্দের সঙ্গে): afraid of, fond of, good at, interested in, proud of, angry with (ব্যক্তি) / at (বিষয়), deal in (ব্যবসা) / deal with (আচরণ), die of (রোগ), die from (আঘাত), congratulate on, depend on, differ from, prevent from, similar to, superior to।",
      "by ও with: by—কর্তা বা বাহন (by bus, written by Tagore); with—যন্ত্র দিয়ে (cut with a knife)। কিন্তু on foot, in a car।"
    ],
    "মাস ও বছরের আগে in, দিন ও তারিখের আগে on: ‘on May’ বা ‘in Friday’ ভুল। আর ‘since two hours’ ভুল—সময়ের পরিমাণে for two hours।",
    [
      ["We met ___ Friday.", ["on", "in", "at", "by"], "দিনের আগে on।"],
      ["She was born ___ 2012.", ["in", "on", "at", "since"], "বছরের আগে in।"],
      ["The class starts ___ 8 a.m.", ["at", "on", "in", "by"], "নির্দিষ্ট সময়ে at।"],
      ["I have been waiting ___ two hours.", ["for", "since", "from", "at"], "সময়ের পরিমাণ।"],
      ["He has been living here ___ 2020.", ["since", "for", "from", "in"], "নির্দিষ্ট সময় থেকে।"],
      ["The boy jumped ___ the river.", ["into", "in", "on", "at"], "বাইরে থেকে ভেতরে।"],
      ["Divide the mangoes ___ the two brothers.", ["between", "among", "with", "in"], "দুজনের মধ্যে।"],
      ["He is good ___ mathematics.", ["at", "in", "on", "for"], "good at।"],
      ["She is afraid ___ dogs.", ["of", "from", "with", "at"], "afraid of।"],
      ["He died ___ cholera.", ["of", "from", "by", "with"], "রোগে মৃত্যু—die of।"],
      ["He cut the paper ___ scissors.", ["with", "by", "of", "from"], "যন্ত্রে with।"],
      ["I congratulated him ___ his success.", ["on", "for", "at", "with"], "congratulate on।"],
      ["He went to school ___ foot.", ["on", "by", "in", "with"], "on foot।"],
      ["She plays ___ violin beautifully.", ["the", "a", "an", "no article"], "বাদ্যযন্ত্রের আগে the।"],
      ["He is ___ MP.", ["an", "a", "the", "no article"], "M উচ্চারণ ‘এম’—vowel ধ্বনি।"],
      ["The cat is sleeping ___ the table.", ["on", "in", "into", "at"], "উপরিতলে on।"]
    ],
    [
      ["at, on, in—সময় বোঝাতে কীভাবে ব্যবহৃত হয়?", "at—নির্দিষ্ট মুহূর্ত: at 7 p.m., at night। on—দিন ও তারিখ: on Sunday, on 16 December। in—মাস, বছর, ঋতু, দিনের অংশ: in March, in 1971, in summer, in the evening।"],
      ["since ও for-এর পার্থক্য উদাহরণসহ লেখো।", "since নির্দিষ্ট শুরুর সময় বোঝায়: I have known him since 2018। for সময়ের পরিমাণ বোঝায়: I have known him for eight years।"],
      ["উপযুক্ত preposition বসাও: (a) He is proud ___ his country. (b) Rahim deals ___ rice. (c) This pen is similar ___ mine.", "(a) of (b) in (c) to", 3],
      ["Article ও preposition বসাও: ___ honest man lives ___ our village. He gets up ___ dawn.", "An honest man lives in our village. He gets up at dawn."]
    ]
  ],

  ["right-form-verbs", "Right Form of Verbs", GR, "৯৯–১২৪, ১২৫–১৩৫, ১৫০–১৬২",
    "সংকেত শব্দ, subject-verb agreement, tense, gerund/infinitive ও বিশেষ গঠন দেখে বন্ধনীর verb-এর সঠিক রূপ বসাতে পারবে।",
    [
      "ধাপে ধাপে কৌশল: ১) সময় নির্দেশক শব্দ খোঁজো ২) subject একবচন না বহুবচন দেখো ৩) বাক্যের অন্য verb-এর tense দেখো ৪) বিশেষ গঠন (If, It is time, would that) আছে কি না দেখো।",
      "Present Indefinite: always, often, usually, every day, চিরসত্য—3rd person singular subject-এ verb + s/es (He plays)। Present Continuous: now, at present, Look!, Listen!—am/is/are + V-ing।",
      "Present Perfect: just, already, yet, ever, never, recently, since/for—have/has + V3। Past Indefinite: yesterday, ago, last…, in 2020—V2।",
      "Past Perfect: before-এর আগের অংশ ও after-এর পরের অংশে had + V3: The train had left before we arrived / After he had finished, he left।",
      "Subject-verb agreement: each, every, everyone, nobody-র পর singular verb (Each of the boys is present); ‘The number of’ → singular, ‘A number of’ → plural; ‘as well as / along with’-এর আগের subject অনুযায়ী verb; either…or/neither…nor-এ কাছের subject অনুযায়ী।",
      "Modal (can, must, should…) এবং let, make, help-এর পর bare infinitive: You must go; Let him play।",
      "Preposition-এর পর এবং look forward to, be used to, mind, enjoy, avoid-এর পর gerund (V-ing): I am fond of swimming; Would you mind opening the window?",
      "Passive: be + V3 (The work was done)। Participle adjective: a broken chair, a running train।",
      "বিশেষ গঠন: It is time/high time + V2 (It is time we left); I wish/would that + were/V2; If + Present → will + V1; If + Past → would + V1; If + Past Perfect → would have + V3; As if/as though + were।"
    ],
    "‘Each of the students have’ ভুল—each-এর পর singular verb: has। আর ‘I have seen him yesterday’ ভুল—নির্দিষ্ট অতীত সময়ে Past Indefinite: saw।",
    [
      ["Each of the boys ___ (be) present.", ["was", "were", "are", "have been"], "each-এর পর singular।"],
      ["The number of students ___ (be) increasing.", ["is", "are", "were", "have"], "The number of → singular।"],
      ["A number of students ___ (be) absent today.", ["are", "is", "was", "has"], "A number of → plural।"],
      ["He ___ (go) to Chattogram last week.", ["went", "has gone", "goes", "had gone"], "last week—Past Indefinite।"],
      ["I ___ (not see) him for a long time.", ["have not seen", "did not see", "do not see", "had not see"], "for + সময়, এখনো—Present Perfect।"],
      ["The patient had died before the doctor ___ (come).", ["came", "had come", "comes", "has come"], "before-এর পরের অংশ Past Indefinite।"],
      ["It is high time we ___ (start) the work.", ["started", "start", "have started", "will start"], "It is high time + V2।"],
      ["I wish I ___ (be) a doctor.", ["were", "am", "will be", "had"], "I wish + were।"],
      ["If I were a bird, I ___ (fly) in the sky.", ["would fly", "will fly", "fly", "flew"], "If + Past → would + V1।"],
      ["Would you mind ___ (close) the door?", ["closing", "to close", "close", "closed"], "mind-এর পর gerund।"],
      ["The teacher as well as the students ___ (be) present.", ["was", "were", "are", "have been"], "আগের subject (teacher) অনুযায়ী।"],
      ["Neither Rina nor her friends ___ (be) late.", ["were", "was", "is", "has been"], "কাছের subject (friends) অনুযায়ী।"],
      ["Let him ___ (do) the work.", ["do", "to do", "doing", "did"], "let-এর পর bare infinitive।"],
      ["He talks as if he ___ (be) the leader.", ["were", "is", "was being", "has been"], "as if + were।"],
      ["A ___ (break) chair is in the corner.", ["broken", "breaking", "broke", "break"], "past participle adjective।"],
      ["Look! The baby ___ (smile).", ["is smiling", "smiles", "smiled", "has smiled"], "Look!—Present Continuous।"]
    ],
    [
      ["Right form of verbs করার সময় কোন কোন বিষয় লক্ষ করতে হয়?", "সময় নির্দেশক শব্দ (yesterday, now, since), subject-এর number (singular/plural), বাক্যের অন্য verb-এর tense, verb-এর আগে modal বা preposition আছে কি না এবং If, It is time, I wish-এর মতো বিশেষ গঠন।"],
      ["Subject-verb agreement-এর চারটি নিয়ম লেখো।", "১) each/every/everyone-এর পর singular verb। ২) The number of + singular verb, A number of + plural verb। ৩) as well as/along with-এ প্রথম subject অনুযায়ী verb। ৪) either…or/neither…nor-এ কাছের subject অনুযায়ী verb।"],
      ["Right form বসাও: Rahim (get) up early every day. Yesterday he (get) up at five. He (finish) his homework before he (go) to school.", "gets; got; had finished; went", 3],
      ["Right form বসাও: (a) If you (read) more, you will learn more. (b) He is used to (walk) long distances. (c) The letter (write) yesterday.", "(a) read (b) walking (c) was written", 3]
    ]
  ],

  ["transformation-punctuation", "Sentence Transformation and Punctuation", GR, "১৩৬–১৪৯, ১৮০–১৮৭",
    "বাক্যের অর্থ ঠিক রেখে গঠন ও ধরন পরিবর্তন (Simple-Complex-Compound, Affirmative-Negative, Assertive-Interrogative-Exclamatory, Degree, Voice) করতে এবং punctuation ও capitalisation ঠিকভাবে বসাতে পারবে।",
    [
      "Transformation মানে অর্থ না বদলে বাক্যের গঠন বদলানো। পরীক্ষায় সাধারণত নির্দেশ থাকে: make it complex/compound/negative/interrogative/passive/comparative।",
      "Simple ↔ Complex ↔ Compound: Being tired, he slept (Simple) → As he was tired, he slept (Complex) → He was tired, so he slept (Compound)।",
      "In spite of / Despite + noun (Simple) ↔ Though (Complex) ↔ but (Compound): In spite of his poverty, he is honest → Though he is poor, he is honest → He is poor but honest।",
      "too…to ↔ so…that…not: The bag is too heavy to carry → The bag is so heavy that I cannot carry it।",
      "Affirmative → Negative: always → never; everyone → no one…not; only (ব্যক্তি) → none but; only (বস্তু) → nothing but; as…as → not less…than; remember → not forget।",
      "Assertive → Interrogative: হ্যাঁ-বাচক বিবৃতি না-বাচক প্রশ্নে এবং না-বাচক বিবৃতি হ্যাঁ-বাচক প্রশ্নে: He is honest → Isn’t he honest? Nobody trusts a liar → Who trusts a liar?",
      "Assertive → Exclamatory: very + adjective থাকলে How/What a: It is a very nice flower → What a nice flower it is!",
      "Punctuation: বাক্যের শুরুতে, I-তে ও নামবাচক শব্দে capital; বিবৃতির শেষে full stop; প্রশ্নে question mark; বিস্ময়ে exclamation mark; direct speech-এ comma ও inverted comma।",
      "Punctuation করার ধাপ: বাক্য কোথায় শেষ তা ঠিক করো → capital বসাও → বক্তার কথা থাকলে inverted comma ও comma → apostrophe (Rahim’s, don’t) → বাকি comma।"
    ],
    "Negative করতে গিয়ে অর্থ উল্টে ফেলো না: ‘He is always honest’-এর negative ‘He is never dishonest’, ‘He is never honest’ নয়। আর Interrogative রূপান্তরে অর্থ একই থাকে, তাই হ্যাঁ-বাচক বিবৃতি না-বাচক প্রশ্ন হয়।",
    [
      ["Complex form of ‘Being poor, he could not buy the book’:", ["As he was poor, he could not buy the book.", "He was poor and could buy the book.", "Being poor he could buy it.", "He could not buy the book being rich."], "phrase → clause।"],
      ["Compound form of ‘Though he tried hard, he failed’:", ["He tried hard but failed.", "In spite of trying hard he failed.", "He tried hard so he failed.", "Though he tried, but he failed."], "but দিয়ে দুই clause।"],
      ["Simple form of ‘Though he is rich, he is unhappy’:", ["In spite of being rich, he is unhappy.", "He is rich but unhappy.", "As he is rich, he is unhappy.", "Though rich but unhappy."], "In spite of + gerund।"],
      ["Negative form of ‘Everybody loves flowers’:", ["There is nobody who does not love flowers.", "Nobody loves flowers.", "Everybody does not love flowers.", "Somebody loves flowers."], "অর্থ ঠিক রেখে negative।"],
      ["Negative form of ‘Only Karim can solve it’:", ["None but Karim can solve it.", "Karim cannot solve it.", "Nothing but Karim can solve it.", "Only Karim cannot solve it."], "ব্যক্তি → none but।"],
      ["Interrogative form of ‘He is honest’:", ["Isn’t he honest?", "Is he honest?", "Is he not dishonest?", "Does he honest?"], "হ্যাঁ-বাচক → না-বাচক প্রশ্ন।"],
      ["Interrogative form of ‘Nobody can deny it’:", ["Who can deny it?", "Can nobody deny it?", "Who cannot deny it?", "Does nobody deny it?"], "না-বাচক → হ্যাঁ-বাচক প্রশ্ন।"],
      ["Exclamatory form of ‘The news is very sad’:", ["How sad the news is!", "What a sad news it is!", "Is the news sad?", "Sad is the news."], "uncountable news—How + adjective।"],
      ["‘The box is too heavy to lift.’ Complex form:", ["The box is so heavy that it cannot be lifted.", "The box is so heavy that it can be lifted.", "The box is heavy and can be lifted.", "The box is too heavy that it cannot lift."], "too…to → so…that…not।"],
      ["Negative of ‘I shall remember you’:", ["I shall not forget you.", "I shall not remember you.", "I shall forget you.", "I never remember you."], "remember → not forget।"],
      ["Choose the correctly punctuated sentence.", ["“Where are you going?” asked the teacher.", "“where are you going” asked the teacher.", "Where are you going? asked the teacher", "“Where are you going.” asked the teacher?"], "inverted comma, capital, question mark।"],
      ["Choose the correctly punctuated sentence.", ["Rahim’s father is a teacher.", "Rahims father is a teacher.", "rahim’s father is a teacher.", "Rahims’ father is a teacher."], "possessive ’s ও capital।"],
      ["Which needs a capital letter?", ["english", "teacher", "river", "season"], "ভাষার নাম English।"],
      ["Passive of ‘They built the bridge’:", ["The bridge was built by them.", "The bridge is built by them.", "The bridge was build by them.", "The bridge built by them."], "was + V3।"]
    ],
    [
      ["Transformation-এ অর্থ অপরিবর্তিত রাখার গুরুত্ব কী? একটি উদাহরণ দাও।", "Transformation-এ শুধু গঠন বদলায়, অর্থ একই থাকতে হয়; অর্থ বদলালে উত্তর ভুল। যেমন: He is always punctual → He is never late (অর্থ একই); He is never punctual লিখলে অর্থ উল্টে যায়।"],
      ["নির্দেশ অনুযায়ী রূপান্তর করো: (a) He is too weak to walk. (Complex) (b) Only the brave can win. (Negative) (c) It is a very beautiful garden. (Exclamatory)", "(a) He is so weak that he cannot walk. (b) None but the brave can win. (c) What a beautiful garden it is!", 3],
      ["Punctuation ও capital বসাও: the teacher said to us do you know the capital of japan", "The teacher said to us, “Do you know the capital of Japan?”", 3],
      ["Punctuation ও capital বসাও: alas my friend has failed in the exam said rina", "“Alas! My friend has failed in the exam,” said Rina."]
    ]
  ],

  ["email-composition", "Email and Composition", GR, "১৮৮–২২০",
    "লেখার প্রক্রিয়া মেনে আনুষ্ঠানিক ইমেইল, অনুচ্ছেদ ও রচনা লিখতে পারবে; subject line, topic sentence ও উপসংহার ঠিকভাবে সাজাতে পারবে।",
    [
      "যেকোনো লেখার আগে চারটি প্রশ্ন: কেন লিখছি (purpose), কে পড়বে (reader), কী লিখব (content), কোন পরিস্থিতিতে (situation)। তারপর প্রস্তুতি → খসড়া → সংশোধন।",
      "ইমেইলের কাঠামো: To → Subject → Greeting → Body → Closing → নাম। Formal ইমেইলে: Dear Sir/Madam … Best regards/Sincerely।",
      "ভালো subject line উদ্দেশ্য স্পষ্ট করে: Request for Permission to Hold a Book Fair। ‘Hello’, ‘Urgent’, ‘Please read’ দুর্বল subject।",
      "Formal ইমেইলের body: ১) উদ্দেশ্য (I am writing to request…) ২) বিবরণ (কখন, কোথায়, কারা, কীভাবে) ৩) অনুরোধ ও ধন্যবাদ (I would be grateful if you could…)।",
      "অনুচ্ছেদ (paragraph): একটি মূল ভাব। শুরুতে topic sentence, মাঝে ৫–৮টি supporting sentence (কারণ, উদাহরণ, তথ্য), শেষে concluding sentence।",
      "রচনা (composition): Introduction (বিষয় পরিচয় ও মূল ভাব) → Body (কয়েকটি অনুচ্ছেদ, প্রতিটিতে একটি দিক) → Conclusion (সারকথা ও মতামত)।",
      "Linking words লেখাকে গোছানো করে: firstly, secondly, moreover, however, for example, as a result, in conclusion।",
      "লেখার ভাষা: formal লেখায় সংক্ষিপ্ত রূপ (don’t, can’t) ও অপ্রাসঙ্গিক আবেগ এড়াও; বাক্য স্পষ্ট ও সংক্ষিপ্ত রাখো।",
      "নম্বর পেতে যা দেখা হয়: নির্দেশিত সব তথ্য (যেমন উদ্দেশ্য, সময়, তত্ত্বাবধান) আছে কি না, সংগঠন, ভাষার শুদ্ধতা ও উপযুক্ত সম্বোধন-সমাপ্তি।"
    ],
    "প্রশ্নে যে তথ্যগুলো চাওয়া হয় (যেমন ‘purpose, time and supervision’) তার কোনোটি বাদ দিলে নম্বর কাটা যায়। লেখা শেষে প্রশ্নের প্রতিটি নির্দেশ মিলিয়ে দেখো।",
    [
      ["The best subject line for asking permission to hold a science fair is —", ["Permission to Hold a Science Fair", "Hi", "Read this now", "Fair"], "উদ্দেশ্য স্পষ্ট।"],
      ["A formal email to a head teacher should begin with —", ["Dear Sir/Madam,", "Hey!", "What’s up?", "Hello buddy,"], "আনুষ্ঠানিক সম্বোধন।"],
      ["A formal email usually ends with —", ["Best regards,", "Bye!", "Love,", "See you soon buddy,"], "আনুষ্ঠানিক সমাপ্তি।"],
      ["The sentence that states the main idea of a paragraph is the —", ["topic sentence", "supporting sentence", "concluding sentence", "title"], "অনুচ্ছেদের মূল বাক্য।"],
      ["Supporting sentences in a paragraph give —", ["reasons, examples and details", "a new topic", "the title only", "the greeting"], "মূল ভাবকে সমর্থন।"],
      ["A composition is organised into —", ["introduction, body and conclusion", "subject, greeting and closing", "title and date only", "questions and answers"], "তিন অংশ।"],
      ["Which phrase suits the opening of a formal email’s body?", ["I am writing to request…", "Guess what!", "Long time no see!", "Yo, listen…"], "উদ্দেশ্য সরাসরি।"],
      ["Which should be avoided in formal writing?", ["slang and unnecessary contractions", "clear sentences", "polite language", "a subject line"], "আনুষ্ঠানিকতা রক্ষা।"],
      ["A good conclusion should —", ["bring the main idea together", "introduce an unrelated topic", "repeat the introduction word for word", "ask many new questions"], "সারকথা।"],
      ["Which linking phrase introduces an example?", ["For example,", "In conclusion,", "However,", "Therefore,"], "উদাহরণ।"],
      ["The first step of the writing process is —", ["preparing to write", "revising", "proofreading", "publishing"], "প্রস্তুতি।"],
      ["In an email, ‘Cc’ is used to —", ["send a copy to another person", "write the subject", "attach a photo", "close the email"], "অনুলিপি।"]
    ],
    [
      ["আনুষ্ঠানিক ইমেইলের body কীভাবে সাজাবে?", "প্রথম অনুচ্ছেদে উদ্দেশ্য (I am writing to…), দ্বিতীয়তে প্রয়োজনীয় বিবরণ (সময়, স্থান, কারা, কীভাবে), শেষে বিনীত অনুরোধ ও ধন্যবাদ।"],
      ["প্রধান শিক্ষকের কাছে বিদ্যালয়ে পুরোনো বই বিনিময় মেলা আয়োজনের অনুমতি চেয়ে একটি ইমেইল লেখো (উদ্দেশ্য, সময় ও তত্ত্বাবধান উল্লেখ করো)।", "Subject: Permission to Organise a Used-Book Exchange\nDear Sir,\nI am writing on behalf of Class 8 to request permission to organise a used-book exchange. It will help students share useful books and save money. We would like to hold it in the library from 2:30 to 3:30 p.m. next Thursday. Our class teacher has kindly agreed to supervise the event, and class monitors will keep the library tidy.\nI would be grateful if you could grant us permission.\nBest regards,\nNadia Islam\nClass 8, Roll 12", 3],
      ["‘Keeping Our School Clean’ বিষয়ে একটি অনুচ্ছেদের topic sentence ও concluding sentence লেখো।", "Topic sentence: A clean school makes learning healthy and pleasant for everyone. Concluding sentence: If every student takes a little responsibility, our school will always stay clean and beautiful."],
      ["রচনার তিন অংশের কাজ সংক্ষেপে লেখো।", "Introduction—বিষয় পরিচয় ও মূল ভাব; Body—কয়েকটি অনুচ্ছেদে ব্যাখ্যা ও উদাহরণ; Conclusion—সারকথা, মতামত বা পরামর্শ।"]
    ]
  ],

  ["vocabulary-context", "Vocabulary in Context", EFT, "",
    "অপরিচিত শব্দের অর্থ অভিধান ছাড়াই আশপাশের বাক্যের সূত্র (context clues) থেকে অনুমান করতে এবং শব্দ নতুন বাক্যে ব্যবহার করতে পারবে।",
    [
      "Context মানে শব্দের চারপাশের শব্দ ও বাক্য। পুরো বাক্য বা অনুচ্ছেদ পড়লে অনেক অপরিচিত শব্দের অর্থ বোঝা যায়।",
      "Definition clue: বাক্যেই অর্থ দেওয়া থাকে—A herbivore, an animal that eats only plants, …; is, means, that is, or-এর পরে সংজ্ঞা আসে।",
      "Synonym clue: কাছাকাছি অর্থের শব্দ পাশে থাকে—The room was spotless; it was completely clean।",
      "Antonym/contrast clue: but, however, unlike, although বিপরীত অর্থের ইঙ্গিত দেয়—Rina is talkative, but her sister is quiet (talkative = বেশি কথা বলে)।",
      "Example clue: such as, for example, including-এর পরের উদাহরণ অর্থ বোঝায়—Citrus fruits such as lemons and oranges…",
      "Cause-effect/inference clue: ঘটনা থেকে অনুমান—The path was narrow, so they walked in a single line (narrow = সরু)।",
      "শব্দের গঠন থেকেও অর্থ আন্দাজ করা যায়: prefix (un-, re-, dis-) ও suffix (-less, -ful, -able) চিনলে—careless = যত্নহীন।",
      "MCQ-তে কৌশল: বিকল্পটি মূল শব্দের জায়গায় বসিয়ে পড়ো; যেটি বাক্যে অর্থপূর্ণ ও স্বাভাবিক শোনায় সেটিই উত্তর।",
      "নতুন বাক্যে ব্যবহার করার সময় শব্দের part of speech একই রাখো এবং বাক্যটি অর্থ স্পষ্ট করে এমন হোক (I saw a cat নয়, বরং অর্থ ফুটে ওঠে এমন বাক্য)।"
    ],
    "শব্দের সাধারণ অভিধানিক অর্থ মুখস্থ বলার বদলে বাক্যে কোন অর্থে ব্যবহৃত হয়েছে তা খোঁজো; একই শব্দ ভিন্ন প্রসঙ্গে ভিন্ন অর্থ দেয় (bank—নদীর তীর / টাকা রাখার প্রতিষ্ঠান)।",
    [
      ["The room was spotless; there was not a speck of dust anywhere. ‘Spotless’ means —", ["very clean", "very dark", "very small", "very noisy"], "ধুলা নেই—synonym clue।"],
      ["Rina is talkative, but her sister is quiet. ‘Talkative’ means —", ["likes to talk a lot", "very shy", "always angry", "very tall"], "but—contrast clue।"],
      ["The old bridge was fragile, so only one person could cross at a time. ‘Fragile’ means —", ["easily broken", "very long", "newly built", "brightly painted"], "সতর্কতার কারণ থেকে অনুমান।"],
      ["He was famished after working all day without food. ‘Famished’ means —", ["very hungry", "very happy", "very rich", "very sleepy"], "খাবার ছাড়া সারাদিন কাজ।"],
      ["She was reluctant to go out in the rain and stayed home. ‘Reluctant’ means —", ["unwilling", "eager", "ready", "proud"], "বাড়িতে থেকে গেল।"],
      ["Citrus fruits, such as lemons and oranges, are rich in vitamin C. ‘Citrus’ fruits are —", ["fruits like lemons and oranges", "dried fruits", "sweet berries", "tropical nuts"], "example clue।"],
      ["A biography, a book about a person’s life, can inspire readers. ‘Biography’ means —", ["a book about someone’s life", "a science book", "a book of poems", "a dictionary"], "definition clue।"],
      ["The village was remote; it took two days to reach it. ‘Remote’ means —", ["far away", "crowded", "modern", "beautiful"], "পৌঁছাতে দুই দিন।"],
      ["The careless boy lost his books again. ‘Careless’ means —", ["not careful", "very careful", "full of care", "caring for others"], "-less = নেই।"],
      ["They sat on the bank of the river. Here ‘bank’ means —", ["the side of a river", "a place to keep money", "a row of seats", "a storage of blood"], "প্রসঙ্গ—নদী।"],
      ["The medicine alleviated his pain, and he slept peacefully. ‘Alleviated’ means —", ["reduced", "increased", "caused", "hid"], "ফলাফল—শান্তিতে ঘুম।"],
      ["Unlike his timid brother, Karim was bold. ‘Timid’ means —", ["shy and fearful", "brave", "clever", "lazy"], "unlike—contrast clue।"],
      ["What is the best way to check your guess in a vocabulary MCQ?", ["Put the option in place of the word and read the sentence", "Choose the longest option", "Pick the first option always", "Ignore the sentence"], "প্রতিস্থাপন কৌশল।"]
    ],
    [
      ["Context clue কী? চার প্রকার context clue উদাহরণসহ লেখো।", "অপরিচিত শব্দের আশপাশের যে তথ্য থেকে অর্থ বোঝা যায় তা context clue। Definition (A nomad, a person who moves from place to place…), Synonym (He was elated, very happy), Contrast (Unlike his timid brother, he was bold), Example (Reptiles such as snakes and lizards…)।", 3],
      ["‘The road was congested, so we reached school late.’ congested-এর অর্থ লেখো এবং একটি নতুন বাক্যে ব্যবহার করো।", "congested = যানজটে ভরা, খুব ভিড়যুক্ত। নতুন বাক্য: The market is always congested on the day before Eid."],
      ["Prefix ও suffix চিনে শব্দের অর্থ আন্দাজ করার দুটি উদাহরণ দাও।", "unhappy—un (না) + happy = অসুখী; hopeless—hope + less (নেই) = আশাহীন; rewrite—re (আবার) + write = আবার লেখা।"],
      ["একই শব্দ ভিন্ন প্রসঙ্গে ভিন্ন অর্থ দেয়—‘light’ দিয়ে দেখাও।", "Switch on the light (আলো); This bag is light (হালকা); Light the candle (জ্বালানো)। প্রসঙ্গ দেখে সঠিক অর্থ বুঝতে হয়।"]
    ]
  ],

  ["little-bird", "Reading: The Little Bird", EFT, "Unit 5, Lesson 1 (পৃ. ৪৫–৪৭)",
    "English For Today-র ‘The Little Bird’ গল্পের ঘটনা, চরিত্র ও শিক্ষা বুঝে seen passage-এর প্রশ্নের উত্তর দিতে পারবে।",
    [
      "উৎস: English For Today (৮ম শ্রেণি), Unit 5 ‘Humans and Environment’, Lesson 1। গল্পটি লিও টলস্টয়ের লেখা ছোট গল্প অবলম্বনে।",
      "ঘটনা ১—জন্মদিনের উপহার: Seryozha জন্মদিনে অনেক উপহার পায়; তার কাছে সবচেয়ে আকর্ষণীয় ছিল চাচা/মামার দেওয়া পাখি ধরার জাল (bird net)।",
      "ঘটনা ২—ফাঁদ: সে জালের নিচের ছোট বোর্ডে শস্যদানা (grain) রেখে পাখির অপেক্ষা করে; প্রথমে পাখি আসে না। খেতে যাওয়ার সময় জাল বাগানে রেখে যায়, পরে দেখে একটি ছোট পাখি জালের নিচে ছটফট করছে (struggling)।",
      "ঘটনা ৩—মায়ের পরামর্শ: মা পাখিটিকে চিনে বলেন এটি siskin এবং উপদেশ দেন পাখিটিকে ছেড়ে দিতে, কারণ খাঁচায় সে কষ্ট পাবে। Seryozha কথা দেয় সে যত্ন নেবে এবং পাখিটিকে খাঁচায় রাখে।",
      "ঘটনা ৪—অবহেলা: প্রথম দুই দিন সে পানি-খাবার দেয় ও খাঁচা পরিষ্কার করে; তৃতীয় দিন ভুলে যায়। মা মনে করিয়ে দিলে পানি আনতে গিয়ে খাঁচার দরজা খোলা রেখে যায়।",
      "ঘটনা ৫—দুর্ঘটনা: পাখিটি খাঁচা থেকে বেরিয়ে ঘরে উড়তে থাকে এবং জানালার কাচকে বাইরে যাওয়ার পথ ভেবে সজোরে ধাক্কা খেয়ে মেঝেতে পড়ে আহত হয়।",
      "ঘটনা ৬—পরিণতি: Seryozha দুঃখে রাতে ঘুমাতে পারে না। পাখিটি আর সুস্থ হয় না এবং মারা যায়। এরপর সে আর কখনো পাখি ধরবে না বলে সিদ্ধান্ত নেয়।",
      "চরিত্র: Seryozha—আগ্রহী, প্রথমে অবিবেচক কিন্তু শেষে অনুতপ্ত ও শিক্ষা গ্রহণকারী; মা—বিবেচক ও স্নেহশীল, বন্য প্রাণীর স্বাধীনতার পক্ষে।",
      "মূলভাব: শুধু ভালো উদ্দেশ্য দিয়ে বন্য প্রাণীকে রক্ষা করা যায় না; বন্য প্রাণী প্রকৃতিতে মুক্ত থাকলেই ভালো থাকে। খাঁচা এখানে স্বাধীনতা হারানোর প্রতীক।"
    ],
    "পাখিটি জাল থেকে নয়, খাঁচার খোলা দরজা দিয়ে বেরিয়ে জানালার কাচে আঘাত পায়। আর মা পাখি রাখতে নয়, ছেড়ে দিতে বলেছিলেন।",
    [
      ["Who is the main character of ‘The Little Bird’?", ["Seryozha", "Sasha", "Ivan", "Misha"], "গল্পের কিশোর নায়ক।"],
      ["What gift did Seryozha like most on his birthday?", ["A bird net", "A cage", "A football", "A book"], "এই উপহার থেকেই ঘটনা শুরু।"],
      ["Who gave him the net?", ["His uncle", "His mother", "His teacher", "His friend"], "গল্প অনুযায়ী চাচা/মামা।"],
      ["What did Seryozha put on the board of the trap?", ["Grain", "Bread crumbs only", "Water", "Fruit"], "টোপ হিসেবে শস্যদানা।"],
      ["What kind of bird did he catch?", ["A siskin", "A sparrow", "A pigeon", "A crow"], "মা চিনিয়ে দেন।"],
      ["What did his mother advise him to do?", ["Let the bird go", "Keep it in a cage", "Sell the bird", "Give it to his uncle"], "মা ছেড়ে দিতে বলেন।"],
      ["For how many days did Seryozha look after the bird properly?", ["Two days", "One day", "A week", "A month"], "তৃতীয় দিন ভুলে যায়।"],
      ["How did the bird get out of the cage?", ["Seryozha left the cage door open", "The cage broke", "A cat opened it", "His mother let it out"], "পানি আনতে গিয়ে দরজা খোলা রাখে।"],
      ["Why did the bird fly against the window?", ["It thought the glass was a way out", "It wanted food", "It was chasing an insect", "It was playing"], "স্বচ্ছ কাচকে খোলা পথ ভেবেছিল।"],
      ["What does the word ‘struggling’ mean in the story?", ["trying hard to get free", "sleeping quietly", "singing happily", "eating grain"], "জালে আটকে ছটফট করা।"],
      ["What did Seryozha decide at the end?", ["Never to catch birds again", "To buy a new cage", "To catch a bigger bird", "To keep the net safely"], "শিক্ষা গ্রহণ।"],
      ["In the story, the cage represents —", ["loss of freedom", "a birthday party", "a safe home for all birds", "the garden"], "প্রতীক।"],
      ["Which sequence is correct?", ["gift → capture → neglect → injury", "capture → gift → injury → neglect", "injury → gift → capture → neglect", "neglect → gift → injury → capture"], "ঘটনার ক্রম।"],
      ["Which quality of Seryozha’s mother is shown in the story?", ["wisdom and kindness", "cruelty", "carelessness", "greed"], "সঠিক পরামর্শ দেন।"],
      ["The story belongs to which unit of English For Today (Class 8)?", ["Unit 5: Humans and Environment", "Unit 1: A Glimpse of Our Culture", "Unit 8: News! News! News!", "Unit 10: Fables"], "পাঠ্যবইয়ের অবস্থান।"]
    ],
    [
      ["Seryozha’s mother advised him to let the bird go. Why?", "She knew a wild bird would suffer in a cage because it is used to flying freely. She also doubted that Seryozha would look after it properly every day."],
      ["How did the bird get hurt?", "On the third day Seryozha forgot to care for the bird. When he went to fetch water, he left the cage door open. The bird flew out, mistook the window glass for an open way and struck it hard, falling injured on the floor."],
      ["Explain how Seryozha’s idea of caring for the bird changes.", "At first he thought he could care for a wild bird simply by keeping it in a cage and feeding it. After his carelessness led to the bird’s injury and death, he realised that keeping it had caused harm, and he decided never to catch birds again.", 4],
      ["What lesson do you learn from ‘The Little Bird’?", "Wild animals and birds should live freely in nature. Good intentions are not enough; we must be responsible and kind, and we should not capture wild creatures for our own pleasure."]
    ]
  ]
  ]);
})();

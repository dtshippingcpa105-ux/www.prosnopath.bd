// ৮ম শ্রেণি · English Grammar and Composition (২০২৬): ইউনিটভিত্তিক নোট ও প্রশ্নব্যাংক (প্রশ্নপাঠের নিজস্ব লেখা; পাঠ্যবইয়ের অনুচ্ছেদ হুবহু নয়)।
// MCQ-তে প্রথম বিকল্পটি সঠিক; নিচের সহায়ক অবস্থান এলোমেলো করে।
(() => {
  if (typeof STUDY_CHAPTERS === "undefined") return;
  const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 17);
  const url = "https://nctb.gov.bd/pages/static-pages/695b9858c4774958d7b703d8";
  window.C8_EGC_ADD = (list) => {
    for (const [slug, chapter, goal, keyPoints, commonMistake, mcq, short, pages] of list) {
      STUDY_CHAPTERS.push({
        id: "c8-english-egc-" + slug, number: null, classId: "c8", subjectId: "english", chapter,
        goal, keyPoints, commonMistake,
        source: { label: "এনসিটিবি · অষ্টম শ্রেণির English Grammar and Composition", url, pages },
        mcq: mcq.map(([q, opts, explain]) => {
          const shift = hash(q) % opts.length;
          return { q, options: opts.map((_, i) => opts[(i + shift) % opts.length]), answer: (opts.length - shift) % opts.length, explain: explain || "" };
        }),
        short: short.map(([q, solution, marks]) => ({ q, marks: marks || 2, solution }))
      });
    }
  };
})();

C8_EGC_ADD([
  ["parts-of-speech", "Grammar Unit 1: Parts of Speech",
    "আট প্রকার Parts of Speech চিনতে পারবে, বাক্যে কোন শব্দ কী কাজ করছে তা বুঝে শ্রেণিবিন্যাস করতে পারবে।",
    [
      "Parts of Speech আট প্রকার: Noun, Pronoun, Adjective, Verb, Adverb, Preposition, Conjunction, Interjection। একটি শব্দ বাক্যে কী কাজ করছে, তা দেখেই তার Part of Speech ঠিক হয়।",
      "Noun: ব্যক্তি, বস্তু, স্থান, প্রাণী, গুণ বা ধারণার নাম। প্রকার—Proper (Dhaka, Rahim), Common (boy, river), Collective (team, class), Material (gold, water), Abstract (honesty, kindness)। Countable (book—books) ও Uncountable (milk, advice) ভাগও জরুরি।",
      "Pronoun: Noun-এর পরিবর্তে বসে, বারবার একই নাম এড়াতে। Personal (I, you, he), Possessive (mine, yours), Reflexive (myself), Demonstrative (this, those), Interrogative (who, what), Relative (who, which, that), Indefinite (someone, nobody)।",
      "Adjective: Noun বা Pronoun-এর দোষ, গুণ, সংখ্যা, পরিমাণ বোঝায়—a tall tree, three pens, some rice। বসে সাধারণত Noun-এর আগে বা linking verb-এর পরে (She is happy)।",
      "Verb: কাজ বা অবস্থা বোঝায়। Main verb (eat, write) ও Auxiliary verb (be, have, do, modals)। Transitive verb-এর object থাকে (He reads a book), Intransitive-এর থাকে না (The baby sleeps)।",
      "Adverb: Verb, Adjective বা অন্য Adverb-কে বিশেষিত করে—carefully (manner), yesterday (time), here (place), often (frequency), very/extremely (degree)।",
      "Preposition: Noun/Pronoun-এর আগে বসে অন্য শব্দের সঙ্গে সম্পর্ক দেখায়—in, on, at, with, for, to, through। Preposition-এর পরের Pronoun Objective হয়: with him, between you and me।",
      "Conjunction: শব্দ, phrase বা clause যুক্ত করে। Coordinating (and, but, or, so), Subordinating (because, although, if, when), Correlative (either…or, neither…nor, not only…but also)।",
      "Interjection: আবেগ প্রকাশ করে—Oh!, Wow!, Ouch!, Oops!, Alas!; সাধারণত পরে বিস্ময়চিহ্ন বসে।",
      "একই শব্দ ভিন্ন কাজে ভিন্ন Part of Speech: He runs fast (Adverb) / a fast train (Adjective) / They fast in Ramadan (Verb) / a long fast (Noun)।"
    ],
    "শব্দ মুখস্থ করে Part of Speech বলবে না—বাক্যে কাজ দেখো। যেমন ‘light’ একটি বাক্যে Noun (Switch on the light), আরেকটিতে Adjective (a light bag), আবার Verb (Light the candle)।",
    [
      ["How many parts of speech are there in English?", ["Eight", "Six", "Seven", "Ten"], "Noun থেকে Interjection পর্যন্ত আটটি।"],
      ["‘Honesty is the best policy.’ Here ‘honesty’ is a/an —", ["abstract noun", "proper noun", "collective noun", "material noun"], "গুণের নাম, ধরা-ছোঁয়া যায় না।"],
      ["Which one is a collective noun?", ["team", "gold", "Dhaka", "kindness"], "একদল খেলোয়াড় মিলে একটি team।"],
      ["‘Gold is a precious metal.’ ‘Gold’ is a —", ["material noun", "common noun", "abstract noun", "proper noun"], "যে পদার্থ দিয়ে জিনিস তৈরি।"],
      ["Which word is uncountable?", ["advice", "chair", "pen", "idea"], "advices বলা যায় না; a piece of advice।"],
      ["I did the work ___.", ["myself", "me", "mine", "my"], "নিজে করা বোঝাতে Reflexive pronoun।"],
      ["‘The man who came yesterday is my uncle.’ ‘who’ is a —", ["relative pronoun", "interrogative pronoun", "personal pronoun", "demonstrative pronoun"], "দুটি clause যুক্ত করে আগের noun-কে নির্দেশ করে।"],
      ["‘She sings sweetly.’ The word ‘sweetly’ is a/an —", ["adverb", "adjective", "verb", "noun"], "কীভাবে গায় তা বোঝায়—adverb of manner।"],
      ["‘He is a very good boy.’ ‘very’ modifies —", ["an adjective", "a verb", "a noun", "a pronoun"], "‘good’ adjective-কে বিশেষিত করেছে।"],
      ["‘The baby is sleeping.’ The verb is —", ["intransitive", "transitive", "auxiliary only", "linking"], "কোনো object নেই।"],
      ["Choose the correct pronoun: This is a secret between you and ___.", ["me", "I", "myself", "mine"], "Preposition-এর পর Objective case।"],
      ["Which is a correlative conjunction?", ["neither…nor", "because", "and", "although"], "জোড়ায় বসে।"],
      ["‘Alas! He is dead.’ ‘Alas’ is a/an —", ["interjection", "adverb", "conjunction", "preposition"], "দুঃখের আবেগ প্রকাশ।"],
      ["‘He runs fast.’ Here ‘fast’ is a/an —", ["adverb", "adjective", "noun", "verb"], "‘runs’ verb-কে বিশেষিত করেছে।"],
      ["‘It was a fast train.’ Here ‘fast’ is a/an —", ["adjective", "adverb", "verb", "noun"], "‘train’ noun-কে বিশেষিত করেছে।"],
      ["Which word is a preposition in ‘The cat is under the table’?", ["under", "cat", "is", "table"], "cat ও table-এর অবস্থানগত সম্পর্ক দেখায়।"],
      ["I stayed home ___ it was raining.", ["because", "but", "or", "so"], "কারণ বোঝাতে subordinating conjunction।"],
      ["‘Those are my books.’ ‘Those’ is a —", ["demonstrative pronoun", "possessive pronoun", "relative pronoun", "reflexive pronoun"], "নির্দিষ্ট জিনিস দেখিয়ে দেয়।"]
    ],
    [
      ["Adjective ও Adverb-এর পার্থক্য উদাহরণসহ লেখো।", "Adjective noun বা pronoun-কে বিশেষিত করে: a careful boy। Adverb verb, adjective বা অন্য adverb-কে বিশেষিত করে: He works carefully। অনেক adverb adjective-এর সঙ্গে -ly যোগে তৈরি হয় (careful → carefully)।"],
      ["একই শব্দ কীভাবে ভিন্ন Part of Speech হতে পারে? ‘light’ দিয়ে দেখাও।", "Part of Speech নির্ভর করে শব্দের কাজের ওপর। Switch on the light (Noun); This bag is light (Adjective); Light the lamp (Verb)।"],
      ["Transitive ও Intransitive verb চিনবে কীভাবে?", "Verb-কে ‘কী/কাকে’ প্রশ্ন করলে উত্তর (object) পাওয়া গেলে Transitive: She writes a letter (কী লেখে? a letter)। উত্তর না পেলে Intransitive: The bird flies।"],
      ["নিচের বাক্যের প্রতিটি শব্দের Part of Speech লেখো: Oh! The old man walked slowly to the market.", "Oh—Interjection; The—Adjective (article); old—Adjective; man—Noun; walked—Verb; slowly—Adverb; to—Preposition; the—Adjective (article); market—Noun।", 3]
    ],
    "১–৫২"
  ],

  ["modals", "Grammar Unit 2: Modals",
    "can, could, may, might, must, should, will, would, shall, ought to ইত্যাদি modal-এর অর্থ ও ব্যবহার বুঝে সঠিক modal বসাতে পারবে।",
    [
      "Modal auxiliary মূল verb-এর আগে বসে সামর্থ্য, অনুমতি, সম্ভাবনা, বাধ্যবাধকতা, উপদেশ ইত্যাদি বোঝায়।",
      "গঠন: Modal + verb-এর base form। He can swim (can swims বা can to swim ভুল)। Modal-এর সঙ্গে s/es যুক্ত হয় না।",
      "can: বর্তমান সামর্থ্য বা অনুমতি (I can speak English; Can I go out?)। could: অতীত সামর্থ্য বা বিনীত অনুরোধ (He could run fast as a boy; Could you help me?)।",
      "may: অনুমতি ও সম্ভাবনা (May I come in? It may rain)। might: কম সম্ভাবনা (He might come late)।",
      "must: কঠোর বাধ্যবাধকতা বা দৃঢ় অনুমান (You must obey the rules; He must be tired)। must not = নিষেধ; need not = প্রয়োজন নেই।",
      "should / ought to: উপদেশ ও নৈতিক কর্তব্য (You should study regularly; We ought to respect our parents)। ought-এর পর to বসে।",
      "will / shall: ভবিষ্যৎ, ইচ্ছা, প্রতিজ্ঞা (I shall/will help you)। Shall I/we…? দিয়ে প্রস্তাব (Shall we start?)।",
      "would: বিনীত অনুরোধ (Would you open the door?), অতীতের অভ্যাস (He would walk every morning), would like = চাওয়া।",
      "have to / has to: বাইরের কারণে বাধ্যবাধকতা (I have to wear a uniform); অতীতে had to। used to: অতীতের অভ্যাস যা এখন নেই।"
    ],
    "Modal-এর পরে verb-এর base form ছাড়া কিছু বসবে না: ‘She can sings’, ‘You must to go’—দুটোই ভুল। ব্যতিক্রম কেবল ought to, have to, used to-তে ‘to’ থাকে।",
    [
      ["She ___ speak three languages. (ability)", ["can", "must", "should", "may"], "বর্তমান সামর্থ্য।"],
      ["___ I come in, sir? (permission, polite)", ["May", "Must", "Should", "Will"], "বিনীত অনুমতি চাওয়া।"],
      ["You ___ obey your parents. (moral duty)", ["ought to", "can", "may", "might"], "নৈতিক কর্তব্য।"],
      ["It ___ rain today; the sky is cloudy.", ["may", "must not", "ought to", "shall"], "সম্ভাবনা।"],
      ["When I was five, I ___ swim.", ["could", "can", "must", "shall"], "অতীত সামর্থ্য।"],
      ["You ___ smoke here. It is forbidden.", ["must not", "need not", "may", "can"], "নিষেধ।"],
      ["You ___ hurry; we have plenty of time.", ["need not", "must not", "must", "should not"], "প্রয়োজন নেই।"],
      ["___ you please help me with this box?", ["Would", "Must", "Shall", "Ought"], "বিনীত অনুরোধ।"],
      ["Which sentence is correct?", ["He can play the guitar.", "He can plays the guitar.", "He cans play the guitar.", "He can to play the guitar."], "Modal + base verb।"],
      ["You look pale. You ___ see a doctor.", ["should", "may", "shall", "could"], "উপদেশ।"],
      ["He has worked all day. He ___ be tired.", ["must", "can", "need", "shall"], "দৃঢ় অনুমান।"],
      ["___ we go for a walk?", ["Shall", "Must", "Ought", "Need"], "প্রস্তাব দিতে Shall I/we।"],
      ["I ___ wear a uniform at school. It's a rule.", ["have to", "might", "could", "would"], "বাইরের নিয়মে বাধ্যবাধকতা।"],
      ["My grandfather ___ walk by the river every morning.", ["used to", "uses to", "use", "is used to"], "অতীতের অভ্যাস।"],
      ["The modal ‘might’ usually shows —", ["a weak possibility", "strong obligation", "ability", "a command"], "may-এর চেয়ে কম সম্ভাবনা।"],
      ["Choose the correct one: We ought ___ help the poor.", ["to", "for", "of", "no word needed"], "ought-এর পর to লাগে।"]
    ],
    [
      ["must ও have to-এর পার্থক্য লেখো।", "must বক্তার নিজের দৃঢ় মত বা ভেতরের তাগিদে বাধ্যবাধকতা বোঝায়: I must finish this today। have to বাইরের নিয়ম বা পরিস্থিতির কারণে বাধ্যবাধকতা বোঝায়: I have to be at school by 8।"],
      ["must not ও need not-এর পার্থক্য উদাহরণসহ লেখো।", "must not নিষেধ বোঝায়: You must not cheat in the exam। need not বোঝায় কাজটি না করলেও চলে: You need not bring lunch; food will be served।"],
      ["can ও could-এর তিনটি ব্যবহার লেখো।", "can—বর্তমান সামর্থ্য (I can drive), অনুমতি (You can go now)। could—অতীত সামর্থ্য (She could read at four), বিনীত অনুরোধ (Could you lend me a pen?)।"],
      ["উপযুক্ত modal দিয়ে শূন্যস্থান পূরণ করো: (a) ___ I use your phone? (b) You ___ drive carefully. (c) He ___ be at home now; the lights are on.", "(a) May/Could (b) should/must (c) must", 3]
    ],
    "৫৩–৬৯"
  ],

  ["articles-linking-possessives", "Grammar Unit 3: Articles, Linking Words and Possessives",
    "a, an, the-এর সঠিক ব্যবহার, বাক্য ও অনুচ্ছেদ জোড়ার linking words এবং possessive রূপ (my/mine, ’s) ঠিকভাবে লিখতে পারবে।",
    [
      "Article হলো noun-এর আগে বসা শব্দ, যা noun নির্দিষ্ট কি না তা দেখায়। a ও an—Indefinite article; the—Definite article।",
      "a বসে consonant ধ্বনির আগে, an বসে vowel ধ্বনির আগে—বানান নয়, উচ্চারণ দেখো: a university, a one-taka note, a European; an hour, an honest man, an MP, an umbrella।",
      "a/an: একবচন countable noun প্রথমবার উল্লেখে, পেশা বোঝাতে (She is a doctor), ‘প্রতি’ অর্থে (twice a week)।",
      "the: আগে উল্লেখ করা বা নির্দিষ্ট জিনিস (I saw a bird. The bird was blue), অদ্বিতীয় জিনিস (the sun, the sky), নদী-সাগর-পর্বতমালা (the Padma, the Bay of Bengal, the Himalayas), superlative-এর আগে (the best), ordinal-এর আগে (the first)।",
      "Article বসে না: সাধারণ অর্থে uncountable বা plural noun (Milk is good for health), খাবারের বেলার নাম (We take lunch at 1), ভাষা ও বিষয় (English, Mathematics), খেলা (He plays football)।",
      "Linking words বাক্য ও ধারণার মধ্যে সম্পর্ক দেখায়। যোগ: and, also, moreover, in addition; বিপরীত: but, however, although, on the other hand; কারণ: because, since, as; ফল: so, therefore, as a result; উদাহরণ: for example, such as; ক্রম: first, then, finally; উপসংহার: in short, to sum up।",
      "although ও but একসঙ্গে বসে না: Although he was ill, he came (ঠিক)। because ও so একসঙ্গেও নয়।",
      "Possessive adjective noun-এর আগে বসে: my, your, his, her, its, our, their (This is my pen)। Possessive pronoun একাই বসে: mine, yours, his, hers, ours, theirs (This pen is mine)।",
      "Noun-এর possessive: একবচনে ’s (the boy’s bag), s-যুক্ত বহুবচনে শুধু ’ (the boys’ hostel), s-ছাড়া বহুবচনে ’s (children’s park)। it’s = it is; its = তার (possessive)।"
    ],
    "an বসবে কি না তা বানানের vowel নয়, উচ্চারণের vowel ধ্বনি দিয়ে ঠিক হয়: ‘an university’ ভুল (ইউ ধ্বনি), ‘a hour’ ভুল (h উচ্চারিত হয় না)। আর its (possessive)-এ কখনো apostrophe বসে না।",
    [
      ["He is ___ honest man.", ["an", "a", "the", "no article"], "honest-এর h নীরব, vowel ধ্বনি।"],
      ["She studies at ___ university in Dhaka.", ["a", "an", "the", "no article"], "university উচ্চারণ ‘ইউ’—consonant ধ্বনি।"],
      ["___ sun rises in the east.", ["The", "A", "An", "No article"], "অদ্বিতীয় জিনিস।"],
      ["___ Padma is a big river.", ["The", "A", "An", "No article"], "নদীর নামের আগে the।"],
      ["My father is ___ engineer.", ["an", "a", "the", "no article"], "পেশা, vowel ধ্বনি।"],
      ["He is ___ best student in the class.", ["the", "a", "an", "no article"], "Superlative-এর আগে the।"],
      ["Choose the correct sentence.", ["Honey is sweet.", "The honey is sweet in general.", "A honey is sweet.", "An honey is sweet."], "সাধারণ অর্থে uncountable noun-এ article নেই।"],
      ["It was raining; ___, we went out.", ["however", "because", "so that", "moreover"], "বিপরীত ভাব—তবুও।"],
      ["He worked hard; ___, he passed with a high score.", ["therefore", "although", "but", "however"], "ফল বোঝাতে।"],
      ["___ he was poor, he was honest.", ["Although", "Because", "So", "Therefore"], "বিপরীত ভাব; সঙ্গে but বসবে না।"],
      ["This book is ___. (belonging to me)", ["mine", "my", "me", "myself"], "একা বসা possessive pronoun।"],
      ["The dog wagged ___ tail.", ["its", "it's", "it is", "its'"], "its = তার; it’s = it is।"],
      ["The ___ hostel is near the gate. (hostel of many boys)", ["boys’", "boy’s", "boys’s", "boys"], "s-যুক্ত বহুবচনে শুধু apostrophe।"],
      ["This is a ___ park.", ["children’s", "childrens’", "childrens", "children"], "s-ছাড়া বহুবচনে ’s।"],
      ["Which linking word gives an example?", ["for example", "therefore", "however", "finally"], "উদাহরণ দেওয়ার শব্দ।"],
      ["I go to the gym three times ___ week.", ["a", "an", "the", "no article"], "‘প্রতি’ অর্থে a।"]
    ],
    [
      ["a ও an-এর ব্যবহারের নিয়ম উদাহরণসহ লেখো।", "উচ্চারণে consonant ধ্বনি থাকলে a (a book, a university, a one-way road); vowel ধ্বনি থাকলে an (an apple, an hour, an honest man, an MA)।"],
      ["the ব্যবহারের চারটি ক্ষেত্র লেখো।", "১) আগে উল্লেখিত noun: I bought a pen. The pen is red। ২) অদ্বিতীয় জিনিস: the moon। ৩) নদী, সাগর, পর্বতমালা: the Meghna, the Himalayas। ৪) superlative: the tallest boy।"],
      ["Possessive adjective ও possessive pronoun-এর পার্থক্য লেখো।", "Possessive adjective noun-এর আগে বসে: This is our school। Possessive pronoun noun ছাড়া একা বসে: This school is ours।"],
      ["উপযুক্ত linking word দিয়ে বাক্য জোড়া দাও: (a) He was tired. He continued working. (b) It rained heavily. The match was cancelled.", "(a) Although he was tired, he continued working. / He was tired; however, he continued working. (b) It rained heavily, so the match was cancelled. / As a result of the heavy rain, the match was cancelled.", 3]
    ],
    "৭০–৮৯"
  ],

  ["degrees-of-adjectives", "Grammar Unit 4: Degrees of Adjectives",
    "Positive, Comparative ও Superlative degree চিনে সঠিক রূপ গঠন করতে এবং এক degree থেকে আরেক degree-তে বাক্য রূপান্তর করতে পারবে।",
    [
      "Adjective-এর তিনটি degree: Positive (tall), Comparative (taller), Superlative (tallest)।",
      "এক সিলেবলের শব্দে -er/-est: tall–taller–tallest; শেষে e থাকলে -r/-st: large–larger–largest; হ্রস্ব স্বরের পর একক consonant দ্বিগুণ: big–bigger–biggest।",
      "y দিয়ে শেষ হলে y → i: happy–happier–happiest, easy–easier–easiest।",
      "বড় শব্দে more/most: beautiful–more beautiful–most beautiful; important–more important–most important।",
      "অনিয়মিত রূপ: good/well–better–best; bad–worse–worst; many/much–more–most; little–less–least; far–farther/further–farthest/furthest।",
      "Comparative-এর পর than বসে: Rina is taller than Mina। Superlative-এর আগে the বসে: Rina is the tallest girl in the class।",
      "সমতা বোঝাতে as…as, অসমতায় not so/as…as: Karim is as tall as Rahim; Dhaka is not so clean as Sylhet।",
      "রূপান্তর কৌশল: Superlative → Comparative: He is the best boy in the class = He is better than any other boy in the class। Positive: No other boy in the class is as good as he।",
      "‘one of the + superlative + plural noun’: Dhaka is one of the busiest cities in the world → Comparative: Dhaka is busier than most other cities।"
    ],
    "দ্বিগুণ comparative/superlative লেখা যাবে না: ‘more better’, ‘most tallest’ ভুল। আর ‘than any other’-এর পরে singular noun বসে: than any other boy (boys নয়)।",
    [
      ["The comparative form of ‘good’ is —", ["better", "gooder", "more good", "best"], "অনিয়মিত রূপ।"],
      ["The superlative form of ‘bad’ is —", ["worst", "baddest", "worse", "most bad"], "bad–worse–worst।"],
      ["Rahim is ___ than Karim.", ["taller", "tallest", "more tall", "tall"], "দুজনের তুলনা।"],
      ["Mount Everest is ___ peak in the world.", ["the highest", "higher", "high", "the higher"], "Superlative-এর আগে the।"],
      ["This is the ___ film I have ever seen.", ["most interesting", "more interesting", "interestingest", "interesting"], "বড় শব্দে most।"],
      ["The comparative of ‘big’ is —", ["bigger", "biger", "more big", "biggest"], "consonant দ্বিগুণ।"],
      ["The superlative of ‘happy’ is —", ["happiest", "happyest", "most happy", "happier"], "y → i।"],
      ["Mina is as clever ___ Rina.", ["as", "than", "so", "like"], "as…as গঠন।"],
      ["He is better than any other ___ in the class.", ["boy", "boys", "boy’s", "the boys"], "any other-এর পর singular।"],
      ["Which is correct?", ["She is better than me at maths.", "She is more better than me.", "She is most best.", "She is gooder than me."], "দ্বিগুণ comparative ভুল।"],
      ["‘No other city in Bangladesh is as big as Dhaka.’ Superlative form:", ["Dhaka is the biggest city in Bangladesh.", "Dhaka is bigger city.", "Dhaka is as big as other cities.", "Dhaka is big."], "Positive → Superlative।"],
      ["‘Iron is more useful than any other metal.’ Positive form:", ["No other metal is as useful as iron.", "Iron is as useful as other metals.", "Iron is useful.", "Some metals are more useful than iron."], "তুলনামূলক রূপান্তর।"],
      ["The comparative of ‘little’ (amount) is —", ["less", "littler", "least", "lesser"], "little–less–least।"],
      ["Dhaka is one of the ___ cities in the world.", ["busiest", "busier", "busy", "most busy"], "one of the + superlative + plural।"],
      ["Choose the positive degree.", ["beautiful", "more beautiful", "most beautiful", "beautifuler"], "মূল রূপ।"]
    ],
    [
      ["Adjective-এর degree কয় প্রকার? উদাহরণসহ লেখো।", "তিন প্রকার: Positive (Rina is tall), Comparative (Rina is taller than Mina), Superlative (Rina is the tallest girl in the class)।"],
      ["অনিয়মিত চারটি adjective-এর তিন degree লেখো।", "good–better–best; bad–worse–worst; many/much–more–most; little–less–least।"],
      ["Superlative থেকে Comparative ও Positive-এ রূপান্তর করো: Shakib is the best player in the team.", "Comparative: Shakib is better than any other player in the team. Positive: No other player in the team is as good as Shakib.", 3],
      ["‘as…as’ ও ‘not so…as’-এর ব্যবহার দেখাও।", "সমতা: Rahim is as strong as Karim। অসমতা (নেতিবাচক): Karim is not so strong as Rahim।"]
    ],
    "৯০–৯৮"
  ],

  ["tenses", "Grammar Unit 5: Tenses",
    "বারোটি tense-এর গঠন ও ব্যবহার বুঝে সময় অনুযায়ী verb-এর সঠিক রূপ (Right Form of Verbs) বসাতে পারবে।",
    [
      "Tense তিন প্রকার—Present, Past, Future; প্রতিটির চার রূপ—Indefinite (Simple), Continuous, Perfect, Perfect Continuous; মোট বারোটি।",
      "Present Indefinite: Sub + V1 (3rd person singular-এ s/es)। অভ্যাস, চিরসত্য, নিয়মিত কাজ: The sun rises in the east; He goes to school every day। সংকেত: always, often, every day, usually।",
      "Present Continuous: am/is/are + V-ing। এখন চলমান কাজ বা নিকট ভবিষ্যতের পরিকল্পনা: They are playing now; I am leaving tomorrow।",
      "Present Perfect: have/has + V3। সদ্য শেষ হওয়া বা ফল এখনো বর্তমান: I have just finished my homework। সংকেত: just, already, yet, ever, never, since, for। নির্দিষ্ট অতীত সময় (yesterday, in 2020) থাকলে এটি বসে না।",
      "Present Perfect Continuous: have/has been + V-ing। অতীতে শুরু হয়ে এখনো চলছে: It has been raining since morning।",
      "Past Indefinite: Sub + V2। নির্দিষ্ট অতীত: I met him yesterday; He went to Cox’s Bazar last year।",
      "Past Continuous: was/were + V-ing। অতীতে চলছিল: I was reading when he came (ছোট কাজে Past Indefinite, চলমানটিতে Past Continuous)।",
      "Past Perfect: had + V3। অতীতের দুটি কাজের আগেরটি: The train had left before we reached the station। before-এর আগে ও after-এর পরে Past Perfect।",
      "Future Indefinite: shall/will + V1 (He will come tomorrow)। Future Continuous: shall/will be + V-ing। Future Perfect: shall/will have + V3 (By next month I will have finished the book)।",
      "বিশেষ নিয়ম: If-এর পর Present Indefinite হলে মূল অংশে Future (If you work hard, you will succeed)। ‘It is time / It is high time’-এর পর Past Indefinite (It is time we started)। ‘Would that / I wish’-এর পর অতীত রূপ।"
    ],
    "Present Perfect-এর সঙ্গে নির্দিষ্ট অতীত সময় বসবে না: ‘I have seen him yesterday’ ভুল—হবে ‘I saw him yesterday’। আর 3rd person singular subject-এ Present Indefinite-এ verb-এ s/es ভুলে যেয়ো না।",
    [
      ["The earth ___ round the sun.", ["moves", "move", "is moved", "moved"], "চিরসত্য—Present Indefinite।"],
      ["Look! The children ___ in the field.", ["are playing", "play", "played", "have played"], "এখন চলমান।"],
      ["I ___ my homework just now.", ["have finished", "finished", "finish", "had finished"], "just now/just—Present Perfect।"],
      ["I ___ him yesterday.", ["met", "have met", "meet", "had met"], "নির্দিষ্ট অতীত সময়।"],
      ["It ___ since morning.", ["has been raining", "is raining", "rained", "rains"], "অতীতে শুরু হয়ে এখনো চলছে।"],
      ["The patient ___ before the doctor came.", ["had died", "died", "has died", "dies"], "before-এর আগে Past Perfect।"],
      ["While I ___, the phone rang.", ["was reading", "read", "am reading", "have read"], "অতীতে চলমান কাজ।"],
      ["If you work hard, you ___ succeed.", ["will", "would", "had", "did"], "If + Present → Future।"],
      ["It is high time we ___ the work.", ["started", "start", "have started", "will start"], "It is time-এর পর Past Indefinite।"],
      ["He ___ to school every day.", ["goes", "go", "going", "gone"], "3rd person singular + s/es।"],
      ["By next year, she ___ her studies.", ["will have completed", "completes", "completed", "has completed"], "Future Perfect।"],
      ["After he ___ dinner, he went to bed.", ["had taken", "took", "takes", "has taken"], "after-এর পরে Past Perfect।"],
      ["They ___ in Dhaka for ten years.", ["have been living", "are living", "lived since", "live"], "for + সময়, এখনো চলমান।"],
      ["I wish I ___ a bird.", ["were", "am", "will be", "have been"], "I wish-এর পর were।"],
      ["Which word signals Present Perfect?", ["already", "yesterday", "last year", "ago"], "বাকিগুলো নির্দিষ্ট অতীত।"],
      ["Water ___ at 100°C.", ["boils", "is boiling", "boiled", "has boiled"], "বৈজ্ঞানিক সত্য।"],
      ["Tomorrow at this time I ___ in the train.", ["will be travelling", "travel", "travelled", "have travelled"], "Future Continuous।"]
    ],
    [
      ["Present Perfect ও Past Indefinite-এর পার্থক্য লেখো।", "Present Perfect অতীতের কাজের বর্তমান ফল বোঝায়, নির্দিষ্ট সময় থাকে না: I have lost my pen। Past Indefinite নির্দিষ্ট অতীত সময়ের কাজ: I lost my pen yesterday।"],
      ["Past Perfect কখন ব্যবহার হয়? উদাহরণ দাও।", "অতীতের দুটি কাজের মধ্যে যেটি আগে ঘটেছিল তাতে Past Perfect: The train had left before we reached the station। before-এর আগের অংশে ও after-এর পরের অংশে Past Perfect বসে।"],
      ["Right form of verbs বসাও: (a) He (go) to school yesterday. (b) She (read) a book now. (c) I (not see) him for a long time.", "(a) went (b) is reading (c) have not seen", 3],
      ["Present Continuous কোন কোন ক্ষেত্রে ব্যবহৃত হয়?", "১) এখন চলমান কাজ: He is writing a letter। ২) নিকট ভবিষ্যতের নির্ধারিত পরিকল্পনা: We are going to Sylhet tomorrow। সংকেত: now, at present, look!, listen!"]
    ],
    "৯৯–১২৪"
  ],

  ["infinitive-gerund-participle", "Grammar Unit 6: Infinitive, Gerund and Participle",
    "Verb থেকে তৈরি non-finite রূপ—Infinitive (to + V1), Gerund (V-ing noun হিসেবে) ও Participle (V-ing/V3 adjective হিসেবে)—চিনে সঠিকভাবে ব্যবহার করতে পারবে।",
    [
      "Non-finite verb subject-এর person বা number অনুযায়ী বদলায় না; তিনটি রূপ: Infinitive, Gerund, Participle।",
      "Infinitive = to + base verb: to read, to go। উদ্দেশ্য বোঝায় (He came to see me), subject (To err is human), object (I want to learn)।",
      "কিছু শব্দের পর to ছাড়া infinitive (bare infinitive): modals (can go), let, make, see, hear, help-এর পর (Let him go; She made me laugh)। had better, would rather-এর পরও bare infinitive।",
      "Gerund = V-ing, কাজ করে noun-এর মতো: Swimming is good exercise (subject); I like reading (object); He is fond of singing (preposition-এর পর)।",
      "Preposition-এর পর verb এলে gerund বসে: interested in learning, tired of waiting, without saying। look forward to, be used to, with a view to-এর পরের to preposition, তাই gerund বসে: I look forward to meeting you।",
      "কিছু verb-এর পর gerund: enjoy, avoid, finish, mind, stop, practise, keep (I enjoy playing cricket)। কিছুর পর infinitive: want, hope, decide, agree, refuse, plan (She decided to go)।",
      "Present Participle = V-ing, adjective বা চলমান অর্থে: a running train, a crying baby। Past Participle = V3, adjective হিসেবে সম্পন্ন বা passive অর্থে: a broken glass, fallen leaves।",
      "Perfect Participle = having + V3: Having finished the work, he went home (একটি কাজ শেষ করে পরেরটি)।",
      "Gerund ও Present Participle দেখতে একই (V-ing), কিন্তু কাজ আলাদা: a walking stick (হাঁটার জন্য লাঠি—gerund) / a walking man (হাঁটছে এমন লোক—participle)।"
    ],
    "‘look forward to’, ‘be used to’, ‘with a view to’-এর পরে ‘to + V1’ নয়, gerund বসে: I look forward to hearing from you (to hear নয়)।",
    [
      ["He went to the market ___ vegetables.", ["to buy", "buying", "bought", "buy"], "উদ্দেশ্য—infinitive।"],
      ["___ is good for health.", ["Walking", "Walk", "Walked", "To walks"], "Gerund subject হিসেবে।"],
      ["I look forward to ___ you.", ["meeting", "meet", "met", "to meet"], "look forward to-এর পর gerund।"],
      ["Let him ___ .", ["go", "to go", "going", "gone"], "let-এর পর bare infinitive।"],
      ["He is fond of ___ .", ["reading", "read", "to read", "reads"], "Preposition-এর পর gerund।"],
      ["She enjoys ___ songs.", ["singing", "to sing", "sing", "sung"], "enjoy-এর পর gerund।"],
      ["They decided ___ early.", ["to leave", "leaving", "leave", "left"], "decide-এর পর infinitive।"],
      ["I saw a ___ star last night.", ["shooting", "shoot", "shot to", "to shoot"], "Present participle adjective হিসেবে।"],
      ["Don’t walk on the ___ glass.", ["broken", "breaking", "break", "to break"], "Past participle—ভাঙা।"],
      ["___ finished his work, he went to bed.", ["Having", "Have", "Had", "To have"], "Perfect participle।"],
      ["In ‘a walking stick’, ‘walking’ is a —", ["gerund", "present participle", "infinitive", "finite verb"], "হাঁটার জন্য লাঠি—উদ্দেশ্য বোঝায়।"],
      ["In ‘a walking man’, ‘walking’ is a —", ["present participle", "gerund", "infinitive", "noun"], "যে লোক হাঁটছে।"],
      ["You had better ___ a doctor.", ["see", "to see", "seeing", "seen"], "had better-এর পর bare infinitive।"],
      ["He is used to ___ up early.", ["getting", "get", "got", "to get"], "be used to-এর পর gerund।"],
      ["‘To err is human.’ The infinitive is used as a —", ["subject", "object", "complement", "adverb"], "বাক্যের subject।"],
      ["He left without ___ goodbye.", ["saying", "say", "to say", "said"], "without preposition-এর পর gerund।"]
    ],
    [
      ["Gerund ও Present Participle-এর পার্থক্য লেখো।", "দুটোই V-ing। Gerund noun-এর কাজ করে: Swimming is fun; a swimming pool (সাঁতারের পুল)। Present participle adjective বা চলমান অর্থে: a swimming boy (সাঁতার কাটছে এমন ছেলে)।"],
      ["কোন কোন শব্দের পর to ছাড়া infinitive বসে?", "Modal verb (can, must, should…), let, make, see, hear, help, had better, would rather—এদের পরে bare infinitive: She made me cry; You had better go।"],
      ["সঠিক রূপ বসাও: (a) I am tired of (wait). (b) He wants (become) a doctor. (c) The (steal) money was found.", "(a) waiting (b) to become (c) stolen", 3],
      ["Perfect participle-এর ব্যবহার উদাহরণসহ লেখো।", "একটি কাজ শেষ হওয়ার পর আরেকটি কাজ হলে আগের কাজটি having + V3 দিয়ে: Having eaten dinner, we watched TV। Having lost his wallet, he could not buy the ticket।"]
    ],
    "১২৫–১৩৫"
  ],

  ["sentences", "Grammar Unit 7: Sentences",
    "গঠন অনুযায়ী Simple, Complex, Compound এবং অর্থ অনুযায়ী Assertive, Interrogative, Imperative, Optative, Exclamatory বাক্য চিনে এক প্রকার থেকে আরেক প্রকারে রূপান্তর করতে পারবে।",
    [
      "Sentence হলো একদল শব্দ যা একটি সম্পূর্ণ অর্থ প্রকাশ করে; এর দুই অংশ—Subject (যার সম্পর্কে বলা হয়) ও Predicate (যা বলা হয়)।",
      "অর্থ অনুযায়ী পাঁচ প্রকার: Assertive (বিবৃতি: He is honest), Interrogative (প্রশ্ন: Is he honest?), Imperative (আদেশ/অনুরোধ: Be honest), Optative (কামনা: May you be happy), Exclamatory (বিস্ময়: How honest he is!)।",
      "গঠন অনুযায়ী তিন প্রকার: Simple (একটি finite verb/একটি clause: I saw a bird), Complex (একটি principal clause + এক বা একাধিক subordinate clause: When I went out, I saw a bird), Compound (দুই বা ততোধিক স্বাধীন clause and/but/or/so দিয়ে যুক্ত: I went out and saw a bird)।",
      "Simple → Complex: phrase-কে clause বানাও। Being ill, he could not come → As he was ill, he could not come।",
      "Simple → Compound: phrase-কে স্বাধীন clause বানিয়ে and/but/so দিয়ে জোড়ো। Being ill, he could not come → He was ill, so he could not come।",
      "In spite of/despite (Simple) ↔ Although/Though (Complex) ↔ but (Compound): In spite of being poor, he is happy → Though he is poor, he is happy → He is poor but he is happy।",
      "Too…to (Simple) ↔ so…that…not (Complex): He is too weak to walk → He is so weak that he cannot walk।",
      "Affirmative ↔ Negative: Only he can do it → None but he can do it; Always → never…not (He always tells the truth → He never tells a lie)।",
      "Assertive → Exclamatory: It is a very beautiful flower → What a beautiful flower it is! / How beautiful the flower is!"
    ],
    "Complex sentence-এ although/though বসলে principal clause-এ ‘but’ বসবে না: ‘Though he is poor, but he is honest’ ভুল। আর ‘too…to’ বাক্যে আবার not যোগ করবে না।",
    [
      ["‘May Allah bless you!’ is a/an ___ sentence.", ["optative", "imperative", "exclamatory", "assertive"], "কামনা বা প্রার্থনা।"],
      ["‘Shut the door.’ is a/an ___ sentence.", ["imperative", "assertive", "interrogative", "optative"], "আদেশ।"],
      ["‘How beautiful the scene is!’ is a/an ___ sentence.", ["exclamatory", "interrogative", "optative", "imperative"], "বিস্ময় প্রকাশ।"],
      ["A sentence with one principal clause and one subordinate clause is —", ["complex", "simple", "compound", "optative"], "Complex-এর সংজ্ঞা।"],
      ["‘He worked hard and passed.’ is a ___ sentence.", ["compound", "complex", "simple", "exclamatory"], "দুটি স্বাধীন clause and দিয়ে যুক্ত।"],
      ["Complex form of ‘Being ill, he could not come’:", ["As he was ill, he could not come.", "He was ill and could not come.", "Being ill he came.", "He could not come being ill."], "Phrase → clause।"],
      ["Compound form of ‘In spite of being poor, he is honest’:", ["He is poor but he is honest.", "Though he is poor, he is honest.", "He is poor and dishonest.", "Being poor, he is honest."], "but দিয়ে দুটি স্বাধীন clause।"],
      ["‘He is too weak to walk.’ Complex form:", ["He is so weak that he cannot walk.", "He is so weak that he can walk.", "He is weak and can walk.", "He is too weak that he cannot walk."], "too…to → so…that…not।"],
      ["Which sentence is correct?", ["Though he is poor, he is honest.", "Though he is poor, but he is honest.", "Though he is poor, and he is honest.", "He is poor though but honest."], "though ও but একসঙ্গে নয়।"],
      ["Negative form of ‘Only Allah can help us’:", ["None but Allah can help us.", "Allah cannot help us.", "Not only Allah can help us.", "Only Allah cannot help us."], "Only (ব্যক্তি) → None but।"],
      ["Negative form of ‘He always speaks the truth’:", ["He never tells a lie.", "He does not speak the truth.", "He always tells a lie.", "He never speaks."], "always → never + বিপরীত শব্দ।"],
      ["Exclamatory form of ‘It is a very nice day’:", ["What a nice day it is!", "How a nice day it is!", "What nice day is it!", "Is it a nice day?"], "What a + adjective + noun।"],
      ["‘I saw a bird.’ is a ___ sentence.", ["simple", "complex", "compound", "optative"], "একটি মাত্র clause।"],
      ["The part of a sentence that tells about the subject is the —", ["predicate", "object", "clause", "phrase"], "Subject + Predicate।"],
      ["Interrogative form of ‘He can swim’:", ["Can he swim?", "Does he can swim?", "He can swim?", "Do he swim?"], "auxiliary সামনে আনো।"]
    ],
    [
      ["গঠন অনুযায়ী বাক্যের প্রকারভেদ উদাহরণসহ লেখো।", "Simple: একটি clause—He bought a pen। Complex: principal + subordinate clause—He bought a pen which was red। Compound: দুটি স্বাধীন clause যুক্ত—He bought a pen and gave it to me।"],
      ["রূপান্তর করো: ‘As he was tired, he went to bed early.’ (Simple ও Compound)", "Simple: Being tired, he went to bed early. Compound: He was tired, so he went to bed early.", 3],
      ["অর্থ অনুযায়ী বাক্য কয় প্রকার? প্রতিটির একটি উদাহরণ দাও।", "পাঁচ প্রকার—Assertive: She sings well। Interrogative: Does she sing well? Imperative: Sing a song। Optative: May she sing well! Exclamatory: How well she sings!"],
      ["Affirmative থেকে Negative করো: (a) He is always punctual. (b) Only the brave deserve the fair.", "(a) He is never late. (b) None but the brave deserve the fair."]
    ],
    "১৩৬–১৪৯"
  ]
]);

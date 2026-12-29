// ৬ষ্ঠ শ্রেণি · English Grammar and Composition (এনসিটিবি, Revised for the year 2025, ২০২৬-এ চলমান): অধ্যায়-নোট ও প্রশ্নব্যাংক।
// নোট, ব্যাখ্যা ও প্রশ্ন প্রশ্নপাঠের নিজস্ব লেখা; বইয়ের অনুশীলনী নকল করা হয়নি। MCQ-তে প্রথম বিকল্পটি সঠিক; সহায়ক ফাইল অবস্থান এলোমেলো করে।
// এই বইয়ের জন্য ৬ষ্ঠ শ্রেণিতে আলাদা বিষয় "ইংরেজি ২য় পত্র" (english2) যোগ হয়।
(() => {
  if (typeof SUBJECTS !== "undefined" && !SUBJECTS.english2) SUBJECTS.english2 = { name: "ইংরেজি ২য় পত্র", en: "English 2nd" };
  if (typeof SUBJECTS_BY_CLASS !== "undefined" && !SUBJECTS_BY_CLASS.c6.includes("english2")) {
    SUBJECTS_BY_CLASS.c6.splice(SUBJECTS_BY_CLASS.c6.indexOf("english") + 1, 0, "english2");
  }
  if (typeof STUDY_ADD !== "function") return;
  const BOOK = { name: "English Grammar and Composition", url: "https://nctb.gov.bd/pages/static-pages/695b987ac4774958d7b7040b" };
  const CHAPTERS = [
    [1, "Unit 1 (A): Nouns, Pronouns and Adjectives",
      "Eight parts of speech-এর নাম বলতে পারবে; noun চিনে singular থেকে plural করতে পারবে (নিয়মিত ও অনিয়মিত); countable ও uncountable noun আলাদা করে measure words ব্যবহার করবে; pronoun-এর subject, object ও possessive form বসাতে পারবে এবং adjective-এর অবস্থান ও তিন degree প্রয়োগ করতে পারবে।",
      [
        "বাক্যের প্রতিটি শব্দই একটি part of speech। ইংরেজিতে parts of speech আটটি: Noun, Pronoun, Adjective, Verb, Adverb, Preposition, Conjunction, Interjection।",
        "Noun হলো naming word — মানুষ, দেশ, শহর, খাবার, ফল, ফুল, প্রাণী, গুণ, প্রতিষ্ঠান, সম্পর্ক — সবকিছুর নাম। যেমন Shanta, Bangladesh, Rajshahi, rice, mango, honesty, school, mother।",
        "Singular = একজন বা একটি; Plural = একাধিক। সাধারণ নিয়ম: s যোগ (cat → cats, cow → cows)। শেষে s, x, ch থাকলে es (bus → buses, box → boxes, watch → watches)। শেষে consonant + y থাকলে y বাদ দিয়ে ies (baby → babies, lady → ladies, story → stories)। s, es, ies-কে বলে plural markers।",
        "Irregular plural — নিয়ম মানে না, মুখস্থ করতে হয়: man → men, child → children, tooth → teeth, mouse → mice, goose → geese।",
        "Countable noun গোনা যায়, singular ও plural দুই রূপই আছে (a pencil, two pencils); প্রশ্নে How many? বসে। Uncountable noun গোনা যায় না, plural হয় না (toothpaste, soap, oil, water, sugar, money, advice, information, furniture); পরিমাণ বোঝাতে How much? ও measure words লাগে।",
        "Measure words: a tube of toothpaste, a bar of soap, a bottle of oil, two cups of tea, a piece of chalk/news, a sheet of paper, a grain of sugar, two kilograms of sugar, a lot of money। এগুলোর সাহায্যে uncountable জিনিসের পরিমাণ গোনা যায় — three bars of soap।",
        "কিছু noun দুইভাবেই বসে, অর্থ বদলায়: two televisions (যন্ত্র — countable) / watch a lot of television (অনুষ্ঠান — uncountable); two chickens (প্রাণী) / chicken (মাংস); some bricks / made of brick; two hairs in the soup / her hair is long; two buses / by bus।",
        "Pronoun বসে noun-এর বদলে, যাতে একই নাম বারবার বলতে না হয়। যেমন ‘Mr. and Mrs. Ahsan … They are my neighbours’ — they = Mr. and Mrs. Ahsan।",
        "Pronoun-এর তিন রূপ — Subject form: I, we, you, he, she, they; Object form: me, us, you, him, her, them; Possessive form: my, our, your, his, her/hers, their/theirs। Subject বসে verb-এর আগে (He bought it), Object বসে verb বা preposition-এর পরে (My parents love me), Possessive বসে noun-এর আগে (This is my pen)।",
        "Adjective noun বা pronoun-এর গুণ, অবস্থা বর্ণনা করে বা তাকে modify করে: a happy man, an intelligent wife, bright students, gentle and polite, rich family, not arrogant।",
        "Adjective-এর অবস্থান বদলায়: noun-এর আগে (I saw a dead cat), be verb-এর পরে (The cat was dead), object-এর পরে (I found the cat dead)।",
        "Degrees of adjective তিনটি: Positive — তুলনা নেই, একজনের অবস্থা (rich, beautiful); Comparative — দুজনের তুলনা, সাথে than (richer than, more beautiful than); Superlative — অনেকের মধ্যে একজন, আগে the (the richest, the most beautiful)। ছোট শব্দে -er/-est, বড় শব্দে more/most।"
      ],
      "Uncountable noun-এর শেষে s বসিয়ো না: ‘advices, informations, furnitures’ ভুল — হবে some advice, a piece of information, a lot of furniture। আর comparative-এ more ও -er একসাথে নয়: ‘more richer’ ভুল, হবে richer।",
      [
        ["How many parts of speech are there in English?", ["Eight", "Six", "Seven", "Ten"], "Noun থেকে Interjection — আটটি।"],
        ["Which of the following is NOT a part of speech?", ["Article", "Adverb", "Preposition", "Interjection"], "Article বইয়ের আট parts of speech-এর তালিকায় নেই (এটি আলাদা unit)।"],
        ["‘Shanta lives in Rajshahi.’ — The word ‘Rajshahi’ is a —", ["noun", "pronoun", "verb", "adjective"], "শহরের নাম — noun।"],
        ["‘Honesty is the best policy.’ — ‘Honesty’ is the name of a —", ["quality", "person", "place", "animal"], "গুণের নামও noun।"],
        ["What is the plural of ‘box’?", ["boxes", "boxs", "boxies", "boxen"], "x দিয়ে শেষ — es।"],
        ["What is the plural of ‘story’?", ["stories", "storys", "storyes", "storeys"], "consonant + y → ies।"],
        ["What is the plural of ‘church’?", ["churches", "churchs", "churchies", "church"], "ch দিয়ে শেষ — es।"],
        ["What is the plural of ‘child’?", ["children", "childs", "childes", "childrens"], "Irregular plural।"],
        ["Which pair is correct?", ["goose — geese", "mouse — mouses", "tooth — tooths", "man — mans"], "goose → geese; mice, teeth, men হবে।"],
        ["‘s’, ‘es’ and ‘ies’ are called —", ["plural markers", "measure words", "modals", "articles"], "এগুলো plural তৈরি করে।"],
        ["Which one is an uncountable noun?", ["sugar", "pencil", "eraser", "book"], "sugar গোনা যায় না।"],
        ["Which one is a countable noun?", ["egg", "oil", "milk", "information"], "egg গোনা যায় — one egg, two eggs।"],
        ["We use ‘How many’ with —", ["countable nouns", "uncountable nouns", "adjectives", "verbs"], "How many pens? — countable।"],
        ["Choose the correct measure word: I need ___ soap.", ["a bar of", "a tube of", "a cup of", "a sheet of"], "a bar of soap।"],
        ["Choose the correct measure word: Give me ___ paper.", ["a sheet of", "a bar of", "a bottle of", "a grain of"], "a sheet of paper।"],
        ["‘I watch a lot of television.’ — Here ‘television’ is used as —", ["an uncountable noun", "a countable noun", "a pronoun", "an adjective"], "অনুষ্ঠান অর্থে uncountable।"],
        ["‘I have bought two chickens.’ — ‘chickens’ here means —", ["live birds (countable)", "meat (uncountable)", "a quality", "a place"], "প্রাণী অর্থে countable।"],
        ["Which sentence is correct?", ["He gave me some advice.", "He gave me some advices.", "He gave me an advice.", "He gave me two advices."], "advice uncountable।"],
        ["Pronouns are used in place of —", ["nouns", "verbs", "adverbs", "prepositions"], "Noun-এর বদলে pronoun।"],
        ["What is the object form of ‘they’?", ["them", "their", "theirs", "they"], "they → them → their।"],
        ["What is the possessive form of ‘we’?", ["our", "us", "ours", "we"], "we → us → our।"],
        ["Fill in the gap: My parents love ___.", ["me", "I", "my", "mine"], "Verb-এর পরে object form।"],
        ["Fill in the gap: ___ bought this pen yesterday.", ["She", "Her", "Hers", "Them"], "Verb-এর আগে subject form।"],
        ["Fill in the gap: This is ___ pen.", ["my", "me", "I", "mine"], "Noun-এর আগে possessive form ‘my’।"],
        ["‘He has an intelligent wife.’ — Here ‘intelligent’ is —", ["an adjective", "a noun", "an adverb", "a verb"], "wife-এর গুণ বোঝায়।"],
        ["‘I found the cat dead.’ — The adjective ‘dead’ is used —", ["after the object", "before the noun", "after a be verb", "before the subject"], "object ‘the cat’-এর পরে।"],
        ["Which degree is used to compare two persons?", ["Comparative", "Positive", "Superlative", "None"], "দুজনের তুলনায় comparative + than।"],
        ["Mr. Karim is ___ man in our village.", ["the richest", "richer", "rich", "more rich"], "অনেকের মধ্যে একজন — superlative।"],
        ["Rina is ___ than Shima.", ["more beautiful", "beautifuller", "most beautiful", "the more beautiful"], "বড় শব্দে more + than।"],
        ["‘Mr. Haque is a happy man.’ — The adjective ‘happy’ is in the —", ["positive degree", "comparative degree", "superlative degree", "plural degree"], "কোনো তুলনা নেই — positive।"]
      ],
      [
        ["Name the eight parts of speech.", "The eight parts of speech are: Noun, Pronoun, Adjective, Verb, Adverb, Preposition, Conjunction and Interjection. (বাক্যের প্রতিটি শব্দ এর কোনো একটি।)", 2],
        ["Make plurals: bus, lady, watch, tooth, mouse.", "bus → buses, lady → ladies, watch → watches, tooth → teeth, mouse → mice. (প্রথম তিনটি নিয়মিত — es/ies; শেষ দুটি irregular।)", 2],
        ["What is the difference between countable and uncountable nouns? Give examples.", "Countable nouns can be counted and have both singular and plural forms — a pencil, two pencils; we ask ‘How many?’. Uncountable nouns cannot be counted and have no plural form — oil, soap, sugar; we use measure words like ‘a bottle of oil’ and ask ‘How much?’.", 2],
        ["What are measure words? Write three examples.", "Measure words are used before uncountable nouns to show their quantity. Examples: a tube of toothpaste, a bar of soap, two cups of tea. (এগুলো দিয়ে uncountable জিনিসকেও গোনা যায় — three bars of soap।)", 2],
        ["Write two sentences using ‘hair’ as countable and uncountable nouns.", "Uncountable: Her hair is very long. Countable: I found two hairs in the soup. (পুরো চুল বোঝালে uncountable, আলাদা আলাদা চুল বোঝালে countable।)", 2],
        ["Write the subject, object and possessive forms of I, he and they.", "I — me — my; he — him — his; they — them — their/theirs.", 2],
        ["Fill in the gaps with pronouns: ___ are a good boy. The food was tasty. We enjoyed ___ very much.", "You are a good boy. The food was tasty. We enjoyed it very much. (প্রথমটি subject form, দ্বিতীয়টি verb-এর পরে object form।)", 2],
        ["Show three positions of an adjective with the word ‘dead’.", "Before a noun: I saw a dead cat. After a be verb: The cat was dead. After the object: I found the cat dead.", 2],
        ["What are the three degrees of adjectives? Explain with ‘rich’.", "Positive (no comparison): Mr. Karim is a rich man. Comparative (two persons): He is richer than his brother. Superlative (one among many): He is the richest man in our village.", 2],
        ["Correct the errors: (a) She bought two furnitures. (b) He is more taller than me.", "(a) She bought two pieces of furniture. — furniture uncountable, তাই measure word লাগবে। (b) He is taller than me. — taller-এর সাথে more বসে না।", 2]
      ],
      ""
    ],
    [2, "Unit 1 (B): Verbs, Auxiliary Verbs and Modals",
      "Action verb ও state (be) verb আলাদা করতে পারবে; regular ও irregular verb-এর base, past ও past participle রূপ লিখবে; auxiliary verb (do/does/did, am/is/are/was/were, have/has/had) ব্যবহার করে negative ও interrogative বানাবে এবং modals-এর অর্থ ও নিয়ম প্রয়োগ করতে পারবে।",
      [
        "Verb কোনো কাজ (action) বা অবস্থা (state) বোঝায়। Action verbs: teach, spend, buy, enjoy, borrow, work, earn। State verbs বা ‘to be’ verbs: am, is, are (অতীতে was, were) — অবস্থা বোঝায়: I am a student. We are a happy family।",
        "Regular verb: past ও past participle তৈরি হয় base form-এর সঙ্গে d বা ed যোগ করে — accept → accepted → accepted, ask → asked, call → called, close → closed, dance → danced।",
        "Irregular verb: d/ed নেয় না, রূপ নিজের মতো বদলায় — write → wrote → written, go → went → gone, buy → bought → bought, begin → began → begun, choose → chose → chosen, eat → ate → eaten, fall → fell → fallen, fight → fought → fought, give → gave → given, draw → drew → drawn।",
        "Past form বসে অতীতের কাজে (I wrote a letter yesterday); past participle বসে have/has-এর পরে (He has written a lot of books)।",
        "Auxiliary বা helping verb নিজে কোনো অর্থ দেয় না; main verb-এর সঙ্গে বসে continuous tense, negative ও interrogative তৈরি করে। Rafiq-এর কথোপকথনের do, don’t, did, have, am, is — সবই auxiliary।",
        "do/does/did: present simple-এ do (I, we, you, they, plural) ও does (he, she, it, singular), past simple-এ did — প্রশ্ন ও না-বোধক বানাতে: He does not like music. Did you attend the class? does/did বসলে main verb base form-এ যায়।",
        "am/is/are: present continuous (I am learning grammar, They are working hard); was/were: past continuous (He was sleeping then)। have/has: present perfect (They have won the game, He has finished his lunch); had: past perfect।",
        "Modal (modal auxiliary) action verb-এর আগে বসে ability, permission, possibility, necessity, obligation বা advice বোঝায়। প্রধান modals: can, could, may, might, shall, should, will, would, must, ought to।",
        "Modals-এর তিন নিয়ম: (১) পরে বসে to ছাড়া base form (He can swim, not ‘can to swim’); (২) যেকোনো subject-এর সঙ্গে রূপ বদলায় না; (৩) third person singular-এও s/es হয় না (She can, not ‘she cans’)। ব্যতিক্রম ‘ought to’-তে to থাকে।",
        "Modals-এর অর্থ: can — সামর্থ্য (I can speak two languages), অনুমতি (You can sit here), অনুরোধ; could — অতীতের সামর্থ্য (I could swim at six), ভদ্র অনুরোধ (Could you lend me your pen?); may — সম্ভাবনা (It may rain tonight), অনুমতি (May I come in?); might — কম সম্ভাবনা।",
        "shall — ভবিষ্যৎ (I shall visit you), প্রস্তাব (Shall I close the window?), দৃঢ় ঘোষণা (The school shall remain closed); should — উপদেশ বা কর্তব্য (We should obey our parents); will — ভবিষ্যৎ, অনুরোধ (Will you give me your address?); would — ভদ্র অনুরোধ/প্রস্তাব (Would you like some tea?); must — প্রয়োজন বা জোরালো বাধ্যবাধকতা (I must do the work); ought to — নৈতিক কর্তব্য (We ought to help the poor)।",
        "Negative করতে modal-এর পরে not/never বসে: I could not go. You should never tell a lie. He cannot speak English — মনে রেখো cannot এক শব্দে লেখা হয়।"
      ],
      "Modal বা do/does/did-এর পরে main verb-এর base form বসে: ‘He can swims’, ‘Does he likes?’, ‘Did you went?’ — সব ভুল। সঠিক: He can swim. Does he like? Did you go? আর ‘can not’ আলাদা নয়, ‘cannot’।",
      [
        ["Verbs that show a state or condition, like ‘am, is, are’, are called —", ["‘to be’ verbs", "action verbs", "modals", "adverbs"], "অবস্থা বোঝায় — state বা to be verb।"],
        ["‘They teach at a college.’ — ‘teach’ is —", ["an action verb", "a ‘to be’ verb", "a modal", "an auxiliary verb"], "কাজ বোঝায়।"],
        ["Which is a regular verb?", ["call", "go", "write", "buy"], "call → called; বাকিগুলো irregular।"],
        ["What is the past participle of ‘write’?", ["written", "wrote", "writed", "writing"], "write → wrote → written।"],
        ["What is the past form of ‘go’?", ["went", "gone", "goed", "going"], "go → went → gone।"],
        ["What is the past participle of ‘choose’?", ["chosen", "chose", "choosed", "choosen"], "choose → chose → chosen।"],
        ["Which set is correct?", ["eat — ate — eaten", "eat — eated — eaten", "eat — ate — ate", "eat — eaten — ate"], "Irregular verb-এর সঠিক রূপ।"],
        ["‘fight’ — past and past participle forms are —", ["fought, fought", "fighted, fighted", "fought, foughten", "fight, fought"], "দুটোই fought।"],
        ["Fill in: He has ___ a lot of books.", ["written", "wrote", "write", "writes"], "has-এর পরে past participle।"],
        ["Auxiliary verbs are also called —", ["helping verbs", "main verbs", "naming words", "linking words"], "Helping verbs।"],
        ["Which statement about an auxiliary verb is true?", ["It has no meaning of its own", "It is always a noun", "It comes only at the end", "It is never used in questions"], "main verb-এর সঙ্গে বসে।"],
        ["Fill in: He ___ not like music.", ["does", "do", "did", "is"], "Present simple, he → does।"],
        ["Fill in: ___ you read novels?", ["Do", "Does", "Is", "Has"], "you-এর সাথে do।"],
        ["Fill in: He ___ not attend the last class.", ["did", "does", "do", "was"], "অতীত — did।"],
        ["Which sentence is correct?", ["Does she sleep by day?", "Does she sleeps by day?", "Do she sleep by day?", "Does she slept by day?"], "does-এর পরে base form।"],
        ["‘They were dancing at that time.’ — ‘were’ is used here in the —", ["past continuous tense", "present continuous tense", "present perfect tense", "future tense"], "was/were + verb-ing।"],
        ["Fill in: He ___ finished his lunch.", ["has", "have", "is", "do"], "present perfect, he → has।"],
        ["Which of the following is a modal?", ["might", "does", "were", "has"], "might একটি modal।"],
        ["Modals are usually followed by —", ["the infinitive without ‘to’", "verb + ing", "the past participle", "‘to’ + verb"], "can go, must do।"],
        ["Choose the correct use of a modal:", ["She can sing well.", "She cans sing well.", "She can sings well.", "She can to sing well."], "Modal-এর রূপ বদলায় না, পরে base form।"],
        ["‘I can speak two languages.’ — Here ‘can’ expresses —", ["ability", "permission", "advice", "obligation"], "সামর্থ্য।"],
        ["‘May I come in, sir?’ — ‘may’ expresses —", ["permission", "ability", "obligation", "past habit"], "অনুমতি চাওয়া।"],
        ["‘It may rain tonight.’ — ‘may’ shows —", ["possibility", "permission", "ability", "order"], "সম্ভাবনা।"],
        ["‘We should obey our parents.’ — ‘should’ shows —", ["duty or advice", "ability", "possibility", "past ability"], "কর্তব্য বা উপদেশ।"],
        ["‘I could swim at the age of six.’ — ‘could’ shows —", ["past ability", "future plan", "permission", "necessity"], "অতীতের সামর্থ্য।"],
        ["‘Would you like some tea?’ — ‘would’ is used to make —", ["a polite offer", "a strong order", "a past fact", "a negative"], "ভদ্র প্রস্তাব।"],
        ["Which modal is followed by ‘to’?", ["ought", "must", "should", "can"], "ought to।"],
        ["Choose the correct negative: He ___ speak English.", ["cannot", "can not to", "not can", "cans not"], "cannot এক শব্দ।"],
        ["‘Shall I close the window?’ — ‘shall’ is used here to —", ["make an offer", "show past ability", "give an order to many", "show possibility"], "প্রস্তাব দেওয়া।"],
        ["Rafi has fever. The doctor says, ‘You ___ take rest.’ Which modal best gives advice?", ["should", "can", "may", "would"], "উপদেশে should।"]
      ],
      [
        ["What is the difference between action verbs and ‘to be’ verbs?", "Action verbs show actions — teach, buy, play (They teach at a college). ‘To be’ verbs show a state or condition — am, is, are, was, were (I am a student. We are a happy family).", 2],
        ["What is the difference between regular and irregular verbs? Give examples.", "Regular verbs form past and past participle by adding d/ed — ask → asked → asked, close → closed → closed. Irregular verbs do not take d/ed — go → went → gone, eat → ate → eaten.", 2],
        ["Write the past and past participle forms: begin, give, fall, draw, buy.", "begin — began — begun; give — gave — given; fall — fell — fallen; draw — drew — drawn; buy — bought — bought.", 2],
        ["What is an auxiliary verb? Give two examples in sentences.", "An auxiliary (helping) verb has no meaning of its own; it is used with a main verb to form continuous tenses, negatives and questions. Examples: I am learning grammar. He does not like music.", 2],
        ["Make negative and interrogative: ‘She sleeps by day.’", "Negative: She does not sleep by day. Interrogative: Does she sleep by day? (does বসলে sleeps-এর s চলে যায়।)", 2],
        ["What is a modal? Name five modals.", "A modal is a kind of auxiliary verb used before an action verb to express ability, permission, possibility, necessity, obligation or advice. Five modals: can, may, shall, should, must (also could, might, will, would, ought to).", 2],
        ["Write three characteristics of modals.", "1. Modals are usually followed by an infinitive without ‘to’ (can go). 2. A modal does not change its form with any subject. 3. There is no s/es form for third person singular (She can, not ‘she cans’).", 2],
        ["Show two different meanings of ‘can’ with sentences.", "Ability: I can speak two languages. Permission: You can sit here. (অনুরোধেও বসে: Can you lend me some money?)", 2],
        ["Use ‘must’ and ‘ought to’ in two sentences and say what they express.", "I must finish the work today. — necessity/strong obligation. We ought to help the poor. — moral duty.", 2],
        ["Correct the sentences: (a) He can swims. (b) Did you went there?", "(a) He can swim. — modal-এর পরে base form। (b) Did you go there? — did-এর পরে base form।", 2]
      ],
      ""
    ],
    [3, "Unit 1 (C): Adverbs, Prepositions, Conjunctions and Interjections",
      "Adverb of time, place, manner ও frequency চিনে বাক্যে সঠিক জায়গায় বসাতে পারবে; adverb-এর অন্য কাজ (adjective/adverb modify, linker) বুঝবে; সময় ও স্থানের preposition ব্যবহার করবে এবং conjunction ও interjection দিয়ে বাক্য সম্পূর্ণ করতে পারবে।",
      [
        "Adverb ক্রিয়ার সময় (time), স্থান (place) ও ধরন (manner) বোঝায়। Time: yesterday, tomorrow, soon, at 10:30 am; Place: home, upstairs, there, here; Manner: fast, slowly, loudly, hard।",
        "প্রশ্ন দিয়ে চেনো: When? → adverb of time (I called him yesterday), Where? → adverb of place (I am going upstairs), How? → adverb of manner (The train is running fast)।",
        "Adverb সাধারণত verb-এর পরে বসে — He runs fast. It rains hard here।",
        "Adverbs of frequency — often, never, always, hardly — বসে subject ও main verb-এর মাঝে: It often rains here. She never reads loudly. He always speaks the truth. It hardly rains here।",
        "Adverb adjective বা অন্য adverb-কেও modify করে: fairly clever (fairly → adjective clever), quite right, very badly (very → adverb badly)।",
        "Linker হিসেবে adverb: Firstly, Secondly, Thirdly, Finally — বাক্যগুলোকে ক্রম অনুসারে জোড়ে (Mr. Rahman is happy for three reasons. Firstly, …)।",
        "Preposition বসে noun (বা noun-এর সমতুল্য শব্দের) আগে এবং তাকে বাক্যের অন্য শব্দের সঙ্গে সম্পর্কিত করে; সাধারণত সময়, স্থান ও অন্যান্য সম্পর্ক বোঝায়। Mr. Kamal was born on 7 April 1980 at a small village in the district of Pabna।",
        "সময়ের preposition: at — ঘড়ির সময় (at 3 o’clock, at lunch time); on — দিন ও তারিখ (on 9 February, on Friday); in — মাস, বছর, ঋতু (in 1999, in April)। স্থানের: at — ছোট নির্দিষ্ট জায়গা (at a small village), in — বড় এলাকা বা ভেতরে (in Bangladesh, in the room), on — কোনো কিছুর ওপরে (on the table)।",
        "আরও preposition: under, over, above, below, near, behind, in front of, between (দুজনের মধ্যে), among (অনেকের মধ্যে), across, along, through, into, out of, towards, from … to, without, within, for, by, beside। যেমন: There is no difference between them. We cannot live without water. The dog jumped over the wall।",
        "Conjunction বা linking word দুই বা ততোধিক শব্দ, ভাব, phrase বা clause জোড়ে: and, but, yet, so, because, or। Nazma and Diba are friends. The former is tall but the latter is short. She stopped because her knee was hurting।",
        "Conjunction-এর অর্থ বুঝে বসাও: and — যোগ; but/yet — বৈপরীত্য; so — ফলাফল; because — কারণ; or — বিকল্প।",
        "Interjection প্রবল আবেগ — আনন্দ, দুঃখ, বিস্ময়, বিরক্তি — প্রকাশ করে, পরে বিস্ময়চিহ্ন (!) বসে: Hurrah! (আনন্দ) We have won. Alas! (দুঃখ) He died young. Wow! (বিস্ময়) What a nice gift! Ugh! (বিরক্তি/কষ্ট) My teeth are aching।"
      ],
      "between আর among গুলিয়ো না: দুজনের মধ্যে between (between Rina and Mina), দুইয়ের বেশির মধ্যে among (among the students)। আর frequency adverb মূল verb-এর আগে বসে — ‘He speaks always the truth’ নয়, ‘He always speaks the truth’।",
      [
        ["‘I called him yesterday.’ — ‘yesterday’ is an adverb of —", ["time", "place", "manner", "frequency"], "When? — yesterday।"],
        ["‘I am going upstairs.’ — ‘upstairs’ is an adverb of —", ["place", "time", "manner", "degree"], "Where? — upstairs।"],
        ["‘The train is running fast.’ — ‘fast’ is an adverb of —", ["manner", "time", "place", "number"], "How? — fast।"],
        ["‘He is back home.’ — ‘home’ is an adverb of —", ["place", "time", "manner", "frequency"], "স্থান বোঝায়।"],
        ["Which question helps us find an adverb of manner?", ["How?", "When?", "Where?", "Who?"], "কীভাবে কাজটি হয়।"],
        ["Which one is an adverb of frequency?", ["often", "fast", "upstairs", "yesterday"], "কত ঘনঘন — often।"],
        ["Choose the correct sentence:", ["He always speaks the truth.", "He speaks always the truth.", "Always he speaks the truth truly.", "He speaks the truth always always."], "Frequency adverb subject ও verb-এর মাঝে।"],
        ["‘It hardly rains here.’ — ‘hardly’ is used —", ["between the subject and the verb", "after the object", "at the very end", "before the subject"], "Frequency adverb-এর অবস্থান।"],
        ["‘The girl is fairly clever.’ — ‘fairly’ modifies —", ["an adjective", "a verb", "a noun", "a pronoun"], "clever একটি adjective।"],
        ["‘She has done very badly.’ — ‘very’ modifies —", ["an adverb", "a noun", "a pronoun", "a preposition"], "badly একটি adverb।"],
        ["‘Firstly, he has got a good job.’ — ‘Firstly’ works as a —", ["linker", "noun", "pronoun", "interjection"], "ক্রম বোঝাতে linking word।"],
        ["A preposition is usually placed before a —", ["noun or pronoun", "verb", "adverb", "full stop"], "Noun-এর সঙ্গে সম্পর্ক জোড়ে।"],
        ["He was born ___ 9 February.", ["on", "in", "at", "by"], "তারিখে on।"],
        ["He was born ___ 1999.", ["in", "on", "at", "for"], "বছরে in।"],
        ["He goes to bed ___ ten o’clock.", ["at", "in", "on", "since"], "ঘড়ির সময়ে at।"],
        ["He lives ___ Bangladesh.", ["in", "at", "on", "by"], "দেশ/বড় এলাকায় in।"],
        ["The cat sat ___ the table.", ["under", "among", "between", "since"], "স্থান বোঝাতে under (on-ও হতে পারে); অন্য বিকল্পগুলো এখানে অচল।"],
        ["There is no difference ___ the two brothers.", ["between", "among", "into", "across"], "দুজনের মধ্যে between।"],
        ["The teacher distributed sweets ___ the students.", ["among", "between", "on", "at"], "অনেকের মধ্যে among।"],
        ["We cannot live ___ water.", ["without", "within", "into", "over"], "without = ছাড়া।"],
        ["The dog jumped ___ the wall.", ["over", "in", "at", "of"], "দেয়ালের ওপর দিয়ে — over।"],
        ["Words that join words, phrases or clauses are called —", ["conjunctions", "interjections", "prepositions", "adjectives"], "Linking words।"],
        ["‘The former is tall ___ the latter is short.’", ["but", "and", "so", "because"], "বৈপরীত্য — but।"],
        ["‘Her knee was hurting, ___ she stopped walking.’", ["so", "but", "or", "yet"], "ফলাফল — so।"],
        ["‘She could not walk ___ her knee was hurting.’", ["because", "and", "but", "or"], "কারণ — because।"],
        ["An interjection expresses —", ["a strong feeling", "a time", "a place", "a number"], "আনন্দ, দুঃখ, বিস্ময়, বিরক্তি।"],
        ["‘___! We have won the match.’", ["Hurrah", "Alas", "Ugh", "Oh no"], "আনন্দ — Hurrah।"],
        ["‘___! He died at an early age.’", ["Alas", "Hurrah", "Wow", "Bravo"], "দুঃখ — Alas।"],
        ["‘___! I have a bad toothache.’", ["Ugh", "Hurrah", "Wow", "Bravo"], "কষ্ট বা বিরক্তি — Ugh।"],
        ["Which sentence has an adverb of time, an adverb of place and a preposition?", ["I will go there tomorrow by bus.", "She is a good girl.", "Wow! What a nice gift!", "Rina and Mina are friends."], "tomorrow (time), there (place), by (preposition)।"]
      ],
      [
        ["What is an adverb? Name three types with examples.", "An adverb tells us about the time, place or manner of an action. Adverb of time: yesterday (I called him yesterday). Adverb of place: upstairs (He went upstairs). Adverb of manner: fast (The train runs fast).", 2],
        ["What are adverbs of frequency? Where do they usually sit in a sentence?", "Adverbs of frequency tell us how often something happens — often, always, never, hardly. They usually sit between the subject and the main verb: It often rains here. He always speaks the truth.", 2],
        ["Show with examples that an adverb can modify an adjective and another adverb.", "Adjective: The girl is fairly clever. (fairly → clever) Adverb: She has done very badly. (very → badly)", 2],
        ["How do adverbs work as linkers? Give an example.", "Some adverbs join sentences and show sequence — firstly, secondly, thirdly, finally. Example: Mr. Rahman is happy. Firstly, he has got a job. Secondly, he has recovered from illness. Finally, he has become a father.", 2],
        ["What is a preposition? Write two examples showing time and place.", "A preposition is a word used before a noun (or its equivalent) to relate it to another word in the sentence. Time: He was born on 9 February. Place: He lives at a small village in Bangladesh.", 2],
        ["Use ‘at, on, in’ correctly with time.", "at — clock time: The class starts at 9 am. on — day/date: We have a holiday on Friday. in — month/year: My birthday is in April.", 2],
        ["What is the difference between ‘between’ and ‘among’?", "‘Between’ is used for two persons or things: Divide the mango between Rina and Mina. ‘Among’ is used for more than two: Divide the mangoes among the students.", 2],
        ["What is a conjunction? Join with a conjunction: ‘He was ill. He came to school.’", "A conjunction joins words, phrases or clauses. Joined: He was ill, but he came to school. (অথবা: Though he was ill, he came to school.)", 2],
        ["What is an interjection? Write two sentences.", "An interjection expresses a strong feeling of joy, sorrow, surprise or disgust. Examples: Hurrah! We have won the match. Alas! The old man is no more.", 2],
        ["Fill in the gaps: Mr. Azad ___ (frequency) goes to Dhaka ___ (preposition) bus ___ (conjunction) stays there for a week.", "Mr. Azad often goes to Dhaka by bus and stays there for a week. (often — frequency adverb, by — preposition, and — conjunction)", 2]
      ],
      ""
    ],
    [4, "Unit 2: The Tenses",
      "Tense ও তার চার aspect-এর ধারণা দিতে পারবে; present simple, present continuous, present perfect, present perfect continuous, past simple, past continuous ও future simple tense-এর গঠন, ব্যবহার, negative ও interrogative রূপ লিখতে পারবে এবং since/for সঠিকভাবে বসাতে পারবে।",
      [
        "Tense বলতে verb যে কাজ বা অবস্থা বোঝায় তার সময় বোঝায়। প্রধান tense তিনটি — Present, Past, Future। প্রতিটির চারটি aspect: Simple, Continuous, Perfect, Perfect Continuous।",
        "Present Simple — বর্তমানের অবস্থা, অভ্যাস, নিয়মিত কাজ ও চিরসত্য: I am a student. We go to school together. The earth moves round the sun। গঠন: subject + base form (he/she/it/singular হলে verb + s/es); state বোঝাতে am/is/are।",
        "Present Simple-এ negative ও প্রশ্ন: I, we, you, they ও plural-এর সঙ্গে do/do not; he, she, it ও singular-এর সঙ্গে does/does not — He does not like music. Does he come here regularly? does বসলে main verb-এর s/es চলে যায়। মালিকানা বোঝাতে have/has main verb হয়: He has a nice car. Does she have a pet cat?",
        "Present Continuous — এখন চলমান অসমাপ্ত কাজ: It is raining very hard. Some passengers are sleeping। গঠন: am/is/are + verb-ing। নিশ্চিত, পরিকল্পিত ভবিষ্যৎ বোঝাতেও বসে: I am going shopping this evening. Mukta is coming today।",
        "Present Perfect — কাজ শেষ হয়েছে কিন্তু তার ফল বা প্রভাব এখনো আছে: I have done my homework. How many paragraphs have you written? গঠন: have/has + past participle। Negative: not/never বসে auxiliary-এর পরে (He has never told a lie); প্রশ্নে auxiliary subject-এর আগে (Where has he gone?)।",
        "Present Perfect Continuous — অতীতে শুরু হয়ে এখনো চলছে: I have been watching TV for about an hour. It has been raining since 7 o’clock। গঠন: have been/has been + verb-ing।",
        "since আর for: for বোঝায় মোট সময়কাল (for two hours, for a week); since বোঝায় কখন শুরু (since morning, since 7 o’clock, since 2020)।",
        "Past Simple — অতীতের অবস্থা ও কাজ: I was a student then. We went to school regularly. We played together। গঠন: subject + past form; অবস্থা বোঝাতে was/were (He was sick; They were happy), মালিকানায় had (We had a nice garden)।",
        "Past Simple-এ প্রশ্ন: did + subject + base form (Where did you go?); negative: subject + did not + base form (Why didn’t you come?)। did বসলে main verb আর past form-এ থাকে না। was/were main verb হলে not বসে তার পরে (The food was not good), প্রশ্নে আগে (Were you absent?)। wasn’t = was not, didn’t = did not।",
        "Past Continuous — অতীতের কোনো নির্দিষ্ট সময়ে চলমান কাজ: It was raining lightly. I was sitting at a tea-stall। গঠন: was/were + verb-ing; negative — was/were-এর পরে not (I wasn’t doing anything); প্রশ্নে was/were subject-এর আগে (Were you studying?)। (Past perfect ও past perfect continuous সপ্তম শ্রেণিতে পড়ানো হবে।)",
        "Future Simple — ভবিষ্যতের সাধারণ কাজ: I shall lend you some. I will repay you tomorrow. That will be fine। গঠন: shall/will + base form। প্রশ্ন ও অনুরোধ: Shall I …? Will you please …?",
        "কোন tense চেনার সূত্র (time words): every day, often, always → present simple; now, at this moment → present continuous; already, just, ever, never, yet → present perfect; for/since + এখনো চলছে → present perfect continuous; yesterday, last week, ago → past simple; then, at that time (চলমান) → past continuous; tomorrow, next week, soon → future simple।"
      ],
      "did/does-এর পরে verb-এর মূল রূপ বসে — ‘Did you went?’, ‘He does not likes’ ভুল। আর present perfect-এর সঙ্গে yesterday, last year-এর মতো নির্দিষ্ট অতীত সময় বসে না: ‘I have seen him yesterday’ ভুল — হবে ‘I saw him yesterday’।",
      [
        ["How many main tenses are there in English?", ["Three", "Two", "Four", "Twelve"], "Present, Past, Future।"],
        ["How many aspects does each tense have?", ["Four", "Three", "Two", "Six"], "Simple, Continuous, Perfect, Perfect Continuous।"],
        ["‘The earth moves round the sun.’ — This sentence shows —", ["a universal truth", "a past action", "a future plan", "an unfinished action"], "চিরসত্যে present simple।"],
        ["Fill in: He ___ very close to the school.", ["lives", "live", "living", "is live"], "he → verb + s।"],
        ["Fill in: ___ he come here regularly?", ["Does", "Do", "Is", "Has"], "he — does।"],
        ["Fill in: I ___ not need your help.", ["do", "does", "am", "did"], "I — do not।"],
        ["‘He has a nice car.’ — Here ‘has’ is used as —", ["a main verb", "an auxiliary verb", "a modal", "a preposition"], "মালিকানা বোঝাতে main verb।"],
        ["Fill in: Look! The baby ___.", ["is crying", "cries", "has cried", "cried"], "এখন চলমান — present continuous।"],
        ["‘I am going shopping this evening.’ — The present continuous here shows —", ["a definite future plan", "a past habit", "a universal truth", "a finished action"], "পরিকল্পিত ভবিষ্যৎ।"],
        ["The structure of the present continuous tense is —", ["am/is/are + verb-ing", "have/has + past participle", "was/were + verb-ing", "shall/will + verb"], "যেমন She is reading।"],
        ["‘I have done my homework.’ — The tense is —", ["present perfect", "past simple", "present continuous", "future simple"], "have + past participle।"],
        ["Fill in: She ___ her clothes. (wash — present perfect)", ["has washed", "have washed", "is washing", "washed"], "she → has + past participle।"],
        ["Which sentence is correct?", ["He has never told a lie.", "He has told never a lie.", "He never has told a lie lie.", "Never he has told a lie."], "never বসে auxiliary-এর পরে।"],
        ["Fill in: Where ___ he gone?", ["has", "have", "is", "did"], "Present perfect প্রশ্নে has subject-এর আগে।"],
        ["‘It has been raining since 7 o’clock.’ — The tense is —", ["present perfect continuous", "present perfect", "past continuous", "present continuous"], "has been + verb-ing।"],
        ["Fill in: I have been waiting here ___ two hours.", ["for", "since", "from", "at"], "মোট সময়কাল — for।"],
        ["Fill in: She has been reading ___ morning.", ["since", "for", "from", "by"], "শুরুর সময় — since।"],
        ["The structure of the present perfect continuous tense is —", ["have been/has been + verb-ing", "had been + verb-ing", "was/were + verb-ing", "have/has + verb-ing"], "যেমন They have been playing।"],
        ["‘We went to the city park.’ — ‘went’ is in the —", ["past simple tense", "present perfect tense", "future tense", "past continuous tense"], "অতীতের কাজ।"],
        ["Fill in: Where ___ you go for the picnic?", ["did", "do", "were", "have"], "Past simple প্রশ্নে did।"],
        ["Which is correct?", ["Why didn’t you come to school?", "Why didn’t you came to school?", "Why you didn’t come to school?", "Why did you not came to school?"], "did-এর পরে base form ‘come’।"],
        ["Fill in: ___ you absent from the class yesterday?", ["Were", "Did", "Was", "Have"], "you-এর সঙ্গে were, অবস্থা বোঝাতে।"],
        ["‘We had a nice garden.’ — ‘had’ means —", ["possession", "a helping verb of past perfect", "a future plan", "an order"], "মালিকানা বোঝাতে main verb।"],
        ["Fill in: It ___ all day yesterday. (rain)", ["rained", "rains", "has rained", "is raining"], "yesterday — past simple।"],
        ["‘I was sitting at a tea-stall at 5 pm.’ — The tense is —", ["past continuous", "past simple", "present continuous", "present perfect"], "অতীতে নির্দিষ্ট সময়ে চলমান।"],
        ["Fill in: What ___ they doing at that time?", ["were", "was", "did", "are"], "they → were + doing।"],
        ["Fill in: I ___ repay you the loan tomorrow.", ["will", "did", "have", "was"], "tomorrow — future simple।"],
        ["In the future simple tense, ‘shall/will’ is followed by —", ["the base form of the verb", "verb-ing", "the past participle", "the past form"], "I will go।"],
        ["Which time word usually goes with the present perfect tense?", ["already", "yesterday", "last year", "two days ago"], "নির্দিষ্ট অতীত সময় present perfect-এ বসে না।"],
        ["Mita started reading at 8 am and she is still reading. Which sentence describes it best?", ["She has been reading since 8 am.", "She read since 8 am.", "She was reading since 8 am.", "She will read since 8 am."], "অতীতে শুরু, এখনো চলছে — present perfect continuous + since।"]
      ],
      [
        ["What is tense? Name the three main tenses and the four aspects.", "Tense refers to the time of an action or state shown by a verb. The three main tenses are present, past and future. Each has four aspects: simple, continuous, perfect and perfect continuous.", 2],
        ["Write three uses of the present simple tense with examples.", "1. Present state: I am a student. 2. Habitual/regular action: We go to school together. 3. Universal truth: The earth moves round the sun.", 2],
        ["When do we use ‘do’ and ‘does’ in the present simple tense?", "‘Do’ is used with I, we, you, they and plural subjects; ‘does’ is used with he, she, it and singular subjects to make questions and negatives. Example: Do you read novels? He does not like music. With ‘does’ the main verb loses its s/es.", 2],
        ["Write two uses of the present continuous tense.", "1. An action going on now: It is raining very hard. 2. A definite future plan: I am going shopping this evening.", 2],
        ["What is the present perfect tense? Write its structure with an example.", "It shows an action that is completed but its effect is still present. Structure: have/has + past participle. Example: I have done my homework. / He has finished his lunch.", 2],
        ["Explain the use of ‘since’ and ‘for’ with examples.", "‘For’ shows the total duration of an action: I have been watching TV for an hour. ‘Since’ shows the starting time: It has been raining since 7 o’clock.", 2],
        ["Make negative and interrogative: ‘They went to the city park.’", "Negative: They did not go to the city park. Interrogative: Did they go to the city park? (did বসায় went → go।)", 2],
        ["Write the structure and one example of the past continuous tense.", "Structure: was/were + verb-ing. It shows an action going on at a certain time in the past. Example: The people were walking hurriedly for shelter.", 2],
        ["Change the tense as directed: (a) She writes a letter. (present perfect) (b) They play football. (past continuous)", "(a) She has written a letter. (b) They were playing football.", 2],
        ["Correct the errors: (a) I have seen him yesterday. (b) He is living here since 2020.", "(a) I saw him yesterday. — yesterday-র সাথে past simple। (b) He has been living here since 2020. — শুরু অতীতে, এখনো চলছে, তাই present perfect continuous।", 2]
      ],
      ""
    ]
  ];
  const EXTRA = {
    1: {
      hook: "এক বাক্সে শব্দেরা সারি বেঁধে দাঁড়িয়ে — কেউ নাম (noun), কেউ নামের বদলি (pronoun), কেউ নামকে সাজায় (adjective)। এদের ঠিকঠাক চিনলেই ইংরেজি বাক্য গড়া সহজ।",
      important: [0, 2, 4, 5, 8, 11],
      tables: [
        { title: "Plural তৈরির নিয়ম", headings: ["শেষ অক্ষর", "নিয়ম", "উদাহরণ"],
          rows: [["সাধারণ", "+ s", "cat → cats, cow → cows"], ["s, x, ch", "+ es", "bus → buses, box → boxes, watch → watches"], ["consonant + y", "y → ies", "baby → babies, story → stories"], ["Irregular", "মুখস্থ", "man → men, child → children, tooth → teeth, mouse → mice, goose → geese"]] },
        { title: "Pronoun-এর তিন রূপ", headings: ["Subject", "Object", "Possessive"],
          rows: [["I", "me", "my"], ["we", "us", "our"], ["you", "you", "your"], ["he", "him", "his"], ["she", "her", "her / hers"], ["they", "them", "their / theirs"]] },
        { title: "Degrees of adjective", headings: ["Positive", "Comparative", "Superlative"],
          rows: [["rich", "richer (than)", "the richest"], ["happy", "happier (than)", "the happiest"], ["beautiful", "more beautiful (than)", "the most beautiful"]] }
      ],
      tips: [
        "How many → গোনা যায় (countable); How much → গোনা যায় না (uncountable)।",
        "Pronoun-এর জায়গা: verb-এর আগে subject (He), পরে object (him), noun-এর আগে possessive (his)।",
        "দুজন = than + comparative; অনেকের মধ্যে একজন = the + superlative।"
      ]
    },
    2: {
      hook: "Verb হলো বাক্যের ইঞ্জিন। কখনো সে একাই চলে (I play), কখনো সঙ্গে নেয় সাহায্যকারী (I am playing), আবার কখনো modal এসে জানায় পারা, পাওয়া, উচিত — কোন অর্থে চলবে।",
      important: [0, 2, 5, 7, 8, 9],
      tables: [
        { title: "Irregular verbs (base — past — past participle)", headings: ["Base", "Past", "Past participle"],
          rows: [["go", "went", "gone"], ["write", "wrote", "written"], ["buy", "bought", "bought"], ["begin", "began", "begun"], ["eat", "ate", "eaten"], ["give", "gave", "given"], ["fall", "fell", "fallen"], ["choose", "chose", "chosen"]] },
        { title: "Auxiliary কোথায় বসে", headings: ["Auxiliary", "Tense", "উদাহরণ"],
          rows: [["do / does", "Present simple (প্রশ্ন, না)", "Does she sleep by day?"], ["did", "Past simple (প্রশ্ন, না)", "He did not attend the class."], ["am / is / are", "Present continuous", "They are working hard."], ["was / were", "Past continuous", "He was sleeping then."], ["have / has", "Present perfect", "He has finished his lunch."]] },
        { title: "Modals ও তাদের অর্থ", headings: ["Modal", "অর্থ", "উদাহরণ"],
          rows: [["can", "সামর্থ্য, অনুমতি", "I can speak two languages."], ["could", "অতীত সামর্থ্য, ভদ্র অনুরোধ", "Could you lend me your pen?"], ["may / might", "সম্ভাবনা, অনুমতি", "It may rain tonight."], ["shall / will", "ভবিষ্যৎ, প্রস্তাব, অনুরোধ", "Shall I close the window?"], ["should", "উপদেশ, কর্তব্য", "We should obey our parents."], ["must", "প্রয়োজন, বাধ্যবাধকতা", "I must do the work."], ["ought to", "নৈতিক কর্তব্য", "We ought to help the poor."]] }
      ],
      tips: [
        "Modal-এর পরের verb সবসময় ‘নেংটা’ — to নেই, s নেই, ing নেই (ought to ব্যতিক্রম)।",
        "do/does/did এলে main verb ফিরে যায় base form-এ — does like, did go।",
        "Irregular verb রোজ পাঁচটি করে কার্ডে লিখে মুখস্থ করো — base, past, past participle একসঙ্গে উচ্চারণ করো।"
      ]
    },
    3: {
      hook: "কখন? কোথায়? কীভাবে? কত ঘনঘন? — এই প্রশ্নগুলোর উত্তর দেয় adverb। আর শব্দে শব্দে সেতু বাঁধে preposition ও conjunction, মনের ঝড় ফোটায় interjection!",
      important: [1, 3, 7, 8, 9, 11],
      tables: [
        { title: "Adverb চেনার প্রশ্ন", headings: ["প্রশ্ন", "Adverb-এর ধরন", "উদাহরণ"],
          rows: [["When?", "Time", "yesterday, tomorrow, soon"], ["Where?", "Place", "home, upstairs, there"], ["How?", "Manner", "fast, slowly, loudly"], ["How often?", "Frequency (subject ও verb-এর মাঝে)", "often, always, never, hardly"]] },
        { title: "at / on / in", headings: ["Preposition", "সময়", "স্থান"],
          rows: [["at", "ঘড়ির সময়: at 3 o’clock", "ছোট জায়গা: at a small village"], ["on", "দিন-তারিখ: on 9 February", "ওপরে: on the table"], ["in", "মাস-বছর: in April, in 1999", "বড় এলাকা/ভেতরে: in Bangladesh, in the room"]] },
        { title: "Conjunction ও Interjection", headings: ["শব্দ", "কাজ/অনুভূতি", "উদাহরণ"],
          rows: [["and", "যোগ", "Nazma and Diba are friends."], ["but / yet", "বৈপরীত্য", "He is tall but she is short."], ["so", "ফলাফল", "It rained, so we stayed home."], ["because", "কারণ", "She stopped because her knee hurt."], ["Hurrah!", "আনন্দ", "Hurrah! We have won."], ["Alas!", "দুঃখ", "Alas! He died young."], ["Wow!", "বিস্ময়", "Wow! What a gift!"], ["Ugh!", "বিরক্তি/কষ্ট", "Ugh! My teeth ache."]] }
      ],
      tips: [
        "সময়ের at-on-in: ছোট থেকে বড় — at (ঘণ্টা) → on (দিন) → in (মাস/বছর)।",
        "Between = দুই (b for ‘bi’ = দুই), among = অনেক।",
        "Interjection-এর পরে সবসময় ‘!’ বসাও।"
      ]
    },
    4: {
      hook: "একই বৃষ্টি — It rains, It is raining, It has been raining, It rained, It will rain! শুধু verb-এর রূপ বদলে সময়ের পুরো গল্প বলা যায়। চলো tense-এর ঘড়িটা ঘুরিয়ে দেখি।",
      important: [1, 2, 4, 6, 8, 11],
      tables: [
        { title: "Tense-এর গঠন এক নজরে", headings: ["Tense", "গঠন", "উদাহরণ"],
          rows: [["Present simple", "base / base + s(es)", "He lives near the school."], ["Present continuous", "am/is/are + verb-ing", "It is raining now."], ["Present perfect", "have/has + past participle", "I have done my homework."], ["Present perfect continuous", "have/has been + verb-ing", "It has been raining for two hours."], ["Past simple", "past form", "We went to the park."], ["Past continuous", "was/were + verb-ing", "I was sitting at a tea-stall."], ["Future simple", "shall/will + base", "I will repay you tomorrow."]] },
        { title: "Negative ও প্রশ্ন", headings: ["Tense", "Negative", "প্রশ্ন"],
          rows: [["Present simple", "He does not like music.", "Does he like music?"], ["Present perfect", "He has not come.", "Has he come?"], ["Past simple", "They did not go.", "Did they go?"], ["Past continuous", "I wasn’t doing anything.", "Were you studying?"], ["Future simple", "I will not go.", "Will you go?"]] },
        { title: "Time words দেখে tense চেনো", headings: ["Time words", "Tense"],
          rows: [["every day, often, always", "Present simple"], ["now, at this moment, Look!", "Present continuous"], ["already, just, ever, never, yet", "Present perfect"], ["for/since (এখনো চলছে)", "Present perfect continuous"], ["yesterday, last week, ago", "Past simple"], ["then, at that time (চলমান)", "Past continuous"], ["tomorrow, next week, soon", "Future simple"]] }
      ],
      tips: [
        "for = কত সময় ধরে (for two hours); since = কখন থেকে (since 7 o’clock)।",
        "‘yesterday’ দেখলে present perfect ভুলে যাও — past simple লাগবে।",
        "did/does/do এলে verb-এর ‘s’, ‘ed’ সব খুলে base form বসাও।"
      ]
    }
  };
  STUDY_ADD("c6", "ষষ্ঠ", "english2", BOOK, CHAPTERS);
  if (typeof STUDY_CHAPTERS !== "undefined") {
    for (const note of STUDY_CHAPTERS) {
      const extra = note.classId === "c6" && note.subjectId === "english2" ? EXTRA[note.number] : null;
      if (extra) Object.assign(note, extra);
    }
  }
})();

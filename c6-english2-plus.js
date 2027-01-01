// ৬ষ্ঠ শ্রেণি · English Grammar and Composition: প্রতি অধ্যায়ে বাড়তি ১০টি MCQ ও ৫টি সংক্ষিপ্ত প্রশ্ন।
// প্রশ্নপাঠের নিজস্ব লেখা; বইয়ের অনুশীলনী নকল করা হয়নি। MCQ-তে প্রথম বিকল্পটি সঠিক; অবস্থান এলোমেলো করা হয়।
(function () {
  if (typeof STUDY_CHAPTERS === "undefined") return;
  const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 17);
  const fixedLast = /i, ii and iii|i, ii ও iii|All of these|None of these/;
  const up = (id, d) => {
    const c = STUDY_CHAPTERS.find((x) => x.id === id);
    if (!c) return;
    for (const [q, opts, explain] of d.mcq || []) {
      const shift = opts.some((o) => fixedLast.test(o)) ? 0 : hash(q) % opts.length;
      c.mcq.push({ q, options: opts.map((_, i) => opts[(i + shift) % opts.length]), answer: (opts.length - shift) % opts.length, explain: explain || "" });
    }
    for (const [q, solution, marks] of d.short || []) c.short.push({ q, marks: marks || 2, solution });
  };

  up("c6-english2-1", {
    mcq: [
      ["What is the plural of ‘leaf’?", ["leaves", "leafs", "leafes", "leavs"], "শেষে f থাকলে অনেক শব্দে f বাদ দিয়ে ves হয়: leaf → leaves, knife → knives।"],
      ["Which word is an uncountable noun?", ["rice", "apple", "chair", "bottle"], "Rice গোনা যায় না; a plate of rice বলতে হয়।"],
      ["Choose the correct measure word: a ___ of bread.", ["loaf", "tube", "bar", "sheet"], "রুটির জন্য a loaf of bread।"],
      ["‘The teacher praised ___ for their good work.’ Choose the right pronoun.", ["them", "they", "their", "theirs"], "Verb ‘praised’-এর পরে object form ‘them’ বসে।"],
      ["Which sentence has the adjective after the be verb?", ["The sky is blue.", "I saw a blue sky.", "A blue bird sang.", "We painted a blue door."], "‘is’ (be verb)-এর পরে blue বসেছে।"],
      ["The superlative of ‘good’ is —", ["best", "goodest", "better", "most good"], "Good-better-best অনিয়মিত রূপ।"],
      ["Which is a correct comparative sentence?", ["Rana is taller than Sumon.", "Rana is more tall than Sumon.", "Rana is tallest than Sumon.", "Rana is more taller than Sumon."], "ছোট শব্দে -er + than।"],
      ["‘Honesty is the best policy.’ Here ‘honesty’ is a —", ["noun", "adjective", "verb", "adverb"], "Honesty একটি গুণের নাম, তাই noun।"],
      ["Which plural is correct?", ["children", "childs", "childrens", "childes"], "Child → children অনিয়মিত plural।"],
      ["How ___ sugar do you need?", ["much", "many", "few", "a few"], "Sugar uncountable, তাই How much।"]
    ],
    short: [
      ["Make plurals: knife, potato, foot, woman, sheep.", "knife → knives, potato → potatoes, foot → feet, woman → women, sheep → sheep (একই থাকে)।"],
      ["Use ‘how many’ and ‘how much’ in two questions.", "How many books do you have? How much water do you drink every day? Countable noun-এ many, uncountable-এ much।"],
      ["Write the comparative and superlative of: big, happy, beautiful.", "big – bigger – biggest; happy – happier – happiest; beautiful – more beautiful – most beautiful।"],
      ["Replace the repeated nouns with pronouns: ‘Rina has a cat. Rina loves the cat very much.’", "Rina has a cat. She loves it very much। (Rina → She, the cat → it)"],
      ["Identify the nouns and adjectives: ‘The clever fox saw some ripe grapes.’", "Nouns: fox, grapes। Adjectives: clever, ripe (some-ও পরিমাণবাচক adjective)।"]
    ]
  });

  up("c6-english2-2", {
    mcq: [
      ["Which is an action verb?", ["run", "is", "are", "was"], "Run কাজ বোঝায়; is/are/was হলো to be verb।"],
      ["The past form of ‘go’ is —", ["went", "goed", "gone", "going"], "Go-went-gone।"],
      ["Which verb is regular?", ["play", "eat", "write", "sing"], "Play-played-played; ed যোগ হয় বলে regular।"],
      ["‘She ___ not like fish.’", ["does", "do", "is", "did not"], "Third person singular-এ present simple-এ does।"],
      ["You ___ obey your parents. (duty)", ["should", "may", "can", "might"], "কর্তব্য বা উপদেশ বোঝাতে should।"],
      ["___ I come in, sir? (permission)", ["May", "Must", "Should", "Would"], "ভদ্রভাবে অনুমতি চাইতে May।"],
      ["After a modal, the main verb is in —", ["base form", "past form", "-ing form", "-s form"], "Modal-এর পরে verb-এর মূল রূপ: can swim, must go।"],
      ["Which sentence is correct?", ["He must finish the work.", "He musts finish the work.", "He must finishes the work.", "He must to finish the work."], "Modal-এ s যোগ হয় না, পরে to-ও বসে না।"],
      ["The past participle of ‘see’ is —", ["seen", "saw", "seed", "seeing"], "See-saw-seen।"],
      ["‘It ___ rain today. Look at the clouds.’ (possibility)", ["may", "must not", "ought", "need"], "সম্ভাবনা বোঝাতে may।"]
    ],
    short: [
      ["Write the three forms of: take, come, drink, write, bring.", "take-took-taken, come-came-come, drink-drank-drunk, write-wrote-written, bring-brought-brought।"],
      ["Make negative and interrogative: ‘They play cricket every day.’", "Negative: They do not play cricket every day. Interrogative: Do they play cricket every day?"],
      ["Use ‘could’ and ‘would’ in two polite requests.", "Could you help me with this bag? Would you please close the door? দুটিই ভদ্র অনুরোধ প্রকাশ করে।"],
      ["What is the difference between ‘must’ and ‘may’? Give examples.", "Must বাধ্যবাধকতা বোঝায় (You must wear a uniform.)। May অনুমতি বা সম্ভাবনা বোঝায় (You may go now. / It may rain.)।"],
      ["Identify the auxiliary and main verbs: ‘She is reading a book. They have finished their work.’", "Auxiliary: is, have। Main verbs: reading, finished।"]
    ]
  });

  up("c6-english2-3", {
    mcq: [
      ["‘He speaks slowly.’ Here ‘slowly’ is an adverb of —", ["manner", "time", "place", "frequency"], "কীভাবে বলে — manner।"],
      ["Choose the adverb of frequency:", ["always", "quickly", "here", "today"], "Always কতবার ঘটে তা বোঝায়।"],
      ["‘The book is ___ the table.’", ["on", "at", "since", "for"], "কোনো কিছুর ওপরে থাকলে on।"],
      ["I was born ___ 2014.", ["in", "on", "at", "by"], "সাল বা মাসের আগে in।"],
      ["The class starts ___ 9 o’clock.", ["at", "in", "on", "since"], "নির্দিষ্ট সময়ের আগে at।"],
      ["Choose the conjunction: ‘He is poor ___ honest.’", ["but", "and", "or", "so"], "বিপরীত ভাব জুড়তে but।"],
      ["‘Hurrah! We have won the match.’ ‘Hurrah’ is a/an —", ["interjection", "adverb", "conjunction", "preposition"], "আনন্দ প্রকাশক শব্দ interjection।"],
      ["‘She is very intelligent.’ ‘Very’ modifies —", ["an adjective", "a verb", "a noun", "a pronoun"], "Very এখানে adjective ‘intelligent’-কে modify করছে।"],
      ["Divide the mangoes ___ the three boys.", ["among", "between", "at", "on"], "দুইয়ের বেশি হলে among।"],
      ["Work hard, ___ you will fail.", ["or", "and", "but", "because"], "‘নইলে’ অর্থে or।"]
    ],
    short: [
      ["Put the adverb in the right place: (a) He is late. (never) (b) They go to school on foot. (usually)", "(a) He is never late. (be verb-এর পরে) (b) They usually go to school on foot. (main verb-এর আগে)"],
      ["Fill in with suitable prepositions: The cat is ___ the bed. We go to school ___ Sunday. He lives ___ Dhaka.", "under/on, on, in — The cat is under the bed. We go to school on Sunday. He lives in Dhaka."],
      ["Join with ‘because’: ‘He could not come. He was ill.’", "He could not come because he was ill."],
      ["Write two sentences using ‘so’ and ‘but’.", "It was raining, so we stayed at home. He is rich, but he is not happy."],
      ["Identify the parts of speech of the words in this sentence: ‘Alas! He died in the accident yesterday.’", "Alas — interjection; in — preposition; yesterday — adverb (time); died — verb; He — pronoun।"]
    ]
  });

  up("c6-english2-4", {
    mcq: [
      ["‘The sun rises in the east.’ Which tense is it?", ["Present simple", "Present continuous", "Past simple", "Present perfect"], "চিরন্তন সত্য বোঝাতে present simple।"],
      ["Look! The baby ___.", ["is sleeping", "sleeps", "slept", "has slept"], "Look! দিয়ে এখন ঘটছে বোঝায় — present continuous।"],
      ["I ___ my homework already.", ["have done", "did", "do", "am doing"], "Already সাধারণত present perfect-এর সাথে বসে।"],
      ["We ___ to Cox’s Bazar last year.", ["went", "go", "have gone", "are going"], "Last year অতীত নির্দিষ্ট সময় — past simple।"],
      ["He has lived here ___ five years.", ["for", "since", "from", "at"], "সময়ের পরিমাণ বোঝাতে for।"],
      ["She has been ill ___ Monday.", ["since", "for", "from", "by"], "নির্দিষ্ট শুরুর সময় বোঝাতে since।"],
      ["When I reached the station, the train ___.", ["had left", "has left", "leaves", "is leaving"], "অতীতের দুটি কাজের আগেরটি past perfect।"],
      ["They ___ football when it started to rain.", ["were playing", "are playing", "play", "have played"], "অতীতে চলমান কাজ — past continuous।"],
      ["I ___ you tomorrow.", ["will call", "called", "have called", "was calling"], "Tomorrow ভবিষ্যৎ — future simple।"],
      ["Which sentence is in the present perfect tense?", ["She has written a letter.", "She wrote a letter.", "She is writing a letter.", "She writes a letter."], "has + past participle = present perfect।"]
    ],
    short: [
      ["Write the structure of the past perfect tense with an example.", "Subject + had + past participle। The patient had died before the doctor came."],
      ["Write two uses of the future simple tense.", "ভবিষ্যতের কাজ: I will visit my grandparents next week। প্রতিশ্রুতি বা সিদ্ধান্ত: I will help you."],
      ["Change the tense as directed: ‘He reads a book.’ (past continuous, future simple)", "Past continuous: He was reading a book. Future simple: He will read a book."],
      ["Fill in with the right form of verbs: Mina (go) to school every day. Yesterday she (not go) because she (be) ill.", "goes, did not go, was।"],
      ["Why is ‘I have seen him yesterday’ wrong? Correct it.", "Yesterday নির্দিষ্ট অতীত সময় বোঝায়, তাই present perfect নয়, past simple হবে: I saw him yesterday."]
    ]
  });

  up("c6-english2-5", {
    mcq: [
      ["She is ___ MBBS doctor.", ["an", "a", "the", "no article"], "MBBS উচ্চারণ শুরু হয় ‘এম’ স্বরধ্বনি দিয়ে, তাই an।"],
      ["He is ___ European.", ["a", "an", "the", "no article"], "European-এর উচ্চারণ ‘ইউ’ (y-ধ্বনি) দিয়ে শুরু, তাই a।"],
      ["___ Padma is a big river.", ["The", "A", "An", "no article"], "নদীর নামের আগে the।"],
      ["He is ___ best student in the class.", ["the", "a", "an", "no article"], "Superlative-এর আগে the।"],
      ["I go to school ___ bus.", ["by", "by the", "by a", "in a"], "যানবাহনের মাধ্যম বোঝাতে ‘by bus’, article বসে না।"],
      ["Which needs no article?", ["She likes ___ music.", "___ sun is bright.", "He is ___ honest man.", "I saw ___ elephant."], "সাধারণ অর্থে uncountable noun music-এর আগে article লাগে না।"],
      ["Choose the correct one:", ["an umbrella", "a umbrella", "the a umbrella", "an a umbrella"], "Umbrella স্বরধ্বনি দিয়ে শুরু — an।"],
      ["I bought a pen. ___ pen is red.", ["The", "A", "An", "no article"], "আগে উল্লিখিত নির্দিষ্ট জিনিসের আগে the।"],
      ["___ rich should help the poor.", ["The", "A", "An", "no article"], "The + adjective = একটি শ্রেণি (the rich = ধনীরা)।"],
      ["Which word takes ‘a’?", ["one-taka note", "hour", "honest man", "egg"], "One উচ্চারণ ‘ওয়ান’ (w-ধ্বনি), তাই a one-taka note।"]
    ],
    short: [
      ["Fill in with articles: ___ earth is round. He is ___ engineer. I saw ___ one-eyed man.", "The, an, a — The earth is round. He is an engineer. I saw a one-eyed man."],
      ["Write two sentences where ‘the’ is used before unique things.", "The sun gives us light. The moon shines at night. এগুলো একটিই আছে বলে the বসে।"],
      ["Why do we say ‘a useful book’ but ‘an umbrella’?", "Article নির্ভর করে উচ্চারণের ওপর। Useful উচ্চারণ ‘ইউ’ (y-ধ্বনি) — ব্যঞ্জনধ্বনি, তাই a। Umbrella ‘আ’ স্বরধ্বনি দিয়ে শুরু, তাই an।"],
      ["Fill in with articles where necessary: He goes to ___ school by ___ bus. ___ school is near ___ river.", "— , — , The, the। He goes to school by bus. The school is near the river."],
      ["Correct the errors: (a) She is an university student. (b) The Dhaka is a big city.", "(a) She is a university student. (b) Dhaka is a big city. (শহরের নামের আগে the বসে না)"]
    ]
  });

  up("c6-english2-6", {
    mcq: [
      ["This pen is ___. (I)", ["mine", "my", "me", "I"], "Noun ছাড়া একা বসলে possessive pronoun mine।"],
      ["The girls’ hostel means a hostel —", ["for girls", "for a girl", "of one girl", "of the girl’s"], "Plural s-এর পরে শুধু apostrophe — the girls’ = মেয়েদের।"],
      ["Choose the correct one:", ["the children’s toys", "the childrens’ toys", "the children toys’", "the childrens toys"], "s ছাড়া plural হলে ’s যোগ হয়।"],
      ["The dog wagged ___ tail.", ["its", "it’s", "it", "their"], "Its = এর (possessive); it’s = it is।"],
      ["Which is a possessive pronoun?", ["ours", "our", "us", "we"], "Ours একা বসে — possessive pronoun।"],
      ["___ car is this? (question)", ["Whose", "Who", "Whom", "Who’s"], "মালিকানা জানতে whose।"],
      ["the leg of the table — better form:", ["the leg of the table", "the table’s leg’s", "the tables leg", "table’s the leg"], "জড় বস্তুর ক্ষেত্রে সাধারণত of ব্যবহার করা হয়।"],
      ["‘That book is hers.’ Here ‘hers’ is a —", ["possessive pronoun", "possessive adjective", "object pronoun", "subject pronoun"], "Noun ছাড়া একা বসেছে।"],
      ["Rahim and Karim’s shop means —", ["one shop owned by both", "two separate shops", "Karim’s shop only", "Rahim’s shop only"], "শেষ নামে ’s দিলে যৌথ মালিকানা বোঝায়।"],
      ["Which is correct?", ["These bags are theirs.", "These bags are their’s.", "These bags are theirs’.", "These bags are their."], "Possessive pronoun-এ apostrophe বসে না।"]
    ],
    short: [
      ["Rewrite using possessive pronouns: (a) This is my pen. (b) That is their house.", "(a) This pen is mine. (b) That house is theirs."],
      ["Write the possessive form: (a) the toys of the children (b) the caps of the boys (c) the book of James", "(a) the children’s toys (b) the boys’ caps (c) James’s book / James’ book"],
      ["Use ‘whose’ in two questions.", "Whose bag is this? Whose pen did you borrow?"],
      ["Fill in the gaps: The bird built ___ nest. This is ___ (we) school. The red bag is ___ (she).", "its, our, hers।"],
      ["Write two sentences to show joint and separate possession.", "Joint: Rina and Mina’s mother is a teacher (দুজনের একই মা)। Separate: Rina’s and Mina’s bags are new (দুজনের আলাদা ব্যাগ)।"]
    ]
  });

  up("c6-english2-7", {
    mcq: [
      ["‘Swimming is good exercise.’ Here ‘swimming’ is a —", ["gerund", "present participle", "noun clause", "adjective"], "Subject হিসেবে noun-এর কাজ করছে — gerund।"],
      ["‘The crying baby needs milk.’ ‘Crying’ is a —", ["present participle", "gerund", "verb", "adverb"], "Baby-কে বর্ণনা করছে — adjective-এর কাজ, তাই participle।"],
      ["She is fond of ___.", ["singing", "sing", "to sing", "sang"], "Preposition-এর পরে -ing form।"],
      ["I finished ___ the book.", ["reading", "to read", "read", "reads"], "Finish-এর পরে gerund।"],
      ["Would you mind ___ the door?", ["closing", "close", "to close", "closed"], "Would you mind-এর পরে -ing।"],
      ["Which sentence has a gerund as object?", ["He likes painting.", "The painting boy is my brother.", "He is painting.", "Painted walls look nice."], "Likes-এর object ‘painting’।"],
      ["‘He is playing.’ Here ‘playing’ is part of —", ["present continuous verb", "gerund", "noun", "adjective"], "is + playing = present continuous।"],
      ["Stop ___ noise.", ["making", "make", "to make", "made"], "‘বন্ধ করো’ অর্থে stop + -ing।"],
      ["I look forward to ___ you.", ["meeting", "meet", "met", "be meet"], "এখানে to preposition, তাই পরে -ing।"],
      ["The -ing form of ‘run’ is —", ["running", "runing", "runeing", "runn"], "একটি vowel-এর পরে consonant থাকলে consonant দ্বিগুণ হয়: run → running।"]
    ],
    short: [
      ["Write the -ing forms: write, sit, die, swim, make.", "writing, sitting, dying, swimming, making।"],
      ["Use ‘reading’ as a gerund and as a participle.", "Gerund: Reading is my hobby. Participle: The boy reading a book is my brother."],
      ["Make requests with ‘Would you mind…?’ : (a) help me (b) lend your pen", "(a) Would you mind helping me? (b) Would you mind lending me your pen?"],
      ["Fill in the gaps: He is good at ___ (draw). I saw a ___ (dance) peacock.", "drawing, dancing।"],
      ["Write two sentences with ‘enjoy’ and ‘avoid’ followed by the -ing form.", "I enjoy playing football. You should avoid eating junk food."]
    ]
  });

  up("c6-english2-8", {
    mcq: [
      ["‘Please help me.’ What type of sentence is it?", ["Imperative", "Assertive", "Interrogative", "Exclamatory"], "অনুরোধ প্রকাশ করছে — imperative।"],
      ["Which is an interrogative sentence?", ["Where do you live?", "I live in Khulna.", "Go home.", "How nice it is!"], "প্রশ্ন করা হয়েছে।"],
      ["‘What a beautiful bird it is!’ is a/an ___ sentence.", ["exclamatory", "assertive", "imperative", "interrogative"], "বিস্ময় প্রকাশ করছে।"],
      ["The negative of ‘He always tells the truth’ is —", ["He never tells a lie.", "He does not tells the truth.", "He always not tells the truth.", "He is not tells the truth."], "Always-এর বিপরীত never; অর্থ ঠিক রেখে negative।"],
      ["Make a wh-question: ‘She lives in Sylhet.’", ["Where does she live?", "Where she lives?", "Where do she live?", "Where is she live?"], "Wh + does + subject + base verb।"],
      ["The negative imperative of ‘Open the window’ is —", ["Do not open the window.", "Not open the window.", "Open not the window.", "Don’t opens the window."], "Do not + base verb।"],
      ["‘Is he a doctor?’ The short answer ‘yes’ is —", ["Yes, he is.", "Yes, he does.", "Yes, he has.", "Yes, is he."], "প্রশ্নের auxiliary (is) দিয়েই উত্তর।"],
      ["An assertive sentence ends with —", ["a full stop", "a question mark", "an exclamation mark", "a comma"], "সাধারণ বিবৃতি শেষে full stop।"],
      ["‘How fast the horse runs!’ The assertive form is —", ["The horse runs very fast.", "The horse run very fast.", "Does the horse run fast?", "Run fast, horse."], "How-এর জায়গায় very বসিয়ে assertive।"],
      ["Which is a polite imperative?", ["Please sit down.", "Sit down.", "You sit.", "Sits down."], "Please যোগ করলে ভদ্র হয়।"]
    ],
    short: [
      ["Change into interrogative: (a) He can swim. (b) They went to Rangamati.", "(a) Can he swim? (b) Did they go to Rangamati?"],
      ["Change into negative: (a) She is happy. (b) I like tea.", "(a) She is not happy. (b) I do not like tea."],
      ["Change into assertive: (a) What a pity it is! (b) How sweet the mango is!", "(a) It is a great pity. (b) The mango is very sweet."],
      ["Make wh-questions: (a) He goes to school by bicycle. (How) (b) The book costs 200 taka. (How much)", "(a) How does he go to school? (b) How much does the book cost?"],
      ["Write one sentence of each type about your school: assertive, interrogative, exclamatory.", "Assertive: Our school has a big field. Interrogative: Does our school have a library? Exclamatory: What a beautiful school we have!"]
    ]
  });

  up("c6-english2-9", {
    mcq: [
      ["___ are twenty students in the class.", ["There", "It", "They", "This"], "কোনো কিছুর অস্তিত্ব বোঝাতে there।"],
      ["___ is raining outside.", ["It", "There", "This", "That"], "আবহাওয়া বোঝাতে it।"],
      ["___ is ten o’clock now.", ["It", "There", "They", "This is"], "সময় বোঝাতে it।"],
      ["There ___ a pen and two books on the table.", ["is", "are", "am", "be"], "প্রথম noun (a pen) singular হলে is।"],
      ["___ is easy to learn English.", ["It", "There", "That", "This"], "পরে to-infinitive থাকলে introductory it।"],
      ["How far is it from here to the market? ___ is two kilometres.", ["It", "There", "That", "They"], "দূরত্ব বোঝাতে it।"],
      ["___ was a king in a country.", ["There", "It", "He", "This"], "গল্পের শুরুতে অস্তিত্ব বোঝাতে there।"],
      ["Choose the correct question:", ["Is there a library in your school?", "There is a library in your school?", "Is it a library there?", "Are there a library?"], "There-যুক্ত বাক্যে প্রশ্ন: Is there…?"],
      ["___ is Friday today.", ["It", "There", "This", "That"], "দিন বোঝাতে it।"],
      ["There ___ much water in the pond.", ["is", "are", "were", "have"], "Water uncountable, তাই is।"]
    ],
    short: [
      ["Write three sentences about your classroom using ‘there is/are’.", "There is a blackboard in our classroom. There are forty benches. There are two fans."],
      ["Fill in with ‘it’ or ‘there’: ___ is cold today. ___ is a river near our village. ___ is five kilometres away.", "It, There, It।"],
      ["Make negative: (a) There is a cat under the table. (b) It is sunny today.", "(a) There is not a cat under the table. / There is no cat under the table. (b) It is not sunny today."],
      ["Rewrite using introductory ‘it’: ‘To swim in the river is dangerous.’", "It is dangerous to swim in the river."],
      ["Why do we say ‘There are many birds’ but ‘There is some milk’?", "Birds countable ও plural, তাই are। Milk uncountable, তাই singular verb is বসে।"]
    ]
  });

  up("c6-english2-10", {
    mcq: [
      ["Which sentence is correctly punctuated?", ["Where are you going?", "Where are you going.", "where are you going?", "Where are you going!"], "প্রশ্ন শেষে question mark, শুরুতে capital letter।"],
      ["Which word must always begin with a capital letter?", ["Monday", "river", "school", "book"], "দিনের নাম proper noun, তাই capital।"],
      ["‘I can’t go.’ The apostrophe here shows —", ["a missing letter", "possession", "plural", "a question"], "Can’t = cannot; o বাদ পড়েছে।"],
      ["Which needs an exclamation mark?", ["What a lovely garden", "Where is the garden", "The garden is big", "Close the gate"], "বিস্ময় প্রকাশক বাক্য।"],
      ["Choose the correct capitalisation:", ["I visited Rangpur in May.", "i visited rangpur in may.", "I visited rangpur in May.", "I Visited Rangpur In May."], "I, শহর ও মাসের নাম capital।"],
      ["In a list, words are separated by —", ["commas", "full stops", "question marks", "colons only"], "Apples, bananas and oranges।"],
      ["He said, ___ I am tired.___", ["“ ”", "( )", "[ ]", "! !"], "কারও হুবহু কথা quotation marks-এ।"],
      ["A colon is used —", ["before a list", "at the end of a question", "to show possession", "after every word"], "তালিকার আগে colon বসে।"],
      ["Which is correct?", ["Dhaka, the capital of Bangladesh, is crowded.", "Dhaka the capital of Bangladesh is crowded.", "Dhaka, the capital of Bangladesh is crowded.", "Dhaka the capital, of Bangladesh is crowded."], "অতিরিক্ত পরিচয় অংশের দুই পাশে comma।"],
      ["Which word is NOT capitalised in the middle of a sentence?", ["summer", "English", "Eid", "Padma"], "ঋতুর নাম সাধারণত capital হয় না।"]
    ],
    short: [
      ["Punctuate and capitalise: ‘oh what a beautiful sight it is’", "Oh, what a beautiful sight it is!"],
      ["Punctuate: ‘we bought rice oil salt and sugar from the shop’", "We bought rice, oil, salt and sugar from the shop."],
      ["Write the short forms using apostrophes: do not, I am, she is, they will.", "don’t, I’m, she’s, they’ll।"],
      ["Punctuate and capitalise: ‘the teacher asked have you done your homework’", "The teacher asked, “Have you done your homework?”"],
      ["Write four kinds of words that always start with a capital letter, with one example each.", "ব্যক্তির নাম (Rafi), স্থানের নাম (Bogura), দিন ও মাসের নাম (Sunday, June), ভাষা ও জাতির নাম (Bangla, Bangladeshi)। এ ছাড়া বাক্যের শুরু ও ‘I’।"]
    ]
  });

  up("c6-english2-11", {
    mcq: [
      ["In a formal letter, ‘Sir’ or ‘Madam’ is the —", ["salutation", "subject line", "closing", "signature"], "সম্ভাষণ অংশকে salutation বলে।"],
      ["Which is a suitable closing for a letter to a headteacher?", ["Yours obediently", "Your loving friend", "Love", "Bye"], "আনুষ্ঠানিক পত্রে Yours obediently বা Yours sincerely।"],
      ["In an e-mail, ‘Subject’ tells the reader —", ["what the message is about", "who sent it", "the date", "the receiver’s address"], "Subject line বিষয় জানায়।"],
      ["Which part comes first in a formal letter?", ["Sender’s address / date", "Body", "Closing", "Signature"], "শুরুতে তারিখ ও ঠিকানা থাকে।"],
      ["In full block format, every line begins —", ["at the left margin", "in the middle", "at the right margin", "with an indent"], "Full block-এ সব লাইন বাঁ প্রান্ত থেকে শুরু।"],
      ["An informal letter is written to —", ["a friend or relative", "a headteacher", "a company", "an officer"], "ব্যক্তিগত চিঠি বন্ধু বা আত্মীয়কে লেখা হয়।"],
      ["Which is a good subject line for a leave application?", ["Application for two days’ leave", "Hello sir", "My problem", "Letter"], "সংক্ষিপ্ত ও স্পষ্ট বিষয়।"],
      ["The ‘To’ box in an e-mail contains —", ["the receiver’s e-mail address", "the subject", "the date", "the signature"], "প্রাপকের ঠিকানা।"],
      ["‘I look forward to hearing from you.’ This line is usually used —", ["before the closing", "in the salutation", "in the subject", "in the address"], "উপসংহারে, বিদায় সম্ভাষণের আগে।"],
      ["In which letter do we use ‘Dear Rafi’?", ["An informal letter", "A job application", "A complaint to an office", "A leave application"], "বন্ধুকে নাম ধরে সম্বোধন করা হয়।"]
    ],
    short: [
      ["What is the difference between a formal and an informal letter?", "Formal letter অফিস বা কর্তৃপক্ষের কাছে, আনুষ্ঠানিক ভাষায়, নির্দিষ্ট format মেনে লেখা হয়। Informal letter বন্ধু বা আত্মীয়কে, সহজ ও আন্তরিক ভাষায় লেখা হয়।"],
      ["Write a suitable salutation and closing for a letter to your friend.", "Salutation: Dear Nabil, Closing: Your loving friend / Yours ever, তারপর নিজের নাম।"],
      ["Write a subject line for an e-mail asking your teacher about the exam routine.", "Subject: Request for the Half-Yearly Exam Routine"],
      ["Write an e-mail to your friend inviting him to your birthday party (about 60 words).", "To: nabil@example.com\nSubject: Invitation to My Birthday Party\nDear Nabil,\nI am turning twelve next Friday. I am having a small party at our home at 5 pm. My cousins and some classmates will come. There will be games and cake. I will be very happy if you come.\nBest wishes,\nRafi", 5],
      ["Write an application to your headteacher for a transfer certificate because your family is moving to another town (about 70 words).", "12 January 2027\nThe Headteacher\nModel High School, Dhaka\nSubject: Application for a Transfer Certificate\nSir,\nI am a student of Class Six. My father has been transferred to Rajshahi, so our family is moving there next month. I need a transfer certificate to get admitted to a new school.\nI, therefore, request you to give me a transfer certificate.\nYours obediently,\nTanvir Ahmed\nClass: Six, Roll: 15", 5]
    ]
  });

  up("c6-english2-12", {
    mcq: [
      ["A paragraph usually deals with —", ["one main idea", "many unrelated ideas", "only examples", "only a title"], "অনুচ্ছেদে একটিই মূলভাব থাকে।"],
      ["The sentence that tells the main idea of a paragraph is the —", ["topic sentence", "concluding sentence", "supporting sentence", "title"], "মূলভাব জানায় topic sentence।"],
      ["Supporting sentences —", ["give details and examples", "end the paragraph", "repeat the title", "give the date"], "মূলভাবকে বিস্তারিত করে।"],
      ["The last sentence of a paragraph is usually the —", ["concluding sentence", "topic sentence", "heading", "question"], "সমাপ্তি টানে concluding sentence।"],
      ["Which linking word shows order?", ["First", "However", "Because", "Although"], "ক্রম বোঝাতে First, Then, Finally।"],
      ["A narrative paragraph tells —", ["a story or an event", "a list of rules", "a definition only", "a letter"], "ঘটনা বা গল্প বর্ণনা করে।"],
      ["A descriptive paragraph mainly —", ["describes a person, place or thing", "gives orders", "asks questions", "compares prices"], "কোনো কিছুর বর্ণনা দেয়।"],
      ["Which word shows contrast?", ["However", "Also", "Next", "Then"], "বিপরীত ভাব বোঝাতে However।"],
      ["A paragraph should —", ["stick to its topic", "change topic often", "have no sentences", "be a single word"], "বিষয় থেকে সরে যাওয়া যাবে না।"],
      ["Before writing a paragraph, a spidergram helps to —", ["collect and organise ideas", "count words", "check spelling", "draw pictures only"], "মূল বিষয়ের চারপাশে ধারণা সাজাতে।"]
    ],
    short: [
      ["Write a topic sentence for a paragraph on ‘My Village’.", "My village, Shantipur, is a green and peaceful place on the bank of a small river."],
      ["Write a concluding sentence for a paragraph on ‘Tree Plantation’.", "So, we should all plant trees and take care of them to save our environment."],
      ["Arrange the sentences to make a paragraph: (a) Finally, she goes to bed at ten. (b) Mina gets up at six. (c) Then she goes to school at eight.", "(b) Mina gets up at six. (c) Then she goes to school at eight. (a) Finally, she goes to bed at ten."],
      ["Write a descriptive paragraph on ‘A Rainy Day’ (about 100 words).", "A rainy day brings a different mood. From the morning, dark clouds cover the sky and it rains heavily. The roads become muddy and few people go out. Children enjoy making paper boats and floating them in the water. Farmers are happy because rain helps their crops. At home, my mother cooks khichuri, and we eat it together. I like to sit by the window and watch the rain. However, a rainy day brings suffering for poor people who have no good shelter. Still, a rainy day is pleasant for most of us.", 5],
      ["Write a narrative paragraph on ‘How I Spent My Last Eid Holiday’ (about 100 words).", "Last Eid, I went to my grandparents’ village with my family. We reached there the day before Eid. On Eid morning, I took a bath, wore new clothes and went to the Eidgah with my father and grandfather. After the prayer, we hugged each other. Then I visited my relatives and got Eidi from them. My grandmother cooked delicious food like polao, korma and semai. In the afternoon, I played with my cousins in the field. In the evening, we went to a village fair. It was the happiest Eid of my life.", 5]
    ]
  });
})();

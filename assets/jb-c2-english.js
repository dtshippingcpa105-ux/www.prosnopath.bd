/* খুদে পাঠশালা · আমার বই — ২য় শ্রেণি English for Today, Unit 1–3।
   ইউনিটের বিষয় ও ক্রম NCTB পাঠ্যবই (২০২৬) অনুসারে; সংলাপ, ছড়া, চরিত্র, ছবি, খেলা ও প্রশ্ন প্রশ্নপাঠের নিজস্ব। */
(() => {
  const R = window.JBR; if (!R) return;
  const { bn, rnd, pick, shuffle, wordsEn, kid, bubble, scene, say, talk, chips } = R;

  /* =================== Unit 1 =================== */
  const HERO1 = scene("সকালে স্কুলের গেটে মিতু আর রনি হাত নেড়ে Good morning বলছে, পাশে শিক্ষিকা", `
    <circle cx="480" cy="60" r="34" fill="#ffd54a"/><rect y="220" width="560" height="80" fill="#bfe6a6"/>
    <rect x="30" y="80" width="190" height="140" fill="#f2d7b5"/><path d="M20 80 L125 30 L230 80Z" fill="#d1913c"/><rect x="100" y="150" width="50" height="70" fill="#8a5427"/>
    ${kid(290, 176, "#ef5b3b", true, .9)}${kid(380, 176, "#3fa7e0", false, .9)}${kid(470, 160, "#2f9e62", true, 1.05)}
    ${bubble(240, 120, 150, "Good morning!", "#ef5b3b")}${bubble(370, 100, 170, "Hello! How are you?", "#2f9e62")}`, "#e9f6ff");

  const GREET = [["Good morning", "সকালে (দুপুর ১২টার আগে)"], ["Good afternoon", "দুপুরে ও বিকেলে"], ["Good evening", "সন্ধ্যায়"], ["Good night", "রাতে ঘুমাতে যাওয়ার আগে বিদায়"]];
  const u1 = {
    en: true,
    hero: { scene: HERO1, hello: "ইংরেজিতে শুভেচ্ছা জানাই, নিজের পরিচয় দিই আর সুন্দর করে বিদায় বলি — চলো শিখি!" },
    outcomes: ["সময় অনুযায়ী Good morning / Good afternoon / Good evening বলতে পারব", "Hello / Hi দিয়ে কথা শুরু করে How are you? জিজ্ঞেস ও উত্তর দিতে পারব", "My name is … আর I am … years old বলে নিজের পরিচয় দিতে পারব", "What's your name? জিজ্ঞেস করে বন্ধুর নাম জানতে পারব", "Goodbye, See you, Good night বলে বিদায় নিতে পারব"],
    time: "মোট ৫ দিন, রোজ ১৫ মিনিট",
    before: "১ম শ্রেণির Good morning আর Thank you",
    warmup: [["সকালে শিক্ষককে দেখলে কী বলবে?", ["Good morning.", "Good night.", "Goodbye.", "Thank you."]], ["‘ধন্যবাদ’ ইংরেজিতে কী?", ["Thank you", "Sorry", "Please", "Hello"]], ["Hello বলে কখন?", ["কারও সাথে দেখা হলে", "বিদায়ের সময়", "ঘুমাতে যাওয়ার আগে", "খাবার সময়"]]],
    lessons: [
      {
        title: "Greetings: সময় বুঝে শুভেচ্ছা",
        think: ["বিকেল ৪টায় খেলার মাঠে বন্ধুর বাবার সাথে দেখা। কী বলবে — Good morning না Good afternoon?", "দুপুর ১২টার পর থেকে বিকেল পর্যন্ত <b>Good afternoon</b>।"],
        html: `<div class="jb-wordgrid">${GREET.map(([e, b]) => say(e, `<b>${e}</b><i class="jb-gl">${b}</i>`)).join("")}</div>
          <p>বন্ধুদের সাথে সহজে <b>Hello!</b> বা <b>Hi!</b> বলা যায়। বড়োদের সাথে সময় অনুযায়ী শুভেচ্ছা বলাই ভালো।</p>
          ${talk("শুনি আর বলি: স্কুলের গেটে", [["Mitu", "Good morning, teacher.", "শুভ সকাল, শিক্ষক।"], ["Teacher", "Good morning, Mitu. How are you?", "শুভ সকাল, মিতু। কেমন আছ?"], ["Mitu", "I'm fine, thank you. And you?", "ভালো আছি, ধন্যবাদ। আপনি?"], ["Teacher", "I'm fine too.", "আমিও ভালো আছি।"]])}`,
        mcq: [["সন্ধ্যায় দাদুর সাথে দেখা হলে বলবে—", ["Good evening.", "Good morning.", "Good night.", "Goodbye."]], ["‘How are you?’ এর সঠিক উত্তর কোনটি?", ["I'm fine, thank you.", "My name is Roni.", "Good morning.", "I am seven."]]],
      },
      {
        title: "Introductions: আমার পরিচয়",
        think: ["নতুন বন্ধুকে ইংরেজিতে নিজের নাম আর বয়স কীভাবে বলবে?", "<b>My name is Roni. I am seven years old.</b> (আমার নাম রনি। আমার বয়স সাত বছর।)"],
        html: `${talk("শুনি আর বলি: নতুন বন্ধু", [["Roni", "Hello! My name is Roni. What's your name?", "হ্যালো! আমার নাম রনি। তোমার নাম কী?"], ["Tia", "Hi! My name is Tia.", "হাই! আমার নাম টিয়া।"], ["Roni", "How old are you?", "তোমার বয়স কত?"], ["Tia", "I am seven years old.", "আমার বয়স সাত বছর।"], ["Roni", "Nice to meet you, Tia.", "তোমার সাথে পরিচিত হয়ে ভালো লাগল, টিয়া।"], ["Tia", "Nice to meet you too.", "আমারও ভালো লাগল।"]])}
          <div class="jb-example"><h3>নিজের পরিচয়ের ছক</h3><p>${say("My name is ____.")} ${say("I am ____ years old.")} ${say("I read in Class Two.")}</p><p>ফাঁকা জায়গায় নিজের নাম আর বয়স বসিয়ে জোরে বলো।</p></div>`,
        mcq: [["কারও নাম জানতে কী জিজ্ঞেস করবে?", ["What's your name?", "How are you?", "How old are you?", "Where are you?"]], ["‘I am eight years old.’ মানে—", ["আমার বয়স আট বছর", "আমি আটটি আম খাই", "আমি আট নম্বর রোল", "আমার আটজন বন্ধু"]]],
        practice: { title: "নিজে করি: ফাঁকা ঘরে শব্দ লেখো", text: true, ph: "লেখো", gen: () => pick([{ q: "<p>My ____ is Roni.</p>", a: "name", steps: "My name is … = আমার নাম …" }, { q: "<p>I am seven ____ old.</p>", a: "years", steps: "I am seven years old." }, { q: "<p>Nice to ____ you.</p>", a: "meet", steps: "Nice to meet you = তোমার সাথে পরিচিত হয়ে ভালো লাগল।" }, { q: "<p>What's ____ name?</p>", a: "your", steps: "What's your name? = তোমার নাম কী?" }, { q: "<p>I'm ____, thank you.</p>", a: "fine", steps: "I'm fine, thank you = ভালো আছি, ধন্যবাদ।" }]) },
      },
      {
        title: "Farewells: সুন্দর করে বিদায়",
        think: ["ছুটির পর বন্ধুকে বিদায় দেওয়ার সময় কী বলবে? আর রাতে ঘুমাতে যাওয়ার আগে মাকে?", "বন্ধুকে <b>Goodbye! See you tomorrow.</b> মাকে রাতে <b>Good night, Mother.</b>"],
        html: `${chips([["Goodbye", "বিদায়"], ["Bye", "বিদায় (সহজভাবে)"], ["See you", "আবার দেখা হবে"], ["See you tomorrow", "কাল দেখা হবে"], ["Good night", "শুভ রাত্রি"], ["Take care", "ভালো থেকো"]])}
          ${talk("শুনি আর বলি: ছুটির ঘণ্টা", [["Mitu", "Goodbye, Roni!", "বিদায়, রনি!"], ["Roni", "Bye, Mitu! See you tomorrow.", "বিদায়, মিতু! কাল দেখা হবে।"], ["Mitu", "Take care.", "ভালো থেকো।"]])}
          <div class="jb-example"><h3>প্রশ্নপাঠের ছোট্ট ছড়া (জোরে বলো)</h3><p>${say("Good morning, sun! Good morning, tree!")}<br>${say("Good morning, friends! Come play with me!")}<br>${say("Goodbye, sun! The day is done.")}<br>${say("Good night, my friends, good night, everyone!")}</p></div>`,
        mcq: [["রাতে ঘুমাতে যাওয়ার আগে কী বলবে?", ["Good night.", "Good morning.", "Hello.", "Good afternoon."]], ["‘See you tomorrow’ মানে—", ["কাল দেখা হবে", "আজ দেখা হলো", "শুভ সকাল", "ধন্যবাদ"]]],
      },
    ],
    mistakes: [["রাতে দেখা হলে Good night বলা", "Good night বিদায়ের সময় বা ঘুমাতে যাওয়ার আগে বলে; সন্ধ্যায় দেখা হলে বলি Good evening।"], ["How are you? এর উত্তরে নাম বলা", "How are you? এর উত্তর: I'm fine, thank you."], ["My name Roni লেখা", "is বাদ দেওয়া যাবে না: My name is Roni."], ["years বাদ দেওয়া", "I am seven years old — পুরো বাক্যটি বলি।"]],
    final: [
      ["সহজ", "সকাল ৮টায় শিক্ষককে কী বলবে?", ["Good morning.", "Good evening.", "Good night.", "Bye."]],
      ["সহজ", "‘আমার নাম রনি’ ইংরেজিতে—", ["My name is Roni.", "I am Roni years old.", "Your name is Roni.", "Name my Roni."]],
      ["সহজ", "বিদায়ের সময় কোনটি বলি?", ["Goodbye.", "Hello.", "Good morning.", "How are you?"]],
      ["সহজ", "‘Thank you’ মানে—", ["ধন্যবাদ", "দুঃখিত", "অনুগ্রহ করে", "স্বাগতম"]],
      ["মাঝারি", "বিকেল ৩টায় দেখা হলে কী বলবে?", ["Good afternoon.", "Good morning.", "Good night.", "Good evening."]],
      ["মাঝারি", "‘How old are you?’ প্রশ্নে কী জানতে চাওয়া হয়?", ["বয়স", "নাম", "কেমন আছ", "কোথায় থাকো"]],
      ["মাঝারি", "বন্ধু বলল ‘Nice to meet you.’ তুমি বলবে—", ["Nice to meet you too.", "Good night.", "I am seven.", "Goodbye, teacher."]],
      ["মাঝারি", "ঠিক বাক্যটি কোনটি?", ["I am eight years old.", "I eight years old.", "I am eight year old.", "Am I eight years old."]],
      ["মাঝারি", "‘What's your name?’ এর উত্তর কোনটি?", ["My name is Tia.", "I'm fine.", "I am seven.", "Good morning."]],
      ["চ্যালেঞ্জ", "সন্ধ্যায় মামার বাড়ি গিয়ে মামাকে প্রথমে কী বলবে?", ["Good evening, Uncle.", "Good night, Uncle.", "Goodbye, Uncle.", "Good morning, Uncle."], "সন্ধ্যায় দেখা হলে Good evening; Good night বিদায়ের জন্য।"],
      ["চ্যালেঞ্জ", "শব্দগুলো সাজাও: name / is / my / Mitu", ["My name is Mitu.", "Name my is Mitu.", "Mitu is name my.", "Is my name Mitu."]],
      ["চ্যালেঞ্জ", "‘কাল দেখা হবে’ ইংরেজিতে—", ["See you tomorrow.", "See you today.", "Good tomorrow.", "Tomorrow goodbye."]],
    ],
    need: 10,
    can: ["সময় অনুযায়ী শুভেচ্ছা জানাতে পারি", "How are you? জিজ্ঞেস ও উত্তর দিতে পারি", "নিজের নাম ও বয়স বলতে পারি", "বন্ধুর নাম জিজ্ঞেস করতে পারি", "Nice to meet you বলতে পারি", "সুন্দর করে বিদায় নিতে পারি"],
    sheet: (lv) => { const L1 = [["Good ____ (সকালে)", "morning"], ["Good ____ (রাতে বিদায়)", "night"], ["Thank ____.", "you"], ["Good ____ (সন্ধ্যায়)", "evening"], ["Good ____ (দুপুর-বিকেলে)", "afternoon"], ["____! (বন্ধুকে হাই)", "Hi / Hello"], ["Good____. (বিদায়)", "bye"], ["See ____ tomorrow.", "you"], ["Take ____. (ভালো থেকো)", "care"], ["I'm ____, thank you. (ভালো)", "fine"], ["ইংরেজিতে লেখো: ধন্যবাদ", "Thank you"]], L2 = [["My ____ is Rina.", "name"], ["I am six ____ old.", "years"], ["How ____ you?", "are"], ["See you ____. (কাল)", "tomorrow"], ["What's your ____?", "name"], ["How ____ are you? (বয়স)", "old"], ["Nice to ____ you.", "meet"], ["Nice to meet you ____. (ও)", "too"], ["I read in Class ____. (দুই)", "Two"], ["I'm fine. And ____?", "you"], ["Good morning, ____. (শিক্ষক)", "teacher"]], L3 = [["অর্থ লেখো: Nice to meet you.", "তোমার সাথে পরিচিত হয়ে ভালো লাগল।"], ["ইংরেজিতে লেখো: আমার বয়স আট বছর।", "I am eight years old."], ["সাজিয়ে লেখো: you / are / how", "How are you?"], ["ইংরেজিতে লেখো: শুভ বিকেল", "Good afternoon"], ["সাজিয়ে লেখো: name / my / is / Rafi", "My name is Rafi."], ["ইংরেজিতে লেখো: তোমার নাম কী?", "What's your name?"], ["ইংরেজিতে লেখো: কাল দেখা হবে।", "See you tomorrow."], ["অর্থ লেখো: How old are you?", "তোমার বয়স কত?"], ["সাজিয়ে লেখো: old / I / seven / am / years", "I am seven years old."], ["নিজের নাম ও বয়স ইংরেজিতে দুই বাক্যে লেখো।", "My name is …. I am … years old."]]; const x = pick(lv === 1 ? L1 : lv === 2 ? L2 : L3); return { q: x[0], a: x[1] }; },
    plan: [["দিন ১", "পাঠ ১: সময় বুঝে শুভেচ্ছা", "সকাল, দুপুর, সন্ধ্যায় বাড়ির সবাইকে ইংরেজিতে শুভেচ্ছা দিক।"], ["দিন ২", "পাঠ ২: নিজের পরিচয়", "আয়নার সামনে My name is … বলার অভ্যাস।"], ["দিন ৩", "পাঠ ২: বন্ধুর পরিচয় নেওয়া", "ভাইবোন বা অভিভাবকের সাথে সংলাপ অভিনয়।"], ["দিন ৪", "পাঠ ৩: বিদায় আর ছড়া", "রাতে ঘুমানোর আগে Good night বলার নিয়ম।"], ["দিন ৫", "খাতার অনুশীলনী + চূড়ান্ত যাচাই", "যে বাক্যে আটকায়, সেটির 🔊 আবার শুনুক।"]],
    tips: ["আগে <b>শোনা আর বলা</b>, পরে পড়া-লেখা। 🔊 বোতামে শুনে নকল করে বলুক।", "বাড়িতে প্রতিদিন একই সময়ে একই শুভেচ্ছা বললে অভ্যাস তৈরি হয়।", "ভুল উচ্চারণে হাসবেন না; নিজে সঠিকভাবে আবার বলে দিন।"],
  };

  /* =================== Unit 2 =================== */
  const ABC = [["A", "apple", "আপেল", "🍎"], ["B", "ball", "বল", "⚽"], ["C", "cat", "বিড়াল", "🐱"], ["D", "dog", "কুকুর", "🐶"], ["E", "egg", "ডিম", "🥚"], ["F", "fish", "মাছ", "🐟"], ["G", "goat", "ছাগল", "🐐"], ["H", "hen", "মুরগি", "🐔"], ["I", "ink", "কালি", "🖋️"], ["J", "jug", "জগ", "🫖"], ["K", "kite", "ঘুড়ি", "🪁"], ["L", "lion", "সিংহ", "🦁"], ["M", "mango", "আম", "🥭"], ["N", "nest", "পাখির বাসা", "🪺"], ["O", "orange", "কমলা", "🍊"], ["P", "pen", "কলম", "🖊️"], ["Q", "queen", "রানি", "👑"], ["R", "rose", "গোলাপ", "🌹"], ["S", "sun", "সূর্য", "☀️"], ["T", "tree", "গাছ", "🌳"], ["U", "umbrella", "ছাতা", "☂️"], ["V", "van", "ভ্যান", "🚐"], ["W", "watch", "ঘড়ি", "⌚"], ["X", "box", "বাক্স (শেষে x)", "📦"], ["Y", "yak", "ইয়াক", "🐂"], ["Z", "zebra", "জেব্রা", "🦓"]];
  const HERO2 = scene("দেয়ালে A B C আর ১ ২ ৩ লেখা বোর্ডের সামনে বই হাতে মিতু ও রনি", `
    <rect x="40" y="30" width="480" height="150" rx="14" fill="#2f5d3a"/><rect x="40" y="30" width="480" height="150" rx="14" fill="none" stroke="#a8711a" stroke-width="8"/>
    ${["Aa", "Bb", "Cc", "Dd", "Ee"].map((t, i) => `<text x="${80 + i * 90}" y="95" font-size="38" font-weight="800" fill="#fff" font-family="system-ui,sans-serif">${t}</text>`).join("")}
    ${["1", "2", "3", "4", "5"].map((t, i) => `<text x="${95 + i * 90}" y="155" font-size="30" font-weight="800" fill="#ffd54a" font-family="system-ui,sans-serif">${t}</text>`).join("")}
    <rect y="230" width="560" height="70" fill="#f2d7b5"/>${kid(200, 196, "#8f6cf0", true, .85)}${kid(360, 196, "#ef5b3b", false, .85)}`, "#fff7e6");

  const u2 = {
    en: true,
    hero: { scene: HERO2, hello: "A থেকে Z পর্যন্ত বড়ো ও ছোট হাতের অক্ষর, প্রতিটি অক্ষরের মজার শব্দ, আর ১ থেকে ৩০ পর্যন্ত ইংরেজি সংখ্যা — চলো শিখি!" },
    outcomes: ["A থেকে Z পর্যন্ত বড়ো ও ছোট হাতের অক্ষর চিনতে ও ক্রমে বলতে পারব", "প্রতিটি অক্ষর দিয়ে শুরু হওয়া একটি শব্দ বলতে পারব", "শব্দের প্রথম অক্ষর শুনে বা দেখে বলতে পারব", "১ থেকে ৩০ পর্যন্ত সংখ্যা ইংরেজিতে বলতে ও পড়তে পারব", "শাকসবজি ও ফলের কয়েকটি ইংরেজি নাম বলতে পারব"],
    time: "মোট ৬ দিন, রোজ ১৫ মিনিট",
    before: "১ম শ্রেণির ABC গান",
    warmup: [["B এর পরের অক্ষর কোনটি?", ["C", "D", "A", "E"]], ["‘one’ মানে কোন সংখ্যা?", ["১", "২", "১০", "০"]], ["ছোট হাতের ‘a’ এর বড়ো হাতের রূপ—", ["A", "a", "Q", "D"]]],
    lessons: [
      {
        title: "A থেকে M: অক্ষর আর শব্দ",
        think: ["‘ball’ শব্দটি কোন অক্ষর দিয়ে শুরু?", "<b>B</b> দিয়ে — b-b-ball। শব্দের প্রথম শব্দধ্বনি শুনে অক্ষর বলা যায়।"],
        html: `<p class="jb-note">🔊 ছুঁয়ে শোনো, তারপর জোরে বলো: অক্ষর — শব্দ।</p><div class="jb-wordgrid">${ABC.slice(0, 13).map(([L, w, b, e]) => say(`${L}. ${w}`, `<b>${L}${L.toLowerCase()}</b> ${e} ${w}<i class="jb-gl">${b}</i>`)).join("")}</div>`,
        mcq: [["‘kite’ শব্দটি কোন অক্ষর দিয়ে শুরু?", ["K", "C", "T", "I"]], ["G দিয়ে কোন শব্দ শুরু?", ["goat", "jug", "cat", "hen"]]],
      },
      {
        title: "N থেকে Z: অক্ষর আর শব্দ",
        think: ["‘sun’ আর ‘zebra’ — কোন কোন অক্ষর দিয়ে শুরু?", "sun → <b>S</b>, zebra → <b>Z</b>।"],
        html: `<div class="jb-wordgrid">${ABC.slice(13).map(([L, w, b, e]) => say(`${L}. ${w}`, `<b>${L}${L.toLowerCase()}</b> ${e} ${w}<i class="jb-gl">${b}</i>`)).join("")}</div>
          <ul class="jb-facts"><li>ইংরেজি বর্ণমালায় মোট <b>২৬টি</b> অক্ষর।</li><li><b>A, E, I, O, U</b> — এই ৫টি স্বরবর্ণ (vowel); বাকি ২১টি ব্যঞ্জনবর্ণ (consonant)।</li><li>নামের প্রথম অক্ষর আর বাক্যের প্রথম অক্ষর বড়ো হাতের হয়: <b>R</b>oni, <b>M</b>y name is Mitu.</li></ul>`,
        mcq: [["নিচের কোনটি স্বরবর্ণ (vowel)?", ["O", "T", "M", "R"]], ["‘umbrella’ শব্দটি কোন অক্ষর দিয়ে শুরু?", ["U", "A", "O", "M"]]],
        practice: { title: "নিজে করি: শব্দের প্রথম অক্ষর লেখো", text: true, ph: "লেখো", gen: () => { const [L, w, b, e] = pick(ABC.filter((x) => x[0] !== "X")); return { q: `<p class="jb-big">${e} ${w}</p><p>(${b}) — প্রথম অক্ষরটি (বড়ো হাতের) লেখো।</p>`, a: L, steps: `${w} → ${L}` }; } },
      },
      {
        title: "Numbers 1–30",
        think: ["‘thirteen’ আর ‘thirty’ — দুটো কি একই?", "না! <b>thirteen = ১৩</b>, <b>thirty = ৩০</b>। শেষে -teen থাকলে ১৩–১৯, শেষে -ty থাকলে দশের গুণিতক।"],
        html: `<div class="jb-wordgrid">${Array.from({ length: 30 }, (_, i) => say(wordsEn(i + 1), `<b>${i + 1}</b> ${wordsEn(i + 1)}`)).join("")}</div>
          <ul class="jb-facts"><li>১৩ থেকে ১৯: শেষে <b>-teen</b> (thir<b>teen</b>, four<b>teen</b> …)</li><li>২০ = twenty, ৩০ = thirty; ২১ = twenty-one (twenty আর one মাঝখানে হাইফেন)।</li></ul>`,
        mcq: [["‘fifteen’ কোন সংখ্যা?", ["15", "50", "5", "51"]], ["২৪ ইংরেজিতে—", ["twenty-four", "forty-two", "fourteen", "twenty-fourteen"]]],
        practice: { title: "নিজে করি: সংখ্যাটি অঙ্কে লেখো", ph: "যেমন 17", gen: () => { const n = rnd(1, 30); return { q: `<p class="jb-big">${wordsEn(n)}</p>`, a: n, steps: `${wordsEn(n)} = ${n} (${bn(n)})` }; } },
      },
      {
        title: "Eating vegetables: শাকসবজি আর ফলের নাম",
        think: ["আজ দুপুরে তোমার পাতে কোন কোন সবজি ছিল? ইংরেজিতে নাম জানো?", "যেমন potato (আলু), carrot (গাজর), tomato (টমেটো)। সবজি খেলে শরীর সুস্থ থাকে।"],
        html: `${chips([["potato", "আলু"], ["tomato", "টমেটো"], ["carrot", "গাজর"], ["cabbage", "বাঁধাকপি"], ["pumpkin", "মিষ্টিকুমড়া"], ["bean", "শিম"], ["spinach", "পালংশাক"], ["onion", "পেঁয়াজ"], ["banana", "কলা"], ["guava", "পেয়ারা"]])}
          ${talk("শুনি আর বলি: খাবার টেবিলে", [["Mother", "Do you like carrots?", "তুমি কি গাজর পছন্দ করো?"], ["Roni", "Yes, I do. I like carrots.", "হ্যাঁ। আমি গাজর পছন্দ করি।"], ["Mother", "Vegetables keep us healthy.", "সবজি আমাদের সুস্থ রাখে।"]])}`,
        mcq: [["‘মিষ্টিকুমড়া’ ইংরেজিতে—", ["pumpkin", "potato", "cabbage", "onion"]], ["‘I like carrots.’ মানে—", ["আমি গাজর পছন্দ করি", "আমার গাজর নেই", "গাজর লাল", "আমি গাজর চাষ করি"]]],
      },
    ],
    mistakes: [["b আর d গুলিয়ে ফেলা", "b এর পেট ডান দিকে (ব্যাট আগে, বল পরে); d এর পেট বাঁ দিকে।"], ["thirteen আর thirty এক ভাবা", "-teen মানে ১৩–১৯; -ty মানে ২০, ৩০…"], ["নামের প্রথম অক্ষর ছোট হাতে লেখা", "mitu নয়, Mitu।"], ["২১ লিখতে twentyone", "মাঝে হাইফেন: twenty-one।"]],
    final: [
      ["সহজ", "M এর পরের অক্ষর কোনটি?", ["N", "L", "O", "W"]],
      ["সহজ", "🐟 fish শব্দটি কোন অক্ষর দিয়ে শুরু?", ["F", "P", "S", "H"]],
      ["সহজ", "‘ten’ কোন সংখ্যা?", ["10", "2", "20", "100"]],
      ["সহজ", "ইংরেজি বর্ণমালায় কয়টি অক্ষর?", ["২৬টি", "২৪টি", "৫টি", "৩০টি"]],
      ["মাঝারি", "নিচের কোনটি স্বরবর্ণ নয়?", ["B", "A", "E", "I"]],
      ["মাঝারি", "‘nineteen’ কোন সংখ্যা?", ["19", "90", "9", "91"]],
      ["মাঝারি", "১২ ইংরেজিতে—", ["twelve", "twenty", "two", "eleven"]],
      ["মাঝারি", "‘গাছ’ ইংরেজিতে কোনটি, আর কোন অক্ষর দিয়ে শুরু?", ["tree — T", "tree — R", "free — F", "three — T"]],
      ["মাঝারি", "ঠিক বানান কোনটি?", ["umbrella", "umbrela", "ambrella", "umbralla"]],
      ["চ্যালেঞ্জ", "twenty + five = ?", ["twenty-five", "fifteen", "fifty-two", "twenty-fifty"]],
      ["চ্যালেঞ্জ", "‘cat, dog, egg’ — এদের প্রথম অক্ষরগুলো বর্ণমালার ক্রমে কেমন?", ["C, D, E — পরপর", "D, C, E — উল্টো", "A, B, C", "C, E, D"]],
      ["চ্যালেঞ্জ", "কোন শব্দটি স্বরবর্ণ দিয়ে শুরু?", ["orange", "mango", "banana", "guava"]],
    ],
    need: 10,
    can: ["A–Z বড়ো ও ছোট হাতের অক্ষর চিনি", "প্রতিটি অক্ষরের একটি শব্দ বলতে পারি", "শব্দের প্রথম অক্ষর বলতে পারি", "৫টি স্বরবর্ণ বলতে পারি", "১–৩০ ইংরেজিতে বলতে ও পড়তে পারি", "৫টি সবজির ইংরেজি নাম বলতে পারি"],
    sheet: (lv) => { if (lv === 1) { const i = rnd(0, 24); return { q: `${ABC[i][0]}, ____ (পরের অক্ষর)`, a: ABC[i + 1][0] }; } if (lv === 2) { const n = rnd(1, 30); return pick([{ q: `${n} = ____ (ইংরেজিতে কথায়)`, a: wordsEn(n) }, { q: `${wordsEn(n)} = ____ (অঙ্কে)`, a: String(n) }]); } const [L, w, b] = pick(ABC); return { q: `‘${b}’ এর ইংরেজি শব্দ লেখো (${L} দিয়ে শুরু)`, a: w }; },
    plan: [["দিন ১", "পাঠ ১: A–M", "ঘরে A–M দিয়ে শুরু জিনিস খোঁজার খেলা।"], ["দিন ২", "পাঠ ২: N–Z ও স্বরবর্ণ", "নিজের ও পরিবারের নামের প্রথম অক্ষর বলুক।"], ["দিন ৩", "পাঠ ৩: ১–১৫", "সিঁড়ি উঠতে উঠতে ইংরেজিতে গোনা।"], ["দিন ৪", "পাঠ ৩: ১৬–৩০", "ক্যালেন্ডারের তারিখ ইংরেজিতে পড়া।"], ["দিন ৫", "পাঠ ৪: শাকসবজি", "বাজারে বা রান্নাঘরে সবজির ইংরেজি নাম বলা।"], ["দিন ৬", "খাতার অনুশীলনী + চূড়ান্ত যাচাই", "ভুল অক্ষরগুলো বালু বা চালের ওপর আঙুলে লেখা।"]],
    tips: ["অক্ষরের <b>নাম আর শব্দধ্বনি</b> দুটোই শেখান: B এর নাম ‘বি’, ধ্বনি ‘ব্‌’।", "দিনে ৪–৫টি অক্ষর যথেষ্ট; আগের দিনেরগুলো খেলার মতো ঘুরিয়ে জিজ্ঞেস করুন।", "সংখ্যা শেখাতে ঘরের জিনিস গুনুন — ‘one spoon, two spoons…’"],
  };

  /* =================== Unit 3 =================== */
  const HERO3 = scene("শ্রেণিকক্ষে শিক্ষক বলছেন Stand up, শিক্ষার্থীরা দাঁড়াচ্ছে", `
    <rect y="220" width="560" height="80" fill="#e9d8b8"/><rect x="30" y="30" width="230" height="120" rx="10" fill="#2f5d3a"/><text x="145" y="100" text-anchor="middle" font-size="30" font-weight="800" fill="#fff" font-family="system-ui,sans-serif">Stand up!</text>
    ${kid(320, 150, "#24578f", false, 1.05)}${kid(420, 176, "#ef5b3b", true, .85)}${kid(500, 176, "#2f9e62", false, .85)}
    ${[0, 1].map((k) => `<rect x="${380 + k * 90}" y="236" width="70" height="20" rx="4" fill="#8a5427"/>`).join("")}${bubble(270, 40, 170, "Sit down, please.")}`, "#eef6ff");

  const CMD = [["Stand up.", "দাঁড়াও।"], ["Sit down.", "বসো।"], ["Open your book.", "তোমার বই খোলো।"], ["Close your book.", "তোমার বই বন্ধ করো।"], ["Come here.", "এখানে এসো।"], ["Go back to your seat.", "নিজের জায়গায় ফিরে যাও।"], ["Listen.", "শোনো।"], ["Look at the board.", "বোর্ডের দিকে তাকাও।"], ["Raise your hand.", "হাত তোলো।"], ["Be quiet.", "চুপ করো।"]];
  const u3 = {
    en: true,
    hero: { scene: HERO3, hello: "শ্রেণিকক্ষে শিক্ষক যা বলেন, তা বুঝে কাজ করি; আর ভদ্রভাবে কিছু চাইতে Please আর May I বলি।" },
    outcomes: ["শ্রেণিকক্ষের সাধারণ আদেশ (Stand up, Sit down, Open your book…) শুনে বুঝতে ও পালন করতে পারব", "ধাপে ধাপে দেওয়া সহজ নির্দেশনা মেনে কাজ করতে পারব", "Please, May I … ? দিয়ে ভদ্রভাবে অনুরোধ করতে পারব", "অনুরোধের উত্তরে Yes, please / Sure / Thank you / You're welcome বলতে পারব"],
    time: "মোট ৫ দিন, রোজ ১৫ মিনিট",
    warmup: [["‘Thank you’ এর উত্তরে কী বলি?", ["You're welcome.", "Good night.", "Stand up.", "I am fine."]], ["‘Please’ মানে—", ["অনুগ্রহ করে", "ধন্যবাদ", "দুঃখিত", "বিদায়"]], ["‘book’ মানে—", ["বই", "খাতা", "কলম", "ব্যাগ"]]],
    lessons: [
      {
        title: "Classroom commands: শ্রেণিকক্ষের আদেশ",
        think: ["শিক্ষক বললেন ‘Open your book.’ তুমি কী করবে?", "বইটি খুলবে। আদেশ (command) বাক্য সাধারণত কাজের শব্দ দিয়ে শুরু হয়: <b>Open</b>, <b>Close</b>, <b>Sit</b>, <b>Stand</b>।"],
        html: `<p class="jb-note">🔊 শুনে কাজটি করে দেখাও (অভিনয় করো)।</p><div class="jb-wordgrid">${CMD.map(([e, b]) => say(e, `${e}<i class="jb-gl">${b}</i>`)).join("")}</div>
          <p>আদেশের শেষে <b>please</b> যোগ করলে কথাটি আরও ভদ্র শোনায়: <i>Sit down, please.</i></p>`,
        mcq: [["‘Raise your hand.’ শুনলে কী করবে?", ["হাত তুলব", "বই খুলব", "বসে পড়ব", "বাইরে যাব"]], ["‘বোর্ডের দিকে তাকাও’ ইংরেজিতে—", ["Look at the board.", "Open the board.", "Go to the board.", "Close the board."]]],
        practice: { title: "নিজে করি: আদেশের প্রথম শব্দটি লেখো", text: true, ph: "লেখো", gen: () => { const x = pick([["____ up. (দাঁড়াও)", "Stand"], ["____ down. (বসো)", "Sit"], ["____ your book. (খোলো)", "Open"], ["____ your book. (বন্ধ করো)", "Close"], ["____ here. (এসো)", "Come"], ["____ your hand. (তোলো)", "Raise"]]); return { q: `<p class="jb-big">${x[0]}</p>`, a: x[1], steps: `${x[1]}` }; } },
      },
      {
        title: "Instructions: ধাপে ধাপে নির্দেশনা",
        think: ["‘Take out your pencil. Draw a circle.’ — কয়টি কাজ করতে হবে?", "দুটি: আগে পেনসিল বের করা, তারপর একটি বৃত্ত আঁকা। ক্রম মেনে কাজ করতে হয়।"],
        html: `${talk("শুনি আর করি: আঁকার ক্লাস", [["Teacher", "Take out your pencil.", "পেনসিল বের করো।"], ["Teacher", "Draw a circle.", "একটি বৃত্ত আঁকো।"], ["Teacher", "Colour it yellow.", "এটি হলুদ রং করো।"], ["Teacher", "Now it is a sun!", "এখন এটি একটি সূর্য!"]])}
          <div class="jb-example"><h3>নির্দেশনার শব্দ</h3>${chips([["Take out", "বের করো"], ["Draw", "আঁকো"], ["Colour", "রং করো"], ["Write", "লেখো"], ["Put", "রাখো"], ["Show", "দেখাও"]])}</div>`,
        mcq: [["‘Colour it red.’ মানে—", ["এটি লাল রং করো", "এটি লাল কিনা দেখো", "লাল কলম আনো", "এটি মুছে ফেলো"]], ["‘Write your name.’ শুনলে কী করবে?", ["নিজের নাম লিখব", "নাম বলব", "নাম মুছব", "বই খুলব"]]],
      },
      {
        title: "Making requests: ভদ্রভাবে অনুরোধ",
        think: ["ক্লাসে দেরিতে পৌঁছালে দরজায় দাঁড়িয়ে কী বলবে?", "<b>May I come in?</b> (আমি কি ভেতরে আসতে পারি?) শিক্ষক বলবেন <b>Yes, come in.</b>"],
        html: `${talk("শুনি আর বলি: দরজায়", [["Roni", "May I come in, teacher?", "আমি কি ভেতরে আসতে পারি, শিক্ষক?"], ["Teacher", "Yes, come in.", "হ্যাঁ, এসো।"], ["Roni", "Thank you.", "ধন্যবাদ।"]])}
          ${talk("শুনি আর বলি: পেনসিল ধার", [["Mitu", "Please give me a pencil.", "অনুগ্রহ করে আমাকে একটি পেনসিল দাও।"], ["Tia", "Here you are.", "এই নাও।"], ["Mitu", "Thank you.", "ধন্যবাদ।"], ["Tia", "You're welcome.", "স্বাগতম (কোনো ব্যাপার না)।"]])}
          <ul class="jb-facts"><li>কিছু চাইতে: <b>Please give me …</b> / <b>May I have …?</b></li><li>অনুমতি চাইতে: <b>May I go out?</b> / <b>May I come in?</b></li><li>পেলে বলি <b>Thank you</b>; কেউ ধন্যবাদ দিলে বলি <b>You're welcome</b>।</li></ul>`,
        mcq: [["বাইরে যাওয়ার অনুমতি চাইতে কী বলবে?", ["May I go out?", "Go out!", "I go out.", "Out me."]], ["কেউ ‘Thank you’ বললে তুমি বলবে—", ["You're welcome.", "Thank you too much.", "Goodbye.", "Sit down."]]],
        practice: { title: "নিজে করি: ফাঁকা ঘরে শব্দ", text: true, ph: "লেখো", gen: () => pick([{ q: "<p>____ I come in?</p>", a: "May", steps: "May I come in?" }, { q: "<p>____ give me a pen.</p>", a: "Please", steps: "Please give me a pen." }, { q: "<p>Here you ____.</p>", a: "are", steps: "Here you are." }, { q: "<p>You're ____.</p>", a: "welcome", steps: "You're welcome." }, { q: "<p>Thank ____.</p>", a: "you", steps: "Thank you." }]) },
      },
    ],
    mistakes: [["আদেশে please না বলা", "Give me the book! না বলে বলি Please give me the book."], ["অনুমতি না নিয়ে ঢোকা", "দেরি হলে দরজায় দাঁড়িয়ে May I come in? বলি।"], ["You're welcome এর জায়গায় Thank you", "কেউ ধন্যবাদ দিলে আবার Thank you নয়, বলি You're welcome."], ["নির্দেশনার ক্রম উল্টে ফেলা", "আগে Take out your pencil, তারপর Draw — ক্রম মেনে কাজ করি।"]],
    final: [
      ["সহজ", "‘Sit down.’ মানে—", ["বসো", "দাঁড়াও", "এসো", "যাও"]],
      ["সহজ", "‘বই খোলো’ ইংরেজিতে—", ["Open your book.", "Close your book.", "Read your book.", "Give your book."]],
      ["সহজ", "‘Please’ শব্দটি কেন বলি?", ["ভদ্রভাবে অনুরোধ করতে", "রাগ দেখাতে", "বিদায় নিতে", "নাম বলতে"]],
      ["সহজ", "‘Listen.’ শুনলে কী করবে?", ["মন দিয়ে শুনব", "দৌড়াব", "লিখব", "ঘুমাব"]],
      ["মাঝারি", "দেরিতে ক্লাসে পৌঁছে কী বলবে?", ["May I come in?", "May I go out?", "Come here.", "Sit down."]],
      ["মাঝারি", "বন্ধু তোমাকে রাবার দিলে তুমি বলবে—", ["Thank you.", "You're welcome.", "Here you are.", "Please."]],
      ["মাঝারি", "‘Here you are.’ কখন বলি?", ["কাউকে কিছু দেওয়ার সময়", "কিছু চাওয়ার সময়", "বিদায়ের সময়", "ঘুমের আগে"]],
      ["মাঝারি", "‘Colour it green.’ মানে—", ["এটি সবুজ রং করো", "সবুজ কলম আনো", "এটি সবুজ নয়", "সবুজ মুছে দাও"]],
      ["মাঝারি", "সবচেয়ে ভদ্র অনুরোধ কোনটি?", ["Please give me a pencil.", "Give me pencil.", "Pencil!", "You give pencil."]],
      ["চ্যালেঞ্জ", "শিক্ষক বললেন: ‘Take out your pencil. Draw a box.’ প্রথমে কী করবে?", ["পেনসিল বের করব", "বাক্স আঁকব", "বই বন্ধ করব", "হাত তুলব"]],
      ["চ্যালেঞ্জ", "শব্দ সাজাও: I / may / out / go", ["May I go out?", "I may go out?", "Go I may out?", "Out may I go?"]],
      ["চ্যালেঞ্জ", "Mitu: ‘Thank you.’ Tia: ‘____’", ["You're welcome.", "Thank you.", "Please.", "May I?"]],
    ],
    need: 10,
    can: ["১০টি শ্রেণিকক্ষ-আদেশ বুঝে পালন করতে পারি", "দুই ধাপের নির্দেশনা মানতে পারি", "Please দিয়ে অনুরোধ করতে পারি", "May I … ? দিয়ে অনুমতি চাইতে পারি", "Thank you আর You're welcome ঠিক জায়গায় বলতে পারি"],
    sheet: (lv) => { const L1 = CMD.map(([e, b]) => [`ইংরেজিতে লেখো: ${b}`, e]), L2 = [["____ I come in?", "May"], ["Please ____ me a pen.", "give"], ["You're ____.", "welcome"], ["Draw a ____. (বৃত্ত)", "circle"], ["____ your name. (লেখো)", "Write"], ["____ it yellow. (রং করো)", "Colour"], ["Take ____ your pencil. (বের করো)", "out"], ["Here you ____.", "are"], ["May I go ____? (বাইরে)", "out"], ["Look ____ the board.", "at"], ["____ your hand. (তোলো)", "Raise"]], L3 = [["অর্থ লেখো: May I go out?", "আমি কি বাইরে যেতে পারি?"], ["সাজিয়ে লেখো: book / open / your", "Open your book."], ["Mitu: Here you are. Roni: ____", "Thank you."], ["ইংরেজিতে লেখো: অনুগ্রহ করে বসো।", "Sit down, please."], ["ইংরেজিতে লেখো: আমি কি ভেতরে আসতে পারি?", "May I come in?"], ["সাজিয়ে লেখো: me / give / please / a pen", "Please give me a pen."], ["অর্থ লেখো: Colour it red.", "এটি লাল রং করো।"], ["Roni: Thank you. Tia: ____", "You're welcome."], ["ইংরেজিতে লেখো: বোর্ডের দিকে তাকাও।", "Look at the board."], ["দুই ধাপের একটি নির্দেশনা লেখো (Take out … Draw …)।", "Take out your pencil. Draw a circle."]]; const x = pick(lv === 1 ? L1 : lv === 2 ? L2 : L3); return { q: x[0], a: x[1] }; },
    plan: [["দিন ১", "পাঠ ১: আদেশ ১–৫", "‘Simon says’ ধরনের খেলা: আদেশ শুনে কাজ।"], ["দিন ২", "পাঠ ১: আদেশ ৬–১০", "অভিভাবক আদেশ দেবেন, শিশু পালন করবে; তারপর উল্টো।"], ["দিন ৩", "পাঠ ২: নির্দেশনা", "Draw / Colour দিয়ে ছবি আঁকার নির্দেশ দিন।"], ["দিন ৪", "পাঠ ৩: অনুরোধ", "খাবার টেবিলে Please give me … বলার অভ্যাস।"], ["দিন ৫", "খাতার অনুশীলনী + চূড়ান্ত যাচাই", "ভুল বাক্যগুলো 🔊 শুনে আবার বলা।"]],
    tips: ["আদেশ শেখার সবচেয়ে ভালো উপায় <b>অভিনয়</b>: শুনে সাথে সাথে কাজ করা।", "বাড়িতে আপনি নিজেও Please, Thank you ব্যবহার করুন — শিশু দেখে শেখে।", "এক দিনে ৫টির বেশি নতুন বাক্য নয়।"],
  };

  R.add("c2-english-1", u1);
  R.add("c2-english-2", u2);
  R.add("c2-english-3", u3);
})();

/* খুদে পাঠশালা · আমার বই — ৩য় শ্রেণি English for Today, Unit 1–3।
   ইউনিটের বিষয় ও ক্রম NCTB পাঠ্যবই (২০২৬) অনুসারে; সংলাপ, ছড়া, চরিত্র, ছবি, খেলা ও প্রশ্ন প্রশ্নপাঠের নিজস্ব। */
(() => {
  const R = window.JBR; if (!R) return;
  const { bn, rnd, pick, wordsEn, kid, bubble, scene, say, talk, chips } = R;
  const numGrid = (a, b) => `<div class="jb-wordgrid">${Array.from({ length: b - a + 1 }, (_, i) => say(wordsEn(a + i), `<b>${a + i}</b> ${wordsEn(a + i)}`)).join("")}</div>`;
  const numPractice = (a, b) => ({ title: "নিজে করি: কথায় লেখা সংখ্যা অঙ্কে লেখো", ph: "যেমন 47", gen: () => { const n = rnd(a, b); return { q: `<p class="jb-big">${wordsEn(n)}</p>`, a: n, steps: `${wordsEn(n)} = ${n} (${bn(n)})` }; } });

  /* =================== Unit 1 =================== */
  const HERO1 = scene("নতুন বছরের প্রথম দিনে শ্রেণিকক্ষে ফাতিহা আর সঞ্জয় পরিচিত হচ্ছে", `
    <rect y="220" width="560" height="80" fill="#e9d8b8"/><rect x="330" y="30" width="200" height="110" rx="10" fill="#2f5d3a"/><text x="430" y="95" text-anchor="middle" font-size="26" font-weight="800" fill="#fff" font-family="system-ui,sans-serif">Welcome!</text>
    ${kid(150, 176, "#d6337f", true, .95)}${kid(270, 176, "#24578f", false, .95)}
    ${bubble(40, 50, 210, "Hello! I'm Lina.", "#d6337f")}${bubble(190, 100, 200, "Hi! I'm Sajib.", "#24578f")}`, "#fff2f8");

  const u1 = {
    en: true,
    hero: { scene: HERO1, hello: "নতুন ক্লাস, নতুন বন্ধু! চলো, শুভেচ্ছা দিই, নিজের ও বন্ধুর পরিচয় দিই, বিদায় নিই — আর ১ থেকে ৩০ পর্যন্ত সংখ্যা কথায় লিখি।" },
    outcomes: ["সময় ও মানুষ বুঝে শুভেচ্ছা জানাতে ও উত্তর দিতে পারব", "নাম, শ্রেণি, স্কুল, বয়স ও প্রিয় জিনিস বলে নিজের পরিচয় দিতে পারব", "This is my friend … বলে অন্য কাউকে পরিচয় করিয়ে দিতে পারব", "বিভিন্ন উপায়ে বিদায় নিতে পারব", "১–৩০ পর্যন্ত সংখ্যা ইংরেজিতে বলতে এবং ১১–২০ কথায় বানান করে লিখতে পারব"],
    time: "মোট ৬ দিন, রোজ ১৫–২০ মিনিট",
    before: "২য় শ্রেণির Greetings ও Numbers 1–30",
    warmup: [["‘How are you?’ এর উত্তর—", ["I'm good, thanks.", "My name is Lina.", "I am in Class Three.", "Goodbye."]], ["২০ ইংরেজিতে—", ["twenty", "twelve", "two", "thirty"]], ["বিকেলে কী বলে শুভেচ্ছা জানাই?", ["Good afternoon.", "Good morning.", "Good night.", "Good day night."]]],
    lessons: [
      {
        title: "Hello and greetings",
        think: ["‘How are you?’ এর উত্তর কি সবসময় ‘I'm fine’?", "না, আরও উপায় আছে: <b>I'm good, thanks.</b> / <b>I'm very well.</b> / <b>Not bad.</b> উত্তর দিয়ে উল্টো জিজ্ঞেস করি: <b>And you?</b>"],
        html: `${talk("শুনি আর বলি: প্রথম দিন", [["Lina", "Good morning! What's your name?", "শুভ সকাল! তোমার নাম কী?"], ["Sajib", "Good morning. My name's Sajib.", "শুভ সকাল। আমার নাম সজীব।"], ["Lina", "How are you, Sajib?", "কেমন আছ, সজীব?"], ["Sajib", "I'm good, thanks. And you?", "ভালো আছি, ধন্যবাদ। আর তুমি?"], ["Lina", "I'm very well.", "আমি খুব ভালো আছি।"]])}
          <ul class="jb-facts"><li><b>My name's</b> = My name is (ছোট করে বলা)</li><li><b>I'm</b> = I am, <b>What's</b> = What is</li></ul>`,
        mcq: [["‘My name's Sajib.’ এর পুরো রূপ—", ["My name is Sajib.", "My names Sajib.", "My name was Sajib.", "My name are Sajib."]], ["উত্তর দিয়ে উল্টো জিজ্ঞেস করতে কী বলি?", ["And you?", "Goodbye.", "Thank you.", "Hello."]]],
      },
      {
        title: "Introducing myself: নিজের পরিচয়",
        think: ["নিজের পরিচয়ে নাম ছাড়া আর কী কী বলা যায়?", "শ্রেণি, স্কুল, বয়স, কোথায় থাকি, কী ভালোবাসি। যেমন: <b>I read in Class Three. I live in Rajshahi. I like football.</b>"],
        html: `<div class="jb-example"><h3>নমুনা পরিচয় (প্রশ্নপাঠের)</h3><p>${say("Hello! My name is Lina Akter.")}<br>${say("I am eight years old.")}<br>${say("I read in Class Three at Shapla Primary School.")}<br>${say("I live in Bogura.")}<br>${say("I like drawing and reading stories.")}</p></div>
          <div class="jb-two"><div><h3>প্রশ্ন</h3><p>${say("What's your name?")}<br>${say("How old are you?")}<br>${say("Which class do you read in?")}<br>${say("Where do you live?")}<br>${say("What do you like?")}</p></div><div><h3>উত্তরের ছক</h3><p>My name is ____.<br>I am ____ years old.<br>I read in Class ____.<br>I live in ____.<br>I like ____.</p></div></div>`,
        mcq: [["‘Where do you live?’ প্রশ্নের উত্তর কোনটি?", ["I live in Khulna.", "I like mango.", "I am nine.", "I read in Class Three."]], ["‘আমি ছবি আঁকতে ভালোবাসি’ ইংরেজিতে—", ["I like drawing.", "I live drawing.", "I am drawing.", "Drawing me like."]]],
        practice: { title: "নিজে করি: ফাঁকা ঘরে শব্দ", text: true, ph: "লেখো", gen: () => pick([{ q: "<p>I ____ in Class Three.</p>", a: "read", steps: "I read in Class Three." }, { q: "<p>I ____ in Sylhet. (থাকি)</p>", a: "live", steps: "I live in Sylhet." }, { q: "<p>I ____ football. (পছন্দ করি)</p>", a: "like", steps: "I like football." }, { q: "<p>____ old are you?</p>", a: "How", steps: "How old are you?" }, { q: "<p>____ do you live?</p>", a: "Where", steps: "Where do you live?" }]) },
      },
      {
        title: "Introducing someone: অন্যকে পরিচয় করিয়ে দেওয়া",
        think: ["নতুন বন্ধুকে মায়ের সাথে পরিচয় করিয়ে দিতে কী বলবে?", "<b>Mother, this is my friend Sajib.</b> মা বলবেন <b>Nice to meet you, Sajib.</b>"],
        html: `${talk("শুনি আর বলি: বাড়িতে নতুন বন্ধু", [["Lina", "Mother, this is my friend Sajib.", "মা, এ আমার বন্ধু সজীব।"], ["Mother", "Hello, Sajib. Nice to meet you.", "হ্যালো, সজীব। তোমার সাথে পরিচিত হয়ে ভালো লাগল।"], ["Sajib", "Nice to meet you too.", "আমারও ভালো লাগল।"], ["Lina", "He reads in my class. He likes cricket.", "সে আমার ক্লাসে পড়ে। সে ক্রিকেট পছন্দ করে।"]])}
          <ul class="jb-facts"><li>ছেলের কথা বললে <b>He</b>, মেয়ের কথা বললে <b>She</b>।</li><li>He/She এর পরে কাজের শব্দে <b>s</b> যোগ হয়: He read<b>s</b>, She like<b>s</b>, He live<b>s</b>।</li></ul>`,
        mcq: [["মেয়ে বন্ধুর কথা বলতে—", ["She likes music.", "He likes music.", "She like music.", "Her likes music."]], ["‘This is my friend Tia.’ মানে—", ["এ আমার বন্ধু টিয়া", "টিয়া আমার বোন", "আমি টিয়া", "টিয়া এখানে নেই"]]],
        practice: { title: "নিজে করি: ঠিক শব্দটি লেখো", text: true, ph: "লেখো", gen: () => pick([{ q: "<p>Rafi is my friend. ____ likes cricket. (He/She)</p>", a: "He", steps: "Rafi ছেলে, তাই He।" }, { q: "<p>Nila is my friend. ____ reads in Class Three. (He/She)</p>", a: "She", steps: "Nila মেয়ে, তাই She।" }, { q: "<p>She ____ in Dhaka. (live/lives)</p>", a: "lives", steps: "She এর পরে lives।" }, { q: "<p>He ____ mangoes. (like/likes)</p>", a: "likes", steps: "He এর পরে likes।" }, { q: "<p>____ is my friend Sumi.</p>", a: "This", steps: "This is my friend …" }]) },
      },
      {
        title: "Goodbye: বিদায়ের নানা উপায়",
        think: ["বন্ধুর বাড়ি থেকে চলে আসার সময় কী কী বলা যায়?", "<b>Goodbye!</b> <b>See you later.</b> <b>See you at school.</b> <b>Have a nice day!</b> বড়োদের বলি: <b>Thank you. Goodbye.</b>"],
        html: `${chips([["Goodbye", "বিদায়"], ["Bye-bye", "টাটা"], ["See you later", "পরে দেখা হবে"], ["See you at school", "স্কুলে দেখা হবে"], ["Have a nice day", "দিনটা ভালো কাটুক"], ["Good night", "শুভ রাত্রি"]])}
          ${talk("শুনি আর বলি: বিদায়", [["Sajib", "Thank you, Aunty. Goodbye.", "ধন্যবাদ, আন্টি। বিদায়।"], ["Mother", "Goodbye, Sajib. Come again.", "বিদায়, সজীব। আবার এসো।"], ["Lina", "See you at school!", "স্কুলে দেখা হবে!"]])}`,
        mcq: [["‘Have a nice day!’ মানে—", ["দিনটা ভালো কাটুক", "শুভ রাত্রি", "আবার এসো", "কাল দেখা হবে"]], ["রাতে বিদায় নিতে—", ["Good night.", "Good morning.", "Good afternoon.", "Hello."]]],
      },
      {
        title: "Numbers 1–30 আর ১১–২০ কথায় বানান",
        think: ["‘eleven’ আর ‘twelve’ এর বানান কি অন্যগুলোর মতো -teen দিয়ে?", "না, এ দুটি আলাদা: <b>eleven (১১), twelve (১২)</b>। ১৩ থেকে ১৯ এর শেষে <b>-teen</b>।"],
        html: `${numGrid(1, 30)}<div class="jb-example"><h3>বানানে সাবধান</h3><p><b>three → thirteen</b> (three নয়, thir-)<br><b>five → fifteen</b> (five নয়, fif-)<br><b>eight → eighteen</b> (একটি t)<br><b>four → fourteen</b>, কিন্তু <b>forty</b> (৪০ এ u নেই)</p></div>`,
        mcq: [["১৫ এর সঠিক বানান—", ["fifteen", "fiveteen", "fiften", "fifty"]], ["‘eighteen’ কোন সংখ্যা?", ["18", "80", "8", "81"]]],
        practice: numPractice(11, 30),
      },
    ],
    mistakes: [["He/She গুলিয়ে ফেলা", "ছেলের জন্য He, মেয়ের জন্য She।"], ["He/She এর পরে s ভুলে যাওয়া", "He likes, She lives — s দিতে হবে। কিন্তু I like, You live।"], ["fiveteen, threeteen লেখা", "fifteen, thirteen — বানান আলাদা।"], ["বড়োদের Bye বলা", "বড়োদের সাথে Goodbye বা Thank you, goodbye বলা ভালো।"]],
    final: [
      ["সহজ", "‘I'm’ এর পুরো রূপ—", ["I am", "I is", "I are", "I was"]],
      ["সহজ", "‘twelve’ কোন সংখ্যা?", ["12", "20", "2", "21"]],
      ["সহজ", "নিজের শ্রেণি বলতে—", ["I read in Class Three.", "I live in Class Three.", "I like Class Three.", "My Class Three."]],
      ["সহজ", "‘See you later.’ মানে—", ["পরে দেখা হবে", "এখন দেখো", "শুভ সকাল", "আবার বলো"]],
      ["মাঝারি", "বন্ধুকে বাবার সাথে পরিচয় করাতে—", ["Father, this is my friend Rafi.", "Father, I am Rafi.", "Rafi, this is me.", "Father is my friend."]],
      ["মাঝারি", "Nila is my friend. ____ likes singing.", ["She", "He", "It", "They"]],
      ["মাঝারি", "He ____ in Chattogram.", ["lives", "live", "living", "to live"]],
      ["মাঝারি", "১৩ এর সঠিক বানান—", ["thirteen", "threeteen", "thirty", "thirten"]],
      ["মাঝারি", "‘How old are you?’ এর উত্তর—", ["I am nine years old.", "I am fine.", "I live in Pabna.", "My name is Nine."]],
      ["চ্যালেঞ্জ", "নিচের কোনটি পুরোপুরি সঠিক বাক্য?", ["She reads in Class Three.", "She read in Class Three.", "She reads in class three", "she reads in Class Three."], "She এর পরে reads; Class Three বড়ো হাতে; বাক্যের শুরু বড়ো হাতে, শেষে দাঁড়ি।"],
      ["চ্যালেঞ্জ", "twenty-nine এর পরের সংখ্যা কথায়—", ["thirty", "twenty-ten", "thirteen", "forty"]],
      ["চ্যালেঞ্জ", "শব্দ সাজাও: do / where / live / you", ["Where do you live?", "Do where you live?", "You live where do?", "Where you do live?"]],
    ],
    need: 10,
    can: ["সময় বুঝে শুভেচ্ছা দিতে ও উত্তর দিতে পারি", "৫টি তথ্যসহ নিজের পরিচয় দিতে পারি", "কাউকে This is my friend … বলে পরিচয় করাতে পারি", "He/She ঠিকভাবে ব্যবহার করতে পারি", "নানাভাবে বিদায় নিতে পারি", "১–৩০ বলতে এবং ১১–২০ বানান করে লিখতে পারি"],
    sheet: (lv) => { if (lv === 1) { const n = rnd(11, 20); return { q: `${n} = ____ (কথায়)`, a: wordsEn(n) }; } if (lv === 2) return pick([{ q: "Rina is my friend. ____ likes reading.", a: "She" }, { q: "He ____ in Class Three. (read)", a: "reads" }, { q: "____ do you live?", a: "Where" }, { q: "Mother, ____ is my friend Rafi.", a: "this" }, { q: "See you ____ school.", a: "at" }, { q: "She ____ in Barishal. (live)", a: "lives" }, { q: "I'm good, thanks. And ____?", a: "you" }, { q: "____ old are you?", a: "How" }, { q: "Tamal is my friend. ____ likes cricket.", a: "He" }, { q: "Have a nice ____!", a: "day" }, { q: "Which ____ do you read in?", a: "class" }]); return pick([{ q: "নিজের সম্পর্কে ৩টি বাক্য লেখো (নাম, শ্রেণি, পছন্দ)।", a: "যেমন: My name is …. I read in Class Three. I like …." }, { q: "ইংরেজিতে লেখো: সে (ছেলে) রংপুরে থাকে।", a: "He lives in Rangpur." }, { q: "ইংরেজিতে লেখো: তোমার সাথে পরিচিত হয়ে ভালো লাগল।", a: "Nice to meet you." }, { q: "সাজিয়ে লেখো: live / where / you / do", a: "Where do you live?" }, { q: "ইংরেজিতে লেখো: সে (মেয়ে) গান পছন্দ করে।", a: "She likes singing / music." }, { q: "বন্ধুকে বাবার সাথে পরিচয় করিয়ে একটি বাক্য লেখো।", a: "Father, this is my friend …." }, { q: "অর্থ লেখো: Which class do you read in?", a: "তুমি কোন শ্রেণিতে পড়ো?" }, { q: "ইংরেজিতে লেখো: স্কুলে দেখা হবে।", a: "See you at school." }, { q: "১৪, ১৬, ১৮ ইংরেজিতে কথায় লেখো।", a: "fourteen, sixteen, eighteen" }, { q: "ঠিক করে লেখো: she like mango", a: "She likes mangoes." }]); },
    plan: [["দিন ১", "পাঠ ১: Hello ও শুভেচ্ছা", "প্রতিদিন সকালে ইংরেজিতে কুশল জিজ্ঞেস।"], ["দিন ২", "পাঠ ২: নিজের পরিচয়", "৫টি বাক্যে নিজের পরিচয় খাতায় লিখে পড়া।"], ["দিন ৩", "পাঠ ৩: অন্যকে পরিচয় করানো", "পরিবারের সদস্যদের He/She দিয়ে পরিচয় দেওয়া।"], ["দিন ৪", "পাঠ ৪ ও ৫: বিদায় ও সংখ্যা", "১১–২০ বানান খাতায় তিনবার।"], ["দিন ৫", "পাঠ ৫: ১–৩০ পুনরালোচনা", "ঘরের জিনিস ইংরেজিতে গোনা।"], ["দিন ৬", "খাতার অনুশীলনী + চূড়ান্ত যাচাই", "ভুল বানানগুলোর তালিকা বানিয়ে দেয়ালে টাঙানো।"]],
    tips: ["প্রতিদিন <b>একটি ছোট সংলাপ অভিনয়</b> করুন — শিশু একটি চরিত্র, আপনি অন্যটি।", "He/She এর পরে s — এ নিয়ম বারবার উদাহরণে দেখান, মুখস্থ করাবেন না।", "নতুন শব্দ <b>জোরে বলে, তারপর লিখে</b> শেখা সবচেয়ে কার্যকর।"],
  };

  /* =================== Unit 2 =================== */
  const HERO2 = scene("একটি হাসিখুশি পরিবার: দাদা-দাদি, বাবা-মা আর দুই ভাইবোন বারান্দায়", `
    <rect y="220" width="560" height="80" fill="#cfe8b0"/><rect x="20" y="40" width="520" height="190" rx="14" fill="#fff6e0"/><path d="M10 50 L280 0 L550 50Z" fill="#d1913c"/>
    ${kid(80, 150, "#8a8a8a", false, 1)}${kid(160, 150, "#b06ab3", true, 1)}${kid(250, 145, "#24578f", false, 1.08)}${kid(340, 145, "#e94e3c", true, 1.05)}${kid(420, 176, "#2f9e62", false, .8)}${kid(490, 176, "#f6b81f", true, .8)}
    ${bubble(170, 12, 220, "This is my family!", "#d6337f")}`, "#fff9f2");

  const FAM = [["grandfather", "দাদা/নানা"], ["grandmother", "দাদি/নানি"], ["father", "বাবা"], ["mother", "মা"], ["brother", "ভাই"], ["sister", "বোন"], ["uncle", "চাচা/মামা"], ["aunt", "চাচি/মামি/খালা"], ["cousin", "চাচাতো/মামাতো ভাইবোন"]];
  const u2 = {
    en: true,
    hero: { scene: HERO2, hello: "বন্ধুর সাথে গল্প করি, পরিবারের সদস্যদের পরিচয় দিই, প্রিয় বন্ধুর কথা লিখি — আর ৩১ থেকে ৭০ পর্যন্ত ইংরেজি সংখ্যা শিখি।" },
    outcomes: ["বন্ধুর সাথে ছোট কথোপকথন চালাতে পারব (কী পছন্দ, কী করো)", "পরিবারের সদস্যদের ইংরেজি নাম বলতে ও তাদের পরিচয় দিতে পারব", "his/her ব্যবহার করে কারও নাম, কাজ ও পছন্দ বলতে পারব", "প্রিয় বন্ধু সম্পর্কে ৪–৫টি বাক্য বলতে ও লিখতে পারব", "৩১ থেকে ৭০ পর্যন্ত সংখ্যা ইংরেজিতে বলতে ও পড়তে পারব"],
    time: "মোট ৬ দিন, রোজ ১৫–২০ মিনিট",
    before: "Unit 1 এর পরিচয় দেওয়া আর He/She",
    warmup: [["‘mother’ মানে—", ["মা", "বাবা", "বোন", "দাদি"]], ["Rafi is a boy. ____ is my friend.", ["He", "She", "It", "We"]], ["৩০ ইংরেজিতে—", ["thirty", "thirteen", "three", "forty"]]],
    lessons: [
      {
        title: "Talking with friends: বন্ধুর সাথে কথা",
        think: ["বন্ধুর প্রিয় খেলা জানতে কী জিজ্ঞেস করবে?", "<b>What is your favourite game?</b> বন্ধু বলবে <b>My favourite game is football.</b>"],
        html: `${talk("শুনি আর বলি: টিফিনের সময়", [["Sajib", "What is your favourite game, Lina?", "লিনা, তোমার প্রিয় খেলা কী?"], ["Lina", "My favourite game is badminton. And yours?", "আমার প্রিয় খেলা ব্যাডমিন্টন। আর তোমার?"], ["Sajib", "I like football. Do you like mangoes?", "আমি ফুটবল পছন্দ করি। তুমি কি আম পছন্দ করো?"], ["Lina", "Yes, I do. I love mangoes!", "হ্যাঁ। আমি আম খুব ভালোবাসি!"]])}
          <ul class="jb-facts"><li><b>Do you like …?</b> → উত্তর: <b>Yes, I do.</b> / <b>No, I don't.</b></li><li><b>favourite</b> = সবচেয়ে প্রিয়</li></ul>`,
        mcq: [["‘Do you like rice?’ এর হ্যাঁ-সূচক উত্তর—", ["Yes, I do.", "Yes, I am.", "Yes, I like do.", "Yes, it is."]], ["‘favourite’ মানে—", ["সবচেয়ে প্রিয়", "সবচেয়ে বড়ো", "নতুন", "পুরোনো"]]],
      },
      {
        title: "My family: আমার পরিবার",
        think: ["বাবার বাবাকে ইংরেজিতে কী বলে?", "<b>grandfather</b>। বাবার মা <b>grandmother</b>।"],
        html: `<div class="jb-wordgrid">${FAM.map(([e, b]) => say(e, `<b>${e}</b><i class="jb-gl">${b}</i>`)).join("")}</div>
          <div class="jb-example"><h3>পরিবারের পরিচয় (প্রশ্নপাঠের নমুনা)</h3><p>${say("This is my family. There are five members in my family.")}<br>${say("My father is a farmer. His name is Abdul Karim.")}<br>${say("My mother is a teacher. Her name is Rahela Begum.")}<br>${say("I have a little sister. Her name is Mim.")}<br>${say("We love each other.")}</p></div>
          <ul class="jb-facts"><li>ছেলের/পুরুষের জিনিস বা নাম: <b>his</b> (তার)</li><li>মেয়ের/নারীর জিনিস বা নাম: <b>her</b> (তার)</li></ul>`,
        mcq: [["My mother is a nurse. ____ name is Salma.", ["Her", "His", "She", "He"]], ["‘ভাই’ ইংরেজিতে—", ["brother", "sister", "uncle", "father"]]],
        practice: { title: "নিজে করি: his না her?", text: true, ph: "his বা her", gen: () => pick([{ q: "<p>My father is a doctor. ____ name is Karim.</p>", a: "His", steps: "বাবা পুরুষ → His" }, { q: "<p>My sister is five. ____ name is Mim.</p>", a: "Her", steps: "বোন মেয়ে → Her" }, { q: "<p>My grandmother likes flowers. ____ garden is big.</p>", a: "Her", steps: "দাদি নারী → Her" }, { q: "<p>My brother has a bicycle. ____ bicycle is red.</p>", a: "His", steps: "ভাই ছেলে → His" }]) },
      },
      {
        title: "My friend: আমার প্রিয় বন্ধু",
        think: ["প্রিয় বন্ধুকে নিয়ে ৪টি বাক্য বলতে হলে কী কী বলবে?", "নাম, কোথায় পড়ে, কেমন মানুষ, কী পছন্দ করে, তোমরা একসাথে কী করো।"],
        html: `<div class="jb-example"><h3>নমুনা অনুচ্ছেদ (প্রশ্নপাঠের)</h3><p>${say("My best friend is Tamal.")} ${say("He reads in Class Three with me.")} ${say("He is kind and helpful.")} ${say("He likes drawing and playing cricket.")} ${say("We go to school together.")}</p></div>
          <ol class="jb-rules"><li>প্রথম বাক্যে নাম: <i>My best friend is …</i></li><li>তারপর সে কোথায় পড়ে/থাকে।</li><li>সে কেমন: kind (দয়ালু), helpful (সাহায্যকারী), honest (সৎ), funny (মজার)।</li><li>সে কী পছন্দ করে, তোমরা একসাথে কী করো।</li></ol>`,
        mcq: [["‘He is kind.’ মানে—", ["সে দয়ালু", "সে লম্বা", "সে রাগী", "সে ছোট"]], ["‘We go to school together.’ এ together মানে—", ["একসাথে", "একা", "দেরিতে", "দ্রুত"]]],
      },
      {
        title: "Numbers 31–70",
        think: ["৪০ এর বানান কি ‘fourty’?", "না, ৪০ = <b>forty</b> (u নেই)। ৫০ = <b>fifty</b>, ৬০ = <b>sixty</b>, ৭০ = <b>seventy</b>।"],
        html: `${numGrid(31, 70)}<ul class="jb-facts"><li>দশের ঘরের নাম + এককের নাম, মাঝে হাইফেন: 47 = forty-seven</li><li>thirty, forty, fifty, sixty, seventy — সবগুলোর শেষে <b>-ty</b></li></ul>`,
        mcq: [["৫৮ ইংরেজিতে—", ["fifty-eight", "eighty-five", "fifteen-eight", "fiveeight"]], ["‘sixty-three’ কোন সংখ্যা?", ["63", "36", "603", "13"]]],
        practice: numPractice(31, 70),
      },
    ],
    mistakes: [["his/her গুলিয়ে ফেলা", "his পুরুষের জন্য, her নারীর জন্য — জিনিসটি কার, তা দেখে নয়।"], ["Do you like…? এর উত্তরে Yes, I am", "Do দিয়ে প্রশ্ন হলে উত্তর Yes, I do / No, I don't।"], ["fourty লেখা", "৪০ এর বানান forty।"], ["সংখ্যায় হাইফেন বাদ", "forty seven নয়, forty-seven।"]],
    final: [
      ["সহজ", "‘sister’ মানে—", ["বোন", "ভাই", "মা", "খালা"]],
      ["সহজ", "৩৫ ইংরেজিতে—", ["thirty-five", "fifty-three", "thirteen-five", "three-five"]],
      ["সহজ", "‘Do you like fish?’ এর না-সূচক উত্তর—", ["No, I don't.", "No, I am not.", "No, I like.", "No, it is."]],
      ["সহজ", "মায়ের মা কে ইংরেজিতে কী বলি?", ["grandmother", "aunt", "sister", "grandfather"]],
      ["মাঝারি", "My uncle is a driver. ____ car is white.", ["His", "Her", "He", "She"]],
      ["মাঝারি", "‘forty’ কোন সংখ্যা?", ["40", "14", "4", "44"]],
      ["মাঝারি", "‘সে (মেয়ে) সাহায্যকারী’ ইংরেজিতে—", ["She is helpful.", "He is helpful.", "She helpful.", "Her is helpful."]],
      ["মাঝারি", "বন্ধুর প্রিয় রং জানতে—", ["What is your favourite colour?", "What colour are you?", "Where is your colour?", "How colour do you like?"]],
      ["মাঝারি", "৬৯ এর পরের সংখ্যা—", ["seventy", "sixty-ten", "seventeen", "sixty"]],
      ["চ্যালেঞ্জ", "নিচের কোন বাক্যে ভুল আছে?", ["My sister is six. His name is Mim.", "My father is a farmer.", "Her name is Rahela.", "We love each other."], "বোনের জন্য her হবে, his নয়।"],
      ["চ্যালেঞ্জ", "fifty + ten = ?", ["sixty", "fifteen", "fifty-ten", "seventy"]],
      ["চ্যালেঞ্জ", "শব্দ সাজাও: best / my / is / friend / Tamal", ["My best friend is Tamal.", "Tamal is friend my best.", "Best my friend is Tamal.", "My friend best is Tamal."]],
    ],
    need: 10,
    can: ["বন্ধুর পছন্দ জিজ্ঞেস করে উত্তর দিতে পারি", "Yes, I do / No, I don't ঠিকভাবে বলতে পারি", "পরিবারের ৯টি সম্পর্কের ইংরেজি নাম বলতে পারি", "his/her ঠিকভাবে ব্যবহার করতে পারি", "প্রিয় বন্ধুকে নিয়ে ৪–৫টি বাক্য বলতে পারি", "৩১–৭০ ইংরেজিতে পড়তে ও বলতে পারি"],
    sheet: (lv) => { if (lv === 1) { if (Math.random() < .5) { const [e, b] = pick(FAM); return { q: `ইংরেজিতে লেখো: ${b}`, a: e }; } return pick([{ q: "Do you like rice? Yes, I ____.", a: "do" }, { q: "Do you like tea? No, I ____.", a: "don't" }, { q: "What is your ____ game? (প্রিয়)", a: "favourite" }, { q: "He is ____. (দয়ালু)", a: "kind" }, { q: "We go to school ____. (একসাথে)", a: "together" }, { q: "There ____ five members in my family.", a: "are" }]); } if (lv === 2) { const n = rnd(31, 70); return pick([{ q: `${n} = ____ (কথায়)`, a: wordsEn(n) }, { q: "My aunt is a doctor. ____ name is Lily.", a: "Her" }, { q: "Do you like milk? Yes, I ____.", a: "do" }]); } return pick([{ q: "প্রিয় বন্ধু সম্পর্কে ৪টি বাক্য লেখো।", a: "যেমন: My best friend is …. He/She reads in …. He/She is …. We …." }, { q: "তোমার পরিবারের সদস্যদের ৪টি বাক্যে পরিচয় দাও।", a: "যেমন: There are … members in my family. My father is …." }, { q: "ঠিক করে লেখো: My sister is five. His name is Mim.", a: "My sister is five. Her name is Mim." }, { q: "ইংরেজিতে লেখো: আমার বাবা একজন কৃষক।", a: "My father is a farmer." }, { q: "অর্থ লেখো: We love each other.", a: "আমরা একে অপরকে ভালোবাসি।" }, { q: "বন্ধুর প্রিয় খাবার জানতে একটি প্রশ্ন লেখো।", a: "What is your favourite food?" }, { q: "৪৪, ৫৫, ৬৬ ইংরেজিতে কথায় লেখো।", a: "forty-four, fifty-five, sixty-six" }, { q: "ইংরেজিতে লেখো: তার (মেয়ের) নাম রিমা।", a: "Her name is Rima." }, { q: "সাজিয়ে লেখো: is / helpful / he / and / kind", a: "He is kind and helpful." }, { q: "ইংরেজিতে লেখো: আমার একটি ছোট ভাই আছে।", a: "I have a little brother." }]); },
    plan: [["দিন ১", "পাঠ ১: বন্ধুর সাথে কথা", "খাবার টেবিলে Do you like …? খেলা।"], ["দিন ২", "পাঠ ২: পরিবারের শব্দ", "পরিবারের ছবি দেখিয়ে ইংরেজিতে সম্পর্ক বলা।"], ["দিন ৩", "পাঠ ২: his/her", "বাড়ির জিনিস দেখিয়ে This is his/her … বলা।"], ["দিন ৪", "পাঠ ৩: প্রিয় বন্ধুর অনুচ্ছেদ", "খাতায় ৪–৫ বাক্য লিখে জোরে পড়া।"], ["দিন ৫", "পাঠ ৪: ৩১–৭০", "টাকা বা ডিম গুনে ইংরেজিতে বলা।"], ["দিন ৬", "খাতার অনুশীলনী + চূড়ান্ত যাচাই", "his/her এর ভুলগুলো আবার অনুশীলন।"]],
    tips: ["পরিবারের <b>আসল ছবি</b> দিয়ে শেখালে শিশু দ্রুত মনে রাখে।", "অনুচ্ছেদ মুখস্থ করাবেন না; নমুনা দেখে <b>নিজের বন্ধুকে নিয়ে</b> লিখতে দিন।", "একসাথে বেশি সংখ্যা নয় — প্রতিদিন দশটি করে।"],
  };

  /* =================== Unit 3 =================== */
  const HERO3 = scene("খেলার মাঠে শিক্ষক নির্দেশ দিচ্ছেন: Make a circle. Hold hands.", `
    <rect width="560" height="300" fill="#d6f0c4"/><ellipse cx="300" cy="200" rx="200" ry="70" fill="#bfe6a6" stroke="#7cbf5a" stroke-width="3"/>
    ${[0, 1, 2, 3, 4, 5].map((k) => { const a = k / 6 * Math.PI * 2; return kid(300 + Math.cos(a) * 150, 140 + Math.sin(a) * 40, ["#ef5b3b", "#3fa7e0", "#f6b81f", "#8f6cf0", "#2f9e62", "#d6337f"][k], k % 2 === 0, .6); }).join("")}
    ${kid(60, 160, "#24578f", false, .95)}${bubble(90, 30, 260, "Make a circle. Hold hands.", "#24578f")}`, "#eaf8e0");

  const u3 = {
    en: true,
    hero: { scene: HERO3, hello: "আদেশ শুনে কাজ করি, নিজে নির্দেশ দিই, ভদ্রভাবে অনুরোধ করি ও উত্তর দিই — আর ৭১ থেকে ৯০ পর্যন্ত সংখ্যা শিখি।" },
    outcomes: ["সহজ আদেশ শুনে পালন করতে এবং নিজে আদেশ দিতে পারব", "দুই-তিন ধাপের নির্দেশনা ক্রম মেনে পালন করতে ও দিতে পারব", "Can you … please? / Could you …? দিয়ে ভদ্রভাবে অনুরোধ করতে পারব", "অনুরোধের উত্তরে Sure / Of course / Sorry, I can't বলতে পারব", "৭১ থেকে ৯০ পর্যন্ত সংখ্যা ইংরেজিতে বলতে ও পড়তে পারব"],
    time: "মোট ৫ দিন, রোজ ১৫–২০ মিনিট",
    before: "২য় শ্রেণির শ্রেণিকক্ষের আদেশ (Stand up, Sit down…)",
    warmup: [["‘Open the window.’ মানে—", ["জানালা খোলো", "জানালা বন্ধ করো", "জানালা মোছো", "জানালার কাছে যাও"]], ["‘Thank you’ এর উত্তর—", ["You're welcome.", "Sorry.", "Please.", "Hello."]], ["৭০ ইংরেজিতে—", ["seventy", "seventeen", "seven", "sixty"]]],
    lessons: [
      {
        title: "Simple commands: সহজ আদেশ",
        think: ["‘Don't run in the classroom.’ — এটি কী ধরনের বাক্য?", "এটিও আদেশ, তবে নিষেধ করছে। কোনো কাজ করতে মানা করলে আগে <b>Don't</b> বসে।"],
        html: `${chips([["Line up.", "সারিতে দাঁড়াও।"], ["Make a circle.", "গোল হয়ে দাঁড়াও।"], ["Hold hands.", "হাত ধরো।"], ["Turn left.", "বাঁয়ে ঘোরো।"], ["Turn right.", "ডানে ঘোরো।"], ["Clap your hands.", "হাততালি দাও।"], ["Don't run.", "দৌড়াবে না।"], ["Don't make a noise.", "শব্দ করবে না।"]])}
          <ul class="jb-facts"><li>আদেশ বাক্য কাজের শব্দ দিয়ে শুরু হয়: <b>Line</b> up, <b>Turn</b> left।</li><li>নিষেধ: <b>Don't</b> + কাজ: Don't run.</li><li>ভদ্রতা: শেষে <b>please</b>।</li></ul>`,
        mcq: [["‘শব্দ করবে না’ ইংরেজিতে—", ["Don't make a noise.", "Make a noise.", "No noise make.", "Noise don't."]], ["‘Turn right.’ শুনলে কোন দিকে ঘুরবে?", ["ডানে", "বাঁয়ে", "পেছনে", "ওপরে"]]],
        practice: { title: "নিজে করি: ঠিক শব্দটি লেখো", text: true, ph: "লেখো", gen: () => pick([{ q: "<p>____ run in the classroom. (দৌড়াবে না)</p>", a: "Don't", steps: "নিষেধে Don't" }, { q: "<p>____ up. (সারিতে দাঁড়াও)</p>", a: "Line", steps: "Line up." }, { q: "<p>Turn ____. (বাঁয়ে)</p>", a: "left", steps: "Turn left." }, { q: "<p>____ your hands. (হাততালি দাও)</p>", a: "Clap", steps: "Clap your hands." }]) },
      },
      {
        title: "Following and giving instructions: নির্দেশনা মানি ও দিই",
        think: ["বন্ধুকে কাগজের নৌকা বানানো শেখাতে কীভাবে নির্দেশ দেবে?", "ক্রম মেনে ছোট ছোট বাক্যে: <b>First</b>, take a paper. <b>Then</b>, fold it. <b>Next</b>, … <b>Finally</b>, your boat is ready!"],
        html: `<div class="jb-example"><h3>প্রশ্নপাঠের নির্দেশনা: একটি পতাকা আঁকি</h3><p>${say("First, take a piece of paper.")}<br>${say("Then, draw a big rectangle.")}<br>${say("Next, draw a circle in the middle.")}<br>${say("After that, colour the circle red.")}<br>${say("Finally, colour the rest green.")}</p></div>
          <ul class="jb-facts"><li>ক্রম বোঝানোর শব্দ: <b>First → Then → Next → After that → Finally</b></li><li>নির্দেশনার কাজের শব্দ: take, put, draw, fold, cut, colour, write, show</li></ul>`,
        mcq: [["নির্দেশনার একেবারে শেষ ধাপের আগে কোন শব্দ বসে?", ["Finally", "First", "Then", "Next"]], ["‘Fold the paper.’ মানে—", ["কাগজটি ভাঁজ করো", "কাগজটি কাটো", "কাগজটি ফেলে দাও", "কাগজে লেখো"]]],
      },
      {
        title: "Making requests and responding: অনুরোধ ও উত্তর",
        think: ["বন্ধুর কাছে তার রং পেনসিল চাইতে ভদ্রভাবে কী বলবে? আর দিতে না পারলে বন্ধু কী বলবে?", "<b>Can you lend me your colour pencils, please?</b> দিতে পারলে <b>Sure. Here you are.</b> না পারলে <b>Sorry, I need them now.</b>"],
        html: `${talk("শুনি আর বলি: আঁকার ক্লাসে", [["Lina", "Could you help me, please?", "তুমি কি আমাকে একটু সাহায্য করবে?"], ["Sajib", "Of course. What can I do?", "অবশ্যই। কী করতে পারি?"], ["Lina", "Can you hold this paper, please?", "কাগজটা একটু ধরবে?"], ["Sajib", "Sure.", "নিশ্চয়ই।"], ["Lina", "Thank you so much!", "অনেক ধন্যবাদ!"], ["Sajib", "You're welcome.", "স্বাগতম।"]])}
          <div class="jb-two"><div><h3>অনুরোধ করি</h3><p>${say("Can you … please?")}<br>${say("Could you … please?")}<br>${say("May I borrow your pen?")}</p></div><div><h3>উত্তর দিই</h3><p>${say("Sure.")} ${say("Of course.")} ${say("Here you are.")}<br>${say("Sorry, I can't.")}</p></div></div>`,
        mcq: [["‘Could you open the door, please?’ এর হ্যাঁ-সূচক ভদ্র উত্তর—", ["Of course.", "No.", "Door open.", "Could."]], ["বন্ধুর কলম ধার চাইতে—", ["May I borrow your pen?", "Give pen.", "Pen me now.", "You pen give?"]]],
        practice: { title: "নিজে করি: ফাঁকা ঘরে শব্দ", text: true, ph: "লেখো", gen: () => pick([{ q: "<p>____ you help me, please?</p>", a: "Could", steps: "Could you help me, please?" }, { q: "<p>Of ____. (অবশ্যই)</p>", a: "course", steps: "Of course." }, { q: "<p>____, I can't. (দুঃখিত)</p>", a: "Sorry", steps: "Sorry, I can't." }, { q: "<p>May I ____ your ruler? (ধার নিতে)</p>", a: "borrow", steps: "May I borrow your ruler?" }]) },
      },
      {
        title: "Numbers 71–90",
        think: ["৮০ এর বানান কি ‘eightty’?", "না, একটি t: <b>eighty</b>। ৯০ = <b>ninety</b> (nine এর e থাকে)।"],
        html: `${numGrid(71, 90)}<div class="jb-example"><h3>বানানে সাবধান</h3><p><b>seventy</b> (৭০), <b>eighty</b> (৮০, একটি t), <b>ninety</b> (৯০, ninty নয়)</p></div>`,
        mcq: [["৮৬ ইংরেজিতে—", ["eighty-six", "sixty-eight", "eighteen-six", "eightty-six"]], ["‘seventy-four’ কোন সংখ্যা?", ["74", "47", "704", "17"]]],
        practice: numPractice(71, 90),
      },
    ],
    mistakes: [["নিষেধে No run লেখা", "নিষেধ বাক্য Don't দিয়ে: Don't run."], ["অনুরোধে please বাদ", "Can you help me, please? — please দিলে ভদ্র শোনায়।"], ["Sorry বলে চুপ থাকা", "না পারলে ভদ্রভাবে কারণও বলি: Sorry, I need it now."], ["eightty, ninty লেখা", "eighty, ninety।"]],
    final: [
      ["সহজ", "‘Line up.’ মানে—", ["সারিতে দাঁড়াও", "বসে পড়ো", "দৌড়াও", "হাত ধরো"]],
      ["সহজ", "৭৫ ইংরেজিতে—", ["seventy-five", "fifty-seven", "seventeen-five", "seven-five"]],
      ["সহজ", "‘Of course.’ মানে—", ["অবশ্যই", "দুঃখিত", "ধন্যবাদ", "না"]],
      ["সহজ", "নিষেধ বোঝাতে আগে বসে—", ["Don't", "Please", "Can", "May"]],
      ["মাঝারি", "সবচেয়ে ভদ্র অনুরোধ কোনটি?", ["Could you close the window, please?", "Close window!", "You close window.", "Window close now."]],
      ["মাঝারি", "নির্দেশনায় প্রথম ধাপে কোন শব্দ?", ["First", "Finally", "After that", "Next"]],
      ["মাঝারি", "‘eighty-nine’ কোন সংখ্যা?", ["89", "98", "809", "19"]],
      ["মাঝারি", "‘Can you give me the ball, please?’ দিতে পারলে বলবে—", ["Sure. Here you are.", "Sorry, I can't.", "You're welcome.", "May I?"]],
      ["মাঝারি", "৯০ এর সঠিক বানান—", ["ninety", "ninty", "nineteen", "nintey"]],
      ["চ্যালেঞ্জ", "ক্রম ঠিক কোনটিতে?", ["First, Then, Next, Finally", "Finally, First, Next, Then", "Then, First, Finally, Next", "Next, Finally, First, Then"]],
      ["চ্যালেঞ্জ", "কোন বাক্যটি নিষেধ?", ["Don't touch the fire.", "Touch the fire.", "Can you touch it?", "Of course, touch it."]],
      ["চ্যালেঞ্জ", "seventy + fifteen = ?", ["eighty-five", "seventy-fifteen", "eighty-five hundred", "ninety-five"]],
    ],
    need: 10,
    can: ["সহজ আদেশ ও নিষেধ বুঝে পালন করতে পারি", "Don't দিয়ে নিষেধ করতে পারি", "First/Then/Finally দিয়ে নির্দেশনা দিতে পারি", "Can you/Could you … please? দিয়ে অনুরোধ করতে পারি", "Sure/Of course/Sorry দিয়ে উত্তর দিতে পারি", "৭১–৯০ ইংরেজিতে বলতে ও পড়তে পারি"],
    sheet: (lv) => { if (lv === 1) { const n = rnd(71, 90); return { q: `${n} = ____ (কথায়)`, a: wordsEn(n) }; } if (lv === 2) return pick([{ q: "____ shout in the library. (নিষেধ)", a: "Don't" }, { q: "____ you lend me your eraser, please?", a: "Could / Can" }, { q: "First, take a paper. ____, fold it.", a: "Then" }, { q: "Sure. Here you ____.", a: "are" }, { q: "Turn ____. (ডানে)", a: "right" }, { q: "Make a ____. (গোল হয়ে)", a: "circle" }, { q: "Of ____. (অবশ্যই)", a: "course" }, { q: "May I ____ your pencil? (ধার নিতে)", a: "borrow" }, { q: "____, colour it green. (শেষে)", a: "Finally" }, { q: "____ hands. (হাত ধরো)", a: "Hold" }, { q: "____, I can't. (দুঃখিত)", a: "Sorry" }]); return pick([{ q: "একটি কাগজের নৌকা বানানোর ৩ ধাপের নির্দেশনা লেখো (First, Then, Finally)।", a: "যেমন: First, take a paper. Then, fold it in half. Finally, make the boat shape." }, { q: "ইংরেজিতে লেখো: তুমি কি জানালাটা খুলবে, প্লিজ?", a: "Could you open the window, please?" }, { q: "ইংরেজিতে লেখো: ক্লাসে দৌড়াবে না।", a: "Don't run in the classroom." }, { q: "ঠিক করে লেখো: No make a noise.", a: "Don't make a noise." }, { q: "অনুরোধটির ভদ্র উত্তর লেখো: Can you help me, please?", a: "Sure. / Of course." }, { q: "না পারার ভদ্র উত্তর লেখো: Could you give me your bag?", a: "Sorry, I need it now." }, { q: "সাজিয়ে লেখো: please / close / you / could / the door", a: "Could you close the door, please?" }, { q: "অর্থ লেখো: After that, cut the paper.", a: "তারপর কাগজটি কাটো।" }, { q: "৭৮, ৮৩, ৯০ ইংরেজিতে কথায় লেখো।", a: "seventy-eight, eighty-three, ninety" }, { q: "সারিতে দাঁড়াতে বলার আদেশ লেখো।", a: "Line up." }]); },
    plan: [["দিন ১", "পাঠ ১: আদেশ ও নিষেধ", "মাঠে বা উঠানে Line up, Turn left খেলা।"], ["দিন ২", "পাঠ ২: নির্দেশনা", "কাগজ ভাঁজ করে কিছু বানানোর নির্দেশ ইংরেজিতে।"], ["দিন ৩", "পাঠ ৩: অনুরোধ ও উত্তর", "পরিবারে সারাদিন Could you … please? ব্যবহার।"], ["দিন ৪", "পাঠ ৪: ৭১–৯০", "ঘড়ির মিনিট বা বইয়ের পৃষ্ঠা নম্বর ইংরেজিতে পড়া।"], ["দিন ৫", "খাতার অনুশীলনী + চূড়ান্ত যাচাই", "নিজে একটি নির্দেশনা লিখে অন্যকে দিয়ে করানো।"]],
    tips: ["নির্দেশনা শেখাতে শিশুকে <b>শিক্ষকের ভূমিকায়</b> বসান — সে আপনাকে নির্দেশ দেবে।", "অনুরোধ আর উত্তর জোড়ায় অভ্যাস করান: Could you…? ↔ Sure / Sorry।", "বানানে ভুল হলে শব্দটি অক্ষর ধরে জোরে বানান করে বলুক।"],
  };

  R.add("c3-english-1", u1);
  R.add("c3-english-2", u2);
  R.add("c3-english-3", u3);
})();

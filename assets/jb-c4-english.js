/* খুদে পাঠশালা · আমার বই — ৪র্থ শ্রেণি English for Today, Unit 1: Introducing One Another।
   ইউনিটের বিষয় ও ক্রম NCTB পাঠ্যবই (২০২৬) অনুসারে; সংলাপ, চরিত্র, ছবি, খেলা ও প্রশ্ন প্রশ্নপাঠের নিজস্ব। */
(() => {
  window.JB_LESSONS = window.JB_LESSONS || {};
  const BN = "০১২৩৪৫৬৭৮৯";
  const bn = (n) => String(n).replace(/\d/g, (d) => BN[d]);
  const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

  /* ---------- ছবি: ক্লাস ফোরের প্রথম দিন ---------- */
  const person = (x, y, shirt, girl, badge, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-22" y="34" width="44" height="58" rx="16" fill="${shirt}"/>
    <rect x="-18" y="88" width="13" height="30" rx="6" fill="#3a3f58"/><rect x="5" y="88" width="13" height="30" rx="6" fill="#3a3f58"/>
    <circle cx="0" cy="12" r="24" fill="#c98b5e"/>
    ${girl ? '<path d="M-25 12c-2-26 14-36 25-36s28 9 25 36c-6-12-12-18-25-18s-19 6-25 18z" fill="#2b2230"/><path d="M-25 10c-6 18-2 34 4 40l4-30z" fill="#2b2230"/><path d="M25 10c6 18 2 34-4 40l-4-30z" fill="#2b2230"/>'
      : '<path d="M-24 8c0-22 12-32 24-32s25 9 24 32c-6-9-13-13-24-13s-18 4-24 13z" fill="#2b2230"/>'}
    <circle cx="-8" cy="13" r="3" fill="#2b2230"/><circle cx="8" cy="13" r="3" fill="#2b2230"/>
    <path d="M-8 24q8 7 16 0" stroke="#7a3b2a" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${badge ? `<rect x="-20" y="46" width="40" height="18" rx="5" fill="#fff"/><text x="0" y="60" font-size="12" font-weight="800" text-anchor="middle" fill="#1f6f66" font-family="system-ui,sans-serif">${badge}</text>` : ""}
  </g>`;
  const SCENE = `<svg viewBox="0 0 520 330" role="img" aria-label="ক্লাস ফোরের প্রথম দিন: বোর্ডে Welcome to Class Four, শিক্ষিকা আর নাম-ব্যাজ পরা দুই শিক্ষার্থী">
    <rect width="520" height="330" fill="#fdf6e3"/>
    <rect x="0" y="262" width="520" height="68" fill="#e9c995"/>
    <rect x="40" y="28" width="300" height="150" rx="10" fill="#1f6f66" stroke="#b07a3c" stroke-width="10"/>
    <text x="190" y="82" font-size="27" font-weight="800" text-anchor="middle" fill="#fff" font-family="system-ui,sans-serif">Welcome to</text>
    <text x="190" y="120" font-size="32" font-weight="800" text-anchor="middle" fill="#ffd257" font-family="system-ui,sans-serif">Class Four!</text>
    <rect x="370" y="36" width="120" height="96" rx="8" fill="#fff" stroke="#e0b45e" stroke-width="4"/>
    <circle cx="430" cy="70" r="18" fill="#ffd257"/><path d="M386 118l26-26 18 16 16-20 28 30z" fill="#7cc6a6"/>
    <path d="M360 36l14-12M492 36l-12-12" stroke="#d24b4b" stroke-width="4"/>
    ${person(110, 160, "#e8614d", true, "")}
    <g transform="translate(140 196)"><rect x="-6" y="0" width="124" height="34" rx="14" fill="#fff" stroke="#1f6f66" stroke-width="3"/><text x="56" y="23" font-size="15" font-weight="800" text-anchor="middle" fill="#1f6f66" font-family="system-ui,sans-serif">Good morning!</text></g>
    ${person(300, 178, "#f2a93b", true, "MITU", 0.9)}
    ${person(400, 178, "#3b8fd9", false, "RONI", 0.9)}
    <g transform="translate(300 140)"><rect x="0" y="0" width="120" height="30" rx="13" fill="#fff" stroke="#f2a93b" stroke-width="3"/><text x="60" y="20" font-size="14" font-weight="800" text-anchor="middle" fill="#a8620f" font-family="system-ui,sans-serif">Hello! I'm Mitu.</text></g>
  </svg>`;

  /* ---------- বিষয়বস্তু (নিজস্ব) ---------- */
  const OUTCOMES = [
    "Good morning, Good afternoon, Good evening — দিনের সময় বুঝে ঠিক শুভেচ্ছা বলতে পারব।",
    "How are you? জিজ্ঞেস করতে আর উত্তর দিতে পারব।",
    "নিজের নাম, বয়স, কোথায় থাকি আর কী করতে ভালোবাসি — ইংরেজিতে ৪–৫ বাক্যে বলতে পারব।",
    "বন্ধুকে ক্লাসের সবার সাথে পরিচয় করিয়ে দিতে পারব (Meet my friend…)।",
    "I থেকে He/She-তে বদলালে ক্রিয়ার সাথে -s বসাতে পারব (I like → She likes)।",
    "নিজের আর বন্ধুর পরিচয় খাতায় লিখতে পারব।",
  ];
  const WARMUP = [
    ["সকালে শিক্ষক বললেন “Good morning.” তুমি কী বলবে?", ["Good morning, teacher.", "Good night, teacher.", "Goodbye, teacher.", "Thank you, teacher."]],
    ["“What is your name?” প্রশ্নের ঠিক উত্তর কোনটি?", ["My name is Mitu.", "I am fine.", "I like to sing.", "I live in a house."]],
    ["“How are you?” এর ঠিক উত্তর কোনটি?", ["I'm fine, thank you.", "I'm Roni.", "I'm in Class Four.", "I'm at school."]],
  ];
  const TALK = [
    ["Ms Rumana", "Good morning, everyone."],
    ["Students", "Good morning, Ms Rumana."],
    ["Ms Rumana", "How are you today?"],
    ["Students", "We're fine, thank you. And you?"],
    ["Ms Rumana", "I'm very well. I'm your new English teacher. Welcome to Class Four!"],
    ["Students", "Thank you, Ms Rumana."],
    ["Ms Rumana", "Today we'll get to know each other. Who wants to start?"],
    ["Mitu", "Me, please!"],
  ];
  const KIDS = [
    { name: "Mitu", g: "She", lines: ["Hello! I'm Mitu.", "I'm ten years old.", "I live in Rajshahi.", "I like to draw birds.", "My favourite colour is yellow."], c: "#f2a93b" },
    { name: "Roni", g: "He", lines: ["Hi! My name is Roni.", "I'm nine years old.", "I live in Kushtia.", "I like to play football.", "I can ride a bicycle."], c: "#3b8fd9" },
    { name: "Tania", g: "She", lines: ["Hello, friends! I'm Tania.", "I'm ten years old.", "I live in Sylhet.", "I like to read storybooks.", "I have a little cat."], c: "#7d6ae0" },
  ];
  const READQ = [
    ["Where does Roni live?", ["in Kushtia", "in Rajshahi", "in Sylhet", "in Dhaka"], "Roni বলেছে: I live in Kushtia."],
    ["What does Mitu like to do?", ["draw birds", "play football", "read storybooks", "ride a bicycle"], "Mitu: I like to draw birds."],
    ["How old is Roni?", ["nine", "ten", "eight", "eleven"], "Roni: I'm nine years old."],
    ["Who has a little cat?", ["Tania", "Mitu", "Roni", "Ms Rumana"], "Tania: I have a little cat."],
  ];
  const TIMES = [
    { h: 8, label: "সকাল ৮টা", g: "Good morning", sky: "#bfe6ff", sun: [90, 120], tip: "ঘুম থেকে ওঠা থেকে দুপুর ১২টা পর্যন্ত।" },
    { h: 15, label: "বিকেল ৩টা", g: "Good afternoon", sky: "#ffe3a3", sun: [250, 60], tip: "দুপুর ১২টার পর থেকে সূর্য ডোবা পর্যন্ত।" },
    { h: 19, label: "সন্ধ্যা ৭টা", g: "Good evening", sky: "#3a3f7a", sun: null, tip: "সূর্য ডোবার পর দেখা হলে।" },
    { h: 22, label: "রাত ১০টা (ঘুমাতে যাওয়ার সময়)", g: "Good night", sky: "#141a3a", sun: null, tip: "Good night দেখা হলে নয় — বিদায় নেওয়ার বা ঘুমাতে যাওয়ার সময় বলি।" },
  ];
  const SWITCH = [
    ["I like to sing.", "She", "She likes to sing."],
    ["I live in Bogura.", "He", "He lives in Bogura."],
    ["I play cricket.", "He", "He plays cricket."],
    ["I am nine years old.", "She", "She is nine years old."],
    ["I have a red kite.", "He", "He has a red kite."],
    ["I read comics.", "She", "She reads comics."],
  ];
  const HOBBIES = ["draw pictures", "play football", "sing songs", "read storybooks", "fly kites", "play cricket", "ride a bicycle", "grow plants", "play carrom", "help my mother cook"];
  const FINAL = [
    ["সহজ", "It is 4 p.m. You meet your teacher. What do you say?", ["Good afternoon, teacher.", "Good morning, teacher.", "Good night, teacher.", "Good evening, teacher."], "দুপুর ১২টার পর থেকে সূর্য ডোবা পর্যন্ত Good afternoon।"],
    ["সহজ", "Choose the correct sentence.", ["I'm ten years old.", "I'm ten year old.", "I ten years old.", "I'm years ten old."], "বয়স বলতে: I'm + সংখ্যা + years old।"],
    ["সহজ", "“Nice to meet you.” — What is the best reply?", ["Nice to meet you too.", "Good night.", "I'm Class Four.", "Yes, I meet."], "কেউ Nice to meet you বললে আমরা Nice to meet you too বলি।"],
    ["সহজ", "Fill in: I live ___ Khulna.", ["in", "on", "at the", "to"], "শহর বা জেলার নামের আগে in।"],
    ["মাঝারি", "Fill in: She ___ to dance.", ["likes", "like", "liking", "to like"], "He/She-এর পরে like হয়ে যায় likes।"],
    ["মাঝারি", "Change to “He”: I have a blue bag.", ["He has a blue bag.", "He have a blue bag.", "He haves a blue bag.", "He is have a blue bag."], "have-এর He/She রূপ has।"],
    ["মাঝারি", "Which line introduces a friend?", ["Meet my friend Rafi.", "My name is Rafi.", "I'm fine, thank you.", "Good morning, Rafi."], "Meet my friend… দিয়ে আমরা অন্যকে পরিচয় করাই।"],
    ["মাঝারি", "Put in order: name / My / is / Joya", ["My name is Joya.", "Name my is Joya.", "Joya is name my.", "My is name Joya."], "ইংরেজি বাক্যে আগে কে (My name), তারপর is, তারপর বাকিটা।"],
    ["চ্যালেঞ্জ", "Which is NOT a greeting?", ["I like mangoes.", "Good morning.", "Hello!", "Good evening."], "I like mangoes — এটি পছন্দের কথা, শুভেচ্ছা নয়।"],
    ["চ্যালেঞ্জ", "Rahim says: “I'm Rahim. I like to swim.” How do you introduce him?", ["This is Rahim. He likes to swim.", "This is Rahim. I like to swim.", "This is Rahim. He like to swim.", "This is Rahim. She likes to swim."], "অন্যের কথা বলতে I → He, like → likes।"],
  ];
  const MISTAKES = [
    ["Good night দিয়ে দেখা হলে শুভেচ্ছা", "রাতে দেখা হলে Good evening। Good night শুধু বিদায় বা ঘুমাতে যাওয়ার সময়।"],
    ["She like / He live", "He, She-এর পরে ক্রিয়ায় -s: She likes, He lives, He plays।"],
    ["I'm 10 year old", "এক-এর বেশি হলে years: I'm ten years old।"],
    ["My name Mitu", "is বাদ পড়বে না: My name is Mitu।"],
  ];
  const CAN = ["সময় বুঝে Good morning / afternoon / evening বলতে পারি", "How are you? প্রশ্ন আর উত্তর বলতে পারি", "নিজের পরিচয় ৪–৫ বাক্যে বলতে পারি", "বন্ধুকে Meet my friend… দিয়ে পরিচয় করাতে পারি", "He/She-এর সাথে likes, lives, has ঠিক বসাতে পারি", "নিজের আর বন্ধুর পরিচয় খাতায় লিখতে পারি"];
  const PLAN = [
    ["দিন ১", "আগে যাচাই + পাঠ ১ (শুনি ও বলি)", "🏠 বাড়ির সবাইকে সময় বুঝে Good morning/afternoon/evening বলা।"],
    ["দিন ২", "পাঠ ২ (পরিচয় পড়ি) + পাঠ ৩ (শুভেচ্ছার ঘড়ি)", "🏠 আয়নার সামনে নিজের পরিচয় ৩ বার বলা।"],
    ["দিন ৩", "পাঠ ৪ (I → He/She) + পাঠ ৫ (পরিচয় বানাই)", "🏠 ভাই-বোন বা বন্ধুর পরিচয় ৪ বাক্যে খাতায় লেখা, ছবি এঁকে।"],
    ["দিন ৪", "জোড়ায় অভিনয় + চূড়ান্ত যাচাই + ‘I can’ তালিকা", "🏠 পরিবারের একজনকে অতিথির সামনে ইংরেজিতে পরিচয় করানো।"],
  ];

  function render(ctx) {
    const { root, esc, say, tone, store, award, head, foot, lessonId } = ctx;
    const PLAY = (window.JB_PLAY || {})[lessonId];
    document.querySelector("main")?.classList.add("jb-th-c4en");
    const mcq = (q, opts, name, why) => {
      const order = shuffle(opts.map((o, i) => [o, i === 0]));
      return `<div class="jb-mcq" data-mcq="${name}"><p class="jb-q">${esc(q)}</p><div class="jb-opts">`
        + order.map(([o, ok]) => `<button type="button" class="jb-opt" data-ok="${ok}">${esc(o)}</button>`).join("")
        + `</div>${why ? `<p class="jb-why" hidden>💡 ${esc(why)}</p>` : ""}</div>`;
    };
    const sayBtn = (t, cls = "jb-line") => `<button type="button" class="${cls}" data-say="${esc(t)}">${esc(t)} <span aria-hidden="true">🔊</span></button>`;
    const think = (q, a) => `<details class="jb-think"><summary>🤔 আগে ভাবো: ${q}</summary><p>${a}</p></details>`;
    const steps = ["আগে যাচাই", "1 Listen & say", "2 Read", "3 Greetings", "4 He/She", "5 My intro", "Final test"];

    let html = head
      + `<nav class="jb-path" aria-label="ইউনিটের ধাপ">${steps.map((s, i) => `<a href="#s${i}">${s}</a>`).join("")}${PLAY ? '<a href="#story">📖 গল্প</a><a href="#games">🎮 খেলা</a>' : ""}</nav>`
      + `<section class="jb-sec jb-outcomes"><h2>এই ইউনিট শেষে আমি পারব</h2><ol>${OUTCOMES.map((o) => `<li>${esc(o)}</li>`).join("")}</ol>`
      + `<p class="jb-meta"><span>⏱ মোট ৪ দিন, রোজ ২০–২৫ মিনিট</span><span>🔊 সব ইংরেজি লাইনে ছুঁলে শোনা যাবে — শুনে জোরে বলো</span></p></section>`
      + `<section class="jb-sec jb-video" id="video"><h2>🎬 ভিডিও পাঠ: Hello, Class Four!</h2><p class="jb-note">পুরো ইউনিটের সারকথা। ভিডিওর সাথে জোরে জোরে বলো, আর "তোমার পালা" এলে থামিয়ে নিজে চেষ্টা করো।</p><video controls preload="none" playsinline poster="assets/c4-english-1-poster.jpg" width="960" height="540"><source src="assets/video/c4-english-1.mp4?v=voice2" type="video/mp4"></video></section>`

      + `<section class="jb-sec" id="s0"><h2>আগে যাচাই করি</h2><p class="jb-note">৩য় শ্রেণিতে শেখা শুভেচ্ছার কথা মনে আছে তো?</p>`
      + WARMUP.map((w, i) => mcq(w[0], w[1], "w" + i)).join("") + `</section>`

      /* পাঠ ১ */
      + `<section class="jb-sec jb-lesson" id="s1"><p class="jb-step">পাঠ ১ · Listen and say</p><h2>নতুন ক্লাসে প্রথম দিন</h2>`
      + think("নতুন শিক্ষক ক্লাসে এলে প্রথম কী বলবে? আর তিনি “How are you?” জিজ্ঞেস করলে কী বলবে?", "প্রথমে শুভেচ্ছা: <b>Good morning, teacher.</b> তারপর <b>I'm fine, thank you. And you?</b> — শেষের ‘And you?’ দিয়ে তাঁকেও জিজ্ঞেস করি।")
      + `<p>প্রতিটি বুদবুদে ছুঁয়ে শোনো, তারপর নিজে জোরে বলো।</p><div class="jb-talk">`
      + TALK.map(([who, line]) => `<button type="button" class="jb-bubble ${who === "Ms Rumana" ? "" : "is-right"}" data-say="${esc(line)}"><small>${esc(who)}</small>${esc(line)} <span aria-hidden="true">🔊</span></button>`).join("")
      + `</div><div class="jb-role" data-role><p><b>অভিনয় করি:</b> তুমি শিক্ষার্থী। শিক্ষিকার লাইন শোনো, তারপর তোমার লাইন লুকানো থাকবে — মনে করে বলো, তারপর মিলিয়ে দেখো।</p><button type="button" class="jr-pill" data-role-start>শুরু করি ▶</button><div data-role-box></div></div>`
      + `<div class="jb-box"><h3>মনে রাখি</h3><p>We're = We are, I'm = I am, we'll = we will — কথা বলার সময় এমন ছোট রূপ বেশি ব্যবহার হয়।</p></div></section>`

      /* পাঠ ২ */
      + `<section class="jb-sec jb-lesson" id="s2"><p class="jb-step">পাঠ ২ · Read and answer</p><h2>তিন বন্ধুর পরিচয়</h2>`
      + `<p>প্রতিটি কার্ড পড়ো, লাইনে ছুঁয়ে শোনো। খেয়াল করো, সবাই একই ক্রমে বলছে: <b>নাম → বয়স → কোথায় থাকে → কী ভালোবাসে → আরেকটি মজার কথা</b>।</p>`
      + `<div class="jb-ids">${KIDS.map((k) => `<article class="jb-id" style="--k:${k.c}"><p class="jb-id-tag">HELLO, MY NAME IS<b>${k.name}</b></p>${k.lines.map((l) => sayBtn(l)).join("")}</article>`).join("")}</div>`
      + `<h3>প্রশ্নের উত্তর দাও</h3>` + READQ.map((q, i) => mcq(q[0], q[1], "r" + i, q[2])).join("") + `</section>`

      /* পাঠ ৩ */
      + `<section class="jb-sec jb-lesson" id="s3"><p class="jb-step">পাঠ ৩ · Language focus</p><h2>শুভেচ্ছার ঘড়ি</h2>`
      + think("রাত ৮টায় চাচার বাসায় গিয়ে দরজায় দেখা হলো। Good night বলবে, না Good evening?", "<b>Good evening।</b> দেখা হলে Good evening; বিদায় নেওয়ার সময় বা ঘুমাতে যাওয়ার আগে Good night।")
      + `<p>সময় বাছো, দেখো আকাশ কেমন আর কোন শুভেচ্ছা বলব।</p><div class="jb-clock" data-clock><div class="jr-levels" role="group" aria-label="সময়">${TIMES.map((t, i) => `<button type="button" data-t="${i}" aria-pressed="${i === 0}">${t.label}</button>`).join("")}</div><div data-sky></div></div>`
      + `<table class="jb-table"><tr><th>কখন</th><th>দেখা হলে বলি</th></tr><tr><td>সকাল থেকে দুপুর ১২টা</td><td>Good morning</td></tr><tr><td>দুপুর ১২টা থেকে সূর্য ডোবা</td><td>Good afternoon</td></tr><tr><td>সূর্য ডোবার পর</td><td>Good evening</td></tr><tr><td>যেকোনো সময়, বন্ধুদের</td><td>Hello! / Hi!</td></tr></table>`
      + `<h3>খেলা: কোন শুভেচ্ছা?</h3><div class="jb-game-box" data-greet></div></section>`

      /* পাঠ ৪ */
      + `<section class="jb-sec jb-lesson" id="s4"><p class="jb-step">পাঠ ৪ · Language focus</p><h2>নিজের কথা থেকে বন্ধুর কথা: I → He / She</h2>`
      + think("Mitu বলেছে “I like to draw birds.” তুমি ক্লাসকে Mitu-র কথা বললে বাক্যটি কেমন হবে?", "<b>She likes to draw birds.</b> I বদলে She, আর like-এর সাথে <b>-s</b>।")
      + `<div class="jb-pair2"><div class="jb-box"><h3>নিজের কথা (I)</h3>${sayBtn("I'm Roni.")}${sayBtn("I like to play football.")}${sayBtn("I live in Kushtia.")}${sayBtn("I have a bicycle.")}</div>`
      + `<div class="jb-box"><h3>বন্ধুর কথা (He / She)</h3>${sayBtn("Meet my friend Roni.")}${sayBtn("He likes to play football.")}${sayBtn("He lives in Kushtia.")}${sayBtn("He has a bicycle.")}</div></div>`
      + `<ol class="jb-rules"><li>I → <b>He</b> (ছেলে) বা <b>She</b> (মেয়ে)</li><li>am → <b>is</b> (I am → He is)</li><li>like, live, play → <b>likes, lives, plays</b></li><li>have → <b>has</b></li></ol>`
      + `<h3>খেলা: বাক্য বদলাও</h3><div class="jb-game-box" data-switch></div></section>`

      /* পাঠ ৫ */
      + `<section class="jb-sec jb-lesson" id="s5"><p class="jb-step">পাঠ ৫ · Speak and write</p><h2>আমার পরিচয় কার্ড বানাই</h2>`
      + `<p>ঘরগুলো বাছাই করো — নিচে তোমার পরিচয় আর তোমাকে নিয়ে বন্ধুর কথা তৈরি হবে। 🔊 চেপে শোনো, তারপর খাতায় লেখো। <small>(কিছুই সংরক্ষণ বা কোথাও পাঠানো হয় না।)</small></p>`
      + `<div class="jb-builder" data-build>
          <label>আমি <select data-f="g"><option value="She">মেয়ে</option><option value="He">ছেলে</option></select></label>
          <label>বয়স <select data-f="age">${["eight", "nine", "ten", "eleven"].map((a, i) => `<option value="${a}" ${i === 1 ? "selected" : ""}>${bn(i + 8)}</option>`).join("")}</select></label>
          <label>জেলা <select data-f="place">${["Dhaka", "Chattogram", "Rajshahi", "Khulna", "Barishal", "Sylhet", "Rangpur", "Mymensingh", "Cumilla", "Bogura", "Jashore", "Dinajpur"].map((p) => `<option>${p}</option>`).join("")}</select></label>
          <label>ভালো লাগে <select data-f="hobby">${HOBBIES.map((h) => `<option>${h}</option>`).join("")}</select></label>
        </div>
        <div class="jb-pair2"><div class="jb-box jb-out"><h3>Me</h3><div data-me></div></div><div class="jb-box jb-out"><h3>My friend says about me</h3><div data-fr></div></div></div>
        <div class="jb-box"><h3>জোড়ায় কাজ</h3><p>১) পাশের বন্ধুকে নিজের পরিচয় দাও। ২) বন্ধুর কথা মন দিয়ে শোনো। ৩) এবার পুরো ক্লাসকে বলো: <b>“Hello, everyone. Meet my friend … . He/She likes to … .”</b> ৪) খাতায় দুজনের ছবি এঁকে নিচে দুটি পরিচয় লেখো।</p></div></section>`

      + (PLAY ? `<section class="jb-sec jb-story" id="story"><p class="jb-step">গল্প</p><h2>📖 Story: The New Girl</h2><p class="jb-note">নতুন মেয়ে তানিয়ার স্কুলের প্রথম দিন — সকাল, বিকেল, সন্ধ্যা আর রাত। 🔊 চেপে শোনো, “বাংলায় বুঝি” খুলে মিলিয়ে নাও, তারপর প্রশ্নের উত্তর দিলে পরের পাতা খুলবে।</p><div data-story></div></section>`
        + `<section class="jb-sec jb-arena" id="games"><p class="jb-step">খেলার মাঠ</p><h2>🎮 খেলতে খেলতে অনুশীলন</h2><div data-arena></div></section>` : "")
      /* ভুল */
      + `<section class="jb-sec"><h2>যে ভুলগুলো সাবধানে এড়াব</h2><div class="jb-mgrid">${MISTAKES.map(([t, d]) => `<article><h3>⚠️ ${esc(t)}</h3><p>${esc(d)}</p></article>`).join("")}</div></section>`

      /* চূড়ান্ত */
      + `<section class="jb-sec jb-game" id="s6"><h2>চূড়ান্ত যাচাই: ${bn(FINAL.length)}টি প্রশ্ন</h2><p class="jb-note">সহজ → মাঝারি → চ্যালেঞ্জ। প্রতিটির পর ব্যাখ্যা দেখাবে। ৮টি বা বেশি ঠিক হলে স্টিকার!</p><div data-final></div></section>`

      + `<section class="jb-sec jb-can"><h2>I can ✓</h2><p class="jb-note">নিজে যাচাই করে টিক দাও। অভিভাবক বা শিক্ষক শুনে মিলিয়ে দেখতে পারেন।</p><div>${CAN.map((c, i) => `<label><input type="checkbox" data-can-i="${i}"> ${esc(c)}</label>`).join("")}</div></section>`

      + `<section class="jb-sec jb-home"><h2>অভিভাবক ও শিক্ষকের জন্য: ৪ দিনের পরিকল্পনা</h2><table class="jb-table">${PLAN.map((r) => `<tr><td>${r[0]}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join("")}</table>
        <h3>শ্রেণিকক্ষে পড়ানোর ধাপ</h3><ol class="jb-rules"><li><b>শোনা আগে:</b> সংলাপ দুবার শোনান বা পড়ে শোনান; বই খোলার আগে শুধু শুনুক।</li><li><b>কোরাস, তারপর জোড়া:</b> সবাই মিলে বলুক, তারপর জোড়ায় শিক্ষক-শিক্ষার্থী ভূমিকায় অভিনয়।</li><li><b>প্রশ্নে আবিষ্কার:</b> ব্যাকরণ বলে না দিয়ে জিজ্ঞেস করুন — “Mitu নিজের কথা বলল I like, আমরা ওর কথা বললে কী বলি?” শিক্ষার্থীরাই -s খুঁজে বের করুক।</li><li><b>ভুলে বকা নয়:</b> “She like” বললে সঠিক রূপটি নিজে আবার বলে দিন (She likes…), শিশুকে পুনরাবৃত্তি করতে দিন।</li><li><b>লেখা শেষে:</b> নিজের ও বন্ধুর পরিচয় ছবিসহ খাতায়; দেয়ালে ‘Meet Class Four’ বোর্ড বানানো যায়।</li></ol>
        <p>বাড়িতে: শিশু যেন রোজ অন্তত একবার সময় বুঝে ইংরেজিতে শুভেচ্ছা দেয়। ভুল উচ্চারণে হাসবেন না — আত্মবিশ্বাসই আগে।</p></section>`
      + foot;
    root.innerHTML = html;

    /* শব্দ আর MCQ */
    root.addEventListener("click", (e) => {
      const s = e.target.closest("[data-say]");
      if (s) { say(s.dataset.say, "en-GB"); s.classList.add("is-on"); setTimeout(() => s.classList.remove("is-on"), 900); }
      const b = e.target.closest(".jb-mcq .jb-opt");
      const box = b?.closest(".jb-mcq");
      if (!box || box.closest("[data-final]") || box.dataset.done) return;
      const ok = b.dataset.ok === "true"; tone(ok); b.classList.add(ok ? "is-right" : "is-wrong");
      if (ok) { box.dataset.done = "1"; const w = box.querySelector(".jb-why"); if (w) w.hidden = false; }
      else setTimeout(() => b.classList.remove("is-wrong"), 700);
    });

    /* অভিনয় */
    const roleBox = root.querySelector("[data-role-box]");
    root.querySelector("[data-role-start]").onclick = () => {
      let k = 0;
      const step = () => {
        if (k >= TALK.length) { roleBox.innerHTML = '<p class="jb-why">🎉 দারুণ! এবার বন্ধুর সাথে ভূমিকা বদলে আবার করো।</p>'; return; }
        const [who, line] = TALK[k];
        if (who === "Ms Rumana") { say(line, "en-GB"); roleBox.innerHTML = `<p class="jb-role-t">👩‍🏫 <b>Ms Rumana:</b> ${esc(line)}</p><button type="button" class="jr-pill" data-rn>পরের লাইন →</button>`; }
        else roleBox.innerHTML = `<p class="jb-role-t">🧒 <b>${esc(who)} (তুমি):</b> <span class="jb-hide">${esc(line)}</span></p><button type="button" class="jr-pill" data-show>বলেছি, মিলিয়ে দেখি</button>`;
        roleBox.querySelector("[data-rn]")?.addEventListener("click", () => { k += 1; step(); });
        roleBox.querySelector("[data-show]")?.addEventListener("click", (ev) => { roleBox.querySelector(".jb-hide").classList.add("is-shown"); say(line, "en-GB"); ev.target.textContent = "পরের লাইন →"; ev.target.onclick = () => { k += 1; step(); }; }, { once: true });
      };
      step();
    };

    /* শুভেচ্ছার ঘড়ি */
    const clock = root.querySelector("[data-clock]");
    const drawSky = (i) => {
      const t = TIMES[i];
      clock.querySelectorAll("[data-t]").forEach((x) => x.setAttribute("aria-pressed", String(Number(x.dataset.t) === i)));
      const night = !t.sun;
      clock.querySelector("[data-sky]").innerHTML = `<svg viewBox="0 0 340 150" class="jb-sky" role="img" aria-label="${t.label}-এর আকাশ"><rect width="340" height="150" rx="16" fill="${t.sky}"/>`
        + (night ? `<circle cx="280" cy="40" r="20" fill="#fdf1b8"/><circle cx="290" cy="34" r="18" fill="${t.sky}"/>` + [[40, 30], [90, 55], [150, 25], [210, 60], [120, 80]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5" fill="#fff"/>`).join("") : `<circle cx="${t.sun[0]}" cy="${t.sun[1]}" r="24" fill="#ffc93c"/>`)
        + `<rect y="110" width="340" height="40" fill="${night ? "#2c4a3a" : "#7cc68a"}"/><rect x="40" y="78" width="60" height="40" fill="${night ? "#6b5a45" : "#d89a5b"}"/><path d="M34 80l36-26 36 26z" fill="#b5523b"/>${night ? '<rect x="62" y="90" width="16" height="14" fill="#ffd96a"/>' : ""}</svg>`
        + `<p class="jb-greet-out">${sayBtn(t.g + "!", "jb-chip")}</p><p class="jb-small">${t.tip}</p>`;
    };
    clock.addEventListener("click", (e) => { const b = e.target.closest("[data-t]"); if (b) drawSky(Number(b.dataset.t)); });
    drawSky(0);

    /* খেলা: কোন শুভেচ্ছা */
    const greet = root.querySelector("[data-greet]");
    const SIT = [
      ["সকাল ৭টায় বাবার সাথে নাশতার টেবিলে দেখা।", "Good morning"], ["স্কুল ছুটির পর বিকেল ৪টায় কোচিংয়ের স্যারের সাথে দেখা।", "Good afternoon"],
      ["সন্ধ্যা ৭টায় মামা বাসায় এলেন।", "Good evening"], ["রাত ১০টায় ঘুমাতে যাওয়ার আগে মাকে বলছ।", "Good night"],
      ["দুপুর ২টায় প্রধান শিক্ষকের সাথে বারান্দায় দেখা।", "Good afternoon"], ["সকাল ৯টায় ক্লাসে শিক্ষিকা ঢুকলেন।", "Good morning"],
    ];
    let gi = 0, gs = 0; const sitOrder = shuffle(SIT);
    const newGreet = () => {
      if (gi >= sitOrder.length) { greet.innerHTML = `<p class="jb-why">স্কোর ${bn(gs)} / ${bn(sitOrder.length)}। <button type="button" class="jr-pill" data-ga>আবার খেলি</button></p>`; greet.querySelector("[data-ga]").onclick = () => { gi = 0; gs = 0; newGreet(); }; return; }
      const [sit, ans] = sitOrder[gi];
      greet.innerHTML = `<p class="jb-q">${bn(gi + 1)}) ${sit}</p><div class="jb-opts">${["Good morning", "Good afternoon", "Good evening", "Good night"].map((o) => `<button type="button" class="jb-opt" data-g="${o}">${o}</button>`).join("")}</div>`;
      greet.querySelectorAll("[data-g]").forEach((b) => (b.onclick = () => {
        if (greet.dataset.lock) return; greet.dataset.lock = "1";
        const ok = b.dataset.g === ans; tone(ok); if (ok) gs += 1; b.classList.add(ok ? "is-right" : "is-wrong");
        if (!ok) greet.querySelector(`[data-g="${ans}"]`).classList.add("is-right");
        say(ans, "en-GB");
        setTimeout(() => { delete greet.dataset.lock; gi += 1; newGreet(); }, 1500);
      }));
    };
    newGreet();

    /* খেলা: বাক্য বদলাও */
    const sw = root.querySelector("[data-switch]");
    let si = 0, ss = 0; const swOrder = shuffle(SWITCH);
    const wrongs = (r) => { const w1 = r.replace(/(likes|lives|plays|reads|has|is)\b/, (m) => ({ likes: "like", lives: "live", plays: "play", reads: "read", has: "have", is: "am" })[m]); const w2 = r.replace(/^(He|She)/, "I"); const w3 = r.replace(/^(He|She)/, (m) => (m === "He" ? "She" : "He")).replace(/(likes|lives|plays|reads|has|is)\b/, (m) => ({ likes: "like", lives: "live", plays: "play", reads: "read", has: "have", is: "are" })[m]); return [w1, w2, w3].filter((x, i, a) => x !== r && a.indexOf(x) === i); };
    const newSw = () => {
      if (si >= swOrder.length) { sw.innerHTML = `<p class="jb-why">স্কোর ${bn(ss)} / ${bn(swOrder.length)}। <button type="button" class="jr-pill" data-sa>আবার খেলি</button></p>`; sw.querySelector("[data-sa]").onclick = () => { si = 0; ss = 0; newSw(); }; return; }
      const [src, who, ans] = swOrder[si];
      const opts = shuffle([ans, ...wrongs(ans)].slice(0, 4));
      sw.innerHTML = `<p class="jb-q">${bn(si + 1)}) “${esc(src)}” → <b>${who}</b> দিয়ে বলো</p><div class="jb-opts">${opts.map((o) => `<button type="button" class="jb-opt" data-s="${esc(o)}">${esc(o)}</button>`).join("")}</div><p class="jb-why" hidden></p>`;
      sw.querySelectorAll("[data-s]").forEach((b) => (b.onclick = () => {
        if (sw.dataset.lock) return; sw.dataset.lock = "1";
        const ok = b.dataset.s === ans; tone(ok); if (ok) ss += 1; b.classList.add(ok ? "is-right" : "is-wrong");
        const w = sw.querySelector(".jb-why"); w.hidden = false; w.innerHTML = (ok ? "✓ ঠিক! " : `সঠিক: <b>${esc(ans)}</b> `) + '<button type="button" class="jr-pill" data-sn>পরেরটি →</button>';
        say(ans, "en-GB");
        w.querySelector("[data-sn]").onclick = () => { delete sw.dataset.lock; si += 1; newSw(); };
      }));
    };
    newSw();

    /* পরিচয় বানাই */
    const bld = root.querySelector("[data-build]");
    const meBox = root.querySelector("[data-me]"), frBox = root.querySelector("[data-fr]");
    const drawIntro = () => {
      const f = Object.fromEntries([...bld.querySelectorAll("[data-f]")].map((x) => [x.dataset.f, x.value]));
      const pr = f.g === "She" ? "her" : "his";
      const me = ["Hello, everyone.", "I'm ______ (your name).", `I'm ${f.age} years old.`, `I live in ${f.place}.`, `I like to ${f.hobby}.`];
      const hob = f.hobby.replace(/\bmy\b/, pr);
      const fr = ["Hello, everyone.", "Meet my friend ______.", `${f.g} is ${f.age} years old.`, `${f.g} lives in ${f.place}.`, `${f.g} likes to ${hob}.`];
      meBox.innerHTML = me.map((l) => sayBtn(l)).join("");
      frBox.innerHTML = fr.map((l) => sayBtn(l)).join("");
    };
    bld.addEventListener("change", drawIntro); drawIntro();

    /* চূড়ান্ত যাচাই */
    const fin = root.querySelector("[data-final]");
    let fi = 0, fr = 0;
    function showFinal() {
      if (fi >= FINAL.length) {
        const sticker = award(lessonId, fr, FINAL.length, 8);
        fin.innerHTML = `<div class="jb-win"><p class="jb-stars">${"★".repeat(fr >= 9 ? 3 : fr >= 7 ? 2 : 1)}</p><p><b>${bn(fr)} / ${bn(FINAL.length)}</b> সঠিক!</p>`
          + (sticker ? `<p>নতুন স্টিকার: <span class="jb-sticker">${sticker}</span> — স্টিকার খাতায় জমা হলো।</p>` : fr < 8 ? "<p>৮টি ঠিক হলে স্টিকার। ব্যাখ্যাগুলো আবার পড়ে চেষ্টা করো!</p>" : "")
          + '<button type="button" class="jr-pill" data-again>আবার দিই</button></div>';
        fin.querySelector("[data-again]").onclick = () => { fi = 0; fr = 0; showFinal(); };
        return;
      }
      const [lvl, q, opts, why] = FINAL[fi];
      fin.innerHTML = `<p class="jb-qn"><span class="jb-lvl jb-lvl-${lvl === "সহজ" ? 1 : lvl === "মাঝারি" ? 2 : 3}">${lvl}</span> প্রশ্ন ${bn(fi + 1)} / ${bn(FINAL.length)}</p>` + mcq(q, opts, "f" + fi, why);
      fin.querySelectorAll(".jb-opt").forEach((b) => b.addEventListener("click", () => {
        if (fin.dataset.lock) return; fin.dataset.lock = "1";
        const ok = b.dataset.ok === "true"; tone(ok); if (ok) fr += 1;
        b.classList.add(ok ? "is-right" : "is-wrong"); if (!ok) fin.querySelector('[data-ok="true"]').classList.add("is-right");
        const w = fin.querySelector(".jb-why"); w.hidden = false;
        w.insertAdjacentHTML("afterend", '<p><button type="button" class="jr-pill" data-nextq>পরের প্রশ্ন →</button></p>');
        fin.querySelector("[data-nextq]").onclick = () => { delete fin.dataset.lock; fi += 1; showFinal(); };
      }));
    }
    showFinal();
    if (PLAY && window.JBX) {
      window.JBX.story(root.querySelector("[data-story]"), { ctx, id: lessonId + "-story", pages: PLAY.story, lang: PLAY.lang || "bn", endHtml: PLAY.storyEnd });
      window.JBX.arena(root.querySelector("[data-arena]"), PLAY.games(ctx, window.JBX));
    }

    const canKey = "can:" + lessonId, canState = store.get(canKey, []);
    root.querySelectorAll("[data-can-i]").forEach((c) => {
      c.checked = canState.includes(Number(c.dataset.canI));
      c.addEventListener("change", () => store.set(canKey, [...root.querySelectorAll("[data-can-i]")].filter((x) => x.checked).map((x) => Number(x.dataset.canI))));
    });
  }

  window.JB_LESSONS["c4-english-1"] = {
    rich: true, render,
    hero: { scene: SCENE, hello: "নতুন ক্লাস, নতুন বন্ধু! চলো ইংরেজিতে শুভেচ্ছা জানাতে, নিজের পরিচয় দিতে আর বন্ধুকে সবার সাথে পরিচয় করিয়ে দিতে শিখি।" },
  };
})();

/* খুদে পাঠশালা · আমার বই — ৪র্থ শ্রেণি English for Today, Unit 2: Have a Great Day। থিম: “সোনালি সকাল”।
   ইউনিটের বিষয় ও ক্রম NCTB পাঠ্যবই (২০২৬) অনুসারে; গান, সংলাপ, চরিত্র, ছবি, গল্প, খেলা ও প্রশ্ন প্রশ্নপাঠের নিজস্ব। */
(() => {
  window.JB_LESSONS = window.JB_LESSONS || {};
  window.JB_PLAY = window.JB_PLAY || {};
  const C = () => window.JBC;
  const BN = "০১২৩৪৫৬৭৮৯";
  const bn = (n) => String(n).replace(/\d/g, (d) => BN[d]);
  const sh = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

  const kid = (x, y, shirt, girl, s = 1, wave = false) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-20" y="32" width="40" height="52" rx="15" fill="${shirt}"/><rect x="-16" y="80" width="12" height="28" rx="6" fill="#3a3f58"/><rect x="4" y="80" width="12" height="28" rx="6" fill="#3a3f58"/>
    ${wave ? '<path d="M18 42l22-26" stroke="#c98b5e" stroke-width="9" stroke-linecap="round"/>' : ""}
    <circle cy="12" r="22" fill="#c98b5e"/>
    ${girl ? '<path d="M-23 12c-2-24 13-33 23-33s26 8 23 33c-6-11-11-16-23-16s-17 5-23 16z" fill="#2b2230"/><path d="M-23 10c-6 16-2 30 4 36l4-27z" fill="#2b2230"/><path d="M23 10c6 16 2 30-4 36l-4-27z" fill="#2b2230"/>' : '<path d="M-22 8c0-20 11-29 22-29s23 8 22 29c-6-8-12-12-22-12s-16 4-22 12z" fill="#2b2230"/>'}
    <circle cx="-7" cy="13" r="2.8" fill="#2b2230"/><circle cx="7" cy="13" r="2.8" fill="#2b2230"/><path d="M-8 22q8 7 16 0" stroke="#7a3b2a" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
  const bubble = (x, y, w, text, col = "#e8890c") => `<g transform="translate(${x} ${y})"><rect width="${w}" height="34" rx="14" fill="#fff" stroke="${col}" stroke-width="3"/><text x="${w / 2}" y="23" font-size="15" font-weight="800" text-anchor="middle" fill="#7a4100" font-family="system-ui,sans-serif">${text}</text></g>`;
  const HERO = `<svg viewBox="0 0 560 300" role="img" aria-label="সকালের সোনালি রোদে স্কুলের গেটে মিতু আর রনি হাত নেড়ে বলছে Good morning! আর Have a great day!">
    <defs><linearGradient id="e2sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd27a"/><stop offset="1" stop-color="#fff3d6"/></linearGradient></defs>
    <rect width="560" height="300" fill="url(#e2sky)"/>
    <g transform="translate(280 250)">${Array.from({ length: 12 }, (_, i) => `<path d="M0 0L${Math.cos(Math.PI * (i / 11)) * -300} ${Math.sin(Math.PI * (i / 11)) * -300}" stroke="#fff6da" stroke-width="14" opacity=".45"/>`).join("")}<circle r="70" fill="#ffb627"/><circle r="52" fill="#ffc94d"/></g>
    <path d="M0 236q140-24 280 0t280 0v64H0z" fill="#8fcf6f"/><path d="M0 262h560v38H0z" fill="#d8b98c"/>
    <rect x="40" y="120" width="16" height="140" fill="#7a5a3a"/><rect x="504" y="120" width="16" height="140" fill="#7a5a3a"/><path d="M40 120h480" stroke="#7a5a3a" stroke-width="10"/>
    <rect x="200" y="96" width="160" height="30" rx="6" fill="#fff" stroke="#7a5a3a" stroke-width="3"/><text x="280" y="117" font-size="15" font-weight="800" text-anchor="middle" fill="#7a4100" font-family="system-ui,sans-serif">SUNRISE SCHOOL</text>
    ${kid(170, 150, "#f2a93b", true, 0.95, true)}${kid(390, 150, "#3b8fd9", false, 0.95, true)}
    ${bubble(70, 66, 150, "Good morning!")}${bubble(380, 66, 170, "Have a great day!", "#2f9e62")}
  </svg>`;

  /* ---------- বিষয়বস্তু (নিজস্ব) ---------- */
  const OUTCOMES = [
    "সকালের গান গেয়ে বন্ধু আর শিক্ষককে হাসিমুখে Good morning বলতে পারব।",
    "How are you today? জিজ্ঞেস করতে আর নিজের অবস্থা অনুযায়ী নানাভাবে উত্তর দিতে পারব।",
    "কেউ অসুস্থ বা ক্লান্ত বললে সহানুভূতি জানাতে পারব (I'm sorry to hear that. Get well soon!)।",
    "Have a great day — এভাবে পাঁচ রকমে শুভকামনা জানাতে আর তার উত্তর দিতে পারব (Thank you! You too.)।",
    "বিশেষ মুহূর্তে ঠিক শুভেচ্ছা বাছতে পারব: Good luck, Have a safe journey, Happy birthday ইত্যাদি।",
    "বন্ধুর জন্য ছোট একটি Good morning কার্ড লিখতে পারব।",
  ];
  const WARMUP = [
    ["সকাল ৮টায় শিক্ষককে দেখলে কী বলবে?", ["Good morning, sir.", "Good night, sir.", "Good evening, sir.", "Goodbye, sir."], "সকাল থেকে দুপুর ১২টা পর্যন্ত Good morning।"],
    ["“How are you?” — ঠিক উত্তর কোনটি?", ["I'm fine, thank you.", "I'm Rafi.", "I'm in Class Four.", "Yes, I am."], "কেমন আছ জানতে চাইলে নিজের অবস্থা বলি।"],
    ["“Thank you” এর জবাবে কী বলা যায়?", ["You're welcome.", "Good morning.", "I'm fine.", "Thank you."], "কেউ ধন্যবাদ দিলে বলি You're welcome।"],
  ];
  const SONG = ["Good morning, good morning, the sun is up and bright!", "Good morning, good morning, the birds are taking flight.", "How are you today, my friend? How are you today?", "I'm fine, I'm fine, thank you! Have a great, great day!"];
  const WISHES = ["Have a great day!", "Have a good day!", "Have a nice day!", "Enjoy your day!", "Wishing you a wonderful day!"];
  const FEEL = [
    { e: "😀", a: "I'm great, thank you!", bn: "দারুণ আছি", r: "That's wonderful!" },
    { e: "🙂", a: "I'm fine, thank you.", bn: "ভালো আছি", r: "Good to hear that." },
    { e: "😊", a: "I'm very well, thanks.", bn: "খুব ভালো আছি", r: "Glad to hear that!" },
    { e: "😐", a: "I'm OK. Not bad.", bn: "মোটামুটি", r: "I hope your day gets better!" },
    { e: "😴", a: "I'm a bit tired.", bn: "একটু ক্লান্ত", r: "Oh! Take some rest, please." },
    { e: "🤒", a: "Not so well. I have a cold.", bn: "ভালো নেই, সর্দি লেগেছে", r: "I'm sorry to hear that. Get well soon!" },
  ];
  const TALK = [
    ["Mitu", "Good morning, Karim Uncle!"], ["Karim Uncle", "Good morning, Mitu! How are you today?"], ["Mitu", "I'm great, thank you. How are you?"],
    ["Karim Uncle", "I'm very well. You look happy today!"], ["Mitu", "Yes! We have a drawing class today."], ["Karim Uncle", "Wonderful! Have a great day, Mitu."], ["Mitu", "Thank you! You too, Uncle."],
  ];
  const SPECIAL = [
    ["Your friend is going to Cox's Bazar by bus.", "Have a safe journey!", "নিরাপদে যাত্রা করো"],
    ["Your friend has a test today.", "Good luck!", "শুভকামনা / ভালো করো"],
    ["Today is your cousin's birthday.", "Happy birthday!", "শুভ জন্মদিন"],
    ["Your teacher has a fever.", "Get well soon!", "তাড়াতাড়ি সেরে ওঠো"],
    ["It is Thursday afternoon. School is off for two days.", "Have a nice weekend!", "ছুটির দিনগুলো ভালো কাটুক"],
    ["Your family is sitting down to lunch.", "Enjoy your meal!", "মজা করে খাও"],
    ["Your friend won the first prize in a race.", "Congratulations!", "অভিনন্দন"],
  ];
  const FINAL = [
    ["সহজ", "Your friend says, “Have a great day!” What do you say?", ["Thank you! You too.", "Good night!", "I'm fine.", "Happy birthday!"], "শুভকামনার উত্তরে ধন্যবাদ দিয়ে ফিরিয়ে শুভকামনা: Thank you! You too."],
    ["সহজ", "Which one is a way to wish someone a good day?", ["Enjoy your day!", "How old are you?", "Sit down, please.", "What's your name?"], "Enjoy your day! মানে দিনটা উপভোগ করো।"],
    ["সহজ", "Fill in: How ___ you today?", ["are", "is", "am", "do"], "you-এর সাথে are: How are you?"],
    ["সহজ", "Your friend has a cold. What do you say?", ["I'm sorry to hear that. Get well soon!", "Congratulations!", "Have a safe journey!", "That's wonderful!"], "অসুস্থ শুনলে সহানুভূতি আর দ্রুত সেরে ওঠার কামনা।"],
    ["মাঝারি", "Your brother is going to Dhaka by train. What do you say?", ["Have a safe journey!", "Happy birthday!", "Get well soon!", "Enjoy your meal!"], "কেউ ভ্রমণে গেলে বলি Have a safe journey!"],
    ["মাঝারি", "Your friend has an exam today. What do you say?", ["Good luck!", "Good night!", "Get well soon!", "Same to you!"], "পরীক্ষা বা প্রতিযোগিতার আগে Good luck!"],
    ["মাঝারি", "Choose the correct sentence.", ["Have a nice day!", "Have nice a day!", "Have a day nice!", "A nice have day!"], "ক্রম: Have + a + বিশেষণ (nice) + day।"],
    ["মাঝারি", "“I'm a bit tired.” — বাংলায় এর মানে কী?", ["আমি একটু ক্লান্ত", "আমি খুব খুশি", "আমি অসুস্থ", "আমি দেরি করেছি"], "a bit = একটু, tired = ক্লান্ত।"],
    ["মাঝারি", "When do we usually say “Have a great day”?", ["When we say goodbye in the day", "When we meet at night", "When we go to bed", "When someone is ill"], "দিনের বেলা বিদায় নেওয়ার সময় বা কথা শেষে শুভকামনা হিসেবে বলি।"],
    ["চ্যালেঞ্জ", "Rafi: “Good morning, Tania! How are you?” Tania: “I'm great, thanks. ___”", ["And you?", "Good night!", "Get well soon!", "You're welcome."], "কেউ কেমন আছি জানতে চাইলে উত্তর দিয়ে তাকেও জিজ্ঞেস করি: And you?"],
    ["চ্যালেঞ্জ", "Which wish does NOT match the situation “It's your friend's birthday”?", ["Have a safe journey!", "Happy birthday!", "Have a wonderful day!", "Many happy returns of the day!"], "জন্মদিনে যাত্রার শুভেচ্ছা মানায় না।"],
    ["চ্যালেঞ্জ", "Put in order: day / wonderful / you / a / Wishing", ["Wishing you a wonderful day.", "Wishing a you wonderful day.", "You wishing a wonderful day.", "Wishing you wonderful a day."], "Wishing + you + a + wonderful + day।"],
  ];
  const MISTAKES = [
    ["Good night দিয়ে দেখা হলে শুভেচ্ছা", "Good night শুধু রাতে বিদায় বা ঘুমাতে যাওয়ার সময়। সকালে দেখা হলে Good morning, বিদায়ে Have a great day!"],
    ["একই উত্তর বারবার", "সবসময় শুধু “I'm fine” নয় — I'm great!, I'm very well, Not bad — নিজের সত্যিকারের অবস্থা বলো।"],
    ["Have nice a day", "শব্দের ক্রম: Have a nice day। a-এর পরে বিশেষণ, তারপর day।"],
    ["ভুল মুহূর্তে ভুল শুভেচ্ছা", "পরীক্ষার আগে Good luck, জন্মদিনে Happy birthday, ভ্রমণে Have a safe journey — পরিস্থিতি দেখে বাছো।"],
  ];
  const CAN = ["সকালের গানটি গাইতে পারি", "How are you today? জিজ্ঞেস করতে পারি", "নিজের অবস্থা অনুযায়ী উত্তর দিতে পারি", "কেউ অসুস্থ হলে সহানুভূতি জানাতে পারি", "পাঁচ রকমে শুভকামনা জানাতে পারি", "শুভকামনার উত্তর দিতে পারি (Thank you! You too.)", "পরিস্থিতি বুঝে ঠিক শুভেচ্ছা বাছতে পারি", "Good morning কার্ড লিখতে পারি"];
  const PLAN = [
    ["দিন ১", "আগে যাচাই + পাঠ ১ (সকালের গান) + পাঠ ২ (How are you?)", "🏠 সকালে পরিবারের সবাইকে গান গেয়ে Good morning বলা।"],
    ["দিন ২", "পাঠ ৩ (শুভকামনা আর উত্তর) + অভিনয়", "🏠 বাড়ি থেকে বের হওয়ার সময় কাউকে Have a great day! বলা।"],
    ["দিন ৩", "পাঠ ৪ (বিশেষ মুহূর্তের শুভেচ্ছা) + গল্প", "🏠 পরিবারের কারও জন্য পরিস্থিতি অনুযায়ী শুভেচ্ছা বলা।"],
    ["দিন ৪", "পাঠ ৫ (কার্ড লিখি) + খেলা + চূড়ান্ত যাচাই", "🏠 একটি Good morning কার্ড লিখে কাউকে উপহার দেওয়া।"],
  ];

  function render(ctx) {
    const { root, esc, say, head, foot, lessonId } = ctx;
    const J = C(); const PLAY = window.JB_PLAY[lessonId];
    document.querySelector("main")?.classList.add("jb-th-c4e2");
    const mcq = (q, o, n, w) => J.mcq(esc, q, o, n, w);
    const sayBtn = (t, cls = "jb-line") => `<button type="button" class="${cls}" data-say="${esc(t)}">${esc(t)} <span aria-hidden="true">🔊</span></button>`;
    const think = (q, a) => `<details class="jb-think"><summary>🤔 আগে ভাবো: ${q}</summary><p>${a}</p></details>`;
    const steps = ["আগে যাচাই", "1 Song", "2 How are you?", "3 Wishes", "4 Special wishes", "5 My card", "Final test"];

    root.innerHTML = head
      + `<nav class="jb-path" aria-label="ইউনিটের ধাপ"><a href="#video">🎬 ভিডিও পাঠ</a>${steps.map((s, i) => `<a href="#s${i}">${s}</a>`).join("")}<a href="#story">📖 গল্প</a><a href="#games">🎮 খেলা</a><a href="#more">✍️ More practice</a></nav>`
      + `<section class="jb-sec jb-video" id="video"><h2>🎬 ভিডিও পাঠ · Have a Great Day!</h2><p class="jb-note">শুভেচ্ছা জানানো আর তার উত্তর দেওয়া শোনো। এবার নিজে বলো।</p><video controls preload="none" playsinline aria-label="Have a Great Day!" poster="assets/c4-english-2-poster.jpg" width="960" height="540"><source src="assets/video/c4-english-2.mp4" type="video/mp4"></video></section>`
      + `<section class="jb-sec jb-outcomes"><h2>এই ইউনিট শেষে আমি পারব</h2><ol>${OUTCOMES.map((o) => `<li>${esc(o)}</li>`).join("")}</ol>`
      + `<p class="jb-meta"><span>⏱ মোট ৪ দিন, রোজ ২০–২৫ মিনিট</span><span>🔊 সব ইংরেজি লাইনে ছুঁলে শোনা যাবে — শুনে জোরে বলো</span></p></section>`

      + `<section class="jb-sec" id="s0"><h2>আগে যাচাই করি</h2><p class="jb-note">Unit 1-এর শুভেচ্ছাগুলো মনে আছে তো?</p>`
      + WARMUP.map((w, i) => mcq(w[0], w[1], "w" + i, w[2])).join("") + `<p class="jb-result" data-warm hidden></p></section>`

      /* পাঠ ১ */
      + `<section class="jb-sec jb-lesson" id="s1"><p class="jb-step">পাঠ ১ · Listen and sing</p><h2>সকালের গান</h2>`
      + think("সকালে স্কুলে ঢুকে বন্ধুকে দেখলে প্রথম কোন দুটি কথা বলবে?", "<b>Good morning!</b> তারপর <b>How are you today?</b> — শুভেচ্ছা আর খোঁজখবর।")
      + `<p>আমাদের নিজেদের লেখা একটি ছোট্ট সকালের গান। প্রতিটি লাইন ছুঁয়ে শোনো, তারপর তালি দিয়ে গাও। শেষ লাইনটা খেয়াল করো — সেখানেই শুভকামনা!</p>`
      + `<div class="jb-song">${SONG.map((l, i) => `<button type="button" class="jb-line jb-song-l" data-say="${esc(l)}" style="--i:${i}"><span aria-hidden="true">${["☀️", "🐦", "🙂", "🌈"][i]}</span> ${esc(l)}</button>`).join("")}</div>`
      + `<p><button type="button" class="jr-pill" data-sing>▶ পুরো গান একসাথে শুনি</button></p>`
      + `<div class="jb-box"><h3>শব্দের মানে</h3><p><b>bright</b> = উজ্জ্বল · <b>taking flight</b> = উড়ে যাচ্ছে · <b>today</b> = আজ · <b>Have a great day!</b> = তোমার দিনটা দারুণ কাটুক!</p></div>`
      + `<h3>শেষ লাইন বদলে গাও</h3><p class="jb-note">একটি শুভকামনা বাছো — গানের শেষ লাইন বদলে যাবে। শুনে গাও!</p><div class="jb-swap" data-swap></div></section>`

      /* পাঠ ২ */
      + `<section class="jb-sec jb-lesson" id="s2"><p class="jb-step">পাঠ ২ · Speak</p><h2>How are you today? — নানা রকম উত্তর</h2>`
      + think("রোজ শুধু “I'm fine” বলো? আজ যদি একটু ক্লান্ত লাগে, সত্যিটা কীভাবে বলবে?", "<b>I'm a bit tired.</b> বন্ধু তখন বলতে পারে <b>Oh! Take some rest, please.</b> সত্যিকারের অনুভূতি বললে কথা জমে ওঠে।")
      + `<p>একটি মুখ বাছো — দেখো মিতু কী উত্তর দেয় আর রনি কীভাবে জবাব দেয়।</p><div class="jb-feel" data-feel><div class="jb-feel-faces" role="group" aria-label="অনুভূতি বাছো">${FEEL.map((f, i) => `<button type="button" data-f="${i}" aria-pressed="${i === 0}" aria-label="${f.bn}"><span>${f.e}</span><small>${f.bn}</small></button>`).join("")}</div><div class="jb-feel-talk" data-ftalk></div></div>`
      + `<div class="jb-box"><h3>মনে রাখি</h3><p>উত্তর দিয়ে চুপ থেকো না — উল্টো প্রশ্ন করো: <b>And you?</b> / <b>How about you?</b></p></div>`
      + mcq("“Not so well. I have a headache.” — শুনে কী বলবে?", ["I'm sorry to hear that. Get well soon!", "That's wonderful!", "Good luck!", "Have a safe journey!"], "r1", "কেউ ভালো নেই বললে সহানুভূতি জানাই।") + `</section>`

      /* পাঠ ৩ */
      + `<section class="jb-sec jb-lesson" id="s3"><p class="jb-step">পাঠ ৩ · Language focus</p><h2>শুভকামনা জানাই, উত্তর দিই</h2>`
      + think("কথা শেষে বিদায় নেওয়ার সময় শুধু “Bye” না বলে আর কী বলা যায়?", "<b>Have a great day!</b> — আর অন্যজন বলবে <b>Thank you! You too.</b>")
      + `<div class="jb-pair2"><div class="jb-box"><h3>শুভকামনার ৫টি উপায়</h3>${WISHES.map((w) => sayBtn(w)).join("")}</div><div class="jb-box"><h3>উত্তর দেওয়ার উপায়</h3>${["Thank you! You too.", "Thanks! Same to you.", "Thank you so much!"].map((w) => sayBtn(w)).join("")}<p class="jb-small">কেউ শুভকামনা জানালে ধন্যবাদ দিয়ে তাকেও শুভকামনা ফিরিয়ে দিই।</p></div></div>`
      + `<h3>স্কুলের গেটে: শুনি আর বলি</h3><div class="jb-talk">${TALK.map(([who, line]) => `<button type="button" class="jb-bubble ${who === "Mitu" ? "is-right" : ""}" data-say="${esc(line)}"><small>${esc(who)}</small>${esc(line)} <span aria-hidden="true">🔊</span></button>`).join("")}</div>`
      + `<div class="jb-role" data-role><p><b>অভিনয় করি:</b> তুমি মিতু। করিম চাচার লাইন শোনো, তারপর নিজের লাইন মনে করে বলো, তারপর মিলিয়ে দেখো।</p><button type="button" class="jr-pill" data-role-start>শুরু করি</button><div data-role-box></div></div>`
      + mcq("Which reply is correct? — “Enjoy your day!”", ["Thanks! Same to you.", "I'm sorry to hear that.", "Good luck!", "How are you?"], "r2", "শুভকামনার উত্তরে ধন্যবাদ আর ফিরতি শুভকামনা।") + `</section>`

      /* পাঠ ৪ */
      + `<section class="jb-sec jb-lesson" id="s4"><p class="jb-step">পাঠ ৪ · Wishes for special moments</p><h2>ঠিক মুহূর্তে ঠিক শুভেচ্ছা</h2>`
      + think("বন্ধু বলল, “আজ আমার গণিত পরীক্ষা।” Have a great day বলবে, নাকি আরও মানানসই কিছু?", "<b>Good luck!</b> — পরীক্ষা, খেলা বা প্রতিযোগিতার আগে এটাই সবচেয়ে মানানসই।")
      + `<div class="jb-wishcards">${SPECIAL.map(([sit, wish, m]) => `<article><p class="jb-small">${esc(sit)}</p>${sayBtn(wish, "jb-chip")}<p class="jb-small">${esc(m)}</p></article>`).join("")}</div>`
      + `<h3>খেলা: কোন শুভেচ্ছা?</h3><div class="jb-game-box" data-wishgame></div></section>`

      /* পাঠ ৫ */
      + `<section class="jb-sec jb-lesson" id="s5"><p class="jb-step">পাঠ ৫ · Write</p><h2>বন্ধুর জন্য Good morning কার্ড</h2>`
      + `<p>ঘরগুলো বাছো — নিচে কার্ড তৈরি হবে। 🔊 চেপে শোনো, তারপর খাতায় বা কাগজে রঙিন করে লেখো। <small>(কিছুই সংরক্ষণ বা কোথাও পাঠানো হয় না।)</small></p>`
      + `<div class="jb-builder" data-card>
          <label>কাকে <select data-c="to">${["Tania", "Rafi", "Mother", "my teacher", "Grandpa", "my best friend"].map((x) => `<option>${x}</option>`).join("")}</select></label>
          <label>কেমন সকাল <select data-c="sky">${["The sun is bright today.", "It is a rainy morning.", "It is a cool winter morning.", "The birds are singing outside."].map((x) => `<option>${x}</option>`).join("")}</select></label>
          <label>শুভকামনা <select data-c="wish">${[...WISHES, "Good luck in your test!"].map((x) => `<option>${x}</option>`).join("")}</select></label>
          <label>কার কাছ থেকে <select data-c="from">${["Mitu", "Roni", "your friend", "your student", "your grandchild"].map((x) => `<option>${x}</option>`).join("")}</select></label>
        </div><div class="jb-gmcard" data-cardout></div>`
      + `<div class="jb-box"><h3>জোড়ায় কাজ</h3><p>১) পাশের বন্ধুকে জিজ্ঞেস করো: How are you today? ২) তার উত্তর শুনে ঠিক জবাব দাও। ৩) বিদায়ে একটি শুভকামনা বলো, সে উত্তর দেবে। ৪) ভূমিকা বদলে আবার করো।</p></div></section>`

      + `<section class="jb-sec jb-story" id="story"><p class="jb-step">গল্প</p><h2>📖 Story: Tamim's Great Day</h2><p class="jb-note">তামিমের একটি দিন — সকাল থেকে রাত, কতজনকে কতভাবে শুভেচ্ছা! 🔊 Listen চেপে শোনো, “বাংলায় বুঝি” খুলে মিলিয়ে নাও।</p><div data-story></div></section>`
      + `<section class="jb-sec jb-arena" id="games"><p class="jb-step">খেলার মাঠ</p><h2>🎮 খেলতে খেলতে অনুশীলন</h2><div data-arena></div></section>`
      + `<section class="jb-sec"><h2>যে ভুলগুলো সাবধানে এড়াব</h2><div class="jb-mgrid">${MISTAKES.map(([t, d]) => `<div><h3>⚠️ ${esc(t)}</h3><p>${esc(d)}</p></div>`).join("")}</div></section>`
      + `<section class="jb-sec jb-game" id="s6"><h2>চূড়ান্ত যাচাই: ${bn(FINAL.length)}টি প্রশ্ন</h2><p class="jb-note">সহজ → মাঝারি → চ্যালেঞ্জ। ১০টি বা বেশি ঠিক হলে স্টিকার!</p><div data-final></div></section>`
      + `<section class="jb-sec jb-more" id="more"><p class="jb-step">More practice</p><h2>✍️ খাতায় লেখার অনুশীলন</h2><p class="jb-note">স্তর বেছে নাও — প্রতিবার নতুন ১০টি প্রশ্ন। খাতায় লিখে তারপর উত্তর মিলিয়ে নাও।</p><div data-sheet></div></section>`
      + `<section class="jb-sec jb-can"><h2>I can ✓</h2><p class="jb-note">নিজে যাচাই করে টিক দাও।</p><div>${CAN.map((c, i) => `<label><input type="checkbox" data-can-i="${i}"> ${esc(c)}</label>`).join("")}</div></section>`
      + `<section class="jb-sec jb-home"><h2>অভিভাবক ও শিক্ষকের জন্য: ৪ দিনের পরিকল্পনা</h2><div class="jb-table" role="table">${PLAN.map(([d, a, h]) => `<div role="row"><b role="cell">${d}</b><span role="cell">${esc(a)}</span><span role="cell">${esc(h)}</span></div>`).join("")}</div>
        <h3>শ্রেণিকক্ষে পড়ানোর ধাপ</h3><ol class="jb-rules"><li><b>গান দিয়ে শুরু:</b> রোজ ক্লাসের শুরুতে সবাই মিলে সকালের গানটি গাইবে; শেষ লাইনটি পালা করে একেকজন বদলাবে।</li><li><b>অনুভূতির কার্ড:</b> মুখের ছবি আঁকা কার্ড তুলে ধরুন, শিক্ষার্থীরা সেই অনুযায়ী How are you?-এর উত্তর দেবে।</li><li><b>পরিস্থিতি-খেলা:</b> “আমি বাসে করে নানাবাড়ি যাচ্ছি” — শ্রেণি মিলে ঠিক শুভেচ্ছা বলবে।</li><li><b>উত্তর ফেরাতে শেখান:</b> শুভকামনা পেলে সবসময় Thank you! You too. — এটি অভ্যাস করান।</li></ol>
        <p>বাড়িতে: সকালে শিশু স্কুলে যাওয়ার সময় আপনি বলুন “Have a great day!” — শিশু যেন উত্তর দেয় “Thank you! You too.” ছোট ছোট রোজকার কথায়ই ভাষা শেখা হয়।</p></section>`
      + foot;

    J.wire(root, ctx, { warmOut: "[data-warm]", warmAll: "চমৎকার! এবার সকালের গান দিয়ে শুরু করি।", warmSome: "Unit 1-এর শুভেচ্ছার ঘড়িটা আরেকবার দেখে নিতে পারো।" });

    root.querySelector("[data-sing]").onclick = () => say(SONG.join(" "), "en-GB");
    const swap = root.querySelector("[data-swap]"); let sw = 0;
    const drawSwap = () => {
      const last = `I'm fine, I'm fine, thank you! ${WISHES[sw]}`;
      swap.innerHTML = `<div class="jr-levels" role="group" aria-label="শুভকামনা">${WISHES.map((w, i) => `<button type="button" data-sw="${i}" aria-pressed="${i === sw}">${esc(w)}</button>`).join("")}</div><p class="jb-swap-out">${sayBtn(last, "jb-chip")}</p>`;
      swap.querySelectorAll("[data-sw]").forEach((b) => (b.onclick = () => { sw = Number(b.dataset.sw); drawSwap(); say(`I'm fine, I'm fine, thank you! ${WISHES[sw]}`, "en-GB"); }));
    };
    drawSwap();

    const feel = root.querySelector("[data-feel]");
    const drawFeel = (i) => {
      const f = FEEL[i];
      feel.querySelectorAll("[data-f]").forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.f) === i)));
      feel.querySelector("[data-ftalk]").innerHTML = `<div class="jb-talk">${[["Roni", "Good morning, Mitu! How are you today?"], ["Mitu", f.a + " And you?"], ["Roni", i >= 4 ? f.r : "I'm fine too. " + f.r]].map(([w, l]) => `<button type="button" class="jb-bubble ${w === "Mitu" ? "is-right" : ""}" data-say="${esc(l)}"><small>${w}</small>${esc(l)} <span aria-hidden="true">🔊</span></button>`).join("")}</div>`;
    };
    feel.addEventListener("click", (e) => { const b = e.target.closest("[data-f]"); if (b) drawFeel(Number(b.dataset.f)); });
    drawFeel(0);

    /* অভিনয় */
    const roleBox = root.querySelector("[data-role-box]");
    root.querySelector("[data-role-start]").onclick = () => {
      let k = 0;
      const step = () => {
        if (k >= TALK.length) { roleBox.innerHTML = '<p class="jb-why">🎉 দারুণ! এবার বন্ধুর সাথে ভূমিকা বদলে আবার করো।</p>'; return; }
        const [who, line] = TALK[k];
        if (who !== "Mitu") { say(line, "en-GB"); roleBox.innerHTML = `<p class="jb-role-t">👨 <b>${who}:</b> ${esc(line)}</p><button type="button" class="jr-pill" data-rn>পরের লাইন →</button>`; }
        else roleBox.innerHTML = `<p class="jb-role-t">🧒 <b>Mitu (তুমি):</b> <span class="jb-hide">${esc(line)}</span></p><button type="button" class="jr-pill" data-show>বলেছি, মিলিয়ে দেখি</button>`;
        roleBox.querySelector("[data-rn]")?.addEventListener("click", () => { k += 1; step(); });
        roleBox.querySelector("[data-show]")?.addEventListener("click", (ev) => { roleBox.querySelector(".jb-hide").classList.add("is-shown"); say(line, "en-GB"); ev.target.textContent = "পরের লাইন →"; ev.target.onclick = () => { k += 1; step(); }; }, { once: true });
      };
      step();
    };

    /* খেলা: কোন শুভেচ্ছা */
    const wg = root.querySelector("[data-wishgame]"); let gi = 0, gs = 0; const order = sh(SPECIAL);
    const newW = () => {
      if (gi >= order.length) { wg.innerHTML = `<p class="jb-why">স্কোর ${bn(gs)} / ${bn(order.length)}। <button type="button" class="jr-pill" data-ga>আবার খেলি</button></p>`; wg.querySelector("[data-ga]").onclick = () => { gi = 0; gs = 0; newW(); }; return; }
      const [sit, ans] = order[gi]; const opts = sh([ans, ...sh(SPECIAL.filter((x) => x[1] !== ans)).slice(0, 3).map((x) => x[1])]);
      wg.innerHTML = `<p class="jb-q">${bn(gi + 1)}) ${esc(sit)}</p><div class="jb-opts">${opts.map((o) => `<button type="button" class="jb-opt" data-g="${esc(o)}">${esc(o)}</button>`).join("")}</div>`;
      wg.querySelectorAll("[data-g]").forEach((b) => (b.onclick = () => {
        if (wg.dataset.lock) return; wg.dataset.lock = "1";
        const ok = b.dataset.g === ans; ctx.tone(ok); if (ok) gs += 1; b.classList.add(ok ? "is-right" : "is-wrong");
        if (!ok) wg.querySelector(`[data-g="${CSS.escape(ans)}"]`)?.classList.add("is-right");
        say(ans, "en-GB"); setTimeout(() => { delete wg.dataset.lock; gi += 1; newW(); }, 1500);
      }));
    };
    newW();

    /* কার্ড */
    const card = root.querySelector("[data-card]"), out = root.querySelector("[data-cardout]");
    const drawCard = () => {
      const f = Object.fromEntries([...card.querySelectorAll("[data-c]")].map((x) => [x.dataset.c, x.value]));
      const lines = [`Dear ${f.to},`, "Good morning!", f.sky, "How are you today?", f.wish, `From ${f.from}`];
      out.innerHTML = `<div class="jb-gmcard-in"><span aria-hidden="true" class="jb-gmsun">☀️</span>${lines.map((l, i) => `<button type="button" class="jb-line ${i === 0 || i === 5 ? "is-plain" : ""}" data-say="${esc(l)}">${esc(l)}</button>`).join("")}</div>`;
    };
    card.addEventListener("change", drawCard); drawCard();

    /* আরও অনুশীলন */
    const BANKS = {
      1: SPECIAL.map(([s, w]) => ({ q: `${s} — Write a wish.`, a: w })).concat(WISHES.map((w) => ({ q: `Complete: ${w.replace(/(great|good|nice|your|wonderful)/, "____")}`, a: w }))),
      2: [["Have a great day!", "Thank you! You too."], ["How are you today?", "I'm fine, thank you. And you?"], ["I have a cold.", "I'm sorry to hear that. Get well soon!"], ["I won the drawing competition!", "Congratulations!"], ["Enjoy your day!", "Thanks! Same to you."], ["Good morning, class!", "Good morning, teacher!"], ["I'm going to Sylhet by train.", "Have a safe journey!"], ["I'm very tired today.", "Oh! Take some rest, please."], ["Tomorrow is my English test.", "Good luck!"]].map(([q, a]) => ({ q: `Reply: “${q}”`, a })),
      3: [["two friends meeting in the morning", "A: Good morning! How are you today? B: I'm great, thanks. And you? A: I'm fine. Have a great day! B: Thank you! You too."], ["you and your teacher before a test", "You: Good morning, sir. Teacher: Good morning! Are you ready for the test? You: Yes, sir. Teacher: Good luck! You: Thank you, sir."], ["you and a sick friend", "You: Hi! How are you? Friend: Not so well. I have a fever. You: I'm sorry to hear that. Get well soon! Friend: Thank you."], ["you and your cousin going on a trip", "Cousin: I'm going to Rangamati today. You: Wow! Have a safe journey! Cousin: Thanks! See you soon."]].map(([q, a]) => ({ q: `Write a 4-line dialogue: ${q}.`, a })),
    };
    J.sheet(root.querySelector("[data-sheet]"), ctx, (lv) => { const b = BANKS[lv]; const it = b[rnd(0, b.length - 1)]; return { q: esc(it.q), a: esc(it.a) }; }, { en: true, levels: [["Wish", 1], ["Reply", 2], ["Dialogue", 3]], count: 8 });

    J.finalTest(root.querySelector("[data-final]"), ctx, FINAL, 10, "is-en");
    if (window.JBX) {
      window.JBX.story(root.querySelector("[data-story]"), { ctx, id: lessonId + "-story", pages: PLAY.story, lang: "en", endHtml: PLAY.storyEnd });
      window.JBX.arena(root.querySelector("[data-arena]"), PLAY.games(ctx, window.JBX));
    }
    J.can(root, ctx);
  }

  /* ---------- গল্প: Tamim's Great Day ---------- */
  const scene = (sky, sun, line, who = "Tamim") => `<svg viewBox="0 0 400 230" role="img" aria-label="তামিম বলছে: ${line}">
    <rect width="400" height="230" fill="${sky}"/>${sun ? `<circle cx="${sun[0]}" cy="${sun[1]}" r="26" fill="#ffc531"/>` : '<circle cx="330" cy="46" r="20" fill="#fdf1b8"/><circle cx="340" cy="40" r="18" fill="' + sky + '"/>'}
    <path d="M0 176q100-16 200 0t200 0v54H0z" fill="${sun ? "#8fcf6f" : "#2c4a3a"}"/>
    ${kid(110, 92, "#3b8fd9", false, 0.95, true)}
    <g transform="translate(150 30)"><rect width="230" height="56" rx="16" fill="#fff" stroke="#e8890c" stroke-width="3"/><text x="115" y="34" font-size="${line.length > 26 ? 13 : line.length > 20 ? 15 : 18}" font-weight="800" text-anchor="middle" fill="#7a4100" font-family="system-ui,sans-serif">${line}</text></g>
    <text x="110" y="222" font-size="14" font-weight="700" text-anchor="middle" fill="#fff" font-family="system-ui,sans-serif">${who}</text></svg>`;
  const STORY = [
    { title: "Morning at home", art: scene("#ffe6a8", [330, 60], "Good morning, Ammu!"), text: "Tamim wakes up early. The sun is bright. He goes to the kitchen and says, <b>“Good morning, Ammu!”</b> His mother smiles. “Good morning, Tamim! How are you today?” “I'm great, Ammu!” says Tamim.", gloss: "তামিম ভোরে ওঠে। রান্নাঘরে গিয়ে মাকে বলে, “Good morning, আম্মু!” মা হেসে জিজ্ঞেস করেন, আজ কেমন আছ? তামিম বলে, দারুণ আছি!", q: ["How does Tamim feel this morning?", ["He feels great.", "He feels tired.", "He feels sick.", "He feels sad."], "Tamim says, “I'm great, Ammu!”"], hint: "Tamim-এর উত্তরটা আবার পড়ো।" },
    { title: "The rickshaw ride", art: scene("#ffe6a8", [300, 50], "Have a good day, Uncle!"), text: "Tamim goes to school by rickshaw. When he gets down, he pays the rickshaw puller and says, <b>“Thank you. Have a good day, Uncle!”</b> The man smiles. “Thank you! You too, beta.”", gloss: "তামিম রিকশায় স্কুলে যায়। নামার সময় ভাড়া দিয়ে বলে, ধন্যবাদ, চাচা, আপনার দিন ভালো কাটুক। চাচা হেসে বলেন, তোমারও।", q: ["What does the rickshaw puller say back?", ["Thank you! You too.", "Good night!", "Get well soon!", "Happy birthday!"], "শুভকামনার উত্তরে ধন্যবাদ আর ফিরতি শুভকামনা।"], hint: "Uncle-এর কথাটা খুঁজে দেখো।" },
    { title: "A sick friend", art: scene("#fff0c9", [240, 40], "Get well soon, Nila!"), text: "In class, Tamim sees his friend Nila. She looks pale. “How are you, Nila?” “Not so well. I have a cold,” says Nila. Tamim says kindly, <b>“I'm sorry to hear that. Get well soon!”</b>", gloss: "ক্লাসে তামিম দেখে, নীলার মুখ ফ্যাকাশে। জিজ্ঞেস করলে নীলা বলে, সর্দি লেগেছে। তামিম বলে, শুনে খারাপ লাগল, তাড়াতাড়ি সেরে ওঠো।", q: ["Why does Tamim say “Get well soon”?", ["Because Nila has a cold.", "Because Nila has a test.", "Because it is Nila's birthday.", "Because Nila is going on a trip."], "অসুস্থ বন্ধুকে Get well soon বলি।"], hint: "Nila কী সমস্যার কথা বলল?" },
    { title: "The spelling test", art: scene("#fff0c9", [200, 34], "Good luck, Rafi!"), text: "Rafi has a spelling test after the break. He is a little nervous. Tamim pats his shoulder and says, <b>“Good luck, Rafi! You can do it.”</b> “Thanks, Tamim!” says Rafi.", gloss: "বিরতির পর রাফির বানান পরীক্ষা, সে একটু ভয়ে আছে। তামিম কাঁধে হাত রেখে বলে, শুভকামনা, তুমি পারবে!", q: ["What do we say to someone before a test?", ["Good luck!", "Enjoy your meal!", "Good night!", "Have a safe journey!"], "পরীক্ষার আগে Good luck!"], hint: "Tamim রাফিকে কী বলল?" },
    { title: "Lunch time", art: scene("#ffe6a8", [150, 40], "Enjoy your meal!"), text: "At lunch, Tamim's teacher, Ms Lima, opens her tiffin box. Tamim says politely, <b>“Enjoy your meal, Miss!”</b> Ms Lima laughs. “Thank you, Tamim. You too!”", gloss: "দুপুরের খাবারের সময় লিমা ম্যাডাম টিফিন বাক্স খোলেন। তামিম ভদ্রভাবে বলে, মজা করে খান, ম্যাডাম। ম্যাডাম হেসে বলেন, তুমিও!", q: ["When do we say “Enjoy your meal”?", ["When someone is going to eat", "When someone is going to sleep", "When someone is ill", "When someone is late"], "খাওয়ার আগে Enjoy your meal!"], hint: "Ms Lima কী করছিলেন?" },
    { title: "Grandpa's journey", art: scene("#ffd6a0", [70, 80], "Have a safe journey!"), text: "In the afternoon, Grandpa is going back to his village by bus. Tamim hugs him at the gate. <b>“Have a safe journey, Dadu!”</b> “Thank you, my dear. Study well!” says Grandpa.", gloss: "বিকেলে দাদু বাসে করে গ্রামে ফিরছেন। গেটে তামিম জড়িয়ে ধরে বলে, নিরাপদে যাবেন, দাদু!", q: ["Where is Grandpa going?", ["To his village by bus", "To school by rickshaw", "To the market on foot", "To Dhaka by plane"], "Grandpa is going back to his village by bus."], hint: "প্রথম বাক্যটা পড়ো।" },
    { title: "Good night", art: scene("#2b2f5c", null, "Good night, Abbu!"), text: "At night, Tamim finishes his homework. Before bed, he says, <b>“Good night, Abbu! Good night, Ammu!”</b> His father says, “Good night, Tamim. What a great day you had!”", gloss: "রাতে তামিম বাড়ির কাজ শেষ করে। ঘুমাতে যাওয়ার আগে আব্বু-আম্মুকে বলে, শুভরাত্রি। আব্বু বলেন, আজ তোমার দিনটা দারুণ কেটেছে!", q: ["When does Tamim say “Good night”?", ["Before going to bed", "When he wakes up", "At lunch time", "When he meets his teacher"], "ঘুমাতে যাওয়ার আগে Good night।"], hint: "Good night কখন বলি, Unit 1-এ শিখেছ।" },
  ];

  function games(ctx, JBX) {
    const SIT = [...SPECIAL, ["Your friend is leaving school in the afternoon.", "Have a great day!"], ["Your aunt says, “Have a nice day!”", "Thank you! You too."], ["Your friend says, “I have a headache.”", "I'm sorry to hear that."], ["You meet your teacher at 8 a.m.", "Good morning!"]];
    const ALL = [...new Set(SIT.map((x) => x[1]))];
    return [
      { name: "Wish Rush", icon: "⚡", desc: "৬০ সেকেন্ডে যত পারো: পরিস্থিতি পড়ে ঠিক শুভেচ্ছা বাছো।", run: (box) => JBX.timed(box, { ctx, best: "best:c4e2-wish", intro: "পরিস্থিতি আসবে — দ্রুত ঠিক কথাটি বাছো!", make: () => {
        const [s, a] = SIT[rnd(0, SIT.length - 1)];
        const opts = sh([a, ...sh(ALL.filter((x) => x !== a)).slice(0, 3)]);
        return { q: `<p class="jbt-sub">${s}</p>`, opts, ans: a, why: `ঠিক উত্তর: ${a}` };
      } }) },
      { name: "Reply Match", icon: "🃏", desc: "কার্ড উল্টে কথা আর তার ঠিক উত্তর জোড়া মেলাও।", run: (box) => JBX.memory(box, { ctx, best: "best:c4e2-mem", pairs: sh([["How are you?", "I'm fine, thanks."], ["Have a great day!", "Thank you! You too."], ["I have a fever.", "Get well soon!"], ["I have a test today.", "Good luck!"], ["It's my birthday!", "Happy birthday!"], ["I'm going to Khulna.", "Have a safe journey!"], ["Thank you!", "You're welcome."]]).slice(0, 6) }) },
      { name: "Word Order", icon: "🧩", desc: "শব্দের টাইল ঠিক ক্রমে সাজিয়ে বাক্য বানাও।", run: (box) => JBX.tiles(box, { ctx, lang: "en", items: [
        { prompt: "শুভকামনা: তোমার দিন দারুণ কাটুক", parts: ["Have", "a", "great", "day!"] },
        { prompt: "আজ তুমি কেমন আছ?", parts: ["How", "are", "you", "today?"] },
        { prompt: "শুনে খারাপ লাগল", parts: ["I'm", "sorry", "to", "hear", "that."] },
        { prompt: "তোমার জন্য একটি চমৎকার দিনের কামনা", parts: ["Wishing", "you", "a", "wonderful", "day!"] },
        { prompt: "ধন্যবাদ! তোমারও", parts: ["Thank", "you!", "You", "too."] },
        { prompt: "সূর্য উঠেছে, ঝলমলে", parts: ["The", "sun", "is", "up", "and", "bright!"] },
      ] }) },
    ];
  }

  window.JB_PLAY["c4-english-2"] = { story: STORY, games, lang: "en", storyEnd: "<p>What a great day, Tamim! 🌞 এবার নিজের দিনের গল্প ইংরেজিতে ৪–৫ লাইনে লেখো: কাকে কী শুভেচ্ছা জানালে?</p>" };
  window.JB_LESSONS["c4-english-2"] = { rich: true, render, hero: { scene: HERO, hello: "সোনালি সকাল! চলো সকালের গান গাই, How are you today? জিজ্ঞেস করি, আর বন্ধুকে হাসিমুখে বলি — Have a great day!" } };
})();

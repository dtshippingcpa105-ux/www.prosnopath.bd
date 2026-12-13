/* ৪র্থ শ্রেণি English Unit 1 — story “The New Girl” আর খেলার মাঠ। সব লেখা, ছবি ও খেলা প্রশ্নপাঠের নিজস্ব। */
(() => {
  window.JB_PLAY = window.JB_PLAY || {};
  const BN = "০১২৩৪৫৬৭৮৯";
  const bn = (n) => String(n).replace(/\d/g, (d) => BN[d]);
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const sh = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

  const girl = (x, y, shirt, s = 1, hair = "#2b2230") => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-14" y="22" width="28" height="38" rx="10" fill="${shirt}"/><rect x="-11" y="58" width="8" height="18" rx="4" fill="#3a3f58"/><rect x="3" y="58" width="8" height="18" rx="4" fill="#3a3f58"/><circle cy="8" r="15" fill="#c98b5e"/><path d="M-16 8c-1-17 9-23 16-23s17 6 16 23c-4-8-8-11-16-11s-12 3-16 11z" fill="${hair}"/><path d="M-16 7c-4 12-1 21 3 25l2-19z" fill="${hair}"/><path d="M16 7c4 12 1 21-3 25l-2-19z" fill="${hair}"/><circle cx="-5" cy="9" r="2" fill="#2b2230"/><circle cx="5" cy="9" r="2" fill="#2b2230"/><path d="M-5 15q5 4 10 0" stroke="#7a3b2a" stroke-width="2" fill="none"/></g>`;
  const boy = (x, y, shirt, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-14" y="22" width="28" height="38" rx="10" fill="${shirt}"/><rect x="-11" y="58" width="8" height="18" rx="4" fill="#3a3f58"/><rect x="3" y="58" width="8" height="18" rx="4" fill="#3a3f58"/><circle cy="8" r="15" fill="#c98b5e"/><path d="M-15 5c0-14 8-20 15-20s16 6 15 20c-4-6-8-8-15-8s-11 2-15 8z" fill="#2b2230"/><circle cx="-5" cy="9" r="2" fill="#2b2230"/><circle cx="5" cy="9" r="2" fill="#2b2230"/><path d="M-5 15q5 4 10 0" stroke="#7a3b2a" stroke-width="2" fill="none"/></g>`;
  const bubble = (x, y, t, c = "#1f8a7d") => { const w = t.length * 7.6 + 22; return `<g transform="translate(${x} ${y})"><rect width="${w}" height="28" rx="12" fill="#fff" stroke="${c}" stroke-width="2.5"/><text x="${w / 2}" y="19" font-size="13" font-weight="800" text-anchor="middle" fill="#24324a" font-family="system-ui,sans-serif">${t}</text></g>`; };
  const sky = (c, sun) => `<rect width="400" height="230" fill="${c}"/>${sun}`;
  const SUN = (x, y) => `<circle cx="${x}" cy="${y}" r="20" fill="#ffc93c"/>`;
  const MOON = `<circle cx="350" cy="40" r="17" fill="#fdf1b8"/><circle cx="358" cy="35" r="15" fill="#2d3270"/><circle cx="60" cy="30" r="2" fill="#fff"/><circle cx="150" cy="50" r="2" fill="#fff"/><circle cx="250" cy="25" r="2" fill="#fff"/>`;
  const svg = (label, body) => `<svg viewBox="0 0 400 230" role="img" aria-label="${label}">${body}</svg>`;

  const STORY = [
    { title: "A new face", art: svg("সকালে স্কুলের গেটে একা দাঁড়ানো নতুন মেয়ে তানিয়া, পাশে মিতু", sky("#bfe6ff", SUN(60, 50)) + `<rect y="170" width="400" height="60" fill="#8fcf8a"/><rect x="230" y="70" width="150" height="104" fill="#f0d9b5"/><rect x="230" y="60" width="150" height="16" fill="#b5523b"/><text x="305" y="100" font-size="13" font-weight="800" text-anchor="middle" fill="#7a3b2a" font-family="system-ui">SCHOOL</text>` + girl(120, 104, "#7d6ae0") + girl(190, 104, "#f2a93b") + bubble(150, 60, "Good morning!")),
      text: "It is Sunday morning. A new girl is standing alone at the school gate. She looks shy. Mitu walks up to her and smiles. <b>“Good morning! I'm Mitu. What's your name?”</b>",
      gloss: "রবিবার সকাল। স্কুলের গেটে এক নতুন মেয়ে একা দাঁড়িয়ে আছে, একটু লাজুক। মিতু এগিয়ে গিয়ে হাসিমুখে বলে, “সুপ্রভাত! আমি মিতু। তোমার নাম কী?”",
      q: ["Why does Mitu say “Good morning”?", ["Because it is morning.", "Because it is night.", "Because she is leaving.", "Because it is 4 p.m."], "সকালে দেখা হলে Good morning বলি।"], hint: "গল্পের প্রথম লাইনে সময়টা খোঁজো." },
    { title: "Nice to meet you", art: svg("তানিয়া আর মিতু হাত মেলাচ্ছে", sky("#bfe6ff", SUN(60, 50)) + `<rect y="170" width="400" height="60" fill="#8fcf8a"/>` + girl(150, 104, "#7d6ae0") + girl(230, 104, "#f2a93b") + bubble(30, 50, "Hello! I'm Tania.", "#7d6ae0") + bubble(220, 60, "Nice to meet you!", "#f2a93b")),
      text: "<b>“Hello! I'm Tania,”</b> says the girl. <b>“I'm ten years old. I'm new here. I live in Sylhet.”</b> Mitu shakes her hand. <b>“Nice to meet you, Tania.”</b> Tania smiles. <b>“Nice to meet you too.”</b>",
      gloss: "মেয়েটি বলে, “হ্যালো! আমি তানিয়া। আমার বয়স দশ। আমি এখানে নতুন। আমি সিলেটে থাকি।” মিতু হাত মেলায়, “তোমার সাথে পরিচিত হয়ে ভালো লাগল।” তানিয়াও বলে, “আমারও ভালো লাগল।”",
      q: ["How old is Tania?", ["ten years old", "nine years old", "eight years old", "eleven years old"], "Tania বলেছে: I'm ten years old."], hint: "Tania-র দ্বিতীয় বাক্যটা দেখো." },
    { title: "In the classroom", art: svg("ক্লাসে বোর্ডের সামনে মিতু তানিয়াকে সবার সাথে পরিচয় করাচ্ছে", `<rect width="400" height="230" fill="#fdf6e3"/><rect x="20" y="20" width="200" height="90" rx="8" fill="#1f6f66" stroke="#b07a3c" stroke-width="6"/><text x="120" y="70" font-size="18" font-weight="800" text-anchor="middle" fill="#fff" font-family="system-ui">Class Four</text><rect y="200" width="400" height="30" fill="#e9c995"/>` + girl(90, 120, "#f2a93b") + girl(150, 120, "#7d6ae0") + boy(300, 130, "#3b8fd9", .9) + boy(350, 130, "#e8614d", .9) + bubble(160, 80, "Meet my friend Tania!", "#f2a93b")),
      text: "In class, Ms Rumana says, <b>“Mitu, please introduce your new friend.”</b> Mitu stands up. <b>“Hello, everyone. Meet my friend Tania. She is ten years old. She lives in Sylhet. She likes to read storybooks.”</b> Everyone claps.",
      gloss: "ক্লাসে রুমানা ম্যাডাম বলেন, “মিতু, তোমার নতুন বন্ধুকে পরিচয় করিয়ে দাও।” মিতু দাঁড়িয়ে বলে, “সবাইকে হ্যালো। এ আমার বন্ধু তানিয়া। ওর বয়স দশ। ও সিলেটে থাকে। ও গল্পের বই পড়তে ভালোবাসে।” সবাই হাততালি দেয়।",
      q: ["Mitu talks about Tania. Which sentence is correct?", ["She likes to read storybooks.", "She like to read storybooks.", "I like to read storybooks.", "She liking to read storybooks."], "অন্যের কথা বললে She + likes (‑s যোগ হয়)।"], hint: "She-এর পরে like-এর সাথে কী যোগ হয়?" },
    { title: "Afternoon in the field", art: svg("বিকেলে মাঠে রনি ফুটবল খেলছে, মিতু আর তানিয়া এসেছে", sky("#ffe3a3", SUN(320, 40)) + `<rect y="160" width="400" height="70" fill="#7cc68a"/><circle cx="280" cy="190" r="10" fill="#fff" stroke="#333"/>` + girl(90, 96, "#f2a93b") + girl(140, 96, "#7d6ae0") + boy(240, 96, "#3b8fd9") + bubble(150, 46, "Good afternoon, Roni!", "#7d6ae0")),
      text: "At 4 o'clock, Mitu and Tania go to the field. Roni is playing football there. Tania waves. <b>“Good afternoon, Roni!”</b> Roni runs to them. <b>“Hi! How are you?”</b> <b>“I'm fine, thank you. And you?”</b> <b>“I'm great!”</b>",
      gloss: "বিকেল ৪টায় মিতু আর তানিয়া মাঠে যায়। রনি সেখানে ফুটবল খেলছে। তানিয়া হাত নাড়ে, “শুভ অপরাহ্ন, রনি!” রনি দৌড়ে আসে, “হাই! কেমন আছ?” “ভালো আছি, ধন্যবাদ। তুমি?” “দারুণ!”",
      q: ["Roni asks, “How are you?” What is a good reply?", ["I'm fine, thank you. And you?", "I'm Tania.", "Good night.", "I live in Sylhet."], "How are you? প্রশ্নের উত্তরে বলি I'm fine, thank you. শেষে And you? দিয়ে তাকেও জিজ্ঞেস করি।"], hint: "প্রশ্নটা ভালো থাকা নিয়ে, নাম নিয়ে নয়." },
    { title: "Roni's turn", art: svg("রনি নিজের পরিচয় দিচ্ছে", sky("#ffe3a3", SUN(320, 40)) + `<rect y="160" width="400" height="70" fill="#7cc68a"/>` + boy(200, 96, "#3b8fd9") + girl(110, 96, "#7d6ae0") + bubble(215, 40, "I like to play football.", "#3b8fd9")),
      text: "Tania asks Roni, <b>“What's your name?”</b> He says, <b>“My name is Roni. I'm nine years old. I live in Kushtia. I like to play football.”</b> Tania laughs. <b>“I like football too!”</b>",
      gloss: "তানিয়া রনিকে জিজ্ঞেস করে, “তোমার নাম কী?” সে বলে, “আমার নাম রনি। আমার বয়স নয়। আমি কুষ্টিয়ায় থাকি। আমি ফুটবল খেলতে ভালোবাসি।” তানিয়া হেসে বলে, “আমিও ফুটবল পছন্দ করি!”",
      q: ["Choose the correct sentence about Roni.", ["He lives in Kushtia.", "He live in Kushtia.", "She lives in Kushtia.", "He lives at Sylhet."], "Roni ছেলে, তাই He; আর He-এর পরে lives।"], hint: "Roni ছেলে না মেয়ে? আর live-এর সাথে কী যোগ হবে?" },
    { title: "Evening at Tania's home", art: svg("সন্ধ্যায় তানিয়ার বাসায় তার মা দরজায়, মিতু শুভেচ্ছা জানাচ্ছে", sky("#2d3270", MOON) + `<rect x="200" y="60" width="180" height="150" fill="#d8b98f"/><rect x="250" y="120" width="44" height="90" fill="#7a4a2a"/><rect x="320" y="100" width="34" height="30" fill="#ffd96a"/><rect y="205" width="400" height="25" fill="#3c4a3a"/>` + girl(110, 120, "#f2a93b") + girl(160, 120, "#7d6ae0") + girl(270, 116, "#c45fb8", 1.05, "#3a2a2a") + bubble(40, 70, "Good evening, aunty.", "#f2a93b")),
      text: "In the evening, Mitu visits Tania's home. Tania's mother opens the door. Mitu says, <b>“Good evening, aunty.”</b> Tania says, <b>“Ma, this is my friend Mitu. She likes to draw birds.”</b> Mother smiles. <b>“Welcome, Mitu!”</b>",
      gloss: "সন্ধ্যায় মিতু তানিয়ার বাসায় যায়। তানিয়ার মা দরজা খোলেন। মিতু বলে, “শুভ সন্ধ্যা, আন্টি।” তানিয়া বলে, “মা, এ আমার বন্ধু মিতু। ও পাখি আঁকতে ভালোবাসে।” মা হেসে বলেন, “স্বাগতম, মিতু!”",
      q: ["Mitu meets Tania's mother in the evening. What does she say?", ["Good evening, aunty.", "Good night, aunty.", "Good morning, aunty.", "Goodbye, aunty."], "সন্ধ্যায় দেখা হলে Good evening। Good night শুধু বিদায় বা ঘুমানোর সময়।"], hint: "দেখা হওয়ার সময় — বিদায়ের সময় নয়." },
    { title: "Time to go", art: svg("রাতে মিতু বিদায় নিচ্ছে, তানিয়া হাত নাড়ছে", sky("#141a3a", MOON) + `<rect x="200" y="60" width="180" height="150" fill="#b89a74"/><rect x="250" y="120" width="44" height="90" fill="#7a4a2a"/><rect y="205" width="400" height="25" fill="#2c3a2a"/>` + girl(120, 120, "#f2a93b") + girl(270, 116, "#7d6ae0") + bubble(30, 70, "Good night, Tania!", "#f2a93b") + bubble(220, 64, "Good night! See you!", "#7d6ae0")),
      text: "At 9 o'clock, it is time to go home. Mitu says, <b>“Thank you, aunty. Good night, Tania!”</b> Tania waves. <b>“Good night, Mitu! See you at school tomorrow.”</b> Tania is not shy anymore. She has a new friend!",
      gloss: "রাত ৯টায় বাসায় ফেরার সময়। মিতু বলে, “ধন্যবাদ, আন্টি। শুভরাত্রি, তানিয়া!” তানিয়া হাত নেড়ে বলে, “শুভরাত্রি, মিতু! কাল স্কুলে দেখা হবে।” তানিয়া এখন আর লাজুক নয় — তার একজন নতুন বন্ধু হয়েছে!",
      q: ["Why do they say “Good night” now?", ["Because they are saying goodbye at night.", "Because it is morning.", "Because they are meeting.", "Because it is afternoon."], "রাতে বিদায় নেওয়ার সময় Good night বলি।"], hint: "এবার তারা দেখা করছে, না বিদায় নিচ্ছে?" },
  ];

  function games(ctx, JBX) {
    const GREET = [["Good morning", [6, 11]], ["Good afternoon", [12, 17]], ["Good evening", [18, 21]]];
    const ACT = ["you meet your teacher", "you meet your uncle", "you see your friend", "you meet the head teacher", "you visit your aunty"];
    return [
      { name: "Greeting Rush", icon: "⏰", desc: "৬০ সেকেন্ডে যত পারো: ঘড়ির সময় দেখে ঠিক শুভেচ্ছা বাছো।", run: (box) => JBX.timed(box, { ctx, best: "best:c4e1-greet", intro: "ঘড়িতে সময় আর একটি ঘটনা দেখাবে — তাড়াতাড়ি ঠিক শুভেচ্ছা বাছো!", make: () => {
        const leave = Math.random() < 0.18; const h = leave ? rnd(21, 22) : rnd(6, 21);
        const ans = leave ? "Good night" : GREET.find(([, [a, b]]) => h >= a && h <= b)[0];
        const hh = ((h + 11) % 12) + 1, ap = h < 12 ? "a.m." : "p.m.";
        const sit = leave ? "you are going to bed / saying goodbye" : ACT[rnd(0, ACT.length - 1)];
        return { q: `<p class="jbt-num" style="font-family:system-ui">🕘 ${hh}:00 ${ap}</p><p class="jbt-sub">… and ${sit}.</p>`, opts: ["Good morning", "Good afternoon", "Good evening", "Good night"], ans, why: leave ? "রাতে বিদায় বা ঘুমানোর সময় Good night।" : `${hh}:00 ${ap} — ${ans}।` };
      } }) },
      { name: "Sentence Builder", icon: "🧱", desc: "শব্দের টাইল ঠিক ক্রমে ছুঁয়ে বাক্য বানাও। ঠিক হলে বাক্যটি শোনা যাবে।", run: (box) => JBX.tiles(box, { ctx, lang: "en", items: [
        { prompt: "আমার নাম মিতু।", parts: ["My", "name", "is", "Mitu."] },
        { prompt: "আমার বয়স নয় বছর।", parts: ["I'm", "nine", "years", "old."] },
        { prompt: "আমি কুষ্টিয়ায় থাকি।", parts: ["I", "live", "in", "Kushtia."] },
        { prompt: "আমার বন্ধু তানিয়ার সাথে পরিচিত হও।", parts: ["Meet", "my", "friend", "Tania."] },
        { prompt: "সে পাখি আঁকতে ভালোবাসে।", parts: ["She", "likes", "to", "draw", "birds."] },
        { prompt: "তুমি কেমন আছ?", parts: ["How", "are", "you?"] },
        { prompt: "ভালো আছি, ধন্যবাদ।", parts: ["I'm", "fine,", "thank", "you."] },
        { prompt: "তোমার সাথে পরিচিত হয়ে ভালো লাগল।", parts: ["Nice", "to", "meet", "you."] },
      ] }) },
      { name: "I ↔ He/She Memory", icon: "🃏", desc: "কার্ড উল্টে জোড়া মেলাও: নিজের কথা (I) আর বন্ধুর কথা (He/She)।", run: (box) => JBX.memory(box, { ctx, best: "best:c4e1-mem", pairs: sh([
        ["I like", "She likes"], ["I live", "He lives"], ["I have", "She has"], ["I am", "He is"], ["I play", "He plays"], ["I read", "She reads"],
      ]) }) },
    ];
  }

  window.JB_PLAY["c4-english-1"] = { story: STORY, games, lang: "en", storyEnd: "<p>Tania-র প্রথম দিনে তুমি শিখলে: সময় বুঝে শুভেচ্ছা, নিজের পরিচয়, আর বন্ধুকে সবার সাথে পরিচয় করানো। এবার নিজের ক্লাসে একজন বন্ধুকে এভাবে পরিচয় করিয়ে দাও! 🤝</p>" };
})();

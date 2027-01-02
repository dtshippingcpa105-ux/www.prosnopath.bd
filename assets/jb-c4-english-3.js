/* খুদে পাঠশালা · আমার বই — ৪র্থ শ্রেণি English for Today, Unit 3: My School Assembly। থিম: “সকালের মাঠ ও পতাকা”।
   ইউনিটের বিষয় ও ক্রম NCTB পাঠ্যবই (২০২৬) অনুসারে; পাঠ, চরিত্র, ছবি, গল্প, খেলা ও প্রশ্ন প্রশ্নপাঠের নিজস্ব। */
(() => {
  window.JB_LESSONS = window.JB_LESSONS || {};
  window.JB_PLAY = window.JB_PLAY || {};
  const C = () => window.JBC;
  const BN = "০১২৩৪৫৬৭৮৯";
  const bn = (n) => String(n).replace(/\d/g, (d) => BN[d]);
  const sh = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

  const stu = (x, y, shirt, girl, s = 0.55) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-18" y="30" width="36" height="48" rx="13" fill="${shirt}"/><rect x="-14" y="74" width="11" height="26" rx="5" fill="#2b4a7a"/><rect x="3" y="74" width="11" height="26" rx="5" fill="#2b4a7a"/><circle cy="12" r="20" fill="#c98b5e"/>${girl ? '<path d="M-21 12c-2-22 12-30 21-30s24 7 21 30c-5-10-10-15-21-15s-16 5-21 15z" fill="#2b2230"/><path d="M-21 10c-5 14-2 26 3 32l4-24z" fill="#2b2230"/><path d="M21 10c5 14 2 26-3 32l-4-24z" fill="#2b2230"/>' : '<path d="M-20 8c0-18 10-26 20-26s21 7 20 26c-5-7-11-11-20-11s-15 4-20 11z" fill="#2b2230"/>'}</g>`;
  const FLAG = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-3" y="0" width="6" height="170" fill="#9aa3ad"/><circle cy="-4" r="6" fill="#d9a520"/><rect x="3" y="6" width="90" height="54" fill="#006a4e"/><circle cx="43" cy="33" r="18" fill="#f42a41"/></g>`;
  const HERO = `<svg viewBox="0 0 560 300" role="img" aria-label="সকালের সমাবেশ: স্কুলমাঠে সারি করে দাঁড়ানো শিক্ষার্থীরা, সামনে পতাকা আর মঞ্চে সমাবেশ পরিচালনাকারী শিক্ষার্থী">
    <rect width="560" height="300" fill="#dff1ff"/><circle cx="70" cy="52" r="26" fill="#ffd54a"/>
    <rect x="300" y="40" width="240" height="110" fill="#f4e3c4"/><rect x="300" y="30" width="240" height="16" fill="#b5523b"/>${[0, 1, 2, 3, 4].map((i) => `<rect x="${316 + i * 46}" y="62" width="28" height="30" fill="#8fc6e8"/><rect x="${316 + i * 46}" y="104" width="28" height="30" fill="#8fc6e8"/>`).join("")}
    <path d="M0 150h560v150H0z" fill="#7cc46a"/>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M${i * 90 - 20} 300L${i * 90 + 40} 150" stroke="#8fd27d" stroke-width="16" opacity=".5"/>`).join("")}
    ${FLAG(150, 60)}
    <rect x="200" y="196" width="110" height="20" rx="4" fill="#a8693a"/>${stu(255, 140, "#fff", true, 0.7)}
    <g transform="translate(206 116)"><rect width="104" height="30" rx="12" fill="#fff" stroke="#006a4e" stroke-width="3"/><text x="52" y="21" font-size="14" font-weight="800" text-anchor="middle" fill="#006a4e" font-family="system-ui,sans-serif">Attention!</text></g>
    ${[0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4, 5, 6, 7].map((c) => stu(330 + c * 28 - r * 10, 172 + r * 26, r % 2 ? "#fff" : "#f8f8f8", (c + r) % 2 === 0, 0.42 + r * 0.03)).join("")).join("")}
  </svg>`;

  /* ---------- বিষয়বস্তু (নিজস্ব) ---------- */
  const PASSAGE = [
    "Hello! I'm Nusrat. I read in Class Four at Shapla Government Primary School in Bogura.",
    "Our school day starts with the assembly at nine o'clock. All the students and teachers gather in the school field. We stand in straight lines, class by class.",
    "Every week, one class leads the assembly in turns. First, a student recites from the holy books. Then we sing our national anthem and salute the national flag.",
    "After that, we take an oath. The leader says the oath, and we repeat it after him or her. Next, we do some physical exercises.",
    "Finally, our head teacher gives us some advice for the day, and we walk quietly to our classrooms. The assembly takes about twenty minutes.",
    "I love our assembly because I can see all my friends and teachers together in one place.",
  ];
  const PASSAGE_BN = "আমি নুসরাত, বগুড়ার শাপলা সরকারি প্রাথমিক বিদ্যালয়ে চতুর্থ শ্রেণিতে পড়ি। সকাল ৯টায় সমাবেশ দিয়ে আমাদের স্কুলের দিন শুরু হয়। সব শিক্ষার্থী আর শিক্ষক মাঠে জড়ো হন; আমরা শ্রেণি অনুযায়ী সোজা সারিতে দাঁড়াই। প্রতি সপ্তাহে একটি শ্রেণি পালা করে সমাবেশ পরিচালনা করে। প্রথমে একজন শিক্ষার্থী ধর্মগ্রন্থ থেকে পাঠ করে। তারপর আমরা জাতীয় সংগীত গাই আর জাতীয় পতাকাকে অভিবাদন জানাই। এরপর শপথ নিই — পরিচালনাকারী শপথবাক্য বলে, আমরা পুনরাবৃত্তি করি। তারপর কিছু শারীরিক ব্যায়াম করি। সবশেষে প্রধান শিক্ষক দিনের জন্য কিছু উপদেশ দেন, আর আমরা চুপচাপ ক্লাসে যাই। সমাবেশে প্রায় বিশ মিনিট লাগে। আমি সমাবেশ ভালোবাসি, কারণ এক জায়গায় সব বন্ধু আর শিক্ষককে একসাথে দেখতে পাই।";
  const READQ = [
    ["When does the assembly start?", ["At nine o'clock", "At ten o'clock", "After lunch", "At eight o'clock"], "Our school day starts with the assembly at nine o'clock."],
    ["Where do they gather?", ["In the school field", "In the classroom", "In the library", "In the head teacher's room"], "All the students and teachers gather in the school field."],
    ["Who leads the assembly?", ["One class every week, in turns", "Only the head teacher", "Only Class Five", "Nusrat every day"], "Every week, one class leads the assembly in turns."],
    ["What do they do just after the oath?", ["Physical exercises", "Sing the national anthem", "Recite from the holy books", "Go home"], "After that, we take an oath… Next, we do some physical exercises."],
    ["How long does the assembly take?", ["About twenty minutes", "About two hours", "About five minutes", "One whole day"], "The assembly takes about twenty minutes."],
  ];
  const VOCAB = [
    ["assembly", "সমাবেশ", "🏫"], ["gather", "জড়ো হওয়া", "👥"], ["in turns", "পালা করে", "🔁"], ["recite", "পাঠ/আবৃত্তি করা", "📖"],
    ["national anthem", "জাতীয় সংগীত", "🎶"], ["salute", "অভিবাদন জানানো", "🫡"], ["national flag", "জাতীয় পতাকা", "🇧🇩"], ["oath", "শপথ", "✋"],
    ["repeat", "আবার বলা", "🔂"], ["physical exercise", "শারীরিক ব্যায়াম", "🤸"], ["leader", "পরিচালনাকারী", "📣"], ["advice", "উপদেশ", "💡"],
  ];
  const STEPS = [
    ["Students and teachers gather in the field.", "সবাই মাঠে জড়ো হয়"], ["A student recites from the holy books.", "ধর্মগ্রন্থ থেকে পাঠ"], ["We sing the national anthem.", "জাতীয় সংগীত"],
    ["We salute the national flag.", "পতাকাকে অভিবাদন"], ["We take an oath.", "শপথ"], ["We do physical exercises.", "শারীরিক ব্যায়াম"], ["The head teacher gives advice.", "প্রধান শিক্ষকের উপদেশ"],
  ];
  const SEQ = ["First,", "Then", "After that,", "Next,", "Finally,"];
  const COMMANDS = [
    ["Attention!", "সোজা হয়ে দাঁড়াও!", "🧍"], ["Stand at ease!", "আরাম করে দাঁড়াও!", "🧍‍♂️"], ["Stand in a straight line.", "সোজা সারিতে দাঁড়াও।", "🚶‍♀️🚶🚶‍♂️"],
    ["Raise your arms.", "দুই হাত ওপরে তোলো।", "🙌"], ["Hands down.", "হাত নামাও।", "👇"], ["Turn left.", "বাঁয়ে ঘোরো।", "⬅️"], ["Turn right.", "ডানে ঘোরো।", "➡️"],
    ["March on the spot.", "এক জায়গায় দাঁড়িয়ে কদম চালাও।", "🥁"], ["Be quiet, please.", "দয়া করে চুপ করো।", "🤫"], ["Don't talk in the line.", "সারিতে কথা বলো না।", "🙊"],
  ];
  const OUTCOMES = [
    "সমাবেশ নিয়ে একটি ছোট লেখা পড়ে প্রশ্নের উত্তর দিতে পারব।",
    "সমাবেশের শব্দগুলো (assembly, gather, oath, salute, national anthem…) চিনে মানে বলতে পারব।",
    "First, Then, After that, Next, Finally দিয়ে সমাবেশের ধাপগুলো ঠিক ক্রমে বলতে ও লিখতে পারব।",
    "সমাবেশের নির্দেশগুলো (Attention!, Stand at ease!, Turn left…) শুনে বুঝতে আর নিজে বলতে পারব।",
    "We দিয়ে রোজকার কাজের বাক্য ঠিকভাবে বলতে পারব (We sing… We salute…)।",
    "“Our School Assembly” নিয়ে ৫–৬ বাক্যে লিখতে পারব।",
  ];
  const WARMUP = [
    ["Which word means জাতীয় পতাকা?", ["national flag", "national bird", "school bag", "national day"], "flag = পতাকা।"],
    ["Fill in: We ___ to school every day.", ["go", "goes", "going", "gone"], "We-এর সাথে ক্রিয়া মূল রূপে: We go।"],
    ["Which one is an instruction?", ["Sit down, please.", "I am Rafi.", "It is a pen.", "She is happy."], "নির্দেশ বাক্য সাধারণত ক্রিয়া দিয়ে শুরু হয়: Sit down."],
  ];
  const FINAL = [
    ["সহজ", "What is an assembly?", ["A gathering of students and teachers", "A school bag", "A class test", "A holiday"], "assembly = সবার একসাথে জড়ো হওয়া, সমাবেশ।"],
    ["সহজ", "‘oath’ means —", ["শপথ", "ব্যায়াম", "পতাকা", "উপদেশ"], "We take an oath = আমরা শপথ নিই।"],
    ["সহজ", "Which command means “সোজা হয়ে দাঁড়াও”?", ["Attention!", "Stand at ease!", "Hands down.", "Turn left."], "Attention! শুনলে সোজা হয়ে স্থির দাঁড়াই।"],
    ["সহজ", "Fill in: We ___ the national flag.", ["salute", "salutes", "saluting", "to salute"], "We-এর পরে ক্রিয়ার মূল রূপ।"],
    ["মাঝারি", "In Nusrat's school, what happens FIRST in the assembly (after gathering)?", ["A student recites from the holy books.", "They do exercises.", "The head teacher gives advice.", "They take an oath."], "First, a student recites from the holy books."],
    ["মাঝারি", "Choose the correct order: oath / anthem / exercise", ["anthem → oath → exercise", "exercise → oath → anthem", "oath → exercise → anthem", "anthem → exercise → oath"], "জাতীয় সংগীত ও পতাকা, তারপর শপথ, তারপর ব্যায়াম।"],
    ["মাঝারি", "Which word shows the LAST step?", ["Finally", "First", "Then", "Next"], "Finally = সবশেষে।"],
    ["মাঝারি", "Make it polite: “Be quiet.”", ["Be quiet, please.", "Quiet be.", "Please quiet be.", "You quiet."], "নির্দেশে please যোগ করলে ভদ্র শোনায়।"],
    ["মাঝারি", "‘Every week, one class leads the assembly in turns.’ — in turns মানে কী?", ["পালা করে", "একসাথে", "কখনো না", "দ্রুত"], "in turns = একের পর এক, পালা করে।"],
    ["চ্যালেঞ্জ", "Which sentence is correct?", ["The leader says the oath, and we repeat it.", "The leader say the oath, and we repeats it.", "The leader saying the oath, and we repeat it.", "The leader says the oath, and we repeats it."], "The leader (একজন) says; we repeat।"],
    ["চ্যালেঞ্জ", "Make a negative command: talk / in the line", ["Don't talk in the line.", "Not talk in the line.", "No talking line in.", "Talk don't in the line."], "নিষেধ বোঝাতে Don't + ক্রিয়া।"],
    ["চ্যালেঞ্জ", "Why does Nusrat love the assembly?", ["She can see all her friends and teachers together.", "It is very long.", "She does not like classes.", "There is no exercise."], "I love our assembly because I can see all my friends and teachers together."],
  ];
  const MISTAKES = [
    ["We sings / We salutes", "We, They, I-এর সাথে ক্রিয়ায় -s নেই: We sing, We salute। -s বসে He, She, The leader-এর সাথে: The leader says।"],
    ["salute to the flag", "salute-এর পরে to লাগে না: We salute the national flag।"],
    ["ক্রমের শব্দ গুলিয়ে ফেলা", "First দিয়ে শুরু, Finally দিয়ে শেষ। মাঝে Then, After that, Next — যেকোনোটি।"],
    ["নির্দেশে You দিয়ে শুরু", "You stand in a line নয় — নির্দেশ ক্রিয়া দিয়ে শুরু হয়: Stand in a line."],
  ];
  const CAN = ["সমাবেশের লেখা পড়ে প্রশ্নের উত্তর দিতে পারি", "১২টি নতুন শব্দের মানে বলতে পারি", "First… Finally দিয়ে ধাপ সাজিয়ে বলতে পারি", "সমাবেশের নির্দেশ শুনে বুঝতে পারি", "নিজে নির্দেশ দিতে পারি (Attention!)", "Don't দিয়ে নিষেধ বলতে পারি", "Our School Assembly নিয়ে ৫–৬ বাক্য লিখতে পারি"];
  const PLAN = [
    ["দিন ১", "আগে যাচাই + পাঠ ১ (পড়ি ও বুঝি) + পাঠ ২ (নতুন শব্দ)", "🏠 নিজের স্কুলের সমাবেশে কী কী হয়, বাবা-মাকে বাংলায় বলা।"],
    ["দিন ২", "পাঠ ৩ (ক্রমের শব্দ)", "🏠 সকাল থেকে স্কুলে যাওয়া পর্যন্ত কাজগুলো First… Finally দিয়ে বলা।"],
    ["দিন ৩", "পাঠ ৪ (নির্দেশ) + খেলা “Leader says”", "🏠 ভাই-বোনকে ইংরেজিতে ৫টি নির্দেশ দেওয়া।"],
    ["দিন ৪", "পাঠ ৫ (লিখি) + গল্প + চূড়ান্ত যাচাই", "🏠 Our School Assembly অনুচ্ছেদ খাতায় লিখে দেখানো।"],
  ];

  function render(ctx) {
    const { root, esc, say, tone, head, foot, lessonId } = ctx;
    const J = C(); const PLAY = window.JB_PLAY[lessonId];
    document.querySelector("main")?.classList.add("jb-th-c4e3");
    const mcq = (q, o, n, w) => J.mcq(esc, q, o, n, w);
    const sayBtn = (t, cls = "jb-line") => `<button type="button" class="${cls}" data-say="${esc(t)}">${esc(t)} <span aria-hidden="true">🔊</span></button>`;
    const think = (q, a) => `<details class="jb-think"><summary>🤔 আগে ভাবো: ${q}</summary><p>${a}</p></details>`;
    const steps = ["আগে যাচাই", "1 Read", "2 Words", "3 Order", "4 Commands", "5 Write", "Final test"];

    const unitNo = 3;
    const videoTitle = {3:"My School Assembly",4:"Enjoying Annual Sports",5:"The Little Doctor",6:"Sounds and Numbers"}[unitNo];
    root.innerHTML = head
      + `<nav class="jb-path" aria-label="ইউনিটের ধাপ"><a href="#video">🎬 ভিডিও পাঠ</a>${steps.map((s, i) => `<a href="#s${i}">${s}</a>`).join("")}<a href="#story">📖 গল্প</a><a href="#games">🎮 খেলা</a><a href="#more">✍️ More practice</a></nav>`
      + `<section class="jb-sec jb-video" id="video"><h2>🎬 ভিডিও পাঠ · ${videoTitle}</h2><p class="jb-note">ইংরেজি বাক্য শুনে নিজে বলো। কুইজ এলে ভিডিও থামিয়ে উত্তর দাও, তারপর মিলিয়ে দেখো।</p><video controls preload="none" playsinline aria-label="${videoTitle}" poster="assets/c4-english-${unitNo}-poster.jpg" width="960" height="540"><source src="assets/video/c4-english-${unitNo}.mp4" type="video/mp4"></video></section>`
      + `<section class="jb-sec jb-outcomes"><h2>এই ইউনিট শেষে আমি পারব</h2><ol>${OUTCOMES.map((o) => `<li>${esc(o)}</li>`).join("")}</ol>`
      + `<p class="jb-meta"><span>⏱ মোট ৪ দিন, রোজ ২০–২৫ মিনিট</span><span>🔊 সব ইংরেজি লাইনে ছুঁলে শোনা যাবে</span></p></section>`
      + `<section class="jb-sec" id="s0"><h2>আগে যাচাই করি</h2>` + WARMUP.map((w, i) => mcq(w[0], w[1], "w" + i, w[2])).join("") + `<p class="jb-result" data-warm hidden></p></section>`

      /* পাঠ ১ */
      + `<section class="jb-sec jb-lesson" id="s1"><p class="jb-step">পাঠ ১ · Read and answer</p><h2>নুসরাতের স্কুলের সমাবেশ</h2>`
      + think("তোমার স্কুলের সমাবেশে প্রথমে কী হয়, আর সবশেষে কী? মনে মনে ক্রমটা সাজাও।", "অনেক স্কুলে: জড়ো হওয়া → ধর্মগ্রন্থ পাঠ → জাতীয় সংগীত ও পতাকাকে অভিবাদন → শপথ → ব্যায়াম → উপদেশ। এবার নুসরাতের লেখার সাথে মিলিয়ে দেখো।")
      + `<div class="jb-read">${PASSAGE.map((p) => sayBtn(p)).join("")}</div><p><button type="button" class="jr-pill" data-readall>▶ পুরো লেখা শুনি</button></p>`
      + `<details class="jbs-gloss"><summary>বাংলায় বুঝি</summary><p>${PASSAGE_BN}</p></details>`
      + `<h3>প্রশ্নের উত্তর দাও</h3>` + READQ.map((q, i) => mcq(q[0], q[1], "r" + i, q[2])).join("") + `</section>`

      /* পাঠ ২ */
      + `<section class="jb-sec jb-lesson" id="s2"><p class="jb-step">পাঠ ২ · Words</p><h2>সমাবেশের নতুন শব্দ</h2>`
      + `<p>প্রতিটি কার্ডে ছুঁয়ে শোনো আর জোরে বলো। তারপর নিচের খেলায় মানে মেলাও।</p><div class="jb-vocab">${VOCAB.map(([w, m, e]) => `<button type="button" class="jb-vcard" data-say="${esc(w)}"><span aria-hidden="true">${e}</span><b>${esc(w)}</b><small>${esc(m)}</small></button>`).join("")}</div>`
      + `<h3>খেলা: মানে মেলাও</h3><div class="jb-game-box" data-vgame></div></section>`

      /* পাঠ ৩ */
      + `<section class="jb-sec jb-lesson" id="s3"><p class="jb-step">পাঠ ৩ · Language focus</p><h2>ক্রম বোঝানোর শব্দ: First … Finally</h2>`
      + think("কোনো কাজের ধাপ বলতে ইংরেজিতে কোন শব্দ দিয়ে শুরু করবে আর কোনটি দিয়ে শেষ?", "শুরু <b>First,</b> — মাঝে <b>Then / After that, / Next,</b> — শেষে <b>Finally,</b>")
      + `<div class="jb-seq">${SEQ.map((w, i) => `<span style="--i:${i}">${esc(w)}</span>`).join('<i aria-hidden="true">→</i>')}</div>`
      + `<h3>খেলা: সমাবেশ সাজাও</h3><p class="jb-note">ধাপগুলো এলোমেলো। প্রথম ধাপ থেকে শুরু করে একে একে ছোঁও — নিচে First… Finally দিয়ে অনুচ্ছেদ তৈরি হবে।</p><div class="jb-order" data-order></div></section>`

      /* পাঠ ৪ */
      + `<section class="jb-sec jb-lesson" id="s4"><p class="jb-step">পাঠ ৪ · Listen and do</p><h2>সমাবেশের নির্দেশ</h2>`
      + think("“Attention!” শুনলে কী করবে? আর “Stand at ease!” শুনলে?", "Attention! — পা জোড়া, হাত দুই পাশে, সোজা স্থির। Stand at ease! — পা একটু ফাঁক, হাত পেছনে, আরাম করে।")
      + `<div class="jb-cmds">${COMMANDS.map(([c, m, e]) => `<button type="button" class="jb-cmd" data-say="${esc(c)}"><span aria-hidden="true">${e}</span><b>${esc(c)}</b><small>${esc(m)}</small></button>`).join("")}</div>`
      + `<div class="jb-two"><div><h3>নির্দেশ বাক্যের নিয়ম</h3><p>ক্রিয়া দিয়ে শুরু: <b>Stand</b> in a line. <b>Raise</b> your arms.<br>ভদ্রভাবে: <b>please</b> যোগ করো।<br>নিষেধ: <b>Don't</b> + ক্রিয়া — Don't talk.</p></div><div><h3>খেলা: Leader says!</h3><p>একজন পরিচালক হও, বাকিরা নির্দেশ শুনে কাজ করবে। ভুল করলে সে পরের পালায় পরিচালক!</p></div></div>`
      + `<h3>খেলা: শুনে বোঝো</h3><p class="jb-note">🔊 নির্দেশ শোনো (বা পড়ো), তারপর ঠিক মানে বাছো।</p><div class="jb-game-box" data-cgame></div></section>`

      /* পাঠ ৫ */
      + `<section class="jb-sec jb-lesson" id="s5"><p class="jb-step">পাঠ ৫ · Write</p><h2>আমার স্কুলের সমাবেশ লিখি</h2>`
      + `<p>ঘরগুলো বাছো — নিচে তোমার নিজের অনুচ্ছেদ তৈরি হবে। 🔊 শুনে খাতায় লেখো। <small>(কিছুই সংরক্ষণ বা কোথাও পাঠানো হয় না।)</small></p>`
      + `<div class="jb-builder" data-wr>
          <label>সময় <select data-w="time">${["eight o'clock", "half past eight", "nine o'clock", "half past nine"].map((x) => `<option>${x}</option>`).join("")}</select></label>
          <label>কোথায় <select data-w="place">${["in the school field", "in front of the school building", "in the school yard"].map((x) => `<option>${x}</option>`).join("")}</select></label>
          <label>ব্যায়াম <select data-w="ex">${["raise our arms and jump", "march on the spot", "stretch our arms and legs", "do some light exercises"].map((x) => `<option>${x}</option>`).join("")}</select></label>
          <label>কেন ভালো লাগে <select data-w="why">${["I can see all my friends together", "it makes me fresh and active", "it teaches us discipline", "I love to sing the national anthem"].map((x) => `<option>${x}</option>`).join("")}</select></label>
        </div><div class="jb-box jb-out"><h3>Our School Assembly</h3><div data-wrout></div></div>`
      + `<div class="jb-box"><h3>নিজে যাচাই করো ✓</h3><p>☐ First দিয়ে শুরু, Finally দিয়ে শেষ করেছি · ☐ We-এর পরে ক্রিয়ায় -s দিইনি · ☐ প্রতিটি বাক্যের শুরুতে বড়ো হাতের অক্ষর আর শেষে দাঁড়ি (.) দিয়েছি · ☐ কমপক্ষে ৫টি বাক্য লিখেছি</p></div></section>`

      + `<section class="jb-sec jb-story" id="story"><p class="jb-step">গল্প</p><h2>📖 Story: Our Week to Lead</h2><p class="jb-note">এই সপ্তাহে সমাবেশ পরিচালনা করবে ক্লাস ফোর — আর শপথ পাঠের দায়িত্ব রাফির! 🔊 Listen চেপে শোনো, “বাংলায় বুঝি” খুলে মিলিয়ে নাও।</p><div data-story></div></section>`
      + `<section class="jb-sec jb-arena" id="games"><p class="jb-step">খেলার মাঠ</p><h2>🎮 খেলতে খেলতে অনুশীলন</h2><div data-arena></div></section>`
      + `<section class="jb-sec"><h2>যে ভুলগুলো সাবধানে এড়াব</h2><div class="jb-mgrid">${MISTAKES.map(([t, d]) => `<div><h3>⚠️ ${esc(t)}</h3><p>${esc(d)}</p></div>`).join("")}</div></section>`
      + `<section class="jb-sec jb-game" id="s6"><h2>চূড়ান্ত যাচাই: ${bn(FINAL.length)}টি প্রশ্ন</h2><p class="jb-note">সহজ → মাঝারি → চ্যালেঞ্জ। ১০টি বা বেশি ঠিক হলে স্টিকার!</p><div data-final></div></section>`
      + `<section class="jb-sec jb-more" id="more"><p class="jb-step">More practice</p><h2>✍️ খাতায় লেখার অনুশীলন</h2><p class="jb-note">স্তর বেছে নাও — প্রতিবার নতুন প্রশ্ন। খাতায় লিখে তারপর উত্তর মিলিয়ে নাও।</p><div data-sheet></div></section>`
      + `<section class="jb-sec jb-can"><h2>I can ✓</h2><div>${CAN.map((c, i) => `<label><input type="checkbox" data-can-i="${i}"> ${esc(c)}</label>`).join("")}</div></section>`
      + `<section class="jb-sec jb-home"><h2>অভিভাবক ও শিক্ষকের জন্য: ৪ দিনের পরিকল্পনা</h2><div class="jb-table" role="table">${PLAN.map(([d, a, h]) => `<div role="row"><b role="cell">${d}</b><span role="cell">${esc(a)}</span><span role="cell">${esc(h)}</span></div>`).join("")}</div>
        <h3>শ্রেণিকক্ষে পড়ানোর ধাপ</h3><ol class="jb-rules"><li><b>বাস্তব অভিজ্ঞতা থেকে শুরু:</b> “আজ সমাবেশে কী কী হলো?” — শিক্ষার্থীরা বাংলায় বলুক, আপনি বোর্ডে ইংরেজি শব্দ লিখুন।</li><li><b>শব্দ কার্ড:</b> ১২টি শব্দের কার্ড বানিয়ে জোড়ায় মানে মেলানোর খেলা।</li><li><b>ক্রমের কার্ড:</b> সমাবেশের ধাপগুলো কাগজে লিখে এলোমেলো করে দিন; দলে দলে সাজাবে আর First… Finally দিয়ে পড়বে।</li><li><b>ছোট পরিচালক:</b> পালা করে শিক্ষার্থীরা শ্রেণিতে Attention! Stand at ease! নির্দেশ দেবে।</li></ol>
        <p>বাড়িতে: শিশুকে জিজ্ঞেস করুন, “আজ সমাবেশে প্রথমে কী হয়েছিল? তারপর?” — ইংরেজিতে First, Then দিয়ে বলতে উৎসাহ দিন।</p></section>`
      + foot;

    J.wire(root, ctx, { warmOut: "[data-warm]", warmAll: "চমৎকার! এবার নুসরাতের সমাবেশের গল্প পড়ি।", warmSome: "কোনো সমস্যা নেই — পাঠ ১ থেকে ধীরে ধীরে শুরু করো।" });
    root.querySelector("[data-readall]").onclick = () => say(PASSAGE.join(" "), "en-GB");

    /* শব্দের খেলা */
    const vg = root.querySelector("[data-vgame]"); let vi = 0, vs = 0; const vord = sh(VOCAB).slice(0, 8);
    const newV = () => {
      if (vi >= vord.length) { vg.innerHTML = `<p class="jb-why">স্কোর ${bn(vs)} / ${bn(vord.length)}। <button type="button" class="jr-pill" data-va>আবার খেলি</button></p>`; vg.querySelector("[data-va]").onclick = () => { vi = 0; vs = 0; newV(); }; return; }
      const [w, m] = vord[vi]; const opts = sh([m, ...sh(VOCAB.filter((x) => x[1] !== m)).slice(0, 3).map((x) => x[1])]);
      vg.innerHTML = `<p class="jb-q">${bn(vi + 1)}) <span class="is-en">${esc(w)}</span> মানে কী?</p><div class="jb-opts">${opts.map((o) => `<button type="button" class="jb-opt" data-v="${esc(o)}">${esc(o)}</button>`).join("")}</div>`;
      say(w, "en-GB");
      vg.querySelectorAll("[data-v]").forEach((b) => (b.onclick = () => {
        if (vg.dataset.lock) return; vg.dataset.lock = "1"; const ok = b.dataset.v === m; tone(ok); if (ok) vs += 1;
        b.classList.add(ok ? "is-right" : "is-wrong"); if (!ok) [...vg.querySelectorAll("[data-v]")].find((x) => x.dataset.v === m)?.classList.add("is-right");
        setTimeout(() => { delete vg.dataset.lock; vi += 1; newV(); }, 1300);
      }));
    };
    newV();

    /* ক্রম সাজাও */
    const ord = root.querySelector("[data-order]");
    const newOrder = () => {
      let k = 0; const items = STEPS.map((s, i) => [s, i]); const show = sh(items);
      const word = (i) => (i === 0 ? "First," : i === STEPS.length - 1 ? "Finally," : ["Then", "After that,", "Next,"][(i - 1) % 3]);
      ord.innerHTML = `<div class="jb-tiles">${show.map(([[en, b], i]) => `<button type="button" class="jb-tile is-en" data-i="${i}">${esc(en)}<br><small>${esc(b)}</small></button>`).join("")}</div><div class="jb-built" data-built aria-live="polite"></div><p class="jb-why" hidden></p>`;
      ord.querySelectorAll("[data-i]").forEach((t) => (t.onclick = () => {
        if (t.disabled) return;
        const i = Number(t.dataset.i);
        if (i === k) {
          tone(true); t.disabled = true; t.classList.add("is-right");
          const w = word(k); const en = STEPS[k][0]; const sent = `${w} ${w.endsWith(",") || w === "Then" ? en.charAt(0).toLowerCase() + en.slice(1) : en}`;
          ord.querySelector("[data-built]").insertAdjacentHTML("beforeend", `<button type="button" class="jb-line" data-say="${esc(sent)}">${esc(sent)}</button>`);
          k += 1;
          if (k === STEPS.length) { const w2 = ord.querySelector(".jb-why"); w2.hidden = false; w2.innerHTML = 'দারুণ! পুরো সমাবেশ ঠিক ক্রমে সাজিয়েছ। এবার অনুচ্ছেদটা জোরে পড়ো। <button type="button" class="jr-pill" data-again>আবার খেলি</button>'; w2.querySelector("[data-again]").onclick = newOrder; }
        } else { tone(false); t.classList.add("is-wrong"); setTimeout(() => t.classList.remove("is-wrong"), 600); const w2 = ord.querySelector(".jb-why"); w2.hidden = false; w2.textContent = "এটি এখন নয়। নুসরাতের লেখায় এরপর কী আসে, ভাবো।"; }
      }));
    };
    newOrder();

    /* নির্দেশের খেলা */
    const cg = root.querySelector("[data-cgame]"); let ci = 0, cs = 0; const cord = sh(COMMANDS).slice(0, 8);
    const newC = () => {
      if (ci >= cord.length) { cg.innerHTML = `<p class="jb-why">স্কোর ${bn(cs)} / ${bn(cord.length)}। <button type="button" class="jr-pill" data-ca>আবার খেলি</button></p>`; cg.querySelector("[data-ca]").onclick = () => { ci = 0; cs = 0; newC(); }; return; }
      const [c, m, e] = cord[ci]; const opts = sh([m, ...sh(COMMANDS.filter((x) => x[1] !== m)).slice(0, 3).map((x) => x[1])]);
      cg.innerHTML = `<p class="jb-q">${bn(ci + 1)}) 📣 <button type="button" class="jb-chip" data-say="${esc(c)}">${esc(c)} 🔊</button></p><div class="jb-opts">${opts.map((o) => `<button type="button" class="jb-opt" data-c="${esc(o)}">${esc(o)}</button>`).join("")}</div>`;
      say(c, "en-GB");
      cg.querySelectorAll("[data-c]").forEach((b) => (b.onclick = () => {
        if (cg.dataset.lock) return; cg.dataset.lock = "1"; const ok = b.dataset.c === m; tone(ok); if (ok) cs += 1;
        b.classList.add(ok ? "is-right" : "is-wrong"); if (!ok) [...cg.querySelectorAll("[data-c]")].find((x) => x.dataset.c === m)?.classList.add("is-right");
        setTimeout(() => { delete cg.dataset.lock; ci += 1; newC(); }, 1400);
      }));
    };
    newC();

    /* লিখি */
    const wr = root.querySelector("[data-wr]"), wout = root.querySelector("[data-wrout]");
    const drawWr = () => {
      const f = Object.fromEntries([...wr.querySelectorAll("[data-w]")].map((x) => [x.dataset.w, x.value]));
      const lines = [`Our school assembly starts at ${f.time}.`, `All the students and teachers gather ${f.place}.`, "First, a student recites from the holy books.", "Then we sing the national anthem and salute the national flag.", "After that, we take an oath.", `Next, we ${f.ex}.`, "Finally, we go to our classrooms quietly.", `I like our assembly because ${f.why}.`];
      wout.innerHTML = lines.map((l) => `<button type="button" class="jb-line" data-say="${esc(l)}">${esc(l)}</button>`).join("");
    };
    wr.addEventListener("change", drawWr); drawWr();

    const BANKS = {
      1: VOCAB.map(([w, m]) => ({ q: `Write the meaning: ${w}`, a: m })).concat(COMMANDS.map(([c, m]) => ({ q: `বাংলায় লেখো: ${c}`, a: m }))),
      2: [["___, we gather in the field. (প্রথমে)", "First"], ["___, we go to our classrooms. (সবশেষে)", "Finally"], ["We ___ the national anthem. (sing/sings)", "sing"], ["The leader ___ the oath. (say/says)", "says"], ["We ___ the national flag. (salute/salutes)", "salute"], ["___ talk in the line. (নিষেধ)", "Don't"], ["Stand ___ a straight line.", "in"], ["Every week, one class leads the assembly ___ turns.", "in"], ["Raise your ___. (হাত)", "arms"], ["Be quiet, ___. (ভদ্রভাবে)", "please"]].map(([q, a]) => ({ q, a })),
      3: [["Write 5 sentences about your school assembly using First, Then, After that, Next, Finally.", "First, we gather in the school field. Then we sing the national anthem. After that, we take an oath. Next, we do physical exercises. Finally, we go to our classrooms."], ["Write 4 commands for the assembly leader (one with Don't).", "Attention! Stand at ease! Raise your arms. Don't talk in the line."], ["Answer: What do you do in your school assembly? (3 sentences)", "We sing the national anthem. We salute the national flag. We do some exercises."], ["Write why an assembly is important. (2–3 sentences)", "The assembly teaches us discipline. We meet all our friends and teachers. It makes us fresh for the day."]].map(([q, a]) => ({ q, a })),
    };
    J.sheet(root.querySelector("[data-sheet]"), ctx, (lv) => { const b = BANKS[lv]; const it = b[rnd(0, b.length - 1)]; return { q: esc(it.q), a: esc(it.a) }; }, { en: true, levels: [["Words", 1], ["Fill in", 2], ["Write", 3]], count: 8 });

    J.finalTest(root.querySelector("[data-final]"), ctx, FINAL, 10, "is-en");
    if (window.JBX) {
      window.JBX.story(root.querySelector("[data-story]"), { ctx, id: lessonId + "-story", pages: PLAY.story, lang: "en", endHtml: PLAY.storyEnd });
      window.JBX.arena(root.querySelector("[data-arena]"), PLAY.games(ctx, window.JBX));
    }
    J.can(root, ctx);
  }

  /* ---------- গল্প: Our Week to Lead ---------- */
  const scene = (line, flag = true, extra = "") => `<svg viewBox="0 0 400 230" role="img" aria-label="স্কুলমাঠের দৃশ্য: ${line}">
    <rect width="400" height="230" fill="#dff1ff"/><path d="M0 120h400v110H0z" fill="#7cc46a"/>
    ${flag ? FLAG(40, 30, 0.75) : ""}
    ${[0, 1, 2].map((r) => [0, 1, 2, 3, 4, 5].map((c) => stu(190 + c * 32 - r * 8, 130 + r * 24, "#fff", (c + r) % 2 === 0, 0.38 + r * 0.03)).join("")).join("")}
    ${stu(120, 120, "#fff", false, 0.6)}
    <g transform="translate(130 18)"><rect width="250" height="46" rx="16" fill="#fff" stroke="#006a4e" stroke-width="3"/><text x="125" y="29" font-size="${line.length > 28 ? 13 : line.length > 22 ? 15 : 17}" font-weight="800" text-anchor="middle" fill="#00563f" font-family="system-ui,sans-serif">${line}</text></g>${extra}</svg>`;
  const STORY = [
    { title: "Big news", art: scene("This week: Class Four leads!", true), text: "On Sunday, Ms Rahima says, “Class Four, this week <b>you will lead the assembly</b>!” Everyone claps. Then she says, “Rafi, you will say the oath.” Rafi's heart beats fast. “Me? In front of the whole school?”", gloss: "রবিবার রহিমা ম্যাডাম বললেন, এই সপ্তাহে সমাবেশ পরিচালনা করবে ক্লাস ফোর। সবাই তালি দিল। রাফিকে শপথ পাঠের দায়িত্ব দেওয়া হলো — রাফির বুক ধুকপুক করছে!", q: ["What is Rafi's job?", ["To say the oath", "To sing alone", "To give advice", "To raise the flag"], "“Rafi, you will say the oath.”"], hint: "Ms Rahima রাফিকে কী বললেন?" },
    { title: "Practice time", art: scene("Practice makes perfect!", false), text: "Every afternoon, Rafi practises with his friend Nusrat. He reads the oath slowly and clearly. Nusrat says, “<b>Speak loudly</b>, and look at the students, not at the ground.” Rafi tries again. “Better!” says Nusrat.", gloss: "প্রতিদিন বিকেলে রাফি বন্ধু নুসরাতের সাথে অনুশীলন করে। নুসরাত বলে, জোরে বলো, মাটির দিকে নয় — সবার দিকে তাকাও।", q: ["What advice does Nusrat give?", ["Speak loudly and look at the students.", "Speak very fast.", "Look at the ground.", "Don't practise."], "Speak loudly, and look at the students."], hint: "Nusrat-এর প্রথম কথাটা পড়ো।" },
    { title: "Monday morning", art: scene("Attention!", true), text: "On Monday at nine o'clock, all the students gather in the field. Mitu stands in front and shouts, <b>“Attention!”</b> Everyone stands straight. Then a student from Class Four recites from the holy books.", gloss: "সোমবার সকাল ৯টায় সবাই মাঠে জড়ো হলো। মিতু সামনে দাঁড়িয়ে বলল, Attention! সবাই সোজা হয়ে দাঁড়াল। তারপর একজন ধর্মগ্রন্থ থেকে পাঠ করল।", q: ["What do students do when they hear “Attention!”?", ["They stand straight.", "They sit down.", "They go home.", "They start talking."], "Attention! শুনলে সোজা হয়ে দাঁড়াই।"], hint: "Everyone stands…" },
    { title: "Anthem and flag", art: scene("We salute our flag.", true), text: "Next, the whole school sings the <b>national anthem</b> together. Their voices fill the field. Then they <b>salute the national flag</b>. The red and green flag waves in the wind.", gloss: "এরপর পুরো স্কুল একসাথে জাতীয় সংগীত গাইল, মাঠ ভরে গেল গানে। তারপর সবাই জাতীয় পতাকাকে অভিবাদন জানাল। লাল-সবুজ পতাকা বাতাসে উড়ছে।", q: ["What colours are on the flag in the story?", ["Red and green", "Blue and white", "Yellow and black", "Orange and blue"], "The red and green flag waves in the wind."], hint: "শেষ বাক্যটা পড়ো।" },
    { title: "Rafi's moment", art: scene("Rafi forgets a line…", true), text: "Now it is Rafi's turn. He starts the oath well, but in the middle he <b>forgets a line</b>! His face turns red. Nusrat is standing nearby. She whispers the first word softly. Rafi remembers and finishes the oath. Everyone repeats it after him.", gloss: "রাফির পালা। ভালোভাবে শুরু করলেও মাঝখানে একটা লাইন ভুলে গেল! মুখ লাল। পাশে নুসরাত আস্তে প্রথম শব্দটা বলে দিল — রাফির মনে পড়ল, শপথ শেষ করল।", q: ["How does Nusrat help Rafi?", ["She whispers the first word.", "She says the whole oath.", "She laughs at him.", "She leaves the field."], "She whispers the first word softly."], hint: "Nusrat কী আস্তে বলল?" },
    { title: "Exercise", art: scene("Raise your arms!", false), text: "After that, it is exercise time. Mitu gives the commands: <b>“Raise your arms! Hands down! March on the spot!”</b> The little ones from Class One laugh and jump. Everyone feels fresh and happy.", gloss: "এরপর ব্যায়াম। মিতু নির্দেশ দিল: হাত তোলো! হাত নামাও! এক জায়গায় কদম চালাও! ক্লাস ওয়ানের ছোটরা হেসে লাফাচ্ছে।", q: ["Which one is a command from the story?", ["Raise your arms!", "I am happy.", "The flag is green.", "We love our school."], "নির্দেশ বাক্য ক্রিয়া দিয়ে শুরু: Raise your arms!"], hint: "Mitu যে কথাগুলো বলল, সেগুলো দেখো।" },
    { title: "The head teacher's advice", art: scene("Well done, Class Four!", true), text: "Finally, the head teacher speaks. “Well done, Class Four! Today Rafi forgot a line, but he did not give up. That is the real lesson: <b>try again</b>.” Rafi smiles. He feels proud.", gloss: "সবশেষে প্রধান শিক্ষক বললেন, শাবাশ ক্লাস ফোর! রাফি একটা লাইন ভুলেছিল, কিন্তু হাল ছাড়েনি — এটাই আসল শিক্ষা: আবার চেষ্টা করো।", q: ["What is the head teacher's lesson?", ["Don't give up; try again.", "Never make a mistake.", "Don't come to the assembly.", "Only sing, don't speak."], "“he did not give up… try again.”"], hint: "প্রধান শিক্ষকের শেষ কথাটা পড়ো।" },
  ];

  function games(ctx, JBX) {
    return [
      { name: "Leader Says", icon: "📣", desc: "৬০ সেকেন্ডে যত পারো: নির্দেশ পড়ে ঠিক মানে বাছো।", run: (box) => JBX.timed(box, { ctx, best: "best:c4e3-cmd", intro: "সমাবেশের নির্দেশ আসবে — দ্রুত ঠিক মানে বাছো!", make: () => {
        const [c, m] = COMMANDS[rnd(0, COMMANDS.length - 1)];
        const opts = sh([m, ...sh(COMMANDS.filter((x) => x[1] !== m)).slice(0, 3).map((x) => x[1])]);
        return { q: `<p class="jbt-sub">📣 ${c}</p>`, opts, ans: m, why: `${c} = ${m}` };
      } }) },
      { name: "Word Match", icon: "🃏", desc: "কার্ড উল্টে ইংরেজি শব্দ আর তার বাংলা মানে জোড়া মেলাও।", run: (box) => JBX.memory(box, { ctx, best: "best:c4e3-mem", pairs: sh(VOCAB).slice(0, 6).map(([w, m]) => [w, m]) }) },
      { name: "Sentence Builder", icon: "🧩", desc: "শব্দের টাইল সাজিয়ে সমাবেশের বাক্য বানাও।", run: (box) => JBX.tiles(box, { ctx, lang: "en", items: [
        { prompt: "আমরা জাতীয় সংগীত গাই", parts: ["We", "sing", "the", "national", "anthem."] },
        { prompt: "প্রথমে আমরা মাঠে জড়ো হই", parts: ["First,", "we", "gather", "in", "the", "field."] },
        { prompt: "সারিতে কথা বলো না", parts: ["Don't", "talk", "in", "the", "line."] },
        { prompt: "পরিচালক শপথ বলে", parts: ["The", "leader", "says", "the", "oath."] },
        { prompt: "সবশেষে আমরা ক্লাসে যাই", parts: ["Finally,", "we", "go", "to", "our", "classrooms."] },
        { prompt: "আমরা জাতীয় পতাকাকে অভিবাদন জানাই", parts: ["We", "salute", "the", "national", "flag."] },
      ] }) },
    ];
  }

  window.JB_PLAY["c4-english-3"] = { story: STORY, games, lang: "en", storyEnd: "<p>Great job, Class Four! 🇧🇩 তোমার স্কুলের সমাবেশে কোন কাজটি সবচেয়ে ভালো লাগে? ইংরেজিতে ২–৩ বাক্যে লেখো।</p>" };
  window.JB_LESSONS["c4-english-3"] = { rich: true, render, hero: { scene: HERO, hello: "সকাল ৯টা, স্কুলমাঠে সমাবেশ! চলো সমাবেশ নিয়ে পড়ি, নতুন শব্দ শিখি, First… Finally দিয়ে ধাপ সাজাই আর পরিচালকের মতো নির্দেশ দিই — Attention!" } };
})();

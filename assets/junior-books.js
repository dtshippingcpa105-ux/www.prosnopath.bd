/* খুদে পাঠশালা — "আমার বই": ১ম–৪র্থ শ্রেণির গণিত ও ইংরেজি, পাঠ্যবইয়ের অধ্যায় ধরে।
   অধ্যায়ের নাম ও ক্রম NCTB পাঠ্যবই (২০২৬) অনুসারে; ব্যাখ্যা, ছবি, চরিত্র ও অনুশীলন প্রশ্নপাঠের নিজের। */
(() => {
  const root = document.querySelector("[data-junior-books]");
  if (!root) return;
  const BN = "০১২৩৪৫৬৭৮৯";
  const bn = (n) => String(n).replace(/\d/g, (d) => BN[d]);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const store = {
    get(k, f) { try { const v = localStorage.getItem("jr:" + k); return v === null ? f : JSON.parse(v); } catch { return f; } },
    set(k, v) { try { localStorage.setItem("jr:" + k, JSON.stringify(v)); } catch { /* না হলেও চলবে */ } },
  };

  /* ---------- শব্দ ---------- */
  const synth = "speechSynthesis" in window ? speechSynthesis : null;
  let voices = [];
  const loadVoices = () => { voices = synth ? synth.getVoices() : []; };
  if (synth) { loadVoices(); synth.addEventListener?.("voiceschanged", loadVoices); }
  function say(text, lang) {
    if (!synth || !text) return false;
    const base = lang.slice(0, 2);
    const voice = voices.find((v) => v.lang === lang) || voices.find((v) => v.lang?.replace("_", "-").startsWith(base));
    if (!voice && base !== "en") return false;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = voice?.lang || lang; if (voice) u.voice = voice;
    u.rate = base === "bn" ? 0.95 : 0.8; u.pitch = 1.1;
    synth.speak(u);
    return true;
  }
  let audio;
  function tone(ok) {
    try {
      audio ??= new (window.AudioContext || window.webkitAudioContext)();
      (ok ? [660, 880] : [300, 220]).forEach((f, i) => {
        const o = audio.createOscillator(), g = audio.createGain();
        o.frequency.value = f; o.connect(g); g.connect(audio.destination);
        const t = audio.currentTime + i * 0.12;
        g.gain.setValueAtTime(0.14, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
        o.start(t); o.stop(t + 0.22);
      });
    } catch { /* শব্দ না হলেও চলবে */ }
  }

  /* ---------- ছবি (সব নিজস্ব SVG) ---------- */
  const mango = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -14c14 0 20 12 16 24s-20 14-28 4S-14 -14 0 -14z" fill="#f6b81f"/><path d="M2 -14c2-6 8-8 12-7" stroke="#4f8b3b" stroke-width="3" fill="none"/><ellipse cx="-4" cy="-4" rx="4" ry="6" fill="#fff" opacity=".35"/></g>`;
  const plate = (cx, n) => `<ellipse cx="${cx}" cy="96" rx="78" ry="20" fill="#e8eef4" stroke="#b8c6d4" stroke-width="3"/>`
    + Array.from({ length: n }, (_, i) => mango(cx - (n - 1) * 15 + i * 30, 76 - (i % 2) * 10, 0.9)).join("");
  const PICS = {
    fewMango: `<svg viewBox="0 0 200 130">${plate(100, 2)}</svg>`,
    manyMango: `<svg viewBox="0 0 200 130">${plate(100, 5)}</svg>`,
    smallBall: `<svg viewBox="0 0 200 130"><circle cx="100" cy="92" r="20" fill="#ef5b3b"/><path d="M82 86q18-10 36 0" stroke="#fff" stroke-width="4" fill="none"/></svg>`,
    bigBall: `<svg viewBox="0 0 200 130"><circle cx="100" cy="68" r="52" fill="#3fa7e0"/><path d="M52 58q48-30 96 0M56 88q44 24 88 0" stroke="#fff" stroke-width="6" fill="none"/></svg>`,
    shortPencil: `<svg viewBox="0 0 200 130"><g transform="translate(70 60)"><rect width="44" height="18" rx="3" fill="#ffc928"/><path d="M44 0l18 9-18 9z" fill="#f3d6a8"/><path d="M56 6l6 3-6 3z" fill="#333"/><rect x="-10" width="10" height="18" rx="3" fill="#ff7aa8"/></g></svg>`,
    longPencil: `<svg viewBox="0 0 200 130"><g transform="translate(16 60)"><rect width="140" height="18" rx="3" fill="#2f9e62"/><path d="M140 0l18 9-18 9z" fill="#f3d6a8"/><path d="M152 6l6 3-6 3z" fill="#333"/><rect x="-10" width="10" height="18" rx="3" fill="#ff7aa8"/></g></svg>`,
    nearCow: `<svg viewBox="0 0 200 130"><rect width="200" height="130" fill="#e6f6ff"/><rect y="90" width="200" height="40" fill="#9fd67f"/><g transform="translate(40 60)"><ellipse cx="40" cy="22" rx="36" ry="20" fill="#fff" stroke="#6b5a4a" stroke-width="3"/><circle cx="22" cy="18" r="7" fill="#6b5a4a"/><circle cx="82" cy="10" r="12" fill="#fff" stroke="#6b5a4a" stroke-width="3"/><path d="M14 38v16M30 40v16M50 40v16M66 38v16" stroke="#6b5a4a" stroke-width="5"/></g><g transform="translate(6 46)">${kidMini("#ef5b3b")}</g></svg>`,
    farCow: `<svg viewBox="0 0 200 130"><rect width="200" height="130" fill="#e6f6ff"/><rect y="90" width="200" height="40" fill="#9fd67f"/><g transform="translate(150 74) scale(.4)"><ellipse cx="40" cy="22" rx="36" ry="20" fill="#fff" stroke="#6b5a4a" stroke-width="5"/><circle cx="82" cy="10" r="12" fill="#fff" stroke="#6b5a4a" stroke-width="5"/><path d="M14 38v16M30 40v16M50 40v16M66 38v16" stroke="#6b5a4a" stroke-width="8"/></g><g transform="translate(6 46)">${kidMini("#ef5b3b")}</g></svg>`,
    feather: `<svg viewBox="0 0 200 130"><path d="M60 100q40-80 90-80q-10 50-90 80z" fill="#c9b8ff" stroke="#8f6cf0" stroke-width="3"/><path d="M60 100l70-62" stroke="#8f6cf0" stroke-width="3"/></svg>`,
    pumpkin: `<svg viewBox="0 0 200 130"><ellipse cx="100" cy="78" rx="62" ry="40" fill="#f08a24"/><path d="M100 40v76M70 44q-12 34 0 68M130 44q12 34 0 68" stroke="#c96a12" stroke-width="4" fill="none"/><path d="M100 40q4-14 14-18" stroke="#4f8b3b" stroke-width="6" fill="none"/></svg>`,
  };
  function kidMini(shirt) {
    return `<circle cx="16" cy="12" r="11" fill="#c98e62"/><path d="M5 10q2-12 11-12t11 12q-5-6-11-6t-11 6z" fill="#2b1d14"/><path d="M4 24h24l3 26H1z" fill="${shirt}"/><path d="M7 50h6v16H7zM19 50h6v16h-6z" fill="#c98e62"/>`;
  }

  const kid = (x, shirt, girl, wave) => `<g transform="translate(${x} 0)">
    ${girl ? `<path d="M-4 96q-10 30 2 52" stroke="#2b1d14" stroke-width="9" fill="none" stroke-linecap="round"/>` : ""}
    <circle cx="20" cy="104" r="24" fill="#c98e62"/>
    <path d="M-4 100q4-30 24-30t24 30q-10-14-24-14t-24 14z" fill="#2b1d14"/>
    ${girl ? `<circle cx="40" cy="84" r="6" fill="#ffc928"/>` : ""}
    <circle cx="12" cy="106" r="3" fill="#2b1d14"/><circle cx="28" cy="106" r="3" fill="#2b1d14"/>
    <path d="M12 116q8 7 16 0" stroke="#7a2b1a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M-2 128h44l6 56H-8z" fill="${shirt}"/>
    ${wave ? `<path d="M40 136l20-26" stroke="${shirt}" stroke-width="10" stroke-linecap="round"/><circle cx="62" cy="106" r="7" fill="#c98e62"/>` : ""}
    <path d="M-8 184h56v8H-8z" fill="#2f5d8a"/>
    <path d="M2 192h10v34H2zM28 192h10v34H28z" fill="#c98e62"/>
    <path d="M-2 226h16v6H-2zM24 226h16v6H24z" fill="#2b1d14"/>
  </g>`;

  const SCENES = {
    compare: `<svg viewBox="0 0 520 300" role="img" aria-label="উঠানে মিতু আর রনি: এক পাশে ছোট-বড় বল, অন্য পাশে দাঁড়িপাল্লায় পালক আর মিষ্টিকুমড়া">
      <rect width="520" height="300" fill="#dff3ff"/><circle cx="450" cy="54" r="30" fill="#ffd54a"/>
      <path d="M0 210q130-30 260-6t260-8v104H0z" fill="#9fd67f"/>
      <g transform="translate(40 -10)">${kid(0, "#ef5b3b", true)}</g><g transform="translate(118 -10)">${kid(0, "#3fa7e0", false)}</g>
      <circle cx="232" cy="238" r="12" fill="#ef5b3b"/><circle cx="282" cy="218" r="32" fill="#3fa7e0"/>
      <g transform="translate(330 120)"><path d="M70 0v110" stroke="#7d4b22" stroke-width="8"/><path d="M40 120h60" stroke="#7d4b22" stroke-width="10"/>
        <path d="M0 38l140-26" stroke="#7d4b22" stroke-width="7"/>
        <path d="M-10 46h40l-20 20z" fill="#c9a46a"/><path d="M118 20h44l-22 22z" fill="#c9a46a"/>
        <ellipse cx="10" cy="40" rx="20" ry="13" fill="#f08a24"/><path d="M130 14q10-16 24-16q-4 12-24 16z" fill="#c9b8ff"/></g>
      <rect x="18" y="16" width="168" height="40" rx="12" fill="#fff" stroke="#ef5b3b" stroke-width="3"/>
      <text x="34" y="44" font-size="22" font-weight="800" fill="#24324a">তুলনা করি</text>
    </svg>`,
    greet: `<svg viewBox="0 0 520 300" role="img" aria-label="সকালে স্কুলের গেটে শিক্ষিকা আর দুই শিশু হাত নেড়ে শুভেচ্ছা জানাচ্ছে">
      <defs><linearGradient id="jbSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe2a8"/><stop offset="1" stop-color="#fff6e0"/></linearGradient></defs>
      <rect width="520" height="300" fill="url(#jbSky)"/>
      <circle cx="80" cy="70" r="30" fill="#f6a33c"/><g stroke="#f6a33c" stroke-width="4" stroke-linecap="round">${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => { const r = a * Math.PI / 180; return `<path d="M${80 + Math.cos(r) * 40} ${70 + Math.sin(r) * 40}L${80 + Math.cos(r) * 52} ${70 + Math.sin(r) * 52}"/>`; }).join("")}</g>
      <rect y="238" width="520" height="62" fill="#9fd67f"/>
      <rect x="300" y="120" width="190" height="120" fill="#f3d9b8"/><path d="M290 124l105-58 105 58z" fill="#2f9e62"/>
      <rect x="378" y="170" width="34" height="70" fill="#7d4b22"/><rect x="318" y="150" width="40" height="30" fill="#bde6ff"/><rect x="432" y="150" width="40" height="30" fill="#bde6ff"/>
      <path d="M395 66V36" stroke="#555" stroke-width="3"/><rect x="395" y="36" width="34" height="20" fill="#006a4e"/><circle cx="410" cy="46" r="6" fill="#f42a41"/>
      <g transform="translate(150 14)">${kid(0, "#8f6cf0", true, true)}</g>
      <g transform="translate(40 30) scale(.85)">${kid(0, "#ef5b3b", true, true)}</g><g transform="translate(96 30) scale(.85)">${kid(0, "#3fa7e0", false, true)}</g>
      <rect x="180" y="20" width="150" height="40" rx="14" fill="#fff" stroke="#3fa7e0" stroke-width="3"/>
      <text x="196" y="47" font-size="21" font-weight="800" fill="#24324a" font-family="system-ui,sans-serif">Good morning!</text>
    </svg>`,
  };

  /* ---------- বইয়ের তাক ---------- */
  const SOON = (n) => Array.from({ length: n }, () => null);
  const BOOKS = {
    c1: {
      name: "১ম শ্রেণি",
      math: {
        title: "প্রাথমিক গণিত", color: "#ef5b3b", cover: "assets/cover-c1-math.jpg?v=1", pdf: { gd: "https://drive.google.com/file/d/1V5eBwsQYrG-6qajVZUwwetml5Oezl10r/view", gov: "https://drive.egovcloud.gov.bd/index.php/s/UhraLRRxdBynh1U" },
        chapters: ["তুলনা করি", "গণনা", "সংখ্যা (১ থেকে ১০)", "যোগের ধারণা", "বিয়োগের ধারণা", "সংখ্যা (১১ থেকে ২০)", "যোগ (১১ থেকে ২০)",
          "বিয়োগ (১১ থেকে ২০)", "সংখ্যা (২১ থেকে ৪০)", "স্থানীয় মান", "নিজে করি", "জ্যামিতি", "প্যাটার্ন", "সংখ্যা (৪১ থেকে ১০০)", "যোগ", "বিয়োগ",
          "বাংলাদেশি মুদ্রা", "নিজে করি (পুনরালোচনা)"],
      },
      english: {
        title: "English for Today", color: "#3fa7e0", cover: "assets/cover-c1-english.jpg?v=1", pdf: { gd: "https://drive.google.com/file/d/1UX9fbOBUKrf3mMh6E0I-Gw2emoQV-XWy/view", gov: "https://drive.egovcloud.gov.bd/index.php/s/CW6nYiJRMJE8trb" },
        chapters: ["Greetings and Farewells", "Alphabet and Numbers", "Classroom Instructions", "Questions and Answers", "Rhymes and Sounds"],
      },
    },
    c2: {
      name: "২য় শ্রেণি",
      math: { title: "প্রাথমিক গণিত", color: "#e0a019", cover: "assets/cover-c2-math.jpg?v=1", pdf: { gd: "https://drive.google.com/file/d/1QY1URkKhpoAqVTuPRaLHgBJZ7_3lGpyq/view", gov: "https://drive.egovcloud.gov.bd/index.php/s/VeBQB1ZuzSZPRBJ" },
        chapters: ["সংখ্যা ও স্থানীয় মান", "যোগ ও বিয়োগ", "গুণ", "জ্যামিতিক আকৃতি ও প্যাটার্ন", "পরিমাপ", "মুদ্রা", "উপাত্ত"] },
      english: { title: "English for Today", color: "#5a9e2f", cover: "assets/cover-c2-english.jpg?v=1", pdf: { gd: "https://drive.google.com/file/d/1timM9_-X87oqE-C5yCsV5kYf2JKydzEK/view", gov: "https://drive.egovcloud.gov.bd/index.php/s/Qg7pzPPvzl1AnPS" },
        chapters: ["Greetings, Introductions and Farewells", "The Alphabet, Words and Numbers", "Commands, Instructions and Requests", "Asking and Answering Questions", "Days of the Week", "Let's Play with Sounds", "Colours, Shapes and Signs", "My Family, Friends and I", "Animals and Birds", "Story Time"] },
    },
    c3: {
      name: "৩য় শ্রেণি",
      math: { title: "প্রাথমিক গণিত", color: "#137a80", cover: "assets/cover-c3-math.jpg?v=1", pdf: { gd: "https://drive.google.com/file/d/1sd7ebdMkuU6Wv0BUgccqYV4UxpwUmTyC/view", gov: "https://drive.egovcloud.gov.bd/index.php/s/c97udcl4dlxev8s" },
        chapters: ["সংখ্যা", "যোগ", "বিয়োগ", "যোগ ও বিয়োগের সম্পর্ক", "গুণ", "ভাগ", "গুণ ও ভাগের সম্পর্ক", "যোগ, বিয়োগ, গুণ ও ভাগসংক্রান্ত সমস্যা", "ভগ্নাংশ", "বাংলাদেশি মুদ্রা", "পরিমাপ", "জ্যামিতি", "উপাত্ত সংগ্রহ ও বিন্যস্তকরণ"] },
      english: { title: "English for Today", color: "#d6337f", cover: "assets/cover-c3-english.jpg?v=1", pdf: { gd: "https://drive.google.com/file/d/1gy7q4njDpOKGULXzGQVvhq2ZGpZMOfif/view", gov: "https://drive.egovcloud.gov.bd/index.php/s/uBJQBKhwhLdCGSp" },
        chapters: ["Greetings, Farewells, Introductions and Numbers", "My Friends, Family and Numbers", "Commands, Instructions, Requests and Numbers", "Let's Play with Sounds and Numbers", "Their Days", "Cleanliness", "Save Our Water", "Facts and Fables"] },
    },
    c4: {
      name: "৪র্থ শ্রেণি",
      math: {
        title: "প্রাথমিক গণিত", color: "#8f6cf0", cover: "assets/cover-c4-math.jpg?v=1", pdf: { gd: "https://drive.google.com/file/d/1xF9mIw5rJce8_5D-lC6kepBms-ZwLxp6/view", gov: "https://drive.egovcloud.gov.bd/index.php/s/UNNwYpHO9KeZiCU" },
        chapters: ["সংখ্যা ও স্থানীয় মান", "যোগ ও বিয়োগ", "গুণ", "ভাগ", "গাণিতিক বাক্য", "গুণিতক ও গুণনীয়ক", "সাধারণ ভগ্নাংশ", "দশমিক ভগ্নাংশ", "পরিমাপ", "জ্যামিতি", "উপাত্ত সংগ্রহ ও বিন্যস্তকরণ"],
      },
      english: {
        title: "English for Today", color: "#1f8a7d", cover: "assets/cover-c4-english.jpg?v=1", pdf: { gd: "https://drive.google.com/file/d/1uDrBEoEo2DNbVnTIrMTTqr4pTsaGml-4/view", gov: "https://drive.egovcloud.gov.bd/index.php/s/5UGmR1vSkxM0dU0" },
        chapters: ["Introducing One Another", "Have a Great Day", "My School Assembly", "Enjoying Annual Sports", "The Little Doctor", "Sounds and Numbers",
          "Telling the Time", "My Family", "Gardening", "A Letter to a Friend", "A Holiday Trip", "Making Friends", "Planning to Visit the Book Fair",
          "Poem: Tears of the Earth", "Environment Pollution", "Talking with a Nepalese Boy", "The Land of Mountains", "Caring for Others"],
      },
      bangla: {
        title: "আমার বাংলা বই", color: "#d62f5b", cover: "assets/cover-c4-bangla.jpg?v=1", pdf: { gd: "https://drive.google.com/file/d/1n3TZcBdT8LQppREBDU3h6oOhTmlGlrY_/view", gov: "https://www.nctb.cloud/textbooks/2025/primary/class-4/" }, year: "২০২৫", pdfNote: "এনসিটিবির ২০২৫ শিক্ষাবর্ষের পাঠ্যবই। ২০২৬ সংস্করণের লিংক পেলে হালনাগাদ হবে।",
        chapters: ["বাংলাদেশের প্রকৃতি", "পালকির গান", "বড়ো রাজা ছোটো রাজা", "টুনুর কথা", "স্বাধীনতার সুখ", "আজকে আমার ছুটি চাই", "বীরশ্রেষ্ঠদের বীরগাথা", "মহীয়সী রোকেয়া", "নেমন্তন্ন", "বই পড়তে অনেক মজা", "আবোল-তাবোল", "হাত ধুয়ে নাও",
          "মোদের বাংলা ভাষা", "বাওয়ালিদের গল্প", "পাখির জগৎ", "কাজলা দিদি", "পাঠান মুলুকে", "মা", "ঘুরে আসি সোনারগাঁও", "বীরপুরুষ", "পাহাড়পুর", "লিপির গল্প", "খলিফা হযরত উমর (রা)"],
      },
      science: {
        title: "প্রাথমিক বিজ্ঞান", color: "#2a9d5c", cover: "assets/cover-c4-science.jpg?v=1", pdf: { gd: "https://drive.google.com/file/d/1I4tHlMPLoeCKHL_HbHgTC_UL9nOi33M7/view", gov: "https://www.nctb.cloud/textbooks/2025/primary/class-4/" }, year: "২০২৫", pdfNote: "এনসিটিবির ২০২৫ শিক্ষাবর্ষের পাঠ্যবই। ২০২৬ সংস্করণের লিংক পেলে হালনাগাদ হবে।",
        chapters: ["জীব ও পরিবেশ", "উদ্ভিদ ও প্রাণী", "মাটি", "খাদ্য", "স্বাস্থ্যবিধি", "পদার্থ", "প্রাকৃতিক সম্পদ", "মহাবিশ্ব", "আমাদের জীবনে প্রযুক্তি", "আবহাওয়া ও জলবায়ু", "জীবনের নিরাপত্তা এবং প্রাথমিক চিকিৎসা", "আমাদের জীবনে তথ্য", "জনসংখ্যা ও প্রাকৃতিক পরিবেশ"],
      },
    },
  };

  /* ---------- পাঠ ---------- */
  const LESSONS = {
    "c1-math-1": {
      scene: "compare",
      hello: "চলো, মিতু আর রনির সাথে উঠানে খেলতে খেলতে তুলনা করা শিখি!",
      today: [["🥭", "কম আর বেশি"], ["⚽", "ছোট আর বড়ো"], ["✏️", "খাটো আর লম্বা"], ["🐄", "কাছে আর দূরে"], ["🎃", "হালকা আর ভারি"]],
      parts: [
        { word: "কম — বেশি", say: "দুটো থালা দেখো। কোন থালায় আম বেশি?", a: ["manyMango", "বেশি আম"], b: ["fewMango", "কম আম"], tip: "যেখানে জিনিস বেশি গোনা যায়, সেখানেই বেশি।" },
        { word: "ছোট — বড়ো", say: "কোন বলটি বড়ো?", a: ["bigBall", "বড়ো বল"], b: ["smallBall", "ছোট বল"], tip: "বড়ো বল বেশি জায়গা নেয়।" },
        { word: "খাটো — লম্বা", say: "কোন পেনসিলটি লম্বা?", a: ["longPencil", "লম্বা পেনসিল"], b: ["shortPencil", "খাটো পেনসিল"], tip: "দুটো পাশাপাশি রেখে এক মাথা মিলিয়ে দেখো।" },
        { word: "কাছে — দূরে", say: "কোন ছবিতে গরুটি মিতুর কাছে?", a: ["nearCow", "গরু কাছে"], b: ["farCow", "গরু দূরে"], tip: "দূরের জিনিস ছোট দেখায়।" },
        { word: "হালকা — ভারি", say: "কোনটি ভারি?", a: ["pumpkin", "মিষ্টিকুমড়া"], b: ["feather", "পালক"], tip: "ভারি জিনিস তুলতে বেশি জোর লাগে।" },
      ],
      quiz: [
        ["কোন থালায় আম কম?", "fewMango", "manyMango"],
        ["কোন বলটি ছোট?", "smallBall", "bigBall"],
        ["কোন পেনসিলটি খাটো?", "shortPencil", "longPencil"],
        ["কোন ছবিতে গরুটি দূরে?", "farCow", "nearCow"],
        ["কোনটি হালকা?", "feather", "pumpkin"],
        ["কোন থালায় আম বেশি?", "manyMango", "fewMango"],
      ],
      remember: ["কম", "বেশি", "ছোট", "বড়ো", "খাটো", "লম্বা", "কাছে", "দূরে", "হালকা", "ভারি"],
      home: "ঘরে দুটো চামচ, দুটো বোতল বা দুই মুঠো চাল নিয়ে শিশুকে জিজ্ঞেস করুন: কোনটি বড়ো? কোনটি ভারি? শিশু নিজের মুখে তুলনার শব্দ বলুক।",
    },
    "c1-english-1": {
      scene: "greet",
      hello: "সকালে স্কুলে গিয়ে শিক্ষিকা আর বন্ধুদের ইংরেজিতে কী বলি? চলো শিখি!",
      today: [["☀️", "Good morning বলা"], ["🙂", "How are you? জিজ্ঞেস করা"], ["👋", "Goodbye বলা"], ["🐦", "ছড়া শোনা"]],
      talks: [
        { title: "সকালের শুভেচ্ছা", lines: [["Teacher", "Good morning, children."], ["Mitu", "Good morning, teacher."]] },
        { title: "কেমন আছ?", lines: [["Roni", "Hello, Mitu! How are you?"], ["Mitu", "I am fine. Thank you. How are you?"], ["Roni", "I am fine too."]] },
        { title: "বিদায়ের সময়", lines: [["Mitu", "Goodbye, Roni!"], ["Roni", "Goodbye! See you tomorrow."]] },
      ],
      rhyme: { title: "Two Little Blackbirds (প্রচলিত ইংরেজি ছড়া)", lines: ["Two little blackbirds sitting on a wall,", "One named Peter, one named Paul.", "Fly away, Peter! Fly away, Paul!", "Come back, Peter! Come back, Paul!"] },
      quiz: [
        ["সকালে শিক্ষিকাকে দেখলে কী বলবে?", "Good morning.", "Goodbye."],
        ["বন্ধু জিজ্ঞেস করল: How are you? তুমি বলবে—", "I am fine. Thank you.", "Good morning."],
        ["ছুটির পর বাড়ি যাওয়ার সময় বলবে—", "Goodbye!", "How are you?"],
        ["কেউ কেমন আছে জানতে চাইলে বলবে—", "How are you?", "Thank you."],
        ["See you tomorrow মানে—", "আগামীকাল দেখা হবে", "শুভ সকাল"],
        ["Good morning বলি কখন?", "সকালে", "রাতে"],
      ],
      remember: ["Good morning", "How are you?", "I am fine.", "Thank you.", "Goodbye", "See you tomorrow"],
      home: "প্রতিদিন সকালে শিশুকে 'Good morning' আর স্কুল থেকে ফেরার সময় 'How are you?' জিজ্ঞেস করুন। ছোট ছোট কথায় রোজ বললেই অভ্যাস হয়।",
    },
  };

  const RICH = window.JB_LESSONS || {};
  function award(id, right, total, need) {
    const done = store.get("book-done", {}); const first = !done[id];
    done[id] = new Date().toISOString().slice(0, 10); store.set("book-done", done);
    if (!first || right < need) return "";
    const book2 = store.get("stickers", []); const pool = ["🦁", "🐘", "🦒", "🐢", "🦋", "🐬", "🦉", "🐝", "🦚", "🐙", "🦊", "🐼"];
    const sticker = pool[book2.length % pool.length]; book2.push(sticker); store.set("stickers", book2);
    return sticker;
  }

  /* ---------- রেন্ডার ---------- */
  const params = new URLSearchParams(location.search);
  const bookId = params.get("b");
  const ch = Number(params.get("ch")) || 0;
  const href = (q) => "junior-book.html" + (q ? "?" + new URLSearchParams(q) : "");
  const crumb = (parts) => '<p class="jr-crumb"><a href="junior.html">খুদে পাঠশালা</a> › '
    + parts.map(([t, h]) => h ? `<a href="${h}">${esc(t)}</a>` : esc(t)).join(" › ") + "</p>";

  function shelf() {
    const want = params.get("class") || store.get("book-class", "c1");
    root.innerHTML = crumb([["আমার বই"]])
      + '<div class="jb-head"><h1>আমার বই</h1><p>তোমার শ্রেণি বাছো, তারপর বই খোলো। প্রতিটি অধ্যায় ছবি, খেলা আর শব্দে সাজানো।</p></div>'
      + '<div class="jr-levels jb-classes" role="group" aria-label="শ্রেণি">'
      + Object.entries(BOOKS).map(([id, c]) => `<button type="button" data-class="${id}" aria-pressed="${id === want}">${c.name}</button>`).join("") + "</div>"
      + '<div class="jb-shelf" data-shelf></div>';
    const draw = (cid) => {
      store.set("book-class", cid);
      root.querySelectorAll("[data-class]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.class === cid)));
      const c = BOOKS[cid];
      root.querySelector("[data-shelf]").innerHTML = ["math", "english", ...Object.keys(c).filter((k) => !["name", "math", "english"].includes(k))].map((s) => {
        const book = c[s];
        const title = book?.title ?? (s === "math" ? "প্রাথমিক গণিত" : "English for Today");
        const color = book?.color ?? (s === "math" ? "#ef5b3b" : "#3fa7e0");
        const inner = coverHtml(book, title, c.name, color, s);
        return book
          ? `<a class="jb-book" href="${href({ b: cid + "-" + s })}">${inner}<span class="jb-count">${book.chapters.length ? bn(book.chapters.length) + "টি " + (s === "english" ? "ইউনিট" : "অধ্যায়") : "পাঠ্যবই · অধ্যায় শীঘ্রই"}</span></a>`
          : `<div class="jb-book is-soon">${inner}<span class="jb-count">শিগগিরই আসছে</span></div>`;
      }).join("");
    };
    root.addEventListener("click", (e) => { const b = e.target.closest("[data-class]"); if (b) draw(b.dataset.class); });
    draw(BOOKS[want] ? want : "c1");
  }

  function coverHtml(book, title, cname, color, subj) {
    if (book?.cover) return `<span class="jb-cover has-img" style="--c:${color}"><img src="${book.cover}" alt="${esc(title)} — ${cname}" width="480" height="640" decoding="async"></span>`;
    return `<span class="jb-cover" style="--c:${color}"><b>${esc(title)}</b><small>${cname}</small><i aria-hidden="true">${({ math: "১ ২ ৩", english: "A B C", bangla: "অ আ ক", science: "🌱 🔬" })[subj] || "📘"}</i></span>`;
  }

  // এনসিটিবির সরকারি লিংক থেকে পাঠ্যবই (PDF)
  function pdfLinks(book) {
    if (!book.pdf) return "";
    return '<div class="jb-pdf"><span>পাঠ্যবই (PDF):</span>'
      + `<a href="${book.pdf.gd}" target="_blank" rel="noopener">ডাউনলোড ১</a>`
      + `<a href="${book.pdf.gov}" target="_blank" rel="noopener">ডাউনলোড ২ (সরকারি ক্লাউড)</a>`
      + `<small>${book.pdfNote || "এনসিটিবির ২০২৬ শিক্ষাবর্ষের সরকারি লিংক। নতুন বছরের বই প্রকাশ হলে লিংক হালনাগাদ হবে।"}</small></div>`;
  }

  const chapterVideos = {
    "c4-bangla-4": {
      "time": "৫:১৪",
      "tag": "নদীর পাড় থেকে শিল্পের জগতে",
      "part": [
        [
          0,
          "ছবির ভেতর গল্প"
        ],
        [
          55.76,
          "নদীর নতুন শব্দ"
        ],
        [
          79.78,
          "স্বপ্ন ও চেষ্টা"
        ],
        [
          142.93,
          "ছবির বিষয় চিনে নিই"
        ],
        [
          201.04,
          "সময়ের রেখা"
        ],
        [
          225.94,
          "নিজের ভাষায় লিখি"
        ],
        [
          253.26,
          "নিজে যাচাই করি"
        ]
      ]
    },
    "c4-bangla-5": {
      "time": "৫:৩১",
      "tag": "চড়ুই আর বাবুইয়ের দুই ঘর",
      "part": [
        [
          0,
          "দুটি বাসা"
        ],
        [
          46.85,
          "কথোপকথন বুঝি"
        ],
        [
          102.12,
          "কবিতার শব্দ"
        ],
        [
          169.17,
          "বিপরীত শব্দ"
        ],
        [
          204.23,
          "পড়ি আর ভাবি"
        ],
        [
          244.95,
          "খাতায় পাঁচ বাক্য"
        ],
        [
          271.63,
          "নিজে যাচাই করি"
        ]
      ]
    },
    "c4-science-5": {
      "time": "৫:৫৬",
      "tag": "জীবাণুর পথ থামাই",
      "part": [
        [
          0,
          "টিফিনের আগে"
        ],
        [
          30.06,
          "একদিনের পাঁচ অভ্যাস"
        ],
        [
          77.9,
          "পানি থেকে রোগ"
        ],
        [
          133.64,
          "পানিশূন্যতা"
        ],
        [
          191.19,
          "হাত ধোয়ার অনুশীলন"
        ],
        [
          253.07,
          "রোগ প্রতিরোধ"
        ],
        [
          290.7,
          "নিজে যাচাই করি"
        ]
      ]
    },
    "c4-math-2": {
      "time": "৪:৫৪",
      "tag": "বইমেলার হিসাব",
      "part": [
        [
          0,
          "বইমেলায় যাই"
        ],
        [
          18.06,
          "হাতে রেখে যোগ"
        ],
        [
          71.75,
          "শূন্য পেরিয়ে বিয়োগ"
        ],
        [
          121.52,
          "উত্তর যাচাই"
        ],
        [
          161.18,
          "খালি ঘর"
        ],
        [
          190.31,
          "দুই ধাপের সমস্যা"
        ],
        [
          218.31,
          "নিজে যাচাই করি"
        ]
      ]
    },
    "c4-math-3": {
      "time": "৪:৪৯",
      "tag": "সারি সাজিয়ে গুণ শিখি",
      "part": [
        [
          0,
          "সমান দল"
        ],
        [
          40.98,
          "গুণের কৌশল"
        ],
        [
          75.21,
          "ভেঙে গুণ করি"
        ],
        [
          108.97,
          "কলামে গুণ"
        ],
        [
          151.53,
          "তিন অঙ্কের গুণক"
        ],
        [
          187.38,
          "বাজারের সমস্যা"
        ],
        [
          213.1,
          "নিজে যাচাই করি"
        ]
      ]
    },
    "c4-math-4": {
      "time": "৪:৫৩",
      "tag": "সমান করে ভাগাভাগি",
      "part": [
        [
          0,
          "ভাগের দুই অর্থ"
        ],
        [
          56.67,
          "দীর্ঘ ভাগ"
        ],
        [
          99.9,
          "ভাগফলে শূন্য"
        ],
        [
          133.58,
          "দশের দল"
        ],
        [
          152.49,
          "দুই অঙ্কের ভাজক"
        ],
        [
          182.32,
          "কথার অঙ্ক"
        ],
        [
          216.68,
          "নিজে যাচাই করি"
        ]
      ]
    },
    "c4-math-5": {
      "time": "৫:০৮",
      "tag": "গল্প থেকে অঙ্ক",
      "part": [
        [
          0,
          "বাজারের গল্প"
        ],
        [
          25.04,
          "প্রতীকের পাঁচ দল"
        ],
        [
          74.89,
          "রাশি ও বাক্য"
        ],
        [
          134.54,
          "কোন কাজ আগে"
        ],
        [
          186.93,
          "সত্য মিথ্যা আর অজানা"
        ],
        [
          219.81,
          "এক বাক্যে সমাধান"
        ],
        [
          244.71,
          "নিজে যাচাই করি"
        ]
      ]
    }
  };

  function addVideo(id, title) {
    const meta = chapterVideos[id], nav = root.querySelector(".jb-path");
    if (!meta || !nav || root.querySelector("#video")) return;
    nav.insertAdjacentHTML("afterbegin", '<a href="#video">🎬 ভিডিও পাঠ</a>');
    const section = document.createElement("section");
    section.id = "video";
    section.className = "jb-sec jb-video";
    section.innerHTML = '<h2>🎬 ভিডিও পাঠ · ' + esc(title) + ' (' + meta.time + ')</h2>'
      + '<p class="jb-note">' + esc(meta.tag) + '। কুইজে উত্তর দেওয়ার আগে ভিডিও থামিয়ে নিজে চেষ্টা করো।</p>'
      + '<video controls preload="none" playsinline width="960" height="540" aria-label="' + esc(title) + '" poster="assets/' + id + '-poster.jpg"><source src="assets/video/' + id + '.mp4" type="video/mp4"></video>'
      + '<label>অংশ বেছে দেখো <select aria-label="ভিডিওর অংশ" style="max-width:100%;padding:.45em;font:inherit;border-radius:8px;color:#10385a;background:#fff">'
      + meta.part.map(([at, label]) => '<option value="' + at + '">' + bn(Math.floor(at / 60)) + ':' + bn(String(Math.floor(at % 60)).padStart(2,"0")) + ' · ' + esc(label) + '</option>').join("")
      + '</select></label>';
    nav.after(section);
    const player = section.querySelector("video"), selector = section.querySelector("select");
    selector.addEventListener("change", () => {
      player.currentTime = Number(selector.value);
      player.play().catch(() => {});
    });
    player.addEventListener("timeupdate", () => {
      if (document.activeElement !== selector) selector.selectedIndex = meta.part.filter(([at]) => at <= player.currentTime + .02).length - 1;
    });
  }

  function toc(cid, subj) {
    const c = BOOKS[cid], book = c?.[subj];
    if (!book) return shelf();
    const done = store.get("book-done", {});
    root.innerHTML = crumb([["আমার বই", href({ class: cid })], [c.name + " · " + book.title]])
      + `<div class="jb-tochead" style="--c:${book.color}">${coverHtml(book, book.title, c.name, book.color, subj)}`
      + `<div><h1>${esc(book.title)}</h1><p>${c.name}${book.chapters.length ? " · " + bn(book.chapters.length) + "টি " + (subj === "english" ? "ইউনিট" : "অধ্যায়") : ""}</p>${pdfLinks(book)}</div></div>`
      + (book.chapters.length ? "" : '<p class="jb-soonnote"><b>অধ্যায়ের কাজ শীঘ্রই যুক্ত হবে।</b> ছবি, খেলা আর শব্দে সাজানো পাঠ তৈরি হচ্ছে। ততক্ষণ ওপরের লিংক থেকে পাঠ্যবইটি নামিয়ে পড়তে পারো।</p>')
      + '<ol class="jb-toc">' + book.chapters.map((t, i) => {
        const id = `${cid}-${subj}-${i + 1}`, ready = Boolean(LESSONS[id] || RICH[id]);
        const label = (subj === "english" ? "Unit " + (i + 1) : "অধ্যায় " + bn(i + 1));
        const body = `<span class="jb-n">${subj === "english" ? i + 1 : bn(i + 1)}</span><span class="jb-t"><small>${label}${cid === "c4" && i < ({ english: 6, bangla: 5, science: 5, math: 5 }[subj] || 0) ? " · 🎬 ভিডিও পাঠ" : ""}</small>${esc(t)}</span>`
          + (ready ? `<span class="jb-go">${done[id] ? "✓ শেষ" : "পড়ি →"}</span>` : '<span class="jb-wait">শিগগিরই</span>');
        return ready ? `<li><a href="${href({ b: cid + "-" + subj, ch: i + 1 })}">${body}</a></li>` : `<li class="is-soon">${body}</li>`;
      }).join("") + "</ol>";
  }

  function pickCard(key, label) { return `<span class="jb-pic">${PICS[key]}</span><b>${esc(label)}</b>`; }

  function lesson(cid, subj, n) {
    const id = `${cid}-${subj}-${n}`, L = LESSONS[id], c = BOOKS[cid], book = c?.[subj];
    const R = RICH[id];
    if (R && book) {
      const en = subj === "english", unit = en ? "Unit " + n : "অধ্যায় " + bn(n);
      document.title = book.chapters[n - 1] + " — " + c.name + " " + book.title + " | খুদে পাঠশালা";
      const head = crumb([["আমার বই", href({ class: cid })], [c.name + " · " + book.title, href({ b: cid + "-" + subj })], [unit]])
        + `<section class="jb-hero" style="--c:${book.color}"><div><p class="jb-kicker">${c.name} · ${esc(book.title)} · ${unit}</p>`
        + `<h1>${esc(book.chapters[n - 1])}</h1><p class="jb-hello">${esc(R.hero.hello)}</p></div><figure>${R.hero.scene}</figure></section>`;
      const nextOk = LESSONS[`${cid}-${subj}-${n + 1}`] || RICH[`${cid}-${subj}-${n + 1}`];
      const foot = `<nav class="jb-nav"><a class="jr-pill" href="${href({ b: cid + "-" + subj })}">← সূচিপত্র</a>`
        + (nextOk ? `<a class="jr-pill" href="${href({ b: cid + "-" + subj, ch: n + 1 })}">পরের ${en ? "ইউনিট" : "অধ্যায়"} →</a>` : "") + "</nav>"
        + `<p class="jb-source">অধ্যায়ের বিষয় ও ক্রম: জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ড (NCTB), ${book.year || "২০২৬"} শিক্ষাবর্ষের পাঠ্যবই। ব্যাখ্যা, উদাহরণ, ছবি, খেলা ও প্রশ্ন প্রশ্নপাঠের নিজস্ব।</p>`;
      root.classList.add("jb-rich");
      const out = R.render({ root, esc, say, tone, store, award, head, foot, lessonId: id });
      addVideo(id, book.chapters[n - 1]);
      if (location.hash.length > 1) requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
      return out;
    }
    if (!L || !book) return toc(cid, subj);
    const en = subj === "english";
    document.title = book.chapters[n - 1] + " — " + c.name + " " + book.title + " | খুদে পাঠশালা";
    let html = crumb([["আমার বই", href({ class: cid })], [c.name + " · " + book.title, href({ b: cid + "-" + subj })], [en ? "Unit " + n : "অধ্যায় " + bn(n)]])
      + `<section class="jb-hero" style="--c:${book.color}"><div><p class="jb-kicker">${c.name} · ${esc(book.title)} · ${en ? "Unit " + n : "অধ্যায় " + bn(n)}</p>`
      + `<h1>${esc(book.chapters[n - 1])}</h1><p class="jb-hello">${esc(L.hello)}</p></div><figure>${SCENES[L.scene]}</figure></section>`
      + `<section class="jb-sec"><h2>আজ আমরা শিখব</h2><ul class="jb-today">${L.today.map(([i, t]) => `<li><span aria-hidden="true">${i}</span>${esc(t)}</li>`).join("")}</ul></section>`;

    if (L.parts) {
      html += '<section class="jb-sec"><h2>দেখি আর বুঝি</h2><p class="jb-note">ছবিতে ছুঁয়ে ঠিক উত্তরটি বাছো।</p>'
        + L.parts.map((p, i) => {
          const order = i % 2 ? [p.b, p.a] : [p.a, p.b];
          return `<article class="jb-part" data-part="${i}"><h3>${esc(p.word)}</h3><p>${esc(p.say)}</p><div class="jb-pair">`
            + order.map(([k, label]) => `<button type="button" class="jb-pick" data-ok="${k === p.a[0]}">${pickCard(k, label)}</button>`).join("")
            + `</div><p class="jb-tip" hidden>💡 ${esc(p.tip)}</p></article>`;
        }).join("") + "</section>";
    }
    if (L.talks) {
      html += '<section class="jb-sec"><h2>শুনি আর বলি</h2><p class="jb-note">🔊 বুদবুদে ছুঁয়ে শোনো, তারপর নিজে জোরে বলো।</p>'
        + L.talks.map((t) => `<article class="jb-talk"><h3>${esc(t.title)}</h3>${t.lines.map(([who, line], j) =>
          `<button type="button" class="jb-bubble ${j % 2 ? "is-right" : ""}" data-say="${esc(line)}"><small>${esc(who)}</small>${esc(line)} <span aria-hidden="true">🔊</span></button>`).join("")}</article>`).join("")
        + (L.rhyme ? `<article class="jb-talk jb-rhyme"><h3>${esc(L.rhyme.title)}</h3>${L.rhyme.lines.map((l) => `<button type="button" class="jb-line" data-say="${esc(l)}">${esc(l)} <span aria-hidden="true">🔊</span></button>`).join("")}</article>` : "")
        + "</section>";
    }
    html += `<section class="jb-sec jb-game" data-game><h2>খেলি: ${bn(L.quiz.length)}টি প্রশ্ন</h2><div data-q></div></section>`
      + `<section class="jb-sec"><h2>মনে রাখি</h2><div class="jb-chips">${L.remember.map((w) => `<button type="button" class="jb-chip" ${en ? `data-say="${esc(w)}"` : ""}>${esc(w)}</button>`).join("")}</div></section>`
      + `<section class="jb-sec jb-home"><h2>অভিভাবকের জন্য</h2><p>${esc(L.home)}</p></section>`;
    const next = LESSONS[`${cid}-${subj}-${n + 1}`];
    html += `<nav class="jb-nav"><a class="jr-pill" href="${href({ b: cid + "-" + subj })}">← সূচিপত্র</a>`
      + (next ? `<a class="jr-pill" href="${href({ b: cid + "-" + subj, ch: n + 1 })}">পরের ${en ? "ইউনিট" : "অধ্যায়"} →</a>` : "") + "</nav>"
      + `<p class="jb-source">অধ্যায়ের বিষয় ও ক্রম: জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ড (NCTB), ${book.year || "২০২৬"} শিক্ষাবর্ষের পাঠ্যবই। ছবি, চরিত্র, ব্যাখ্যা ও খেলা প্রশ্নপাঠের নিজস্ব।</p>`;
    root.innerHTML = html;

    root.addEventListener("click", (e) => {
      const s = e.target.closest("[data-say]");
      if (s) { say(s.dataset.say, "en-GB"); s.classList.add("is-on"); setTimeout(() => s.classList.remove("is-on"), 900); }
      const pick = e.target.closest(".jb-part .jb-pick");
      if (pick && !pick.closest(".jb-part").dataset.done) {
        const part = pick.closest(".jb-part"), ok = pick.dataset.ok === "true";
        pick.classList.add(ok ? "is-right" : "is-wrong"); tone(ok);
        if (ok) { part.dataset.done = "1"; part.querySelector(".jb-tip").hidden = false; }
        else setTimeout(() => pick.classList.remove("is-wrong"), 700);
      }
    });

    // খেলা
    const box = root.querySelector("[data-q]");
    let i = 0, right = 0;
    const order = [...L.quiz].sort(() => Math.random() - 0.5);
    const showQ = () => {
      if (i >= order.length) {
        const done = store.get("book-done", {}); const first = !done[id];
        done[id] = new Date().toISOString().slice(0, 10); store.set("book-done", done);
        let sticker = "";
        if (first && right >= order.length - 1) {
          const book2 = store.get("stickers", []); const pool = ["🦁", "🐘", "🦒", "🐢", "🦋", "🐬", "🦉", "🐝", "🦚", "🐙", "🦊", "🐼"];
          sticker = pool[book2.length % pool.length]; book2.push(sticker); store.set("stickers", book2);
        }
        box.innerHTML = `<div class="jb-win"><p class="jb-stars">${"★".repeat(Math.max(1, Math.round(right / order.length * 3)))}</p><p><b>${bn(right)} / ${bn(order.length)}</b> সঠিক!</p>`
          + (sticker ? `<p>নতুন স্টিকার পেলে: <span class="jb-sticker">${sticker}</span> — স্টিকার খাতায় জমা হলো।</p>` : "")
          + '<button type="button" class="jr-pill" data-again>আবার খেলি</button></div>';
        box.querySelector("[data-again]").onclick = () => { i = 0; right = 0; order.sort(() => Math.random() - 0.5); showQ(); };
        return;
      }
      const [q, good, bad] = order[i];
      const opts = Math.random() < 0.5 ? [good, bad] : [bad, good];
      const isPic = (k) => Boolean(PICS[k]);
      box.innerHTML = `<p class="jb-qn">প্রশ্ন ${bn(i + 1)} / ${bn(order.length)}</p><p class="jb-q">${esc(q)}</p><div class="jb-pair">`
        + opts.map((o) => `<button type="button" class="jb-pick ${isPic(o) ? "" : "is-text"}" data-ans="${o === good}">${isPic(o) ? `<span class="jb-pic">${PICS[o]}</span>` : `<b>${esc(o)}</b>`}</button>`).join("") + "</div>";
      box.querySelectorAll("[data-ans]").forEach((b) => b.addEventListener("click", () => {
        if (box.dataset.lock) return; box.dataset.lock = "1";
        const ok = b.dataset.ans === "true"; tone(ok); if (ok) right += 1;
        b.classList.add(ok ? "is-right" : "is-wrong");
        if (!ok) box.querySelector('[data-ans="true"]').classList.add("is-right");
        if (en && /^[\x20-\x7e]+$/.test(good)) say(good, "en-GB");
        setTimeout(() => { delete box.dataset.lock; i += 1; showQ(); }, 1100);
      }));
    };
    showQ();
  }

  if (!bookId) shelf();
  else {
    const [cid, subj] = bookId.split("-");
    ch ? lesson(cid, subj, ch) : toc(cid, subj);
  }
})();

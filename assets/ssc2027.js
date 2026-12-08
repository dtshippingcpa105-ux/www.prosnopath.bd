// এসএসসি ২০২৭: বিভাগভিত্তিক রুটিন, বিরতির হিসাব ও কাউন্টডাউন।
// সূত্র: আন্তঃশিক্ষা বোর্ড সমন্বয় কমিটির রুটিন (২৪ আগস্ট ২০২৬), সংবাদমাধ্যমে প্রকাশিত।
(() => {
  const root = document.querySelector(".ssc27");
  if (!root) return;
  const digits = "০১২৩৪৫৬৭৮৯";
  const bn = (n) => String(n).replace(/\d/g, (d) => digits[d]);
  const months = ["জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"];
  const days = ["রবিবার", "সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার", "শুক্রবার", "শনিবার"];
  const ALL = ["science", "humanities", "business"];
  const LATER = "প্রশ্নপাঠে এ বিষয়ের নোট এখনো তৈরি হয়নি; নিজের পাঠ্যবই ও শিক্ষকের নির্দেশনা অনুযায়ী অধ্যায়ের মূল ধারণা আর বিগত বছরের প্রশ্ন ঝালাই করো।";

  // প্রতিটি পরীক্ষার দিন: [তারিখ, [[বিষয়ের নাম, কোন বিভাগ, প্রশ্নপাঠের subjectId বা null, পরামর্শ]]]
  const EXAMS = [
    ["2027-03-14", [["বাংলা ১ম পত্র", ALL, "bangla1", "গদ্য ও কবিতার লেখক পরিচিতি, মূলভাব আর প্রধান চরিত্রগুলো ঝালাই করো। সৃজনশীলে উদ্দীপকের সাথে পাঠের মিল ও অমিল স্পষ্ট করে লেখার অনুশীলন করো।"]]],
    ["2027-03-16", [["বাংলা ২য় পত্র", ALL, "bangla2", "সমাস, কারক, বাক্য রূপান্তর ও শুদ্ধ বানানের নিয়ম উদাহরণসহ দেখো। নির্মিতি অংশে পত্র, ভাবসম্প্রসারণ আর রচনার কাঠামো অন্তত একবার করে লিখে নাও।"]]],
    ["2027-03-18", [["ইংরেজি ১ম পত্র", ALL, "english1", "Seen ও unseen passage দ্রুত পড়ে উত্তর খোঁজার অনুশীলন করো। Paragraph, story ও e-mail লেখার কাঠামো মনে রেখে ঘড়ি ধরে লেখো।"]]],
    ["2027-03-21", [["ইংরেজি ২য় পত্র", ALL, "english2", "Right form of verbs, voice, narration ও transformation-এর নিয়ম ঝালাই করো। Letter বা application আর paragraph-এর নমুনা নিজে লিখে মিলিয়ে নাও।"]]],
    ["2027-03-22", [["তথ্য ও যোগাযোগ প্রযুক্তি", ALL, "ict", "পরের দিনই পরীক্ষা, তাই আগে থেকেই প্রস্তুতি শেষ রাখো। প্রতিটি অধ্যায়ের সংজ্ঞা, পার্থক্যমূলক প্রশ্ন আর ব্যবহারিক কাজের ধাপগুলো একবার দেখে নাও।"]]],
    ["2027-03-25", [["গণিত", ALL, "math", "সব সূত্রের একটি তালিকা বানিয়ে দেখো। জ্যামিতির উপপাদ্য ও সম্পাদ্য, পরিমিতি আর পরিসংখ্যানের অঙ্ক ঘড়ি ধরে একটি পূর্ণ মডেল টেস্টে অনুশীলন করো।"]]],
    ["2027-03-28", [["বাংলাদেশ ও বিশ্বপরিচয়", ALL, "bgs", "ইতিহাসের সাল-তারিখ, মুক্তিযুদ্ধ ও সংবিধানের অংশ আলাদা তালিকা করে পড়ো। প্রতিটি অধ্যায় থেকে অন্তত একটি সৃজনশীল প্রশ্নের উত্তর লিখে দেখো।"]]],
    ["2027-03-30", [
      ["পদার্থবিজ্ঞান", ["science"], "physics", "প্রতিটি অধ্যায়ের সূত্র, একক আর গাণিতিক সমস্যা আগে দেখো। চিত্রভিত্তিক প্রশ্ন (দর্পণ, লেন্স, বর্তনী) আঁকার অনুশীলন করো।"],
      ["বাংলাদেশের ইতিহাস ও বিশ্বসভ্যতা", ["humanities"], null, LATER],
      ["ফিন্যান্স ও ব্যাংকিং", ["business"], null, LATER]]],
    ["2027-04-01", [["ভূগোল ও পরিবেশ", ["humanities"], null, LATER]]],
    ["2027-04-04", [
      ["রসায়ন", ["science"], "chemistry", "সমীকরণের সমতা, মোল-সংক্রান্ত অঙ্ক, ইলেকট্রন বিন্যাস ও পর্যায় সারণি ভালো করে দেখো। মাঝের বিরতিতে পুরো সিলেবাস একবার ঝালাই করা যায়।"],
      ["পৌরনীতি ও নাগরিকতা", ["humanities"], null, LATER],
      ["ব্যবসায় উদ্যোগ", ["business"], null, LATER]]],
    ["2027-04-06", [["গার্হস্থ্য বিজ্ঞান, কৃষিশিক্ষা, সংগীত, আরবি, সংস্কৃত, পালি, শারীরিক শিক্ষা ও খেলাধুলা, চারু ও কারুকলা", ALL, null, "যার যে ঐচ্ছিক (চতুর্থ) বিষয়, তার পরীক্ষা এদিন। " + LATER]]],
    ["2027-04-08", [["হিসাববিজ্ঞান", ["business"], null, LATER]]],
    ["2027-04-11", [
      ["উচ্চতর গণিত", ["science"], null, "বীজগণিত, জ্যামিতি ও ত্রিকোণমিতির সূত্র আর প্রমাণগুলো খাতায় লিখে অনুশীলন করো। প্রশ্নপাঠে উচ্চতর গণিতের নোট তৈরি হচ্ছে।"],
      ["বিজ্ঞান", ["humanities", "business"], null, LATER]]],
    ["2027-04-13", [["জীববিজ্ঞান", ["science"], "biology", "কোষ, হৃৎপিণ্ড, নেফ্রনের মতো চিত্র আঁকা ও চিহ্নিত করা অনুশীলন করো। প্রক্রিয়াগুলোর (আলোকসংশ্লেষণ, শ্বসন, কোষ বিভাজন) ধাপ ক্রম অনুযায়ী মনে রাখো।"],
      ["অর্থনীতি", ["humanities"], null, LATER]]],
    ["2027-04-15", [["ধর্ম ও নৈতিক শিক্ষা (ইসলাম, হিন্দু, বৌদ্ধ ও খ্রিষ্টধর্ম)", ALL, null, "শেষ পরীক্ষা। অধ্যায়ের মূল শিক্ষা, সংজ্ঞা ও উদাহরণ ঝালাই করো। প্রশ্নপাঠে ধর্ম শিক্ষার নোট তৈরি হচ্ছে।"]]]
  ];

  const MODELS = { bangla1: 2, bangla2: 2, english1: 2, english2: 2, ict: 2, math: 3, bgs: 2, physics: 3, chemistry: 3, biology: 3 };
  const at10 = (iso) => new Date(iso + "T10:00:00+06:00");
  const pretty = (iso) => { const d = at10(iso); return bn(d.getUTCDate()) + " " + months[d.getUTCMonth()] + " " + bn(d.getUTCFullYear()) + ", " + days[new Date(iso + "T12:00:00Z").getUTCDay()]; };
  const dayDiff = (a, b) => Math.round((Date.parse(b + "T00:00:00Z") - Date.parse(a + "T00:00:00Z")) / 86400000);
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const todayDhaka = () => new Date(Date.now() + 6 * 3600000).toISOString().slice(0, 10);

  const list = root.querySelector("[data-list]");
  const buttons = [...root.querySelectorAll("[data-group]")];
  let group = "science";
  try { const saved = localStorage.getItem("proshnopath-ssc27-group"); if (saved && buttons.some((b) => b.dataset.group === saved)) group = saved; } catch {}

  function render() {
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.group === group)));
    const today = todayDhaka();
    const rows = EXAMS.map(([date, subjects]) => [date, subjects.filter(([, groups]) => group === "all" || groups.includes(group))]).filter(([, s]) => s.length);
    let prev = null, nextMarked = false;
    list.innerHTML = rows.map(([date, subjects]) => {
      const gap = prev ? dayDiff(prev, date) - 1 : null;
      prev = date;
      const done = date < today;
      const isNext = !done && !nextMarked && (nextMarked = true);
      const gapText = gap === null ? "প্রথম পরীক্ষা" : gap === 0 ? "আগের দিনের পরেই, কোনো বিরতি নেই" : "আগে " + bn(gap) + " দিন বিরতি";
      return '<li class="ssc27-day' + (done ? " is-done" : "") + (isNext ? " is-next" : "") + '">'
        + '<div class="ssc27-date"><b>' + esc(pretty(date).split(", ")[0]) + '</b><span>' + esc(pretty(date).split(", ")[1]) + '</span><em class="' + (gap === 0 ? "is-tight" : "") + '">' + gapText + '</em></div>'
        + '<div class="ssc27-subjects">' + subjects.map(([name, , id, tip]) => '<div class="ssc27-subject"><h3>' + esc(name) + (isNext ? ' <span class="ssc27-next">পরের পরীক্ষা</span>' : "") + '</h3><p>' + esc(tip) + '</p>'
          + (id ? '<p class="ssc27-links"><a href="notes.html?class=c9&amp;subject=' + id + '">নোট</a><a href="question-bank.html?class=c9&amp;subject=' + id + '">প্রশ্নব্যাংক</a>'
            + Array.from({ length: MODELS[id] || 0 }, (_, i) => '<a href="paper-builder.html?exam=ssc-' + id + '-' + (i + 1) + '">মডেল টেস্ট ' + bn(i + 1) + '</a>').join("") + '</p>' : "")
          + '</div>').join("") + '</div></li>';
    }).join("");
    // কাউন্টডাউন: বেছে নেওয়া বিভাগের পরের পরীক্ষা
    const next = rows.find(([date]) => date >= today);
    const daysEl = root.querySelector("[data-days]"), label = root.querySelector("[data-clock-label]"), dateEl = root.querySelector("[data-clock-date]");
    if (!next) { daysEl.textContent = "০"; label.textContent = "এসএসসি ২০২৭-এর লিখিত পরীক্ষা শেষ"; dateEl.textContent = "সবার জন্য শুভকামনা"; return; }
    const left = dayDiff(today, next[0]);
    const first = next[0] === rows[0][0];
    label.textContent = (first ? "প্রথম পরীক্ষা (" : "পরের পরীক্ষা (") + next[1].map(([n]) => n).join(" / ").slice(0, 60) + (left === 0 ? ") আজ" : ") শুরু হতে");
    daysEl.textContent = bn(left);
    dateEl.textContent = pretty(next[0]) + ", সকাল ১০টা";
  }

  buttons.forEach((b) => b.addEventListener("click", () => {
    group = b.dataset.group;
    try { localStorage.setItem("proshnopath-ssc27-group", group); } catch {}
    render();
  }));
  render();
})();

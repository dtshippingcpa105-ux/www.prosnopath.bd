// ক্যারিয়ার কর্নার · লিখিত ও ভাইভা: নম্বর বণ্টন, লেখার কৌশল, নমুনা প্রশ্নের উত্তর-কাঠামো, লেখার টাইমার, ভাইভা অনুশীলন ও প্রস্তুতির চেকলিস্ট।
// সব নমুনা প্রশ্ন ও কাঠামো প্রশ্নপাঠের নিজের লেখা। নম্বর বণ্টন যাচাই: ডিসেম্বর ২০২৬ (লিখিত ৯০০; ৪৭তম বিসিএস থেকে ভাইভা ১০০)।
(() => {
  const root = document.querySelector("[data-cp-viva]");
  if (!root) return;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const bn = (n) => String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);
  const KEY = "proshnopath-career-viva-v1";
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) ?? {}; } catch { return {}; } };
  const st = load(); st.done ??= []; st.seen ??= [];
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { /* সংরক্ষণ না হলেও পাতা চলবে */ } };

  const WRITTEN = [
    ["বাংলা", 200, 4], ["ইংরেজি", 200, 4], ["বাংলাদেশ বিষয়াবলি", 200, 4],
    ["আন্তর্জাতিক বিষয়াবলি", 100, 3], ["গাণিতিক যুক্তি ও মানসিক দক্ষতা", 100, 3], ["সাধারণ বিজ্ঞান ও প্রযুক্তি", 100, 3]
  ];

  const TIPS = [
    ["সময় ভাগ করো", "৪ ঘণ্টায় ২০০ নম্বর মানে প্রতি নম্বরে মোটামুটি ১.২ মিনিট। ১০ নম্বরের প্রশ্নে ১২ মিনিটের বেশি দিলে শেষের প্রশ্ন ছুটে যায়। প্রতিটি প্রশ্নের পাশে শেষ করার সময় লিখে নাও।"],
    ["কাঠামো ধরে লেখো", "ভূমিকা (২–৩ লাইন), শিরোনামসহ মূল অংশ, তারপর সুপারিশ বা উপসংহার। পরীক্ষক এক নজরে যেন বোঝেন কোথায় কী আছে।"],
    ["তথ্য দাও, উৎস বলো", "সংখ্যা, সাল, অনুচ্ছেদ নম্বর বা প্রতিবেদনের নাম উত্তরকে ভারী করে। তবে নিশ্চিত না হলে ভুল সংখ্যা লেখার চেয়ে না লেখা ভালো।"],
    ["ছক, চিত্র ও মানচিত্র", "বাংলাদেশ ও আন্তর্জাতিক বিষয়াবলিতে ছোট ছক, প্রবাহচিত্র বা হাতে আঁকা মানচিত্র অল্প জায়গায় অনেক কথা বলে।"],
    ["গণিতে প্রতিটি ধাপ", "শুধু উত্তর নয়, সূত্র ও ধাপ দেখাও। ভুল উত্তরেও সঠিক ধাপের জন্য নম্বর মেলে।"],
    ["পরিচ্ছন্ন খাতা", "মার্জিন, অনুচ্ছেদের মাঝে ফাঁক, শিরোনামের নিচে দাগ। কাটাকাটি কম রাখতে আগে খসড়া পাতায় পয়েন্ট সাজিয়ে নাও।"]
  ];

  const SAMPLES = [
    ["বাংলা", "পত্রলিখন", "আপনার এলাকায় বর্ষায় জলাবদ্ধতা দূর করতে পৌরসভার মেয়রের কাছে একটি আবেদনপত্র লিখুন।", 20,
      ["তারিখ, প্রাপকের পদবি ও ঠিকানা, বিষয়", "সমস্যার বর্ণনা: কোন এলাকা, কত দিন ধরে, কারা ভুগছেন", "কারণ: বন্ধ নালা, অপরিকল্পিত নির্মাণ, বর্জ্য", "প্রস্তাব: নালা পরিষ্কার, নতুন ড্রেন, নিয়মিত তদারকি", "বিনীত সমাপ্তি, নাম ও ঠিকানা"]],
    ["বাংলা", "রচনা", "‘কৃত্রিম বুদ্ধিমত্তা ও বাংলাদেশের কর্মসংস্থান’ বিষয়ে একটি রচনা লিখুন।", 40,
      ["ভূমিকা: প্রযুক্তি বদলের গতি", "কৃত্রিম বুদ্ধিমত্তা কী, সহজ উদাহরণসহ", "সুযোগ: নতুন পেশা, কৃষি ও স্বাস্থ্যসেবায় ব্যবহার", "ঝুঁকি: পুনরাবৃত্তিমূলক কাজ হারানো, দক্ষতার ঘাটতি", "করণীয়: পাঠ্যক্রম, কারিগরি প্রশিক্ষণ, নীতিমালা", "উপসংহার: ভয় নয়, প্রস্তুতি"]],
    ["ইংরেজি", "Essay", "Write an essay on ‘Digital literacy for rural youth in Bangladesh’.", 30,
      ["Introduction: define digital literacy in one or two lines", "Current picture: access to phones and internet, the skills gap", "Benefits: freelancing, e-services, information on farming and health", "Barriers: cost, connectivity, language, online safety", "Recommendations: union digital centres, school curriculum, women’s inclusion", "Conclusion: a skilled youth is the real dividend"]],
    ["ইংরেজি", "Letter", "Write a letter to the editor of a daily newspaper about road safety near schools.", 15,
      ["Sender’s address, date, the editor’s address, subject line", "Short request to publish the letter", "The problem: speeding vehicles, no zebra crossing, no traffic police", "Suggested solutions: speed breakers, crossing guards, signboards", "Closing and signature"]],
    ["বাংলাদেশ বিষয়াবলি", "বিশ্লেষণ", "নীল অর্থনীতি: বাংলাদেশের সম্ভাবনা ও চ্যালেঞ্জ আলোচনা করুন।", 20,
      ["ভূমিকা: নীল অর্থনীতির সংজ্ঞা", "পটভূমি: ২০১২ ও ২০১৪ সালের সমুদ্রসীমা রায়", "সম্ভাবনা: মৎস্য, খনিজ ও গ্যাস, বন্দর ও জাহাজ নির্মাণ, পর্যটন", "চ্যালেঞ্জ: গবেষণা ও জরিপের ঘাটতি, দূষণ, দক্ষ জনবল", "সুপারিশ: সমুদ্র গবেষণা, আঞ্চলিক সহযোগিতা, টেকসই আহরণ"]],
    ["বাংলাদেশ বিষয়াবলি", "সংবিধান", "রাষ্ট্র পরিচালনার মূলনীতিগুলো কী? এগুলো আদালতে বলবৎযোগ্য না হওয়ার কারণ ব্যাখ্যা করুন।", 15,
      ["চারটি মূলনীতি ও সংশ্লিষ্ট অনুচ্ছেদ", "দ্বিতীয় ভাগের অন্য নীতিগুলোর সংক্ষেপ", "অনুচ্ছেদ ৮(২): আদালতে বলবৎযোগ্য নয়, তবে রাষ্ট্র পরিচালনার দিশারি", "মৌলিক অধিকারের সাথে তুলনা: তৃতীয় ভাগ বলবৎযোগ্য", "উপসংহার: নীতির নৈতিক ও রাজনৈতিক গুরুত্ব"]],
    ["আন্তর্জাতিক বিষয়াবলি", "সমস্যা ও সমাধান", "রোহিঙ্গা সংকট সমাধানে বহুপাক্ষিক কূটনীতির ভূমিকা মূল্যায়ন করুন।", 20,
      ["সংকটের পটভূমি ও ১৯৮২ সালের নাগরিকত্ব আইন", "বাংলাদেশের ওপর চাপ: অর্থনীতি, পরিবেশ, নিরাপত্তা", "বহুপাক্ষিক উদ্যোগ: জাতিসংঘ, আন্তর্জাতিক বিচার আদালতে গাম্বিয়ার মামলা, আসিয়ান", "সীমাবদ্ধতা: বড় শক্তির স্বার্থ, প্রত্যাবাসনে অগ্রগতির অভাব", "সুপারিশ: আঞ্চলিক শক্তির সম্পৃক্ততা, জবাবদিহি, টেকসই প্রত্যাবাসন"]],
    ["গাণিতিক যুক্তি", "সমাধান", "একটি সমান্তর ধারার প্রথম পদ ৫ এবং সাধারণ অন্তর ৩। ধারাটির প্রথম কত পদের যোগফল ২৫৮ হবে?", 10,
      ["সূত্র লেখো: Sₙ = n/২ × {২a + (n − ১)d}", "মান বসাও: ২৫৮ = n/২ × {১০ + ৩(n − ১)} = n/২ × (৩n + ৭)", "সরল করো: ৩n² + ৭n − ৫১৬ = ০", "উৎপাদকে ভাঙো: (n − ১২)(৩n + ৪৩) = ০, তাই n = ১২ (ঋণাত্মক মান বাদ)", "যাচাই: ১২/২ × (১০ + ৩৩) = ৬ × ৪৩ = ২৫৮ ✓ — শেষে যাচাই লিখলে পরীক্ষক আস্থা পান"]],
    ["সাধারণ বিজ্ঞান ও প্রযুক্তি", "ব্যাখ্যা", "গ্রিনহাউস প্রভাব কী? বাংলাদেশে এর সম্ভাব্য প্রভাব লিখুন।", 10,
      ["সংজ্ঞা: পৃথিবী থেকে ফিরতি তাপ কিছু গ্যাস আটকে রাখে", "প্রধান গ্যাস: কার্বন ডাইঅক্সাইড, মিথেন, নাইট্রাস অক্সাইড, জলীয় বাষ্প", "একটি সরল চিত্র: সূর্যালোক → ভূপৃষ্ঠ → অবলোহিত তাপ → গ্যাসের স্তর", "বাংলাদেশে প্রভাব: সমুদ্রপৃষ্ঠের উচ্চতা বৃদ্ধি, লবণাক্ততা, ঘূর্ণিঝড়", "প্রতিকার: নবায়নযোগ্য জ্বালানি, বনায়ন, অভিযোজন"]]
  ];

  const VIVA = [
    ["পরিচয়", "নিজের সম্পর্কে এক মিনিটে বলুন।", "নাম, জেলা, পড়াশোনা, একটি শক্তির দিক ও একটি অর্জন। মুখস্থ গদ্যের মতো নয়, স্বাভাবিকভাবে।"],
    ["পরিচয়", "আপনার জেলার নামকরণ ও বিখ্যাত দিকগুলো কী?", "নামের ইতিহাস, ঐতিহাসিক স্থান, বিখ্যাত ব্যক্তি, প্রধান ফসল বা শিল্প, মুক্তিযুদ্ধে জেলার ভূমিকা।"],
    ["পরিচয়", "আপনার নামের অর্থ কী? কোনো বিখ্যাত ব্যক্তির সাথে মিল আছে কি?", "অর্থ জেনে যাও। মিল থাকলে সেই ব্যক্তি সম্পর্কে দু-একটি তথ্য প্রস্তুত রাখো।"],
    ["পঠিত বিষয়", "আপনার পঠিত বিষয়ের জ্ঞান প্রশাসনে কীভাবে কাজে লাগবে?", "বিষয়ের একটি ধারণা নিয়ে বাস্তব প্রয়োগের উদাহরণ দাও, যেমন পরিসংখ্যান দিয়ে নীতিনির্ধারণ।"],
    ["পঠিত বিষয়", "আপনার বিষয়ের একটি মৌলিক সংজ্ঞা সহজ ভাষায় বুঝিয়ে বলুন।", "একাডেমিক সংজ্ঞা, তারপর দৈনন্দিন উদাহরণ। বোর্ড দেখতে চায় তুমি বিষয়টা সত্যিই বোঝো কি না।"],
    ["ক্যাডার পছন্দ", "প্রথম পছন্দ হিসেবে এই ক্যাডার কেন বেছে নিয়েছেন?", "দায়িত্ব সম্পর্কে স্পষ্ট ধারণা, নিজের যোগ্যতার মিল, জনসেবার আগ্রহ। অন্য ক্যাডারকে ছোট করবে না।"],
    ["ক্যাডার পছন্দ", "এই ক্যাডারের একজন কর্মকর্তার প্রধান দায়িত্বগুলো কী?", "মাঠপর্যায় থেকে নীতিনির্ধারণ পর্যন্ত দায়িত্বের ধাপগুলো বলো; একটি-দুটি আইন বা বিধির নাম জানলে উল্লেখ করো।"],
    ["ক্যাডার পছন্দ", "আপনি যদি পছন্দের ক্যাডার না পান তাহলে কী করবেন?", "সৎ ও ইতিবাচক থাকো: যেকোনো দায়িত্বে নিষ্ঠার সাথে কাজ করবে।"],
    ["মুক্তিযুদ্ধ", "১৯৭১ সালের ২৫ মার্চের রাতে কী ঘটেছিল?", "অপারেশন সার্চলাইট, ঢাকার কোন কোন স্থানে আক্রমণ, পরদিনের স্বাধীনতার ঘোষণা। সাল-তারিখ নির্ভুল রাখো।"],
    ["মুক্তিযুদ্ধ", "মুজিবনগর সরকার কবে, কোথায় শপথ নেয়? এর গুরুত্ব কী?", "১৭ এপ্রিল ১৯৭১, মেহেরপুরের বৈদ্যনাথতলা। যুদ্ধ পরিচালনায় বৈধ সরকারের গুরুত্ব ব্যাখ্যা করো।"],
    ["মুক্তিযুদ্ধ", "আপনার জেলায় মুক্তিযুদ্ধের একটি উল্লেখযোগ্য ঘটনা বলুন।", "স্থানীয় গণহত্যা, সম্মুখযুদ্ধ বা মুক্ত দিবস। ভ্রান্ত তথ্য এড়াতে নির্ভরযোগ্য বই থেকে প্রস্তুতি নাও।"],
    ["সংবিধান ও শাসন", "সংবিধানের চার মূলনীতি কী কী?", "নাম বলে প্রতিটির এক লাইনের অর্থ দাও এবং সংশ্লিষ্ট অনুচ্ছেদ (৮–১২) উল্লেখ করো।"],
    ["সংবিধান ও শাসন", "সরকারি কর্মকর্তা হিসেবে আইনের শাসন বলতে আপনি কী বোঝেন?", "আইনের চোখে সবাই সমান, ক্ষমতার অপব্যবহার রোধ, জবাবদিহি। একটি বাস্তব উদাহরণ দাও।"],
    ["সংবিধান ও শাসন", "সুশাসন প্রতিষ্ঠায় তথ্য অধিকার আইন কীভাবে সাহায্য করে?", "আইনের সাল (২০০৯), তথ্য পাওয়ার সময়সীমা, স্বচ্ছতা ও দুর্নীতি দমনে ভূমিকা।"],
    ["সাম্প্রতিক", "সাম্প্রতিক কোন জাতীয় ইস্যু আপনাকে ভাবিয়েছে এবং কেন?", "একটি বিষয় বেছে নাও, তথ্য দাও, দুই দিক দেখাও, তারপর ভারসাম্যপূর্ণ মত দাও। দলীয় পক্ষপাত এড়াও।"],
    ["সাম্প্রতিক", "বাংলাদেশের অর্থনীতির সামনে বড় তিনটি চ্যালেঞ্জ কী?", "যেমন মূল্যস্ফীতি, রপ্তানি বহুমুখীকরণ, কর্মসংস্থান। প্রতিটির সাথে একটি সমাধানের ভাবনা।"],
    ["সাম্প্রতিক", "জলবায়ু পরিবর্তন মোকাবিলায় বাংলাদেশের অবস্থান কী?", "ঝুঁকির মাত্রা, অভিযোজন ও প্রশমনের উদ্যোগ, আন্তর্জাতিক জলবায়ু আলোচনায় ভূমিকা।"],
    ["পরিস্থিতি", "আপনার ঊর্ধ্বতন কর্মকর্তা আইনবিরোধী কোনো কাজ করতে বললে কী করবেন?", "ভদ্রভাবে আইনের বিধান মনে করিয়ে দেবে, লিখিত নির্দেশ চাইবে, প্রয়োজনে যথাযথ কর্তৃপক্ষকে জানাবে।"],
    ["পরিস্থিতি", "মাঠপর্যায়ে হঠাৎ বন্যা হলে প্রথম তিনটি কাজ কী করবেন?", "জীবন রক্ষা ও আশ্রয়কেন্দ্র, ত্রাণ ও স্বাস্থ্যসেবা সমন্বয়, সঠিক তথ্য সংগ্রহ ও ঊর্ধ্বতনকে জানানো।"],
    ["পরিস্থিতি", "কোনো আত্মীয় অন্যায় সুবিধা চাইলে কী করবেন?", "সম্পর্ক বজায় রেখেও স্পষ্টভাবে না বলবে; স্বার্থের সংঘাত থাকলে সিদ্ধান্তপ্রক্রিয়া থেকে সরে যাবে।"],
    ["পরিস্থিতি", "সেবাপ্রার্থী একজন মানুষ রেগে আপনার সাথে খারাপ ব্যবহার করলে কী করবেন?", "শান্ত থাকবে, মনোযোগ দিয়ে শুনবে, সমস্যার সমাধান বা সঠিক পথ দেখাবে।"],
    ["English", "Tell us about yourself in English.", "Keep it to about a minute: your name, district, studies, one strength. Simple, correct sentences beat long ones."],
    ["English", "Why do you want to join the civil service?", "Public service, the scope to make a difference, and how your skills fit. Avoid only talking about job security."],
    ["English", "What does good governance mean to you?", "Accountability, transparency, rule of law, participation. Give a short real-life example."],
    ["English", "Describe your district to a foreign visitor.", "Location, history, a famous place, local food or craft. Speak as if inviting them."],
    ["আন্তর্জাতিক", "বাংলাদেশের পররাষ্ট্রনীতির মূলমন্ত্র কী?", "‘সকলের সাথে বন্ধুত্ব, কারও সাথে বৈরিতা নয়’ এবং সংবিধানের অনুচ্ছেদ ২৫।"],
    ["আন্তর্জাতিক", "জাতিসংঘ শান্তিরক্ষা মিশনে বাংলাদেশের ভূমিকা কেমন?", "শীর্ষ সৈন্য প্রেরণকারী দেশগুলোর একটি, নারী শান্তিরক্ষী, দেশের ভাবমূর্তি ও বৈদেশিক আয়ে ভূমিকা।"],
    ["আন্তর্জাতিক", "প্রতিবেশী দেশগুলোর সাথে অভিন্ন নদীর পানিবণ্টন কেন গুরুত্বপূর্ণ?", "অভিন্ন নদীর সংখ্যা, কৃষি ও পরিবেশে প্রভাব, আলোচনা ও আঞ্চলিক সহযোগিতার প্রয়োজন।"]
  ];

  const CHECK = [
    "প্রবেশপত্রসহ পিএসসির বিজ্ঞপ্তিতে চাওয়া সব কাগজপত্রের মূল ও অনুলিপি গুছিয়েছি",
    "নির্ধারিত সময়ের অন্তত আধা ঘণ্টা আগে পৌঁছানোর পরিকল্পনা করেছি",
    "পরিচ্ছন্ন, মার্জিত ও আরামদায়ক পোশাক ঠিক করেছি",
    "নিজের পরিচয় বাংলা ও ইংরেজিতে এক মিনিটে বলা অনুশীলন করেছি",
    "নিজের জেলা, পঠিত বিষয় ও পছন্দের ক্যাডার নিয়ে নোট তৈরি করেছি",
    "মুক্তিযুদ্ধ ও সংবিধানের মৌলিক তথ্য আবার পড়েছি",
    "গত তিন মাসের প্রধান জাতীয় ও আন্তর্জাতিক খবর দেখে নিয়েছি",
    "আয়নার সামনে বা বন্ধুর সাথে অন্তত একবার মক ভাইভা দিয়েছি",
    "না জানলে বিনয়ের সাথে ‘জানা নেই’ বলার মানসিক প্রস্তুতি নিয়েছি"
  ];

  let timer = null, vTimer = null, vCur = null, tab = location.hash === "#viva" ? "viva" : "written";

  const writtenHTML = () => {
    const sum = WRITTEN.reduce((a, r) => a + r[1], 0), hrs = WRITTEN.reduce((a, r) => a + r[2], 0);
    return '<div class="wv-panel" role="tabpanel" aria-labelledby="wvTabW">'
      + '<div class="wv-grid"><div class="wv-card"><h3>সাধারণ ক্যাডারের লিখিত পরীক্ষা</h3>'
      + '<table class="mt-table"><thead><tr><th>বিষয়</th><th>নম্বর</th><th>সময়</th></tr></thead><tbody>'
      + WRITTEN.map((r) => '<tr><th>' + esc(r[0]) + '</th><td>' + bn(r[1]) + '</td><td>' + bn(r[2]) + ' ঘণ্টা</td></tr>').join("")
      + '</tbody><tfoot><tr><th>মোট</th><td>' + bn(sum) + '</td><td>' + bn(hrs) + ' ঘণ্টা</td></tr></tfoot></table>'
      + '<p class="wv-note">পেশাগত ও উভয় ক্যাডারের প্রার্থীদের কিছু সাধারণ বিষয়ের বদলে পদসংশ্লিষ্ট বিষয়ে পরীক্ষা দিতে হয়। পরীক্ষার আগে পিএসসির সর্বশেষ বিজ্ঞপ্তি দেখে নাও।</p></div>'
      + '<div class="wv-card wv-timer" data-wtimer><h3>লেখার টাইমার</h3><p>একটি নমুনা প্রশ্ন বেছে নাও, তারপর ঘড়ি ধরে কাগজে লেখো।</p>'
      + '<div class="wv-clock" aria-live="polite" data-wclock>' + bn("20:00") + '</div>'
      + '<div class="wv-presets">' + [10, 15, 20, 30, 40].map((m) => '<button type="button" class="cp-chip' + (m === 20 ? ' is-on' : '') + '" data-wmin="' + m + '" aria-pressed="' + (m === 20) + '">' + bn(m) + ' মিনিট</button>').join("") + '</div>'
      + '<div class="actions"><button type="button" class="btn btn-primary" data-wstart>শুরু করো</button><button type="button" class="btn btn-secondary" data-wreset>আবার</button></div></div></div>'
      + '<h3 class="cp-h">ভালো উত্তরের ছয়টি অভ্যাস</h3><ul class="wv-tips">'
      + TIPS.map((t) => '<li><b>' + esc(t[0]) + '</b><span>' + esc(t[1]) + '</span></li>').join("") + '</ul>'
      + '<h3 class="cp-h">নমুনা প্রশ্ন ও উত্তরের কাঠামো</h3><p class="wv-lead">আগে নিজে কাঠামো সাজাও, তারপর খুলে মিলিয়ে দেখো। কাঠামো মানে পূর্ণ উত্তর নয়; প্রতিটি পয়েন্টকে তথ্য দিয়ে বড় করতে হবে।</p>'
      + '<div class="wv-samples">' + SAMPLES.map((s, i) => '<details class="wv-sample"><summary><span class="wv-tag">' + esc(s[0]) + ' · ' + esc(s[1]) + '</span><b>' + esc(s[2]) + '</b><small>' + bn(s[3]) + ' নম্বর · প্রস্তাবিত সময় ' + bn(Math.round(s[3] * 1.2)) + ' মিনিট</small></summary>'
        + '<ol>' + s[4].map((p) => '<li>' + esc(p) + '</li>').join("") + '</ol>'
        + '<button type="button" class="btn btn-secondary" data-wuse="' + Math.round(s[3] * 1.2) + '">এই প্রশ্নের জন্য টাইমার বসাও</button></details>').join("") + '</div></div>';
  };

  const vivaHTML = () => {
    const cats = [...new Set(VIVA.map((v) => v[0]))];
    const done = st.done.filter((i) => i < CHECK.length).length;
    return '<div class="wv-panel" role="tabpanel" aria-labelledby="wvTabV">'
      + '<div class="wv-grid"><div class="wv-card"><h3>ভাইভা কেমন হয়</h3>'
      + '<p><b>পূর্ণমান ১০০।</b> ৪৭তম বিসিএস থেকে মৌখিক পরীক্ষা ২০০ নম্বরের বদলে ১০০ নম্বরে নেওয়া হচ্ছে।</p>'
      + '<p>সাধারণত চেয়ারম্যান বা একজন সদস্যের নেতৃত্বে কয়েকজনের বোর্ড প্রশ্ন করেন। প্রশ্ন আসে পরিচয়, জেলা, পঠিত বিষয়, পছন্দের ক্যাডার, মুক্তিযুদ্ধ, সংবিধান, সাম্প্রতিক ঘটনা ও পরিস্থিতি থেকে; কিছু প্রশ্ন ইংরেজিতেও হয়।</p>'
      + '<p class="wv-note">বোর্ড তথ্যের পাশাপাশি দেখে আত্মবিশ্বাস, সততা, শোনার ধৈর্য ও গুছিয়ে বলার ক্ষমতা।</p></div>'
      + '<div class="wv-card"><h3>প্রস্তুতির চেকলিস্ট</h3><p class="wv-progress" data-vprog>' + bn(done) + '/' + bn(CHECK.length) + ' সম্পন্ন</p><ul class="wv-check">'
      + CHECK.map((c, i) => '<li><label><input type="checkbox" data-vcheck="' + i + '"' + (st.done.includes(i) ? " checked" : "") + '> ' + esc(c) + '</label></li>').join("") + '</ul></div></div>'
      + '<h3 class="cp-h">মক ভাইভা অনুশীলন</h3><p class="wv-lead">একটি প্রশ্ন নাও, দুই মিনিট জোরে জোরে উত্তর দাও, তারপর কৌশল মিলিয়ে দেখো। মোবাইলে নিজের উত্তর রেকর্ড করে শুনলে উন্নতি দ্রুত হয়।</p>'
      + '<div class="wv-mock"><div class="wv-cats" role="group" aria-label="প্রশ্নের ধরন"><button type="button" class="cp-chip is-on" data-vcat="" aria-pressed="true">সব</button>'
      + cats.map((c) => '<button type="button" class="cp-chip" data-vcat="' + esc(c) + '" aria-pressed="false">' + esc(c) + '</button>').join("") + '</div>'
      + '<div class="wv-qbox" data-vbox><p class="wv-empty">‘নতুন প্রশ্ন’ চাপলে বোর্ডের মতো একটি প্রশ্ন আসবে।</p></div>'
      + '<div class="actions"><button type="button" class="btn btn-primary" data-vnext>নতুন প্রশ্ন</button></div>'
      + '<p class="wv-progress">অনুশীলন করা প্রশ্ন: <span data-vseen>' + bn(st.seen.length) + '</span>/' + bn(VIVA.length) + '</p></div>'
      + '<details class="mt-review"><summary>সব প্রশ্ন একসাথে দেখো (' + bn(VIVA.length) + 'টি)</summary><ol class="wv-all">'
      + VIVA.map((v) => '<li><span class="wv-tag">' + esc(v[0]) + '</span> ' + esc(v[1]) + '<small>' + esc(v[2]) + '</small></li>').join("") + '</ol></details></div>';
  };

  function render() {
    clearInterval(timer); clearInterval(vTimer);
    root.innerHTML = '<div class="mt-head"><h2 id="wvH">লিখিত ও ভাইভা</h2><p>প্রিলির পরের দুই ধাপের প্রস্তুতি: নম্বর বণ্টন, লেখার কৌশল, নমুনা প্রশ্নের কাঠামো আর বোর্ডের মতো মক ভাইভা।</p></div>'
      + '<div class="wv-tabs" role="tablist" aria-label="লিখিত ও ভাইভা"><button type="button" role="tab" id="wvTabW" aria-selected="' + (tab === "written") + '" data-wvtab="written">লিখিত পরীক্ষা</button><button type="button" role="tab" id="wvTabV" aria-selected="' + (tab === "viva") + '" data-wvtab="viva">ভাইভা বোর্ড</button></div>'
      + (tab === "written" ? writtenHTML() : vivaHTML());
    if (tab === "written") setMinutes(20);
  }

  let wLeft = 20 * 60, wMin = 20;
  const fmt = (s) => bn(String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0"));
  function setMinutes(m) {
    clearInterval(timer); timer = null; wMin = m; wLeft = m * 60;
    const c = root.querySelector("[data-wclock]"); if (c) { c.textContent = fmt(wLeft); c.classList.remove("is-low", "is-up"); }
    root.querySelectorAll("[data-wmin]").forEach((b) => { const on = +b.dataset.wmin === m; b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on); });
    const s = root.querySelector("[data-wstart]"); if (s) s.textContent = "শুরু করো";
  }
  function toggleTimer() {
    const c = root.querySelector("[data-wclock]"), s = root.querySelector("[data-wstart]");
    if (timer) { clearInterval(timer); timer = null; s.textContent = "চালিয়ে যাও"; return; }
    if (wLeft <= 0) wLeft = wMin * 60;
    s.textContent = "থামাও";
    timer = setInterval(() => {
      wLeft--; c.textContent = fmt(Math.max(wLeft, 0)); c.classList.toggle("is-low", wLeft <= 60 && wLeft > 0);
      if (wLeft <= 0) { clearInterval(timer); timer = null; c.textContent = "সময় শেষ"; c.classList.add("is-up"); s.textContent = "শুরু করো"; }
    }, 1000);
  }

  let vCat = "";
  function nextViva() {
    clearInterval(vTimer);
    const pool = VIVA.map((v, i) => [v, i]).filter(([v]) => !vCat || v[0] === vCat);
    const fresh = pool.filter(([, i]) => !st.seen.includes(i) && i !== vCur);
    let cand = fresh.length ? fresh : pool.filter(([, i]) => i !== vCur);
    if (!cand.length) cand = pool;
    const pick = cand[Math.floor(Math.random() * cand.length)];
    const [v, i] = pick; vCur = i;
    if (!st.seen.includes(i)) { st.seen.push(i); save(); }
    const seenEl = root.querySelector("[data-vseen]"); if (seenEl) seenEl.textContent = bn(st.seen.length);
    const box = root.querySelector("[data-vbox]");
    let left = 120;
    box.innerHTML = '<span class="wv-tag">' + esc(v[0]) + '</span><p class="wv-q">' + esc(v[1]) + '</p><div class="wv-clock wv-small" aria-live="off" data-vclock>' + fmt(left) + '</div>'
      + '<button type="button" class="btn btn-secondary" data-vhint>উত্তরের কৌশল দেখো</button><p class="wv-hint" data-vhinttext hidden>' + esc(v[2]) + '</p>';
    vTimer = setInterval(() => {
      left--; const c = box.querySelector("[data-vclock]"); if (!c) return clearInterval(vTimer);
      c.textContent = left > 0 ? fmt(left) : "সময় শেষ"; c.classList.toggle("is-low", left <= 20 && left > 0);
      if (left <= 0) { clearInterval(vTimer); c.classList.add("is-up"); }
    }, 1000);
  }

  root.addEventListener("click", (e) => {
    const t = e.target.closest("button"); if (!t) return;
    if (t.dataset.wvtab) { tab = t.dataset.wvtab; render(); root.querySelector('[data-wvtab="' + tab + '"]').focus(); return; }
    if (t.dataset.wmin) return setMinutes(+t.dataset.wmin);
    if (t.hasAttribute("data-wstart")) return toggleTimer();
    if (t.hasAttribute("data-wreset")) return setMinutes(wMin);
    if (t.dataset.wuse) { setMinutes(+t.dataset.wuse); root.querySelector("[data-wtimer]").scrollIntoView({ behavior: "smooth", block: "center" }); return; }
    if (t.dataset.vcat !== undefined) { vCat = t.dataset.vcat; root.querySelectorAll("[data-vcat]").forEach((b) => { const on = b === t; b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on); }); return nextViva(); }
    if (t.hasAttribute("data-vnext")) return nextViva();
    if (t.hasAttribute("data-vhint")) { const h = root.querySelector("[data-vhinttext]"); h.hidden = false; t.remove(); clearInterval(vTimer); }
  });
  root.addEventListener("change", (e) => {
    const c = e.target.closest("[data-vcheck]"); if (!c) return;
    const i = +c.dataset.vcheck; st.done = c.checked ? [...new Set([...st.done, i])] : st.done.filter((x) => x !== i); save();
    const p = root.querySelector("[data-vprog]"); if (p) p.textContent = bn(st.done.length) + "/" + bn(CHECK.length) + " সম্পন্ন";
  });
  root.addEventListener("keydown", (e) => {
    const t = e.target.closest("[data-wvtab]"); if (!t || !["ArrowLeft", "ArrowRight"].includes(e.key)) return;
    tab = tab === "written" ? "viva" : "written"; render(); root.querySelector('[data-wvtab="' + tab + '"]').focus();
  });
  render();
})();

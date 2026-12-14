// লেখার স্মার্ট ফরম্যাট: নতুন ৭টি ফরম্যাট (দিনলিপি, সংলাপ, প্রতিবেদন, গল্প লিখন, Dialogue, Story Writing, Formal Email)।
// সব নমুনা প্রশ্নপাঠের নিজস্ব মৌলিক লেখা। নাম, স্থান ও ঘটনা কাল্পনিক।
(function () {
  if (!window.WRITING) return;
  window.WRITING.push(
  {
    id: "bn-diary", lang: "bn", icon: "📔", title: "দিনলিপি", sub: "দিনের ঘটনা আর নিজের অনুভূতি",
    idea: "দিনলিপি নিজের জন্য লেখা দিনের খাতা। কাঠামো সবসময় একই: তারিখ, দিনের ঘটনা সময়ের ক্রমে, তারপর নিজের অনুভূতি আর শিক্ষা। ‘আমি’ দিয়ে, অতীত কালে, সহজ ভাষায় লেখো।",
    levels: { c5: "৬–৮ বাক্য; একটি ঘটনা আর অনুভূতি।", c68: "১২–১৫ বাক্য; ঘটনা সময়ের ক্রমে, শেষে শিক্ষা।", c910: "১৮–২২ বাক্য; ঘটনা, ভাবনা, আত্মসমালোচনা আর আগামীর পরিকল্পনা।" },
    parts: [
      ["তারিখ, বার ও সময়", "ওপরে বাঁ দিকে। চাইলে স্থানও।", "১৫ জানুয়ারি ২০২৬, বৃহস্পতিবার\nরাত ৯টা"],
      ["সূচনা", "দিনটা কেমন ছিল, এক বাক্যে।", "আজকের দিনটা আমার অনেক দিন মনে থাকবে।"],
      ["ঘটনা", "সকাল থেকে রাত, সময়ের ক্রমে মূল ঘটনা।", "সকালে… দুপুরে… বিকেলে…"],
      ["অনুভূতি", "ঘটনাগুলো তোমার মনে কী ভাব জাগাল।", "তখন খুব আনন্দ হচ্ছিল…"],
      ["শিক্ষা ও পরিকল্পনা", "দিন থেকে কী শিখলে, কাল কী করবে।", "আজ বুঝলাম… কাল থেকে…"],
      ["স্বাক্ষর (ঐচ্ছিক)", "নিচে নিজের নাম বা আদ্যক্ষর।", "—রিয়া"]
    ],
    tips: ["দিনলিপি সবসময় উত্তম পুরুষে (‘আমি’) আর অতীত কালে লেখা হয়।", "সব ঘটনা নয়, দিনের গুরুত্বপূর্ণ এক-দুটি ঘটনা বেছে নাও।", "শুধু ঘটনা নয়, নিজের অনুভূতি লিখলেই দিনলিপি প্রাণ পায়।"],
    samples: [
      { title: "বার্ষিক ক্রীড়া প্রতিযোগিতার দিনের দিনলিপি", levels: ["c5"], text: [
        "২২ জানুয়ারি ২০২৬, বৃহস্পতিবার\nরাত ৮টা",
        "আজ আমাদের বিদ্যালয়ের বার্ষিক ক্রীড়া প্রতিযোগিতা ছিল। সকালে সাদা জামা পরে আব্বুর সঙ্গে মাঠে গেলাম। মাঠটা রঙিন কাগজের পতাকা দিয়ে সাজানো ছিল। আমি বিস্কুট দৌড়ে অংশ নিয়ে প্রথম হয়েছি। বিকেলে প্রধান অতিথি আমার হাতে একটি পুরস্কার তুলে দিলেন। আম্মু খুশি হয়ে আমাকে জড়িয়ে ধরলেন। আজকের দিনটা আমার জীবনের সবচেয়ে আনন্দের দিন।",
        "—আয়শা"
      ] },
      { title: "শিক্ষাসফরের দিনের দিনলিপি", levels: ["c68"], text: [
        "১০ ফেব্রুয়ারি ২০২৬, মঙ্গলবার\nরাত ১০টা",
        "আজ আমরা ৭ম শ্রেণির শিক্ষার্থীরা শিক্ষাসফরে বগুড়ার মহাস্থানগড়ে গিয়েছিলাম। ভোর ছয়টায় বিদ্যালয়ের মাঠ থেকে বাস ছাড়ল। পথে সবাই মিলে গান গাইলাম, জানালা দিয়ে সরষে খেতের হলুদ রং দেখলাম। নয়টার দিকে আমরা পৌঁছালাম। ইতিহাসের শিক্ষক আমাদের প্রাচীন নগরীর দেয়াল, গোবিন্দ ভিটা আর জাদুঘর ঘুরিয়ে দেখালেন। তিনি বললেন, এটি বাংলার সবচেয়ে প্রাচীন নগরীগুলোর একটি। জাদুঘরে পোড়ামাটির ফলক আর পুরোনো মুদ্রা দেখে আমি অবাক হয়ে গেলাম। দুপুরে একটি বড় গাছের নিচে বসে সবাই একসঙ্গে খেলাম। বিকেলে ফেরার পথে বাসে আমরা কুইজ খেললাম। বাড়ি ফিরে খুব ক্লান্ত লাগছিল, কিন্তু মনটা ভরে ছিল আনন্দে। আজ বুঝলাম, বইয়ে পড়া ইতিহাস নিজের চোখে দেখলে অনেক বেশি মনে থাকে। কাল ক্লাসে সফরের অভিজ্ঞতা নিয়ে একটি প্রতিবেদন জমা দেব।",
        "—নাবিল"
      ] },
      { title: "এসএসসি পরীক্ষার ফল প্রকাশের দিনের দিনলিপি", levels: ["c910"], text: [
        "১০ জুলাই ২০২৬, শুক্রবার\nরাত ১১টা",
        "আজ সারা দিন মনটা অস্থির ছিল, কারণ দুপুর দুইটায় এসএসসি পরীক্ষার ফল প্রকাশের কথা। সকালে নামাজ পড়ে আব্বু-আম্মুর কাছে দোয়া চাইলাম। খেতে বসে কিছুই খেতে ইচ্ছা করছিল না। দুপুরে মোবাইলে রোল নম্বর দিয়ে ফল দেখতে গিয়ে আমার হাত কাঁপছিল।",
        "পর্দায় জিপিএ-৫ লেখাটা দেখে প্রথমে বিশ্বাসই হচ্ছিল না। তারপর আম্মুকে জড়িয়ে ধরে কেঁদে ফেললাম। আব্বু মিষ্টি কিনে এনে প্রতিবেশীদের বিলালেন। বিকেলে বিদ্যালয়ে গিয়ে দেখি শিক্ষকেরা আমাদের জন্য অপেক্ষা করছেন। প্রধান শিক্ষক বললেন, এ ফল আমাদের দুই বছরের পরিশ্রমের পুরস্কার।",
        "তবে মনটা একটু খারাপও হলো। আমার কাছের বন্ধু রাশেদ গণিতে অকৃতকার্য হয়েছে। সে খুব ভেঙে পড়েছে। আমি তাকে বললাম, একটি পরীক্ষা পুরো জীবন নয়; সামনের বার সে নিশ্চয়ই ভালো করবে। কাল আবার তার বাড়িতে গিয়ে খোঁজ নেব।",
        "রাতে শুয়ে শুয়ে গত দুই বছরের কথা ভাবছিলাম। কত রাত জেগে পড়েছি, কত সময় হতাশ হয়েছি, আবার উঠে দাঁড়িয়েছি। আজ বুঝলাম, নিয়মিত পরিশ্রম কখনো বৃথা যায় না। এখন সামনে কলেজে ভর্তির চিন্তা। আমি বিজ্ঞান বিভাগে পড়ে প্রকৌশলী হতে চাই। কাল থেকেই ভালো কলেজগুলোর খোঁজ নেওয়া শুরু করব।",
        "—তাসনিম"
      ] }
    ],
    practice: [
      { topic: "বর্ষার একটি দিনের দিনলিপি", hints: "সকালের আকাশ, বৃষ্টিতে বিদ্যালয়ে যাওয়া, দুপুরের খাবার, বিকেলে কী করলে, তোমার অনুভূতি।" },
      { topic: "নতুন বিদ্যালয়ে প্রথম দিনের দিনলিপি", hints: "ভয় ও কৌতূহল, নতুন শিক্ষক ও বন্ধু, শ্রেণিকক্ষ, দিন শেষে কেমন লাগল।" },
      { topic: "বন্যার্তদের সাহায্যে যাওয়ার দিনের দিনলিপি", hints: "কীভাবে ত্রাণ জোগাড় হলো, কোথায় গেলে, মানুষের অবস্থা, তোমার উপলব্ধি।" }
    ]
  },
  {
    id: "bn-dialogue", lang: "bn", icon: "💬", title: "সংলাপ", sub: "দুই বা ততোধিক জনের কথোপকথন",
    idea: "সংলাপ মানে চরিত্রদের মুখের কথায় একটি বিষয় তুলে ধরা। শুরুতে সালাম-কুশল, মাঝে বিষয়ের আলোচনা (প্রশ্ন-উত্তর, যুক্তি), শেষে সিদ্ধান্ত আর বিদায়। প্রতিটি কথার আগে বক্তার নাম লেখো।",
    levels: { c5: "৮–১০টি সংলাপ; ছোট, সহজ বাক্য।", c68: "১২–১৬টি সংলাপ; বিষয়ের কারণ ও সমাধান।", c910: "১৬–২০টি সংলাপ; তথ্য, যুক্তি আর পাল্টা যুক্তি।" },
    parts: [
      ["শিরোনাম", "কাদের মধ্যে, কী বিষয়ে।", "বৃক্ষরোপণ নিয়ে দুই বন্ধুর সংলাপ"],
      ["সূচনা", "সালাম বিনিময় ও কুশল।", "রাফি: আসসালামু আলাইকুম, তুহিন। কেমন আছ?"],
      ["বিষয়ে প্রবেশ", "একজন প্রশ্ন তোলে বা খবর দেয়।", "তুহিন: …তুমি কি জানো, এবার…"],
      ["আলোচনা", "প্রশ্ন-উত্তর, কারণ, উদাহরণ, মতামত।", "রাফি: কেন? … তুহিন: কারণ…"],
      ["সিদ্ধান্ত", "দুজনে মিলে কী করবে।", "রাফি: তাহলে চলো আমরা…"],
      ["বিদায়", "শুভেচ্ছা বা বিদায় সম্ভাষণ।", "তুহিন: ঠিক আছে, আল্লাহ হাফেজ।"]
    ],
    tips: ["প্রতিটি কথার আগে বক্তার নাম আর কোলন (:) দাও।", "এক সংলাপে একটিই কথা; লম্বা বক্তৃতা নয়, স্বাভাবিক কথাবার্তা।", "বয়স ও সম্পর্ক অনুযায়ী ভাষা বদলাও: শিক্ষককে ‘স্যার/ম্যাডাম’, ‘আপনি’।"],
    samples: [
      { title: "বৃক্ষরোপণ নিয়ে দুই বন্ধুর সংলাপ", levels: ["c5"], text: [
        "রাফি: আসসালামু আলাইকুম, তুহিন। কেমন আছ?",
        "তুহিন: ওয়ালাইকুম আসসালাম। ভালো আছি। তোমার হাতে ওটা কী?",
        "রাফি: এটা একটা আমগাছের চারা। আজ আমাদের বাড়ির উঠানে লাগাব।",
        "তুহিন: হঠাৎ গাছ লাগানোর কথা ভাবলে কেন?",
        "রাফি: স্যার বলেছেন, গাছ আমাদের অক্সিজেন, ছায়া আর ফল দেয়। গাছ কমে গেলে গরম বাড়ে।",
        "তুহিন: ঠিকই তো। আমাদের পাড়ায় অনেক গাছ কেটে ফেলা হয়েছে।",
        "রাফি: তাই তো প্রত্যেকের অন্তত একটি করে গাছ লাগানো উচিত।",
        "তুহিন: আমিও আজ একটা পেয়ারাগাছ লাগাব। চারা কোথায় পাব?",
        "রাফি: বাজারের নার্সারিতে পাবে। চলো, বিকেলে একসঙ্গে যাই।",
        "তুহিন: ঠিক আছে। তাহলে বিকেলে দেখা হবে। আল্লাহ হাফেজ।"
      ] },
      { title: "পরীক্ষার প্রস্তুতি নিয়ে শিক্ষক ও শিক্ষার্থীর সংলাপ", levels: ["c68"], text: [
        "মিতু: আসসালামু আলাইকুম, ম্যাডাম। আসতে পারি?",
        "শিক্ষক: ওয়ালাইকুম আসসালাম। এসো মিতু। কিছু বলবে?",
        "মিতু: ম্যাডাম, বার্ষিক পরীক্ষা সামনে, কিন্তু আমি পড়া মনে রাখতে পারছি না। খুব ভয় লাগছে।",
        "শিক্ষক: ভয় পেয়ো না। তুমি দিনে কত সময় পড়ো, আর কীভাবে পড়ো?",
        "মিতু: রাতে তিন-চার ঘণ্টা পড়ি। বারবার পড়ে মুখস্থ করার চেষ্টা করি।",
        "শিক্ষক: শুধু মুখস্থ না করে আগে বুঝে নাও। পড়ার পর বই বন্ধ করে নিজে নিজে লিখে দেখো।",
        "মিতু: তাহলে কি বেশি মনে থাকবে?",
        "শিক্ষক: অবশ্যই। লিখলে ভুলগুলোও ধরা পড়ে। আর একটা রুটিন করো, প্রতিদিন সব বিষয়ে অল্প অল্প সময় দাও।",
        "মিতু: অঙ্কে আমি সবচেয়ে দুর্বল, ম্যাডাম।",
        "শিক্ষক: প্রতিদিন অন্তত দশটি অঙ্ক নিজে করবে। না পারলে পরদিন আমাকে দেখাবে।",
        "মিতু: রাত জেগে পড়লে কি ভালো হয়?",
        "শিক্ষক: না, রাত জাগলে মাথা ক্লান্ত থাকে। সময়মতো ঘুমাবে, সকালে উঠে কঠিন বিষয় পড়বে।",
        "মিতু: আপনার পরামর্শ মেনে চলব, ম্যাডাম। অনেক ধন্যবাদ।",
        "শিক্ষক: ভালো থেকো। আমি জানি, তুমি ভালো করবে।"
      ] },
      { title: "বই পড়ার অভ্যাস নিয়ে দুই বন্ধুর সংলাপ", levels: ["c910"], text: [
        "সাকিব: কী রে নাফিস, এত মনোযোগ দিয়ে কী পড়ছিস?",
        "নাফিস: একটা কিশোর উপন্যাস। গতকাল বিদ্যালয়ের গ্রন্থাগার থেকে এনেছি। তুই আজকাল বই পড়িস?",
        "সাকিব: পাঠ্যবই পড়তেই সময় পাই না। বাকি সময় ফোনে ভিডিও দেখি। তা ছাড়া যা জানার, সবই তো ইন্টারনেটে আছে।",
        "নাফিস: ইন্টারনেটে অনেক তথ্য আছে ঠিক, কিন্তু তার অনেকটাই ছোট আর অসম্পূর্ণ। আবার ভুল তথ্যও কম নয়।",
        "সাকিব: তাহলে বই পড়ে আলাদা কী লাভ?",
        "নাফিস: বই আমাদের ধৈর্য ধরে গভীরভাবে ভাবতে শেখায়। একটা গল্প পড়লে চরিত্রগুলোকে মনের চোখে দেখি, তাতে কল্পনাশক্তি বাড়ে।",
        "সাকিব: কিন্তু এতে পরীক্ষার ফলে কি কোনো লাভ হয়?",
        "নাফিস: হয়। যারা নিয়মিত পড়ে, তাদের শব্দভান্ডার বাড়ে, বানান ভুল কমে, লেখা গোছানো হয়। রচনা বা অনুচ্ছেদ লিখতে গেলে সেটা টের পাওয়া যায়।",
        "সাকিব: তা ঠিক। আমার রচনায় স্যার প্রায়ই লেখেন, ভাবনা এলোমেলো।",
        "নাফিস: আরেকটা কথা, ভালো বই আমাদের মূল্যবোধ শেখায়। সৎ, সাহসী মানুষের গল্প পড়লে নিজেরও তেমন হতে ইচ্ছা করে।",
        "সাকিব: কিন্তু মোটা বই দেখলেই তো আমার ভয় লাগে।",
        "নাফিস: শুরুতে ছোট বই নে। যে বিষয় ভালো লাগে, যেমন গোয়েন্দা গল্প বা বিজ্ঞানের মজার বই, সেটা দিয়ে শুরু কর।",
        "সাকিব: প্রতিদিন কতক্ষণ পড়া উচিত?",
        "নাফিস: শুরুতে বিশ মিনিটই যথেষ্ট। ঘুমানোর আগে ফোনের বদলে বই হাতে নে। দেখবি, ঘুমও ভালো হবে।",
        "সাকিব: চমৎকার পরামর্শ। আমাকে তোর পছন্দের একটা বই দিবি?",
        "নাফিস: অবশ্যই। এটা শেষ হলে তোকে দেব। আর বৃহস্পতিবার চল একসঙ্গে গ্রন্থাগারে যাই।",
        "সাকিব: ঠিক আছে। আজ থেকেই ফোনের সময় কমিয়ে বই পড়া শুরু করব।",
        "নাফিস: দারুণ সিদ্ধান্ত। তাহলে বৃহস্পতিবার দেখা হবে।"
      ] }
    ],
    practice: [
      { topic: "যানজট নিয়ে দুই বন্ধুর সংলাপ", hints: "দেরিতে পৌঁছানোর অভিজ্ঞতা, কারণ, ক্ষতি, সমাধানের উপায়।" },
      { topic: "ডাক্তার ও রোগীর মধ্যে সংলাপ", hints: "রোগীর সমস্যা, ডাক্তারের প্রশ্ন, পরীক্ষা, ওষুধ ও পরামর্শ।" },
      { topic: "মাতৃভাষার গুরুত্ব নিয়ে দুই বন্ধুর সংলাপ", hints: "একুশে ফেব্রুয়ারি, ভাষা আন্দোলন, শুদ্ধ বাংলা চর্চা।" }
    ]
  },
  {
    id: "bn-report", lang: "bn", icon: "📰", title: "প্রতিবেদন", sub: "সংবাদপত্রে প্রকাশের জন্য খবর",
    idea: "প্রতিবেদন মানে কোনো ঘটনার তথ্যনির্ভর বিবরণ। প্রথম অনুচ্ছেদেই ছয় প্রশ্নের উত্তর দাও: কী, কোথায়, কখন, কে, কেন, কীভাবে। তারপর বিস্তারিত, শেষে প্রভাব বা সুপারিশ। নিজের মত নয়, তথ্য বলো।",
    levels: { c5: "৮–১০ বাক্য; শিরোনাম, স্থান-তারিখ আর মূল ঘটনা।", c68: "১২–১৫ বাক্য; ঘটনার বিস্তারিত, অংশগ্রহণকারীদের কথা।", c910: "১৮–২২ বাক্য; কারণ, প্রভাব, সংশ্লিষ্টদের বক্তব্য আর সুপারিশ।" },
    parts: [
      ["শিরোনাম", "ছোট, আকর্ষণীয়, মূল ঘটনা বোঝায় এমন।", "জমজমাট বিজ্ঞান মেলায় খুদে বিজ্ঞানীদের চমক"],
      ["প্রতিবেদক, স্থান ও তারিখ", "কে লিখছে, কোথা থেকে, কবে।", "নিজস্ব প্রতিবেদক, রাজশাহী, ১০ ডিসেম্বর:"],
      ["সূচনা অনুচ্ছেদ", "কী, কোথায়, কখন, কে, কেন, কীভাবে—সংক্ষেপে।", "গতকাল নগরীর … বিদ্যালয়ে…"],
      ["বিস্তারিত", "ঘটনার ধারাবাহিক বিবরণ, তথ্য ও সংখ্যা।", "মেলায় মোট … টি প্রকল্প…"],
      ["বক্তব্য", "সংশ্লিষ্ট মানুষের কথা উদ্ধৃতিতে।", "প্রধান শিক্ষক বলেন, ‘…’"],
      ["সমাপ্তি / সুপারিশ", "প্রভাব, সমস্যা হলে সমাধানের পরামর্শ।", "এলাকাবাসীর দাবি, …"],
      ["প্রতিবেদকের নাম (পরীক্ষায়)", "নিচে নাম বা ‘ক’, ঠিকানা।", "প্রতিবেদক: …"]
    ],
    tips: ["‘আমি’ বা আবেগী শব্দ নয়; নিরপেক্ষ, তথ্যনির্ভর ভাষায় লেখো।", "সংখ্যা, তারিখ, স্থান নির্দিষ্ট করে বলো।", "পরীক্ষায় প্রশ্নে দেওয়া নাম-ঠিকানা ব্যবহার করো, নিজের আসল নাম নয়।"],
    samples: [
      { title: "বিদ্যালয়ে বার্ষিক ক্রীড়া প্রতিযোগিতা অনুষ্ঠিত", levels: ["c5"], text: [
        "শিরোনাম: শিমুলতলা প্রাথমিক বিদ্যালয়ে আনন্দঘন ক্রীড়া প্রতিযোগিতা",
        "নিজস্ব প্রতিবেদক, গাইবান্ধা, ২৩ জানুয়ারি:",
        "গতকাল বৃহস্পতিবার শিমুলতলা সরকারি প্রাথমিক বিদ্যালয়ের মাঠে বার্ষিক ক্রীড়া প্রতিযোগিতা অনুষ্ঠিত হয়েছে। সকাল নয়টায় জাতীয় পতাকা উত্তোলনের মধ্য দিয়ে অনুষ্ঠান শুরু হয়। প্রতিযোগিতায় প্রায় দুইশো শিক্ষার্থী অংশ নেয়। দৌড়, বিস্কুট দৌড়, অঙ্ক দৌড় আর যেমন খুশি তেমন সাজো প্রতিযোগিতা সবার নজর কাড়ে। অভিভাবকেরাও মাঠে উপস্থিত থেকে শিশুদের উৎসাহ দেন। বিকেলে বিজয়ীদের হাতে পুরস্কার তুলে দেওয়া হয়। পুরস্কার বিতরণ করেন উপজেলা শিক্ষা কর্মকর্তা। প্রধান শিক্ষক জানান, খেলাধুলা শিশুদের সুস্থ ও আনন্দিত রাখে, তাই প্রতিবছর এ আয়োজন করা হবে।",
        "প্রতিবেদক: ক, ৫ম শ্রেণি"
      ] },
      { title: "বিদ্যালয়ে বিজ্ঞান মেলা অনুষ্ঠিত", levels: ["c68"], text: [
        "শিরোনাম: উদয়ন উচ্চ বিদ্যালয়ে খুদে বিজ্ঞানীদের মেলা",
        "নিজস্ব প্রতিবেদক, রাজশাহী, ২৯ জানুয়ারি:",
        "শিক্ষার্থীদের মধ্যে বিজ্ঞানচর্চা বাড়াতে গতকাল বুধবার উদয়ন উচ্চ বিদ্যালয়ে দিনব্যাপী বিজ্ঞান মেলা অনুষ্ঠিত হয়েছে। সকাল দশটায় মেলার উদ্বোধন করেন বিদ্যালয়ের প্রধান শিক্ষক।",
        "মেলায় ৬ষ্ঠ থেকে ১০ম শ্রেণির শিক্ষার্থীরা মোট ২৪টি প্রকল্প প্রদর্শন করে। সৌরশক্তিচালিত পাখা, বৃষ্টির পানি সংরক্ষণ ব্যবস্থা, স্বয়ংক্রিয় সেচযন্ত্র আর চোর ধরার সতর্ক ঘণ্টি দর্শকদের বিশেষ আকর্ষণ ছিল। আশপাশের তিনটি বিদ্যালয়ের শিক্ষার্থী ও এলাকার বহু অভিভাবক মেলা ঘুরে দেখেন। অনেক দর্শক প্রকল্পগুলোর কার্যপ্রণালী জানতে শিক্ষার্থীদের নানা প্রশ্ন করেন।",
        "৯ম শ্রেণির শিক্ষার্থী তাসনিম বলে, ‘বইয়ে যা পড়েছি, নিজের হাতে বানাতে পেরে খুব ভালো লাগছে।’ প্রধান শিক্ষক জানান, প্রতিবছর এ আয়োজন চালিয়ে যাওয়া হবে এবং সেরা প্রকল্পগুলো জেলা পর্যায়ের মেলায় পাঠানো হবে।",
        "বিকেলে বিচারকদের মূল্যায়নে সেরা তিনটি প্রকল্পকে পুরস্কার দেওয়া হয়। প্রথম হয় ১০ম শ্রেণির ‘স্বয়ংক্রিয় সেচযন্ত্র’ প্রকল্প। বিচারকেরা বলেন, প্রকল্পটি কৃষকের পানি ও সময় দুটোই বাঁচাতে পারে। সন্ধ্যায় সাংস্কৃতিক অনুষ্ঠানের মধ্য দিয়ে মেলার সমাপ্তি ঘটে।",
        "প্রতিবেদক: ক, ৮ম শ্রেণি, উদয়ন উচ্চ বিদ্যালয়"
      ] },
      { title: "শহরে জলাবদ্ধতায় জনদুর্ভোগ", levels: ["c910"], text: [
        "শিরোনাম: এক ঘণ্টার বৃষ্টিতেই ডুবল শান্তিনগর, চরম দুর্ভোগে নগরবাসী",
        "নিজস্ব প্রতিবেদক, নারায়ণগঞ্জ, ১২ আগস্ট:",
        "মাত্র এক ঘণ্টার ভারী বৃষ্টিতে গতকাল সোমবার নগরীর শান্তিনগর এলাকার প্রধান সড়কসহ অধিকাংশ গলি হাঁটুপানিতে তলিয়ে যায়। সকাল আটটা থেকে শুরু হওয়া এই জলাবদ্ধতা সন্ধ্যা পর্যন্ত স্থায়ী ছিল। ফলে অফিসগামী মানুষ, শিক্ষার্থী আর রোগীরা চরম দুর্ভোগে পড়েন।",
        "সরেজমিনে দেখা যায়, অনেক রিকশা ও অটোরিকশা মাঝপথে বিকল হয়ে পড়ে আছে। কয়েকটি দোকান ও বাড়ির নিচতলায় নোংরা পানি ঢুকে পড়েছে। দুটি বিদ্যালয়ে উপস্থিতি ছিল অর্ধেকেরও কম। স্থানীয় একটি ক্লিনিকে যেতে না পেরে কয়েকজন রোগী ফিরে গেছেন বলে জানা যায়।",
        "এলাকাবাসীর অভিযোগ, কয়েক মাস ধরে নালাগুলো পরিষ্কার করা হয়নি। প্লাস্টিক, পলিথিন আর ময়লায় নালা বন্ধ হয়ে থাকায় বৃষ্টির পানি সরতে পারছে না। দোকানি আবদুল করিম বলেন, ‘প্রতি বর্ষায় একই অবস্থা হয়। পানি নামতে দু-তিন দিন লেগে যায়, ব্যবসা বন্ধ রাখতে হয়।’",
        "জলাবদ্ধতার কারণে এলাকায় মশার উপদ্রব বেড়েছে, ডেঙ্গু ও পানিবাহিত রোগের আশঙ্কাও দেখা দিয়েছে। স্থানীয় স্বাস্থ্যকর্মীরা জানান, গত দুই সপ্তাহে ডায়রিয়া আক্রান্ত শিশুর সংখ্যা বেড়েছে। তাঁরা পানি ফুটিয়ে পান করা এবং বাড়ির আশপাশে পানি জমতে না দেওয়ার পরামর্শ দিয়েছেন।",
        "এ বিষয়ে সিটি করপোরেশনের সংশ্লিষ্ট এক কর্মকর্তা জানান, শিগগিরই এলাকার নালা পরিষ্কারের কাজ শুরু হবে এবং স্থায়ী সমাধানে নালাগুলো প্রশস্ত করার পরিকল্পনা আছে।",
        "এলাকাবাসীর দাবি, শুধু নালা পরিষ্কার নয়, নিয়মিত তদারকি আর ময়লা ফেলার নির্দিষ্ট ব্যবস্থাও করতে হবে। সচেতন মহল মনে করেন, নাগরিকেরা যত্রতত্র ময়লা ফেলা বন্ধ করলে সমস্যা অনেকটাই কমবে। তাঁদের মতে, নগর পরিকল্পনায় জলাধার ও খাল রক্ষা না করলে ভবিষ্যতে এ দুর্ভোগ আরও বাড়বে।",
        "প্রতিবেদক: ক, শান্তিনগর, নারায়ণগঞ্জ"
      ] }
    ],
    practice: [
      { topic: "তোমার এলাকায় একটি বৃক্ষরোপণ কর্মসূচি নিয়ে প্রতিবেদন", hints: "কবে, কোথায়, কারা আয়োজক, কত গাছ লাগানো হলো, অতিথির বক্তব্য।" },
      { topic: "বিদ্যালয়ে ভাষা দিবস উদ্‌যাপন নিয়ে প্রতিবেদন", hints: "প্রভাতফেরি, শহীদ মিনারে ফুল, আলোচনা সভা, প্রতিযোগিতা, অংশগ্রহণ।" },
      { topic: "নদীভাঙনে ক্ষতিগ্রস্ত একটি গ্রাম নিয়ে প্রতিবেদন", hints: "কোথায়, কত পরিবার ক্ষতিগ্রস্ত, মানুষের কষ্ট, সরকারি সাহায্য, দাবি।" }
    ]
  },
  {
    id: "bn-story", lang: "bn", icon: "📖", title: "গল্প লিখন", sub: "প্রদত্ত সূচনা বা সংকেত থেকে গল্প",
    idea: "পরীক্ষায় সাধারণত গল্পের শুরু বা কিছু সংকেত দেওয়া থাকে। গল্পের পাঁচ ধাপ মনে রাখো: শুরু (চরিত্র ও পরিবেশ) → সমস্যা → উত্তেজনা বা চরম মুহূর্ত → সমাধান → শিক্ষা। শেষে মানানসই একটি শিরোনাম দাও।",
    levels: { c5: "১০–১২ বাক্য; সহজ ঘটনা, পরিষ্কার শিক্ষা।", c68: "১৫–২০ বাক্য; চরিত্রের কথা ও অনুভূতি।", c910: "২০–২৫ বাক্য; বর্ণনা, সংলাপ, টানটান মুহূর্ত আর অর্থবহ সমাপ্তি।" },
    parts: [
      ["শিরোনাম", "গল্পের মূল ভাব বা চরিত্র বোঝায় এমন।", "হারানো টিফিন বাক্স"],
      ["শুরু", "কে, কোথায়, কখন। চরিত্রের সঙ্গে পরিচয়।", "রিনা ৪র্থ শ্রেণিতে পড়ে…"],
      ["সমস্যা", "গল্পে কী গোলমাল বা চ্যালেঞ্জ এল।", "একদিন টিফিনের সময় দেখে…"],
      ["চরম মুহূর্ত", "সবচেয়ে উত্তেজনার জায়গা, সিদ্ধান্তের মুহূর্ত।", "ঠিক তখনই…"],
      ["সমাধান", "সমস্যার মীমাংসা কীভাবে হলো।", "শেষে সবাই বুঝল…"],
      ["শিক্ষা", "গল্প থেকে পাওয়া শিক্ষা, এক বাক্যে।", "সততাই সবচেয়ে বড় সম্পদ।"]
    ],
    tips: ["প্রশ্নে দেওয়া সূচনা হুবহু ব্যবহার করে তারপর গল্প এগিয়ে নাও।", "গল্প অতীত কালে লেখো; সংলাপ দিলে গল্প জীবন্ত হয়।", "শিক্ষাটা জোর করে নয়, ঘটনার মধ্য দিয়ে ফুটিয়ে তোলো।"],
    samples: [
      { title: "হারানো টিফিন বাক্স", levels: ["c5"], text: [
        "রিনা ৪র্থ শ্রেণিতে পড়ে। প্রতিদিন আম্মু তার টিফিন বাক্সে রুটি আর ডিম দিয়ে দেন। একদিন টিফিনের ঘণ্টা বাজার পর রিনা দেখল, তার নীল টিফিন বাক্সটা ব্যাগে নেই। তার খুব কান্না পেল।",
        "পাশের বেঞ্চে বসে সুমি চুপচাপ একটা নীল বাক্স থেকে রুটি খাচ্ছিল। রিনা ভাবল, সুমিই হয়তো বাক্সটা নিয়েছে। সে রেগে কিছু বলতে যাচ্ছিল, কিন্তু তার আগেই সুমি বলল, ‘আজ আমি টিফিন আনতে পারিনি। বারান্দায় এই বাক্সটা পড়ে ছিল। খুব খিদে পেয়েছিল, তাই একটু খেয়েছি।’",
        "রিনা দেখল, সুমির চোখে পানি। তার রাগ চলে গেল। সে হেসে বলল, ‘চলো, বাকিটা দুজনে মিলে খাই।’ পরদিন থেকে রিনা আম্মুকে বলে একটু বেশি টিফিন আনত।",
        "শিক্ষা: রাগ না করে অন্যের কথা শুনলে বন্ধুত্ব বাড়ে।"
      ] },
      { title: "বন্যার রাতে", levels: ["c68"], text: [
        "শ্রাবণের এক রাতে টানা বৃষ্টি হচ্ছিল। নদীর ধারের গ্রাম চরপাড়ায় থাকে ১৩ বছরের মাসুদ। সন্ধ্যা থেকেই নদীর পানি বাড়ছিল, কিন্তু কেউ ভাবেনি বিপদ এত কাছে।",
        "রাত তখন বারোটা। হঠাৎ মাসুদের ঘুম ভাঙল পানির শব্দে। সে দেখল, ঘরের মেঝেতে পানি ঢুকছে। সে দৌড়ে আব্বাকে ডাকল। আব্বা বাইরে গিয়ে দেখলেন, বাঁধ ভেঙে গ্রামে পানি ঢুকছে।",
        "মাসুদের মনে পড়ল, পাশের বাড়িতে একা থাকেন বৃদ্ধা রহিমা নানি। তিনি চোখে ঠিকমতো দেখেন না। আম্মা বললেন, ‘অন্ধকারে যাস না, বাবা।’ কিন্তু মাসুদ টর্চ হাতে আব্বার সঙ্গে কোমরপানি ভেঙে এগিয়ে গেল।",
        "রহিমা নানির ঘরের দরজা খুলতেই দেখা গেল, তিনি খাটের ওপর বসে ভয়ে কাঁপছেন। আব্বা তাঁকে কাঁধে তুলে নিলেন, মাসুদ টর্চ ধরে পথ দেখাল। তারা সবাই মিলে উঁচু বিদ্যালয় ভবনে আশ্রয় নিল, যেটি আশ্রয়কেন্দ্র হিসেবে ব্যবহার হয়।",
        "ভোরে গ্রামের লোকেরা জানতে পারল মাসুদের সাহসের কথা। রহিমা নানি তার মাথায় হাত রেখে দোয়া করলেন। বিদ্যালয়ের প্রধান শিক্ষক পরে সমাবেশে সবার সামনে মাসুদকে ‘সাহসী শিক্ষার্থী’ পুরস্কার দিলেন।",
        "মাসুদ লজ্জা পেয়ে শুধু বলল, ‘বিপদে মানুষের পাশে দাঁড়ানোই তো মানুষের কাজ।’",
        "শিক্ষা: বিপদের সময় সাহস আর মানবিকতা দিয়েই মানুষ সত্যিকারের বড় হয়।"
      ] },
      { title: "শেষ বাসের যাত্রী", levels: ["c910"], text: [
        "শীতের সন্ধ্যা। জেলা শহর থেকে গ্রামে ফেরার শেষ বাসটা ছাড়ার অপেক্ষায়। জানালার পাশে বসে আছে কলেজপড়ুয়া তরুণ ইমন। হাতে মোবাইল, কানে হেডফোন; চারপাশের কোনো কিছুতেই তার মন নেই।",
        "বাস ছাড়ার ঠিক আগে হাঁপাতে হাঁপাতে উঠলেন এক বৃদ্ধ। মলিন চাদর, হাতে একটি পুরোনো চটের ব্যাগ। সিট খালি ছিল না। তিনি রড ধরে দাঁড়িয়ে রইলেন, বাসের ঝাঁকুনিতে বারবার টাল খাচ্ছিলেন। ইমন একবার তাকাল, তারপর আবার চোখ নামিয়ে নিল ফোনের পর্দায়।",
        "কিছুক্ষণ পর কন্ডাক্টর ভাড়া চাইলে বৃদ্ধ পকেট হাতড়ে দেখলেন, টাকা নেই। হয়তো ভিড়ের মধ্যে কেউ নিয়ে গেছে। কন্ডাক্টর রেগে বললেন, ‘ভাড়া না থাকলে সামনের মোড়ে নেমে যান।’ বাইরে তখন ঘন কুয়াশা আর অন্ধকার; সামনের মোড় থেকে বৃদ্ধের গ্রাম অন্তত দশ কিলোমিটার দূরে।",
        "বাসের সবাই চুপ। ইমনের হঠাৎ মনে পড়ল নিজের দাদার কথা, যিনি গত বছর মারা গেছেন। দাদাও এমন চাদর গায়ে দিতেন। তার বুকের ভেতরটা কেমন করে উঠল। সে হেডফোন খুলে উঠে দাঁড়াল।",
        "‘ওনার ভাড়াটা আমি দিচ্ছি,’ বলে সে কন্ডাক্টরের হাতে টাকা দিল। তারপর বৃদ্ধকে নিজের সিটে বসাল। বৃদ্ধ কিছুক্ষণ তার দিকে তাকিয়ে থেকে বললেন, ‘বাবা, আমি স্কুলে মাস্টারি করতাম চল্লিশ বছর। আজ বুঝলাম, আমার ছাত্রদের মতো ছেলেরা এখনো আছে।’",
        "পথে দুজনের অনেক গল্প হলো। বৃদ্ধ শোনালেন তাঁর ছাত্রদের কথা, যাদের কেউ আজ চিকিৎসক, কেউ শিক্ষক। নামার আগে তিনি ইমনের হাত ধরে বললেন, ‘জীবনে বড় হওয়ার চেয়ে ভালো মানুষ হওয়া বেশি দরকার।’",
        "সে রাতে বাড়ি ফিরে ইমন অনেকক্ষণ ঘুমাতে পারল না। তার মনে হলো, মোবাইলের পর্দার বাইরেও একটা জগৎ আছে, যেখানে কারও একটু সাহায্য কারও পুরো রাতটা বদলে দিতে পারে।",
        "শিক্ষা: চারপাশের মানুষের প্রতি সংবেদনশীল হওয়াই প্রকৃত শিক্ষার পরিচয়; ছোট্ট একটি সহানুভূতির কাজও অনেক বড় হয়ে উঠতে পারে।"
      ] }
    ],
    practice: [
      { topic: "সূচনা: ‘বিদ্যালয় থেকে ফেরার পথে রাফি রাস্তায় একটি মানিব্যাগ পড়ে থাকতে দেখল…’", hints: "মানিব্যাগে কী ছিল, রাফির দ্বিধা, মালিককে খুঁজে পাওয়া, সততার পুরস্কার।" },
      { topic: "সংকেত: অলস কৃষক — জমি পড়ে থাকে — প্রতিবেশীর সাফল্য — উপলব্ধি — পরিশ্রম", hints: "শুরুতে অলসতার বর্ণনা, তারপর পরিবর্তনের ঘটনা, শেষে শিক্ষা।" },
      { topic: "সূচনা: ‘পরীক্ষার আগের রাতে বিদ্যুৎ চলে গেল…’", hints: "সমস্যা, কীভাবে সমাধান করল, কে সাহায্য করল, ফলাফল।" }
    ]
  },
  {
    id: "en-dialogue", lang: "en", icon: "🗣️", title: "Dialogue", sub: "A conversation between two or more people",
    idea: "A dialogue shows a topic through the speakers' own words. The frame is always the same: greeting → introducing the topic → discussion (questions, reasons, examples) → decision → farewell. Write the speaker's name before each line.",
    levels: { c5: "8–10 exchanges; short, simple sentences.", c68: "12–16 exchanges; reasons and solutions.", c910: "16–20 exchanges; facts, arguments and a clear conclusion." },
    parts: [
      ["Title", "Who is talking and about what.", "A dialogue between two friends about their favourite game"],
      ["Greeting", "Hello / Good morning and asking about health.", "Rafi: Hello, Tamim! How are you?"],
      ["Introducing the topic", "One speaker raises a question or news.", "Tamim: …Did you watch the match yesterday?"],
      ["Discussion", "Questions and answers, reasons, examples, opinions.", "Rafi: Why do you like it? Tamim: Because…"],
      ["Decision", "What they agree to do.", "Rafi: Then let's practise together…"],
      ["Farewell", "A polite goodbye.", "Tamim: Sure. See you tomorrow. Bye!"]
    ],
    tips: ["Write the speaker's name followed by a colon before every line.", "Keep each line short and natural, like real speech.", "Use polite forms with elders and teachers: 'Excuse me, sir', 'Could you…?'."],
    samples: [
      { title: "A dialogue between two friends about their favourite game", levels: ["c5"], text: [
        "Rafi: Hello, Tamim! How are you?",
        "Tamim: I'm fine, thank you. And you?",
        "Rafi: I'm fine too. What is your favourite game?",
        "Tamim: My favourite game is cricket.",
        "Rafi: Why do you like cricket?",
        "Tamim: It is exciting, and I love batting. What about you?",
        "Rafi: I like football. I play it every afternoon in the school field.",
        "Tamim: Football is good for health too. It makes us strong.",
        "Rafi: Yes. Let's play football today and cricket tomorrow.",
        "Tamim: That's a great idea! See you in the afternoon. Bye!"
      ] },
      { title: "A dialogue between you and your teacher about improving English", levels: ["c68"], text: [
        "Student: Good morning, sir. May I come in?",
        "Teacher: Good morning, Nila. Yes, come in. What can I do for you?",
        "Student: Sir, I find English difficult. I can't speak it, and I make many mistakes in writing.",
        "Teacher: Don't worry. Many students feel the same. Do you read anything in English apart from your textbook?",
        "Student: No, sir. I only read my textbook before exams.",
        "Teacher: That's the problem. You should read a little every day: short stories, children's newspapers or easy English books.",
        "Student: But I don't understand many words.",
        "Teacher: Keep a small notebook. Write down new words and their meanings, and try to use them in your own sentences.",
        "Student: How can I improve my speaking, sir?",
        "Teacher: Practise with your friends. Speak English for ten minutes every day, even if you make mistakes. Listening to English news also helps.",
        "Student: And what about grammar?",
        "Teacher: Learn one rule at a time and do exercises on it. Write a short paragraph every week and show it to me.",
        "Student: Thank you, sir. I'll follow your advice.",
        "Teacher: You're welcome. Remember, regular practice is the key."
      ] },
      { title: "A dialogue between two friends about the causes and remedies of traffic jams", levels: ["c910"], text: [
        "Arif: Hi, Sajid! You're late again today. What happened?",
        "Sajid: Hello, Arif. The same old problem: a terrible traffic jam. It took me an hour and a half to cover just five kilometres.",
        "Arif: That's awful. Traffic jams have become a part of life in Dhaka.",
        "Sajid: Yes, but why is it getting worse every year?",
        "Arif: There are many reasons. The population of the city is growing fast, but the roads are not increasing at the same rate.",
        "Sajid: I've also noticed that there are too many private cars on the roads.",
        "Arif: Exactly. A private car carries only one or two people, but it takes up as much space as a small bus. We don't have enough good public buses.",
        "Sajid: What about traffic rules? Many drivers don't seem to follow them.",
        "Arif: That's another big reason. Buses stop anywhere to pick up passengers, and some vehicles are parked on the main road.",
        "Sajid: And the footpaths are full of shops, so people have to walk on the road.",
        "Arif: Right. All these things slow down the traffic.",
        "Sajid: The jams waste so much time. Students miss classes, and patients can't reach hospitals in time.",
        "Arif: They also waste fuel and increase air pollution, because engines keep running while vehicles stand still.",
        "Sajid: So what can be done?",
        "Arif: First, we need more and better public transport, like the metro rail and comfortable buses. Second, traffic rules must be strictly enforced.",
        "Sajid: Footpaths should be cleared too, so people can walk safely.",
        "Arif: Yes. Offices and schools could also start at different times to reduce the rush.",
        "Sajid: And as citizens, we should obey the rules and use public transport whenever we can.",
        "Arif: I agree. If everyone plays their part, the situation can surely improve.",
        "Sajid: Thanks, Arif. Now let's hurry to class before we're even later!"
      ] }
    ],
    practice: [
      { topic: "Write a dialogue between you and a shopkeeper about buying a book.", hints: "Greeting, name of the book, price, discount, payment, thanks." },
      { topic: "Write a dialogue between two friends about the importance of tree plantation.", hints: "Benefits of trees, why trees are disappearing, what you can do together." },
      { topic: "Write a dialogue between a doctor and a patient.", hints: "Symptoms, doctor's questions, tests, medicine, advice about food and rest." }
    ]
  },
  {
    id: "en-story", lang: "en", icon: "📚", title: "Story Writing", sub: "Complete a story from a beginning or outline",
    idea: "In exams you usually get the beginning of a story or a few hints. Follow five steps: beginning (characters and place) → problem → climax → solution → moral. Give your story a suitable title at the end.",
    levels: { c5: "8–10 sentences; a simple story with a clear lesson.", c68: "150–200 words; characters' words and feelings.", c910: "200–250 words; description, dialogue and a meaningful ending." },
    parts: [
      ["Title", "Short and connected to the main idea.", "The Honest Rickshaw Puller"],
      ["Beginning", "Who, where and when.", "Karim was a poor rickshaw puller in Khulna…"],
      ["Problem", "What goes wrong or what challenge appears.", "One evening, he found a bag on the seat…"],
      ["Climax", "The most exciting moment or decision.", "Just then, he heard someone crying…"],
      ["Solution", "How the problem is solved.", "In the end, …"],
      ["Moral", "The lesson in one sentence.", "Honesty is the best policy."]
    ],
    tips: ["Use the given beginning word for word, then continue the story.", "Write in the past tense; a few lines of dialogue make it lively.", "Don't add too many characters; two or three are enough."],
    samples: [
      { title: "Rina's Lost Kitten", levels: ["c5"], text: [
        "Rina had a little white kitten named Tuli. One morning, Tuli was not in her basket. Rina looked under the bed and behind the door, but she could not find her. She started to cry. Her brother Rafi said, 'Don't cry. Let's look outside.' They searched the garden and the road. Suddenly they heard a soft 'meow' from a tall tree. Tuli was sitting on a high branch and was too scared to come down. Rafi brought a ladder and carefully brought her down. Rina hugged Tuli and thanked her brother. From that day, she always kept the door closed.",
        "Moral: Don't lose hope; calm thinking can solve a problem."
      ] },
      { title: "The Honest Rickshaw Puller", levels: ["c68"], text: [
        "Karim was a poor rickshaw puller in Khulna. He worked from morning till night, but he could hardly feed his family. His little daughter was ill, and he needed money for her medicine.",
        "One evening, after dropping a passenger at the railway station, Karim found a black bag on the seat of his rickshaw. He opened it and was shocked. It was full of money and some important papers. For a moment, he thought of his sick daughter. With this money, he could buy all her medicine and much more.",
        "But then he remembered his father's words: 'Never take what is not yours.' Karim found a visiting card in the bag. He went to the address at once. A worried man opened the door. When he saw the bag, his face lit up. 'This money is for my son's operation,' he said. 'You have saved his life.'",
        "The man wanted to give Karim a reward, but Karim refused. When the man learnt about Karim's daughter, he took her to a good doctor and paid for her treatment.",
        "Moral: Honesty is the best policy."
      ] },
      { title: "A Lesson from Failure", levels: ["c910"], text: [
        "Tanvir was the best student in his class. Teachers praised him, and his friends always came to him for help. Slowly, he began to believe that he did not need to work hard anymore. 'I can do well without studying much,' he told himself.",
        "Before the half-yearly exam, while his friends were revising, Tanvir spent his evenings playing games on his phone. His mother warned him, but he only smiled and said, 'Don't worry, Ma. I know everything.'",
        "When the results came out, Tanvir could not believe his eyes. He had failed in mathematics and had got poor marks in English. His name, which had always been at the top, was now near the bottom of the list. Some classmates whispered behind his back. That night, he locked himself in his room and cried.",
        "The next morning, his mathematics teacher, Mr Rahman, called him. 'Tanvir,' he said gently, 'failure is not the end. It is a teacher. The question is whether you are ready to learn from it.' Those words touched Tanvir's heart.",
        "From that day, he changed completely. He made a study routine, kept his phone away while studying and asked his teachers whenever he had a problem. He also helped his weaker friends, which made his own understanding stronger.",
        "In the annual exam, Tanvir stood first again. But this time he was not proud. When his teacher congratulated him, he said, 'Sir, my failure taught me more than any success ever did.'",
        "Moral: Pride comes before a fall, but those who learn from failure rise higher."
      ] }
    ],
    practice: [
      { topic: "Complete the story: 'Once there was a lazy grasshopper and a hard-working ant…'", hints: "Summer: grasshopper sings, ant stores food. Winter: grasshopper hungry. Lesson about planning." },
      { topic: "Complete the story: 'On the way to school, Mitu saw a small boy crying on the roadside…'", hints: "Why the boy was crying, how Mitu helped, what she learnt." },
      { topic: "Write a story using the outline: a greedy dog — a piece of meat — a bridge — its reflection — loses the meat.", hints: "Describe the dog, the bridge scene, the mistake, the moral about greed." }
    ]
  },
  {
    id: "en-email", lang: "en", icon: "📧", title: "Formal Email", sub: "To a teacher, office, organisation or editor",
    idea: "A formal email is a short, polite and clear message to someone in an official role. Use the same frame every time: a clear subject line, a formal greeting, the purpose in the first line, details, a polite request, and a formal sign-off with your details.",
    levels: { c5: "4–6 sentences; purpose and request.", c68: "80–120 words; purpose, details and request.", c910: "120–160 words; formal tone, specific facts and a clear request." },
    parts: [
      ["To / Subject", "The receiver's email address and a short, clear subject.", "To: librarian@example.com\nSubject: Request to borrow a reference book"],
      ["Greeting", "Dear + title + surname, or Dear Sir/Madam.", "Dear Ms Rahman,"],
      ["Purpose", "Say why you are writing in the first sentence.", "I am writing to request…"],
      ["Details", "Facts: who you are, dates, numbers, the problem.", "I am a student of Class Eight, Section B…"],
      ["Request / action", "What you want the reader to do.", "I would be grateful if you could…"],
      ["Closing", "Thank the reader.", "Thank you for your time and help."],
      ["Sign-off", "Yours sincerely / Kind regards + full name and details.", "Yours sincerely,\nNabila Hossain\nClass Eight, Roll 15"]
    ],
    tips: ["No contractions, slang or emojis in a formal email.", "Keep it short: one purpose, one email.", "Check the subject line: the reader should know the purpose before opening the email."],
    samples: [
      { title: "An email to your class teacher about your absence", levels: ["c5"], text: [
        "To: classteacher@example.com\nSubject: Absence from school on 10 December",
        "Dear Madam,",
        "I am writing to inform you that I could not attend school today, 10 December, because I had a high fever. The doctor has advised me to rest for one more day. I will come to school on 12 December. Please let me know today's homework.",
        "Thank you.",
        "Yours sincerely,\nRafid Hasan\nClass Five, Roll 8"
      ] },
      { title: "An email to the school librarian requesting a book", levels: ["c68"], text: [
        "To: librarian@example.com\nSubject: Request to borrow a reference book for a science project",
        "Dear Ms Rahman,",
        "I am writing to request permission to borrow a reference book from the school library. I am a student of Class Eight, Section B. Our science teacher has asked us to prepare a project on renewable energy, and the book 'Energy for Tomorrow' in the reference section would be very helpful for my work.",
        "I understand that reference books are usually not lent out. However, I would be grateful if you could allow me to borrow it for three days, from 15 to 17 December. I promise to take good care of it and return it on time.",
        "Thank you for your time and help.",
        "Yours sincerely,\nNabila Hossain\nClass Eight, Section B, Roll 15"
      ] },
      { title: "An email to a newspaper editor about broken streetlights", levels: ["c910"], text: [
        "To: letters@example.com\nSubject: Broken streetlights making Kazipara Road unsafe",
        "Dear Sir,",
        "I am writing to draw the attention of the authorities, through your newspaper, to the broken streetlights on Kazipara Road in Mirpur.",
        "For the past two months, almost all the streetlights on the one-kilometre stretch between the bus stop and Kazipara Bazar have not been working. After sunset, the road becomes completely dark. Students returning from coaching centres, women coming back from work and elderly people find it very difficult to walk safely. There have been at least three cases of mugging in the last few weeks, and a motorcyclist was injured after hitting an open manhole that he could not see.",
        "The residents have already informed the local ward office, but no action has been taken yet.",
        "I would be grateful if you could publish this email so that the city authorities repair the streetlights and cover the open manholes as soon as possible.",
        "Yours faithfully,\nTahmid Rahman\nKazipara, Mirpur, Dhaka"
      ] }
    ],
    practice: [
      { topic: "Write an email to your Headmaster requesting permission to start an English language club.", hints: "Who you are, why the club is needed, activities, meeting time, request." },
      { topic: "Write an email to a bookshop asking about the price and delivery of some books.", hints: "Book names, number of copies, delivery address, payment method, request for a reply." },
      { topic: "Write an email to the editor of a newspaper about the problem of waterlogging in your area.", hints: "Location, how long the problem has lasted, effects on people, request to the authority." }
    ]
  }
  );
})();

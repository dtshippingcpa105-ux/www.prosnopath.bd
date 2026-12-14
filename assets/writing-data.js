// লেখার স্মার্ট ফরম্যাট — প্রশ্নপাঠের নিজস্ব লেখা। সব নমুনা মৌলিক; গাইড বই থেকে নেওয়া নয়।
// levels: c5 = ৫ম, c68 = ৬ষ্ঠ–৮ম, c910 = ৯ম–১০ম
window.WRITING_LEVELS = [["c5", "৫ম শ্রেণি"], ["c68", "৬ষ্ঠ–৮ম শ্রেণি"], ["c910", "৯ম–১০ম শ্রেণি"]];
window.WRITING = [
  {
    id: "bn-letter", lang: "bn", icon: "✉️", title: "ব্যক্তিগত পত্র", sub: "মা-বাবা, বন্ধু বা আত্মীয়কে চিঠি",
    idea: "যেকোনো ব্যক্তিগত চিঠির কাঠামো একই। শুধু ‘মূল কথা’ অংশটা বিষয় অনুযায়ী বদলায়। তাই কাঠামো মনে রাখলে উপদেশ, শুভেচ্ছা, বর্ণনা, অভিজ্ঞতা—সব চিঠিই লিখতে পারবে।",
    levels: { c5: "৮–১০ লাইন; মূল কথা একটি অনুচ্ছেদে।", c68: "১২–১৮ লাইন; মূল কথা দুটি অনুচ্ছেদে।", c910: "২০–২৫ লাইন; মূল কথা দুই-তিন অনুচ্ছেদে, যুক্তি ও উদাহরণসহ।" },
    parts: [
      ["স্থান ও তারিখ", "ওপরে ডান দিকে।", "নীলফামারী\n৪ ডিসেম্বর ২০২৬"],
      ["সম্বোধন", "সম্পর্ক অনুযায়ী: শ্রদ্ধেয়/প্রিয়।", "প্রিয় রাফি,"],
      ["সালাম ও কুশল", "শুরুতে সালাম, তারপর কুশল জানতে চাওয়া ও নিজের খবর।", "আসসালামু আলাইকুম। আশা করি ভালো আছ। আমিও আল্লাহর রহমতে ভালো আছি।"],
      ["মূল কথা", "চিঠি যে কারণে লিখছ। এক বিষয়ে এক অনুচ্ছেদ।", "তোমার চিঠিতে জানতে চেয়েছ…"],
      ["সমাপ্তি", "শুভকামনা, বড়দের সালাম, ছোটদের স্নেহ, উত্তর চাওয়া।", "চাচা-চাচিকে সালাম দিয়ো। উত্তরের অপেক্ষায় থাকলাম।"],
      ["ইতি ও নাম", "নিচে ডান দিকে।", "ইতি\nতোমার বন্ধু\nসাদিয়া"],
      ["খামের ঠিকানা", "পরীক্ষায় চাইলে আলাদা বাক্সে প্রেরক ও প্রাপকের ঠিকানা।", "প্রাপক: …  প্রেরক: …"]
    ],
    tips: ["সম্বোধন বদলাও: বাবা-মাকে ‘শ্রদ্ধেয়’, বন্ধুকে ‘প্রিয়’, ছোটকে ‘স্নেহের’।", "মূল কথায় একই কথা ঘুরিয়ে বারবার লিখো না।", "পরীক্ষায় নিজের আসল নাম-ঠিকানা না দিয়ে প্রশ্নে দেওয়া নাম (যেমন ক, খ) ব্যবহার করো।"],
    samples: [
      { title: "ছোট ভাইকে নিয়মিত পড়াশোনার উপদেশ দিয়ে পত্র", levels: ["c5"], text: [
        "রংপুর\n৪ ডিসেম্বর ২০২৬",
        "স্নেহের তানিম,",
        "আমার দোয়া ও ভালোবাসা নিয়ো। আশা করি ভালো আছ। আমিও ভালো আছি।",
        "আম্মার চিঠিতে জানলাম, তুমি আজকাল বেশি সময় মোবাইলে খেলা দেখে কাটাও, পড়ায় মন দিচ্ছ না। খেলা দেখা খারাপ নয়, কিন্তু প্রতিদিনের পড়া প্রতিদিন শেষ না করলে পরীক্ষার আগে বোঝা অনেক ভারী হয়ে যায়। তুমি একটা রুটিন বানাও—স্কুল থেকে ফিরে বিশ্রাম, বিকেলে খেলা, সন্ধ্যায় দুই ঘণ্টা পড়া। যেটা বুঝবে না, সেটা পরদিনই শিক্ষককে জিজ্ঞেস করবে।",
        "আব্বা-আম্মাকে আমার সালাম দিয়ো। নিজের যত্ন নিয়ো।",
        "ইতি\nতোমার বড় ভাই\nফাহিম"
      ] },
      { title: "বন্ধুকে বিজয় দিবস উদ্‌যাপনের অভিজ্ঞতা জানিয়ে পত্র", levels: ["c910"], text: [
        "নীলফামারী\n১৮ ডিসেম্বর ২০২৬",
        "প্রিয় নাদিয়া,",
        "শুভেচ্ছা নিয়ো। তোমার চিঠি পেয়ে খুব খুশি হয়েছি। এবার আমাদের বিদ্যালয়ে বিজয় দিবস কীভাবে উদ্‌যাপন হলো, সেটাই তোমাকে জানাচ্ছি।",
        "ভোরবেলা আমরা সবাই শহীদ মিনারে ফুল দিতে গেলাম। তারপর মাঠে জাতীয় পতাকা উত্তোলন আর কুচকাওয়াজ। আমাদের শ্রেণি দেশাত্মবোধক গান পরিবেশন করেছে, আমি প্রথম সারিতে ছিলাম। দুপুরে একজন বীর মুক্তিযোদ্ধা আমাদের সাথে কথা বললেন। যুদ্ধের দিনের কথা শুনে অনেকের চোখে পানি এসে গিয়েছিল।",
        "বিকেলে বিদ্যালয়ের মাঠে রচনা, চিত্রাঙ্কন আর কুইজ প্রতিযোগিতার পুরস্কার বিতরণ হলো। আমার আঁকা ‘মুক্তিযুদ্ধের গ্রাম’ ছবিটি দ্বিতীয় পুরস্কার পেয়েছে। সন্ধ্যায় পুরো বিদ্যালয় আলোকসজ্জায় সাজানো হয়েছিল, দূর থেকে দেখতে খুব সুন্দর লাগছিল।",
        "সেদিন মনে হলো, স্বাধীনতা শুধু একটা দিনের অনুষ্ঠান নয়; প্রতিদিন সৎ থেকে আর দেশের জন্য কিছু করে সেই সম্মান রাখতে হয়। তোমাদের ওখানে দিনটা কেমন কাটল, লিখে জানিয়ো।",
        "খালাম্মাকে আমার সালাম দিয়ো।",
        "ইতি\nতোমার বন্ধু\nমিম"
      ] }
    ],
    practice: [
      { topic: "বাবার কাছে শিক্ষাসফরে যাওয়ার অনুমতি ও টাকা চেয়ে পত্র", hints: "সম্বোধন: শ্রদ্ধেয় আব্বা। কোথায়, কবে, কত টাকা, কেন যেতে চাও, কারা সঙ্গে যাবে।" },
      { topic: "বন্ধুকে তোমার জন্মদিনে নিমন্ত্রণ জানিয়ে পত্র", hints: "তারিখ, সময়, স্থান; কারা আসবে; আসতেই হবে—এই অনুরোধ।" },
      { topic: "প্রবাসী মামাকে দেশের বাড়ির খবর জানিয়ে পত্র", hints: "পরিবারের সবার খবর, গ্রামের পরিবর্তন, তাঁর জন্য দোয়া।" }
    ]
  },
  {
    id: "bn-application", lang: "bn", icon: "📝", title: "আবেদনপত্র", sub: "প্রধান শিক্ষক বা কর্তৃপক্ষের কাছে দরখাস্ত",
    idea: "ছুটি, বেতন মওকুফ, প্রত্যয়নপত্র, খেলার সামগ্রী—সব আবেদনের কাঠামো এক। শুধু ‘বিষয়’ আর মূল অনুচ্ছেদের কারণ বদলায়। একটা ফরম্যাট শিখলে দশ রকম আবেদন লিখতে পারবে।",
    levels: { c5: "৮–১০ লাইন; কারণ দুই-তিন বাক্যে।", c68: "১০–১৪ লাইন; কারণ স্পষ্ট করে, দরকার হলে প্রমাণের উল্লেখ।", c910: "১৪–১৮ লাইন; বিনয়ী কিন্তু যুক্তিপূর্ণ ভাষা, শেষে নির্দিষ্ট অনুরোধ।" },
    parts: [
      ["তারিখ", "ওপরে বাঁ দিকে।", "তারিখ: ৪ ডিসেম্বর ২০২৬"],
      ["প্রাপক", "বরাবর, পদবি, প্রতিষ্ঠানের নাম ও ঠিকানা।", "বরাবর\nপ্রধান শিক্ষক\nআদর্শ উচ্চ বিদ্যালয়, নীলফামারী"],
      ["বিষয়", "এক লাইনে আবেদনের কারণ।", "বিষয়: তিন দিনের ছুটির জন্য আবেদন।"],
      ["সম্ভাষণ", "জনাব/জনাবা।", "জনাব,"],
      ["মূল অনুচ্ছেদ", "নিজের পরিচয় (শ্রেণি, রোল) → কারণ → কী চাও।", "বিনীত নিবেদন এই যে, আমি আপনার বিদ্যালয়ের…"],
      ["প্রার্থনা", "নির্দিষ্ট অনুরোধ দিয়ে শেষ।", "অতএব, মহোদয়ের নিকট প্রার্থনা, আমাকে … মঞ্জুর করে বাধিত করবেন।"],
      ["বিনীত ও পরিচয়", "নিচে নাম, শ্রেণি, শাখা, রোল।", "বিনীত\nআপনার একান্ত অনুগত ছাত্রী\nনাম: …  শ্রেণি: …  রোল: …"]
    ],
    tips: ["‘বিষয়’ লাইনটা পড়েই যেন বোঝা যায় কী চাও।", "আবেগ নয়, তথ্য দাও: কোন তারিখ থেকে কোন তারিখ, কত টাকা, কেন।", "পরীক্ষায় নাম-রোলের জায়গায় প্রশ্নে দেওয়া তথ্য বা ‘ক’ লেখো।"],
    samples: [
      { title: "অসুস্থতার জন্য ছুটির আবেদন", levels: ["c5"], text: [
        "তারিখ: ৪ ডিসেম্বর ২০২৬",
        "বরাবর\nপ্রধান শিক্ষক\nশাপলা সরকারি প্রাথমিক বিদ্যালয়\nনীলফামারী",
        "বিষয়: অসুস্থতার কারণে তিন দিনের ছুটির আবেদন।",
        "জনাব,",
        "বিনীত নিবেদন এই যে, আমি আপনার বিদ্যালয়ের ৫ম শ্রেণির একজন নিয়মিত ছাত্র। গত রাত থেকে আমি জ্বরে ভুগছি। চিকিৎসক আমাকে তিন দিন বিশ্রামে থাকতে বলেছেন। তাই ৫ থেকে ৭ ডিসেম্বর পর্যন্ত আমি বিদ্যালয়ে উপস্থিত হতে পারব না।",
        "অতএব, মহোদয়ের নিকট প্রার্থনা, আমাকে উক্ত তিন দিনের ছুটি মঞ্জুর করে বাধিত করবেন।",
        "বিনীত\nআপনার একান্ত অনুগত ছাত্র\nনাম: আরিফ হোসেন\nশ্রেণি: ৫ম, রোল: ১২"
      ] },
      { title: "বিদ্যালয়ে বিজ্ঞান ক্লাব গঠনের অনুমতি চেয়ে আবেদন", levels: ["c68"], text: [
        "তারিখ: ৪ ডিসেম্বর ২০২৬",
        "বরাবর\nপ্রধান শিক্ষক\nআদর্শ উচ্চ বিদ্যালয়\nনীলফামারী",
        "বিষয়: বিদ্যালয়ে একটি বিজ্ঞান ক্লাব গঠনের অনুমতি প্রসঙ্গে।",
        "জনাব,",
        "বিনীত নিবেদন এই যে, আমরা আপনার বিদ্যালয়ের ৮ম শ্রেণির শিক্ষার্থী। বিজ্ঞান বইয়ের অনেক পরীক্ষা আমরা হাতে-কলমে করে দেখতে চাই, কিন্তু ক্লাসের সময়ে তা সম্ভব হয় না। একটি বিজ্ঞান ক্লাব থাকলে আমরা প্রতি বৃহস্পতিবার ছুটির পর বিজ্ঞান শিক্ষকের তত্ত্বাবধানে ছোট ছোট পরীক্ষা, বিজ্ঞান মেলার প্রস্তুতি ও কুইজের আয়োজন করতে পারব। ইতোমধ্যে চল্লিশজন শিক্ষার্থী সদস্য হতে আগ্রহ জানিয়েছে।",
        "অতএব, মহোদয়ের নিকট প্রার্থনা, বিদ্যালয়ে একটি বিজ্ঞান ক্লাব গঠনের অনুমতি দিয়ে এবং বিজ্ঞানাগারটি সপ্তাহে একদিন ব্যবহারের সুযোগ দিয়ে আমাদের বাধিত করবেন।",
        "বিনীত\n৮ম শ্রেণির শিক্ষার্থীদের পক্ষে\nনাম: নুসরাত জাহান\nশ্রেণি: ৮ম, শাখা: ক, রোল: ৩"
      ] }
    ],
    practice: [
      { topic: "বেতন মওকুফের জন্য আবেদন", hints: "পরিবারের আর্থিক অবস্থা সংক্ষেপে, নিজের ফল ভালো—এই তথ্য, পূর্ণ বা অর্ধেক মওকুফের অনুরোধ।" },
      { topic: "প্রত্যয়নপত্র (সার্টিফিকেট) চেয়ে আবেদন", hints: "কেন দরকার (ভর্তি/বৃত্তি), কোন সাল থেকে কোন সাল পর্যন্ত পড়েছ।" },
      { topic: "বিদ্যালয়ে খেলার সামগ্রী কেনার জন্য আবেদন", hints: "কোন কোন সামগ্রী, কেন দরকার, ছাত্রদের পক্ষে স্বাক্ষর।" }
    ]
  },
  {
    id: "bn-essay", lang: "bn", icon: "📚", title: "রচনা / প্রবন্ধ", sub: "যেকোনো বিষয়ে রচনা লেখার ছাঁচ",
    idea: "রচনা মুখস্থ করার দরকার নেই। প্রায় সব রচনা পাঁচ-সাতটি প্রশ্নের উত্তর: বিষয়টি কী, কেন গুরুত্বপূর্ণ, কোথায়/কীভাবে, উপকার, সমস্যা, সমাধান, তোমার মত। এই প্রশ্নগুলোকেই অনুচ্ছেদের শিরোনাম বানাও।",
    levels: { c5: "৫–৬টি ছোট অনুচ্ছেদ, প্রায় ১৫০–২০০ শব্দ।", c68: "৭–৯টি শিরোনামসহ অনুচ্ছেদ, প্রায় ৩০০–৪০০ শব্দ।", c910: "৯–১২টি শিরোনামসহ অনুচ্ছেদ, প্রায় ৫০০–৭০০ শব্দ; তথ্য, উদাহরণ, প্রাসঙ্গিক উদ্ধৃতি।" },
    parts: [
      ["ভূমিকা", "বিষয়টির পরিচয় আর গুরুত্ব ২–৩ বাক্যে। চাইলে একটা প্রাসঙ্গিক পঙ্‌ক্তি দিয়ে শুরু।", "মানুষের সবচেয়ে বড় সম্পদ তার স্বাস্থ্য…"],
      ["সংজ্ঞা / পরিচয়", "বিষয়টি আসলে কী।", "শ্রমের মর্যাদা বলতে বোঝায়…"],
      ["প্রকারভেদ / বর্ণনা", "ধরন, কোথায় দেখা যায়, কীভাবে হয়।", "বাংলাদেশে প্রধানত তিন ধরনের…"],
      ["উপকারিতা / গুরুত্ব", "ব্যক্তি, পরিবার, সমাজ ও দেশের জন্য।", "এর ফলে…"],
      ["সমস্যা / অপকারিতা", "বাধা বা ক্ষতিকর দিক।", "তবে এর কিছু খারাপ দিকও আছে…"],
      ["করণীয় / সমাধান", "সরকার, সমাজ ও শিক্ষার্থী—কে কী করতে পারে।", "এ সমস্যা দূর করতে…"],
      ["উপসংহার", "মূল কথা আর তোমার নিজের অঙ্গীকার বা মত।", "পরিশেষে বলা যায়…"]
    ],
    tips: ["প্রতিটি অনুচ্ছেদের ওপরে শিরোনাম দাও—পরীক্ষককে খুঁজতে হয় না।", "একটা তথ্য বা উদাহরণ (নিজের এলাকার) দিলে লেখা বিশ্বাসযোগ্য হয়।", "শেষ অনুচ্ছেদে নতুন তথ্য দিয়ো না, মূল কথাটা গুছিয়ে বলো।"],
    samples: [
      { title: "আমার প্রিয় শিক্ষক", levels: ["c5"], text: [
        "ভূমিকা: মা-বাবার পরে যিনি আমাদের সবচেয়ে বেশি পথ দেখান, তিনি শিক্ষক। আমার বিদ্যালয়ের অনেক শিক্ষকের মধ্যে গণিতের শিক্ষক রহিমা আপা আমার সবচেয়ে প্রিয়।",
        "পরিচয়: তিনি পনেরো বছর ধরে আমাদের বিদ্যালয়ে পড়াচ্ছেন। সবসময় পরিপাটি পোশাকে, সময়মতো ক্লাসে আসেন।",
        "পড়ানোর ধরন: কঠিন অঙ্ক তিনি গল্পের মতো করে বোঝান—বাজারের হিসাব, খেলার মাঠের মাপ দিয়ে। কেউ না বুঝলে বিরক্ত না হয়ে আবার বুঝিয়ে দেন।",
        "আচরণ: তিনি কখনো কাউকে অপমান করেন না। দুর্বল শিক্ষার্থীদের ছুটির পর আলাদা করে সময় দেন।",
        "কেন প্রিয়: আগে আমি অঙ্ক ভয় পেতাম। তাঁর উৎসাহে এখন অঙ্কই আমার প্রিয় বিষয়।",
        "উপসংহার: রহিমা আপার মতো মানুষ হতে পারলে নিজেকে সার্থক মনে করব। আমি তাঁর দীর্ঘ ও সুস্থ জীবন কামনা করি।"
      ] },
      { title: "মোবাইল ফোন: আশীর্বাদ না অভিশাপ", levels: ["c910"], text: [
        "ভূমিকা: একসময় যা ছিল শুধু কথা বলার যন্ত্র, আজ তা হাতের মুঠোয় পুরো একটা জগৎ। মোবাইল ফোন আমাদের জীবনকে সহজ করেছে, আবার নতুন কিছু সমস্যাও এনেছে।",
        "যোগাযোগে বিপ্লব: দূরে থাকা আত্মীয়, প্রবাসী বাবা-মা—সবার সাথে মুহূর্তে কথা বলা ও ভিডিওতে দেখা সম্ভব হয়েছে।",
        "শিক্ষায় ব্যবহার: অনলাইন ক্লাস, অভিধান, শিক্ষামূলক ভিডিও আর অনুশীলনের সাইট এখন শিক্ষার্থীর হাতের কাছে। গ্রামের শিক্ষার্থীও শহরের মতো সুযোগ পাচ্ছে।",
        "তথ্য ও জ্ঞানের ভান্ডার: আগে কোনো তথ্য জানতে গ্রন্থাগারে যেতে হতো বা অনেক দিন অপেক্ষা করতে হতো। এখন মোবাইলে কয়েক সেকেন্ডেই দেশ-বিদেশের খবর, আবহাওয়া, পরীক্ষার ফল কিংবা সরকারি সেবার তথ্য পাওয়া যায়। ভূমির খাজনা দেওয়া, জন্মনিবন্ধনের আবেদন বা ভর্তির ফরম পূরণের মতো অনেক কাজ এখন ঘরে বসেই করা যায়।",
        "দৈনন্দিন সুবিধা: মোবাইল ব্যাংকিংয়ে টাকা পাঠানো, বিল দেওয়া, ট্রেনের টিকিট কাটা, আবহাওয়ার খবর জানা—সবই এখন সহজ।",
        "অর্থনীতিতে ভূমিকা: গ্রামের কৃষক মোবাইলে বাজারদর জেনে ন্যায্য দামে ফসল বিক্রি করছেন, ছোট ব্যবসায়ীরা অনলাইনে পণ্য বেচছেন, আর তরুণেরা ঘরে বসেই ফ্রিল্যান্সিং করে আয় করছেন। মোবাইল আর্থিক সেবা লাখো মানুষকে ব্যাংকিং সুবিধার আওতায় এনেছে।",
        "স্বাস্থ্য ও জরুরি সেবা: মোবাইলে চিকিৎসকের পরামর্শ নেওয়া, জরুরি নম্বরে ফোন করে অ্যাম্বুলেন্স বা পুলিশ ডাকা, দুর্যোগের আগাম সতর্কবার্তা পাওয়া—এসব সুবিধা মানুষের জীবন বাঁচাচ্ছে। ঘূর্ণিঝড়ের সময় উপকূলের মানুষ মোবাইলের বার্তা পেয়েই আশ্রয়কেন্দ্রে যেতে পারছে।",
        "বিনোদন ও সৃজনশীলতা: গান শোনা, ছবি তোলা, ভিডিও বানানো কিংবা ছবি আঁকার নানা অ্যাপ মানুষের সৃজনশীলতা প্রকাশের সুযোগ বাড়িয়েছে। অনেক তরুণ মোবাইলে তোলা ছবি বা তৈরি ভিডিও দিয়ে দেশের প্রকৃতি ও সংস্কৃতি বিশ্বের সামনে তুলে ধরছে।",
        "ক্ষতিকর দিক: অতিরিক্ত ব্যবহারে চোখ ও ঘুমের ক্ষতি হয়, পড়ায় মনোযোগ কমে। গেম ও সামাজিক মাধ্যমে আসক্তি, ভুয়া খবর আর অনলাইন প্রতারণাও বড় সমস্যা।",
        "সামাজিক প্রভাব: পরিবারের সবাই এক ঘরে বসেও যার যার ফোনে ডুবে থাকলে পারস্পরিক কথাবার্তা কমে যায়, সম্পর্ক দুর্বল হয়। সড়কে চলার সময় বা গাড়ি চালাতে চালাতে ফোন ব্যবহারে দুর্ঘটনাও ঘটছে। আবার পরীক্ষায় অসদুপায় আর ব্যক্তিগত তথ্য চুরির মতো অপরাধেও মোবাইল ব্যবহার হচ্ছে।",
        "শিক্ষার্থীর জন্য ঝুঁকি: কিশোর বয়সে মন সহজে আকৃষ্ট হয়। ঘণ্টার পর ঘণ্টা ভিডিও দেখা বা গেম খেলায় পড়ার সময় নষ্ট হয়, রাত জেগে ফোন ব্যবহারে সকালে ক্লাসে মন বসে না। অনেক শিক্ষার্থী অচেনা মানুষের সঙ্গে অনলাইনে সম্পর্কে জড়িয়ে বিপদে পড়ে।",
        "সঠিক ব্যবহারের উপায়: পড়ার সময় ফোন দূরে রাখা, দিনে নির্দিষ্ট সময় ঠিক করা, যাচাই না করে কোনো খবর শেয়ার না করা, আর অপরিচিত লিংকে ক্লিক না করা।",
        "পরিবার ও বিদ্যালয়ের দায়িত্ব: মা-বাবা সন্তানের সঙ্গে বন্ধুর মতো কথা বলে ফোন ব্যবহারের নিয়ম ঠিক করে দিতে পারেন এবং নিজেরাও পরিমিত ব্যবহারের উদাহরণ তৈরি করতে পারেন। বিদ্যালয়ে ডিজিটাল নিরাপত্তা ও সাইবার আচরণ নিয়ে নিয়মিত আলোচনা হলে শিক্ষার্থীরা সচেতন হবে।",
        "নিয়ন্ত্রণ ও আইন: মোবাইলের অপব্যবহার রোধে দেশে সাইবার অপরাধ দমনের আইন আছে। ভুয়া খবর ছড়ানো, অন্যকে হয়রানি করা বা প্রতারণা শাস্তিযোগ্য অপরাধ। কোনো অনলাইন হয়রানির শিকার হলে চুপ না থেকে মা-বাবা, শিক্ষক বা আইনশৃঙ্খলা বাহিনীর সাহায্য নেওয়া উচিত।",
        "উপসংহার: মোবাইল ফোন একটি যন্ত্র মাত্র; একে আশীর্বাদ না অভিশাপ বানাব, তা নির্ভর করে আমাদের ব্যবহারের ওপর। পরিমিত ও সচেতন ব্যবহারেই এর আসল সুফল।"
      ] }
    ],
    practice: [
      { topic: "বৃক্ষরোপণ", hints: "ভূমিকা → গাছের প্রয়োজনীয়তা → বন উজাড়ের ক্ষতি → কীভাবে ও কখন লাগাবে → সরকারি উদ্যোগ → শিক্ষার্থীর ভূমিকা → উপসংহার।" },
      { topic: "আমাদের গ্রাম", hints: "অবস্থান → প্রকৃতি → মানুষ ও পেশা → প্রতিষ্ঠান → উৎসব → সমস্যা → আমার স্বপ্ন।" },
      { topic: "সময়ের মূল্য", hints: "ভূমিকা → সময় কেন অমূল্য → সফল মানুষের উদাহরণ → সময় নষ্টের কারণ → সময় কাজে লাগানোর উপায় → উপসংহার।" }
    ]
  },
  {
    id: "bn-bhab", lang: "bn", icon: "💡", title: "ভাব-সম্প্রসারণ", sub: "ছোট একটি বাক্যের গভীর ভাব বিস্তার",
    idea: "ভাব-সম্প্রসারণ মানে একটি প্রবাদ বা পঙ্‌ক্তির লুকানো অর্থ খুলে বলা। সবসময় তিন ধাপ: মূলভাব → ব্যাখ্যা ও উদাহরণ → শিক্ষা। এই তিন ধাপ মানলে অচেনা পঙ্‌ক্তিও সামলানো যায়।",
    levels: { c5: "৬–৮ বাক্য; মূলভাব আর একটি উদাহরণ।", c68: "১০–১২ বাক্য; ব্যাখ্যা, উদাহরণ, শিক্ষা।", c910: "১৫–২০ বাক্য; বাহ্যিক ও অন্তর্নিহিত অর্থ, বাস্তব উদাহরণ, প্রাসঙ্গিক তুলনা।" },
    parts: [
      ["মূলভাব", "প্রথম ২–৩ বাক্যে পঙ্‌ক্তিটির আসল কথাটা সহজ ভাষায়।", "এখানে বলা হয়েছে, …"],
      ["ব্যাখ্যা", "শব্দের বাইরের অর্থ আর ভেতরের অর্থ। কেন কথাটা সত্য।", "বাহ্যিকভাবে … বোঝালেও আসলে…"],
      ["উদাহরণ", "জীবন, ইতিহাস বা প্রকৃতি থেকে এক-দুটি দৃষ্টান্ত।", "যেমন, …"],
      ["বিপরীত দিক (ঐচ্ছিক)", "উল্টোটা করলে কী হয়।", "অন্যদিকে, যে …"],
      ["শিক্ষা / উপসংহার", "শেষ বাক্যে মূলভাবটি নতুন ভাষায়।", "সুতরাং, …"]
    ],
    tips: ["পঙ্‌ক্তিটি আবার হুবহু লিখে শুরু কোরো না; নিজের ভাষায় মূলভাব বলো।", "‘আমি’ দিয়ে লিখো না; সাধারণ মানুষের কথা বলো।", "উদাহরণ নিজের পরিচিত জগৎ থেকে দিলে লেখা প্রাণবন্ত হয়।"],
    samples: [
      { title: "দশে মিলি করি কাজ, হারি জিতি নাহি লাজ।", levels: ["c5"], text: [
        "মূলভাব: সবাই মিলে কোনো কাজ করলে সফল না হলেও লজ্জার কিছু থাকে না, কারণ একতাই আসল শক্তি।",
        "একজন মানুষের শক্তি সীমিত। কিন্তু অনেকে একসাথে হলে কঠিন কাজও সহজ হয়ে যায়। গ্রামে বন্যার বাঁধ ভাঙলে কেউ একা তা মেরামত করতে পারে না; সবাই মাটি-বস্তা নিয়ে এগিয়ে এলে অল্প সময়েই বাঁধ রক্ষা পায়।",
        "আবার সম্মিলিত চেষ্টায় সবসময় জয় আসবে, এমন নয়। কিন্তু সবাই মিলে চেষ্টা করলে হারের দায় কারও একার ঘাড়ে পড়ে না; সবাই অভিজ্ঞতা ভাগ করে নেয়, পরেরবার আরও ভালো করার সাহস পায়।",
        "সুতরাং, ব্যক্তিগত অহংকার ভুলে একসাথে কাজ করাই সাফল্যের পথ, আর সেই চেষ্টায় হার-জিত দুটোই সম্মানের।"
      ] },
      { title: "পরিশ্রম সৌভাগ্যের প্রসূতি।", levels: ["c910"], text: [
        "মূলভাব: সৌভাগ্য আকাশ থেকে পড়ে না; পরিশ্রমই সৌভাগ্যের জন্ম দেয়।",
        "অনেকে মনে করে, ভাগ্য ভালো হলেই জীবনে সাফল্য আসে। কিন্তু প্রসূতি যেমন সন্তানের জন্ম দেয়, তেমনি পরিশ্রম জন্ম দেয় সাফল্যের। যে কৃষক রোদ-বৃষ্টি উপেক্ষা করে জমিতে খাটেন, তাঁর গোলাই সোনার ধানে ভরে ওঠে। যে শিক্ষার্থী সারা বছর নিয়মিত পড়ে, পরীক্ষার ফল দেখে মানুষ তাকে ‘ভাগ্যবান’ বলে; অথচ সেই ভাগ্যের পেছনে আছে অসংখ্য রাতের পরিশ্রম।",
        "বিশ্বের সফল মানুষদের জীবনী পড়লেও দেখা যায়, তাঁরা ব্যর্থতার পর ব্যর্থতা সয়ে বারবার চেষ্টা করেছেন। অন্যদিকে, যে অলস মানুষ শুধু ভাগ্যের আশায় বসে থাকে, সুযোগ এলেও সে তা কাজে লাগাতে পারে না। সে নিজের ব্যর্থতার জন্য ভাগ্যকে দোষ দেয়, কিন্তু নিজের আলস্যের দিকে তাকায় না। একটি জাতির ক্ষেত্রেও একই কথা সত্য; যে জাতি পরিশ্রমী, সে অল্প সম্পদ নিয়েও উন্নতির শিখরে পৌঁছায়। প্রাকৃতিক সম্পদে দরিদ্র অনেক দেশ শুধু মানুষের নিরলস শ্রমে আজ বিশ্বের ধনী দেশের তালিকায় স্থান করে নিয়েছে। আবার পরিশ্রম মানে শুধু কায়িক খাটুনি নয়; মনোযোগ, ধৈর্য আর সঠিক পরিকল্পনাও পরিশ্রমের অংশ। লক্ষ্য ঠিক করে ধাপে ধাপে কাজ করলে পরিশ্রম সবচেয়ে বেশি ফল দেয়। ব্যর্থতা এলে হাল ছেড়ে না দিয়ে ভুল থেকে শেখাও পরিশ্রমী মানুষের গুণ।",
        "সুতরাং, জীবনে উন্নতি চাইলে ভাগ্যের দোহাই না দিয়ে নিষ্ঠার সাথে পরিশ্রম করতে হবে; তাহলেই সৌভাগ্য নিজে এসে ধরা দেবে।"
      ] }
    ],
    practice: [
      { topic: "সময়ের এক ফোঁড়, অসময়ের দশ ফোঁড়।", hints: "সময়মতো ছোট কাজ না করলে পরে অনেক বড় খেসারত—পড়া, স্বাস্থ্য, ঘর মেরামতের উদাহরণ।" },
      { topic: "লোভে পাপ, পাপে মৃত্যু।", hints: "লোভ কীভাবে অন্যায়ের দিকে টানে, তার পরিণাম; সংযমের শিক্ষা।" },
      { topic: "জ্ঞানই শক্তি।", hints: "জ্ঞান দিয়ে মানুষ প্রকৃতিকে জয় করেছে; জ্ঞানী জাতির উন্নতি; অজ্ঞতার ক্ষতি।" }
    ]
  },
  {
    id: "bn-para", lang: "bn", icon: "🧩", title: "অনুচ্ছেদ", sub: "এক অনুচ্ছেদে একটি বিষয়",
    idea: "অনুচ্ছেদ একটানা লেখা, কোনো শিরোনাম বা ভাগ নেই। প্রথম বাক্যে বিষয়, মাঝে বিস্তার, শেষ বাক্যে মত—এই তিন ভাগ মাথায় রেখে লিখলেই হলো।",
    levels: { c5: "৬–৮ বাক্য।", c68: "১০–১২ বাক্য।", c910: "১৪–১৮ বাক্য, তথ্য ও উদাহরণসহ।" },
    parts: [
      ["প্রথম বাক্য", "বিষয়টি কী—সরাসরি বলো।", "শীতকাল বাংলাদেশের ছয় ঋতুর একটি।"],
      ["বিস্তার", "বর্ণনা, বৈশিষ্ট্য, উপকার-অপকার, নিজের অভিজ্ঞতা।", "পৌষ ও মাঘ মাস নিয়ে শীতকাল…"],
      ["শেষ বাক্য", "তোমার মত বা অনুভূতি।", "তাই শীতকাল আমার প্রিয় ঋতু।"]
    ],
    tips: ["অনুচ্ছেদের মাঝে লাইন ভেঙো না।", "একই বিষয় থেকে সরে যেয়ো না।", "বাক্যগুলোর মধ্যে ‘তবে’, ‘এছাড়া’, ‘ফলে’ দিয়ে যোগসূত্র রাখো।"],
    samples: [
      { title: "শীতের সকাল", levels: ["c68"], text: [
        "শীতের সকাল বাংলার প্রকৃতির এক অপরূপ রূপ। ভোরে চারদিক ঘন কুয়াশায় ঢাকা থাকে, কয়েক হাত দূরের জিনিসও দেখা যায় না। ঘাসের ডগায় শিশিরবিন্দু মুক্তার মতো ঝিকমিক করে। বেলা বাড়লে সূর্যের মিষ্টি রোদ কুয়াশা সরিয়ে দেয়, আর মানুষ উঠানে বসে রোদ পোহায়। গ্রামে এ সময় খেজুরের রস, ভাপা আর চিতই পিঠার ধুম পড়ে যায়। তবে গরিব মানুষের জন্য শীতের সকাল কষ্টেরও; গরম কাপড়ের অভাবে তারা খুব কষ্ট পায়। তাই শীতের সৌন্দর্য উপভোগের পাশাপাশি অসহায় মানুষের পাশে দাঁড়ানোও আমাদের দায়িত্ব।"
      ] }
    ],
    practice: [
      { topic: "আমাদের বিদ্যালয়ের গ্রন্থাগার", hints: "অবস্থান, কত বই, কখন খোলা, কী পড়ো, উপকার, তোমার অনুভূতি।" },
      { topic: "বর্ষাকাল", hints: "কোন মাস, প্রকৃতি, কৃষি, অসুবিধা (কাদা, বন্যা), তোমার অনুভূতি।" }
    ]
  },
  {
    id: "en-letter", lang: "en", icon: "📮", title: "Informal Letter / Email", sub: "To a friend, parent or relative",
    idea: "Every informal letter has the same frame. Only the body changes: advice, invitation, thanks, description, or news. Learn the frame once and you can write any of them.",
    levels: { c5: "6–8 sentences; one body paragraph.", c68: "100–150 words; two body paragraphs.", c910: "150–200 words; clear paragraphs with details and examples." },
    parts: [
      ["Address & date", "Top right (letter). For an email: Subject line.", "Rangpur\n4 December 2026"],
      ["Greeting", "Dear + name, followed by a comma.", "Dear Rafi,"],
      ["Opening", "Thank them / ask about health / say why you are writing.", "Thank you for your letter. I hope you are well."],
      ["Body", "The main message. One idea per paragraph.", "You asked me about our school picnic…"],
      ["Closing line", "Regards to family, ask for a reply.", "Please give my regards to your parents. Write back soon."],
      ["Sign-off", "Your friend / With love + your name.", "Your friend,\nSadia"]
    ],
    tips: ["Use contractions (I'm, don't) — informal letters can be friendly.", "Answer every point the question asks for; examiners count them.", "Keep tenses consistent: past for events, present for feelings now."],
    samples: [
      { title: "A letter to a friend about your village", levels: ["c5"], text: [
        "Nilphamari\n4 December 2026",
        "Dear Nadia,",
        "Thank you for your letter. I am fine and I hope you are well too. You wanted to know about my village, so here it is.",
        "My village is called Shantipur. It is on the bank of a small river. There are green paddy fields, ponds and big mango trees everywhere. In the morning I hear birds singing. Most people here are farmers. We have a primary school, a high school and a small market.",
        "I love my village because it is quiet and the air is fresh. Please come and visit us during your winter holidays.",
        "Give my salam to your parents.",
        "Your friend,\nMim"
      ] },
      { title: "An email to your cousin about preparing for exams", levels: ["c910"], text: [
        "Subject: Some tips for your final exam",
        "Dear Tanvir,",
        "I hope you're doing well. Aunt told me that you're worried about your final exam next month, so I'm writing to share a few things that helped me last year.",
        "First, make a simple routine and stick to it. I studied the hardest subject in the morning, when my mind was fresh, and revised easy topics in the evening. Second, don't just read — practise. Write answers, solve old questions and check them yourself. Third, take short breaks. A ten-minute walk every hour kept me from feeling tired.",
        "Most importantly, sleep well the night before each exam. A tired mind forgets even easy answers. On the exam day, reach the centre early, read every question carefully and answer the ones you know best first. Don't panic if one question is hard; just move on and come back to it later. I'm sure you'll do great.",
        "Best wishes,\nRaisa"
      ] }
    ],
    practice: [
      { topic: "Write a letter to your friend inviting him/her to your sister's wedding.", hints: "Date, place, what will happen, who will come, why you want him/her there." },
      { topic: "Write an email to your father telling him about your new school.", hints: "Building, teachers, friends, subjects you like, how you feel." },
      { topic: "Write a letter to your friend about how you spent your summer vacation.", hints: "Where you went, with whom, what you did, what you enjoyed most." }
    ]
  },
  {
    id: "en-application", lang: "en", icon: "🗂️", title: "Application", sub: "To the Headmaster or an authority",
    idea: "Leave, free studentship, testimonial, a club, a sports item — every application follows one frame. Change the subject line and the reason paragraph; the rest stays the same.",
    levels: { c5: "6–8 lines; reason in two or three sentences.", c68: "80–120 words; clear reason and request.", c910: "120–150 words; polite, formal and specific." },
    parts: [
      ["Date", "Top left.", "Date: 4 December 2026"],
      ["Receiver", "To + designation + institution + address.", "To\nThe Headmaster\nAdarsha High School, Nilphamari"],
      ["Subject", "One line.", "Subject: Prayer for three days' leave."],
      ["Salutation", "Sir / Madam,", "Sir,"],
      ["Body", "Who you are → the reason → what you want.", "With due respect, I beg to state that I am a student of…"],
      ["Request", "End with a clear prayer.", "I, therefore, pray and hope that you would be kind enough to…"],
      ["Sign-off", "Yours obediently + name, class, roll.", "Yours obediently,\nArif Hossain\nClass: Seven, Roll: 12"]
    ],
    tips: ["Formal language only: no contractions.", "Give exact dates, amounts or items.", "In exams, use the name given in the question or write ‘Sabbir/Sabrina’ as instructed."],
    samples: [
      { title: "Application for leave of absence", levels: ["c68"], text: [
        "Date: 4 December 2026",
        "To\nThe Headmaster\nShapla High School\nRangpur",
        "Subject: Prayer for three days' leave.",
        "Sir,",
        "With due respect, I beg to state that I am a student of Class Six of your school. I could not attend school from 1 to 3 December because I was suffering from fever. The doctor advised me to take complete rest.",
        "I, therefore, pray and hope that you would be kind enough to grant me leave for those three days.",
        "Yours obediently,\nArif Hossain\nClass: Six, Roll: 12"
      ] },
      { title: "Application for setting up a school library corner", levels: ["c68"], text: [
        "Date: 4 December 2026",
        "To\nThe Headmaster\nAdarsha High School\nNilphamari",
        "Subject: Prayer for a reading corner in our classroom.",
        "Sir,",
        "With due respect, we, the students of Class Eight, beg to state that many of us want to read storybooks, newspapers and general knowledge books, but our school library is open only for one hour a day. A small reading corner in our classroom with two shelves and some donated books would let us read during free periods and break time. We will collect books from our families and keep a register so that no book is lost.",
        "We, therefore, pray and hope that you would kindly allow us to set up a reading corner and help us with two bookshelves.",
        "Yours obediently,\nOn behalf of the students of Class Eight\nNusrat Jahan\nRoll: 3"
      ] }
    ],
    practice: [
      { topic: "Write an application to your Headmaster for a full free studentship.", hints: "Your family's financial condition, your good results, your request." },
      { topic: "Write an application to your Headmaster for permission to arrange a study tour.", hints: "Place, date, number of students, teacher in charge, cost." },
      { topic: "Write an application for a testimonial.", hints: "Why you need it (admission/scholarship), years you studied, your result." }
    ]
  },
  {
    id: "en-paragraph", lang: "en", icon: "📄", title: "Paragraph", sub: "One topic, one block of writing",
    idea: "A paragraph has three parts: a topic sentence, supporting sentences, and a concluding sentence. Many exam paragraphs come with question hints — turn each answer into a sentence and you have your paragraph.",
    levels: { c5: "6–8 sentences.", c68: "120–150 words.", c910: "150–200 words with examples." },
    parts: [
      ["Topic sentence", "Say what the paragraph is about.", "A tea stall is a common sight in Bangladesh."],
      ["Supporting sentences", "Description, reasons, examples, your experience.", "It is usually a small shop with a bench in front…"],
      ["Concluding sentence", "Your opinion or a summary.", "In short, a tea stall is more than a place to drink tea."]
    ],
    tips: ["Don't break the paragraph into lines.", "Answer every hint question in order.", "Use linking words: also, besides, however, so, finally."],
    samples: [
      { title: "My Daily Routine", levels: ["c5"], text: [
        "I follow a daily routine to use my time well. I get up at six o'clock in the morning and say my prayers. Then I wash and take a short walk. I have breakfast at seven and study for an hour. At half past eight I go to school, where I stay till two. After lunch I take some rest. In the afternoon I play football with my friends. In the evening I do my homework and revise my lessons. After dinner I watch the news on TV for a while and go to bed at ten. Following this routine keeps me healthy and helps me do well in my studies."
      ] },
      { title: "Load Shedding", levels: ["c910"], text: [
        "Load shedding means a planned power cut when the supply of electricity is lower than the demand. It is a common problem in Bangladesh, especially in summer. When the power goes off, fans and lights stop, and students cannot study properly in the evening. Factories lose production, hospitals face risks, and businesses suffer losses. Water pumps also stop working, so people in cities face a shortage of water. The main causes are old power plants, a shortage of fuel and a rapid rise in demand. The government is trying to solve the problem by building new power plants and using solar energy. Many villages now use solar home systems, which give light even when the national grid fails. Using energy-saving LED bulbs and efficient fans can also lower the demand for electricity. We can also help by switching off lights and fans when we do not need them. If everyone saves electricity, load shedding can be reduced a lot."
      ] }
    ],
    practice: [
      { topic: "A Rainy Day", hints: "When it rains, what the sky looks like, what people do, what you did, how you felt." },
      { topic: "Your School Library", hints: "Where it is, books, rules, how you use it, why it is useful." },
      { topic: "A Village Market", hints: "Location, days, what is sold, people, noise, your experience." }
    ]
  },
  {
    id: "en-essay", lang: "en", icon: "🖋️", title: "Composition / Essay", sub: "A longer piece with an introduction, body and conclusion",
    idea: "An essay is a group of paragraphs. Plan with simple questions: What is it? Why is it important? What are the benefits and problems? What can we do? Each answer becomes one paragraph with a short heading.",
    levels: { c5: "5–6 short paragraphs, about 120–150 words.", c68: "6–8 paragraphs, about 250–300 words.", c910: "8–10 paragraphs, about 350–450 words." },
    parts: [
      ["Introduction", "Introduce the topic in 2–3 sentences.", "Trees are our best friends…"],
      ["Body 1: description", "What it is, types, where.", "There are many kinds of trees in Bangladesh…"],
      ["Body 2: importance / benefits", "Why it matters.", "Trees give us oxygen, food and shade…"],
      ["Body 3: problems", "Difficulties or harms.", "However, people are cutting down trees…"],
      ["Body 4: solutions / our role", "What we can do.", "Each student can plant at least one tree…"],
      ["Conclusion", "Sum up and give your view.", "In conclusion, saving trees means saving ourselves."]
    ],
    tips: ["Give each paragraph a short heading in exams.", "Use your own examples from Bangladesh.", "Avoid memorised long quotations; clear simple sentences score better."],
    samples: [
      { title: "The Importance of Reading Books", levels: ["c910"], text: [
        "Introduction: Reading books is one of the best habits a person can have. A good book opens a window to a world we have never seen.",
        "Reading for knowledge: Books give us information about science, history, people and places. A student who reads regularly understands lessons more easily and writes better answers.",
        "Reading for pleasure: Stories, poems and adventure books entertain us. After a busy day, a good storybook relaxes the mind better than hours on a mobile phone.",
        "Building character: When we read about honest, brave and kind people, we learn to respect these qualities and try to follow them.",
        "Improving language: Readers learn new words and correct sentence patterns naturally. This helps them speak and write confidently in both Bangla and English.",
        "How to build the habit: We can start with short books on topics we like, visit the school library every week and read for at least twenty minutes before bed.",
        "Books and the internet: Some people think that the internet has made books unnecessary. It is true that we can find information online very quickly, but a lot of it is short, incomplete or even false. A good book is carefully written and checked, and it helps us think deeply about a subject rather than just skim through it.",
        "Reading and imagination: When we read a story, we create the scenes, the faces and the voices in our own minds. This builds imagination and creativity, which are important for writers, scientists and inventors alike.",
        "Reading in Bangladesh: Every February, the Ekushey Boi Mela in Dhaka attracts thousands of readers, and many towns now hold their own book fairs. Many schools have libraries and reading programmes too. If students make full use of these opportunities, they can enjoy hundreds of books before they finish school. Parents can help by giving books as gifts instead of toys or sweets. Even reading one book a month adds up to more than fifty books by the time a student finishes school.",
        "Conclusion: Books are friends that never leave us. If we make reading a daily habit, it will make us wiser, kinder and more successful."
      ] }
    ],
    practice: [
      { topic: "Your Aim in Life", hints: "Intro → what you want to be → why → how you will prepare → how it will help others → conclusion." },
      { topic: "Digital Bangladesh / Technology in Daily Life", hints: "Intro → uses in education, health, banking, communication → problems → safe use → conclusion." },
      { topic: "Environment Pollution", hints: "Intro → types → causes → effects → solutions → our role → conclusion." }
    ]
  }
];

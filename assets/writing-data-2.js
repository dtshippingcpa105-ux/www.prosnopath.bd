// লেখার স্মার্ট ফরম্যাট: বিদ্যমান ৯টি ফরম্যাটে আরও ৩৮টি নমুনা (প্রশ্নপাঠের নিজস্ব মৌলিক লেখা)।
// প্রতিটি ফরম্যাটে মোট ৬টি নমুনা: ৫ম, ৬ষ্ঠ–৮ম ও ৯ম–১০ম শ্রেণির জন্য দুটি করে।
(function () {
  const W = window.WRITING;
  if (!W) return;
  const add = (id, list) => { const f = W.find((x) => x.id === id); if (f) f.samples.push(...list); };

  add("bn-letter", [
    { title: "জন্মদিনের উপহার পেয়ে খালাকে ধন্যবাদ জানিয়ে পত্র", levels: ["c5"], text: [
      "দিনাজপুর\n১০ ডিসেম্বর ২০২৬",
      "শ্রদ্ধেয় খালা,",
      "আমার সালাম নিয়ো। আশা করি তুমি ভালো আছ। আমরাও সবাই ভালো আছি।",
      "আমার জন্মদিনে তুমি যে রঙিন ছবির বইটি পাঠিয়েছ, তা পেয়ে আমি খুব খুশি হয়েছি। বইয়ের গল্পগুলো খুব মজার, আর ছবিগুলো দেখতে অনেক সুন্দর। প্রতিদিন রাতে ঘুমানোর আগে আমি একটি করে গল্প পড়ি। আমার বন্ধুরাও বইটি দেখে খুব পছন্দ করেছে।",
      "খালুকে আমার সালাম দিয়ো। ছুটিতে আমাদের বাড়িতে বেড়াতে এসো।",
      "ইতি\nতোমার স্নেহের\nনাফিসা"
    ] },
    { title: "বৃত্তি পাওয়ার সুখবর জানিয়ে বাবাকে পত্র", levels: ["c68"], text: [
      "কুমিল্লা\n৮ ডিসেম্বর ২০২৬",
      "শ্রদ্ধেয় আব্বা,",
      "আমার সালাম নেবেন। আশা করি আল্লাহর রহমতে ভালো আছেন। আমিও ভালো আছি।",
      "আজ আপনাকে একটি সুখবর দিতে চিঠি লিখছি। গতকাল বৃত্তি পরীক্ষার ফল প্রকাশিত হয়েছে। আলহামদুলিল্লাহ, আমি ট্যালেন্টপুলে বৃত্তি পেয়েছি। প্রধান শিক্ষক আমাকে অফিসে ডেকে নিয়ে অভিনন্দন জানিয়েছেন, আর শ্রেণিশিক্ষক সবার সামনে আমার প্রশংসা করেছেন।",
      "এই সাফল্যের পেছনে আপনার আর আম্মার দোয়া ও উৎসাহই সবচেয়ে বড়। আপনি যে প্রতিদিন রাতে আমার পড়া দেখে দিতেন, সেটাই আমাকে নিয়মিত হতে শিখিয়েছে। আমি কথা দিচ্ছি, এই বৃত্তির টাকা দিয়ে প্রয়োজনীয় বই কিনব আর সামনের পরীক্ষাগুলোতে আরও ভালো করার চেষ্টা করব।",
      "আম্মাকে আমার সালাম দেবেন। ছোট বোনকে আমার আদর দেবেন। আমার জন্য দোয়া করবেন।",
      "ইতি\nআপনার স্নেহের ছেলে\nআবির"
    ] },
    { title: "বন্ধুকে বার্ষিক ক্রীড়া প্রতিযোগিতার বর্ণনা দিয়ে পত্র", levels: ["c68"], text: [
      "পাবনা\n২০ জানুয়ারি ২০২৬",
      "প্রিয় ঋতু,",
      "শুভেচ্ছা নিয়ো। অনেক দিন তোমার খোঁজ নেওয়া হয়নি, আশা করি ভালো আছ। তুমি জানতে চেয়েছিলে আমাদের বিদ্যালয়ের বার্ষিক ক্রীড়া প্রতিযোগিতা কেমন হলো, তাই আজ লিখতে বসলাম।",
      "প্রতিযোগিতা হয়েছিল গত বৃহস্পতিবার, বিদ্যালয়ের বড় মাঠে। সকাল নয়টায় জাতীয় পতাকা ও ক্রীড়া পতাকা উত্তোলন আর কুচকাওয়াজের মধ্য দিয়ে অনুষ্ঠান শুরু হয়। তারপর একে একে দৌড়, দীর্ঘ লাফ, উচ্চ লাফ, যেমন খুশি তেমন সাজো আর অঙ্ক দৌড় হলো। আমি একশো মিটার দৌড়ে দ্বিতীয় হয়েছি আর অঙ্ক দৌড়ে প্রথম।",
      "সবচেয়ে মজা হয়েছিল যেমন খুশি তেমন সাজো প্রতিযোগিতায়। কেউ সেজেছিল ডাকপিয়ন, কেউ কৃষক, কেউ আবার বাউল। বিকেলে উপজেলা শিক্ষা কর্মকর্তা পুরস্কার বিতরণ করলেন। দিনটা আমার অনেক দিন মনে থাকবে।",
      "খালা-খালুকে আমার সালাম দিয়ো। তোমাদের বিদ্যালয়ের খবর লিখে জানিয়ো।",
      "ইতি\nতোমার বন্ধু\nতিথি"
    ] },
    { title: "ছোট ভাইকে ধূমপান ও মাদকের কুফল সম্পর্কে সতর্ক করে পত্র", levels: ["c910"], text: [
      "ঢাকা\n৫ ডিসেম্বর ২০২৬",
      "স্নেহের রাহাত,",
      "আমার দোয়া ও ভালোবাসা নিয়ো। আশা করি পড়াশোনা ভালোই চলছে। আমি হোস্টেলে ভালো আছি, তবে একটা খবর শুনে মনটা খারাপ হয়ে গেছে।",
      "আম্মা জানিয়েছেন, তোমার কয়েকজন নতুন বন্ধু নাকি ধূমপান করে, আর তুমি প্রায়ই তাদের সঙ্গে সন্ধ্যা পর্যন্ত বাইরে থাকো। তোমাকে বিশ্বাস করি বলেই আগে থেকে কয়েকটি কথা বলে রাখছি। ধূমপান দিয়েই অনেকের সর্বনাশের শুরু হয়। প্রথমে কৌতূহল বা বন্ধুদের চাপে একটি সিগারেট, তারপর অভ্যাস, আর একসময় সেই অভ্যাস টেনে নিয়ে যায় আরও ভয়ংকর মাদকের দিকে।",
      "ধূমপান ফুসফুস, হৃৎপিণ্ড আর দাঁতের মারাত্মক ক্ষতি করে। মাদক তার চেয়েও ভয়াবহ: এটি স্মৃতিশক্তি নষ্ট করে, পড়ায় মন বসতে দেয় না, মেজাজ খিটখিটে করে তোলে। নেশার টাকা জোগাতে গিয়ে অনেক মেধাবী ছেলে মিথ্যা বলা আর চুরির পথে নেমেছে, পরিবারের সম্মান নষ্ট করেছে। আমাদের পাড়ার যে বড় ভাইকে একসময় সবাই ভালো ছাত্র হিসেবে চিনত, তাঁর জীবন কীভাবে এলোমেলো হয়ে গেল, তা তো তুমি নিজের চোখেই দেখেছ।",
      "তাই বন্ধু বাছাইয়ে সাবধান হবে। কেউ জোর করলে দৃঢ়ভাবে ‘না’ বলতে শেখো; সত্যিকারের বন্ধু কখনো ক্ষতিকর কিছুর জন্য চাপ দেয় না। অবসরে খেলাধুলা করো, বই পড়ো, বিদ্যালয়ের বিতর্ক বা বিজ্ঞান ক্লাবে যোগ দাও। কোনো সমস্যা হলে আমাকে বা আব্বা-আম্মাকে খোলাখুলি বলবে।",
      "তুমি আমাদের পরিবারের গর্ব। আশা করি আমার কথাগুলো মনে রাখবে। আব্বা-আম্মাকে আমার সালাম দিয়ো।",
      "ইতি\nতোমার বড় আপু\nসুমাইয়া"
    ] }
  ]);

  add("bn-application", [
    { title: "বোনের বিয়ে উপলক্ষে দুই দিনের ছুটির আবেদন", levels: ["c5"], text: [
      "তারিখ: ১০ ডিসেম্বর ২০২৬",
      "বরাবর\nপ্রধান শিক্ষক\nকৃষ্ণচূড়া সরকারি প্রাথমিক বিদ্যালয়\nবগুড়া",
      "বিষয়: দুই দিনের ছুটির জন্য আবেদন।",
      "জনাব,",
      "বিনীত নিবেদন এই যে, আমি আপনার বিদ্যালয়ের ৫ম শ্রেণির একজন ছাত্রী। আগামী ১৩ ডিসেম্বর আমার বড় বোনের বিয়ে। এ উপলক্ষে ১৩ ও ১৪ ডিসেম্বর আমি বিদ্যালয়ে উপস্থিত থাকতে পারব না।",
      "অতএব, মহোদয়ের নিকট প্রার্থনা, আমাকে উক্ত দুই দিনের ছুটি মঞ্জুর করে বাধিত করবেন।",
      "বিনীত\nআপনার একান্ত অনুগত ছাত্রী\nনাম: সাবরিনা আক্তার\nশ্রেণি: ৫ম, রোল: ৭"
    ] },
    { title: "বিদ্যালয়ে বিশুদ্ধ খাবার পানির ব্যবস্থার জন্য আবেদন", levels: ["c68"], text: [
      "তারিখ: ১১ ডিসেম্বর ২০২৬",
      "বরাবর\nপ্রধান শিক্ষক\nনদীপাড় উচ্চ বিদ্যালয়\nসিরাজগঞ্জ",
      "বিষয়: বিদ্যালয়ে বিশুদ্ধ খাবার পানির ব্যবস্থার জন্য আবেদন।",
      "জনাব,",
      "বিনীত নিবেদন এই যে, আমরা আপনার বিদ্যালয়ের ৭ম শ্রেণির শিক্ষার্থী। বিদ্যালয়ের একমাত্র নলকূপটি প্রায় এক মাস ধরে নষ্ট হয়ে আছে। ফলে প্রায় পাঁচশো শিক্ষার্থীকে বাইরের দোকান থেকে পানি কিনে খেতে হচ্ছে, যা সবার পক্ষে সম্ভব নয়। অনেকে পুকুরের পানি খেয়ে পেটের পীড়ায় ভুগছে, আবার অনেকে তৃষ্ণা নিয়েই ক্লাস করছে। গরমের দিনে এ সমস্যা আরও বাড়বে।",
      "আমরা মনে করি, নলকূপটি মেরামত করা এবং প্রতিটি তলায় একটি করে পানির ফিল্টার রাখা হলে সমস্যাটির স্থায়ী সমাধান হবে।",
      "অতএব, মহোদয়ের নিকট প্রার্থনা, দ্রুত নলকূপটি মেরামত করে এবং পানির ফিল্টারের ব্যবস্থা করে আমাদের বাধিত করবেন।",
      "বিনীত\n৭ম শ্রেণির শিক্ষার্থীদের পক্ষে\nনাম: তানভীর আহমেদ\nশ্রেণি: ৭ম, শাখা: ক, রোল: ১"
    ] },
    { title: "বিদ্যালয়ে কম্পিউটার ল্যাব চালুর জন্য আবেদন", levels: ["c910"], text: [
      "তারিখ: ৯ ডিসেম্বর ২০২৬",
      "বরাবর\nপ্রধান শিক্ষক\nআলোকিত উচ্চ বিদ্যালয়\nযশোর",
      "বিষয়: বিদ্যালয়ের কম্পিউটার ল্যাব নিয়মিত চালুর জন্য আবেদন।",
      "জনাব,",
      "বিনীত নিবেদন এই যে, আমরা আপনার বিদ্যালয়ের ৯ম শ্রেণির শিক্ষার্থী। আমাদের পাঠ্যক্রমে তথ্য ও যোগাযোগ প্রযুক্তি একটি গুরুত্বপূর্ণ বিষয়, যার অনেক অংশ হাতে-কলমে শেখার কথা। বিদ্যালয়ে দশটি কম্পিউটার থাকলেও কক্ষটি বেশির ভাগ সময় তালাবদ্ধ থাকে। ফলে আমরা শুধু বই পড়ে টাইপিং, ওয়ার্ড প্রসেসর বা ইন্টারনেট ব্যবহারের নিয়ম শিখছি, বাস্তবে চর্চার সুযোগ পাচ্ছি না।",
      "আমাদের প্রস্তাব, সপ্তাহে অন্তত দুই দিন আইসিটি ক্লাসটি কম্পিউটার ল্যাবে নেওয়া হোক এবং প্রতিটি কম্পিউটারে তিনজন করে শিক্ষার্থী কাজ করুক। শিক্ষার্থীরা পালা করে কক্ষটি পরিষ্কার রাখবে এবং ব্যবহারের নিয়ম মেনে চলবে।",
      "অতএব, মহোদয়ের নিকট প্রার্থনা, কম্পিউটার ল্যাবটি নিয়মিত ব্যবহারের সুযোগ দিয়ে আমাদের বাধিত করবেন।",
      "বিনীত\n৯ম শ্রেণির শিক্ষার্থীদের পক্ষে\nনাম: মাহির হাসান\nশ্রেণি: ৯ম, শাখা: খ, রোল: ৪"
    ] },
    { title: "এলাকার ভাঙা রাস্তা সংস্কারের জন্য উপজেলা নির্বাহী কর্মকর্তার কাছে আবেদন", levels: ["c910"], text: [
      "তারিখ: ১২ ডিসেম্বর ২০২৬",
      "বরাবর\nউপজেলা নির্বাহী কর্মকর্তা\nগোবিন্দগঞ্জ, গাইবান্ধা",
      "বিষয়: শিমুলতলা গ্রামের প্রধান সড়ক সংস্কারের জন্য আবেদন।",
      "জনাব,",
      "বিনীত নিবেদন এই যে, আমরা গোবিন্দগঞ্জ উপজেলার শিমুলতলা গ্রামের বাসিন্দা। গ্রামের প্রধান সড়কটি বাজার থেকে উচ্চ বিদ্যালয় পর্যন্ত প্রায় দুই কিলোমিটার দীর্ঘ। গত বর্ষায় রাস্তার বিভিন্ন জায়গায় বড় বড় গর্ত তৈরি হয়েছে এবং দুটি স্থানে মাটি ধসে পড়েছে। এখন রিকশা ও ভ্যান চলতে পারে না, প্রায়ই দুর্ঘটনা ঘটছে।",
      "সবচেয়ে বেশি কষ্টে আছে শিক্ষার্থী, রোগী ও কৃষকেরা। অসুস্থ মানুষকে হাসপাতালে নিতে অনেক সময় লাগছে, আর কৃষকেরা তাঁদের ফসল ন্যায্য দামে বাজারে নিতে পারছেন না। সামনের এসএসসি পরীক্ষার আগে রাস্তাটি ঠিক না হলে পরীক্ষার্থীদের সময়মতো কেন্দ্রে পৌঁছানোও কঠিন হবে।",
      "অতএব, মহোদয়ের নিকট বিনীত প্রার্থনা, জনস্বার্থে সড়কটি দ্রুত সংস্কারের প্রয়োজনীয় ব্যবস্থা গ্রহণ করে এলাকাবাসীকে বাধিত করবেন।",
      "বিনীত\nশিমুলতলা গ্রামবাসীর পক্ষে\nমো. করিম উদ্দিন\nশিমুলতলা, গোবিন্দগঞ্জ, গাইবান্ধা"
    ] }
  ]);

  add("bn-essay", [
    { title: "আমাদের বিদ্যালয়", levels: ["c5"], text: [
      "ভূমিকা: বিদ্যালয় আমাদের দ্বিতীয় ঘর। এখানে আমরা পড়াশোনার পাশাপাশি ভালো মানুষ হওয়ার শিক্ষা পাই। আমার বিদ্যালয়ের নাম পলাশবাড়ী সরকারি প্রাথমিক বিদ্যালয়।",
      "অবস্থান: বিদ্যালয়টি আমাদের গ্রামের মাঝখানে, একটি বড় পুকুরের পাশে। বাড়ি থেকে হেঁটে যেতে দশ মিনিট লাগে।",
      "ভবন ও মাঠ: বিদ্যালয়ে একটি দোতলা ভবন আছে, যাতে আটটি শ্রেণিকক্ষ, একটি অফিসকক্ষ আর একটি ছোট গ্রন্থাগার আছে। সামনে বড় খেলার মাঠ আর ফুলের বাগান।",
      "শিক্ষক ও শিক্ষার্থী: এখানে ছয়জন শিক্ষক আর প্রায় তিনশো শিক্ষার্থী আছে। শিক্ষকেরা খুব যত্ন করে পড়ান।",
      "নানা আয়োজন: প্রতিদিন সকালে সমাবেশ হয়। বছরে একবার ক্রীড়া প্রতিযোগিতা আর জাতীয় দিবসগুলোতে সাংস্কৃতিক অনুষ্ঠান হয়।",
      "উপসংহার: আমার বিদ্যালয় আমার খুব প্রিয়। আমি চাই, এই বিদ্যালয়ের নাম সবসময় উজ্জ্বল থাকুক।"
    ] },
    { title: "মহান স্বাধীনতা দিবস", levels: ["c68"], text: [
      "ভূমিকা: ২৬ মার্চ বাংলাদেশের মহান স্বাধীনতা দিবস। এই দিনটি আমাদের জাতীয় জীবনের সবচেয়ে গৌরবময় দিনগুলোর একটি। প্রতিবছর দিনটি এলে আমরা গভীর শ্রদ্ধায় স্মরণ করি দেশের জন্য প্রাণ দেওয়া বীর শহীদদের।",
      "পটভূমি: ১৯৪৭ সালে পাকিস্তান সৃষ্টির পর থেকেই পূর্ব বাংলার মানুষ নানাভাবে বৈষম্যের শিকার হয়। ১৯৫২ সালের ভাষা আন্দোলন, ১৯৬৬ সালের ছয় দফা, ১৯৬৯ সালের গণ-অভ্যুত্থান আর ১৯৭০ সালের নির্বাচনের মধ্য দিয়ে বাঙালির স্বাধিকারের দাবি জোরালো হয়ে ওঠে।",
      "পঁচিশে মার্চের কালরাত: ১৯৭১ সালের ২৫ মার্চ রাতে পাকিস্তানি সেনাবাহিনী নিরস্ত্র বাঙালির ওপর ঝাঁপিয়ে পড়ে। ঢাকাসহ বিভিন্ন স্থানে চালানো হয় নির্মম গণহত্যা।",
      "স্বাধীনতার ঘোষণা: এরপর ২৬ মার্চ বাংলাদেশের স্বাধীনতা ঘোষিত হয়। শুরু হয় মুক্তিযুদ্ধ। ছাত্র, কৃষক, শ্রমিকসহ সব শ্রেণির মানুষ দেশকে মুক্ত করতে অস্ত্র হাতে তুলে নেয়।",
      "বিজয়: দীর্ঘ নয় মাসের রক্তক্ষয়ী যুদ্ধের পর ১৯৭১ সালের ১৬ ডিসেম্বর আমরা চূড়ান্ত বিজয় অর্জন করি। পৃথিবীর মানচিত্রে জন্ম নেয় স্বাধীন সার্বভৌম বাংলাদেশ।",
      "মুক্তিযুদ্ধে সাধারণ মানুষের ভূমিকা: এই যুদ্ধ শুধু সৈনিকদের যুদ্ধ ছিল না। গ্রামের সাধারণ মানুষ মুক্তিযোদ্ধাদের খাবার ও আশ্রয় দিয়েছে, নারীরা আহতদের সেবা করেছে, শিল্পীরা গান আর কবিতায় সাহস জুগিয়েছেন। প্রায় এক কোটি মানুষ শরণার্থী হয়ে প্রতিবেশী দেশে আশ্রয় নিয়েছিল। এত ত্যাগের বিনিময়েই আমরা পেয়েছি স্বাধীনতা।",
      "দিবসটির তাৎপর্য: স্বাধীনতা দিবস আমাদের মনে করিয়ে দেয়, একটি জাতি ঐক্যবদ্ধ হলে কোনো অন্যায় শক্তিই তাকে দমিয়ে রাখতে পারে না। এদিন আমরা নতুন প্রজন্মকে মুক্তিযুদ্ধের সঠিক ইতিহাস জানাই, যাতে তারা দেশকে ভালোবাসতে শেখে এবং শহীদদের আত্মত্যাগের মর্যাদা দেয়।",
      "দিবসটি পালন: এদিন সূর্যোদয়ের সঙ্গে সঙ্গে সাভারের জাতীয় স্মৃতিসৌধে পুষ্পস্তবক অর্পণ করা হয়। সরকারি ভবনে জাতীয় পতাকা ওড়ানো হয়। বিদ্যালয়ে কুচকাওয়াজ, আলোচনা সভা, রচনা ও চিত্রাঙ্কন প্রতিযোগিতা হয়।",
      "আমাদের দায়িত্ব: স্বাধীনতা অর্জনের চেয়ে তা রক্ষা করা কঠিন। সৎ থেকে, মন দিয়ে পড়াশোনা করে এবং দেশের সম্পদ রক্ষা করে আমরা শহীদদের স্বপ্নের দেশ গড়তে পারি।",
      "উপসংহার: স্বাধীনতা দিবস শুধু উৎসবের দিন নয়, এটি শপথ নেওয়ার দিন। আসুন, আমরা সবাই মিলে দেশকে একটি সুখী, সমৃদ্ধ ও ন্যায়ভিত্তিক রাষ্ট্র হিসেবে গড়ে তুলি।"
    ] },
    { title: "শ্রমের মর্যাদা", levels: ["c68"], text: [
      "ভূমিকা: পৃথিবীর সব উন্নতির পেছনে আছে মানুষের শ্রম। যে কাজই হোক, সৎভাবে করা প্রতিটি কাজ সম্মানের। এই বোধকেই বলা হয় শ্রমের মর্যাদা।",
      "শ্রম কী: কোনো লক্ষ্য পূরণের জন্য শরীর বা মন খাটিয়ে যে কাজ করা হয়, তা-ই শ্রম। শ্রম দুই রকম: কায়িক শ্রম ও মানসিক শ্রম। কৃষক, শ্রমিক ও রিকশাচালক কায়িক শ্রম দেন; শিক্ষক, চিকিৎসক ও বিজ্ঞানী প্রধানত মানসিক শ্রম দেন।",
      "শ্রমের গুরুত্ব: কৃষকের শ্রমে আমাদের মুখে অন্ন ওঠে, শ্রমিকের শ্রমে তৈরি হয় কাপড়, ঘরবাড়ি আর রাস্তা। শ্রম ছাড়া কোনো ব্যক্তি, পরিবার বা দেশ উন্নতি করতে পারে না।",
      "উন্নত দেশের উদাহরণ: জাপান, চীন ও কোরিয়ার মতো দেশের মানুষ কোনো কাজকে ছোট মনে করে না। সেখানে শিক্ষার্থীরা নিজেরাই শ্রেণিকক্ষ পরিষ্কার করে। এই মনোভাবই তাদের উন্নতির বড় কারণ।",
      "মহৎ মানুষের দৃষ্টান্ত: পৃথিবীর বহু মহৎ মানুষ নিজের কাজ নিজে করতেন। বিদ্যাসাগর নিজের হাতে মালপত্র বহন করতে লজ্জা পেতেন না, আবার অনেক বিজ্ঞানী দিনের পর দিন পরীক্ষাগারে নিজের হাতে কাজ করে নতুন আবিষ্কার করেছেন। সব ধর্মেও সৎ পরিশ্রমে উপার্জনকে উৎসাহ দেওয়া হয়েছে। তাঁদের জীবন আমাদের শেখায়, শ্রম মানুষকে ছোট করে না, বরং মর্যাদাবান করে।",
      "শ্রম ও আত্মনির্ভরতা: যে মানুষ নিজের শ্রমে উপার্জন করে, তাকে অন্যের দয়ার ওপর নির্ভর করতে হয় না। আত্মনির্ভর মানুষ আত্মবিশ্বাসী হয়, মাথা উঁচু করে বাঁচতে পারে। ব্যক্তির আত্মনির্ভরতা থেকেই গড়ে ওঠে একটি আত্মনির্ভর জাতি।",
      "আমাদের দেশের চিত্র: আমাদের সমাজে অনেকে এখনো হাতের কাজকে ছোট চোখে দেখে। ফলে অনেক শিক্ষিত তরুণ বেকার বসে থাকে, অথচ নিজের হাতে কাজ করে স্বাবলম্বী হতে চায় না।",
      "শ্রমবিমুখতার ক্ষতি: যে শ্রমকে অসম্মান করে, সে পরনির্ভরশীল হয়ে পড়ে। অলসতা থেকে হতাশা, দারিদ্র্য আর নানা অপরাধের জন্ম হয়।",
      "করণীয়: পরিবার থেকেই শিশুদের নিজের কাজ নিজে করার অভ্যাস গড়ে তুলতে হবে। বিদ্যালয়ে কারিগরি শিক্ষা আর হাতে-কলমে কাজের সুযোগ বাড়াতে হবে। সব পেশার মানুষকে সমান সম্মান দেখাতে হবে।",
      "উপসংহার: কাজ কখনো ছোট নয়, ছোট হলো মানুষের মন। সৎ শ্রমকে সম্মান করতে শিখলেই আমরা একটি আত্মনির্ভরশীল জাতি হিসেবে গড়ে উঠতে পারব।"
    ] },
    { title: "স্বদেশপ্রেম", levels: ["c910"], text: [
      "ভূমিকা: যে মাটিতে আমাদের জন্ম, যে আলো-বাতাসে আমরা বেড়ে উঠি, সেই দেশের প্রতি মানুষের ভালোবাসা স্বাভাবিক। মায়ের প্রতি সন্তানের টান যেমন শেখাতে হয় না, তেমনি জন্মভূমির প্রতি ভালোবাসাও মানুষের হৃদয়ের গভীরে থাকে। এই ভালোবাসাই স্বদেশপ্রেম।",
      "স্বদেশপ্রেম কী: নিজের দেশ, দেশের মানুষ, ভাষা, সংস্কৃতি ও প্রকৃতিকে আন্তরিকভাবে ভালোবাসা এবং দেশের কল্যাণে নিজের স্বার্থ ত্যাগ করার মানসিকতাকেই স্বদেশপ্রেম বলে। এটি শুধু মুখের কথা নয়, কাজের মধ্য দিয়ে প্রকাশ পাওয়া এক মহৎ গুণ।",
      "স্বদেশপ্রেমের উৎস: পরিবার, বিদ্যালয়, সাহিত্য আর ইতিহাস থেকে মানুষ দেশকে ভালোবাসতে শেখে। দেশের নদী, মাঠ, উৎসব, মানুষের হাসি-কান্না—সবকিছুর সঙ্গে জড়িয়ে থাকে এই অনুভূতি। প্রবাসে গেলে মানুষ সবচেয়ে বেশি টের পায় দেশের প্রতি তার টান কতখানি।",
      "ইতিহাসে স্বদেশপ্রেম: ১৯৫২ সালে মাতৃভাষার মর্যাদা রক্ষায় ছাত্র-জনতা বুকের রক্ত দিয়েছে। ১৯৭১ সালে লাখো মানুষ নিজের জীবনের চেয়ে দেশের স্বাধীনতাকে বড় করে দেখেছে। ব্রিটিশ আমলে তিতুমীর, প্রীতিলতা ওয়াদ্দেদার, মাস্টারদা সূর্য সেনের মতো বিপ্লবীরাও দেশের জন্য জীবন উৎসর্গ করেছেন। তাঁদের আত্মত্যাগই প্রমাণ করে, স্বদেশপ্রেম মানুষকে কতটা সাহসী করে তোলে।",
      "শান্তির সময়ে স্বদেশপ্রেম: যুদ্ধের সময় অস্ত্র হাতে লড়াই করা স্বদেশপ্রেমের একটি রূপ মাত্র। শান্তির সময়ে সৎভাবে নিজের দায়িত্ব পালন করাও স্বদেশপ্রেম। যে কৃষক ফসল ফলান, যে শ্রমিক কারখানায় পরিশ্রম করেন, যে প্রবাসী কষ্টার্জিত আয় দেশে পাঠান, যে চিকিৎসক নিষ্ঠার সঙ্গে রোগী দেখেন—তাঁরা সবাই দেশকে ভালোবেসেই কাজ করছেন।",
      "সংস্কৃতি ও ভাষার প্রতি ভালোবাসা: স্বদেশপ্রেমের আরেকটি দিক হলো নিজের ভাষা ও সংস্কৃতিকে সম্মান করা। শুদ্ধভাবে মাতৃভাষা বলা ও লেখা, দেশের লোকগান, পালাপার্বণ আর হস্তশিল্পকে ভালোবাসা এবং বিদেশি সংস্কৃতির অন্ধ অনুকরণ না করা—এসবও দেশকে ভালোবাসার প্রকাশ। ২১ ফেব্রুয়ারি আজ আন্তর্জাতিক মাতৃভাষা দিবস হিসেবে পালিত হয়; এটি আমাদের ভাষাপ্রেমেরই বিশ্বস্বীকৃতি।",
      "দেশের পণ্য ও সম্পদের প্রতি দায়িত্ব: দেশের তৈরি মানসম্মত পণ্য ব্যবহার করলে দেশের শিল্প বাঁচে, মানুষের কর্মসংস্থান হয়। বিদ্যুৎ, গ্যাস ও পানির অপচয় না করা, সরকারি সম্পত্তি নষ্ট না করা আর নিয়মিত কর দেওয়াও নাগরিকের দেশপ্রেমমূলক কর্তব্য।",
      "বিশ্বনাগরিক ও স্বদেশপ্রেম: আজকের পৃথিবীতে অনেক তরুণ পড়াশোনা বা কাজের জন্য বিদেশে যায়। দূরে থেকেও তারা দেশের সুনাম বয়ে আনতে পারে সৎ আচরণ, পরিশ্রম আর দক্ষতার মাধ্যমে। বিদেশে অর্জিত জ্ঞান ও অভিজ্ঞতা দেশে ফিরিয়ে এনে কাজে লাগানোও এক বড় দেশসেবা। তাই দেশপ্রেম কোনো ভৌগোলিক সীমায় আটকে থাকে না; মানুষ যেখানেই থাকুক, তার মনের ভেতর দেশ থাকে।",
      "শিক্ষার্থীর স্বদেশপ্রেম: একজন শিক্ষার্থীর প্রথম দায়িত্ব মন দিয়ে পড়াশোনা করে নিজেকে যোগ্য করে তোলা। এর সঙ্গে রাস্তাঘাট পরিষ্কার রাখা, গাছ লাগানো, ট্রাফিক আইন মেনে চলা, পরীক্ষায় অসদুপায় অবলম্বন না করা, দেশের সম্পদ নষ্ট না করা আর দুর্যোগে মানুষের পাশে দাঁড়ানো—এসবই শিক্ষার্থীর স্বদেশপ্রেমের প্রকাশ।",
      "অন্ধ দেশপ্রেম নয়: নিজের দেশকে ভালোবাসার অর্থ অন্য দেশ বা জাতিকে ঘৃণা করা নয়। প্রকৃত স্বদেশপ্রেম উদার; তা অন্য জাতির ভালো দিক থেকে শিখতে বাধা দেয় না। আবার দেশের ভুলত্রুটি দেখলে তা সংশোধনের চেষ্টা করাও দেশপ্রেমিকের কাজ।",
      "স্বদেশপ্রেমের অভাবের পরিণাম: দেশপ্রেমহীন মানুষ ব্যক্তিস্বার্থে দুর্নীতি করে, দেশের সম্পদ পাচার করে, ভেজাল দিয়ে মানুষের জীবন বিপন্ন করে। এসব কাজ একটি দেশের উন্নতিকে পিছিয়ে দেয়।",
      "স্বদেশপ্রেম জাগানোর উপায়: পাঠ্যবইয়ে দেশের ইতিহাস, সংস্কৃতি ও মহান মানুষদের জীবনী তুলে ধরা, জাতীয় দিবসগুলো অর্থপূর্ণভাবে পালন করা আর পরিবার থেকে সততার শিক্ষা দেওয়া গেলে নতুন প্রজন্মের মনে দেশপ্রেম গভীর হবে।",
      "উপসংহার: স্বদেশপ্রেম মানুষকে স্বার্থপরতা থেকে মুক্ত করে বৃহত্তর কল্যাণে কাজ করতে শেখায়। আমরা যদি প্রত্যেকে নিজের জায়গা থেকে সততা ও নিষ্ঠার সঙ্গে কাজ করি, তবেই প্রমাণ হবে আমরা সত্যিই দেশকে ভালোবাসি। দেশের উন্নতিই হোক আমাদের সবার স্বপ্ন।"
    ] }
  ]);

  add("bn-bhab", [
    { title: "স্বাস্থ্যই সকল সুখের মূল।", levels: ["c5"], text: [
      "মূলভাব: শরীর ভালো না থাকলে কোনো কিছুতেই আনন্দ পাওয়া যায় না, তাই সুস্বাস্থ্যই সব সুখের ভিত্তি।",
      "অসুস্থ মানুষের কাছে সুস্বাদু খাবারও বিস্বাদ লাগে, প্রিয় খেলাও ভালো লাগে না। অনেক টাকাপয়সা থাকলেও অসুস্থ মানুষ সুখী হতে পারে না। একজন অসুস্থ শিক্ষার্থী পড়ায় মন বসাতে পারে না, ফলে পরীক্ষায় ভালো করতে পারে না। অন্যদিকে সুস্থ মানুষ মন দিয়ে কাজ করতে পারে, হাসিখুশি থাকে।",
      "তাই নিয়মিত পুষ্টিকর খাবার খাওয়া, পরিষ্কার-পরিচ্ছন্ন থাকা, ব্যায়াম করা আর সময়মতো ঘুমানো দরকার। সুস্থ থাকলেই জীবনের আসল সুখ উপভোগ করা যায়।"
    ] },
    { title: "শিক্ষাই জাতির মেরুদণ্ড।", levels: ["c68"], text: [
      "মূলভাব: মেরুদণ্ড ছাড়া মানুষ যেমন সোজা হয়ে দাঁড়াতে পারে না, তেমনি শিক্ষা ছাড়া কোনো জাতি উন্নতির পথে মাথা উঁচু করে দাঁড়াতে পারে না।",
      "মেরুদণ্ড মানুষের দেহকে ধরে রাখে, চলাফেরার শক্তি জোগায়। একটি জাতির ক্ষেত্রে সেই কাজটি করে শিক্ষা। শিক্ষা মানুষকে জ্ঞান দেয়, ভালো-মন্দ চিনতে শেখায়, দক্ষ করে তোলে। শিক্ষিত কৃষক আধুনিক পদ্ধতিতে বেশি ফসল ফলাতে পারেন, শিক্ষিত মা সন্তানের সঠিক যত্ন নিতে পারেন, আর শিক্ষিত নাগরিক নিজের অধিকার ও দায়িত্ব দুটোই বোঝেন।",
      "পৃথিবীর উন্নত দেশগুলোর দিকে তাকালে দেখা যায়, তারা শিক্ষায় সবচেয়ে বেশি বিনিয়োগ করেছে। অন্যদিকে যে জাতি অশিক্ষিত, সে কুসংস্কার, দারিদ্র্য আর পরনির্ভরতার মধ্যে আটকে থাকে। শিক্ষার অভাবে মানুষ সহজেই প্রতারিত হয়, নিজের অধিকার আদায় করতে পারে না। তাই শুধু অক্ষরজ্ঞান নয়, প্রয়োজন এমন শিক্ষা, যা মানুষকে দক্ষ ও নৈতিক করে তোলে।",
      "সুতরাং, একটি সমৃদ্ধ দেশ গড়তে হলে সবার জন্য মানসম্মত শিক্ষা নিশ্চিত করতে হবে। শিক্ষার আলোয় আলোকিত জাতিই পারে মেরুদণ্ড সোজা করে বিশ্বের সামনে দাঁড়াতে।"
    ] },
    { title: "অসির চেয়ে মসি বড়।", levels: ["c68"], text: [
      "মূলভাব: অস্ত্রের জোরের চেয়ে কলমের শক্তি অনেক বেশি স্থায়ী ও কার্যকর।",
      "অসি মানে তলোয়ার, আর মসি মানে কালি বা কলম। অস্ত্র দিয়ে মানুষকে সাময়িকভাবে ভয় দেখানো যায়, দেশ দখল করা যায়; কিন্তু মানুষের মন জয় করা যায় না। অস্ত্রের শাসন একদিন শেষ হয়ে যায়। অন্যদিকে কলম দিয়ে লেখা জ্ঞান, সাহিত্য আর যুক্তি মানুষের চিন্তা বদলে দেয়, যুগ যুগ ধরে টিকে থাকে।",
      "ইতিহাসে দেখা যায়, অনেক পরাক্রমশালী রাজার নাম মানুষ ভুলে গেছে, কিন্তু কবি, লেখক ও দার্শনিকদের লেখা আজও পড়া হয়। আমাদের ভাষা আন্দোলন আর মুক্তিযুদ্ধেও কবিতা, গান ও পত্রিকার লেখা মানুষকে সাহস জুগিয়েছিল। কলমের লেখা সমাজের অন্যায় তুলে ধরে, মানুষকে সচেতন করে, আর শাসকের অবিচারের বিরুদ্ধে জনমত গড়ে তোলে। তাই অনেক অত্যাচারী শাসকও লেখকের কলমকে ভয় পেয়েছে।",
      "সুতরাং, শক্তি প্রয়োগের চেয়ে জ্ঞান ও যুক্তির পথই শ্রেষ্ঠ; কলমই মানুষকে সত্যিকারের শক্তি দেয়।"
    ] },
    { title: "পুষ্প আপনার জন্য ফোটে না।", levels: ["c910"], text: [
      "মূলভাব: ফুল যেমন নিজের জন্য নয়, অন্যকে সৌন্দর্য ও সুবাস দিতে ফোটে, তেমনি মানুষের জীবনও সার্থক হয় পরের কল্যাণে।",
      "বাগানে ফুল ফোটে, চারপাশ রঙে আর গন্ধে ভরে ওঠে। মানুষ সেই সৌন্দর্য দেখে মুগ্ধ হয়, মৌমাছি মধু সংগ্রহ করে। অথচ ফুল নিজে তার সুবাস উপভোগ করতে পারে না, কারও কাছে কিছু চায়ও না। সে নীরবে নিজেকে বিলিয়ে দিয়ে একসময় ঝরে যায়। প্রকৃতির আরও অনেক কিছুই এভাবে অন্যের জন্য বেঁচে থাকে: গাছ ফল দেয়, ছায়া দেয়; নদী পানি দেয়; সূর্য আলো দেয়।",
      "ফুলের এই স্বভাব মানুষের জন্য এক বড় শিক্ষা। যে মানুষ শুধু নিজের সুখ, নিজের সম্পদ নিয়ে ব্যস্ত থাকে, সে হয়তো আরামে বাঁচে, কিন্তু মৃত্যুর পর তাকে কেউ মনে রাখে না। অন্যদিকে যাঁরা মানুষের দুঃখ দূর করতে নিজের সুখ ত্যাগ করেছেন, মানুষ তাঁদের চিরকাল শ্রদ্ধার সঙ্গে স্মরণ করে। মাদার তেরেসা অসহায় রোগীর সেবায় জীবন কাটিয়েছেন; বেগম রোকেয়া নারীশিক্ষার জন্য আজীবন সংগ্রাম করেছেন। তাঁদের জীবন ফুলের মতোই অন্যের জন্য সুবাস ছড়িয়েছে।",
      "আমাদের চারপাশেও এমন মানুষ আছেন। যে শিক্ষক ছুটির পর বিনা পারিশ্রমিকে গরিব শিক্ষার্থীদের পড়ান, যে তরুণ বন্যার সময় নৌকা নিয়ে মানুষ উদ্ধারে নামেন, যিনি রক্তদান করে অচেনা রোগীর জীবন বাঁচান—তাঁরাও এই শিক্ষার জীবন্ত উদাহরণ।",
      "এর অর্থ এই নয় যে মানুষ নিজের যত্ন নেবে না। বরং নিজেকে যোগ্য করে তুলে সেই যোগ্যতা অন্যের কল্যাণে কাজে লাগানোই প্রকৃত মনুষ্যত্ব।",
      "সুতরাং, ফুলের মতো আমাদের জীবনও হোক পরের তরে নিবেদিত। আত্মস্বার্থের সংকীর্ণ গণ্ডি ছেড়ে মানুষের কল্যাণে কাজ করলেই জীবন সার্থক ও সুন্দর হয়ে ওঠে।"
    ] }
  ]);

  add("bn-para", [
    { title: "আমাদের জাতীয় পতাকা", levels: ["c5"], text: [
      "জাতীয় পতাকা আমাদের স্বাধীনতা ও গৌরবের প্রতীক। আমাদের পতাকার জমিন গাঢ় সবুজ, আর তার মাঝখানে আছে একটি লাল বৃত্ত। সবুজ রং বাংলার সবুজ প্রকৃতি আর তারুণ্যের কথা বলে। লাল বৃত্তটি মুক্তিযুদ্ধে শহীদদের রক্তে রাঙা উদীয়মান সূর্যের প্রতীক। জাতীয় দিবসগুলোতে বিদ্যালয়, অফিস ও বাড়ির ছাদে পতাকা ওড়ানো হয়। পতাকা যেন মাটিতে না পড়ে বা ছিঁড়ে না যায়, সেদিকে খেয়াল রাখতে হয়। আমি আমার দেশের পতাকাকে খুব ভালোবাসি এবং সম্মান করি।"
    ] },
    { title: "আমার প্রিয় ফল", levels: ["c5"], text: [
      "আমার প্রিয় ফল আম। গ্রীষ্মকালে, বিশেষ করে জ্যৈষ্ঠ মাসে, আমাদের দেশে প্রচুর আম পাওয়া যায়। কাঁচা আম সবুজ আর টক, পাকলে হলুদ বা লালচে হয়ে মিষ্টি হয়ে যায়। ফজলি, হিমসাগর, ল্যাংড়া আর আম্রপালি আমার পছন্দের জাত। আমে প্রচুর ভিটামিন আছে, যা শরীরের জন্য উপকারী। কাঁচা আম দিয়ে আচার, ডাল আর ভর্তা হয়, পাকা আম দিয়ে জুস আর আমসত্ত্ব হয়। তাই আমকে ফলের রাজা বলা হয়, আর এটিই আমার সবচেয়ে প্রিয় ফল।"
    ] },
    { title: "পহেলা বৈশাখ", levels: ["c68"], text: [
      "পহেলা বৈশাখ বাংলা নববর্ষের প্রথম দিন, যা বাঙালির সবচেয়ে বড় সর্বজনীন উৎসব। প্রতিবছর ১৪ এপ্রিল দিনটি উদ্‌যাপিত হয়। এদিন ভোর থেকেই মানুষ নতুন পোশাক পরে উৎসবে মেতে ওঠে; মেয়েরা লাল-সাদা শাড়ি আর ছেলেরা পাঞ্জাবি পরে। শহরে বর্ণাঢ্য শোভাযাত্রা, গান আর নানা সাংস্কৃতিক অনুষ্ঠান হয়। গ্রামে বসে বৈশাখী মেলা, যেখানে মাটির খেলনা, বাঁশি, নাগরদোলা আর মজার খাবার পাওয়া যায়। ব্যবসায়ীরা এদিন নতুন হিসাবের খাতা খোলেন, যাকে হালখাতা বলে। ঘরে ঘরে পান্তা-ইলিশ, ভর্তা আর পিঠার আয়োজন হয়। ধর্ম-বর্ণ নির্বিশেষে সবাই এ উৎসবে অংশ নেয়। পুরোনো বছরের দুঃখ-গ্লানি ভুলে সবাই নতুন বছরের জন্য শুভকামনা জানায়। পহেলা বৈশাখ আমাদের ঐতিহ্য আর ঐক্যের এক অপূর্ব প্রতীক।"
    ] },
    { title: "যানজট", levels: ["c910"], text: [
      "যানজট বর্তমানে বাংলাদেশের শহরগুলোর, বিশেষ করে রাজধানী ঢাকার, একটি প্রধান নাগরিক সমস্যা। রাস্তায় চলাচলের ক্ষমতার চেয়ে বেশি যানবাহন নেমে পড়লে সেগুলো ধীর হয়ে যায় বা থেমে থাকে; এই অবস্থাকেই যানজট বলে। এর পেছনে অনেক কারণ আছে। শহরে জনসংখ্যা দ্রুত বাড়ছে, কিন্তু সেই তুলনায় রাস্তা বাড়েনি। ব্যক্তিগত গাড়ির সংখ্যা অনেক বেশি, অথচ মানসম্মত গণপরিবহন কম। অনেক চালক ট্রাফিক আইন মানেন না, যেখানে-সেখানে গাড়ি থামিয়ে যাত্রী ওঠানামা করান। ফুটপাত দখল আর রাস্তার ওপর অবৈধ পার্কিংয়ের কারণে পথচারীরাও মূল সড়কে নেমে আসেন। যানজটের ক্ষতি ব্যাপক। মানুষের মূল্যবান কর্মঘণ্টা নষ্ট হয়, শিক্ষার্থীরা সময়মতো বিদ্যালয়ে পৌঁছাতে পারে না। অ্যাম্বুলেন্স আটকে থাকায় রোগীর জীবন ঝুঁকিতে পড়ে। দীর্ঘ সময় ইঞ্জিন চালু থাকায় জ্বালানির অপচয় হয় এবং বায়ুদূষণ বাড়ে। এ সমস্যা সমাধানে মেট্রোরেল, উড়ালসড়ক ও বাস র‍্যাপিড ট্রানজিটের মতো আধুনিক গণপরিবহন বাড়াতে হবে। ট্রাফিক আইনের কঠোর প্রয়োগ, ফুটপাত দখলমুক্ত করা আর অফিস-আদালত ও বিদ্যালয়ের সময়সূচিতে ভিন্নতা আনাও জরুরি। নাগরিক হিসেবে আমাদেরও আইন মেনে চলতে হবে। সবার সম্মিলিত চেষ্টায়ই যানজটমুক্ত বাসযোগ্য নগর গড়ে তোলা সম্ভব।"
    ] },
    { title: "ডেঙ্গু জ্বর", levels: ["c910"], text: [
      "ডেঙ্গু একটি ভাইরাসজনিত জ্বর, যা এডিস মশার কামড়ের মাধ্যমে ছড়ায়। সাধারণত বর্ষাকাল ও তার আগে-পরে, অর্থাৎ জুন থেকে অক্টোবর পর্যন্ত, বাংলাদেশে ডেঙ্গুর প্রকোপ বেশি দেখা যায়। এডিস মশা দিনের বেলায়, বিশেষ করে সকাল ও সন্ধ্যার আগে কামড়ায়। এই মশা জমে থাকা পরিষ্কার পানিতে ডিম পাড়ে; ফুলের টব, ফেলে রাখা টায়ার, ডাবের খোসা, পানির ট্যাংক বা ছাদে জমা বৃষ্টির পানি এর প্রিয় জায়গা। ডেঙ্গু হলে হঠাৎ তীব্র জ্বর, মাথাব্যথা, চোখের পেছনে ব্যথা, শরীর ও গাঁটে ব্যথা এবং গায়ে লালচে দানা দেখা দিতে পারে। কিছু ক্ষেত্রে রক্তের প্লাটিলেট কমে গিয়ে রক্তক্ষরণ হতে পারে, যা জীবনের জন্য ঝুঁকিপূর্ণ। জ্বর হলে দেরি না করে চিকিৎসকের পরামর্শ নিতে হবে এবং প্রয়োজনীয় রক্ত পরীক্ষা করাতে হবে। রোগীকে পূর্ণ বিশ্রামে রাখতে হবে এবং প্রচুর পানি, স্যালাইন ও তরল খাবার দিতে হবে। চিকিৎসকের পরামর্শ ছাড়া কোনো ব্যথানাশক ওষুধ খাওয়া উচিত নয়। জ্বর কমে যাওয়ার পরের দুই-তিন দিন বিশেষ সতর্ক থাকতে হয়, কারণ এ সময়েই অনেক রোগীর অবস্থা হঠাৎ খারাপ হতে পারে। ডেঙ্গু প্রতিরোধের সবচেয়ে ভালো উপায় হলো এডিস মশার বংশবিস্তার বন্ধ করা। তিন দিনের বেশি কোথাও পানি জমতে দেওয়া যাবে না, আর দিনে ঘুমালেও মশারি টানাতে হবে। শরীর ঢাকা পোশাক পরা এবং প্রয়োজনে মশা তাড়ানোর ক্রিম ব্যবহার করাও কার্যকর। সিটি করপোরেশন ও স্থানীয় সরকারকে নিয়মিত মশকনিধন কার্যক্রম চালাতে হবে। ব্যক্তি, পরিবার আর সমাজ সবাই সচেতন হলে ডেঙ্গুর ভয়াবহতা অনেকটাই কমিয়ে আনা সম্ভব।"
    ] }
  ]);

  add("en-letter", [
    { title: "A letter to your friend thanking him for a birthday gift", levels: ["c5"], text: [
      "Bogura\n10 December 2026",
      "Dear Fahim,",
      "Thank you very much for your lovely birthday gift. I hope you are well.",
      "Your gift, the box of colour pencils, reached me on my birthday. I was very happy to get it. The colours are bright and beautiful. I have already drawn a picture of our school with them. My art teacher liked the picture very much.",
      "Please come to our house during the holidays. Give my salam to your parents.",
      "Your friend,\nRafi"
    ] },
    { title: "A letter to your friend describing a school picnic", levels: ["c68"], text: [
      "Sylhet\n15 January 2026",
      "Dear Tania,",
      "I hope you are well. I'm writing to tell you about our school picnic last Friday. It was a wonderful day.",
      "Two buses took us to Jaflong early in the morning. The road was full of green tea gardens and hills. When we reached there, we saw the clear water of the river and big stones everywhere. Our teachers organised games like musical chairs and a treasure hunt. My team won the treasure hunt! At lunch we had rice, chicken curry and dal under a big tree.",
      "In the afternoon we walked along the river and took lots of photos. On the way back everyone sang songs in the bus. I was tired but very happy. I wish you had been with us.",
      "Please write back and tell me about your school.",
      "Your friend,\nNabila"
    ] },
    { title: "A letter to your younger brother advising him to take regular exercise", levels: ["c68"], text: [
      "Chattogram\n6 December 2026",
      "Dear Sami,",
      "I hope you're doing well. Mother told me on the phone that you have been feeling tired and spending most of your free time on the computer. So I want to give you some advice.",
      "Regular exercise is as important as study. It makes our muscles strong, keeps our heart healthy and helps us sleep well. It also refreshes the mind, so we can concentrate better when we study. You don't need a gym for this. A brisk walk in the morning, a game of football or cricket in the afternoon, or even skipping for fifteen minutes is enough.",
      "Try to exercise for at least thirty minutes every day, drink plenty of water and go to bed on time. I'm sure you will feel fresher within a few weeks.",
      "Give my love to Mother and Father.",
      "Your loving brother,\nSakib"
    ] },
    { title: "A letter to your pen friend abroad describing Pohela Boishakh", levels: ["c910"], text: [
      "Dhaka\n20 April 2026",
      "Dear Emma,",
      "Thank you for your last letter about the spring festival in your town. It made me want to tell you about our biggest festival, Pohela Boishakh, the first day of the Bangla New Year.",
      "We celebrate it on 14 April every year. On that day, people of all religions put on new clothes; women usually wear red and white saris, and men wear colourful panjabis. Early in the morning, people gather under big trees and in parks to welcome the new year with songs. In Dhaka, a colourful procession with huge masks and paper models of birds and animals moves through the streets.",
      "In villages and towns, Boishakhi fairs are held. You can find clay toys, bamboo flutes, handicrafts and sweets there. Shopkeepers open new account books, which we call Halkhata, and offer sweets to their customers. At home, many families enjoy panta bhat with fried hilsa and different kinds of bhorta.",
      "What I love most about Pohela Boishakh is that it brings everyone together. I hope you can visit Bangladesh one day and enjoy it with us.",
      "Please give my regards to your parents.",
      "Best wishes,\nAnika"
    ] }
  ]);

  add("en-application", [
    { title: "Application for leave to attend your sister's wedding", levels: ["c5"], text: [
      "Date: 10 December 2026",
      "To\nThe Headmaster\nModel Government Primary School\nJashore",
      "Subject: Prayer for two days' leave.",
      "Sir,",
      "I am a student of Class Five of your school. My elder sister's wedding will take place on 13 December. So I will not be able to attend school on 13 and 14 December.",
      "I, therefore, pray that you would kindly grant me leave for these two days.",
      "Yours obediently,\nSadia Islam\nClass: Five, Roll: 5"
    ] },
    { title: "Application for permission to leave school early", levels: ["c5"], text: [
      "Date: 9 December 2026",
      "To\nThe Headmaster\nRiverside Government Primary School\nKhulna",
      "Subject: Prayer for permission to leave school early.",
      "Sir,",
      "I am a student of Class Five of your school. Today I have a bad headache and I cannot sit in the class. My father has come to take me home.",
      "I, therefore, pray that you would kindly allow me to leave school after the second period.",
      "Yours obediently,\nNayeem Hasan\nClass: Five, Roll: 9"
    ] },
    { title: "Application for arranging a science fair", levels: ["c910"], text: [
      "Date: 8 December 2026",
      "To\nThe Headmaster\nUdayan High School\nRajshahi",
      "Subject: Prayer for arranging a science fair.",
      "Sir,",
      "With due respect, we, the students of Class Nine, beg to state that we have learnt many scientific ideas in our textbooks, but we rarely get a chance to show them in practice. Several groups of students have already made working models, such as a solar-powered fan, a rainwater harvesting system and a simple burglar alarm. A science fair would give us a chance to present these projects, learn from one another and develop our creativity. It would also inspire the junior students to take an interest in science.",
      "We propose to hold the fair in the school hall on the last Thursday of January, under the guidance of our science teachers. We will manage the decoration and the display ourselves.",
      "We, therefore, pray and hope that you would kindly permit us to arrange the science fair and provide some financial support for it.",
      "Yours obediently,\nOn behalf of the students of Class Nine\nTasnim Ahmed\nRoll: 2"
    ] },
    { title: "Application to the Mayor for cleaning the drains of your area", levels: ["c910"], text: [
      "Date: 11 December 2026",
      "To\nThe Mayor\nNarayanganj City Corporation\nNarayanganj",
      "Subject: Prayer for cleaning the drains of Shantinagar area.",
      "Sir,",
      "With due respect, we, the residents of Shantinagar, Ward No. 7, beg to draw your kind attention to the poor condition of the drains in our area. The drains have not been cleaned for several months. They are now blocked with plastic, mud and garbage. As a result, even a little rain floods the roads, and dirty water enters many houses. Mosquitoes are breeding in the still water, and cases of dengue and diarrhoea are rising, especially among children.",
      "We are also ready to help by keeping our surroundings clean and not throwing waste into the drains.",
      "We, therefore, pray and hope that you would kindly take necessary steps to clean the drains of our area as soon as possible.",
      "Yours faithfully,\nOn behalf of the residents of Shantinagar\nMd. Jamal Uddin\nShantinagar, Ward No. 7, Narayanganj"
    ] }
  ]);

  add("en-paragraph", [
    { title: "My Best Friend", levels: ["c5"], text: [
      "My best friend's name is Rakib. He reads with me in Class Five. He lives near our house, so we go to school together every day. Rakib is tall and has a smiling face. He is honest, polite and helpful. He is good at mathematics and often helps me with difficult sums. We play football together in the afternoon. I am lucky to have a friend like him."
    ] },
    { title: "Traffic Jam", levels: ["c68"], text: [
      "A traffic jam is a situation when too many vehicles are on the road and they cannot move freely. It is a common problem in big cities like Dhaka and Chattogram. There are many causes of traffic jams. The roads are narrow, but the number of vehicles is increasing every day. Many drivers do not obey traffic rules, and vehicles are parked on the roads. Shops on footpaths force people to walk on the main road. Because of traffic jams, people cannot reach their offices, schools or hospitals on time. Fuel is wasted and the air becomes polluted. To solve this problem, we need more public buses, wider roads and strict traffic rules. If everyone follows the rules, the problem can be reduced."
    ] },
    { title: "Our National Flag", levels: ["c68"], text: [
      "The national flag is the symbol of our independence and pride. The flag of Bangladesh is rectangular in shape. It has a red circle on a bottle-green background. The length and width of the flag are in the ratio of 10:6. The green colour stands for the greenery and youthfulness of our land, and the red circle reminds us of the rising sun and the blood of the martyrs of 1971. We hoist the flag on our national days, such as Independence Day and Victory Day. On days of national mourning, it is flown at half-mast. Every morning we salute the flag at our school assembly. We must always respect our national flag and never let it touch the ground."
    ] },
    { title: "The Padma Bridge", levels: ["c910"], text: [
      "The Padma Bridge is one of the biggest infrastructure projects in the history of Bangladesh. It was inaugurated on 25 June 2022. The bridge is about 6.15 kilometres long and connects Mawa in Munshiganj with Jajira in Shariatpur. It is a two-level bridge: vehicles run on the upper deck, and a railway line runs on the lower deck. Before the bridge was built, people of the south-western districts had to cross the wide and rough Padma by ferry or launch. The journey often took many hours, and during storms or fog it was dangerous. Now people can reach Dhaka from many southern districts within a few hours. Farmers and businesspeople can carry their goods quickly to markets, and new industries are growing in the region. The bridge has also made the country more connected and has increased the confidence of the nation. However, we must take proper care of it and follow the rules while crossing it. The Padma Bridge is truly a bridge of hope for millions of people."
    ] }
  ]);

  add("en-essay", [
    { title: "My Hobby", levels: ["c5"], text: [
      "Introduction: A hobby is something we enjoy doing in our free time. It gives us pleasure and keeps us busy. My hobby is gardening.",
      "My garden: There is a small piece of land beside our house. I have made a garden there with roses, marigolds and sunflowers. I also grow tomatoes and chillies.",
      "My daily work: Every afternoon I water the plants and remove the weeds. My father helps me when I need to dig the soil.",
      "Why I like it: When the flowers bloom, our house looks beautiful. I also learn a lot about plants and nature.",
      "Conclusion: Gardening keeps me happy and active. I will never give up this good hobby."
    ] },
    { title: "My Family", levels: ["c5"], text: [
      "Introduction: A family is a group of people who live together and love one another. I have a small and happy family.",
      "Members: There are five members in my family: my grandmother, my father, my mother, my younger sister and me.",
      "My parents: My father is a schoolteacher, and my mother is a nurse. They work hard for us and teach us to be honest.",
      "My grandmother and sister: My grandmother tells us stories at night. My little sister reads in Class Two. We play together every day.",
      "Our life together: We have dinner together and talk about our day. On holidays we visit our relatives.",
      "Conclusion: I love my family very much. It is my safest and happiest place."
    ] },
    { title: "Tree Plantation", levels: ["c68"], text: [
      "Introduction: Trees are our best friends. They give us life, and the earth would not be a place to live without them. Tree plantation means planting new trees and taking care of them.",
      "The need for trees: A country needs at least 25 per cent of its land under forest to keep a healthy balance in nature. But forests in Bangladesh are much smaller than that, so we must plant more trees.",
      "Benefits of trees: Trees give us oxygen and absorb carbon dioxide. They give us fruit, wood, medicine and shade. Their roots hold the soil and prevent erosion. Trees also bring rain and reduce the heat of summer.",
      "Effects of cutting trees: People are cutting down trees for houses, furniture and fuel. As a result, the temperature is rising, rainfall is becoming irregular and many birds and animals are losing their homes.",
      "When and how to plant: The rainy season, from June to August, is the best time for tree plantation. We should plant trees beside roads, rivers, schools and homes, and protect the saplings with fences until they grow strong.",
      "Our role: Every student can plant at least one tree a year and take care of it. Schools can arrange tree plantation programmes and give prizes to the best gardeners. Families can plant fruit trees in their yards, which will give them both food and shade.",
      "Conclusion: Planting trees is planting hope for the future. If each of us plants a tree and looks after it, our country will become green, healthy and beautiful."
    ] },
    { title: "Physical Exercise", levels: ["c68"], text: [
      "Introduction: Physical exercise means moving our body in an active way to keep it fit and strong. A healthy body and a fresh mind are the keys to a successful life, and exercise helps us get both.",
      "Kinds of exercise: There are many kinds of exercise. Walking, running, swimming, cycling, skipping and playing games like football or badminton are common forms. Light exercises such as stretching and yoga are also useful.",
      "Benefits for the body: Regular exercise strengthens our muscles and bones. It improves blood circulation, keeps the heart and lungs healthy and helps us maintain a proper weight. It also helps us fight many diseases. People who exercise regularly are less likely to suffer from diabetes, high blood pressure and heart disease in later life.",
      "Benefits for the mind: Exercise reduces stress and makes us cheerful. After exercise, we feel fresh and can concentrate better on our studies. It also helps us sleep well.",
      "Rules to follow: We should exercise regularly, but not too hard at the beginning. Morning is a good time for exercise. We should not exercise right after a heavy meal, and we must drink enough water.",
      "Exercise for students: Many students now spend long hours with mobile phones and computers. They should go out to play for at least an hour every day and take part in school sports.",
      "Conclusion: Exercise is a small habit with big rewards. If we exercise every day, we will stay healthy, active and happy throughout our lives."
    ] },
    { title: "Climate Change and Bangladesh", levels: ["c910"], text: [
      "Introduction: Climate change means a long-term change in the earth's temperature and weather patterns. Although Bangladesh produces very little of the gases that cause it, our country is one of the most affected by its effects.",
      "Causes of climate change: The main cause is the rise of greenhouse gases, such as carbon dioxide and methane, in the atmosphere. These gases come from burning coal, oil and gas in factories, vehicles and power plants. Cutting down forests makes the problem worse, because trees absorb carbon dioxide.",
      "Rising temperature: Summers in Bangladesh are becoming hotter and longer. Heatwaves make it difficult for people, especially farmers and labourers, to work outside.",
      "Sea-level rise and salinity: As the earth gets warmer, ice in the polar regions melts and the sea level rises. Low-lying coastal areas of Bangladesh are at risk of going under water. Salt water is also entering rivers and farmland in the south-west, making it hard to grow crops and find drinking water.",
      "More frequent disasters: Climate change is making cyclones, floods, droughts and river erosion stronger and more frequent. Every year, thousands of people lose their homes and land and move to cities in search of work.",
      "Effects on agriculture and health: Irregular rainfall and extreme heat reduce crop production. Diseases like dengue and diarrhoea are spreading more widely because of changing weather. Children, older people and the poor suffer the most, because they have fewer ways to protect themselves.",
      "What Bangladesh is doing: Bangladesh has built cyclone shelters and improved its early warning system, which has saved many lives. Farmers are being introduced to salt-tolerant and flood-tolerant rice varieties, and coastal green belts are being planted.",
      "Our role: We can plant trees, save electricity, use less plastic, walk or cycle for short distances, and raise awareness among others. Students can form environment clubs in their schools. Small actions, such as switching off fans and lights when leaving a room or carrying a cloth bag to the market, make a real difference when millions of people do them together.",
      "Conclusion: Climate change is a global problem, but its effects are local and real for us. Bangladesh must keep adapting, and the world must reduce harmful gases. If we all act responsibly, we can protect our country for future generations."
    ] }
  ]);
})();

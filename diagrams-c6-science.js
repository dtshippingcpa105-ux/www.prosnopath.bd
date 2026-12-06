// ৬ষ্ঠ শ্রেণির বিজ্ঞান: নোটের জন্য প্রশ্নপাঠের নিজস্ব আঁকা চলমান ও ছোঁয়া-যায় এমন চিত্র (SVG)।
// data-part দেওয়া অংশে চাপ দিলে parts-এর ব্যাখ্যা দেখায়; begin="indefinite" অ্যানিমেশন "চালাও" বোতামে চলে।
window.NOTE_DIAGRAMS = Object.assign(window.NOTE_DIAGRAMS || {}, {
  "c6-science-1": {
    title: "মাপনি সিলিন্ডারে পাথরের আয়তন",
    intro: "“চালাও” চাপলে পাথরটি পানিতে পড়বে আর পানির তল ওপরে উঠবে। কোন দাগ পর্যন্ত উঠল দেখো।",
    animated: true,
    svg: `<svg viewBox="0 0 640 360" role="img" aria-label="দুটি মাপনি সিলিন্ডার: আগে পানি ৪০ মিলিলিটারে, পাথর ডোবানোর পর ৫৫ মিলিলিটারে">
      <defs><linearGradient id="d1w" x1="0" x2="1"><stop offset="0" stop-color="#5fb0e8"/><stop offset=".5" stop-color="#8fd0f5"/><stop offset="1" stop-color="#4a9fd8"/></linearGradient>
      <linearGradient id="d1g" x1="0" x2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".55"/><stop offset=".3" stop-color="#ffffff" stop-opacity=".1"/><stop offset="1" stop-color="#ffffff" stop-opacity=".35"/></linearGradient></defs>
      <text x="180" y="40" text-anchor="middle" font-size="20" font-weight="700" fill="#1e3a5f">আগে</text>
      <text x="420" y="40" text-anchor="middle" font-size="20" font-weight="700" fill="#1e3a5f">পাথর ডোবানোর পর</text>
      <g>${[0,10,20,30,40,50,60].map(v => `<line x1="222" x2="236" y1="${320-v*4}" y2="${320-v*4}" stroke="#334" stroke-width="2"/><text x="242" y="${325-v*4}" font-size="13" fill="#334">${"০১২৩৪৫৬"[v/10]}০</text><line x1="462" x2="476" y1="${320-v*4}" y2="${320-v*4}" stroke="#334" stroke-width="2"/><text x="482" y="${325-v*4}" font-size="13" fill="#334">${"০১২৩৪৫৬"[v/10]}০</text>`).join("")}</g>
      <rect x="142" y="160" width="76" height="160" fill="url(#d1w)" data-part="water"/>
      <rect x="382" y="160" width="76" height="160" fill="url(#d1w)" data-part="water">
        <animate attributeName="y" from="160" to="100" begin="indefinite" dur="1.2s" fill="freeze" calcMode="spline" keySplines=".2 .7 .3 1" keyTimes="0;1" id="d1rise"/>
        <animate attributeName="height" from="160" to="220" begin="d1rise.begin" dur="1.2s" fill="freeze" calcMode="spline" keySplines=".2 .7 .3 1" keyTimes="0;1"/>
      </rect>
      <path d="M142 160 q38 7 76 0" fill="none" stroke="#1d5f91" stroke-width="2"/>
      <path d="M382 160 q38 7 76 0" fill="none" stroke="#1d5f91" stroke-width="2" data-part="meniscus">
        <animate attributeName="d" from="M382 160 q38 7 76 0" to="M382 100 q38 7 76 0" begin="d1rise.begin" dur="1.2s" fill="freeze"/>
      </path>
      <g data-part="stone"><ellipse cx="420" cy="-30" rx="20" ry="15" fill="#7d6a58" stroke="#4d3f33" stroke-width="2">
        <animate attributeName="cy" values="-30;150;298" keyTimes="0;.45;1" begin="indefinite" dur="1.4s" fill="freeze" id="d1drop"/>
      </ellipse></g>
      <rect x="140" y="70" width="80" height="252" rx="6" fill="url(#d1g)" stroke="#5b6b7d" stroke-width="3" data-part="cylinder"/>
      <rect x="380" y="70" width="80" height="252" rx="6" fill="url(#d1g)" stroke="#5b6b7d" stroke-width="3" data-part="cylinder"/>
      <rect x="120" y="320" width="120" height="12" rx="4" fill="#5b6b7d"/><rect x="360" y="320" width="120" height="12" rx="4" fill="#5b6b7d"/>
      <g data-part="eye"><line x1="540" x2="462" y1="104" y2="104" stroke="#c2410c" stroke-width="2" stroke-dasharray="6 5" opacity="0"><animate attributeName="opacity" to="1" begin="d1rise.end" dur=".4s" fill="freeze"/></line>
        <g opacity="0"><animate attributeName="opacity" to="1" begin="d1rise.end" dur=".4s" fill="freeze"/>
        <ellipse cx="566" cy="104" rx="24" ry="14" fill="#fff" stroke="#333" stroke-width="2"/><circle cx="560" cy="104" r="7" fill="#2b4c7e"/>
        <text x="566" y="140" text-anchor="middle" font-size="14" fill="#c2410c">চোখ সমান উচ্চতায়</text></g></g>
      <g opacity="0"><animate attributeName="opacity" to="1" begin="d1rise.end+0.3s" dur=".5s" fill="freeze"/>
        <rect x="200" y="338" width="240" height="0" fill="none"/>
        <text x="320" y="356" text-anchor="middle" font-size="18" font-weight="700" fill="#1f6b44">পাথরের আয়তন = ৫৫ − ৪০ = ১৫ mL</text></g>
    </svg>`,
    start: ["d1drop", "d1rise@0.55"],
    parts: {
      cylinder: ["মাপনি সিলিন্ডার", "কাচ বা স্বচ্ছ প্লাস্টিকের দাগকাটা পাত্র। এর দাগ মিলিলিটারে থাকে, তাই তরলের আয়তন সরাসরি পড়া যায়।"],
      water: ["পানি", "পাথর ডোবানোর আগে পানি ৪০ mL দাগে ছিল। পাথর পানির জায়গা দখল করায় তল ৫৫ mL দাগে উঠেছে।"],
      meniscus: ["পানির বাঁকা তল (মেনিসকাস)", "সিলিন্ডারে পানির ওপরের তল সামান্য বাঁকা হয়। এই বাঁকা তলের নিচের দাগ বরাবর পাঠ নিতে হয়।"],
      stone: ["অনিয়মিত আকারের পাথর", "এর দৈর্ঘ্য-প্রস্থ-উচ্চতা স্কেলে মাপা যায় না। তাই পানি অপসারণ করে আয়তন বের করা হয়: পরের পাঠ − আগের পাঠ।"],
      eye: ["চোখের অবস্থান", "পাঠ নেওয়ার সময় চোখ পানির তলের সমান উচ্চতায় রাখতে হয়। ওপর বা নিচ থেকে তাকালে ভুল দাগ পড়ার সম্ভাবনা থাকে।"]
    }
  },

  "c6-science-2": {
    title: "জীবজগতের পাঁচ রাজ্য এক নজরে",
    intro: "“চালাও” চাপলে শ্রেণিবিন্যাসের গাছটি ধাপে ধাপে তৈরি হবে: আগে পাঁচটি রাজ্য, তারপর উদ্ভিদ ও প্রাণীর প্রধান ভাগ। যেকোনো ঘরে চাপ দিয়ে ব্যাখ্যা দেখো।",
    animated: true,
    svg: `<svg viewBox="0 0 800 400" role="img" aria-label="জীবজগতের শ্রেণিকরণ: মনেরা, প্রোটিস্টা, ফানজাই, প্লান্টি ও অ্যানিমেলিয়া, আর উদ্ভিদ ও প্রাণীর প্রধান ভাগ">
      <style>.d2l{fill:none;stroke:#8a9bb3;stroke-width:2.5}.d2b rect{stroke-width:2}.d2b text{font-size:15px;text-anchor:middle;font-weight:600}.d2e{font-size:12.5px;text-anchor:middle}</style>
      ${(() => {
        const L = [[400,54,65,100],[400,54,180,100],[400,54,295,100],[400,54,440,100],[400,54,690,100],[440,136,375,190],[440,136,500,190],[500,226,455,280],[500,226,565,280],[690,136,640,190],[690,136,750,190]];
        return L.map(([x1,y1,x2,y2], i) => `<path class="d2l" d="M${x1} ${y1} C${x1} ${(y1+y2)/2} ${x2} ${(y1+y2)/2} ${x2} ${y2}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="0"><animate attributeName="stroke-dashoffset" values="1;1;0" keyTimes="0;${(i*.065).toFixed(3)};${(i*.065+.28).toFixed(3)}" begin="indefinite" dur="3s" fill="freeze" ${i===0?'id="d2go"':''}/></path>`).join("");
      })()}
      ${[
        ["living",400,18,130,"জীবজগৎ","#1e3a5f","#e8eef8"],
        ["monera",65,100,110,"মনেরা","#6b3fa0","#f1eafa"],["protista",180,100,110,"প্রোটিস্টা","#1d6f8a","#e6f4f8"],["fungi",295,100,100,"ফানজাই","#8a5a1d","#f8efe2"],
        ["plant",440,100,130,"প্লান্টি (উদ্ভিদ)","#1f6b44","#e3f4e8"],["animal",690,100,160,"অ্যানিমেলিয়া (প্রাণী)","#a2600f","#fdf0dc"],
        ["nonflower",375,190,110,"অপুষ্পক","#3f7323","#eef7e6"],["flower",500,190,110,"সপুষ্পক","#3f7323","#eef7e6"],
        ["angio",455,280,100,"আবৃতবীজী","#2e7d4f","#f2faf4"],["gymno",565,280,100,"নগ্নবীজী","#2e7d4f","#f2faf4"],
        ["invert",640,190,100,"অমেরুদণ্ডী","#a2600f","#fff7ea"],["vert",750,190,96,"মেরুদণ্ডী","#a2600f","#fff7ea"]
      ].map(([id,x,y,w,t,c,bg]) => `<g class="d2b" data-part="${id}"><rect x="${x-w/2}" y="${y}" width="${w}" height="36" rx="10" fill="${bg}" stroke="${c}"/><text x="${x}" y="${y+24}" fill="${c}">${t}</text></g>`).join("")}
      <text class="d2e" x="65" y="158" fill="#6b3fa0">ব্যাকটেরিয়া</text><text class="d2e" x="65" y="175" fill="#6b3fa0">(রাইজোবিয়াম)</text>
      <text class="d2e" x="180" y="158" fill="#1d6f8a">অ্যামিবা</text><text class="d2e" x="180" y="175" fill="#1d6f8a">ইউগ্লেনা</text>
      <text class="d2e" x="295" y="158" fill="#8a5a1d">ইস্ট · মাশরুম</text><text class="d2e" x="295" y="175" fill="#8a5a1d">পেনিসিলিয়াম</text>
      <text class="d2e" x="375" y="250" fill="#3f7323">শৈবাল · মস · ফার্ন</text>
      <text class="d2e" x="455" y="338" fill="#2e7d4f">আম · ধান · সরিষা</text>
      <text class="d2e" x="565" y="338" fill="#2e7d4f">পাইন · সাইকাস</text>
      <text class="d2e" x="640" y="248" fill="#a2600f">কেঁচো · শামুক</text><text class="d2e" x="640" y="265" fill="#a2600f">প্রজাপতি · তারামাছ</text>
      <text class="d2e" x="750" y="248" fill="#a2600f">মাছ · উভচর</text><text class="d2e" x="750" y="265" fill="#a2600f">সরীসৃপ · পাখি</text><text class="d2e" x="750" y="282" fill="#a2600f">স্তন্যপায়ী</text>
      <text x="150" y="250" text-anchor="middle" font-size="12.5" fill="#5a6b80">এককোষী বা সরল জীব,</text><text x="150" y="267" text-anchor="middle" font-size="12.5" fill="#5a6b80">অনেককে খালি চোখে দেখা যায় না</text>
    </svg>`,
    start: ["d2go"],
    parts: {
      living: ["জীবজগৎ", "যাদের জীবন আছে: খাদ্য গ্রহণ, শ্বসন, বৃদ্ধি, সাড়া দেওয়া ও প্রজনন করে। কোষের গঠন আর খাদ্য গ্রহণের ধরন দেখে সব জীবকে পাঁচটি রাজ্যে ভাগ করা হয়।"],
      monera: ["মনেরা", "এককোষী জীব, কোষে সুগঠিত নিউক্লিয়াস নেই (আদি কোষ)। যেমন ব্যাকটেরিয়া; রাইজোবিয়াম ব্যাকটেরিয়া শিমজাতীয় গাছের মূলে থেকে মাটিতে নাইট্রোজেন যোগ করে।"],
      protista: ["প্রোটিস্টা", "বেশির ভাগই এককোষী, তবে কোষে সুগঠিত নিউক্লিয়াস আছে। যেমন অ্যামিবা ও ইউগ্লেনা।"],
      fungi: ["ফানজাই (ছত্রাক)", "এদের ক্লোরোফিল নেই, তাই নিজে খাদ্য তৈরি করতে পারে না; মৃত বা পচা জৈব বস্তু থেকে খাদ্য নেয়। যেমন ইস্ট, মাশরুম, পেনিসিলিয়াম।"],
      plant: ["প্লান্টি (উদ্ভিদ)", "বহুকোষী, সবুজ, কোষপ্রাচীর সেলুলোজের তৈরি; সালোকসংশ্লেষণে নিজের খাদ্য নিজে তৈরি করে। ফুল হয় কি না দেখে দুই ভাগ।"],
      animal: ["অ্যানিমেলিয়া (প্রাণী)", "বহুকোষী, কোষপ্রাচীর নেই; নিজে খাদ্য তৈরি করতে পারে না, অন্য জীব খেয়ে বাঁচে। মেরুদণ্ড আছে কি না দেখে দুই ভাগ।"],
      nonflower: ["অপুষ্পক উদ্ভিদ", "এদের ফুল হয় না, বীজও হয় না; রেণু (স্পোর) দিয়ে বংশবৃদ্ধি করে। যেমন শৈবাল, মস, ফার্ন। ফার্ন অপুষ্পক উদ্ভিদের মধ্যে সবচেয়ে উন্নত।"],
      flower: ["সপুষ্পক উদ্ভিদ", "এদের ফুল হয় এবং বীজ দিয়ে বংশবৃদ্ধি করে। বীজ ফলের ভেতরে ঢাকা থাকে কি না, তা দেখে দুই ভাগ করা হয়।"],
      angio: ["আবৃতবীজী", "বীজ ফলের ভেতরে ঢাকা থাকে। যেমন আম, ধান, সরিষা।"],
      gymno: ["নগ্নবীজী", "ডিম্বাশয় ও ফল হয় না, তাই বীজ খোলা থাকে। যেমন পাইন, সাইকাস।"],
      invert: ["অমেরুদণ্ডী প্রাণী", "মেরুদণ্ড নেই। পৃথিবীর বেশির ভাগ প্রাণী এই দলে। যেমন কেঁচো, শামুক, প্রজাপতি, তারামাছ।"],
      vert: ["মেরুদণ্ডী প্রাণী", "দেহের ভেতরে মেরুদণ্ড আছে। পাঁচটি দল: মাছ, উভচর (ব্যাঙ), সরীসৃপ (সাপ, টিকটিকি), পাখি ও স্তন্যপায়ী (গরু, মানুষ, বাদুড়)।"]
    }
  },

  "c6-science-3": {
    title: "উদ্ভিদকোষ ও প্রাণিকোষ পাশাপাশি",
    intro: "কোষের যেকোনো অংশে চাপ দাও। “চালাও” চাপলে দেখবে কোন অংশ শুধু উদ্ভিদকোষে থাকে।",
    animated: true,
    svg: `<svg viewBox="0 0 680 360" role="img" aria-label="উদ্ভিদকোষ ও প্রাণিকোষের চিহ্নিত চিত্র">
      <defs><radialGradient id="d3c" cx=".4" cy=".35"><stop offset="0" stop-color="#fffbe9"/><stop offset="1" stop-color="#f3e7b8"/></radialGradient>
      <radialGradient id="d3a" cx=".4" cy=".35"><stop offset="0" stop-color="#fff1f1"/><stop offset="1" stop-color="#f6cfd2"/></radialGradient>
      <radialGradient id="d3n" cx=".35" cy=".3"><stop offset="0" stop-color="#c9b6f0"/><stop offset="1" stop-color="#7a5bc4"/></radialGradient>
      <radialGradient id="d3k" cx=".35" cy=".3"><stop offset="0" stop-color="#9ee08f"/><stop offset="1" stop-color="#2f8a3a"/></radialGradient></defs>
      <text x="170" y="30" text-anchor="middle" font-size="19" font-weight="700" fill="#1f6b44">উদ্ভিদকোষ</text>
      <text x="510" y="30" text-anchor="middle" font-size="19" font-weight="700" fill="#a23b47">প্রাণিকোষ</text>
      <rect x="40" y="50" width="260" height="280" rx="14" fill="#9bc96b" stroke="#4d7a28" stroke-width="3" data-part="wall"/>
      <rect x="52" y="62" width="236" height="256" rx="10" fill="url(#d3c)" stroke="#b08d2e" stroke-width="2" data-part="membrane"/>
      <rect x="66" y="76" width="208" height="228" rx="8" fill="transparent" data-part="cytoplasm"/>
      <ellipse cx="185" cy="205" rx="72" ry="78" fill="#d8eefb" stroke="#6aa8d1" stroke-width="2" data-part="vacuole"/>
      <circle cx="95" cy="110" r="30" fill="url(#d3n)" stroke="#4b3590" stroke-width="2" data-part="nucleus"/><circle cx="102" cy="104" r="9" fill="#4b3590" data-part="nucleus"/>
      ${[[90,190,20],[95,270,-25],[250,95,10],[160,92,-5],[262,280,30]].map(([x,y,r]) => `<g transform="rotate(${r} ${x} ${y})" data-part="chloroplast"><ellipse cx="${x}" cy="${y}" rx="17" ry="9" fill="url(#d3k)" stroke="#1d5c26" stroke-width="1.5"/><path d="M${x-10} ${y} h20 M${x-8} ${y-4} h16 M${x-8} ${y+4} h16" stroke="#1d5c26" stroke-width="1"/></g>`).join("")}
      ${[[132,150],[255,190]].map(([x,y]) => `<g data-part="mito"><ellipse cx="${x}" cy="${y}" rx="15" ry="8" fill="#f2a65a" stroke="#a65d1b" stroke-width="1.5"/><path d="M${x-10} ${y} q3 -5 6 0 t6 0 t6 0" fill="none" stroke="#a65d1b" stroke-width="1.2"/></g>`).join("")}
      <path d="M380 190 C370 110 440 60 515 70 C600 80 650 140 640 205 C630 280 560 330 490 320 C410 310 388 260 380 190 Z" fill="url(#d3a)" stroke="#a23b47" stroke-width="2.5" data-part="membrane"/>
      <circle cx="505" cy="190" r="34" fill="url(#d3n)" stroke="#4b3590" stroke-width="2" data-part="nucleus"/><circle cx="513" cy="183" r="10" fill="#4b3590" data-part="nucleus"/>
      ${[[440,140],[590,170],[455,260],[575,270]].map(([x,y]) => `<g data-part="mito"><ellipse cx="${x}" cy="${y}" rx="15" ry="8" fill="#f2a65a" stroke="#a65d1b" stroke-width="1.5"/><path d="M${x-10} ${y} q3 -5 6 0 t6 0 t6 0" fill="none" stroke="#a65d1b" stroke-width="1.2"/></g>`).join("")}
      ${[[560,115],[420,215],[520,290]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#d8eefb" stroke="#6aa8d1" stroke-width="1.5" data-part="vacuole"/>`).join("")}
      <g data-part="centrosome"><rect x="545" y="222" width="7" height="18" rx="2" fill="#2b6cb0"/><rect x="556" y="228" width="18" height="7" rx="2" fill="#2b6cb0"/></g>
      <g id="d3tags" opacity="0"><animate attributeName="opacity" values="0;1;1;1" begin="indefinite" dur="3s" fill="freeze" id="d3go"/>
        <g font-size="13" font-weight="700" fill="#fff">
        <rect x="18" y="40" width="96" height="22" rx="11" fill="#4d7a28"/><text x="66" y="56" text-anchor="middle">কোষপ্রাচীর</text>
        <rect x="200" y="250" width="96" height="22" rx="11" fill="#2f8a3a"/><text x="248" y="266" text-anchor="middle">ক্লোরোপ্লাস্ট</text>
        <rect x="140" y="160" width="96" height="22" rx="11" fill="#3b82b8"/><text x="188" y="176" text-anchor="middle">বড় কোষগহ্বর</text>
        <rect x="580" y="240" width="92" height="22" rx="11" fill="#2b6cb0"/><text x="626" y="256" text-anchor="middle">সেন্ট্রোসোম</text></g>
        <text x="340" y="352" text-anchor="middle" font-size="15" fill="#1e3a5f">সবুজ চিহ্নগুলো শুধু উদ্ভিদকোষে, নীল সেন্ট্রোসোম শুধু প্রাণিকোষে</text></g>
    </svg>`,
    start: ["d3go"],
    parts: {
      wall: ["কোষপ্রাচীর (শুধু উদ্ভিদকোষে)", "সেলুলোজের তৈরি শক্ত বাইরের আবরণ। কোষকে নির্দিষ্ট আকার, দৃঢ়তা ও সুরক্ষা দেয়। প্রাণিকোষে থাকে না।"],
      membrane: ["কোষঝিল্লি", "সব কোষের চারপাশের পাতলা আবরণ। কোষের ভেতরে কী ঢুকবে আর কী বের হবে, তা বাছাই করে নিয়ন্ত্রণ করে।"],
      cytoplasm: ["সাইটোপ্লাজম", "কোষঝিল্লির ভেতরের জেলির মতো অংশ। এর মধ্যেই অঙ্গাণুগুলো ভেসে থাকে এবং নানা রাসায়নিক কাজ চলে।"],
      nucleus: ["নিউক্লিয়াস", "কোষের নিয়ন্ত্রণকেন্দ্র। ভেতরের গাঢ় গোল অংশটি নিউক্লিওলাস; ক্রোমাটিনে বংশগতির তথ্য থাকে।"],
      chloroplast: ["ক্লোরোপ্লাস্ট (শুধু উদ্ভিদকোষে)", "এতে সবুজ ক্লোরোফিল থাকে, যা সূর্যের আলো শোষণ করে সালোকসংশ্লেষণে খাদ্য তৈরি করে।"],
      vacuole: ["কোষগহ্বর", "কোষরসে ভরা থলি। উদ্ভিদকোষে সাধারণত একটি বড় কোষগহ্বর থাকে; প্রাণিকোষে তা ছোট বা অনেক সময় থাকে না।"],
      mito: ["মাইটোকন্ড্রিয়া", "খাদ্য ভেঙে শক্তি তৈরি করে, তাই একে কোষের শক্তিঘর বলে। উদ্ভিদ ও প্রাণী দুই কোষেই থাকে।"],
      centrosome: ["সেন্ট্রোসোম (প্রাণিকোষে)", "কোষ বিভাজনের সময় সাহায্য করে। উন্নত উদ্ভিদকোষে সাধারণত থাকে না।"]
    }
  },

  "c6-science-4": {
    title: "একটি সপুষ্পক উদ্ভিদের অংশ",
    intro: "গাছের যেকোনো অংশে চাপ দাও। “চালাও” চাপলে দেখবে মূল থেকে পানি কীভাবে পাতায় ওঠে।",
    animated: true,
    svg: `<svg viewBox="0 0 640 400" role="img" aria-label="সপুষ্পক উদ্ভিদ: মূল, কাণ্ড, পর্ব, পর্বমধ্য, মুকুল ও পাতা">
      <rect x="0" y="250" width="640" height="150" fill="#d8b98a"/><rect x="0" y="246" width="640" height="8" fill="#7a9c3a"/>
      <g data-part="taproot"><path d="M320 250 C318 300 322 340 320 385" stroke="#b08250" stroke-width="9" fill="none" stroke-linecap="round"/>
        ${[[320,280,270,310],[320,290,372,318],[320,320,285,350],[320,330,360,358]].map(([a,b,c,d]) => `<path d="M${a} ${b} Q${(a+c)/2} ${b+6} ${c} ${d}" stroke="#b08250" stroke-width="4" fill="none" stroke-linecap="round"/>`).join("")}</g>
      <g data-part="roothair">${Array.from({length: 8}, (_, i) => `<line x1="${316 + (i%2?8:0)}" y1="${348 + i*3}" x2="${300 + (i%2?40:0)}" y2="${344 + i*3}" stroke="#c9a06d" stroke-width="1.5"/>`).join("")}</g>
      <path d="M314 380 q6 14 12 0 z" fill="#8a5a2b" data-part="rootcap"/>
      <g data-part="stem"><path d="M320 250 L320 70" stroke="#4f8a2e" stroke-width="10" stroke-linecap="round"/></g>
      <g data-part="node">${[200,140].map(y => `<ellipse cx="320" cy="${y}" rx="9" ry="4" fill="#2f6b1f"/>`).join("")}</g>
      <rect x="306" y="146" width="28" height="50" fill="transparent" data-part="internode"/>
      <g data-part="bud"><path d="M320 62 q-9 -14 0 -26 q9 12 0 26z" fill="#6bb04a" stroke="#2f6b1f" stroke-width="1.5"/></g>
      <g data-part="axbud"><path d="M326 196 q8 -10 4 -18 q-8 6 -4 18z" fill="#8bc66a" stroke="#2f6b1f" stroke-width="1.2"/></g>
      <g data-part="leaf"><path d="M320 200 L380 186" stroke="#3f7323" stroke-width="3" data-part="petiole"/>
        <path d="M378 186 C410 150 480 150 520 176 C480 210 410 214 378 186 Z" fill="#78b84f" stroke="#2f6b1f" stroke-width="2"/>
        <path d="M378 186 L516 176 M420 184 l20 -16 M450 182 l20 -16 M480 180 l18 -14 M420 186 l20 14 M450 184 l20 14 M480 181 l18 12" stroke="#2f6b1f" stroke-width="1.3" fill="none" data-part="veins"/></g>
      <g data-part="leaf"><path d="M320 140 L262 126" stroke="#3f7323" stroke-width="3"/>
        <path d="M264 126 C232 92 162 94 124 120 C162 152 232 154 264 126 Z" fill="#78b84f" stroke="#2f6b1f" stroke-width="2"/>
        <path d="M264 126 L128 120" stroke="#2f6b1f" stroke-width="1.3"/></g>
      <g fill="#3a8fd6" opacity="0">${[0,1,2,3].map(i => `<circle cx="320" cy="370" r="5"><animate attributeName="cy" values="370;196" begin="d4go.begin+${i*0.5}s" dur="2s" fill="freeze"/><animate attributeName="cx" values="320;320;450" keyTimes="0;.85;1" begin="d4go.begin+${i*0.5}s" dur="2s" fill="freeze"/></circle>`).join("")}
        <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.85;1" begin="indefinite" dur="4s" fill="freeze" id="d4go"/></g>
      <g font-size="14" fill="#1e3a5f" font-weight="600">
        <text x="400" y="300">মূলরোম অঞ্চল</text><line x1="398" y1="296" x2="345" y2="352" stroke="#1e3a5f"/>
        <text x="400" y="390">মূলত্র</text><line x1="398" y1="386" x2="330" y2="385" stroke="#1e3a5f"/>
        <text x="200" y="208">পর্ব</text><line x1="230" y1="204" x2="310" y2="200" stroke="#1e3a5f"/>
        <text x="190" y="176">পর্বমধ্য</text><line x1="245" y1="172" x2="312" y2="172" stroke="#1e3a5f"/>
        <text x="350" y="40">শীর্ষমুকুল</text><text x="345" y="228">কাক্ষিক মুকুল</text>
        <text x="535" y="182">পত্রফলক</text><text x="360" y="160" font-size="12">পত্রবৃন্ত</text></g>
    </svg>`,
    start: ["d4go"],
    parts: {
      taproot: ["প্রধান মূল ও শাখামূল", "মাটির গভীরে যাওয়া মোটা মূল থেকে শাখামূল বের হয়। উদ্ভিদকে মাটিতে শক্ত করে আটকে রাখে।"],
      roothair: ["মূলরোম অঞ্চল", "অসংখ্য সরু মূলরোম মাটি থেকে পানি ও খনিজ লবণ শোষণ করে। “চালাও” চাপলে দেখবে পানি এখান থেকে ওপরে ওঠে।"],
      rootcap: ["মূলত্র (মূলটুপি)", "মূলের অগ্রভাগে টুপির মতো আবরণ। মাটির ঘষা থেকে নরম অগ্রভাগকে রক্ষা করে।"],
      stem: ["কাণ্ড", "শাখা, পাতা, ফুল ও ফল ধরে রাখে এবং মূল থেকে পানি পাতায় আর পাতার খাদ্য দেহের অন্য অংশে পরিবহন করে।"],
      node: ["পর্ব", "কাণ্ডের যে স্থান থেকে পাতা বের হয়।"],
      internode: ["পর্বমধ্য", "দুটি পর্বের মাঝখানের অংশ।"],
      bud: ["শীর্ষমুকুল", "কাণ্ডের মাথার মুকুল। এর বৃদ্ধিতে গাছ লম্বা হয়।"],
      axbud: ["কাক্ষিক মুকুল", "পাতা ও কাণ্ডের মাঝের কোণে থাকা মুকুল। এ থেকে শাখা বা ফুল জন্মায়।"],
      leaf: ["পাতা (পত্রফলক)", "পাতার চওড়া সবুজ অংশ। এখানে সালোকসংশ্লেষণে খাদ্য তৈরি হয় এবং রন্ধ্র দিয়ে গ্যাস বিনিময় ও প্রস্বেদন হয়।"],
      petiole: ["পত্রবৃন্ত (বোঁটা)", "পাতাকে কাণ্ডের সাথে যুক্ত রাখে এবং ফলককে আলোর দিকে মেলে ধরে।"],
      veins: ["শিরা ও উপশিরা", "পাতায় পানি পৌঁছে দেয় এবং তৈরি খাদ্য বের করে নেয়; পাতাকে কাঠামোও দেয়।"]
    }
  },

  "c6-science-5": {
    title: "সালোকসংশ্লেষণ: পাতার রান্নাঘর",
    intro: "“চালাও” চাপলে দেখবে কোন উপাদান পাতায় ঢোকে আর কোনটি বের হয়। যেকোনো চিহ্নে চাপ দিয়ে ব্যাখ্যা পড়ো।",
    animated: true,
    svg: `<svg viewBox="0 0 680 380" role="img" aria-label="সালোকসংশ্লেষণ: সূর্যের আলো, কার্বন ডাই-অক্সাইড ও পানি থেকে গ্লুকোজ ও অক্সিজেন">
      <defs><radialGradient id="d5s"><stop offset="0" stop-color="#fff6b0"/><stop offset="1" stop-color="#f5b82e"/></radialGradient>
      <marker id="d5a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="context-stroke"/></marker></defs>
      <rect x="0" y="0" width="680" height="300" fill="#eaf6ff"/><rect x="0" y="300" width="680" height="80" fill="#cfa977"/>
      <g data-part="sun"><circle cx="80" cy="70" r="40" fill="url(#d5s)"/>
        ${[0,45,90,135,180,225,270,315].map(a => `<line x1="80" y1="18" x2="80" y2="4" stroke="#f5b82e" stroke-width="4" stroke-linecap="round" transform="rotate(${a} 80 70)"/>`).join("")}</g>
      <g data-part="light">${[0,1,2].map(i => `<line x1="${125+i*8}" y1="${95+i*16}" x2="${305+i*6}" y2="${165+i*14}" stroke="#f5b82e" stroke-width="3" stroke-dasharray="10 8" marker-end="url(#d5a)"><animate attributeName="stroke-dashoffset" values="36;0" begin="d5go.begin" dur="0.8s" repeatCount="5"/></line>`).join("")}</g>
      <path d="M340 300 C338 240 342 200 340 150" stroke="#4f8a2e" stroke-width="9" fill="none"/>
      <g data-part="leaf"><path d="M340 180 C380 120 470 110 520 140 C480 200 400 215 340 180 Z" fill="#6fb34a" stroke="#2f6b1f" stroke-width="2.5"/>
        <path d="M342 178 L516 142" stroke="#2f6b1f" stroke-width="1.5"/>
        <text x="440" y="172" text-anchor="middle" font-size="13" font-weight="700" fill="#174a12">ক্লোরোফিল</text></g>
      <g data-part="co2"><text x="590" y="70" font-size="18" font-weight="700" fill="#555">CO₂</text>
        <path d="M585 80 C540 95 515 115 490 135" stroke="#6b7280" stroke-width="3" fill="none" stroke-dasharray="9 7" marker-end="url(#d5a)"><animate attributeName="stroke-dashoffset" values="32;0" begin="d5go.begin" dur="0.9s" repeatCount="4"/></path>
        <text x="560" y="40" font-size="12" fill="#555">বাতাস থেকে, রন্ধ্র দিয়ে</text></g>
      <g data-part="water"><text x="250" y="352" font-size="17" font-weight="700" fill="#1d5f91">পানি (H₂O)</text>
        <path d="M335 350 L335 205" stroke="#3a8fd6" stroke-width="3" stroke-dasharray="8 7" marker-end="url(#d5a)"><animate attributeName="stroke-dashoffset" values="30;0" begin="d5go.begin" dur="0.8s" repeatCount="5"/></path></g>
      <g data-part="o2"><text x="545" y="230" font-size="18" font-weight="700" fill="#0f8a6a">O₂</text>
        <path d="M480 190 C510 205 525 215 540 222" stroke="#0f8a6a" stroke-width="3" fill="none" stroke-dasharray="9 7" marker-end="url(#d5a)"><animate attributeName="stroke-dashoffset" values="0;-32" begin="d5go.begin" dur="0.9s" repeatCount="4"/></path>
        ${[0,1,2].map(i => `<circle cx="${560+i*14}" cy="215" r="5" fill="#bdf0df" stroke="#0f8a6a"><animate attributeName="cy" values="215;150" begin="d5go.begin+${0.6+i*0.4}s" dur="2s" fill="freeze"/><animate attributeName="opacity" values="1;0" begin="d5go.begin+${0.6+i*0.4}s" dur="2s" fill="freeze"/></circle>`).join("")}</g>
      <g data-part="glucose" opacity="0"><animate attributeName="opacity" values="0;0;1" keyTimes="0;.6;1" begin="indefinite" dur="3s" fill="freeze" id="d5go"/>
        <rect x="380" y="232" width="120" height="30" rx="15" fill="#fff3c4" stroke="#c28a12"/><text x="440" y="252" text-anchor="middle" font-size="15" font-weight="700" fill="#8a5a00">গ্লুকোজ তৈরি</text></g>
      <text x="340" y="374" text-anchor="middle" font-size="13" fill="#3b2a12">কার্বন ডাই-অক্সাইড + পানি → (আলো ও ক্লোরোফিল) → গ্লুকোজ + অক্সিজেন + পানি</text>
    </svg>`,
    start: ["d5go"],
    parts: {
      sun: ["সূর্য", "সালোকসংশ্লেষণের শক্তির উৎস। আলো ছাড়া উদ্ভিদ খাদ্য তৈরি করতে পারে না।"],
      light: ["সূর্যের আলো", "পাতার ক্লোরোফিল এই আলো শোষণ করে। আলোর শক্তি শেষে খাদ্যের মধ্যে রাসায়নিক শক্তি হিসেবে জমা হয়।"],
      leaf: ["পাতা ও ক্লোরোফিল", "পাতার কোষের ক্লোরোপ্লাস্টে সবুজ ক্লোরোফিল থাকে। এখানেই খাদ্য তৈরি হয়, তাই পাতাকে উদ্ভিদের রান্নাঘর বলে।"],
      co2: ["কার্বন ডাই-অক্সাইড", "বাতাস থেকে পাতার রন্ধ্র দিয়ে পাতায় ঢোকে এবং খাদ্য তৈরির কাঁচামাল হিসেবে ব্যবহৃত হয়।"],
      water: ["পানি", "মূলরোম মাটি থেকে পানি শোষণ করে; কাণ্ড বেয়ে তা পাতায় পৌঁছায়।"],
      o2: ["অক্সিজেন", "খাদ্য তৈরির সময় উপজাত হিসেবে অক্সিজেন বের হয়। এই অক্সিজেনই আমরা শ্বাসে নিই।"],
      glucose: ["গ্লুকোজ", "সালোকসংশ্লেষণে তৈরি সরল শর্করা। উদ্ভিদ এটি শক্তির জন্য ব্যবহার করে বা শ্বেতসার হিসেবে জমা রাখে।"]
    }
  }
});

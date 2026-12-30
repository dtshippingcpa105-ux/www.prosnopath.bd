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
  },
  "c6-science-6": {
    title: "চোখের ভেতরে আলোর পথ",
    intro: "“চালাও” চাপলে দেখবে বস্তু থেকে আলো কর্নিয়া, পিউপিল ও লেন্স পেরিয়ে রেটিনায় উল্টো প্রতিবিম্ব তৈরি করছে। যেকোনো অংশে চাপ দিয়ে তার কাজ পড়ো।",
    animated: true,
    svg: `<svg viewBox="0 0 680 360" role="img" aria-label="চোখের প্রস্থচ্ছেদ: সামনে কর্নিয়া, আইরিশ ও পিউপিল, তার পেছনে লেন্স ও সিলিয়ারি পেশি, ভেতরে রেটিনা, পেছনে অপটিক স্নায়ু; বাঁয়ে একটি গাছ থেকে আলোকরশ্মি লেন্স পেরিয়ে রেটিনায় উল্টো গাছ তৈরি করছে">
      <defs><radialGradient id="d6v" cx=".45" cy=".5"><stop offset="0" stop-color="#eef7ff"/><stop offset="1" stop-color="#cfe6f7"/></radialGradient>
      <marker id="d6a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#e8a317"/></marker></defs>
      <rect width="680" height="360" fill="#fbf7ff"/>
      <g data-part="object"><rect x="54" y="190" width="8" height="40" fill="#8a5a2b"/><path d="M58 120 L28 196 H88 Z" fill="#4f9a3a"/><text x="58" y="252" text-anchor="middle" font-size="13" font-weight="700" fill="#3b2a12">বস্তু</text></g>
      <g data-part="sclera"><circle cx="420" cy="180" r="140" fill="#fff" stroke="#9aa6b2" stroke-width="10"/></g>
      <g data-part="choroid"><circle cx="420" cy="180" r="130" fill="none" stroke="#b5476b" stroke-width="5" stroke-dasharray="560 260" transform="rotate(118 420 180)"/></g>
      <g data-part="retina"><circle cx="420" cy="180" r="124" fill="url(#d6v)" stroke="#e07a2f" stroke-width="5" stroke-dasharray="520 260" transform="rotate(122 420 180)"/></g>
      <g data-part="cornea"><path d="M285 115 Q250 180 285 245" fill="#dff1ff" stroke="#3a8fd6" stroke-width="4"/></g>
      <g data-part="iris"><rect x="294" y="118" width="14" height="44" rx="5" fill="#5b3a8a"/><rect x="294" y="198" width="14" height="44" rx="5" fill="#5b3a8a"/></g>
      <g data-part="pupil"><rect x="294" y="162" width="14" height="36" fill="#111"/><text x="300" y="276" text-anchor="middle" font-size="12" font-weight="700" fill="#111">পিউপিল</text><path d="M300 262 V202" stroke="#111" stroke-width="1"/></g>
      <g data-part="ciliary"><rect x="318" y="110" width="12" height="40" rx="5" fill="#e8a317"/><rect x="318" y="210" width="12" height="40" rx="5" fill="#e8a317"/></g>
      <g data-part="lens"><ellipse cx="330" cy="180" rx="20" ry="38" fill="#fff6c9" stroke="#c28a12" stroke-width="3"/></g>
      <g data-part="nerve"><path d="M556 168 C600 160 630 150 670 140 L670 214 C630 204 600 196 556 192 Z" fill="#f2c94c" stroke="#b8860b" stroke-width="2"/><text x="618" y="234" text-anchor="middle" font-size="12" font-weight="700" fill="#7a5a00">অপটিক স্নায়ু</text></g>
      <g data-part="rays" opacity="0"><animate attributeName="opacity" values="0;1" begin="indefinite" dur="0.6s" fill="freeze" id="d6go"/>
        <path d="M58 124 L330 172 L540 232" fill="none" stroke="#e8a317" stroke-width="3" stroke-dasharray="12 8" marker-end="url(#d6a)"><animate attributeName="stroke-dashoffset" values="40;0" begin="d6go.begin" dur="0.8s" repeatCount="6"/></path>
        <path d="M58 226 L330 188 L540 128" fill="none" stroke="#3a8fd6" stroke-width="3" stroke-dasharray="12 8" marker-end="url(#d6a)"><animate attributeName="stroke-dashoffset" values="40;0" begin="d6go.begin" dur="0.8s" repeatCount="6"/></path></g>
      <g data-part="image" opacity="0"><animate attributeName="opacity" values="0;0;1" keyTimes="0;.6;1" begin="d6go.begin" dur="2.5s" fill="freeze"/>
        <g transform="translate(538 180) scale(0.4 -0.4) translate(-58 -175)"><rect x="54" y="190" width="8" height="40" fill="#8a5a2b"/><path d="M58 120 L28 196 H88 Z" fill="#4f9a3a"/></g>
        <text x="520" y="290" text-anchor="middle" font-size="12" font-weight="700" fill="#a8340f">রেটিনায় উল্টো প্রতিবিম্ব</text></g>
      <text x="270" y="100" font-size="12" font-weight="700" fill="#1d5f91">কর্নিয়া</text><text x="352" y="104" font-size="12" font-weight="700" fill="#8a5a00">লেন্স</text>
      <text x="420" y="340" text-anchor="middle" font-size="12" font-weight="700" fill="#555">স্ক্লেরা (সাদা বাইরের স্তর)</text>
    </svg>`,
    start: ["d6go"],
    parts: {
      object: ["বস্তু", "বস্তু থেকে আসা বা প্রতিফলিত আলো চোখে ঢুকলেই আমরা বস্তুটি দেখি।"],
      sclera: ["স্ক্লেরা", "অক্ষিগোলকের বাইরের সাদা, শক্ত স্তর। চোখের আকৃতি রক্ষা করে; এর ভেতর দিয়ে আলো ঢোকে না।"],
      choroid: ["কোরয়েড", "স্ক্লেরার নিচের রঞ্জিত স্তর; এতে অনেক রক্তনালি থাকে, যা চোখে পুষ্টি জোগায়।"],
      retina: ["রেটিনা", "সবচেয়ে ভেতরের আলোক-সংবেদী স্তর। এখানে রড ও কোন কোষ আলো টের পায় আর প্রতিবিম্ব তৈরি হয়।"],
      cornea: ["কর্নিয়া", "স্ক্লেরার সামনের স্বচ্ছ চকচকে অংশ। এর ভেতর দিয়েই আলো প্রথম চোখে ঢোকে।"],
      iris: ["আইরিশ", "কর্নিয়ার পেছনের কালো (রঙিন) পর্দা। এর পেশি সংকুচিত-প্রসারিত হয়ে পিউপিল ছোট-বড় করে।"],
      pupil: ["পিউপিল বা চোখের মণি", "আইরিশের মাঝের ছিদ্র। বেশি আলোয় ছোট হয়, কম আলোয় বড় হয়।"],
      ciliary: ["সিলিয়ারি পেশি", "লেন্স এই পেশিতে আটকানো। সংকোচন-প্রসারণে লেন্সের বাঁক বদলায়, ফলে কাছে-দূরে দুই রকম বস্তুই স্পষ্ট দেখা যায়।"],
      lens: ["লেন্স", "দ্বি-উত্তল স্বচ্ছ অংশ। আলোকে বাঁকিয়ে রেটিনার ওপর ফেলে প্রতিবিম্ব তৈরি করে।"],
      nerve: ["অপটিক স্নায়ু", "রেটিনার খবর মস্তিষ্কে পৌঁছে দেয়। মস্তিষ্কই উল্টো প্রতিবিম্বকে সোজা করে বুঝিয়ে দেয়।"],
      rays: ["আলোকরশ্মি", "গাছের ওপরের অংশের আলো লেন্স পেরিয়ে রেটিনার নিচে, আর নিচের অংশের আলো ওপরে পড়ে — তাই প্রতিবিম্ব উল্টো হয়।"],
      image: ["রেটিনায় প্রতিবিম্ব", "রেটিনায় বস্তুর ছোট ও উল্টো প্রতিবিম্ব তৈরি হয়।"]
    }
  },
  "c6-science-7": {
    title: "কোন চামচ তাপ আগে পৌঁছায়?",
    intro: "গরম পানির বিকারে অ্যালুমিনিয়াম, কাচ ও প্লাস্টিকের চামচ। প্রতিটির হাতলে মোম দিয়ে একটি মুদ্রা লাগানো। “চালাও” চাপলে দেখবে কোন মুদ্রা আগে খসে পড়ে।",
    animated: true,
    svg: `<svg viewBox="0 0 680 380" role="img" aria-label="ত্রিপদী স্ট্যান্ডের ওপর পানিভর্তি বিকার, নিচে স্পিরিট ল্যাম্প; বিকারে তিনটি চামচ — অ্যালুমিনিয়াম, কাচ ও প্লাস্টিক; প্রতিটির হাতলের মাথায় মোমে আটকানো মুদ্রা, যা ক্রমানুসারে খসে পড়ে">
      <defs><linearGradient id="d7w" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#9fd3f5"/><stop offset="1" stop-color="#4a9fd8"/></linearGradient></defs>
      <rect width="680" height="380" fill="#fff8f0"/>
      <g data-part="lamp"><rect x="300" y="318" width="80" height="34" rx="8" fill="#7a8794"/><path d="M340 318 C326 296 336 284 340 270 C344 284 354 296 340 318Z" fill="#f39c3d"><animate attributeName="d" values="M340 318 C326 296 336 284 340 270 C344 284 354 296 340 318Z;M340 318 C328 298 334 282 340 266 C346 282 352 298 340 318Z;M340 318 C326 296 336 284 340 270 C344 284 354 296 340 318Z" dur="0.7s" repeatCount="indefinite"/></path></g>
      <path d="M250 262 H430 M262 262 L240 350 M418 262 L440 350" stroke="#555" stroke-width="5"/>
      <g data-part="beaker"><path d="M262 140 V258 H418 V140" fill="none" stroke="#6b7280" stroke-width="4"/><rect x="264" y="170" width="152" height="86" fill="url(#d7w)" opacity=".85"/>
        ${[0,1,2,3].map(i => `<circle cx="${290+i*36}" cy="246" r="4" fill="#fff" opacity=".8"><animate attributeName="cy" values="248;175" dur="${1.2+i*0.2}s" begin="${i*0.3}s" repeatCount="indefinite"/></circle>`).join("")}</g>
      ${[["al","অ্যালুমিনিয়াম","#9aa6b2",-32,"d7a",1.2],["gl","কাচ","#bfe6ef",0,"d7b",2.8],["pl","প্লাস্টিক","#e2553f",32,"d7c",4.6]].map(([k,n,c,dx,id,t]) => `
      <g data-part="${k}"><line x1="${340+dx*0.6}" y1="240" x2="${340+dx*3.6}" y2="70" stroke="${c}" stroke-width="10" stroke-linecap="round"/><ellipse cx="${340+dx*0.5}" cy="242" rx="11" ry="7" fill="${c}"/>
        <text x="${340+dx*3.6}" y="56" text-anchor="middle" font-size="13" font-weight="800" fill="#3b2a12">${n}</text>
        <g><animateTransform attributeName="transform" type="translate" values="0 0;0 0;0 120" keyTimes="0;.7;1" begin="d7go.begin+${t-0.9}s" dur="1.2s" fill="freeze" id="${id}"/><animate attributeName="opacity" values="1;1;0" keyTimes="0;.7;1" begin="d7go.begin+${t-0.9}s" dur="1.2s" fill="freeze"/>
          <ellipse cx="${340+dx*3.6}" cy="82" rx="10" ry="5" fill="#f7f1c7" stroke="#b8a24a"/><circle cx="${340+dx*3.6}" cy="90" r="11" fill="#e8b83a" stroke="#a47a12" stroke-width="2"/></g></g>`).join("")}
      <g data-part="order" opacity="0"><animate attributeName="opacity" values="0;1" begin="d7c.end" dur="0.5s" fill="freeze"/>
        <rect x="470" y="150" width="190" height="96" rx="12" fill="#fff" stroke="#c2562a" stroke-width="2"/>
        <text x="565" y="176" text-anchor="middle" font-size="14" font-weight="800" fill="#a8340f">মুদ্রা খসার ক্রম</text>
        <text x="565" y="200" text-anchor="middle" font-size="13" fill="#333">১. অ্যালুমিনিয়াম</text><text x="565" y="219" text-anchor="middle" font-size="13" fill="#333">২. কাচ</text><text x="565" y="238" text-anchor="middle" font-size="13" fill="#333">৩. প্লাস্টিক</text></g>
      <rect x="0" y="0" width="0" height="0"><animate attributeName="width" values="0;0" begin="indefinite" dur="0.1s" id="d7go"/></rect>
    </svg>`,
    start: ["d7go"],
    parts: {
      lamp: ["স্পিরিট ল্যাম্প", "তাপের উৎস। স্পিরিট দাহ্য, তাই ল্যাম্প সাবধানে জ্বালাতে ও নেভাতে হয়।"],
      beaker: ["গরম পানির বিকার", "পানি চামচগুলোর নিচের অংশে তাপ দেয়; সেই তাপ চামচের ভেতর দিয়ে হাতলের মাথায় মোমে পৌঁছায়।"],
      al: ["অ্যালুমিনিয়ামের চামচ", "ধাতু, তাই তাপ সুপরিবাহী। তাপ সবচেয়ে দ্রুত হাতলে পৌঁছায়, মোম আগে গলে, মুদ্রা সবার আগে খসে।"],
      gl: ["কাচের চামচ", "কাচ অ্যালুমিনিয়ামের চেয়ে কম কিন্তু প্লাস্টিকের চেয়ে বেশি তাপ পরিবহন করে, তাই এর মুদ্রা দ্বিতীয়।"],
      pl: ["প্লাস্টিকের চামচ", "প্লাস্টিক তাপের কুপরিবাহী; তাপ অনেক ধীরে আসে, মুদ্রা সবার শেষে খসে। তাই হাঁড়ির হাতল প্লাস্টিক বা কাঠের হয়।"],
      order: ["সিদ্ধান্ত", "তাপ পরিবাহিতা: অ্যালুমিনিয়াম > কাচ > প্লাস্টিক। থামা ঘড়ি দিয়ে প্রতিটি মুদ্রা খসার সময় মেপে খাতায় লিখে রাখো।"]
    }
  },
  "c6-science-8": {
    title: "পাতন যন্ত্র: লবণ-পানি থেকে বিশুদ্ধ পানি",
    intro: "“চালাও” চাপলে দেখবে ফ্লাস্কের পানি বাষ্প হয়ে শীতকে ঢুকছে, ঠান্ডা হয়ে ফোঁটা ফোঁটা পানি হয়ে গ্রাহক ফ্লাস্কে জমছে। প্রতিটি অংশে চাপ দিয়ে নাম ও কাজ পড়ো।",
    animated: true,
    svg: `<svg viewBox="0 0 680 380" role="img" aria-label="পাতন যন্ত্র: বাঁয়ে হিটারের ওপর লবণাক্ত পানিভর্তি গোলতলী ফ্লাস্ক ও তার মুখে থার্মোমিটার; সেখান থেকে হেলানো শীতক, যার বাইরের নলে ঠান্ডা পানি ঢোকে ও বের হয়; ডানে নিচে গ্রাহক ফ্লাস্কে বিশুদ্ধ পানির ফোঁটা জমছে">
      <rect width="680" height="380" fill="#f2fbf8"/>
      <g data-part="heater"><rect x="70" y="300" width="130" height="40" rx="6" fill="#4a5568"/><rect x="84" y="292" width="102" height="10" rx="4" fill="#e2553f"><animate attributeName="fill" values="#e2553f;#f39c3d;#e2553f" dur="1.2s" repeatCount="indefinite"/></rect><text x="135" y="326" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">হিটার</text></g>
      <g data-part="flask"><path d="M120 150 V190 C70 205 60 290 135 292 C210 290 200 205 150 190 V150 Z" fill="#fff" fill-opacity=".6" stroke="#6b7280" stroke-width="3"/>
        <path d="M78 245 C82 282 110 290 135 290 C160 290 190 282 192 245 Z" fill="#7cc4e8"/>
        ${[0,1,2].map(i => `<circle cx="${112+i*22}" cy="280" r="4" fill="#fff"><animate attributeName="cy" values="282;250" dur="0.9s" begin="${i*0.3}s" repeatCount="indefinite"/></circle>`).join("")}
        <text x="135" y="270" text-anchor="middle" font-size="11" font-weight="700" fill="#10466b">লবণ-পানি</text></g>
      <g data-part="thermo"><rect x="130" y="70" width="8" height="120" rx="4" fill="#fff" stroke="#6b7280" stroke-width="1.5"/><rect x="132" y="130" width="4" height="58" fill="#e2553f"><animate attributeName="y" values="160;110" begin="d8go.begin" dur="3s" fill="freeze"/><animate attributeName="height" values="28;78" begin="d8go.begin" dur="3s" fill="freeze"/></rect><text x="146" y="80" font-size="12" font-weight="700" fill="#a8340f">১০০°C</text></g>
      <g data-part="condenser"><path d="M152 168 L520 268" stroke="#9aa6b2" stroke-width="30" stroke-linecap="round" opacity=".55"/><path d="M152 168 L540 274" stroke="#6b7280" stroke-width="5"/>
        <path d="M190 160 V140 M470 238 V270" stroke="#3a8fd6" stroke-width="6"/><text x="196" y="134" font-size="11" font-weight="700" fill="#1d5f91">ঠান্ডা পানি বের হয়</text><text x="430" y="300" font-size="11" font-weight="700" fill="#1d5f91">ঠান্ডা পানি ঢোকে</text>
        <text x="330" y="196" text-anchor="middle" font-size="13" font-weight="800" fill="#334155" transform="rotate(15 330 196)">শীতক</text></g>
      <g data-part="steam" opacity="0"><animate attributeName="opacity" values="0;1" begin="d8go.begin+1s" dur="0.5s" fill="freeze"/>
        ${[0,1,2,3,4].map(i => `<circle r="5" fill="#fff" stroke="#9aa6b2"><animateMotion path="M152 168 L520 268" begin="d8go.begin+${1+i*0.5}s" dur="2.4s" repeatCount="6"/></circle>`).join("")}</g>
      <g data-part="receiver"><path d="M520 270 V300 C480 310 480 360 545 360 C610 360 610 310 570 300 V270" fill="#fff" fill-opacity=".6" stroke="#6b7280" stroke-width="3"/>
        <rect x="492" y="352" width="106" height="0" fill="#9bd7f0"><animate attributeName="height" values="0;0;0" begin="indefinite" dur="1s"/></rect>
        <path d="M494 352 Q545 358 596 352 L598 352 Z" fill="#9bd7f0"><animate attributeName="d" values="M494 352 Q545 358 596 352 L596 352 Z;M488 330 Q545 362 602 330 L602 352 Q545 362 488 352 Z" begin="d8go.begin+2s" dur="6s" fill="freeze"/></path>
        <circle cx="545" cy="282" r="4" fill="#3a8fd6" opacity="0"><animate attributeName="cy" values="282;330" begin="d8go.begin+2.2s" dur="0.8s" repeatCount="7"/><animate attributeName="opacity" values="1;1;0" begin="d8go.begin+2.2s" dur="0.8s" repeatCount="7"/></circle>
        <text x="545" y="378" text-anchor="middle" font-size="12" font-weight="700" fill="#0f5a7a">বিশুদ্ধ পানি</text></g>
      <rect width="0" height="0"><animate attributeName="width" values="0;0" begin="indefinite" dur="0.1s" id="d8go"/></rect>
    </svg>`,
    start: ["d8go"],
    parts: {
      heater: ["হিটার", "ফ্লাস্কে তাপ দেয়। হিটার না থাকলে স্পিরিট ল্যাম্প দিয়েও তাপ দেওয়া যায়।"],
      flask: ["গোলতলী ফ্লাস্ক", "এখানে লবণাক্ত পানি রাখা হয়। তাপে পানি বাষ্প হয়ে ওপরে ওঠে, লবণ ফ্লাস্কেই থেকে যায়।"],
      thermo: ["থার্মোমিটার", "তাপমাত্রা দেখায়। প্রায় ১০০° সেলসিয়াসে পানি ফুটে বাষ্প হয়।"],
      condenser: ["শীতক (condenser)", "ভেতরের সরু কাচের নলের চারপাশে ঠান্ডা পানি বয়ে বাষ্পকে শীতল করে আবার পানি বানায় — ঘনীভবন। ঠান্ডা পানি নিচ দিয়ে ঢোকে, ওপর দিয়ে বের হয়।"],
      steam: ["বাষ্প", "বাষ্পীভবনে তৈরি পানির বাষ্প শীতকের নল দিয়ে এগোয়।"],
      receiver: ["গ্রাহক ফ্লাস্ক", "ঘনীভূত বিশুদ্ধ পানি ফোঁটায় ফোঁটায় এখানে জমে। পাতন = বাষ্পীভবন + ঘনীভবন। গোলতলী ফ্লাস্কের পানি তিন-চতুর্থাংশ কমলে তাপ দেওয়া বন্ধ করতে হয়।"]
    }
  },
  "c6-science-9": {
    title: "দর্পণে প্রতিফলনের নিয়ম",
    intro: "“চালাও” চাপলে টর্চের আলো দর্পণে পড়ে ফিরে যাবে। আপতন কোণ ও প্রতিফলন কোণ দুটিই অভিলম্বের সাথে মাপা — দেখো দুটি সমান।",
    animated: true,
    svg: `<svg viewBox="0 0 680 360" role="img" aria-label="অনুভূমিক সমতল দর্পণের ওপর একটি খাড়া অভিলম্ব; বাঁ দিক থেকে আপতিত রশ্মি ৫০ ডিগ্রি আপতন কোণে দর্পণে পড়ে ডান দিকে ৫০ ডিগ্রি প্রতিফলন কোণে ফিরে যায়; পাশে একটি পেরিস্কোপের ছোট চিত্র">
      <defs><marker id="d9a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="context-stroke"/></marker></defs>
      <rect width="680" height="360" fill="#f3f6ff"/>
      <g data-part="mirror"><rect x="60" y="280" width="400" height="12" fill="#b9d6f2" stroke="#3b6fd1" stroke-width="2"/>${Array.from({length:20}, (_,i) => `<line x1="${66+i*20}" y1="292" x2="${56+i*20}" y2="306" stroke="#3b6fd1" stroke-width="2"/>`).join("")}<text x="100" y="326" font-size="13" font-weight="700" fill="#1f3a6e">সমতল দর্পণ</text></g>
      <g data-part="normal"><line x1="260" y1="60" x2="260" y2="280" stroke="#555" stroke-width="2" stroke-dasharray="8 6"/><text x="268" y="70" font-size="13" font-weight="700" fill="#333">অভিলম্ব</text></g>
      <g data-part="torch"><g transform="translate(78 54) rotate(40)"><rect x="-10" y="-14" width="56" height="28" rx="6" fill="#4a5568"/><rect x="44" y="-18" width="14" height="36" rx="4" fill="#f2c94c"/></g></g>
      <g data-part="incident"><path d="M104 96 L260 280" stroke="#e2553f" stroke-width="4" stroke-dasharray="14 8" marker-end="url(#d9a)"><animate attributeName="stroke-dashoffset" values="44;0" begin="indefinite" dur="0.7s" repeatCount="8" id="d9go"/></path><text x="120" y="160" font-size="13" font-weight="700" fill="#a8340f">আপতিত রশ্মি</text></g>
      <g data-part="reflected" opacity="0"><animate attributeName="opacity" values="0;1" begin="d9go.begin+0.6s" dur="0.4s" fill="freeze"/><path d="M260 280 L416 96" stroke="#2f8f83" stroke-width="4" stroke-dasharray="14 8" marker-end="url(#d9a)"><animate attributeName="stroke-dashoffset" values="44;0" begin="d9go.begin+0.6s" dur="0.7s" repeatCount="8"/></path><text x="350" y="160" font-size="13" font-weight="700" fill="#1f6b62">প্রতিফলিত রশ্মি</text></g>
      <g data-part="angles"><path d="M260 210 A70 70 0 0 0 206 235" fill="none" stroke="#e2553f" stroke-width="3"/><text x="214" y="206" font-size="14" font-weight="800" fill="#a8340f">৫০°</text>
        <path d="M260 210 A70 70 0 0 1 314 235" fill="none" stroke="#2f8f83" stroke-width="3"/><text x="280" y="206" font-size="14" font-weight="800" fill="#1f6b62">৫০°</text>
        <rect x="150" y="18" width="220" height="30" rx="15" fill="#fff" stroke="#3b6fd1"/><text x="260" y="38" text-anchor="middle" font-size="14" font-weight="800" fill="#1f3a6e">আপতন কোণ = প্রতিফলন কোণ</text></g>
      <g data-part="periscope" transform="translate(520 40)"><rect x="40" y="0" width="40" height="260" fill="#e7d3b5" stroke="#8a5a2b" stroke-width="3"/><rect x="0" y="0" width="40" height="40" fill="#e7d3b5" stroke="#8a5a2b" stroke-width="3"/><rect x="80" y="220" width="40" height="40" fill="#e7d3b5" stroke="#8a5a2b" stroke-width="3"/>
        <line x1="44" y1="4" x2="76" y2="36" stroke="#3b6fd1" stroke-width="5"/><line x1="44" y1="224" x2="76" y2="256" stroke="#3b6fd1" stroke-width="5"/>
        <path d="M-20 20 H60 V240 H140" fill="none" stroke="#e8a317" stroke-width="2.5" stroke-dasharray="6 5"/>
        <text x="60" y="290" text-anchor="middle" font-size="12" font-weight="700" fill="#5b3a1a">পেরিস্কোপ (৪৫°)</text></g>
    </svg>`,
    start: ["d9go"],
    parts: {
      mirror: ["সমতল দর্পণ", "মসৃণ ও চকচকে তল, তাই এখানে নিয়মিত প্রতিফলন হয় এবং স্পষ্ট প্রতিবিম্ব তৈরি হয়।"],
      normal: ["অভিলম্ব", "যে বিন্দুতে আলো পড়ে, সেখানে দর্পণের ওপর ৯০° কোণে আঁকা রেখা। কোণগুলো এর সাথেই মাপা হয়।"],
      torch: ["টর্চ", "আলোর উৎস। টর্চ সরালে আপতন কোণ বদলায়, আর প্রতিফলিত আলো সমান কোণে অন্য দিকে সরে যায়।"],
      incident: ["আপতিত রশ্মি", "যে রশ্মি দর্পণে এসে পড়ে। এটি অভিলম্বের সাথে যে কোণ করে, তা আপতন কোণ (এখানে ৫০°)।"],
      reflected: ["প্রতিফলিত রশ্মি", "দর্পণ থেকে ফিরে যাওয়া রশ্মি। অভিলম্বের সাথে এর কোণ প্রতিফলন কোণ (৫০°)।"],
      angles: ["প্রতিফলনের নিয়ম", "আপতন কোণ = প্রতিফলন কোণ। আলো অভিলম্ব বরাবর পড়লে দুটিই ০°, আলো একই পথে ফেরে। দর্পণের তলের সাথে কোণ মাপলে ৯০° থেকে বিয়োগ করতে হবে।"],
      periscope: ["পেরিস্কোপ", "দুটি সমতল দর্পণ টিউবের দেয়ালের সাথে ৪৫° কোণে ও পরস্পর সমান্তরাল। আলো দুবার প্রতিফলিত হয়ে বাধার ওপাশের দৃশ্য চোখে আনে।"]
    }
  },
  "c6-science-10": {
    title: "দূরত্ব বনাম সরণ: আনিলার হাঁটা",
    intro: "“চালাও” চাপলে আনিলা দক্ষিণে ১০ মিটার গিয়ে উত্তরে ৪ মিটার ফিরবে। দেখো, মোট পথ (দূরত্ব) আর শুরু থেকে শেষ পর্যন্ত সোজা দূরত্ব (সরণ) কেন আলাদা।",
    animated: true,
    svg: `<svg viewBox="0 0 680 320" role="img" aria-label="একটি সোজা রাস্তায় ১ মিটার পরপর দাগ; আনিলা শূন্য বিন্দু থেকে ডানে দক্ষিণ দিকে ১০ মিটার যায়, তারপর ৪ মিটার বাঁয়ে উত্তরে ফেরে; ওপরে দূরত্ব ১৪ মিটার আর নিচে সরণ ৬ মিটার দেখানো">
      <defs><marker id="d10a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="context-stroke"/></marker></defs>
      <rect width="680" height="320" fill="#f7fbef"/>
      <g data-part="road"><rect x="40" y="170" width="600" height="34" fill="#cfd6dd"/>${Array.from({length:11}, (_,i) => `<line x1="${60+i*56}" y1="170" x2="${60+i*56}" y2="204" stroke="#fff" stroke-width="2"/><text x="${60+i*56}" y="222" text-anchor="middle" font-size="12" fill="#333">${["০","১","২","৩","৪","৫","৬","৭","৮","৯","১০"][i]}</text>`).join("")}
        <text x="50" y="250" font-size="13" font-weight="700" fill="#1f3a6e">← উত্তর</text><text x="630" y="250" text-anchor="end" font-size="13" font-weight="700" fill="#1f3a6e">দক্ষিণ →</text></g>
      <g data-part="start"><circle cx="60" cy="187" r="9" fill="#3b6fd1"/><text x="60" y="160" text-anchor="middle" font-size="12" font-weight="700" fill="#1f3a6e">শুরু</text></g>
      <g data-part="walker"><g><animateTransform attributeName="transform" type="translate" values="0 0;560 0;336 0" keyTimes="0;.7;1" begin="indefinite" dur="6s" fill="freeze" id="d10go"/>
        <circle cx="60" cy="132" r="10" fill="#c08457"/><path d="M60 142 V164 M60 150 L48 158 M60 150 L72 158 M60 164 L50 178 M60 164 L70 178" stroke="#7a4fb3" stroke-width="5" stroke-linecap="round"/></g></g>
      <g data-part="distance" opacity="0"><animate attributeName="opacity" values="0;1" begin="d10go.end" dur="0.5s" fill="freeze"/>
        <path d="M60 96 H620" stroke="#e2553f" stroke-width="3" marker-end="url(#d10a)"/><path d="M620 110 H396" stroke="#e2553f" stroke-width="3" marker-end="url(#d10a)"/>
        <rect x="190" y="40" width="300" height="34" rx="17" fill="#fff" stroke="#e2553f" stroke-width="2"/><text x="340" y="63" text-anchor="middle" font-size="15" font-weight="800" fill="#a8340f">দূরত্ব = ১০ + ৪ = ১৪ মিটার</text></g>
      <g data-part="displacement" opacity="0"><animate attributeName="opacity" values="0;1" begin="d10go.end+0.6s" dur="0.5s" fill="freeze"/>
        <path d="M60 266 H396" stroke="#2f8f83" stroke-width="5" marker-end="url(#d10a)"/>
        <rect x="120" y="276" width="340" height="34" rx="17" fill="#fff" stroke="#2f8f83" stroke-width="2"/><text x="290" y="299" text-anchor="middle" font-size="15" font-weight="800" fill="#1f6b62">সরণ = ১০ − ৪ = ৬ মিটার (দক্ষিণে)</text></g>
    </svg>`,
    start: ["d10go"],
    parts: {
      road: ["সোজা রাস্তা", "প্রতি দাগ ১ মিটার। শূন্য থেকে ডানে গেলে দক্ষিণ, বাঁয়ে গেলে উত্তর।"],
      start: ["শুরুর বিন্দু (প্রসঙ্গ-কাঠামো)", "এই বিন্দুর সাপেক্ষেই আনিলার অবস্থান মাপা হচ্ছে।"],
      walker: ["আনিলা", "প্রথমে দক্ষিণে ১০ মিটার, তারপর উল্টো দিকে উত্তরে ৪ মিটার হাঁটে।"],
      distance: ["দূরত্ব", "দিক না দেখে মোট যতটুকু পথ হাঁটা হলো: ১০ + ৪ = ১৪ মিটার।"],
      displacement: ["সরণ", "শুরু থেকে শেষ অবস্থান পর্যন্ত নির্দিষ্ট দিকে সোজা দূরত্ব: ১০ − ৪ = ৬ মিটার দক্ষিণে। ১৪ সেকেন্ডে হাঁটলে দ্রুতি ১ মি/সে, কিন্তু বেগ ৬ ÷ ১৪ ≈ ০.৪৩ মি/সে দক্ষিণে।"]
    }
  }
});

// ৬ষ্ঠ শ্রেণি বাংলাদেশ ও বিশ্বপরিচয়: নোটের জন্য প্রশ্নপাঠের নিজস্ব আঁকা চলমান ও ছোঁয়া-যায় এমন চিত্র (SVG)।
window.NOTE_DIAGRAMS = Object.assign(window.NOTE_DIAGRAMS || {}, {
  "c6-bgs-1": {
    title: "সমাজ বিকাশের ছয় ধাপ",
    intro: "“চালাও” চাপলে আদিম সমাজ থেকে আজকের সমাজ পর্যন্ত ধাপগুলো একে একে জ্বলে উঠবে। যেকোনো ধাপে চাপ দিলে তার পরিচয় দেখাবে।",
    animated: true,
    svg: `<svg viewBox="0 0 800 440" role="img" aria-label="সমাজ বিকাশের ছয়টি ধাপ সিঁড়ির মতো: শিকার ও সংগ্রহ, উদ্যান কৃষি, পশুপালন, কৃষি, শিল্প, তথ্য">
      <rect width="800" height="440" rx="18" fill="#f4f8fb"/>
      ${[["hunt","শিকার ও","সংগ্রহ","#a16207","#fef3c7"],["garden","উদ্যান","কৃষি","#4d7c0f","#ecfccb"],["herd","পশুপালন","","#b45309","#ffedd5"],["farm","কৃষি","","#15803d","#dcfce7"],["industry","শিল্প","","#475569","#e2e8f0"],["info","জ্ঞান ও","তথ্য","#1d4ed8","#dbeafe"]].map(([p,a,b,s,f],i)=>{const x=16+i*129,y=290-i*38;return `<g data-part="${p}"><rect x="${x}" y="${y}" width="123" height="${430-y}" rx="10" fill="${f}" stroke="${s}" stroke-width="3"/><rect x="${x}" y="${y}" width="123" height="${430-y}" rx="10" fill="${s}" opacity="0"><animate id="b1s${i}" attributeName="opacity" values="0;.45;0" begin="indefinite" dur=".9s"/></rect><circle cx="${x+22}" cy="${y+22}" r="14" fill="${s}"/><text x="${x+22}" y="${y+28}" text-anchor="middle" font-size="17" font-weight="700" fill="#fff">${"১২৩৪৫৬"[i]}</text><text x="${x+61}" y="${y+64}" text-anchor="middle" font-size="19" font-weight="700" fill="#1e293b">${a}</text><text x="${x+61}" y="${y+88}" text-anchor="middle" font-size="19" font-weight="700" fill="#1e293b">${b}</text></g>`;}).join("")}
      <g data-part="hunt"><path d="M44 278 L104 214" stroke="#78350f" stroke-width="6" stroke-linecap="round"/><path d="M98 208 l22 -12 l-10 23z" fill="#64748b" stroke="#334155" stroke-width="2"/></g>
      <g data-part="garden"><path d="M206 246 v-34" stroke="#4d7c0f" stroke-width="5"/><path d="M206 222 q-24 -4 -26 -24 q24 0 26 24z M206 214 q22 -6 24 -26 q-24 2 -24 26z" fill="#65a30d"/><path d="M176 246 h62" stroke="#78350f" stroke-width="6" stroke-linecap="round"/></g>
      <g data-part="herd"><ellipse cx="334" cy="180" rx="28" ry="16" fill="#fff" stroke="#78350f" stroke-width="3"/><circle cx="364" cy="168" r="10" fill="#d6a77a" stroke="#78350f" stroke-width="3"/><path d="M318 194 v14 M332 196 v12 M348 194 v14" stroke="#78350f" stroke-width="5"/></g>
      <g data-part="farm"><path d="M430 168 h62" stroke="#78350f" stroke-width="5"/><path d="M448 130 q6 26 -8 38 l22 0z" fill="#92400e"/><path d="M448 140 l42 -12" stroke="#78350f" stroke-width="6" stroke-linecap="round"/>${[470,482,494].map(x=>`<path d="M${x} 168 v-22" stroke="#ca8a04" stroke-width="4"/><circle cx="${x}" cy="143" r="4" fill="#eab308"/>`).join("")}</g>
      <g data-part="industry"><path d="M560 132 v-34 l20 14 v-14 l20 14 v-34 h14 v54z" fill="#64748b" stroke="#334155" stroke-width="3" stroke-linejoin="round"/><circle cx="610" cy="66" r="7" fill="#cbd5e1"/><circle cx="620" cy="54" r="10" fill="#cbd5e1"/></g>
      <g data-part="info"><rect x="686" y="40" width="58" height="38" rx="5" fill="#1e3a8a"/><rect x="691" y="45" width="48" height="28" rx="2" fill="#93c5fd"/><path d="M678 88 h74" stroke="#1e3a8a" stroke-width="7" stroke-linecap="round"/></g>
      <text x="24" y="40" font-size="21" font-weight="700" fill="#1e3a5f">ছবির ধাপে চাপ দাও</text><text x="24" y="70" font-size="16" fill="#475569">১–৩: যাযাবর জীবন · ৪ থেকে: স্থায়ী বসতি</text>
    </svg>`,
    start: ["b1s0", "b1s1@0.8", "b1s2@1.6", "b1s3@2.4", "b1s4@3.2", "b1s5@4"],
    parts: {
      hunt: ["শিকার ও সংগ্রহভিত্তিক সমাজ", "মানব সমাজের আদিমতম রূপ। গুহা ও বনে বাস, পাথরের হাতিয়ার, খাবারের খোঁজে ঘুরে বেড়ানো।"],
      garden: ["উদ্যান কৃষিভিত্তিক সমাজ", "মেয়েদের হাতে কৃষির শুরু। লাঠি বা পশুর শিং দিয়ে মাটি চিরে বীজ ফেলা হতো; জীবন তখনও যাযাবর।"],
      herd: ["পশুপালন সমাজ", "প্রথম পোষ মানে কুকুর, পরে গরু-ছাগল-ভেড়া। মুদ্রা ছিল না, দ্রব্য বিনিময় হতো।"],
      farm: ["কৃষিভিত্তিক সমাজ", "লাঙল ও বলদে উৎপাদন বাড়ে। স্থায়ী বসতি ও উদ্বৃত্ত ফসল থেকে ব্যবসা ও নগরের জন্ম।"],
      industry: ["শিল্পভিত্তিক সমাজ", "আঠারো শতকে ইংল্যান্ডে বাষ্পীয় ইঞ্জিন দিয়ে শুরু। কারখানা, রেল ও জাহাজ জীবন বদলে দেয়।"],
      info: ["শিল্পবিপ্লব-পরবর্তী সমাজ", "ভিত্তি জ্ঞান ও তথ্য। কম্পিউটার, ইন্টারনেট ও মোবাইল ফোনে পৃথিবী যেন একটি গ্রাম।"]
    }
  },
  "c6-bgs-2": {
    title: "বাংলার ইতিহাসের সময়রেখা",
    intro: "“চালাও” চাপলে লাল বিন্দুটি প্রাচীন যুগ থেকে ১৯৭১ পর্যন্ত এগোবে। যেকোনো যুগে চাপ দিলে তার মূল কথা দেখাবে।",
    animated: true,
    svg: `<svg viewBox="0 0 800 400" role="img" aria-label="সময়রেখা: পুণ্ড্রনগর, শশাঙ্ক, পাল, সেন, সুলতানি, মোগল, ইংরেজ, পাকিস্তান, বাংলাদেশ">
      <rect width="800" height="400" rx="18" fill="#fbf7ef"/>
      <path d="M60 110 H740 M740 110 q44 0 44 86 q0 86 -44 86 M740 282 H60" fill="none" stroke="#d6c7a8" stroke-width="14" stroke-linecap="round"/>
      ${[["pundra",70,110,"পুণ্ড্রনগর","খ্রি.পূ. ৪র্থ শতক","#92400e"],["shashanka",235,110,"শশাঙ্ক","৭ম শতক","#b45309"],["pal",400,110,"পাল বংশ","প্রায় ৪০০ বছর","#a16207"],["sen",565,110,"সেন বংশ","১২০৪ পর্যন্ত","#4d7c0f"],["sultan",725,110,"সুলতানি","১৩৩৮–১৫৩৮","#0f766e"],["mughal",725,282,"মোগল","১৬১০–১৭৫৭","#0369a1"],["british",510,282,"ইংরেজ শাসন","১৭৫৭–১৯৪৭","#4338ca"],["pakistan",295,282,"পাকিস্তান আমল","১৯৪৭–১৯৭১","#7e22ce"]].map(([p,x,y,a,b,c])=>`<g data-part="${p}"><circle cx="${x}" cy="${y}" r="24" fill="#fff" stroke="${c}" stroke-width="6"/><circle cx="${x}" cy="${y}" r="9" fill="${c}"/><text x="${x}" y="${y+52}" text-anchor="middle" font-size="18" font-weight="700" fill="${c}">${a}</text><text x="${x}" y="${y+74}" text-anchor="middle" font-size="14" fill="#475569">${b}</text></g>`).join("")}
      <g data-part="bd"><rect x="26" y="254" width="92" height="56" rx="6" fill="#006a4e"/><circle cx="67" cy="282" r="18" fill="#f42a41"/><text x="72" y="338" text-anchor="middle" font-size="18" font-weight="700" fill="#006a4e">বাংলাদেশ</text><text x="72" y="360" text-anchor="middle" font-size="14" fill="#475569">১৯৭১</text></g>
      <circle r="11" cx="0" cy="0" fill="#dc2626" stroke="#fff" stroke-width="3" opacity="0"><animate attributeName="opacity" to="1" begin="b2go.begin" dur=".1s" fill="freeze"/><animateMotion id="b2go" begin="indefinite" dur="7s" fill="freeze" path="M70 74 H740 q44 0 44 122 q0 50 -44 50 H130"/></circle>
      <text x="28" y="42" font-size="21" font-weight="700" fill="#5b3a14">প্রাচীন যুগ → মধ্যযুগ → ঔপনিবেশিক যুগ → স্বাধীনতা</text>
    </svg>`,
    start: ["b2go"],
    parts: {
      pundra: ["পুণ্ড্রনগর (মহাস্থানগড়)", "বগুড়ার প্রাচীন নগর। এখানকার শিলালিপি মৌর্য যুগের বলে মনে করা হয়।"],
      shashanka: ["শশাঙ্ক", "গৌড়ের প্রতাপশালী শাসক, উপাধি গৌড়েশ্বর। তাঁর মৃত্যুর পর আসে মাৎস্যন্যায়।"],
      pal: ["পাল বংশ", "প্রতিষ্ঠাতা গোপাল। পাহাড়পুর মহাবিহার, চর্যাপদ ও রামচরিত এ যুগের।"],
      sen: ["সেন বংশ", "বিজয় সেন, বল্লাল সেন ও লক্ষণ সেন। ১২০৪ সালে বখতিয়ার খলজির কাছে লক্ষণ সেন পরাজিত হন।"],
      sultan: ["স্বাধীন সুলতানি আমল", "ইলিয়াস শাহী ও হোসেন শাহী বংশ। প্রায় দুইশ বছর বাংলা স্বাধীন ছিল।"],
      mughal: ["মোগল আমল", "১৬১০ সালে ইসলাম খান চিশতি বাংলা দখল করেন; বাংলা হয় মোগলদের সুবা।"],
      british: ["ইংরেজ শাসন", "পলাশির যুদ্ধ (১৭৫৭) দিয়ে শুরু, ১৯৪৭ সালে শেষ। ১৮৫৭ সালে সিপাহী বিপ্লব।"],
      pakistan: ["পাকিস্তান আমল", "আজকের বাংলাদেশ তখন পূর্ব পাকিস্তান; শাসনক্ষমতা ছিল পশ্চিম পাকিস্তানিদের হাতে।"],
      bd: ["স্বাধীন বাংলাদেশ", "নয় মাসের মুক্তিযুদ্ধের পর ১৬ই ডিসেম্বর ১৯৭১ বিজয় অর্জিত হয়।"]
    }
  },
  "c6-bgs-3": {
    title: "সংস্কৃতির বরফখণ্ড: যা দেখি, যা দেখি না",
    intro: "পানির ওপরের অংশ চোখে দেখা যায়, নিচের অংশ দেখা যায় না; সংস্কৃতিও তেমন। “চালাও” চাপলে লুকানো অংশ ভেসে উঠবে। যেকোনো ঘরে চাপ দাও।",
    animated: true,
    svg: `<svg viewBox="0 0 800 500" role="img" aria-label="বরফখণ্ড: পানির ওপরে বস্তুগত উপাদান ঘরবাড়ি, পোশাক, খাবার, নকশিকাঁথা; নিচে অবস্তুগত উপাদান ভাষা, বিশ্বাস, মূল্যবোধ, সংগীত, জ্ঞান">
      <defs><linearGradient id="d3sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fb7dd"/><stop offset="1" stop-color="#1f5f8f"/></linearGradient></defs>
      <rect width="800" height="500" rx="18" fill="#eaf6fc"/><path d="M0 210 H800 V482 q0 18 -18 18 H18 q-18 0 -18 -18z" fill="url(#d3sea)"/>
      <path d="M232 210 L292 92 L372 118 L430 34 L516 104 L574 210z" fill="#fff" stroke="#9cc6dc" stroke-width="4" stroke-linejoin="round"/>
      <path d="M150 210 H656 L700 312 L590 458 L400 484 L224 452 L104 318z" fill="#cfeaf7" stroke="#8fc3de" stroke-width="4" stroke-linejoin="round" opacity=".92"/>
      <path d="M0 210 q25 -10 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0" fill="none" stroke="#fff" stroke-width="4" opacity=".8"/>
      <text x="26" y="44" font-size="21" font-weight="700" fill="#14507a">বস্তুগত (দেখা যায়)</text><text x="26" y="246" font-size="21" font-weight="700" fill="#fff">অবস্তুগত</text><text x="26" y="270" font-size="16" fill="#fff">(দেখা যায় না)</text>
      ${[["cloth",434,88,"পোশাক"],["food",368,136,"খাবার"],["kantha",496,136,"নকশিকাঁথা"],["house",420,182,"ঘরবাড়ি"]].map(([p,x,y,t])=>`<g data-part="${p}"><rect x="${x-56}" y="${y-16}" width="112" height="32" rx="16" fill="#fde68a" stroke="#d97706" stroke-width="2.5"/><text x="${x}" y="${y+6}" text-anchor="middle" font-size="17" font-weight="700" fill="#5b3a14">${t}</text></g>`).join("")}
      <g opacity="1"><animate id="b3up" attributeName="opacity" from="0" to="1" begin="indefinite" dur="1.8s" fill="freeze"/>
      ${[["lang",280,302,"ভাষা"],["belief",426,302,"বিশ্বাস"],["value",572,302,"মূল্যবোধ"],["music",280,378,"সংগীত"],["know",426,378,"জ্ঞান"],["taste",566,378,"রুচিবোধ"]].map(([p,x,y,t])=>`<g data-part="${p}"><rect x="${x-60}" y="${y-22}" width="120" height="44" rx="22" fill="#1d4e75" stroke="#fff" stroke-width="2.5"/><text x="${x}" y="${y+7}" text-anchor="middle" font-size="19" font-weight="700" fill="#fff">${t}</text></g>`).join("")}</g>
    </svg>`,
    start: ["b3up"],
    parts: {
      cloth: ["পোশাক", "বস্তুগত উপাদান। প্রযুক্তি বদলালে শাড়ির রং, নকশা ও পরার ধরনও বদলায়।"],
      house: ["ঘরবাড়ি", "ঘর চোখে দেখা যায়, তাই বস্তুগত। কিন্তু ঘর তৈরির জ্ঞান ও কৌশল অবস্তুগত।"],
      food: ["খাবার", "ভাত-মাছ বা পিঠা দেখা যায় ও খাওয়া যায়, তাই বস্তুগত উপাদান।"],
      kantha: ["নকশিকাঁথা", "কাপড় ও সুতার তৈরি বস্তুগত উপাদান, কিন্তু নকশায় ফুটে ওঠে শিল্পীর মনের ভাবনা।"],
      lang: ["ভাষা", "শোনা ও বলা যায়, ধরা যায় না। বাংলা ভাষায় নানা ভাষা পরিবারের প্রভাব আছে।"],
      belief: ["বিশ্বাস", "ধর্মীয় ও সামাজিক বিশ্বাস মানুষের মনে থাকে, আচরণে প্রকাশ পায়।"],
      value: ["মূল্যবোধ", "কোনটি ভালো, কোনটি মন্দ সে বোধ। বড়দের সম্মান করা এর উদাহরণ।"],
      music: ["সংগীত", "ভাটিয়ালি, ভাওয়াইয়া বা বাউল গানের সুর অবস্তুগত; বাজানোর একতারাটি বস্তুগত।"],
      know: ["জ্ঞান", "চাষ, রান্না বা নৌকা বানানোর কৌশল। দেখা যায় না, কিন্তু এর ফল দেখা যায়।"],
      taste: ["রুচিবোধ", "কী সুন্দর লাগে, কীভাবে সাজাতে ভালো লাগে, সেই বোধ নকশা ও পোশাকে প্রকাশ পায়।"]
    }
  },
  "c6-bgs-4": {
    title: "গ্রাম ও শহর: দেওয়া-নেওয়ার চক্র",
    intro: "“চালাও” চাপলে দেখবে গ্রাম থেকে কী শহরে যায় আর শহর থেকে কী গ্রামে আসে। যেকোনো অংশে চাপ দাও।",
    animated: true,
    svg: `<svg viewBox="0 0 800 440" role="img" aria-label="গ্রাম থেকে শহরে খাদ্য, কাঁচামাল ও শ্রমিক; শহর থেকে গ্রামে শিল্পপণ্য, কাজ ও সেবা; নিচে অর্থনীতির চার খাত ও রেমিট্যান্স">
      <rect width="800" height="440" rx="18" fill="#f3faf4"/>
      <g data-part="village"><rect x="24" y="70" width="196" height="220" rx="18" fill="#dcfce7" stroke="#15803d" stroke-width="4"/><path d="M62 176 L112 134 L162 176z" fill="#b45309" stroke="#78350f" stroke-width="3" stroke-linejoin="round"/><rect x="74" y="176" width="76" height="50" fill="#fcd9a5" stroke="#78350f" stroke-width="3"/><rect x="102" y="192" width="20" height="34" fill="#78350f"/><rect x="182" y="170" width="9" height="56" fill="#78350f"/><circle cx="186" cy="156" r="24" fill="#22a355" stroke="#166534" stroke-width="3"/>${[40,54,68,150,166].map(x=>`<path d="M${x} 244 v-14" stroke="#65a30d" stroke-width="4"/>`).join("")}<path d="M36 246 h172" stroke="#15803d" stroke-width="5" stroke-linecap="round"/><text x="122" y="277" text-anchor="middle" font-size="23" font-weight="700" fill="#14532d">গ্রাম</text></g>
      <g data-part="city"><rect x="580" y="70" width="196" height="220" rx="18" fill="#e0e7ff" stroke="#4338ca" stroke-width="4"/>${[[606,136,42,108],[656,104,46,140],[710,152,42,92]].map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#818cf8" stroke="#3730a3" stroke-width="3"/>${[0,1,2].map(r=>[0,1].map(c=>`<rect x="${x+8+c*16}" y="${y+12+r*24}" width="9" height="12" fill="#fef9c3"/>`).join("")).join("")}`).join("")}<path d="M592 246 h172" stroke="#4338ca" stroke-width="5" stroke-linecap="round"/><text x="678" y="277" text-anchor="middle" font-size="23" font-weight="700" fill="#312e81">শহর</text></g>
      <g data-part="go"><path d="M236 130 H552" stroke="#15803d" stroke-width="12"/><path d="M548 112 L576 130 L548 148z" fill="#15803d"/><text x="400" y="102" text-anchor="middle" font-size="19" font-weight="700" fill="#14532d">খাদ্য · কাঁচামাল · শ্রমিক</text></g>
      <g data-part="come"><path d="M564 222 H250" stroke="#4338ca" stroke-width="12"/><path d="M252 204 L224 222 L252 240z" fill="#4338ca"/><text x="400" y="268" text-anchor="middle" font-size="19" font-weight="700" fill="#312e81">শিল্পপণ্য · কাজ · চিকিৎসা · উচ্চশিক্ষা</text></g>
      ${[0,1,2].map(i=>`<circle r="10" fill="#facc15" stroke="#a16207" stroke-width="3" opacity="0"><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.05;.95;1" begin="b4go.begin+${(i*.7).toFixed(1)}s" dur="2.4s"/><animateMotion ${i?"":'id="b4go"'} begin="${i?`b4go.begin+${(i*.7).toFixed(1)}s`:"indefinite"}" dur="2.4s" path="M240 130 H545"/></circle><circle r="10" fill="#fb7185" stroke="#9f1239" stroke-width="3" opacity="0"><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.05;.95;1" begin="b4go.begin+${(2.4+i*.7).toFixed(1)}s" dur="2.4s"/><animateMotion begin="b4go.begin+${(2.4+i*.7).toFixed(1)}s" dur="2.4s" path="M560 222 H255"/></circle>`).join("")}
      <text x="28" y="44" font-size="21" font-weight="700" fill="#14532d">একে অপরের ওপর নির্ভরশীল</text>
      <text x="28" y="330" font-size="18" font-weight="700" fill="#334155">অর্থনীতির খাত:</text>
      ${[["agri","কৃষি","#15803d"],["industry","শিল্প","#b45309"],["trade","বাণিজ্য","#0369a1"],["service","সেবা","#7e22ce"],["remit","রেমিট্যান্স","#be123c"]].map(([p,t,c],i)=>`<g data-part="${p}"><rect x="${24+i*152}" y="350" width="144" height="60" rx="14" fill="${c}"/><text x="${96+i*152}" y="387" text-anchor="middle" font-size="20" font-weight="700" fill="#fff">${t}</text></g>`).join("")}
    </svg>`,
    start: ["b4go"],
    parts: {
      village: ["গ্রামীণ অর্থনীতি", "প্রধানত কৃষি। সঙ্গে জেলে, তাঁতি, কামার, কুমার, ছুতার ও ছোট ব্যবসায়ী।"],
      city: ["শহুরে অর্থনীতি", "অফিস, কারখানা, ব্যবসা, পরিবহন ও দিনমজুরি। শিল্পপতি থেকে শ্রমিক সবাই একে সচল রাখে।"],
      go: ["গ্রাম থেকে শহরে", "চাল, সবজি, মাছ, পাটের মতো কাঁচামাল এবং কাজের খোঁজে আসা মানুষ।"],
      come: ["শহর থেকে গ্রামে", "সার, যন্ত্রপাতি, কাপড় ও ওষুধ; সঙ্গে কাজের সুযোগ, চিকিৎসা ও উচ্চশিক্ষা।"],
      agri: ["কৃষি খাত", "ফসল, পশুপালন, মৎস্যচাষ ও বনজ সম্পদ। খাদ্য ও শিল্পের কাঁচামাল দেয়।"],
      industry: ["শিল্প খাত", "তৈরি পোশাক, পাটপণ্য, ওষুধ, কাগজ, বিদ্যুৎ ও নির্মাণ। পণ্য তৈরি হয়।"],
      trade: ["ব্যবসা-বাণিজ্য", "দেশের ভেতরে অভ্যন্তরীণ বাণিজ্য; বিদেশের সঙ্গে আমদানি ও রপ্তানি।"],
      service: ["সেবা খাত", "শিক্ষা, স্বাস্থ্য, পরিবহন, ব্যাংক-বিমা। পণ্য নয়, সেবা দেয়।"],
      remit: ["রেমিট্যান্স", "প্রবাসীদের পাঠানো অর্থ। দেশে বৈদেশিক মুদ্রা আনে।"]
    }
  },
  "c6-bgs-5": {
    title: "রাষ্ট্রের চার খুঁটি",
    intro: "রাষ্ট্র দাঁড়িয়ে থাকে চারটি খুঁটির ওপর। “চালাও” চাপলে দেখবে, সার্বভৌমত্বের খুঁটি সরে গেলে কী হয়। প্রতিটি খুঁটিতে চাপ দাও।",
    animated: true,
    svg: `<svg viewBox="0 0 800 440" role="img" aria-label="চারটি খুঁটির ওপর রাষ্ট্রের ছাদ: জনসমষ্টি, ভূখণ্ড, সরকার, সার্বভৌমত্ব">
      <rect width="800" height="440" rx="18" fill="#eef6f3"/><rect x="40" y="392" width="720" height="26" rx="8" fill="#94a3b8"/><rect x="70" y="372" width="660" height="22" rx="6" fill="#cbd5e1"/>
      <g data-part="state"><g><animateTransform id="b5tilt" attributeName="transform" type="rotate" values="0 90 170;0 90 170;4 90 170;4 90 170;0 90 170" keyTimes="0;.18;.34;.72;1" begin="indefinite" dur="5s"/><path d="M50 164 L400 40 L750 164z" fill="#006a4e" stroke="#00402f" stroke-width="5" stroke-linejoin="round"/><rect x="60" y="158" width="680" height="26" rx="5" fill="#0b8562" stroke="#00402f" stroke-width="4"/><circle cx="400" cy="92" r="17" fill="#f42a41"/><text x="400" y="144" text-anchor="middle" font-size="30" font-weight="700" fill="#fff">রাষ্ট্র</text></g></g>
      ${[["people",92,"জনসমষ্টি","#b45309"],["land",254,"ভূখণ্ড","#15803d"],["gov",416,"সরকার","#1d4ed8"],["sov",578,"সার্বভৌমত্ব","#be123c"]].map(([p,x,t,c])=>`<g data-part="${p}">${p==="sov"?'<animate attributeName="opacity" values="1;0;0;1;1" keyTimes="0;.18;.72;.92;1" begin="b5tilt.begin" dur="5s"/>':""}<rect x="${x}" y="186" width="130" height="18" rx="5" fill="${c}"/><rect x="${x+14}" y="204" width="102" height="152" fill="#fff" stroke="${c}" stroke-width="5"/><rect x="${x}" y="356" width="130" height="16" rx="5" fill="${c}"/><text x="${x+65}" y="340" text-anchor="middle" font-size="18" font-weight="700" fill="${c}">${t}</text></g>`).join("")}
      <g data-part="people">${[[138,240],[176,240],[157,262]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="10" fill="#b45309"/><path d="M${x-15} ${y+36} q0 -24 15 -24 q15 0 15 24z" fill="#b45309"/>`).join("")}</g>
      <g data-part="land"><path d="M284 296 L306 236 L324 264 L338 246 L356 296z" fill="#4ade80" stroke="#15803d" stroke-width="3" stroke-linejoin="round"/><path d="M284 306 q12 -8 24 0 t24 0 t24 0" fill="none" stroke="#38bdf8" stroke-width="5"/></g>
      <g data-part="gov"><path d="M446 250 L481 226 L516 250z" fill="#60a5fa" stroke="#1d4ed8" stroke-width="3" stroke-linejoin="round"/>${[454,476,498].map(x=>`<rect x="${x}" y="254" width="10" height="38" fill="#1d4ed8"/>`).join("")}<rect x="446" y="294" width="70" height="10" fill="#1d4ed8"/></g>
      <g data-part="sov"><animate attributeName="opacity" values="1;0;0;1;1" keyTimes="0;.18;.72;.92;1" begin="b5tilt.begin" dur="5s"/><path d="M643 228 L674 240 V266 q0 26 -31 40 q-31 -14 -31 -40 V240z" fill="#fecdd3" stroke="#be123c" stroke-width="4" stroke-linejoin="round"/><path d="M629 266 l10 12 l20 -24" fill="none" stroke="#be123c" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>
    </svg>`,
    start: ["b5tilt"],
    parts: {
      state: ["রাষ্ট্র", "চারটি উপাদান একসঙ্গে থাকলেই রাষ্ট্র। একটি না থাকলে রাষ্ট্র হয় না।"],
      people: ["জনসমষ্টি", "রাষ্ট্রের প্রাণ। কত মানুষ লাগবে তার নির্দিষ্ট সংখ্যা নেই। বাংলাদেশে প্রায় ১৬ কোটি ৯৮ লাখ (২০২২)।"],
      land: ["ভূখণ্ড", "স্থল, জল ও আকাশসীমা। বাংলাদেশের আয়তন ১,৪৭,৫৭০ বর্গকিলোমিটার।"],
      gov: ["সরকার", "আইন তৈরি করে ও রাষ্ট্র পরিচালনা করে। সরকার বদলায়, রাষ্ট্র থেকে যায়।"],
      sov: ["সার্বভৌমত্ব", "সবচেয়ে গুরুত্বপূর্ণ উপাদান। এর বলে রাষ্ট্র অন্য দেশের নিয়ন্ত্রণমুক্ত থাকে। ঢাকা বা লন্ডনের এটি নেই, তাই তারা রাষ্ট্র নয়।"]
    }
  },
  "c6-bgs-6": {
    title: "দূষণ কোথা থেকে আসে?",
    intro: "“চালাও” চাপলে ধোঁয়া, বর্জ্য ও শব্দ ছড়াতে দেখবে। ছবির প্রতিটি উৎসে চাপ দাও: ক্ষতি কী, আর আমরা কী করতে পারি।",
    animated: true,
    svg: `<svg viewBox="0 0 800 460" role="img" aria-label="দূষণের উৎস: কারখানা, গাড়ি, নদীতে বর্জ্য, মাইক, কাটা গাছ, প্লাস্টিক, কাটা পাহাড়; আর একটি নতুন চারা">
      <rect width="800" height="460" rx="18" fill="#dff1fa"/><circle cx="726" cy="66" r="34" fill="#fcd34d"/>
      <g data-part="hill"><path d="M560 250 L650 130 L700 178 L700 212 L742 212 L742 250z" fill="#8aa05a" stroke="#56692f" stroke-width="4" stroke-linejoin="round"/><path d="M700 178 V212 H742 V250 H690z" fill="#c98b52"/><text x="640" y="238" text-anchor="middle" font-size="16" font-weight="700" fill="#24330c">পাহাড় কাটা</text></g>
      <rect y="250" width="800" height="110" fill="#b7d78a"/><path d="M0 360 H800 V442 q0 18 -18 18 H18 q-18 0 -18 -18z" fill="#64b2d8"/>
      <g data-part="factory"><path d="M40 250 v-86 l44 30 v-30 l44 30 v-30 l44 30 v56z" fill="#94a3b8" stroke="#475569" stroke-width="4" stroke-linejoin="round"/><rect x="58" y="96" width="24" height="84" fill="#64748b" stroke="#475569" stroke-width="3"/><text x="106" y="240" text-anchor="middle" font-size="17" font-weight="700" fill="#0f172a">কারখানা</text></g>
      <g data-part="factory">${[0,1,2].map(i=>`<circle cx="${74+i*26}" cy="${80-i*20}" r="${15+i*6}" fill="#4b5563" opacity=".6"><animate ${i?"":'id="b6go"'} attributeName="cx" values="70;${200+i*30}" begin="${i?`b6go.begin+${i*.8}s`:"indefinite"}" dur="3s" repeatCount="2"/><animate attributeName="cy" values="90;${30+i*6}" begin="b6go.begin+${i*.8}s" dur="3s" repeatCount="2"/><animate attributeName="opacity" values=".75;0" begin="b6go.begin+${i*.8}s" dur="3s" repeatCount="2"/></circle>`).join("")}</g>
      <g data-part="waste"><path d="M150 262 q44 40 54 100" fill="none" stroke="#475569" stroke-width="20"/><path d="M194 362 q24 34 96 30 q90 -6 150 26 q-110 24 -200 6 q-60 -14 -46 -62z" fill="#4b4453" opacity=".85"/><text x="296" y="420" text-anchor="middle" font-size="17" font-weight="700" fill="#fff">নদীতে বর্জ্য</text>${[0,1].map(i=>`<circle cx="204" cy="372" r="8" fill="#2d2433" opacity="0"><animate attributeName="opacity" values="0;1;1;0" begin="b6go.begin+${i*1.2}s" dur="2.6s" repeatCount="2"/><animateMotion path="M0 0 q20 34 90 34 q80 0 130 16" begin="b6go.begin+${i*1.2}s" dur="2.6s" repeatCount="2"/></circle>`).join("")}</g>
      <g data-part="car"><path d="M300 304 q4 -34 36 -34 h46 q26 0 40 30 q26 2 26 22 h-160 q0 -18 12 -18z" fill="#ef4444" stroke="#991b1b" stroke-width="4" stroke-linejoin="round"/><path d="M322 300 q4 -18 20 -18 h14 v18z M364 282 h16 q14 0 22 18 h-38z" fill="#dbeafe"/><circle cx="326" cy="324" r="14" fill="#1f2937"/><circle cx="418" cy="324" r="14" fill="#1f2937"/><circle cx="272" cy="314" r="12" fill="#6b7280" opacity=".7"/><circle cx="250" cy="304" r="16" fill="#6b7280" opacity=".5"/><text x="370" y="262" text-anchor="middle" font-size="17" font-weight="700" fill="#7f1d1d">কালো ধোঁয়া</text></g>
      <g data-part="sound"><rect x="286" y="150" width="8" height="98" fill="#475569"/><path d="M290 150 L340 126 V190 L290 168z" fill="#f59e0b" stroke="#92400e" stroke-width="4" stroke-linejoin="round"/>${[0,1,2].map(i=>`<path d="M${354+i*16} ${138-i*8} q${12+i*4} ${20+i*8} 0 ${40+i*16}" fill="none" stroke="#b45309" stroke-width="5" stroke-linecap="round"><animate attributeName="opacity" values="1;.1;1" begin="b6go.begin+${(i*.2).toFixed(1)}s" dur=".8s" repeatCount="7"/></path>`).join("")}<text x="372" y="112" text-anchor="middle" font-size="17" font-weight="700" fill="#78350f">শব্দ</text></g>
      <g data-part="tree">${[488,530].map(x=>`<rect x="${x}" y="300" width="24" height="26" fill="#92400e"/><ellipse cx="${x+12}" cy="300" rx="14" ry="5" fill="#fcd9a5" stroke="#92400e" stroke-width="2"/>`).join("")}<text x="520" y="348" text-anchor="middle" font-size="17" font-weight="700" fill="#5b2a0c">কাটা গাছ</text></g>
      <g data-part="plastic"><rect x="536" y="392" width="16" height="36" rx="5" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/><rect x="540" y="383" width="8" height="10" fill="#0369a1"/><path d="M566 400 h30 v28 h-30z M572 400 q9 -16 18 0" fill="#fbcfe8" stroke="#be185d" stroke-width="3"/><text x="656" y="422" text-anchor="middle" font-size="17" font-weight="700" fill="#fff">প্লাস্টিক</text></g>
      <g data-part="hope"><path d="M680 336 v-44" stroke="#15803d" stroke-width="6" stroke-linecap="round"/><path d="M680 304 q-30 -4 -32 -30 q30 0 32 30z M680 296 q28 -8 30 -34 q-30 2 -30 34z" fill="#22c55e" stroke="#15803d" stroke-width="3"/><path d="M656 336 h48" stroke="#92400e" stroke-width="7" stroke-linecap="round"/><text x="748" y="324" text-anchor="middle" font-size="17" font-weight="700" fill="#14532d">সমাধান</text></g>
    </svg>`,
    start: ["b6go"],
    parts: {
      factory: ["কারখানার ধোঁয়া (বায়ুদূষণ)", "শ্বাসকষ্ট বাড়ায়, বাতাস গরম করে। করণীয়: লোকালয় থেকে দূরে কারখানা ও ধোঁয়া শোধনের ব্যবস্থা।"],
      waste: ["নদীতে বর্জ্য (পানিদূষণ)", "মাছ মরে, পানি ব্যবহারের অযোগ্য হয়। করণীয়: বর্জ্য শোধন করে ফেলা, নদী-খালে ময়লা না ফেলা।"],
      car: ["গাড়ির কালো ধোঁয়া (বায়ুদূষণ)", "পুরোনো গাড়ি বেশি ধোঁয়া ছাড়ে। করণীয়: এমন গাড়ি বন্ধে সচেতনতা; কাছের পথে হাঁটা বা সাইকেল।"],
      sound: ["মাইক ও হর্ন (শব্দদূষণ)", "মাথাব্যথা, ঘুমের সমস্যা ও কানের ক্ষতি করে। করণীয়: স্কুল ও হাসপাতালের পাশে শব্দ না করা।"],
      tree: ["গাছ কাটা", "ভূমিক্ষয় ও গরম বাড়ে, পাখি আশ্রয় হারায়। করণীয়: অযথা গাছ না কাটা, কাটলে আরও লাগানো।"],
      plastic: ["একবার ব্যবহারের প্লাস্টিক", "সহজে পচে না, নর্দমা আটকায়, মাটি ও পানি দূষিত করে। করণীয়: কাপড়ের ব্যাগ ও রিসাইক্লিং।"],
      hill: ["পাহাড় কাটা", "ঢাল দুর্বল হয়ে পাহাড়ধস হয়। করণীয়: পাহাড় না কাটা, ঢালে ঘর না বানানো।"],
      hope: ["একটি চারা", "একটি গাছ ছায়া দেয়, মাটি আটকায়, বাতাস পরিষ্কার রাখে। তুমিও একটি চারা লাগাও।"]
    }
  },
  "c6-bgs-7": {
    title: "শিশুর বড় হতে থাকা জগৎ",
    intro: "মাঝখানে শিশু, আর তার চারপাশে যারা তাকে শেখায়। “চালাও” চাপলে শিশুর জগৎ ধাপে ধাপে বড় হবে। যেকোনো মাধ্যমে চাপ দাও।",
    animated: true,
    svg: `<svg viewBox="0 0 800 480" role="img" aria-label="মাঝখানে শিশু, চারপাশে সামাজিকীকরণের ছয় মাধ্যম: পরিবার, প্রতিবেশী, শিক্ষাপ্রতিষ্ঠান, সাথি, ধর্ম, গণমাধ্যম">
      <rect width="800" height="480" rx="18" fill="#fff8ec"/>
      ${[[222,"#fde68a",.35,2],[158,"#fcd34d",.4,1],[94,"#fbbf24",.45,0]].map(([r,c,o,k])=>`<circle cx="400" cy="240" r="${r}" fill="${c}" opacity="${o}"><animate attributeName="r" values="40;40;${r};${r}" keyTimes="0;${(.02+k*.3).toFixed(2)};${(.32+k*.3).toFixed(2)};1" begin="b7go.begin" dur="3s" fill="freeze"/></circle>`).join("")}
      <animate id="b7go" attributeName="visibility" from="visible" to="visible" begin="indefinite" dur=".1s"/>
      <g data-part="child"><circle cx="400" cy="214" r="25" fill="#e0a878" stroke="#7c4a24" stroke-width="3"/><path d="M375 212 q0 -32 25 -32 q25 0 25 32 q-10 -14 -25 -14 q-15 0 -25 14z" fill="#3b2418"/><circle cx="391" cy="217" r="3" fill="#2b1a10"/><circle cx="409" cy="217" r="3" fill="#2b1a10"/><path d="M391 226 q9 8 18 0" fill="none" stroke="#7c2d12" stroke-width="3" stroke-linecap="round"/><path d="M366 288 q0 -46 34 -46 q34 0 34 46z" fill="#0ea5e9" stroke="#075985" stroke-width="3"/><text x="400" y="308" text-anchor="middle" font-size="18" font-weight="700" fill="#7c2d12">শিশু</text></g>
      ${[["family",400,62,"পরিবার","#dc2626"],["neighbour",620,130,"প্রতিবেশী","#ca8a04"],["school",620,350,"স্কুল","#1d4ed8"],["friends",400,418,"সাথি","#15803d"],["religion",180,350,"ধর্ম","#7e22ce"],["media",180,130,"গণমাধ্যম","#0f766e"]].map(([p,x,y,t,c],i)=>`<g data-part="${p}"><rect x="${x-82}" y="${y-32}" width="164" height="64" rx="32" fill="#fff" stroke="${c}" stroke-width="5"/><rect x="${x-82}" y="${y-32}" width="164" height="64" rx="32" fill="${c}" opacity="0"><animate attributeName="opacity" values="0;.5;0" begin="b7go.begin+${(.3+i*.55).toFixed(2)}s" dur="1s"/></rect><circle cx="${x-50}" cy="${y}" r="17" fill="${c}"/><text x="${x-50}" y="${y+7}" text-anchor="middle" font-size="19" font-weight="700" fill="#fff">${"১২৩৪৫৬"[i]}</text><text x="${x+16}" y="${y+7}" text-anchor="middle" font-size="20" font-weight="700" fill="${c}">${t}</text></g>`).join("")}
    </svg>`,
    start: ["b7go"],
    parts: {
      child: ["শিশু", "জন্মের পর থেকে চারপাশের মানুষ ও পরিবেশ থেকে শেখে। এই শেখা সারা জীবন চলে।"],
      family: ["পরিবার", "প্রথম মাধ্যম। ভালোবাসা, সততা, সহযোগিতা ও বড়দের সম্মান শেখায়।"],
      neighbour: ["প্রতিবেশী", "মিলেমিশে থাকা, সহমর্মিতা ও বিপদে পাশে দাঁড়ানো শেখায়।"],
      school: ["শিক্ষাপ্রতিষ্ঠান", "জ্ঞানের পাশাপাশি শৃঙ্খলা, দায়িত্ববোধ, নিয়ম মানা ও ভাগ করে নেওয়া শেখায়।"],
      friends: ["খেলা ও পড়ার সাথি", "নেতৃত্ব ও দলীয় কাজ শেখায়। ভালো সাথি বাছাই করা জরুরি।"],
      religion: ["ধর্ম", "ন্যায়, সততা ও কল্যাণের শিক্ষা দেয়; অন্যের ধর্মকেও সম্মান করতে শেখায়।"],
      media: ["গণমাধ্যম", "সংবাদপত্র, বেতার, টেলিভিশন ও ইন্টারনেট। তথ্য ও বিনোদন দেয়; ব্যবহারে বড়দের পরামর্শ নিতে হয়।"]
    }
  },
  "c6-bgs-8": {
    title: "সার্কের আট দেশ ও অন্য জোট",
    intro: "“চালাও” চাপলে আট দেশ কাঠমান্ডুর সদর দপ্তরের সঙ্গে যুক্ত হবে। দেশে চাপ দিলে রাজধানী, জোটে চাপ দিলে পরিচয় দেখাবে।",
    animated: true,
    svg: `<svg viewBox="0 0 800 480" role="img" aria-label="মাঝখানে সার্ক, চারপাশে আটটি সদস্য দেশ; নিচে আসিয়ান, ইইউ, জি-৭, ওআইসি ও কমনওয়েলথ">
      <rect width="800" height="480" rx="18" fill="#eef4fb"/>
      ${[["bd",690,190,"বাংলাদেশ"],["bt",600,82,"ভুটান"],["np",430,52,"নেপাল"],["in",220,82,"ভারত"],["af",110,152,"আফগানিস্তান"],["pk",110,232,"পাকিস্তান"],["mv",250,312,"মালদ্বীপ"],["lk",550,312,"শ্রীলঙ্কা"]].map(([p,x,y,t],i)=>`<path d="M${x} ${y} L400 190" stroke="#0d9488" stroke-width="6" stroke-linecap="round" pathLength="100" stroke-dasharray="100"><animate ${i?"":'id="b8go"'} attributeName="stroke-dashoffset" values="100;100;0;0" keyTimes="0;${(.02+i*.1).toFixed(2)};${(.2+i*.1).toFixed(2)};1" begin="${i?"b8go.begin":"indefinite"}" dur="3.6s" fill="freeze"/></path>`).join("")}
      <g data-part="saarc"><circle cx="400" cy="190" r="66" fill="#0f766e" stroke="#fff" stroke-width="6"/><text x="400" y="184" text-anchor="middle" font-size="27" font-weight="700" fill="#fff">সার্ক</text><text x="400" y="212" text-anchor="middle" font-size="16" fill="#d1fae5">১৯৮৫ · কাঠমান্ডু</text></g>
      ${[["bd",690,190,"বাংলাদেশ","#006a4e"],["bt",600,82,"ভুটান","#c2410c"],["np",430,52,"নেপাল","#be123c"],["in",220,82,"ভারত","#b45309"],["af",110,152,"আফগানিস্তান","#334155"],["pk",110,232,"পাকিস্তান","#166534"],["mv",250,312,"মালদ্বীপ","#b91c1c"],["lk",550,312,"শ্রীলঙ্কা","#7e22ce"]].map(([p,x,y,t,c])=>`<g data-part="${p}"><rect x="${x-70}" y="${y-22}" width="140" height="44" rx="22" fill="#fff" stroke="${c}" stroke-width="4"/><text x="${x}" y="${y+7}" text-anchor="middle" font-size="19" font-weight="700" fill="${c}">${t}</text></g>`).join("")}
      <text x="28" y="374" font-size="18" font-weight="700" fill="#334155">অন্য জোট:</text>
      ${[["asean","আসিয়ান","#1d4ed8"],["eu","ইইউ","#1e3a8a"],["g7","জি-৭","#b45309"],["oic","ওআইসি","#15803d"],["cw","কমনওয়েলথ","#6d28d9"]].map(([p,t,c],i)=>`<g data-part="${p}"><rect x="${24+i*152}" y="392" width="144" height="60" rx="14" fill="${c}"/><text x="${96+i*152}" y="429" text-anchor="middle" font-size="20" font-weight="700" fill="#fff">${t}</text></g>`).join("")}
    </svg>`,
    start: ["b8go"],
    parts: {
      saarc: ["সার্ক", "দক্ষিণ এশীয় আঞ্চলিক সহযোগিতা সংস্থা। বাংলাদেশের উদ্যোগে ১৯৮৫ সালে গঠিত, সদর দপ্তর কাঠমান্ডু।"],
      bd: ["বাংলাদেশ", "রাজধানী ঢাকা। সার্ক গঠনের উদ্যোগ নিয়েছিল।"],
      bt: ["ভুটান", "রাজধানী থিম্পু। হিমালয়ের পাহাড়ি দেশ।"],
      np: ["নেপাল", "রাজধানী কাঠমান্ডু, যেখানে সার্কের সদর দপ্তর।"],
      in: ["ভারত", "রাজধানী নয়াদিল্লি। আয়তন ও জনসংখ্যায় সার্কের সবচেয়ে বড় দেশ।"],
      af: ["আফগানিস্তান", "রাজধানী কাবুল। সার্কের অষ্টম সদস্য হিসেবে পরে যোগ দেয়।"],
      pk: ["পাকিস্তান", "রাজধানী ইসলামাবাদ।"],
      mv: ["মালদ্বীপ", "রাজধানী মালে। ভারত মহাসাগরের দ্বীপরাষ্ট্র, সার্কের সবচেয়ে ছোট দেশ।"],
      lk: ["শ্রীলঙ্কা", "দ্বীপরাষ্ট্র। প্রশাসনিক রাজধানী শ্রী জয়াবর্ধনেপুরা কোট্টে, সবচেয়ে বড় শহর কলম্বো।"],
      asean: ["আসিয়ান", "দক্ষিণ-পূর্ব এশিয়ার সংস্থা। ১৯৬৭ সালে গঠিত, সদর দপ্তর জাকার্তা। এখন সদস্য ১১টি।"],
      eu: ["ইউরোপীয় ইউনিয়ন", "সদর দপ্তর ব্রাসেলস, মুদ্রা ইউরো। নাগরিকেরা সদস্য দেশে সহজে যাতায়াত ও কাজ করতে পারেন।"],
      g7: ["জি-৭", "যুক্তরাষ্ট্র, যুক্তরাজ্য, জার্মানি, ফ্রান্স, জাপান, কানাডা ও ইতালি: সাত শিল্পোন্নত দেশ।"],
      oic: ["ওআইসি", "মুসলিম দেশগুলোর সংগঠন। বাংলাদেশ ১৯৭৪ সালে সদস্য হয়।"],
      cw: ["কমনওয়েলথ", "বেশির ভাগ সদস্য সাবেক ব্রিটিশ উপনিবেশ। বাংলাদেশও সদস্য।"]
    }
  }
});

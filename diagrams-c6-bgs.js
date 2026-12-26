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
  }
});

// ৭ম শ্রেণি বাংলা ১ম ও ২য় পত্র (পাঠ/অধ্যায় ৬–১০): চলমান চিত্র — প্রশ্নপাঠের নিজস্ব আঁকা।
window.NOTE_DIAGRAMS = Object.assign(window.NOTE_DIAGRAMS || {}, {
  "c7-bangla-7": {
    title: "রঙের চাকা — মৌলিক থেকে মাধ্যমিক",
    intro: "“চালাও” চাপলে লাল, হলুদ, নীল তিনটি মৌলিক রং জোড়ায় জোড়ায় মিশে মাঝের তিনটি মাধ্যমিক রং তৈরি করবে। প্রতিটি রঙে চাপ দিয়ে নিয়মটি পড়ো।",
    animated: true,
    svg: `<svg viewBox="0 0 640 360" role="img" aria-label="রঙের চাকা: ওপরে লাল, ডানে নিচে হলুদ, বাঁয়ে নিচে নীল; লাল-হলুদের মাঝে কমলা, হলুদ-নীলের মাঝে সবুজ, নীল-লালের মাঝে বেগুনি">
      <rect width="640" height="360" fill="#fffaf0"/>
      <text x="320" y="34" text-anchor="middle" font-size="18" font-weight="700" fill="#8a4a12">তিন মৌলিক রং → তিন মাধ্যমিক রং</text>
      <circle cx="320" cy="200" r="118" fill="none" stroke="#e8d8bc" stroke-width="2" stroke-dasharray="6 6"/>
      ${[["lal","লাল","#e2312c",320,82],["holud","হলুদ","#f2c21b",422,259],["nil","নীল","#2b62c8",218,259]].map(([k,t,c,x,y]) => `<g data-part="${k}"><circle cx="${x}" cy="${y}" r="44" fill="${c}"/><text x="${x}" y="${y+6}" text-anchor="middle" font-size="18" font-weight="700" fill="#fff">${t}</text></g>`).join("")}
      ${[["komola","কমলা","#f08a1f",371,141],["sobuj","সবুজ","#3fa04a",320,259],["beguni","বেগুনি","#7b46b5",269,141]].map(([k,t,c,x,y]) => `<g data-part="${k}"><circle cx="${x}" cy="${y}" r="30" fill="${c}" opacity="0"><animate attributeName="opacity" from="0" to="1" dur="1.2s" begin="mixgo.begin+${k==="komola"?0:k==="sobuj"?1.2:2.4}s" fill="freeze"/></circle><text x="${x}" y="${y+5}" text-anchor="middle" font-size="14" font-weight="700" fill="#fff" opacity="0">${t}<animate attributeName="opacity" from="0" to="1" dur="1.2s" begin="mixgo.begin+${k==="komola"?0:k==="sobuj"?1.2:2.4}s" fill="freeze"/></text></g>`).join("")}
      <circle r="0"><animate id="mixgo" attributeName="r" from="0" to="0" dur="0.1s" begin="indefinite"/></circle>
      <g data-part="kalo"><rect x="500" y="300" width="124" height="44" rx="10" fill="#2a2a2a"/><text x="562" y="320" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">সবুজ + লাল (ঘন)</text><text x="562" y="336" text-anchor="middle" font-size="11" fill="#ddd">≈ কালোর কাছাকাছি</text></g>
      <g data-part="sada"><rect x="16" y="300" width="124" height="44" rx="10" fill="#ffffff" stroke="#bbb"/><text x="78" y="320" text-anchor="middle" font-size="12" font-weight="700" fill="#555">সাদা ও কালো</text><text x="78" y="336" text-anchor="middle" font-size="11" fill="#777">মিশিয়ে পাওয়া যায় না</text></g>
    </svg>`,
    start: ["mixgo"],
    parts: {
      lal: ["লাল — মৌলিক রং", "লাল একটি মৌলিক বা প্রাথমিক রং; এর মধ্যে অন্য কোনো রঙের মিশ্রণ নেই। লাল + হলুদ = কমলা, নীল + লাল = বেগুনি।"],
      holud: ["হলুদ — মৌলিক রং", "হলুদ মৌলিক রং। হলুদ + নীল = সবুজ, লাল + হলুদ = কমলা। হেমন্তের পাকা ধান আর শীতের সরষে ক্ষেতে হলুদের রাজত্ব।"],
      nil: ["নীল — মৌলিক রং", "নীল মৌলিক রং। হলুদ + নীল = সবুজ, নীল + লাল = বেগুনি। শরতের আকাশ স্বচ্ছ নীল।"],
      komola: ["কমলা — মাধ্যমিক রং", "লাল ও হলুদ মিশে কমলা। দুটি মৌলিক রং মিশে তৈরি বলে এটি দ্বিতীয় পর্যায়ের বা মাধ্যমিক রং।"],
      sobuj: ["সবুজ — মাধ্যমিক রং", "হলুদ ও নীল মিশে সবুজ। বর্ষায় গাছপালা, ধানক্ষেত আর পাটক্ষেত নানা সবুজে ভরে যায়।"],
      beguni: ["বেগুনি — মাধ্যমিক রং", "নীল ও লাল মিশে বেগুনি। শীতে তিলের ক্ষেতে হালকা বেগুনি ফুল ফোটে।"],
      kalo: ["কালোর কাছাকাছি", "মৌলিক রং মিশিয়ে কালো পাওয়া যায় না, তবে সবুজ ও লাল ঘন করে মেশালে কালোর কাছাকাছি গাঢ় রং তৈরি হয়।"],
      sada: ["সাদা ও কালো", "ছবি আঁকায় সাদা ও কালো খুব গুরুত্বপূর্ণ, কিন্তু মৌলিক রং মিশিয়ে এ দুটি রং পাওয়া যায় না। রংধনুর সাত রঙেও সাদা নেই।"]
    }
  },
  "c7-bangla2-7": {
    title: "বাক্যের তিন গঠন — এক অর্থ, তিন রূপ",
    intro: "“চালাও” চাপলে একই বক্তব্য সরল থেকে জটিল, তারপর যৌগিক রূপে বদলাবে। প্রতিটি বাক্যে চাপ দিয়ে চেনার সূত্র দেখো।",
    animated: true,
    svg: `<svg viewBox="0 0 640 360" role="img" aria-label="তিনটি সারি: সরল — বৃষ্টি থামলে আমরা খেলতে যাব; জটিল — যখন বৃষ্টি থামবে, তখন আমরা খেলতে যাব; যৌগিক — বৃষ্টি থামবে, তারপর আমরা খেলতে যাব">
      <rect width="640" height="360" fill="#f5f8fd"/>
      <text x="320" y="34" text-anchor="middle" font-size="18" font-weight="700" fill="#1f3f8a">একই অর্থ · তিন গঠন</text>
      ${[["sorol","সরল","বৃষ্টি থামলে আমরা খেলতে যাব।","#e2553f","সমাপিকা ক্রিয়া একটি: যাব"],["jotil","জটিল","যখন বৃষ্টি থামবে, তখন আমরা খেলতে যাব।","#3b6fd1","যখন…তখন — আশ্রিত + প্রধান"],["jougik","যৌগিক","বৃষ্টি থামবে, তারপর আমরা খেলতে যাব।","#2f8f83","দুই স্বাধীন বাক্য + সংযোজক"]].map(([k,t,s,c,h],i) => `<g data-part="${k}" opacity="${i===0?1:0.15}">${i>0?`<animate attributeName="opacity" from="0.15" to="1" dur="1s" begin="sentgo.begin+${i*1.6}s" fill="freeze"/>`:""}<rect x="30" y="${66+i*94}" width="96" height="70" rx="12" fill="${c}"/><text x="78" y="${108+i*94}" text-anchor="middle" font-size="18" font-weight="700" fill="#fff">${t}</text><rect x="138" y="${66+i*94}" width="472" height="70" rx="12" fill="#fff" stroke="${c}" stroke-width="2.5"/><text x="156" y="${96+i*94}" font-size="17" font-weight="700" fill="#222">${s}</text><text x="156" y="${122+i*94}" font-size="13" fill="${c}">${h}</text></g>`).join("")}
      <circle r="0"><animate id="sentgo" attributeName="r" from="0" to="0" dur="0.1s" begin="indefinite"/></circle>
    </svg>`,
    start: ["sentgo"],
    parts: {
      sorol: ["সরল বাক্য", "একটি কর্তা (আমরা) ও একটিমাত্র সমাপিকা ক্রিয়া (যাব)। ‘থামলে’ অসমাপিকা ক্রিয়া — তাই বাক্যটি সরল।"],
      jotil: ["জটিল (মিশ্র) বাক্য", "‘যখন বৃষ্টি থামবে’ আশ্রিত খণ্ডবাক্য — একা দাঁড়াতে পারে না; ‘তখন আমরা খেলতে যাব’ প্রধান খণ্ডবাক্য। যখন-তখন সাপেক্ষ জোড়া জটিল বাক্যের চিহ্ন।"],
      jougik: ["যৌগিক বাক্য", "‘বৃষ্টি থামবে’ ও ‘আমরা খেলতে যাব’ — দুটিই স্বাধীন বাক্য, ‘তারপর’ সংযোজক দিয়ে যুক্ত। এবং, কিন্তু, অথবা, তাই — এসব যৌগিক বাক্যের সংযোজক।"]
    }
  }
});

// ৭ম শ্রেণি বাংলা ১ম ও ২য় পত্র: চলমান চিত্র — প্রশ্নপাঠের নিজস্ব আঁকা।
window.NOTE_DIAGRAMS = Object.assign(window.NOTE_DIAGRAMS || {}, {
  "c7-bangla-1": {
    title: "‘কাবুলিওয়ালা’ — ঘটনার পাঁচ ধাপ",
    intro: "“চালাও” চাপলে রহমতের পথচলা এক ধাপ থেকে আরেক ধাপে এগোবে। প্রতিটি ধাপে চাপ দিয়ে ঘটনাটি পড়ো।",
    animated: true,
    svg: `<svg viewBox="0 0 640 360" role="img" aria-label="পাঁচ ধাপের সিঁড়ি: ভয়, বন্ধুত্ব, ছুরি ও জেল, বিয়ের দিন ফেরা, হাতের ছাপ ও বিদায়">
      <rect width="640" height="360" fill="#fff8ec"/>
      ${[["ভয়","ঝুলিতে শিশু!","#7a3f8f"],["বন্ধুত্ব","হাঁতি আর সসুরবাড়ি","#3f7f5f"],["ছুরি ও জেল","সিখানেই যাচ্ছে","#c8282f"],["ফেরা","মিনির বিয়ের দিন","#b8742a"],["হাতের ছাপ","দুই পিতা এক","#2f6fb8"]].map(([t,s,c],i) => `<g data-part="s${i+1}"><rect x="${30 + i*118}" y="${270 - i*44}" width="112" height="${50 + i*44}" rx="8" fill="${c}" opacity=".9"/><text x="${86 + i*118}" y="${296 - i*44}" text-anchor="middle" font-size="17" font-weight="700" fill="#fff">${t}</text><text x="${86 + i*118}" y="${316 - i*44}" text-anchor="middle" font-size="12" fill="#fff">${s}</text></g>`).join("")}
      <g>
        <g transform="translate(86 250)"><circle r="11" fill="#d9a77a"/><ellipse cy="-12" rx="14" ry="7" fill="#f4f1e8" stroke="#8f8a7a"/><rect x="-10" y="10" width="20" height="10" fill="#efe6d2"/>
          <animateTransform attributeName="transform" type="translate" values="86 250;204 206;322 162;440 118;558 74" keyTimes="0;.25;.5;.75;1" dur="6s" begin="indefinite" fill="freeze" id="k1go"/></g>
      </g>
      <text x="320" y="34" text-anchor="middle" font-size="18" font-weight="700" fill="#6e3a12">ভয় → বন্ধুত্ব → জেল → ফেরা → উপলব্ধি</text>
    </svg>`,
    start: ["k1go"],
    parts: {
      s1: ["১. ভয়", "পাঁচ বছরের মিনি জানালা দিয়ে কাবুলিওয়ালাকে ডাকে, কিন্তু সে এদিকে আসতেই অন্তঃপুরে পালায় — তার ধারণা ঝুলিতে জীবিত শিশু আছে।"],
      s2: ["২. বন্ধুত্ব", "কিসমিস-বাদাম, অনর্গল গল্প আর দুটি ঠাট্টা — ঝুলিতে ‘হাঁতি’, আর ‘খোঁখী, তোমি সসুরবাড়ি কখনু যাবে?’"],
      s3: ["৩. ছুরি ও জেল", "রামপুরী চাদরের দেনা অস্বীকার করায় প্রতিবেশীকে ছুরি; পুলিশ নিয়ে যাওয়ার সময়ও ঠাট্টা — ‘সিখানেই যাচ্ছে’; কয়েক বছরের কারাদণ্ড।"],
      s4: ["৪. বিয়ের দিন ফেরা", "সানাই বাজছে, মিনির বিয়ে। ঝুলি নেই, চুল নেই, তেজ নেই — হাসি দেখে কথক চিনলেন; আনা মেওয়ার দাম নেয় না রহমত।"],
      s5: ["৫. হাতের ছাপ ও বিদায়", "ভুসা-মাখা ছোট হাতের ছাপ দেখে কথক বোঝেন — দুজনেই একই রকম পিতা। নোট দিয়ে রহমতকে দেশে মেয়ের কাছে পাঠান।"]
    }
  },
  "c7-bangla2-3": {
    title: "মুখের ভেতরে ধ্বনির জন্মস্থান",
    intro: "“চালাও” চাপলে ফুসফুসের বাতাস উঠে আসবে, আর কণ্ঠ থেকে ঠোঁট পর্যন্ত পাঁচটি স্থান একে একে জ্বলে উঠবে। যেকোনো স্থানে চাপ দিয়ে তার ধ্বনিগুলো দেখো।",
    animated: true,
    svg: `<svg viewBox="0 0 640 360" role="img" aria-label="পাশ থেকে দেখা মুখগহ্বর: কণ্ঠ, তালু, মূর্ধা, দন্ত, ওষ্ঠ — পাঁচ উচ্চারণস্থান; নিচ থেকে বাতাসের তীর">
      <rect width="640" height="360" fill="#fff6f2"/>
      <path d="M150 340V210q0-100 110-124h96q90 6 122 58l22 42q6 12-10 15l-18 3q8 18-2 30 8 12-4 22 4 28-30 30l-52 3v61" fill="#ffd9c8" stroke="#a0533a" stroke-width="3"/>
      <path d="M232 188q80-48 196-18" stroke="#c2562a" stroke-width="3" fill="none"/>
      <path d="M244 252q76-18 178 8" stroke="#e2557a" stroke-width="13" fill="none" stroke-linecap="round"/>
      <path d="M198 214q-6 54 8 126" stroke="#a0533a" stroke-width="3" fill="none" stroke-dasharray="7 6"/>
      <path d="M206 350V230" stroke="#3b7fd1" stroke-width="6" stroke-dasharray="10 8" opacity="0">
        <animate attributeName="opacity" values="0;1;1" keyTimes="0;.2;1" dur="1.5s" begin="indefinite" fill="freeze" id="m3go"/>
        <animate attributeName="stroke-dashoffset" from="0" to="-72" dur="1s" begin="m3go.begin" repeatCount="indefinite"/>
      </path>
      ${[["kantha","কণ্ঠ্য","ক খ গ ঘ ঙ · হ",206,236,"#2f6fd1"],["talu","তালব্য","চ ছ জ ঝ · শ",312,176,"#2f8f83"],["murdha","মূর্ধন্য","ট ঠ ড ঢ ড় ঢ়",384,170,"#7a4fb3"],["danta","দন্ত্য","ত থ দ ধ",438,206,"#e8a317"],["oshtha","ওষ্ঠ্য","প ফ ব ভ ম",478,236,"#e2553f"]].map(([k,n,l,x,y,c],i) => `<g data-part="${k}"><circle cx="${x}" cy="${y}" r="10" fill="${c}" opacity=".25"><animate attributeName="opacity" from=".25" to="1" dur=".4s" begin="m3go.begin+${1 + i*0.6}s" fill="freeze"/><animate attributeName="r" values="10;16;10" dur=".6s" begin="m3go.begin+${1 + i*0.6}s"/></circle><line x1="${x}" y1="${y}" x2="${68 + i*122}" y2="78" stroke="${c}" stroke-width="1.5" stroke-dasharray="3 3"/><rect x="${20 + i*122}" y="34" width="96" height="44" rx="9" fill="#fff" stroke="${c}" stroke-width="2"/><text x="${68 + i*122}" y="52" text-anchor="middle" font-size="14" font-weight="700" fill="${c}">${n}</text><text x="${68 + i*122}" y="70" text-anchor="middle" font-size="12" fill="#333">${l}</text></g>`).join("")}
      <text x="230" y="352" font-size="13" fill="#3b7fd1">ফুসফুস থেকে বাতাস ↑</text>
    </svg>`,
    start: ["m3go"],
    parts: {
      kantha: ["কণ্ঠ্য ধ্বনি", "উচ্চারণস্থান কণ্ঠ বা জিহ্বামূল: ক খ গ ঘ ঙ এবং হ। স্বরের মধ্যে অ, আ-ও কণ্ঠ্য।"],
      talu: ["তালব্য ধ্বনি", "জিভ তালু ছোঁয়: চ ছ জ ঝ এবং শ। স্বরের মধ্যে ই, ঈ তালব্য।"],
      murdha: ["মূর্ধন্য ধ্বনি", "জিভের ডগা তালুর অগ্রভাগ বা মূর্ধা ছোঁয়: ট ঠ ড ঢ ড় ঢ়। স্বরের মধ্যে ঋ মূর্ধন্য।"],
      danta: ["দন্ত্য ধ্বনি", "জিভের ডগা দাঁতের গোড়া (দন্তমূল) ছোঁয়: ত থ দ ধ।"],
      oshtha: ["ওষ্ঠ্য ধ্বনি", "দুই ঠোঁট মিলে বাধা দেয়: প ফ ব ভ ম। স্বরের মধ্যে উ, ঊ ওষ্ঠ্য।"]
    }
  },
  "c7-bangla2-4": {
    title: "সন্ধি: দুই ধ্বনির মিলন",
    intro: "“চালাও” চাপলে বাঁয়ের টুকরো আর ডানের টুকরো কাছে এসে মিশে যাবে — দেখো কোন ধ্বনি কীভাবে বদলায়। নিচের তিন উদাহরণে চাপ দিয়ে নিয়মটি পড়ো।",
    animated: true,
    svg: `<svg viewBox="0 0 640 360" role="img" aria-label="নব আর অন্ন দুই টুকরো মিলে নবান্ন; নিচে উৎ + চারণ = উচ্চারণ, সম্ + চয় = সঞ্চয়">
      <rect width="640" height="360" fill="#f4fbec"/>
      <g><g transform="translate(90 60)"><rect width="150" height="80" rx="12" fill="#3b9f6a"/><text x="75" y="52" text-anchor="middle" font-size="32" font-weight="700" fill="#fff">নব</text>
        <animateTransform attributeName="transform" type="translate" from="90 60" to="168 60" dur="1.2s" begin="indefinite" fill="freeze" id="s4go"/></g>
      <g transform="translate(400 60)"><rect width="150" height="80" rx="12" fill="#e8a317"/><text x="75" y="52" text-anchor="middle" font-size="32" font-weight="700" fill="#fff">অন্ন</text>
        <animateTransform attributeName="transform" type="translate" from="400 60" to="322 60" dur="1.2s" begin="s4go.begin" fill="freeze"/></g>
      <g opacity="0"><rect x="230" y="150" width="180" height="56" rx="14" fill="#c2562a"/><text x="320" y="187" text-anchor="middle" font-size="28" font-weight="700" fill="#fff">নবান্ন</text><text x="320" y="228" text-anchor="middle" font-size="15" fill="#7a2a10">অ + অ = আ (স্বরসন্ধি)</text>
        <animate attributeName="opacity" from="0" to="1" dur=".6s" begin="s4go.begin+1.2s" fill="freeze"/></g></g>
      ${[["e1","উৎ + চারণ","উচ্চারণ","ত্ + চ = চ্চ",40],["e2","দিক্ + অন্ত","দিগন্ত","ক্ + স্বর → গ্",250],["e3","সম্ + চয়","সঞ্চয়","ম্ + চ → ঞ্চ",460]].map(([k,a,b,r,x]) => `<g data-part="${k}"><rect x="${x}" y="262" width="140" height="78" rx="10" fill="#fff" stroke="#2f8f5a" stroke-width="2"/><text x="${x+70}" y="286" text-anchor="middle" font-size="15" fill="#333">${a}</text><text x="${x+70}" y="310" text-anchor="middle" font-size="18" font-weight="700" fill="#1f6a46">${b}</text><text x="${x+70}" y="330" text-anchor="middle" font-size="12" fill="#c2562a">${r}</text></g>`).join("")}
    </svg>`,
    start: ["s4go"],
    parts: {
      e1: ["ত্/দ্ + চ/ছ", "ত্ বা দ্-এর পরে চ বা ছ থাকলে ত্/দ্ হয় চ্: উৎ + চারণ = উচ্চারণ, উৎ + ছেদ = উচ্ছেদ।"],
      e2: ["বর্গের প্রথম ব্যঞ্জন + স্বর", "ক্ চ্ ট্ ত্ প্-এর পরে স্বর থাকলে সেই বর্গের তৃতীয় ব্যঞ্জন হয়: দিক্ + অন্ত = দিগন্ত, সৎ + ইচ্ছা = সদিচ্ছা।"],
      e3: ["ম্ + বর্গীয় ধ্বনি", "ম্-এর পরে চ থেকে ম পর্যন্ত বর্গীয় ধ্বনি থাকলে ম্ হয় সেই বর্গের পঞ্চম ধ্বনি: সম্ + চয় = সঞ্চয়, সম্ + তাপ = সন্তাপ।"]
    }
  },
  "c7-bangla2-5": {
    title: "ক্রিয়াকে প্রশ্ন করো, কারক বের করো",
    intro: "“চালাও” চাপলে ‘দান করেন’ ক্রিয়া থেকে ছয়টি প্রশ্ন একে একে ছুটে যাবে, আর বাক্যের ছয়টি পদ জ্বলে উঠবে। যেকোনো পদে চাপ দিয়ে তার কারক পড়ো।",
    animated: true,
    svg: `<svg viewBox="0 0 640 360" role="img" aria-label="বাক্য: বাবা প্রতিদিন সকালে গোলা থেকে নিজ হাতে গরিবদের ধান দান করেন — প্রতিটি পদের নিচে কারকের নাম">
      <rect width="640" height="360" fill="#f9f6ff"/>
      <g transform="translate(320 300)"><rect x="-70" y="-26" width="140" height="52" rx="16" fill="#7a4fb3"/><text y="7" text-anchor="middle" font-size="20" font-weight="700" fill="#fff">দান করেন</text></g>
      ${[["karta","বাবা","কে?","কর্তৃকারক",60,"#e2553f"],["adhikaran","প্রতিদিন সকালে","কখন?","অধিকরণ",164,"#4f8a3a"],["apadan","গোলা থেকে","কোথা হতে?","অপাদান",268,"#c2562a"],["karan","নিজ হাতে","কী দ্বারা?","করণ",372,"#2f8f83"],["sampradan","গরিবদের","কাকে দান?","সম্প্রদান",476,"#3b6fd1"],["karma","ধান","কী?","কর্মকারক",580,"#e8a317"]].map(([k,w,q,n,x,c],i) => `<g data-part="${k}"><path d="M320 274Q${(320 + x)/2} 180 ${x} 134" stroke="${c}" stroke-width="2.5" fill="none" stroke-dasharray="320" stroke-dashoffset="320"><animate attributeName="stroke-dashoffset" from="320" to="0" dur=".7s" begin="${i ? `c5go.begin+${i*0.7}s` : "indefinite"}" fill="freeze" ${i ? "" : 'id="c5go"'}/></path><rect x="${x-46}" y="56" width="92" height="44" rx="10" fill="#fff" stroke="${c}" stroke-width="3"/><text x="${x}" y="84" text-anchor="middle" font-size="${w.length > 8 ? 12 : 16}" font-weight="700" fill="${c}">${w}</text><text x="${x}" y="122" text-anchor="middle" font-size="12" fill="#555">${q}</text><text x="${x}" y="40" text-anchor="middle" font-size="13" font-weight="700" fill="${c}">${n}</text></g>`).join("")}
    </svg>`,
    start: ["c5go"],
    parts: {
      karta: ["কর্তৃকারক — বাবা", "কে দান করেন? বাবা। যে ক্রিয়া সম্পন্ন করে, সে-ই কর্তা। এখানে শূন্য বিভক্তি।"],
      adhikaran: ["অধিকরণ — প্রতিদিন সকালে", "কখন দান করেন? প্রতিদিন সকালে — ক্রিয়ার কালগত আধার, তাই কালাধিকরণ; ‘এ’ বিভক্তি সপ্তমী।"],
      apadan: ["অপাদান — গোলা থেকে", "কোথা থেকে? গোলা থেকে — ধান গোলা থেকে গৃহীত হয়েছে, তাই অপাদান; ‘থেকে’ পঞ্চমী বিভক্তি।"],
      karan: ["করণ — নিজ হাতে", "কী দ্বারা দান করেন? নিজ হাতে — ক্রিয়ার সহায় বা উপায়, তাই করণ; ‘এ’ বিভক্তি সপ্তমী।"],
      sampradan: ["সম্প্রদান — গরিবদের", "কাকে দান করেন? গরিবদের — স্বত্ব ত্যাগ করে দেওয়া হচ্ছে, তাই সম্প্রদান; ‘দের’ ষষ্ঠী বিভক্তি।"],
      karma: ["কর্মকারক — ধান", "কী দান করেন? ধান — কর্তা যাকে আশ্রয় করে ক্রিয়া সম্পন্ন করেন; শূন্য বিভক্তি।"]
    }
  }
});

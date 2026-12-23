// ৭ম শ্রেণির বিজ্ঞান: নোটের জন্য প্রশ্নপাঠের নিজস্ব আঁকা চলমান ও ছোঁয়া-যায় এমন চিত্র (SVG)।
// data-part দেওয়া অংশে চাপ দিলে parts-এর ব্যাখ্যা দেখায়; begin="indefinite" অ্যানিমেশন "চালাও" বোতামে চলে।
(() => {
const fade = (id, at) => `<animate attributeName="opacity" from="0" to="1" begin="${id}.begin+${at}s" dur=".6s" fill="freeze"/>`;
window.NOTE_DIAGRAMS = Object.assign(window.NOTE_DIAGRAMS || {}, {
  "c7-science-2": {
    title: "উদ্ভিদকোষ বনাম প্রাণিকোষ",
    intro: "কোষের যেকোনো অংশে চাপ দাও, তার কাজ নিচে দেখাবে। “চালাও” চাপলে যেসব অংশ শুধু একটি কোষে আছে, সেগুলো জ্বলে উঠবে।",
    animated: true,
    svg: `<svg viewBox="0 0 800 400" role="img" aria-label="উদ্ভিদকোষ ও প্রাণিকোষের চিহ্নিত চিত্র">
      <animate id="e2go" attributeName="opacity" from="1" to="1" begin="indefinite" dur=".1s"/>
      <text x="200" y="30" text-anchor="middle" font-size="20" font-weight="700" fill="#166534">উদ্ভিদকোষ</text>
      <text x="600" y="30" text-anchor="middle" font-size="20" font-weight="700" fill="#9f1239">প্রাণিকোষ</text>
      <g data-part="wall"><rect x="40" y="50" width="320" height="300" rx="14" fill="#dcfce7" stroke="#15803d" stroke-width="10"/></g>
      <g data-part="membrane"><rect x="52" y="62" width="296" height="276" rx="10" fill="#f0fdf4" stroke="#65a30d" stroke-width="3"/></g>
      <g data-part="vacuole"><rect x="110" y="110" width="180" height="180" rx="40" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><text x="200" y="205" text-anchor="middle" font-size="15" fill="#075985">কোষগহ্বর</text></g>
      <g data-part="nucleus"><circle cx="80" cy="100" r="22" fill="#c4b5fd" stroke="#6d28d9" stroke-width="2"/><circle cx="80" cy="100" r="7" fill="#6d28d9"/></g>
      <g data-part="plastid">${[[80,250],[315,120],[315,300],[150,320]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="18" ry="10" fill="#22c55e" stroke="#14532d" stroke-width="2"/>`).join("")}</g>
      <g data-part="mito">${[[320,210],[75,180]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="15" ry="8" fill="#fdba74" stroke="#c2410c" stroke-width="2"/>`).join("")}</g>
      <g data-part="membrane"><ellipse cx="600" cy="200" rx="160" ry="140" fill="#fff1f2" stroke="#e11d48" stroke-width="3"/></g>
      <g data-part="nucleus"><circle cx="600" cy="200" r="34" fill="#c4b5fd" stroke="#6d28d9" stroke-width="2"/><circle cx="600" cy="200" r="11" fill="#6d28d9"/></g>
      <g data-part="mito">${[[520,140],[690,260],[530,270]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="15" ry="8" fill="#fdba74" stroke="#c2410c" stroke-width="2"/>`).join("")}</g>
      <g data-part="centriole"><rect x="660" y="140" width="8" height="24" fill="#be123c"/><rect x="672" y="148" width="24" height="8" fill="#be123c"/></g>
      <g data-part="vacuole"><circle cx="560" cy="320" r="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/></g>
      <g opacity="0"><animate attributeName="opacity" from="0" to="1" begin="e2go.begin" dur=".6s" fill="freeze"/>
        <rect x="40" y="50" width="320" height="300" rx="14" fill="none" stroke="#facc15" stroke-width="5" stroke-dasharray="12 8"/>
        <text x="200" y="378" text-anchor="middle" font-size="15" font-weight="700" fill="#a16207">শুধু উদ্ভিদকোষে: কোষপ্রাচীর, প্লাস্টিড, বড় কোষগহ্বর</text></g>
      <g opacity="0"><animate attributeName="opacity" from="0" to="1" begin="e2go.begin+1.2s" dur=".6s" fill="freeze"/>
        <circle cx="682" cy="152" r="26" fill="none" stroke="#facc15" stroke-width="4"/>
        <text x="600" y="378" text-anchor="middle" font-size="15" font-weight="700" fill="#a16207">শুধু প্রাণিকোষে: সেন্ট্রিওল</text></g>
    </svg>`,
    start: ["e2go"],
    parts: {
      wall: ["কোষপ্রাচীর", "সেলুলোজে তৈরি জড় ও পুরু আবরণ। শুধু উদ্ভিদকোষে থাকে; কোষকে নির্দিষ্ট আকার ও দৃঢ়তা দেয়।"],
      membrane: ["কোষঝিল্লি (প্লাজমামেমব্রেন)", "দ্বিস্তরবিশিষ্ট ফসফোলিপিডের নরম পর্দা। দুই কোষেই থাকে; কোষে কী ঢুকবে-বেরোবে তা নিয়ন্ত্রণ করে।"],
      vacuole: ["কোষগহ্বর", "কোষরসে ভরা থলি। উদ্ভিদকোষে বড় ও একটি, তাই নিউক্লিয়াস একপাশে সরে যায়; প্রাণিকোষে ছোট বা থাকে না।"],
      nucleus: ["নিউক্লিয়াস", "কোষের নিয়ন্ত্রণকেন্দ্র। চার অংশ: নিউক্লিয়ার পর্দা, নিউক্লিওপ্লাজম, নিউক্লিওলাস ও ক্রোমাটিন তন্তু।"],
      plastid: ["প্লাস্টিড (ক্লোরোপ্লাস্ট)", "শুধু উদ্ভিদকোষে। সবুজ ক্লোরোপ্লাস্টে সালোকসংশ্লেষণ হয়; ক্রোমোপ্লাস্ট রং দেয়, লিউকোপ্লাস্ট খাদ্য জমায়।"],
      mito: ["মাইটোকন্ড্রিয়া", "কোষের শক্তিঘর। খাদ্য জারিত হয়ে শক্তি তৈরি হয়; দুই কোষেই থাকে।"],
      centriole: ["সেন্ট্রিওল", "নিউক্লিয়াসের কাছে দুটি ফাঁপা নলাকার অঙ্গাণু; প্রাণিকোষে থাকে, কোষ বিভাজনে সাহায্য করে।"]
    }
  },
  "c7-science-3": {
    title: "রূপান্তরিত মূল, কাণ্ড ও পাতা",
    intro: "প্রতিটি ছবিতে চাপ দাও — কোন অঙ্গ কী কাজে রূপান্তরিত হয়েছে দেখাবে। “চালাও” চাপলে মূল, কাণ্ড ও পাতা আলাদা রঙে সাজবে।",
    animated: true,
    svg: `<svg viewBox="0 0 800 400" role="img" aria-label="গাজর, মিষ্টি আলু, বটের স্তম্ভমূল, শ্বাসমূল, গোল আলু, আদা, পেঁয়াজ, ফণীমনসা ও কলসি উদ্ভিদের ছবি">
      <animate id="e3go" attributeName="opacity" from="1" to="1" begin="indefinite" dur=".1s"/>
      ${[["রূপান্তরিত মূল",20,"#fef3c7","#b45309",0],["রূপান্তরিত কাণ্ড",280,"#dcfce7","#15803d",1],["রূপান্তরিত পাতা",540,"#e0f2fe","#0369a1",2]].map(([t,x,f,s,i])=>`<g><rect x="${x}" y="20" width="240" height="360" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/><rect x="${x}" y="20" width="240" height="360" rx="16" fill="${f}" stroke="${s}" stroke-width="3" opacity="0"><animate attributeName="opacity" from="0" to="1" begin="e3go.begin+${i}s" dur=".6s" fill="freeze"/></rect><text x="${x+120}" y="50" text-anchor="middle" font-size="18" font-weight="700" fill="${s}">${t}</text></g>`).join("")}
      <g data-part="carrot"><path d="M70 80 L110 80 L90 170 Z" fill="#f97316"/><path d="M80 80 l-10 -18 M90 80 l0 -20 M100 80 l10 -18" stroke="#16a34a" stroke-width="4"/><text x="90" y="190" text-anchor="middle" font-size="14">গাজর</text></g>
      <g data-part="sweet"><ellipse cx="185" cy="120" rx="38" ry="22" fill="#be185d"/><path d="M147 120 q-15 0 -25 10 M223 120 q15 0 25 10" stroke="#78350f" stroke-width="3" fill="none"/><text x="185" y="190" text-anchor="middle" font-size="14">মিষ্টি আলু</text></g>
      <g data-part="prop"><rect x="70" y="215" width="18" height="120" fill="#78350f"/><path d="M60 225 h80" stroke="#15803d" stroke-width="14"/><path d="M125 232 v105 M105 232 v105" stroke="#92400e" stroke-width="5"/><text x="95" y="360" text-anchor="middle" font-size="14">বটের স্তম্ভমূল</text></g>
      <g data-part="pneum"><path d="M160 320 h80" stroke="#78350f" stroke-width="5"/>${[170,190,210,230].map(x=>`<path d="M${x} 320 v-45" stroke="#92400e" stroke-width="5"/>`).join("")}<path d="M150 322 h100 v14 h-100z" fill="#a8a29e"/><text x="200" y="360" text-anchor="middle" font-size="14">শ্বাসমূল</text></g>
      <g data-part="tuber"><ellipse cx="340" cy="125" rx="42" ry="30" fill="#d4a373"/>${[[325,115],[352,135],[345,108]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#7c4a1e"/>`).join("")}<text x="340" y="190" text-anchor="middle" font-size="14">গোল আলু</text></g>
      <g data-part="rhizome"><path d="M410 130 q15 -25 35 -5 q15 -25 30 0 q10 20 -10 25 q-25 10 -45 0 q-20 5 -10 -20z" fill="#e9c46a" stroke="#a16207" stroke-width="2"/><text x="450" y="190" text-anchor="middle" font-size="14">আদা</text></g>
      <g data-part="bulb"><path d="M345 330 q-40 -10 -30 -50 q10 -30 30 -45 q20 15 30 45 q10 40 -30 50z" fill="#c084fc" stroke="#7e22ce" stroke-width="2"/><path d="M335 330 l-8 18 M345 330 v20 M355 330 l8 18" stroke="#78350f" stroke-width="2"/><text x="345" y="368" text-anchor="middle" font-size="14">পেঁয়াজ (কন্দ)</text></g>
      <g data-part="cactus"><rect x="430" y="240" width="40" height="70" rx="18" fill="#22c55e"/><ellipse cx="420" cy="235" rx="22" ry="16" fill="#16a34a"/><ellipse cx="480" cy="225" rx="22" ry="16" fill="#16a34a"/><text x="450" y="340" text-anchor="middle" font-size="14">ফণীমনসা</text><text x="450" y="358" text-anchor="middle" font-size="12">(পর্ণকাণ্ড)</text></g>
      <g data-part="pitcher"><path d="M600 90 q-25 40 0 90 q25 15 50 0 q25 -50 0 -90z" fill="#86efac" stroke="#15803d" stroke-width="3"/><ellipse cx="625" cy="90" rx="26" ry="8" fill="#14532d"/><text x="625" y="205" text-anchor="middle" font-size="14">কলসি উদ্ভিদ</text></g>
      <g data-part="tendril"><path d="M700 170 q0 -40 20 -60 q20 -20 5 -35 q-15 -10 -10 10 q5 15 15 5" fill="none" stroke="#16a34a" stroke-width="4"/><text x="720" y="205" text-anchor="middle" font-size="14">আকর্ষী</text></g>
      <g data-part="bryo"><ellipse cx="625" cy="290" rx="50" ry="26" fill="#4ade80" stroke="#166534" stroke-width="2"/>${[590,610,630,650].map(x=>`<circle cx="${x}" cy="${x%20?266:314}" r="5" fill="#bbf7d0" stroke="#166534"/>`).join("")}<text x="625" y="345" text-anchor="middle" font-size="14">পাথরকুচি</text></g>
      <g data-part="onionleaf"><path d="M720 320 q-25 -20 -10 -70 q25 30 10 70z" fill="#f5d0fe" stroke="#a21caf" stroke-width="2"/><text x="715" y="345" text-anchor="middle" font-size="14">শল্কপত্র</text></g>
    </svg>`,
    start: ["e3go"],
    parts: {
      carrot: ["গাজর — গাজরাকৃতি মূল", "প্রধান মূল খাদ্য জমিয়ে মোটা হয়েছে: ওপরে মোটা, নিচে ক্রমশ সরু।"],
      sweet: ["মিষ্টি আলু — কন্দাল মূল", "অস্থানিক মূল অনিয়মিতভাবে ফুলে খাদ্য জমায়। এতে মুকুল বা পর্ব নেই, তাই এটি মূল।"],
      prop: ["স্তম্ভমূল", "বটের শাখা থেকে মূল খাড়া নেমে মাটিতে ঢোকে এবং খুঁটির মতো ভারী ডালের ভার বহন করে।"],
      pneum: ["শ্বাসমূল", "সুন্দরবনের লবণাক্ত কাদামাটিতে অক্সিজেন কম; মূল ওপরে উঠে ছোট ছিদ্র দিয়ে শ্বাস নেয়।"],
      tuber: ["গোল আলু — টিউবার (কাণ্ড)", "গায়ের ‘চোখ’গুলো কাক্ষিক মুকুল; এখান থেকে নতুন গাছ হয়। তাই এটি মূল নয়, কাণ্ড।"],
      rhizome: ["আদা — রাইজোম (কাণ্ড)", "মাটির নিচে সমান্তরালভাবে খাদ্য জমায়; স্পষ্ট পর্ব-পর্বমধ্য ও শল্কপত্র আছে।"],
      bulb: ["পেঁয়াজ — কন্দ (কাণ্ড)", "খুব ছোট চ্যাপ্টা কাণ্ড ঘিরে রসালো শল্কপত্রে খাদ্য জমে; নিচে গুচ্ছমূল।"],
      cactus: ["ফণীমনসা — পর্ণকাণ্ড", "কাণ্ড পাতার মতো চ্যাপ্টা ও সবুজ হয়ে খাদ্য তৈরি করে এবং পানি জমায়।"],
      pitcher: ["কলসি উদ্ভিদ — পতঙ্গ ফাঁদ", "পাতা কলসির মতো হয়ে পোকা ধরে, তা থেকে পুষ্টি নেয়।"],
      tendril: ["আকর্ষী", "পাতা বা তার অংশ প্যাঁচানো স্প্রিংয়ের মতো হয়ে অবলম্বন আঁকড়ে ধরে গাছকে ওপরে তোলে।"],
      bryo: ["পাথরকুচি — প্রজনন পাতা", "পাতার কিনারায় কুঁড়ি গজায়, সেখান থেকে মূল বের হয়ে নতুন গাছ হয়।"],
      onionleaf: ["শল্কপত্র", "ভূনিম্নস্থ কাণ্ডের পাতলা আঁশের মতো পাতা; পেঁয়াজে রসালো হয়ে খাদ্য জমায়।"]
    }
  },
  "c7-science-1": {
    title: "অণুবীক্ষণে নিম্নশ্রেণির জীব",
    intro: "“চালাও” চাপলে একে একে পাঁচ ধরনের নিম্নশ্রেণির জীব দেখা যাবে, আর ব্যাকটেরিয়াটি দুই ভাগ হয়ে সংখ্যায় বাড়বে। যেকোনো জীবে চাপ দিয়ে পরিচয় দেখো।",
    animated: true,
    svg: `<svg viewBox="0 0 800 380" role="img" aria-label="ভাইরাস, ব্যাকটেরিয়া, ছত্রাক, শৈবাল ও অ্যামিবার ছবি">
      <rect x="0" y="0" width="800" height="380" fill="#f7fbff"/>
      <animate id="e1go" attributeName="opacity" from="1" to="1" begin="indefinite" dur=".1s"/>
      ${[["virus",90,"ভাইরাস","#b42318"],["bacteria",250,"ব্যাকটেরিয়া","#6b3fa0"],["fungus",410,"ছত্রাক","#8a5a1d"],["algae",570,"শৈবাল","#1f6b44"],["protozoa",720,"প্রোটোজোয়া","#1d6f8a"]].map(([p,x,t,c],i)=>`<g data-part="${p}" opacity="0">${fade("e1go", i*0.7)}<circle cx="${x}" cy="170" r="70" fill="#fff" stroke="${c}" stroke-width="3"/><text x="${x}" y="275" text-anchor="middle" font-size="18" font-weight="700" fill="${c}">${t}</text></g>`).join("")}
      <g data-part="virus" opacity="0">${fade("e1go",0)}
        <polygon points="90,130 113,143 113,169 90,182 67,169 67,143" fill="#fde4e1" stroke="#b42318" stroke-width="3"/>
        <circle cx="90" cy="156" r="10" fill="#b42318" opacity=".5"/>
        <rect x="86" y="182" width="8" height="28" fill="#b42318"/>
        <path d="M90 210 l-22 18 M90 210 l22 18 M90 210 l-10 24 M90 210 l10 24" stroke="#b42318" stroke-width="3" fill="none"/>
      </g>
      <g data-part="bacteria" opacity="0">${fade("e1go",0.7)}
        <g><rect x="215" y="156" width="70" height="28" rx="14" fill="#efe5fa" stroke="#6b3fa0" stroke-width="3"/>
          <path d="M285 170 q12 -12 24 0 t24 0" stroke="#6b3fa0" stroke-width="2.5" fill="none"/>
          <animateTransform attributeName="transform" type="translate" values="0 0;0 -26" begin="e1go.begin+4s" dur="1s" fill="freeze"/></g>
        <g opacity="0"><rect x="215" y="156" width="70" height="28" rx="14" fill="#efe5fa" stroke="#6b3fa0" stroke-width="3"/>
          <animate attributeName="opacity" from="0" to="1" begin="e1go.begin+4s" dur=".3s" fill="freeze"/>
          <animateTransform attributeName="transform" type="translate" values="0 0;0 26" begin="e1go.begin+4s" dur="1s" fill="freeze"/></g>
        <text x="250" y="300" text-anchor="middle" font-size="13" fill="#6b3fa0" opacity="0">দুই ভাগ হয়ে বংশবৃদ্ধি<animate attributeName="opacity" from="0" to="1" begin="e1go.begin+4.8s" dur=".5s" fill="freeze"/></text>
      </g>
      <g data-part="fungus" opacity="0">${fade("e1go",1.4)}
        <path d="M360 215 q50 -12 100 0" stroke="#8a5a1d" stroke-width="3" fill="none"/>
        ${[380,410,440].map((x,i)=>`<line x1="${x}" y1="212" x2="${x}" y2="${140+i*8}" stroke="#8a5a1d" stroke-width="3"/><circle cx="${x}" cy="${132+i*8}" r="11" fill="#2f2a25"/>`).join("")}
      </g>
      <g data-part="algae" opacity="0">${fade("e1go",2.1)}
        ${[0,1,2,3,4].map(i=>`<rect x="${515+i*22}" y="158" width="22" height="26" fill="#d6f1dc" stroke="#1f6b44" stroke-width="2.5"/><path d="M${519+i*22} 171 q7 -9 14 0 t0 0" stroke="#2e9a55" stroke-width="3" fill="none"/>`).join("")}
      </g>
      <g data-part="protozoa" opacity="0">${fade("e1go",2.8)}
        <path d="M690 160 q10 -34 36 -20 q30 -8 28 22 q18 26 -10 34 q-14 24 -36 6 q-34 4 -18 -42z" fill="#e3f3f8" stroke="#1d6f8a" stroke-width="3">
          <animate attributeName="d" values="M690 160 q10 -34 36 -20 q30 -8 28 22 q18 26 -10 34 q-14 24 -36 6 q-34 4 -18 -42z;M686 166 q16 -40 40 -22 q22 -4 30 26 q10 24 -14 30 q-16 22 -38 4 q-28 0 -18 -38z;M690 160 q10 -34 36 -20 q30 -8 28 22 q18 26 -10 34 q-14 24 -36 6 q-34 4 -18 -42z" begin="e1go.begin+3s" dur="2.4s" repeatCount="2"/></path>
        <circle cx="720" cy="170" r="9" fill="#1d6f8a" opacity=".6"/>
      </g>
      <text x="400" y="345" text-anchor="middle" font-size="15" fill="#5a6b80">সবগুলোই খুব ছোট; বেশির ভাগকে দেখতে অণুবীক্ষণযন্ত্র লাগে (ছবি বড় করে আঁকা)</text>
    </svg>`,
    start: ["e1go"],
    parts: {
      virus: ["ভাইরাস", "এর কোনো কোষ নেই; প্রোটিনের আবরণের ভেতরে বংশগত বস্তু থাকে। জীবিত কোষের ভেতরে ঢুকলে সংখ্যায় বাড়ে, বাইরে জড়ের মতো থাকে। ডেঙ্গু, হাম, করোনা ভাইরাসজনিত রোগ।"],
      bacteria: ["ব্যাকটেরিয়া", "এককোষী জীব, কোষে সুগঠিত নিউক্লিয়াস নেই। একটি কোষ দুই ভাগ হয়ে খুব দ্রুত বংশবৃদ্ধি করে। দই তৈরির ল্যাক্টোব্যাসিলাস উপকারী, কলেরার জীবাণু ক্ষতিকর।"],
      fungus: ["ছত্রাক", "ক্লোরোফিল নেই, তাই নিজে খাদ্য তৈরি করতে পারে না। সুতার মতো অংশ (হাইফা) দিয়ে পচা বস্তু থেকে খাদ্য শোষণ করে; মাথার কালো গোল অংশে রেণু থাকে। যেমন রুটির ছত্রাক, মাশরুম, ইস্ট।"],
      algae: ["শৈবাল", "ক্লোরোফিল আছে বলে সবুজ এবং নিজে খাদ্য তৈরি করে। পানিতে বা স্যাঁতসেঁতে জায়গায় জন্মায়। এখানে সুতার মতো সাজানো কোষ দেখানো হয়েছে, যেমন স্পাইরোগাইরা।"],
      protozoa: ["প্রোটোজোয়া (অ্যামিবা)", "এককোষী প্রাণীসদৃশ জীব, কোষে সুগঠিত নিউক্লিয়াস আছে। অ্যামিবা দেহের আকার বদলে চলাফেরা করে ও খাদ্য ধরে। কিছু প্রোটোজোয়া আমাশয় ও ম্যালেরিয়া রোগ ঘটায়।"]
    }
  },

  "c7-science-4": {
    title: "মাইটোকন্ড্রিয়ায় শ্বসন",
    intro: "“চালাও” চাপলে গ্লুকোজ ও অক্সিজেন কোষের শক্তিঘরে ঢুকবে, আর বেরিয়ে আসবে কার্বন ডাই-অক্সাইড, পানি ও শক্তি।",
    animated: true,
    svg: `<svg viewBox="0 0 800 380" role="img" aria-label="কোষের মাইটোকন্ড্রিয়ায় গ্লুকোজ ও অক্সিজেন ঢুকে কার্বন ডাই-অক্সাইড, পানি ও শক্তি বের হচ্ছে">
      <animate id="e4go" attributeName="opacity" from="1" to="1" begin="indefinite" dur=".1s"/>
      <ellipse cx="400" cy="190" rx="300" ry="160" fill="#f4f8ee" stroke="#7a9a4a" stroke-width="3" data-part="cell"/>
      <g data-part="mito"><ellipse cx="400" cy="190" rx="120" ry="62" fill="#fde7d4" stroke="#c2410c" stroke-width="4"/>
        <path d="M300 190 q15 -40 30 0 t30 0 t30 0 t30 0 t30 0 t30 0" fill="none" stroke="#c2410c" stroke-width="3"/>
        <text x="400" y="270" text-anchor="middle" font-size="16" font-weight="700" fill="#c2410c">মাইটোকন্ড্রিয়া</text></g>
      <path id="e4p1" d="M40 110 C150 110 220 150 300 175" fill="none"/>
      <path id="e4p2" d="M40 280 C150 280 220 230 300 205" fill="none"/>
      <path id="e4p3" d="M500 175 C580 150 650 110 760 110" fill="none"/>
      <path id="e4p4" d="M500 205 C580 230 650 280 760 280" fill="none"/>
      <text x="40" y="95" font-size="16" font-weight="700" fill="#a2600f" data-part="glucose">গ্লুকোজ (খাদ্য)</text>
      <text x="40" y="310" font-size="16" font-weight="700" fill="#1d6f8a" data-part="oxygen">অক্সিজেন</text>
      <text x="760" y="95" text-anchor="end" font-size="16" font-weight="700" fill="#555" data-part="co2">কার্বন ডাই-অক্সাইড</text>
      <text x="760" y="310" text-anchor="end" font-size="16" font-weight="700" fill="#2563eb" data-part="water">পানি</text>
      ${[0,.5,1].map(d=>`<g data-part="glucose"><rect x="-9" y="-9" width="18" height="18" rx="4" fill="#f59e0b" opacity="0"><animate attributeName="opacity" from="0" to="1" begin="e4go.begin+${d}s" dur=".2s" fill="freeze"/></rect><animateMotion begin="e4go.begin+${d}s" dur="2s" fill="freeze"><mpath href="#e4p1"/></animateMotion></g>`).join("")}
      ${[0,.5,1].map(d=>`<g data-part="oxygen"><circle r="9" fill="#38bdf8" opacity="0"><animate attributeName="opacity" from="0" to="1" begin="e4go.begin+${d}s" dur=".2s" fill="freeze"/></circle><animateMotion begin="e4go.begin+${d}s" dur="2s" fill="freeze"><mpath href="#e4p2"/></animateMotion></g>`).join("")}
      ${[0,.5,1].map(d=>`<g data-part="co2"><circle r="9" fill="#6b7280" opacity="0"><animate attributeName="opacity" from="0" to="1" begin="e4go.begin+${3+d}s" dur=".2s" fill="freeze"/></circle><animateMotion begin="e4go.begin+${3+d}s" dur="2s" fill="freeze"><mpath href="#e4p3"/></animateMotion></g>`).join("")}
      ${[0,.5,1].map(d=>`<g data-part="water"><circle r="8" fill="#2563eb" opacity="0"><animate attributeName="opacity" from="0" to="1" begin="e4go.begin+${3+d}s" dur=".2s" fill="freeze"/></circle><animateMotion begin="e4go.begin+${3+d}s" dur="2s" fill="freeze"><mpath href="#e4p4"/></animateMotion></g>`).join("")}
      <g data-part="energy" opacity="0"><animate attributeName="opacity" values="0;1;.4;1" begin="e4go.begin+2.6s" dur="1.2s" fill="freeze"/>
        <polygon points="400,105 380,150 398,150 384,190 424,138 404,138 418,105" fill="#facc15" stroke="#a16207" stroke-width="2.5"/>
        <text x="400" y="95" text-anchor="middle" font-size="16" font-weight="700" fill="#a16207">শক্তি (ATP)</text></g>
      <text x="400" y="365" text-anchor="middle" font-size="15" fill="#1e3a5f">গ্লুকোজ + অক্সিজেন → কার্বন ডাই-অক্সাইড + পানি + শক্তি</text>
    </svg>`,
    start: ["e4go"],
    parts: {
      cell: ["জীবকোষ", "দেহের প্রতিটি জীবিত কোষে শ্বসন চলে। শ্বসন থামলে কোষ শক্তি পায় না এবং মরে যায়।"],
      mito: ["মাইটোকন্ড্রিয়া", "কোষের শক্তিঘর। এর ভাঁজ করা ভেতরের পর্দায় খাদ্য জারিত হয়ে শক্তি মুক্ত হয়।"],
      glucose: ["গ্লুকোজ", "খাদ্যের শর্করা পরিপাক হয়ে গ্লুকোজ হয়, যা রক্তের মাধ্যমে কোষে আসে। শ্বসনে এটিই জ্বালানি।"],
      oxygen: ["অক্সিজেন", "শ্বাসের সাথে নেওয়া অক্সিজেন রক্ত দিয়ে কোষে আসে। অক্সিজেন থাকলে সবাত শ্বসন হয় এবং বেশি শক্তি পাওয়া যায়।"],
      co2: ["কার্বন ডাই-অক্সাইড", "শ্বসনের বর্জ্য গ্যাস। রক্তের মাধ্যমে ফুসফুসে গিয়ে নিঃশ্বাসের সাথে বেরিয়ে যায়।"],
      water: ["পানি", "শ্বসনে উৎপন্ন হয় এবং দেহের কাজে লাগে বা বর্জ্য হিসেবে বেরিয়ে যায়।"],
      energy: ["শক্তি", "শ্বসনে মুক্ত শক্তি ATP নামের অণুতে জমা থাকে। এই শক্তিতে চলাফেরা, বৃদ্ধি, দেহের তাপ বজায় রাখা ইত্যাদি সব কাজ হয়।"]
    }
  },

  "c7-science-5": {
    title: "পরিপাকনালিতে খাবারের যাত্রা",
    intro: "“চালাও” চাপলে এক টুকরা খাবার মুখ থেকে পরিপাকনালির পথ ধরে এগোবে। প্রতিটি অঙ্গে চাপ দিয়ে সেখানে কী ঘটে দেখো।",
    animated: true,
    svg: `<svg viewBox="0 0 640 420" role="img" aria-label="মানুষের পরিপাকতন্ত্র: মুখ, অন্ননালি, পাকস্থলী, যকৃৎ, ক্ষুদ্রান্ত্র, বৃহদন্ত্র">
      <animate id="e5go" attributeName="opacity" from="1" to="1" begin="indefinite" dur=".1s"/>
      <path d="M260 40 q60 -30 120 0 q10 40 -20 60 h-80 q-30 -20 -20 -60z" fill="#fde2d0" stroke="#b45309" stroke-width="3" data-part="mouth"/>
      <rect x="306" y="100" width="28" height="110" rx="12" fill="#fbcfb4" stroke="#b45309" stroke-width="3" data-part="esophagus"/>
      <path d="M230 165 q-40 -10 -30 40 q10 40 60 26 q40 -12 40 -60z" fill="#c2410c" opacity=".85" data-part="liver"/>
      <path d="M330 200 q90 -10 90 50 q0 50 -70 45 q-30 -2 -40 -30z" fill="#f9a87b" stroke="#b45309" stroke-width="3" data-part="stomach"/>
      <path d="M220 300 h220 v110 h-220z" fill="none" stroke="#a16207" stroke-width="16" stroke-linejoin="round" data-part="large"/>
      <path d="M250 320 q40 -10 60 10 t60 0 t40 0 q10 20 -30 25 t-60 0 t-60 5 q-20 10 0 25 t60 0 t60 0" fill="none" stroke="#f472b6" stroke-width="10" stroke-linecap="round" data-part="small"/>
      <path id="e5path" d="M320 70 L320 205 Q380 215 375 255 Q370 290 330 300 L250 320 Q290 310 310 330 T370 330 T410 330 Q420 350 380 355 T320 355 T260 360 Q240 370 260 385 T320 385 T380 385 L440 405 L440 300 L220 300 L220 410" fill="none"/>
      <circle r="11" fill="#16a34a" stroke="#14532d" stroke-width="2" opacity="0"><animate attributeName="opacity" from="0" to="1" begin="e5go.begin" dur=".2s" fill="freeze"/>
        <animate attributeName="r" values="11;11;8;5" keyTimes="0;.3;.6;1" begin="e5go.begin" dur="9s" fill="freeze"/>
        <animateMotion begin="e5go.begin" dur="9s" fill="freeze"><mpath href="#e5path"/></animateMotion></circle>
      ${[["মুখগহ্বর",470,55,"mouth"],["অন্ননালি",470,140,"esophagus"],["পাকস্থলী",470,240,"stomach"],["ক্ষুদ্রান্ত্র",120,345,"small"],["বৃহদন্ত্র",470,320,"large"],["যকৃৎ",120,190,"liver"]].map(([t,x,y,p])=>`<text x="${x}" y="${y}" font-size="17" font-weight="700" fill="#7c2d12" data-part="${p}" text-anchor="${x<300?'end':'start'}">${t}</text>`).join("")}
    </svg>`,
    start: ["e5go"],
    parts: {
      mouth: ["মুখগহ্বর", "দাঁত খাবারকে চিবিয়ে ছোট করে। লালারসের এনজাইম শ্বেতসার ভাঙা শুরু করে, তাই ভাত বেশিক্ষণ চিবালে মিষ্টি লাগে।"],
      esophagus: ["অন্ননালি", "মুখ থেকে পাকস্থলী পর্যন্ত নল। এর পেশি ঢেউয়ের মতো সংকুচিত হয়ে খাবারকে নিচে ঠেলে দেয়।"],
      stomach: ["পাকস্থলী", "থলির মতো অঙ্গ। পাচকরস ও এসিড খাবারকে মণ্ডে পরিণত করে এবং আমিষের পরিপাক শুরু হয়।"],
      liver: ["যকৃৎ", "দেহের সবচেয়ে বড় গ্রন্থি। এর তৈরি পিত্তরস ক্ষুদ্রান্ত্রে চর্বি পরিপাকে সাহায্য করে।"],
      small: ["ক্ষুদ্রান্ত্র", "এখানে সব খাদ্যের পরিপাক শেষ হয়। ভেতরের প্রাচীরের আঙুলের মতো ভিলাই পরিপাক হওয়া খাদ্য শোষণ করে রক্তে পাঠায়।"],
      large: ["বৃহদন্ত্র", "অপাচ্য খাদ্য থেকে পানি শোষণ করে এবং বাকি অংশ মল হিসেবে মলাশয় দিয়ে বের হয়ে যায়।"]
    }
  },

  "c7-science-6": {
    title: "কার্বন পরমাণুর গঠন",
    intro: "“চালাও” চাপলে ইলেকট্রনগুলো নিউক্লিয়াসের চারদিকে নিজ নিজ কক্ষপথে ঘুরবে। নিউক্লিয়াস, প্রোটন, নিউট্রন বা ইলেকট্রনে চাপ দিয়ে দেখো।",
    animated: true,
    svg: `<svg viewBox="0 0 640 380" role="img" aria-label="কার্বন পরমাণু: নিউক্লিয়াসে ৬টি প্রোটন ও ৬টি নিউট্রন, প্রথম কক্ষপথে ২টি ও দ্বিতীয় কক্ষপথে ৪টি ইলেকট্রন">
      <animate id="e6go" attributeName="opacity" from="1" to="1" begin="indefinite" dur=".1s"/>
      <circle cx="320" cy="190" r="80" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 5" data-part="shell1"/>
      <circle cx="320" cy="190" r="150" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 5" data-part="shell2"/>
      <g data-part="nucleus">
        ${[[-14,-14,"p"],[14,-14,"n"],[0,-26,"p"],[-26,0,"n"],[0,0,"p"],[26,0,"n"],[-14,14,"p"],[14,14,"n"],[0,26,"p"],[-26,-26,"n"],[26,26,"p"],[26,-26,"n"]].map(([dx,dy,k])=>`<circle cx="${320+dx}" cy="${190+dy}" r="13" fill="${k==="p"?"#ef4444":"#9ca3af"}" stroke="#fff" stroke-width="1.5" data-part="${k==="p"?"proton":"neutron"}"/><text x="${320+dx}" y="${195+dy}" text-anchor="middle" font-size="12" font-weight="700" fill="#fff" pointer-events="none">${k==="p"?"+":""}</text>`).join("")}
      </g>
      <g><animateTransform attributeName="transform" type="rotate" from="0 320 190" to="360 320 190" begin="e6go.begin" dur="3s" repeatCount="4"/>
        ${[0,180].map(a=>`<circle cx="${320+80*Math.cos(a*Math.PI/180)}" cy="${190+80*Math.sin(a*Math.PI/180)}" r="10" fill="#2563eb" data-part="electron"/>`).join("")}</g>
      <g><animateTransform attributeName="transform" type="rotate" from="0 320 190" to="-360 320 190" begin="e6go.begin" dur="6s" repeatCount="2"/>
        ${[45,135,225,315].map(a=>`<circle cx="${(320+150*Math.cos(a*Math.PI/180)).toFixed(1)}" cy="${(190+150*Math.sin(a*Math.PI/180)).toFixed(1)}" r="10" fill="#2563eb" data-part="electron"/>`).join("")}</g>
      <g font-size="15" font-weight="700"><circle cx="40" cy="30" r="9" fill="#ef4444"/><text x="56" y="35" fill="#b91c1c">প্রোটন (৬)</text>
        <circle cx="40" cy="58" r="9" fill="#9ca3af"/><text x="56" y="63" fill="#4b5563">নিউট্রন (৬)</text>
        <circle cx="40" cy="86" r="9" fill="#2563eb"/><text x="56" y="91" fill="#1d4ed8">ইলেকট্রন (৬)</text></g>
      <text x="600" y="360" text-anchor="end" font-size="15" fill="#1e3a5f">ইলেকট্রন বিন্যাস: ২, ৪ · ভরসংখ্যা = ৬ + ৬ = ১২</text>
    </svg>`,
    start: ["e6go"],
    parts: {
      nucleus: ["নিউক্লিয়াস", "পরমাণুর কেন্দ্র, যেখানে প্রোটন ও নিউট্রন থাকে। পরমাণুর প্রায় সব ভর এখানে।"],
      proton: ["প্রোটন", "ধনাত্মক চার্জযুক্ত কণা। কার্বনে ৬টি প্রোটন, তাই এর পারমাণবিক সংখ্যা ৬। প্রোটন সংখ্যাই মৌলটি কোনটি তা ঠিক করে।"],
      neutron: ["নিউট্রন", "চার্জহীন কণা, ভর প্রায় প্রোটনের সমান। ভরসংখ্যা = প্রোটন + নিউট্রন = ৬ + ৬ = ১২।"],
      electron: ["ইলেকট্রন", "ঋণাত্মক চার্জযুক্ত অতি হালকা কণা, নিউক্লিয়াসের চারদিকে ঘোরে। নিরপেক্ষ পরমাণুতে ইলেকট্রন সংখ্যা প্রোটন সংখ্যার সমান।"],
      shell1: ["প্রথম কক্ষপথ", "নিউক্লিয়াসের সবচেয়ে কাছের কক্ষপথে সর্বোচ্চ ২টি ইলেকট্রন থাকতে পারে। কার্বনে এখানে ২টি।"],
      shell2: ["দ্বিতীয় কক্ষপথ", "এখানে সর্বোচ্চ ৮টি ইলেকট্রন থাকতে পারে; কার্বনের বাকি ৪টি ইলেকট্রন এখানে থাকে।"]
    }
  },

  "c7-science-7": {
    title: "বিভব শক্তি থেকে গতিশক্তি",
    intro: "“চালাও” চাপলে তাক থেকে বলটি পড়বে। পাশের দুটি দণ্ডে দেখো, পড়ার সময় বিভব শক্তি কমছে আর গতিশক্তি বাড়ছে, কিন্তু মোট শক্তি একই থাকছে।",
    animated: true,
    svg: `<svg viewBox="0 0 640 380" role="img" aria-label="তাক থেকে বল পড়ছে, বিভব শক্তি কমছে ও গতিশক্তি বাড়ছে">
      <animate id="e7go" attributeName="opacity" from="1" to="1" begin="indefinite" dur=".1s"/>
      <rect x="60" y="80" width="160" height="14" fill="#92400e" data-part="shelf"/>
      <rect x="60" y="94" width="10" height="250" fill="#b45309"/>
      <line x1="30" y1="344" x2="380" y2="344" stroke="#475569" stroke-width="4" data-part="floor"/>
      <circle cx="190" cy="62" r="18" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.5" data-part="ball">
        <animate attributeName="cy" values="62;326" begin="e7go.begin" dur="1.6s" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines=".5 0 1 1"/></circle>
      <g opacity="0" data-part="floor"><animate attributeName="opacity" from="0" to="1" begin="e7go.begin+1.6s" dur=".2s" fill="freeze"/>
        <path d="M150 330 l-18 -10 M230 330 l18 -10 M190 300 v-14" stroke="#f59e0b" stroke-width="3"/>
        <text x="270" y="300" font-size="15" font-weight="700" fill="#b45309">ধপ! (শব্দ + তাপ)</text></g>
      <rect x="440" y="60" width="50" height="280" fill="#f1f5f9" stroke="#94a3b8"/>
      <rect x="530" y="60" width="50" height="280" fill="#f1f5f9" stroke="#94a3b8"/>
      <rect x="440" y="60" width="50" height="280" fill="#2563eb" data-part="pe"><animate attributeName="y" values="60;340" begin="e7go.begin" dur="1.6s" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines=".5 0 1 1"/><animate attributeName="height" values="280;0" begin="e7go.begin" dur="1.6s" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines=".5 0 1 1"/></rect>
      <rect x="530" y="340" width="50" height="0" fill="#16a34a" data-part="ke"><animate attributeName="y" values="340;60;340" keyTimes="0;.94;1" begin="e7go.begin" dur="1.7s" fill="freeze" calcMode="spline" keySplines=".5 0 1 1;0 0 1 1"/><animate attributeName="height" values="0;280;0" keyTimes="0;.94;1" begin="e7go.begin" dur="1.7s" fill="freeze" calcMode="spline" keySplines=".5 0 1 1;0 0 1 1"/></rect>
      <text x="465" y="364" text-anchor="middle" font-size="15" font-weight="700" fill="#1d4ed8" data-part="pe">বিভব</text>
      <text x="555" y="364" text-anchor="middle" font-size="15" font-weight="700" fill="#15803d" data-part="ke">গতি</text>
      <text x="510" y="40" text-anchor="middle" font-size="15" fill="#1e3a5f">শক্তি</text>
    </svg>`,
    start: ["e7go"],
    parts: {
      ball: ["বল", "তাকের ওপর থাকার সময় উচ্চতার কারণে বলে বিভব শক্তি জমা থাকে। পড়ার সময় বেগ বাড়ে, তাই গতিশক্তি বাড়ে।"],
      shelf: ["তাক", "বলটিকে তাকে তুলতে যে কাজ করা হয়েছিল, সেটিই বিভব শক্তি হিসেবে বলে জমা আছে।"],
      pe: ["বিভব শক্তি", "অবস্থান বা উচ্চতার কারণে শক্তি। বল যত নিচে নামে, বিভব শক্তি তত কমে।"],
      ke: ["গতিশক্তি", "গতির কারণে শক্তি। মেঝের ঠিক আগে গতিশক্তি সবচেয়ে বেশি; থেমে গেলে শূন্য হয়ে যায়।"],
      floor: ["মেঝে", "আঘাতের মুহূর্তে গতিশক্তি শব্দ ও তাপ শক্তিতে রূপান্তরিত হয়। শক্তি ধ্বংস হয় না, শুধু রূপ বদলায়।"]
    }
  },

  "c7-science-8": {
    title: "শব্দের চলা ও বিভিন্ন মাধ্যমে বেগ",
    intro: "“চালাও” চাপলে ঢোলের পর্দা কাঁপবে, আর শব্দ তরঙ্গ বাতাসে ছড়িয়ে কানে পৌঁছাবে। নিচের দণ্ডে দেখো কোন মাধ্যমে শব্দ কত দ্রুত চলে।",
    animated: true,
    svg: `<svg viewBox="0 0 700 400" role="img" aria-label="ঢোল থেকে শব্দ তরঙ্গ কানে যাচ্ছে; বাতাস, পানি ও লোহায় শব্দের বেগের তুলনা">
      <animate id="e8go" attributeName="opacity" from="1" to="1" begin="indefinite" dur=".1s"/>
      <g data-part="drum"><rect x="40" y="80" width="90" height="100" rx="8" fill="#b45309" stroke="#78350f" stroke-width="3"/>
        <line x1="130" y1="80" x2="130" y2="180" stroke="#fde68a" stroke-width="6"><animate attributeName="x1" values="130;136;124;130" begin="e8go.begin" dur=".2s" repeatCount="10"/><animate attributeName="x2" values="130;136;124;130" begin="e8go.begin" dur=".2s" repeatCount="10"/></line></g>
      ${[0,1,2,3,4].map(i=>`<path d="M150 90 q30 40 0 80" fill="none" stroke="#2563eb" stroke-width="3" opacity="0" data-part="wave"><animateTransform attributeName="transform" type="translate" from="0 0" to="330 0" begin="e8go.begin+${i*.4}s" dur="2s" fill="freeze"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.85;1" begin="e8go.begin+${i*.4}s" dur="2s" fill="freeze"/></path>`).join("")}
      <g data-part="ear"><path d="M520 90 q50 -10 52 45 q2 35 -22 45 q-12 6 -10 22 q2 18 -20 20" fill="#fcd5b5" stroke="#9a3412" stroke-width="3"/>
        <path d="M535 115 q20 0 18 25" fill="none" stroke="#9a3412" stroke-width="2.5"/><text x="545" y="245" text-anchor="middle" font-size="15" font-weight="700" fill="#9a3412">কান</text></g>
      <text x="330" y="60" text-anchor="middle" font-size="15" fill="#1e3a5f">বাতাসের কণা কেঁপে কেঁপে শব্দ এগিয়ে দেয়</text>
      ${[["air","বাতাস","৩৪০",340,"#60a5fa"],["waterm","পানি","১৫০০",1500,"#2563eb"],["iron","লোহা","৫১০০",5100,"#475569"]].map(([p,t,v,n,c],i)=>`<g data-part="${p}"><text x="120" y="${300+i*34}" text-anchor="end" font-size="15" font-weight="700" fill="#1e3a5f">${t}</text>
        <rect x="132" y="${286+i*34}" width="0" height="20" rx="5" fill="${c}"><animate attributeName="width" from="0" to="${(n/5100*480).toFixed(0)}" begin="e8go.begin+2.4s" dur="1.2s" fill="freeze"/></rect>
        <text x="${140+n/5100*480}" y="${301+i*34}" font-size="14" fill="#1e3a5f" opacity="0">${v} মি/সে<animate attributeName="opacity" from="0" to="1" begin="e8go.begin+3.6s" dur=".4s" fill="freeze"/></text></g>`).join("")}
    </svg>`,
    start: ["e8go"],
    parts: {
      drum: ["ঢোলের পর্দা", "আঘাত করলে পর্দা দ্রুত সামনে-পেছনে কাঁপে। এই কম্পনই শব্দের উৎস।"],
      wave: ["শব্দ তরঙ্গ", "কম্পনশীল পর্দা পাশের বাতাসের কণাকে ধাক্কা দেয়, সেই কণা পরের কণাকে; এভাবে কম্পন এগিয়ে চলে। কণা নিজে বেশি দূর যায় না, শুধু কম্পন যায়।"],
      ear: ["কান", "কম্পন কানের পর্দায় পৌঁছালে পর্দা কাঁপে, আর মস্তিষ্ক তা শব্দ হিসেবে বোঝে। মাধ্যম না থাকলে (যেমন চাঁদে) শব্দ কানে পৌঁছাতে পারে না।"],
      air: ["বাতাসে বেগ", "বাতাসে শব্দের বেগ প্রায় ৩৪০ মি/সে। বায়বীয় মাধ্যমে কণাগুলো দূরে দূরে থাকে বলে বেগ সবচেয়ে কম।"],
      waterm: ["পানিতে বেগ", "পানিতে শব্দ প্রায় ১৫০০ মি/সে বেগে চলে, বাতাসের চেয়ে চার গুণেরও বেশি।"],
      iron: ["লোহায় বেগ", "কঠিন লোহায় শব্দের বেগ প্রায় ৫১০০ মি/সে। কণাগুলো খুব কাছাকাছি থাকায় কম্পন দ্রুত পৌঁছায়; তাই রেললাইনে ট্রেনের শব্দ আগে পৌঁছায়।"]
    }
  },

  "c7-science-9": {
    title: "সেলসিয়াস ও ফারেনহাইট থার্মোমিটার",
    intro: "“চালাও” চাপলে দুটি থার্মোমিটারের পারদ একসাথে উঠবে: বরফ গলা, দেহের তাপমাত্রা ও পানি ফোটার দাগে থামবে। দাগগুলোতে চাপ দিয়ে দুই স্কেলের সম্পর্ক দেখো।",
    animated: true,
    svg: `<svg viewBox="0 0 640 400" role="img" aria-label="সেলসিয়াস ও ফারেনহাইট থার্মোমিটার: ০ ও ৩২, ৩৭ ও ৯৮.৬, ১০০ ও ২১২">
      <animate id="e9go" attributeName="opacity" from="1" to="1" begin="indefinite" dur=".1s"/>
      ${[[200,"সেলসিয়াস (°C)","#dc2626"],[440,"ফারেনহাইট (°F)","#7c3aed"]].map(([x,t,c])=>`<text x="${x}" y="30" text-anchor="middle" font-size="17" font-weight="700" fill="${c}">${t}</text>
        <rect x="${x-14}" y="50" width="28" height="290" rx="14" fill="#f8fafc" stroke="#64748b" stroke-width="3" data-part="tube"/>
        <circle cx="${x}" cy="350" r="24" fill="#dc2626" stroke="#64748b" stroke-width="3" data-part="bulb"/>
        <rect x="${x-6}" y="300" width="12" height="40" fill="#dc2626"><animate attributeName="y" values="300;300;245;245;90" keyTimes="0;.15;.45;.6;1" begin="e9go.begin" dur="4s" fill="freeze"/><animate attributeName="height" values="40;40;95;95;250" keyTimes="0;.15;.45;.6;1" begin="e9go.begin" dur="4s" fill="freeze"/></rect>`).join("")}
      ${[[300,"০","৩২","ice"],[245,"৩৭","৯৮.৬","body"],[90,"১০০","২১২","boil"]].map(([y,c,f,p])=>`<g data-part="${p}"><line x1="214" y1="${y}" x2="240" y2="${y}" stroke="#dc2626" stroke-width="3"/><text x="248" y="${y+5}" font-size="16" font-weight="700" fill="#b91c1c">${c}°</text>
        <line x1="400" y1="${y}" x2="426" y2="${y}" stroke="#7c3aed" stroke-width="3"/><text x="392" y="${y+5}" text-anchor="end" font-size="16" font-weight="700" fill="#6d28d9">${f}°</text>
        <line x1="290" y1="${y}" x2="350" y2="${y}" stroke="#94a3b8" stroke-dasharray="4 4"/></g>`).join("")}
      <text x="560" y="305" font-size="14" fill="#334155" text-anchor="middle" data-part="ice">বরফ গলে</text>
      <text x="560" y="250" font-size="14" fill="#334155" text-anchor="middle" data-part="body">সুস্থ দেহ</text>
      <text x="560" y="95" font-size="14" fill="#334155" text-anchor="middle" data-part="boil">পানি ফোটে</text>
      <text x="80" y="200" font-size="14" fill="#334155" text-anchor="middle" data-part="formula">C/৫ = (F − ৩২)/৯</text>
    </svg>`,
    start: ["e9go"],
    parts: {
      tube: ["সরু কাচনল", "ভেতরে পারদ বা রঙিন অ্যালকোহল থাকে। তাপ পেলে তরলটি প্রসারিত হয়ে নলে ওপরে ওঠে; দাগ দেখে তাপমাত্রা পড়া হয়।"],
      bulb: ["কুণ্ড", "নিচের গোল অংশে বেশির ভাগ তরল থাকে। এটি যে বস্তুর সংস্পর্শে থাকে, তার তাপমাত্রা মাপা হয়।"],
      ice: ["বরফ গলনাঙ্ক", "বিশুদ্ধ বরফ গলে ০°C বা ৩২°F তাপমাত্রায়। একে নিম্ন স্থির বিন্দু বলে।"],
      body: ["দেহের স্বাভাবিক তাপমাত্রা", "সুস্থ মানুষের দেহের তাপমাত্রা প্রায় ৩৭°C বা ৯৮.৬°F। এর চেয়ে বেশি হলে জ্বর।"],
      boil: ["পানির স্ফুটনাঙ্ক", "স্বাভাবিক বায়ুচাপে বিশুদ্ধ পানি ফোটে ১০০°C বা ২১২°F তাপমাত্রায়। একে ঊর্ধ্ব স্থির বিন্দু বলে।"],
      formula: ["রূপান্তরের সূত্র", "সেলসিয়াসে দুই স্থির বিন্দুর মাঝে ১০০ ভাগ, ফারেনহাইটে ১৮০ ভাগ (৩২ থেকে ২১২)। তাই C/৫ = (F − ৩২)/৯। যেমন ১০৪°F = (১০৪ − ৩২) × ৫/৯ = ৪০°C।"]
    }
  },

  "c7-science-10": {
    title: "সরল বর্তনী ও চুম্বকের বলরেখা",
    intro: "“চালাও” চাপলে সুইচ বন্ধ হবে, বর্তনীতে বিদ্যুৎ চলবে আর বাতি জ্বলবে। ডান পাশে দণ্ডচুম্বকের চারপাশের বলরেখা দেখো।",
    animated: true,
    svg: `<svg viewBox="0 0 760 380" role="img" aria-label="ব্যাটারি, সুইচ ও বাতি নিয়ে সরল বর্তনী এবং দণ্ডচুম্বকের বলরেখা">
      <animate id="e10go" attributeName="opacity" from="1" to="1" begin="indefinite" dur=".1s"/>
      <path id="e10loop" d="M60 300 L60 80 L340 80 L340 300 Z" fill="none" stroke="#475569" stroke-width="5" data-part="wire"/>
      <g data-part="battery"><rect x="40" y="160" width="40" height="70" fill="#fff" stroke="#475569" stroke-width="0"/>
        <line x1="40" y1="185" x2="80" y2="185" stroke="#1e293b" stroke-width="5"/><line x1="50" y1="205" x2="70" y2="205" stroke="#1e293b" stroke-width="8"/>
        <text x="100" y="190" font-size="15" font-weight="700" fill="#1e293b">ব্যাটারি</text></g>
      <g data-part="switch"><rect x="160" y="290" width="80" height="20" fill="#fff"/>
        <circle cx="165" cy="300" r="6" fill="#1e293b"/><circle cx="235" cy="300" r="6" fill="#1e293b"/>
        <line x1="165" y1="300" x2="225" y2="262" stroke="#1e293b" stroke-width="5" stroke-linecap="round"><animate attributeName="y2" from="262" to="300" begin="e10go.begin" dur=".5s" fill="freeze"/><animate attributeName="x2" from="225" to="235" begin="e10go.begin" dur=".5s" fill="freeze"/></line>
        <text x="200" y="340" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">সুইচ</text></g>
      <g data-part="bulb"><circle cx="200" cy="80" r="30" fill="#e5e7eb" stroke="#475569" stroke-width="3"><animate attributeName="fill" from="#e5e7eb" to="#fde047" begin="e10go.begin+.5s" dur=".4s" fill="freeze"/></circle>
        <circle cx="200" cy="80" r="55" fill="#fde047" opacity="0"><animate attributeName="opacity" from="0" to=".35" begin="e10go.begin+.5s" dur=".4s" fill="freeze"/></circle>
        <path d="M188 82 q6 -14 12 0 t12 0" fill="none" stroke="#92400e" stroke-width="2.5"/><text x="200" y="35" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">বাতি</text></g>
      ${[0,1,2,3,4,5,6,7].map(i=>`<circle r="5" fill="#2563eb" opacity="0" data-part="current"><animate attributeName="opacity" from="0" to="1" begin="e10go.begin+.5s" dur=".2s" fill="freeze"/><animateMotion begin="e10go.begin+${(.5+i*.5).toFixed(1)}s" dur="4s" repeatCount="3"><mpath href="#e10loop"/></animateMotion></circle>`).join("")}
      <g data-part="field" fill="none" stroke="#7c3aed" stroke-width="2">
        ${[30,60,95].map(h=>`<path d="M520 190 C520 ${190-h} 700 ${190-h} 700 190"/><path d="M520 190 C520 ${190+h} 700 ${190+h} 700 190"/>`).join("")}
      </g>
      <g data-part="magnet"><rect x="530" y="172" width="80" height="36" fill="#dc2626"/><rect x="610" y="172" width="80" height="36" fill="#2563eb"/>
        <text x="570" y="197" text-anchor="middle" font-size="18" font-weight="700" fill="#fff">উ</text><text x="650" y="197" text-anchor="middle" font-size="18" font-weight="700" fill="#fff">দ</text></g>
      <text x="610" y="330" text-anchor="middle" font-size="15" fill="#5b21b6" data-part="field">বলরেখা: উত্তর মেরু থেকে দক্ষিণ মেরুর দিকে</text>
    </svg>`,
    start: ["e10go"],
    parts: {
      battery: ["ব্যাটারি", "রাসায়নিক শক্তিকে বিদ্যুৎ শক্তিতে রূপান্তর করে এবং বর্তনীতে চার্জ চলার ধাক্কা দেয়। লম্বা দাগ ধনাত্মক, ছোট মোটা দাগ ঋণাত্মক প্রান্ত।"],
      wire: ["পরিবাহী তার", "তামার মতো পরিবাহীর মধ্য দিয়ে বিদ্যুৎ সহজে চলে। বর্তনী সম্পূর্ণ বা বন্ধ থাকলেই প্রবাহ চলে।"],
      switch: ["সুইচ", "সুইচ খোলা থাকলে বর্তনী ভাঙা, প্রবাহ নেই। সুইচ বন্ধ করলে বর্তনী সম্পূর্ণ হয় এবং বাতি জ্বলে।"],
      bulb: ["বাতি", "এর সরু ফিলামেন্টে বিদ্যুৎ চললে তা গরম হয়ে আলো দেয়; বিদ্যুৎ শক্তি আলো ও তাপ শক্তিতে রূপান্তরিত হয়।"],
      current: ["বিদ্যুৎ প্রবাহ", "পরিবাহীর মধ্য দিয়ে চার্জের চলাকে বিদ্যুৎ প্রবাহ বলে, একক অ্যাম্পিয়ার। নীল বিন্দুগুলো চলমান চার্জ বোঝাচ্ছে।"],
      magnet: ["দণ্ডচুম্বক", "দুই প্রান্তে উত্তর ও দক্ষিণ মেরু, যেখানে আকর্ষণ সবচেয়ে বেশি। সমমেরু বিকর্ষণ করে, বিপরীত মেরু আকর্ষণ করে।"],
      field: ["চৌম্বক বলরেখা", "চুম্বকের চারপাশে যে অঞ্চলে চৌম্বক বল কাজ করে, তা চৌম্বক ক্ষেত্র। লোহার গুঁড়া ছিটালে এই বাঁকা রেখা বরাবর সাজে; মেরুর কাছে রেখা ঘন, অর্থাৎ বল বেশি।"]
    }
  },

  "c7-science-11": {
    title: "ভৌত ও রাসায়নিক পরিবর্তন",
    intro: "“চালাও” চাপলে ওপরের সারিতে বরফ গলে পানি হবে, নিচের সারিতে কাগজ পুড়ে ছাই হবে। কোনটি ফিরিয়ে আনা যায় আর কোনটি যায় না, দেখো।",
    animated: true,
    svg: `<svg viewBox="0 0 700 400" role="img" aria-label="বরফ গলে পানি হওয়া ভৌত পরিবর্তন, কাগজ পুড়ে ছাই হওয়া রাসায়নিক পরিবর্তন">
      <animate id="e11go" attributeName="opacity" from="1" to="1" begin="indefinite" dur=".1s"/>
      <text x="20" y="40" font-size="18" font-weight="700" fill="#1d4ed8" data-part="physical">ভৌত পরিবর্তন</text>
      <rect x="20" y="55" width="660" height="140" rx="14" fill="#eff6ff" stroke="#93c5fd" data-part="physical"/>
      <g data-part="ice"><rect x="70" y="80" width="80" height="80" rx="8" fill="#bae6fd" stroke="#0284c7" stroke-width="3"><animate attributeName="height" values="80;10" begin="e11go.begin" dur="2.5s" fill="freeze"/><animate attributeName="y" values="80;150" begin="e11go.begin" dur="2.5s" fill="freeze"/></rect></g>
      <rect x="50" y="160" width="120" height="0" fill="#60a5fa" opacity=".7" data-part="ice"><animate attributeName="height" values="0;18" begin="e11go.begin" dur="2.5s" fill="freeze"/><animate attributeName="y" values="160;142" begin="e11go.begin" dur="2.5s" fill="freeze"/></rect>
      <text x="110" y="185" text-anchor="middle" font-size="14" fill="#0c4a6e">বরফ → পানি</text>
      <g data-part="reverse"><path d="M220 105 h170" stroke="#1d4ed8" stroke-width="4" marker-end="url(#e11a)"/><path d="M390 135 h-170" stroke="#1d4ed8" stroke-width="4" marker-end="url(#e11a)"/>
        <text x="305" y="95" text-anchor="middle" font-size="14" fill="#1e3a8a">তাপ দিলে গলে</text><text x="305" y="160" text-anchor="middle" font-size="14" fill="#1e3a8a">ঠান্ডা করলে আবার বরফ</text></g>
      <text x="540" y="115" text-anchor="middle" font-size="15" font-weight="700" fill="#1d4ed8" data-part="physical">নতুন পদার্থ হয় না</text>
      <text x="540" y="140" text-anchor="middle" font-size="15" fill="#1d4ed8" data-part="physical">সাধারণত ফেরানো যায়</text>
      <text x="20" y="235" font-size="18" font-weight="700" fill="#b91c1c" data-part="chemical">রাসায়নিক পরিবর্তন</text>
      <rect x="20" y="250" width="660" height="140" rx="14" fill="#fef2f2" stroke="#fca5a5" data-part="chemical"/>
      <g data-part="paper"><rect x="70" y="275" width="80" height="90" fill="#fff" stroke="#64748b" stroke-width="2"><animate attributeName="fill" values="#ffffff;#78350f;#6b7280" begin="e11go.begin+.5s" dur="3s" fill="freeze"/><animate attributeName="height" values="90;90;30" begin="e11go.begin+.5s" dur="3s" fill="freeze"/><animate attributeName="y" values="275;275;335" begin="e11go.begin+.5s" dur="3s" fill="freeze"/></rect>
        ${[0,1,2].map(i=>`<line x1="82" x2="138" y1="${292+i*18}" y2="${292+i*18}" stroke="#94a3b8"><animate attributeName="opacity" values="1;0" begin="e11go.begin+.8s" dur="1s" fill="freeze"/></line>`).join("")}
        <path d="M110 330 q-24 -30 0 -70 q24 40 0 70z" fill="#f97316" opacity="0"><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.8;1" begin="e11go.begin+.5s" dur="2.8s" fill="freeze"/></path></g>
      <g data-part="irreversible"><path d="M220 320 h170" stroke="#b91c1c" stroke-width="4" marker-end="url(#e11b)"/><text x="305" y="305" text-anchor="middle" font-size="14" fill="#7f1d1d">পোড়ালে ছাই ও ধোঁয়া</text>
        <path d="M390 350 h-170" stroke="#b91c1c" stroke-width="3" stroke-dasharray="6 6" opacity=".5"/><text x="305" y="378" text-anchor="middle" font-size="16" font-weight="700" fill="#b91c1c">✕ ফেরানো যায় না</text></g>
      <text x="540" y="310" text-anchor="middle" font-size="15" font-weight="700" fill="#b91c1c" data-part="chemical">নতুন পদার্থ তৈরি হয়</text>
      <text x="540" y="335" text-anchor="middle" font-size="15" fill="#b91c1c" data-part="chemical">যেমন মরিচা, দই, রান্না</text>
      <defs><marker id="e11a" markerWidth="14" markerHeight="14" refX="12" refY="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 L14 7 L0 14z" fill="#1d4ed8"/></marker><marker id="e11b" markerWidth="14" markerHeight="14" refX="12" refY="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 L14 7 L0 14z" fill="#b91c1c"/></marker></defs>
    </svg>`,
    start: ["e11go"],
    parts: {
      physical: ["ভৌত পরিবর্তন", "শুধু আকার, আকৃতি বা অবস্থা বদলায়; বস্তুর মূল উপাদান একই থাকে। যেমন বরফ গলা, পানি ফোটা, কাগজ ভাঁজ করা, লবণ পানিতে গোলা।"],
      ice: ["বরফ থেকে পানি", "বরফ ও পানি দুটোই একই পদার্থ (পানি), শুধু অবস্থা আলাদা: কঠিন ও তরল।"],
      reverse: ["ফিরিয়ে আনা যায়", "পানিকে ঠান্ডা করলে আবার বরফ হয়। বেশির ভাগ ভৌত পরিবর্তন এভাবে উল্টানো যায়।"],
      chemical: ["রাসায়নিক পরিবর্তন", "পুরোনো পদার্থ থেকে ভিন্ন ধর্মের নতুন পদার্থ তৈরি হয়। প্রায়ই তাপ বা আলো বের হয়, রং বা গন্ধ বদলায়।"],
      paper: ["কাগজ পোড়া", "কাগজ বাতাসের অক্সিজেনের সাথে বিক্রিয়া করে ছাই, ধোঁয়া, কার্বন ডাই-অক্সাইড ও পানি তৈরি করে; সাথে আলো ও তাপ বের হয়।"],
      irreversible: ["ফেরানো যায় না", "ছাই ও ধোঁয়া একত্র করে আবার কাগজ বানানো যায় না। রাসায়নিক পরিবর্তন সাধারণত সহজে উল্টানো যায় না।"]
    }
  },

  "c7-science-12": {
    title: "সূর্যের চারদিকে হেলানো পৃথিবী",
    intro: "“চালাও” চাপলে পৃথিবী সূর্যকে প্রদক্ষিণ করবে। লক্ষ করো, অক্ষ সবসময় একই দিকে হেলে থাকে; তাই কখনো উত্তর গোলার্ধ সূর্যের দিকে ঝোঁকে, কখনো দূরে।",
    animated: true,
    svg: `<svg viewBox="0 0 760 400" role="img" aria-label="সূর্যের চারদিকে পৃথিবীর কক্ষপথ, হেলানো অক্ষসহ, জুন ও ডিসেম্বরের অবস্থান">
      <animate id="e12go" attributeName="opacity" from="1" to="1" begin="indefinite" dur=".1s"/>
      <rect width="760" height="400" fill="#0f172a" rx="14"/>
      ${[[40,40],[700,60],[120,350],[650,360],[380,30],[30,220],[730,250]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.8" fill="#e2e8f0"/>`).join("")}
      <ellipse id="e12orbit" cx="380" cy="200" rx="280" ry="120" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="6 6" data-part="orbit"/>
      <g data-part="sun"><circle cx="380" cy="200" r="48" fill="#fbbf24"/><circle cx="380" cy="200" r="62" fill="#fbbf24" opacity=".25"/><text x="380" y="206" text-anchor="middle" font-size="16" font-weight="700" fill="#7c2d12">সূর্য</text></g>
      <path id="e12path" d="M660 200 A280 120 0 1 1 100 200 A280 120 0 1 1 660 200" fill="none"/>
      <g data-part="earth"><animateMotion begin="e12go.begin" dur="8s" fill="freeze"><mpath href="#e12path"/></animateMotion>
        <circle r="22" fill="#2563eb"/><path d="M-22 0 a22 22 0 0 0 44 0z" fill="#1e3a8a" opacity=".5"/>
        <g transform="rotate(-23.5)" data-part="axis"><line x1="0" y1="-36" x2="0" y2="36" stroke="#f8fafc" stroke-width="3"/><text x="0" y="-42" text-anchor="middle" font-size="12" fill="#f8fafc">উ</text></g></g>
      <text x="690" y="58" font-size="14" fill="#fde68a" text-anchor="middle" data-part="season">জুন: উত্তর গোলার্ধে গ্রীষ্ম</text>
      <text x="90" y="58" font-size="14" fill="#bfdbfe" text-anchor="middle" data-part="season">ডিসেম্বর: উত্তর গোলার্ধে শীত</text>
      <text x="380" y="380" text-anchor="middle" font-size="14" fill="#cbd5e1">এক প্রদক্ষিণে প্রায় ৩৬৫ দিন (বার্ষিক গতি) · নিজ অক্ষে এক পাক ২৪ ঘণ্টায় (আহ্নিক গতি)</text>
    </svg>`,
    start: ["e12go"],
    parts: {
      sun: ["সূর্য", "সৌরজগতের কেন্দ্রের নক্ষত্র; এর নিজস্ব আলো ও তাপ আছে। গ্রহগুলো সূর্যের আকর্ষণে এর চারদিকে ঘোরে।"],
      orbit: ["কক্ষপথ", "পৃথিবী যে পথে সূর্যকে প্রদক্ষিণ করে। এটি প্রায় বৃত্তাকার উপবৃত্ত; ছবিতে বোঝার সুবিধার জন্য চ্যাপ্টা করে আঁকা।"],
      earth: ["পৃথিবী", "সূর্য থেকে তৃতীয় গ্রহ। নিজ অক্ষে ঘোরায় দিন-রাত হয়, আর সূর্যকে প্রদক্ষিণ করায় বছর ও ঋতু হয়। গাঢ় অংশটি রাতের দিক।"],
      axis: ["হেলানো অক্ষ", "পৃথিবীর অক্ষ কক্ষতলের লম্বের সাথে প্রায় ২৩½° (কক্ষতলের সাথে ৬৬½°) হেলে থাকে এবং সারা বছর একই দিকে হেলানো থাকে। এটিই ঋতু পরিবর্তনের মূল কারণ।"],
      season: ["ঋতু", "যে গোলার্ধ সূর্যের দিকে ঝুঁকে থাকে, সেখানে রোদ খাড়াভাবে পড়ে, দিন বড় হয়, তাই গ্রীষ্ম। অন্য গোলার্ধে একই সময়ে শীত। দূরত্বের কম-বেশিতে ঋতু হয় না।"]
    }
  },

  "c7-science-13": {
    title: "কারখানা থেকে বায়ু ও পানিদূষণ",
    intro: "“চালাও” চাপলে চিমনি দিয়ে ধোঁয়া উঠবে আর পাইপ দিয়ে রঙিন বর্জ্য নদীতে মিশবে। দেখো, নদীর পানি ও মাছের কী হয়।",
    animated: true,
    svg: `<svg viewBox="0 0 760 400" role="img" aria-label="কারখানার ধোঁয়া বাতাসে আর বর্জ্য পানি নদীতে মিশে মাছ মরে যাচ্ছে">
      <animate id="e13go" attributeName="opacity" from="1" to="1" begin="indefinite" dur=".1s"/>
      <rect width="760" height="230" fill="#e0f2fe"><animate attributeName="fill" from="#e0f2fe" to="#cbd5e1" begin="e13go.begin+1s" dur="4s" fill="freeze"/></rect>
      <g data-part="factory"><rect x="60" y="130" width="180" height="100" fill="#64748b"/><rect x="90" y="60" width="30" height="80" fill="#475569"/><rect x="170" y="80" width="26" height="60" fill="#475569"/>
        ${[0,1,2].map(i=>`<rect x="${80+i*55}" y="160" width="30" height="30" fill="#fde68a"/>`).join("")}<text x="150" y="222" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">কারখানা</text></g>
      ${[0,1,2,3,4,5].map(i=>`<circle cx="${105+(i%2)*78}" cy="60" r="16" fill="#334155" opacity="0" data-part="smoke"><animate attributeName="cy" values="60;-10" begin="e13go.begin+${(i*.5).toFixed(1)}s" dur="3s" repeatCount="2"/><animate attributeName="r" values="12;40" begin="e13go.begin+${(i*.5).toFixed(1)}s" dur="3s" repeatCount="2"/><animate attributeName="opacity" values=".8;0" begin="e13go.begin+${(i*.5).toFixed(1)}s" dur="3s" repeatCount="2"/><animate attributeName="cx" values="${105+(i%2)*78};${185+(i%2)*78}" begin="e13go.begin+${(i*.5).toFixed(1)}s" dur="3s" repeatCount="2"/></circle>`).join("")}
      <rect x="0" y="230" width="760" height="170" fill="#38bdf8" data-part="river"><animate attributeName="fill" from="#38bdf8" to="#7c6a4f" begin="e13go.begin+1.5s" dur="4s" fill="freeze"/></rect>
      <g data-part="pipe"><rect x="230" y="200" width="20" height="50" fill="#334155"/><rect x="230" y="236" width="60" height="16" fill="#334155"/></g>
      <path d="M290 244 q30 10 40 60" stroke="#9333ea" stroke-width="10" fill="none" opacity="0" data-part="pipe"><animate attributeName="opacity" from="0" to="1" begin="e13go.begin+.5s" dur=".4s" fill="freeze"/></path>
      ${[[480,300],[600,340],[400,360]].map(([x,y],i)=>`<g data-part="fish"><g><path d="M${x} ${y} q30 -22 60 0 q-30 22 -60 0z" fill="#f59e0b"/><path d="M${x+60} ${y} l18 -12 v24z" fill="#f59e0b"/><circle cx="${x+14}" cy="${y-3}" r="3" fill="#111"/>
        <animateTransform attributeName="transform" type="translate" values="0 0;0 ${238-y}" begin="e13go.begin+${4+i*.6}s" dur="1.5s" fill="freeze"/></g></g>`).join("")}
      <text x="560" y="40" font-size="15" font-weight="700" fill="#1e293b" text-anchor="middle" data-part="smoke">ধোঁয়া: শ্বাসকষ্ট, হাঁপানি</text>
      <text x="560" y="390" font-size="15" font-weight="700" fill="#fff" text-anchor="middle" opacity="0" data-part="fish">অক্সিজেন কমে, মাছ মরে ভাসে<animate attributeName="opacity" from="0" to="1" begin="e13go.begin+5.5s" dur=".5s" fill="freeze"/></text>
    </svg>`,
    start: ["e13go"],
    parts: {
      factory: ["কারখানা", "শিল্পকারখানা কাজের সুযোগ দেয়, কিন্তু ধোঁয়া ও বর্জ্য শোধন না করে ফেললে পরিবেশ দূষিত হয়।"],
      smoke: ["ধোঁয়া (বায়ুদূষণ)", "ধোঁয়ায় ধুলিকণা, কার্বন মনোক্সাইড ও সালফার ডাই-অক্সাইড থাকে, যা শ্বাসকষ্ট, হাঁপানি ও ফুসফুসের রোগ ঘটায় এবং বাতাসকে ঘোলা করে।"],
      pipe: ["বর্জ্য পাইপ", "রং ও রাসায়নিক মেশানো পানি সরাসরি নদীতে ফেলা হচ্ছে। এর সমাধান বর্জ্য শোধনাগার (ETP), যা পানি পরিষ্কার করে তবেই ছাড়ে।"],
      river: ["নদী (পানিদূষণ)", "বর্জ্যে পানি ঘোলা ও রঙিন হয়; আলো ঢুকতে না পারায় জলজ উদ্ভিদ অক্সিজেন বানাতে পারে না, দ্রবীভূত অক্সিজেন কমে যায়। এই পানি পান বা গোসলেও অসুখ হয়।"],
      fish: ["মাছ", "অক্সিজেনের অভাব ও বিষাক্ত রাসায়নিকের কারণে মাছ মরে ভেসে ওঠে। মাছ কমলে মানুষের খাদ্য ও জেলেদের আয়ও কমে।"]
    }
  },

  "c7-science-14": {
    title: "গ্রিনহাউস প্রভাব",
    intro: "“চালাও” চাপলে সূর্যের আলো পৃথিবীতে আসবে, পৃথিবী তাপ ছাড়বে, আর গ্রিনহাউস গ্যাসের স্তর সেই তাপের কিছু অংশ আটকে আবার নিচে পাঠাবে।",
    animated: true,
    svg: `<svg viewBox="0 0 760 400" role="img" aria-label="সূর্যের আলো পৃথিবীতে এসে তাপ হয়ে ফেরত যাওয়ার সময় গ্রিনহাউস গ্যাস কিছু তাপ আটকে রাখে">
      <animate id="e14go" attributeName="opacity" from="1" to="1" begin="indefinite" dur=".1s"/>
      <rect width="760" height="400" fill="#f8fafc"/>
      <g data-part="sun"><circle cx="70" cy="60" r="42" fill="#fbbf24"/><text x="70" y="66" text-anchor="middle" font-size="15" font-weight="700" fill="#7c2d12">সূর্য</text></g>
      <path d="M0 150 Q380 110 760 150" fill="none" stroke="#a78bfa" stroke-width="26" opacity=".45" data-part="gas"/>
      <text x="380" y="100" text-anchor="middle" font-size="15" font-weight="700" fill="#6d28d9" data-part="gas">গ্রিনহাউস গ্যাস (CO₂, মিথেন, জলীয় বাষ্প)</text>
      <path d="M0 330 Q380 290 760 330 V400 H0z" fill="#16a34a" data-part="earth"/>
      <text x="380" y="370" text-anchor="middle" font-size="16" font-weight="700" fill="#fff" data-part="earth">পৃথিবীর পৃষ্ঠ</text>
      ${[0,1,2].map(i=>`<line x1="${110+i*30}" y1="${95+i*6}" x2="${110+i*30}" y2="${95+i*6}" stroke="#f59e0b" stroke-width="5" stroke-linecap="round" data-part="light"><animate attributeName="x2" from="${110+i*30}" to="${330+i*30}" begin="e14go.begin+${i*.3}s" dur="1.2s" fill="freeze"/><animate attributeName="y2" from="${95+i*6}" to="300" begin="e14go.begin+${i*.3}s" dur="1.2s" fill="freeze"/></line>`).join("")}
      ${[0,1,2].map(i=>`<path d="M${370+i*40} 300 q10 -20 0 -40 t0 -40 t0 -40 t0 -40" fill="none" stroke="#ef4444" stroke-width="4" stroke-dasharray="200" stroke-dashoffset="200" data-part="heat"><animate attributeName="stroke-dashoffset" from="200" to="${i===2?0:58}" begin="e14go.begin+${1.6+i*.3}s" dur="1.2s" fill="freeze"/></path>`).join("")}
      ${[0,1].map(i=>`<path d="M${380+i*40} 160 q30 50 80 120" fill="none" stroke="#ef4444" stroke-width="4" stroke-dasharray="6 6" opacity="0" data-part="trapped"><animate attributeName="opacity" from="0" to="1" begin="e14go.begin+3.1s" dur=".5s" fill="freeze"/></path>`).join("")}
      <text x="560" y="40" font-size="14" fill="#b91c1c" opacity="0" data-part="heat">কিছু তাপ মহাকাশে চলে যায়<animate attributeName="opacity" from="0" to="1" begin="e14go.begin+2.8s" dur=".5s" fill="freeze"/></text>
      <text x="560" y="240" font-size="14" fill="#b91c1c" opacity="0" data-part="trapped">কিছু তাপ আটকে নিচে ফেরে<animate attributeName="opacity" from="0" to="1" begin="e14go.begin+3.4s" dur=".5s" fill="freeze"/></text>
      <text x="140" y="240" font-size="14" fill="#a16207" data-part="light">সূর্যের আলো ঢোকে</text>
    </svg>`,
    start: ["e14go"],
    parts: {
      sun: ["সূর্য", "পৃথিবীর শক্তির প্রধান উৎস। এর আলো বায়ুমণ্ডল ভেদ করে ভূপৃষ্ঠে পৌঁছায়।"],
      light: ["সূর্যের আলো", "আলো ভূপৃষ্ঠে পড়ে মাটি, পানি ও বাতাসকে গরম করে।"],
      earth: ["পৃথিবীর পৃষ্ঠ", "গরম হওয়া ভূপৃষ্ঠ তাপ (অবলোহিত রশ্মি) হিসেবে শক্তি আবার ওপরের দিকে ছাড়ে।"],
      gas: ["গ্রিনহাউস গ্যাস", "কার্বন ডাই-অক্সাইড, মিথেন ও জলীয় বাষ্প আলোকে ঢুকতে দেয়, কিন্তু ফিরতি তাপের একটি অংশ আটকে রাখে, কাচের ঘরের মতো। জ্বালানি পোড়ানো ও বন উজাড়ে এসব গ্যাস বাড়ছে।"],
      heat: ["মহাকাশে ফেরা তাপ", "তাপের একটি অংশ বায়ুমণ্ডল পেরিয়ে মহাকাশে চলে যায়।"],
      trapped: ["আটকে থাকা তাপ", "এই আটকে থাকা তাপই পৃথিবীকে বাসযোগ্য উষ্ণ রাখে। কিন্তু গ্যাস বেশি হলে বেশি তাপ আটকে পৃথিবী অতিরিক্ত গরম হয়, বরফ গলে, সমুদ্রপৃষ্ঠ বাড়ে; এটিই জলবায়ু পরিবর্তন।"]
    }
  }
});
})();

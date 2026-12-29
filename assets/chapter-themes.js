/* অধ্যায়ভিত্তিক দৃশ্য ও পটভূমি।
   তিন স্তর: বিষয় (বাংলা/গণিত/ইংরেজি/বিজ্ঞান) → শ্রেণির সুর (প্রাথমিক/মাধ্যমিক নিচের/এসএসসি) → অধ্যায়ের দৃশ্য।
   সব ছবি প্রশ্নপাঠের নিজের আঁকা SVG; কোনো বাইরের ছবি নেই। */
(() => {
  const family = (subject) => {
    if (/^bangla/.test(subject)) return "bangla";
    if (/^english/.test(subject)) return "english";
    if (/math/.test(subject)) return "math";
    if (/^(science|physics|chemistry|biology)$/.test(subject)) return "science";
    return "";
  };
  const tone = (classId) => {
    const n = Number(String(classId).replace(/\D/g, "")) || 0;
    return n <= 5 ? "junior" : n <= 8 ? "middle" : "senior";
  };

  // শ্রেণি অনুযায়ী পটভূমির সূত্র — শিশু যা শিখছে, পটভূমিতে তা-ই
  const FORMULAS = {
    c5: ["২৪৫ × ১২ = ২৯৪০", "½ + ¼ = ¾", "ক্ষেত্রফল = দৈর্ঘ্য × প্রস্থ", "গড় = সমষ্টি ÷ সংখ্যা", "০.৫ = ½", "১ কিমি = ১০০০ মি"],
    c6: ["a : b", "গ.সা.গু. × ল.সা.গু.", "x + ৫ = ১২", "৩৬০°", "−৩ < ০ < ৩", "৫০% = ½"],
    c7: ["p/q, q ≠ ০", "√৪৯ = ৭", "০.৩̇ = ⅓", "a : b = c : d", "π ≈ ৩.১৪", "(a + b)²"],
    c8: ["(a + b)² = a² + 2ab + b²", "a² − b² = (a+b)(a−b)", "A ∪ B", "πr²", "x + y = ১০", "১৮০°"],
    c9: ["sin²θ + cos²θ = 1", "x = (−b ± √(b² − 4ac)) / 2a", "logₐ(xy) = logₐx + logₐy", "aⁿ · aᵐ = aⁿ⁺ᵐ", "A ∩ B", "πr²h"],
  };

  // অধ্যায়ের নিজস্ব সূত্র: আগে "সূত্র সহজ করে বুঝি" কার্ড, তারপর অধ্যায়ের তালিকা, না থাকলে শ্রেণির সাধারণ সূত্র
  const formulasFor = (note) => (note.formulaCards?.length ? note.formulaCards.map((c) => c.f)
    : window.CHAPTER_FORMULAS?.[note.id] ?? FORMULAS[note.classId] ?? FORMULAS.c9).slice(0, 8);

  /* ---------- দৃশ্যগুলো ---------- */
  const villageScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="গ্রামবাংলার দৃশ্য: নদীতে পালতোলা নৌকা, পাড়ে খড়ের ঘর, তালগাছ আর ধানক্ষেতে কৃষক">
  <defs>
    <linearGradient id="ctSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe7b8"/><stop offset="1" stop-color="#fff6df"/></linearGradient>
    <linearGradient id="ctRiver" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc3d8"/><stop offset="1" stop-color="#4a9fbd"/></linearGradient>
  </defs>
  <rect width="480" height="300" fill="url(#ctSky)"/>
  <circle cx="392" cy="64" r="30" fill="#f6a33c"/><circle cx="392" cy="64" r="42" fill="#f6a33c" opacity=".18"/>
  <path d="M60 52q8-7 16 0q8-7 16 0M110 74q6-5 12 0q6-5 12 0M300 40q6-5 12 0q6-5 12 0" fill="none" stroke="#5b4a3a" stroke-width="2" stroke-linecap="round"/>
  <path d="M0 132q40-22 80-8t90-6 100 10 110-14 100 6v40H0z" fill="#9cc67a"/>
  <g fill="#5f8f45"><circle cx="30" cy="124" r="16"/><circle cx="52" cy="118" r="20"/><circle cx="210" cy="122" r="15"/><circle cx="232" cy="117" r="19"/><circle cx="452" cy="120" r="18"/></g>
  <!-- তালগাছ -->
  <path d="M120 176q4-50 2-92" stroke="#7a5536" stroke-width="6" fill="none" stroke-linecap="round"/>
  <g fill="#4f8b3b"><path d="M122 84q-34-6-46 14q22-12 46-8z"/><path d="M122 84q34-8 48 10q-24-8-48-4z"/><path d="M122 84q-14-26-40-26q20 8 36 28z"/><path d="M122 84q16-28 42-24q-22 6-38 26z"/><path d="M122 84q-2-30 8-40q-2 20-4 40z"/></g>
  <!-- খড়ের ঘর -->
  <rect x="268" y="128" width="76" height="46" fill="#d99a5c"/><rect x="298" y="146" width="18" height="28" fill="#6d4426"/>
  <rect x="276" y="140" width="14" height="12" fill="#6d4426"/>
  <path d="M256 132l50-34 50 34z" fill="#c98b3f"/><path d="M262 130l44-28 44 28" fill="none" stroke="#a8702c" stroke-width="3"/>
  <!-- নদী -->
  <path d="M0 176h480v52H0z" fill="url(#ctRiver)"/>
  <path d="M30 196h40M140 210h56M260 192h30M360 214h60" stroke="#d8f0f6" stroke-width="3" stroke-linecap="round"/>
  <!-- পালতোলা নৌকা -->
  <g transform="translate(150 152)">
    <path d="M0 40q60 18 120 0l-12 14q-48 10-96 0z" fill="#6b4226"/>
    <path d="M58 40V-4" stroke="#4a2e1a" stroke-width="3"/>
    <path d="M60 -2q34 18 26 40H60z" fill="#f4e3c4" stroke="#c9a46a" stroke-width="2"/>
    <circle cx="34" cy="30" r="6" fill="#3d2a1e"/><path d="M28 38h12v6H28z" fill="#3a6ea5"/>
  </g>
  <!-- ধানক্ষেত -->
  <path d="M0 228h480v72H0z" fill="#e7c95a"/>
  <g stroke="#7aa43c" stroke-width="3" stroke-linecap="round">
    ${Array.from({ length: 24 }, (_, i) => { const x = 10 + i * 20; return `<path d="M${x} 296q-2-20 0-34M${x} 268q6-6 10-4M${x} 276q-6-6-10-4"/>`; }).join("")}
  </g>
  <!-- কৃষক -->
  <g transform="translate(372 226)">
    <ellipse cx="16" cy="-14" rx="20" ry="6" fill="#d9a441"/><circle cx="16" cy="-6" r="8" fill="#8a5a3b"/>
    <path d="M6 2h20l4 30H2z" fill="#eaeaea"/><path d="M2 32h28l-2 18H4z" fill="#3b6e9e"/>
    <path d="M28 8l22 20" stroke="#6b4226" stroke-width="3"/>
  </g>
  <rect x="12" y="10" rx="10" width="${Math.max(140, label.length * 11)}" height="30" fill="#fff" stroke="#c98b3f" stroke-width="2"/>
  <text x="26" y="31" font-size="16" font-weight="700" fill="#7a3d12">${label}</text>
</svg>`;

  const chalkboardScene = (lines, label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="চকবোর্ডে আঁকা সংখ্যারেখা ও সূত্র">
  <rect x="6" y="6" width="468" height="268" rx="14" fill="#8a5a33"/>
  <rect x="20" y="20" width="440" height="240" rx="8" fill="#23473a"/>
  <g font-family="inherit" fill="#f3f0e6">
    <text x="40" y="58" font-size="19" font-weight="700" fill="#ffd77a">${label}</text>
    <!-- সংখ্যারেখা ০ থেকে ৪ -->
    <path d="M44 150h392" stroke="#f3f0e6" stroke-width="3"/>
    <path d="M436 150l-12-6v12z" fill="#f3f0e6"/>
    ${[0, 1, 2, 3, 4].map((n) => `<path d="M${60 + n * 90} 140v20" stroke="#f3f0e6" stroke-width="3"/><text x="${54 + n * 90}" y="182" font-size="17">${"০১২৩৪"[n]}</text>`).join("")}
    <circle cx="${60 + 1.414 * 90}" cy="150" r="7" fill="#ff9f7a"/>
    <text x="${60 + 1.414 * 90 - 30}" y="128" font-size="17" fill="#ff9f7a">√২ ≈ ১.৪১৪</text>
    <circle cx="${60 + 3.1416 * 90}" cy="150" r="7" fill="#9fd8ff"/>
    <text x="${60 + 3.1416 * 90 - 28}" y="128" font-size="17" fill="#9fd8ff">π ≈ ৩.১৪</text>
    <circle cx="${60 + 0.75 * 90}" cy="150" r="6" fill="#ffd77a"/>
    <text x="${60 + 0.75 * 90 - 10}" y="128" font-size="16" fill="#ffd77a">¾</text>
    ${lines.map((t, i) => `<text x="${44 + (i % 2) * 210}" y="${222 + Math.floor(i / 2) * 26}" font-size="17">${t}</text>`).join("")}
  </g>
  <rect x="330" y="276" width="44" height="12" rx="3" fill="#f3f0e6"/>
  <rect x="384" y="272" width="62" height="18" rx="4" fill="#3b3b3b"/><rect x="384" y="272" width="62" height="7" rx="3" fill="#c7b08a"/>
</svg>`;

  const kid = (x, shirt, girl) => `
  <g transform="translate(${x} 0)">
    ${girl ? `<path d="M-4 96q-10 30 2 52" stroke="#2b1d14" stroke-width="9" fill="none" stroke-linecap="round"/>` : ""}
    <circle cx="20" cy="104" r="24" fill="#c98e62"/>
    <path d="M-4 100q4-30 24-30t24 30q-10-14-24-14t-24 14z" fill="#2b1d14"/>
    ${girl ? `<circle cx="40" cy="84" r="6" fill="#e2557a"/>` : ""}
    <circle cx="12" cy="106" r="3" fill="#2b1d14"/><circle cx="28" cy="106" r="3" fill="#2b1d14"/>
    <path d="M12 116q8 7 16 0" stroke="#7a2b1a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <circle cx="7" cy="114" r="4" fill="#f19a8a" opacity=".55"/><circle cx="33" cy="114" r="4" fill="#f19a8a" opacity=".55"/>
    <path d="M-2 128h44l6 56H-8z" fill="${shirt}"/>
    <path d="M-8 184h56v8H-8z" fill="${girl ? "#2f5d8a" : "#33475b"}"/>
    <path d="M2 192h10v34H2zM28 192h10v34H28z" fill="#c98e62"/>
    <path d="M-2 226h16v6H-2zM24 226h16v6H24z" fill="#2b1d14"/>
    <rect x="26" y="142" width="26" height="32" rx="3" fill="${girl ? "#f4b23e" : "#5aa36b"}" transform="rotate(12 39 158)"/>
  </g>`;

  const libraryScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="লাইব্রেরিতে দুই মেয়ে বই হাতে কথা বলছে, পেছনে রঙিন বইয়ের তাক">
  <rect width="480" height="300" fill="#fdf3e4"/>
  <rect x="0" y="244" width="480" height="56" fill="#e3c9a0"/>
  <g>
    <rect x="250" y="30" width="210" height="214" fill="#9b6a3f"/>
    ${[0, 1, 2].map((r) => `<rect x="260" y="${40 + r * 68}" width="190" height="58" fill="#f3e3c8"/>`
      + Array.from({ length: 11 }, (_, i) => {
        const colors = ["#e2557a", "#3a7bd5", "#f4b23e", "#5aa36b", "#8e5bd0", "#e57a3c"];
        const h = 40 + ((i * 7 + r * 3) % 14);
        return `<rect x="${264 + i * 17}" y="${98 + r * 68 - h}" width="14" height="${h}" rx="2" fill="${colors[(i + r) % colors.length]}"/>`;
      }).join("")).join("")}
  </g>
  <rect x="20" y="254" width="210" height="34" rx="10" fill="#fff" stroke="#3a7bd5" stroke-width="2"/>
  <text x="34" y="277" font-size="17" font-weight="700" fill="#1f4c8f">${label}</text>
  <g transform="translate(30 -46) scale(1.25)">${kid(0, "#e2557a", true)}</g>
  <g transform="translate(150 -46) scale(1.25)">${kid(0, "#3a7bd5", true)}</g>
  <path d="M96 150q10-14 26-10" stroke="#e2557a" stroke-width="3" fill="none" stroke-dasharray="4 5"/>
</svg>`;

  const labScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="বিজ্ঞানের টেবিল: কাচের ফ্লাস্ক, অণুবীক্ষণ যন্ত্র আর সবুজ পাতা">
  <rect width="480" height="300" fill="#eaf5f2"/>
  <rect x="0" y="220" width="480" height="80" fill="#c9ded6"/><rect x="0" y="214" width="480" height="10" fill="#7fa89a"/>
  <path d="M90 120h40v34l34 60H56l34-60z" fill="#ffffffcc" stroke="#3c6e63" stroke-width="3"/>
  <path d="M70 190h80l12 24H58z" fill="#6cc3a6"/><circle cx="96" cy="176" r="5" fill="#6cc3a6"/><circle cx="114" cy="162" r="4" fill="#6cc3a6"/>
  <g transform="translate(250 92)" fill="#33475b"><rect x="0" y="110" width="90" height="12" rx="4"/><rect x="40" y="40" width="12" height="72"/><rect x="26" y="10" width="24" height="56" rx="6" transform="rotate(-18 38 38)"/><rect x="10" y="84" width="70" height="8"/></g>
  <path d="M380 210q-40-60 20-110q40 50-20 110z" fill="#5aa36b"/><path d="M380 210q8-50 20-110" stroke="#2f6e3f" stroke-width="3" fill="none"/>
  <rect x="20" y="22" width="${Math.max(160, label.length * 11)}" height="32" rx="10" fill="#fff" stroke="#3c6e63" stroke-width="2"/>
  <text x="34" y="44" font-size="16" font-weight="700" fill="#24564b">${label}</text>
</svg>`;


  /* ---------- ৬ষ্ঠ শ্রেণি বাংলা (চারুপাঠ): প্রতিটি পাঠের নিজস্ব দৃশ্য ---------- */
  const tag = (label, x, y, fill, ink) => `<rect x="${x}" y="${y}" width="${Math.max(150, label.length * 11 + 24)}" height="32" rx="10" fill="${fill}" stroke="${ink}" stroke-width="2"/><text x="${x + 13}" y="${y + 22}" font-size="16" font-weight="700" fill="${ink}">${label}</text>`;

  const honestyScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="সোনালি প্রান্তরে উট, গাভি আর ছাগলের পাল; দূরে লাঠি হাতে এক পথিক হেঁটে আসছেন">
  <defs><linearGradient id="hoSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9a0"/><stop offset=".7" stop-color="#fff1d6"/></linearGradient></defs>
  <rect width="480" height="300" fill="url(#hoSky)"/>
  <circle cx="400" cy="78" r="34" fill="#ffb347"/><circle cx="400" cy="78" r="50" fill="#ffb347" opacity=".2"/>
  <path d="M0 150q70-30 150-10t160-8 170 14v154H0z" fill="#e8b866"/>
  <path d="M0 190q90-24 200-4t280-8v122H0z" fill="#c9d77a"/>
  <path d="M0 236q120-18 250 0t230-6v70H0z" fill="#8fb85a"/>
  <!-- খেজুর গাছ -->
  <path d="M70 196q6-50-2-96" stroke="#8a5a2b" stroke-width="7" fill="none" stroke-linecap="round"/>
  <g fill="#3f8a4a"><path d="M68 100q-36-4-48 16q22-12 48-10z"/><path d="M68 100q36-8 50 8q-24-8-50-2z"/><path d="M68 100q-12-28-38-30q18 10 34 32z"/><path d="M68 100q14-30 40-28q-22 8-36 30z"/></g>
  <!-- উট -->
  <g fill="#b9772f"><path d="M150 214q4-30 22-32q10-22 26-4q12-18 26 0l14-20q12-4 14 8l-10 6-10 34z"/><rect x="156" y="212" width="6" height="30"/><rect x="172" y="212" width="6" height="30"/><rect x="214" y="212" width="6" height="30"/><rect x="226" y="212" width="6" height="30"/></g>
  <!-- গাভি -->
  <g transform="translate(262 214)"><rect x="0" y="0" width="58" height="26" rx="10" fill="#fff" stroke="#6b4b2f" stroke-width="2"/><circle cx="16" cy="10" r="6" fill="#6b4b2f"/><circle cx="40" cy="16" r="5" fill="#6b4b2f"/><path d="M58 4l14-6 4 12-8 8-10-4z" fill="#fff" stroke="#6b4b2f" stroke-width="2"/><rect x="6" y="24" width="5" height="16" fill="#6b4b2f"/><rect x="44" y="24" width="5" height="16" fill="#6b4b2f"/></g>
  <!-- ছাগল -->
  <g transform="translate(350 226)" fill="#7a6a5a"><rect x="0" y="0" width="38" height="18" rx="8"/><path d="M36 2l10-10 6 6-6 10z"/><path d="M46-8l-2-8M50-6l4-8" stroke="#4d3f33" stroke-width="2"/><rect x="4" y="16" width="4" height="12"/><rect x="28" y="16" width="4" height="12"/></g>
  <!-- পথিক -->
  <g transform="translate(424 168)"><circle cx="10" cy="0" r="7" fill="#5b3b25"/><path d="M0 8h20l4 40H-4z" fill="#3f6f8f"/><path d="M28 2v50" stroke="#6d4426" stroke-width="3" stroke-linecap="round"/></g>
  ${tag(label, 20, 22, "#fff8ea", "#8a4b12")}
</svg>`;

  const dawnRoofScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="ভোরের বেগুনি-গোলাপি আকাশে জ্বলজ্বলে শুকতারা; ছাদে দাঁড়ানো ছোট্ট মেয়ে কাঁঠাল গাছের সরু ডালে বসা হলদে পাখির দিকে তাকিয়ে">
  <defs><linearGradient id="mnSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2d6b"/><stop offset=".55" stop-color="#b65f9a"/><stop offset="1" stop-color="#ffc2a1"/></linearGradient></defs>
  <rect width="480" height="300" fill="url(#mnSky)"/>
  <g fill="#fff"><circle cx="80" cy="40" r="1.6"/><circle cx="160" cy="70" r="1.2"/><circle cx="250" cy="34" r="1.4"/><circle cx="420" cy="26" r="1.2"/></g>
  <!-- শুকতারা -->
  <g transform="translate(372 66)"><circle r="16" fill="#fff6c7" opacity=".35"/><path d="M0-14L3-3 14 0 3 3 0 14-3 3-14 0-3-3z" fill="#fffbe6"/></g>
  <path d="M330 92q14-8 28 0q10-6 20 0h-48z" fill="#2a2350" opacity=".7"/>
  <!-- কাঁঠাল গাছ -->
  <path d="M60 300V170" stroke="#5b3a22" stroke-width="16"/>
  <g fill="#2f6b3f"><circle cx="60" cy="150" r="52"/><circle cx="20" cy="178" r="34"/><circle cx="104" cy="176" r="34"/></g>
  <path d="M92 120q40-30 92-38" stroke="#6b4a2c" stroke-width="4" fill="none" stroke-linecap="round"/>
  <!-- হলদে পাখি -->
  <g transform="translate(172 72)"><ellipse cx="0" cy="0" rx="12" ry="8" fill="#ffd21f"/><circle cx="10" cy="-5" r="6" fill="#ffd21f"/><path d="M15-5l7 2-7 2z" fill="#e88a1a"/><circle cx="11" cy="-6" r="1.4" fill="#222"/><path d="M-10 0l-10-4 4 8z" fill="#e6b000"/></g>
  <!-- ছাদ ও বাড়ি -->
  <rect x="200" y="196" width="280" height="104" fill="#d9a77c"/><rect x="200" y="188" width="280" height="12" fill="#b9825a"/>
  <g fill="#6d4426"><rect x="236" y="226" width="26" height="34"/><rect x="300" y="226" width="26" height="34"/><rect x="364" y="226" width="26" height="34"/></g>
  <!-- মিনু -->
  <g transform="translate(262 138)"><circle cx="10" cy="8" r="9" fill="#3a2418"/><path d="M0 18h20l6 32H-6z" fill="#e2557a"/><path d="M2 50v0M8 50v0" /><rect x="2" y="48" width="5" height="4" fill="#3a2418"/><rect x="13" y="48" width="5" height="4" fill="#3a2418"/><path d="M20 24l14-10" stroke="#3a2418" stroke-width="3" stroke-linecap="round"/></g>
  ${tag(label, 20, 22, "#fff3fb", "#6a2a6b")}
</svg>`;

  const nileScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="চাঁদের আলোয় নীল নদে তেকোনা পালের নৌকা, পেছনে গিজের তিন পিরামিড আর মরুভূমি দিয়ে চলা উটের কাফেলা">
  <defs><linearGradient id="nlSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f1f4a"/><stop offset="1" stop-color="#34508f"/></linearGradient>
  <linearGradient id="nlWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c4f7a"/><stop offset="1" stop-color="#0d2f52"/></linearGradient></defs>
  <rect width="480" height="300" fill="url(#nlSky)"/>
  <circle cx="404" cy="62" r="26" fill="#fff4cf"/><circle cx="414" cy="56" r="22" fill="#2a3f78" opacity=".0"/><circle cx="404" cy="62" r="44" fill="#fff4cf" opacity=".12"/>
  <g fill="#fff" opacity=".85"><circle cx="60" cy="40" r="1.4"/><circle cx="140" cy="24" r="1.2"/><circle cx="230" cy="54" r="1.5"/><circle cx="310" cy="30" r="1.2"/></g>
  <!-- মরুভূমি ও পিরামিড -->
  <path d="M0 176q120-18 240-6t240-4v40H0z" fill="#c99a56"/>
  <path d="M150 178l56-78 56 78z" fill="#e0b46a"/><path d="M206 100l56 78h-56z" fill="#b8874a"/>
  <path d="M244 178l44-62 44 62z" fill="#d8aa60"/><path d="M288 116l44 62h-44z" fill="#ad7d42"/>
  <path d="M320 178l30-42 30 42z" fill="#d1a35c"/><path d="M350 136l30 42h-30z" fill="#a67640"/>
  <!-- উটের কাফেলা -->
  <g fill="#3b2a1c"><path d="M30 172q2-14 12-16q6-12 14-2q6-10 14 0l8-10q6-2 8 4l-6 4-6 18z"/><path d="M90 172q2-14 12-16q6-12 14-2q6-10 14 0l8-10q6-2 8 4l-6 4-6 18z"/></g>
  <g fill="#5dff9a"><circle cx="80" cy="149" r="2"/><circle cx="140" cy="149" r="2"/></g>
  <!-- নীল নদ -->
  <path d="M0 200h480v100H0z" fill="url(#nlWater)"/>
  <path d="M360 214q30 4 60 0M380 230q20 3 40 0M60 240h50M200 262h70" stroke="#fff4cf" stroke-width="2" opacity=".5" stroke-linecap="round"/>
  <!-- পালতোলা নৌকা -->
  <g transform="translate(200 196)"><path d="M0 34q50 14 100 0l-10 12q-40 8-80 0z" fill="#2a1a10"/><path d="M50 34V-36" stroke="#2a1a10" stroke-width="3"/><path d="M52-34q44 30 30 66H52z" fill="#f4e6c8"/></g>
  ${tag(label, 20, 22, "#fdf4dc", "#1d2f63")}
</svg>`;

  const roadScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="কাঠফাটা রোদে জেলা বোর্ডের সড়ক দিয়ে চলেছে ঘরছাড়া মানুষের সারি; রাস্তার ধারে এক কিশোর মুড়ির ঝুড়ি আর মাটির জালা নিয়ে দাঁড়িয়ে">
  <defs><linearGradient id="rdSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset="1" stop-color="#fff5d6"/></linearGradient></defs>
  <rect width="480" height="300" fill="url(#rdSky)"/>
  <circle cx="404" cy="64" r="30" fill="#e23c2c"/><circle cx="404" cy="64" r="46" fill="#e23c2c" opacity=".15"/>
  <path d="M0 140q80-20 160-6t160-6 160 8v164H0z" fill="#3f8f4e"/>
  <g fill="#1f6a3a"><circle cx="30" cy="132" r="18"/><circle cx="58" cy="124" r="24"/><circle cx="452" cy="128" r="20"/></g>
  <!-- সড়ক -->
  <path d="M190 140h100l120 160H70z" fill="#c9a26a"/>
  <path d="M240 150v14M240 184v18M240 222v22M240 266v26" stroke="#f5e3bf" stroke-width="4"/>
  <!-- মানুষের সারি -->
  <g fill="#4a3426">
    <g transform="translate(212 150) scale(.55)"><circle cx="8" cy="0" r="7"/><rect x="2" y="8" width="12" height="24" rx="4"/></g>
    <g transform="translate(232 158) scale(.6)"><circle cx="8" cy="0" r="7"/><rect x="2" y="8" width="12" height="24" rx="4"/></g>
    <g transform="translate(256 166) scale(.68)"><circle cx="8" cy="0" r="7"/><rect x="2" y="8" width="12" height="24" rx="4"/></g>
    <g transform="translate(222 180) scale(.78)"><circle cx="8" cy="0" r="7"/><path d="M0 8h16l4 28H-4z" fill="#8a3b5a"/></g>
    <g transform="translate(262 192) scale(.86)"><circle cx="8" cy="0" r="7"/><rect x="2" y="8" width="12" height="26" rx="4" fill="#2f5d8a"/><path d="M18 10v30" stroke="#6d4426" stroke-width="3"/></g>
    <g transform="translate(200 214)"><circle cx="8" cy="0" r="8"/><path d="M0 9h16l4 34H-4z" fill="#a8502e"/></g>
    <g transform="translate(276 226)"><circle cx="8" cy="0" r="8"/><rect x="2" y="9" width="12" height="30" rx="4" fill="#3e6a4a"/></g>
  </g>
  <!-- সাবু, ঝুড়ি ও জালা -->
  <g transform="translate(92 196)"><circle cx="10" cy="0" r="9" fill="#3a2418"/><rect x="2" y="10" width="16" height="16" fill="#c08457"/><rect x="2" y="26" width="16" height="14" fill="#5b5b5b"/><rect x="3" y="40" width="5" height="16" fill="#c08457"/><rect x="12" y="40" width="5" height="16" fill="#c08457"/></g>
  <path d="M120 238h40l-6 18h-28z" fill="#b8863b"/><path d="M122 240h36" stroke="#8a5f22" stroke-width="2"/><g fill="#fff7e6"><circle cx="130" cy="236" r="3"/><circle cx="138" cy="234" r="3"/><circle cx="146" cy="236" r="3"/><circle cx="152" cy="235" r="3"/></g>
  <ellipse cx="54" cy="244" rx="20" ry="16" fill="#a1522d"/><rect x="46" y="224" width="16" height="8" rx="3" fill="#8a4424"/>
  ${tag(label, 20, 22, "#f2fbf3", "#1f5a33")}
</svg>`;

  const skyScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="একই আকাশের তিন রূপ: বাঁয়ে দুপুরের নীল আকাশে সাদা মেঘ, মাঝে কালো বৃষ্টি-মেঘ, ডানে সন্ধ্যার লাল-কমলা আকাশ; ওপরে ঘুরছে একটি মহাকাশযান">
  <defs><linearGradient id="skDay" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4fa8ff"/><stop offset=".45" stop-color="#8fc8ff"/><stop offset=".62" stop-color="#ffb36b"/><stop offset="1" stop-color="#e2553d"/></linearGradient></defs>
  <rect width="480" height="300" fill="url(#skDay)"/>
  <!-- দুপুরের সূর্য ও ছড়ানো নীল আলো -->
  <circle cx="70" cy="84" r="22" fill="#fff6b0"/>
  <g stroke="#2f7fe0" stroke-width="2" stroke-linecap="round" opacity=".8"><path d="M98 84l14-6M96 98l14 6M84 110l6 12M98 70l12-10"/></g>
  <g fill="#2f7fe0" opacity=".7"><circle cx="122" cy="74" r="3"/><circle cx="118" cy="108" r="3"/><circle cx="94" cy="128" r="3"/><circle cx="116" cy="56" r="3"/></g>
  <!-- সাদা মেঘ -->
  <g fill="#fff"><circle cx="150" cy="150" r="20"/><circle cx="174" cy="142" r="26"/><circle cx="200" cy="152" r="18"/><rect x="140" y="150" width="70" height="20" rx="10"/></g>
  <!-- কালো মেঘ ও বৃষ্টি -->
  <g fill="#4a4f63"><circle cx="250" cy="110" r="22"/><circle cx="276" cy="100" r="28"/><circle cx="304" cy="112" r="20"/><rect x="236" y="110" width="80" height="22" rx="11"/></g>
  <g stroke="#9fb4d8" stroke-width="2" stroke-linecap="round"><path d="M248 140l-4 12M264 142l-4 12M280 140l-4 12M296 142l-4 12"/></g>
  <!-- সন্ধ্যার সূর্য ও লাল মেঘ -->
  <circle cx="424" cy="214" r="28" fill="#ffdf7a"/>
  <path d="M424 214L330 150" stroke="#fff2c8" stroke-width="2" stroke-dasharray="5 5"/>
  <g fill="#ff7a59"><circle cx="370" cy="176" r="12"/><circle cx="388" cy="170" r="16"/><rect x="360" y="174" width="50" height="12" rx="6"/></g>
  <!-- মহাকাশযান -->
  <g transform="translate(372 46) rotate(-18)"><rect x="-8" y="-6" width="16" height="12" rx="2" fill="#d7dde8" stroke="#56607a"/><rect x="-36" y="-4" width="24" height="8" fill="#2f5fb3" stroke="#1d3c78"/><rect x="12" y="-4" width="24" height="8" fill="#2f5fb3" stroke="#1d3c78"/><path d="M0-6v-8" stroke="#56607a" stroke-width="2"/></g>
  <path d="M300 60q70-40 150-10" fill="none" stroke="#fff" stroke-width="1.5" stroke-dasharray="3 6" opacity=".8"/>
  <!-- মাটি -->
  <path d="M0 250q120-20 240-4t240-6v60H0z" fill="#2f6b4a"/>
  <g fill="#fff" font-size="12" font-weight="700"><text x="40" y="282">দুপুর: নীল</text><text x="220" y="282">বড় কণা: কালো</text><text x="370" y="282">সন্ধ্যা: লাল</text></g>
  ${tag(label, 150, 18, "#eef6ff", "#174a8c")}
</svg>`;

  /* ---------- অধ্যায়ের দৃশ্য (না থাকলে বিষয়ের সাধারণ দৃশ্য) ---------- */
  const CHAPTERS = {
    "c6-bangla-1": {
      name: "সোনালি প্রান্তরের পরীক্ষা",
      line: "উট, গাভি আর ছাগলে ভরা মাঠ — দূর থেকে আসছেন এক পথিক। কে মনে রাখবে আগের দিনের কথা?",
      svg: () => honestyScene("সততার পুরস্কার"), colorful: true,
    },
    "c6-bangla-2": {
      name: "ভোরের ছাদ",
      line: "ভোর চারটায় শুকতারা — মিনুর সই। কাঁঠাল গাছের সরু ডালে আজ কি হলদে পাখিটা বসবে?",
      svg: () => dawnRoofScene("মিনু"), colorful: true,
    },
    "c6-bangla-3": {
      name: "চাঁদের আলোয় নীল নদ",
      line: "সুয়েজ থেকে মরুভূমি পেরিয়ে রাতের কায়রো, তারপর নীল নদ আর গিজের তিন পিরামিড।",
      svg: () => nileScene("নীল নদ আর পিরামিডের দেশ"), colorful: true,
    },
    "c6-bangla-4": {
      name: "একাত্তরের জেলা বোর্ডের সড়ক",
      line: "কাঠফাটা রোদে ঘরছাড়া মানুষের স্রোত। সাবুর হাতে মুড়ির চাঙারি আর পানির জালা — বুকে জমছে তোলপাড়।",
      svg: () => roadScene("তোলপাড়"), colorful: true,
    },
    "c6-bangla-5": {
      name: "একই আকাশ, তিন রং",
      line: "দুপুরে নীল, বৃষ্টির আগে কালো, সন্ধ্যায় লাল — আর অনেক ওপরে ঘুরছে মহাকাশযান। কারণ খুঁজি বিজ্ঞানে।",
      svg: () => skyScene("আকাশ"), colorful: true,
    },
    "c5-bangla-1": {
      name: "নদী-ঘাটের পাঠশালা",
      line: "নদী, ধানক্ষেত, খড়ের ঘর আর নানা পেশার মানুষ — এই দেশ এই মানুষকে চিনে নিই।",
      svg: () => villageScene("এই দেশ · এই মানুষ"),
    },
    "c5-english-1": {
      name: "Library Corner",
      line: "লাইব্রেরিতে রিনার সাথে নতুন মেয়ে রুপার পরিচয়। বুদবুদে চাপ দিলে ইংরেজি উচ্চারণ শুনতে পাবে।",
      svg: () => libraryScene("At the Library"),
      talk: [
        ["girl", "Hello! I'm Rina. What's your name?"],
        ["boy", "Hi! I'm Rupa. My family just moved here."],
        ["girl", "What kind of books do you like?"],
        ["boy", "I love storybooks. And you?"],
        ["girl", "I like science fiction!"],
      ],
    },
  };

  const DEFAULTS = {
    bangla: (note) => ({ name: "গ্রামবাংলার পাঠ", line: "নদী, মাঠ আর মানুষের গল্পের ভেতর দিয়ে বাংলা শিখি।", svg: () => villageScene(note.chapter.slice(0, 18)) }),
    math: (note) => ({ name: "চকবোর্ড", line: "এই অধ্যায়ের মূল সূত্রগুলো একটি একটি করে বোর্ডে লেখা হচ্ছে। থামাতে বোর্ডে চাপ দাও, তীর দিয়ে আগে-পরে যাও।", board: formulasFor(note) }),
    english: (note) => ({ name: "English Corner", line: "ছোট ছোট কথোপকথনে ইংরেজি শিখি।", svg: () => libraryScene(note.chapter.replace(/^Unit \d+:\s*/, "").slice(0, 20)) }),
    science: (note) => ({ name: "বিজ্ঞানের টেবিল", line: "দেখি, করি, তারপর বুঝি।", svg: () => labScene(note.chapter.slice(0, 20)) }),
  };

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function speak(text, button) {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-GB";
    u.rate = 0.85;
    const voice = speechSynthesis.getVoices().find((v) => /^en(-|_)(GB|US|IN)/i.test(v.lang));
    if (voice) u.voice = voice;
    button.classList.add("is-speaking");
    u.onend = u.onerror = () => button.classList.remove("is-speaking");
    speechSynthesis.speak(u);
  }

  function decor(note, fam) {
    if (fam !== "math") return "";
    const list = formulasFor(note).slice(0, 6);
    return '<div class="ct-formulas" aria-hidden="true">' + list.concat(list).map((f, i) =>
      '<span style="--i:' + i + '">' + esc(f) + "</span>").join("") + "</div>";
  }

  // লাইভ চকবোর্ড: সূত্র একটি একটি করে চক দিয়ে লেখা হয়, নিউজফিডের মতো পালা করে আসে।
  function boardHtml(note, list) {
    return '<div class="cb" data-cb><div class="cb-slate">'
      + '<p class="cb-title">' + esc(note.chapter) + '</p>'
      + '<ol class="cb-list" aria-label="এই অধ্যায়ের সূত্র">' + list.map((f, i) => '<li class="cb-f' + (i === 0 ? ' is-on' : '') + '"><span>' + esc(keep(f)) + '</span></li>').join("") + '</ol>'
      + '<div class="cb-bar"><button type="button" class="cb-btn" data-cb-prev aria-label="আগের সূত্র">‹</button>'
      + '<span class="cb-dots" aria-hidden="true">' + list.map((_, i) => '<i' + (i === 0 ? ' class="is-on"' : '') + '></i>').join("") + '</span>'
      + '<span class="cb-count" aria-live="polite">' + PBn(1) + '/' + PBn(list.length) + '</span>'
      + '<button type="button" class="cb-btn" data-cb-pause aria-pressed="false" aria-label="থামাও">❚❚</button>'
      + '<button type="button" class="cb-btn" data-cb-next aria-label="পরের সূত্র">›</button>'
      + '<button type="button" class="cb-all" data-cb-all aria-pressed="false">সব সূত্র একসঙ্গে</button></div>'
      + '</div><div class="cb-tray" aria-hidden="true"><i class="cb-chalk"></i><i class="cb-chalk cb-chalk2"></i><i class="cb-duster"></i></div></div>';
  }
  // ছোট বন্ধনীর ভেতরের অংশ (যেমন n(A ∩ B)) লাইনের মাঝে ভাঙবে না
  const keep = (f) => f.replace(/\([^()]{1,14}\)/g, (m) => m.replace(/ /g, "\u00a0"));
  const PBn = (n) => String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);

  function runBoard(root) {
    const items = [...root.querySelectorAll(".cb-f")], dots = [...root.querySelectorAll(".cb-dots i")];
    const count = root.querySelector(".cb-count"), pauseBtn = root.querySelector("[data-cb-pause]"), allBtn = root.querySelector("[data-cb-all]");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let i = 0, timer = 0, paused = still, hover = false;
    const show = (n) => {
      i = (n + items.length) % items.length;
      items.forEach((el, k) => el.classList.toggle("is-on", k === i));
      dots.forEach((el, k) => el.classList.toggle("is-on", k === i));
      count.textContent = PBn(i + 1) + "/" + PBn(items.length);
    };
    const tick = () => { clearTimeout(timer); if (!paused && !hover && items.length > 1) timer = setTimeout(() => { show(i + 1); tick(); }, 4200); };
    const setPause = (v) => { paused = v; pauseBtn.setAttribute("aria-pressed", String(v)); pauseBtn.textContent = v ? "▶" : "❚❚"; pauseBtn.setAttribute("aria-label", v ? "চালাও" : "থামাও"); tick(); };
    root.querySelector("[data-cb-prev]").addEventListener("click", () => { show(i - 1); setPause(true); });
    root.querySelector("[data-cb-next]").addEventListener("click", () => { show(i + 1); setPause(true); });
    pauseBtn.addEventListener("click", () => setPause(!paused));
    root.querySelector(".cb-list").addEventListener("click", () => setPause(!paused));
    allBtn.addEventListener("click", () => {
      const on = !root.classList.contains("is-all");
      root.classList.toggle("is-all", on); allBtn.setAttribute("aria-pressed", String(on));
      allBtn.textContent = on ? "একটি একটি করে" : "সব সূত্র একসঙ্গে"; setPause(on || still);
    });
    root.addEventListener("mouseenter", () => { hover = true; tick(); });
    root.addEventListener("mouseleave", () => { hover = false; tick(); });
    root.addEventListener("focusin", () => { hover = true; tick(); });
    root.addEventListener("focusout", () => { hover = false; tick(); });
    if (still) { pauseBtn.textContent = "▶"; pauseBtn.setAttribute("aria-pressed", "true"); pauseBtn.setAttribute("aria-label", "চালাও"); }
    tick();
  }

  function apply(note, detail) {
    const fam = family(note.subjectId);
    const main = detail.closest("main");
    if (!fam || !main) return;
    const t = tone(note.classId);
    [...main.classList].filter((c) => c.startsWith("ct-ch-") || c === "ct-colorful").forEach((c) => main.classList.remove(c));
    main.classList.add("ct-on", "ct-" + fam, "ct-tone-" + t, "ct-ch-" + note.id);
    const scene = CHAPTERS[note.id] ?? DEFAULTS[fam](note);
    if (scene.colorful) main.classList.add("ct-colorful");
    const talk = scene.talk && fam === "english"
      ? '<div class="ct-talk" role="list" aria-label="কথোপকথন">' + scene.talk.map(([who, line]) =>
        '<button type="button" role="listitem" class="ct-bubble ct-' + who + '" data-say="' + esc(line) + '">'
        + '<span class="ct-who">' + (who === "girl" ? "Rina" : "Rupa") + "</span>" + esc(line)
        + '<span class="ct-ear" aria-hidden="true">🔊</span></button>').join("")
        + '<p class="ct-hint">🔊 বুদবুদে চাপ দাও, শোনো, তারপর নিজে বলো।</p></div>'
      : "";
    const hero = document.createElement("section");
    hero.className = "ct-hero";
    hero.setAttribute("aria-label", "অধ্যায়ের দৃশ্য");
    hero.innerHTML = '<div class="ct-copy"><p class="ct-place">' + esc(scene.name) + "</p>"
      + '<p class="ct-line">' + esc(scene.line) + "</p>" + talk + "</div>"
      + (scene.board ? boardHtml(note, scene.board) : '<figure class="ct-scene">' + scene.svg() + "</figure>");
    if (scene.board) hero.classList.add("ct-hero-board");
    const h1 = detail.querySelector("h1");
    (h1 ? h1.nextElementSibling : detail.firstChild)?.before(hero);
    const board = hero.querySelector("[data-cb]");
    if (board) runBoard(board);
    if (fam === "math" && !main.querySelector(".ct-formulas")) main.insertAdjacentHTML("afterbegin", decor(note, fam));
    hero.addEventListener("click", (event) => {
      const b = event.target.closest(".ct-bubble");
      if (b) speak(b.dataset.say, b);
    });
  }

  window.ChapterTheme = { apply, family, tone };
})();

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


  /* ---------- ৬ষ্ঠ শ্রেণি ব্যাকরণ (বাংলা ২য় ও ইংরেজি ২য় পত্র): অধ্যায়ের নিজস্ব দৃশ্য ---------- */
  const bubble = (x, y, w, text, fill, ink) => `<g><rect x="${x}" y="${y}" width="${w}" height="34" rx="14" fill="${fill}" stroke="${ink}" stroke-width="2"/><path d="M${x + 18} ${y + 34}l-6 12 16-12" fill="${fill}" stroke="${ink}" stroke-width="2"/><text x="${x + w / 2}" y="${y + 23}" text-anchor="middle" font-size="16" font-weight="700" fill="${ink}">${text}</text></g>`;
  const block = (x, y, w, text, fill) => `<g><rect x="${x}" y="${y}" width="${w}" height="44" rx="8" fill="${fill}" stroke="#00000022" stroke-width="2"/><rect x="${x + 10}" y="${y - 8}" width="14" height="10" rx="3" fill="${fill}"/><rect x="${x + w - 24}" y="${y - 8}" width="14" height="10" rx="3" fill="${fill}"/><text x="${x + w / 2}" y="${y + 29}" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">${text}</text></g>`;

  const dialectScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="নানা জেলার মানুষের কথার বুদবুদে ‘ছেলে’ শব্দের নানা আঞ্চলিক রূপ, মাঝে প্রমিত ভাষার বই, পাশে ইশারার হাত আর ট্রাফিক সংকেত">
  <rect width="480" height="300" fill="#e9f7f4"/>
  <circle cx="240" cy="168" r="86" fill="#cdeee6"/>
  ${bubble(26, 70, 92, "পোলা", "#fff", "#1f7a68")}${bubble(360, 66, 92, "পোয়া", "#fff", "#c2562a")}
  ${bubble(40, 170, 92, "হুত", "#fff", "#7a4fb3")}${bubble(352, 172, 104, "ছাওয়াল", "#fff", "#b8860b")}
  <g transform="translate(190 120)"><rect width="100" height="74" rx="6" fill="#1f7a68"/><rect x="8" y="8" width="84" height="58" rx="3" fill="#fffdf6"/><text x="50" y="34" text-anchor="middle" font-size="15" font-weight="800" fill="#1f7a68">প্রমিত</text><text x="50" y="54" text-anchor="middle" font-size="15" font-weight="800" fill="#1f7a68">ছেলে</text></g>
  <!-- ইশারার হাত -->
  <g transform="translate(150 236)" fill="#e0a46e" stroke="#9a6233" stroke-width="2"><rect x="0" y="10" width="34" height="34" rx="10"/><rect x="2" y="-12" width="7" height="26" rx="3"/><rect x="11" y="-18" width="7" height="30" rx="3"/><rect x="20" y="-14" width="7" height="28" rx="3"/><rect x="29" y="-6" width="7" height="20" rx="3"/></g>
  <!-- ট্রাফিক সংকেত -->
  <g transform="translate(300 214)"><rect x="12" y="44" width="6" height="40" fill="#555"/><rect width="30" height="60" rx="6" fill="#333"/><circle cx="15" cy="13" r="7" fill="#e23c2c"/><circle cx="15" cy="30" r="7" fill="#f5b400"/><circle cx="15" cy="47" r="7" fill="#2eb85c"/></g>
  ${tag(label, 150, 18, "#ffffff", "#1f7a68")}
</svg>`;

  const mouthScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="মানুষের মুখের পাশ থেকে দেখা বাগ্‌যন্ত্র: ঠোঁট, দাঁত, শক্ত তালু, কোমল তালু, জিভ ও স্বরযন্ত্র; ফুসফুস থেকে বাতাস তীর চিহ্নে মুখ ও নাক দিয়ে বেরোচ্ছে">
  <rect width="480" height="300" fill="#fdeef2"/>
  <path d="M120 40q120-30 190 30q30 30 20 70l-10 30q10 8 0 16l-12 8q8 10-6 18l-30 6v80H170v-60q-60-20-60-110q0-56 10-88z" fill="#f6c9b0" stroke="#b06b4f" stroke-width="3"/>
  <path d="M300 168q-40-6-80 4q-20 6-30 18" fill="none" stroke="#b03a5b" stroke-width="10" stroke-linecap="round"/>
  <path d="M206 110q50-26 104-6" fill="none" stroke="#7a3d55" stroke-width="4"/>
  <path d="M206 110q-30 6-40 30" fill="none" stroke="#c78aa0" stroke-width="4" stroke-dasharray="6 5"/>
  <rect x="300" y="150" width="14" height="12" fill="#fff" stroke="#999"/><rect x="300" y="176" width="14" height="10" fill="#fff" stroke="#999"/>
  <path d="M196 300V214" stroke="#d05a7a" stroke-width="6"/>
  <g stroke="#2f7fe0" stroke-width="3" fill="none" stroke-linecap="round"><path d="M200 290v-90q0-40 60-30h80"/><path d="M200 210q0-80 80-96h70"/></g>
  <path d="M340 170l12-6-2 14z" fill="#2f7fe0"/><path d="M350 114l12-6-2 14z" fill="#2f7fe0"/>
  <g font-size="13" font-weight="700" fill="#7a2a45"><text x="360" y="186">ঠোঁট</text><text x="324" y="146">দাঁত</text><text x="236" y="94">শক্ত তালু</text><text x="120" y="132">কোমল তালু</text><text x="232" y="206">জিভ</text><text x="120" y="262">স্বরযন্ত্র</text><text x="372" y="112">নাক</text></g>
  ${tag(label, 20, 18, "#fff7fa", "#a1325a")}
</svg>`;

  const blocksScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="শব্দ গড়ার রঙিন খেলনা-ব্লক: উপ যোগ হার সমান উপহার, সমাজ যোগ ইক সমান সামাজিক, খেয়া যোগ ঘাট সমান খেয়াঘাট">
  <rect width="480" height="300" fill="#eef8e6"/>
  <path d="M0 270h480v30H0z" fill="#cfe7bd"/>
  ${block(30, 70, 70, "উপ", "#e2557a")}<text x="114" y="100" font-size="26" font-weight="800" fill="#3a6b2a">+</text>${block(136, 70, 80, "হার", "#2f8f83")}<text x="232" y="100" font-size="26" font-weight="800" fill="#3a6b2a">=</text>${block(256, 70, 120, "উপহার", "#6d8b2f")}
  ${block(30, 146, 92, "সমাজ", "#2f8f83")}<text x="134" y="176" font-size="26" font-weight="800" fill="#3a6b2a">+</text>${block(156, 146, 60, "ইক", "#e8a317")}<text x="232" y="176" font-size="26" font-weight="800" fill="#3a6b2a">=</text>${block(256, 146, 130, "সামাজিক", "#6d8b2f")}
  ${block(30, 222, 80, "খেয়া", "#7a4fb3")}<text x="122" y="252" font-size="26" font-weight="800" fill="#3a6b2a">+</text>${block(144, 222, 72, "ঘাট", "#7a4fb3")}<text x="232" y="252" font-size="26" font-weight="800" fill="#3a6b2a">=</text>${block(256, 222, 130, "খেয়াঘাট", "#6d8b2f")}
  <g font-size="12" font-weight="700" fill="#3a6b2a"><text x="396" y="98">উপসর্গ</text><text x="400" y="174">প্রত্যয়</text><text x="400" y="250">সমাস</text></g>
  ${tag(label, 300, 16, "#ffffff", "#3a6b2a")}
</svg>`;

  const trainScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="বাক্যের রেলগাড়ি: কর্তা ‘আমি’, কর্ম ‘ভাত’, ক্রিয়া ‘খাই’ লেখা তিনটি বগি সারি বেঁধে চলছে; ওপরে দাঁড়ি, প্রশ্নচিহ্ন ও বিস্ময়চিহ্নের পতাকা">
  <defs><linearGradient id="trSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe6ff"/><stop offset="1" stop-color="#f3f5ff"/></linearGradient></defs>
  <rect width="480" height="300" fill="url(#trSky)"/>
  <path d="M0 236h480" stroke="#6b6f8f" stroke-width="4"/><path d="M0 248h480" stroke="#6b6f8f" stroke-width="4"/>
  <g stroke="#8a6b4a" stroke-width="6">${[20, 70, 120, 170, 220, 270, 320, 370, 420, 470].map((x) => `<path d="M${x} 232v20"/>`).join("")}</g>
  <!-- ইঞ্জিন -->
  <g transform="translate(360 150)"><rect width="100" height="70" rx="10" fill="#3b4cc0"/><rect x="60" y="-20" width="20" height="24" fill="#2b3790"/><rect x="12" y="12" width="32" height="24" rx="4" fill="#cfe0ff"/><circle cx="24" cy="76" r="12" fill="#222"/><circle cx="76" cy="76" r="12" fill="#222"/><path d="M80 -24q14-14 30-6" stroke="#aab" stroke-width="6" fill="none" stroke-linecap="round"/></g>
  ${[["কর্তা", "আমি", 30, "#e2557a"], ["কর্ম", "ভাত", 140, "#e8a317"], ["ক্রিয়া", "খাই", 250, "#2f8f83"]].map(([k, w, x, c]) => `<g transform="translate(${x} 160)"><rect width="100" height="60" rx="8" fill="${c}"/><text x="50" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">${k}</text><text x="50" y="48" text-anchor="middle" font-size="20" font-weight="800" fill="#fff">${w}</text><circle cx="22" cy="66" r="10" fill="#222"/><circle cx="78" cy="66" r="10" fill="#222"/></g>`).join("")}
  <path d="M130 190h10M240 190h10M350 190h10" stroke="#444" stroke-width="4"/>
  ${[["।", 120], ["?", 200], ["!", 280], ["অনুজ্ঞা", 360]].map(([t, x], i) => `<g transform="translate(${x} 60)"><path d="M0 0v70" stroke="#555" stroke-width="3"/><path d="M0 0h${i === 3 ? 62 : 40}v28H0z" fill="${["#3b4cc0", "#e2557a", "#e8a317", "#2f8f83"][i]}"/><text x="${i === 3 ? 31 : 20}" y="20" text-anchor="middle" font-size="${i === 3 ? 13 : 20}" font-weight="800" fill="#fff">${t}</text></g>`).join("")}
  ${tag(label, 20, 18, "#ffffff", "#2b3790")}
</svg>`;

  const wordShelfScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="তিন তাকের শেলফ: NOUN তাকে বিড়াল, বই আর বাক্স; PRONOUN তাকে I, me, my কার্ড; ADJECTIVE তাকে big, bigger, the biggest লেখা তিন মাপের বেলুন">
  <rect width="480" height="300" fill="#e8f4ff"/>
  <rect x="30" y="40" width="420" height="236" rx="10" fill="#b5773f"/>
  ${[60, 132, 204].map((y) => `<rect x="42" y="${y}" width="396" height="62" fill="#fff6e8"/><rect x="42" y="${y + 60}" width="396" height="8" fill="#8a5a2b"/>`).join("")}
  <g font-size="13" font-weight="800" fill="#174a8c"><text x="52" y="78">NOUN</text><text x="52" y="150">PRONOUN</text><text x="52" y="222">ADJECTIVE</text></g>
  <!-- noun -->
  <g transform="translate(150 70)"><ellipse cx="20" cy="36" rx="18" ry="12" fill="#f0a04b"/><circle cx="36" cy="22" r="10" fill="#f0a04b"/><path d="M30 14l2-8 4 6M38 12l4-6 2 8" fill="#f0a04b"/></g>
  <g transform="translate(220 76)"><rect width="30" height="40" fill="#e2557a"/><rect x="34" width="30" height="40" fill="#2f7fe0"/></g>
  <g transform="translate(310 80)"><rect width="40" height="34" fill="#c99a56" stroke="#8a5a2b" stroke-width="2"/><rect x="46" y="6" width="28" height="28" fill="#c99a56" stroke="#8a5a2b" stroke-width="2"/></g>
  <!-- pronoun -->
  ${["I", "me", "my"].map((t, i) => `<g transform="translate(${160 + i * 80} 144)"><rect width="62" height="40" rx="8" fill="${["#2f7fe0", "#12a3a3", "#7a4fb3"][i]}"/><text x="31" y="27" text-anchor="middle" font-size="20" font-weight="800" fill="#fff">${t}</text></g>`).join("")}
  <!-- adjective -->
  ${[["big", 12, 170], ["bigger", 18, 258], ["the biggest", 25, 360]].map(([t, r, x]) => `<g><circle cx="${x}" cy="${238 - r + 12}" r="${r}" fill="#ff7a59"/><text x="${x}" y="${262}" text-anchor="middle" font-size="12" font-weight="700" fill="#174a8c">${t}</text></g>`).join("")}
  ${tag(label, 140, 6, "#ffffff", "#174a8c")}
</svg>`;

  const gearScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="দুটি বড় গিয়ার: একটিতে can, must, should লেখা মডাল, অন্যটিতে play লেখা মূল ক্রিয়া; পাশে ঘুরছে do, does, did লেখা ছোট গিয়ার">
  <rect width="480" height="300" fill="#fff4dc"/>
  ${[[150, 150, 80, "#e8a317", ["can", "must", "should"]], [330, 150, 66, "#2f8f83", ["play"]], [420, 60, 34, "#c2562a", ["do"]]].map(([cx, cy, r, c, words]) => `<g><g fill="${c}">${Array.from({ length: 12 }, (_, i) => `<rect x="${cx - 10}" y="${cy - r - 14}" width="20" height="24" rx="3" transform="rotate(${i * 30} ${cx} ${cy})"/>`).join("")}</g><circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}"/><circle cx="${cx}" cy="${cy}" r="${r * 0.62}" fill="#fffaf0"/>${words.map((w, i) => `<text x="${cx}" y="${cy + 6 + (i - (words.length - 1) / 2) * 22}" text-anchor="middle" font-size="${r > 40 ? 20 : 14}" font-weight="800" fill="${c}">${w}</text>`).join("")}</g>`).join("")}
  <g font-size="13" font-weight="700" fill="#7a4a0c"><text x="96" y="262">MODALS</text><text x="290" y="248">MAIN VERB</text><text x="384" y="124">AUXILIARY</text></g>
  ${tag(label, 20, 14, "#ffffff", "#8a5a0c")}
</svg>`;

  const positionScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="একটি বাক্সের চারপাশে চারটি বিড়াল: on, in, under ও behind অবস্থানে; পাশে at 3:00 লেখা ঘড়ি আর on Friday লেখা ক্যালেন্ডার">
  <rect width="480" height="300" fill="#f1fae3"/>
  <path d="M0 250h480v50H0z" fill="#d8eebd"/>
  <rect x="120" y="140" width="150" height="100" fill="#c99a56" stroke="#8a5a2b" stroke-width="3"/><path d="M120 140l40-30h150l-40 30z" fill="#dcb170" stroke="#8a5a2b" stroke-width="3"/><path d="M270 140l40-30v100l-40 30z" fill="#b9874a" stroke="#8a5a2b" stroke-width="3"/>
  ${[[200, 106, "on"], [170, 196, "in"], [150, 268, "under"], [320, 150, "behind"]].map(([x, y, t]) => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="16" ry="10" fill="#444"/><circle cx="14" cy="-8" r="8" fill="#444"/><path d="M10-14l2-7 4 5M16-15l4-6 1 7" fill="#444"/><text x="0" y="${t === "under" ? -16 : 24}" text-anchor="middle" font-size="14" font-weight="800" fill="#4d7c0f">${t}</text></g>`).join("")}
  <g transform="translate(390 70)"><circle r="34" fill="#fff" stroke="#4d7c0f" stroke-width="4"/><path d="M0 0v-22M0 0h16" stroke="#333" stroke-width="4" stroke-linecap="round"/><text x="0" y="56" text-anchor="middle" font-size="14" font-weight="800" fill="#4d7c0f">at 3:00</text></g>
  <g transform="translate(360 160)"><rect width="76" height="64" rx="6" fill="#fff" stroke="#c2562a" stroke-width="3"/><rect width="76" height="18" rx="6" fill="#c2562a"/><text x="38" y="46" text-anchor="middle" font-size="14" font-weight="800" fill="#c2562a">Friday</text><text x="38" y="86" text-anchor="middle" font-size="14" font-weight="800" fill="#4d7c0f">on Friday</text></g>
  ${tag(label, 20, 18, "#ffffff", "#4d7c0f")}
</svg>`;

  const timelineScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="সময়রেখা: বাঁয়ে PAST-এ মেঘ থেকে বৃষ্টি It rained, মাঝে NOW-এ It is raining, ডানে FUTURE-এ It will rain; রেখার নিচে yesterday, now, tomorrow">
  <defs><linearGradient id="tlBg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#efe7fb"/><stop offset=".5" stop-color="#f7f2ff"/><stop offset="1" stop-color="#e9f0ff"/></linearGradient></defs>
  <rect width="480" height="300" fill="url(#tlBg)"/>
  <path d="M30 200h410" stroke="#6a3fb5" stroke-width="6" stroke-linecap="round"/><path d="M440 186l20 14-20 14z" fill="#6a3fb5"/>
  ${[[90, "PAST", "It rained.", "yesterday", "#9a7bd1"], [240, "NOW", "It is raining.", "now", "#6a3fb5"], [390, "FUTURE", "It will rain.", "tomorrow", "#3b6fd1"]].map(([x, h, s, w, c]) => `<g><circle cx="${x}" cy="200" r="12" fill="${c}"/><g fill="#fff" stroke="${c}" stroke-width="3"><circle cx="${x - 20}" cy="104" r="18"/><circle cx="${x + 4}" cy="94" r="24"/><circle cx="${x + 28}" cy="106" r="16"/></g><g stroke="${c}" stroke-width="3" stroke-linecap="round"><path d="M${x - 18} 132l-4 12M${x} 134l-4 12M${x + 18} 132l-4 12"/></g><text x="${x}" y="62" text-anchor="middle" font-size="16" font-weight="800" fill="${c}">${h}</text><text x="${x}" y="176" text-anchor="middle" font-size="14" font-weight="700" fill="#2a1a4a">${s}</text><text x="${x}" y="234" text-anchor="middle" font-size="13" font-weight="700" fill="${c}">${w}</text></g>`).join("")}
  <text x="240" y="270" text-anchor="middle" font-size="13" font-weight="700" fill="#4a2a8a">It has been raining for two hours.</text>
  ${tag(label, 20, 14, "#ffffff", "#4a2a8a")}
</svg>`;


  /* ---------- ব্যাকরণ: দ্বিতীয় দফার অধ্যায়-দৃশ্য ---------- */
  const card = (x, y, w, h, fill, ink, lines, fs = 16) => `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${ink}" stroke-width="2"/>${lines.map((t, i) => `<text x="${x + w / 2}" y="${y + 26 + i * (fs + 6)}" text-anchor="middle" font-size="${fs}" font-weight="800" fill="${ink}">${t}</text>`).join("")}</g>`;

  const meaningScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="বাঁয়ে লাল কুলে ভরা কুল গাছ, ডানে নদীর কূলে নৌকা; মাঝে সমশব্দ লেখা সেতু, নিচে সমার্থশব্দের কার্ড নয়ন, লোচন, আঁখি">
  <rect width="480" height="300" fill="#fff4e6"/>
  <path d="M0 220h480v80H0z" fill="#e7d3a8"/>
  <path d="M290 200q60-20 190-6v26H290z" fill="#4a9fbd"/><path d="M300 214h40M380 208h50" stroke="#d8f0f6" stroke-width="3" stroke-linecap="round"/>
  <path d="M80 220V140" stroke="#6b4a2c" stroke-width="10"/><circle cx="80" cy="120" r="50" fill="#4f8b3b"/>
  <g fill="#d64545">${[[60, 100], [96, 98], [70, 130], [104, 128], [86, 112], [50, 122]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6"/>`).join("")}</g>
  <g transform="translate(380 176)"><path d="M0 20q40 10 80 0l-8 10q-32 6-64 0z" fill="#6b4226"/><path d="M40 20v-36" stroke="#4a2e1a" stroke-width="3"/><path d="M42-14q24 14 16 34H42z" fill="#f4e3c4"/></g>
  ${card(40, 48, 84, 36, "#fff", "#b03a5b", ["কুল"])}${card(356, 48, 84, 36, "#fff", "#1d6f8a", ["কূল"])}
  <path d="M140 66h200" stroke="#c2562a" stroke-width="3" stroke-dasharray="6 6"/>${card(186, 46, 108, 40, "#c2562a", "#fff", ["সমশব্দ"])}
  ${card(150, 236, 56, 34, "#fff", "#6a3fb5", ["নয়ন"], 15)}${card(212, 236, 60, 34, "#fff", "#6a3fb5", ["লোচন"], 15)}${card(278, 236, 56, 34, "#fff", "#6a3fb5", ["আঁখি"], 15)}
  ${tag(label, 170, 100, "#ffffff", "#8a4b12")}
</svg>`;

  const spellingScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="রুলটানা খাতায় পেনসিলে লেখা শুদ্ধ বানান বাঙালি, ইংরেজি, স্টেশন, কারণ পাশে টিকচিহ্ন; অশুদ্ধ বাঙালী, ষ্টেশন কেটে দেওয়া">
  <rect width="480" height="300" fill="#eef6ff"/>
  <g transform="rotate(-3 240 160)"><rect x="70" y="40" width="340" height="230" rx="8" fill="#fffef8" stroke="#9db4d6" stroke-width="2"/>
  ${[80, 116, 152, 188, 224].map((y) => `<path d="M90 ${y + 20}h300" stroke="#c9d8ee" stroke-width="2"/>`).join("")}<path d="M110 40v230" stroke="#f2a0a0" stroke-width="2"/>
  ${[["বাঙালি", "বাঙালী", 96], ["ইংরেজি", "ইংরেজী", 132], ["স্টেশন", "ষ্টেশন", 168], ["কারণ", "কারন", 204]].map(([ok, bad, y]) => `<text x="126" y="${y}" font-size="20" font-weight="800" fill="#1f7a45">${ok}</text><path d="M206 ${y - 8}l6 7 12-14" stroke="#1f7a45" stroke-width="4" fill="none" stroke-linecap="round"/><text x="262" y="${y}" font-size="20" font-weight="700" fill="#b03a3a">${bad}</text><path d="M258 ${y - 7}h66" stroke="#b03a3a" stroke-width="3"/>`).join("")}</g>
  <g transform="translate(390 196) rotate(35)"><rect width="22" height="110" fill="#f5b400"/><path d="M0 110l11 22 11-22z" fill="#f6d7a7"/><path d="M8 126l3 6 3-6z" fill="#333"/><rect width="22" height="14" fill="#e2557a"/></g>
  ${tag(label, 20, 14, "#ffffff", "#174a8c")}
</svg>`;

  const signScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="এঁকেবেঁকে চলা রাস্তার ধারে সংকেতের খুঁটিতে বিরামচিহ্ন: কমা অল্প থামো, দাঁড়ি পুরো থামো, প্রশ্নচিহ্ন, বিস্ময়চিহ্ন, কোলন ও সেমিকোলন">
  <rect width="480" height="300" fill="#eef9f1"/>
  <path d="M-10 270q120-60 240-30t260-70" stroke="#8a8f99" stroke-width="40" fill="none"/><path d="M-10 270q120-60 240-30t260-70" stroke="#fff" stroke-width="3" stroke-dasharray="14 12" fill="none"/>
  ${[[40, 150, ",", "একটু থামো", "#2f8f83"], [118, 120, "।", "পুরো থামো", "#c8322a"], [196, 136, "?", "প্রশ্ন", "#3b6fd1"], [274, 112, "!", "আবেগ", "#e8a317"], [352, 90, ":", "তালিকা", "#6a3fb5"], [420, 70, ";", "বেশি থামো", "#b03a5b"]].map(([x, y, m, t, c]) => `<g><path d="M${x + 24} ${y + 50}v${200 - y}" stroke="#6b6f7a" stroke-width="5"/><circle cx="${x + 24}" cy="${y + 22}" r="26" fill="${c}"/><text x="${x + 24}" y="${y + 36}" text-anchor="middle" font-size="36" font-weight="800" fill="#fff">${m}</text><text x="${x + 24}" y="${y + 66}" text-anchor="middle" font-size="12" font-weight="700" fill="#2b2b2b">${t}</text></g>`).join("")}
  ${tag(label, 20, 14, "#ffffff", "#1f5a33")}
</svg>`;

  const dictScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="খোলা বিশাল অভিধানের পাশে অ, আ, ক, ক্ষ, খ লেখা রঙিন ট্যাব; পাতায় উনুন শব্দের ভুক্তি, ওপরে আতশকাচ">
  <rect width="480" height="300" fill="#f6f0ff"/>
  <path d="M60 230q90-30 180 0q90-30 180 0V80q-90-30-180 0q-90-30-180 0z" fill="#fffdf5" stroke="#6a3fb5" stroke-width="3"/><path d="M240 80v150" stroke="#6a3fb5" stroke-width="3"/>
  ${["অ", "আ", "ক", "ক্ষ", "খ"].map((t, i) => `<g><rect x="420" y="${78 + i * 30}" width="36" height="26" rx="5" fill="${["#e2557a", "#e8a317", "#2f8f83", "#3b6fd1", "#6a3fb5"][i]}"/><text x="438" y="${97 + i * 30}" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">${t}</text></g>`).join("")}
  <text x="90" y="118" font-size="18" font-weight="800" fill="#6a3fb5">উনুন</text><text x="146" y="118" font-size="14" fill="#555">[উনুন্] বি</text><text x="90" y="142" font-size="15" fill="#333">চুলা।</text>
  <text x="90" y="176" font-size="18" font-weight="800" fill="#6a3fb5">অনাথ</text><text x="146" y="176" font-size="14" fill="#555">[অনাথ্] বিণ</text><text x="90" y="200" font-size="15" fill="#333">এতিম।</text>
  <g fill="#c9bfe6">${[108, 128, 148, 168, 188].map((y) => `<rect x="262" y="${y}" width="${120 - (y % 3) * 10}" height="8" rx="4"/>`).join("")}</g>
  <g transform="translate(330 40)"><circle r="34" fill="#ffffff88" stroke="#4a2a8a" stroke-width="6"/><path d="M24 24l34 34" stroke="#4a2a8a" stroke-width="10" stroke-linecap="round"/></g>
  ${tag(label, 20, 14, "#ffffff", "#4a2a8a")}
</svg>`;

  const funnelScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="বাঁয়ে লম্বা লেখার পাতা ফানেলে ঢুকে ছোট কার্ডে পরিণত হচ্ছে, যার নাম সারাংশ; ডানে একটি ছোট বাক্য থেকে বড় বেলুন ফুলে উঠছে, নাম ভাবসম্প্রসারণ">
  <rect width="480" height="300" fill="#fff8ec"/>
  <g transform="translate(40 60)"><rect width="110" height="70" rx="6" fill="#fff" stroke="#c7861a" stroke-width="2"/><g fill="#e8d6b0">${[12, 24, 36, 48].map((y) => `<rect x="12" y="${y}" width="86" height="6" rx="3"/>`).join("")}</g></g>
  <path d="M40 140h140l-50 60v30h-40v-30z" fill="#e8a317"/>
  <g transform="translate(76 238)"><rect width="66" height="34" rx="6" fill="#fff" stroke="#c7861a" stroke-width="2"/><rect x="10" y="14" width="46" height="6" rx="3" fill="#e8d6b0"/></g>
  <text x="110" y="290" text-anchor="middle" font-size="15" font-weight="800" fill="#8a5a0c">সারাংশ · সারমর্ম</text>
  <g transform="translate(300 230)"><rect width="120" height="30" rx="6" fill="#fff" stroke="#2f8f83" stroke-width="2"/><text x="60" y="21" text-anchor="middle" font-size="12" font-weight="700" fill="#2f8f83">চরিত্র অমূল্য সম্পদ</text></g>
  <path d="M360 230v-30" stroke="#2f8f83" stroke-width="3"/>
  <ellipse cx="360" cy="128" rx="80" ry="72" fill="#2f8f8333" stroke="#2f8f83" stroke-width="3"/>
  <g font-size="13" font-weight="700" fill="#1f5f57" text-anchor="middle"><text x="360" y="104">মূলভাব</text><text x="360" y="126">ব্যাখ্যা</text><text x="360" y="148">দৃষ্টান্ত</text><text x="360" y="170">উপসংহার</text></g>
  <text x="360" y="290" text-anchor="middle" font-size="15" font-weight="800" fill="#1f5f57">ভাবসম্প্রসারণ</text>
  ${tag(label, 150, 12, "#ffffff", "#8a5a0c")}
</svg>`;

  const letterScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="ডাকটিকিট লাগানো খামের বাঁয়ে প্রেরক, ডানে প্রাপক; পাশে খোলা চিঠি আর তিন ধাপের প্রবন্ধ: ভূমিকা, মূল অংশ, উপসংহার">
  <rect width="480" height="300" fill="#eef5ff"/>
  <g transform="translate(30 60)"><rect width="220" height="130" rx="6" fill="#fffaf0" stroke="#3b6fd1" stroke-width="2"/><path d="M0 0l110 70L220 0" fill="none" stroke="#3b6fd1" stroke-width="2"/><rect x="176" y="10" width="34" height="40" fill="#e2557a"/><path d="M180 14h26v32h-26z" fill="none" stroke="#fff" stroke-dasharray="3 3"/>
  <text x="14" y="104" font-size="12" font-weight="800" fill="#174a8c">প্রেরক</text><text x="150" y="104" font-size="12" font-weight="800" fill="#174a8c">প্রাপক</text></g>
  <g transform="translate(60 200)"><rect width="150" height="80" rx="4" fill="#fff" stroke="#9db4d6"/><text x="138" y="18" text-anchor="end" font-size="10" fill="#555">ঠিকানা, তারিখ</text><text x="10" y="36" font-size="11" font-weight="700" fill="#174a8c">প্রিয় …,</text><g fill="#c9d8ee">${[46, 56, 66].map((y) => `<rect x="10" y="${y}" width="120" height="5" rx="2"/>`).join("")}</g></g>
  ${[["ভূমিকা", "#3b6fd1", 50], ["মূল অংশ", "#2f8f83", 120], ["উপসংহার", "#e8a317", 190]].map(([t, c, y], i) => `<g><rect x="290" y="${y}" width="160" height="${i === 1 ? 62 : 52}" rx="8" fill="${c}"/><text x="370" y="${y + 32}" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">${t}</text></g>`).join("")}
  <path d="M370 102v18M370 182v8" stroke="#555" stroke-width="3"/>
  ${tag(label, 20, 12, "#ffffff", "#174a8c")}
</svg>`;

  const doorsScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="তিনটি রঙিন দরজা: a লেখা দরজার সামনে একটি বল, an লেখা দরজার সামনে একটি আপেল, the লেখা দরজার ওপরে সূর্য">
  <rect width="480" height="300" fill="#eaf4ff"/>
  <path d="M0 250h480v50H0z" fill="#cfe0f5"/>
  ${[["a", 50, "#2f7fe0"], ["an", 190, "#ff7a59"], ["the", 330, "#7a4fb3"]].map(([t, x, c]) => `<g><rect x="${x}" y="70" width="100" height="180" rx="50" ry="40" fill="${c}"/><rect x="${x + 12}" y="88" width="76" height="150" rx="38" ry="30" fill="#ffffff22"/><circle cx="${x + 80}" cy="170" r="6" fill="#fff"/><text x="${x + 50}" y="140" text-anchor="middle" font-size="34" font-weight="800" fill="#fff">${t}</text></g>`).join("")}
  <circle cx="74" cy="262" r="16" fill="#fff" stroke="#2f7fe0" stroke-width="3"/><path d="M58 262h32M74 246v32" stroke="#2f7fe0" stroke-width="2"/>
  <g transform="translate(240 260)"><circle r="16" fill="#e23c2c"/><path d="M0-16q4-10 10-12" stroke="#5a3a1a" stroke-width="3" fill="none"/><path d="M2-18q10-6 14 2-8 4-14-2z" fill="#3f8a4a"/></g>
  <g transform="translate(380 40)"><circle r="20" fill="#ffd21f"/>${Array.from({ length: 8 }, (_, i) => `<path d="M0 -28v-8" stroke="#ffb000" stroke-width="4" stroke-linecap="round" transform="rotate(${i * 45})"/>`).join("")}</g>
  <g font-size="13" font-weight="700" fill="#174a8c" text-anchor="middle"><text x="100" y="292">a ball</text><text x="240" y="292">an apple</text><text x="400" y="292">the sun</text></g>
  ${tag(label, 20, 12, "#ffffff", "#174a8c")}
</svg>`;

  const keysScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="দেয়ালের হুকে ঝুলছে চাবি, প্রতিটির ট্যাগে my থেকে mine, our থেকে ours; পাশে Rina’s লেখা নামফলকসহ স্কুলব্যাগ আর the girls’ লেখা দোলনা">
  <rect width="480" height="300" fill="#fff6e6"/>
  <rect x="30" y="40" width="240" height="14" rx="7" fill="#8a5a2b"/>
  ${[["my → mine", 50, "#e8a317"], ["our → ours", 130, "#2f8f83"], ["her → hers", 210, "#c2562a"]].map(([t, x, c], i) => `<g><circle cx="${x + 10}" cy="60" r="5" fill="#555"/><path d="M${x + 10} 60v30" stroke="#555" stroke-width="2"/><circle cx="${x + 10}" cy="104" r="14" fill="none" stroke="${c}" stroke-width="6"/><path d="M${x + 10} 118v56M${x + 10} 150h12M${x + 10} 164h10" stroke="${c}" stroke-width="6" stroke-linecap="round"/><rect x="${x - 18}" y="184" width="66" height="28" rx="6" fill="#fff" stroke="${c}" stroke-width="2"/><text x="${x + 15}" y="203" text-anchor="middle" font-size="11" font-weight="800" fill="${c}">${t}</text></g>`).join("")}
  <g transform="translate(300 90)"><rect width="110" height="130" rx="20" fill="#3b6fd1"/><rect x="20" y="-18" width="70" height="30" rx="14" fill="none" stroke="#2b4f9a" stroke-width="8"/><rect x="18" y="40" width="74" height="30" rx="6" fill="#fff"/><text x="55" y="61" text-anchor="middle" font-size="16" font-weight="800" fill="#3b6fd1">Rina’s</text></g>
  <g transform="translate(300 236)"><path d="M0 40V0h140v40" stroke="#6b4a2c" stroke-width="6" fill="none"/><path d="M40 0v26M100 0v26" stroke="#555" stroke-width="2"/><rect x="30" y="26" width="80" height="10" fill="#c2562a"/><text x="70" y="58" text-anchor="middle" font-size="13" font-weight="800" fill="#8a4b12">the girls’</text></g>
  ${tag(label, 20, 230, "#ffffff", "#8a4b12")}
</svg>`;

  const ingScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="বাঁয়ে খাঁচায় গান গাওয়া টিয়া, নিচে লেখা a singing parrot — participle; ডানে দৌড়ানো ছেলে, নিচে লেখা Jogging is good — gerund">
  <rect width="480" height="300" fill="#eefbea"/>
  <path d="M0 240h480v60H0z" fill="#cfeec3"/>
  <g transform="translate(120 130)"><path d="M-60 60V-30q0-50 60-50t60 50v90z" fill="none" stroke="#8a6b4a" stroke-width="4"/>${[-40, -20, 0, 20, 40].map((x) => `<path d="M${x} -70v130" stroke="#8a6b4a" stroke-width="2"/>`).join("")}<ellipse cx="0" cy="10" rx="18" ry="26" fill="#2eb85c"/><circle cx="0" cy="-20" r="14" fill="#2eb85c"/><path d="M10-20l12 4-12 6z" fill="#e23c2c"/><circle cx="4" cy="-24" r="3" fill="#222"/><g fill="#6a3fb5"><text x="30" y="-40" font-size="18">♪</text><text x="44" y="-60" font-size="14">♫</text></g></g>
  <g transform="translate(350 140)"><circle cx="0" cy="-56" r="14" fill="#c08457"/><path d="M0-42l-6 40" stroke="#3b6fd1" stroke-width="14" stroke-linecap="round"/><path d="M-4-30l-22 14M-4-30l20-6" stroke="#c08457" stroke-width="6" stroke-linecap="round"/><path d="M-6-2l-20 30M-6-2l18 24 14 4" stroke="#333" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M-60-20h-30M-60-6h-22" stroke="#7aa" stroke-width="3" stroke-linecap="round"/></g>
  ${card(40, 250, 170, 38, "#fff", "#2f8f83", ["a singing parrot"], 15)}${card(270, 250, 170, 38, "#fff", "#3b6fd1", ["Jogging is good."], 15)}
  <g font-size="12" font-weight="800"><text x="125" y="244" text-anchor="middle" fill="#2f8f83">PARTICIPLE (adjective)</text><text x="355" y="244" text-anchor="middle" fill="#3b6fd1">GERUND (noun)</text></g>
  ${tag(label, 20, 12, "#ffffff", "#1f5f57")}
</svg>`;

  const fiveBubbleScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="পাঁচটি রঙিন কথার বুদবুদ, প্রতিটির শেষে আলাদা চিহ্ন: affirmative ও negative-এ দাঁড়ি, interrogative-এ প্রশ্নচিহ্ন, imperative ও exclamatory-তে বিস্ময়চিহ্ন">
  <rect width="480" height="300" fill="#f2f4ff"/>
  ${[["I have to go.", "Affirmative", 30, 50, "#2f8f83"], ["You cannot go.", "Negative", 250, 50, "#c2562a"], ["Did he ring you?", "Interrogative", 30, 130, "#3b6fd1"], ["Don’t be late.", "Imperative", 250, 130, "#7a4fb3"], ["So nice of you!", "Exclamatory", 140, 210, "#e8a317"]].map(([t, k, x, y, c]) => `<g><rect x="${x}" y="${y}" width="200" height="44" rx="20" fill="${c}"/><path d="M${x + 30} ${y + 44}l-8 14 22-14" fill="${c}"/><text x="${x + 100}" y="${y + 28}" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">${t}</text><text x="${x + 100}" y="${y + 70}" text-anchor="middle" font-size="12" font-weight="700" fill="${c}">${k}</text></g>`).join("")}
  ${tag(label, 150, 6, "#ffffff", "#232c7a")}
</svg>`;

  const thereItScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="বাঁয়ে জানালা দিয়ে দেখা বৃষ্টি আর ঘড়ি, লেখা It’s raining ও It’s 11 o’clock; ডানে মাঠ আর পুকুর, লেখা There is a pond ও There are trees">
  <rect width="480" height="300" fill="#f3fbef"/>
  <g transform="translate(30 50)"><rect width="190" height="170" rx="8" fill="#9fb6d6" stroke="#6b4a2c" stroke-width="8"/><path d="M95 0v170M0 85h190" stroke="#6b4a2c" stroke-width="6"/><g stroke="#e9f2ff" stroke-width="3" stroke-linecap="round">${[20, 50, 80, 120, 150, 170].map((x, i) => `<path d="M${x} ${10 + (i % 2) * 20}l-6 18M${x - 4} ${100 + (i % 2) * 14}l-6 18"/>`).join("")}</g><g transform="translate(140 40)"><circle r="22" fill="#fff" stroke="#333" stroke-width="3"/><path d="M0 0v-14M0 0h0v0" stroke="#333" stroke-width="3" stroke-linecap="round"/><path d="M0 0l-12 0" stroke="#333" stroke-width="3" stroke-linecap="round"/></g></g>
  ${card(30, 232, 190, 56, "#fff", "#3b6fd1", ["It’s raining.", "It’s 11 o’clock."], 14)}
  <path d="M250 200q110-30 220 0v20H250z" fill="#8fc56a"/>
  <ellipse cx="320" cy="190" rx="50" ry="16" fill="#4a9fbd"/>
  ${[[400, 150], [440, 160], [270, 156]].map(([x, y]) => `<g><path d="M${x} ${y + 40}v-30" stroke="#6b4a2c" stroke-width="6"/><circle cx="${x}" cy="${y}" r="20" fill="#3f8a4a"/></g>`).join("")}
  ${card(260, 232, 200, 56, "#fff", "#4d7c0f", ["There is a pond.", "There are trees."], 14)}
  ${tag(label, 150, 10, "#ffffff", "#3f6212")}
</svg>`;

  const marksScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="বড় রঙিন অক্ষরে ভেসে থাকা ইংরেজি বিরামচিহ্ন: comma, full stop, question mark, exclamation mark, quotation marks, colon, semicolon, apostrophe এবং বড় হাতের A ও ছোট হাতের a">
  <rect width="480" height="300" fill="#f5efff"/>
  ${[[",", 50, 120, "#2f8f83"], [".", 120, 110, "#c8322a"], ["?", 180, 130, "#3b6fd1"], ["!", 250, 120, "#e8a317"], ["“ ”", 320, 130, "#7a4fb3"], [":", 410, 120, "#b03a5b"], [";", 70, 230, "#3b4cc0"], ["’", 150, 220, "#4d7c0f"]].map(([m, x, y, c]) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="76" font-weight="900" fill="${c}">${m}</text>`).join("")}
  <g transform="translate(250 170)"><rect width="190" height="90" rx="14" fill="#fff" stroke="#6a3fb5" stroke-width="3"/><text x="50" y="68" text-anchor="middle" font-size="56" font-weight="900" fill="#6a3fb5">A</text><text x="120" y="68" text-anchor="middle" font-size="44" font-weight="700" fill="#9a7bd1">a</text><text x="160" y="40" font-size="12" font-weight="700" fill="#4a2a8a">Aa</text></g>
  ${tag(label, 20, 12, "#ffffff", "#4a2a8a")}
</svg>`;


  /* ---------- ইংরেজি ২য় পত্র: Unit 9–10 দৃশ্য ---------- */
  const mailScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="বাঁয়ে full block format-এর একটি চিঠির পাতা, যার অংশগুলোর নাম লেখা: date, inside address, subject, salutation, body, closing; ডানে ল্যাপটপের পর্দায় To ও Subject ঘরসহ একটি e-mail আর উড়ে যাওয়া খাম">
  <rect width="480" height="300" fill="#eef4fb"/>
  <g transform="translate(30 30)"><rect width="190" height="250" rx="6" fill="#fff" stroke="#9db4d6" stroke-width="2"/>
  ${[["Date", 18, "#2f7fe0"], ["Inside address", 46, "#2f8f83"], ["Subject: …", 86, "#c2562a"], ["Dear Sir,", 112, "#7a4fb3"], ["Body", 138, "#4a5568"], ["Yours sincerely,", 206, "#7a4fb3"], ["Signature", 230, "#2f7fe0"]].map(([t, y, c]) => `<text x="14" y="${y + 6}" font-size="12" font-weight="800" fill="${c}">${t}</text>`).join("")}
  <g fill="#d5e0f0">${[150, 162, 174, 186].map((y) => `<rect x="14" y="${y}" width="${y === 186 ? 110 : 160}" height="6" rx="3"/>`).join("")}</g><g fill="#d5e0f0"><rect x="14" y="60" width="110" height="6" rx="3"/><rect x="14" y="70" width="90" height="6" rx="3"/></g></g>
  <g transform="translate(250 70)"><rect width="200" height="130" rx="10" fill="#1f2a44"/><rect x="10" y="10" width="180" height="110" rx="4" fill="#fff"/><rect x="-14" y="130" width="228" height="12" rx="6" fill="#5b6b8c"/>
  <text x="20" y="34" font-size="12" font-weight="800" fill="#2f7fe0">To:</text><rect x="46" y="25" width="130" height="12" rx="3" fill="#e3edfb"/><text x="50" y="35" font-size="10" fill="#2f5aa6">info@library.org</text>
  <text x="20" y="56" font-size="12" font-weight="800" fill="#c2562a">Subject:</text><rect x="74" y="47" width="102" height="12" rx="3" fill="#fbe9e0"/>
  <g fill="#d5e0f0">${[72, 84, 96].map((y) => `<rect x="20" y="${y}" width="${y === 96 ? 90 : 150}" height="6" rx="3"/>`).join("")}</g>
  <rect x="124" y="98" width="52" height="16" rx="8" fill="#2f8f83"/><text x="150" y="110" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">Send</text></g>
  <g transform="translate(380 26) rotate(-12)"><rect width="60" height="38" rx="4" fill="#ffd166" stroke="#c7861a" stroke-width="2"/><path d="M0 0l30 22L60 0" fill="none" stroke="#c7861a" stroke-width="2"/></g>
  <path d="M352 64q14-14 28-20" stroke="#c7861a" stroke-width="2" stroke-dasharray="4 4" fill="none"/>
  ${tag(label, 250, 234, "#ffffff", "#1f3a6e")}
</svg>`;

  const sandwichScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="বাঁয়ে তিন স্তরের স্যান্ডউইচ: ওপরের রুটি topic sentence, মাঝে লেটুস-টমেটোর body, নিচের রুটি concluding sentence; ডানে My village লেখা মাকড়সা-নকশা বা spidergram, চারপাশে পয়েন্ট">
  <rect width="480" height="300" fill="#fff8ef"/>
  <g transform="translate(30 40)">
  <path d="M0 50q0-50 110-50t110 50z" fill="#e8a75a" stroke="#b8752e" stroke-width="2"/><g fill="#f6d9a8">${[[50, 26], [90, 16], [130, 18], [170, 30]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="3"/>`).join("")}</g>
  <text x="110" y="42" text-anchor="middle" font-size="14" font-weight="800" fill="#6b3d12">Topic sentence</text>
  <path d="M-6 58q20-12 40 0t40 0 40 0 40 0 40 0 40 0v12H-6z" fill="#6dbb4a"/>
  <rect x="4" y="70" width="212" height="40" rx="6" fill="#e2553f"/><text x="110" y="96" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">Body</text>
  <rect x="0" y="110" width="220" height="12" rx="4" fill="#f5c542"/>
  <rect x="0" y="124" width="220" height="40" rx="10" fill="#e8a75a" stroke="#b8752e" stroke-width="2"/><text x="110" y="150" text-anchor="middle" font-size="13" font-weight="800" fill="#6b3d12">Concluding sentence</text></g>
  <g transform="translate(360 140)">${[["school", -70, -70], ["farming", 64, -66], ["festival", 84, 6], ["river", 50, 72], ["people", -64, 70], ["market", -88, 0]].map(([t, x, y]) => `<path d="M0 0L${x} ${y}" stroke="#7a4fb3" stroke-width="2"/><g><rect x="${x - 30}" y="${y - 12}" width="60" height="24" rx="12" fill="#fff" stroke="#7a4fb3" stroke-width="2"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="11" font-weight="700" fill="#4a2a8a">${t}</text></g>`).join("")}
  <circle r="30" fill="#7a4fb3"/><text y="-2" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">My</text><text y="12" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">village</text></g>
  ${tag(label, 30, 230, "#ffffff", "#8a4b12")}
</svg>`;


  /* ---------- ৬ষ্ঠ শ্রেণি বিজ্ঞান: অধ্যায় ৬–১০ দৃশ্য ---------- */
  const senseScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="পাঁচ ইন্দ্রিয়ের মেলা: মাঝে একটি মস্তিষ্ক, তার চারদিকে চোখ, কান, নাক, জিহ্বা ও হাতের তালু, প্রতিটি থেকে রঙিন রেখা মস্তিষ্কে খবর পাঠাচ্ছে">
  <rect width="480" height="300" fill="#fbf3ff"/>
  ${[[90,70,"#3b6fd1"],[390,70,"#e2553f"],[70,190,"#2f8f83"],[410,190,"#e8a317"],[240,250,"#7a4fb3"]].map(([x,y,c]) => `<path d="M240 140 L${x} ${y}" stroke="${c}" stroke-width="3" stroke-dasharray="7 6"/>`).join("")}
  <g transform="translate(240 135)"><ellipse rx="62" ry="46" fill="#f6b8c8" stroke="#b5476b" stroke-width="3"/><path d="M-40 -10 q15 -22 32 -4 q14 -24 30 -2 q16 -16 22 8 M-46 14 q20 12 40 0 q20 14 44 -2" fill="none" stroke="#b5476b" stroke-width="3"/><text y="66" text-anchor="middle" font-size="13" font-weight="800" fill="#7a2a45">মস্তিষ্ক</text></g>
  <g transform="translate(90 70)"><ellipse rx="34" ry="18" fill="#fff" stroke="#3b6fd1" stroke-width="3"/><circle r="11" fill="#5b3a8a"/><circle r="5" fill="#111"/></g>
  <g transform="translate(390 70)"><path d="M-12 -28 C18 -34 26 -4 10 10 C0 18 4 30 -8 28 C-20 26 -26 -24 -12 -28Z" fill="#f2c4a0" stroke="#e2553f" stroke-width="3"/><path d="M-4 -14 C8 -16 10 -2 2 4" fill="none" stroke="#e2553f" stroke-width="2"/></g>
  <g transform="translate(70 190)"><path d="M0 -30 C10 -10 16 6 14 16 C8 24 -8 24 -14 16 C-16 6 -10 -10 0 -30Z" fill="#f2c4a0" stroke="#2f8f83" stroke-width="3"/><circle cx="-6" cy="14" r="3" fill="#2f8f83"/><circle cx="6" cy="14" r="3" fill="#2f8f83"/></g>
  <g transform="translate(410 190)"><path d="M-26 -8 C-26 -24 26 -24 26 -8 C26 22 -26 22 -26 -8Z" fill="#f28b9a" stroke="#e8a317" stroke-width="3"/><path d="M0 -14 V12" stroke="#c2566a" stroke-width="2"/></g>
  <g transform="translate(240 250)"><path d="M-24 18 V-6 C-24 -14 -14 -14 -14 -6 V-24 C-14 -32 -4 -32 -4 -24 V-28 C-4 -36 6 -36 6 -28 V-22 C6 -30 16 -30 16 -22 V6 C16 22 4 26 -6 26 C-16 26 -24 24 -24 18Z" fill="#f2c4a0" stroke="#7a4fb3" stroke-width="3"/></g>
  ${tag(label, 20, 12, "#ffffff", "#5b2a6e")}
</svg>`;

  const matterLabScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="রান্নাঘর-ল্যাব: চুলার ওপর অ্যালুমিনিয়ামের পাতিলে পানি ফুটছে, পাশে থার্মোমিটারে ১০০ ডিগ্রি; টেবিলে বরফের টুকরা, গলন্ত মোমবাতি, ব্যাটারি-বাল্বের জ্বলন্ত বর্তনী আর হাতুড়ির পাশে ভাঙা কয়লা">
  <rect width="480" height="300" fill="#fff6ec"/><rect y="232" width="480" height="68" fill="#d9b58c"/>
  <g transform="translate(40 120)"><rect x="0" y="80" width="120" height="30" rx="6" fill="#4a5568"/><path d="M40 80 C30 64 40 56 44 46 C48 56 58 64 50 80Z" fill="#f39c3d"/><path d="M76 80 C66 64 76 56 80 46 C84 56 94 64 86 80Z" fill="#f39c3d"/>
  <path d="M10 20 H110 L102 72 H18 Z" fill="#c9d1d9" stroke="#7a8794" stroke-width="3"/><rect x="18" y="24" width="84" height="16" fill="#7cc4e8"/>${[0,1,2].map(i => `<path d="M${36+i*22} 16 q-8 -14 0 -28 q8 -14 0 -28" fill="none" stroke="#9aa6b2" stroke-width="3" opacity=".8"/>`).join("")}</g>
  <g transform="translate(178 70)"><rect x="0" y="0" width="12" height="120" rx="6" fill="#fff" stroke="#6b7280" stroke-width="2"/><rect x="3" y="16" width="6" height="100" fill="#e2553f"/><circle cx="6" cy="122" r="10" fill="#e2553f"/><text x="20" y="22" font-size="13" font-weight="800" fill="#a8340f">১০০°C</text></g>
  <g transform="translate(240 186)">${[[0,0],[22,6],[10,-14]].map(([x,y]) => `<rect x="${x}" y="${y}" width="22" height="22" rx="4" fill="#dff3ff" stroke="#6aa9d6" stroke-width="2"/>`).join("")}<text x="18" y="44" font-size="11" font-weight="700" fill="#1d5f91">০°C</text></g>
  <g transform="translate(318 130)"><rect x="0" y="30" width="20" height="72" fill="#f7f1c7" stroke="#b8a24a" stroke-width="2"/><path d="M10 30 C2 18 8 10 10 0 C12 10 18 18 10 30Z" fill="#f39c3d"/><path d="M2 40 q-6 14 -2 26" stroke="#f7f1c7" stroke-width="5" fill="none"/></g>
  <g transform="translate(360 150)"><rect x="0" y="20" width="46" height="62" rx="6" fill="#3b6fd1"/><text x="14" y="42" font-size="16" font-weight="800" fill="#fff">+</text><path d="M46 40 H92 V20 M46 70 H100 V20" fill="none" stroke="#c2562a" stroke-width="3"/><circle cx="96" cy="10" r="12" fill="#ffe27a" stroke="#c28a12" stroke-width="2"/>${[0,60,120,180,240,300].map(a => `<line x1="96" y1="-8" x2="96" y2="-16" stroke="#f5b82e" stroke-width="3" transform="rotate(${a} 96 10)"/>`).join("")}</g>
  <g transform="translate(250 250)"><rect x="0" y="0" width="60" height="10" rx="4" fill="#8a5a2b" transform="rotate(-20)"/><rect x="-6" y="-14" width="24" height="18" rx="3" fill="#4a5568" transform="rotate(-20)"/>${[[70,6],[84,0],[92,12],[78,16]].map(([x,y]) => `<path d="M${x} ${y} l8 -4 l4 8 l-9 3z" fill="#222"/>`).join("")}</g>
  ${tag(label, 20, 12, "#ffffff", "#8a3b12")}
</svg>`;

  const mixtureScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="মিশ্রণের কারখানা: বাঁয়ে ফানেলে ফিল্টার কাগজ দিয়ে কাদাপানি ছেঁকে নিচের বিকারে পরিষ্কার পানি পড়ছে; মাঝে তিনটি টেস্টটিউবে হালকা থেকে গাঢ় নীল তুঁতের দ্রবণ; ডানে এক গ্লাস দুধ আর কাদাপানির গ্লাস যার তলায় মাটি জমেছে">
  <rect width="480" height="300" fill="#eefaf6"/><rect y="250" width="480" height="50" fill="#bfe3d6"/>
  <g transform="translate(40 60)"><rect x="56" y="0" width="8" height="190" fill="#6b7280"/><rect x="20" y="70" width="60" height="6" rx="3" fill="#6b7280"/>
  <path d="M0 40 H72 L44 80 V104 H28 V80 Z" fill="#fff" stroke="#6b7280" stroke-width="3"/><path d="M8 44 H64 L40 76 H32 Z" fill="#a87c52"/><path d="M14 44 L36 76 L58 44" fill="none" stroke="#fff" stroke-width="2"/>
  <circle cx="36" cy="120" r="4" fill="#7cc4e8"/><path d="M4 140 V190 H68 V140" fill="none" stroke="#6b7280" stroke-width="3"/><rect x="7" y="160" width="58" height="28" fill="#bfe6f7"/></g>
  <g transform="translate(180 90)"><rect x="-10" y="110" width="140" height="10" rx="4" fill="#8a5a2b"/>${["#cde9fb","#7fbdf0","#2f6fd1"].map((c,i) => `<rect x="${i*44}" y="0" width="26" height="110" rx="13" fill="#fff" stroke="#6b7280" stroke-width="2"/><rect x="${i*44+3}" y="44" width="20" height="62" rx="10" fill="${c}"/>`).join("")}
  <text x="56" y="140" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4f91">পাতলা → ঘন</text></g>
  <g transform="translate(350 120)"><path d="M0 0 H44 L40 110 H4 Z" fill="#fff" stroke="#6b7280" stroke-width="2"/><path d="M3 20 H41 L40 108 H4 Z" fill="#fbfaf2"/><text x="22" y="132" text-anchor="middle" font-size="12" font-weight="700" fill="#555">দুধ</text>
  <path d="M60 0 H104 L100 110 H64 Z" fill="#fff" stroke="#6b7280" stroke-width="2"/><path d="M63 20 H101 L100 92 H64 Z" fill="#d8c4a4"/><path d="M64 92 H100 L100 108 H64 Z" fill="#7a5a3a"/><text x="82" y="132" text-anchor="middle" font-size="12" font-weight="700" fill="#555">কাদাপানি</text></g>
  ${tag(label, 20, 12, "#ffffff", "#0f5a5a")}
</svg>`;

  const mirrorScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="আয়না-ঘর: সূর্য থেকে সোজা আলোকরশ্মি একটি আয়নায় পড়ে সমান কোণে প্রতিফলিত হচ্ছে; আয়নার সামনে একটি মেয়ে ও আয়নার পেছনে তার সমান মাপের উল্টো-পাশের প্রতিবিম্ব; ডানে দেয়ালের পেছন থেকে পেরিস্কোপ দিয়ে ফুল দেখা">
  <rect width="480" height="300" fill="#eef3ff"/><rect y="250" width="480" height="50" fill="#c9d6ef"/>
  <circle cx="60" cy="56" r="26" fill="#ffd166"/>${[0,45,90,135,180,225,270,315].map(a => `<line x1="60" y1="18" x2="60" y2="8" stroke="#f5b82e" stroke-width="3" transform="rotate(${a} 60 56)"/>`).join("")}
  <path d="M82 72 L170 160 L258 72" fill="none" stroke="#e8a317" stroke-width="3" stroke-dasharray="8 6"/><line x1="170" y1="160" x2="170" y2="66" stroke="#6b7280" stroke-width="2" stroke-dasharray="5 5"/>
  <rect x="120" y="160" width="100" height="8" fill="#b9d6f2" stroke="#3b6fd1" stroke-width="2"/>
  <rect x="236" y="120" width="10" height="130" fill="#b9d6f2" stroke="#3b6fd1" stroke-width="2"/>
  <g transform="translate(196 196)"><circle r="10" fill="#c08457"/><path d="M0 10 V40 M0 22 L-12 14 M0 22 L12 30 M0 40 L-8 54 M0 40 L8 54" stroke="#e2553f" stroke-width="5" stroke-linecap="round"/></g>
  <g transform="translate(286 196)" opacity=".55"><circle r="10" fill="#c08457"/><path d="M0 10 V40 M0 22 L12 14 M0 22 L-12 30 M0 40 L-8 54 M0 40 L8 54" stroke="#e2553f" stroke-width="5" stroke-linecap="round"/></g>
  <path d="M206 266 H236 M256 266 H276" stroke="#3b6fd1" stroke-width="2"/><text x="241" y="282" text-anchor="middle" font-size="11" font-weight="700" fill="#1f3a6e">সমান দূরত্ব</text>
  <g transform="translate(356 96)"><rect x="34" y="40" width="18" height="114" fill="#a8a29e"/><rect x="0" y="0" width="22" height="130" fill="#e7d3b5" stroke="#8a5a2b" stroke-width="2"/><rect x="-24" y="0" width="24" height="22" fill="#e7d3b5" stroke="#8a5a2b" stroke-width="2"/><rect x="22" y="108" width="24" height="22" fill="#e7d3b5" stroke="#8a5a2b" stroke-width="2"/>
  <line x1="2" y1="2" x2="20" y2="20" stroke="#3b6fd1" stroke-width="4"/><line x1="2" y1="110" x2="20" y2="128" stroke="#3b6fd1" stroke-width="4"/>
  <g transform="translate(-60 -6)"><circle r="9" fill="#e0557f"/><path d="M0 9 V40" stroke="#3f8a4a" stroke-width="3"/></g></g>
  ${tag(label, 20, 230, "#ffffff", "#1f3a6e")}
</svg>`;

  const motionScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="গতির মাঠ: ওপরে রেললাইনে চলন্ত ট্রেন ও প্ল্যাটফর্মে দাঁড়ানো একজন; মাঝে সাইকেল চালানো এক কিশোর, যার চাকা ঘুরছে; পাশে দেয়ালঘড়ির দোলক ও সিলিং ফ্যান; নিচে দৌড়ের ট্র্যাকে স্টপ-ওয়াচ হাতে একজন">
  <rect width="480" height="300" fill="#f3faeb"/>
  <rect y="78" width="480" height="8" fill="#6b7280"/>${Array.from({length:16}, (_,i) => `<rect x="${i*30}" y="86" width="16" height="5" fill="#8a5a2b"/>`).join("")}
  <g transform="translate(150 34)"><rect width="150" height="44" rx="10" fill="#2f8f83"/>${[0,1,2,3].map(i => `<rect x="${12+i*34}" y="10" width="22" height="16" rx="3" fill="#dff3ef"/>`).join("")}<circle cx="30" cy="46" r="7" fill="#333"/><circle cx="120" cy="46" r="7" fill="#333"/></g>
  ${[0,1,2].map(i => `<path d="M${112-i*14} ${46+i*10} h-30" stroke="#2f8f83" stroke-width="3" stroke-linecap="round" opacity="${0.7-i*0.2}"/>`).join("")}
  <g transform="translate(360 40)"><circle r="7" fill="#c08457"/><path d="M0 7 V28 M0 28 L-6 38 M0 28 L6 38" stroke="#7a4fb3" stroke-width="4" stroke-linecap="round"/></g>
  <g transform="translate(70 170)"><circle cx="0" cy="40" r="22" fill="none" stroke="#333" stroke-width="4"/><circle cx="70" cy="40" r="22" fill="none" stroke="#333" stroke-width="4"/><path d="M0 40 L30 10 L60 10 L70 40 M30 10 L40 40 L0 40 M40 40 L60 10" fill="none" stroke="#e2553f" stroke-width="4"/>
  ${[0,60,120].map(a => `<line x1="0" y1="22" x2="0" y2="58" stroke="#666" stroke-width="1.5" transform="rotate(${a} 0 40)"/><line x1="70" y1="22" x2="70" y2="58" stroke="#666" stroke-width="1.5" transform="rotate(${a} 70 40)"/>`).join("")}
  <circle cx="34" cy="-16" r="9" fill="#c08457"/><path d="M34 -7 L40 14 M38 0 L58 8" stroke="#3b6fd1" stroke-width="5" stroke-linecap="round"/><path d="M-30 40 a30 30 0 0 1 10 -22" fill="none" stroke="#e2553f" stroke-width="2" marker-end=""/></g>
  <g transform="translate(250 120)"><rect x="-26" y="0" width="52" height="110" rx="8" fill="#8a5a2b"/><circle cy="24" r="18" fill="#fff" stroke="#5b3a1a" stroke-width="2"/><path d="M0 24 V12 M0 24 L8 28" stroke="#333" stroke-width="2"/>
  <line x1="0" y1="46" x2="-14" y2="94" stroke="#c9a227" stroke-width="3"/><circle cx="-14" cy="96" r="7" fill="#e8b83a"/><path d="M-22 100 a22 22 0 0 0 30 0" fill="none" stroke="#c9a227" stroke-width="1.5" stroke-dasharray="3 3"/></g>
  <g transform="translate(400 150)"><circle r="6" fill="#4a5568"/>${[0,120,240].map(a => `<ellipse cx="0" cy="-26" rx="8" ry="24" fill="#9aa6b2" transform="rotate(${a})"/>`).join("")}<path d="M34 -20 a40 40 0 0 1 0 40" fill="none" stroke="#2f8f83" stroke-width="2"/></g>
  <path d="M0 262 H480" stroke="#e2553f" stroke-width="22"/><path d="M0 262 H480" stroke="#fff" stroke-width="2" stroke-dasharray="20 14"/>
  ${tag(label, 300, 210, "#ffffff", "#1f5f2a")}
</svg>`;

  /* ---------- ৭ম শ্রেণি বাংলা ১ম ও ২য় পত্র: অধ্যায়ের দৃশ্য ---------- */
  const kabulScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="কলকাতার পুরোনো বাড়ির সবুজ দরজায় ছোট্ট মেয়ে; পাগড়ি মাথায়, ঝুলি কাঁধে লম্বা কাবুলিওয়ালা আঙুরের বাক্স হাতে দাঁড়িয়ে">
  <defs><linearGradient id="kbSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe2b8"/><stop offset="1" stop-color="#fff6e6"/></linearGradient></defs>
  <rect width="480" height="300" fill="url(#kbSky)"/>
  <rect x="40" y="70" width="190" height="200" fill="#e9c59a" stroke="#a06a3b" stroke-width="3"/>
  <rect x="40" y="60" width="190" height="16" fill="#b8784a"/>
  <rect x="96" y="130" width="74" height="140" rx="4" fill="#3f7f5f" stroke="#264d39" stroke-width="3"/>
  <line x1="133" y1="130" x2="133" y2="270" stroke="#264d39" stroke-width="2"/>
  <rect x="56" y="96" width="30" height="34" fill="#9fd0e6" stroke="#a06a3b" stroke-width="2"/><rect x="182" y="96" width="30" height="34" fill="#9fd0e6" stroke="#a06a3b" stroke-width="2"/>
  <!-- মিনি -->
  <g transform="translate(150 196)"><circle cx="0" cy="0" r="11" fill="#6b3f24"/><circle cx="0" cy="3" r="8" fill="#f2c79e"/><path d="M-12 14h24l6 46h-36z" fill="#e2557a"/><rect x="-8" y="58" width="5" height="14" fill="#f2c79e"/><rect x="3" y="58" width="5" height="14" fill="#f2c79e"/></g>
  <!-- কাবুলিওয়ালা -->
  <g transform="translate(330 96)">
    <ellipse cx="0" cy="0" rx="24" ry="14" fill="#f4f1e8" stroke="#8f8a7a" stroke-width="2"/>
    <circle cx="0" cy="18" r="16" fill="#d9a77a"/><path d="M-16 24q16 30 32 0v14q-16 22-32 0z" fill="#3b2a1e"/>
    <path d="M-30 46h60l10 130h-80z" fill="#efe6d2" stroke="#9c8f72" stroke-width="2"/>
    <path d="M-30 50l-14 62" stroke="#d9a77a" stroke-width="10" stroke-linecap="round"/>
    <path d="M24 50q40 6 44 52" stroke="#6b4a2b" stroke-width="5" fill="none"/>
    <ellipse cx="60" cy="112" rx="26" ry="30" fill="#8a6a42" stroke="#5a4127" stroke-width="2"/>
    <rect x="-62" y="104" width="34" height="22" fill="#c48a3a" stroke="#7a5420" stroke-width="2"/>
    <g fill="#6a8f2e"><circle cx="-52" cy="102" r="5"/><circle cx="-44" cy="100" r="5"/><circle cx="-36" cy="102" r="5"/></g>
    <rect x="-24" y="176" width="14" height="22" fill="#6b4a2b"/><rect x="10" y="176" width="14" height="22" fill="#6b4a2b"/>
  </g>
  <g fill="#7a3f8f"><circle cx="420" cy="250" r="5"/><circle cx="430" cy="256" r="5"/><circle cx="424" cy="262" r="5"/></g>
  <rect y="270" width="480" height="30" fill="#c9a77a"/>
  ${tag(label, 20, 18, "#fff8ea", "#8a4b12")}
</svg>`;

  const ekusheScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="কুয়াশাঢাকা ভোরে উঁচু রেললাইন, পাশে রক্তলাল ফুলে ভরা গাছ; দূরে শহিদ মিনারের অবয়ব আর ফুল হাতে খালি গায়ে এক ছোট ছেলে">
  <defs><linearGradient id="ekSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfd8e3"/><stop offset=".6" stop-color="#f3e3d6"/><stop offset="1" stop-color="#f7efe6"/></linearGradient></defs>
  <rect width="480" height="300" fill="url(#ekSky)"/>
  <circle cx="390" cy="70" r="26" fill="#f39a6b" opacity=".85"/>
  <!-- শহিদ মিনার -->
  <g fill="#f7f4ef" stroke="#7a7f8a" stroke-width="2" opacity=".9">
    <rect x="300" y="150" width="14" height="90"/><rect x="322" y="130" width="14" height="110"/>
    <path d="M344 112h28v128h-28z"/><path d="M344 112q14-16 28 0" fill="none"/>
    <rect x="380" y="130" width="14" height="110"/><rect x="402" y="150" width="14" height="90"/>
    <circle cx="358" cy="170" r="22" fill="#d9363e" stroke="none" opacity=".85"/>
  </g>
  <rect x="280" y="238" width="160" height="10" fill="#bfc3c9"/>
  <!-- রেললাইন -->
  <path d="M0 212L240 196" stroke="#5a5e66" stroke-width="4"/><path d="M0 226L240 208" stroke="#5a5e66" stroke-width="4"/>
  <g stroke="#7a5a3a" stroke-width="5">${[10,40,70,100,130,160,190,220].map(x => `<line x1="${x}" y1="${213 - x*0.066}" x2="${x+4}" y2="${226 - x*0.07}"/>`).join("")}</g>
  <!-- গাছ -->
  <path d="M120 200q4-60-8-110" stroke="#5b3b25" stroke-width="9" fill="none" stroke-linecap="round"/>
  <path d="M114 120q-30-20-50-14M116 104q28-24 52-18" stroke="#5b3b25" stroke-width="5" fill="none"/>
  <g fill="#4f7a3a"><circle cx="70" cy="102" r="26"/><circle cx="112" cy="78" r="32"/><circle cx="160" cy="96" r="26"/></g>
  <g fill="#e0242f">${[[66,92],[84,110],[104,64],[124,84],[142,70],[156,104],[172,90],[96,96],[132,104]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="5"/>`).join("")}</g>
  <!-- লখা -->
  <g transform="translate(232 214)"><circle cx="0" cy="0" r="9" fill="#4a2e1c"/><path d="M-9 10h18l3 30h-24z" fill="#5a3a24"/><rect x="-10" y="40" width="20" height="12" fill="#3c4f7a"/><rect x="-8" y="52" width="5" height="16" fill="#5a3a24"/><rect x="3" y="52" width="5" height="16" fill="#5a3a24"/>
    <path d="M10 18l16-12" stroke="#5a3a24" stroke-width="5" stroke-linecap="round"/><g fill="#e0242f"><circle cx="28" cy="2" r="5"/><circle cx="34" cy="8" r="4"/><circle cx="24" cy="-4" r="4"/></g></g>
  <g fill="#ffffff" opacity=".45"><rect x="0" y="150" width="480" height="14" rx="7"/><rect x="40" y="178" width="400" height="10" rx="5"/></g>
  <rect y="270" width="480" height="30" fill="#8a9a6a"/>
  ${tag(label, 20, 18, "#fff4f2", "#9b1c24")}
</svg>`;

  const desertSunScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="মরুভূমির বালিয়াড়ির ওপারে বিশাল সূর্য উঠছে; পাশে খেজুরগাছ, খেজুর পাতার বিছানা আর একটি পানির সুরাহি">
  <defs><linearGradient id="dsSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f4f8a"/><stop offset=".55" stop-color="#f0a24a"/><stop offset="1" stop-color="#ffe3a3"/></linearGradient>
  <radialGradient id="dsSun"><stop offset="0" stop-color="#fff6c8"/><stop offset=".6" stop-color="#ffd25a"/><stop offset="1" stop-color="#ffb13a" stop-opacity="0"/></radialGradient></defs>
  <rect width="480" height="300" fill="url(#dsSky)"/>
  <circle cx="250" cy="182" r="120" fill="url(#dsSun)"/><circle cx="250" cy="182" r="56" fill="#ffd25a"/>
  <g stroke="#ffe08a" stroke-width="3" opacity=".7">${[0,20,40,60,80,100,120,140,160,180].map(a => `<line x1="${250 + 70*Math.cos(Math.PI + a*Math.PI/180)}" y1="${182 + 70*Math.sin(Math.PI + a*Math.PI/180)}" x2="${250 + 100*Math.cos(Math.PI + a*Math.PI/180)}" y2="${182 + 100*Math.sin(Math.PI + a*Math.PI/180)}"/>`).join("")}</g>
  <path d="M0 190q80-30 160-6t170-10 150 8v118H0z" fill="#e7b35f"/>
  <path d="M0 228q120-26 250 0t230-10v82H0z" fill="#d49a45"/>
  <path d="M0 260q140-16 260 4t220-6v42H0z" fill="#c2873a"/>
  <!-- খেজুর গাছ -->
  <path d="M400 236q8-60-4-110" stroke="#7a4f2a" stroke-width="8" fill="none" stroke-linecap="round"/>
  <g fill="#3f7a3a"><path d="M396 128q-40-6-54 16q26-14 54-10z"/><path d="M396 128q40-10 56 8q-26-10-56-2z"/><path d="M396 128q-14-32-42-34q20 12 38 36z"/><path d="M396 128q16-34 44-32q-24 10-40 34z"/></g>
  <g fill="#8a3a1a"><circle cx="390" cy="138" r="4"/><circle cx="398" cy="140" r="4"/><circle cx="404" cy="136" r="4"/></g>
  <!-- খেজুর পাতার বিছানা ও সুরাহি -->
  <rect x="70" y="242" width="110" height="16" rx="4" fill="#c9a35a" stroke="#8a6a2a" stroke-width="2"/>
  <g stroke="#8a6a2a" stroke-width="1.5">${[80,92,104,116,128,140,152,164].map(x => `<line x1="${x}" y1="243" x2="${x+6}" y2="257"/>`).join("")}</g>
  <path d="M206 258q-14-2-12-20q2-12 10-16v-10h10v10q8 4 10 16q2 18-12 20z" fill="#b86a3a" stroke="#7a3f1f" stroke-width="2"/>
  ${tag(label, 20, 18, "#fff8e8", "#7a4a0c")}
</svg>`;

  const wordRainbowScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="খোলা খাতা থেকে রংধনুর মতো উড়ে যাচ্ছে রঙিন শব্দ — পাখি, নদী, ফুল, মা; পাশে একটি ঘুড়ি, একটি পুতুল আর সুরের চিহ্ন">
  <rect width="480" height="300" fill="#fdf7ff"/>
  <g fill="none" stroke-width="12" opacity=".55"><path d="M70 250a170 150 0 0 1 340 0" stroke="#e2553f"/><path d="M84 250a156 136 0 0 1 312 0" stroke="#f2a23a"/><path d="M98 250a142 122 0 0 1 284 0" stroke="#e8c93a"/><path d="M112 250a128 108 0 0 1 256 0" stroke="#4fb06a"/><path d="M126 250a114 94 0 0 1 228 0" stroke="#3b7fd1"/><path d="M140 250a100 80 0 0 1 200 0" stroke="#7a4fb3"/></g>
  <path d="M170 262l70-14 70 14v14l-70-12-70 12z" fill="#fff" stroke="#6a5a8a" stroke-width="2"/><line x1="240" y1="248" x2="240" y2="264" stroke="#6a5a8a" stroke-width="2"/>
  <g font-weight="700" font-size="22"><text x="118" y="150" fill="#e2553f">পাখি</text><text x="206" y="108" fill="#3b7fd1">নদী</text><text x="290" y="140" fill="#4fb06a">ফুল</text><text x="236" y="190" fill="#7a4fb3">মা</text></g>
  <!-- ঘুড়ি -->
  <g transform="translate(400 70)"><path d="M0-28l22 28-22 28-22-28z" fill="#e2557a" stroke="#8a2a4a" stroke-width="2"/><path d="M-22 0h44M0-28v56" stroke="#8a2a4a" stroke-width="1.5"/><path d="M0 28q-8 20 6 36t-4 30" stroke="#8a2a4a" stroke-width="1.5" fill="none"/></g>
  <!-- পুতুল -->
  <g transform="translate(56 196)"><circle cx="0" cy="0" r="12" fill="#f2c79e" stroke="#8a5a3a" stroke-width="2"/><path d="M-14 12h28l8 40h-44z" fill="#3b9f9a" stroke="#1f6a66" stroke-width="2"/><circle cx="-4" cy="-2" r="1.8" fill="#333"/><circle cx="4" cy="-2" r="1.8" fill="#333"/><circle cx="0" cy="28" r="3" fill="#e2553f"/></g>
  <!-- সুর -->
  <g fill="#7a4fb3"><circle cx="340" cy="210" r="6"/><rect x="345" y="182" width="3" height="28"/><circle cx="368" cy="204" r="6"/><rect x="373" y="176" width="3" height="28"/><rect x="345" y="176" width="31" height="5"/></g>
  ${tag(label, 20, 18, "#ffffff", "#5a2f8a")}
</svg>`;

  const lemonNestScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="দোতলার জানালার পাশে লেবু গাছের ডালে বাঁধা ঝুড়ির বাসায় একটি ছাই রঙের বুনো হাঁস; আকাশে তীরের মতো নকশা করে উড়ে যাচ্ছে হাঁসের ঝাঁক">
  <defs><linearGradient id="lnSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe3f2"/><stop offset="1" stop-color="#f2fbf6"/></linearGradient></defs>
  <rect width="480" height="300" fill="url(#lnSky)"/>
  <g fill="#5a6a7a">${[[300,40],[286,50],[314,50],[272,60],[328,60],[258,70],[342,70]].map(([x,y]) => `<path d="M${x-8} ${y}q8-6 8 0q0-6 8 0" stroke="#5a6a7a" stroke-width="2" fill="none"/>`).join("")}</g>
  <!-- বাড়ি ও জানালা -->
  <rect x="0" y="40" width="150" height="260" fill="#f1dcc0" stroke="#b08a5a" stroke-width="3"/>
  <rect x="38" y="90" width="76" height="96" fill="#fff8ec" stroke="#8a5a2a" stroke-width="3"/>
  <g stroke="#8a5a2a" stroke-width="3">${[52,66,80,94,108].map(x => `<line x1="${x}" y1="92" x2="${x}" y2="184"/>`).join("")}</g>
  <g transform="translate(76 160)"><circle cx="0" cy="-26" r="10" fill="#5a3a24"/><circle cx="0" cy="-22" r="7" fill="#f2c79e"/><path d="M-12 -12h24v26h-24z" fill="#f2a23a"/></g>
  <!-- লেবু গাছ -->
  <path d="M300 300q-6-80 4-150" stroke="#6b4a2b" stroke-width="10" fill="none" stroke-linecap="round"/>
  <path d="M302 190q-60-10-140-6" stroke="#6b4a2b" stroke-width="6" fill="none"/>
  <g fill="#4f8a3a"><circle cx="300" cy="140" r="44"/><circle cx="250" cy="170" r="30"/><circle cx="350" cy="168" r="32"/><circle cx="196" cy="180" r="22"/></g>
  <g fill="#e8d23a"><circle cx="276" cy="130" r="6"/><circle cx="330" cy="150" r="6"/><circle cx="244" cy="178" r="5"/></g>
  <!-- ঝুড়ি ও হাঁস -->
  <path d="M184 186q30 26 60 0z" fill="#b8844a" stroke="#7a5420" stroke-width="2"/>
  <g stroke="#7a5420" stroke-width="1.5">${[192,202,212,222,232].map(x => `<line x1="${x}" y1="188" x2="${x+4}" y2="200"/>`).join("")}</g>
  <path d="M186 186l-6-20M242 186l6-20" stroke="#7a5420" stroke-width="2"/>
  <g transform="translate(214 178)"><ellipse cx="0" cy="0" rx="18" ry="10" fill="#8f98a3"/><ellipse cx="-2" cy="4" rx="12" ry="6" fill="#f4f6f8"/><circle cx="16" cy="-8" r="7" fill="#8f98a3"/><circle cx="18" cy="-9" r="1.8" fill="#111"/><path d="M22-8l10 2-10 2z" fill="#222"/></g>
  ${tag(label, 170, 18, "#ffffff", "#2f6a3a")}
</svg>`;

  const twoBanksScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="নদীর দুই পাড়ে দুটি দ্বীপ — বাঁয়ে পুরোনো বইয়ের তাক ‘সাধু’, ডানে কথার বেলুন ‘চলিত’; মাঝে সেতুর ওপর দিয়ে যাচ্ছে ‘করিয়াছি’ থেকে ‘করেছি’">
  <rect width="480" height="300" fill="#f3f7fb"/>
  <path d="M0 200q120-24 240 0t240-4v104H0z" fill="#7fb6dd"/>
  <path d="M0 220q120-16 240 6t240-8" stroke="#ffffff" stroke-width="3" fill="none" opacity=".6"/>
  <path d="M0 150h150q20 0 20 30v120H0z" fill="#c9a87a"/>
  <path d="M480 150H330q-20 0-20 30v120h170z" fill="#9cc07a"/>
  <!-- বইয়ের তাক -->
  <g transform="translate(30 70)"><rect x="0" y="0" width="100" height="80" fill="#8a5a2a"/><g>${[["#a33a2a",6],["#2f5f8a",22],["#c9922a",38],["#3f7a4a",54],["#6a3a8a",70],["#a33a2a",84]].map(([c,x]) => `<rect x="${x}" y="8" width="12" height="64" fill="${c}"/>`).join("")}</g></g>
  <text x="80" y="176" text-anchor="middle" font-size="20" font-weight="700" fill="#5a3a14">সাধু</text>
  <!-- কথার বেলুন -->
  <g transform="translate(350 64)"><rect x="0" y="0" width="100" height="56" rx="18" fill="#ffffff" stroke="#3f7a3a" stroke-width="3"/><path d="M30 56l-8 18 22-18" fill="#ffffff" stroke="#3f7a3a" stroke-width="3"/><text x="50" y="35" text-anchor="middle" font-size="16" fill="#3f7a3a">কী খবর?</text></g>
  <text x="400" y="176" text-anchor="middle" font-size="20" font-weight="700" fill="#2f5a22">চলিত</text>
  <!-- সেতু -->
  <path d="M150 168q90-60 180 0" stroke="#6a4a2a" stroke-width="8" fill="none"/>
  <g stroke="#6a4a2a" stroke-width="3">${[170,190,210,230,250,270,290,310].map((x,i) => `<line x1="${x}" y1="${168 - Math.sin((x-150)/180*Math.PI)*44}" x2="${x}" y2="176"/>`).join("")}</g>
  <line x1="150" y1="176" x2="330" y2="176" stroke="#6a4a2a" stroke-width="6"/>
  <g font-size="15" font-weight="700"><rect x="166" y="104" width="76" height="26" rx="8" fill="#fff1d6" stroke="#a06a2a"/><text x="204" y="122" text-anchor="middle" fill="#7a4a14">করিয়াছি</text>
  <path d="M246 117h14" stroke="#333" stroke-width="2"/><path d="M258 112l6 5-6 5" fill="none" stroke="#333" stroke-width="2"/>
  <rect x="266" y="104" width="62" height="26" rx="8" fill="#e6f5dc" stroke="#3f7a3a"/><text x="297" y="122" text-anchor="middle" fill="#2f5a22">করেছি</text></g>
  ${tag(label, 20, 18, "#ffffff", "#1f4a7a")}
</svg>`;

  const riverMapScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="মানচিত্রের কাগজে এঁকেবেঁকে বয়ে চলা ভাষা-নদী; পাড়ে চারটি ঘর — ধ্বনি, শব্দ, বাক্য, অর্থ; কোণে কম্পাস">
  <rect width="480" height="300" fill="#f7efd9"/>
  <rect x="10" y="10" width="460" height="280" fill="none" stroke="#b89a5a" stroke-width="3" stroke-dasharray="10 6"/>
  <path d="M-10 240q80-10 120-60t140-40 120-70 120-50" stroke="#5fa8d8" stroke-width="26" fill="none" stroke-linecap="round"/>
  <path d="M-10 240q80-10 120-60t140-40 120-70 120-50" stroke="#bfe2f5" stroke-width="6" fill="none" stroke-dasharray="14 12"/>
  ${[["ধ্বনি",70,140,"#e2553f"],["শব্দ",180,206,"#e8a317"],["বাক্য",300,92,"#2f8f83"],["অর্থ",396,150,"#7a4fb3"]].map(([t,x,y,c]) => `<g transform="translate(${x} ${y})"><path d="M-26 0l26-22 26 22v30h-52z" fill="#fff" stroke="${c}" stroke-width="3"/><rect x="-8" y="12" width="16" height="18" fill="${c}"/><text x="0" y="52" text-anchor="middle" font-size="16" font-weight="700" fill="${c}">${t}</text></g>`).join("")}
  <g transform="translate(420 248)"><circle r="22" fill="#fff" stroke="#8a6a2a" stroke-width="2"/><path d="M0-18l6 18-6 18-6-18z" fill="#c2562a"/><text x="0" y="-25" text-anchor="middle" font-size="11" fill="#8a6a2a">উ</text></g>
  ${tag(label, 24, 22, "#fffaf0", "#6a4a12")}
</svg>`;

  const mouthMapScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="পাশ থেকে দেখা মুখের ভেতরের রেখাচিত্র; কণ্ঠ, তালু, মূর্ধা, দন্ত ও ওষ্ঠে রঙিন বিন্দু আর তাদের বর্গের ধ্বনি">
  <rect width="480" height="300" fill="#fff4f0"/>
  <path d="M120 270V170q0-80 90-100h70q70 4 96 46l18 34q4 10-8 12l-14 2q6 14-2 24 6 10-4 18 4 22-24 24l-40 2v38" fill="#ffd9c8" stroke="#a0533a" stroke-width="3"/>
  <path d="M190 150q60-36 150-14" stroke="#c2562a" stroke-width="3" fill="none"/>
  <path d="M200 200q60-14 140 6" stroke="#e2557a" stroke-width="10" fill="none" stroke-linecap="round"/>
  <path d="M164 170q-4 40 6 100" stroke="#a0533a" stroke-width="3" fill="none" stroke-dasharray="6 5"/>
  <rect x="352" y="160" width="10" height="12" fill="#fff" stroke="#a0533a"/>
  ${[["কণ্ঠ্য","ক খ গ ঘ ঙ",172,190,"#2f6fd1"],["তালব্য","চ ছ জ ঝ",250,146,"#2f8f83"],["মূর্ধন্য","ট ঠ ড ঢ",312,140,"#7a4fb3"],["দন্ত্য","ত থ দ ধ",350,172,"#e8a317"],["ওষ্ঠ্য","প ফ ব ভ ম",384,192,"#e2553f"]].map(([n,l,x,y,c],i) => `<circle cx="${x}" cy="${y}" r="8" fill="${c}"/><line x1="${x}" y1="${y}" x2="${30 + i*90}" y2="${i%2 ? 64 : 40}" stroke="${c}" stroke-width="1.5" stroke-dasharray="3 3"/><g transform="translate(${30 + i*90} ${i%2 ? 64 : 40})"><rect x="-4" y="-26" width="86" height="40" rx="8" fill="#fff" stroke="${c}" stroke-width="2"/><text x="39" y="-10" text-anchor="middle" font-size="13" font-weight="700" fill="${c}">${n}</text><text x="39" y="7" text-anchor="middle" font-size="12" fill="#333">${l}</text></g>`).join("")}
  ${tag(label, 300, 250, "#ffffff", "#a0332a")}
</svg>`;

  const sandhiScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="দুটি ধাঁধার টুকরো ‘নব’ আর ‘অন্ন’ জোড়া লেগে হয়ে গেছে ‘নবান্ন’; পাশে ধানের শিষ আর পিঠার থালা">
  <rect width="480" height="300" fill="#f4fbec"/>
  <g fill="#e8c24a"><path d="M40 300q10-90 4-160" stroke="#a88a2a" stroke-width="3" fill="none"/>${[150,170,190,210,230].map(y => `<ellipse cx="${44 + (y%40 ? 8 : -8)}" cy="${y}" rx="5" ry="10"/>`).join("")}</g>
  <g transform="translate(70 80)"><path d="M0 0h120v40q-18-2-18 16t18 16v40H0z" fill="#3b9f6a" stroke="#1f6a46" stroke-width="3"/><text x="52" y="66" text-anchor="middle" font-size="28" font-weight="700" fill="#fff">নব</text></g>
  <g transform="translate(196 80)"><path d="M0 0h120v112H0V72q18 2 18-16T0 40z" fill="#e8a317" stroke="#9a6a0a" stroke-width="3"/><text x="66" y="66" text-anchor="middle" font-size="28" font-weight="700" fill="#fff">অন্ন</text></g>
  <circle cx="190" cy="136" r="16" fill="#ffffff" stroke="#c2562a" stroke-width="3"/><text x="190" y="142" text-anchor="middle" font-size="14" font-weight="700" fill="#c2562a">অ+অ</text>
  <path d="M330 136h40" stroke="#333" stroke-width="3"/><path d="M364 128l10 8-10 8" fill="none" stroke="#333" stroke-width="3"/>
  <g transform="translate(380 104)"><rect x="0" y="0" width="90" height="64" rx="12" fill="#c2562a"/><text x="45" y="42" text-anchor="middle" font-size="22" font-weight="700" fill="#fff">নবান্ন</text></g>
  <g transform="translate(300 230)"><ellipse cx="0" cy="12" rx="70" ry="14" fill="#e6d2b0" stroke="#9a7a4a" stroke-width="2"/>${[-40,-14,12,38].map(x => `<ellipse cx="${x}" cy="4" rx="14" ry="8" fill="#f4ead6" stroke="#b89a6a"/>`).join("")}</g>
  ${tag(label, 70, 26, "#ffffff", "#1f6a46")}
</svg>`;

  const karakCourtScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="মাঝখানে মুকুট পরা ‘ক্রিয়া’, চারপাশে ছয়টি রঙিন আসনে ছয় কারক — কর্তা, কর্ম, করণ, সম্প্রদান, অপাদান, অধিকরণ — প্রত্যেকের নিচে তার প্রশ্ন">
  <rect width="480" height="300" fill="#f6f1ff"/>
  <circle cx="240" cy="160" r="104" fill="none" stroke="#c9b8ee" stroke-width="2" stroke-dasharray="6 6"/>
  <g transform="translate(240 160)"><circle r="42" fill="#7a4fb3"/><path d="M-22-30l8-18 14 12 14-12 8 18z" fill="#f2c23a" stroke="#a07a10" stroke-width="2"/><text y="8" text-anchor="middle" font-size="20" font-weight="700" fill="#fff">ক্রিয়া</text></g>
  ${[["কর্তা","কে?","#e2553f"],["কর্ম","কী/কাকে?","#e8a317"],["করণ","কী দ্বারা?","#2f8f83"],["সম্প্রদান","কাকে দান?","#3b6fd1"],["অপাদান","কোথা হতে?","#c2562a"],["অধিকরণ","কোথায়/কখন?","#4f8a3a"]].map(([n,q,c],i) => { const a = -Math.PI/2 + i*Math.PI/3; const x = 240 + 112*Math.cos(a), y = 160 + 104*Math.sin(a); return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><rect x="-46" y="-22" width="92" height="44" rx="12" fill="#fff" stroke="${c}" stroke-width="3"/><text y="-3" text-anchor="middle" font-size="14" font-weight="700" fill="${c}">${n}</text><text y="14" text-anchor="middle" font-size="11" fill="#333">${q}</text></g>`; }).join("")}
  ${tag(label, 14, 14, "#ffffff", "#5a2f8a")}
</svg>`;

  const minarRideScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="লাল সূর্যের সামনে শহিদ মিনারের পাঁচ স্তম্ভ, নিচে রাস্তায় একটি রিকশা; পথের ফলকে লেখা সাতমসজিদ রোড, জগন্নাথ হল, শহিদ মিনার">
  <rect width="480" height="300" fill="#f4f7f1"/>
  <circle cx="300" cy="118" r="70" fill="#d8342c"/>
  <g fill="#ffffff" stroke="#3d4a3a" stroke-width="3"><rect x="228" y="60" width="18" height="128"/><rect x="262" y="48" width="20" height="140"/><rect x="298" y="44" width="22" height="144"/><rect x="336" y="48" width="20" height="140"/><rect x="372" y="60" width="18" height="128"/><path d="M290 44 Q309 20 328 44" fill="none"/></g>
  <rect x="200" y="188" width="220" height="12" fill="#3d4a3a"/>
  <rect y="226" width="480" height="74" fill="#5e6e5a"/><path d="M0 262h480" stroke="#f2e9c9" stroke-width="4" stroke-dasharray="22 16"/>
  <g transform="translate(96 214)"><circle cx="0" cy="40" r="18" fill="none" stroke="#222" stroke-width="5"/><circle cx="66" cy="40" r="18" fill="none" stroke="#222" stroke-width="5"/><path d="M0 40 L30 6 L66 40" fill="none" stroke="#222" stroke-width="4"/><path d="M18 -24 h52 v30 h-52z" fill="#1f7a4a" stroke="#123" stroke-width="2"/><path d="M14 -24 q30 -26 60 0" fill="#e8b723" stroke="#123" stroke-width="2"/><rect x="22" y="6" width="44" height="10" rx="3" fill="#c2562a"/></g>
  ${[["সাতমসজিদ রোড",18,110],["জগন্নাথ হল",18,148],["শহিদ মিনার",18,186]].map(([t,x,y]) => `<g><rect x="${x}" y="${y}" width="130" height="28" rx="6" fill="#1f7a4a"/><text x="${x+65}" y="${y+19}" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">${t}</text></g>`).join("")}
  ${tag(label, 14, 14, "#ffffff", "#1f5a3a")}
</svg>`;

  const paletteScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="কাঠের রঙের প্যালেটে লাল, হলুদ, নীল তিন মৌলিক রং; তাদের মাঝে মিশে তৈরি কমলা, সবুজ, বেগুনি; নিচে ছয় ঋতুর ছয় রঙের ফালি">
  <rect width="480" height="300" fill="#fffaf0"/>
  <path d="M70 150 C70 70 200 46 300 70 C380 90 410 150 370 190 C340 220 300 196 280 214 C256 236 230 250 180 246 C110 240 70 210 70 150z" fill="#e8c99a" stroke="#a9773e" stroke-width="3"/>
  <ellipse cx="300" cy="196" rx="16" ry="12" fill="#fffaf0" stroke="#a9773e" stroke-width="3"/>
  ${[["#e2312c",150,96,"লাল"],["#f2c21b",250,86,"হলুদ"],["#2b62c8",200,176,"নীল"]].map(([c,x,y,t]) => `<g><circle cx="${x}" cy="${y}" r="30" fill="${c}"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">${t}</text></g>`).join("")}
  ${[["#f08a1f",200,90],["#3fa04a",226,132],["#7b46b5",174,138]].map(([c,x,y]) => `<circle cx="${x}" cy="${y}" r="15" fill="${c}" stroke="#fff" stroke-width="2"/>`).join("")}
  <path d="M330 120 l60 -70" stroke="#6b4a2a" stroke-width="7" stroke-linecap="round"/><path d="M388 52 l14 -16 6 6 -14 16z" fill="#3fa04a"/>
  ${["#e0a83a","#3fa04a","#ffffff","#d9a521","#f2d22b","#e6457a"].map((c,i) => `<rect x="${40+i*68}" y="262" width="62" height="24" rx="6" fill="${c}" stroke="#a9773e"/>`).join("")}
  ${["গ্রীষ্ম","বর্ষা","শরৎ","হেমন্ত","শীত","বসন্ত"].map((t,i) => `<text x="${71+i*68}" y="279" text-anchor="middle" font-size="12" font-weight="700" fill="#4a3420">${t}</text>`).join("")}
  ${tag(label, 14, 14, "#ffffff", "#8a4a12")}
</svg>`;

  const groveStageScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="লাল পর্দা সরানো মঞ্চে একটি আমগাছ, নিচে একা বসা এক ছেলে; ডালে একটি পাখি, আকাশে একটি মেঘ; মঞ্চের ওপরে লেখা দৃশ্য ৩">
  <rect width="480" height="300" fill="#2a1d3d"/>
  <rect x="40" y="40" width="400" height="220" fill="#e9f4dc"/>
  <path d="M40 40 h70 q-10 110 -70 220z M440 40 h-70 q10 110 70 220z" fill="#b8262f"/>
  <rect x="30" y="30" width="420" height="16" fill="#8a1a22"/><text x="240" y="43" text-anchor="middle" font-size="12" font-weight="700" fill="#f6d36b">দৃশ্য ৩ · আমবাগান</text>
  <rect x="40" y="236" width="400" height="24" fill="#8a6a3a"/>
  <rect x="232" y="140" width="18" height="96" fill="#6b4a2a"/><circle cx="240" cy="120" r="56" fill="#3f8f3a"/><circle cx="200" cy="138" r="30" fill="#4fa046"/><circle cx="282" cy="136" r="32" fill="#4fa046"/>
  ${[[218,128],[262,112],[244,150],[290,146]].map(([x,y]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="8" fill="#e8c12a"/>`).join("")}
  <g transform="translate(180 210)"><circle cx="0" cy="-16" r="10" fill="#c98a5a"/><path d="M-12 -4 h24 v18 h-24z" fill="#3b6fd1"/><path d="M-12 14 l-16 10 M12 14 l16 10" stroke="#c98a5a" stroke-width="4" stroke-linecap="round"/></g>
  <g transform="translate(292 96)"><ellipse rx="12" ry="8" fill="#f08a1f"/><circle cx="10" cy="-6" r="5" fill="#f08a1f"/><path d="M15 -6 l6 2 -6 2z" fill="#333"/></g>
  <g fill="#ffffff" stroke="#b9c9d9"><circle cx="340" cy="78" r="16"/><circle cx="360" cy="70" r="20"/><circle cx="382" cy="80" r="15"/></g>
  <text x="120" y="190" font-size="20" fill="#5a3e8a">?</text>
  ${tag(label, 14, 254, "#ffffff", "#8a1a22")}
</svg>`;

  const hillFlagsScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="সবুজ পাহাড় ও সমতলে মাচাং ঘর; ওপরে একটি দড়িতে ছয়টি রঙিন পতাকা — চাকমা, গারো, মারমা, মণিপুরি, ত্রিপুরা, সাঁওতাল; মাঝে বড় করে বৈসাবি">
  <rect width="480" height="300" fill="#eef8f4"/>
  <path d="M0 200 Q80 110 160 190 Q230 100 320 186 Q400 120 480 180 V300 H0z" fill="#5aa068"/>
  <path d="M0 240 Q120 210 240 236 Q360 262 480 230 V300 H0z" fill="#8cc06a"/>
  <g transform="translate(96 166)"><path d="M-22 0 L0 -20 L22 0z" fill="#a0682a"/><rect x="-18" y="0" width="36" height="20" fill="#d9a35a"/><path d="M-14 20 v16 M14 20 v16" stroke="#6b4a2a" stroke-width="3"/></g>
  <g transform="translate(372 172)"><path d="M-22 0 L0 -20 L22 0z" fill="#a0682a"/><rect x="-18" y="0" width="36" height="20" fill="#d9a35a"/><path d="M-14 20 v16 M14 20 v16" stroke="#6b4a2a" stroke-width="3"/></g>
  <path d="M30 60 Q240 110 450 60" fill="none" stroke="#555" stroke-width="2"/>
  ${[["চাকমা","#e2553f"],["গারো","#e8a317"],["মারমা","#2f8f83"],["মণিপুরি","#3b6fd1"],["ত্রিপুরা","#b3418a"],["সাঁওতাল","#6a8a2a"]].map(([t,c],i) => { const x = 50 + i*76; const u = (x-30)/420; const y = 60 + 100*u*(1-u); return `<g transform="translate(${x} ${y.toFixed(1)})"><path d="M-28 0 h56 l-8 34 h-40z" fill="${c}"/><text y="22" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">${t}</text></g>`; }).join("")}
  <rect x="180" y="206" width="120" height="34" rx="17" fill="#ffffff" stroke="#2f8f83" stroke-width="3"/><text x="240" y="229" text-anchor="middle" font-size="17" font-weight="700" fill="#2f6f63">বৈ·সা·বি</text>
  ${tag(label, 14, 260, "#ffffff", "#1f5f53")}
</svg>`;

  const ebbBoatScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="নদীর ঘাট থেকে একটি নৌকো ভাঁটার টানে দূরে চলেছে; দূর সাগরপাড়ে সারি সারি নারিকেল গাছ আর বরফঢাকা পাহাড়চূড়া; ঘাটে বসে এক শিশু তাকিয়ে আছে">
  <rect width="480" height="300" fill="#e8f3fb"/>
  <path d="M250 150 L300 70 L350 150z" fill="#8aa0b8"/><path d="M283 98 L300 70 L317 98 l-9 -6 -8 8 -8 -8z" fill="#ffffff"/>
  <path d="M330 150 L370 92 L410 150z" fill="#7a92ab"/><path d="M357 112 L370 92 L383 112 l-7 -5 -6 6 -6 -6z" fill="#ffffff"/>
  ${[400,428,456].map(x => `<g><path d="M${x} 150 q4 -30 -2 -52" stroke="#7a5a32" stroke-width="4" fill="none"/><path d="M${x-2} 98 q-16 -4 -24 8 M${x-2} 98 q14 -10 26 0 M${x-2} 98 q-6 -16 6 -22" stroke="#3f8f3a" stroke-width="5" fill="none" stroke-linecap="round"/></g>`).join("")}
  <rect y="150" width="480" height="150" fill="#5b9bd5"/>
  ${[176,204,232].map(y => `<path d="M60 ${y} q20 -6 40 0 t40 0 t40 0" stroke="#bcdaf4" stroke-width="2" fill="none"/>`).join("")}
  <path d="M120 250 L330 186" stroke="#ffffff" stroke-width="3" stroke-dasharray="8 8"/><path d="M330 186 l-16 0 8 12z" fill="#ffffff"/>
  <text x="200" y="244" font-size="14" font-weight="700" fill="#ffffff">ভাঁটার টান</text>
  <g transform="translate(300 182)"><path d="M-30 0 h60 l-10 12 h-40z" fill="#8a4a22"/><path d="M0 0 v-34 l20 30z" fill="#f2c23a"/></g>
  <rect x="0" y="236" width="90" height="64" fill="#b08a5a"/><g transform="translate(52 226)"><circle cy="-14" r="9" fill="#c98a5a"/><path d="M-10 -4 h20 v16 h-20z" fill="#e2553f"/></g>
  ${tag(label, 14, 14, "#ffffff", "#1f4f7a")}
</svg>`;

  const wordFactoryScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="শব্দের কারখানা: বাঁ দিকের বাক্স থেকে উপসর্গ প্র, মাঝে মূল শব্দ, ডান দিক থেকে প্রত্যয়; কনভেয়ার বেল্টে প্র+ভাত=প্রভাত এবং বাঘ+আ=বাঘা ও √চল্+অন্ত=চলন্ত তৈরি হচ্ছে">
  <rect width="480" height="300" fill="#f3f1ec"/>
  <path d="M40 120 v-50 l40 -20 v20 l40 -20 v20 l40 -20 v70z" fill="#8a7a6a"/><rect x="60" y="24" width="14" height="30" fill="#6a5a4a"/><circle cx="67" cy="16" r="9" fill="#d9d4cc"/>
  <rect x="20" y="210" width="440" height="22" rx="11" fill="#4a4a52"/>
  ${[40,100,160,220,280,340,400,440].map(x => `<circle cx="${x}" cy="221" r="7" fill="#9a9aa2"/>`).join("")}
  ${[["প্র","#e2553f",48],["ভাত","#3b6fd1",132],["প্রভাত","#2f8f83",344]].map(([t,c,x]) => `<g><rect x="${x}" y="164" width="${t.length*16+30}" height="40" rx="8" fill="${c}"/><text x="${x+(t.length*16+30)/2}" y="190" text-anchor="middle" font-size="17" font-weight="700" fill="#fff">${t}</text></g>`).join("")}
  <text x="112" y="190" font-size="20" font-weight="700" fill="#333">+</text><text x="296" y="192" font-size="22" font-weight="700" fill="#333">→</text>
  <g font-size="14" font-weight="700"><rect x="210" y="70" width="232" height="34" rx="8" fill="#fff" stroke="#e8a317" stroke-width="2"/><text x="326" y="92" text-anchor="middle" fill="#8a5a10">বাঘ + আ = বাঘা (তদ্ধিত)</text><rect x="210" y="112" width="232" height="34" rx="8" fill="#fff" stroke="#7a4fb3" stroke-width="2"/><text x="326" y="134" text-anchor="middle" fill="#5a2f8a">√চল্ + অন্ত = চলন্ত (কৃৎ)</text></g>
  <text x="60" y="262" font-size="13" fill="#555">উপসর্গ বসে আগে</text><text x="300" y="262" font-size="13" fill="#555">প্রত্যয় বসে পরে</text>
  ${tag(label, 14, 254, "#ffffff", "#4a3a2a")}
</svg>`;

  const threeBuildingsScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="তিনটি দালান: এক তলার একক ঘর সরল বাক্য, একটি বড় ঘরের সঙ্গে লাগোয়া ছোট ঘর জটিল বাক্য, আর সেতু দিয়ে জোড়া দুটি সমান মিনার যৌগিক বাক্য">
  <rect width="480" height="300" fill="#f2f6fb"/>
  <rect y="236" width="480" height="64" fill="#c9d6c0"/>
  <g transform="translate(40 0)"><rect x="0" y="150" width="90" height="86" fill="#e2553f"/><path d="M-8 150 L45 112 L98 150z" fill="#9a2f22"/><rect x="34" y="196" width="22" height="40" fill="#fff"/><text x="45" y="258" text-anchor="middle" font-size="15" font-weight="700" fill="#7a1f16">সরল</text><text x="45" y="276" text-anchor="middle" font-size="11" fill="#333">১ কর্তা · ১ সমাপিকা</text></g>
  <g transform="translate(176 0)"><rect x="0" y="110" width="80" height="126" fill="#3b6fd1"/><rect x="80" y="170" width="44" height="66" fill="#8fb0ea"/><path d="M80 186 h44" stroke="#fff" stroke-width="2"/><text x="40" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">প্রধান</text><text x="102" y="210" text-anchor="middle" font-size="10" font-weight="700" fill="#1f3f8a">আশ্রিত</text><text x="62" y="258" text-anchor="middle" font-size="15" font-weight="700" fill="#1f3f8a">জটিল</text><text x="62" y="276" text-anchor="middle" font-size="11" fill="#333">যে…সে · যদি…তবে</text></g>
  <g transform="translate(330 0)"><rect x="0" y="100" width="44" height="136" fill="#2f8f83"/><rect x="86" y="100" width="44" height="136" fill="#2f8f83"/><rect x="44" y="140" width="42" height="12" fill="#e8a317"/><text x="65" y="134" text-anchor="middle" font-size="11" font-weight="700" fill="#8a5a10">এবং</text><text x="65" y="258" text-anchor="middle" font-size="15" font-weight="700" fill="#1f5f53">যৌগিক</text><text x="65" y="276" text-anchor="middle" font-size="11" fill="#333">দুই স্বাধীন বাক্য</text></g>
  ${tag(label, 14, 14, "#ffffff", "#1f3f8a")}
</svg>`;

  const pauseRulerScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="থামার মাপকাঠি: একটি রুলারের ওপর কমা ছোট বিরতি, সেমিকোলন তার দ্বিগুণ, দাঁড়ি এক সেকেন্ড; নিচে হাইফেন, ঊর্ধ্বকমা ও ধাতুচিহ্ন — বিরতি শূন্য">
  <rect width="480" height="300" fill="#fbf7ef"/>
  <rect x="40" y="70" width="400" height="44" rx="6" fill="#f2c23a" stroke="#a07a10" stroke-width="2"/>
  ${Array.from({length: 21}, (_, i) => `<path d="M${40+i*20} 70 v${i%5===0?18:10}" stroke="#7a5a10" stroke-width="2"/>`).join("")}
  ${[[",","কমা","‘এক’ বলার সময়",100,"#e2553f"],[";","সেমিকোলন","দ্বিগুণ",200,"#3b6fd1"],["।","দাঁড়ি","১ সেকেন্ড",400,"#2f8f83"]].map(([s,n,d,w,c],i) => `<g><rect x="40" y="${132+i*34}" width="${w}" height="24" rx="12" fill="${c}"/><text x="56" y="${149+i*34}" font-size="16" font-weight="700" fill="#fff">${s}</text><text x="${Math.max(80, w-150)+40}" y="${149+i*34}" font-size="12" font-weight="700" fill="#fff">${n} · ${d}</text></g>`).join("")}
  <g font-size="14" font-weight="700">${[["-","হাইফেন"],["’","ঊর্ধ্বকমা"],["√","ধাতুচিহ্ন"]].map(([s,n],i) => `<g transform="translate(${60+i*130} 244)"><circle r="18" fill="#fff" stroke="#999" stroke-width="2"/><text y="6" text-anchor="middle" fill="#555">${s}</text><text x="26" y="5" fill="#555">${n} · ০</text></g>`).join("")}</g>
  ${tag(label, 14, 14, "#ffffff", "#7a4a10")}
</svg>`;

  const crossroadScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="রাস্তার মোড়ে একটি পথনির্দেশক খুঁটি: এক তীরে লেখা মূর্ধন্য ণ, ষ — তৎসম শব্দ, অন্য তীরে দন্ত্য ন, স — বিদেশি, ক্রিয়াপদ, সমাস; পাশে উদাহরণ কিরণ, কৃষ্ণ, স্টেশন, দুর্নাম">
  <rect width="480" height="300" fill="#f1f5ee"/>
  <path d="M240 300 L240 210 L60 120 M240 210 L420 120" stroke="#b9b09a" stroke-width="40" fill="none" stroke-linecap="round"/>
  <path d="M240 300 L240 210 L60 120 M240 210 L420 120" stroke="#fff" stroke-width="3" stroke-dasharray="12 10" fill="none"/>
  <rect x="234" y="40" width="12" height="190" fill="#6b4a2a"/>
  <path d="M234 58 h-150 l-22 22 22 22 h150z" fill="#c2562a"/><text x="150" y="88" text-anchor="middle" font-size="20" font-weight="700" fill="#fff">ণ · ষ</text>
  <path d="M246 112 h150 l22 22 -22 22 h-150z" fill="#3b6fd1"/><text x="330" y="142" text-anchor="middle" font-size="20" font-weight="700" fill="#fff">ন · স</text>
  <text x="150" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="#7a2f12">তৎসম: কিরণ, কৃষ্ণ, বর্ষা</text>
  <text x="330" y="176" text-anchor="middle" font-size="12" font-weight="700" fill="#1f3f8a">বিদেশি · ক্রিয়া · সমাস</text>
  <text x="330" y="194" text-anchor="middle" font-size="12" fill="#1f3f8a">স্টেশন, করেন, দুর্নাম</text>
  ${tag(label, 14, 14, "#ffffff", "#7a2f12")}
</svg>`;

  const manyFacesScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="মাঝখানে বড় করে ‘মাথা’ শব্দ, চারদিকে চারটি মুখোশের মতো বৃত্তে তার চার অর্থ — মেধা, আগা, শ্রেষ্ঠ, মস্তক; নিচে দিন-দীন ও কুল-কূল জোড়া">
  <rect width="480" height="300" fill="#fdf3f6"/>
  <circle cx="240" cy="140" r="46" fill="#b3418a"/><text x="240" y="148" text-anchor="middle" font-size="24" font-weight="700" fill="#fff">মাথা</text>
  ${[["মেধা",130,70,"#e2553f"],["আগা",350,70,"#2f8f83"],["শ্রেষ্ঠ",130,204,"#e8a317"],["মস্তক",350,204,"#3b6fd1"]].map(([t,x,y,c]) => `<g><path d="M240 140 L${x} ${y}" stroke="${c}" stroke-width="3" stroke-dasharray="5 5"/><circle cx="${x}" cy="${y}" r="34" fill="#fff" stroke="${c}" stroke-width="4"/><circle cx="${x-10}" cy="${y-8}" r="3" fill="${c}"/><circle cx="${x+10}" cy="${y-8}" r="3" fill="${c}"/><text x="${x}" y="${y+16}" text-anchor="middle" font-size="14" font-weight="700" fill="${c}">${t}</text></g>`).join("")}
  <g font-size="14" font-weight="700"><rect x="80" y="252" width="140" height="32" rx="16" fill="#fff" stroke="#b3418a"/><text x="150" y="273" text-anchor="middle" fill="#7a2a5a">দিন ≠ দীন</text><rect x="260" y="252" width="140" height="32" rx="16" fill="#fff" stroke="#b3418a"/><text x="330" y="273" text-anchor="middle" fill="#7a2a5a">কুল ≠ কূল</text></g>
  ${tag(label, 14, 14, "#ffffff", "#7a2a5a")}
</svg>`;

  const serviceHomesScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="নীলপাড় সাদা শাড়ির মতো একটি লম্বা ফিতা চারটি ছোট সেবাঘরকে জুড়েছে — নির্মল হৃদয়, শিশুভবন, নবজীবন আবাস ও প্রেমনিবাস; মাঝখানে একটি জ্বলন্ত প্রদীপ">
  <rect width="480" height="300" fill="#f3f7fd"/>
  <path d="M0 196 C120 160 200 236 300 200 S440 170 480 190 L480 214 C440 196 380 228 300 224 S120 186 0 220z" fill="#fff" stroke="#2f6fd6" stroke-width="5"/>
  <path d="M0 210 C120 176 200 250 300 214 S440 184 480 204" fill="none" stroke="#2f6fd6" stroke-width="2"/>
  ${[["নির্মল হৃদয়","মৃত্যুপথযাত্রী",58,"#e2553f"],["শিশুভবন","অনাথ শিশু",168,"#e8a317"],["নবজীবন আবাস","প্রতিবন্ধী শিশু",290,"#2f8f83"],["প্রেমনিবাস","কুষ্ঠরোগী",404,"#7b52c7"]].map(([n,w,x,c]) => `<g><rect x="${x-40}" y="104" width="80" height="62" rx="6" fill="${c}"/><path d="M${x-48} 106 L${x} 72 L${x+48} 106z" fill="${c}" opacity=".75"/><rect x="${x-10}" y="134" width="20" height="32" rx="3" fill="#fff"/><text x="${x}" y="246" text-anchor="middle" font-size="13" font-weight="700" fill="${c}">${n}</text><text x="${x}" y="264" text-anchor="middle" font-size="11" fill="#445">${w}</text></g>`).join("")}
  <g transform="translate(240 40)"><ellipse cx="0" cy="18" rx="22" ry="7" fill="#c78a2a"/><path d="M0 -10 C10 2 8 12 0 14 C-8 12 -10 2 0 -10z" fill="#ffb347"/><circle cx="0" cy="4" r="22" fill="#ffd36b" opacity=".25"/></g>
  ${tag(label, 14, 14, "#ffffff", "#1f4f9a")}
</svg>`;

  const craftStallScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="লোকশিল্পের দোকান: জামদানির নকশা কাটা কাপড়, ফোঁড় তোলা নকশিকাঁথা, পোড়ামাটির কলস, কাঁসার থালা আর গোটানো শীতলপাটি">
  <rect width="480" height="300" fill="#fff6ea"/>
  <path d="M20 60 h440 l-20 28 h-400z" fill="#c2562a"/>${Array.from({length: 11}, (_, i) => `<path d="M${40+i*40} 88 q20 16 40 0" fill="${i%2?"#e8a317":"#c2562a"}"/>`).join("")}
  <rect x="40" y="250" width="400" height="14" fill="#8a5a2a"/>
  <g transform="translate(52 112)"><rect width="92" height="132" rx="4" fill="#f4f0e6" stroke="#9aa3b8"/>${Array.from({length: 12}, (_, i) => `<path d="M${14+(i%3)*30} ${16+Math.floor(i/3)*30} l8 -8 8 8 -8 8z" fill="#3b6fd1" opacity=".8"/>`).join("")}<text x="46" y="150" text-anchor="middle" font-size="12" font-weight="700" fill="#1f3f8a">জামদানি</text></g>
  <g transform="translate(158 120)"><rect width="100" height="100" rx="4" fill="#fde3e3" stroke="#d24a6a"/><circle cx="50" cy="50" r="26" fill="none" stroke="#d24a6a" stroke-width="3" stroke-dasharray="4 4"/><path d="M50 24 v52 M24 50 h52" stroke="#2f8f83" stroke-width="3" stroke-dasharray="3 4"/><path d="M8 8 h84 v84 h-84z" fill="none" stroke="#e8a317" stroke-width="2" stroke-dasharray="2 4"/><text x="50" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="#9a2a4a">নকশিকাঁথা</text></g>
  <g transform="translate(300 150)"><path d="M10 0 h28 l4 10 c18 8 22 40 6 62 h-48 c-16 -22 -12 -54 6 -62z" fill="#c2562a"/><path d="M-2 40 h52" stroke="#fff3" stroke-width="3"/><text x="24" y="98" text-anchor="middle" font-size="12" font-weight="700" fill="#7a2f12">পোড়ামাটি</text></g>
  <g transform="translate(372 152)"><ellipse cx="34" cy="40" rx="34" ry="12" fill="#e0b040" stroke="#a07a10" stroke-width="2"/><ellipse cx="34" cy="38" rx="22" ry="6" fill="none" stroke="#a07a10"/><text x="34" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#7a5a10">কাঁসা</text></g>
  <g transform="translate(372 108)"><rect width="70" height="22" rx="11" fill="#d8b46a"/>${Array.from({length: 6}, (_, i) => `<path d="M${8+i*10} 2 v18" stroke="#9a7a3a"/>`).join("")}<text x="35" y="-6" text-anchor="middle" font-size="11" font-weight="700" fill="#6a4a1a">শীতলপাটি</text></g>
  ${tag(label, 14, 14, "#ffffff", "#7a2f12")}
</svg>`;

  const twoEraScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="মাঝে একটি স্বপ্নের মেঘে কলাপাতায় গরম ভাত আর ঘি; বাঁয়ে সেকাল — নদীতে নৌকা, খড়ের ঘর; ডানে একাল — দালান; নিচে লেখা: কতকাল ধরে একই স্বপ্ন">
  <rect width="240" height="300" fill="#fbecd0"/><rect x="240" width="240" height="300" fill="#e4ecf6"/>
  <text x="120" y="66" text-anchor="middle" font-size="15" font-weight="700" fill="#8a4a10">সেকাল</text><text x="360" y="66" text-anchor="middle" font-size="15" font-weight="700" fill="#2a4a7a">একাল</text>
  <rect y="226" width="240" height="74" fill="#7fb3d6"/><path d="M30 238 h80 l-12 14 h-56z" fill="#6b4a2a"/><path d="M68 238 v-34 l22 30z" fill="#fff"/>
  <g transform="translate(140 160)"><rect width="70" height="66" fill="#d9a35a"/><path d="M-10 4 L35 -30 L80 4z" fill="#c9a04a"/><rect x="26" y="34" width="18" height="32" fill="#6b4a2a"/></g>
  ${[[270,120,40,106],[320,90,44,136],[372,140,40,86],[420,110,40,116]].map(([x,y,w,h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#8aa0c0"/>${Array.from({length: Math.floor(h/24)}, (_, j) => `<rect x="${x+8}" y="${y+8+j*24}" width="10" height="10" fill="#fff"/><rect x="${x+w-18}" y="${y+8+j*24}" width="10" height="10" fill="#fff"/>`).join("")}`).join("")}
  <rect x="240" y="226" width="240" height="74" fill="#9aa5b2"/>
  <g transform="translate(240 150)"><ellipse cx="0" cy="0" rx="88" ry="52" fill="#fff" stroke="#c9a04a" stroke-width="3"/><circle cx="-70" cy="58" r="7" fill="#fff" stroke="#c9a04a" stroke-width="2"/><circle cx="-84" cy="74" r="4" fill="#fff" stroke="#c9a04a" stroke-width="2"/><path d="M-56 12 C-30 -28 30 -28 56 12z" fill="#4a9a4a"/><ellipse cx="0" cy="4" rx="34" ry="14" fill="#fffdf6"/><circle cx="20" cy="-2" r="6" fill="#f2c23a"/><text x="0" y="38" text-anchor="middle" font-size="12" font-weight="700" fill="#6a4a1a">গরম ভাত · গাওয়া ঘি</text></g>
  <text x="240" y="286" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">কতকাল ধরে একই স্বপ্ন</text>
  ${tag(label, 14, 14, "#ffffff", "#8a4a10")}
</svg>`;

  const posterWallScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="ইটের দেয়ালে চারটি চিত্র: ১৯৬৯ সালের কার্টুনের মতো একটি গরু যার দুধ অন্যদিকে যাচ্ছে, ১৯৭১ সালের পোস্টার ‘সদা জাগ্রত’, ১৯৯০ সালের ব্যঙ্গচিত্রের ফ্রেম, আর ২০২৪ সালের রঙিন গ্রাফিতি; নিচে রঙের স্প্রে ক্যান ও তুলি">
  <rect width="480" height="300" fill="#c8735a"/>
  ${Array.from({length: 12}, (_, r) => Array.from({length: 9}, (_, c) => `<rect x="${(r%2?-26:0)+c*56}" y="${r*26}" width="52" height="22" fill="#d6866b" opacity=".55"/>`).join("")).join("")}
  <g transform="translate(26 62)"><rect width="100" height="120" fill="#fffdf2" stroke="#333" stroke-width="2"/><ellipse cx="48" cy="58" rx="28" ry="16" fill="#fff" stroke="#333" stroke-width="2"/><circle cx="20" cy="50" r="9" fill="#fff" stroke="#333" stroke-width="2"/><path d="M30 74 v14 M64 74 v14" stroke="#333" stroke-width="2"/><path d="M14 92 q-6 8 4 8 M54 74 q18 30 40 14" stroke="#3b6fd1" stroke-width="3" fill="none"/><text x="50" y="112" text-anchor="middle" font-size="13" font-weight="700" fill="#333">১৯৬৯</text></g>
  <g transform="translate(140 50)"><rect width="96" height="132" fill="#1f6f3a"/><circle cx="48" cy="48" r="26" fill="#e2553f"/><text x="48" y="96" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">সদা জাগ্রত</text><text x="48" y="122" text-anchor="middle" font-size="13" font-weight="700" fill="#f2c23a">১৯৭১</text></g>
  <g transform="translate(250 66)"><rect width="96" height="116" fill="#fff" stroke="#111" stroke-width="3"/><path d="M14 20 q34 -14 68 0 v54 q-34 16 -68 0z" fill="none" stroke="#111" stroke-width="2"/><circle cx="36" cy="40" r="4" fill="#111"/><circle cx="60" cy="40" r="4" fill="#111"/><path d="M34 60 q14 -8 28 0" stroke="#111" stroke-width="2" fill="none"/><text x="48" y="104" text-anchor="middle" font-size="13" font-weight="700" fill="#111">১৯৯০</text></g>
  <g transform="translate(360 54)"><path d="M0 20 q30 -30 60 0 t50 0 v110 h-110z" fill="#ffd34d"/><path d="M10 60 q40 -40 90 10" stroke="#e2553f" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M14 98 q40 20 84 -6" stroke="#3b6fd1" stroke-width="8" fill="none" stroke-linecap="round"/><text x="55" y="124" text-anchor="middle" font-size="12" font-weight="700" fill="#5a3a00">২০২৪ গ্রাফিতি</text></g>
  <g transform="translate(150 214)"><rect width="26" height="54" rx="6" fill="#2f8f83"/><rect x="6" y="-8" width="14" height="10" fill="#666"/><path d="M28 -6 l26 -12 M28 -2 l30 0 M28 2 l26 12" stroke="#2f8f83" stroke-width="2" stroke-dasharray="2 4"/></g>
  <g transform="translate(300 216)"><rect x="0" y="20" width="70" height="8" rx="4" fill="#8a5a2a"/><path d="M70 18 h18 l8 6 -8 6 h-18z" fill="#7b52c7"/></g>
  ${tag(label, 14, 14, "#ffffff", "#7a2f12")}
</svg>`;

  const motherlandScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="ভোরের সূর্য উঠছে সবুজ ধানখেত আর নদীর ওপর; বাঁ পাশে সুগন্ধি ফুলের গাছ, আকাশের অন্য কোণে হাসিমুখ চাঁদের ফালি; মাঝখানে খোলা চোখের প্রতীক, যার ওপর আলো পড়ছে">
  <defs><linearGradient id="mlSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffcf8a"/><stop offset=".6" stop-color="#ffeed2"/><stop offset="1" stop-color="#eaf6e0"/></linearGradient></defs>
  <rect width="480" height="300" fill="url(#mlSky)"/>
  <circle cx="240" cy="196" r="54" fill="#ff8a3d"/><circle cx="240" cy="196" r="80" fill="#ff8a3d" opacity=".18"/>
  ${Array.from({length: 9}, (_, i) => `<path d="M240 196 L${240+Math.cos(Math.PI+i*Math.PI/8)*130} ${196+Math.sin(Math.PI+i*Math.PI/8)*130}" stroke="#ffb347" stroke-width="3" opacity=".5"/>`).join("")}
  <path d="M396 64 a24 24 0 1 0 14 40 a20 20 0 1 1 -14 -40z" fill="#fff7c2"/><path d="M380 92 q8 6 16 0" stroke="#c9a04a" stroke-width="2" fill="none"/>
  <rect y="200" width="480" height="100" fill="#5fae4a"/>${Array.from({length: 16}, (_, i) => `<path d="M${i*32} 300 q14 -46 20 -96" stroke="#3f8a34" stroke-width="3" fill="none"/>`).join("")}
  <path d="M0 262 C120 244 220 284 480 252 L480 276 C240 300 120 270 0 286z" fill="#7fc3e6"/>
  <g transform="translate(70 120)"><path d="M0 80 v-70" stroke="#5a7a2a" stroke-width="4"/>${[[0,0],[-16,18],[16,20],[-8,40],[12,44]].map(([x,y]) => `<g transform="translate(${x} ${y})">${[0,72,144,216,288].map(a => `<ellipse cx="0" cy="-6" rx="4" ry="7" fill="#fff" transform="rotate(${a})"/>`).join("")}<circle r="3" fill="#ff8a3d"/></g>`).join("")}</g>
  <g transform="translate(240 120)"><path d="M-46 0 Q0 -36 46 0 Q0 36 -46 0z" fill="#fff" stroke="#2a5a3a" stroke-width="3"/><circle r="15" fill="#2a5a3a"/><circle r="6" fill="#111"/><circle cx="-5" cy="-5" r="3" fill="#fff"/></g>
  <text x="240" y="176" text-anchor="middle" font-size="13" font-weight="700" fill="#7a3a00">প্রথম আলো · শেষ আলো</text>
  ${tag(label, 14, 14, "#ffffff", "#2a5a3a")}
</svg>`;

  const minarTimelineScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="ভোরের লাল সূর্যের সামনে শহিদ মিনারের মতো স্তম্ভের সারি; নিচে সময়রেখায় ১৯৫২, ১৯৫৪, ১৯৬৬, ১৯৬৯, ১৯৭০ ও ১৯৭১ — প্রতিটি সালে একটি করে আলোর বিন্দু">
  <rect width="480" height="300" fill="#f4f7f2"/>
  <circle cx="240" cy="118" r="58" fill="#d8312a"/>
  <rect x="150" y="196" width="180" height="10" fill="#9aa39a"/>
  ${[[170,120,22],[200,96,22],[240,70,26],[280,96,22],[310,120,22]].map(([x,y,w]) => `<g><rect x="${x-w/2}" y="${y}" width="${w}" height="${196-y}" fill="none" stroke="#2f3a33" stroke-width="5"/>${y<100?`<path d="M${x-w/2} ${y} q${w/2} -14 ${w} 0" fill="none" stroke="#2f3a33" stroke-width="5"/>`:""}</g>`).join("")}
  <path d="M30 248 H450" stroke="#1f6f3a" stroke-width="4"/>
  ${[["১৯৫২","ভাষা"],["১৯৫৪","যুক্তফ্রন্ট"],["১৯৬৬","ছয় দফা"],["১৯৬৯","গণঅভ্যুত্থান"],["১৯৭০","নির্বাচন"],["১৯৭১","বিজয়"]].map(([y,t],i) => `<g transform="translate(${55+i*74} 248)"><circle r="9" fill="${i===5?"#d8312a":"#1f6f3a"}" stroke="#fff" stroke-width="3"/><text y="-16" text-anchor="middle" font-size="12" font-weight="700" fill="#1f3a2a">${y}</text><text y="28" text-anchor="middle" font-size="11" fill="#3a4a3f">${t}</text></g>`).join("")}
  ${tag(label, 14, 14, "#ffffff", "#1f6f3a")}
</svg>`;

  const festivalWheelScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="মাঝে ‘বাংলাদেশের সংস্কৃতি’ লেখা বৃত্ত; চারপাশে ছয়টি উৎসবের প্রতীক — ঈদের চাঁদ-তারা, পূজার প্রদীপ, বুদ্ধপূর্ণিমার ফানুস, বড়দিনের তারা-গাছ, বৈসাবির জলের ফোঁটা আর নৌকাবাইচের নৌকা">
  <rect width="480" height="300" fill="#fff8ec"/>
  <circle cx="240" cy="158" r="56" fill="#e05a2b"/><text x="240" y="152" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">বৈচিত্র্যে</text><text x="240" y="172" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">ঐক্য</text>
  ${[["ঈদ",240,62,"#2f8f5a"],["পূজা",360,100,"#e0a21b"],["বুদ্ধপূর্ণিমা",370,216,"#c0732a"],["বড়দিন",240,262,"#c23a3a"],["বৈসাবি",110,216,"#2a8ac0"],["নৌকাবাইচ",120,100,"#6a4ab0"]].map(([t,x,y,c],i) => `<g><path d="M240 158 L${x} ${y}" stroke="${c}" stroke-width="2" stroke-dasharray="4 5"/><circle cx="${x}" cy="${y}" r="30" fill="#fff" stroke="${c}" stroke-width="4"/>${[
    `<path d="M${x-8} ${y-12} a12 12 0 1 0 10 20 a9 9 0 1 1 -10 -20z" fill="${c}"/><circle cx="${x+9}" cy="${y-8}" r="3" fill="${c}"/>`,
    `<ellipse cx="${x}" cy="${y+8}" rx="12" ry="4" fill="${c}"/><path d="M${x} ${y-12} c6 8 5 14 0 17 c-5 -3 -6 -9 0 -17z" fill="#ff7a2b"/>`,
    `<path d="M${x-9} ${y-12} h18 l4 22 h-26z" fill="${c}" opacity=".85"/><path d="M${x} ${y+10} v8" stroke="${c}" stroke-width="2"/>`,
    `<path d="M${x} ${y-14} l12 22 h-24z" fill="#2f8f5a"/><rect x="${x-3}" y="${y+8}" width="6" height="6" fill="#7a4a2a"/><circle cx="${x}" cy="${y-15}" r="3" fill="#e0a21b"/>`,
    `<path d="M${x} ${y-14} c10 14 10 22 0 24 c-10 -2 -10 -10 0 -24z" fill="${c}"/>`,
    `<path d="M${x-18} ${y+2} q18 10 36 0 l-4 6 h-28z" fill="${c}"/>${[0,1,2,3].map(k=>`<path d="M${x-10+k*7} ${y+2} l-4 -10" stroke="${c}" stroke-width="2"/>`).join("")}`][i]}<text x="${x}" y="${y+46}" text-anchor="middle" font-size="12" font-weight="700" fill="${c}">${t}</text></g>`).join("")}
  ${tag(label, 14, 14, "#ffffff", "#9a3a12")}
</svg>`;

  const familyNestScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="একটি ঘরের ভেতরে পরিবারের সদস্যরা — দাদা-দাদি, মা-বাবা, ভাইবোন — মাঝে ছোট্ট শিশু; প্রত্যেকের কাছ থেকে শিশুর দিকে তীর, তীরে লেখা ভাষা, শৃঙ্খলা, সহযোগিতা, আত্মপরিচয়">
  <rect width="480" height="300" fill="#f3f6fb"/>
  <path d="M60 120 L240 34 L420 120z" fill="#c2563a"/><rect x="76" y="118" width="328" height="160" rx="6" fill="#fff6ea" stroke="#c2563a" stroke-width="3"/>
  <g transform="translate(240 200)"><circle r="26" fill="#ffd36b"/><circle cx="-8" cy="-4" r="3" fill="#333"/><circle cx="8" cy="-4" r="3" fill="#333"/><path d="M-8 8 q8 7 16 0" stroke="#333" stroke-width="2" fill="none"/><text y="44" text-anchor="middle" font-size="12" font-weight="700" fill="#7a4a10">শিশু</text></g>
  ${[["মা","ভাষা",140,160,"#d24a6a"],["বাবা","শৃঙ্খলা",340,160,"#3b6fd1"],["ভাইবোন","সহযোগিতা",130,246,"#2f8f83"],["দাদা-দাদি","আত্মপরিচয়",350,246,"#8a5ac0"]].map(([n,w,x,y,c]) => `<g><path d="M${x} ${y} L${x+(240-x)*0.62} ${y+(200-y)*0.62}" stroke="${c}" stroke-width="3" marker-end="url(#fnArr)"/><circle cx="${x}" cy="${y}" r="20" fill="${c}"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">${n.length>4?n.slice(0,4):n}</text><rect x="${(x+240)/2-36}" y="${(y+200)/2-24}" width="72" height="20" rx="10" fill="#fff" stroke="${c}"/><text x="${(x+240)/2}" y="${(y+200)/2-9}" text-anchor="middle" font-size="11" font-weight="700" fill="${c}">${w}</text></g>`).join("")}
  <defs><marker id="fnArr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8z" fill="#555"/></marker></defs>
  ${tag(label, 14, 14, "#ffffff", "#9a3a22")}
</svg>`;

  const tradePortScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="বাঁয়ে ধানক্ষেত ও কৃষক, মাঝে পোশাক কারখানা, ডানে সমুদ্রবন্দরে কনটেইনার জাহাজ; ওপরে দুটি দণ্ড — আমদানি ৬৬,৭২৫ ও রপ্তানি ৪৪,৪৭৫ মিলিয়ন ডলার (২০২৩-২৪)">
  <rect width="480" height="300" fill="#eef5fb"/>
  <rect y="210" width="160" height="90" fill="#8cc26a"/>${Array.from({length: 8}, (_, i) => `<path d="M${10+i*19} 300 q6 -30 10 -64" stroke="#5a9a3a" stroke-width="3" fill="none"/>`).join("")}
  <g transform="translate(176 140)"><rect width="120" height="70" fill="#8aa0c0"/><path d="M0 0 l30 -22 v22 l30 -22 v22 l30 -22 v22 l30 -22 v22z" fill="#6a80a0"/><rect x="96" y="-50" width="12" height="50" fill="#6a80a0"/>${[0,1,2,3].map(k=>`<rect x="${10+k*28}" y="20" width="18" height="14" fill="#fff"/>`).join("")}<text x="60" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">তৈরি পোশাক</text></g>
  <rect x="296" y="230" width="184" height="70" fill="#5a9ad0"/>
  <g transform="translate(330 196)"><path d="M0 34 h130 l-14 22 h-104z" fill="#334a6a"/>${[["#e2553f",0],["#e8a317",30],["#2f8f83",60],["#3b6fd1",90]].map(([c,x])=>`<rect x="${10+x}" y="6" width="26" height="28" fill="${c}"/>`).join("")}</g>
  <g font-size="12" font-weight="700"><text x="300" y="66" fill="#7a2f12">আমদানি</text><rect x="360" y="54" width="100" height="16" fill="#e2553f"/><text x="410" y="66" text-anchor="middle" font-size="10" fill="#fff">৬৬,৭২৫</text><text x="300" y="98" fill="#1f5a3a">রপ্তানি</text><rect x="360" y="86" width="67" height="16" fill="#2f8f5a"/><text x="393" y="98" text-anchor="middle" font-size="10" fill="#fff">৪৪,৪৭৫</text><text x="300" y="124" font-size="10" fill="#445">২০২৩-২৪ · মিলিয়ন ডলার</text></g>
  ${tag(label, 14, 14, "#ffffff", "#1f4a7a")}
</svg>`;

  const citizenPillarsScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="তিনটি স্তম্ভ — বুদ্ধিমত্তা, আত্মসংযম, বিবেক-বিচার — একটি ছাদ ধরে আছে, ছাদে লেখা সুনাগরিক; পাশে একটি ব্যালট বাক্স ও আইনের বই">
  <rect width="480" height="300" fill="#f2f6f4"/>
  <path d="M90 92 L240 40 L390 92z" fill="#1f6f5a"/><rect x="90" y="92" width="300" height="20" fill="#2a8a70"/><text x="240" y="80" text-anchor="middle" font-size="18" font-weight="700" fill="#fff">সুনাগরিক</text>
  ${[["বুদ্ধিমত্তা",130,"#3b6fd1"],["আত্মসংযম",240,"#e8a317"],["বিবেক-বিচার",350,"#d24a6a"]].map(([t,x,c]) => `<g><rect x="${x-24}" y="112" width="48" height="128" fill="${c}"/>${[0,1,2].map(k=>`<path d="M${x-14+k*14} 118 v116" stroke="#fff" stroke-opacity=".35" stroke-width="3"/>`).join("")}<rect x="${x-32}" y="240" width="64" height="12" fill="${c}"/><text x="${x}" y="272" text-anchor="middle" font-size="13" font-weight="700" fill="${c}">${t}</text></g>`).join("")}
  <rect x="70" y="252" width="340" height="6" fill="#9aa"/>
  <g transform="translate(418 196)"><rect width="44" height="40" rx="4" fill="#fff" stroke="#1f6f5a" stroke-width="3"/><rect x="12" y="-6" width="20" height="6" fill="#1f6f5a"/><path d="M14 -16 h16 v14 h-16z" fill="#fff" stroke="#1f6f5a" stroke-width="2"/><text x="22" y="26" text-anchor="middle" font-size="10" font-weight="700" fill="#1f6f5a">ভোট</text></g>
  ${tag(label, 14, 14, "#ffffff", "#1f6f5a")}
</svg>`;

  const climateStormScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="উপকূলে ঘূর্ণিঝড়ের ঘূর্ণি, নিচে উঁচু ঢেউ; পাশে থার্মোমিটার ও একটি আশ্রয়কেন্দ্র; কোণে সূর্য ও শীতের তুষার-চিহ্ন">
  <rect width="480" height="300" fill="#eaf3fa"/>
  <circle cx="420" cy="52" r="26" fill="#f2b233"/>
  <g transform="translate(170 110)">${[70,52,34,18].map((r,i)=>`<path d="M${-r} 0 A${r} ${r} 0 1 1 0 ${r}" fill="none" stroke="${["#5b7fa6","#3f6b96","#2d5a86","#1d4a76"][i]}" stroke-width="9" stroke-linecap="round"/>`).join("")}<circle r="7" fill="#1d4a76"/></g>
  <path d="M0 236 Q40 206 80 236 T160 236 T240 236 T320 236 T400 236 T480 236 V300 H0z" fill="#2f7fb8"/>
  <path d="M0 256 Q40 232 80 256 T160 256 T240 256 T320 256 T400 256 T480 256 V300 H0z" fill="#1f6494"/>
  <g transform="translate(300 150)"><rect width="66" height="56" fill="#f7f1e3" stroke="#a0522d" stroke-width="3"/><path d="M-8 2 L33 -26 L74 2z" fill="#c0522d"/><rect x="24" y="26" width="18" height="30" fill="#a0522d"/><text x="33" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#a0522d">আশ্রয়</text></g>
  <g transform="translate(410 110)"><rect x="-7" y="0" width="14" height="96" rx="7" fill="#fff" stroke="#c23b3b" stroke-width="3"/><rect x="-3" y="30" width="6" height="62" fill="#c23b3b"/><circle cy="102" r="12" fill="#c23b3b"/></g>
  <text x="40" y="286" font-size="14" font-weight="700" fill="#fff">ঢেউ · জলোচ্ছ্বাস</text>
  ${tag(label, 14, 14, "#ffffff", "#1d4a76")}
</svg>`;

  const populationStepsScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="ছোট মানুষ-প্রতীকে ভরা একটি মানচিত্র-খণ্ড, পাশে নামতে থাকা বৃদ্ধির হারের সিঁড়ি: ২.৪৮, ২.১৭, ১.৫৯, ১.২২; গ্রাম থেকে শহরের দিকে তীর">
  <rect width="480" height="300" fill="#fbf4ec"/>
  <path d="M40 70 L170 56 L200 120 L182 236 L70 250 L34 170z" fill="#f3d9b8" stroke="#b5651d" stroke-width="3"/>
  ${Array.from({length:24},(_,i)=>{const x=62+(i%6)*20,y=92+Math.floor(i/6)*36,c=["#b5651d","#2e8b7a","#c0392b","#3a5fa8"][i%4];return `<g fill="${c}"><circle cx="${x}" cy="${y}" r="5"/><rect x="${x-5}" y="${y+6}" width="10" height="14" rx="4"/></g>`}).join("")}
  ${[["২.৪৮",250,110,"১৯৭৪"],["২.১৭",305,140,"১৯৯১"],["১.৫৯",360,170,"২০০১"],["১.২২",415,200,"২০২২"]].map(([v,x,y,yr],i)=>`<g><rect x="${x-24}" y="${y}" width="48" height="${240-y}" fill="${["#c0392b","#d9822b","#e0b12f","#2e8b7a"][i]}"/><text x="${x}" y="${y-8}" text-anchor="middle" font-size="15" font-weight="700" fill="#5a3410">${v}</text><text x="${x}" y="258" text-anchor="middle" font-size="12" fill="#5a3410">${yr}</text></g>`).join("")}
  <text x="332" y="282" text-anchor="middle" font-size="13" font-weight="700" fill="#5a3410">বৃদ্ধির হার (%)</text>
  ${tag(label, 14, 14, "#ffffff", "#b5651d")}
</svg>`;

  const shieldLawScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="একটি বড় ঢাল, তার ভেতরে কলম-বই ও হাত ধরা দুই মেয়ে; বাঁ পাশে কাটা চিহ্ন দেওয়া টাকার বান্ডিল ও উপহারের বাক্স; ডান পাশে আইনের দাঁড়িপাল্লা">
  <rect width="480" height="300" fill="#f6eef7"/>
  <path d="M240 44 L326 74 V150 Q326 222 240 260 Q154 222 154 150 V74z" fill="#7d3c98" stroke="#4a235a" stroke-width="4"/>
  <g transform="translate(212 110)" fill="#fff"><circle cx="8" cy="10" r="9"/><path d="M-4 24 h24 l6 46 h-36z"/><circle cx="48" cy="10" r="9"/><path d="M36 24 h24 l6 46 h-36z"/><path d="M20 40 h16" stroke="#fff" stroke-width="5"/></g>
  <rect x="196" y="196" width="88" height="26" rx="4" fill="#f4d03f"/><text x="240" y="214" text-anchor="middle" font-size="13" font-weight="700" fill="#4a235a">শিক্ষা</text>
  <g transform="translate(40 130)"><rect width="70" height="40" rx="4" fill="#6ab04c"/><text x="35" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">৳৳৳</text><rect x="12" y="52" width="46" height="40" fill="#e17055"/><path d="M12 64 h46 M35 52 v40" stroke="#f4d03f" stroke-width="4"/><path d="M-6 -8 L82 102 M82 -8 L-6 102" stroke="#c0392b" stroke-width="7" stroke-linecap="round"/></g>
  <g transform="translate(395 120)" stroke="#4a235a" stroke-width="4" fill="none"><path d="M0 0 v90 M-30 90 h60 M-44 14 h88"/><path d="M-44 14 l-16 40 h32z M44 14 l-16 40 h32z" fill="#f4d03f"/></g>
  <text x="395" y="240" text-anchor="middle" font-size="13" font-weight="700" fill="#4a235a">আইন</text>
  ${tag(label, 14, 14, "#ffffff", "#7d3c98")}
</svg>`;

  const elderHandsScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="একটি বটগাছের ছায়ায় লাঠি হাতে একজন প্রবীণ ও পাশে একটি শিশু বই হাতে; ডানে বই হাতে এক তরুণী; নিচে দুটি চাকা একসঙ্গে ঘুরছে">
  <rect width="480" height="300" fill="#f1f7ee"/>
  <rect x="96" y="120" width="26" height="120" fill="#7a5230"/><circle cx="109" cy="96" r="70" fill="#5c9e4a"/><circle cx="60" cy="118" r="38" fill="#4f8d3f"/><circle cx="160" cy="116" r="40" fill="#6aae56"/>
  <g transform="translate(170 150)"><circle cx="0" cy="0" r="13" fill="#e8c39e"/><path d="M-10 -6 q10 -14 20 0" fill="#ddd"/><rect x="-14" y="14" width="28" height="48" rx="8" fill="#8e6e53"/><path d="M20 20 v64" stroke="#5a3e28" stroke-width="5" stroke-linecap="round"/></g>
  <g transform="translate(220 176)"><circle cx="0" cy="0" r="10" fill="#e8c39e"/><rect x="-11" y="11" width="22" height="34" rx="7" fill="#e67e22"/><rect x="-14" y="20" width="16" height="12" fill="#fff" stroke="#2c3e50" stroke-width="2"/></g>
  <g transform="translate(340 140)"><circle cx="0" cy="0" r="14" fill="#c99a72"/><path d="M-15 -2 q15 -24 30 0 v16 h-30z" fill="#2c3e50"/><path d="M-16 16 h32 l8 66 h-48z" fill="#c0392b"/><rect x="10" y="32" width="22" height="16" fill="#fff" stroke="#2c3e50" stroke-width="2"/></g>
  ${[[300,262],[380,262]].map(([x,y])=>`<g><circle cx="${x}" cy="${y}" r="20" fill="none" stroke="#2c3e50" stroke-width="5"/><path d="M${x-20} ${y} h40 M${x} ${y-20} v40" stroke="#2c3e50" stroke-width="3"/></g>`).join("")}<path d="M300 262 H380" stroke="#2c3e50" stroke-width="5"/>
  <text x="40" y="282" font-size="14" font-weight="700" fill="#2f6b2a">সম্মান · সমান অধিকার</text>
  ${tag(label, 14, 14, "#ffffff", "#2f6b2a")}
</svg>`;

  const asiaCardsScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="পাঁচটি রঙিন কার্ডে পাঁচ দেশের রাজধানী: নয়াদিল্লি, বেইজিং, টোকিও, সিউল, কুয়ালালামপুর; জাপানের কার্ডে উদীয়মান সূর্য">
  <rect width="480" height="300" fill="#fdf6ee"/>
  <path d="M0 250 Q120 220 240 250 T480 250 V300 H0z" fill="#e9d8c4"/>
  ${[["ভারত","নয়াদিল্লি","#e67e22",40,70],["চীন","বেইজিং","#c0392b",180,56],["জাপান","টোকিও","#ffffff",320,70],["কোরিয়া","সিউল","#2e5aa8",110,160],["মালয়েশিয়া","কুয়ালালামপুর","#1e8449",260,160]].map(([n,c,bg,x,y])=>{const ink=bg==="#ffffff"?"#b03a2e":"#fff";return `<g><rect x="${x}" y="${y}" width="124" height="74" rx="12" fill="${bg}" stroke="#7a4a1e" stroke-width="2.5"/><text x="${x+62}" y="${y+30}" text-anchor="middle" font-size="17" font-weight="700" fill="${ink}">${n}</text><text x="${x+62}" y="${y+54}" text-anchor="middle" font-size="12" fill="${ink}">${c}</text></g>`}).join("")}
  <circle cx="424" cy="80" r="9" fill="#c0392b"/>
  ${tag(label, 14, 14, "#ffffff", "#7a4a1e")}
</svg>`;

  const unPeaceScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="হালকা নীল পটভূমিতে বৃত্তাকার বিশ্বমানচিত্র ঘিরে জলপাই পাতা; পাশে নীল হেলমেট পরা শান্তিরক্ষী ও একটি সাদা পায়রা; নিচে ১৯৪৫ ও ১৯৩ লেখা">
  <rect width="480" height="300" fill="#e3f1fb"/>
  <g transform="translate(180 146)"><circle r="78" fill="#5b9bd5"/>${[20,40,60].map(r=>`<circle r="${r}" fill="none" stroke="#fff" stroke-width="2"/>`).join("")}<path d="M-78 0 H78 M0 -78 V78 M-55 -55 L55 55 M55 -55 L-55 55" stroke="#fff" stroke-width="2"/>${Array.from({length:9},(_,i)=>{const a=(200+i*16)*Math.PI/180;return `<ellipse cx="${(96*Math.cos(a)).toFixed(1)}" cy="${(96*Math.sin(a)).toFixed(1)}" rx="11" ry="5" fill="#3f8f4f" transform="rotate(${200+i*16+90} ${(96*Math.cos(a)).toFixed(1)} ${(96*Math.sin(a)).toFixed(1)})"/>`}).join("")}${Array.from({length:9},(_,i)=>{const a=(340-i*16)*Math.PI/180;return `<ellipse cx="${(96*Math.cos(a)).toFixed(1)}" cy="${(96*Math.sin(a)).toFixed(1)}" rx="11" ry="5" fill="#3f8f4f" transform="rotate(${340-i*16+90} ${(96*Math.cos(a)).toFixed(1)} ${(96*Math.sin(a)).toFixed(1)})"/>`}).join("")}</g>
  <g transform="translate(370 120)"><path d="M-22 0 q22 -30 44 0z" fill="#4a90d9"/><rect x="-22" y="-2" width="44" height="6" fill="#2f6fb0"/><circle cy="18" r="15" fill="#c99a72"/><rect x="-22" y="36" width="44" height="60" rx="8" fill="#4f6d3a"/><text x="0" y="-6" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">UN</text></g>
  <g transform="translate(400 60)" fill="#fff" stroke="#8aa" stroke-width="1.5"><path d="M0 0 q14 -10 28 0 q-6 10 -28 0z"/><path d="M8 -2 q6 -18 20 -20 q-4 14 -20 20z"/></g>
  <text x="300" y="262" font-size="15" font-weight="700" fill="#1f4e79">১৯৪৫ · ১৯৩ সদস্য</text>
  ${tag(label, 14, 14, "#ffffff", "#1f4e79")}
</svg>`;

  const rulerLabScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="একটি মাপনি সিলিন্ডারে ডোবানো পাথর, একটি রুলার, একটি থার্মোমিটার ও একটি দাঁড়িপাল্লা">
  <rect width="480" height="300" fill="#eef6fb"/>
  <rect x="40" y="226" width="400" height="30" rx="4" fill="#f6d67a" stroke="#8a6a12" stroke-width="2"/>
  ${Array.from({length:21},(_,i)=>`<path d="M${50+i*19} 226 v${i%5===0?16:9}" stroke="#8a6a12" stroke-width="2"/>`).join("")}
  ${[0,5,10,15,20].map((v,i)=>`<text x="${50+i*95}" y="252" text-anchor="middle" font-size="11" fill="#8a6a12">${["০","৫","১০","১৫","২০"][i]}</text>`).join("")}
  <g transform="translate(92 76)"><path d="M0 0 h56 v140 h-56z" fill="#ffffff" fill-opacity=".6" stroke="#2f6f9e" stroke-width="3"/><rect x="3" y="60" width="50" height="77" fill="#7cc4e8"/>${[20,40,60,80,100,120].map(y=>`<path d="M0 ${y} h12" stroke="#2f6f9e" stroke-width="2"/>`).join("")}<ellipse cx="28" cy="118" rx="16" ry="11" fill="#8a8f98"/></g>
  <g transform="translate(206 66)"><rect x="-8" y="0" width="16" height="130" rx="8" fill="#fff" stroke="#c0392b" stroke-width="3"/><rect x="-3" y="48" width="6" height="80" fill="#c0392b"/><circle cy="138" r="14" fill="#c0392b"/></g>
  <g transform="translate(330 96)" stroke="#4a5568" stroke-width="4" fill="none"><path d="M0 0 v106 M-36 106 h72 M-62 14 h124"/><path d="M-62 14 l-20 44 h40z M62 14 l-20 44 h40z" fill="#e8a317"/></g>
  ${tag(label, 14, 14, "#ffffff", "#2f6f9e")}
</svg>`;

  const fiveKingdomScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="পাঁচটি রঙিন বৃত্তে জীবজগতের পাঁচ রাজ্য: মনেরা, প্রোটিস্টা, ছত্রাক, উদ্ভিদ ও প্রাণী, মাঝে একটি গাছের কাণ্ড থেকে শাখা ছড়িয়েছে">
  <rect width="480" height="300" fill="#f3f9ee"/>
  <path d="M240 280 V168" stroke="#7a5230" stroke-width="12" stroke-linecap="round"/>
  ${[[70,112],[155,76],[240,60],[325,76],[410,112]].map(([x,y])=>`<path d="M240 170 Q${(240+x)/2} ${y+60} ${x} ${y+26}" stroke="#7a5230" stroke-width="5" fill="none"/>`).join("")}
  ${[["মনেরা",70,112,"#5b8fd6"],["প্রোটিস্টা",155,76,"#2f9e8f"],["ছত্রাক",240,60,"#b57a3c"],["উদ্ভিদ",325,76,"#4a9c3f"],["প্রাণী",410,112,"#d2563f"]].map(([t,x,y,c])=>`<g><circle cx="${x}" cy="${y}" r="36" fill="${c}"/><text x="${x}" y="${y+6}" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">${t}</text></g>`).join("")}
  <text x="240" y="238" text-anchor="middle" font-size="14" font-weight="700" fill="#2f5d27">জীবজগৎ</text>
  ${tag(label, 14, 14, "#ffffff", "#2f5d27")}
</svg>`;

  const cellCityScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="পাশাপাশি একটি চারকোনা উদ্ভিদকোষ ও একটি গোলাকার প্রাণিকোষ; উদ্ভিদকোষে সবুজ প্লাস্টিড ও বড় কোষগহ্বর, দুটিতেই নিউক্লিয়াস">
  <rect width="480" height="300" fill="#f6f1fb"/>
  <g transform="translate(40 58)"><rect width="180" height="170" rx="12" fill="#c9e8b5" stroke="#3f7f2f" stroke-width="6"/><rect x="8" y="8" width="164" height="154" rx="8" fill="#e6f5da" stroke="#7fb86a" stroke-width="2"/><ellipse cx="100" cy="92" rx="48" ry="40" fill="#bfe3f2" stroke="#5aa0c0" stroke-width="2"/><circle cx="40" cy="44" r="18" fill="#8e5bb5"/><circle cx="40" cy="44" r="6" fill="#5a2f7f"/>${[[34,120],[146,40],[150,132],[60,146]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="11" ry="6" fill="#3f9e3a"/>`).join("")}</g>
  <g transform="translate(350 143)"><ellipse rx="88" ry="78" fill="#fde2cf" stroke="#d97a4a" stroke-width="3"/><circle cx="-6" cy="-4" r="24" fill="#8e5bb5"/><circle cx="-6" cy="-4" r="8" fill="#5a2f7f"/>${[[40,30],[-44,36],[34,-40]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="12" ry="6" fill="#e8a317"/>`).join("")}</g>
  <text x="130" y="256" text-anchor="middle" font-size="14" font-weight="700" fill="#3f7f2f">উদ্ভিদকোষ</text>
  <text x="350" y="256" text-anchor="middle" font-size="14" font-weight="700" fill="#b5542a">প্রাণিকোষ</text>
  ${tag(label, 14, 14, "#ffffff", "#5a2f7f")}
</svg>`;

  const plantAnatomyScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="একটি সপুষ্পক উদ্ভিদ: মাটির নিচে মূল, ওপরে কাণ্ড, পাতা, ফুল ও ফল, পাশে অংশগুলোর নাম">
  <rect width="480" height="300" fill="#f4fbf2"/>
  <rect y="206" width="480" height="94" fill="#c89a6a"/>
  <path d="M200 206 v-150" stroke="#4f8a2c" stroke-width="9" stroke-linecap="round"/>
  ${[[200,160,-1],[200,126,1],[200,94,-1]].map(([x,y,s])=>`<path d="M${x} ${y} q${s*40} -26 ${s*74} -6 q${s*-34} 18 ${s*-74} 6z" fill="#5fae3c"/>`).join("")}
  <g transform="translate(200 50)">${[0,72,144,216,288].map(a=>`<ellipse rx="9" ry="16" cy="-14" fill="#f07aa0" transform="rotate(${a})"/>`).join("")}<circle r="8" fill="#f2c230"/></g>
  <circle cx="248" cy="118" r="9" fill="#d2453a"/>
  <path d="M200 206 v50 M200 228 l-30 28 M200 224 l32 30 M200 244 l-18 24 M200 246 l20 22" stroke="#f1e3c8" stroke-width="5" stroke-linecap="round"/>
  ${[["ফুল",56,"#c2185b"],["ফল",118,"#b03a2e"],["পাতা",150,"#2f7a2c"],["কাণ্ড",188,"#4f6f2c"],["মূল",250,"#6b3e1d"]].map(([t,y,c])=>`<g><path d="M${t==="ফুল"?214:t==="ফল"?258:t==="পাতা"?270:t==="কাণ্ড"?206:214} ${y} H330" stroke="${c}" stroke-width="1.5" stroke-dasharray="4 3"/><text x="338" y="${y+5}" font-size="15" font-weight="700" fill="${c}">${t}</text></g>`).join("")}
  ${tag(label, 14, 14, "#ffffff", "#2f7a2c")}
</svg>`;

  const sunLeafScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="সূর্যের আলো একটি বড় সবুজ পাতায় পড়ছে; পাতায় কার্বন ডাই-অক্সাইড ও পানি ঢুকছে এবং গ্লুকোজ ও অক্সিজেন বের হচ্ছে">
  <rect width="480" height="300" fill="#fffbe9"/>
  <circle cx="70" cy="62" r="34" fill="#f5b82e"/>
  ${[0,40,80,120,160,200,240,280,320].map(a=>`<path d="M${70+44*Math.cos(a*Math.PI/180)} ${62+44*Math.sin(a*Math.PI/180)} L${70+58*Math.cos(a*Math.PI/180)} ${62+58*Math.sin(a*Math.PI/180)}" stroke="#f5b82e" stroke-width="4"/>`).join("")}
  <path d="M104 86 L200 130 M96 100 L190 150" stroke="#f5b82e" stroke-width="3" stroke-dasharray="6 5"/>
  <path d="M170 150 Q250 50 360 120 Q290 230 170 150z" fill="#4caf50" stroke="#2e7d32" stroke-width="4"/>
  <path d="M170 150 Q270 130 350 124" stroke="#2e7d32" stroke-width="3" fill="none"/>
  <g font-size="14" font-weight="700">
    <text x="60" y="210" fill="#4a5568">কার্বন ডাই-অক্সাইড →</text>
    <text x="80" y="246" fill="#1f6fb2">পানি →</text>
    <text x="330" y="206" fill="#b36b00">→ গ্লুকোজ</text>
    <text x="330" y="242" fill="#1f8a70">→ অক্সিজেন</text>
  </g>
  ${tag(label, 14, 14, "#ffffff", "#2e7d32")}
</svg>`;

  const eftGateScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="নতুন স্কুলের গেটে একটি ছেলে, পাশে অভিনন্দনের তারকা, রেলস্টেশনের ট্রেন ও মেঘে Well done! লেখা বুদবুদ">
  <rect width="480" height="300" fill="#eef6ff"/>
  <rect x="0" y="232" width="480" height="68" fill="#cfe3c8"/>
  <rect x="40" y="96" width="150" height="136" rx="6" fill="#d9573f"/>
  <rect x="60" y="118" width="30" height="30" fill="#fff5d6"/><rect x="140" y="118" width="30" height="30" fill="#fff5d6"/>
  <rect x="96" y="170" width="38" height="62" fill="#7a3b2e"/>
  <text x="115" y="88" font-size="16" font-weight="700" text-anchor="middle" fill="#1f4e79">New School</text>
  <circle cx="226" cy="190" r="14" fill="#f2c59a"/><rect x="214" y="204" width="24" height="30" rx="6" fill="#2b7bd6"/>
  <path d="M300 60 l10 22 24 3 -18 16 5 24 -21-12 -21 12 5-24 -18-16 24-3z" fill="#f5b82e"/>
  <rect x="340" y="40" width="120" height="44" rx="20" fill="#fff" stroke="#2b7bd6" stroke-width="3"/>
  <text x="400" y="68" font-size="17" font-weight="700" text-anchor="middle" fill="#2b7bd6">Well done!</text>
  <rect x="270" y="170" width="190" height="52" rx="10" fill="#1f8a70"/>
  <rect x="284" y="182" width="28" height="20" fill="#e6fff6"/><rect x="324" y="182" width="28" height="20" fill="#e6fff6"/><rect x="364" y="182" width="28" height="20" fill="#e6fff6"/><rect x="404" y="182" width="28" height="20" fill="#e6fff6"/>
  <circle cx="300" cy="226" r="9" fill="#333"/><circle cx="430" cy="226" r="9" fill="#333"/>
  <path d="M250 236 H480" stroke="#6b4f3a" stroke-width="4"/>
  ${tag(label, 14, 14, "#ffffff", "#1f4e79")}
</svg>`;
  const eftMarketScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="বাজারের তালিকা হাতে পাটের ব্যাগ, ডিমের ট্রে ও তেলের বোতল; পাশে সাদা মাটির পাহাড় আর নীল নদী">
  <rect width="480" height="300" fill="#fff8ec"/>
  <path d="M250 210 Q300 110 350 200 Q390 120 450 210z" fill="#f4f1ea" stroke="#c9bfae" stroke-width="3"/>
  <path d="M240 228 Q330 206 480 232 V260 Q360 240 240 252z" fill="#5fb3d9"/>
  <rect x="40" y="40" width="120" height="170" rx="8" fill="#ffffff" stroke="#e39b2d" stroke-width="3"/>
  <text x="100" y="66" font-size="15" font-weight="700" text-anchor="middle" fill="#b8641a">List</text>
  <g font-size="12" fill="#5b4636"><text x="54" y="92">✓ potatoes</text><text x="54" y="114">✓ a dozen eggs</text><text x="54" y="136">✓ a litre of oil</text><text x="54" y="158">✓ tomatoes</text><text x="54" y="180">✓ salt</text></g>
  <path d="M176 150 h70 l-8 80 h-54z" fill="#c8a165" stroke="#8a6a3a" stroke-width="3"/>
  <path d="M190 150 q21-30 42 0" stroke="#8a6a3a" stroke-width="4" fill="none"/>
  <rect x="196" y="120" width="16" height="36" rx="4" fill="#f2c94c"/>
  <g fill="#fff3d6" stroke="#d9b36b" stroke-width="2"><ellipse cx="60" cy="250" rx="11" ry="14"/><ellipse cx="86" cy="250" rx="11" ry="14"/><ellipse cx="112" cy="250" rx="11" ry="14"/></g>
  ${tag(label, 14, 14, "#ffffff", "#b8641a")}
</svg>`;
  const eftMemorialScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="ভোরের আকাশে জাতীয় স্মৃতিসৌধের ত্রিকোণ চূড়া, সামনে ফুল; পাশে কেশরওয়ালা সিংহ আর আকাশে রংধনু">
  <rect width="480" height="300" fill="#fff1ea"/>
  <path d="M40 200 A200 200 0 0 1 440 200" stroke="#e53935" stroke-width="8" fill="none"/>
  <path d="M52 200 A188 188 0 0 1 428 200" stroke="#fbc02d" stroke-width="8" fill="none"/>
  <path d="M64 200 A176 176 0 0 1 416 200" stroke="#43a047" stroke-width="8" fill="none"/>
  <path d="M76 200 A164 164 0 0 1 404 200" stroke="#1e88e5" stroke-width="8" fill="none"/>
  <rect x="0" y="238" width="480" height="62" fill="#a5d6a7"/>
  <path d="M200 238 L240 70 L280 238z" fill="#8d6e63"/><path d="M180 238 L240 110 L300 238z" fill="#a1887f" opacity=".8"/>
  <g fill="#e53935"><circle cx="210" cy="246" r="6"/><circle cx="226" cy="250" r="6"/><circle cx="256" cy="248" r="6"/><circle cx="270" cy="246" r="6"/></g>
  <circle cx="390" cy="230" r="30" fill="#e9a23b"/><circle cx="390" cy="230" r="18" fill="#f7d08a"/>
  <circle cx="383" cy="226" r="3" fill="#3a2a1a"/><circle cx="397" cy="226" r="3" fill="#3a2a1a"/>
  <rect x="60" y="226" width="40" height="28" rx="4" fill="#fff"/><path d="M60 226 l20 14 20-14" stroke="#c0392b" stroke-width="2" fill="none"/>
  ${tag(label, 14, 14, "#ffffff", "#8d3b2f")}
</svg>`;
  const eftWondersScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="পিরামিড, তাজমহলের গম্বুজ আর আইফেল টাওয়ারের পাশে উড়োজাহাজ ও পৃথিবীর গোলক">
  <rect width="480" height="300" fill="#eaf4ff"/>
  <rect x="0" y="232" width="480" height="68" fill="#f3d9a4"/>
  <path d="M30 232 L100 130 L170 232z" fill="#e0b35c" stroke="#b8862e" stroke-width="3"/>
  <rect x="190" y="170" width="90" height="62" fill="#ffffff" stroke="#c7ccd6" stroke-width="2"/>
  <path d="M205 170 Q235 112 265 170z" fill="#ffffff" stroke="#c7ccd6" stroke-width="2"/>
  <rect x="184" y="140" width="6" height="92" fill="#ffffff" stroke="#c7ccd6"/><rect x="280" y="140" width="6" height="92" fill="#ffffff" stroke="#c7ccd6"/>
  <path d="M330 232 L360 80 L390 232 M340 180 H380 M346 140 H374" stroke="#6b5b4e" stroke-width="4" fill="none"/>
  <path d="M410 60 l40 -10 -8 8 z M400 64 h46" stroke="#2b6cb0" stroke-width="4" fill="#2b6cb0"/>
  <circle cx="430" cy="160" r="30" fill="#5fb3d9"/><path d="M412 150 q14 -10 30 4 q-6 14 -20 12z M428 176 q10 4 14 -6" fill="#66bb6a"/>
  ${tag(label, 14, 14, "#ffffff", "#2b6cb0")}
</svg>`;
  const eftConcertScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="মঞ্চে গিটার, সুরের চিহ্ন, ঝুলন্ত পোলো শার্ট আর পরীক্ষার খাতা ও পেনসিল">
  <rect width="480" height="300" fill="#f3efff"/>
  <path d="M20 240 H300 V210 H20z" fill="#5e3a8c"/>
  <path d="M60 40 L20 210 M260 40 L300 210" stroke="#f5b82e" stroke-width="3" opacity=".7"/>
  <ellipse cx="160" cy="170" rx="34" ry="28" fill="#c8793a"/><ellipse cx="160" cy="132" rx="22" ry="20" fill="#c8793a"/>
  <rect x="154" y="40" width="12" height="96" fill="#6b3f1f"/><circle cx="160" cy="165" r="9" fill="#3a2414"/>
  <g fill="#7c4dff" font-size="26" font-weight="700"><text x="210" y="90">♪</text><text x="236" y="120">♫</text><text x="90" y="80">♪</text></g>
  <path d="M320 60 H440" stroke="#8a7f9e" stroke-width="3"/>
  <path d="M340 60 l-22 18 10 14 10 -6 v60 h64 v-60 l10 6 10 -14 -22 -18 q-30 14 -60 0z" fill="#7ec8e3" stroke="#3b8fb3" stroke-width="2"/>
  <rect x="330" y="200" width="110" height="70" rx="6" fill="#fff" stroke="#b39ddb" stroke-width="3"/>
  <path d="M344 222 h80 M344 238 h70 M344 254 h56" stroke="#b39ddb" stroke-width="3"/>
  <path d="M420 190 l26 26 -8 8 -26 -26z" fill="#f5b82e"/>
  ${tag(label, 14, 14, "#ffffff", "#5e3a8c")}
</svg>`;
  const eftGardenScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="মাটি ফুঁড়ে ওঠা ছোট সবুজ চারার পাশে ব্যাঙ ও কোলাব্যাঙ; ওপরে মেঘ থেকে বৃষ্টি ও সূর্য, পাশে খামে নিমন্ত্রণপত্র">
  <rect width="480" height="300" fill="#eefbef"/>
  <circle cx="420" cy="56" r="28" fill="#f5b82e"/>
  <ellipse cx="120" cy="56" rx="60" ry="22" fill="#cfd8dc"/><ellipse cx="160" cy="48" rx="40" ry="20" fill="#cfd8dc"/>
  <g stroke="#4f9ed6" stroke-width="3"><path d="M90 86 l-6 14"/><path d="M120 88 l-6 14"/><path d="M150 86 l-6 14"/><path d="M180 84 l-6 14"/></g>
  <rect x="0" y="220" width="480" height="80" fill="#8d6e4a"/>
  <g stroke="#2e7d32" stroke-width="4" fill="#66bb6a"><path d="M180 222 v-26"/><path d="M180 200 q-14 -6 -18 -18 q14 2 18 18z"/><path d="M220 222 v-20"/><path d="M220 206 q12 -6 18 -16 q-14 0 -18 16z"/><path d="M260 222 v-30"/><path d="M260 198 q-14 -8 -16 -20 q14 4 16 20z"/></g>
  <ellipse cx="90" cy="200" rx="30" ry="22" fill="#4caf50"/><circle cx="78" cy="182" r="8" fill="#fff"/><circle cx="102" cy="182" r="8" fill="#fff"/><circle cx="78" cy="182" r="3"/><circle cx="102" cy="182" r="3"/>
  <ellipse cx="350" cy="202" rx="32" ry="22" fill="#8d8a4c"/><circle cx="337" cy="184" r="8" fill="#fff"/><circle cx="363" cy="184" r="8" fill="#fff"/><circle cx="337" cy="184" r="3"/><circle cx="363" cy="184" r="3"/>
  <rect x="396" y="120" width="60" height="40" rx="4" fill="#fff"/><path d="M396 120 l30 20 30 -20" stroke="#e57373" stroke-width="2" fill="none"/>
  ${tag(label, 14, 14, "#ffffff", "#2e7d32")}
</svg>`;

  const leverSeesawScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="ত্রিভুজ ফালক্রামের ওপর লম্বা দণ্ড; এক প্রান্তে বড় পাথর (ভার), অন্য প্রান্তে নিচে চাপ দেওয়া তীর (বল); পাশে কপিকলে ঝোলানো বালতি ও ঢালু তল">
  <rect width="480" height="300" fill="#fff6e8"/>
  <rect x="0" y="236" width="480" height="64" fill="#e8d2a6"/>
  <path d="M150 236 L172 196 L194 236z" fill="#8d6e63"/>
  <path d="M40 214 L320 180" stroke="#5d4037" stroke-width="9" stroke-linecap="round"/>
  <ellipse cx="70" cy="194" rx="32" ry="22" fill="#9e9e9e" stroke="#616161" stroke-width="3"/>
  <path d="M305 120 V168 M293 156 l12 14 12 -14" stroke="#e65100" stroke-width="5" fill="none"/>
  <g font-size="13" font-weight="700"><text x="44" y="166" fill="#424242">ভার</text><text x="316" y="118" fill="#e65100">বল</text><text x="150" y="258" fill="#5d4037">ফালক্রাম</text></g>
  <path d="M360 40 H460" stroke="#6d4c41" stroke-width="6"/><circle cx="410" cy="64" r="18" fill="none" stroke="#1565c0" stroke-width="5"/>
  <path d="M392 64 V150 M428 64 V120" stroke="#1565c0" stroke-width="3"/><path d="M416 120 h24 l-4 26 h-16z" fill="#42a5f5"/>
  <path d="M340 236 L460 236 L460 186z" fill="#ffcc80" stroke="#ef6c00" stroke-width="3"/>
  ${tag(label, 14, 14, "#ffffff", "#e65100")}
</svg>`;
  const earthLayersScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="কাটা পৃথিবীর তিন স্তর — শিলামণ্ডল, গুরুমণ্ডল ও কেন্দ্রমণ্ডল; পাশে সূর্য, চাঁদ ও লাভা উগরে দেওয়া আগ্নেয়গিরি">
  <rect width="480" height="300" fill="#0f1b3d"/>
  <g fill="#fff" opacity=".8"><circle cx="30" cy="30" r="1.5"/><circle cx="120" cy="60" r="1.2"/><circle cx="440" cy="250" r="1.5"/><circle cx="300" cy="30" r="1.2"/><circle cx="60" cy="260" r="1.3"/></g>
  <circle cx="420" cy="58" r="30" fill="#ffca28"/><circle cx="350" cy="90" r="12" fill="#cfd8dc"/>
  <circle cx="180" cy="160" r="110" fill="#4fc3f7"/><path d="M110 110 q30 -20 60 0 q-10 30 -50 20z M200 190 q40 -10 60 20 q-30 20 -60 -5z" fill="#66bb6a"/>
  <path d="M180 160 L180 50 A110 110 0 0 1 290 160z" fill="#8d6e63"/>
  <path d="M180 160 L180 90 A70 70 0 0 1 250 160z" fill="#ef6c00"/>
  <path d="M180 160 L180 125 A35 35 0 0 1 215 160z" fill="#fdd835"/>
  <g font-size="12" font-weight="700" fill="#fff"><text x="300" y="150">শিলামণ্ডল</text><text x="300" y="172">গুরুমণ্ডল</text><text x="300" y="194">কেন্দ্রমণ্ডল</text></g>
  <path d="M340 290 L380 220 L420 290z" fill="#6d4c41"/><path d="M380 220 q-8 -20 4 -34 q6 14 -4 34z M376 226 q-10 30 -20 60 M384 226 q8 30 18 60" stroke="#ff5722" stroke-width="5" fill="#ff7043"/>
  ${tag(label, 14, 14, "#ffffff", "#ef6c00")}
</svg>`;
  const foodPlateScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="সুষম খাদ্যের থালা — শর্করা, আমিষ, স্নেহ, ভিটামিন, খনিজ ও আঁশের ভাগ, পাশে এক গ্লাস পানি; পাশে আয়োডিন পরীক্ষার টেস্টটিউবে বেগুনি রং">
  <rect width="480" height="300" fill="#fffdf2"/>
  <circle cx="200" cy="150" r="115" fill="#ffffff" stroke="#d7ccc8" stroke-width="6"/>
  <g stroke="#ffffff" stroke-width="4">
    <path d="M200 150 L200 35 A115 115 0 0 1 300 93z" fill="#fff3c4"/>
    <path d="M200 150 L300 93 A115 115 0 0 1 300 207z" fill="#ffab91"/>
    <path d="M200 150 L300 207 A115 115 0 0 1 200 265z" fill="#ffe082"/>
    <path d="M200 150 L200 265 A115 115 0 0 1 100 207z" fill="#a5d6a7"/>
    <path d="M200 150 L100 207 A115 115 0 0 1 100 93z" fill="#ef9a9a"/>
    <path d="M200 150 L100 93 A115 115 0 0 1 200 35z" fill="#fff59d"/>
  </g>
  <g font-size="13" font-weight="700" fill="#4e342e" text-anchor="middle"><text x="236" y="90">শর্করা</text><text x="262" y="156">আমিষ</text><text x="230" y="222">স্নেহ</text><text x="166" y="222">ভিটামিন</text><text x="140" y="156">খনিজ</text><text x="166" y="90">আঁশ</text></g>
  <rect x="360" y="120" width="40" height="80" rx="6" fill="#e3f2fd" stroke="#64b5f6" stroke-width="3"/><rect x="363" y="150" width="34" height="47" fill="#64b5f6"/>
  <text x="380" y="222" font-size="12" font-weight="700" text-anchor="middle" fill="#1565c0">পানি</text>
  <rect x="424" y="90" width="20" height="100" rx="10" fill="#fff" stroke="#9e9e9e" stroke-width="2"/><rect x="426" y="140" width="16" height="48" rx="8" fill="#6a1b9a"/>
  ${tag(label, 14, 14, "#ffffff", "#e65100")}
</svg>`;
  const ecoCycleScene = (label) => `
<svg viewBox="0 0 480 300" role="img" aria-label="গাছ, সূর্য, মৌমাছি, পাখি ও গরু; গাছ থেকে গরুর দিকে অক্সিজেনের তীর এবং গরু থেকে গাছের দিকে কার্বন ডাই-অক্সাইডের তীর; পাশে পরিষ্কার খাল ও দূষিত খালের তুলনা">
  <rect width="480" height="300" fill="#eaf7ee"/>
  <circle cx="60" cy="50" r="26" fill="#fdd835"/>
  <rect x="0" y="230" width="480" height="70" fill="#a5d6a7"/>
  <rect x="120" y="140" width="18" height="92" fill="#6d4c41"/><circle cx="129" cy="120" r="52" fill="#43a047"/>
  <circle cx="110" cy="110" r="5" fill="#fff59d"/><circle cx="150" cy="100" r="5" fill="#fff59d"/>
  <ellipse cx="300" cy="214" rx="42" ry="22" fill="#8d6e63"/><circle cx="342" cy="200" r="14" fill="#8d6e63"/>
  <path d="M186 120 Q250 90 300 180" stroke="#1e88e5" stroke-width="3" fill="none" marker-end="url(#a1)"/>
  <path d="M270 200 Q220 200 180 150" stroke="#e53935" stroke-width="3" fill="none" stroke-dasharray="6 4"/>
  <defs><marker id="a1" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8z" fill="#1e88e5"/></marker></defs>
  <g font-size="12" font-weight="700"><text x="220" y="96" fill="#1e88e5">অক্সিজেন</text><text x="196" y="214" fill="#e53935">কার্বন ডাই-অক্সাইড</text></g>
  <ellipse cx="186" cy="70" rx="8" ry="5" fill="#fbc02d"/><path d="M182 66 l-4 -6 M190 66 l4 -6" stroke="#333" stroke-width="1.5"/>
  <rect x="380" y="240" width="90" height="16" fill="#4fc3f7"/><rect x="380" y="270" width="90" height="16" fill="#5d4037"/>
  <g font-size="11" font-weight="700" fill="#263238"><text x="388" y="235">পরিষ্কার</text><text x="388" y="266" fill="#4e342e">দূষিত</text></g>
  ${tag(label, 14, 14, "#ffffff", "#2e7d32")}
</svg>`;
  /* ---------- অধ্যায়ের দৃশ্য (না থাকলে বিষয়ের সাধারণ দৃশ্য) ---------- */
  const CHAPTERS = {
    "c6-science-1": { name: "মাপজোখের টেবিল", line: "রুলারে দৈর্ঘ্য, মাপচোঙে আয়তন, থার্মোমিটারে তাপমাত্রা আর দাঁড়িপাল্লায় ভর — সবার আগে চাই ঠিক এককটি।", svg: () => rulerLabScene("পরিমাপ"), colorful: true },
    "c6-science-2": { name: "পাঁচ রাজ্যের গাছ", line: "মনেরা থেকে প্রাণী — একটি কাণ্ড থেকে পাঁচ শাখায় ছড়িয়ে আছে পৃথিবীর প্রায় ৮৭ লক্ষ ধরনের জীব।", svg: () => fiveKingdomScene("জীবজগৎ"), colorful: true },
    "c6-science-3": { name: "কোষের দুই বাড়ি", line: "চারকোনা দেয়ালঘেরা উদ্ভিদকোষ আর গোলগাল প্রাণিকোষ — দুই বাড়িতেই কর্তা নিউক্লিয়াস।", svg: () => cellCityScene("কোষ"), colorful: true },
    "c6-science-4": { name: "গাছের মানচিত্র", line: "মাটির নিচে মূল, ওপরে কাণ্ড, পাতা, ফুল আর ফল — একটি আদর্শ সপুষ্পক উদ্ভিদের পুরো নকশা।", svg: () => plantAnatomyScene("উদ্ভিদের অংশ"), colorful: true },
    "c6-science-5": { name: "পাতার রান্নাঘর", line: "রোদ, পানি আর কার্বন ডাই-অক্সাইড মিলিয়ে পাতা রাঁধে গ্লুকোজ, উপহার দেয় অক্সিজেন।", svg: () => sunLeafScene("সালোকসংশ্লেষণ"), colorful: true },
    "c6-science-11": { name: "লিভারের দোলনা", line: "ছোট্ট একটি ইটের ঠেসে লম্বা দণ্ড তুলে ফেলে বিশাল পাথর — কম বলে বেশি কাজের কৌশল, কপিকল আর ঢালু তল।", svg: () => leverSeesawScene("বল ও সরল যন্ত্র"), colorful: true },
    "c6-science-12": { name: "পৃথিবীর পেঁয়াজ-স্তর", line: "মহাবিস্ফোরণের ধুলো থেকে জন্ম, ওপরে শক্ত শিলামণ্ডল, মাঝে আধা-গলিত গুরুমণ্ডল, ভেতরে জ্বলন্ত কেন্দ্র।", svg: () => earthLayersScene("পৃথিবীর উৎপত্তি ও গঠন"), colorful: true },
    "c6-science-13": { name: "ছয় রঙের থালা", line: "শর্করা, আমিষ, স্নেহ, ভিটামিন, খনিজ আর পানি — ছয় ভাগ মিলেই সুষম খাদ্যের থালা।", svg: () => foodPlateScene("খাদ্য ও পুষ্টি"), colorful: true },
    "c6-science-14": { name: "নিঃশ্বাসের আদান-প্রদান", line: "গাছ দেয় অক্সিজেন, গরু ফেরত দেয় কার্বন ডাই-অক্সাইড, মৌমাছি ঘটায় পরাগায়ন — ভারসাম্যের চক্র।", svg: () => ecoCycleScene("পরিবেশের ভারসাম্য"), colorful: true },
    "c6-english-1": { name: "নতুন স্কুল, নতুন বন্ধু", line: "স্কুলের গেটে প্রথম দিন, বন্ধুর সাফল্যে ‘Well done!’, স্টেশনে বিদায় আর বুলবুলের মতো কর্মীদের ধন্যবাদ।", svg: () => eftGateScene("Lessons 1–6"), colorful: true },
    "c6-english-2": { name: "বাজারের থলে ও সাদা পাহাড়", line: "এক ডজন ডিম, এক লিটার তেল, সুস্থ থাকার নিয়ম আর সোমেশ্বরীর তীরে বিরিশিরির সাদা মাটির পাহাড়।", svg: () => eftMarketScene("Lessons 7–12"), colorful: true },
    "c6-english-3": { name: "স্মৃতিসৌধ থেকে রংধনু", line: "বিজয়ের ফুল, সিংহের কেশরের শিক্ষা, প্রবীণদের জন্য চিঠি আর আকাশজোড়া রংধনু-সেতু।", svg: () => eftMemorialScene("Lessons 13–18"), colorful: true },
    "c6-english-4": { name: "বিস্ময়ের বিশ্বগ্রাম", line: "পিরামিড, তাজমহল, আইফেল টাওয়ার থেকে উড়োজাহাজ আর মোবাইল — পৃথিবী এখন এক গ্রাম।", svg: () => eftWondersScene("Lessons 19–24"), colorful: true },
    "c6-english-5": { name: "গিটারের সুর ও পরীক্ষার খাতা", line: "কনসার্ট ফর বাংলাদেশের গিটার, আকাশি নীল পোলো শার্ট, আন্দ্রের স্বপ্ন আর পরীক্ষার হলের নিয়ম।", svg: () => eftConcertScene("Lessons 25–29"), colorful: true },
    "c6-english-6": { name: "ধৈর্যের বাগান", line: "বৃষ্টি আর রোদে ধীরে ধীরে মাথা তোলা চারা — টোডের বাগান, রবিনের নিমন্ত্রণ আর পানির গল্প।", svg: () => eftGardenScene("Lessons 30–33"), colorful: true },
    "c6-science-6": { name: "পাঁচ ইন্দ্রিয়ের মেলা", line: "চোখ, কান, নাক, জিহ্বা আর ত্বক — পাঁচ সংবাদদাতা প্রতিমুহূর্তে মস্তিষ্কে খবর পাঠায়।", svg: () => senseScene("সংবেদী অঙ্গ"), colorful: true },
    "c6-science-7": { name: "রান্নাঘরের ল্যাব", line: "ফুটন্ত পানি ১০০°, গলন্ত বরফ ০°, জ্বলে ওঠা বাল্ব আর হাতুড়ির ঘায়ে ভাঙা কয়লা — পদার্থ চেনার পরীক্ষাগার।", svg: () => matterLabScene("পদার্থের বৈশিষ্ট্য"), colorful: true },
    "c6-science-8": { name: "মিশ্রণের কারখানা", line: "ছাঁকনিতে কাদা আটকায়, তুঁতের নীল গাঢ় হয়, দুধ থাকে কলয়েড আর কাদাপানি জমায় তলানি।", svg: () => mixtureScene("মিশ্রণ"), colorful: true },
    "c6-science-9": { name: "আয়না-ঘর", line: "আলো চলে সোজা পথে, আয়নায় ফেরে সমান কোণে — আর পেরিস্কোপে দেয়ালের ওপাশের ফুল।", svg: () => mirrorScene("আলোর ঘটনা"), colorful: true },
    "c6-science-10": { name: "গতির মাঠ", line: "চলন্ত ট্রেন, ঘুরন্ত চাকা, দুলন্ত দোলক আর স্টপ-ওয়াচে মাপা দৌড় — কে স্থির, কে গতিশীল, তা নির্ভর করে কার চোখে দেখছ।", svg: () => motionScene("গতি"), colorful: true },
    "c6-english2-11": { name: "Letter and Inbox", line: "কাগজের চিঠির আট অংশ আর ল্যাপটপের e-mail-এর To ও Subject — দুই পথেই ভদ্র ভাষায় কাজের কথা।", svg: () => mailScene("Letters and E-mails"), colorful: true },
    "c6-english2-12": { name: "The Paragraph Sandwich", line: "ওপরে topic sentence, মাঝে body, নিচে concluding sentence — আর point খুঁজতে মাকড়সা-নকশা spidergram।", svg: () => sandwichScene("Writing Paragraphs"), colorful: true },
    "c6-bangla2-5": { name: "শব্দের অর্থ-রাজ্য", line: "কুল গাছে ফল, নদীর কূলে নৌকা — উচ্চারণ এক, অর্থ আলাদা। আর নয়ন, লোচন, আঁখি — নাম আলাদা, অর্থ এক।", svg: () => meaningScene("বাগর্থ"), colorful: true },
    "c6-bangla2-6": { name: "শুদ্ধ বানানের খাতা", line: "বাঙালি না বাঙালী? স্টেশন না ষ্টেশন? খাতায় টিক আর কাটাকুটিতে শিখি বানানের নিয়ম।", svg: () => spellingScene("বানান"), colorful: true },
    "c6-bangla2-7": { name: "লেখার ট্রাফিক সিগন্যাল", line: "কমায় একটু থামো, দাঁড়িতে পুরো থামো — প্রশ্ন, আবেগ, তালিকা প্রত্যেকের আলাদা সংকেত।", svg: () => signScene("বিরামচিহ্ন"), colorful: true },
    "c6-bangla2-8": { name: "অভিধানের খোঁজ", line: "অ, আ, ক, ক্ষ, খ — বর্ণানুক্রমের ট্যাব ধরে আতশকাচে খুঁজে বের করি ‘উনুন’-এর মানে।", svg: () => dictScene("অভিধান"), colorful: true },
    "c6-bangla2-9": { name: "ছোট করি, বড় করি", line: "লম্বা লেখা ফানেলে ঢুকে হয় সারাংশ; ছোট্ট বাক্য বেলুনের মতো ফুলে হয় ভাবসম্প্রসারণ।", svg: () => funnelScene("নির্মিতি (১)"), colorful: true },
    "c6-bangla2-10": { name: "খাম, চিঠি আর প্রবন্ধ", line: "খামের বাঁয়ে প্রেরক, ডানে প্রাপক; আর প্রবন্ধের তিন সিঁড়ি — ভূমিকা, মূল অংশ, উপসংহার।", svg: () => letterScene("নির্মিতি (২)"), colorful: true },
    "c6-english2-5": { name: "Three Doors", line: "a-দরজায় a ball, an-দরজায় an apple, আর the-দরজার ওপরে একমাত্র the sun।", svg: () => doorsScene("Articles"), colorful: true },
    "c6-english2-6": { name: "Whose Key?", line: "my থেকে mine, our থেকে ours; ব্যাগে Rina’s, দোলনায় the girls’ — মালিকানার চাবিগুলো চিনে নাও।", svg: () => keysScene("Possessives"), colorful: true },
    "c6-english2-7": { name: "Singing and Jogging", line: "a singing parrot — -ing এখানে adjective; Jogging is good — -ing এখানে noun।", svg: () => ingScene("Gerund and Participle"), colorful: true },
    "c6-english2-8": { name: "Five Bubbles", line: "বলা, না বলা, প্রশ্ন, আদেশ, আবেগ — পাঁচ বুদবুদে পাঁচ রকম sentence।", svg: () => fiveBubbleScene("Sentences"), colorful: true },
    "c6-english2-9": { name: "Window and Field", line: "জানালায় বৃষ্টি আর ঘড়ি — It; মাঠে পুকুর আর গাছ — There।", svg: () => thereItScene("Introductory There and It"), colorful: true },
    "c6-english2-10": { name: "The Mark Parade", line: "comma, full stop, question mark, quotes, colon, semicolon, apostrophe — আর বড় হাতের A।", svg: () => marksScene("Punctuation and Capitalisation"), colorful: true },
    "c6-bangla2-1": { name: "এক ভাষা, অনেক রূপ", line: "পোলা, পোয়া, হুত, ছাওয়াল — সবার মানে ‘ছেলে’। আঞ্চলিক রূপের ভিড়ে সবাইকে জোড়ে প্রমিত ভাষা; আর আছে ইশারা ও সংকেতের ভাষা।", svg: () => dialectScene("ভাষা ও বাংলা ভাষা"), colorful: true },
    "c6-bangla2-2": { name: "ধ্বনির কারখানা", line: "ফুসফুস থেকে বাতাস উঠে কোথাও বাধা পায়, কোথাও পায় না — ঠোঁট, দাঁত, তালু, জিভে তৈরি হয় স্বর আর ব্যঞ্জন।", svg: () => mouthScene("ধ্বনিতত্ত্ব"), colorful: true },
    "c6-bangla2-3": { name: "শব্দ গড়ার ব্লক", line: "উপসর্গ আগে, প্রত্যয় পরে, দুই শব্দে সমাস — ছোট ছোট টুকরো জুড়ে জন্ম নেয় নতুন শব্দ।", svg: () => blocksScene("রূপতত্ত্ব"), colorful: true },
    "c6-bangla2-4": { name: "বাক্যের রেলগাড়ি", line: "কর্তা, কর্ম, তারপর ক্রিয়া — বাংলা বাক্যের বগিগুলো এই ক্রমে চলে। আর শেষ চিহ্ন জানায় বাক্যের ভাব।", svg: () => trainScene("বাক্যতত্ত্ব"), colorful: true },
    "c6-english2-1": { name: "The Word Shelf", line: "Noun-এর তাকে নাম, Pronoun-এর তাকে I-me-my, Adjective-এর তাকে big থেকে the biggest — শব্দেরা সাজানো আছে নিজের নিজের তাকে।", svg: () => wordShelfScene("Nouns · Pronouns · Adjectives"), colorful: true },
    "c6-english2-2": { name: "The Verb Engine", line: "Main verb ঘোরে modals আর auxiliaries-এর সঙ্গে — can play, must play, does play, did play।", svg: () => gearScene("Verbs and Modals"), colorful: true },
    "c6-english2-3": { name: "Where is the Cat?", line: "on, in, under, behind — বিড়ালটি কোথায়? আর সময়ের জন্য at 3:00, on Friday, in April।", svg: () => positionScene("Adverbs and Prepositions"), colorful: true },
    "c6-english2-4": { name: "The Time Line", line: "It rained — It is raining — It will rain। একই বৃষ্টি, শুধু verb-এর রূপ বদলে অতীত, বর্তমান, ভবিষ্যৎ।", svg: () => timelineScene("The Tenses"), colorful: true },
    "c7-bangla-1": { name: "কাবুলের মেওয়া, কলকাতার দরজা", line: "পাগড়ি মাথায় ঝুলি কাঁধে রহমত, দরজায় ছোট্ট মিনি — ‘খোঁখী, তোমি সসুরবাড়ি কখনু যাবে?’", svg: () => kabulScene("কাবুলিওয়ালা"), colorful: true },
    "c7-bangla-2": { name: "কুয়াশাভোরের লাল ফুল", line: "মরা সাপের মতো রেললাইন, কাঁটাভরা গাছের মগডালে রক্তলাল ফুল — আর দূরে শহিদ মিনার ডাকছে।", svg: () => ekusheScene("লখার একুশে"), colorful: true },
    "c7-bangla-3": { name: "মরুভূমির সূর্যোদয়", line: "বালিয়াড়ির ওপারে উঠছে সূর্য; পাশে খেজুর পাতার বিছানা আর একটি পানির সুরাহি — সরল জীবনের ছবি।", svg: () => desertSunScene("মরু-ভাস্কর"), colorful: true },
    "c7-bangla-4": { name: "শব্দের রংধনু", line: "পাখি, নদী, ফুল, মা — খাতা থেকে উড়ে যাচ্ছে রং, সুর আর গন্ধমাখা শব্দ। ধরতে পারলেই কবিতা।", svg: () => wordRainbowScene("শব্দ থেকে কবিতা"), colorful: true },
    "c7-bangla-5": { name: "লেবু গাছের ঝুড়ি-বাসা", line: "জানালার পাশে ঝুড়িতে বসা ডানা-ভাঙা বুনো হাঁস, আর আকাশে তীরের মতো উড়ে চলা ঝাঁক।", svg: () => lemonNestScene("পাখি"), colorful: true },
    "c7-bangla2-1": { name: "দুই রীতির সেতু", line: "এক পাড়ে পুরোনো বইয়ের সাধু ভাষা, অন্য পাড়ে মুখের চলিত ভাষা — সেতু পেরোলেই ‘করিয়াছি’ হয়ে যায় ‘করেছি’।", svg: () => twoBanksScene("ভাষা"), colorful: true },
    "c7-bangla2-2": { name: "ভাষা-নদীর মানচিত্র", line: "নদী আগে বয়েছে, মানচিত্র পরে আঁকা — পাড়ে চার ঘর: ধ্বনি, শব্দ, বাক্য আর অর্থ।", svg: () => riverMapScene("ব্যাকরণ"), colorful: true },
    "c7-bangla2-3": { name: "মুখের ভেতরের মানচিত্র", line: "কণ্ঠ থেকে ঠোঁট পর্যন্ত পাঁচ স্টেশন — কোথায় জন্মায় ক, কোথায় চ, কোথায় প?", svg: () => mouthMapScene("ধ্বনি ও বর্ণ"), colorful: true },
    "c7-bangla2-4": { name: "দুই ধ্বনির করমর্দন", line: "নব আর অন্ন হাত মেলালেই নবান্ন — ধ্বনির মিলন, বদল আর বিলোপের খেলা।", svg: () => sandhiScene("সন্ধি"), colorful: true },
    "c7-bangla2-5": { name: "ক্রিয়ার রাজদরবার", line: "মাঝে মুকুট পরা ক্রিয়া, চারপাশে ছয় আসনে ছয় কারক — কে, কী, কী দ্বারা, কাকে, কোথা হতে, কোথায়?", svg: () => karakCourtScene("কারক ও বিভক্তি"), colorful: true },
    "c7-bangla-6": { name: "রিকশায় ইতিহাস-যাত্রা", line: "সাতমসজিদ রোড, জগন্নাথ হল পেরিয়ে শহিদ মিনার — লাল সূর্যের সামনে মামা-ভাগ্নের নীরব এক মিনিট।", svg: () => minarRideScene("পিতৃপুরুষের গল্প"), colorful: true },
    "c7-bangla-7": { name: "রঙের প্যালেট", line: "লাল, হলুদ, নীল — তিন মৌলিক রং মিশে কমলা, সবুজ, বেগুনি; আর ছয় ঋতুর ছয় রঙের ফালি।", svg: () => paletteScene("ছবির রং"), colorful: true },
    "c7-bangla-8": { name: "আমবাগানের মঞ্চ", line: "পর্দা সরলেই দৃশ্য ৩ — আমগাছের নিচে একা আরজু, ডালে পাখি, আকাশে মেঘ; কে তাকে স্কুলে নেবে?", svg: () => groveStageScene("সেই ছেলেটি"), colorful: true },
    "c7-bangla-9": { name: "পাহাড়-সমতলের রঙিন মিছিল", line: "ছয় জাতিসত্তার ছয় রঙের পতাকা এক দড়িতে — আর মাঝে বিজু, সাংগ্রাই, বৈসু মিলে বৈসাবি।", svg: () => hillFlagsScene("বহু জাতিসত্তার দেশ"), colorful: true },
    "c7-bangla-10": { name: "ভাঁটার টানে নৌকো", line: "ঘাটের নৌকো ভেসে চলে দূর সাগরপাড়ে — নারিকেলের সারি, বরফঢাকা চূড়া, আর ঘাটে বসা এক কৌতূহলী শিশু।", svg: () => ebbBoatScene("নতুন দেশ"), colorful: true },
    "c7-bangla2-6": { name: "শব্দের কারখানা", line: "কনভেয়ার বেল্টে আগে উপসর্গ, মাঝে শব্দ, পরে প্রত্যয় — বেরিয়ে আসে প্রভাত, বাঘা, চলন্ত।", svg: () => wordFactoryScene("শব্দগঠন"), colorful: true },
    "c7-bangla2-7": { name: "বাক্যের তিন দালান", line: "একতলা একক ঘর সরল, লাগোয়া ঘরসহ দালান জটিল, আর সেতুতে জোড়া দুই মিনার যৌগিক।", svg: () => threeBuildingsScene("বাক্য"), colorful: true },
    "c7-bangla2-8": { name: "থামার মাপকাঠি", line: "রুলারে মাপা বিরতি — কমা ছোট, সেমিকোলন দ্বিগুণ, দাঁড়ি পুরো এক সেকেন্ড; হাইফেন আর ঊর্ধ্বকমায় শূন্য।", svg: () => pauseRulerScene("বিরামচিহ্ন"), colorful: true },
    "c7-bangla2-9": { name: "ণ-ষ-এর মোড়", line: "মোড়ের খুঁটিতে দুই তীর — তৎসম শব্দ গেলে ণ-ষ-এর পথে, বিদেশি, ক্রিয়া আর সমাস গেলে ন-স-এর পথে।", svg: () => crossroadScene("বানান"), colorful: true },
    "c7-bangla2-10": { name: "এক শব্দের অনেক মুখ", line: "‘মাথা’ একটাই, মুখ চারটি — মেধা, আগা, শ্রেষ্ঠ, মস্তক; আর দিন-দীন, কুল-কূলের যমজ-রহস্য।", svg: () => manyFacesScene("শব্দার্থ"), colorful: true },
    "c6-bangla-6": { name: "নীলপাড় শাড়ির সেবাপথ", line: "নির্মল হৃদয় থেকে প্রেমনিবাস — একটি নীলপাড় সাদা শাড়ির পথ জুড়ে চার সেবাঘর, মাঝে জ্বলছে ভালোবাসার প্রদীপ।", svg: () => serviceHomesScene("মাদার তেরেসা"), colorful: true },
    "c6-bangla-7": { name: "লোকশিল্পের দোকান", line: "জামদানির নকশা, কাঁথার ফোঁড়, পোড়ামাটির কলস, কাঁসার থালা আর শীতলপাটি — বাংলার কারিগরের হাতের জাদু।", svg: () => craftStallScene("আমাদের লোকশিল্প"), colorful: true },
    "c6-bangla-8": { name: "সেকাল-একালের সাঁকো", line: "নৌকা আর খড়ের ঘর থেকে উঁচু দালান — সব বদলেছে, শুধু বদলায়নি কলাপাতায় গরম ভাতে ঘি-এর স্বপ্ন।", svg: () => twoEraScene("কতকাল ধরে"), colorful: true },
    "c6-bangla-9": { name: "দেয়ালের ভাষা", line: "ইটের দেয়ালে ১৯৬৯, ১৯৭১, ১৯৯০ আর ২০২৪ — রেখা আর রঙে লেখা প্রতিবাদের ইতিহাস।", svg: () => posterWallScene("কার্টুন ও পোস্টার"), colorful: true },
    "c6-bangla-10": { name: "প্রথম আলোর দেশ", line: "ধানখেতে ভোরের সূর্য, বনে সুগন্ধি ফুল, আকাশে হাসিমুখ চাঁদ — যে আলোয় প্রথম চোখ মেলা, সেই আলোতেই শেষবার।", svg: () => motherlandScene("জন্মভূমি"), colorful: true },
    "c7-bgs-1": { name: "শহিদ মিনার থেকে বিজয়", line: "ভোরের লাল সূর্যের সামনে মিনারের স্তম্ভ, নিচে সময়রেখা — বায়ান্ন, চুয়ান্ন, ছেষট্টি, ঊনসত্তর, সত্তর পেরিয়ে একাত্তরের বিজয়।", svg: () => minarTimelineScene("মুক্তিসংগ্রাম"), colorful: true },
    "c7-bgs-2": { name: "উৎসবের চাকা", line: "ঈদের চাঁদ, পূজার প্রদীপ, পূর্ণিমার ফানুস, বড়দিনের গাছ, বৈসাবির জল আর নৌকাবাইচ — সব মিলে বৈচিত্র্যে ঐক্য।", svg: () => festivalWheelScene("সংস্কৃতি ও বৈচিত্র্য"), colorful: true },
    "c7-bgs-3": { name: "পরিবারের নীড়", line: "মায়ের কাছে ভাষা, বাবার কাছে শৃঙ্খলা, ভাইবোনের কাছে সহযোগিতা, দাদা-দাদির কাছে আত্মপরিচয় — মাঝে বেড়ে ওঠে শিশু।", svg: () => familyNestScene("পরিবারে শিশু"), colorful: true },
    "c7-bgs-4": { name: "মাঠ থেকে বন্দর", line: "ধানক্ষেত, পোশাক কারখানা আর কনটেইনার জাহাজ — আর ওপরে আমদানি-রপ্তানির দুই দণ্ডের হিসাব।", svg: () => tradePortScene("বাংলাদেশের অর্থনীতি"), colorful: true },
    "c7-bgs-5": { name: "সুনাগরিকের তিন স্তম্ভ", line: "বুদ্ধিমত্তা, আত্মসংযম আর বিবেক-বিচার — তিন স্তম্ভে দাঁড়িয়ে আছে সুনাগরিকের ছাদ।", svg: () => citizenPillarsScene("নাগরিক"), colorful: true },
    "c7-bgs-6": { name: "ঝড়-বৃষ্টির দেশ", line: "কালবৈশাখী, বন্যা, খরা আর উপকূলে ঘূর্ণিঝড় — বদলে যাওয়া জলবায়ুর সঙ্গে বাঁচতে শেখার পাঠ।", svg: () => climateStormScene("জলবায়ু"), colorful: true },
    "c7-bgs-7": { name: "নামতে থাকা সিঁড়ি", line: "মানুষ বাড়ছে, কিন্তু বৃদ্ধির হার নামছে ২.৪৮ থেকে ১.২২-এ — দক্ষ হলে এই ভিড়ই হবে দেশের শক্তি।", svg: () => populationStepsScene("জনসংখ্যা"), colorful: true },
    "c7-bgs-8": { name: "মেয়েদের ঢাল", line: "যৌতুকের টাকায় কাটা দাগ, বাল্যবিবাহে না — শিক্ষা আর আইনের ঢালে নিরাপদ মেয়েরা।", svg: () => shieldLawScene("সামাজিক সমস্যা"), colorful: true },
    "c7-bgs-9": { name: "বটতলার দুই প্রজন্ম", line: "প্রবীণের অভিজ্ঞতা আর নারীর সমান অধিকার — গাড়ির দুই চাকার মতো একসঙ্গে ঘুরলে তবেই এগোয় সমাজ।", svg: () => elderHandsScene("অধিকার"), colorful: true },
    "c7-bgs-10": { name: "পাঁচ প্রতিবেশীর কার্ড", line: "নয়াদিল্লি, বেইজিং, টোকিও, সিউল, কুয়ালালামপুর — এশিয়ার পাঁচ দেশের সঙ্গে বাংলাদেশের বন্ধুত্বের খাতা।", svg: () => asiaCardsScene("এশিয়া"), colorful: true },
    "c7-bgs-11": { name: "নীল হেলমেটের শপথ", line: "জলপাই পাতায় ঘেরা পৃথিবী আর শান্তিরক্ষীর নীল হেলমেট — ১৯৩ দেশের মিলনমেলায় বাংলাদেশের গর্বিত উপস্থিতি।", svg: () => unPeaceScene("জাতিসংঘ"), colorful: true },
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
    // অন্য বিষয়ে (যেমন বাংলাদেশ ও বিশ্বপরিচয়) থিম চালু হয় কেবল নিজস্ব অধ্যায়-দৃশ্য থাকলে।
    const fam = family(note.subjectId) || (CHAPTERS[note.id] ? "social" : "");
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

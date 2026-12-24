// প্রশ্নপাঠের নিজস্ব আঁকা বিষয়ভিত্তিক প্রচ্ছদ-চিত্র (SVG)। কোনো বাইরের ছবি ব্যবহার করা হয়নি।
(function () {
  if (typeof PB === "undefined") return;
  const sky = (a, b, id) => '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient></defs><rect width="320" height="190" fill="url(#' + id + ')"/>';
  const book = (x, y, w, page, edge) => '<path d="M' + x + ' ' + (y + 8) + 'q' + (w / 4) + ' -14 ' + (w / 2) + ' 0q' + (w / 4) + ' -14 ' + (w / 2) + ' 0v40q-' + (w / 4) + ' -12 -' + (w / 2) + ' 0q-' + (w / 4) + ' -12 -' + (w / 2) + ' 0z" fill="' + edge + '"/>'
    + '<path d="M' + x + ' ' + (y + 4) + 'q' + (w / 4) + ' -14 ' + (w / 2) + ' 0v40q-' + (w / 4) + ' -12 -' + (w / 2) + ' 0z" fill="' + page + '"/><path d="M' + (x + w / 2) + ' ' + (y + 4) + 'q' + (w / 4) + ' -14 ' + (w / 2) + ' 0v40q-' + (w / 4) + ' -12 -' + (w / 2) + ' 0z" fill="' + page + '" opacity=".9"/>'
    + [12, 20, 28].map((d) => '<path d="M' + (x + 8) + ' ' + (y + d) + 'q' + (w / 6) + ' -6 ' + (w / 2 - 16) + ' 0M' + (x + w / 2 + 8) + ' ' + (y + d) + 'q' + (w / 6) + ' -6 ' + (w / 2 - 16) + ' 0" stroke="#c9b48a" stroke-width="2" fill="none" stroke-linecap="round"/>').join("");
  const art = {
    bangla: () => sky("#ffb35c", "#f06a3c", "gb") + '<circle cx="232" cy="64" r="26" fill="#ffe08a"/>'
      + '<path d="M0 104h320v86H0z" fill="#2f8f8c"/><path d="M0 104c40-8 80 4 120-2s90-10 200 0v6H0z" fill="#5fb87f"/>'
      + '<g transform="translate(-86 -4)"><path d="M196 100l14-14 14 14z" fill="#8a4b2a"/><rect x="199" y="100" width="22" height="12" fill="#e9c27a"/><rect x="207" y="104" width="6" height="8" fill="#7a3b1c"/></g>'
      + '<path d="M262 102V76M262 76c-10-2-16 4-18 8M262 76c10-4 16 0 20 4M262 76c-4-8-12-10-16-8M262 76c4-8 12-10 16-6" stroke="#2d5a2a" stroke-width="3" fill="none" stroke-linecap="round"/>'
      + '<path d="M236 132h44l-6 8h-32z" fill="#4a2c1a"/><path d="M256 132v-16l12 16z" fill="#f4e1b8"/>'
      + '<path d="M0 150c30-6 60 6 100 0" stroke="#7fd0c8" stroke-width="2" fill="none" opacity=".6"/>'
      + book(40, 128, 150, "#fff4dc", "#c9925a")
      + '<path d="M168 118l38-46" stroke="#1d1d1d" stroke-width="7" stroke-linecap="round"/><path d="M168 118l4-10 4 4z" fill="#d8a73a"/>'
      + '<g fill="#fff"><circle cx="34" cy="40" r="7"/><circle cx="46" cy="52" r="6"/><circle cx="26" cy="58" r="5"/></g><g fill="#f5c542"><circle cx="34" cy="40" r="2.4"/><circle cx="46" cy="52" r="2"/><circle cx="26" cy="58" r="1.8"/></g>'
      + '<path d="M10 30c14 4 30 0 48 10" stroke="#3d7a3a" stroke-width="4" fill="none" stroke-linecap="round"/>',
    english: () => sky("#8fd0ff", "#3a8fe0", "ge") + '<g fill="#fff" opacity=".7"><ellipse cx="60" cy="168" rx="70" ry="20"/><ellipse cx="270" cy="172" rx="80" ry="22"/></g>'
      + '<path d="M28 22h104a14 14 0 0 1 14 14v28a14 14 0 0 1-14 14H70l-18 16 2-16H28a14 14 0 0 1-14-14V36a14 14 0 0 1 14-14z" fill="#fff6e6"/>'
      + '<path d="M188 30h100a14 14 0 0 1 14 14v26a14 14 0 0 1-14 14h-22l2 14-18-14h-62a14 14 0 0 1-14-14V44a14 14 0 0 1 14-14z" fill="#fff6e6"/>'
      + '<text x="80" y="58" text-anchor="middle" font-family="Georgia,serif" font-size="26" font-weight="700" fill="#2457a6">ABC</text><text x="238" y="64" text-anchor="middle" font-family="Georgia,serif" font-size="22" font-weight="700" fill="#e0662f">Hello!</text>'
      + '<circle cx="160" cy="122" r="44" fill="#2f7ad1"/><path d="M134 100c10-6 22-4 26 4s-6 12-2 20-10 14-18 8-14-22-6-32zM170 92c12 0 24 8 26 20-8 2-12-6-20-2s-10-8-6-18zM176 132c8-2 16 4 14 12s-12 12-16 4 0-14 2-16z" fill="#e8f2df"/>'
      + '<path d="M110 122a50 50 0 0 0 100 0" stroke="#1b4f9a" stroke-width="5" fill="none"/><path d="M160 172v12M144 184h32" stroke="#1b4f9a" stroke-width="5" stroke-linecap="round"/>'
      + '<path d="M40 122l30-10-18 18-4 10z" fill="#fff"/><path d="M262 116l30-12-16 20-6 8z" fill="#fff"/><path d="M76 116c14 4 20 14 28 22M250 122c-10 6-18 10-30 12" stroke="#fff" stroke-width="2" stroke-dasharray="4 5" fill="none"/>',
    math: () => sky("#b16fd6", "#7a3fb0", "gm") + '<g stroke="#fff" stroke-opacity=".18" stroke-width="1.5">' + Array.from({ length: 16 }, (_, i) => '<path d="M' + (i * 20) + ' 0v190"/>').join("") + Array.from({ length: 10 }, (_, i) => '<path d="M0 ' + (i * 20) + 'h320"/>').join("") + '</g>'
      + '<path d="M40 54l34-18 34 18v40l-34 18-34-18z" fill="#f49b42"/><path d="M40 54l34 18 34-18-34-18z" fill="#ffc06a"/><path d="M74 72v40l34-18V54z" fill="#d97a2b"/>'
      + '<path d="M160 24l38 74h-76z" fill="#ff8a5c"/><path d="M160 24l38 74h-38z" fill="#e8663f"/>'
      + '<ellipse cx="252" cy="62" rx="30" ry="36" fill="#ffb84d"/><ellipse cx="242" cy="50" rx="10" ry="14" fill="#ffd690"/>'
      + '<rect x="40" y="124" width="240" height="22" rx="3" fill="#ffd04d"/><g stroke="#a8781c" stroke-width="2">' + Array.from({ length: 23 }, (_, i) => '<path d="M' + (48 + i * 10) + ' 124v' + (i % 5 ? 7 : 12) + '"/>').join("") + '</g>'
      + '<rect x="70" y="156" width="170" height="16" rx="3" fill="#ff7a59"/><rect x="70" y="156" width="26" height="16" fill="#ffb6a0"/><path d="M240 156l26 8-26 8z" fill="#f7d7a8"/><path d="M258 161l8 3-8 3z" fill="#333"/>'
      + '<text x="292" y="120" font-family="Georgia,serif" font-size="22" fill="#fff" opacity=".85">π</text><text x="16" y="120" font-family="Georgia,serif" font-size="20" fill="#fff" opacity=".85">+</text>',
    science: () => sky("#3fae8a", "#1f6d5c", "gs") + '<path d="M0 150c40-30 80-10 120-24s70 6 100-10 70-4 100 0v74H0z" fill="#8fd16b"/><path d="M250 190c0-50 20-80 70-90v90z" fill="#5fae4b"/>'
      + '<path d="M0 190c10-46 30-70 60-80-6 30-20 60-60 80z" fill="#4c9a3d"/>'
      + '<rect x="60" y="150" width="90" height="12" rx="4" fill="#e9e1cf"/><path d="M80 150c0-30 10-50 30-60" stroke="#e9e1cf" stroke-width="14" fill="none" stroke-linecap="round"/>'
      + '<rect x="92" y="42" width="22" height="58" rx="6" transform="rotate(-24 103 71)" fill="#f2ead8"/><rect x="100" y="34" width="20" height="14" rx="3" transform="rotate(-24 110 41)" fill="#36534a"/>'
      + '<path d="M120 102l14 10" stroke="#36534a" stroke-width="8" stroke-linecap="round"/><rect x="96" y="120" width="56" height="8" rx="2" fill="#36534a"/><rect x="112" y="114" width="22" height="6" fill="#a7e0ff"/>'
      + '<path d="M210 96h34v54a17 17 0 0 1-34 0z" fill="#d7f3ff" fill-opacity=".7" stroke="#fff" stroke-width="3"/><path d="M210 130h34v20a17 17 0 0 1-34 0z" fill="#7cc8e8" fill-opacity=".8"/>'
      + '<path d="M227 98V60M227 76c-14-4-22-14-22-26 14 0 22 10 22 26zM227 66c10-6 22-6 28 2-8 8-20 8-28-2z" fill="#4cbb5c" stroke="#2f7d3d" stroke-width="2"/><path d="M227 140c-4 6-10 8-14 14M227 140c4 6 8 10 14 12" stroke="#fff" stroke-width="2" fill="none"/>'
      + '<circle cx="200" cy="34" r="5" fill="#ffd34d"/><ellipse cx="200" cy="34" rx="22" ry="8" fill="none" stroke="#fff" stroke-width="2"/><ellipse cx="200" cy="34" rx="22" ry="8" transform="rotate(60 200 34)" fill="none" stroke="#fff" stroke-width="2"/>'
      + '<circle cx="268" cy="30" r="12" fill="#5fb0e8"/><path d="M262 26c4-2 8 0 8 4s-6 4-8 0z" fill="#8fd16b"/>',
    bgs: () => sky("#ffd36b", "#f39a3b", "gg") + '<path d="M0 118h320v72H0z" fill="#3aa0b8"/><path d="M0 112c50-6 100 4 160-2s110-8 160 2v10H0z" fill="#59b44a"/>'
      + '<g stroke="#2e6a2a" stroke-width="3" fill="none" stroke-linecap="round"><path d="M28 116V70M28 70c-12 0-18 8-18 12M28 70c12-4 18 2 20 8M28 70c-6-10-14-10-18-8M28 70c4-10 14-12 18-8"/><path d="M296 116V78M296 78c-12-2-16 6-18 10M296 78c10-4 16 2 18 8"/></g>'
      + '<path d="M60 116V22" stroke="#6b4a2a" stroke-width="4"/><path d="M62 24h80v50H62z" fill="#006a4e"/><circle cx="98" cy="49" r="16" fill="#f42a41"/>'
      + '<circle cx="222" cy="72" r="34" fill="#2b7fd0"/><path d="M204 56c8-6 18-4 20 4s-6 10-2 16-8 10-14 6-10-18-4-26zM232 50c10 0 18 6 20 16-6 2-10-4-16-2s-8-6-4-14z" fill="#f2d36b"/><path d="M182 72a40 40 0 0 0 80 0" stroke="#8a5a2a" stroke-width="4" fill="none"/><path d="M222 112v8" stroke="#8a5a2a" stroke-width="5"/>'
      + '<path d="M92 150h110l-14 16H106z" fill="#7a4524"/><path d="M118 150c4-16 50-16 56 0z" fill="#c98a4a"/><path d="M196 150l34-40" stroke="#5a3418" stroke-width="3"/>'
      + '<circle cx="104" cy="134" r="5" fill="#7a4524"/><path d="M104 139v11M104 142l10 6" stroke="#7a4524" stroke-width="3" stroke-linecap="round"/>'
      + '<path d="M20 176c30-6 50 4 80 0M220 178c30-6 60 4 90 0" stroke="#8fe0ee" stroke-width="2" fill="none"/>',
    religion: () => sky("#3b3a8f", "#1d2058", "gr") + '<g fill="#fff">' + [[30, 30], [60, 70], [280, 26], [250, 60], [296, 96], [20, 100], [150, 18]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="1.8"/>').join("") + '</g>'
      + '<path d="M90 190V90a70 70 0 0 1 140 0v100" fill="none" stroke="#d9a441" stroke-width="10"/><path d="M104 190V92a56 56 0 0 1 112 0v98z" fill="#2c2f7a"/>'
      + '<path d="M160 36v12" stroke="#d9a441" stroke-width="3"/><circle cx="160" cy="34" r="5" fill="none" stroke="#d9a441" stroke-width="3"/>'
      + '<path d="M140 56h40l-6 10h-28z" fill="#d9a441"/><rect x="142" y="66" width="36" height="44" rx="4" fill="#ffcf5c"/><path d="M146 70h28v36h-28z" fill="#fff1a8"/><path d="M160 76c6 8 6 18 0 24-6-6-6-16 0-24z" fill="#ff9d2e"/>'
      + '<path d="M136 110h48l-6 8h-36z" fill="#d9a441"/><circle cx="160" cy="88" r="40" fill="#ffd36b" opacity=".18"/>'
      + book(96, 142, 128, "#fbeccb", "#b98a3a")
      + '<g fill="#d9a441"><path d="M74 150c-8-16-6-34 6-46 4 18 2 32-6 46z"/><path d="M246 150c8-16 6-34-6-46-4 18-2 32 6 46z"/></g>',
    physics: () => sky("#4b6fd8", "#22398f", "gp") + '<g fill="none" stroke="#9fc1ff" stroke-width="2" opacity=".6"><path d="M0 150q20-20 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0"/><path d="M0 166q20-20 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0"/></g>'
      + '<path d="M150 30a34 34 0 0 1 20 62v14h-40V92a34 34 0 0 1 20-62z" fill="#ffe27a"/><rect x="132" y="108" width="36" height="14" rx="3" fill="#c3cbe0"/><path d="M142 72l8 12 8-12 8 12" stroke="#c98a14" stroke-width="3" fill="none"/>'
      + '<g stroke="#ffe27a" stroke-width="4" stroke-linecap="round"><path d="M150 14v-8M110 34l-6-6M190 34l6-6M98 66h-8M202 66h8"/></g>'
      + '<path d="M40 60v40a24 24 0 0 0 48 0V60h-16v40a8 8 0 0 1-16 0V60z" fill="#e8463f"/><rect x="40" y="60" width="16" height="12" fill="#e7ecf5"/><rect x="72" y="60" width="16" height="12" fill="#e7ecf5"/>'
      + '<circle cx="250" cy="76" r="8" fill="#ffd34d"/><ellipse cx="250" cy="76" rx="36" ry="13" fill="none" stroke="#fff" stroke-width="3"/><ellipse cx="250" cy="76" rx="36" ry="13" transform="rotate(60 250 76)" fill="none" stroke="#fff" stroke-width="3"/><ellipse cx="250" cy="76" rx="36" ry="13" transform="rotate(-60 250 76)" fill="none" stroke="#fff" stroke-width="3"/>',
    chemistry: () => sky("#9a6fd8", "#4f2f8f", "gc") + '<path d="M0 160h320v30H0z" fill="#3a2370"/>'
      + '<path d="M60 40h30M66 40v40l-26 60a10 10 0 0 0 9 14h52a10 10 0 0 0 9-14l-26-60V40" fill="#e9f6ff" fill-opacity=".85" stroke="#fff" stroke-width="3"/><path d="M48 124h54l10 18a8 8 0 0 1-7 12H45a8 8 0 0 1-7-12z" fill="#4fe0b4"/>'
      + '<rect x="150" y="70" width="34" height="84" rx="4" fill="#e9f6ff" fill-opacity=".85" stroke="#fff" stroke-width="3"/><rect x="153" y="110" width="28" height="41" fill="#ff8ab0"/>'
      + '<g fill="#fff" opacity=".85"><circle cx="76" cy="112" r="4"/><circle cx="86" cy="98" r="3"/><circle cx="166" cy="96" r="3"/><circle cx="172" cy="84" r="2"/></g>'
      + '<g stroke="#ffe27a" stroke-width="4"><path d="M236 60l28 18M264 78l-4 32M264 78l30-12"/></g><circle cx="236" cy="60" r="14" fill="#ff6a5c"/><circle cx="264" cy="78" r="16" fill="#ffd34d"/><circle cx="260" cy="112" r="11" fill="#5cc8ff"/><circle cx="294" cy="66" r="11" fill="#5cc8ff"/>',
    biology: () => sky("#7fcf6a", "#2f8a4a", "gbio") + '<path d="M0 150c60-20 120 10 180-6s100-10 140 0v46H0z" fill="#3f9a3c"/>'
      + '<path d="M40 150c0-60 40-100 100-110 0 64-40 104-100 110z" fill="#b8e986"/><path d="M40 150L130 54" stroke="#4f8a2a" stroke-width="4"/><path d="M70 120l-14-20M90 98l-18-22M104 82l-8-24M66 126l22 2M86 104l24 2" stroke="#4f8a2a" stroke-width="2.5"/>'
      + '<g stroke-width="5" fill="none"><path d="M200 30c40 20-40 50 0 70s-40 50 0 70" stroke="#ff6a8a"/><path d="M240 30c-40 20 40 50 0 70s40 50 0 70" stroke="#5cc8ff"/></g><g stroke="#fff" stroke-width="3">' + [44, 64, 86, 114, 134, 156].map((y) => '<path d="M' + (y % 3 ? 206 : 210) + ' ' + y + 'h' + (y % 3 ? 28 : 20) + '"/>').join("") + '</g>'
      + '<g transform="translate(280 52)"><path d="M0 0c-16-16-30-6-24 8s20 8 24-8zM0 0c16-16 30-6 24 8S4 16 0 0z" fill="#ffb84d"/><path d="M0 0c-10 10-20 18-12 24S0 10 0 0zM0 0c10 10 20 18 12 24S0 10 0 0z" fill="#ff8a3d"/><path d="M0-8v22" stroke="#4a2c1a" stroke-width="3"/></g>',
    ict: () => sky("#4a6a8a", "#1f3346", "gi") + '<g fill="#fff" opacity=".9"><path d="M210 52a18 18 0 0 1 34-6 14 14 0 0 1 20 14h-58a10 10 0 0 1 4-8z"/></g>'
      + '<rect x="70" y="50" width="150" height="96" rx="8" fill="#26394d" stroke="#9ad7ff" stroke-width="4"/><rect x="80" y="60" width="130" height="76" rx="3" fill="#0f1c29"/>'
      + '<g font-family="monospace" font-size="12" fill="#6ff0b8"><text x="90" y="80">&lt;html&gt;</text><text x="100" y="98">print("হ্যালো")</text><text x="90" y="116">&lt;/html&gt;</text></g>'
      + '<path d="M50 146h190l14 16H36z" fill="#9aa9b8"/>'
      + '<g fill="none" stroke="#ffd34d" stroke-width="4" stroke-linecap="round"><path d="M262 116a26 26 0 0 1 36 0M268 124a16 16 0 0 1 24 0"/></g><circle cx="280" cy="132" r="4" fill="#ffd34d"/>'
      + '<g stroke="#9ad7ff" stroke-width="2" opacity=".6"><path d="M20 30h30v20h20M30 170h40v-10h20"/></g><circle cx="20" cy="30" r="4" fill="#9ad7ff"/><circle cx="90" cy="160" r="4" fill="#9ad7ff"/>',
    highermath: () => sky("#4caf7a", "#1f6a48", "gh") + '<g stroke="#fff" stroke-opacity=".2">' + Array.from({ length: 16 }, (_, i) => '<path d="M' + (i * 20) + ' 0v190"/>').join("") + Array.from({ length: 10 }, (_, i) => '<path d="M0 ' + (i * 20) + 'h320"/>').join("") + '</g>'
      + '<path d="M30 160h260M60 180V20" stroke="#fff" stroke-width="3"/><path d="M60 160C100 40 150 40 180 100s60 60 100-60" stroke="#ffd34d" stroke-width="5" fill="none"/>'
      + '<text x="220" y="160" font-family="Georgia,serif" font-size="46" font-style="italic" fill="#fff" opacity=".9">∫</text><text x="246" y="152" font-family="Georgia,serif" font-size="18" fill="#fff" opacity=".9">dx</text>'
      + '<g transform="translate(110 110)" stroke="#e9eef5" stroke-width="5" stroke-linecap="round"><path d="M0-40l-16 52M0-40l16 52"/><circle cx="0" cy="-42" r="5" fill="#e9eef5"/></g>',
    agriculture: () => sky("#9ad7ff", "#e9f7ff", "ga") + '<circle cx="262" cy="44" r="22" fill="#ffd34d"/>'
      + '<path d="M0 110c60-14 120-6 180-10s100 0 140 6v84H0z" fill="#8bc34a"/>' + Array.from({ length: 7 }, (_, i) => '<path d="M' + (-40 + i * 60) + ' 190L' + (60 + i * 30) + ' 112" stroke="#6a9a2a" stroke-width="10"/>').join("")
      + '<g fill="#ffcf3f">' + [60, 120, 180, 240].map((x) => '<path d="M' + x + ' 104c-6-14-2-28 6-34 4 14 2 26-6 34z"/><path d="M' + (x + 6) + ' 104v-30" stroke="#a87a1a" stroke-width="2"/>').join("") + '</g>'
      + '<path d="M40 90l20-16 20 16z" fill="#c0392b"/><rect x="44" y="90" width="32" height="20" fill="#f5e1b0"/>',
    gscience: () => sky("#6fd6cf", "#1d7480", "gsc") + '<path d="M0 158c50-14 90 6 150-4s110-12 170 0v36H0z" fill="#3aa6b0"/><path d="M0 170c40-8 80 6 130-2s120-8 190 2v20H0z" fill="#1f8a96"/>'
      + '<g fill="#fff" opacity=".35"><circle cx="40" cy="32" r="3"/><circle cx="290" cy="40" r="2.5"/><circle cx="270" cy="150" r="3"/></g>'
      + '<path d="M70 52c14 22 28 38 28 56a28 28 0 0 1-56 0c0-18 14-34 28-56z" fill="#bfeeff" stroke="#fff" stroke-width="3"/><path d="M58 104a12 12 0 0 0 10 12" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M48 112c8 6 36 6 44 0" stroke="#5cc0e0" stroke-width="2" fill="none"/>'
      + '<path d="M160 136c-30-20-52-38-52-62a24 24 0 0 1 52-10 24 24 0 0 1 52 10c0 24-22 42-52 62z" fill="#ef4f5f"/><path d="M128 66a14 14 0 0 1 18-8" stroke="#ffb3ba" stroke-width="5" fill="none" stroke-linecap="round"/>'
      + '<path d="M96 92h40l8-18 12 34 10-26 6 10h52" stroke="#fff" stroke-width="4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>'
      + '<circle cx="256" cy="104" r="24" fill="#7fd36b"/><path d="M256 82c0-8 4-14 10-16" stroke="#6b4a2a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M258 76c6-8 16-8 20-4-6 6-14 8-20 4z" fill="#3f9a3c"/><ellipse cx="248" cy="96" rx="5" ry="8" fill="#fff" opacity=".4"/>'
      + '<rect x="226" y="134" width="60" height="10" rx="5" fill="#fff" opacity=".85"/><rect x="226" y="134" width="34" height="10" rx="5" fill="#ffd34d"/>',
    geography: () => sky("#9fe3d0", "#2a8f78", "ggeo") + '<circle cx="262" cy="40" r="16" fill="#ffd94d"/><ellipse cx="262" cy="40" rx="38" ry="12" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="4 4"/><circle cx="296" cy="46" r="5" fill="#3a8fe0"/>'
      + '<path d="M30 150l60-18 70 18 70-18 60 18v32l-60-14-70 14-70-14-60 14z" fill="#fff4d6"/><path d="M90 132v36M160 150v32M230 132v36" stroke="#d9c49a" stroke-width="2"/>'
      + '<path d="M40 162c20-10 40 4 50-6M100 156c20 8 40-10 55 2M170 166c20-8 30 6 55-4M236 152c16 6 26-4 46 4" stroke="#7cbf6a" stroke-width="2.5" fill="none"/><path d="M118 160c14-14 30 6 30-4" stroke="#4fa6e0" stroke-width="3" fill="none"/>'
      + '<path d="M200 150c0-10 8-16 14-16s14 6 14 16c0 10-14 24-14 24s-14-14-14-24z" fill="#e8463f"/><circle cx="214" cy="150" r="5" fill="#fff"/>'
      + '<circle cx="112" cy="78" r="44" fill="#2f86d6"/><g fill="none" stroke="#bfe0ff" stroke-width="1.5"><ellipse cx="112" cy="78" rx="44" ry="16"/><ellipse cx="112" cy="78" rx="18" ry="44"/><path d="M68 78h88M112 34v88"/></g>'
      + '<path d="M92 50c10-6 22-2 24 6s-8 10-4 18-10 12-18 6-12-22-2-30zM126 76c10-2 18 6 16 14s-12 12-16 4 0-16 0-18z" fill="#7fd36b"/>'
      + '<g transform="translate(212 92)"><circle r="22" fill="#fff" stroke="#2a6a5a" stroke-width="3"/><path d="M0-17l5 17-5 17-5-17z" fill="#e8463f"/><path d="M0 17l5-17h-10z" fill="#2a6a5a"/><text y="-24" text-anchor="middle" font-size="10" font-weight="700" fill="#fff" font-family="sans-serif">N</text></g>',
    history: () => sky("#ffd98a", "#d98a45", "ghis") + '<circle cx="66" cy="54" r="22" fill="#fff1b8"/>'
      + '<path d="M0 138h320v52H0z" fill="#e8b46a"/><path d="M0 138c60-6 120 4 180-2s100-4 140 2" stroke="#c98d48" stroke-width="3" fill="none"/>'
      + '<path d="M20 138l50-62 50 62z" fill="#d79a4a"/><path d="M70 76l50 62H70z" fill="#b97a33"/><path d="M96 138l30-36 30 36z" fill="#c98a3d"/><path d="M126 102l30 36h-30z" fill="#a86a2a"/>'
      + '<g stroke="#a86a2a" stroke-width="1.2" opacity=".6"><path d="M38 116h64M50 102h40M60 90h20"/></g>'
      + '<path d="M196 56h96l-48-24z" fill="#fff6e2"/><rect x="196" y="56" width="96" height="8" fill="#f1e2c2"/><g fill="#fff6e2">' + [204, 226, 248, 270].map((x) => '<rect x="' + x + '" y="66" width="12" height="66" rx="2"/>').join("") + '</g><g stroke="#e0cfa8" stroke-width="1.5">' + [207, 213, 229, 235, 251, 257, 273, 279].map((x) => '<path d="M' + x + ' 70v58"/>').join("") + '</g><rect x="190" y="132" width="108" height="8" fill="#f1e2c2"/>'
      + '<path d="M110 158h100v18H110z" fill="#f6e7c4"/><circle cx="110" cy="167" r="9" fill="#e0c690"/><circle cx="210" cy="167" r="9" fill="#e0c690"/><path d="M124 163h70M124 170h50" stroke="#a8814a" stroke-width="2" stroke-linecap="round"/>'
      + '<g fill="#b4452a"><rect x="14" y="160" width="20" height="10" rx="1"/><rect x="36" y="160" width="20" height="10" rx="1"/><rect x="25" y="149" width="20" height="10" rx="1"/><rect x="262" y="160" width="20" height="10" rx="1"/><rect x="284" y="160" width="20" height="10" rx="1"/><rect x="273" y="149" width="20" height="10" rx="1"/></g>',
    civics: () => sky("#a9c4f0", "#3d5fa6", "gciv") + '<path d="M0 150h320v40H0z" fill="#2f4a86"/>'
      + '<path d="M90 70a70 40 0 0 1 140 0z" fill="#f2f5fb"/><path d="M160 30v-14" stroke="#f2f5fb" stroke-width="3"/><path d="M160 16h16v10h-16z" fill="#006a4e"/><circle cx="168" cy="21" r="3" fill="#f42a41"/>'
      + '<rect x="80" y="70" width="160" height="10" fill="#dfe6f3"/><g fill="#f2f5fb">' + [88, 112, 136, 160, 184, 208, 226].map((x) => '<rect x="' + x + '" y="80" width="10" height="56" rx="1"/>').join("") + '</g><rect x="72" y="136" width="176" height="8" fill="#dfe6f3"/><rect x="64" y="144" width="192" height="8" fill="#c9d4ea"/>'
      + '<g transform="translate(40 64)"><path d="M0 0v58M-12 58h24" stroke="#ffd34d" stroke-width="4" stroke-linecap="round"/><path d="M-22 10h44" stroke="#ffd34d" stroke-width="4" stroke-linecap="round"/><path d="M-22 10l-10 22h20zM22 10l-10 22h20z" fill="none" stroke="#ffd34d" stroke-width="2"/><path d="M-32 32a10 6 0 0 0 20 0zM12 32a10 6 0 0 0 20 0z" fill="#ffd34d"/></g>'
      + '<g transform="translate(262 110)"><rect x="-22" y="-4" width="44" height="34" rx="3" fill="#fff"/><rect x="-10" y="-6" width="20" height="4" rx="2" fill="#2f4a86"/><path d="M-6-22h18v18h-18z" fill="#ffe9a8" transform="rotate(-8)"/><path d="M-2-14l4 4 8-8" stroke="#1f8a4a" stroke-width="2.5" fill="none" transform="rotate(-8)"/><text y="20" text-anchor="middle" font-size="9" font-weight="700" fill="#2f4a86" font-family="sans-serif">VOTE</text></g>',
    economics: () => sky("#ffe7a3", "#e9a23f", "geco") + '<rect x="28" y="26" width="168" height="128" rx="10" fill="#fffaf0"/><path d="M50 40v96h132" stroke="#5a4a2a" stroke-width="3" fill="none" stroke-linecap="round"/>'
      + '<path d="M62 52l108 76" stroke="#2f86d6" stroke-width="5" stroke-linecap="round"/><path d="M62 128l108-76" stroke="#e8463f" stroke-width="5" stroke-linecap="round"/><circle cx="116" cy="90" r="7" fill="#1f8a4a" stroke="#fff" stroke-width="3"/>'
      + '<path d="M116 97v39M50 90h59" stroke="#1f8a4a" stroke-width="2" stroke-dasharray="4 4"/><text x="174" y="132" font-size="14" font-weight="700" fill="#2f86d6" font-family="sans-serif">D</text><text x="174" y="56" font-size="14" font-weight="700" fill="#e8463f" font-family="sans-serif">S</text>'
      + '<g>' + [0, 1, 2, 3, 4].map((i) => '<ellipse cx="252" cy="' + (150 - i * 12) + '" rx="30" ry="9" fill="#f6c443" stroke="#c98d1c" stroke-width="2"/>').join("") + '<ellipse cx="252" cy="102" rx="30" ry="9" fill="#ffd96b" stroke="#c98d1c" stroke-width="2"/><text x="252" y="107" text-anchor="middle" font-size="13" font-weight="700" fill="#a86a10" font-family="sans-serif">৳</text></g>'
      + '<g>' + [0, 1, 2].map((i) => '<ellipse cx="292" cy="' + (156 - i * 12) + '" rx="18" ry="6" fill="#f6c443" stroke="#c98d1c" stroke-width="2"/>').join("") + '</g>'
      + '<path d="M222 44l24-14 24 14v8h-48z" fill="#e8463f"/><path d="M222 52h48v26h-48z" fill="#fff"/><path d="M234 60h10v18h-10z" fill="#7a4524"/><path d="M252 60h12v8h-12z" fill="#9fd7ff"/>',
    accounting: () => sky("#c3dcf5", "#4b7bb0", "gacc") + '<path d="M40 52h120v108H40z" fill="#fffdf6"/><path d="M160 52h120v108H160z" fill="#fbf6e6"/><path d="M160 50v112" stroke="#c9b48a" stroke-width="3"/><path d="M36 160h248v6H36z" fill="#3a5f8a"/>'
      + '<text x="100" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#2f5f9a">ডেবিট</text><text x="220" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#c0392b">ক্রেডিট</text>'
      + '<g stroke="#c9d6e8" stroke-width="1.5">' + [84, 100, 116, 132, 148].map((y) => '<path d="M50 ' + y + 'h100M170 ' + y + 'h100"/>').join("") + '</g><path d="M120 78v76M240 78v76" stroke="#e8b4b0" stroke-width="1.5"/>'
      + '<g fill="#4a5a70" font-size="10" font-family="sans-serif"><text x="128" y="96">500</text><text x="128" y="112">250</text><text x="248" y="96">500</text><text x="248" y="112">250</text></g><path d="M56 96h50M56 112h40M176 96h50M176 112h44" stroke="#8aa0bc" stroke-width="2" stroke-linecap="round"/>'
      + '<g transform="translate(254 118) rotate(10)"><rect width="46" height="60" rx="6" fill="#33475e"/><rect x="6" y="6" width="34" height="14" rx="2" fill="#bff0c8"/><g fill="#fff">' + [0, 1, 2].map((r) => [0, 1, 2].map((c) => '<rect x="' + (7 + c * 12) + '" y="' + (25 + r * 11) + '" width="8" height="7" rx="1.5"/>').join("")).join("") + '</g></g>'
      + '<g transform="translate(32 40)"><path d="M0 0v34M-10 34h20" stroke="#ffd34d" stroke-width="3" stroke-linecap="round"/><path d="M-16 6h32" stroke="#ffd34d" stroke-width="3" stroke-linecap="round"/><path d="M-22 22a7 4 0 0 0 14 0zM8 22a7 4 0 0 0 14 0z" fill="#ffd34d"/></g>',
    finance: () => sky("#b4ecc4", "#2f8f5e", "gfin") + '<path d="M0 160h320v30H0z" fill="#1f6a44"/>'
      + '<path d="M40 70l60-30 60 30z" fill="#fff"/><rect x="40" y="70" width="120" height="8" fill="#e6f2ea"/><g fill="#fff">' + [48, 72, 96, 120, 144].map((x) => '<rect x="' + x + '" y="80" width="10" height="64" rx="1"/>').join("") + '</g><rect x="34" y="144" width="132" height="8" fill="#e6f2ea"/><rect x="28" y="152" width="144" height="8" fill="#cfe6d7"/><circle cx="100" cy="58" r="8" fill="#2f8f5e"/><text x="100" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#fff" font-family="sans-serif">৳</text>'
      + '<g>' + [[190, 120, 40], [214, 104, 56], [238, 84, 76], [262, 62, 98]].map(([x, y, h]) => '<rect x="' + x + '" y="' + y + '" width="18" height="' + h + '" rx="2" fill="#ffd34d"/>').join("") + '</g>'
      + '<path d="M186 112l26-18 22 10 46-44" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M268 56l16-2-2 16z" fill="#fff"/>'
      + '<g transform="translate(300 138)"><circle r="14" fill="#f6c443" stroke="#c98d1c" stroke-width="2"/><text y="5" text-anchor="middle" font-size="13" font-weight="700" fill="#a86a10" font-family="sans-serif">৳</text></g>',
    business: () => sky("#ffc08a", "#e2633e", "gbus") + '<path d="M0 162h320v28H0z" fill="#8a3a22"/>'
      + '<rect x="60" y="74" width="150" height="88" fill="#fff6e8"/><path d="M52 58h166l-8 18H60z" fill="#7a2f1c"/>'
      + '<g>' + [0, 1, 2, 3, 4, 5].map((i) => '<path d="M' + (60 + i * 25) + ' 76h25v14a12.5 8 0 0 1-25 0z" fill="' + (i % 2 ? "#fff" : "#2f9e7a") + '"/>').join("") + '</g>'
      + '<rect x="74" y="108" width="54" height="54" fill="#9fd7ff" stroke="#7a2f1c" stroke-width="3"/><path d="M101 108v54M74 135h54" stroke="#7a2f1c" stroke-width="2"/><rect x="146" y="104" width="44" height="58" fill="#b4562e"/><circle cx="182" cy="134" r="3" fill="#ffd34d"/>'
      + '<g transform="translate(86 120)"><rect width="10" height="12" rx="2" fill="#ff7a59"/><rect x="14" y="4" width="10" height="8" rx="2" fill="#ffd34d"/></g>'
      + '<g transform="translate(258 70)"><circle r="26" fill="#fff3a8" opacity=".5"/><path d="M0-20a16 16 0 0 1 10 28v6h-20v-6A16 16 0 0 1 0-20z" fill="#ffd34d"/><rect x="-10" y="14" width="20" height="7" rx="2" fill="#7a2f1c"/><path d="M-5 0l5 6 5-6" stroke="#c98a14" stroke-width="2" fill="none"/><g stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M0-30v-6M-22-22l-5-5M22-22l5-5M-30 0h-6M30 0h6"/></g></g>'
      + '<g transform="translate(250 130)"><rect x="-18" y="-4" width="36" height="28" rx="3" fill="#d9a066"/><path d="M-18 6h36M0-4v28" stroke="#a8743c" stroke-width="2"/></g><path d="M226 150l12-10M282 150l-12-10" stroke="#fff" stroke-width="2" stroke-dasharray="3 3"/>',
    book: () => sky("#7a8aa6", "#3c4a63", "gk") + book(70, 80, 180, "#fff4dc", "#c9925a")
  };
  PB.coverArt = function (subjectId) {
    const base = String(subjectId).replace(/\d+$/, "");
    const draw = art[base] || art.book;
    return '<svg viewBox="0 0 320 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' + draw().replace(/id="(g[a-z]+)"/g, 'id="$1-' + subjectId + '"').replace(/url\(#(g[a-z]+)\)/g, 'url(#$1-' + subjectId + ')') + '</svg>';
  };
  PB.bigCover = function (subjectId, footer, href, button) {
    const [deep] = PB.bookStyle(subjectId);
    const subject = (typeof SUBJECTS !== "undefined" && SUBJECTS[subjectId]?.name) || subjectId;
    const live = Boolean(href || button);
    const tag = button ? "button" : href ? "a" : "div";
    const attrs = button ? ' type="button" data-subject="' + PB.escape(subjectId) + '" aria-pressed="false"' : href ? ' href="' + PB.escape(href) + '"' : "";
    return '<' + tag + ' class="art-book' + (live ? "" : " is-soon") + '" style="--book:' + deep + '"' + attrs + '>'
      + '<span class="art-book-title">' + PB.escape(subject) + '</span>'
      + '<span class="art-book-pic">' + PB.coverArt(subjectId) + '</span>'
      + '<span class="art-book-foot"><span>' + PB.escape(footer) + '</span>' + (live ? '<span class="art-book-go" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 12h8M13 8l4 4-4 4"/></svg></span>' : "") + '</span></' + tag + '>';
  };
})();

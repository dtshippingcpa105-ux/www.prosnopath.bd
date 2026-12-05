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

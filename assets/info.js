// তথ্যকেন্দ্র: সর্বশেষ নোটিশের ফিতা, যাচাইয়ের সিল, সময়রেখা ও কাউন্টডাউন, নোটিশ বোর্ড আর দরকারি সরকারি লিংক
(() => {
  const board = document.querySelector("[data-notices]");
  const linksBox = document.querySelector("[data-links]");
  if (!board || !window.INFO_NOTICES) return;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const bn = (n) => String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);
  const months = ["জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"];
  const shortM = ["জানু", "ফেব্রু", "মার্চ", "এপ্রি", "মে", "জুন", "জুলা", "আগ", "সেপ্টে", "অক্টো", "নভে", "ডিসে"];
  const fmt = (d) => { const [y, m, day] = d.split("-").map(Number); return bn(day) + " " + months[m - 1] + " " + bn(y); };
  const fmtShort = (d) => { const [, m, day] = d.split("-").map(Number); return bn(day) + " " + shortM[m - 1]; };
  const DAY = 86400000;
  const dayNum = (d) => Math.round(Date.parse(d + "T00:00:00Z") / DAY);
  const isoOf = (n) => new Date(n * DAY).toISOString().slice(0, 10);
  const today = new Date(Date.now() + 6 * 3600000).toISOString().slice(0, 10);
  const todayN = dayNum(today);
  const AUD = { all: "সবার জন্য", s: "শিক্ষার্থী", p: "অভিভাবক", t: "শিক্ষক" };
  const params = new URLSearchParams(location.search);
  let aud = AUD[params.get("for")] ? params.get("for") : "all";
  const tabs = document.querySelector("[data-aud-tabs]");
  const sorted = window.INFO_NOTICES.slice().sort((a, b) => b.date.localeCompare(a.date));
  const idOf = (n) => "n-" + n.date + "-" + window.INFO_NOTICES.indexOf(n);
  const isCurrent = (n) => !n.until || n.until >= today;

  // সর্বশেষ নোটিশের ফিতা
  const ticker = document.querySelector("[data-ticker]");
  const latest = sorted.filter(isCurrent).slice(0, 3);
  if (ticker && latest.length) {
    const items = (hidden) => latest.map((n) => '<a href="#' + idOf(n) + '"' + (hidden ? ' tabindex="-1" aria-hidden="true"' : "") + ">" + esc(n.title) + "</a>").join("");
    ticker.querySelector("[data-ticker-track]").innerHTML = '<div class="info-ticker-set">' + items(false) + '</div><div class="info-ticker-set" aria-hidden="true">' + items(true) + "</div>";
    ticker.hidden = false;
  }

  // যাচাইয়ের সিল
  const stampBox = document.querySelector("[data-stamp]");
  if (stampBox && window.INFO_CHECKED) {
    const parts = window.INFO_CHECKED.split(" ");
    const d = parts.shift();
    stampBox.innerHTML = '<span class="info-ink"></span><svg class="info-stamp" viewBox="0 0 220 220" width="200" height="200"><defs>'
      + '<filter id="stampRough"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.2"/></filter>'
      + '<path id="stampTop" d="M 30 110 A 80 80 0 0 1 190 110"/><path id="stampBot" d="M 36 118 A 74 74 0 0 0 184 118"/></defs>'
      + '<g filter="url(#stampRough)" fill="none" stroke="currentColor"><circle cx="110" cy="110" r="102" stroke-width="5"/><circle cx="110" cy="110" r="92" stroke-width="1.6"/><circle cx="110" cy="110" r="58" stroke-width="1.6"/>'
      + '<g fill="currentColor" stroke="none" text-anchor="middle"><text font-size="17" font-weight="700"><textPath href="#stampTop" startOffset="50%">সরকারি সূত্রে যাচাইকৃত</textPath></text>'
      + '<text font-size="15" font-weight="600"><textPath href="#stampBot" startOffset="50%">প্রশ্নপাঠ তথ্যকেন্দ্র</textPath></text>'
      + '<text x="110" y="104" font-size="30" font-weight="700">' + esc(d) + '</text><text x="110" y="128" font-size="15" font-weight="600">' + esc(parts.join(" ")) + "</text></g></g></svg>";
  }

  // সময়রেখা: আজকের ১৪ দিন আগে থেকে ২৬ দিন পর পর্যন্ত
  const ahead = document.querySelector("[data-ahead]");
  if (ahead) {
    const start = todayN - 14, end = todayN + 26, span = end - start;
    const pct = (n) => ((n - start) / span * 100).toFixed(2) + "%";
    const pastSeen = new Set();
    const past = sorted.filter((n) => { const k = dayNum(n.date); if (k < start || k >= todayN || pastSeen.has(k)) return false; pastSeen.add(k); return true; });
    const future = (window.INFO_EVENTS || []).filter((e) => { const k = dayNum(e.date); return k > todayN && k <= end; }).sort((a, b) => a.date.localeCompare(b.date));
    if (past.length || future.length) {
      let html = '<div class="info-tl-base"></div><div class="info-tl-fill" style="width:' + pct(todayN) + '"></div>';
      past.forEach((n, i) => { html += '<span class="info-tl-dot is-past" style="left:' + pct(dayNum(n.date)) + ";animation-delay:" + (1.3 + i * .12).toFixed(2) + 's" title="' + esc(fmtShort(n.date) + ": " + n.title) + '"></span>'; });
      future.forEach((e, i) => {
        const x = pct(dayNum(e.date));
        html += '<span class="info-tl-dot is-future" style="left:' + x + ";animation-delay:" + (1.6 + i * .15).toFixed(2) + 's"></span>'
          + '<span class="info-tl-label is-future' + (i % 2 ? " is-up" : "") + '" style="left:' + x + '">' + esc(fmtShort(e.date) + ": " + e.label) + "</span>";
      });
      html += '<span class="info-tl-dot is-today" style="left:' + pct(todayN) + '"></span><span class="info-tl-label is-today" style="left:' + pct(todayN) + '">আজ, ' + esc(fmtShort(today)) + "</span>";
      if (past.length) html += '<span class="info-tl-label is-past" style="left:' + pct(dayNum(past[past.length - 1].date) + (dayNum(past[0].date) - dayNum(past[past.length - 1].date)) / 2) + '">আগের নোটিশ: ' + esc(fmtShort(past[past.length - 1].date)) + (past.length > 1 ? "–" + esc(fmtShort(past[0].date)) : "") + "</span>";
      if (window.INFO_PENDING) html += '<span class="info-tl-pending"></span><span class="info-tl-label is-pending">' + esc(window.INFO_PENDING) + "</span>";
      const ticks = [start].map((k) => "<span>" + esc(fmtShort(isoOf(k))) + "</span>").join("");
      html += '<div class="info-tl-axis">' + ticks + "</div>";
      ahead.querySelector("[data-tl]").innerHTML = html;
      const rows = past.slice().reverse().map((n) => ["past", n.date, n.title])
        .concat([["today", today, "আজ"]], future.map((e) => ["future", e.date, e.label]));
      if (window.INFO_PENDING) rows.push(["pending", "", window.INFO_PENDING]);
      ahead.querySelector("[data-tl-list]").innerHTML = rows.map(([k, d, t], i) => '<li class="is-' + k + '" style="animation-delay:' + (0.9 + i * .1).toFixed(2) + 's"><span class="info-tl-d">' + (d ? esc(fmtShort(d)) : "শিগগির") + "</span><span>" + esc(t) + "</span></li>").join("");
      ahead.hidden = false;
    }
    const next = (window.INFO_EVENTS || []).filter((e) => e.countdown && dayNum(e.date) >= todayN).sort((a, b) => a.date.localeCompare(b.date))[0];
    const countBox = ahead.querySelector("[data-count]");
    if (next && countBox) {
      const left = dayNum(next.date) - todayN;
      countBox.innerHTML = '<p class="info-count-lead">' + esc(next.lead || next.label) + "</p>"
        + '<p class="info-count-num">' + (left ? '<span class="info-count-big">' + bn(left) + '</span><span>দিন বাকি</span>' : '<span class="info-count-today">আজ থেকে শুরু</span>') + "</p>"
        + (next.text ? "<p>" + esc(next.text) + "</p>" : "")
        + (next.url ? '<a href="' + esc(next.url) + '" target="_blank" rel="noopener">মূল বিজ্ঞপ্তি দেখুন<span class="sr-only"> (নতুন ট্যাবে, সরকারি সাইট)</span></a>' : "");
      countBox.hidden = false;
      ahead.hidden = false;
    }
  }

  // নোটিশ বোর্ড
  function card(n, old, i) {
    const fresh = !old && todayN - dayNum(n.date) <= 3;
    return '<article class="notice-card' + (old ? " is-old" : "") + '" id="' + idOf(n) + '" style="animation-delay:' + (i * 0.06).toFixed(2) + 's">'
      + '<p class="notice-head"><span class="notice-org">' + esc(n.source) + '</span><time datetime="' + n.date + '">' + fmt(n.date) + "</time></p>"
      + '<div class="notice-body"><span class="notice-cat">' + esc(n.cat) + "</span>"
      + "<h3>" + esc(n.title) + "</h3><p>" + esc(n.summary) + "</p>"
      + '<p class="notice-foot"><a class="btn btn-secondary" href="' + esc(n.url) + '" target="_blank" rel="noopener">মূল বিজ্ঞপ্তি দেখুন<span class="sr-only"> (নতুন ট্যাবে, সরকারি সাইট)</span></a><span class="notice-for">' + n.aud.map((a) => AUD[a]).join(" · ") + "</span></p></div>"
      + (fresh ? '<span class="notice-seal">নতুন</span>' : "") + "</article>";
  }
  function render() {
    for (const b of tabs.querySelectorAll("button")) b.setAttribute("aria-pressed", String(b.dataset.aud === aud));
    const list = sorted.filter((n) => aud === "all" || n.aud.includes(aud));
    const current = list.filter(isCurrent);
    const old = list.filter((n) => !isCurrent(n));
    board.innerHTML = (current.length ? current.map((n, i) => card(n, false, i)).join("") : '<p class="status-box">এই মুহূর্তে নতুন কোনো নোটিশ নেই।</p>')
      + (old.length ? '<details class="notice-old"><summary>পুরোনো নোটিশ (' + bn(old.length) + "টি)</summary>" + old.map((n) => card(n, true, 0)).join("") + "</details>" : "");
  }
  tabs.addEventListener("click", (event) => {
    const b = event.target.closest("button[data-aud]");
    if (!b) return;
    aud = b.dataset.aud;
    history.replaceState(null, "", aud === "all" ? location.pathname : "?for=" + aud);
    render();
  });
  render();
  document.querySelectorAll("[data-checked]").forEach((el) => { el.textContent = window.INFO_CHECKED; });

  // দরকারি সরকারি সাইট, প্রতিটির পাশে নিজেদের আঁকা ছোট প্রতীক
  const ICON = {
    "nctb.gov.bd": "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21V5M8 7h7",
    "educationboardresults.gov.bd": "M8 3h8v6a4 4 0 0 1-8 0zM12 13v4M8 21h8M10 17h4",
    "bmeb.gov.bd": "M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6",
    "dme.gov.bd": "M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6",
    "estipend.pmeat.gov.bd": "M12 4c4 0 7 1.3 7 3s-3 3-7 3-7-1.3-7-3 3-3 7-3zM5 7v5c0 1.7 3 3 7 3s7-1.3 7-3V7M5 12v5c0 1.7 3 3 7 3s7-1.3 7-3v-5",
    "muktopaath.gov.bd": "M4 5h16v12H4zM10 9l4 2-4 2zM8 21h8",
    "dshe.gov.bd": "M3 10l9-6 9 6M5 10v10h14V10M10 20v-5h4v5",
    "dpe.gov.bd": "M4 19l4-12 4 12M5.5 15h5M15 7h3a2 2 0 0 1 0 4h-3zM15 11h3.5a2 2 0 0 1 0 4H15z",
    "shed.gov.bd": "M6 3h9l4 4v8M6 3v18h7M15 3v4h4M17 16a3 3 0 1 1 0 6 3 3 0 0 1 0-6z",
    "teachers.gov.bd": "M3 4h18v11H3zM8 21l2-6M16 21l-2-6M7 9h6",
    "bpsc.gov.bd": "M3 8h18v11H3zM9 8V5h6v3M3 13h18",
    "ntrca.gov.bd": "M4 4h16v12H4zM8 8h8M8 11h5M14 16l1 5 2-1.5 2 1.5 1-5",
    "alljobs.teletalk.com.bd": "M6 3h12v18H6zM9 8h6M9 12h6M9 16h3",
    "nsda.gov.bd": "M14 6a4 4 0 0 0 5 5l-8 8a2 2 0 0 1-3-3l8-8a4 4 0 0 1-2-2z"
  };
  const FALLBACK = "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18";
  if (linksBox) {
    linksBox.innerHTML = window.INFO_LINKS.map((g) => '<section class="info-links-group"><h3>' + esc(g.group) + "</h3><ul>"
      + g.items.map(([name, url, what]) => {
        const host = url.replace(/^https:\/\//, "").replace(/\/.*$/, "");
        return '<li><a href="' + esc(url) + '" target="_blank" rel="noopener"><span class="info-link-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="' + (ICON[host] || FALLBACK) + '"/></svg></span>'
          + '<span class="info-link-text"><strong>' + esc(name) + '</strong><span class="info-host">' + esc(host) + "</span><span class=\"info-link-what\">" + esc(what) + "</span></span></a></li>";
      }).join("")
      + "</ul></section>").join("");
  }
})();

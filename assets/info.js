// তথ্যকেন্দ্র: নোটিশ বোর্ড (শিক্ষার্থী/অভিভাবক/শিক্ষক) ও দরকারি সরকারি লিংক
(() => {
  const board = document.querySelector("[data-notices]");
  const linksBox = document.querySelector("[data-links]");
  if (!board || !window.INFO_NOTICES) return;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const bn = (n) => String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);
  const months = ["জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"];
  const fmt = (d) => { const [y, m, day] = d.split("-").map(Number); return bn(day) + " " + months[m - 1] + " " + bn(y); };
  const today = new Date(Date.now() + 6 * 3600000).toISOString().slice(0, 10);
  const AUD = { all: "সবার জন্য", s: "শিক্ষার্থী", p: "অভিভাবক", t: "শিক্ষক" };
  const params = new URLSearchParams(location.search);
  let aud = AUD[params.get("for")] ? params.get("for") : "all";
  const tabs = document.querySelector("[data-aud-tabs]");

  function card(n, old) {
    return '<article class="notice-card' + (old ? " is-old" : "") + '"><p class="notice-meta"><span class="notice-cat">' + esc(n.cat) + '</span><time datetime="' + n.date + '">' + fmt(n.date) + '</time></p>'
      + '<h3>' + esc(n.title) + '</h3><p>' + esc(n.summary) + '</p>'
      + '<p class="notice-foot"><span>সূত্র: ' + esc(n.source) + '</span><span class="notice-for">' + n.aud.map((a) => AUD[a]).join(" · ") + '</span></p>'
      + '<a class="btn btn-secondary" href="' + esc(n.url) + '" target="_blank" rel="noopener">মূল বিজ্ঞপ্তি দেখুন<span class="sr-only"> (নতুন ট্যাবে, সরকারি সাইট)</span></a></article>';
  }
  function render() {
    for (const b of tabs.querySelectorAll("button")) b.setAttribute("aria-pressed", String(b.dataset.aud === aud));
    const list = window.INFO_NOTICES.filter((n) => aud === "all" || n.aud.includes(aud)).sort((a, b) => b.date.localeCompare(a.date));
    const current = list.filter((n) => !n.until || n.until >= today);
    const old = list.filter((n) => n.until && n.until < today);
    board.innerHTML = (current.length ? current.map((n) => card(n, false)).join("") : '<p class="status-box">এই মুহূর্তে নতুন কোনো নোটিশ নেই।</p>')
      + (old.length ? '<details class="notice-old"><summary>পুরোনো নোটিশ (' + bn(old.length) + 'টি)</summary>' + old.map((n) => card(n, true)).join("") + '</details>' : "");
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
  if (linksBox) {
    linksBox.innerHTML = window.INFO_LINKS.map((g) => '<section class="info-links-group"><h3>' + esc(g.group) + '</h3><ul>'
      + g.items.map(([name, url, what]) => '<li><a href="' + esc(url) + '" target="_blank" rel="noopener"><strong>' + esc(name) + '</strong><span class="info-host">' + esc(url.replace(/^https:\/\//, "")) + '</span></a><span>' + esc(what) + '</span></li>').join("")
      + '</ul></section>').join("");
  }
})();

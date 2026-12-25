// ক্যারিয়ার কর্নার · নিয়োগ বোর্ড: রেলস্টেশনের প্রস্থান-বোর্ডের ধাঁচে চলমান বিজ্ঞপ্তি, শেষ তারিখের ক্যালেন্ডার
// এবং শিক্ষার্থীর নিজের পরীক্ষার টিকিট (শুধু এই ব্রাউজারে সংরক্ষিত)।
(function () {
  "use strict";
  const root = document.querySelector("[data-jb]");
  if (!root || !window.JOBS) return;

  const BN = "০১২৩৪৫৬৭৮৯";
  const bn = (v) => String(v).replace(/\d/g, (d) => BN[d]);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const MONTHS = ["জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"];
  const DAYS = ["রবি", "সোম", "মঙ্গল", "বুধ", "বৃহস্পতি", "শুক্র", "শনি"];
  const DAY_MS = 86400000;
  const at = (s) => new Date(s + ":00+06:00").getTime();
  // ঢাকার ঘড়ি অনুযায়ী তারিখের অংশ
  const dhaka = (t) => { const d = new Date(t + 6 * 3600000); return { y: d.getUTCFullYear(), m: d.getUTCMonth(), d: d.getUTCDate(), w: d.getUTCDay(), h: d.getUTCHours(), mi: d.getUTCMinutes(), s: d.getUTCSeconds() }; };
  const dayKey = (t) => { const p = dhaka(t); return p.y * 10000 + (p.m + 1) * 100 + p.d; };
  const fmtDate = (t) => { const p = dhaka(t); return bn(p.d) + " " + MONTHS[p.m] + " " + bn(p.y); };
  const fmtTime = (t) => { const p = dhaka(t); let h = p.h % 12 || 12; const part = p.h < 12 ? "সকাল" : p.h < 16 ? "দুপুর" : p.h < 18 ? "বিকেল" : "রাত"; return part + " " + bn(h) + ":" + bn(String(p.mi).padStart(2, "0")); };
  const host = (u) => u.replace(/^https?:\/\//, "").replace(/\/.*$/, "");

  const KEY = "proshnopath-jobboard-v1";
  const store = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })();
  store.tickets = Array.isArray(store.tickets) ? store.tickets : [];
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch { /* না রাখতে পারলেও পাতা চলবে */ } };

  const jobs = window.JOBS.map((j) => ({ ...j, s: j.start ? at(j.start) : null, e: at(j.end) })).sort((a, b) => a.e - b.e);
  let filter = "all";
  let pick = null; // ক্যালেন্ডারে বাছাই করা দিন

  function state(j, now) {
    if (now > j.e) return { k: "gone", t: "ছেড়ে গেছে" };
    if (j.s && now < j.s) return { k: "soon", t: "আবেদন শুরু হয়নি" };
    if (j.e - now <= 3 * DAY_MS) return { k: "last", t: "শেষ ডাক" };
    return { k: "open", t: "আবেদন চলছে" };
  }
  // ফ্ল্যাপ-অক্ষরে বাকি সময়
  function flaps(j, now) {
    const left = j.e - now;
    if (left <= 0) return '<span class="jb-flaps is-done" aria-label="সময় শেষ"><i>০</i><i>০</i></span>';
    let n, unit;
    if (left >= DAY_MS) { n = Math.floor(left / DAY_MS); unit = "দিন"; } else { n = Math.max(1, Math.floor(left / 3600000)); unit = "ঘণ্টা"; }
    const digits = bn(String(n).padStart(2, "0")).split("");
    return '<span class="jb-flaps" aria-label="বাকি ' + bn(n) + " " + unit + '">' + digits.map((d) => "<i>" + d + "</i>").join("") + "<b>" + unit + "</b></span>";
  }

  function row(j, now) {
    const st = state(j, now);
    const links = '<a class="jb-go" href="' + esc(j.site) + '" target="_blank" rel="noopener">' + esc(host(j.site)) + "</a>"
      + (j.pdf ? ' <a class="jb-pdf" href="' + esc(j.pdf) + '" target="_blank" rel="noopener">বিজ্ঞপ্তি</a>' : "");
    return '<tr class="jb-row is-' + st.k + '" data-k="' + st.k + '">'
      + '<td class="jb-when"><b>' + fmtDate(j.e) + "</b><small>" + fmtTime(j.e) + " পর্যন্ত</small>"
      + (j.s ? '<small class="jb-start">শুরু ' + fmtDate(j.s) + "</small>" : "") + "</td>"
      + '<th scope="row" class="jb-org"><span class="jb-code">' + esc(j.code) + "</span>" + esc(j.org)
      + "<small>" + esc(j.kind) + (j.ref ? " · " + esc(j.ref) : "") + (j.note ? " · " + esc(j.note) : "") + "</small></th>"
      + '<td class="jb-plat">' + links + "</td>"
      + '<td class="jb-left">' + flaps(j, now) + "</td>"
      + '<td class="jb-state"><span class="jb-lamp" aria-hidden="true"></span>' + st.t + "</td></tr>";
  }

  function board(now) {
    const live = jobs.filter((j) => now <= j.e);
    const shown = live.filter((j) => {
      const k = state(j, now).k;
      if (filter === "week") return j.e - now <= 7 * DAY_MS;
      if (filter === "open") return k === "open" || k === "last";
      if (filter === "soon") return k === "soon";
      return true;
    });
    const gone = jobs.filter((j) => now > j.e).sort((a, b) => b.e - a.e);
    return '<div class="jb-board" role="region" aria-labelledby="jbBoardH" tabindex="0">'
      + '<div class="jb-board-top"><h2 id="jbBoardH">প্রস্থান বোর্ড</h2><p>যে বিজ্ঞপ্তির সময় আগে ফুরোবে, সেটি ওপরে।</p></div>'
      + '<table class="jb-table"><caption class="sr-only">চলমান নিয়োগ বিজ্ঞপ্তি, শেষ তারিখের ক্রমে</caption>'
      + '<thead><tr><th scope="col">শেষ সময়</th><th scope="col">প্রতিষ্ঠান</th><th scope="col">আবেদনের প্ল্যাটফর্ম</th><th scope="col">বাকি</th><th scope="col">অবস্থা</th></tr></thead>'
      + "<tbody>" + (shown.length ? shown.map((j) => row(j, now)).join("") : '<tr><td colspan="5" class="jb-empty">এই বাছাইয়ে এখন কোনো বিজ্ঞপ্তি নেই। ওপরের ‘সব’ চাপো।</td></tr>') + "</tbody></table></div>"
      + (gone.length ? '<details class="jb-gone"><summary>ছেড়ে গেছে (' + bn(gone.length) + "টি)</summary><ul>"
        + gone.map((j) => "<li><b>" + esc(j.org) + "</b> — শেষ হয়েছে " + fmtDate(j.e) + "</li>").join("") + "</ul></details>" : "");
  }

  function calendar(now) {
    const live = jobs.filter((j) => now <= j.e);
    const marks = {};
    live.forEach((j) => { (marks[dayKey(j.e)] ??= []).push({ t: "শেষ", j }); if (j.s && j.s > now) (marks[dayKey(j.s)] ??= []).push({ t: "শুরু", j }); });
    store.tickets.forEach((tk) => { const t = at(tk.date + "T10:00"); if (t >= now - DAY_MS) (marks[dayKey(t)] ??= []).push({ t: "আমার পরীক্ষা", tk }); });
    const today = dhaka(now);
    const months = [[today.y, today.m], today.m === 11 ? [today.y + 1, 0] : [today.y, today.m + 1]];
    const grid = months.map(([y, m]) => {
      const first = new Date(Date.UTC(y, m, 1)).getUTCDay();
      const days = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
      let cells = "";
      for (let i = 0; i < first; i++) cells += '<span class="jb-cell is-blank" aria-hidden="true"></span>';
      for (let d = 1; d <= days; d++) {
        const key = y * 10000 + (m + 1) * 100 + d;
        const mk = marks[key] || [];
        const isToday = key === dayKey(now);
        const cls = "jb-cell" + (isToday ? " is-today" : "") + (mk.length ? " has-mark" : "") + (mk.some((x) => x.tk) ? " has-mine" : "") + (pick === key ? " is-picked" : "");
        const label = bn(d) + " " + MONTHS[m] + (mk.length ? ", " + bn(mk.length) + "টি ঘটনা" : "") + (isToday ? ", আজ" : "");
        cells += mk.length
          ? '<button type="button" class="' + cls + '" data-day="' + key + '" aria-label="' + label + '"' + (pick === key ? ' aria-pressed="true"' : ' aria-pressed="false"') + ">" + bn(d) + '<i aria-hidden="true">' + "•".repeat(Math.min(3, mk.length)) + "</i></button>"
          : '<span class="' + cls + '" aria-label="' + label + '">' + bn(d) + "</span>";
      }
      return '<section class="jb-month" aria-label="' + MONTHS[m] + " " + bn(y) + '"><h3>' + MONTHS[m] + " " + bn(y) + "</h3>"
        + '<div class="jb-week" aria-hidden="true">' + DAYS.map((x) => "<span>" + x + "</span>").join("") + "</div>"
        + '<div class="jb-days">' + cells + "</div></section>";
    }).join("");
    const list = pick && marks[pick] ? '<div class="jb-daylist" aria-live="polite"><h3>' + fmtDate(at(String(pick).replace(/(\d{4})(\d{2})(\d{2})/, "$1-$2-$3") + "T12:00")) + "</h3><ul>"
      + marks[pick].map((x) => x.tk ? '<li class="is-mine"><b>আমার পরীক্ষা:</b> ' + esc(x.tk.name) + "</li>"
        : "<li><b>আবেদন " + x.t + ":</b> " + esc(x.j.org) + "</li>").join("") + "</ul></div>"
      : '<p class="jb-hint">দাগ দেওয়া দিনে চাপলে সেদিনের বিজ্ঞপ্তি দেখা যাবে। সবুজ দাগ তোমার নিজের যোগ করা পরীক্ষা।</p>';
    return '<section class="jb-cal" aria-labelledby="jbCalH"><h2 id="jbCalH">শেষ তারিখের ক্যালেন্ডার</h2><div class="jb-months">' + grid + "</div>" + list + "</section>";
  }

  function tickets(now) {
    const mine = store.tickets.slice().sort((a, b) => a.date.localeCompare(b.date));
    return '<section class="jb-tix" aria-labelledby="jbTixH"><h2 id="jbTixH">আমার পরীক্ষার টিকিট</h2>'
      + "<p>প্রবেশপত্র হাতে পেলে পরীক্ষার নাম ও তারিখ লিখে রাখো। টিকিটে দিন গোনা চলবে, ক্যালেন্ডারেও দাগ পড়বে। এটি শুধু তোমার এই ব্রাউজারে থাকে, আমাদের কাছে যায় না।</p>"
      + '<form class="jb-form" data-tix-form><label>পরীক্ষার নাম<input name="name" required maxlength="60" placeholder="যেমন: ব্যাংক অফিসার প্রিলি"></label>'
      + '<label>তারিখ<input name="date" type="date" required></label><label>কেন্দ্র (ঐচ্ছিক)<input name="seat" maxlength="60" placeholder="যেমন: ঢাকা কলেজ"></label>'
      + '<button class="btn btn-primary" type="submit">টিকিট কাটো</button></form>'
      + (mine.length ? '<ul class="jb-ticket-list">' + mine.map((tk) => {
        const t = at(tk.date + "T00:00"), days = Math.ceil((t - now) / DAY_MS);
        const left = days > 0 ? bn(days) + " দিন বাকি" : days === 0 ? "আজই পরীক্ষা" : "পরীক্ষা হয়ে গেছে";
        return '<li class="jb-ticket' + (days < 0 ? " is-past" : "") + '"><div class="jb-ticket-main"><small>পরীক্ষার টিকিট</small><b>' + esc(tk.name) + "</b><span>" + fmtDate(t) + (tk.seat ? " · " + esc(tk.seat) : "") + "</span></div>"
          + '<div class="jb-ticket-stub"><b>' + left + '</b><button type="button" class="jb-tear" data-tear="' + esc(tk.id) + '" aria-label="' + esc(tk.name) + ' টিকিট মুছে দাও">ছিঁড়ে ফেলো</button></div></li>';
      }).join("") + "</ul>" : "")
      + "</section>";
  }

  function clock(now) {
    const p = dhaka(now);
    return DAYS[p.w] + "বার, " + fmtDate(now) + " · " + bn(String(p.h).padStart(2, "0")) + ":" + bn(String(p.mi).padStart(2, "0"));
  }

  function render() {
    const now = Date.now();
    const live = jobs.filter((j) => now <= j.e);
    const chips = [["all", "সব (" + bn(live.length) + ")"], ["week", "৭ দিনের মধ্যে শেষ"], ["open", "আবেদন চলছে"], ["soon", "শিগগির শুরু"]];
    root.innerHTML = '<div class="jb-strip"><span class="jb-clock" data-clock>' + clock(now) + "</span>"
      + '<span>তারিখ যাচাই: ' + bn(window.JOBS_CHECKED.split("-").reverse().join("/")) + "</span></div>"
      + '<div class="jb-chips" role="group" aria-label="বোর্ড বাছাই">' + chips.map(([k, t]) => '<button type="button" data-filter="' + k + '" aria-pressed="' + (filter === k) + '">' + t + "</button>").join("") + "</div>"
      + board(now) + '<div class="jb-lower">' + calendar(now) + tickets(now) + "</div>";
  }

  root.addEventListener("click", (e) => {
    const f = e.target.closest("[data-filter]");
    if (f) { filter = f.dataset.filter; render(); root.querySelector('[data-filter="' + filter + '"]').focus(); return; }
    const d = e.target.closest("[data-day]");
    if (d) { const k = +d.dataset.day; pick = pick === k ? null : k; render(); const b = root.querySelector('[data-day="' + k + '"]'); if (b) b.focus(); return; }
    const t = e.target.closest("[data-tear]");
    if (t) { store.tickets = store.tickets.filter((x) => x.id !== t.dataset.tear); save(); render(); const h = root.querySelector("#jbTixH"); if (h) { h.tabIndex = -1; h.focus(); } }
  });
  root.addEventListener("submit", (e) => {
    const form = e.target.closest("[data-tix-form]");
    if (!form) return;
    e.preventDefault();
    const fd = new FormData(form);
    const name = String(fd.get("name") || "").trim(), date = String(fd.get("date") || ""), seat = String(fd.get("seat") || "").trim();
    if (!name || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return;
    store.tickets.push({ id: Date.now().toString(36), name, date, seat });
    save(); render();
    const list = root.querySelector(".jb-ticket-list"); if (list) { list.tabIndex = -1; list.focus(); }
  });

  render();
  // ঘড়ি প্রতি মিনিটে; সারির অবস্থা প্রতি ১০ মিনিটে
  setInterval(() => { const c = root.querySelector("[data-clock]"); if (c) c.textContent = clock(Date.now()); }, 30000);
  setInterval(render, 600000);
})();

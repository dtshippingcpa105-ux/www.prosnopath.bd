// শিক্ষক কর্নার: বাংলাদেশ সময়ে এখনকার ঘণ্টা, লাল কলমের অ্যানিমেশন, মন্তব্যের ভান্ডার, পাঠ পরিকল্পনার ছক, সম্মাননা ফলক।
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const bn = (n) => String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ── শিক্ষকের দিন: বাংলাদেশ সময় (UTC+6) ধরে এখনকার ঘণ্টা ──
  const routine = $("[data-tc-routine]");
  if (routine) {
    const now = new Date(Date.now() + (new Date().getTimezoneOffset() + 360) * 60000);
    const h = now.getHours() + now.getMinutes() / 60, day = now.getDay();
    const items = [...routine.children];
    const hour = h < 7 ? h + 24 : h;
    let current = items.find((li) => hour >= Number(li.dataset.from) && hour < Number(li.dataset.to));
    const nowText = $("[data-tc-now-text]");
    const clock = bn(String(now.getHours() % 12 || 12)) + ":" + bn(String(now.getMinutes()).padStart(2, "0"));
    const part = h < 5 ? "রাত" : h < 12 ? "সকাল" : h < 15 ? "দুপুর" : h < 18 ? "বিকেল" : h < 20 ? "সন্ধ্যা" : "রাত";
    if (day === 5) {
      // শুক্রবার: সাপ্তাহিক ছুটি
      current = items[4];
      nowText.innerHTML = "আজ শুক্রবার, ছুটির দিন। আগামী সপ্তাহের <a href=\"paper-builder.html\">প্রশ্নপত্র</a> গুছিয়ে রাখার ভালো সময়।";
    } else if (h >= 0 && h < 7) {
      items[0].classList.add("is-next");
      nowText.innerHTML = "এখন " + part + " " + clock + "। বিশ্রাম নিন, সকালে <a href=\"#tc-day-title\">প্রস্তুতির ঘণ্টা</a>।";
      current = null;
    } else if (current) {
      nowText.innerHTML = "এখন " + part + " " + clock + ": <a href=\"#tc-day-title\">" + esc($("h3", current).textContent) + "</a>";
    }
    if (current) current.classList.add("is-now");
    $("[data-tc-now]").classList.add("is-ringing");
  }

  // ── লাল কলমের খাতা: দেখার মধ্যে এলে একবার দাগ টানা ──
  const nb = $("[data-tc-notebook]");
  const mark = () => { nb.classList.remove("is-marking"); void nb.offsetWidth; nb.classList.add("is-marking"); };
  if (nb && !still && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { mark(); io.disconnect(); } }, { threshold: .5 });
    io.observe(nb);
  }
  $("[data-tc-replay]")?.addEventListener("click", () => { if (!still) mark(); });
  if (still) $("[data-tc-replay]")?.remove();

  // ── মন্তব্যের ভান্ডার ──
  const BANK = {
    praise: ["সূত্রটা ঠিক জায়গায় ব্যবহার করেছ।", "তোমার হাতের লেখা আগের চেয়ে অনেক পরিষ্কার।", "ধাপগুলো সুন্দর করে সাজিয়েছ, পড়তে সুবিধা হলো।", "নিজের ভাষায় ব্যাখ্যা করেছ, এটাই আসল শেখা।", "চিত্রটা পরিষ্কার এঁকেছ, লেবেলও ঠিক আছে।", "কঠিন প্রশ্নটায় হাল ছাড়োনি, দারুণ!", "উত্তরের সাথে উদাহরণ দিয়েছ, খুব ভালো।", "এবার একটাও বানান ভুল নেই। চমৎকার!"],
    next: ["উত্তরের সাথে একক লিখে দেখো।", "প্রতিটি ধাপের পাশে কেন করছ, এক লাইনে লেখো।", "শেষে উত্তরটা প্রশ্নে বসিয়ে মিলিয়ে নাও।", "অনুচ্ছেদের শুরুতে মূল কথাটা এক বাক্যে বলো।", "চিত্রের প্রতিটি অংশের নাম লেখো।", "উত্তর লেখার আগে প্রশ্নের মূল শব্দটা দাগিয়ে নাও।", "একই কথা দুবার না লিখে একটা নতুন উদাহরণ দাও।", "সময় ভাগ করে নাও: প্রতি প্রশ্নে কত মিনিট, আগে লিখে রাখো।"],
    ask: ["তুমি কীভাবে এই উত্তরে পৌঁছালে?", "সংখ্যাটা দ্বিগুণ হলে উত্তর কী হতো?", "এর চেয়ে ছোট কোনো পথে কি করা যায়?", "তোমার উত্তরের পক্ষে একটা প্রমাণ দেখাতে পারবে?", "এই নিয়মটা কোথায় খাটে না, ভেবে দেখো তো।", "বন্ধুকে বোঝাতে হলে কোন উদাহরণ দিতে?", "ভুলটা কোন ধাপে হয়েছে, নিজে খুঁজে বের করো তো।", "এটা বাস্তব জীবনে কোথায় কাজে লাগে?"]
  };
  const list = $("[data-tc-comments]"), toast = $("[data-tc-toast]"), tabs = $("[data-tc-tabs]");
  const show = (key) => {
    list.innerHTML = BANK[key].map((t) => '<li><button type="button" data-copy="' + esc(t) + '"><span>' + esc(t) + '</span><small>কপি</small></button></li>').join("");
    tabs.querySelectorAll("button").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.tab === key)));
  };
  if (list) {
    show("praise");
    tabs.addEventListener("click", (e) => { const b = e.target.closest("[data-tab]"); if (b) show(b.dataset.tab); });
    list.addEventListener("click", async (e) => {
      const b = e.target.closest("[data-copy]"); if (!b) return;
      try { await navigator.clipboard.writeText(b.dataset.copy); toast.textContent = "কপি হয়েছে: " + b.dataset.copy; }
      catch { toast.textContent = "কপি করা গেল না; লেখাটি বেছে নিজে কপি করুন।"; }
      clearTimeout(show.t); show.t = setTimeout(() => { toast.textContent = ""; }, 2600);
    });
  }

  // ── পাঠ পরিকল্পনার ছক (প্রিন্ট) ──
  $("[data-tc-plan]")?.addEventListener("click", () => {
    const rows = [["শ্রেণি ও বিষয়", ""], ["অধ্যায় ও পাঠ", ""], ["আজকের শিখনফল (একটি বাক্যে)", ""], ["শুরুর প্রশ্ন (৩ মিনিট)", ""], ["মূল কাজ (২০ মিনিট)", ""], ["জোড়ায়/দলে কাজ", ""], ["বোঝাপড়া যাচাইয়ের ২টি প্রশ্ন", ""], ["বাড়ির কাজ", ""], ["পরের ক্লাসের জন্য নোট", ""]];
    const w = window.open("", "_blank");
    if (!w) return;
    w.document.write('<!doctype html><html lang="bn"><meta charset="utf-8"><title>পাঠ পরিকল্পনা | প্রশ্নপাঠ</title><style>body{font-family:"Anek Bangla","Noto Sans Bengali",sans-serif;margin:24px;color:#111}h1{font-size:22px;margin:0 0 4px}p{margin:0 0 14px;color:#555}table{width:100%;border-collapse:collapse}td{border:1px solid #444;padding:10px;vertical-align:top}td:first-child{width:32%;font-weight:700;background:#f3f3f3}td:last-child{height:58px}footer{margin-top:12px;font-size:12px;color:#777}</style>'
      + '<h1>পাঠ পরিকল্পনা</h1><p>তারিখ: ____________ &nbsp; পিরিয়ড: ______ &nbsp; সময়: ______ মিনিট</p><table>' + rows.map(([a]) => '<tr><td>' + a + '</td><td></td></tr>').join("") + '</table><footer>প্রশ্নপাঠ · prosnopath.com/teachers.html</footer>');
    w.document.close(); w.focus(); setTimeout(() => w.print(), 300);
  });

  // ── সম্মাননা ফলক: শিক্ষক হাবে প্রকাশিত শিক্ষকরা ──
  const names = $("[data-tc-names]"), empty = $("[data-tc-empty]");
  const portal = "https://prosnopath.com";
  const base = location.origin === portal || /^(127\.0\.0\.1|localhost)$|\.hostingersite\.com$/.test(location.hostname) ? "" : portal;
  (async () => {
    let data;
    try { const r = await fetch(base + "/api/student/community", { credentials: "omit" }); if (!r.ok) return; data = await r.json(); } catch { return; }
    const teachers = (data.teachers || []).slice().sort((a, b) => (b.questions || 0) - (a.questions || 0));
    if (!teachers.length) return;
    names.innerHTML = teachers.slice(0, 30).map((t) => '<li><div><b>' + esc(t.name) + '</b><span>' + esc([t.institution, t.subjects].filter(Boolean).join(" · ")) + '</span></div><em>প্রশ্ন ' + bn(t.questions || 0) + 'টি</em></li>').join("");
    empty.querySelector(".tc-engraved").textContent = "পরের নামটি আপনার হতে পারে";
  })();
})();

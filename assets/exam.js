// লাইভ পরীক্ষা (শিক্ষার্থীর পাতা): কোড দিয়ে যোগ, অপেক্ষা, পরীক্ষা, জমা, ফল।
(() => {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);
  const bn = PB.bn, esc = PB.escape;
  const letters = ["ক", "খ", "গ", "ঘ", "ঙ"];
  const store = "pp-exam-token";
  const api = (path, body) => PB.studentRequest("/exam/" + path, body);
  let token = "", state = null, skew = 0, poll = 0, tick = 0, finishing = false;

  const read = () => { try { return localStorage.getItem(store) || ""; } catch { return ""; } };
  const keep = (value) => { try { value ? localStorage.setItem(store, value) : localStorage.removeItem(store); } catch { /* ব্যক্তিগত মোডে চলবে, শুধু রিফ্রেশে আবার যোগ দিতে হবে */ } };
  const say = (text) => { const box = $("[data-ex-status]"); box.textContent = text; box.hidden = !text; if (text) box.scrollIntoView({ block: "nearest" }); };
  const show = (name) => $$("[data-ex-view]").forEach((v) => { v.hidden = v.dataset.exView !== name; });
  const clock = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); return bn(Math.floor(s / 60)) + ":" + bn(String(s % 60).padStart(2, "0")); };

  function setCommon() {
    $$("[data-ex-title]").forEach((el) => { el.textContent = state.title; });
    $$("[data-ex-me]").forEach((el) => { el.textContent = state.name + " (রোল " + state.roll + ")"; });
  }

  function progress() {
    const done = state.questions.filter((q) => q.choice !== null).length;
    $("[data-ex-progress]").textContent = bn(done) + "/" + bn(state.questions.length) + " উত্তর দেওয়া হয়েছে";
  }

  function renderExam() {
    $("[data-ex-questions]").innerHTML = state.questions.map((q, i) =>
      '<li class="ex-q"><p class="ex-qtext"><b>' + bn(i + 1) + '.</b> ' + esc(q.q) + '</p><div class="ex-opts" role="radiogroup" aria-label="প্রশ্ন ' + bn(i + 1) + '">'
      + q.options.map((o, k) => '<button type="button" role="radio" aria-checked="' + (q.choice === k) + '" data-i="' + i + '" data-k="' + k + '"><span>' + letters[k] + '</span>' + esc(o) + '</button>').join("")
      + '</div></li>').join("");
    progress();
  }

  function renderResult() {
    const total = state.total;
    $("[data-ex-score]").textContent = bn(state.score) + " / " + bn(total);
    const pct = total ? state.score / total : 0;
    $("[data-ex-msg]").textContent = pct >= .8 ? "চমৎকার! খুব ভালো করেছ।" : pct >= .5 ? "ভালো করেছ। ভুলগুলো দেখে নাও, পরেরবার আরও ভালো হবে।" : "হতাশ হয়ো না। নিচের ব্যাখ্যাগুলো পড়ে আবার অনুশীলন করো।";
    $("[data-ex-review]").innerHTML = (state.review || []).map((q, i) => {
      const ok = q.choice === q.answer;
      return '<li class="ex-card ex-rq" data-ok="' + ok + '"><p class="ex-qtext"><b>' + bn(i + 1) + '.</b> ' + esc(q.q) + ' <em>' + (q.choice === null ? "উত্তর দাওনি" : ok ? "সঠিক" : "ভুল") + '</em></p><ul>'
        + q.options.map((o, k) => '<li class="' + (k === q.answer ? "is-right" : k === q.choice ? "is-wrong" : "") + '">' + letters[k] + '. ' + esc(o) + (k === q.answer ? " ✓" : k === q.choice ? " ✗" : "") + '</li>').join("")
        + '</ul>' + (q.explain ? '<p class="ex-explain">' + esc(q.explain) + '</p>' : "") + '</li>';
    }).join("");
  }

  function apply(next) {
    const before = state;
    state = next;
    skew = state.now - Date.now();
    setCommon();
    const timer = $("[data-ex-timer]");
    timer.hidden = !(state.status === "live" && !state.submitted);
    if (state.status === "waiting") show("wait");
    else if (state.status === "live" && !state.submitted) {
      // পরীক্ষা চলাকালীন নিজের বাছাই করা উত্তর মুছে না যায়, তাই শুধু প্রথমবার আঁকা হয়
      if (!before || before.status !== "live" || before.submitted || !before.questions) renderExam();
      else state.questions = before.questions;
      show("exam");
    } else if (state.status === "live") show("sent");
    else { renderResult(); show("result"); stop(); }
  }

  function stop() { clearInterval(poll); clearInterval(tick); poll = tick = 0; $("[data-ex-timer]").hidden = true; }
  function run() {
    stop();
    poll = setInterval(refresh, 4000);
    tick = setInterval(() => {
      if (state?.status !== "live" || state.submitted) return;
      const left = state.endsAt - (Date.now() + skew);
      const t = $("[data-ex-timer]");
      t.textContent = "⏳ " + clock(left);
      t.classList.toggle("is-low", left < 60_000);
      if (left <= 0 && !finishing) { finishing = true; setTimeout(() => { finishing = false; refresh(); }, 1500); }
    }, 500);
  }
  async function refresh() {
    if (!token || document.hidden && state?.status === "waiting") return;
    try { apply((await api("state", { token })).state); say(""); }
    catch (error) {
      if (error.status === 401) { keep(""); token = ""; stop(); show("join"); say(error.message); }
      else say("সংযোগ দুর্বল। আবার চেষ্টা হচ্ছে… তোমার আগের উত্তরগুলো সংরক্ষিত আছে।");
    }
  }

  $("[data-ex-questions]").addEventListener("click", async (ev) => {
    const b = ev.target.closest("[data-k]"); if (!b) return;
    const i = Number(b.dataset.i), k = Number(b.dataset.k);
    const q = state.questions[i];
    const choice = q.choice === k ? null : k;
    const previous = q.choice;
    q.choice = choice;
    b.parentElement.querySelectorAll("[data-k]").forEach((x) => x.setAttribute("aria-checked", String(Number(x.dataset.k) === choice)));
    progress();
    const saved = $("[data-ex-saved]");
    try {
      await api("answer", { token, index: i, choice });
      saved.textContent = "✓ উত্তর সংরক্ষিত";
    } catch (error) {
      q.choice = previous;
      b.parentElement.querySelectorAll("[data-k]").forEach((x) => x.setAttribute("aria-checked", String(Number(x.dataset.k) === previous)));
      progress();
      saved.textContent = "";
      say(error.message);
      if (error.status === 409) refresh();
    }
  });

  $("[data-ex-submit]").addEventListener("click", async () => {
    const left = state.questions.filter((q) => q.choice === null).length;
    if (!confirm(left ? bn(left) + "টি প্রশ্নের উত্তর দাওনি। তবুও জমা দেবে? জমার পর আর বদলানো যাবে না।" : "উত্তর জমা দেবে? জমার পর আর বদলানো যাবে না।")) return;
    try { apply((await api("submit", { token })).state); } catch (error) { say(error.message); }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && token && state?.status === "live" && !state.submitted) api("away", { token }).catch(() => {});
    if (!document.hidden) refresh();
  });

  $("[data-ex-leave]").addEventListener("click", () => { keep(""); token = ""; state = null; show("join"); });

  $("[data-ex-view=join]").addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const button = ev.target.querySelector("button");
    button.disabled = true;
    try {
      // বাংলা অঙ্কে লিখলেও চলবে
      const code = $("[data-ex-code]").value.replace(/[০-৯]/g, (d) => "০১২৩৪৫৬৭৮৯".indexOf(d)).replace(/\D/g, "");
      const data = await api("join", { code, name: $("[data-ex-name]").value, roll: $("[data-ex-roll]").value });
      token = data.token; keep(token); state = null;
      apply(data.state); run(); say("");
    } catch (error) { say(error.message); }
    finally { button.disabled = false; }
  });

  const code = new URLSearchParams(location.search).get("code");
  if (code) $("[data-ex-code]").value = code;
  token = read();
  if (token) { say("আগের পরীক্ষায় ফিরছি…"); refresh().then(() => { if (token) run(); }); }
  else show("join");
})();

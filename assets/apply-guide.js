// আবেদন গাইড: ছবি ৩০০×৩০০ ও স্বাক্ষর ৩০০×৮০ পিক্সেলে রূপান্তর — পুরো কাজ ব্রাউজারেই হয়, কোনো ফাইল কোথাও যায় না।
(function () {
  "use strict";
  const BN = "০১২৩৪৫৬৭৮৯";
  const bn = (v) => String(v).replace(/\d/g, (d) => BN[d]);
  // চেকলিস্টের টিক এই ব্রাউজারে মনে রাখা
  const KEY = "proshnopath-applyguide-v1";
  let done = {};
  try { done = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { done = {}; }
  document.querySelectorAll("[data-check]").forEach((box) => {
    box.checked = !!done[box.dataset.check];
    box.addEventListener("change", () => { done[box.dataset.check] = box.checked; try { localStorage.setItem(KEY, JSON.stringify(done)); } catch { /* ঠিক আছে */ } });
  });

  document.querySelectorAll("[data-resize]").forEach((box) => {
    const [w, h] = box.dataset.resize.split("x").map(Number);
    const mode = box.dataset.mode; // cover = ছবি কেটে ভরাট, contain = স্বাক্ষর পুরোটা রেখে সাদা পটভূমি
    const input = box.querySelector("input[type=file]");
    const kbInput = box.querySelector("input[type=number]");
    const out = box.querySelector(".ag-out");
    let url = null;
    input.addEventListener("change", () => {
      const file = input.files && input.files[0];
      if (!file) return;
      if (!/^image\//.test(file.type)) { out.innerHTML = "<p>এটি ছবির ফাইল নয়। JPG বা PNG বেছে নাও।</p>"; return; }
      const img = new Image();
      const src = URL.createObjectURL(file);
      img.onload = () => {
        const c = document.createElement("canvas");
        c.width = w; c.height = h;
        const g = c.getContext("2d");
        g.fillStyle = "#fff"; g.fillRect(0, 0, w, h);
        g.imageSmoothingQuality = "high";
        const sr = img.width / img.height, dr = w / h;
        if (mode === "cover") {
          let sw = img.width, sh = img.height, sx = 0, sy = 0;
          if (sr > dr) { sw = img.height * dr; sx = (img.width - sw) / 2; } else { sh = img.width / dr; sy = Math.max(0, (img.height - sh) * 0.3); }
          g.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
        } else {
          let dw = w, dh = h;
          if (sr > dr) dh = w / sr; else dw = h * sr;
          g.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
        }
        URL.revokeObjectURL(src);
        const limit = Math.max(10, Number(kbInput.value) || 100) * 1024;
        const tryQ = (q) => c.toBlob((blob) => {
          if (!blob) { out.innerHTML = "<p>এই ব্রাউজারে রূপান্তর হলো না। অন্য ব্রাউজারে চেষ্টা করো।</p>"; return; }
          if (blob.size > limit && q > 0.35) return tryQ(Math.round((q - 0.07) * 100) / 100);
          if (url) URL.revokeObjectURL(url);
          url = URL.createObjectURL(blob);
          const kb = Math.ceil(blob.size / 1024);
          out.innerHTML = "";
          out.appendChild(c);
          const p = document.createElement("p");
          p.textContent = bn(w) + " × " + bn(h) + " পিক্সেল · " + bn(kb) + " KB" + (blob.size > limit ? " — সীমার চেয়ে বড়, মূল ছবি ছোট বা পরিষ্কার পটভূমির নিয়ে আবার চেষ্টা করো।" : " — সীমার মধ্যে আছে।");
          const a = document.createElement("a");
          a.href = url; a.download = (mode === "cover" ? "photo" : "signature") + "-" + w + "x" + h + ".jpg";
          a.className = "btn btn-primary"; a.textContent = "JPG ডাউনলোড করো";
          out.append(p, a);
        }, "image/jpeg", q);
        tryQ(0.92);
      };
      img.onerror = () => { out.innerHTML = "<p>ছবিটি খোলা গেল না। অন্য ফাইল বেছে নাও।</p>"; };
      img.src = src;
    });
  });
})();

// চলমান গ্রাফিক্স: ধাপ দেখা গেলে ডাকছাপ পড়ে, স্ক্রলের সঙ্গে খাম ডাকপথে নামে, এসএমএস টাইপ হয়।
(function () {
  "use strict";
  const still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const steps = Array.from(document.querySelectorAll(".ag-steps li"));
  const route = document.querySelector(".ag-route-wrap");
  const codes = Array.from(document.querySelectorAll(".ag-phone code[data-type]"));
  if (!("IntersectionObserver" in window)) { steps.forEach((li) => li.classList.add("is-in")); return; }
  if (!still) document.documentElement.classList.add("ag-js");

  const seen = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); seen.unobserve(en.target); } });
  }, { rootMargin: "0px 0px -12% 0px", threshold: 0.2 });
  steps.forEach((li) => seen.observe(li));

  if (route && !still) {
    let raf = 0;
    const move = () => {
      raf = 0;
      const r = route.getBoundingClientRect(), mid = window.innerHeight * 0.55;
      const p = Math.min(1, Math.max(0, (mid - r.top) / Math.max(1, r.height)));
      route.style.setProperty("--p", p.toFixed(3));
    };
    window.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(move); }, { passive: true });
    window.addEventListener("resize", move);
    move();
  }

  if (!still) {
    const typer = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        typer.unobserve(en.target);
        const el = en.target, full = el.dataset.type;
        el.setAttribute("aria-label", full);
        let i = 0;
        el.textContent = "";
        el.classList.add("is-typing");
        const step = () => {
          el.textContent = full.slice(0, ++i);
          if (i < full.length) setTimeout(step, 85); else setTimeout(() => el.classList.remove("is-typing"), 1200);
        };
        setTimeout(step, 300);
      });
    }, { threshold: 0.6 });
    codes.forEach((c) => typer.observe(c));
  }
})();

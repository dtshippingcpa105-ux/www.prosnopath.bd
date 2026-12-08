// ত্রিমাত্রিক শ্রেণির তাক: (১) পাতায় এলে বইগুলো একে একে তাকে এসে দাঁড়ায়, (২) ক্লিক করলে মলাট খুলে পরের পাতায় যায়।
// জাভাস্ক্রিপ্ট না চললেও তাক ও লিংক আগের মতোই কাজ করে।
(() => {
  const shelf = document.querySelector(".shelf[data-home-classes]");
  if (!shelf) return;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const books = [...shelf.querySelectorAll(".book")];

  // মলাট আলাদা স্তরে নেওয়া, যাতে শুধু মলাট খোলা যায়; পেছনে ভেতরের প্রথম পাতা
  books.forEach((book, i) => {
    const cover = document.createElement("span");
    cover.className = "shelf-book-cover";
    while (book.firstChild) cover.appendChild(book.firstChild);
    const inside = document.createElement("span");
    inside.className = "shelf-book-inside";
    inside.setAttribute("aria-hidden", "true");
    const title = cover.querySelector(".book-title")?.textContent || "";
    inside.innerHTML = '<b>' + title + '</b><span>বিষয় ও অধ্যায় খুলছে…</span>';
    book.append(inside, cover);
    book.classList.add("has-cover");
    book.style.setProperty("--i", i);
  });

  // (১) তাকে বই সাজানো: একবারই, তাক দেখা গেলে
  if (!calm && "IntersectionObserver" in window) {
    const box = shelf.getBoundingClientRect();
    if (box.top > innerHeight) {
      shelf.classList.add("shelf-wait");
      const io = new IntersectionObserver((entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        shelf.classList.replace("shelf-wait", "shelf-enter");
        setTimeout(() => shelf.classList.remove("shelf-enter"), 1800);
      }, { threshold: 0.35 });
      io.observe(shelf);
    }
  }

  // (২) মলাট খুলে যাওয়া, তারপর শ্রেণির পাতায়
  shelf.addEventListener("click", (event) => {
    const book = event.target.closest(".book");
    if (!book || calm || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (shelf.classList.contains("is-opening")) return;
    shelf.classList.add("is-opening");
    book.classList.add("is-open");
    setTimeout(() => { location.href = book.href; }, 820);
  });
  // ব্রাউজারের "পেছনে" বোতামে ফিরে এলে বই আবার বন্ধ অবস্থায়
  addEventListener("pageshow", () => {
    shelf.classList.remove("is-opening");
    books.forEach((b) => b.classList.remove("is-open"));
  });
})();

// প্রশ্নপাঠ সার্ভিস ওয়ার্কার: একবার খোলা পাতা ও ফাইল ফোনে জমা থাকে, ইন্টারনেট না থাকলেও খোলে।
// পাতা (HTML): আগে নেটওয়ার্ক, না পেলে জমা কপি। সংস্করণ-চিহ্নিত ফাইল (?v=): জমা কপি আগে।
// শিক্ষার্থী সার্ভারের তথ্য (/api/) কখনো জমা রাখা হয় না।
const CACHE = "prosnopath-v2";
const CORE = ["./", "index.html", "offline.html", "junior.html", "junior-math.html", "junior-english.html", "manifest.json", "assets/logo-mark-512.png"];
const LIMIT = 220;

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((key) => key.startsWith("prosnopath-") && key !== CACHE).map((key) => caches.delete(key))))
    .then(() => self.clients.claim()));
});

async function trim(cache) {
  const keys = await cache.keys();
  for (const key of keys.slice(0, Math.max(0, keys.length - LIMIT))) await cache.delete(key);
}

async function save(request, response) {
  if (!response || !(response.ok || response.type === "opaque")) return response;
  const cache = await caches.open(CACHE);
  await cache.put(request, response.clone());
  trim(cache);
  return response;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  const sameSite = url.origin === self.location.origin;
  const fonts = /^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if ((!sameSite && !fonts) || url.pathname.includes("/api/") || url.pathname.endsWith(".mp4")) return;

  if (request.mode === "navigate") {
    event.respondWith(fetch(request)
      .then((response) => save(request, response))
      .catch(async () => (await caches.match(request, { ignoreSearch: true })) || caches.match("offline.html")));
    return;
  }
  if (url.searchParams.has("v") || fonts) {
    event.respondWith(caches.match(request).then((hit) => hit || fetch(request).then((response) => save(request, response))));
    return;
  }
  // অন্য ফাইল: জমা কপি সঙ্গে সঙ্গে, পেছনে নতুন কপি আনা
  event.respondWith(caches.match(request).then((hit) => {
    const fresh = fetch(request).then((response) => save(request, response)).catch(() => hit);
    return hit || fresh;
  }));
});

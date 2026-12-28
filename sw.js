// Generated at build time. Keeps the game on the device for offline play.
const CACHE = "paws-farm-1ce0a72f";
const FILES = ["./","./assets/index-C6CoQ7sE.css","./assets/index-Dv8zhjBu.js","./assets/kakapo-CaF3ChP7.mp3","./assets/kiwi-DXdfbCgP.mp3","./assets/korimako-D4Iu6XxG.mp3","./assets/lexend-latin-ext-wght-normal-B6JQhE1e.woff2","./assets/lexend-latin-wght-normal-ci0D1wrL.woff2","./assets/lexend-vietnamese-wght-normal-RvljkFvg.woff2","./assets/piwakawaka-BOTWBhk9.mp3","./assets/tui-Clbqqdlb.mp3","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./manifest.webmanifest"];
self.addEventListener('install', (event) => {
  // 'reload' skips the browser's own short-term cache, so a new version never keeps an old file.
  const fresh = FILES.map((f) => new Request(f, { cache: 'reload' }));
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(fresh)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});
self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then(
      (hit) =>
        hit ||
        fetch(request).catch(() =>
          request.mode === 'navigate' ? caches.match('./') : Response.error(),
        ),
    ),
  );
});

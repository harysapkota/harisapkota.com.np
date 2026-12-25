/* harisapkota.com.np service worker — cache-first static, offline core tools. */
const VERSION = 'v1';
const CACHE = 'harisapkota-tools-' + VERSION;
const CDN = [
  'https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js',
  'https://cdn.jsdelivr.net/npm/qrcodejs@1.0.0/qrcode.min.js'
];
const CORE = [
  "/",
  "/index.html",
  "/privacy",
  "/privacy.html",
  "/style.css",
  "/app.js",
  "/manifest.json",
  "/icon-192.png",
  "/icon-512.png",
  "/og-image.png",
  "/tools/calculator",
  "/tools/calculator.html",
  "/assets/calculator.svg",
  "/tools/image-compressor",
  "/tools/image-compressor.html",
  "/assets/image-compressor.svg",
  "/tools/image-resizer",
  "/tools/image-resizer.html",
  "/assets/image-resizer.svg",
  "/tools/images-to-pdf",
  "/tools/images-to-pdf.html",
  "/assets/images-to-pdf.svg",
  "/tools/json-formatter",
  "/tools/json-formatter.html",
  "/assets/json-formatter.svg",
  "/tools/password-generator",
  "/tools/password-generator.html",
  "/assets/password-generator.svg",
  "/tools/pdf-merger",
  "/tools/pdf-merger.html",
  "/assets/pdf-merger.svg",
  "/tools/qr-code",
  "/tools/qr-code.html",
  "/assets/qr-code.svg",
  "/tools/text-cleaner",
  "/tools/text-cleaner.html",
  "/assets/text-cleaner.svg",
  "/tools/word-counter",
  "/tools/word-counter.html",
  "/assets/word-counter.svg"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => Promise.allSettled(CORE.concat(CDN).map((url) => cache.add(url))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin && !CDN.includes(request.url)) return;

  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      const network = fetch(request).then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy));
        }
        return response;
      }).catch(() => cached || (request.mode === 'navigate'
        ? caches.match('/index.html')
        : Response.error()));
      return cached || network; // cache-first, refresh in background
    })
  );
});

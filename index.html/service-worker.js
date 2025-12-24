const CACHE_NAME = 'uz-media-portal-v1';
const urlsToCache = [
  './',
  './index.html',
  './manifest.json',
  // agar qo'shimcha CSS yoki JS alohida fayl sifatida bo'lsa, ularni ham shu yerga qo'shing:
  // './style.css', './app.js'
];

// install - cache qilish
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
});

// activate - eski cache larni tozalash
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.map(k => { if (k !== CACHE_NAME) return caches.delete(k); })
    ))
  );
});

// fetch - cache dan qaytarish yoki tarmoqdan olish
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});

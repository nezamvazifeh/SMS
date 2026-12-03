const CACHE_NAME = 'sms-app-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-maskable-512.png',
  'https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;600;800&display=swap'
];

// ذخیره فایل‌ها هنگام نصب
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
  self.skipWaiting();
});

// پاک کردن کش‌های قدیمی
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// نمایش فایل‌ها از کش وقتی اینترنت قطع است
self.addEventListener('fetch', (e) => {
  // فقط درخواست‌های GET را کش می‌کنیم (درخواست‌های ارسال پیامک نباید کش شوند)
  if (e.request.method !== 'GET') return;
  
  e.respondWith(
    caches.match(e.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(e.request);
    })
  );
});

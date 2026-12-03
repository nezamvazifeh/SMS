self.addEventListener('install', (e) => {
  console.log('[Service Worker] Installed');
});
self.addEventListener('fetch', (e) => {
  // این خط فعلاً کار خاصی نمی‌کند، فقط وجود Service Worker را ثابت می‌کند
});

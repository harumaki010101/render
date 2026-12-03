self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('paymentrequest', (event) => {
  const data = (event.methodData && event.methodData[0] && event.methodData[0].data) || {};
  const targetUrl = data.url || 'https://example.com';
  const scale = data.scale || '0.4';
  const viewerUrl = `viewer.html?url=${encodeURIComponent(targetUrl)}&scale=${encodeURIComponent(scale)}`;

  event.respondWith(
    event.openWindow(viewerUrl).then(() => {
      return new Promise(() => {});
    })
  );
});

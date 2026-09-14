// Minimal service worker — its only job is to satisfy the browser's
// installability requirement so the "Install" button appears. This app
// always needs a live connection to Supabase, so it deliberately does
// NOT cache pages or data for offline use — every request just passes
// straight through to the network untouched.

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  event.respondWith(fetch(event.request));
});

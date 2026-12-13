const CACHE_NAME = 'ai-privacy-vault-v1';
const STATIC_ASSETS = ['./', './index.html', './manifest.json'];
const EXTERNAL_ORIGINS = ['https://cdn.jsdelivr.net', 'https://huggingface.co'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(STATIC_ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  const { request } = e;
  const url = new URL(request.url);
  if (request.method !== 'GET') return;

  // External origins (transformers.js, models) - network first
  if (EXTERNAL_ORIGINS.some(o => url.origin === o)) {
    e.respondWith(
      fetch(request)
        .then(r => { if (r.ok) caches.open(CACHE_NAME).then(c => c.put(request, r.clone())); return r; })
        .catch(() => caches.match(request))
    );
    return;
  }

  // Static assets - cache first
  e.respondWith(
    caches.match(request).then(cached => cached || fetch(request).then(r => {
      if (r.ok) caches.open(CACHE_NAME).then(c => c.put(request, r.clone()));
      return r;
    }))
  );
});

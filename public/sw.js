// =========================================================================
// VIKASA SERVICES & INTERIORS — SERVICE WORKER (v5)
// PWA OFFLINE CACHING & FRESH HTML NAVIGATION FOR SEO
// =========================================================================

const CACHE_NAME = 'vikasa-cache-v5';
const STATIC_ASSETS = [
  '/offline',
  '/logo/vikasa_interior_logo.png',
  '/icons/icon-192x192.png',
  '/icons/icon-512x512.png',
  '/favicon.ico',
];

// 1. INSTALL
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS).catch((err) => {
        console.warn('[SW] Some static assets could not be pre-cached:', err);
      });
    })
  );
  self.skipWaiting();
});

// 2. ACTIVATE (Purge old cache versions)
self.addEventListener('activate', (event) => {
  event.waitUntil(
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

// 3. FETCH STRATEGY
// SECURITY RULE: Never cache sensitive API calls, customer records, or technician credentials.
// SEO RULE: Always use Network-First for HTML navigations so users/browsers never see stale pages.
// VERCEL USAGE RULE: Use Cache-First for immutable static assets to minimize CDN requests.
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // A. Skip non-GET requests or unsupported schemes
  if (event.request.method !== 'GET' || !event.request.url.startsWith('http')) {
    return;
  }

  // B. Sensitive and dynamic endpoints: Network-first, strictly no-cache for private data
  if (
    url.pathname.startsWith('/api/') ||
    url.pathname.startsWith('/admin') ||
    url.pathname.startsWith('/technician') ||
    url.pathname.includes('/track') ||
    url.pathname.startsWith('/request') ||
    url.pathname.startsWith('/worker-register')
  ) {
    event.respondWith(
      fetch(event.request).catch(() => {
        if (event.request.mode === 'navigate') {
          return caches.match('/offline').then((res) => res || new Response('Offline'));
        }
        return new Response(JSON.stringify({ error: 'Network unavailable offline' }), {
          status: 503,
          headers: { 'Content-Type': 'application/json' },
        });
      })
    );
    return;
  }

  // C. HTML document navigations: Network-First to prevent stale cached SEO content
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then((networkRes) => {
          if (networkRes && networkRes.status === 200) {
            const resClone = networkRes.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, resClone).catch(() => {});
            });
          }
          return networkRes;
        })
        .catch(() => {
          return caches.match(event.request).then((cached) => {
            return cached || caches.match('/offline').then((res) => res || new Response('Offline'));
          });
        })
    );
    return;
  }

  // D. Static assets (images, CSS, JS, fonts): Cache-First to minimize Vercel CDN requests
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) {
        return cached;
      }
      return fetch(event.request)
        .then((networkRes) => {
          if (networkRes && networkRes.status === 200 && event.request.url.startsWith('http')) {
            const resClone = networkRes.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, resClone).catch(() => {});
            });
          }
          return networkRes;
        })
        .catch(() => null);
    })
  );
});

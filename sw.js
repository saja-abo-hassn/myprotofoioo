const CACHE_NAME = 'izzedeen-portfolio-cache-v1';
const URLS_TO_CACHE = [
  '/',
  '/index.html',
  'https://cdn.tailwindcss.com',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css',
  'https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&family=Poppins:wght@400;600;700;800&display=swap',
  'https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/atom-one-dark.min.css',
  'https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/highlight.min.js',
  'https://res.cloudinary.com/da7it6zox/image/upload/w_448,h_448,c_fill,g_face,f_auto,q_auto/v1760084789/heroSection_a91vk1.png',
  'https://res.cloudinary.com/da7it6zox/image/upload/w_384,h_384,c_fill,g_face,f_auto,q_auto/v1760084773/About_rfbodp.jpg',
  'https://aistudiocdn.com/react@^19.2.0',
  'https://aistudiocdn.com/react-dom@^19.2.0/',
  'https://aistudiocdn.com/@google/genai@^1.23.0',
  'https://cdn.jsdelivr.net/npm/marked@13.0.2/lib/marked.esm.js'
];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache and caching app shell');
        return cache.addAll(URLS_TO_CACHE);
      })
  );
});

self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  // We only want to handle GET requests and ignore API calls
  if (event.request.method !== 'GET' || event.request.url.includes('generativelanguage.googleapis.com')) {
    return;
  }

  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      // Try to get the response from the cache
      const cachedResponse = await cache.match(event.request);
      if (cachedResponse) {
        return cachedResponse;
      }

      // If it's not in the cache, try to fetch it from the network
      try {
        const networkResponse = await fetch(event.request);
        // If the fetch is successful, clone it and store it in the cache
        if (networkResponse && networkResponse.status === 200) {
            await cache.put(event.request, networkResponse.clone());
        }
        return networkResponse;
      } catch (error) {
        // If the network fetch fails (e.g., offline)
        console.error('Fetch failed; returning offline fallback.', error);
        
        // For navigation requests, serve the main index.html from cache
        if (event.request.mode === 'navigate') {
          // We use '/' because it was cached during installation
          const fallbackResponse = await cache.match('/');
          if (fallbackResponse) {
            return fallbackResponse;
          }
        }
        
        // For other failed requests (images, etc.), they will fail, 
        // which is okay if they are not critical for the app shell.
        // The browser will show a broken image icon, for example.
      }
    })
  );
});
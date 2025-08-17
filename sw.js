<!-- 
    =================================================
    SERVICE WORKER FILE (save as sw.js)
    =================================================
    const CACHE_NAME = 'pdca-app-cache-v1';
    const urlsToCache = [
        '/',
        './index.html',
        'https://fonts.googleapis.com/css2?family=Sarabun:wght@400;500;700&display=swap'
    ];

    self.addEventListener('install', event => {
        event.waitUntil(
            caches.open(CACHE_NAME)
                .then(cache => {
                    console.log('Opened cache');
                    return cache.addAll(urlsToCache);
                })
        );
    });

    self.addEventListener('fetch', event => {
        event.respondWith(
            caches.match(event.request)
                .then(response => {
                    if (response) {
                        return response;
                    }
                    return fetch(event.request);
                })
        );
    });
    =================================================
    -->
importScripts(
    "https://storage.googleapis.com/workbox-cdn/releases/6.5.4/workbox-sw.js"
);

self.skipWaiting();
workbox.core.clientsClaim();

// ✅ Precarga las páginas críticas (ajusta según tus rutas en app/)
workbox.precaching.precacheAndRoute([
    { url: "/", revision: null },
    { url: "/dashboard", revision: null },
    { url: "/offline", revision: null },
]);

// 🔹 Estrategia para páginas de navegación
workbox.routing.registerRoute(
    ({ request }) => request.mode === "navigate",
    async ({ event }) => {
        try {
            // Intenta red
            return await workbox.strategies.networkFirst({
                cacheName: "pages-cache",
            }).handle({ event });
        } catch (error) {
            // Si falla (offline y no en caché), muestra fallback
            return caches.match("/offline");
        }
    }
);

// 🔹 Estrategia para assets estáticos
workbox.routing.registerRoute(
    ({ request }) =>
        request.destination === "style" ||
        request.destination === "script" ||
        request.destination === "image" ||
        request.destination === "font",
    new workbox.strategies.StaleWhileRevalidate({
        cacheName: "assets-cache",
    })
);
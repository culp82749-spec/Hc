"use strict";

/* 
   Para publicar una versión nueva: cambia VERSION.
   Los datos del usuario viven en IndexedDB,
   no en esta caché. Actualizar o borrar la caché
   no elimina los registros.
*/

const VERSION = "v2";
const CACHE = "pediatrico-" + VERSION;

const ASSETS = [
    "./",
    "./index.html",
    "./css/app.css",
    "./js/storage.js",
    "./js/app.js",
    "./manifest.json",
    "./icons/icon-192.png",
    "./icons/icon-512.png",
    "./icons/apple-touch-icon.png"
];

/* INSTALACIÓN */
self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE)
            .then(cache => {
                return cache.addAll(
                    ASSETS.map(asset =>
                        new Request(asset, { cache: "reload" })
                    )
                );
            })
            .then(() => self.skipWaiting())
    );
});

/* ACTIVACIÓN Y LIMPIEZA DE CACHÉS ANTIGUAS */
self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys()
            .then(keys =>
                Promise.all(
                    keys
                        .filter(key =>
                            key.indexOf("pediatrico-") === 0 &&
                            key !== CACHE
                        )
                        .map(key => caches.delete(key))
                )
            )
            .then(() => self.clients.claim())
    );
});

/* FUNCIONAMIENTO OFFLINE Y ACTUALIZACIONES */
self.addEventListener("fetch", event => {
    const request = event.request;

    if (
        request.method !== "GET" ||
        new URL(request.url).origin !== self.location.origin
    ) {
        return;
    }

    const networkRequest = fetch(request)
        .then(response => {
            if (response && response.ok) {
                const copy = response.clone();

                caches.open(CACHE).then(cache => {
                    cache.put(request, copy);
                });
            }

            return response;
        })
        .catch(() => null);

    event.waitUntil(networkRequest);

    event.respondWith(
        caches.match(request, { ignoreSearch: true })
            .then(cached => {
                return cached ||
                    networkRequest.then(response =>
                        response ||
                        (
                            request.mode === "navigate"
                                ? caches.match("./index.html")
                                : new Response("", { status: 504 })
                        )
                    );
            })
    );

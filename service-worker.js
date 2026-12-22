"use strict";
/* Para publicar una versión nueva: cambia VERSION. Los datos del usuario viven en IndexedDB,
   no en esta caché, así que actualizar o borrar la caché nunca elimina registros. */
const VERSION="v1",CACHE="pediatrico-"+VERSION;
const ASSETS=["./","index.html","css/app.css","js/storage.js","js/app.js","manifest.json","icon-192.png","icon-512.png","apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(a=>new Request(a,{cache:"reload"})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.indexOf("pediatrico-")===0&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
/* Caché primero (arranca sin conexión) y se actualiza en segundo plano cuando hay red. */
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==self.location.origin)return;
  const net=fetch(r).then(res=>{if(res&&res.ok){const c=res.clone();caches.open(CACHE).then(ch=>ch.put(r,c))}return res}).catch(()=>null);
  e.waitUntil(net);
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||net.then(res=>res||(r.mode==="navigate"?caches.match("index.html"):new Response("",{status:504})))));
});

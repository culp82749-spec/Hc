"use strict";
/* Almacenamiento: IndexedDB como principal; localStorage solo como respaldo si IndexedDB no está disponible.
   Los datos NUNCA se guardan en la caché del Service Worker, por eso actualizar la app no los borra. */
var Store=(function(){
  var DB="pediatrico-pwa",ST="kv",KEY="ped2",db=null,mode="…",persisted=null;
  function open(){return new Promise(function(res,rej){
    if(!window.indexedDB)return rej(new Error("sin IndexedDB"));
    var r;try{r=indexedDB.open(DB,1)}catch(e){return rej(e)}
    r.onupgradeneeded=function(){r.result.createObjectStore(ST)};
    r.onsuccess=function(){res(r.result)};r.onerror=function(){rej(r.error)};r.onblocked=function(){rej(new Error("bloqueada"))};
  })}
  function get(k){return new Promise(function(res,rej){var q=db.transaction(ST,"readonly").objectStore(ST).get(k);q.onsuccess=function(){res(q.result)};q.onerror=function(){rej(q.error)}})}
  function put(k,v){return new Promise(function(res,rej){var tx=db.transaction(ST,"readwrite");tx.objectStore(ST).put(v,k);tx.oncomplete=function(){res()};tx.onerror=function(){rej(tx.error)};tx.onabort=function(){rej(tx.error)}})}
  function readLS(){try{var raw=localStorage.getItem(KEY);return raw?JSON.parse(raw):null}catch(e){return null}}
  /* Carga: IndexedDB; si está vacía, migra la copia de localStorage (que se deja intacta como respaldo). */
  function load(){return open().then(function(d){db=d;mode="IndexedDB";return get(KEY)}).then(function(v){
      if(v&&v.pts)return v;var ls=readLS();if(ls&&ls.pts)return put(KEY,ls).then(function(){return ls});return null})
    .catch(function(){db=null;mode="localStorage (respaldo)";return readLS()})}
  function save(data){data.ts=Date.now();
    if(db)return put(KEY,JSON.parse(JSON.stringify(data)));
    return new Promise(function(res,rej){try{localStorage.setItem(KEY,JSON.stringify(data));res()}catch(e){rej(e)}})}
  function persist(){try{if(navigator.storage&&navigator.storage.persist)return navigator.storage.persist().then(function(ok){persisted=ok;return ok}).catch(function(){return false})}catch(e){}return Promise.resolve(false)}
  function info(){return mode+(persisted===null?"":" · persistencia: "+(persisted?"concedida":"no concedida"))}
  function exportJSON(D){return JSON.stringify({app:"pediatrico-pwa",version:1,exportado:new Date().toISOString(),datos:D},null,1)}
  /* Importar = fusionar por id: agrega pacientes nuevos y reemplaza los de igual id. Nunca borra los existentes. */
  function merge(D,txt){var o=JSON.parse(txt),s=o.datos||o;if(!s||!Array.isArray(s.pts))throw new Error("no válido");var n=0;
    s.pts.forEach(function(q){if(!q||!q.id)return;var j=-1;D.pts.forEach(function(x,i){if(x.id===q.id)j=i});if(j<0)D.pts.push(q);else D.pts[j]=q;n++});
    if(!D.cur&&D.pts.length)D.cur=D.pts[0].id;return n}
  return{load:load,save:save,persist:persist,info:info,exportJSON:exportJSON,merge:merge,mode:function(){return mode}};
})();

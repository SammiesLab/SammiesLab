'use strict';
// Bump VERSION whenever deployed assets change. Cache names are isolated by folder.
const VERSION='5.1.0';
const PREFIX='tablet-studio:'+self.registration.scope+':';
const CACHE=PREFIX+VERSION;
const url=p=>new URL(p,self.registration.scope).href;
const INDEX=url('index.html');
const ASSETS=['index.html','gallery.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','icon-maskable.png'].map(url);
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    await cache.addAll(ASSETS.map(u=>new Request(u,{cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    for(const key of await caches.keys()) if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET')return;
  const target=new URL(req.url);
  const scope=new URL(self.registration.scope);
  if(target.origin!==scope.origin)return;
  if(req.mode==='navigate' && (target.pathname===scope.pathname || target.pathname===new URL(INDEX).pathname)){
    // Versioned app shell; updated atomically on service worker install.
    event.respondWith(caches.open(CACHE).then(async cache=>(await cache.match(INDEX))||fetch(req)));
  }else if(ASSETS.includes(req.url)){
    event.respondWith(caches.open(CACHE).then(async cache=>(await cache.match(req))||fetch(req)));
  }
});

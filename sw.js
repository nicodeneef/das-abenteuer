const CACHE="das-abenteuer-v14";
const ASSETS=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./gijs.jpg","./bram.jpg"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("das-abenteuer-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||!e.request.url.startsWith(self.registration.scope))return;
  if(e.request.mode==="navigate"){
    e.respondWith(fetch(e.request.url,{cache:"no-cache"}).catch(()=>caches.match("./index.html")));return;
  }
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request)));
});

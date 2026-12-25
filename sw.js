const CACHE="kansai-guide-v38";
const ASSETS=["./","./index.html","./data.js?v=38","./app.js?v=38","./manifest.webmanifest?v=3","./icon-192.png?v=2","./icon-512.png?v=2","./apple-touch-icon.png?v=2","./esim-guide-01.jpg?v=2","./esim-guide-02.jpg?v=2","./esim-guide-03.jpg?v=2","./esim-guide-04.jpg?v=2","./esim-guide-05.jpg?v=2","./esim-guide-06.jpg?v=2","./esim-guide-07.jpg?v=2","./esim-guide-08.jpg?v=2","./esim-guide-09.jpg?v=2","./esim-guide-10.jpg?v=2","./esim-guide-11.jpg?v=2","./esim-guide-12.jpg?v=2"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(new Request(r,{cache:"no-cache"})).then(res=>{const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c));return res}).catch(()=>caches.match(r).then(m=>m||caches.match("./index.html"))))});

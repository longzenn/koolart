const root=self.registration.scope;
const prefix='xm1:'+root+':',cacheKey=prefix+'a3ea941c6a2f90';
const assets=['index.html','manifest.webmanifest','icon-192.png','icon-512.png'].map(p=>new URL(p,root).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheKey).then(c=>c.addAll(assets)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==cacheKey)await caches.delete(k);
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);url.search='';url.hash='';
 const key=url.href===root?assets[0]:url.href;
 if(e.request.method==='GET'&&assets.includes(key))e.respondWith(caches.open(cacheKey).then(async c=>(await c.match(key))||fetch(e.request)))
});

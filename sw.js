const version='vs-voz-1';
const urls=['./','./index.html','./app.webmanifest','./icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(urls))));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);
 if(e.request.method!=='GET'||!urls.some(v=>new URL(v,self.registration.scope).href===url.href))return;
 e.respondWith(fetch(e.request).then(async r=>{if(r.ok){const c=await caches.open(version);await c.put(e.request,r.clone())}return r}).catch(()=>caches.open(version).then(c=>c.match(e.request))));
});

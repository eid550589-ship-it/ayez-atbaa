const C="ayez-v3", F=["./","index.html","manifest.json","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(
  caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("ayez-")&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// النسخة المحفوظة أولاً، والتحديث في الخلفية
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin) return;
  const net=fetch(e.request).then(async r=>{ if(r.ok){const c=await caches.open(C); await c.put(e.request,r.clone());} return r; });
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||net));
});

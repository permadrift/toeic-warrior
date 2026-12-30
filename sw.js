const V='toeic-warrior-5c4d9d97a5',AU='toeic-warrior-audio-f3e2c1d496',F=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('toeic-warrior-')&&x!=V&&x!=AU).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET'||u.origin!=location.origin)return;
  if(u.pathname.includes('/audio/'))return e.respondWith(caches.open(AU).then(async c=>{const h=await c.match(u.pathname);if(h)return h;const x=await fetch(u.pathname,{cache:'no-cache'});if(x.status==200)await c.put(u.pathname,x.clone()).catch(()=>{});return x}));
  e.respondWith(caches.match(r.mode=='navigate'?'./':r).then(x=>x||fetch(r)))});

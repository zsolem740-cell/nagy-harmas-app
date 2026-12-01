const V='nh-v65',F=['./','index.html','osszefonodas.html','mozgas.html','terkep.html','extra.json','elemzes.html','elemzes.json','tulajdon.html','ailanc.html','tulajdon.json','profilok.json','lib/d3.min.js','lib/topojson-client.min.js','lib/countries-110m.json','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});

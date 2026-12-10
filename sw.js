const PREFIX='qwirkle-web-'+self.registration.scope+'-';
const CACHE=PREFIX+'v1.1.0';
const ASSETS=['./','./index.html','./style.css','./engine.js','./app.js','./ai-worker.js','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(let k of await caches.keys())if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;let url=new URL(e.request.url);if(!url.href.startsWith(self.registration.scope))return;if(e.request.mode==='navigate'){e.respondWith((async()=>{let c=await caches.open(CACHE);return await c.match('./index.html')||fetch(e.request)})());return}e.respondWith((async()=>{let c=await caches.open(CACHE),r=await c.match(e.request);if(r)return r;return fetch(e.request)})())});

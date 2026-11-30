const CACHE = 'course-tracker-pwa-v4.8';
const SHELL = ['./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install', event => {event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener('activate', event => {event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('course-tracker-pwa-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch', event => {
 const req=event.request, url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
 if(req.mode==='navigate') {event.respondWith(fetch(req).then(async res=>{if(res.ok){const c=await caches.open(CACHE);await c.put('./index.html',res.clone());}return res;}).catch(()=>caches.open(CACHE).then(c=>c.match('./index.html'))));return;}
 if(SHELL.some(path=>new URL(path,self.registration.scope).href===url.href))event.respondWith(fetch(req).catch(()=>caches.open(CACHE).then(c=>c.match(req))));
});

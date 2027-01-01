// Keeps the app on the device, so it opens without internet. The folder's own files only
const V='wg-20891e56baf2';
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(async c=>{await c.addAll(['./','icon.png','guide.pdf'].map(u=>new Request(u,{cache:'reload'})));await self.skipWaiting()})));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('wg-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope)||e.request.cache==='no-store')return;
 // The opening page: newest when online, the saved one when not. Other files: the saved one first
 if(e.request.mode==='navigate'&&!e.request.url.endsWith('/guide.pdf'))e.respondWith(fetch(e.request.url,{cache:'no-store'}).then(r=>r.ok?r:Promise.reject()).catch(async()=>await caches.match('./',{ignoreSearch:true})||Response.error()));
 else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});

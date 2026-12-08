const CACHE = 'myexpenses-shell-1.8.1';
const HOME = new URL('index.html', self.registration.scope).href;
self.addEventListener('install', event => {
  event.waitUntil((async()=>{const response=await fetch(HOME,{cache:'reload'});if(!response.ok)throw Error('App unavailable');const cache=await caches.open(CACHE);await cache.put(HOME,response);await self.skipWaiting()})());
});
self.addEventListener('activate', event => {
  event.waitUntil((async()=>{for(const name of await caches.keys())if(name.startsWith('myexpenses-shell-')&&name!==CACHE)await caches.delete(name);await self.clients.claim()})());
});
self.addEventListener('fetch', event => {
  const r=event.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin)return;
  if(r.mode!=='navigate'||!(u.pathname===new URL(HOME).pathname||u.pathname===new URL('./',HOME).pathname))return;
  event.respondWith((async()=>{try{const response=await fetch(r,{cache:'no-store'});if(!response.ok)throw Error('Network response unavailable');const cache=await caches.open(CACHE);await cache.put(HOME,response.clone());return response}catch(e){return await caches.match(HOME)||new Response('MyExpenses is not cached yet. Connect to the internet and reopen.',{status:503,headers:{'Content-Type':'text/plain'}})}})());
});

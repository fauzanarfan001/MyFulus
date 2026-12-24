const SCOPE_URL=new URL(self.registration.scope);
const PREFIX='myfulus:'+SCOPE_URL.pathname+':';
const CACHE=PREFIX+'performance-v86';
const CDN='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4';
const SHELL=['./','index.html','app.js?v=86','manifest.json','icon-192.png','icon-512.png','icon-maskable-512.png','icon.png'];
const localUrls=new Set(SHELL.map(x=>new URL(x,SCOPE_URL).href));
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await cache.addAll(['./','index.html','app.js?v=86','manifest.json'].map(x=>new Request(new URL(x,SCOPE_URL).href,{cache:'reload'})));
  await Promise.all(SHELL.slice(4).map(x=>cache.add(new URL(x,SCOPE_URL).href).catch(()=>{})));
  await cache.add(CDN).catch(()=>{});
  await self.skipWaiting();
 })());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE||key==='myfulus-v4')await caches.delete(key);
  await self.clients.claim();
 })());
});
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET')return;
 const u=new URL(req.url);
 const inScope=u.origin===SCOPE_URL.origin&&u.pathname.startsWith(SCOPE_URL.pathname);
 const nav=inScope&&req.mode==='navigate'&&(u.pathname===SCOPE_URL.pathname||u.pathname===new URL('index.html',SCOPE_URL).pathname);
 const canonical=nav?new URL('index.html',SCOPE_URL).href:u.href;
 if(!nav&&!localUrls.has(u.href)&&u.href!==CDN)return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  // Only explicitly versioned script and pinned CDN are cache-first. Never cache auth or database calls.
  if(u.href===new URL('app.js?v=86',SCOPE_URL).href||u.href===CDN){
   const existing=await cache.match(canonical);if(existing)return existing;
  }
  try{
   const response=await fetch(req);
   if(response.ok)await cache.put(canonical,response.clone()).catch(()=>{});
   return response;
  }catch(err){
   const fallback=await cache.match(canonical);
   if(fallback)return fallback;
   return new Response('Offline: resource unavailable',{status:503,headers:{'Content-Type':'text/plain'}});
  }
 })());
});

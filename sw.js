const V='myfulus-v4';
const SHELL=['./','index.html','manifest.json','icon-192.png','icon-512.png','icon-maskable-512.png','icon.png'];
self.addEventListener('install',e=>{
e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
const r=e.request;
if(r.method!=='GET')return;
const u=new URL(r.url);
// data Supabase selalu lewat jaringan, jangan di-cache
if(u.hostname.endsWith('supabase.co'))return;
// jaringan dulu supaya update langsung muncul; kalau offline pakai cache
e.respondWith(
fetch(r).then(res=>{
if(res.ok&&(u.origin===location.origin||u.hostname==='cdn.jsdelivr.net')){
const c=res.clone();
caches.open(V).then(x=>x.put(r,c));
}
return res;
}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html')))
);
});

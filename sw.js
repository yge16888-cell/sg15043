const key='sg15043-'+'b571532c3c1ad6',base=new URL('./',self.location.href).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(key), res=await fetch(base,{cache:'reload'});
 if(!res.ok||!(await res.clone().text()).includes('history15043:v2'))throw new Error('download');
 await c.put(base,res.clone());await Promise.allSettled(['app180.png','app192.png','app512.png','app.webmanifest','quiz.html'].map(f=>c.add(base+f)));
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{await Promise.all((await caches.keys()).filter(k=>k.startsWith('sg15043-')&&k!==key).map(k=>caches.delete(k)));await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);if(e.request.method!=='GET'||!u.href.startsWith(base))return;
 const page=u.pathname===new URL(base).pathname||u.href.split('?')[0]===base+'index.html';
 e.respondWith((async()=>{const c=await caches.open(key),saved=await c.match(page?base:e.request,{ignoreSearch:true});if(saved)return saved;
 const r=await fetch(e.request);if(r.ok&&u.pathname.endsWith('cards.pdf'))await c.put(e.request,r.clone());return r})())
});
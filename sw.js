/* 인터넷이 없어도 열리게 한다. 연결되면 새 버전을 먼저 받는다 */
const C='sched-8.0';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png','icon-180.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('sched-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const mine=new URL(r.url).origin===location.origin,font=/fonts\.(googleapis|gstatic)\.com$/.test(new URL(r.url).hostname);if(!mine&&!font)return;
 const save=x=>{if(x.ok||x.type==='opaque'){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x};
 e.respondWith(font?caches.match(r).then(m=>m||fetch(r).then(save)):fetch(r).then(save).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./'))))});

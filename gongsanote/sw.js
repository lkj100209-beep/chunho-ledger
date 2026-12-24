// 공사노트: 인터넷이 없어도 열리게 하는 파일. 같은 주소의 다른 앱 저장분은 건드리지 않는다.
const P='gongsanote-'+(self.registration.scope.endsWith('/app/')?'app':'sample')+'-',C=P+'4';
const CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>(x.startsWith(P)&&x!==C)||x==='gongsanote-v1').map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url),mine=u.origin===location.origin;
  if(!mine&&u.hostname!=='cdn.jsdelivr.net')return;
  const keep=s=>{if(s&&(s.ok||s.type==='opaque')){const c=s.clone();caches.open(C).then(x=>x.put(r,c))}return s};
  if(r.mode==='navigate')e.respondWith(fetch(r).then(keep).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))));
  else if(mine&&u.pathname.includes('/custom/'))e.respondWith(fetch(r,{cache:'no-cache'}).then(keep).catch(()=>caches.match(r).then(m=>m||Response.error())));
  else e.respondWith(caches.match(r).then(m=>m||fetch(r).then(keep)));
});

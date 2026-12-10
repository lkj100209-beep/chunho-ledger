'use strict';
const CACHE='haru-stock-app-v1';
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('haru-stock-app-'))await caches.delete(key);await self.clients.claim()})()));
// Shared financial records and password-protected pages are never cached.
self.addEventListener('fetch',event=>{if(event.request.mode!=='navigate')return;event.respondWith(fetch(event.request).catch(()=>new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>하루장부 재고</title><body style="font:16px system-ui;padding:30px;background:#f5f7f3;color:#25422f"><h2>인터넷 연결이 필요합니다</h2><p>직원 공동 장부를 불러오려면 인터넷에 연결한 후 다시 열어 주세요.</p><button onclick="location.reload()">다시 연결</button></body>',{status:503,headers:{'Content-Type':'text/html;charset=utf-8','Cache-Control':'no-store'}})))});

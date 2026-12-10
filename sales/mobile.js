'use strict';
(()=>{function update(){const el=document.getElementById('connectionStatus');if(el)el.textContent=navigator.onLine?'':'오프라인 · 공동 저장에는 인터넷이 필요합니다.'}window.addEventListener('online',update);window.addEventListener('offline',update);update()})();

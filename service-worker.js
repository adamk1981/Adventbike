self.addEventListener('install', e=>{
  e.waitUntil(caches.open('bike-coach-v1').then(cache=>cache.addAll([
    './','./index.html','./style.css','./app.js','./manifest.json','./assets/dancer.svg'
  ])));
});
self.addEventListener('fetch', e=>{
  e.respondWith(caches.match(e.request).then(res=> res || fetch(e.request)));
});

const CACHE='sombrela360-cache-v7';
const ASSETS=[
  './','./index.html','./manifest.webmanifest','./service-worker-v7.js','./favicon.ico','./apple-touch-icon.png','./logo-sombrela360.jpg',
  './icons/icon-32.png','./icons/icon-48.png','./icons/icon-72.png','./icons/icon-96.png','./icons/icon-120.png','./icons/icon-128.png','./icons/icon-144.png','./icons/icon-152.png','./icons/icon-167.png','./icons/icon-180.png','./icons/icon-192.png','./icons/icon-256.png','./icons/icon-384.png','./icons/icon-512.png'
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.map(k=>k!==CACHE&&caches.delete(k)))));self.clients.claim();});
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));});
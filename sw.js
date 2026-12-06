'use strict';
// Działanie offline. Z siecią zawsze pobiera najnowsze pliki; kopia służy bez sieci lub przy bardzo wolnym łączu.
// Nowy plik strony dopisz do FILES, a usunięty skreśl: brakujący plik blokuje instalację trybu offline.
const CACHE='godomy-offline-v1:'+new URL(self.registration.scope).pathname;
const FILES=['./','braki.html','style.css','theme.js','words.js','slug.js','progress.js','app.js','manifest.webmanifest',
 'favicon.svg','koziolki.svg','wielkopolska-outline.svg',
 ...['400','500','600','700'].map(w=>`assets/fonts/dm-sans-${w}.woff2`),
 ...['400','500','600','700','800'].map(w=>`assets/fonts/manrope-${w}.woff2`),
 'assets/icons/icon-192.png'];
const KEYS=new Set(FILES.map(f=>new URL(f,self.registration.scope).href));
const SLOW_MS=3000;

self.addEventListener('install',event=>{
 self.skipWaiting();
 event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll([...KEYS].map(url=>new Request(url,{cache:'no-cache'})))));
});
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url),key=url.origin+url.pathname.replace(/\/index\.html$/,'/');
 if(event.request.method!=='GET'||!KEYS.has(key))return;
 const network=fetch(event.request,{cache:'no-cache'});
 const stored=network.then(async response=>{if(response.ok)await (await caches.open(CACHE)).put(key,response.clone());return response;});
 event.waitUntil(stored.catch(()=>{}));
 event.respondWith((async()=>{
  const copy=await (await caches.open(CACHE)).match(key);
  if(!copy)return stored;
  return Promise.race([stored.then(r=>r.ok?r:copy,()=>copy),new Promise(done=>setTimeout(done,SLOW_MS,copy))]);
 })());
});

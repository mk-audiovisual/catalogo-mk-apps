const CACHE='catalogo-mk-apps-v6';
const ASSETS=['./','./index.html','./manifest.json','./abertura.mp3','./icon-180.png','./icon-192.png','./icon-512.png','./posters/pacote1-rh.jpg','./posters/pacote2-obra-maquinas.jpg','./posters/pacote3-ead-analise-perfil.jpg','./posters/launcher-empresa.jpg','./posters/contratacao-mk.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(ASSETS.map(a=>c.add(a)))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  if(url.pathname.includes('/videos/')) return; // vídeo sempre da rede (streaming)
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return r;}).catch(()=>caches.match(e.request)));
});

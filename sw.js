var C='masbah-phy-v527';
/* كل تطبيقات دوائي على نفس الـorigin، وCache Storage مشترك بينهم.
   فالكاش هنا متسمّى ببادئة خاصة (masbah-phy-) والمسح محصور في البادئة دي بس،
   عشان ما نمسحش أوفلاين تطبيق تاني (الأحياء، الكيمياء، دوائي، المصحف). */
var P='masbah-phy-';
var ASSETS=['./','index.html','data.js','index_meta.js','b1.js','bess.js','icon.svg','icon-192.png','icon-512.png','icon-512-maskable.png','apple-touch-icon.png','manifest.webmanifest'];
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){
  return Promise.all(ASSETS.map(function(u){return c.add(new Request(u,{cache:'reload'})).catch(function(){})}));
}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf(P)===0&&x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
 if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(function(res){
   if(res&&res.status===200&&res.type==='basic'){var cl=res.clone();caches.open(C).then(function(c){c.put(e.request,cl)})}
   return res
 }).catch(function(){return caches.match(e.request).then(function(r){return r||(e.request.mode==='navigate'?caches.match('index.html'):undefined)})}))});

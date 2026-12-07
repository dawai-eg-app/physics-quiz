var C='masbah-phy-v40';
var ASSETS=['./','index.html','data.js','data_c1.js','data_c2.js','data_c3.js','data_c3b.js','figs_c1.js','figs_c2.js','data_c4.js','figs_c4.js','data_c5.js','figs_c5.js','data_c6.js','figs_c6.js','data_c7.js','figs_c7.js','data_c8.js','figs_c8.js','figs_e1.js','figs_e2.js','data_c1_emt.js','data_c1_emt2.js','icon.svg','manifest.webmanifest'];
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(ASSETS).catch(function(){})}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!=C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
 if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(function(res){
   if(res&&res.status===200&&res.type==='basic'){var cl=res.clone();caches.open(C).then(function(c){c.put(e.request,cl)})}
   return res
 }).catch(function(){return caches.match(e.request).then(function(r){return r||caches.match('index.html')})}))});

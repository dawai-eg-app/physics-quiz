var C='masbah-phy-v71';
/* كاشات التطبيق كلها بادئة بـ masbah-phy- والمسح محصور فيها، لأن Cache Storage مشترك
   على نفس الـorigin مع تطبيقات تانية (دوائي، الأحياء، الكيمياء، المصحف، الشيت الذكي). */
var P='masbah-phy-';
var ASSETS=['./','index.html','data.js','data_c1.js','data_c2.js','data_c3.js','data_c3b.js','figs_c1.js','figs_c2.js','figs_c3.js','data_c4.js','figs_c4.js','data_c5.js','figs_c5.js','data_c6.js','figs_c6.js','data_c7.js','figs_c7.js','data_c8.js','figs_model1.js','data_model1.js','figs_model2.js','data_model2.js','data_mulzama.js','data_mulzama2.js','data_mulzama3.js','data_mulzama4.js','data_mulzama5.js','data_mulzama6.js','data_mulzama7.js','data_ministry1.js','figs_c8.js','figs_e1.js','figs_e2.js','figs_e3.js','figs_e4.js','data_c1_emt.js','data_c1_emt2.js','figs_e5.js','figs_e6.js','data_c1_emt3.js','figs_e7.js','data_c1_emt4.js','figs_e10.js','data_c1_emt7.js','icon.svg','manifest.webmanifest'];
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(ASSETS).catch(function(){})}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf(P)===0&&x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
 if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(function(res){
   if(res&&res.status===200&&res.type==='basic'){var cl=res.clone();caches.open(C).then(function(c){c.put(e.request,cl)})}
   return res
 }).catch(function(){return caches.match(e.request).then(function(r){return r||caches.match('index.html')})}))});

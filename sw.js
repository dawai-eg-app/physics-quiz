var C='masbah-phy-v106';
/* كل تطبيقات دوائي على نفس الـorigin، وCache Storage مشترك بينهم.
   فالكاش هنا متسمّى ببادئة خاصة (masbah-phy-) والمسح محصور في البادئة دي بس،
   عشان ما نمسحش أوفلاين تطبيق تاني (الأحياء، الكيمياء، دوائي، المصحف). */
var P='masbah-phy-';
var ASSETS=['./','index.html','data.js','figs_c1.js','data_c1.js','figs_e1.js','figs_e2.js','figs_e3.js','figs_e4.js','data_c1_emt.js','data_c1_emt2.js','figs_e5.js','figs_e6.js','data_c1_emt3.js','figs_e7.js','data_c1_emt4.js','figs_e10.js','data_c1_emt7.js','figs_c2_emt1.js','data_c2_emt1.js','figs_c2_emt1b.js','data_c2_emt1b.js','figs_c2_emt1c.js','data_c2_emt1c.js','figs_c2_emt1d.js','data_c2_emt1d.js','figs_c2_emt1e.js','data_c2_emt1e.js','figs_c2_emt1f.js','data_c2_emt1f.js','figs_c2_emt1g.js','data_c2_emt1g.js','figs_c2_emt1h.js','data_c2_emt1h.js','figs_c2_emt1i.js','data_c2_emt1i.js','figs_c2_emt1j.js','data_c2_emt1j.js','figs_c2_emt1k.js','data_c2_emt1k.js','figs_c2_emt1l.js','data_c2_emt1l.js','figs_c2_emt1e1.js','data_c2_emt1e1.js','figs_c2_emt2e1.js','data_c2_emt2e1.js','figs_c2_emt2m.js','data_c2_emt2m.js','figs_c2_emt2o.js','data_c2_emt2o.js','figs_c2_emt2p.js','data_c2_emt2p.js','figs_c2_emt2q.js','data_c2_emt2q.js','data_c2_emt2r.js','figs_c2_emt2s.js','data_c2_emt2s.js','figs_c2_emt2t.js','data_c2_emt2t.js','figs_c2_emt2u.js','data_c2_emt2u.js','figs_c2_emt2v.js','data_c2_emt2v.js','figs_c2_emt2w.js','data_c2_emt2w.js','figs_c2_emt2x.js','data_c2_emt2x.js','figs_c2_emt2y.js','data_c2_emt2y.js','figs_c2_emt2z.js','data_c2_emt2z.js','figs_c2_emt2aa.js','data_c2_emt2aa.js','figs_c2_emt2ab.js','data_c2_emt2ab.js','figs_c2_emt2ac.js','data_c2_emt2ac.js','figs_c2_emt2ad.js','data_c2_emt2ad.js','figs_c2_emt2ae.js','data_c2_emt2ae.js','figs_c2_emt2af.js','data_c2_emt2af.js','figs_c2.js','data_c2.js','figs_c3.js','data_c3.js','figs_c4.js','data_c4.js','figs_c5.js','data_c5.js','figs_c6.js','data_c6.js','figs_c7.js','data_c7.js','figs_c8.js','data_c8.js','figs_model1.js','figs_model2.js','data_mulzama.js','data_mulzama2.js','data_mulzama3.js','data_mulzama4.js','data_mulzama5.js','data_mulzama6.js','data_mulzama7.js','data_ministry1.js','data_model2.js','figs_model3.js','data_model3.js','essay_3.js','data_model1.js','figs_model4.js','data_model4.js','essay_4.js','icon.svg','manifest.webmanifest'];
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){
  return Promise.all(ASSETS.map(function(u){return c.add(new Request(u,{cache:'reload'})).catch(function(){})}));
}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf(P)===0&&x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
 if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(function(res){
   if(res&&res.status===200&&res.type==='basic'){var cl=res.clone();caches.open(C).then(function(c){c.put(e.request,cl)})}
   return res
 }).catch(function(){return caches.match(e.request).then(function(r){return r||caches.match('index.html')})}))});

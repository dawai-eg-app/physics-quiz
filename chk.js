const fs=require('fs'),vm=require('vm'),path='/downloads/pq/';
const h=fs.readFileSync(path+'index.html','utf8');
const srcs=[...h.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m=>m[1]);
const ctx={};vm.createContext(ctx);
let err=[];
for(const s of srcs){ try{ vm.runInContext(fs.readFileSync(path+s,'utf8'),ctx,{filename:s}); }catch(e){ err.push(s+': '+e.message); } }
const B=ctx.BANK||[];
console.log('scripts',srcs.length,'loaderrors',err.length, err.slice(0,3).join(' | '));
const mcq=B.filter(r=>r.opts&&r.opts.length), es=B.filter(r=>!r.opts||!r.opts.length);
const ns={};let dup=[],badopts=[],badans=[],badwhy=[],badimg=[];
for(const r of mcq){
  if(ns[r.n])dup.push(r.n); ns[r.n]=1;
  if(r.opts.length!==4)badopts.push(r.n);
  if(!(r.ans>=0&&r.ans<=3&&Number.isInteger(r.ans)))badans.push(r.n);
  if(!r.why||r.why.length<15)badwhy.push(r.n);
  if(r.img&&!(r.img in ctx))badimg.push(r.n+':'+r.img);
}
console.log('MCQ',mcq.length,'ESSAY',es.length,'dupN',dup.length,'badopts',badopts.length,'badans',badans.length,'badwhy',badwhy.length,'missingFig',badimg.length);
if(dup.length)console.log('dup',dup.slice(0,10));
if(badimg.length)console.log('missingfigs',badimg.slice(0,10));
const L4=B.filter(r=>r.src&&r.src.includes('الدرس الرابع')&&r.n>=427);
console.log('lesson4 rows',L4.length,'maxN',Math.max(...B.map(r=>r.n)));
const c4={};L4.forEach(r=>{c4[r.n]=(c4[r.n]||0)+1});
console.log('l4 nums',Object.keys(c4).length);

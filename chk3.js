const fs=require('fs'),vm=require('vm');
const html=fs.readFileSync('index.html','utf8');
const srcs=[...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m=>m[1]);
const ctx={console}; vm.createContext(ctx);
vm.runInContext('var BANK=[],ESS=[];',ctx);
let errs=[];
for(const s of srcs){ try{ vm.runInContext(fs.readFileSync(s,'utf8'),ctx,{filename:s}); }catch(e){ errs.push(s+': '+e.message);} }
const B=ctx.BANK, E=ctx.ESS;
console.log('MCQ',B.length,'ESSAY',E.length,'scripts',srcs.length,'errs',errs.length);
const seen=new Map(); let dup=0;
for(const r of B){const k=(r.stem||'').replace(/\s+/g,' ').slice(0,90); if(seen.has(k))dup++; else seen.set(k,1);}
const seenE=new Map(); let dupE=0;
for(const r of E){const k=(r.q||'').replace(/\s+/g,' ').slice(0,90); if(seenE.has(k))dupE++; else seenE.set(k,1);}
console.log('dupMCQ',dup,'dupESS',dupE);
const e3=E.filter(r=>r.src&&r.src.includes('الدرس الرابع')&&/سؤال مقالي (١٥|١٦|١٧|١٨|١٩|٢٠|٢١|٢٢|٢٣|٢٤|٢٥|٢٦|٢٧) /.test(r.src));
let miss=[];
for(const r of e3){ if(!r.img) continue; const [p,k]=r.img.split('.'); if(!ctx[p]||!ctx[p][k]) miss.push(r.img);}
console.log('e3rows',e3.length,'figsMissing',JSON.stringify(miss));
console.log('e2q11ans', (E.find(r=>/سؤال مقالي ١١ /.test(r.src))||{}).a.slice(0,60));

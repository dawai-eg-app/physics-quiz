const fs=require('fs'),vm=require('vm');
const html=fs.readFileSync('index.html','utf8');
const srcs=[...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m=>m[1]);
const ctx={console}; vm.createContext(ctx);
vm.runInContext('var BANK=[],ESS=[];',ctx);
for(const s of srcs){ try{ vm.runInContext(fs.readFileSync(s,'utf8'),ctx,{filename:s}); }catch(e){} }
const E=ctx.ESS.filter(r=>(r.src||'').includes('الدرس الرابع'));
console.log('lesson4 essays',E.length);
for(const r of E){ const m=r.src.match(/مقالي (\S+) \(ص (\d+)\)/); console.log(m?m[1]+'/p'+m[2]+' img='+(r.img?'Y':'N'):'?'); }
for(const r of E){ if(/مقالي (١١|١٣) /.test(r.src)) console.log('---',r.src.slice(-12), r.a.slice(0,140)); }

// بوابة العدّادات: مجموع byBk.n لازم يساوي total، والاتنين لازم يساووا عدد الصفوف الفعلي في b1..b10
const fs=require('fs'),vm=require('vm');
const meta=JSON.parse(fs.readFileSync('index_meta.js','utf8').replace(/^var META=/,'').replace(/;\s*$/,''));
let actual=0, sum=0, ess=0, bad=[];
for(let k=1;k<=10;k++){
  const ctx={console,document:{},window:{},BANK:[],ESS:[],META:JSON.parse(JSON.stringify(meta)),F_E3:{},F_E4:{}};
  ctx.globalThis=ctx; vm.createContext(ctx);
  try{ vm.runInContext(fs.readFileSync('b'+k+'.js','utf8'),ctx,{filename:'b'+k+'.js'}); }catch(e){ bad.push('b'+k+'.js: '+e.message); }
  const n=ctx.BANK.filter(r=>r&&typeof r==='object').length;
  actual+=n; sum+=meta.byBk[k].n; ess+=ctx.ESS.filter(r=>r&&typeof r==='object').length;
  if(meta.byBk[k].n!==n) bad.push('book '+k+': META '+meta.byBk[k].n+' vs actual '+n);
}
{const ctx={console,document:{},window:{},BANK:[],ESS:[],META:JSON.parse(JSON.stringify(meta)),F_E3:{},F_E4:{}};
 ctx.globalThis=ctx; vm.createContext(ctx);
 try{ vm.runInContext(fs.readFileSync('bess.js','utf8'),ctx,{filename:'bess.js'}); }catch(e){ bad.push('bess.js: '+e.message); }
 ess+=ctx.ESS.filter(r=>r&&typeof r==='object').length;}
if(sum!==meta.total) bad.push('sum byBk '+sum+' != total '+meta.total);
if(ess!==meta.ess) bad.push('ess actual '+ess+' != META.ess '+meta.ess);
if(actual!==meta.total) bad.push('actual rows '+actual+' != total '+meta.total);
console.log(JSON.stringify({actual:actual,sumByBk:sum,total:meta.total,essActual:ess,ess:meta.ess,ok:bad.length===0,bad:bad}));
process.exit(bad.length?1:0);

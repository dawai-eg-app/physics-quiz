const fs=require('fs'),vm=require('vm');
const html=fs.readFileSync('/tmp/index_backup.html','utf8');
const files=[...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m=>m[1]).filter(f=>f!=='data.js');
const ctx={console};ctx.window=ctx;vm.createContext(ctx);
const run=f=>vm.runInContext(fs.readFileSync(f,'utf8'),ctx,{filename:f});
run('data.js');
vm.runInContext('var F_E3={},F_E4={};',ctx);
const ranges={};
let prev=ctx.BANK.length;
for(const f of files){
  try{run(f)}catch(e){}
  const now=ctx.BANK.length;
  if(now>prev){const idx=[];for(let i=prev;i<now;i++)if(ctx.BANK[i])idx.push(i);ranges[f]=idx}
  prev=Math.max(prev,now);
}
const groups=JSON.parse(fs.readFileSync('/tmp/groups.json','utf8'));
const gids={};
for(const g in groups){
  const arr=[];
  for(const f of groups[g]) if(ranges[f]) arr.push(...ranges[f]);
  gids[g]=arr;
}
const rows=ctx.BANK.filter(Boolean);
const byBk={};
rows.forEach(q=>{const b=byBk[q.bk]=byBk[q.bk]||{n:0,lessons:{}};b.n++;b.lessons[q.ch]=(b.lessons[q.ch]||0)+1});
console.log(JSON.stringify({total:ctx.BANK.length,rows:rows.length,ess:ctx.ESS.length,gids,byBk}));

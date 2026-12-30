const fs=require("fs"),vm=require("vm");
function load(f){const ctx={console,document:{},window:{},BANK:[],ESS:[],META:{},F_E3:{},F_E4:{}};ctx.globalThis=ctx;vm.createContext(ctx);vm.runInContext(fs.readFileSync(f,"utf8"),ctx);return ctx.BANK.filter(Boolean);}
const ar=s=>s.replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d));
const pg=r=>{const m=(r.src||"").match(/ص\s*([٠-٩]+)/);return m?+ar(m[1]):"";};
const done=new Set([128,127,126,125,124,121,120,119,118,117,116,115,114,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,103,104,105,106,107,108,109,111,112,113]);
const pending=new Set([]);
let out=["id,bk,ch,page,verified"];let id=0,ver=0;
["b1.js","b2.js","b3.js"].forEach((f,fi)=>{
  const B=load(f);
  B.forEach(r=>{
    const p=pg(r);
    const v=(fi===0&&done.has(p)&&!pending.has(id))?1:0;
    if(v)ver++;
    out.push([id,fi+1,p,v].join(","));
    id++;
  });
});
fs.writeFileSync("rows_status.csv",out.join("\n")+"\n");
console.log("rows",id,"verified",ver);

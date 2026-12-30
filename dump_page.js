const fs=require("fs"),vm=require("vm");
const ctx={console,document:{},window:{},BANK:[],ESS:[],META:{},F_E3:{},F_E4:{}};
ctx.globalThis=ctx;vm.createContext(ctx);
for(const f of ["b1.js","b2.js","b3.js"]){vm.runInContext(fs.readFileSync(f,"utf8"),ctx);}
const B=ctx.BANK.filter(Boolean);
const L="أبجد";
const ar="٠١٢٣٤٥٦٧٨٩";const conv=s=>parseInt(String(s).replace(/[٠-٩]/g,d=>ar.indexOf(d)),10);
const pg=r=>{const m=/ص\s*([٠-٩]+)/.exec(r.src||"");return m?conv(m[1]):null;};
const want=Number(process.argv[2]);
let n=0;
B.forEach(function(r,i){
  if(pg(r)!==want)return;
  n++;
  console.log("=== idx"+i+" | س"+r.n+" | type="+r.type+" | ans="+L[r.ans]+" | flag="+(r.flag||"-"));
  console.log("SRC: "+String(r.src).replace(/\s+/g," "));
  console.log("STEM: "+String(r.stem).replace(/\s+/g," "));
  (r.opts||[]).forEach(function(o,k){console.log("  "+L[k]+") "+o+(k===r.ans?"   <=ANS":""));});
  if(r.why)console.log("WHY: "+String(r.why).replace(/\s+/g," ").slice(0,260));
  console.log("");
});
console.log("rows on page "+want+": "+n);

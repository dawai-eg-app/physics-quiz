import cp from 'node:child_process';import fs from 'node:fs';
const url=process.argv[2];const name=process.argv[3];
const profile=fs.mkdtempSync('/tmp/mw6chrome-');
const p=cp.spawn('google-chrome',['--headless','--no-sandbox','--disable-dev-shm-usage','--no-first-run','--remote-debugging-port=19943','--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
const pause=(ms)=>new Promise(r=>setTimeout(r,ms));let tabs,ws;
try{
for(let i=0;i<50;i++){try{tabs=await fetch('http://127.0.0.1:19943/json/list').then(r=>r.json());if(tabs.length)break;}catch{}await pause(100);}
ws=new WebSocket(tabs[0].webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j;});let j=0;let pending=new Map();
ws.onmessage=e=>{let d=JSON.parse(e.data);let z=pending.get(d.id);if(z){pending.delete(d.id);d.error?z[1](new Error(d.error.message)):z[0](d.result);}};
function call(method,params={}){let id=++j;return new Promise((r,e)=>{pending.set(id,[r,e]);ws.send(JSON.stringify({id,method,params}));});}
async function ev(expression){let z=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(z.exceptionDetails)throw Error(z.result.description);return z.result.value;}
await call('Emulation.setDeviceMetricsOverride',{width:460,height:1030,deviceScaleFactor:1.5,mobile:false});await call('Page.enable');await call('Network.enable');await call('Network.setCacheDisabled',{cacheDisabled:true});await call('Page.navigate',{url});
let ok=false;for(let i=0;i<120;i++){if(await ev('document.readyState === "complete" && typeof BANK!=="undefined" && !!document.querySelector("#bp")')){ok=true;break;}await pause(400);}if(!ok)throw Error('app not loaded yet');
await ev("(()=>{const s=document.querySelector('#fbk');if(s){s.value='7';s.dispatchEvent(new Event('change'));}return true})()");
{let got=false;for(let i=0;i<80;i++){if(await ev('typeof F_C7E!=="undefined" && Object.keys(F_C7E).length>0')){got=true;break;}await pause(400);}if(!got)throw Error('chapter 7 bundle did not load');}
const script=`(()=>{const assert=(b,m)=>{if(!b)throw Error(m)};const B=BANK.filter(x=>x.bk===7);const E=B.filter(x=>x.type==="emt"&&x.stem);assert(B.length===179,'bk7 bank 179 got '+B.length);assert(E.length===101,'emt 101 got '+E.length);assert(E.every(q=>q.opts&&q.opts.length===4&&q.stem&&q.why&&q.ans>=0&&q.ans<=3),'schema ok');assert(Object.keys(F_C7A||{}).length===34,'F_C7A 34');assert(Object.keys(F_C7E||{}).length===21,'F_C7E 21');const wi=B.filter(x=>x.img);assert(wi.length>0,'figs');const t=document.querySelector('#ft');assert(Array.from(t.options).some(x=>x.value==='7'),'lesson 7 option');const ess7=ESS.filter(x=>x.bk===7).length;return {bk7:B.length,emt:E.length,figs:wi.length,flags:B.filter(x=>x.flag).length,ess7:ess7,meta:META.total,essTotal:META.ess};})()`;
console.log(await ev(script));
await ev("(()=>{const s=document.querySelector('#fbk');s.value='8';s.dispatchEvent(new Event('change'));return true})()");
{let got=false;for(let i=0;i<80;i++){if(await ev('typeof F_C8E!=="undefined" && Object.keys(F_C8E).length>0')){got=true;break;}await pause(400);}if(!got)throw Error('chapter 8 bundle did not load');}
const s8=`(()=>{const assert=(b,m)=>{if(!b)throw Error(m)};const B=BANK.filter(x=>x.bk===8);const E=B.filter(x=>x.type==="emt"&&x.stem);assert(B.length===283,'bk8 bank 283 got '+B.length);assert(E.length===175,'emt 175 got '+E.length);assert(Object.keys(F_C8A||{}).length===99,'F_C8A 99');assert(Object.keys(F_C8E||{}).length===31,'F_C8E 31');const t=document.querySelector('#ft');const opts=Array.from(t.options).map(o=>o.value);const ess8=ESS.filter(x=>x.bk===8).length;return {bk8:B.length,emt:E.length,flags:B.filter(x=>x.flag).length,ess8:ess8,lessons:opts.join(",")};})()`;
console.log(await ev(s8));

await ev('Promise.all(Array.from(document.images).map(i=>i.decode().catch(()=>{}))).then(()=>true)');
const z=await call('Page.captureScreenshot',{format:'png'});fs.writeFileSync(name,Buffer.from(z.data,'base64'));
}finally{ws?.close();const exited=new Promise(r=>p.once('exit',r));p.kill();if(p.exitCode===null)await Promise.race([exited,pause(3000)]);await fs.promises.rm(profile,{recursive:true,force:true,maxRetries:5,retryDelay:200});}

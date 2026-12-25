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
await ev("(()=>{const s=document.querySelector('#fbk');if(s){s.value='6';s.dispatchEvent(new Event('change'));}return true})()");
{let got=false;for(let i=0;i<80;i++){if(await ev('typeof F_C6L1!=="undefined" && Object.keys(F_C6L1).length>0')){got=true;break;}await pause(400);}if(!got)throw Error('chapter 6 bundle did not load');}
const script=`(()=>{const c={};BANK.forEach(x=>{c[x.bk]=(c[x.bk]||0)+1});const ex=BANK.filter(x=>x.bk===6);return {len:BANK.length,counts:c,meta:META.total,ex6:ex.length,first:ex.slice(0,2).map(x=>({bk:x.bk,ch:x.ch,type:x.type,hasStem:!!x.stem})),f6:typeof F_C6L1,nf6:(typeof F_C6L1!=="undefined")?Object.keys(F_C6L1).length:-1};})()`;
console.log(await ev(script));

await ev('Promise.all(Array.from(document.images).map(i=>i.decode().catch(()=>{}))).then(()=>true)');
const z=await call('Page.captureScreenshot',{format:'png'});fs.writeFileSync(name,Buffer.from(z.data,'base64'));
}finally{ws?.close();const exited=new Promise(r=>p.once('exit',r));p.kill();if(p.exitCode===null)await Promise.race([exited,pause(3000)]);await fs.promises.rm(profile,{recursive:true,force:true,maxRetries:5,retryDelay:200});}

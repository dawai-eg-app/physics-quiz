import cp from 'node:child_process';import fs from 'node:fs';
const profile=fs.mkdtempSync('/tmp/mwdbg-');
const p=cp.spawn('google-chrome',['--headless','--no-sandbox','--disable-dev-shm-usage','--no-first-run','--remote-debugging-port=19951','--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
const pause=ms=>new Promise(r=>setTimeout(r,ms));let tabs,ws;
try{
for(let i=0;i<50;i++){try{tabs=await fetch('http://127.0.0.1:19951/json/list').then(r=>r.json());if(tabs.length)break;}catch{}await pause(100);}
ws=new WebSocket(tabs[0].webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j;});let j=0;const pend=new Map();
ws.onmessage=e=>{const d=JSON.parse(e.data);const z=pend.get(d.id);if(z){pend.delete(d.id);d.error?z[1](new Error(d.error.message)):z[0](d.result);}};
const call=(m,params={})=>new Promise((r,e)=>{const id=++j;pend.set(id,[r,e]);ws.send(JSON.stringify({id,method:m,params}));});
async function ev(x){const z=await call('Runtime.evaluate',{expression:x,returnByValue:true,awaitPromise:true});if(z.exceptionDetails)throw Error(z.result.description);return z.result.value;}
await call('Page.enable');await call('Network.enable');await call('Network.setCacheDisabled',{cacheDisabled:true});
await call('Page.navigate',{url:process.argv[2]});
for(let i=0;i<120;i++){if(await ev('document.readyState==="complete"&&typeof BANK!=="undefined"&&!!document.querySelector("#bp")'))break;await pause(400);}
await ev('(()=>{const s=document.querySelector("#fbk");s.value="8";s.dispatchEvent(new Event("change"));return 1})()');
for(let i=0;i<80;i++){if(await ev('typeof F_C8E!=="undefined"&&Object.keys(F_C8E).length>0'))break;await pause(300);}
console.log(JSON.stringify(await ev(`(()=>{
 const B=BANK.filter(x=>x.bk===8&&x.img);
 const keys=B.map(x=>String(x.img).slice(0,12));
 const uniq={};keys.forEach(k=>uniq[k.slice(0,7)]=(uniq[k.slice(0,7)]||0)+1);
 return {withImg:B.length,prefixes:uniq,stillKeys:B.filter(x=>String(x.img).indexOf("data:")!==0).length,
  sampleStill:B.filter(x=>String(x.img).indexOf("data:")!==0).slice(0,3).map(x=>x.img)};})()`)));
}finally{ws?.close();const ex=new Promise(r=>p.once('exit',r));p.kill();if(p.exitCode===null)await Promise.race([ex,pause(3000)]);await fs.promises.rm(profile,{recursive:true,force:true,maxRetries:5,retryDelay:200});}

import cp from 'node:child_process';import fs from 'node:fs';
const url=process.argv[2];
const profile=fs.mkdtempSync('/tmp/dbgchrome-');
const p=cp.spawn('google-chrome',['--headless','--no-sandbox','--disable-dev-shm-usage','--no-first-run','--remote-debugging-port=19951','--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
const pause=(ms)=>new Promise(r=>setTimeout(r,ms));let tabs,ws;
try{
for(let i=0;i<50;i++){try{tabs=await fetch('http://127.0.0.1:19951/json/list').then(r=>r.json());if(tabs.length)break;}catch{}await pause(100);}
ws=new WebSocket(tabs[0].webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j;});let j=0;let pending=new Map();
ws.onmessage=e=>{let d=JSON.parse(e.data);let z=pending.get(d.id);if(z){pending.delete(d.id);d.error?z[1](new Error(d.error.message)):z[0](d.result);}};
function call(method,params={}){let id=++j;return new Promise((r,e)=>{pending.set(id,[r,e]);ws.send(JSON.stringify({id,method,params}));});}
async function ev(expression){let z=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(z.exceptionDetails)return {ERR:z.result.description};return z.result.value;}
await call('Runtime.enable');await call('Page.enable');await call('Network.enable');await call('Network.setCacheDisabled',{cacheDisabled:true});
const errs=[];ws.addEventListener('message',e=>{const d=JSON.parse(e.data);if(d.method==='Runtime.exceptionThrown')errs.push(d.params.exceptionDetails.exception&&d.params.exceptionDetails.exception.description||JSON.stringify(d.params.exceptionDetails.text));if(d.method==='Log.entryAdded'&&d.params.entry.level==='error')errs.push(d.params.entry.text);});
await call('Page.navigate',{url});
await pause(12000);
console.log('state',JSON.stringify(await ev('({rs:document.readyState,bank:typeof BANK!=="undefined"?BANK.length:null,c4l2:typeof BANK!=="undefined"?BANK.filter(x=>x.bk===4&&x.ch===2).length:null,noimg:typeof BANK!=="undefined"?BANK.filter(x=>x.bk===4&&x.ch===2&&x.img&&String(x.img).slice(0,11)!=="data:image/").map(x=>x.n+String.fromCharCode(58)+String(x.img).slice(0,18)):null,withimg:typeof BANK!=="undefined"?BANK.filter(x=>x.bk===4&&x.ch===2&&x.img).length:null,exam:typeof BANK!=="undefined"?BANK.filter(x=>x.type==="exam").length:null,figs:typeof F_C4L2!=="undefined"?Object.keys(F_C4L2).length:null,ids:Array.from(document.querySelectorAll("[id]")).map(e=>e.id).slice(0,25)})')));
console.log('errs',JSON.stringify(errs.slice(0,5)));
}finally{ws?.close();const exited=new Promise(r=>p.once('exit',r));p.kill();if(p.exitCode===null)await Promise.race([exited,pause(3000)]);await fs.promises.rm(profile,{recursive:true,force:true,maxRetries:5,retryDelay:200});}

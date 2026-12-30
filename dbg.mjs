import cp from 'node:child_process';import fs from 'node:fs';
const profile=fs.mkdtempSync('/tmp/mw8chrome-');
const p=cp.spawn('google-chrome',['--headless','--no-sandbox','--disable-dev-shm-usage','--no-first-run','--remote-debugging-port=19953','--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
const pause=(ms)=>new Promise(r=>setTimeout(r,ms));let tabs,ws;
try{
for(let i=0;i<50;i++){try{tabs=await fetch('http://127.0.0.1:19953/json/list').then(r=>r.json());if(tabs.length)break;}catch{}await pause(100);}
ws=new WebSocket(tabs[0].webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j;});let j=0;let pending=new Map();
ws.onmessage=e=>{let d=JSON.parse(e.data);let z=pending.get(d.id);if(z){pending.delete(d.id);d.error?z[1](new Error(d.error.message)):z[0](d.result);}};
function call(m,params={}){let id=++j;return new Promise((r,e)=>{pending.set(id,[r,e]);ws.send(JSON.stringify({id,method:m,params}));});}
async function ev(x){let z=await call('Runtime.evaluate',{expression:x,returnByValue:true,awaitPromise:true});if(z.exceptionDetails)throw Error(JSON.stringify(z.exceptionDetails).slice(0,400));return z.result.value;}
await call('Emulation.setDeviceMetricsOverride',{width:460,height:1030,deviceScaleFactor:1.5,mobile:false});
await call('Page.enable');await call('Network.enable');await call('Network.setCacheDisabled',{cacheDisabled:true});
await call('Page.navigate',{url:'https://dawai-eg-app.github.io/physics-quiz/'});
for(let i=0;i<120;i++){if(await ev('document.readyState==="complete"&&typeof BANK!=="undefined"&&!!document.querySelector("#bp")'))break;await pause(400);}
await ev("document.querySelector('#be').click();true");await pause(1500);
console.log('selects:',await ev("Array.from(document.querySelectorAll('select')).map(s=>s.id+':'+Array.from(s.options).map(o=>o.value).join('|')).join(' ;; ')"));
console.log('cards total:',await ev("document.querySelectorAll('#elist details').length"));
console.log('sample:',await ev("Array.from(document.querySelectorAll('#elist details')).slice(0,3).map(d=>d.textContent.slice(0,90)).join(' ### ')"));
await ev("(()=>{const eb=document.querySelector('#eb');eb.value='4';eb.dispatchEvent(new Event('change'));return true})()");await pause(1200);
console.log('after bk=4 cards:',await ev("document.querySelectorAll('#elist details').length"));
console.log('sample4:',await ev("Array.from(document.querySelectorAll('#elist details')).slice(0,2).map(d=>d.textContent.slice(0,120)).join(' ### ')"));
console.log('lesson opts:',await ev("(()=>{const ec=document.querySelector('#ec');return ec?Array.from(ec.options).map(o=>o.value+':'+o.textContent).join('|'):'none'})()"));
}finally{ws?.close();const ex=new Promise(r=>p.once('exit',r));p.kill();if(p.exitCode===null)await Promise.race([ex,pause(3000)]);await fs.promises.rm(profile,{recursive:true,force:true,maxRetries:5,retryDelay:200});}

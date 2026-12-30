import cp from 'node:child_process';import fs from 'node:fs';
const profile=fs.mkdtempSync('/tmp/mwa-chrome-');
const p=cp.spawn('google-chrome',['--headless','--no-sandbox','--disable-dev-shm-usage','--no-first-run','--remote-debugging-port=19957','--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
const pause=(ms)=>new Promise(r=>setTimeout(r,ms));let tabs,ws;
try{
for(let i=0;i<50;i++){try{tabs=await fetch('http://127.0.0.1:19957/json/list').then(r=>r.json());if(tabs.length)break;}catch{}await pause(100);}
ws=new WebSocket(tabs[0].webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j;});let j=0;let pending=new Map();
ws.onmessage=e=>{let d=JSON.parse(e.data);let z=pending.get(d.id);if(z){pending.delete(d.id);d.error?z[1](new Error(d.error.message)):z[0](d.result);}};
function call(m,params={}){let id=++j;return new Promise((r,e)=>{pending.set(id,[r,e]);ws.send(JSON.stringify({id,method:m,params}));});}
async function ev(x){let z=await call('Runtime.evaluate',{expression:x,returnByValue:true,awaitPromise:true});if(z.exceptionDetails)throw Error(JSON.stringify(z.exceptionDetails).slice(0,400));return z.result.value;}
await call('Emulation.setDeviceMetricsOverride',{width:460,height:1030,deviceScaleFactor:1.5,mobile:false});
await call('Page.enable');await call('Network.enable');await call('Network.setCacheDisabled',{cacheDisabled:true});
await call('Page.navigate',{url:'https://dawai-eg-app.github.io/physics-quiz/'});
for(let i=0;i<120;i++){if(await ev('document.readyState==="complete"&&typeof BANK!=="undefined"&&!!document.querySelector("#bp")'))break;await pause(400);}
await ev("document.querySelector('#be').click();true");await pause(1200);
console.log('hm:',await ev("(()=>{const e=document.querySelector('#hm');return e?e.tagName+':'+e.textContent.trim().slice(0,40):'none'})()"));
console.log('inputs:',await ev("Array.from(document.querySelectorAll('input,button')).map(e=>e.id+':'+(e.placeholder||e.textContent||'').slice(0,20)).slice(0,25).join(' | ')"));
console.log('BANK len:',await ev("typeof BANK!=='undefined'?BANK.length:'na'"));
console.log('BANK4 exam rows:',await ev("typeof BANK!=='undefined'?BANK.filter(r=>r.bk===4&&r.type==='exam').length:'na'"));
await ev("(()=>{const eb=document.querySelector('#eb');eb.value='4';eb.dispatchEvent(new Event('change'));return true})()");await pause(800);
console.log('et options:',await ev("(()=>{const e=document.querySelector('#et');return e?Array.from(e.options).map(o=>o.value).join('|'):'none'})()"));
await ev("(()=>{const e=document.querySelector('#et');e.value='exam';e.dispatchEvent(new Event('change'));return true})()");await pause(1200);
console.log('cards after et=exam:',await ev("document.querySelectorAll('#elist details').length"));
console.log('has482:',await ev("Array.from(document.querySelectorAll('#elist details')).filter(d=>d.textContent.indexOf('٤٨٢')>=0).length"));
console.log('hm again:',await ev("(()=>{const e=document.querySelector('#hm');return e?e.textContent.trim().slice(0,30)+' / '+e.outerHTML.slice(0,80):'none'})()"));
}finally{ws?.close();const ex=new Promise(r=>p.once('exit',r));p.kill();if(p.exitCode===null)await Promise.race([ex,pause(3000)]);await fs.promises.rm(profile,{recursive:true,force:true,maxRetries:5,retryDelay:200});}

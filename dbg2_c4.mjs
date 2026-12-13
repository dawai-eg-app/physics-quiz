import cp from 'node:child_process';import fs from 'node:fs';
const url=process.argv[2];
const profile=fs.mkdtempSync('/tmp/dbg2chrome-');
const p=cp.spawn('google-chrome',['--headless','--no-sandbox','--disable-dev-shm-usage','--no-first-run','--remote-debugging-port=19961','--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
const pause=(ms)=>new Promise(r=>setTimeout(r,ms));let tabs,ws;
try{
for(let i=0;i<50;i++){try{tabs=await fetch('http://127.0.0.1:19961/json/list').then(r=>r.json());if(tabs.length)break;}catch{}await pause(100);}
ws=new WebSocket(tabs[0].webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j;});let j=0;let pending=new Map();
ws.onmessage=e=>{let d=JSON.parse(e.data);let z=pending.get(d.id);if(z){pending.delete(d.id);d.error?z[1](new Error(d.error.message)):z[0](d.result);}};
function call(method,params={}){let id=++j;return new Promise((r,e)=>{pending.set(id,[r,e]);ws.send(JSON.stringify({id,method,params}));});}
async function ev(expression){let z=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(z.exceptionDetails)return {ERR:z.result.description};return z.result.value;}
await call('Page.enable');await call('Network.enable');await call('Network.setCacheDisabled',{cacheDisabled:true});
await call('Page.navigate',{url});
await pause(9000);
console.log(JSON.stringify(await ev(`(()=>{const B=BANK.filter(x=>x.bk===4&&x.ch===1&&x.type==="exam");const f=document.querySelector('#fbk');f.value='4';f.dispatchEvent(new Event('change'));const t=document.querySelector('#ft');t.value='1';t.dispatchEvent(new Event('change'));document.querySelector('#fn').value='120';document.querySelector('#bp').click();const mine=S.list.filter(q=>q.type==='exam'&&q.bk===4&&q.ch===1);return {n:S.list.length,mine:mine.length,bankFirst:B.slice(0,2).map(q=>[q.n,q.opts]),listFirst:mine.slice(0,2).map(q=>[q.n,q.opts,q.type,q.bk,q.ch]),hasS:typeof S!=='undefined',keys:Object.keys(mine[0]||{})};})()`)));
}finally{ws?.close();const exited=new Promise(r=>p.once('exit',r));p.kill();if(p.exitCode===null)await Promise.race([exited,pause(3000)]);await fs.promises.rm(profile,{recursive:true,force:true,maxRetries:5,retryDelay:200});}

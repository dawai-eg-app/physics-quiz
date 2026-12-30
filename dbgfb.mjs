import cp from 'node:child_process';import fs from 'node:fs';
const profile=fs.mkdtempSync('/tmp/mwd-chrome-');
const p=cp.spawn('google-chrome',['--headless','--no-sandbox','--disable-dev-shm-usage','--no-first-run','--remote-debugging-port=19971','--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
const pause=(ms)=>new Promise(r=>setTimeout(r,ms));let tabs,ws;
try{
for(let i=0;i<50;i++){try{tabs=await fetch('http://127.0.0.1:19971/json/list').then(r=>r.json());if(tabs.length)break;}catch{}await pause(100);}
ws=new WebSocket(tabs[0].webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j;});let j=0;let pending=new Map();
ws.onmessage=e=>{let d=JSON.parse(e.data);let z=pending.get(d.id);if(z){pending.delete(d.id);d.error?z[1](new Error(d.error.message)):z[0](d.result);}};
function call(m,params={}){let id=++j;return new Promise((r,e)=>{pending.set(id,[r,e]);ws.send(JSON.stringify({id,method:m,params}));});}
async function ev(x){let z=await call('Runtime.evaluate',{expression:x,returnByValue:true,awaitPromise:true});if(z.exceptionDetails)throw Error(JSON.stringify(z.exceptionDetails).slice(0,500));return z.result.value;}
await call('Emulation.setDeviceMetricsOverride',{width:430,height:1100,deviceScaleFactor:2,mobile:false});
await call('Page.enable');await call('Network.enable');await call('Network.setCacheDisabled',{cacheDisabled:true});
await call('Page.navigate',{url:'http://127.0.0.1:8098/'});
for(let i=0;i<120;i++){if(await ev('document.readyState==="complete"&&typeof BANK!=="undefined"&&typeof start==="function"'))break;await pause(400);}
await ev('loadB(4).then(()=>true)');
for(let i=0;i<80;i++){if(await ev("typeof BANK!=='undefined'&&BANK.some(r=>r.gid===3291)"))break;await pause(300);}
console.log(await ev(`(function(){var q=BANK.filter(Boolean).filter(x=>(x.src||'').indexOf('ص ٤٨٨ س٣٠ (٣)')>=0)[0];F.min=60;start([q],'train');pick(S.list[0].ans);
 var fb=document.querySelector('#fb');
 return JSON.stringify({src:q.src,gid:q.gid,whyLen:q.why.length, htmlLen:fb.innerHTML.length, txtLen:fb.innerText.length, hasNote:fb.innerText.indexOf('ملاحظة على المفتاح')>=0, tail:fb.innerText.slice(-160), rectH:fb.getBoundingClientRect().height, scrollH:fb.scrollHeight, bodyH:document.body.scrollHeight});})()`));
}finally{ws?.close();const ex=new Promise(r=>p.once('exit',r));p.kill();if(p.exitCode===null)await Promise.race([ex,pause(3000)]);await fs.promises.rm(profile,{recursive:true,force:true,maxRetries:5,retryDelay:200});}

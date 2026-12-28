import cp from 'node:child_process';import fs from 'node:fs';
const url=process.argv[2];const out=process.argv[3];
const profile=fs.mkdtempSync('/tmp/mw78-');
const p=cp.spawn('google-chrome',['--headless','--no-sandbox','--disable-dev-shm-usage','--no-first-run','--remote-debugging-port=19947','--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
const pause=ms=>new Promise(r=>setTimeout(r,ms));let tabs,ws;
try{
for(let i=0;i<50;i++){try{tabs=await fetch('http://127.0.0.1:19947/json/list').then(r=>r.json());if(tabs.length)break;}catch{}await pause(100);}
ws=new WebSocket(tabs[0].webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j;});let j=0;const pend=new Map();
ws.onmessage=e=>{const d=JSON.parse(e.data);const z=pend.get(d.id);if(z){pend.delete(d.id);d.error?z[1](new Error(d.error.message)):z[0](d.result);}};
const call=(m,params={})=>new Promise((r,e)=>{const id=++j;pend.set(id,[r,e]);ws.send(JSON.stringify({id,method:m,params}));});
async function ev(x){const z=await call('Runtime.evaluate',{expression:x,returnByValue:true,awaitPromise:true});if(z.exceptionDetails)throw Error(z.result.description);return z.result.value;}
const shot=async f=>{const z=await call('Page.captureScreenshot',{format:'png'});fs.writeFileSync(f,Buffer.from(z.data,'base64'));};
await call('Emulation.setDeviceMetricsOverride',{width:460,height:1030,deviceScaleFactor:1.5,mobile:false});
await call('Page.enable');await call('Network.enable');await call('Network.setCacheDisabled',{cacheDisabled:true});
await call('Page.navigate',{url});
let ok=false;for(let i=0;i<120;i++){if(await ev('document.readyState==="complete"&&typeof BANK!=="undefined"&&!!document.querySelector("#bp")')){ok=true;break}await pause(400);}
if(!ok)throw Error('app not loaded');
console.log('placeholder-before-figs', await ev('FIGH("F_C8A.q1").indexOf("figph")>0'));
await ev('(()=>{const s=document.querySelector("#fbk");s.value="7";s.dispatchEvent(new Event("change"));return 1})()');
for(let i=0;i<80;i++){if(await ev('typeof F_C7A!=="undefined"&&Object.keys(F_C7A).length>0'))break;await pause(300);}
console.log('ch7', JSON.stringify(await ev(`(()=>{const B=BANK.filter(x=>x.bk===7),E=B.filter(x=>x.type==="emt"&&x.stem);
const opts=Array.from(document.querySelector("#ft").options).map(o=>o.value+":"+o.text.slice(0,20));
const m=document.body.innerText.match(/المطابقة: [٠-٩]+/);
return {bank:B.length,emt:E.length,ess:ESS.filter(x=>x.bk===7).length,flags:B.filter(x=>x.flag).length,match:m?m[0]:null,opts:opts};})()`)));
await ev('Promise.all(Array.from(document.images).map(i=>i.decode().catch(()=>{}))).then(()=>1)');
await shot(out+'_ch7.png');
await ev('(()=>{const s=document.querySelector("#fbk");s.value="8";s.dispatchEvent(new Event("change"));return 1})()');
for(let i=0;i<80;i++){if(await ev('typeof F_C8E!=="undefined"&&Object.keys(F_C8E).length>0'))break;await pause(300);}
console.log('ch8', JSON.stringify(await ev(`(()=>{const B=BANK.filter(x=>x.bk===8),E=B.filter(x=>x.type==="emt"&&x.stem);
const opts=Array.from(document.querySelector("#ft").options).map(o=>o.value+":"+o.text.slice(0,20));
const m=document.body.innerText.match(/المطابقة: [٠-٩]+/);
return {bank:B.length,emt:E.length,ess:ESS.filter(x=>x.bk===8).length,flags:B.filter(x=>x.flag).length,meta:META.total,essTotal:META.ess,opts:opts,match:m?m[0]:null};})()`)));
await shot(out+'_ch8.png');
await ev('(()=>{const c=document.querySelector("#ff");c.checked=true;c.dispatchEvent(new Event("change"));return 1})()');
await pause(300);
await ev('(()=>{document.querySelector("#bp").click();return 1})()');
await pause(1500);
console.log('quiz', JSON.stringify(await ev(`(()=>{const im=document.querySelector("img.fig");
return {imgs:document.querySelectorAll("img.fig").length,ph:document.querySelectorAll(".figph").length,decoded:im?(im.complete&&im.naturalWidth>0):false};})()`)));
await pause(600);
await shot(out+'_q.png');
}finally{ws?.close();const ex=new Promise(r=>p.once('exit',r));p.kill();if(p.exitCode===null)await Promise.race([ex,pause(3000)]);await fs.promises.rm(profile,{recursive:true,force:true,maxRetries:5,retryDelay:200});}

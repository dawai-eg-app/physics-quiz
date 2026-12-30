import cp from 'node:child_process';import fs from 'node:fs';
const url=process.argv[2];const name=process.argv[3];
const profile=fs.mkdtempSync('/tmp/mw6chrome-');
const p=cp.spawn('google-chrome',['--headless','--no-sandbox','--disable-dev-shm-usage','--no-first-run','--remote-debugging-port=19947','--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
const pause=(ms)=>new Promise(r=>setTimeout(r,ms));let tabs,ws;
try{
for(let i=0;i<50;i++){try{tabs=await fetch('http://127.0.0.1:19947/json/list').then(r=>r.json());if(tabs.length)break;}catch{}await pause(100);}
ws=new WebSocket(tabs[0].webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j;});let j=0;let pending=new Map();
ws.onmessage=e=>{let d=JSON.parse(e.data);let z=pending.get(d.id);if(z){pending.delete(d.id);d.error?z[1](new Error(d.error.message)):z[0](d.result);}};
function call(method,params={}){let id=++j;return new Promise((r,e)=>{pending.set(id,[r,e]);ws.send(JSON.stringify({id,method,params}));});}
async function ev(expression){let z=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(z.exceptionDetails)throw Error(JSON.stringify(z.exceptionDetails).slice(0,600));return z.result.value;}
await call('Emulation.setDeviceMetricsOverride',{width:460,height:1030,deviceScaleFactor:1.5,mobile:false});await call('Page.enable');await call('Network.enable');await call('Network.setCacheDisabled',{cacheDisabled:true});await call('Page.navigate',{url});
let ok=false;for(let i=0;i<120;i++){if(await ev('document.readyState === "complete" && typeof BANK!=="undefined" && !!document.querySelector("#bp")')){ok=true;break;}await pause(400);}if(!ok)throw Error('app not loaded yet');
await ev("(()=>{const b=document.querySelector('#be');if(!b)throw Error('no #be');b.click();return true})()");
let got=false;for(let i=0;i<120;i++){if(await ev('typeof ESS!=="undefined" && ESS.filter(function(e){return e.src&&e.src.indexOf("ص ٤٩٦")>0}).length>=6')){got=true;break;}await pause(400);}if(!got)throw Error('ess bundle did not load');
const script=`(async()=>{const assert=(b,m)=>{if(!b)throw Error(m)};
const mine=ESS.filter(e=>e.src&&e.src.indexOf('ص ٤٩٦')>0);
assert(mine.length===6,'6 rows got '+mine.length);
assert(mine.every(e=>e.bk===4&&e.ch===3&&e.type==='exam'),'bk/ch/type');
assert(mine.every(e=>e.q&&e.q.length>40&&e.a&&e.a.length>40),'q/a present');
const withImg=mine.filter(e=>e.img);
assert(withImg.length===4,'4 figures got '+withImg.length);
assert(withImg.every(e=>typeof e.img==='string'&&e.img.indexOf('data:image/webp')===0),'all imgs resolved to webp data');
const eb=document.querySelector('#eb');eb.value='4';eb.dispatchEvent(new Event('change'));
await new Promise(r=>setTimeout(r,800));
const ec=document.querySelector('#ec');if(ec){ec.value='3';ec.dispatchEvent(new Event('change'));}
await new Promise(r=>setTimeout(r,600));
const ds=Array.from(document.querySelectorAll('#elist details'));
const ours=ds.filter(d=>d.textContent.indexOf('ص ٤٩٦')>=0);
assert(ours.length===6,'rendered 6 got '+ours.length);
const imgs=ours.flatMap(d=>Array.from(d.querySelectorAll('img.fig')));
assert(imgs.length===4,'rendered 4 figs got '+imgs.length);
ds.forEach(d=>d.open=false);
ds.forEach(d=>{if(ours.indexOf(d)<0)d.style.display='none'});
ours.forEach(d=>d.open=true);
ours[1].scrollIntoView({block:'start'});
await Promise.all(Array.from(document.images).map(i=>i.decode().catch(()=>{})));
return {ess:ESS.length,rows:mine.length,figs:imgs.length,rendered:ours.length,meta:META.ess,dims:imgs.map(i=>i.naturalWidth+'x'+i.naturalHeight)};})()`;
console.log(await ev(script));
await ev('Promise.all(Array.from(document.images).map(i=>i.decode().catch(()=>{}))).then(()=>true)');
let z=await call('Page.captureScreenshot',{format:'png'});
fs.writeFileSync(name,Buffer.from(z.data,'base64'));
await ev("document.querySelectorAll('#elist details')[0].scrollIntoView({block:'start'});window.scrollBy(0,0);true");
await ev("window.scrollBy(0,1500);true");
await pause(400);
z=await call('Page.captureScreenshot',{format:'png'});
fs.writeFileSync(name.replace('.png','_b.png'),Buffer.from(z.data,'base64'));
}finally{ws?.close();const exited=new Promise(r=>p.once('exit',r));p.kill();if(p.exitCode===null)await Promise.race([exited,pause(3000)]);await fs.promises.rm(profile,{recursive:true,force:true,maxRetries:5,retryDelay:200});}

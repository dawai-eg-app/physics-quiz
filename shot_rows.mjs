import cp from 'node:child_process';import fs from 'node:fs';
const url=process.argv[2];const prefix=process.argv[3];const frags=JSON.parse(process.argv[4]);
const profile=fs.mkdtempSync('/tmp/mw7chrome-');
const p=cp.spawn('google-chrome',['--headless','--no-sandbox','--disable-dev-shm-usage','--no-first-run','--remote-debugging-port=19951','--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
const pause=(ms)=>new Promise(r=>setTimeout(r,ms));let tabs,ws;
try{
for(let i=0;i<50;i++){try{tabs=await fetch('http://127.0.0.1:19951/json/list').then(r=>r.json());if(tabs.length)break;}catch{}await pause(100);}
ws=new WebSocket(tabs[0].webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j;});let j=0;let pending=new Map();
ws.onmessage=e=>{let d=JSON.parse(e.data);let z=pending.get(d.id);if(z){pending.delete(d.id);d.error?z[1](new Error(d.error.message)):z[0](d.result);}};
function call(method,params={}){let id=++j;return new Promise((r,e)=>{pending.set(id,[r,e]);ws.send(JSON.stringify({id,method,params}));});}
async function ev(expression){let z=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(z.exceptionDetails)throw Error(JSON.stringify(z.exceptionDetails).slice(0,600));return z.result.value;}
await call('Emulation.setDeviceMetricsOverride',{width:460,height:1030,deviceScaleFactor:1.5,mobile:false});await call('Page.enable');await call('Network.enable');await call('Network.setCacheDisabled',{cacheDisabled:true});await call('Page.navigate',{url});
let ok=false;for(let i=0;i<120;i++){if(await ev('document.readyState === "complete" && typeof BANK!=="undefined" && !!document.querySelector("#bp")')){ok=true;break;}await pause(400);}if(!ok)throw Error('app not loaded yet');
await ev("(()=>{const b=document.querySelector('#be');if(!b)throw Error('no #be');b.click();return true})()");
await pause(1200);
const setup=`(async()=>{const eb=document.querySelector('#eb');if(eb){eb.value='4';eb.dispatchEvent(new Event('change'));}
await new Promise(r=>setTimeout(r,900));
const ec=document.querySelector('#ec');if(ec){ec.value='3';ec.dispatchEvent(new Event('change'));}
await new Promise(r=>setTimeout(r,900));
return document.querySelectorAll('#elist details').length;})()`;
console.log('cards after filter:',await ev(setup));
const fragsJson=JSON.stringify(frags);
const prep=`(async()=>{const frags=${fragsJson};const ds=Array.from(document.querySelectorAll('#elist details'));
const found=frags.map(f=>ds.findIndex(d=>d.textContent.indexOf(f)>=0));
ds.forEach(d=>d.style.display='none');
const out=[];
for(let i=0;i<frags.length;i++){const idx=found[i];if(idx<0){out.push(null);continue;}const d=ds[idx];d.style.display='';d.open=true;out.push(idx);}
await new Promise(r=>setTimeout(r,600));
await Promise.all(Array.from(document.images).map(i=>i.decode().catch(()=>{})));
return out;})()`;
const idxs=await ev(prep);console.log('found idxs:',idxs);
for(let k=0;k<frags.length;k++){
  if(idxs[k]==null){console.log('MISS',k,frags[k]);continue;}
  const rect=await ev(`(()=>{const ds=Array.from(document.querySelectorAll('#elist details')).filter(d=>d.style.display!=='none');const d=ds[${k}];d.scrollIntoView({block:'start'});const r=d.getBoundingClientRect();return {x:r.left+window.scrollX,y:r.top+window.scrollY,w:r.width,h:Math.min(r.height,1400)};})()`);
  await pause(300);
  const z=await call('Page.captureScreenshot',{format:'png',clip:{x:rect.x,y:rect.y,width:rect.w,height:rect.h,scale:1.5}});
  fs.writeFileSync(prefix+'_'+(k+1)+'.png',Buffer.from(z.data,'base64'));
  console.log('shot',k+1,JSON.stringify(rect));
}
}finally{ws?.close();const exited=new Promise(r=>p.once('exit',r));p.kill();if(p.exitCode===null)await Promise.race([exited,pause(3000)]);await fs.promises.rm(profile,{recursive:true,force:true,maxRetries:5,retryDelay:200});}

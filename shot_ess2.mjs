import cp from 'node:child_process';import fs from 'node:fs';
const url=process.argv[2];const prefix=process.argv[3];const frags=JSON.parse(process.argv[4]);
const profile=fs.mkdtempSync('/tmp/mwc-chrome-');
const p=cp.spawn('google-chrome',['--headless','--no-sandbox','--disable-dev-shm-usage','--no-first-run','--remote-debugging-port=19963','--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
const pause=(ms)=>new Promise(r=>setTimeout(r,ms));let tabs,ws;
try{
for(let i=0;i<50;i++){try{tabs=await fetch('http://127.0.0.1:19963/json/list').then(r=>r.json());if(tabs.length)break;}catch{}await pause(100);}
ws=new WebSocket(tabs[0].webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j;});let j=0;let pending=new Map();
ws.onmessage=e=>{let d=JSON.parse(e.data);let z=pending.get(d.id);if(z){pending.delete(d.id);d.error?z[1](new Error(d.error.message)):z[0](d.result);}};
function call(m,params={}){let id=++j;return new Promise((r,e)=>{pending.set(id,[r,e]);ws.send(JSON.stringify({id,method:m,params}));});}
async function ev(x){let z=await call('Runtime.evaluate',{expression:x,returnByValue:true,awaitPromise:true});if(z.exceptionDetails)throw Error(JSON.stringify(z.exceptionDetails).slice(0,500));return z.result.value;}
await call('Emulation.setDeviceMetricsOverride',{width:430,height:1100,deviceScaleFactor:2,mobile:false});
await call('Page.enable');await call('Network.enable');await call('Network.setCacheDisabled',{cacheDisabled:true});
await call('Page.navigate',{url});
for(let i=0;i<120;i++){if(await ev('document.readyState==="complete"&&typeof BANK!=="undefined"&&typeof start==="function"'))break;await pause(400);}
await ev(`loadB("ess").then(()=>true)`);
await pause(900);
console.log('ess rows:',await ev('ESS.length'));
await ev('essays()');
await pause(300);
await ev(`(function(){var b=$("eb");b.value="4";b.onchange();var c=$("ec");if(c){c.value="3";if(c.onchange)c.onchange();}return true;})()`);
await pause(600);
for(let k=0;k<frags.length;k++){
  const f=frags[k];
  const r=await ev(`(function(){var f=${JSON.stringify(f)};var ds=[...document.querySelectorAll("#elist details")];var d=ds.find(x=>x.textContent.indexOf(f)>=0);if(!d)return "MISS:"+ds.length;d.open=true;d.scrollIntoView();return "OK";})()`);
  console.log('row',k+1,r);
  if(String(r).indexOf('MISS')===0)continue;
  await pause(700);
  await ev('Promise.all(Array.from(document.images).map(i=>i.decode().catch(()=>{}))).then(()=>true)');
  const rect=await ev(`(function(){var f=${JSON.stringify(f)};var ds=[...document.querySelectorAll("#elist details")];var d=ds.find(x=>x.textContent.indexOf(f)>=0);var a=d.getBoundingClientRect();return {x:a.left+window.scrollX,y:a.top+window.scrollY,w:a.width,h:a.height};})()`);
  const z=await call('Page.captureScreenshot',{format:'png',clip:{x:rect.x,y:rect.y,width:rect.w,height:Math.min(rect.h,2600),scale:2}});
  fs.writeFileSync(prefix+'_'+(k+1)+'.png',Buffer.from(z.data,'base64'));
  console.log('shot',k+1,Math.round(rect.w),Math.round(rect.h));
}
}finally{ws?.close();const ex=new Promise(r=>p.once('exit',r));p.kill();if(p.exitCode===null)await Promise.race([ex,pause(3000)]);await fs.promises.rm(profile,{recursive:true,force:true,maxRetries:5,retryDelay:200});}

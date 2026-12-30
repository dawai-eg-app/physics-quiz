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
await ev('loadB(4).then(()=>true)');
for(let i=0;i<80;i++){if(await ev(`typeof BANK!=='undefined'&&ESS.some(r=>r.bk===Number(${process.argv[5]||4})&&r.ch===Number(${process.argv[6]||3}))`))break;await pause(300);}
console.log('bank4l3:',await ev(`typeof ESS!=='undefined'?ESS.filter(r=>r.bk===${process.argv[5]||4}&&r.ch===${process.argv[6]||3}).length:-1`));
for(let k=0;k<frags.length;k++){
  const f=frags[k];
  const r=await ev(`(function(){var f=${JSON.stringify(f)};var q=ESS.filter(x=>x.bk===Number(${process.argv[5]||4})&&x.ch===Number(${process.argv[6]||3})&&x.type==='exam').find(x=>(x.src||'').indexOf(f)>=0);if(!q)return 'MISS';F.min=60;start([q],'train');pick(S.list[0].ans);return q.src;})()`);
  console.log('row',k+1,r);
  if(r==='MISS')continue;
  await pause(500);
  await ev('Promise.all(Array.from(document.images).map(i=>i.decode().catch(()=>{}))).then(()=>true)');
  const rect=await ev("(function(){var s=document.querySelector('#app .src');var fb=document.querySelector('#fb');if(!s||!fb)return {x:0,y:0,w:430,h:800};var a=s.getBoundingClientRect(),b=fb.getBoundingClientRect();return {x:a.left+window.scrollX,y:a.top+window.scrollY,w:a.width,h:Math.min(b.bottom-a.top+20,2400)};})()");
  const z=await call('Page.captureScreenshot',{format:'png',clip:{x:rect.x,y:rect.y,width:rect.w,height:rect.h,scale:2}});
  fs.writeFileSync(prefix+'_'+(k+1)+'.png',Buffer.from(z.data,'base64'));
  console.log('shot',k+1,Math.round(rect.h));
}
}finally{ws?.close();const ex=new Promise(r=>p.once('exit',r));p.kill();if(p.exitCode===null)await Promise.race([ex,pause(3000)]);await fs.promises.rm(profile,{recursive:true,force:true,maxRetries:5,retryDelay:200});}

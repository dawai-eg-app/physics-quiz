import cp from 'node:child_process';import fs from 'node:fs';
const url=process.argv[2];const prefix=process.argv[3];const frags=JSON.parse(process.argv[4]);
const profile=fs.mkdtempSync('/tmp/mwe3-chrome-');
const p=cp.spawn('google-chrome',['--headless','--no-sandbox','--disable-dev-shm-usage','--no-first-run','--remote-debugging-port=19964','--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
const pause=ms=>new Promise(r=>setTimeout(r,ms));let tabs,ws;
try{
for(let i=0;i<60;i++){try{tabs=await fetch('http://127.0.0.1:19964/json/list').then(r=>r.json());if(tabs.length)break;}catch{}await pause(100);}
ws=new WebSocket(tabs[0].webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j;});let j=0;const pending=new Map();
ws.onmessage=e=>{const d=JSON.parse(e.data);const z=pending.get(d.id);if(z){pending.delete(d.id);d.error?z[1](new Error(d.error.message)):z[0](d.result);}};
const call=(m,params={})=>new Promise((r,e)=>{const id=++j;pending.set(id,[r,e]);ws.send(JSON.stringify({id,method:m,params}));});
async function ev(x){const z=await call('Runtime.evaluate',{expression:x,returnByValue:true,awaitPromise:true});if(z.exceptionDetails)throw Error(JSON.stringify(z.exceptionDetails).slice(0,500));return z.result.value;}
await call('Emulation.setDeviceMetricsOverride',{width:430,height:1100,deviceScaleFactor:2,mobile:false});
await call('Page.enable');await call('Network.enable');await call('Network.setCacheDisabled',{cacheDisabled:true});
await call('Page.navigate',{url});
let ok=false;for(let i=0;i<150;i++){if(await ev('document.readyState==="complete"&&typeof BANK!=="undefined"&&typeof start==="function"')){ok=true;break;}await pause(400);}if(!ok)throw Error('not loaded');
console.log('bank size',await ev('BANK.length'));
for(let k=0;k<frags.length;k++){
  const f=frags[k];
  const r=await ev(`(()=>{const q=BANK.find(r=>r.type==='emt'&&r.stem.indexOf(${JSON.stringify(f)})>=0);if(!q)return 'MISS';F.min=60;start([q],'train');pick(S.list[0].ans);return {stem:q.stem.slice(0,60),ans:q.ans,opts:q.opts};})()`);
  if(r==='MISS'){console.log('MISS',k,f);continue;}
  await pause(700);
  console.log('HASLINE',await ev("document.body.innerText.indexOf('إجابة الكتاب الرسمية')>=0"));
  console.log('TAIL',JSON.stringify(await ev('document.body.innerText.slice(-260)')));
  await ev('window.scrollTo(0,0)');await pause(300);
  const rect=await ev("(()=>{const el=document.querySelector('#fb')||document.body;const r=el.getBoundingClientRect();return {x:r.left+window.scrollX,y:r.top+window.scrollY,w:r.width,h:r.height};})()");
  const z=await call('Page.captureScreenshot',{format:'png',clip:{x:rect.x,y:rect.y,width:rect.w,height:rect.h,scale:2},captureBeyondViewport:true});
  fs.writeFileSync(prefix+'_'+(k+1)+'.png',Buffer.from(z.data,'base64'));
  console.log('shot',k+1,JSON.stringify(r),JSON.stringify(rect));
}
}finally{ws?.close();const ex=new Promise(r=>p.once('exit',r));p.kill();if(p.exitCode===null)await Promise.race([ex,pause(3000)]);await fs.promises.rm(profile,{recursive:true,force:true,maxRetries:5,retryDelay:200});}

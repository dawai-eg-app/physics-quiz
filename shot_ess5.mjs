import cp from 'node:child_process';import fs from 'node:fs';
const url=process.argv[2];const frags=JSON.parse(process.argv[3]);const bk=Number(process.argv[4]||1);const ch=Number(process.argv[5]||1);
const profile=fs.mkdtempSync('/tmp/mwc-chrome-');
const p=cp.spawn('google-chrome',['--headless','--no-sandbox','--disable-dev-shm-usage','--no-first-run','--remote-debugging-port=19971','--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
const pause=(ms)=>new Promise(r=>setTimeout(r,ms));let tabs,ws;
try{
for(let i=0;i<50;i++){try{tabs=await fetch('http://127.0.0.1:19971/json/list').then(r=>r.json());if(tabs.length)break;}catch{}await pause(100);}
ws=new WebSocket(tabs[0].webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j;});let j=0;let pending=new Map();
ws.onmessage=e=>{let d=JSON.parse(e.data);let z=pending.get(d.id);if(z){pending.delete(d.id);d.error?z[1](new Error(d.error.message)):z[0](d.result);}};
function call(m,params={}){let id=++j;return new Promise((r,e)=>{pending.set(id,[r,e]);ws.send(JSON.stringify({id,method:m,params}));});}
async function ev(x){let z=await call('Runtime.evaluate',{expression:x,returnByValue:true,awaitPromise:true});if(z.exceptionDetails)throw Error(JSON.stringify(z.exceptionDetails).slice(0,400));return z.result.value;}
await call('Emulation.setDeviceMetricsOverride',{width:430,height:1100,deviceScaleFactor:2,mobile:false});
await call('Page.enable');await call('Network.enable');await call('Network.setCacheDisabled',{cacheDisabled:true});
await call('Page.navigate',{url});
for(let i=0;i<120;i++){if(await ev('document.readyState==="complete"&&typeof ESS!=="undefined"'))break;await pause(400);}
await ev('loadB('+bk+').then(()=>true)').catch(()=>{});
for(let i=0;i<60;i++){if(await ev('ESS.some(r=>r.bk==='+bk+'&&r.ch==='+ch+')'))break;await pause(300);}
for(const f of frags){
  const r=await ev(`(function(){var F=${JSON.stringify(f)};var q=ESS.find(x=>x.bk===${bk}&&x.ch===${ch}&&((x.q||'').indexOf(F)>=0));if(!q)return {miss:true};try{resolveImgs()}catch(e){}var d=document.createElement('div');d.id='vfybox';d.innerHTML=q.a||'';document.body.appendChild(d);var t=d.innerText.replace(/\\s+/g,' ').trim();d.remove();return {src:q.src,q:(q.q||'').slice(0,80),text:t.slice(0,900)};})()`);
  console.log(JSON.stringify(r));
}
}finally{try{ws.close()}catch{};try{p.kill()}catch{}}

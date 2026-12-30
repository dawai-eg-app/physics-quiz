import cp from 'node:child_process';import fs from 'node:fs';
const url=process.argv[2];const prefix=process.argv[3];const gids=JSON.parse(process.argv[4]);const srcFrag=process.argv[5]||'';
const profile=fs.mkdtempSync('/tmp/mwb-chrome-');
const p=cp.spawn('google-chrome',['--headless','--no-sandbox','--disable-dev-shm-usage','--no-first-run','--remote-debugging-port=19961','--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
const pause=(ms)=>new Promise(r=>setTimeout(r,ms));let tabs,ws;
try{
for(let i=0;i<50;i++){try{tabs=await fetch('http://127.0.0.1:19961/json/list').then(r=>r.json());if(tabs.length)break;}catch{}await pause(100);}
ws=new WebSocket(tabs[0].webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j;});let j=0;let pending=new Map();
ws.onmessage=e=>{let d=JSON.parse(e.data);let z=pending.get(d.id);if(z){pending.delete(d.id);d.error?z[1](new Error(d.error.message)):z[0](d.result);}};
function call(m,params={}){let id=++j;return new Promise((r,e)=>{pending.set(id,[r,e]);ws.send(JSON.stringify({id,method:m,params}));});}
async function ev(x){let z=await call('Runtime.evaluate',{expression:x,returnByValue:true,awaitPromise:true});if(z.exceptionDetails)throw Error(JSON.stringify(z.exceptionDetails).slice(0,500));return z.result.value;}
await call('Emulation.setDeviceMetricsOverride',{width:430,height:1100,deviceScaleFactor:2,mobile:false});
await call('Page.enable');await call('Network.enable');await call('Network.setCacheDisabled',{cacheDisabled:true});
await call('Page.navigate',{url});
for(let i=0;i<120;i++){if(await ev('document.readyState==="complete"&&typeof BANK!=="undefined"'))break;await pause(400);}
await ev('loadB(4).then(()=>true)');
for(let i=0;i<80;i++){if(await ev("typeof BANK!=='undefined'&&BANK.some(r=>r.bk===4&&r.gid===3278)"))break;await pause(300);}
const build=`(()=>{const gids=${JSON.stringify(gids)};const frag=${JSON.stringify(srcFrag)};
const seen={};const rows=[];BANK.forEach(r=>{if(gids.indexOf(r.gid)>=0&&!seen[r.gid]){seen[r.gid]=1;rows.push(r)}});
if(!rows.length)throw Error('no rows');
const d=document.createElement('div');d.id='myv';d.style.cssText='padding:10px;max-width:430px';
d.innerHTML=rows.map(q=>'<div class="fb w" style="margin-bottom:14px">'+qhtml(q)+'<p><b>شرحنا:</b> '+MX(brk(q.why||""))+'</p></div>').join('');
document.querySelector('#app').style.display='none';document.body.appendChild(d);
return rows.map(r=>r.gid||r.src.slice(-14));})()`;
console.log('built:',JSON.stringify(await ev(build)));
await pause(600);
await ev('Promise.all(Array.from(document.images).map(i=>i.decode().catch(()=>{}))).then(()=>true)');
const n=await ev("document.querySelectorAll('#myv .fb').length");
for(let k=0;k<n;k++){
  const rect=await ev(`(()=>{const e=document.querySelectorAll('#myv .fb')[${k}];e.scrollIntoView({block:'start'});const r=e.getBoundingClientRect();return {x:r.left+window.scrollX,y:r.top+window.scrollY,w:r.width,h:Math.min(r.height,1600)};})()`);
  await pause(250);
  const z=await call('Page.captureScreenshot',{format:'png',clip:{x:rect.x,y:rect.y,width:rect.w,height:rect.h,scale:2}});
  const g=await ev(`(function(){var t=document.querySelectorAll('#myv .fb')[${k}].querySelector('.src').textContent;var m=t.match(/ص\s*[٠-٩0-9]+/);return m?m[0]:'x'})()`);fs.writeFileSync(prefix+'_'+(k+1)+'_'+g.replace(/\s+/g,'')+'.png',Buffer.from(z.data,'base64'));
  console.log('shot',k+1,rect.h);
}
}finally{ws?.close();const ex=new Promise(r=>p.once('exit',r));p.kill();if(p.exitCode===null)await Promise.race([ex,pause(3000)]);await fs.promises.rm(profile,{recursive:true,force:true,maxRetries:5,retryDelay:200});}

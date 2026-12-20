import re,sys
p='index.html'
s=open(p,encoding='utf-8').read()
def rep(old,new,label):
    global s
    if s.count(old)!=1:
        print('FAIL',label,s.count(old)); sys.exit(1)
    s=s.replace(old,new); print('ok',label)

# R1: script tags -> eager core only
m=re.search(r'<script>var F_E3=\{\},F_E4=\{\};</script>.*?</head>',s,re.S)
assert m, 'block'
s=s[:m.start()]+'<script>var F_E3={},F_E4={};</script><script src="data.js"></script><script src="index_meta.js"></script></head>'+s[m.end():]
print('ok R1 tags')

# R2: loader
LOADER=r'''
var LOADED={},PEND={};
function loadB(k){k=String(k);if(LOADED[k])return Promise.resolve();if(PEND[k])return PEND[k];
 PEND[k]=new Promise(function(res,rej){var sc=document.createElement("script");sc.src="b"+k+".js";
  sc.onload=function(){LOADED[k]=1;try{resolveImgs()}catch(e){}res()};
  sc.onerror=function(){PEND[k]=null;rej(new Error("net"))};document.head.appendChild(sc)});
 return PEND[k]}
function needBk(){return F.bk?loadB(F.bk):Promise.all(Object.keys(META.byBk).map(loadB))}
function allLoaded(){return Object.keys(META.byBk).every(function(k){return LOADED[k]})}
function busy(msg,cb){$("app").innerHTML='<h1>مصباح الفيزياء</h1><p>'+msg+'</p><div class="bar"><div style="width:70%"></div></div>';setTimeout(cb,30)}
function guard(fn,opt){return function(){
 var done=opt==="ess"?LOADED.ess:(opt==="all"?allLoaded():(F.bk?LOADED[F.bk]:allLoaded()));
 if(done){fn();return}
 busy("بيتحمّل الأسئلة…",function(){(opt==="ess"?loadB("ess"):(opt==="all"?Promise.all(Object.keys(META.byBk).map(loadB)):needBk())).then(function(){fn()}).catch(function(){$("app").innerHTML='<h1>مصباح الفيزياء</h1><p>مفيش اتصال بالإنترنت. جرّب تفتح الصفحة تاني.</p>'})})}}
'''
rep('function home(){',LOADER+'\nfunction home(){','R2 loader')

# R3 counts
rep("ar(BANK.length)+' سؤال و'+ar(ESS.length)+' سؤال مقالي'","ar(META.total)+' سؤال و'+ar(META.ess)+' سؤال مقالي'",'R3 counts')

# R4 chlist
old="function chlist(){var av={};BANK.forEach(function(q){av[q.bk]=1});var a=Object.keys(av).map(Number).sort();"
new="function chlist(){var a=Object.keys(META.byBk).map(Number).sort();"
rep(old,new,'R4 chlist')

# R5 filters
rep(" var avail={};BANK.forEach(function(q){avail[q.bk]=1});"," var avail=META.byBk;",'R5a avail')
old="if(F.bk){var ts=CHAPT[F.bk].t;for(var i=1;i<ts.length;i++)if(ts[i] && BANK.some(function(q){return q.bk==F.bk && q.ch==i}))o+='<option value=\"'+i+'\"'+(F.topic==i?' selected':'')+'>'+ts[i]+'</option>'}"
new="if(F.bk){var ts=CHAPT[F.bk].t;var ls=(META.byBk[F.bk]||{}).lessons||{};for(var i=1;i<ts.length;i++)if(ts[i] && ls[i])o+='<option value=\"'+i+'\"'+(F.topic==i?' selected':'')+'>'+ts[i]+'</option>'}"
rep(old,new,'R5b lessons')

# R6 pool ids
rep("return BANK.map(function(q,i){q.id=i;return q})","return BANK.map(function(q,i){q.id=(q.gid!==undefined?q.gid:i);return q})",'R6 pool')

# R7 stats gid
rep("BANK.forEach(function(q,i){var r=ST.res[i];if(!r)return;","BANK.forEach(function(q,i){var r=ST.res[(q.gid!==undefined?q.gid:i)];if(!r)return;",'R7 stats')

# R8 mistakes
rep('$("bm").onclick=function(){var ids=Object.keys(ST.mist).map(Number);start(shuffle(ids.map(function(i){return BANK[i]})),"practice")};',
    '$("bm").onclick=function(){var byId={};BANK.forEach(function(q){byId[q.gid!==undefined?q.gid:q.id]=q});var ids=Object.keys(ST.mist).map(Number);start(shuffle(ids.map(function(i){return byId[i]}).filter(function(x){return x})),"practice")};','R8 bm')

# R9 guards on buttons
rep('$("bp").onclick=function(){readF();F.n=+$("fn").value||20;start(orderedPool().slice(0,F.n),"practice")};',
    '$("bp").onclick=function(){readF();F.n=+$("fn").value||20;guard(function(){start(orderedPool().slice(0,F.n),"practice")})()};','R9 bp')
rep('$("bt").onclick=function(){readF();F.n=+$("fn").value||20;F.min=+$("fm").value||30;start(orderedPool().slice(0,F.n),"exam")};',
    '$("bt").onclick=function(){readF();F.n=+$("fn").value||20;F.min=+$("fm").value||30;guard(function(){start(orderedPool().slice(0,F.n),"exam")})()};','R9 bt')
rep('$("ba").onclick=function(){readF();F.n=+$("fn").value||20;paper(orderedPool().slice(0,F.n))};',
    '$("ba").onclick=function(){readF();F.n=+$("fn").value||20;guard(function(){paper(orderedPool().slice(0,F.n))})()};','R9 ba')

# R10 onchange preload
rep('["fbk","ft","fy","ff","fl"].forEach(function(id){$(id).onchange=function(){readF();home()}})}',
    '["fbk","ft","fy","ff","fl"].forEach(function(id){$(id).onchange=function(){readF();home();if(F.bk)loadB(F.bk).then(function(){if($("bp"))home()})}})}','R10 onchange')

# R11 wrap stats/essays
rep('function essays(){var ety={};','function essays(){var ety={};',"R11 noop")
rep('(function(){var R=function(o){if(o&&typeof o.img==="string"&&o.img.indexOf("data:")!==0){var v=null;try{v=eval(o.img)}catch(e){}if(typeof v==="string"&&v.indexOf("data:")===0)o.img=v}};BANK.forEach(R);ESS.forEach(R)})();',
    'function resolveImgs(){var R=function(o){if(o&&typeof o.img==="string"&&o.img.indexOf("data:")!==0){var v=null;try{v=eval(o.img)}catch(e){}if(typeof v==="string"&&v.indexOf("data:")===0)o.img=v}};BANK.forEach(R);ESS.forEach(R)}\nresolveImgs();\nvar _stats=stats;stats=guard(function(){_stats()},"all");var _essays=essays;essays=guard(function(){_essays()},"ess");','R11 resolve+wrap')

# R12 boot preload
rep('home();\nif("serviceWorker" in navigator)','home();\nif(F.bk)loadB(F.bk).then(function(){if($("bp"))home()}).catch(function(){});\nif("serviceWorker" in navigator)','R12 boot')
open(p,'w',encoding='utf-8').write(s)
print('written',len(s))

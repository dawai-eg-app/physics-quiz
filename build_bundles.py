import re,json,os,collections
src=open('/tmp/index_backup.html',encoding='utf-8').read()
files=re.findall(r'<script src="([^"]+)"></script>',src)
bk={}
for f in files:
    if not (f.startswith('data_') or f=='data.js'): continue
    s=open(f,encoding='utf-8',errors='ignore').read()
    m=re.search(r'"bk":\s*(\d+)',s)
    if m: bk[f]=int(m.group(1))
def chap(f):
    if f=='data.js': return None
    if f in bk: return bk[f]
    if f.startswith('figs_'):
        d='data_'+f[5:]
        if d in bk: return bk[d]
    if f.startswith('essay_'): return 'ess'
    if f=='figs_ess1.js': return 1
    if re.match(r'figs_e\d+\.js$',f): return 1
    m=re.match(r'data_c(\d+)',f) or re.match(r'figs_c(\d+)',f)
    if m: return int(m.group(1))
    return None
groups=collections.OrderedDict()
for f in files:
    c=chap(f)
    if c is None: continue
    groups.setdefault(str(c),[]).append(f)
rowcnt={}
for f in files:
    if not (f.startswith('data_') or f.startswith('essay_')): continue
    s=open(f,encoding='utf-8',errors='ignore').read()
    rowcnt[f]=len(re.findall(r'"bk":\s*\d+\s*,\s*"ch":\s*\d+',s))
base={};off=0
for g,fs in groups.items():
    if g=='ess': continue
    base[g]=off
    off+=sum(rowcnt.get(f,0) for f in fs)
cnt=collections.Counter(); les=collections.defaultdict(collections.Counter); ess=0
for f in files:
    if not (f.startswith('data_') or f.startswith('essay_')): continue
    s=open(f,encoding='utf-8',errors='ignore').read()
    for m in re.finditer(r'"bk":\s*(\d+)\s*,\s*"ch":\s*(\d+)',s):
        b,c=int(m.group(1)),int(m.group(2))
        if f.startswith('essay_'): ess+=1
        else: cnt[b]+=1; les[b][c]+=1
G=json.load(open('/tmp/gids.json'))
meta={'total':G['total'],'ess':G['ess'],'byBk':{str(k):{'n':v['n'],'lessons':v['lessons']} for k,v in G['byBk'].items()},'gids':G['gids']}
for g,fs in groups.items():
    out='b%s.js'%g
    with open(out,'w',encoding='utf-8') as w:
        w.write("var __n0=BANK.length,__k='%s';\n"%g)
        for f in fs:
            s=open(f,encoding='utf-8',errors='ignore').read()
            if not s.endswith('\n'): s+='\n'
            w.write('/*%s*/\n'%f); w.write(s)
        w.write("\nif(META&&META.gids&&META.gids[__k]){var __g=META.gids[__k],__j=0;for(var __i=__n0;__i<BANK.length;__i++)if(BANK[__i])BANK[__i].gid=__g[__j++];}\n")
    print(out, round(os.path.getsize(out)/1e6,2),'MB', len(fs),'files','base',base.get(g))
open('index_meta.js','w',encoding='utf-8').write('var META='+json.dumps(meta,ensure_ascii=False)+';\n')
print('META total',meta['total'],'ess',meta['ess'])

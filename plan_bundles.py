import re,os,json,collections
src=open('index.html',encoding='utf-8').read()
files=re.findall(r'<script src="([^"]+)"></script>',src)
print('tags',len(files))
bk={}
for f in files:
    if not f.startswith('data_') and f!='data.js': continue
    s=open(f,encoding='utf-8',errors='ignore').read()
    m=re.search(r'"bk":\s*(\d+)',s)
    if m: bk[f]=int(m.group(1))
# map figs_ -> data_
def chap(f):
    if f in bk: return bk[f]
    if f.startswith('figs_'):
        d='data_'+f[5:]
        if d in bk: return bk[d]
    if f.startswith('essay_'): return 'ess'
    m=re.match(r'data_c(\d+)',f) or re.match(r'figs_c(\d+)',f)
    if m: return int(m.group(1))
    return None
groups=collections.OrderedDict()
unk=[]
for f in files:
    if f=='data.js': continue
    c=chap(f)
    if c is None: unk.append(f); continue
    groups.setdefault(c,[]).append(f)
print('groups',{k:len(v) for k,v in groups.items()})
print('unknown',len(unk),unk[:12])
json.dump({'order':files,'groups':{str(k):v for k,v in groups.items()},'unknown':unk},open('/tmp/bundles.json','w'))

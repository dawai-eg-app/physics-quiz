import re,base64,io,sys,glob,os
from PIL import Image
W=800; Q=60
pat=re.compile(r'data:image/(?:jpeg|png);base64,([A-Za-z0-9+/=\s]+?)(?=["\'])')
files=sorted(glob.glob('figs_*.js'))
done=0
for f in files:
    s=open(f,encoding='utf-8').read()
    ms=pat.findall(s)
    if not ms:
        continue
    def repl(m):
        try:
            im=Image.open(io.BytesIO(base64.b64decode(m.group(1))))
        except Exception:
            return m.group(0)
        if im.width>W:
            im=im.resize((W,int(im.height*W/im.width)),Image.LANCZOS)
        o=io.BytesIO()
        im.convert('RGB').save(o,'WEBP',quality=Q,method=4)
        return 'data:image/webp;base64,'+base64.b64encode(o.getvalue()).decode()
    ns=pat.sub(repl,s)
    open(f,'w',encoding='utf-8').write(ns)
    done+=1
    if done%10==0:
        print('done',done,flush=True)
print('files done',done)

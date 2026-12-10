# -*- coding: utf-8 -*-
import base64, os, subprocess, json
D='/downloads/c4e'
P='F_C2L4X11'
S='كتاب الامتحان ٢٠٢٧، الفصل الثاني — الدرس الرابع (أجهزة القياس الكهربي) — أسئلة الاختيار من متعدد (ص {})'
R=[]
def add(pg,stem,opts,ans,why,img=None):
    r={"bk":2,"ch":2,"type":"emt","src":S.format(pg),"stem":stem,"opts":opts,"ans":ans,"why":why}
    if img: r["img"]=P+"."+img
    R.append(r)
add(257,"أوميتر تمت معايرته فكانت مقاومته الكلية (R₀)، والشكل البياني المقابل يمثل العلاقة بين مقلوب شدة التيار (1/I) المار في دائرة الأوميتر والمقاومة الخارجية (Rₓ) المتصلة بين طرفي الأوميتر، فإن القوة الدافعة الكهربية للبطارية المستخدمة في الأوميتر تساوي .........",
 ["0.5 V","1 V","1.5 V","2 V"],3,
 "1/I = (Rₓ + R₀)/E، فميل الخط المستقيم = 1/E. ومن الرسم: الميل = (3500 − 2000)/3 kΩ = 500 A⁻¹ لكل kΩ = 0.5 A⁻¹/Ω، إذن 1/E = 0.5 ⇒ E = 2 V. الاختيار (د).","q110_graph")
add(257,"وبنفس الشكل البياني السابق، مقاومة الأوميتر (R₀) تساوي .........",
 ["2 kΩ","4 kΩ","6 kΩ","8 kΩ"],1,
 "الجزء المقطوع من المحور الرأسي عند Rₓ = 0 يساوي R₀/E = 2000 A⁻¹، وبما أن E = 2 V فإن R₀ = 2000 × 2 = 4000 Ω = 4 kΩ. الاختيار (ب).","q110_graph")
need=[]
for r in R:
    if r.get("img"):
        k=r["img"].split(".")[1]
        if k not in need: need.append(k)
figs={}
for k in need:
    src=os.path.join(D,k+".png"); out="/tmp/j_%s.jpg"%k
    subprocess.run(["convert",src,"-resize","1150x1150>","-strip","-quality","88","-background","white","-flatten",out],check=True)
    b=open(out,"rb").read()
    figs[k]="data:image/jpeg;base64,"+base64.b64encode(b).decode()
    print(k,round(len(b)/1024),"KB")
rows=[]
for i,r in enumerate(R):
    r["n"]=551+i
    rows.append(json.dumps(r,ensure_ascii=False))
open("/downloads/pq/data_c2_emt4x11.js","w").write("BANK=BANK.concat([\n"+",\n".join(rows)+"\n]);\n")
with open("/downloads/pq/figs_c2_emt4x11.js","w") as f:
    f.write('var %s=(typeof %s!=="undefined")?%s:{};\n'%(P,P,P))
    for k,v in figs.items():
        f.write('%s.%s="%s";\n'%(P,k,v))
print("rows",len(R),"n",R[0]["n"],"-",R[-1]["n"],"figs",len(figs))

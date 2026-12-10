# -*- coding: utf-8 -*-
import base64, os, subprocess, json
D='/downloads/c4e'
S='كتاب الامتحان ٢٠٢٧، الفصل الثاني — الدرس الرابع (أجهزة القياس الكهربي) — أسئلة الامتحانات على الدرس (ص {})'
E='كتاب الامتحان ٢٠٢٧، الفصل الثاني — الدرس الرابع (أجهزة القياس الكهربي) — أسئلة الامتحانات على الدرس — سؤال {} (ص ٢٧٠)'

# ---------- MCQ: q50 ----------
P='F_C2L4X16'
R=[]
R.append({"bk":2,"ch":2,"type":"emt","src":S.format(269),
 "stem":"يمثل الشكل المقابل عدة مفاتيح وعدة مقاومات مجهولة متصلة بجهاز أوميتر يتكون من جلفانومتر مقاومته (R<sub>g</sub>) ومقاومة ثابتة (R<sub>c</sub>) ومقاومة متغيرة (R<sub>v</sub>) وبطارية قوتها الدافعة الكهربية (V<sub>B</sub>) (مهملة المقاومة الداخلية)، وتدريج الجهاز مقسم لأقسام متساوية، فعند غلق المفتاح K₁ فقط ينحرف المؤشر عند الموضع X، وعند غلق المفتاح K₂ فقط ينحرف المؤشر عند الموضع Z، وعند غلق المفتاحين K₂ ، K₃ معًا ينحرف المؤشر عند الموضع Y، فإن النسبة (R₁/R₂) تساوي .........",
 "opts":["1/3","2/3","3/1","3/2"],"ans":0,
 "why":"تدريج الأوميتر مقسم لأقسام متساوية ⇒ شدة التيار تتناسب طرديًا مع عدد الأقسام التي ينحرفها المؤشر، ونهاية التدريج تعني I = I<sub>g</sub>.<br>• غلق K₁ فقط: لا توجد مقاومة في الفرع ⇒ المقاومة الخارجية = صفر ⇒ المؤشر عند نهاية التدريج (X) ⇒ I = I<sub>g</sub>.<br>• غلق K₂ فقط: الفرع فيه R₁ + R₂ ⇒ المؤشر عند Z أي عند (1/6) التدريج ⇒ I = I<sub>g</sub>/6.<br>• غلق K₂ و K₃: الفرعان (R₁+R₂) و (R₁) متوازيان ⇒ المؤشر عند Y أي عند (1/2) التدريج ⇒ I = I<sub>g</sub>/2.<br>ومن قانون الأوميتر: I<sub>g</sub>/I = (R̄ + R<sub>x</sub>)/R̄ حيث R̄ = R<sub>g</sub> + R<sub>c</sub> + R<sub>v</sub>.<br>عند Z: 6 = (R̄ + R₁ + R₂)/R̄ ⇒ R₁ + R₂ = 5R̄<br>عند Y: 2 = (R̄ + R<sub>x</sub>)/R̄ ⇒ R<sub>x</sub> = R̄، و R<sub>x</sub> = R₁(R₁+R₂)/(2R₁+R₂)<br>∴ 5R̄R₁/(2R₁+R₂) = R̄ ⇒ 5R₁ = 2R₁ + R₂ ⇒ R₂ = 3R₁<br>∴ R₁/R₂ = <b>1/3</b>.",
 "img":P+".x50_sw"})

need=[]
for r in R:
    if r.get("img"):
        k=r["img"].split(".")[1]
        if k not in need: need.append(k)
figs={}
for k in need:
    src=os.path.join(D,k+".png"); out="/tmp/j16_%s.jpg"%k
    subprocess.run(["convert",src,"-resize","1150x1150>","-strip","-quality","88","-background","white","-flatten",out],check=True)
    b=open(out,"rb").read()
    figs[k]="data:image/jpeg;base64,"+base64.b64encode(b).decode()
    print(k,round(len(b)/1024),"KB")
with open("/downloads/pq/data_c2_emt4x16.js","w") as f:
    f.write("BANK=BANK.concat([\n"+",\n".join(json.dumps(r,ensure_ascii=False) for r in R)+"\n]);\n")
with open("/downloads/pq/figs_c2_emt4x16.js","w") as f:
    f.write('var %s=(typeof %s!=="undefined")?%s:{};\n'%(P,P,P))
    for k,v in figs.items():
        f.write('%s.%s="%s";\n'%(P,k,v))
print("mcq rows",len(R),"figs",len(figs))

# ---------- ESS: q51 (1)(2), q52 (1)(2), q53 (1)(2) ----------
PE='F_C2L4E4'
Q=[]
def ess(n,q,a,img=None):
    r={"bk":2,"ch":2,"type":"كتاب الامتحان","src":E.format(n),"q":q,"a":a}
    if img: r["img"]=PE+"."+img
    Q.append(r)

ess("٥١ (١)",
 "الشكل المقابل يوضح تركيب جهاز أوميتر أقصى قراءة على تدريج الجلفانومتر 900 µA، إذا علمت أن مقاومة خارجية (R<sub>x</sub>) قدرها 10 kΩ تؤدي إلى مرور تيار في الجهاز شدته 300 µA، احسب: (١) المقاومة المأخوذة من الريوستات (R<sub>v</sub>).",
 "المقاومة الكلية للجهاز R̄ = R<sub>g</sub> + R<sub>c</sub> + R<sub>v</sub> = 250 + 3000 + R<sub>v</sub> = 3250 + R<sub>v</sub>.<br>عند نهاية التدريج: I<sub>g</sub> = V<sub>B</sub>/R̄، وعند توصيل R<sub>x</sub>: I = V<sub>B</sub>/(R̄ + R<sub>x</sub>)<br>∴ I<sub>g</sub>/I = (R̄ + R<sub>x</sub>)/R̄<br>900/300 = (3250 + R<sub>v</sub> + 10000)/(3250 + R<sub>v</sub>)<br>3(3250 + R<sub>v</sub>) = 13250 + R<sub>v</sub> ⇒ 9750 + 3R<sub>v</sub> = 13250 + R<sub>v</sub><br>2R<sub>v</sub> = 3500 ⇒ R<sub>v</sub> = <b>1750 Ω</b>.",
 "x51_circ")
ess("٥١ (٢)",
 "(٢) ق.د.ك للعمود (V<sub>B</sub>).",
 "المقاومة الكلية للجهاز: R̄ = 250 + 3000 + 1750 = 5000 Ω<br>عند نهاية التدريج يمر في الجهاز تيار I<sub>g</sub> = 900 µA:<br>I<sub>g</sub> = V<sub>B</sub>/R̄ ⇒ 900 × 10⁻⁶ = V<sub>B</sub>/5000<br>∴ V<sub>B</sub> = 900 × 10⁻⁶ × 5000 = <b>4.5 V</b>.",
 "x51_circ")
ess("٥٢ (١)",
 "أوميتر مقاومته الكلية (3750 Ω)، احسب: (١) قيمة المقاومة الخارجية (R<sub>x</sub>) التي تجعل المؤشر ينحرف إلى (I<sub>g</sub>/3).",
 "I<sub>g</sub>/I = (R̄ + R<sub>x</sub>)/R̄<br>I<sub>g</sub> ÷ (I<sub>g</sub>/3) = (3750 + R<sub>x</sub>)/3750<br>3 = (3750 + R<sub>x</sub>)/3750 ⇒ 11250 = 3750 + R<sub>x</sub><br>∴ R<sub>x</sub> = <b>7500 Ω</b>.")
ess("٥٢ (٢)",
 "(٢) قيمة المقاومة (R) التي تتصل على التوازي مع المقاومة (R<sub>x</sub>) لتجعل المؤشر ينحرف إلى (3I<sub>g</sub>/4).",
 "الانحراف يتناسب طرديًا مع التيار: I = (3/4)I<sub>g</sub><br>I<sub>g</sub>/I = (R̄ + (R<sub>x</sub>)₂)/R̄ ⇒ I<sub>g</sub> ÷ (3I<sub>g</sub>/4) = (3750 + (R<sub>x</sub>)₂)/3750<br>4/3 = (3750 + (R<sub>x</sub>)₂)/3750 ⇒ 5000 = 3750 + (R<sub>x</sub>)₂ ⇒ (R<sub>x</sub>)₂ = 1250 Ω<br>وهذه المقاومة ناتجة من توصيل R على التوازي مع R<sub>x</sub> = 7500 Ω:<br>(R<sub>x</sub>)₂ = R·R<sub>x</sub>/(R + R<sub>x</sub>) ⇒ 1250 = 7500R/(R + 7500)<br>1250R + 9375000 = 7500R ⇒ 6250R = 9375000<br>∴ R = <b>1500 Ω</b>.")
ess("٥٣ (١)",
 "أوميتر مقاومته 1500 Ω ينحرف مؤشر الجلفانومتر لنهاية تدريجه عند مرور تيار شدته 200 mA وعندها تكون زاوية انحراف المؤشر عن وضع الصفر 80°، احسب: (١) زاوية انحراف مؤشر الجلفانومتر عند توصيل مقاومة خارجية 4500 Ω بين طرفي الأوميتر.",
 "تدريج الجلفانومتر منتظم ⇒ زاوية الانحراف تتناسب طرديًا مع شدة التيار:<br>θ<sub>g</sub>/θ = I<sub>g</sub>/I = (R̄ + R<sub>x</sub>)/R̄<br>80/θ = (1500 + 4500)/1500 = 4<br>∴ θ = 80/4 = <b>20°</b>.")
ess("٥٣ (٢)",
 "(٢) شدة التيار المار في الجلفانومتر الذي يتسبب في انحراف المؤشر بزاوية تساوي 60°.",
 "θ<sub>g</sub>/θ = I<sub>g</sub>/I<br>80/60 = 200 × 10⁻³/I<br>I = 200 × 10⁻³ × 60/80 = 0.15 A = <b>150 mA</b>.")

figsE={}
for k in ["x51_circ"]:
    src=os.path.join(D,k+".png"); out="/tmp/j4e4_%s.jpg"%k
    subprocess.run(["convert",src,"-resize","1150x1150>","-strip","-quality","88","-background","white","-flatten",out],check=True)
    b=open(out,"rb").read()
    figsE[k]="data:image/jpeg;base64,"+base64.b64encode(b).decode()
    print(k,round(len(b)/1024),"KB")
with open("/downloads/pq/data_c2_emt4e4.js","w") as f:
    f.write("ESS=ESS.concat([\n"+",\n".join(json.dumps(r,ensure_ascii=False) for r in Q)+"\n]);\n")
with open("/downloads/pq/figs_c2_emt4e4.js","w") as f:
    f.write('var %s=(typeof %s!=="undefined")?%s:{};\n'%(PE,PE,PE))
    for k,v in figsE.items():
        f.write('%s.%s="%s";\n'%(PE,k,v))
print("ess rows",len(Q),"figs",len(figsE))

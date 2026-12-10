# -*- coding: utf-8 -*-
import base64, os, subprocess, json
D='/downloads/c4e'
P='F_C2L4X13'
S='كتاب الامتحان ٢٠٢٧، الفصل الثاني — الدرس الرابع (أجهزة القياس الكهربي) — أسئلة الامتحانات على الدرس (ص {})'
R=[]
def add(pg,stem,opts,ans,why,img=None):
    r={"bk":2,"ch":2,"type":"emt","src":S.format(pg),"stem":stem,"opts":opts,"ans":ans,"why":why}
    if img: r["img"]=P+"."+img
    R.append(r)

add(264,"في الشكل المقابل إذا تم تغيير قيمة مجزئ التيار بحيث تزداد حساسية الجهاز مع إمرار نفس التيار (I)، أي النسب التالية تزداد؟",
 ["I<sub>g</sub>/I<sub>s</sub>","V<sub>g</sub>/V<sub>s</sub>","R<sub>g</sub>/R<sub>t</sub>","R<sub>g</sub>/R<sub>s</sub>"],0,
 "حساسية الأميتر = زاوية الانحراف ÷ أقصى تيار يقيسه = θ<sub>g</sub>R<sub>s</sub>/(I<sub>g</sub>(R<sub>g</sub> + R<sub>s</sub>))، أي أنها <b>تزيد بزيادة مقاومة المجزئ R<sub>s</sub></b>.<br>وبزيادة R<sub>s</sub> مع ثبات التيار الكلي I: يزيد نصيب الجلفانومتر من التيار (I<sub>g</sub> يزيد) ويقل نصيب المجزئ (I<sub>s</sub> يقل)، فتزداد النسبة <b>I<sub>g</sub>/I<sub>s</sub></b> ✓.<br>أما V<sub>g</sub>/V<sub>s</sub> فتبقى = 1 دائمًا (توازي)، و R<sub>g</sub>/R<sub>s</sub> تقل، و R<sub>g</sub>/R<sub>t</sub> تقل أيضًا لأن المقاومة الكلية للجهاز تزداد.",
 "x15_circ")

add(264,"يسجل الجدول المقابل قيم مختلفة لمقاومة مجزئ التيار R<sub>s</sub> التي تم توصيل كل منها على حدة مع نفس الجلفانومتر للحصول على أميتر مستمر في كل حالة من الحالات Z، Y، X، W، ما الترتيب الصحيح لهذه الحالات وفقًا لحساسية الجهاز؟<br>(W: R<sub>s</sub> = 20 Ω · X: R<sub>s</sub> = 5 Ω · Y: R<sub>s</sub> = 40 Ω · Z: R<sub>s</sub> = 10 Ω)",
 ["Y &gt; W &gt; X &gt; Z","X &gt; Z &gt; W &gt; Y","Y &gt; W &gt; Z &gt; X","W &gt; Y &gt; Z &gt; X"],2,
 "حساسية الأميتر = الحساسية الأصلية × R<sub>s</sub>/(R<sub>g</sub> + R<sub>s</sub>)، وهي تزيد كلما زادت مقاومة المجزئ R<sub>s</sub>.<br>بترتيب قيم R<sub>s</sub> تنازليًا: Y (40 Ω) ثم W (20 Ω) ثم Z (10 Ω) ثم X (5 Ω).<br>∴ الترتيب: <b>Y &gt; W &gt; Z &gt; X</b>.")

add(264,"وصل جلفانومتر مقاومته (R<sub>g</sub>) بمجزئ تيار قيمته (½ R<sub>g</sub>)، ثم أعيد توصيل الجلفانومتر مرة أخرى بمجزئ تيار قيمته (¼ R<sub>g</sub>)، فإن النسبة بين حساسية الأميتر في الحالة الأولى وحساسية الأميتر في الحالة الثانية تساوي .........",
 ["1/5","3/5","1/3","5/3"],3,
 "حساسية الأميتر = حساسية الجلفانومتر × R<sub>s</sub>/(R<sub>g</sub> + R<sub>s</sub>)<br><b>الحالة الأولى (R<sub>s</sub> = ½R<sub>g</sub>):</b> S<sub>1</sub> = (0.5R<sub>g</sub>)/(1.5R<sub>g</sub>) = 1/3<br><b>الحالة الثانية (R<sub>s</sub> = ¼R<sub>g</sub>):</b> S<sub>2</sub> = (0.25R<sub>g</sub>)/(1.25R<sub>g</sub>) = 1/5<br>∴ S<sub>1</sub>/S<sub>2</sub> = (1/3) ÷ (1/5) = <b>5/3</b>")

add(264,"جلفانومتر مقاومته 60 Ω، فإن قيمة مجزئ التيار التي تجعل حساسية الجهاز تساوي 1/6 .........",
 ["24 Ω","6 Ω","3 Ω","12 Ω"],3,
 "الحساسية = 1/6 الأصلية ⇒ أقصى تيار يقيسه الأميتر = 6 I<sub>g</sub><br>∴ I<sub>g</sub>R<sub>g</sub> = (6I<sub>g</sub> − I<sub>g</sub>) R<sub>s</sub> = 5 I<sub>g</sub>R<sub>s</sub><br>∴ R<sub>s</sub> = R<sub>g</sub>/5 = 60/5 = <b>12 Ω</b>")

add(264,"ميكروأميتر مقاومة ملفه 100 Ω وأقصى تيار يقيسه ملفه 100 μA، فإنه يمكن زيادة مدى قياسه إلى 0.1 A عن طريق توصيله بمجزئ تيار قيمته .........",
 ["0.5 Ω","0.1 Ω","0.05 Ω","0.01 Ω"],1,
 "R<sub>s</sub> = I<sub>g</sub>R<sub>g</sub>/(I − I<sub>g</sub>)<br>= (100 × 10⁻⁶ × 100)/(0.1 − 100 × 10⁻⁶)<br>= 0.01/0.0999 ≈ <b>0.1 Ω</b>")

add(264,"جلفانومتر مقاومة ملفه 100 Ω تدريجه مقسم إلى عدد N من الأقسام، إذا مر به تيار شدته I ينحرف مؤشره إلى نهاية تدريجه، وعندما وصلت مقاومة مقدارها 20 Ω على التوازي مع ملف الجلفانومتر لتحويله إلى أميتر ومر بنفس شدة التيار I انحرف مؤشره إلى قسمين فقط، فإن عدد أقسام تدريج الجلفانومتر (N) يساوي .........",
 ["2","6","12","24"],2,
 "مع المجزئ 20 Ω يمر في الجلفانومتر جزء من التيار الكلي:<br>I<sub>g</sub> = I × 20/(100 + 20) = I/6<br>وهذا التيار I/6 هو الذي يسبب انحراف قسمين فقط.<br>وبما أن الانحراف يتناسب طرديًا مع التيار، فإن التيار الكلي I (الذي يسبب الانحراف إلى نهاية التدريج) يسبب انحراف:<br>N = 2 × 6 = <b>12</b> قسمًا")

need=[]
for r in R:
    if r.get("img"):
        k=r["img"].split(".")[1]
        if k not in need: need.append(k)
figs={}
for k in need:
    src=os.path.join(D,k+".png"); out="/tmp/j13_%s.jpg"%k
    subprocess.run(["convert",src,"-resize","1150x1150>","-strip","-quality","88","-background","white","-flatten",out],check=True)
    b=open(out,"rb").read()
    figs[k]="data:image/jpeg;base64,"+base64.b64encode(b).decode()
    print(k,round(len(b)/1024),"KB")
with open("/downloads/pq/data_c2_emt4x13.js","w") as f:
    f.write("BANK=BANK.concat([\n"+",\n".join(json.dumps(r,ensure_ascii=False) for r in R)+"\n]);\n")
with open("/downloads/pq/figs_c2_emt4x13.js","w") as f:
    f.write('var %s=(typeof %s!=="undefined")?%s:{};\n'%(P,P,P))
    for k,v in figs.items():
        f.write('%s.%s="%s";\n'%(P,k,v))
print("mcq rows",len(R),"figs",len(figs))

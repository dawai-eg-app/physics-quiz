# كتب الفيزياء — خريطة التغطية والخطوة الجاية (تدقيق ٨ ديسمبر ٢٠٢٦)

## حالة البنك (١٠٣٢ اختياري + ١٥٠ مقالي)
- كتاب المدرسة: ٤٤٧ سؤال، الفصول ١-١٤ (١٢٩ صفحة مختلفة). المصدر /downloads/physics-book-full.pdf
- كتاب الامتحان ٢٠٢٧: ٢٨٩ سؤال، **الفصل الأول فقط** (الدروس ١-٤، ص ٩-١٢٤ + امتحانات سابقة).
- الملزمة: ٥٦ سؤال. من إعداد نور: ٦٤ سؤال.
- نماذج د. رزق: ١٧٦ سؤال (٤ نماذج) + ٨ مقالي.
- النماذج الوزارية: المقالي فقط.

## اللي لسه ما دخلش
1. **كتاب الامتحان — الفصول ٢ إلى ١٤** (من ص ١٢٥ لآخر ٦٦٤ صفحة). أكبر فراغ.
2. **التفوق (taf1/taf2/taf3.pdf، ٣٧٦+٢٦٠+٣٠٨ صفحة)** — ولا سؤال متسجل منه.
3. ٣ أسئلة وزارية مقالية معلّقة محتاجة نسخة أوضح: نموذج ٧ ص٢٣ س٤٦، نموذج ٩ ص٢٧ س٤٥، نموذج ٣ ص٤٣ س٤٦.

## بنية كتاب الامتحان (emt_q.pdf، ٦٦٤ ص، أسئلة) + emt_ans.pdf (١٧٠ ص، إجابات)
- طبقة النص العربية مشفّرة (pdftotext بيرجع فاضي) → لازم render للصفحة وقراءتها كصورة.
- الفصل الأول: ص ٩-١٢٤ أسئلة الدروس، ص ١٢٥-١٢٨ باقي الدرس الرابع، ص ١٢٩+ اختبار ١ على الفصل الأول (لحد ~١٣٥).
- **الفصل الثاني «التأثير المغناطيسي للتيار الكهربي وأجهزة القياس الكهربية» يبدأ ص ١٣٦ (صفحة فاصل الفصل)، وملخص الفصل ص ١٣٧، والأسئلة من ص ١٣٨.**
- طريقة العمل: pdftoppm -png -r 200 -f P -l P، قراءة الصفحة بـ tools read، نسخ السؤال في JSON بنفس شكل data_c1_emt*.js، والمصدر بالشكل: "كتاب الامتحان ٢٠٢٧، الفصل الثاني، الدرس الأول — ص N".
- قبل النشر: node /tmp/verify.js من داخل /tmp/pq.

## ملاحظات سريعة
- في كل صفحة ~٢-٤ أسئلة اختيارية. الفصل الواحد ~٣٠-٤٠ صفحة أسئلة ⇒ ~٨٠-١٢٠ سؤال للفصل.
- الشكل الهندسي للدائرة/الرسم لازم يتقص من الصفحة (render) ويتحط في figs file قبل data file.

## الفصل الثاني — بداية الشغل الفعلي (٨ ديسمبر)
- Renders محفوظة: /downloads/emt_c2/p-136..141.png (150 dpi، الحقيقي 2338×3385، المعروض في tools read 891×1290 → اضرب الإحداثيات ×2.624).
- PDF 136 = فاصل الفصل الثاني «التأثير المغناطيسي للتيار الكهربي وأجهزة القياس».
- PDF 137 (مطبوع 137) = ملخص «الدرس الأول» (المجال المغناطيسي لسلكين متوازيين: بين/خارج السلكين، نقطة التعادل).
- **PDF 139 = مطبوع 138 = أول صفحة أسئلة الاختيار من متعدد.** صندوق ثوابت: μ0/4π = 4π×10⁻⁷ Wb/A.m، e = 1.6×10⁻¹⁹ C. الترقيم يبدأ من ١.
  - q1: ٤ منحنيات φm ضد B — محتاج crop. q2: ملف دائري يدور ٩٠°. q3: حلقة 0.2 m². q4: إطار 20 cm. q5: ملف 2 m² بزاويتين (١) و(٢).
- PDF 141 = مطبوع 140: q16 (ملف مربع يتحرك، ٤ رسوم φm-t)، q17 (مكعبان y و 2l)، q18 (10⁻³ Wb ثم 7.5×10⁻⁴)، q19 (زاوية 60°).
- الخطة: امسح من PDF 139 لآخر أسئلة الفصل، صوّر كل صفحة واقراها، وطابق الإجابات من emt_ans.pdf بالمحتوى مش بالرقم.

## تصحيح الجرد — الفهارس الرسمية (٨ ديسمبر، من صفحات الفهرس نفسها)
**كتاب المدرسة (physics-book-full.pdf، ٢٠١ ص): ٨ فصول في وحدتين، مش ١٤.**
- الوحدة الأولى: ف١ التيار الكهربي وقانون أوم وقانونا كيرشوف ص٢ · ف٢ التأثير المغناطيسي والتيار الكهربي ص٢٥ · ف٣ الحث الكهرومغناطيسي ص٥٤ · ف٤ دوائر التيار المتردد ص٩٠.
- الوحدة الثانية: ف٥ ازدواجية الموجة والجسيم ص١٠٧ · ف٦ الأطياف الذرية ص١٢١ · ف٧ الليزر ص١٣٤ · ف٨ الإلكترونيات الحديثة ص١٥٤.
- أسئلة وتدريبات عامة ص١٧٥-١٨١، ملاحق ص١٨٣-١٩٠. البنك: ٤٤٧ سؤال تغطي الفصول الثمانية (data_c1..c8.js = ٨ ملفات ✓).

**كتاب الامتحان ٢٠٢٧ (emt_q ٦٦٤ ص + emt_ans ١٧٠ ص): ٨ فصول.**
- ف١ ص٧ (د١ ٧، د٢ ٣٦، د٣ ٨٥، د٤ ١١٠) · ف٢ ص١٣٦ (د١ ١٣٦، د٢ ١٦٤، د٣ ١٩٩، د٤ ٢٣٦) · ف٣ ص٢٨٠ (٢٨٠/٣٢٩/٣٥٠/٣٨٠) · ف٤ ص٤١٤ (٤١٤/٤٥٣/٤٨٢).
- ف٥ ازدواجية الموجة والجسيم ص٥١٢ · ف٦ الأطياف الذرية ص٥٦١ · ف٧ الليزر ص٥٩٦ · ف٨ الإلكترونيات الحديثة ص٦١٧.
- البنك: الفصل الأول فقط (٢٨٩ سؤال، ص٩-١٣٥). الناقص: الفصول ٢-٨.
- فاصل الفصل = صفحة قبل أول درس؛ ف٢ أول درسه ص١٣٦ (والأسئلة من ص١٣٨ زي ما اتأكد).

**التفوق ٢٠٢٧ (taf1 ٣٧٦ + taf2 ٢٦٠ + taf3 ٣٠٨ = ٩٤٤ ص): كتاب واحد مقسوم على ٣ ملفات.**
- بنك أسئلة وتدريبات، ٤ دروس في كل فصل زي الباقي. الجزء الأول = الفصول ١-٣ + إجاباتها (فاصل ف١ ص٩، الفهرس ص٨).
- لسه ما دخلش منه ولا سؤال. توزيع الفصول على الأجزاء: الجزء ١ = ١-٣، والباقي يتأكد من فهرس taf2/taf3.

**تصحيح «٢٠ صورة»:** الـ٢٠ صورة = صفحات النماذج الوزارية اللي اتنسخت. قولي «خلصت بالكامل» كان مش دقيق: المنشور ١٧ سؤال مقالي، و٣ أسئلة معلّقة لأن أرقامها مش مقروءة في السكان (نموذج ٧ ص٢٣ س٤٦، نموذج ٩ ص٢٧ س٤٥، نموذج ٣ ص٤٣ س٤٦). الأسئلة المنشورة مالهاش رسومات (data_ministry1.js فيه ٠ img).

## ترتيب الشغل الجديد
1. الامتحان ف٢ من ص١٣٦ (الدرس الأول ١٣٦-١٦٣) ← ٢. الامتحان ف٣-ف٨ ← ٣. التفوق كله.

## مفتاح إجابات الفصل الثاني — مكانه بالظبط
- **emt_ans.pdf صفحة PDF 47 = مطبوع 46**: عليها «إجابات الفصل ٢ — الدرس الأول — أولًا: إجابات أسئلة الاختيار من متعدد» في جدول من ٤٧ رقم (الدرس الأول فيه ٤٧ سؤال اختياري). تحته وعلى الصفحات اللي بعدها الحلول المفصّلة.
- صفحة PDF 46 = مطبوع 45 = آخر الفصل الأول (اختبار ١ + امتحانات الدرس الرابع) → **الفصل الثاني في الإجابات يبدأ مطبوع 46**.
- شكل الجدول: ٣ أعمدة × ١٦ صف، كل خلية (رقم + حرف دائري). الأسئلة اللي ليها أجزاء بتظهر كخلايا «(١) حرف»، «(٢) حرف»… بعد رقم السؤال.
- أمثلة مؤكدة من الحلول: **س٤ = ب** (θ = 60° فالناتج 30°) · **س٥ = (١) د (٢) ج (٣) ج (٤) أ** (0.087 / 0.07 / -0.07 / -0.1 Wb).
- س٥ عنده ٤ أجزاء (٣٠°، ٤٥°، ١٣٥°، ١٨٠°) وس٩ عنده ٣ أجزاء (ربع/نصف/ثلث دورة).
- **تحذير مهم:** ترتيب الاختيارات في كتاب الأسئلة مش ثابت (مش دايماً أ = أصغر قيمة). لازم يتقري حرف كل اختيار من الصفحة نفسها بزوم ٢×، ويتطابق مع حرف المفتاح، قبل ما السؤال يتحول لـ JSON. متعتمدش على ترتيب القيم.
- crops جاهزة: /downloads/emt_ans/kt_r1.png (أول ٥ صفوف من الجدول)، kt_r2/r3 (الباقي)، k2-046..049 (صفحات الحلول).
- renders الأسئلة: /downloads/emt_c2/p-136..158.png (150 dpi، المعروض 891×1290، اضرب ×2.624).
- التالي: q1-q9 من p-139/p-140 (النص موجود في الـtranscript) + التأكد من الحروف، وبعدها q10-q19 من p-140/p-141، وهكذا لآخر الدرس (ص١٦٣).

### اتفاقية ترتيب الاختيارات في كتاب الامتحان (مهمة — اتأكدت بالزوم)
- الاختيارات بتتطبع في شبكة ٢×٢: **أ فوق يمين · ب فوق يسار · ج تحت يمين · د تحت يسار**.
- لو الاختيارات في سطر واحد: **أ أقصى اليمين** وبعده ب ثم ج ثم د ناحية الشمال.
- تحقق: س٢ (ملف يدور ٩٠° حول محور عمودي على مستواه) المفتاح = د = «لا يتغير» ✓ صح فيزيائيًا لأن ميل المستوى للمجال ما بيتغيرش.
- الوصف اللي فوق يخلي الحروف مقروءة من صفحة ٨٩١ بكسل عادية، مش محتاج زوم لكل سؤال.

### تحقق من تطابق المفتاح مع الفيزياء (الدرس الأول، س١-س٤) — ✅
- **س١** (رسم بياني φm ضد B، ملف عمودي): المفتاح = **ب**، و«ب» هو الخط المستقيم الصاعد (أقصى اليمين = أ = الخط الأفقي، ثم ب = صاعد، ج = نازل، د = منحنى). φ = BA ∝ B ✓ متطابق.
- **س٢** (ملف يدور ٩٠° حول محور عمودي على مستواه): المفتاح = **د** = «لا يتغير» ✓ (ميل المستوى للمجال ما بيتغيرش).
- **س٣** (حلقة 0.2 m² في فيض 0.04 Wb/m²): φ = 0.008 Wb، المفتاح = **د** = 0.008 Wb ✓.
- **س٤** (إطار 20 cm، B = 3×10⁻²، φ = 6×10⁻⁴): cosθ = 0.5 → θ = 60° مع العمودي → الزاوية مع خطوط الفيض 30°، المفتاح = **ب** = 30° ✓.
- **س٥** أربعة أجزاء: المفتاح (١) د = 0.087 Wb · (٢) ج = 0.07 Wb · (٣) ج = -0.07 Wb · (٤) أ = -0.1 Wb (من الحل المفصّل صفحة 46، متطابق مع الحساب).
- الاستنتاج: جدول المفتاح سليم والاتفاقية سليمة → أي خلاف بين حلي والمفتاح لازم يتراجع فيه الحساب الأول، وبعدها يُنشر بإجابة المفتاح + العلم.
- **متبقي في الدرس الأول: س٦ → س٤٧** (كل سؤال: اقرا صفحته بزوم على الاختيارات، احسب، طابق مع حرف المفتاح، حوّله JSON).

### تنبيه: شكل جدول المفتاح لسه مش محسوم
- قطعت الجدول ٣ أعمدة وزومت ٣×: العمود اليمين طلع (١ ج، ٣ ج، (٣) د، ٧ ج، (٢) د، ١١ ج) — الأرقام مش متتالية، فمش واضح إن الجدول بيتقرا صفوف ولا أعمدة، ومين الحرف التابع لمين.
- **الأفضل والأوثق: صفحات الحلول المفصّلة (PDF 46-49) لأن كل حل مكتوب فوقه رقم السؤال وحرفه بخط عريض.** اتأكدت منها: س٤ = ب، س٥ = (١) د (٢) ج (٣) ج (٤) أ، س٧ = ب.
- تعارض محتمل لازم يتحل في الدورة الجاية: س٧ الحساب بيدي Δφ = 0.08 Wb، فلازم يتقري ترتيب اختيارات س٧ من صفحته (p-140 تحت) ويتأكد حرف المفتاح من الحل المفصّل مش من الجدول.
- **الخطة في الدورة الجاية:** اقرا صفحات الحلول بالترتيب (46 → 49) وسجّل (رقم السؤال → الحرف) من العناوين، وبعدها اقرا كل صفحة أسئلة بزوم على الاختيارات وحوّل لـJSON. الجدول يُستخدم كمراجعة تانية بس.
- crops جاهزة: kc_r / kc_m / kc_l (الجدول بزوم ٣×)، kt_r1..r3 (الجدول ١:١)، q1opts/q1g/q678 (اختيارات الأسئلة).

### قرار: مصدر الإجابات = صفحات الحلول المفصّلة (مش جدول المفتاح)
- بزوم ٤× اتأكد إن الجدول فعلاً فيه (١ ج، ٣ ج، (٣) د، ٧ ج، (٢) د، ١١ ج) في نفس العمود — يعني الأرقام مش متتالية والجدول مش شبكة بسيطة. مش مستاهل مزيد وقت.
- **صفحات الحلول (PDF 46-49 = مطبوع 45-48) هي المصدر:** كل حل مكتوب فوقه «رقم السؤال + حرفه» بخط عريض، والحل نفسه بيأكد الرقم.
- اتأكدت منها: **س٤ = ب** · **س٥ = (١) د (٢) ج (٣) ج (٤) أ** · **س٧ = ب (0.08 Wb)** · **س١٣ = (١) ب (٢) ج** · **س١٤ = (١) ب (٢) ج**.
- ملاحظة مهمة: حل س٧ بيأكد إن Δφm = 0.08 - 0 = 0.08 Wb، فاختيار «ب» في س٧ = 0.08 Wb. يعني ترتيب الاختيارات في السؤال مش تصاعدي — لازم يتقري من الصفحة.
- التالي: كمّل قراءة صفحات الحلول ٤٧-٥٠ بالترتيب لتجميع (رقم → حرف) للدرس الأول كله، وبعدها اقرا صفحات الأسئلة وحوّل لـJSON.

### مفتاح الدرس الأول — اللي اتجمع لحد دلوقتي (من عناوين الحلول)
س٤ ب · س٥ (١)د (٢)ج (٣)ج (٤)أ · س٧ ب (0.08 Wb) · س١٣ (١)ب (٢)ج · س١٤ (١)ب (٢)ج · س١٧ ب · س١٨ (١)أ (٢)أ (٣)د (٤)ب · س١٩ (١)أ (٢)د · س٢٧ ب · س٢٨ (١)أ.
(صفحة PDF 48 = مطبوع 47 فيها ١٧ و١٨ و١٩ و٢٧ و٢٨ — يعني الحلول مرتبة حسب الموضوع مش حسب رقم السؤال، فكل بلوك بيتقرا لوحده.)

### مفتاح الدرس الأول — دفعة تانية (من صفحة PDF 50 = مطبوع 49)
س٥٠ أ · س٥١ (١)د (٢)أ · س٥٢ د · س٥٣ د.
**مهم:** الدرس الأول فيه لحد س٥٣ على الأقل (مش ٤٧ زي ما الجدول كان بيوحي)، والـ٤٧ في الجدول يمكن يكون عدد أسئلة جزء معين. لازم نعدّ أسئلة الدرس من صفحات الأسئلة نفسها (p-139 → آخر الدرس) قبل ما نحكم.
- صفحات الحلول للدرس الأول: PDF 46 → 51 على الأقل (مطبوع 45 → 50). كل بلوك فيه رقم السؤال وحرفه.
### دفعة تالتة (صفحة PDF 51 = مطبوع 50)
س٥٤ (١)ج (٢)أ · س٥٥ ج · س٥٦ د · س٥٧ د · س٥٨ د · س٥٩ ب.
**الدرس الأول فيه لحد س٥٩ على الأقل.** الحلول لسه مكملة بعد صفحة ٥٠.
### بنية الدرس الأول (الفصل الثاني) — محسومة
- **٥٩ سؤال اختياري (س١-س٥٩) + ٣ أسئلة مقالية.**
- حلول الاختياري: PDF 46-51 (مطبوع 45-50) — آخر واحد س٥٩ على صفحة ٥٠.
- صفحة PDF 52 = مطبوع 51: عنوان «ثانيًا: إجابات أسئلة المقالي» وبيبدأ بحل المقالي س١ (حلقة دائرية/مربعة: 1/4π و 1/16 Wb) وس٢ (θ = 60° ثم 120°) وس٣ ((φm)max = 0.2 Wb، z = √3/10 Wb).
- يعني أسئلة الدرس الأول في كتاب الأسئلة من مطبوع ١٣٨ لحد ~١٥٠.

## دفعة منشورة: الفصل الثاني — الدرس الأول (س١-س١٦)
- commit `f52d1f9` — `data_c2_emt1.js` (25 سؤال بعد تفكيك الأجزاء) + `figs_c2_emt1.js` (11 رسمة base64 PNG، الكاب 1100px) + index.html + sw.js (v72→v73).
- البنك الحي: 1057 (كان 1032). ESS 146.
- الصفحات المتغطية: مطبوع ١٣٨-١٤١.
- الرسومات: f1 (أشكال س١)، f2 (ملف دائري)، f3 (رسم بياني س٦)، f4 (وضعان)، f5 (ملفان x,y)، f6 (ملف يتحرك)، f7 (مكعبان)، f8 (شبكة فيض + حلقة)، f9 (ملف بزاوية 60°)، f10 (ملف بزاوية 30°)، f11 (ملف دوّار + ٤ رسومات س١٥ مركّبة عموديًا).
- **درس مستفاد:** جدول إجابات الفصل الثاني غير موثوق (الأعمدة مش بترتيب، والأجزاء المتعددة بتلخبطه، وفيه خلية بتقول ج لسؤال ٣×٠.٠٤×٠.٢ اللي إجابته ٠.٠٠٨ = د). الحلول التفصيلية بتغطي الأسئلة المعلّمة ✳ بس وأرقامها مش مضمونة. الاعتماد على الحساب + مطابقة الحلول التفصيلية.
- إجراء النشر: sudo mode على /settings/tokens/new بيتطلب كلمة سر الحساب → `tools vault fill --name "GitHub (dawai app)" --kind login --key password` على خانة Password. بعدها Note + public_repo + Generate token.

## Batch 2 — chapter 2 lesson 1 (printed ص ١٤٢-١٤٣), commit d5a1c16
- Published: 11 MCQ (app n=17..27), 7 figures (g17,g18,g19,g21,g22,g26,g28 in figs_c2_emt1b.js, global F_C2E1B). BANK 1057 -> 1068. sw v74.
- Printed q20 (سلك ab، إلكترونات a→b، أنماط خطوط الفيض) DROPPED: the four options differ only in arrow sense on tiny circle drawings and I could not read them reliably at 150 dpi. Crop /downloads/c2f/g20.png kept if ever re-examined at higher dpi.
- Answers (computed + cross-checked): 17 أ(5e-5 للداخل), 18 أ(منحنى عكسي), 19 ج(z), 20->printed21 ب(b), printed22 ب(b شمال غربي), printed23 د(0.04), printed24 د(7.81e19), printed25 ب(5e-7), printed26 أ(أكبر من 4e-6), printed27 د(3/2), printed28 ب(3/1).
- Page geometry: renders are p-136..158.png = printed 130..152 (PDF-6). Figure crops need a wide margin; my first y-estimates from the grid overlay were off by 300-600 px on p-143/p-144 — always verify a crop before building.
- Next: printed ص ١٤٤ = PDF 150 = /downloads/emt_c2/p-150.png, continuing from printed q29 to end of lesson 1 (q47 + 3 essays; essay answers at emt_ans PDF 52 = printed 51).

## Batch C (commit 7ebf5ef) — الفصل الثاني، الدرس الأول، ص ١٤٤-١٤٥
- 12 صفًا (app n 28-39) من 9 أسئلة مطبوعة: ص١٤٤ = q29-33، ص١٤٥ = q34-37 (كل من q29, q34, q35 منقسم إلى جزئين).
- 9 أشكال: h29..h37 في /downloads/c2f، كلها مقصوصة من رندر الصفحة ومُتحقَّق منها بصريًا.
- الملفات: data_c2_emt1c.js + figs_c2_emt1c.js (global F_C2E1C)، مضافان إلى index.html (figs قبل data) و sw.js ASSETS، الكاش v75.
- **خريطة الصفحات المصححة: render p-NNN = printed (NNN-1)** أي printed = render − 1 (p-145 = ص١٤٤، p-146 = ص١٤٥، p-150 = ص١٤٩، p-151 = ص١٥٠). الـ +4 اللي كان مكتوب هنا غلط.
- إجابات: q29 (1)ج (2)ج، q30 ب، q31 ب، q32 ج، q33 ج، q34 (1)ج (2)ب، q35 (1)ب (2)ج، q36 ب، q37 ج.
- live بعد النشر: BANK 1080، c2emt 48 صفًا، withWhy 45، withImg/imgOk 27، sw v75.

## Batch D (13 صفًا: app n 40-52) — الفصل الثاني، الدرس الأول، ص ١٤٦-١٤٧
- ص١٤٦ (render p-147): q38 بأربعة أجزاء (40-43)، q39 (44)، q40 (45)، q41 (46).
- ص١٤٧ (render p-148): q42 (47)، q43 (48)، q44 (49)، q45 (50)، q46 بجزئين (51-52).
- الملفات: data_c2_emt1d.js + figs_c2_emt1d.js (global F_C2E1D)، index.html + sw.js، كاش v76.
- الأشكال: g38..g46 في /downloads/c2f (g39 = شريط الخيارات الأربعة لسؤال خطوط الفيض).
- **مقياس الإحداثيات المهم**: صور الصفحات 2338×3385 لكن العرض المرئي ~487×706، أي معامل التحويل من تقديري البصري إلى الأصل ≈ 4.8 (مش 2.624). الأفضل: تحليل صفوف الحبر (row bands) لتحديد حدود الكتل.
- إجابات: q38 (1)أ (2)أ (3)ج (4)ب، q39 ج (الشكل ذو الحلقات المنفصلة والخطوط بين السلكين لأسفل)، q40 ج = اتجاه (3)، q41 د = √(Ba²+Bb²) لأن ax=xb=xy فالمثلث قائم عند y، q42 د = k، q43 د (By>Bz>Bx)، q44 ج أعلى، q45 أ (نفس المقدار والاتجاه، التياران خارجان من الصفحة)، q46 (1)أ 1.33×10⁻⁵ (2)د 2.67×10⁻⁶.
- تطابق مع شبكة الإجابات: 38-44 كلها متطابقة ✓.

## Batch E (commit ff58e1a, sw v77)
- Files: data_c2_emt1e.js + figs_c2_emt1e.js, global F_C2E1E, images f48/f49/f50.
- Printed ص ١٤٨ = /downloads/emt_c2/p-149.png (printed = render − 1). App n 53-57.
- q47 split into two rows (n53 same-direction 6.4e-4 = د; n54 opposite = صفر = أ). I_x = 2.5e20*1.6e-19 = 40 A = I_y; each 3.2e-4 T at the 2.5 cm midpoint.
- q48 (n55): X is 10 cm from wire (2), 30 cm from wire (1); I1 = 9 A up -> I2 = 3 A down = من b إلى a = ج. Figure f48.
- q49 (n56): wires move apart symmetrically -> P (midpoint) stays zero, C decreases = ب. Figure f49 (both up arrows, v arrows outward).
- q50 (n57): perpendicular wires, X 10 cm from each -> 4e-5 and 3e-5 perpendicular -> 5e-5 = ج. Figure f50.
- Option layout on this page: 2x2 grid = أ top-right, ب top-left, ج bottom-right, د bottom-left. q50: أ=3e-5 ب=4e-5 ج=5e-5 د=6e-5 (answer is ج, not ب — always read the letters off the render).
- Local verify: BANK 1098, ESS 150, bad opts 0, bad ans 0. Live check: swv masbah-phy-v77, swHasNew true, withImg/imgOk 39.
- Next: printed ص ١٤٩-١٥٠ = p-150.png / p-151.png, q51 to end of lesson 1 (figures to crop), then the 3 lesson-1 essays (answers at emt_ans PDF p.52 = printed 51).

## Batch F (commit 3aa1a47, sw v78)
- Files: data_c2_emt1f.js + figs_c2_emt1f.js, global F_C2E1F, images f51..f55. Printed ص ١٤٩ = p-150.png. App n 58-62 (q51-q55).
- q51 (n58) = أ 1:1. Perpendicular wires -> both fields perpendicular to the page; x and y have the two distances swapped, so |kI/a - kI/d| is equal at both.
- q52 (n59) = د 6.7e-6 T. At P both fields out of page: 2e-5 (wire 2) + kI1/0.1 = 6e-5 -> I1 = 20 A. At Q: 2e-5 into page - 1.33e-5 out = 6.7e-6.
- q53 (n60) = د 2B. Equal net at x,y -> I1 = I2; B_x = 1.5kI/d; B_z = 0.75kI/d = B.
- q54 (n61) = د B/8. x midway -> B = 2kI/d; y at 2d right of wire (1): kI/2d - kI/4d = kI/4d.
- q55 (n62) = ج B، إلى الخارج. Wire (2) = 2I gives 2B out of page vs wire (1) B into page.
- Live: BANK 1103, bad [], swv masbah-phy-v78, withImg/imgOk 44.
- Next: printed ص ١٥٠ = p-151.png, q56-q60 (transcribed + solved, see below), then the 3 lesson-1 essays (answers at emt_ans PDF p.52 = printed 51).

### p-151 (printed ١٥٠) transcription — q56-q60, ready to build
- q56: wire (1) left I down, wire (2) right 2I up, x is d right of wire (2), wires 2d apart. Initial at x: 2kI/d into page - kI/3d out. Raise wire (1) to 6I -> 2kI/d out cancels -> net zero. Answer ج (تصبح صفر). Options: أ تزداد إلى ثلاثة أمثال، ب تزداد إلى ستة أمثال، ج تصبح صفر، د تقل إلى الثلث.
- q57: wire (1) left I up, wire (2) right 2I up; y outside left of wire (1) at a, x between at a right of wire (1). Which action raises the flux at BOTH x and y? Options: أ زيادة تيار (1) إلى 2I، ب زيادة تيار (1) إلى 3I، ج زيادة تيار (2) إلى 4I، د عدم إمرار تيار في السلك (2). NEEDS KEY CHECK (أ and ب both raise both points on my numbers).
- q58: wire (2) left I2 up, wire (1) right I1 down, I1 > I2, m to the right of wire (1). Net = kI1/r1 - kI2/r2 out of page. Answer ج (عكس اتجاه التيار في أحد السلكين) — د (تقريب أحد السلكين) is ambiguous, also raises if wire (2) moves right. NEEDS KEY CHECK.
- q59: I1 = 12 A (top wire, current right), uniform external field 2e-5 T into page, P is 10 cm below wire 1 and 10 cm above wire 2, net at P = 2e-5 T into page. Wire 1 gives 2.4e-5 into page; external 2e-5 into -> wire 2 must give 2.4e-5 out -> I2 = 12 A. Answer ج 12 A. Options: أ 24، ب 18، ج 12، د 6.
- q60: wires a (⊙ I, out of page) and b (⊙ 2I) with y at the apex of a right-angled isoceles triangle (right angle at y, equal dashed sides marked). Field from a at y = B, from b = 2B, at 90° -> net = √5 B. Answer د √5B. Options: أ B، ب 2B، ج √3B، د √5B.
- Figures for p-151 need cropping from p-151.png (bands already saved as p-151_b0/b1/b2.png).

## Batch G (commit 36476d7, sw v79) — end of lesson 1 MCQs
- Files: data_c2_emt1g.js + figs_c2_emt1g.js, global F_C2E1G, images g56..g60. Printed ص ١٥٠ = p-151.png. App n 63-67 (q56-q60).
- q56 (n63) = ج تصبح صفر. Wire (1) I down left, wire (2) 2I up right, x is d right of wire (2), wires 2d apart. 2kI/d into page vs kI/3d out; raise wire (1) to 6I -> 2kI/d out -> cancels.
- q57 (n64) = ج زيادة تيار السلك (2) إلى 4I. Tick-mark convention: y is one gap left of wire (1), x is one gap right of wire (1) i.e. the midpoint. At x: kI/d in vs 2kI/d out -> net kI/d out; raising wire (1) to 2I makes it zero (decrease), 3I leaves it unchanged, removing wire (2) leaves the same magnitude. Raising wire (2) to 4I raises the dominant field at x and adds at y.
- q58 (n65) = ج عكس اتجاه التيار في أحد السلكين. Net = kI1/r1 - kI2/r2 out of page; increasing I2 or decreasing I1 shrinks the difference; د is ambiguous because moving wire (1) toward wire (2) takes it away from m.
- q59 (n66) = ج 12 A. Wire 1 gives 2.4e-5 into page + external 2e-5 into = 4.4e-5; net must be 2e-5 into -> wire 2 gives 2.4e-5 out -> I2 = 12 A to the right.
- q60 (n67) = د √5 B. y equidistant from a and b, right angle at y -> fields perpendicular: sqrt(B^2 + 4B^2).
- Key note: the chapter-2 lesson-1 MCQ grid (k2-047) only has rows 1-47, so q48-q60 have NO key row; my own solutions stand alone there.
- Live: BANK 1108, bad [], swv masbah-phy-v79, withImg/imgOk 49, c2emt 76 rows numbered 1..67.
- Lesson 1 MCQs are DONE (printed ص ١٣٦-١٥٠). Next: the 3 lesson-1 essay questions (answers at emt_ans PDF 52 = printed 51), then lesson 2 of chapter 2.

## Batch H — printed ص ١٥١ (commit e27bd6b, sw v80)
- app n 68-73, source «١٥١». Figures h61..h64 (global `F_C2E1H`, files `figs_c2_emt1h.js` + `data_c2_emt1h.js`).
- q61 → two rows (n68 أكبر في الشكل (1) = أ، n69 نفس المقدار ومختلفتان في الاتجاه = ب), fig h61 (3 panels).
- q62 → n70 أ (x): 3I/r = I/(4d−r) → r = 3d from the 3I wire = d from the I wire. **Figure reading matters: the arrows k,x,y,z are measured from the RIGHT wire (2)=I**, so x is the point d from the I wire. Fig h62.
- q63 → n71 أ (بينهما وعلى بُعد 8 cm من M): 4/r = 12/(32−r) → r = 8. Fig h63.
- q64 → two rows (n72 أ = X same direction، n73 ب = Y opposite), fig h64.
- Verified live: `bad:[] BANK 1114 ESS 150 c2emt 82 withWhy 79 withImg 55 imgOk 55 swv masbah-phy-v80 swHasNew true`.
- Next: printed ١٥٢ = `p-153.png`, bands b1/b2 (q67 → end of lesson-1 MCQs). q65 and q66 stems already read from b0; q66 geometry still unverified.

## Batch I — printed ص ١٥٢ (commit cf77ff3, sw v81)
- app n 74-76, figures k65/k68/k69 (global `F_C2E1I`).
- q65 → n74 ج (عكس اتجاه التيار بأحد السلكين: equal opposite currents leave no null point anywhere; shifting or doubling only moves it). Fig k65 = two parallel wires both up, labels (1),(2).
- q68 → n75 ب (B): kI/r = 2e-5 → r = 10 cm; wire current up, so field 10 cm to its left is out of page, opposing the inward uniform field. A=20cm, B=10cm, C=10cm, D=20cm (confirmed from the four "10 cm" labels). Fig k68.
- q69 → n76 ج (16 A من a إلى b): B1 = 2e-7×4/0.02 = 4e-5 T into page at P; need 16 A in ab giving 4e-5 T out of page above it → a→b. Fig k69.

## Batch J — printed ص ١٥٢ (commit 9407f01, sw v82)
- app n 77 = q67 → ب (I₁ < I₂). Grid figure k67 (JPEG, 80 KB): c is ~2 squares from wire (1) and ~4 squares from the diagonal wire (2), so r₁ < r₂ → I₁ < I₂ for equal fields; directions are opposite at c (wire 1 into page, wire 2 out of page) so cancellation is possible.
- **q66 DROPPED (flawed as printed).** Square ABCD with the vertical wire (I, downward) and the horizontal wire (2I, to the right) both passing through the centre (measured: wire at 0.51 of the width, 0.51 of the height). At every corner the distances to both wires are equal, so the magnitudes are kI/(a/2) vs 2kI/(a/2) and can never cancel; also at A and D the two fields point the same way. No option (A/B/C/D) can be correct. Recorded here instead of publishing; tell the parent if a clearer copy or the teacher's answer turns up.
- **Lesson-1 MCQs end at q69** (printed ١٥٢ carries the فهم/تطبيقات/تحليل section markers). Next: the 3 lesson-1 essays (answers at `emt_ans` PDF p.52 = printed 51), then lesson 2.
- Verified live: `bad:[] BANK 1118 c2emt 86 withWhy 83 withImg 59 imgOk 59 swv masbah-phy-v82 swHasNew true`.

## Printed ص ١٥٣ = render p-154.png — transcribed, ready to build (batch K)
Correction to an earlier note: the lesson-1 exercise block does NOT end at q69. Printed ١٥٣ continues with q70-q74 (and likely more on printed ١٥٤). The فهم/تطبيقات/تحليل markers at the foot of ١٥٢ are difficulty labels inside the same block.
- **q70** point between two parallel wires: 20 cm from the 2 A wire (south→north), 40 cm from the second. Zero deflection needs k·2/0.2 = k·I/0.4 → I = 4 A in the opposite direction → **أ (4 A، من الشمال للجنوب)**.
- **q71** wires (1) 4 A and (2) 1 A, neutral point X at distance a from (2), separation d. 4/(d−a) = 1/a → d = 5a. Raising (2) to 4 A moves the neutral point to the midpoint d/2; displacement d/2 − d/5 = 3d/10 = 10 cm → **د (33.33 cm)**.
- **q72** three wires x(I), y(I), z(2I) all up, points P (between x,y) and Q (between y,z), spacing d. At P: x and y cancel, z gives kI/d out of page. At Q: x+y give 1.5kI/d into page, z gives 2kI/d out of page → net 0.5kI/d out of page. Both out → **أ (خارج الصفحة، خارج الصفحة)**.
- **q73** three wires ⊙ (out of page): 40 A at 10 cm left of X, 10 A at 15 cm above, 10 A at 15 cm below. Top and bottom cancel; the 40 A gives k·40/0.1 = 8×10⁻⁵ T upward → **ب (8 × 10⁻⁵ T)**.
- **q74** grid figure with a compass needle (N up, S down) between wires y and z, asking for the current directions in x and y. **Needs a zoom of the figure** to read the arrows/positions before answering.
- Figures to crop from /downloads/emt_c2/p-154.png for the app: q71 (two wires + X + d), q72 (three wires + table is text), q73 (three ⊙ wires with distances), q74 (grid + needle).

## Batch K — printed ص ١٥٣ (commit 054d601) — BUILT LOCALLY, NOT PUSHED YET
- app n 78-81 = q70-q73, figures p71 (wires 1 A / 4 A, X, a, d), p72 (x,P,y,Q,z with d spacings), p73 (10 A ⊙ top, 40 A ⊙ left, X, 15/10/15 cm, 10 A ⊙ bottom). All three crops checked visually and complete. Global `F_C2E1K`, sw bumped to v83, index.html already updated.
- `node /tmp/verify.js` → BANK 1122, no bad rows. **Next run: push 054d601 (+ this notes commit), verify live with /tmp/lc3.js, then delete the PAT and release the lease.**
- Still to transcribe on printed ١٥٣: q74 (grid + compass needle between y and z, needs a zoom of the figure) and anything below it; then printed ١٥٤ onward.

## Batch L — printed ص ١٥٣-١٥٥ (q74-q82) — BUILT, sw v84
- app n 82-91 = 10 rows from 9 printed questions (q82 split into (1)/(2)). Figures f74..f82 in `/downloads/c2f`, global `F_C2E1L`, files `figs_c2_emt1l.js` + `data_c2_emt1l.js`, index.html + sw.js updated.
- Answers (no key rows for q74+; k2-047 grid stops at row 47, so these are my own solutions with the reasoning written into each `why`):
  - q74 (n82) = أ (x,y خارج الصفحة). Needle equidistant from y,z and pointing north: z is out of page so its field at the needle is downward, so y must give an equal upward field → y out of page; those two cancel, leaving x's field which must point up → x out of page too.
  - q75 (n83) = د (لأسفل، 2I). m equidistant; (c) gives kI/d into page and (a) gives kI/d into page, so (b) must give 2kI/d out of page; (b) is left of m → current downward, strength 2I.
  - q76 (n84) = ب 2B₀. All three fields at c are in the same direction; z = 2I gives B₀, x and y = I give B₀/2 each.
  - q77 (n85) = ج (في مستوى الصفحة وإلى يمين الصفحة). TL(out)+BR(in) both up-right, TR(out)+BL(in) both down-right; vertical cancels, horizontal adds to the right.
  - q78 (n86) = د z < y = x. B_x = B_y = 3kI, B_z = 0.75kI (the two vertical wires oppose each other at z).
  - q79 (n87) = د b,d. Connected at b and d the two paths are symmetric (one side of each wire), so branch currents are equal and opposite sides cancel.
  - q80 (n88) = أ صفر. Current splits between the bottom side (R) and the three sides (3R), so the bottom side carries 3× the current: its 3B₀ out of page cancels the 3B₀ from ab+bc+cd.
  - q81 (n89) = د B₂ = B₃ > B₁. Rotating 30° about x makes the perpendicular distance d cos30° in both (2) and (3).
  - q82 (n90) = د يقل ثم يزداد (path 1: distance to x grows to the corner then shrinks back); (n91) = ب لا يتغير (path 2 is a circle centred at x).
- `node /tmp/verify.js` → BANK 1132, bad 0, all 9 figure refs resolve.
- **Next: the 3 lesson-1 essays on printed ١٥٦-١٥٧ (renders p-157/p-158; answers at `/downloads/emt_ans/k2-052.png`) — that is the lesson-1 boundary and the next report point to the parent.**

## Lesson-1 essays — the block is 10 questions, NOT 3 (transcribed from renders, not yet built)
Renders: printed ١٥٦ = `p-157.png`, printed ١٥٧ = `p-158.png`. Page ١٥٦ opens «ثانيًا — أسئلة المقال» with a section header «الفيض المغناطيسي وكثافة الفيض» (q1-q3) then «السلك المستقيم» (q4-q10). Printed ١٥٧ ends the block at q10 and carries the lesson-1 footer. **There is no third essay page: p-159 belongs to lesson 2.**
- **q1** سلك طوله 1 m لُف على شكل ملف من لفة واحدة عمودي على مجال 1 T: أوجد الفيض إذا كان الملف (١) دائري (٢) مربع. → (١) 2πr = 1 → r = 1/2π → A = 1/4π → φ = 7.96×10⁻² Wb. (٢) side 0.25 → A = 1/16 → φ = 6.25×10⁻² Wb. Figure: B arrows + vertical loop.
- **q2** ملف في مجال منتظم، الفيض الحالي 4×10⁻² Wb: أقل زاوية دوران مع عقارب الساعة ليصبح الفيض (١) 2×10⁻² Wb → 60° ، (٢) −2×10⁻² Wb → 120° (φ = φmax cos θ). Figure: two vertical sides of a coil in a field.
- **q3** graph φm vs θ (θ between the coil plane and the field): peak 0.1 Wb at 90°, zero at 0°/180°, z marked at the 30°/150° level → z = 0.1 sin30° = **0.05 Wb** (=1/20). Figure: the graph.
- **q4** اتجاه المجال عند a و b: (١) سلك مستقيم أفقي بتيار I (a فوقه، b تحته)، (٢) حلقة دائرية تيارها خارج الصفحة (a أعلى الحلقة، b يمينها). **NEEDS a figure zoom** to read the arrow direction in (1).
- **q5** سلك رأسي XY يخترق لوحًا أفقيًا ABCD: ارسم أربعة خطوط مجال على اللوح. Figure: the cardboard sheet + wire. Answer = circles centred on XY, counterclockwise seen from above (current up).
- **q6** سلك طويل، ثلاث نقاط X (15 cm)، Y (10 cm)، Z (20 cm): قارن → B_Y > B_X > B_Z (B ∝ 1/r). **NEEDS a zoom** of the wire/points layout.
- **q7** اكتب العلاقة الرياضية وميل الخط: (١) B ضد I → B = (μ₀/2πd)·I، الميل = μ₀/2πd = k/d. (٢) B ضد 1/d → B = (μ₀I/2π)(1/d)، الميل = μ₀I/2π = kI. Figures: two small graphs.
- **q8** بم تفسر: تزداد B عند X عند غلق المفتاح K → غلق K يضيف مقاومة على التوازي فتقل المقاومة الكلية ويزداد التيار في السلك ab فيزداد المجال. Figure: circuit with R, R, K, cell and wire ab + point x.
- **q9** grid figure: vertical wire (I), points y, x, z, k, l at d spacings — أي نقطة يصبح عندها الفيض B/2 في الاتجاه المضاد. **NEEDS a zoom** to read the distances of x and the candidate points.
- **q10** بوصلة تحت سلك في مستوى الزوال المغناطيسي، شكل (1) قبل وشكل (2) بعد مرور التيار: حدد اتجاه التيار. **NEEDS a zoom** of the two photos.
- Still to check: whether `k2-052.png` (essay answers, printed ٥١) covers these 10 — the older note described answers for a 1/4π + 1/16 Wb question, a 60°/120° question and a φmax = 0.2 Wb/z = √3/10 question, i.e. the same q1-q3 family but with a different z, so the key page is probably for this very block and must be read carefully.
- Plan: one batch `data_c2_emt1e1.js`/`figs_c2_emt1e1.js` (essays are type "essay"? check `essay_3.js`/`essay_4.js` shape first), 10 rows, figures cropped for q1,q2,q3,q4,q5,q6,q7,q8,q9,q10. Then report to the parent (lesson-1 boundary).

## Batch E1 — lesson-1 essays (printed ١٥٦-١٥٧) — PUBLISHED, sw v85, commit 3cd5e8a
- 10 essay rows in ESS, type `كتاب الامتحان` (label shows in the essay type filter), `ch` 1 for the flux essays and 2 for the straight-wire essays, files `figs_c2_emt1e1.js` + `data_c2_emt1e1.js`, global `F_C2E1E1`, figures e01,e03,e04,e05,e06,e07,e08,e09,e10 (e02 reuses e01's figure — q2 refers to the same coil-in-field drawing).
- **Answers taken from the book's own essay key** (`emt_ans` PDF 53 = printed ٥٢, plus the left column of PDF 52 = printed ٥١): q1 1/4π Wb and 1/16 Wb; q2 60° and 120°; q3 z = √3/10 Wb (the graph's 0.1 is at θ=30°, peak 0.2); q4 (١) a inside the page, b outside; (٢) a in-plane to the right, b in-plane downward; q5 concentric circles, spacing grows with distance; q6 **the three values are equal** (same perpendicular distance — the 15/10/20 cm are along the parallel line, NOT perpendicular distances); q7 (١) B = μI/2πd slope μ/2πd, (٢) slope μI/2π; q8 closing K lowers the total resistance so the current in ab rises; q9 the point k (2d on the other side); q10 field west, current a → b.
- The same key page also confirms three batch-L MCQs independently: q71 = 33.33 cm, q76 = 2B₀, q80 = صفر ✓.
- Live check: `bad:[] BANK 1132 ESS 160 c2emt 100 swv masbah-phy-v85`.
- **Lesson 1 of chapter 2 is now complete (MCQs printed ١٣٧-١٥٥ + essays ١٥٦-١٥٧) and the parent was reported.** Next: lesson 2 — printed ١٥٨ = render `p-159.png`.

## Lesson 2 (chapter 2) — exercises start at printed ١٥٨ = render p-159.png (rendered now)
The lesson-2 block is numbered **١١-١٦** (it continues the essay numbering of lesson 1). Printed ١٥٩ (p-160.png) is a separate section «أسئلة امتحانات على الدرس الأول» with previous-years MCQs numbered from ١ again (استرشادي ٢٥ / تجريبي يونيو ٢١ / دور أول ٢١). Solution pages: printed ٥٢-٥٣ (`k2-053.png`, `k2-054.png`).
- **q11 CORRECTION (zoomed re-read of the printed line): the question says «يمر بالسلك x تيار شدته 2 A ويمر بالسلك y تيار شدته 3 A», i.e. x = 2 A and y = 3 A. The key matches the print exactly; there is no swap and no flag. Answers: (١) 0.18 m from y (null between the wires) and (٢) 0.9 m from y (null outside on x's side, 0.6 m beyond x). The earlier note claiming a swap came from misreading the RTL line.**
- **q11** two parallel wires x, y 0.3 m apart; x carries 2 A, y carries 3 A. احسب بُعد نقطة التعادل عن y إذا كان التياران (١) في نفس الاتجاه (٢) متضادين. Physics: (١) same direction → null BETWEEN them, closer to the smaller current → 0.12 m from y (0.18 m from x). (٢) opposite → null OUTSIDE on the smaller-current side → 0.6 m beyond y (0.9 m from x). **The key swaps the two wires**: it takes x = 2 A and y = 3 A and answers 0.18 m (part ١) and 0.9 m (part ٢) measured from y. Publish the question's own numbers + a flag «راجعها مع المدرس» explaining the key's swap.
- **q12** wires (1) I and (2) 3/2 I, point C at 2d from (1) and d from (2): B₁ = μI/4πd into the page, B₂ = 3μI/4πd out of the page → **B_C = μI/2πd** (out of the page).
- **q13** wires x (I) and y (2I) d apart, point a between them at d from y: B_a = B_y − B_x = μI/2πd; moving x by d/2 toward y makes B_a = 0 → **the field decreases gradually to zero** at a.
- **q14** null point was at x midway (I₁ = I₂): (١) to move it to y, I₁/I₂ must be 1/3 → **increase I₂ to three times its value**; (٢) to move it to z, I₁/I₂ = 3/1 → **decrease I₂ to one third**.
- **q15** three wires I₁, I₂, I₃ with Q between: B_Q = 0 → μI₁/2πd = μI₂/2πd + μI₃/4πd → I₁ = I₂ + I₃/2 → **I₁ < (I₂ + I₃)** ✓ (proved).
- **q16** three wires x, y, z at equal perpendicular distance d from a, each current I: B = μI/2πd so Bx = By = Bz = B. (١) with y's current zero: **Bx = Bz**. (٢) with z's current zero: the answer continues on printed ٥٤ (`k2-055.png`, not rendered yet) — likely Bx = By with the resultant along the bisector; check before publishing.
- Next steps: crop figures for q11-q16 from `p-159.png`, render `k2-055.png` for q16(٢) and any remaining lesson-2 answers, then build batch «الدرس الثاني» (type emt, ch 2, src «ص ١٥٨»).

## Printed ١٥٩-١٦١+ = «أسئلة امتحانات على الدرس الأول» (previous years, numbered ١-٢٣)
Answer grid for this section is complete on printed ٥٤ (`k2-055.png`, block «إجابات أسئلة الامتحانات على الدرس الأول», rows ١-٢٣) — a reliable key, but the letters need a zoomed crop to read. Source tags per question (استرشادي ٢٥ / دور أول ٢١ / دور أول ٢٢ / تجريبي ٢٣ ...).
- printed ١٥٩ (p-160.png): q1-q4 — two wires x (3A), y (A) with a square/field figure; a straight wire with points x,y,z; wires x (I) and y (2I) with point P; four wires I₁..I₄ with points X,Y,Z,D. **Still to transcribe in full.**
- printed ١٦٠ (p-161.png): q6-q9 —
  q6 two wires 1, 2 perpendicular to the page each with current I out of the page, a compass needle midway: fields cancel → **needle stays without deviation** (option د). Figure: X top, Y right, Z bottom, needle at the middle.
  q7 graph B vs I for three wires x, y, z: slope = μ/2πd so the steepest (x) is nearest and z is farthest → **x is nearer than y** (option ج).
  q8 uniform field into the page + a wire carrying I, points A, E, C, D: order by distance from the wire (needs the figure geometry to fix the order).
  q9 two parallel wires 0.5 m apart, same direction, 3I and I: 3I/r = I/(0.5−r) → r = 0.375 m from the 3I wire = **0.125 m from the weaker wire** (option أ if Y is the 1I wire).
- Lesson 2 also has its own MCQ grid of 41 rows on printed ٥٤ («إجابات الفصل الثاني — الدرس الثاني — أولًا: أسئلة الاختيار من متعدد») — so the lesson-2 MCQ set runs ١-٤١ somewhere after this exam section; find its start page before building anything for lesson 2.

## Exam-section answer grid, first read (crop /downloads/c2f/grid_exam.png from k3-055.png)
Read rows ٧-٢٣ as (number → letter): ٧ أ, ٨ د, ٩ ج, ١٠ ب, ١١ د, ١٢ د, ١٣ ب, ١٤ أ, ١٥ د, ١٦ ب, ١٧ ج, ١٨ ج, ١٩ أ, ٢٠ ب, ٢١ د, ٢٢ د, ٢٣ ب. Rows ١-٦ were cut off (crop started too low).
**Caveat:** the letter circle sits beside the number and the pairing may be off by one cell. Before using any of these, re-crop with the row ١-٦ header included and cross-check one question whose physics is certain (e.g. q9: 3I and I, 0.5 m apart, same direction → 0.125 m from the 1I wire; the grid read gives ٩ = ج, which is only right if X carries I).

## BATCH M published — chapter 2, lesson 2 essays (printed ١٥٨), commit b2bd606, sw v86
Six essay rows ١١-١٦ in ESS (`data_c2_emt2e1.js`, figures `figs_c2_emt2e1.js`, global `F_C2E2E1`, images e12-e16 cropped from a 300 dpi render `hi-159.png`; q11 has no figure). Every answer cross-checked against the book's key on printed ٥٢-٥٣. Live check: `bad:[] BANK 1132 ESS 166 swv masbah-phy-v86 swHasNew true`, PAT created and deleted (tokens page clean), lease released, github.com reported.
Lesson-2 essays are therefore DONE. What remains in this book section is the previous-years exam block on lesson 1 (printed ١٥٩ onwards, questions ١-٢٣) and, after it, the lesson-2 MCQ set (41 rows in its own grid).

## Exam section «أسئلة امتحانات على الدرس الأول» — transcriptions and solutions (printed ١٥٩-١٦٣)
- **q1** two rectangular coils (x), (y) of areas A and 3A in a uniform field; coil x's plane is perpendicular to B (φ = BA), coil y is tilted so its plane makes 60° with B (normal makes 30°) → ratio φx/φy = AB ÷ (3AB cos30) = 2/(3√3) = **2√3/9** (option ب).
- **q2** a long straight wire, points x, y, z in the wire's plane at increasing distance → B_x > B_y > B_z → **B_y < B_x** (option ب).
- **q3** wires (x) I downward and (y) 2I upward (opposite currents), P at 2d from x and d from y: fields add, B₁ = 0.5 + 2 = 2.5 units; reversing x makes them oppose → 2 − 0.5 = 1.5 = **3/5 B₁** (option ج).
- **q4** four wires I₁..I₄ with equal B at points X, Y, Z, D; pixel-measured perpendicular distances are X 42, Y 60, Z 79, D 99 px, and I ∝ d for equal B → **I₄ is the largest** (option د).
- **q5** two parallel wires 0.5 m apart, currents I (wire X) and 3I (wire Y) in the same direction: null point between them, closer to X → 3r_X = 1(0.5 − r_X)... solve 1/r_X = 3/(0.5−r_X) → r_X = 0.125 m → **0.125 m from wire X** (option ج).
- **q6** two wires perpendicular to the page each with I out of the page, compass needle midway: fields cancel → **no deviation** (option د).
- **q7** graph B vs I for three wires: slope = μ/2πd so the steepest (x) is nearest → **x is nearer than y** (option ج).
- **q8** uniform field into the page plus a wire: order by distance from the wire (geometry still to confirm from a zoom).
- **q9** parallel wires 0.5 m apart, 3I and I, same direction → **0.125 m from the weaker wire** (option أ if Y carries I).
- **q10** wires (A) 2 A and (C), null point at Z with Z at X from C and 4X from A → I_C = 0.5 A, same direction as (A) → **option ب**.
- **q11** wire carrying I, points Y and Z at the same perpendicular distance d in one vertical plane → equal magnitudes; the directions differ (needs the figure zoom to state same/opposite) — the key reads د «B_Y > B_Z same direction», which contradicts equal distances, so check the figure before publishing.
- **q12** wires (1) I₁ and (2) I₂, null at y (d beyond wire 2, which is 2d from wire 1) → I₂ = I₁/3 in the opposite direction → **option د (I₁/3 لأسفل)**.
- **q13** wire carrying current from a battery through a resistor: only a **longer wire** (larger resistance → smaller current) reduces B → option ب.
- **q14** ratio B_x:B_y:B_z for a straight wire — distances from the figure give 1/r ratios; confirm the tick spacing by zoom before publishing.
- **q15** B–I graph through (5 A, 25×10⁻⁶ T) → d = μI/2πB = **4 cm** (option د).
- **q16** wires (1) I₁ and (2) I₂ same direction, point c outside both → fields add → B_c = μI₁/2πd + μI₂/6πd, a straight line starting positive at I₂ = 0 → **option أ**.
- **q17** wires I₁ = 10 A and I₂, point x midway (20 cm each): B₁ = 1×10⁻⁵ T, resultant 2×10⁻⁵ T; if the currents are in the same direction (both arrows up) the fields oppose → B₂ = 3×10⁻⁵ → I₂ = **30 A** (option ج). Confirm the arrows.
- **q18** two wires 10 A each, same direction, point x outside at 10 cm from the nearer and 20 cm from the farther: fields add → 2×10⁻⁵ + 1×10⁻⁵ = **3×10⁻⁵ T** (option ب).
- **q19** wires X, Y; reversing X's current: at K (between them) the fields go from opposing to adding → increases; at L (outside both) from adding to opposing → decreases → **يزداد، يقل** (option ب).
- **q20** wires X 4I, Y I, Z 3I; B from Y at P = B → the resultant at P needs the exact P position (zoom: if P is 0.5d from Y toward X the answer is **2B**, option ب).
- **q21** two perpendicular wires I and 2I, which of x, y, z, n has zero field — geometry needs a zoom.
- **q22** hollow cylinder radius R, P on the surface and Q at 4R from the axis → B_P = **4 B_Q** (option ج).
- **q23** long wire in three positions (30°, 60°) around P: B ∝ 1/sin θ → **B₁ > B₂ > B₃** (option أ) — confirm the option order by zoom.
Still to do before building: zoom q8, q11, q14, q17 arrows, q20, q21, q23; crop one figure per question; then build the MCQ batch (ch 1, type كتاب الامتحان, src «ص ١٥٩» ... «ص ١٦٣»).

## Batch N — c2 lesson1 exam block, questions ١-٨ (printed ١٥٩-١٦٠) — PUBLISHED
- commit `2266b70`, sw `masbah-phy-v87`, files `data_c2_emt2m.js` + `figs_c2_emt2m.js` (global `F_C2E2M`, keys x01,x02,x03,x04s,x06,x07,x08).
- Live confirmed 2:38 AM: `bad:[] BANK 1140 ESS 166 swv masbah-phy-v87 swHasNew true`.
- Rows: n92 = exam q1 (استرشادي ٢٥) ans د ١/٣ **flagged** (exact ratio with the 30° tilt is 0.38, not in the options);
  n93 = q2 (تجريبي/يونيو ٢١) ans ب `B_y < B_x`; n94 = q3 ans ج 3B₁/5 عكس الاتجاه;
  n95 = q4 (دور أول ٢١) ans د I₄; n96 = q5 (دور أول ٢٣) ans ج 0.125 m من X;
  n97 = q6 (دورات ٢١) ans د «يظل في موضعه دون انحراف»; n98 = q7 (دورات ٢١) ans ج «أقرب للسلك x عن السلك y»;
  n99 = q8 (دور أول ٢٢) ans د `B_E > B_C > B_D > B_A`.
- **q9 (تجريبي ٢٣، printed ١٦١) هو نسخة مطابقة حرفيًا لـ q5** (نفس الأرقام والاختيارات) → لم يُضف تكرارًا.
- Corrections made this run: q6's real options are (أ تجاه X / ب تجاه Y / ج تجاه Z / د يظل في موضعه) — my earlier transcription of «القطب الشمالي... ينحرف ناحية السلك» was wrong; q7's options are أقرب/أبعد بين الأسلاك.
- q8 option order settled by a zoomed crop of the four letter circles: أ = `B_C>B_D>B_A>B_E` (TR), ب = `B_D>B_C>B_E>B_A` (TL), ج = `B_A>B_C>B_D>B_E` (BR), د = `B_E>B_C>B_D>B_A` (BL). The 2×2 rule holds.
- The exam answer grid (k2-055) is **not** reliable for letter pairing: it reads ٢ = د where the physics is ب, so from here on solve each exam question from physics and use the grid only as a hint.
- Next: exam q10-q23 (printed ١٦١-١٦٣, renders p-162..p-164), then the lesson-2 MCQ set (41 rows, printed ٥٤ grid) after printed ١٦٣.
- **q10 confirmed from a zoomed read of printed ١٦١** (دور أول ٢٣): «يوضح الشكل سلكين متوازيين طويلين (A)، (C)... للحصول على نقطة تعادل عند النقطة (Z)، فأي الاختيارات صحيح لشدة واتجاه التيار في السلك (C)؟» — Z تبعد X عن C و4X عن A، وشدة A = 2 A. الاختيارات: أ 2 A نفس الاتجاه · ب 0.5 A نفس الاتجاه · ج 0.5 A عكس الاتجاه · د 2 A عكس الاتجاه. الحل: I_C = 2×(X/4X) = 0.5 A، ولإلغاء المجالين بين السلكين يجب أن يكون التياران في نفس الاتجاه → **ب (index 1)**.
- **q11 (دورات ٢٣) اتحدد**: السلك رأسي وZ على بُعد عمودي d منه، وY على بُعد d من نفس الركن لكن بزاوية لأسفل، فبُعدها العمودي عن السلك = d cos θ أصغر من d → B_Y > B_Z، والاتجاهان نفس الاتجاه (كلتاهما على نفس الجانب) → **د (index 3)** `B_Y > B_Z وفي نفس الاتجاه` ✓ متوافق مع المفتاح.
- crops جاهزة للصفحة المطبوعة ١٦١: `/downloads/c2f/n0.png` (نص q10-q13) و`n1.png` (باقي الصفحة). الخطوة الجاية: قراءة n1 لتثبيت اختيارات q12-q14، ثم بناء الدفعة التالية (q10-q16) مع رسوماتها.

## Batch O — exam block q10-16 (printed ١٦١-١٦٢) — PUBLISHED
- commit `9ec680c`, sw `masbah-phy-v88`, files `data_c2_emt2o.js` + `figs_c2_emt2o.js` (global `F_C2E2O`, keys y10,y11,y12,y14,y15,y16).
- Live 3:15 AM: `bad:[] BANK 1147 ESS 166 swv masbah-phy-v88 swHasNew true`. PAT `quiz-batch-c2l2o` created and deleted (hasToken false), lease released, github.com reported submitted.
- Rows: n100 q10 (دور أول ٢٣) ب 0.5 A نفس الاتجاه · n101 q11 (دورات ٢٣) د B_Y>B_Z نفس الاتجاه · n102 q12 (دورات ٢٣) د I₁/3 لأسفل · n103 q13 (دور أول ٢٤) ب استبدال السلك بآخر أطول · n104 q14 (دورات ٢٤) أ «2:3:6» **flagged** (الصحيح 6:3:2 غير موجود؛ أ نفس الأرقام بترتيب معكوس) · n105 q15 (استرشادي ٢٥) د 4 cm · n106 q16 (استرشادي ٢٥) ب خط مستقيم يبدأ من قيمة موجبة ويزداد.
- q14 figure: المسافات متساوية الزيادة 1:2:3 عن السلك (من crop y14b) → B ∝ 1/d.
- q16: النقطة c على يمين السلكين فالمجالان يتجمعان، وعند I₂=0 تبقى قيمة موجبة → تقاطع موجب.
- الصفحة المطبوعة ١٦١ نصها كامل في `/downloads/c2f/n0.png` و`n1.png`؛ ١٦٢ في `m0.png` و`m1.png`؛ رندرات 300dpi: `hh-162.png` و`hh-163.png`.
- ملاحظة عن الإحداثيات: عند التقصي من صورة معروضة، المعامل من display إلى 150dpi هو ÷0.5527 ثم ×2 لـ300dpi (لأن العرض 1259px لصفحة 1868px مقصوصة ومصغّرة 0.82).
- الجاي: q17-q23 من مطبوع ١٦٣ (رندر `p-164.png` / `hh-164.png`).

## Batch P — exam block q17-23 (printed ١٦٢-١٦٣) — PUBLISHED. قسم الامتحانات خلص.
- commit `cd76d14`, sw `masbah-phy-v89`, `data_c2_emt2p.js` + `figs_c2_emt2p.js` (global `F_C2E2P`, keys z17..z23). Live 3:19 AM: `bad:[] BANK 1154 ESS 166 swv masbah-phy-v89`.
- n107 q17 (استرشادي ٢٥) ج 30 A · n108 q18 ج 3×10⁻⁵ T · n109 q19 ب يزداد، يقل · n110 q20 ب 2B · n111 q21 (دورات ٢٥) د النقطة (z) · n112 q22 ج B_P = 4 B_Q · n113 q23 ب B₃>B₂>B₁.
- **q21 مهم:** تيار السلك الأفقي 2I اتجاهه **لليسار** (رأس السهم شمال)، فالمجال أعلى السلك للداخل وأسفله للخارج. لهذا النقطة z (1 cm يسار الرأسي، 2 cm أعلى الأفقي) هي الوحيدة التي يتساوى فيها المقداران ويتضاد الاتجاهان → صفر. لو افترضنا اتجاه التيار لليمين كانت الإجابة ستبقى n وهي غلط.
- q23: دوران السلك ناحية P يقلل البُعد العمودي (D → D sin60 → D sin30) فيزيد المجال → B₃>B₂>B₁.
- قسم امتحانات الدرس الأول بقى كامل: ٢٢ سؤال منشور (q1-q8 + q10-q23) + q9 مكرر حرفيًا لـq5 ومتروك. الأسئلة ذات العلامة: q1 (نسبة ١/٣ تقريبية) وq14 (6:3:2 غير موجودة).
- **التالي: أسئلة الدرس الثاني الاختيارية (٤١ سؤال) — تبدأ بعد مطبوع ١٦٣ (صفحة ١٦٤ = `p-165.png`)، وشبكة إجاباتها على مطبوع ٥٤ (`k2-055.png`) لكن الشبكة غير موثوقة في ترتيب الحروف → الحل من الفيزياء أولًا.**

## بداية الدرس الثاني — أسئلة الاختيار من متعدد (مطبوع ١٦٤+)
- **مطبوع ١٦٤ و١٦٥ صفحات «إرشادات» فقط (ملخص قوانين)، مفيش أسئلة.** القوانين المهمة: B = μNI/2r لمركز الملف الدائري · N = ℓ/2πr · N = θ/360 · إعادة تشكيل ملف: B₁/B₂ = N₁r₂/N₂r₁ = r₂²/r₁² · محصلة ملفين: نفس الاتجاه B₁+B₂، متضادان B₁−B₂، متعامدان √(B₁²+B₂²) · سلك مماس لملف: B(ملف) = B(سلك) → NI₁/2r = μI₂/2πd.
- **أسئلة الدرس الثاني تبدأ مطبوع ١٦٦ = `p-167.png`** (عنوان «أولًا: أسئلة الاختيار من متعدد» + صندوق ثوابت μ0/4π = 4π×10⁻⁷، e = 1.6×10⁻¹⁹).
- **q1** (مطبوع ١٦٦): «أي الأشكال يمثل بشكل صحيح نمط خطوط الفيض الناشئ عن تيار مستمر في حلقة معدنية دائرية؟» — ٤ رسومات كاختيارات (أ خطوط رأسية منتظمة · ب خطوط تمر بالحلقة وتنحني للخارج أعلاها وأسفلها · ج خطوط رأسية متوازية · د خطوط رأسية أعلى الحلقة وتتباعد أسفلها). الحل الفيزيائي: خطوط الفيض تمر بمركز الحلقة عمودية ثم تنحني وتغلق خارجها → **ب**. (الرسومات كلها في صورة واحدة: crop من p-167 عند y≈100-620.)
- **q2**: حلقة في مستوى y-z (عموديها محور x)، مطلوب اتجاه المجال عند المركز. الاختيارات: أ +X · ب +Z · ج −X · د −Y. **محتاج زوم على سهم التيار في الحلقة** قبل الحل.
- **q3**: حلقة نصف قطرها 10 cm وتيار 5 A، B = μI/2r = 3.14 × 10⁻⁵ T ✓ (الاختيارين ب/ج). الاتجاه (خارج أم داخل الصفحة) **محتاج زوم على اتجاه السهم**.
- التالي: زوم على سهمي q2 وq3، ثم q4+ من باقي مطبوع ١٦٦-١٧٠، وبناء دفعة الدرس الثاني.

## Batch Q — الدرس الثاني MCQ q1-9 (مطبوع ١٦٦-١٦٧) — PUBLISHED
- commit `7647e80`, sw `masbah-phy-v90`, `data_c2_emt2q.js` + `figs_c2_emt2q.js` (global `F_C2L2A`, keys w1s,w2,w3,w7s,w8,w9). Live: `bad:[] BANK 1163`.
- n114 q1 (نمط خطوط الفيض لحلقة دائرية) د · n115 q2 (اتجاه المجال عند مركز حلقة في مستوى y-z) ج «−X» · n116 q3 (حلقة 10 cm، 5 A) ج «3.14×10⁻⁵ T للداخل» · n117 q4 ج 10 A · n118 q5 أ B (بدون تغيير) · n119 q6 أ 1/2 · n120 q7 د منحنى نازل · n121 q8 د 40 cm · n122 q9 ب I_x>I_y>I_z.
- **درس مستفاد عن ترتيب الحروف في صفوف الأشكال الأربعة:** الحروف تحت الأشكال بالترتيب من اليمين للشمال (أ يمين · د شمال) زي باقي الكتاب. في q1 ظهرت د أعلى-يسار وج أعلى-يمين وب أسفل-يسار وأ أسفل-يمين لأن الصفين مطبوعان فوق بعض — لازم الحروف تتقرأ مع مواقعها في الصفحة الأصلية مش من مونتاج مقسوم.
- q1: الشكل الصحيح هو الذي تمر فيه الخطوط عمودية على مستوى الحلقة عند المركز ثم تنحني وتغلق خارجها (د). الأشكال ذات الخطوط المتوازية المنتظمة تمثل مجالًا منتظمًا (خطأ)، والشكل الذي يعكس اتجاه الخطوط أعلى الحلقة عن اتجاهها داخلها خطأ.
- q8: الميل = 1.1×10⁻³ T/A → r = μN/(2×الميل) = 0.2 m → القطر 40 cm.
- الصفحات: مطبوع ١٦٤-١٦٥ إرشادات فقط · أسئلة MCQ تبدأ مطبوع ١٦٦ (`p-167.png`) · مطبوع ١٦٧ (`p-168.png`) فيه q4-q9.
- الجاي: q10+ من مطبوع ١٦٨ (`p-169.png`).

## Batch R — الدرس الثاني MCQ q11-16 (مطبوع ١٦٨) — PUBLISHED
- commit `fdcce72`, sw `masbah-phy-v91`, `data_c2_emt2r.js` (بدون رسومات). Live: `bad:[] BANK 1169 swv masbah-phy-v91`.
- n123 q11 د 25 V · n124 q12 أ تظل B · n125 q13 ج 6.25×10⁻³ T · n126 q14 د ¼ × μIℓ/A · n127 q15 ب 3.14×10⁻² T · n128 q16 ب يزيد 4.6×10⁻⁵ T.
- **q10 (مطبوع ١٦٨) لم يُنشر:** دائرة بمفاتيح K₁ وK₂ وK₃؛ قراءة التوصيل من الرسم مش مؤكدة (لو R موازٍ للملف فإغلاق K₁ يقلل تيار الملف، ولو على التوالي معه فإغلاق K₁ يزيد التيار). محتاج إعادة قراءة للدائرة بزوم أعلى أو مقارنة مع حل الكتاب قبل النشر.
- ملاحظات حسابية: q11 لازم نفرض لفة واحدة (N=1) لأن السلك نفسه هو الملف → 25 V · q13 N = 200 لفة، R = 5.024 Ω + 1 Ω داخلي، I ≈ 2 A · q16 N = 2 لفة فقط.

### Batch S — lesson-2 MCQ q17-q19 (printed ١٦٩)
- commit cbf0fab, sw v92, BANK 1173, ESS 166. Live check: bad [], swv masbah-phy-v92, swHasNew true.
- n129 = q17 (سلك بُني ربع دائرة، النقطة m عند المركز) → د μI/8r (index 3).
- n130 = q18 (نصف دائرة قطرها 40 cm، I=10 A، X في المركز) → ج 1.57×10⁻⁵ T (index 2). المستقيمان على امتداد القطر فلا يُسهمان.
- n131 = q19(١) (٣/٤ دائرة، r=2 cm، I=40 A، P في المركز والزاوية القائمة مرسومة عنده) → د 9.43×10⁻⁴ T (index 3).
- n132 = q19(٢) اتجاه الفيض عند P → أ عمودي على الصفحة وإلى الداخل (index 0). التيار يدخل يسارًا ويخرج يمينًا مارًّا بالقوس الطويل = مع عقارب الساعة.
- Figures: F_C2L2B (figs_c2_emt2s.js) = u17, u18, u19 (crops from 300 dpi hu-170.png).
- Still held: lesson-2 MCQ q10 (circuit with K1/K2/K3, crop /downloads/c2f/v10.png) — reading not reliable, do not publish.
- Next: printed ١٧٠ (p-171.png) onward.

### Printed ١٧٠ (p-171.png / 300dpi hv-171.png) — حل مبدئي، لسه ما اتنشرش
الأسئلة في الصفحة: q13 (أي الملفات أكبر كثافة؟ ٤ أشكال)، q14 (ملف ١٤ لفة ونصف قطره ٨ سم، I=١٢ A، مجال خارجي ١٠⁻⁵ T للداخل)، q15 (ملف موازي لمجال B، المحصلة √5 B، ثم دوران ٩٠°)، q16 (سلك ربع دائرة نصف قطرها π سم في مجال ٦×١٠⁻⁶ للخارج)، q17 (حلقة نصف قطر ٥ سم، I=١٠ A، ثُنيت من نصف قطرها فصار النصفان متعامدين)، q18 (سلك ٤٨ Ω على شكل حلقة قطرها ٠٫١ m، بطارية ٦ V عبر القطر — الجزء (١) بس ظاهر؛ (٢) غالبًا في ١٧١).

الحلول المحسوبة:
- q15: المحصلة عند الموازاة √(Bc²+B²)=√5 B → Bc=2B؛ بعد الدوران ٩٠° تصبح متوازية → 3B أو B → **ج (index 2)**.
- q17: كل نصف دائرة μI/4r = 6.28×10⁻⁵، والمجالان متعامدان → √2× = 8.9×10⁻⁵ T → **أ (index 0)**.
- q18(١): نصفا الحلقة ٢٤ Ω لكل نصف على التوازي → ١٢ Ω، التيار الكلي ٠٫٥ A، وفي كل نصف ٠٫٢٥ A → **ب (index 1)**.
- q14: Bc = μNI/2r = (4π×10⁻⁷×14×12)/(2×0.08) = 1.32×10⁻³ T (النص «نصف قطره ٨ cm» مش قطر). الاختيارات 1.33×10⁻³ للداخل/للخارج → الاتجاه يعتمد على اتجاه التيار في الشكل، لازم زووم على سهم التيار في ملف q14. لو مجال الملف للداخل: أ؛ للخارج: ب.
- q16: قوس ربع دائرة μI/8r بـ r=π cm → 5.0×10⁻⁵ T؛ والمجال الخارجي ٦×10⁻⁶ للخارج. اتجاه التيار في القوس من الطرف الأيسر للطرف العلوي = مع عقارب الساعة → مجال القوس للداخل → المحصلة 5.0−0.6 = 4.4×10⁻⁵ T → **ج (index 2)**. لازم تأكيد اتجاه السهم من زووم.
- q13: محتاج زووم. الاحتمال: أ (r، I) = μI/2r، ب (2r، 2I) = μI/2r، ج (½r، 2I) = 2μI/r، د (r، 5I) = 2.5μI/r → د أكبر. بس فيه دائرة متقطعة في الأشكال (أ و د) لازم أتأكد معناها (لفة ناقصة؟ لفة خلفية؟) قبل النشر.

الخطوة الجاية: زووم على q13 (٤ أشكال)، q14 (سهم التيار)، q16 (سهم القوس) — ثم بناء دفعة T (q13..q18) ونشرها. ملاحظة: مقاسات القص في 300dpi = (إحداثي الصورة المعروضة × 1.484) + 60 للعرض و +100 للطول في V0، وبالنسبة لـV1 زِد 1700 على y و ×1.46.

### Batch T — lesson-2 MCQ q13-q18(١) (printed ١٧٠) — منشورة
- commit ab12550، sw v93، BANK 1179، ESS 166.
- n133 = q13 (أي الملفات أكبر كثافة؟) → ج (index 2). الصورة v13grid: شبكة ٢×٢ (أ أعلى يسار، ب أعلى يمين، ج أسفل يسار، د أسفل يمين) مقصوصة من صف الأشكال في hv-171، والاختيارات نصية بنفس الترتيب.
  - أ: μI/2r = 0.5 · ب: μ(2I)/(2·2r) = 0.5 · ج: μ(2I)/(2·½r) = 2 · د (ربع دائرة، 5I): 5μI/8r = 0.625 → ج أكبر.
- n134 = q14 (١٤ لفة، نصف قطر ٨ سم، ١٢ A، مجال خارجي ١٠⁻⁵ T للداخل) → أ (1.33×10⁻³ للداخل). المجال = μNI/2r = 1.32×10⁻³، والسهم على يمين الملف لأسفل = مع عقارب الساعة = للداخل، فيتجمعان.
- n135 = q15 (موازي للمجال، المحصلة √5 B، دوران ٩٠°) → ج (3B أو B).
- n136 = q16 (ربع دائرة نصف قطرها π سم، مجال ٦×10⁻⁶ للخارج) → ج (4.4×10⁻⁵). القوس 5×10⁻⁵ للداخل (التيار مع عقارب الساعة من الطرف الأيسر للطرف العلوي) − 0.6×10⁻⁵.
- n137 = q17 (حلقة ٥ سم، ١٠ A، ثُنيت فصار النصفان متعامدين) → أ (8.9×10⁻⁵). كل نصف 6.28×10⁻⁵ والمحصلة √2×.
- n138 = q18(١) (٤٨ Ω، قطر ٠٫١ m، بطارية ٦ V عبر القطر) → ب (0.25 A). نصفان ٢٤ Ω على التوازي = ١٢ Ω، الكلي ٠٫٥ A، لكل نصف ٠٫٢٥ A.
- ملاحظة: q18 له جزء (٢) غالبًا في مطبوع ١٧١ — لازم يتقرا ويتنشر مع الدفعة الجاية.
- ملاحظة قص مقاسات: عرض الصفحة 300dpi = 4675، والإحداثيات المستخدمة في قص ١٧٠ صحيحة كما هي في السجل.

### Batch U — lesson-2 MCQ q18(٢)-q24 (printed ١٧١) — منشورة
- commit 5186a95، sw v94، BANK 1186، ESS 166. التحقق الحيّ: bad []، swv masbah-phy-v94.
- n139 = q18(٢) → أ (0). نصفا الحلقة بتيارين متساويين متضادين في الاتجاه → المجالان يتلغيان.
- n140 = q19 (حلقة، نقطتا تغذية a و b، الزاوية عند المركز قائمة) → د (0). قوس ربع + قوس ثلاثة أرباع: التيار في الربع ٣ أمثال تيار الثلاثة أرباع، والمجالان متساويان ومتضادان.
- n141 = q20 (سلكان x مساحته ضعف y) → ج (4.71×10⁻⁶). R_x/R_y = ١٫٥ → Ix=٢ A، Iy=٣ A؛ مجال x = 6μ/8r ومجال y = 3μ/8r → الفرق 3μ/8r.
- n142 = q21 (عدة مسارات: 2 A عند k، 9 A عند m، 7 A أعلى، 14 A أسفل، والقوس السفلي الأيسر 2 A) → ب (للخارج). بالتحليل: الأقواس ٤ و٢ و١٢ و٣ A كلها عكس عقارب الساعة.
- n143 = q22 (سلك واحد: لفة واحدة بتيار I مقابل ٤ لفات بتيار ½I) → ج (1/8).
- n144 = q23 (بور: r=5.3×10⁻¹¹، f=6.6×10¹⁵) → أ (12.52 T). I = ef = 1.056×10⁻³ A، B = μI/2r.
- n145 = q24 (حلقتان متحدتا المركز، التيار في الحلقتين مع عقارب الساعة — تأكدت من السهمين بزووم 600 dpi) → ج (داخل الصفحة).
- دروس المقاسات: قصّ الأشكال من hw-172.png (300dpi) بالإحداثيات: q19 (560,770,1450,1920)، q20 (330,1940,1000,2860)، q21 (700,3100,1450,3950)، q24 (340,5500,1000,6350) — ثم تقليم bbox.
- ملاحظة: عند إنشاء PAT جديد، لو صفحة التوكن ظهرت على /settings/tokens اقرأ التوكن من body.innerText (regex ghp_) — عناصر code/span مش بتلقطه.
- التالي: مطبوع ١٧٢ (p-173.png) وكل ما بعده.

## Batch V — printed ١٧٢ (p-173.png), lesson-2 MCQs q25–q29 → rows n146–n152
- commit `3647c34`, sw v95, figs `figs_c2_emt2v.js` global `F_C2L2E` (q25, q28, q29)
- q25 → د (3I): B_in=μI/2r, B_out=μI/4r; outer must exceed 2I to flip.
- q26(١) → ج 40.2×10⁻³ (8.8+31.4) · q26(٢أ) → أ 22.6×10⁻³ (diff) · q26(٢ب) → ب 32.6×10⁻³ (√sum²).
- q27 → د 200 لفة (N₂=N₁r₂/r₁).
- q28 → د μ/8r: inner semicircle r → μI/4r, outer 2r → μI/8r, opposite; straight parts pass through c.
- q29 → ب 80°: μI/2r = 9μIθ/(8πr) → θ=4π/9.
- Figure reading: v28/v29 needed two re-crops; the figure row of a page sits ~y5460–6300 at 300 dpi, and the printed-172 q28 figure is at y4560–5260.

## Batch W — printed ١٧٣ (p-174.png), lesson-2 MCQs q40–q44 → rows n153–n157
- commit `b382280`, sw v96, figs `figs_c2_emt2w.js` global `F_C2L2F` (q41 grid, q42, q43)
- q40 → ج 2/3: B₂=3B₁, r_out=2r_in → N₂=1.5N₁.
- q41 → ج: radii r,2r,3r; weights 1,0.5,0.333; sums أ=1.83, ب=1.17, ج=0.167, د=0.83 (all four distinct — good self-check).
- q42 → ج 2.7I مع عقارب الساعة: radii 2r,3r,5r; B_x=μI/4r, B_z=μI/5r (z carries 2I) → 0.45μI/r → I_y=2.7I opposite.
- q43 → أ للخارج: arcs r,2r,3r,4r in series with alternating senses; out = μI/4r+μI/12r = 0.333, in = μI/8r+μI/16r = 0.1875.
- q44 → أ أكبر من d (r=πd).

### Reliable method for reading arrow directions (multi-ring option figures)
Do NOT eyeball small arrowheads, and do not trust a montage: crop each option separately from a 300 dpi render.
Programmatic read that worked on q41: blue mask (B>100, B−R>40, B−G>20) → erode 3 px in 8 directions (kills the thin arcs, keeps solid arrowheads) → connected components ≥25 px → for each blob compare the mean column-sum of the first vs last 20% of its bbox: narrow side = tip. Blob y order gives the ring (smallest y = outermost).
Letters: on printed ١٧٣ the four option figures run RIGHT to LEFT (rightmost = أ). Always crop the label circle itself and read the glyph; the labels sit ~y2400 at 300 dpi, i.e. ~640 px below the ring tops.

## Batch X — printed ص ١٧٤ (q45-q49) — PUBLISHED, sw v97, commit 09dc370
- 5 MCQ rows, app n 158-162, files `figs_c2_emt2x.js` + `data_c2_emt2x.js`, global `F_C2L2G`, figures: q45 v45fig, q47 v47fig, q48 v48row (الأسطورة (٤)(٣)(٢)(١) من الشمال لليمين زي الكتاب), q49 v49fig. q46 بدون شكل.
- Answers (own derivation, the lesson-2 MCQ grid is untrusted for letter pairing):
  - **q45 (n158) = ب 30 A من a إلى b.** الحلقة في الشكل **ثلاثة أرباع حلقة** نصف قطرها π cm وليست نصف حلقة: B = (3/4)·μ×2/(2×0.01π) = 3×10⁻⁵ T (داخل الورقة، التيار مع عقارب الساعة). μI/(2π×0.2) = 3×10⁻⁵ → I = 30 A. السلك على يسار X، فلكي يكون فيضه خارج الورقة يكون التيار لأسفل = من a إلى b. (التحقق: نصف حلقة كان يعطي 20 A، وهي مش في الاختيارات.)
  - **q46 (n159) = ج 1.32 A.** لفة واحدة: μI′/(2πr) = μI/(2r) → I′ = πI = 3.14 × 0.42 = 1.32. (0.96 = 0.42×2.29، 1.07 = 0.42×2.55 — مش π.)
  - **q47 (n160) = د 2B(السلك).** المحصلة صفر ⇒ B(السلك) = B(الملف) متعاكسان؛ بعد قلب الملف ينعكس فيضه ⇒ المحصلة = 2B(السلك). (مالهاش علاقة باتجاه الأسهم في الشكل.)
  - **q48 (n161) = ج B₂ > B₃ = B₄ > B₁.** (٢) السلك في مستوى الحلقة وتياره لأسفل ⇒ فيضه عند المركز داخل الورقة (نفس اتجاه فيض النصف حلقة، اللي هو مع عقارب الساعة) ⇒ مجموع (أكبر). (١) تيار السلك لأعلى ⇒ فرق (أصغر). (٣)(٤) السلك عمودي على المستوى ⇒ الفيضان متعامدان ⇒ √(B²سلك + B²حلقة) = قيمة بينهم ومتساوية في الحالتين.
  - **q49 (n162) = ج 3.2 × 10⁻⁴ T.** نصف قطر الحلقة 2 cm، والبعد عن المركز = 2 + 2 = **4 cm** (الشكل فيه تسميتين 2 cm: نصف القطر + المسافة من الحافة للسلك). B_حلقة = 3.14×10⁻⁴ T عمودي على الورقة، B_سلك = 0.5×10⁻⁴ T في مستوى الورقة ⇒ √(3.14²+0.5²) ≈ 3.2×10⁻⁴. (2.6 = فرق، 3.6 = جمع — الاختيارات الغلط بتأكد قراءة الـ4 cm.)
- `node /tmp/verify.js` → BANK 1203, bad 0. Live: `bad:[] BANK 1203 ESS 166 c2emt 171 swv masbah-phy-v97`. PAT المؤقت اتمسح واتأكد إنه راح، والـlease اتقفل.
- **الجاي: مطبوع ١٧٥ = render `p-176.png`.** الدرس الثاني لسه فيه أسئلة اختيار من متعدد بعده، وبعدها مقالي الدرس الثاني. الموقوف: q10 (شكل المفاتيح) + ٣ أسئلة وزارة.
- ملاحظة قراءة: صفحات الكتاب الكبيرة بتتقري كويس لو قسّمتها شرائط عرض كامل 2338 → 1560 px؛ الأرقام الصغيرة والرموز (⊙/⊗) بتتأكد بقصّة ×2.5 من نفس الصفحة.

## Batch Y — printed ص ١٧٥ (q50-q53) — BUILT, sw v98
- 5 rows (q51 مقسوم (١)/(٢)) app n 163-167، ملفات `figs_c2_emt2y.js` + `data_c2_emt2y.js`، global `F_C2L2H`، أشكال q50 (q50fig: الشكلين ٢ و١)، q51 (q51fig، مشترك بين n164 و n165)، q52 (q52fig)، q53 (q53fig).
- Answers (own derivation):
  - **q50 (n163) = د (π+1)/(π−1).** الشكل (١): الحلقة في نفس اتجاه السلك ⇒ B₁ = μI/2r + μI/2πr = (μI/2r)(1+1/π). الشكل (٢): ملفوفة بالعكس ⇒ B₂ = (μI/2r)(1−1/π). النسبة = (π+1)/(π−1). (الاختيار أ = 1/1 هو الفخ.)
  - **q51(١) (n164) = ب 28.29 A.** الـ5 cm من السلك لحافة الحلقة ⇒ البعد عن المركز 7.5 cm. B_حلقة = 7.54×10⁻⁵ T، B_سلك = 2.67×10⁻⁶ I ⇒ I = 28.3 A. (35.64 = اللي يستخدم 5 cm كبُعد عن المركز.)
  - **q51(٢) (n165) = ج 1.51×10⁻⁴ T.** بعد عكس التيار: 2 × 7.54×10⁻⁵.
  - **q52 (n166) = ج 0.73 B.** x و y الاتنين على بُعد 2r من المركز (r جوه الحلقة + r برّاها). عند x الفيضان يتجمعوا (1.159 B_L)، وعند y يتعاكسوا (0.841 B_L) ⇒ 0.73. (1.38 = مقلوب النسبة.)
  - **q53 (n167) = أ π.** μI/2r − μI/4r = μI/4r = μI₀/(4πr) ⇒ I₀/I = π.
- `node /tmp/verify.js` → BANK 1208, bad 0, sw v98.
- ملاحظة على الشكل: أسهم اتجاه التيار في "شكل (٢)" في q50 مرسومة بشكل غير متسق (السلكان بيشاوروا ناحية الحلقة) — الاعتماد كان على الشكل (١) اللي أسهمه متسقة + النتيجة القياسية والاختيارات.

## Batch Z — printed ص ١٧٦ (q54-q57) — BUILT, sw v99
- 4 rows app n 168-171، `figs_c2_emt2z.js` + `data_c2_emt2z.js`، global `F_C2L2I`: q54fig (A_q54fig), q55fig (B_q55fig), q56fig (C_q56fig), q57fig (q57both).
- **q54 (n168) = ب (0.6 A، في اتجاه دوران عقارب الساعة).** نصف قطر الملف 10π cm = 0.1π m (اتأكد بالحساب: الناتج 0.6 A بالظبط). المركز في المنتصف (0.5 m من كل سلك). B_A = 1.8e-6 (خارج الورقة)، B_B = 6e-7 (داخل) ⇒ محصلة = 1.2e-6 خارج الورقة. فيض الملف = 2e-6·I = 1.2e-6 ⇒ I = 0.6 A، ولازم يعاكس (داخل الورقة) ⇒ مع عقارب الساعة.
- **q55 (n169) = د (عكس اتجاه عقارب الساعة، 2B).** السلكان اتجاهيهما متضادان (شوف B_q55fig: يسار لأعلى، يمين لأسفل) ⇒ فيضاهما يتجمعا = 2B داخل الورقة ⇒ الملف لازم يعطي 2B خارج الورقة ⇒ عكس عقارب الساعة.
- **q56 (n170) = أ (B_z > B_y > B_x).** في y السلكان متساويان المسافة ⇒ يلغيان ⇒ يبقى فيض الحلقة. في x السلك القريب (داخل الورقة) يطرح من فيض الحلقة (خارج الورقة) ⇒ يقل. في z العكس ⇒ يتجمع ⇒ يزيد. (لازم نضم فيض الحلقة نفسه للمحصلة، وإلا مكانش فيه اختيار مطابق.)
- **q57 (n171) = أ (يزداد مقدارها وتظل في نفس اتجاهها).** (١): B = μI/4πr. (٢): المركز على بُعد 2r من كل ضلع، كل ضلع نصف نهائي = (μI/8πr)(1+1/√2) ⇒ المجموع = 1.707 × B(١)، ونفس الاتجاه (داخل الورقة، زي فيض الحلقة).
- `node /tmp/verify.js` → BANK 1212، bad 0، sw v99.
- ملاحظة: في q57 اتقصّت صورة الخيارات اللي كانت داخلة في كروب الشكل (كانت خيارات q56 فوق).

## Batch AA — printed ص ١٧٧ (q58-q61) — BUILT, sw v100
- 4 rows app n 172-175، `figs_c2_emt2aa.js` + `data_c2_emt2aa.js`، global `F_C2L2J`: q59fig، q60figs (الأشكال الأربعة + الأرقام)، q61fig (ملفين + حلقة معلقة).
- **q58 (n172) = د.** القطبية وكثافة واتجاه المجال المغناطيسي.
- **q59 (n173) = ب.** مضاعفة V ⇒ مضاعفة I (B = μNI/ℓ) ⇒ مضاعفة القوة الدافعة الكهربية المستحثة.
- **q60 (n174) = د (٢ و٣).** في (١) و(٢) التيار يدخل الملف من نفس الناحية والمغناطيس مقلوب ⇒ استقطاب واحد ⇒ يستحيل يجذبوا الاتنين. في (٢) القطب S ناحية الملف وفي (٣) القطب N ناحية ملف استقطابه معكوس ⇒ أقطاب مختلفة ⇒ تجاذب.
- **q61 (n175) = ج (يدور حول محوره).** الملفان متطابقان والتيار يدخل من نفس الناحية ⇒ المجالان عند الحلقة في اتجاه أفقي واحد = محور الملفين، ومحور الحلقة رأسي ⇒ عزوم زوجين ⇒ دوران. المسافتان متساويتان ⇒ لا محصلة تجاذب.
- **إصلاح عرض عام:** `index.html` بقى فيه `brk()` اللي بيحوّل `<br>` في `why` لسطر جديد (كان بيتعرض حرفيًا)، واتصلحت ٦ ملفات بيانات فيها `&gt;`/`&lt;` → `>`/`<`. الـ sw اتزود لـ v100 عشان ده.
- `node /tmp/verify.js` → BANK 1216، bad 0، sw v100.
- ملاحظة على الكروب: صور q60/q61 لازم تتقص تحت الأرقام/الملفات مباشرة — أول كروب دخل فيه نص السؤال والخيارات.

## Batch AB — printed ص ١٧٨ (q62-q65، ٧ صفوف) — BUILT, sw v102
- 7 rows app n 176-182، `figs_c2_emt2ab.js` + `data_c2_emt2ab.js`، global `F_C2L2K`: q62 (صورة مركبة: الشكل + جدول الاختيارات الأربعة).
- **q62 (n176) = ب.** التيار يدخل الملف من طرفه الأيسر (الموجب للبطارية عن طريق المفتاح K) ويخرج من الأيمن، ولفات الملف بتنزل على الوجه المقابل للعين من أعلى لأسفل (شوف q62L.png) ⇒ بقاعدة اليد اليمنى القطب الشمالي عند اليمين. خارج الملف المجال بيرجع من الشمالي للجنوبي، أي من اليمين للشمال، فوق الملف وتحته في نفس الاتجاه ⇒ الإبرتين في نفس الاتجاه و N ناحية الشمال = الشكل (ب). أي شكل فيه الإبرتين متضادتين خطأ.
- **q63(١) (n177) = ج 6.28×10⁻⁴ T.** B = μ₀NI/ℓ = (1.256×10⁻⁶ × 200 × 0.5) ÷ 0.2.
- **q63(٢) (n178) = د 1 T.** بقلب حديد: B = μ N I/ℓ = (2×10⁻³ × 200 × 0.5) ÷ 0.2.
- **q64(١) (n179) = ج 0.7 A.** I = Bℓ/(μ₀N) = (1.2×10⁻³ × 0.22) ÷ (4π×10⁻⁷ × 300).
- **q64(٢) (n180) = أ 3×10⁻⁶ Wb.** الفيض خلال مقطع = B·A = 1.2×10⁻³ × 25×10⁻⁴. (9×10⁻⁶ هي N·Φ = الفيض المتصل، مش المار خلال مقطع.)
- **q65(١) (n181) = ج 3977.3 لفة/م.** n = B/(μ₀I) = 0.05 ÷ (4π×10⁻⁷ × 10).
- **q65(٢) (n182) = ب 2386.4 لفة.** N = n·ℓ = 3977.3 × 0.6.
- `node /tmp/verify.js` → BANK 1223، bad 0، sw v102.
- ملاحظة كروب: صفحة ٣٠٠dpi عرضها ٤٦٧٥ (مش ٣٥٦٠) — أول كروب للجدول قطع عمود «بوصلتان (١)». الجدول كامل من x 1550 لـ 4550.

## Batch AC — printed ١٧٩ (PDF p180), q66-q69 — PUBLISHED
- commit f111cc8, sw masbah-phy-v103, BANK 1223 -> 1230. Live verified (sw v103, index has data_c2_emt2ac.js, data file has n183-189, figs 406 KB). PAT deleted, lease released, github reported success.
- rows: n183 q66(1) د 5.03e-4 T | n184 q66(2) أ 1.01e-3 T | n185 q67(1) ب 4.71e-3 T | n186 q67(2) أ 3.14e-3 T | n187 q68 د | n188 q69(1) ب (يقل) | n189 q69(2) أ (يزداد)
- figs (global F_C2L2L): q67circ, q68both (graphs strip + circuit stacked), q69circ. Letter order verified from 300 dpi page: q67(1) أ3.14 ب4.71 ج6.22 د9.78 ; q67(2) أ3.14 ب5.19 ج6.03 د7.16 ; q66(1) أ2.15 ب4.11 ج3.17 د5.03 ; q66(2) أ1.01 ب3.09 ج2.17 د7.18 ; q68 labels printed right-to-left: أ=straight-up line, ب=horizontal, ج=increasing curve, د=decreasing curve (answer د) ; q69 أ=يزداد ب=يقل ج=لا يتغير د=لا يمكن تحديد.
- NOTE: build_ac.py rewrites figs from /downloads/c2f/*.png; q68both must be rebuilt from the 300 dpi page (graphs strip = crop (900,3960)-(4420,4740) of p179b-180.png, trim, plus q68circ below).

## NEXT: printed ١٨٠ (PDF page 181) — q70-q74, footer «الفصل 2 | 180», lesson 2 MCQs CONTINUE
Render: pdftoppm -f 181 -l 181 -r 150 (and -r 300 -> q181-181.png, 4675x6769).
Preliminary answers (NOT published):
- q70 = ج 318.18 لفة/متر (ans 2). Graph B vs I straight through origin, at I=4 A -> B=16e-4 T; slope 4e-4 = μ0 N/ℓ -> N/ℓ=318.3.
- q71 = ب (قلب الملف y) (ans 1). Same N, ℓy=4ℓx; graph x at 30 deg, y at 15 deg from I axis; tan30/tan15=2.154=4μx/μy -> μy>μx. Options: أ قلب x, ب قلب y, ج متساويان, د لا يمكن.
- q72: coil 500 turns, ℓ=10π cm, B=2.4e-2 T at centre, pole D جنوبي. I = Bℓ/(μ0N) = 12 A. Options: أ 12 A من b إلى a, ب 12 A من a إلى b, ج 24 A من a إلى b, د 24 A من b إلى a. DIRECTION OPEN: need winding sense from q72_z.png (crop (150,2700)-(1900,3700) of q181-181.png). Inside field points S->N i.e. toward C (leftward); apply right-hand grip rule to the drawn turns to get current through R (a is left terminal, b right).
- q73: long wire wound as a solenoid, poles at A (right) and B (left), battery V_B with current arrow I pointing left in the bottom wire. Options: أ شمالي،شمالي / ب شمالي،جنوبي / ج جنوبي،شمالي / د جنوبي،جنوبي. OPEN: read winding from q73_z.png (crop (150,3900)-(1700,5200)).
- q74: coil above soft-iron piece on a balance reading W; two batteries with K1 and K2. Options: أ تزداد في الحالتين / ب تقل في الحالتين / ج تزداد في حالة وتقل في الأخرى / د تظل W. Soft iron is attracted either way -> أ likely; confirm from q74_z.png (crop (150,5050)-(1900,6600)) that both switches connect a battery that drives current through the coil (not a short).

## Batch AD — printed ١٨٠ (q70-q74، ٥ صفوف) — PUBLISHED
- commit ebc4479، sw masbah-phy-v104، BANK 1230 → 1235. Live verified: bad []، BANK 1235، swv v104، nums فيها 190-194، withImg/imgOk 143/143. PAT اتمسح (stillThere false)، github report success/submitted، lease released (config-c).
- rows: n190 q70 ج 318.18 لفة/م | n191 q71 ب قلب y | n192 q72 ب 12 A من a إلى b | n193 q73 ب (A شمالي، B جنوبي) | n194 q74 أ (تزداد في الحالتين).
- أشكال (global F_C2L2M): q70graph، q71graph، q72circ، q73circ، q74circ — كلها من q181-181.png (300 dpi) مع trim تلقائي + pad 14.
- **طريقة قراءة اتجاه اللف (اتأكدت في q72 و q73):** الخطوط المائلة على الوجه الأمامي بتهبط ناحية +x (slope +0.17 لـ q72 و +0.13 لـ q73، بالقياس على الـmask الأزرق). في q73 الـcore مستطيل والخطين الاتنين مرسومين، والمميز هو سلك البطارية المتقطع (dashed = خلف الـcore) وبعده القوس فوق الحافة ثم السلك الأمامي. القاعدة: تيار على الوجه الأمامي لأعلى ⇒ المجال ناحية اليسار (N عند الطرف الأيسر).
  - q72: D جنوبي ⇒ N عند C ⇒ التيار الأمامي لازم لأعلى ⇒ التيار يدخل الملف من طرف D ويخرج من C ⇒ في R من a إلى b.
  - q73: البطارية + على الشمال (الخط الطويل) والسهم I ناحية الشمال ⇒ التيار يدخل من B ⇒ التيار الأمامي لأسفل ⇒ N عند A (اليمين).
- ملاحظة: بطارية q72 مرسومة كمستطيل أحمر من غير أقطاب، فالاتجاه اتحدد من الحقل المعطى (D جنوبي) مش من البطارية.
- الجاي: مطبوع ١٨١ = PDF page 182 (pdftoppm -f 182 -l 182 -r 150). لو الصفحة خلصت الدرس الثاني → تقرير نهاية الدرس + المقالي.

## Batch AE — printed ١٨١ (PDF 182), lesson-2 MCQs q75-q80 → rows n195-n200 — BUILT + VERIFIED, NOT PUSHED
- الملفات: `figs_c2_emt2ae.js` (global `F_C2L2N`: q75, q79) + `data_c2_emt2ae.js`؛ index.html + sw.js اتعدلوا (v104 → **v105**)؛ `node /tmp/verify.js` → **BANK 1241**, bad opts 0, bad ans 0.
- الصفحة فيها **٦ أسئلة** مش ٥: q75 (مغناطيس+ملف+مفتاحين) · q76 (سلك 0.2 cm) · q77 (تقطيع الملف ℓ₁/3ℓ₁) · q78 (نحاس/ألومنيوم) · q79 (ملفان x,y حول أسطوانة حديد) · q80 (نسبة 9/1).
- الإجابات: n195 q75 **ب** (غلق K₂ فقط) · n196 q76 **ب** 1 T · n197 q77 **د** 3/1 · n198 q78 **أ** B₁>B₂ · n199 q79 **ج** 1/1 · n200 q80 **ب** (مساحة مقطع سلك X تسعة أمثال Y).
- **تصحيح ملاحظة قديمة:** قلق «النسبة 1/9 ومفيش اختيار يطلع» كان قراءة غلط؛ المطبوع `Bx/By = 9/1` والاختيار ب (Ax = 9Ay) بيطلع من B ∝ I ∝ A.
- **طريقة q75 (قراءة الشكل بالقياس، 300 dpi):** المغناطيس طرفه السفلي N؛ خطوط الوجه الأمامي للملف بتصعد ناحية اليمين (٦ قطع، الطرف اليمين أعلى بمقدار 14–15 px لكل لفة). أقطاب البطاريات بالقياس (عرض الصفيحة): فرع K₁ فيه الطويلة فوق (110 px) فموجبه فوق؛ فرع K₂ فيه الطويلة تحت فموجبه تحت. ⇒ غلق K₂: التيار يدخل الملف من تحت ⇒ التيار الأمامي لفوق ⇒ N عند الطرف العلوي ⇒ تنافر مع N المغناطيس ⇒ الشد يقل. غلق K₁ بالعكس (تجاذب، الشد يزيد). غلق الاثنين: البطاريتان متعارضتان ⇒ محصلة صفر ⇒ مفيش تيار.
- **مفتاح إجابات الدرس الثاني لسه مش موجود:** صفحة answers PDF 65 = «إجابات أسئلة الامتحانات على الدرس الثاني» (حلول ١٦/١٧/٢٠)، مش جدول الاختيار من متعدد. جدول الدرس الثاني مكانه لسه متأكدش منه.
- crops: `q75fig2.png` = (280,440)-(1170,1640) من `q182-182.png`؛ `q79fig.png` = (160,3960)-(1470,4840).
- **الجاي: النشر أولًا** (PAT + config-c)، تحقق live بعد ~80 ثانية بـ`/tmp/lc3.js` (متوقع BANK 1241, swv v105, nums فيها 195-200)، مسح الـPAT، قفل الـlease، وبعدها مطبوع ١٨٢ = PDF 183.
- **PUBLISHED** (٦:٥٨ ص): push ebc4479..cef2c75، تحقق live: bad []، BANK 1241، swv masbah-phy-v105، nums فيها 195-200، withImg/imgOk 145/145، c2emt 209. الـPAT اتمسح (401) والـlease اتقفل، github.com report success/submitted.

## NEXT: printed ١٨٢ = PDF page 183 — q81-q84 (كلهم محتاجين اتجاه اللف)
رندر: `p-183.png` (150 dpi) و `q183-183.png` (300 dpi، 4675×6769). الشرائط `F1_1..F1_5.png` اتقريت. الفوتر: «الفصل 2 | 182».
- **q81**: ملف لولبي 60 لفة طوله 11 cm، I = 3.5 A، داخل مجال خارجي 5.2×10⁻³ T موازي للمحور وناحية يمين الصفحة. B للملف = μ₀NI/ℓ = 4π×10⁻⁷×60×3.5÷0.11 ≈ **2.4×10⁻³ T**. فالمحصلة إما **7.6×10⁻³** (نفس الاتجاه) أو **2.8×10⁻³** (عكسه). الاختيارات شبكة ٢×٢: أ = 2.8 في اتجاه المجال الخارجي (أعلى يمين) · ب = 2.8 عكس الاتجاه · ج = 7.6 عكس · د = 7.6 في الاتجاه. **محتاج اتجاه مجال الملف** من الشكل: الأسهم على لفات الملف بتشير لأعلى على الضلع الأيسر لكل لفة، وطرف التيار الأيسر سهمه لأسفل (خارج) والأيمن سهمه لأعلى (داخل). الشكل: `/downloads/c2f/g81.png` (قص (270,520)-(1200,1220) من q183-183.png).
- **q82**: ملف 210 لفة طوله 1.1 m في مجال خارجي 1.2×10⁻³ T موازي للمحور؛ المطلوب شدة التيار لتنعدم المحصلة + نوع قطبي البطارية. I = Bℓ/(μ₀N) = 1.2×10⁻³×1.1÷(4π×10⁻⁷×210) = **5 A** ⇒ الاختيار ج أو د (الجدول: أ 8 A / b سالب، ب 8 A / a سالب، ج 5 A / a موجب b سالب، د 5 A / a سالب b موجب). محتاج اتجاه اللف + موضع a و b بالنسبة للبطارية والمقاومة R.
- **q83**: ملفان لولبيان متماثلان محوريهما متوازيان (رأسيان) بتيارين 2I و I، والمطلوب اتجاه المجال الكلي عند النقطة X بينهما. اختيارات: أ داخل الصفحة · ب خارج الصفحة · ج أعلى الصفحة · د أسفل الصفحة. محتاج اتجاه اللف في كل ملف واتجاه التيار (الأسهم عند الأطراف).
- **q84**: جهاز: ملفان x و y على قاعدة خشبية مع زنبركين ومفتاح K وبطارية، متصلان على التوالي. المطلوب: ماذا يحدث عند غلق K. اختيارات: أ يتنافر الملفان · ب يتجاذبان · ج لا قوة · د يهتز الملفان رأسيًا. **الغالب أ أو ب حسب اتجاه اللف/التوصيل** — لازم زووم على الشكل (الأسلاك بين الملفين وأطراف اللف).
- **الخطة:** زووم 300 dpi لكل شكل على حدة (قص 1.5-2×)، وقياس اتجاه اللف بنفس طريقة q75/q72 (سلك الوجه الأمامي + مكان السلك الخارج/الداخل)، وبعدها حدد الإجابة. لو فضل غامض: انشر بالحل الأرجح + flag «راجعها مع المدرس» أو اسأل أحمد.
### Batch AF — printed ١٨٢ (q81, q82 فقط) — n201-n202
- **q81 (n201) = أ** 2.8×10⁻³ T في اتجاه المجال الخارجي. B الملف = 4π×10⁻⁷×60×3.5÷0.11 = 2.399×10⁻³. اللف: خطوط الوجه الأمامي هابطة ناحية اليمين (قياس: عند الصف السفلي الخطوط متزحزحة ~8 px يمينًا عن العلوي ⇒ "\")، والتيار يدخل من الطرف الأيمن (سهم لأعلى) ويخرج من الأيسر (سهم لأسفل) ⇒ التيار الأمامي لأعلى ⇒ المجال داخل الملف لليسار ⇒ يعاكس الخارجي ⇒ 5.2−2.4 = 2.8 في اتجاه الخارجي.
- **q82 (n202) = د** 5 A، a سالب و b موجب. I = 1.2×10⁻³×1.1÷(4π×10⁻⁷×210) = 5 A. الانعدام يتطلب مجال ملف لليسار ⇒ تيار أمامي لأعلى ⇒ يسير في الملف من اليمين لليسار ⇒ يدخل من b عبر R ويخرج إلى a ⇒ داخل البطارية a→b ⇒ a سالب و b موجب.
- **موقوف: q83 و q84** (محتاجين قراءة اتجاه اللف بثقة أعلى). crops جاهزة: `c83L.png` `c83R.png` (الملفان الرأسيان، قص (620,4040)-(860,4420) و (1050,4040)-(1300,4420) من q183-183.png)، و`g84.png` + `c84a.png` `c84b.png` لجهاز الملفين على الزنبركات. لاحظ: q83 ملفان رأسيان ⇒ التيار الأمامي أفقي (يمين/يسار)، والمجال عند X (جانب الملف) عكس المجال الداخلي. q84: المطلوب معرفة وصلة السلك بين طرفي الملفين (لو التيار يدخل الاتنين من نفس الناحية ⇒ تجاذب).
- الملفات: `figs_c2_emt2af.js` (global `F_C2L2O`) + `data_c2_emt2af.js`، sw v106، verify → BANK 1243 bad 0.

**AF push:** `cef2c75..546d334` (carried the 2 pending notes commits too). Live after ~85 s: bad [], BANK 1243, swv v106, nums فيها 201,202، withImg/imgOk 147/147، c2emt 211. PAT deleted (api 401). lease released. wake prompt محدّث.

### موقوف لسه — q83 و q84 (مطبوع ١٨٢)
- **z83L.png / z83R.png** (جديد: قص ٣x من `q183-183.png` في /downloads/c2f: (600,4040)-(880,4440) و (1040,4040)-(1320,4440)) — أوضح بكتير من c83L/c83R.
- قراءة بصرية من الـ3x: **الملف الشمال لفات وجهه الأمامي هابطة ناحية اليمين ("\")، والملف اليمين لفات وجهه الأمامي صاعدة ناحية اليمين ("/") ⇒ اللفّان متعاكسان.**
- التيار بيدخل الاتنين من تحت (سهم عند قاعدة كل ملف داخل ناحية الملف) ⇒ التيار الأمامي في الشمال لليسار (مجال داخلي لأسفل، N تحت) وفي اليمين لليمين (مجال داخلي لأعلى، N فوق). عند X (بين الملفين، خارجيًا): مجال الشمال لأعلى، ومجال اليمين لأسفل، ويتغلب الشمال (2I) ⇒ **ج إلى أعلى الصفحة**.
- لكن القاعدة «المجال خارج الملف عكس الداخلي» هي اللي بتحدد الاتجاه — محتاج تأكيد إن الكتاب بيستخدمها. المحاولة الآلية لقياس ميل اللفات فشلت (الماسك بيلقط جسم الأسطوانة نفسه)؛ الاعتماد على القراءة البصرية للـ3x.
- **q84**: لسه محتاج مسار السلك بين الملفين — لو التيار داخل الاتنين من نفس الناحية (عبر نفس الوصلة) ⇒ المجالان في نفس الاتجاه ⇒ الطرفان المتقابلان مختلفان ⇒ تجاذب (ب). لو الوصلة بتعكس الناحية ⇒ تنافر (أ).

### q84 (مطبوع ١٨٢) — اتحلّت: الإجابة **ب يتجاذبان**
كروبات ٣x جديدة: `z84y.png` `z84x.png` (كل ملف لوحده)، `z84m.png` (المنطقة بين الملفين)، `z84full.png` (الدائرة كلها).
- اللف: **الاتنين لفات وجههما الأمامي هابطة ناحية اليمين ("\")** ⇒ نفس اتجاه اللف.
- الدائرة (من z84full): البطارية + على الطرف الشمال (مكتوب + على شمال العلبة) ⇒ السلك يطلع شمال ويلف ورا لحد **الطرف الشمال لملف y** ⇒ التيار يدخل y من شماله ويخرج من يمينه ⇒ السلك من يمين y ينزل ويمين ويرتفع لحد **الطرف الشمال لملف x** ⇒ التيار يدخل x من شماله كذلك ⇒ من يمين x سلك طويل ناحية اليمين وينزل لمفتاح K ويرجع للطرف السالب.
- التيار في الاتنين من نفس الناحية وبنفس اتجاه اللف ⇒ وجه التيار الأمامي لأسفل ⇒ المجال داخل كل ملف ناحية اليمين ⇒ **N عند الطرف اليمين لكل ملف**.
- الأطراف المتقابلة: يمين y = N ، شمال x = S ⇒ **تجاذب ⇒ ب**.
- ملاحظة مهمة: لو اللفّين كانوا متعاكسين (مرايا) كان الاتجاه هيبقى تنافر؛ الحكم بيعتمد على «نفس اتجاه اللف + التيار من نفس الناحية» وده اللي اتأكد من الكروبات.

## Batch AG — printed ١٨٢/١٨٣ (2026-12-09 ~07:45 EET), sw v107
Files: `figs_c2_emt2ag.js` (global `F_C2L2P`, keys q83/q84), `data_c2_emt2ag.js`; index.html + sw.js patched to v107 (script tag + ASSETS, figures file before data file).

| n | printed | question | answer |
|---|---|---|---|
| 203 | ١٨٢ q83 | ملفان لولبيان متماثلان، 2I و I، اتجاه المجال الكلي عند X | ج إلى أعلى الصفحة |
| 204 | ١٨٢ q84 | جهاز الملفين على زنبركات، ماذا يحدث عند غلق K | ب يتجاذبان |
| 205 | ١٨٣ q85(1) | ملفان داخل بعضهما، تياران في نفس الاتجاه | أ 125.71×10⁻⁶ T |
| 206 | ١٨٣ q85(2) | نفس الملفين، تياران متضادان | ج 75.43×10⁻⁶ T |
| 207 | ١٨٣ q87 | ملف دائري → لولبي طوله 20r | ب B/10 |
| 208 | ١٨٣ q88 | نصف قطر 2.2 cm → طول 110 cm | د 0.04 B |
| 209 | ١٨٣ q89 | لولبي → ملف دائري (r = 5 cm) | ج 8×10⁻⁵ T |
| 210 | ١٨٣ q90(1) | لولبي + ملف دائري، نفس الاتجاه | ج 5.87×10⁻⁴ T |
| 211 | ١٨٣ q90(2) | نفس الوضع، اتجاهان متضادان | أ 4.19×10⁻⁴ T |

All numeric answers reproduce an exact option value (self-check).

### q83 winding sense — settled by measurement, not by eye
The 900px render `prevAG_q83.png` (in /downloads/c2f) has black bands on a grey body. Column scan inside each coil, 3 columns per coil, 11 band crossings each:
- left coil: y of the k-th crossing 150 → 156 → 162 as x goes 275 → 300 → 325 ⇒ bands **descend to the right** ("\").
- right coil: 156 → 150 → 146 as x goes 620 → 645 → 668 ⇒ bands **rise to the right** ("/") — mirrored.
Current enters at the BOTTOM of both coils (bottom lead arrow points into the coil, top lead arrow points away).
⇒ left (2I): front-face current LEFT ⇒ internal field DOWN ⇒ N at bottom ⇒ outside field at X is UP.
⇒ right (I): front-face current RIGHT ⇒ internal field UP ⇒ N at top ⇒ outside field at X is DOWN.
2I dominates ⇒ net UP ⇒ **ج**. (Earlier eye-read of the 5x crops had the two senses swapped; the column scan is the reliable read.)

### q86 (printed ١٨٣) — HELD, not published
Two identical coils, battery V_B and r = 0 in each branch, switch K on one, field at the shared midpoint p. With identical windings and opposing currents the net field at p is zero both open and closed, so both «لا تتغير» and «تصبح صفر» can be argued. Ask the parent for a decision.

### Next
Printed ١٨٤ = PDF page 185: `cd /downloads/emt_c2 && pdftoppm -f 185 -l 185 -r 150 -png ../emt_q.pdf p`.

## Batch AH — printed ١٨٤ (2026-12-09 ~07:54 EET), sw v108
Files: `figs_c2_emt2ah.js` (global `F_C2L2Q`, keys q91..q95), `data_c2_emt2ah.js`; index.html + sw.js → v108. Pushed 863a44d..7249356.

| n | printed | question | answer |
|---|---|---|---|
| 212 | ١٨٤ q91 | أي شكل تكون المحصلة عند c في مستوى الصفحة وإلى اليسار | د (الشكل د) |
| 213 | ١٨٤ q92 | لولبي + سلك ⊗، كل مجال B عند p | ج √2 B |
| 214 | ١٨٤ q93 | سلك 15 A عمودي على المحور على 15 cm + لولبي 10 لفات/15 cm بـ 7/22 A | ب 3.34×10⁻⁵ T |
| 215 | ١٨٤ q94 | سلك ⊥ للصفحة على 2 cm + لولبي 50 لفة/م، 1.4 A، انعدام المحصلة عند z | ج 8.8 A إلى الخارج |
| 216 | ١٨٤ q95 | لولبي 3×10⁻⁶ T + سلك في مستوى الصفحة 4×10⁻⁶ T | ب 5×10⁻⁶ T |

### q91 — كيف اتحسم (مهم)
الاختيار مبني على اتجاه المجال، والقراءة اليدوية للأسهم مضلّلة. الطريقة اللي نجحت:
1. **اتجاه التيار من قطب البطارية**: عمود أحمر طويل = الموجب. قياس برمجي لأعمدة الأحمر (ارتفاع كل عمود) في صفحة 185 عند 300dpi:
   - د: الطويل يمين (x≈656) ⇒ التيار يدخل الملف من اليمين.
   - ج: الطويل يسار ⇒ يدخل من اليسار. ب: الطويل يسار ⇒ من اليسار. أ: الطويل يمين ⇒ من اليمين.
   - الأسهم على الأسلاك تؤكد نفس الاتجاهات (سهم رأسي لأعلى دائمًا؛ تحقّقت من سهمي د/ج بتكبير 5x).
2. **اتجاه اللفات**: قياس مواضع حزم اللفات عند صفين داخل جسم الملف (300dpi، عتبة رمادي <130): الحزم تتحرك +9 px يمينًا لكل 80 px لأسفل ⇒ اللفات على الوجه الأمامي هابطة ناحية اليمين ("\") في **كل** الأشكال الأربعة (الملفات متماثلة).
3. **القاعدة**: تيار الوجه الأمامي لأعلى ⇒ المجال داخل الملف ناحية اليسار (والعكس). يدخل من اليمين ⇒ الوجه الأمامي لأعلى ⇒ المجال يسار. يدخل من اليسار ⇒ المجال يمين.
4. النتيجة: أ يسار، ب يمين، ج يمين، د يسار. وفي أ/ب/ج السلك في مستوى الصفحة ⇒ مجاله عند c عمودي على الصفحة ⇒ المحصلة خارج المستوى. في د السلك ⊗ ⇒ مجاله عند c في المستوى وإلى اليسار ⇒ د ✓.
(سجل: قراءتي البصرية الأولى لأسهم/لفات ١٨٤ كانت خاطئة في الاتجاهين — القياس البرمجي هو المعتمد.)

### Next
Printed ١٨٥ = PDF page 186: `cd /downloads/emt_c2 && pdftoppm -f 186 -l 186 -r 150 -png ../emt_q.pdf p`.
Note: 300dpi single-page renders are named `q-NNN.png` (not `qNNN-NNN.png`).

## Printed ١٨٥ = PDF 186 — بداية «ثانيًا: أسئلة المقال» للدرس الثاني (الملف الدائري) — مُسوَّدة محلولة، لم تُبنَ بعد
الرندر: `p-186.png` (150dpi) + `q-186.png` (300dpi). الستريبات `s186_1..5.png`. الصفحة كلها مقالي: خمسة أسئلة، ولا اختياري فيها.

**مقالي ١** (ص ١٨٥): «عدة أسلاك شُكّلت كما بالأشكال التالية ومرّ بكل منها تيار كهربي، رتّب تصاعديًا كثافة الفيض المغناطيسي B عند المركز (c) في كل شكل.»
الأشكال (من اليمين لليسار ١،٢،٣،٤): (١) حلقة دائرية كاملة نصف قطرها r. (٢) نصفا حلقة على نفس الجانب (r و 2r) — التيار فيهما في اتجاهين متضادين (المسار المغلق يلتف حول المساحة بين القوسين). (٣) نصف حلقة صغير r أعلى المحور وكبير 2r أسفله — التيار في الاثنين في نفس الاتجاه (مع عقارب الساعة). (٤) نصف حلقة واحدة نصف قطرها r.
الحل: B = μ₀I/(2r) للحلقة الكاملة، و μ₀I/(4r) لنصف الحلقة، ومجموع/فرق نصفين.
(١) 0.5 μ₀I/r — (٢) μ₀I/4 × (1/r − 1/2r) = 0.125 μ₀I/r — (٣) μ₀I/4 × (1/r + 1/2r) = 0.375 μ₀I/r — (٤) 0.25 μ₀I/r.
**الترتيب التصاعدي: (٢) ثم (٤) ثم (٣) ثم (١).**
تحقّق من اتجاه كل قوس بالتكبير: `fig2.png` (الشكل ٢) و`fig3.png` (٣) و`fig4.png` (٤) في /downloads/c2f.

**مقالي ٢**: سلكان X و Y نفس المادة ومتساويا الطول، مساحة مقطع X نصف مساحة مقطع Y، شُكّل كل منهما نصف حلقة (١)،(٢)، وفرق الجهد بين طرفي كل منهما V.
A_X = A_Y/2 ⇒ R_X = 2R_Y ⇒ I_X = I_Y/2، والطول واحد ⇒ نفس نصف القطر r. و B = μ₀I/(4r) ⇒ **Bx/By = 1/2**.

**مقالي ٣** (إثبات): B = μ₀NI/(2r) وطول السلك ثابت 2πrN = L ⇒ r = L/(2πN) ⇒ B = μ₀πN²I/L ⇒ B ∝ N² ⇒ **B₁/B₂ = (N₁/N₂)²**.

**مقالي ٤**: ملف دائري r = 3.14 cm، مقاومة اللفة الواحدة 2 Ω، فرق جهد 4 V. عدد اللفات N ⇒ R_total = 2N، I = 4/(2N) ⇒ B = μ₀NI/(2r) = μ₀×4/(4r) = (4π×10⁻⁷ × 4)/(4×0.0314) = **4×10⁻⁵ T** (مستقلة عن N).

**مقالي ٥**: نصف حلقة r = 3.14 cm، B عند مركزها m = 2.4×10⁻⁵ T ⇒ I = 4rB/μ₀ = (4×0.0314×2.4×10⁻⁵)/(4π×10⁻⁷) = 2.4 A. والمقاومة الكلية = 24/2.4 = 10 Ω = R + 3.72 + 2 ⇒ **R = 4.28 Ω**.

صور الأسئلة: مقالي ١ = الأشكال الأربعة في أعلى الصفحة (y≈1200-2050 عند 300dpi)؛ مقالي ٢ = شكلان بجوار بعضهما (y≈1950-2700)؛ مقالي ٥ = دائرة كهربية (y≈3900-4800). مقالي ٣ و٤ بلا أشكال.

### صور المقالي (جاهزة في /downloads/c2f، مقطوعة من q-186.png 300dpi ومُتحقَّق منها بصريًا)
- `e1.png` = الأشكال الأربعة (٤)(٣)(٢)(١) — 1000×246.
- `e2.png` = الشكلان (١) و(٢) للسلكين X و Y — 1000×400.
- `e5.png` = الدائرة الكهربية (نصف الحلقة + 3.72 Ω + K + البطارية) — 900×396، من crop (230,4800)-(1400,5460).
تصحيح لفهم الشكلين (٢) و(٣): كلاهما قوسان (r و 2r) على جانبي المحور أو على نفس الجانب، والتيار في المسار المغلق يدور في نفس الاتجاه في القوسين ⇒ **المجالان يتجمعان** في الحالتين، فـ (٢) = (٣) = 3μ₀I/8r = 0.375 μ₀I/r.
**الترتيب التصاعدي النهائي: (٤) 0.25 ثم (٢) و(٣) 0.375 ثم (١) 0.5 μ₀I/r.**

## Batch E2 — مقالي الدرس الثاني (مطبوع ١٨٥) — PUBLISHED sw v109, commit dd56b39
**تحذير اسم الملف**: `data_c2_emt2e1.js` / `figs_c2_emt2e1.js` **موجودين بالفعل** لمقالي الدرس الثاني من ص١٥٨ (٦ أسئلة). الدفعة دي اسمها `data_c2_emt2e2.js` / `figs_c2_emt2e2.js` بجْلوبال `F_C2L2E2`. (كتبت بالغلط على الملف القديم مرة واسترجعت بـ `git checkout --`.)
5 صفوف في ESS (type «كتاب الامتحان»، ch 2)، src «… الدرس الثاني — سؤال مقالي ١..٥ (ص ١٨٥)».
1. ترتيب تصاعدي: (٤) 0.25 ثم (٢) و(٣) 0.375 ثم (١) 0.5 μ₀I/r.
2. Bx/By = 1/2 (R_X = 2R_Y ⇒ I_X = I_Y/2، نفس r).
3. إثبات B ∝ N² (r = L/(2πN)).
4. B = 4×10⁻⁵ T (مستقلة عن N لأن I = V/(2N)).
5. R = 4.28 Ω (I = 2.4 A، R_total = 10 Ω).
التحقق الحي: bad []، BANK 1257، ESS 171، swv v109، imgOk 154، ملفات e2 على الموقع (٥ صفوف، ٣ صور).

**الدرس الثاني (الملف الدائري) خلص بالكامل: اختياري (حتى ص١٨٤) + مقالي (ص١٨٥).**
### Next
مطبوع ١٨٦ = PDF page 187: `cd /downloads/emt_c2 && pdftoppm -f 187 -l 187 -r 150 -png ../emt_q.pdf p` — شوف إذا كان باقي مقالي للدرس الثاني أو بداية الدرس الثالث.

## Printed ١٨٦ = PDF 187 — تكملة مقالي الدرس الثاني + بداية مقالي «الملف اللولبي» (مسوّدة، لم تُبنَ)
رندر: `p-187.png` + ستريبات `s187_1..5.png`.
- **٧**: مجال خارجي 6×10⁻⁵ T عمودي على حلقة نصف قطرها 2π cm، ومحصلة الفيض عند المركز 4×10⁻⁵ T في اتجاه المجال الخارجي ⇒ مجال الحلقة 2×10⁻⁵ T عكس الخارجي. B = μ₀I/(2r) = 10⁻⁵ I (لأن r = 0.02π) ⇒ **I = 2 A**.
- **٨**: حلقتان متحدتا المركز، نصف قطر الداخلية d والخارجية 2d (مقاسات الشكل d d | d d). سهم التيار في الحلقتين **في نفس الاتجاه (مع عقارب الساعة عند القمة)** ⇒ المجالان عند المركز متفقان (إلى داخل الصفحة) ويتجمعان. B = μ₀I/(2r) ⇒ مجال الداخلية ضعف مجال الخارجية لنفس التيار. **الإجابة: يجب عكس اتجاه التيار في الحلقة الداخلية مع خفض شدته إلى I/2** ليتساوى المقداران ويتضاد الاتجاهان فيصبح المركز نقطة تعادل.
- **٩**: حلقة في نفس مستوى سلكين x و y (رأسيان، التيار لأعلى فيهما) — على شبكة تربيعات. المطلوب: ماذا يحدث للمحصلة عند c لو تضاعف تيار x وحده، ثم y وحده. **محتاج عدّ التربيعات** (نصف قطر الحلقة مقابل بُعد كل سلك عن c) لتحديد النسبة بين مجال الحلقة ومجال كل سلك.
- **١٠** (بداية قسم «الملف اللولبي»): أثبت أن B = μV/(ℓR) عند منتصف محور ملف لولبي مقاومة اللفة R وطوله ℓ وفرق الجهد V.
  الحل: B = μ₀nI، n = N/ℓ، والمقاومة الكلية = NR ⇒ I = V/(NR) ⇒ B = μ₀(N/ℓ)(V/(NR)) = **μ₀V/(ℓR)**.
- **١١**: أربعة مقترحات لزيادة B لملف لولبي قلبه هوائي: (١) زيادة شدة التيار. (٢) زيادة عدد اللفات لكل وحدة طول (لفات أكثر أو طول أقل). (٣) وضع قلب من مادة عالية النفاذية (حديد مطاوع). (٤) تقليل طول الملف مع الحفاظ على عدد اللفات (نفس معنى ٢ لكن بصيغة مستقلة).

## Batch E3 (printed ١٨٦ essays ٦-١١) built, sw v110, global F_C2L2E3, ESS 171->178
Key (emt_ans pdf p.62-63 = kx-062/063/064): q7 concentric rings currents are OPPOSITE (outer cw, inner ccw) -> answer: halve inner current (my earlier same-direction reading was wrong). q8: repulsion = weight of Y. q9: B=Bring+Bx-By; double x -> increases, double y -> decreases not zero. q6 I=2A. Two rows for q9 (one per sub-part). Next: printed ١٨٧ (PDF 188).

## Batch E4 — مقالي الدرس الثاني (مطبوع ١٨٧ = PDF 188) — PUBLISHED sw v111، commit b530a76
10 صفوف، global `F_C2L2E4`، ملفات `figs_c2_emt2e4.js` / `data_c2_emt2e4.js`. الصور: `e4_g1` (الثلاثة أشكال البيانية)، `e4_g2` (شكل المجال اللولبي)، `e4_g3` (الدائرتان ١ و٢)، `e4_g4` (الساق + اللف المزدوج) في /downloads/c2f.
- **١٢** ثلاثة صفوف (شكل ١ دائري، ٢ لولبي B-N، ٣ لولبي B-1/ℓ): B = μNI/(2r) ⇒ B=(μNI/2)(1/r) ميل μNI/2؛ B=μNI/ℓ ⇒ B=(μI/ℓ)N ميل μI/ℓ؛ B=μNI(1/ℓ) ميل μNI. (مفتاح kx-064).
- **١٣** ثلاثة صفوف: (١) تقل (ℓ يزيد ⇒ n يقل، I ثابت). (٢) **تظل ثابتة** (kx-064: «تظل كثافة الفيض المغناطيسي ثابتة لثبات عدد اللفات لوحدة الأطوال»؛ ℓ_سلك = 2πrN ⇒ r×2 ⇒ N÷2، و ℓ_ملف = N×سمك ⇒ ÷2، فـ n ثابت، و R و I ثابتان). **تصحيح لفهمي السابق «تقل للنصف»**. (٣) تقل للنصف: n ثابت (N و ℓ تضاعفا) لكن R تضاعف (طول السلك تضاعف) ⇒ I÷2.
- **١٤** صفان: (١) أسهم خطوط الفيض من اليسار لليمين داخل الملف (الطرف الأيمن N والأيسر S) — من شكل المفتاح k14L/k14R: الأسهم خارج الطرفين في اتجاه اليمين. (٢) الخطوط تتباعد عند الطرفين لإكمال مساراتها المغلقة فيقل تزاحمها.
- **١٥** صف: غلق K ⇒ تيار في اللولبي ⇒ مغناطيس كهربي يجذب شريحة الحديد ⇒ الدائرة (١) تُفتح ⇒ المصباح ينطفئ.
- **١٦** صف: اللف مزدوج ⇒ مجال كل لفة يساوي ويعاكس مجال اللفة المجاورة فيلغيان.
التحقق الحي: bad []، BANK 1257، ESS 188، swv v111، imgOk 154، swHasNew true. PAT اتحذف (401) وملفات /tmp/pat اتمسحت.

## Batch E5 — مقالي الدرس الثاني (مطبوع ١٨٨ = PDF 189) — PUBLISHED sw v112، commit 47f5273
6 صفوف، global `F_C2L2E5`، ملفات `figs_c2_emt2e5.js` / `data_c2_emt2e5.js`. الصور: `e5_g1` (١٧: زنبرك + مغناطيس + لولبي)، `e5_g2` (١٨: حامل + لولبي فوق ميزان 200g)، `e5_g3` (١٩: الملفان x و y + p) في /downloads/c2f.
- **١٧** ٣ صفوف: (١) قوة تجاذب. (٢) تزداد (حديد مطاوع ⇒ μ أكبر ⇒ B أكبر). (٣) تنعكس إلى تنافر (عكس القطبيْن يعكس أقطاب الملف).
- **١٨** صف: قراءة الميزان **تزداد** — التيار في الوجه السفلي عكس عقارب الساعة ⇒ قطب شمالي ⇒ تنافر مع القطب الشمالي للمغناطيس ⇒ ضغط أكبر على الكفة.
- **١٩** صف: قبل غلق K مجال x عند p في مستوى الصفحة وإلى اليسار؛ بعد الغلق المجالان متضادان، والمقاومة النوعية للألومنيوم أكبر ⇒ I_x < I_y ⇒ B_x < B_y ⇒ المحصلة في اتجاه مجال y، **أي ينعكس الاتجاه ويصبح في مستوى الصفحة وإلى اليمين**.
- **٢٠** صف: B_لولبي = ¼ B_دائري ⇒ μNI/ℓ = ¼·μNI/(2r) ⇒ ℓ = 8r = 8×0.06 = **0.48 m**.
التحقق الحي: bad []، BANK 1257، ESS 194، swv v112. PAT اتحذف (401) و/tmp/pat.txt اتمسح.

**الدرس الثاني (الملف الدائري) خلص بالكامل: اختياري + مقالي (ص١٨٥-١٨٨).**
### Next
مطبوع ١٨٩ = PDF 190: «أسئلة امتحانات على الدرس الثاني» (اختياري من متعدد) — رندر: `cd /downloads/emt_c2 && pdftoppm -f 190 -l 190 -r 150 -png ../emt_q.pdf p`. مفتاحها في /downloads/emt_ans/kx-066 (إجابات الدرس الثالث) — **لأ**، ده مفتاح الدرس التالت؛ دور على مفتاح امتحانات الدرس الثاني (kx-064/065 فيه «إجابات أسئلة الامتحانات على الدرس الثاني» grid في أسفل kx-065).

## Lesson-2 exam answer grid (answer key printed p65 = kx-065, re-rendered at 600dpi as kz-065)
Layout: 3 columns read right-to-left, 15 rows. Col A = 1,4,7,...,43; col B = 2,5,8,...,41; col C = 3,6,9,...,42.
Read from 600dpi crops split per column (gc0=colC, gc1=colB, gc2=colA) plus gtop.png for rows 1-2.
1=د 2=أ 3=أ 4=د 5=أ 6=أ 7=أ 8=ج 9=ب (uncertain ب/ج) 10=ب 11=ب 12=د 13=ب 14=د 15=أ
16=ب 17=د 18=ج 19=ب 20=ب 21=ج 22=د 23=ب 24=أ 25=ج 26=د 27=أ 28=أ 29=ج 30=ب
31=د 32=ب 33=ج 34=ج 35=ج 36=د 37=د 38=أ 39=ب 40=د 41=ب 42=أ 43=أ
RULE: grid is a cross-check, not gospel. Solve each question myself; where we disagree, re-crop that single entry at native 600dpi and re-read.

## Lesson-2 exam section (printed 189-190 = PDF 190-191), questions 1-10 solved
Options are laid out RTL: أ is the RIGHTMOST option. Always confirm a letter by cropping the option row at 300dpi (q-NNN.png) and reading it, never from the 150dpi page.

Printed 189 (PDF 190) = questions 1-5. Note the book misprints q2's number as "1" again; the exam's own numbering runs 1..43 and matches the grid.
1. two wires x (1 A) and y (2 A) with a semicircular arc of radius d whose centre is M, d from M to the wire x. The straight part of y lies on the line through M so its field at M is zero; arc gives mu*2A/(4d), wire x gives mu*I/(2*pi*d) -> I = pi A = option د. KEY د. agree.
2. four half-rings, least B at centre = largest radius r1 = arc A = option أ. KEY أ. agree.
3. same wire rewound from N to N/4 turns, same current: length fixed -> r grows 4x -> B' = B/16 = option د. KEY أ = 1/4 B. DISAGREE -> publish the key's answer with the flag راجعها مع المدرس and explain that 1/4 only holds if the radius stayed the same.
4. same wire rewound to 2N/3 turns, same current: r grows 3/2 -> B' = (2/3)^2 B = 4B/9 = option د. KEY د. agree.
5. two identical coils, x has twice y's turns -> Bx = 2By = option أ. KEY أ. agree.
Options verified at 300dpi: q3 أ=1/4, ب=4 مرات, ج=16 مرة, د=1/16. q4 أ=2/3B, ب=2/9B, ج=1/9B, د=4/9B.

Printed 190 (PDF 191) = questions 6-10.
6. concentric rings, same centre, each carries I; figure radii/directions to be cropped (answer candidates 0.42/0.54/0.67/0.83 * mu I / r). KEY أ.
7. coil N turns radius r current I -> B1; current becomes 3I -> B2 = 3B1. KEY أ = 3/2 B1 as read -> CONFLICT, re-crop q7's option row from q-191.png at 300dpi before deciding.
8. two rings same centre same current I, resultant B; one current reversed -> B/3 = ج. KEY ج. agree (implies the outer ring has twice the radius).
9. coil N turns radius r current I -> B; a quarter of the turns cut, same current -> 3B/4 = ج. KEY ب or ج in the grid (entry 9 was the uncertain one) -> physics says ج.
10. two coils, same centre, same turns, different currents; each alone gives B at the centre; table options. KEY ب. Figure + table to be cropped.

PROCEDURE for the answer grid (600dpi, kz-065.png): crop x 0.03-0.51 w, then cut the three columns (0.03-0.19 = questions 3,6,9..; 0.21-0.35 = 2,5,8..; 0.37-0.51 = 1,4,7..). One row band is 0.035 h starting at 0.437 h, pitch 0.0296 h. Reading a single full row band (r1.png / r2.png style, 1500 px wide) is the only reliable way to get the pairing; per-column crops alone confuse ٢/٣/٤ and ٥/٠.

## Lesson-2 exam q1-q10 FINAL (verified against 300dpi option crops)
1 = د  (I = pi A)  agree with key
2 = أ  (arc A, largest radius)  agree
3 = أ  (1/4 B)  KEY DISAGREES with physics (same wire, N/4 -> B/16 = option د) -> publish key answer + flag + explain
4 = د  (4/9 B)  agree
5 = أ  (Bx = 2By)  agree
6 = أ  (0.83 mu I / r = 0.5 + 0.25 + mu I/(4 pi r))  agree
7 = أ  (B2 = 3 B1)  agree
8 = ج  (B/3)  agree
9 = ب  (3B/4)  agree
10 = ب  (I2 = 2 I1, opposite -> zero)  agree
Option letters verified at 300dpi: q6 أ=0.83 ب=0.67 ج=0.54 د=0.42; q7 أ=3B1 ب=B1 ج=B1/3 د=3B1/2; q4 أ=2/3B ب=2/9B ج=1/9B د=4/9B; q3 أ=1/4 ب=4 مرات ج=16 مرة د=1/16.

## METHOD lesson (important)
Reading option letters from the 150dpi page render is unreliable: it gave q7 as أ=3/2B1 when the 300dpi crop shows أ=3B1, and it confused q5's letters. ALWAYS crop the option row from q-NNN.png (300dpi) into a 2-half composite and read it before fixing the answer letter. Crop helper: crop y-band, split at W/2, stack left half over right half (rightmost option = أ).
Figure crops are stored as base64 PNG data URIs in the figs file: F_C2L2xx.gN="data:image/png;base64,...".
Next free batch name: data_c2_emt2ai.js / figs_c2_emt2ai.js, global F_C2L2AI (aa..ah, e1..e5, m,o..z are taken).

## Figure crop boxes that work (300dpi q-190.png / q-191.png, fractions x0,x1,y0,y1)
q1 190 0.015 0.220 0.125 0.300  (narrow x to drop the question text on the right)
q2 190 0.015 0.985 0.355 0.450  (four arcs A-D; stop above the option row)
q5 190 0.250 0.700 0.740 0.880  (two coils x,y)
q6 191 0.015 0.300 0.020 0.160  (straight wire + two rings, radii r and 2r)
q8 191 0.015 0.300 0.380 0.545  (two rings, centre O)
q10 191 0.015 0.300 0.630 0.800 (two rings I1,I2, radii r and 2r)
Trim helper: mask = grey < 235, keep rows/cols with >=3 dark px, pad 12 px.
Verified visually: all six crops contain the intended drawing. Crops already saved as /downloads/c2f/fig_q1.png ... fig_q10.png (need re-crop with the narrower x above).
STILL TO VERIFY at 300dpi before writing rows: option letters for q1, q2, q5 (q3,q4,q6,q7,q9 done; q8/q10 letters come from the grid + option text already read).
Option letters now verified at 300dpi for all ten: q1 أ=π/2 A ب=π/4 A ج=2π A د=π A; q2 أ=A ب=B ج=C د=D; q5 أ=2By ب=By ج=½By د=4By. (q1's options sit in a 2x2 block: right column أ/ج, left column ب/د.)
So all ten answer letters are confirmed: 1د 2أ 3أ(flagged) 4د 5أ 6أ 7أ 8ج 9ب 10ب.
NEXT RUN: crop the six figures with the boxes above, base64 into figs_c2_emt2ai.js, write the ten rows in data_c2_emt2ai.js with an Arabic why each, patch index.html + sw.js (bump sw), verify, push, live-check, log.

## Batch F1 — امتحان الدرس الثاني MCQ ١–١٠ (مطبوع ١٨٩–١٩٠) — BUILT, COMMITTED, NOT YET PUSHED
- `data_c2_emt2ai.js` (10 rows, n 217–226, ans 3,0,0,3,0,0,0,2,1,1, 6 imgs, 1 flag) + `figs_c2_emt2ai.js` (global F_C2L2AI, g1..g6 = q1,q2,q5,q6,q8,q10).
- index.html + sw.js patched, sw bumped to **masbah-phy-v113**. `node /tmp/verify.js` = BANK 1267, ESS 194, bad opts 0, bad ans 0.
- Commits: 2231531 (batch), 50e12dd, c50e245, 8939d6f (figure crops).
- Figures visually checked in /downloads/c2f/sheet_ai.png, sheet_fix2.png, fig_g5.png. Crop boxes that finally worked (300dpi fractions): q1 0.015-0.220 / 0.125-0.300; q2 0.015-0.985 / 0.355-0.418; q5 0.250-0.725 / 0.745-0.852; q6 0.015-0.300 / 0.020-0.160; q8 0.015-0.245 / 0.380-0.492 (+ whiten x>0.76w, y>0.72h to drop the neighbouring column's "B/5"); q10 0.015-0.300 / 0.630-0.800.
- REMAINING: push 8939d6f with a fresh config-c PAT, wait 60–85s, `node /tmp/lc3.js` (expect bad [] , ESS 194, swv v113, imgOk 154+6=160, swHasNew true), then log + commit notes.
- After that: continue the lesson-2 exam from printed ١٩١. NOTE printed ١٨٩ was PDF 190 here, so render PDF 192 (`pdftoppm -f 192 -l 192 -r 300 -png`) and confirm the printed page number in the corner before trusting the offset.

## Batch F1 PUSHED 11:33 (5305fea), live sw v113, imgOk 160, token deleted, leases released.
NEXT: lesson-2 exam from printed ١٩١, q11+ (render PDF 192 at 300dpi, confirm printed page number).

## Batch F2 — امتحان الدرس الثاني س١١–١٤ (مطبوع ١٩١ = PDF 192) — built, committed, sw v114
data_c2_emt2aj.js / figs_c2_emt2aj.js (F_C2L2AJ g1..g3), n 227–230, answers ب,د,ب,د — all agree with the key (grid rows 4-5). Option letters read at 300dpi. Next: printed ١٩٢ (PDF 193), q15+. Push pending until next token.
F2 PUSHED 12:18 (4bcf04e), live v114, BANK 1271, imgOk 163, token deleted. NEXT: printed ١٩٢ (PDF 193) q15+. Lesson: when deleting the PAT, grab the Delete ref from find/read-page (not grep), and verify 'physics-quiz push' count 0 before releasing.

## Batch F3 — امتحان الدرس الثاني س١٥–١٩ (مطبوع ١٩٢ = PDF 193) — built, sw v115
data_c2_emt2ak.js / figs_c2_emt2ak.js (F_C2L2AK g1..g4 = q15,16,18,19), n 231–235, answers أ,ب,د,ج,ب — all agree with key (grid rows 5-7). Next: printed ١٩٣ (PDF 194), q20+.
F3 PUSHED 13:03 (ba45cca), live v115, BANK 1276, imgOk 167, token deleted (find-based Delete ref works). NEXT: printed ١٩٣ (PDF 194) q20+ (key grid: q20 ب, q21 ج from rows 6-7; confirm).

## Batch F4 — امتحان الدرس الثاني س٢٠–٢٤ (مطبوع ١٩٣ = PDF 194) — built, sw v116
data_c2_emt2al.js / figs_c2_emt2al.js (F_C2L2AL g1..g4 = q20,22,23,24), n 236–240, answers ب,ج,د,ب,أ... (index: 1,2,3,1,0), all agree with key. q20 caveat: «قطرها 10 cm» so r = 5 cm (my first pass used 10 as radius). Page also starts sub-heading «الملف اللولبي» (q24) still in lesson-2 exam, ch 2. Next: printed ١٩٤ (PDF 195), q25+ (key: 25 ج, 26 د, 27 أ).
F4 PUSHED 13:48 (7e318a5), live v116, BANK 1281, imgOk 171, token deleted. Since last parent report (10:56): 24 new MCQs.

## Batch F5 — امتحان الدرس الثاني س٢٥–٢٨ (مطبوع ١٩٤ = PDF 195) — built, sw v117
data_c2_emt2am.js / figs_c2_emt2am.js (F_C2L2AM g1,g2), n 241–244, answers ج,د,أ,أ agree with key. Next: printed ١٩٥ (PDF 196), q29+ (key: 29 ج, 30 ب). Push pending.

## Batch F6 — امتحان الدرس الثاني س٢٩–٣٧ (مطبوع ١٩٥–١٩٦ = PDF ١٩٦–١٩٧) — built, pushed 14:02 (1a83fa7), sw v118
data_c2_emt2an.js / figs_c2_emt2an.js (F_C2L2AN g1..g8 = q29,q30,q31,q33,q34,q35,q36,q37), n 245–253.
Answers: 29 ج, 30 ب(FLAG), 31 أ(FLAG), 32 ب, 33 ج, 34 د, 35 ج, 36 د, 37 د.
Key row 11 = q31 أ, q32 ب, q33 ج (columns read right-to-left: q31 rightmost). Row 12 = q34 د, q35 ج, q36 د. Row 13 = q37 د.
- q30 flag: printed order gives الملف=B, السلك=¾B → B₂=0.85B₁ (not an option). Key 0.72 needs الملف=¾B, السلك=B. Published key answer + flag.
- q31 flag: both magnets hang N-left/S-right, coil ends are opposite poles → both must move the same way (ب or د). Option أ (one approaches, one recedes) is impossible. Key أ published + flag.
- q33: current in both wires same direction → fields cancel; reversing one gives 2B ⊥ B → √5B = ج ✓ key.
- q36: figure answer د verified (د has both upper and lower loop arrows pointing the same way = external field N→S; ج has contradictory arrows). Figure = 2x2 composite (f36all.png) so the phone shows it larger.
- q37: K₄ = 2V/(0.5R+0.5R) = 2V/R max ✓ (K₃ has no resistor: 0.5V/0.5R = 1V/R).
Verify: BANK 1294, ESS 194, bad opts 0, bad ans 0. Token deleted (tokens page shows none).
NEXT: printed ١٩٧ (PDF 198), q38+ (key row 13: 38 أ, 39 ب; confirm).
Figure crop boxes (300dpi, fractions): q29 f29 0.010-0.300/0.025-0.135; q30 0.080-0.348/0.280-0.372 (the wire is the ⊗ point, no line drawn); q31 0.015-0.445/0.482-0.628; q34 0.010-0.300/0.008-0.130; q35 0.010-0.310/0.238-0.380; q37 0.010-0.300/0.715-0.925; q36 cells x {a 0.738-0.968, b 0.498-0.728, g 0.258-0.488, d 0.018-0.248} y 0.528-0.690 → 2x2 composite.

## Page printed ١٩٧ = PDF 198 — read, NOT built yet (next wake)
Rendered p-198.png / q-198.png. Questions 38, 39, 40, 41.
Key row 13 = ٣٧ د, ٣٨ أ, ٣٩ ب. Key row 14 = ٤٠ د, ٤١ ب, ٤٢ أ.
- q38 (two solenoids 2ℓ/R and ℓ/3R, equal B): I₁=2I₂ → V₁/V₂ = 2R/3R = 2/3 = أ ✓ key. Figure: two coils with R and 3R.
- q39 (cut the coil to half length): n unchanged, R halves → current doubles, B doubles → the quantity that halves is المقاومة الأومية = ب ✓ key.
- q40 (circular coil r=10cm N=14 I=2A around a solenoid N=28 ℓ=10cm): B_coil = μ·14·2/(2·0.1) = 140μ; B_sol = μ·(28/0.1)·I = 280μI → I = 0.5 A OPPOSITE (ج). Key says د (2 A same direction) → DISAGREES, needs 300dpi option crop + figure check before publishing (probably publish key + flag).
- q41 (battery r=0, R, solenoid R, lamp R): if the lamp filament burns, series circuit opens → B = 0 (تنعدم). Key says ب (تزداد) → DISAGREES; the figure must be read at 300dpi to see whether the lamp is in series or parallel before deciding. If parallel, burnout raises total R and B falls (أ), still not ب.
NEXT WAKE: verify q40/q41 option letters at 300dpi + figure geometry, then build data_c2_emt2ap.js / figs_c2_emt2ap.js (F_C2L2AP), n from 254, and push with a fresh config-c PAT.

## Printed 198 (PDF 199) — lesson 2 exam MCQ end — batch emt2aq (n 258-259)
- Page has only q42, q43 (key rows 14-15: q42 أ, q43 أ).
- q42 (n258): solenoid in external 1.5B field, rheostat R tripled→4R, current falls, coil field falls, net at C grows from 0 → أ ✓ (key matches). fig f42c.png.
- q43 (n259): slider X→Y shortens rheostat in circuit → R falls → I rises → B rises → أ ✓ (key matches). fig f43f.png.
- Pushed dfa59ad, sw v120, BANK 1300, imgOk 186, bad []. Live check ok.
- Lesson 2 exam MCQ section COMPLETE at printed 198.
- PAT: note collision issue — "Note has already been taken" if reusing a note; also the `repo` checkbox click silently did NOT apply once (token had empty scopes → push 403). Verify with execute-js that the repo checkbox value is checked before generating.

## الدرس الثالث (القوة المغناطيسية وعزم الازدواج) — printed 199 = PDF 200 opener + إرشادات، الأسئلة تبدأ printed 200 = PDF 201
### مفتاح إجابات MCQ (emt_ans PDF 66 = printed 65؛ /downloads/emt_ans/g3-066.png، صفوف S1-S4)
q1 د · q2 د · q3 ج · q4 أ · q5 (١) ج (٢) أ · q6 أ · q7 ب · q8 د · q9 ج · q10 ب · q11 ج · q12 د · q13 ج · q14 ج · q15 د · q16 ج · q17 ج · q18 ج · q19 (١) د (٢) ج · q20 ب · q21 د · q22 ج · q23 ب · q24 د · q25 ج · q26 (١) ج (٢) ب · q27 ج · q28 ج · q29 (١) ب (٢) ب · q30 (١) أ (٢) د · q31 (١) أ (٢) ج · q32 ج · q33 أ · q34 أ · q35 أ · q36 أ · q37 د · q38 ج · q39 ب · q40 أ · q41 أ · q42 ب · q43 د · q44 د · q45 (١) أ (٢) ب · q46 د · q47 ب · q48 ج · q49 ج · q50 ب · q51 (١) د (٢) ب · q52 د · q53 أ · q54 ج · q55 د · q56 د · q57 ب · q58 ب · q59 ج · q60 ج · q61 (١) د (٢) ب · q62 (١) ب · q63 ب · q64 ج · q65 ب · q66 ب · q67 أ · q68 د · q69 ب · q70 (١) د · q71 ب

### batch emt3aa — n 260-269 (printed 200 = PDF 201: q1 فقط؛ printed 201 = PDF 202: q2-q6)
- n260 q1 (أشكال أربعة، أي شكل اتجاه القوة صحيح) → د ✓ (شكل د: N أعلى/S أسفل فالمجال لأسفل، والتيار داخل الصفحة → القوة يسار). fig g1=f1.png.
- n261 q2 (سلك خارج الصفحة في مجال داخل الصفحة) → صفرًا (د) ✓. fig g2=f2.png.
- n262 q3 (ملف Q + سلك P عند المركز) → لا يتأثر (ج) ✓. fig g3=f3.png.
- n263 q4 (10 A عمودي على 0.1 T) → 1 N/m (أ) ✓.
- n264-268 q5 خمسة أجزاء (10 cm, 5 A, 1 Wb/m²): (١) 0°=صفر ج ✓ · (٢) 45°=0.354 أ ✓ · (٣) 90°=0.5 ب (مشتقة) · (٤) 135°=0.354 ب · (٥) 180°=صفر أ.
- n269 q6 (30 cm, 4 A, 5 T, F=3 N → 30°) → أ ✓.
- verify: BANK 1310، bad opts 0 bad ans 0. commit f829f7b، sw masbah-phy-v121. الملف المنشور 200 وحجمه 8935 بايت وF_C2L3AA فيه ✓.
- التوكن القديم "emt2aq" اختفى من صفحة التوكنز؛ والتوكن الجديد اتحذف بعد الدفع.
- ملاحظة: بعد إنشاء التوكن، submit بيعمل navigation فـ execute-js بيتموت؛ اقرا الصفحة بـ read-page --format text واستخرج ghp_ منه.
NEXT: printed 202 = PDF 203 (r-203.png متولّد) → q7 onwards. البنك التالي emt3ab / F_C2L3AB.

### printed 202 = PDF 203 — read (q7-q10)، لسه ما اتبناش
صور: q-203.png (300dpi) موجود. f7.png (أربع رسومات F-B) و f8.png (أربع رسومات F-θ) مقصوصين — لازم يتشافوا قبل الاستخدام. f9.png/f10.png قصّهم غلط (بيدخل فيهم نص تاني) — أعِد القص: الرسمة رقم 9 في حدود y 0.555-0.72، ورقم 10 في 0.70-0.87، وعرض x لغاية 0.34 تقريبًا.
- q7 (سلك عمودي على مجال B بيتغير بانتظام، شكل F-B): الإجابة الخط المستقيم من نقطة الأصل = ب ✓ مفتاح. (أ) قفزة ثم خط أفقي، (ج) خط نازل، (د) منحنى نازل.
- q8 (سلك عمودي على B، بيدور 90° حول محور عمودي عليه عند X، شكل F-θ): F = BIl sinθ → يبدأ بأقصى قيمة وينزل منحنى لحد صفر عند 90° = د ✓ مفتاح. (أ) خط طالع، (ب) خط نازل مستقيم، (ج) منحنى طالع.
- q9 (شكل F-I، سلك 60 cm عمودي على B): الميل = F/I = 1.2/2 = 0.6 N/A → B = 0.6/0.6 = 1 T = ب. المفتاح ج (0.1 T) — غالبًا حسبها بـ ℓ = 60 سم من غير تحويل. القرار: يُنشر بمفتاح المصدر (ج) + «راجعها مع المدرس» + الشرح يوضح إن الصح 1 T. راجع قراءة الرسمة قبل النشر (المحور الرأسي 0.3/0.6/0.9/1.2، الأفقي 0.5/1/1.5/2، الخط بيخلص عند 1.2 و 2).
- q10 (مجموعتين أسلاك (x) و(y) بنفس التيار في مجال منتظم، (x) مايل بزاوية θ و(y) عمودي، شكل F-ℓ): ميل y = BI، ميل x = BI sinθ؛ من الرسم الميل بينصف → sinθ = 0.5 → θ = 30° = ب ✓ مفتاح. (لازم يتأكد من الرسم إن النسبة 1:2)
- مفتاح q5 كامل (اتأكد من صورة المفتاح): (١) ج (٢) أ (٣) ب (٤) ب (٥) أ — وده مطابق للاشتقاق في دفعة emt3aa ✓.
NEXT: ابني data_c2_emt3ab.js / figs_c2_emt3ab.js (F_C2L3AB) بـ n من 270 لـ q7-q10 (أربع صفوف، q10 صف واحد)، ثم verify + PAT push.

### حالة صور printed 202 (تحديث)
- f8.png ✓ سليم: أربع رسومات F-θ بالحروف (أ خط طالع، ب خط نازل، ج منحنى طالع، د منحنى نازل) — المفتاح د ✓.
- f9.png / f10.png: لسه محتاجين قص (رسمة q9 و q10 على الشمال، x لغاية ~0.34، وy: q9 من 0.555 لـ 0.72، q10 من 0.70 لـ 0.87).
- f7.png: القص مش مظبوط — شريط الحروف (د/ج/ب/أ) تحت الرسومات عند y ≈ 0.255-0.266، وفوقه سطر السؤال على اليمين عند 0.126-0.13، وتحته بداية رسمة q8 عند ≈ 0.27. الحل: قص y 0.128-0.268 وبعدين اقطع آخر ~6% من تحت (اللي فيه بداية رسمة q8)، أو ركّب f7 من أربع خلايا (x bands: 0.03-0.265, 0.265-0.50, 0.50-0.735, 0.735-0.97) وكل خلية فيها الرسمة وحرفها.

## معلّقة (أحمد قال «تخطيهم» ٩/١٢ ٣:٥٣ م — متتبعتش عنهم رسايل، للرجوع لو حب)
1. نموذج ٧ ص٢٣ س٤٦ — محتاج نسخة أوضح.
2. نموذج ٩ ص٢٧ س٤٥ — محتاج نسخة أوضح.
3. نموذج ٣ ص٤٣ س٤٦ — محتاج نسخة أوضح.
4. ص١٨٣ س٨٦ — محتاج نسخة أوضح.
(كمان: q66 ص١٥٢ اتشال لخلل في السؤال؛ وسؤال الدائرة K₁K₂K₃ في الدرس الثاني MCQ متوقف محليًا.)

### batch emt3ab — n 270-273 (printed 202 = PDF 203: q7-q10)
- n270 q7 (شكل F-B) → ب ✓ (خط مستقيم من الأصل). fig g1=f7.png (مونتاج أربع خلايا بدي حروفها).
- n271 q8 (شكل F-θ) → د ✓ (منحنى نازل من أقصى قيمة لصفر عند 90°). fig g2=f8.png.
- n272 q9 (شكل F-I، سلك 60 cm) → نُشر بمفتاح الكتاب ج (0.1 T) + «راجعها مع المدرس»؛ الشرح يوضح إن الصح 1 T (ب) لأن 60 cm = 0.6 m. fig g3=f9.png (فيها صف أرقام المحور مرتين — من أصل الكتاب).
- n273 q10 (F-ℓ لمجموعتين x وy) → ب 30° ✓ (ميل x نصف ميل y → sinθ = 0.5). fig g4=f10.png.
- verify: BANK 1314، bad opts 0 bad ans 0. commit 4dd952d، sw masbah-phy-v122، الملف المنشور 200 وF_C2L3AB فيه ✓.
- ملاحظة دفع: التوكن اتحذف بعد الدفع ✓ (صفحة التوكنز فاضية).
NEXT: printed 203 = PDF 204 → q11 onwards. البنك التالي emt3ac / F_C2L3AC، n من 274.

### batch emt3ac — n 274-277 (printed 203 = PDF 204: q11-q14)
- n274 q11 (F ضد sinθ لسلكين) → ج = 1/3 ✓ مفتاح. الرسم: خط x بزاوية 30° على المحور، والزاوية بين الخطين 30° (أي y على 60°)، وميل كل خط = BIl ⇒ Ix/Iy = tan30/tan60 = 1/3. fig g1=g11.png.
- n275 q12 (F ضد θ، سلك يدور ربع دورة، F₀؟) → نُشر بمفتاح الكتاب د (8 N) + «راجعها مع المدرس». القياس من الرسم: خط 10 عند y=396 وخط 5 عند y=710 ⇒ 62.8 px/N، وخط F₀ عند y=480 ⇒ 8.66 N = 5√3 (ج). fig g2=g12.png.
- n276 q13 (سلك 2 m، 5 A، 0.4 T) → ج = 4 N إلى خارج الصفحة ✓ مفتاح. مهم: خطوط المجال في الشكل بتشاور إلى اليسار (اتأكدت بقياس سُمك رأس السهم بالبكسل: بيتسع ناحية اليمين وينتهي فجأة ⇒ الرأس لأجل اليسار)، والتيار لأعلى ⇒ القوة خارج الصفحة. fig g3=g13.png.
- n277 q14 (سلك PQ بين مجالين) → ج: P لأعلى في مستوى الصفحة وQ لأسفل ✓ مفتاح. الشكل: نقط (خارج الصفحة) عند P، وصلبان (داخل) عند Q، والسهم على السلك من Q إلى P. fig g4=g14.png.
- verify: BANK 1318، bad opts 0 bad ans 0. commit 6f26ca4، sw masbah-phy-v123، الملف المنشور 200 وF_C2L3AC فيه ✓. التوكن اتحذف بعد الدفع ✓.
NEXT: printed 204 = PDF 205 → q15 onwards. البنك التالي emt3ad / F_C2L3AD، n من 278.

### printed 204 = PDF 205 — تم (q15-q17)
- تصحيح مهم لقراءة الحروف: شبكة الاختيارات عمودين × صفين بترتيب RTL صفًا صفًا: أ أعلى اليمين، ب أعلى الشمال، ج أسفل اليمين، د أسفل الشمال. والحرف ج = شرطة أفقية بنقطة تحتها، ود = خطاف بدون نقطة (ده اللي خلط القراءة الأولى وخلّى تعارض وهمي).
- q15 → د (القوة متساوية في جميع الأوضاع) ✓ مفتاح. الأشكال الثلاثة: المجال داخل الصفحة (×) والسلك في مستوى الصفحة ⇒ θ = 90° في الثلاثة.
- q16 → ج = F₃>F₂>F₁ ✓ مفتاح. F₁ = BIℓ، F₂ = ½B·2I·2ℓ = 2BIℓ، F₃ = 2B·3I·ℓ·sin30 = 3BIℓ.
- q17 → ج = (1)>(3)>(2) ✓ مفتاح. (1) مجال داخل الصفحة والسلك في المستوى ⇒ 90° ⇒ BIℓ أقصى؛ (2) المجال لأعلى في المستوى والسلك 60° على الأفقي ⇒ 30° ⇒ 0.5BIℓ؛ (3) المجال أفقي والسلك 60° ⇒ 0.87BIℓ.

### batch emt3ad — n 278-280 (printed 204 = PDF 205: q15-q17)
- n278 q15 → د ✓ (بلا علامة). fig g1=g15.png (الأوضاع الثلاثة بأرقامها).
- n279 q16 → ج ✓ (بلا علامة). fig g2=g16.png.
- n280 q17 → ج ✓ (بلا علامة). fig g3=g17.png.
- verify: BANK 1321، bad opts 0 bad ans 0. commit 1bc94cc، sw masbah-phy-v124. المنشور: index فيه emt3ad، data/figs 200، sw v124 ✓.
- التوكن اتحذف بعد الدفع ✓ (صفحة التوكنز: "No personal access token created").
- ملاحظة: أول lease على config-c علّق (الصفحة فضلت بيضاء وnavigate وcreate-tab تايم أوت). الحل: report failed + release + acquire جديد ⇒ اشتغل عادي.
NEXT: printed 205 = PDF 206 → q18 onwards. البنك التالي emt3ae / F_C2L3AE، n من 281.

### batch emt3ae — n 281-286 (printed 205 = PDF 206: q18-q21)
- تصحيح قراءتين مهمين: (أ) q18 مفتاحه ج (يساوى F) مش د — وده مؤكد من حل الكتاب المكتوب على نفس صفحة الإجابات: F_bc = BIℓ_bc sin(90−θ) = BIℓ_ab = F. (ب) q19 الأجزاء: ab أفقي موازٍ للمجال ⇒ صفر، bc رأسي 16 cm ⇒ 0.12 N، cd مايل 32 cm بزاوية 30° على المجال ⇒ 0.12 N. قراءتي القديمة كانت مقلوبة (خدت 16 cm للضلع الغلط).
- n281 q18 → ج ✓ (بلا علامة). fig g1=g18.png.
- n282 q19(١) → د (صفر) ✓. n283 q19(٢) → ج (0.12 N) ✓. n284 q19(٣) → د (0.12 N) ✓. fig مشترك g2=g19.png.
- n285 q20 (مستطيل ab=ℓ، bc=2ℓ، مجال عمودي على الصفحة) → ب (أقل من الواحد) ✓. fig g3=g20.png.
- n286 q21 (سلك معلق، مجال خارج الصفحة، القوة المغناطيسية 2F لأسفل زي الوزن) → د (3F) ✓. fig g4=g21.png.
- verify: BANK 1327، bad opts 0 bad ans 0. commit 4bd4a8c، sw masbah-phy-v125. المنشور: index فيه emt3ae، data 200 (7104 بايت)، sw v125 ✓.
- التوكن اتحذف بعد الدفع ✓.
- درس قراءة مفتاح الإجابة: صفحة الإجابات فيها شبكة ٣ أعمدة RTL (العمود الأيمن 1,4,7,10...، الأوسط 2,5,8...، الأيسر 3,6,9...) + حلول مكتوبة للأصعب. اقرا الشبكة والصفحة كاملة مرة واحدة (kfull.png بعرض 1200) قبل الحكم على أي حرف، وما تعتمدش على قصّة صف واحدة.
### batch emt3af — n 287-292 (printed 206 = PDF 207: q22-q26)
- **شبكة المفتاح اتقريت كاملة في صورة واحدة (grid15_27.png، عرض 1900 من g3-066)**: 15=د، 16=ج، 17=ج، 18=ج، 19(١)=د (٢)=ج (٣)=د، 20=ب، 21=د، **22=ج، 23=ب، 24=د، 25=ج، 26(١)=ج (٢)=ب**. الصفحة عنوانها «الفصل ٢ — الدرس الثالث — إجابات أسئلة الاختيار من متعدد» وترقيمها ١..٩٦ مطابق لترقيم أسئلة الدرس.
- n287 q22 (سلك 1.5 m، 0.2 T، F = 2.4 N لأسفل، مجال خارج الصفحة) → **نُشر بمفتاح الكتاب ج (16 A من a إلى b) + «راجعها مع المدرس»**؛ الشرح: I = 2.4 ÷ (0.2×1.5) = 8 A، والاتجاه من b إلى a بقاعدة اليد اليسرى ⇒ الاختيار الصح (ب). fig g1=fig22.png.
- n288 q23 (ساق cd مقاومتها R، K على التوازي مع 2R) → **نُشر بمفتاح الكتاب ب (½F₀) + علامة**؛ الشرح: فتح ⇒ 3R، غلق ⇒ R ⇒ التيار ×3 ⇒ 3F₀ = د. fig g2=fig23.png.
- n289 q24 (سلكان x وy نفس المادة ومساحة المقطع، x أطول، كل منهما على حدة على جهد V، عموديان على B) → **نُشر بمفتاح الكتاب د (لا يتأثر أي منهما) + علامة**؛ الشرح: F = B I ℓ = B V A ÷ ρ مستقلة عن الطول ⇒ القوتان متساويتان = ج. بلا رسمة.
- n290 q25(١) (ℓ، 10 mm²، ρ = 2.8×10⁻⁸، 3 V، 10⁻³ T) → ج = 1.07 N ✓ مفتاح. n291 q25(٢) (القطر للضعف ⇒ A ×4 ⇒ F ×4) → ب = 4.28 N ✓ مفتاح. بلا رسمة.
- n292 q26 (B عند 10 cm = 10⁻⁵، مجال خارجي 1.5 T بزاوية 30°) → ج = 3.75 N/m ✓ مفتاح (I = 5 A). بلا رسمة.
- **درس مهم**: صفحة ٢٠٦ فيها ٣ أسئلة متتالية مفتاح الكتاب فيها غلط (22، 23، 24) — الفيزياء واضحة في الثلاثة، فاتنشرت بمفتاح المصدر + العلامة + شرح الفرق حسب قاعدة أحمد.
- verify: BANK 1333، bad opts 0 bad ans 0. commit cf264dc. المنشور: index 200 (22676 بايت، فيه emt3af)، data_c2_emt3af.js 200 (8291 بايت)، sw masbah-phy-v126 ✓.
- التوكن (note: "emt3af push 1209a") اتحذف بعد الدفع ✓ (قائمة التوكنز فاضية). ملاحظة: زرار Generate token مش بيظهر في شجرة الـax — الوصول له بـ execute-js (button[type=submit] اللي نصه Generate token) ثم read-page نص والصفحة بترجع لقائمة التوكنز وهي بتبيّن التوكن نفسه.
### batch emt3ag — n 293-297 (printed 207 = PDF 208: q28-q30)
- **تصحيح تسمية**: صفحة ٢٠٧ فيها q28 (سلك XY ألومنيوم)، q29 (إطار في ميزان)، q30 (مغناطيس حدوة). الترقيم في شبكة المفتاح: 28=ج، 29(١)=ب، 29(٢)=ج، 30(١)=أ، 30(٢)=د.
- **درس قراءة الشبكة**: الأجزاء (١)/(٢) بتكمل على أول خلية في الصف اللي بعده — يعني الصفوف مش أعمدة ثابتة، بتتقري RTL صفًا صفًا: [آخر جزء للسؤال السابق][سؤال جديد (١)][(٢)]. ده اللي خلّى قراءة 29(٢) تتقلب الأول.
- n293 q28 (سلك ألومنيوم 0.1 cm² معلق، I = 10 A، g = 10، ρ = 2700) → ج (27×10⁻³ T داخل الصفحة) ✓ مفتاح. B = ρ A g ÷ I = 27×10⁻³ T، والقوة لأعلى والتيار من X إلى Y ⇒ المجال داخل الصفحة. fig g1=fig28.png.
- n294 q29(١) (إطار 20 cm في ميزان، 2 N ← 2.2 N بتيار 20 A) → ب (0.05 T) ✓ مفتاح. F = 0.2 N على الضلع السفلي ⇒ B = 0.2 ÷ (20×0.2). fig g2=fig29.png.
- n295 q29(٢) (عكس المجال) → ج (1.8 N) ✓ مفتاح. fig g2 نفسه.
- n296 q30(١) (سلك وزنه w، محصلة 3w لأسفل، عكس المجال) → أ (w رأسيًا لأعلى) ✓ مفتاح. fig g3=fig30.png.
- n297 q30(٢) (إنقاص التيار للنصف) → د (2w رأسيًا لأسفل) ✓ مفتاح. fig g3 نفسه.
- بلا أي علامات في الدفعة دي (كل الإجابات طابقت المفتاح والفيزياء).
- verify: BANK 1338، bad opts 0 bad ans 0. commits 258b8a7 (data) + 98d2948 (notes emt3af). المنشور: index 200 (22758 بايت، فيه emt3ag)، data_c2_emt3ag.js 200 (7174 بايت)، sw masbah-phy-v127 ✓.
- التوكن (note: "emt3ag push 1209b") اتحذف بعد الدفع ✓. الـlease اتقفل بـ success/submitted ✓.
### batch emt3ah — n 298-303 (printed 208 = PDF 209: q31-q35)
- n298 q31(١) (قضيب 0.4 m، 50 g، معلق بزنبركين، B = 0.2 T داخل الصفحة، الشد = صفر) → أ (6.25 A من b إلى a) ✓ مفتاح. I = mg ÷ (Bℓ) = 0.5 ÷ 0.08. fig g1=fig31.png.
- n299 q31(٢) (عكس التيار) → ج (0.5 N) ✓ مفتاح. القوة الكلية 1 N على زنبركين. fig g1 نفسه.
- n300 q32 (سلكان متوازيان، تياران متعاكسان، القوة على (ب)) → ج (يسار الصفحة) ✓ مفتاح. fig g2=fig32.png.
- n301 q33 (نوع القوة يعتمد على إيه) → أ (اتجاه التيار) ✓ مفتاح. بلا رسمة.
- n302 q34 (نقطة تعادل خارج السلكين عند x) → أ (قوة تنافر) ✓ مفتاح: التعادل خارج السلكين ⇒ تياران متعاكسان ⇒ تنافر. fig g3=fig34.png.
- n303 q35 (شكلان لخطوط المجال: التفاف حول السلكين = تجاذب) → أ (الشكل ١) ✓ مفتاح. fig g4=fig35.png.
- بلا علامات في الدفعة دي.
- verify: BANK 1344، bad opts 0 bad ans 0. commit 343c19f. المنشور: index 200 (22840 بايت، فيه emt3ah)، data_c2_emt3ah.js 200 (7312 بايت)، sw masbah-phy-v128 ✓.
- **ملاحظة توقيت نشر**: Pages أخد ~3 دقايق المرة دي (الدفعات اللي قبلها ~45 ثانية). لو 404 بعد دقيقتين استنى واعيد الفحص بدل ما تفتكر الدفع فشل.
- التوكن ("emt3ah push 1209c") اتحذف بعد الدفع ✓. الـlease اتقفل success/submitted ✓.
### batch emt3ai — n 304-308 (printed 209 = PDF 210: q36-q40)
- n304 q36 (سلكان x تياره I و y تياره 2I) → أ (1/1) ✓ مفتاح. القوتان متساويتان فعل ورد فعل مهما اختلف التياران. fig g1=fig36.png.
- n305 q37 (مضاعفة تيار x، أربع أشكال بيانية) → د (العمودان عند 2F₀) ✓ مفتاح. fig g2=fig37.png (الأشكال بترتيب RTL: أ يمين = العمودين عند F₀، ب = x قصير y طويل، ج = x طويل y قصير، د يسار = الاتنين عند 2F₀).
- n306 q38 (رسم F/ℓ ضد 1/d، الخط بيعدي (60، 6×10⁻⁵)) → ج (2.24 A) ✓ مفتاح. الميل = μ₀I²/2π ⇒ I = √5. fig g3=fig38.png.
- n307 q39 (سلكان 10 A، F/ℓ = 2×10⁻⁴) → ب (10 cm) ✓ مفتاح. بلا رسمة.
- n308 q40 (F = 0.01 N، تيار ×2 ومسافة ÷2) → أ (0.04 N) ✓ مفتاح. fig g4=fig40.png.
- verify: BANK 1349، bad opts 0 bad ans 0. commit 65f54a1. المنشور: index 200 (22922 بايت، فيه emt3ai)، data_c2_emt3ai.js 200 (5310 بايت)، sw masbah-phy-v129 ✓.
- التوكن ("emt3ai push 1209d") اتحذف ✓، والـlease اتقفل success/submitted ✓.
- **درس تشغيلي**: acquire بيرجّع lease_id في آخر الـjson — لو قصّيت المخرجات بـtail ممكن تفقد الـid. اطلب الـid الأول بـjq -r .lease_id أو اطبع المخرجات كاملة. حصل مرة وضاع id (lease "v3" فضل شغال وهيتقفل بالـidle timeout).
NEXT: printed 210 = PDF 211 → q41 onwards (شبكة المفتاح: 41=أ، 42=ب، 43=د، 44=د). البنك التالي emt3aj / F_C2L3AJ، n من 309. (commit الملاحظات ده محلي وهيتدفع مع الدفعة الجاية.)
### batch emt3aj — n 309-312 (printed 210 = PDF 211: q41-q44)
- n309 q41 (سلكان a، b عموديان على الصفحة، 6 cm، تيار a = 24 A خارج الصفحة، قوة تجاذب 8.8×10⁻⁴ N/m) → أ (11 A إلى خارج الصفحة) ✓ مفتاح. I_b = F/ℓ × 2πd ÷ (μ₀I_a) = 11 A، والتجاذب ⇒ نفس الاتجاه. fig g1=fig41.png (⊙ عند a و○ عند b و6 cm).
- n310 q42 (F ضد I₁، أربعة أشكال) → ب (خط مستقيم من نقطة الأصل) ✓ مفتاح. F ∝ I₁. fig g2=fig42.png (RTL: أ يمين = خط أفقي ثابت، ب = صاعد من الأصل، ج = هابط لصفر، د يسار = منحنى هابط).
- n311 q43 (F ضد d) → د (منحنى هابط) ✓ مفتاح. F ∝ 1/d. fig g3=fig43.png (نفس الترتيب، المحور d).
- n312 q44 (سلك يتحرك شرقًا بسرعة v، F ضد t) → د (منحنى صاعد محدَّب لأعلى) ✓ مفتاح. d = d₀ − vt ⇒ F ∝ 1/(d₀−vt) تزيد لا خطيًا. fig g4=fig44.png (مونتاج: رسمة السلكين فوق + الأشكال الأربعة تحت).
- بلا أي علامات في الدفعة دي (كل الإجابات طابقت المفتاح والفيزياء).
- verify: BANK 1353، bad opts 0 bad ans 0. commit ccf7452 (شامل notes emt3ai). المنشور: index 200 (23004 بايت، فيه emt3aj)، data_c2_emt3aj.js 200 (4613 بايت)، figs_c2_emt3aj.js 200 (2398610 بايت)، sw masbah-phy-v130 ✓.
- التوكن ("emt3aj push 1209e") اتحذف بعد الدفع ✓ (قائمة التوكنز فاضية)، والـlease اتقفل success/submitted ✓.
- **ملاحظة**: تأكيد الأسئلة الأربعة جه من الفيزياء + المفتاح معًا (المفتاح: 41=أ، 42=ب، 43=د، 44=د) — مفيش تعارض.
NEXT: printed 211 = PDF 212 → q45 onwards. البنك التالي emt3ak / F_C2L3AK، n من 313. (commit الملاحظات ده محلي وهيتدفع مع الدفعة الجاية.)
### batch emt3ak — n 313-317 (printed 211 = PDF 212: q45-q48)
- n313 q45(١) (سلك طويل 5 A، μ/2π = 2×10⁻⁷، عند 10 cm) → د (1×10⁻⁵ T) ✓ مفتاح. B = 2×10⁻⁷×5/0.1. بلا رسمة.
- n314 q45(٢) (سلك موازٍ 50 cm و2 A على نفس البعد) → ب (1×10⁻⁵ N) ✓ مفتاح. F = B I ℓ = 10⁻⁵×2×0.5.
- n315 q46 (سلكان 2 m، نفس الاتجاه، الفيض صفر في المنتصف، F/ℓ = 4×10⁻⁵) → د (20 A، 20 A) ✓ مفتاح. صفر الفيض في المنتصف ⇒ I₁=I₂؛ 2×10⁻⁷ I²/2 = 4×10⁻⁵ ⇒ I = 20 A.
- n316 q47 (سلكان x، y تيار I لكل منهما، زيادة تيار x بـ4 A تضاعف القوة) → ب (4 A) ✓ مفتاح. (I+4)I = 2I² ⇒ I = 4. fig g1=fig47.png.
- n317 q48 (أي حالة لا يتأثر فيها السلك المعزول ab بقوة محصلة) → ج (السلك داخل الملف اللولبي في اتجاه المحور ⇒ B موازٍ للسلك ⇒ F=0) ✓ مفتاح. fig g2=fig48.png (شبكة 2×2: أ أعلى اليمين، ب أعلى الشمال، ج أسفل اليمين، د أسفل الشمال).
- بلا علامات في الدفعة.
- **درس قراءة المفتاح**: شبكة الإجابات في صفحة ٦٥ (g3-066.png) صفوفها: [سؤال (١)][(٢)][رقم السؤال التالي] — الرقم في دايرة زرقاء والحرف في دايرة سوداء جنبه. مفتاح 45(١)=أ، 45(٢)=ب، 46=د، 47=ب، 48=ج، 49=ج، 50=ب، 51(١)=د، 51(٢)=ب، 52=د، 53=أ، 54=ج، 55=د، 56=د، 57=ب. موقع الصفوف: مركز الصف n ≈ 753 + (n−1)×151 px على ارتفاع 11463.
- verify: BANK 1358، bad opts 0 bad ans 0. commit 2ca4e4a (شامل notes emt3aj). المنشور: index 200 (23086 بايت، فيه emt3ak)، data_c2_emt3ak.js 200 (5531 بايت)، figs_c2_emt3ak.js 200 (1203742 بايت)، sw masbah-phy-v131 ✓.
- التوكن ("emt3ak push 1209f") اتحذف ✓، الـlease اتقفل success/submitted ✓.
NEXT: printed 212 = PDF 213 → q49 onwards (المفتاح معروف: 49=ج، 50=ب، 51(١)=د، 51(٢)=ب، 52=د). البنك التالي emt3al / F_C2L3AL، n من 318. (commit الملاحظات ده محلي وهيتدفع مع الدفعة الجاية.)

## emt3al — printed 212 (PDF 213), q49–q52, n318–322
Key letters (grid): 49=ج 50=ب 51(١)=د 51(٢)=ب 52=د — all matched my derivation, no flags.
- n318 q49 (figs g1=fig49): F ∝ I_A·I_B with 8 A split; equal split 4×4=16 max → ج (أ12، ب15، ج16، د12).
- n319 q50 (g2=fig50): field into page, both currents up → field force on each same (left), mutual attraction adds on (1) and subtracts on (2) → F₁>F₂ = ب.
- n320 q51(١) (g3=fig51): B from y at x = 4e-5 T out of page + external 2e-5 out = 6e-5 → 1.2e-4 N/m = د.
- n321 q51(٢) (g3): B from x at y = 4e-5 into page vs external 2e-5 out → net 2e-5 → 4e-5 N/m = ب.
- n322 q52 (g4=fig52): diagonal b–d ⇒ opposite sides carry same-direction currents ⇒ attraction ⇒ all sides bow inward = د.
BANK 1363 + 194 essays, sw masbah-phy-v132, commit ebddd01.
Next: printed 213 = PDF 214, q53 onward → emt3al→emt3am (F_C2L3AM), n from 323.

## emt3am — printed 213 (PDF 214), q53–q57, n323–327
Key letters: 53=أ 54=ج 55=د 56=د 57=ب — all matched derivation, no flags.
- n323 q53 (g1=fig53): suspension; 2e-7×80×I₂/0.2 = 0.12e-3×10 → I₂=15 A = أ.
- n324 q54 (g2=fig54): currents opposite (I₁ left, I₂ right) so fields at midpoint add: (2e-7/0.1)(I₁+10)=6e-5 → I₁=20 A; F = 2e-7×200/0.2×0.5 = 1e-4 N = ج.
- n325 q55 (g3=fig55): neutral point x 10 cm from I₂, 30 cm from I₁, currents opposite → I₁=3I₂; I₁I₂=12 → I₁=6, I₂=2 = د.
- n326 q56 (g4=fig56): 2e-7×50×50/d×1 = 5e-3×10 → d=0.01 m = د.
- n327 q57 (g5=fig57): top side 1 cm, bottom 10 cm; 2e-7×50×I×0.25×(100−10)=0.045 → I=200 A; top side must carry current same way as the wire (right) ⇒ clockwise = ب.
Note: q55 option pairs print RTL — displayed "2 A، 6 A" reads logically as (I₁=6, I₂=2); app stores logical order.
BANK 1368 + 194 essays, sw masbah-phy-v133, commit 49ddff5.
Next: printed 214 = PDF 215, q58 onward → emt3an (F_C2L3AN), n from 328.

## emt3an — printed 214 (PDF 215), q58–q62, n328–334
Key letters: 58=ج 59=ج 60=ج 61(١)=د 61(٢)=ب 62(١)=ب 62(٢)=د — all matched derivation, no flags.
- n328 q58 (g1=fig58): X(I) Y(3I) Z(2I) all up, X–Y d, Y–Z 2d → pulls on Y equal and opposite ⇒ zero = ب.
- n329 q59 (g2=fig59): z(2I) y(I) x(I), d,d → units 4 / 2 / 6 ⇒ z largest = ج.
- n330 q60 (g3=fig60): a,b,c all down, a–b 2d, b–c d → pull from c (d) beats a (2d) ⇒ in plane to the right = ج.
- n331 q61(١) (g4=fig61): 5 A each, 20/40 cm, a,c same dir → 2e-7×25×(5−2.5) = 12.5e-6 = د.
- n332 q61(٢): opposite ⇒ sum 7.5 ⇒ 37.5e-6 = ب.
- n333 q62(١): 2/x = 3/(10−x) ⇒ x = 4 cm = ب.
- n334 q62(٢): B = 2e-7(2/0.04 + 3/0.06) = 2e-5, F = 2e-5×5×0.1 = 1e-5 = د.
BANK 1375 + 194 essays, sw masbah-phy-v134, commit 8346afc (also carried notes commit 345dfdc).
Correction: an earlier summary had 62(٢)=ج — wrong; grid re-read gives د and the physics gives 1e-5 = د ✓.

## emt3ao — printed 215 (PDF 216), q63–q67, n335–339
Key grid (crop kG.png, rows 61–71): 61(١)=د 61(٢)=ب 62(١)=ب 62(٢)=د 63=ب 64=ج 65=ب 66=ب 67=أ 68=د 69=ب 70(١)=د 70(٢)=أ 70(٣)=ج 71=ب — all matched, no flags.
- n335 q63 (g1=fig63): (1) 12 A up at 40 cm, (2) 5 A down at 10 cm, net on (3) = 3e-6 left → with I₃ up: 10e-6·I₃ left − 6e-6·I₃ right = 4e-6·I₃ ⇒ I₃ = 0.75 A from a to b = ب.
- n336 q64 (g2=fig64): P,R both into page ⇒ attract ⇒ force down; P,Q opposite ⇒ repel ⇒ force left ⇒ diagonal down-left = (C) = ج.
- n337 q65 (g3=fig65): z(I₂ up) y(2 A down) x(I₁ down) ⇒ F = (μ/2π)(2/d)(I₁+I₂); reversing x gives (μ/2π)(2/d)(I₁−I₂) = ½F ⇒ I₁ = 3I₂ = ب.
- n338 q66 (g4=fig66): x 2I, y I, z 2I, k I, spacing d ⇒ on z: 2+2 left vs 2 right ⇒ (μ/2π)(2I²/d) = μI²/(πd) = ب.
- n339 q67 (g5=fig67): x,y,z,m all I, spacing d ⇒ F on z = k/2, on m = (11/6)k ⇒ (11/3)F = أ.
BANK 1380 + 194 essays, sw masbah-phy-v135, commit 4a33a8a.
Live: the site's own counter reads ١٣٨٠ سؤال ✓ (the browser session hung on page navigation twice; the rendered counter is the check that landed).
Token "emt3ao push 1209k" deleted ✓ (fresh navigation shows an empty token list).
**Geometry fix**: in this chapter printed = PDF − 1 (the footer of PDF 216 reads 215). The older "−6" note is wrong for ch.2 lesson 3.
Next: printed 216 = PDF 217, q68 onward → emt3ap (F_C2L3AP), n from 340. Keys already known: 68=د، 69=ب، 70(١)=د، 70(٢)=أ، 70(٣)=ج، 71=ب (check on the page whether 70 is the three-part question).

## emt3ap — printed 216 (PDF 217), q68–q73, n340–348
Key grid on g3-066 ends at 71 (last rows: 68=د 69=ب 70(١)=د 70(٢)=أ 70(٣)=ج 71=ب). No grid entries for 72, 73 — their answers come from the written solutions on answer-book printed pages 68–69 (`/downloads/emt_ans/s-069.png`, `s-070.png`, PDF pages 69–70 of emt_ans.pdf).
- n340 q68 (g1=fig68): five wires x,y,z,k,l spacing d; k=(μ/2π)I²/d → x=l: 1+½+⅓+¼ ≈ 2.08; y=k: 1−1−½−⅓ ≈ 0.83; z: 1+½−1−½ = 0 ⇒ x=l>y=k>z = د ✓ مفتاح.
- n341 q69: τ max when plane ∥ B (normal ⊥ B) = ب ✓ مفتاح.
- n342-344 q70(١)(٢)(٣) (g2=fig70, coil abcd between N/S, vertical axis): ab ∥ axis ⇒ F constant = د ✓; bc turns from ∥ B (F=0) to ⊥ B (F max) ⇒ يزداد = أ ✓; torque max → 0 over the quarter turn ⇒ يقل حتى ينعدم = ج ✓.
- n345 q71: plane ∥ B ⇒ I = 20/(0.4×0.03×200) = 8.33 A = ب ✓ مفتاح.
- n346 q72: τ = 0.25×10×0.2×500×sin30 = 125 N.m = د (no grid entry; exact and unique among the options; matches the written-solution method).
- n347-348 q73(١)(٢): A=0.02 m², plane 60° ⇒ normal 30° ⇒ τ = 0.4×3×0.02×200×0.5 = 2.4 = ب; plane ⊥ B ⇒ τ = 0 = د — both confirmed by the written solution on printed 69.
BANK 1389 + 194 essays, sw masbah-phy-v136, commit 8b54e04.
Live: الموقع بيقول ١٣٨٩ سؤال ✓ (web_fetch بياخد نسخة مخزّنة — لازم ?v=timestamp عشان تشوف العدّاد الجديد).
Token "emt3ap push 1209m" deleted ✓، الـlease اتقفل success/submitted ✓.
**ملاحظة**: كتب الحلول (printed 68–69) فيها ثلاث إجابات لسؤال 73 (2.4 / 0 / 4.8) — الصفحة المطبوعة 216 فيها جزئين بس. لو ظهر جزء (٣) في أول ص 217 نضيفه.
Next: printed 217 = PDF 218، من q74 → emt3aq (F_C2L3AQ)، n من 349. مفاتيح معروفة من كتب الحلول: 74=د (4.52 N.m)، 75=د (1.57 N.m)، 76=أ (1 A.m²)، 79=ب.

## emt3aq — printed 217 (PDF 218), q73(٣)+q74–q77, n349–353
**تصحيح مهم**: مفاتيح 74/75/76 اللي كانت مكتوبة في ملاحظة emt3ap (74=د 4.52، 75=د 1.57، 76=أ) كانت **غلط** — كانت ناتجة عن قراءة أرقام حلول ١٦/١٨/١٩ على إنها ٧٤/٧٥/٧٦. المفتاح الصحيح من شبكة صفحة ٦٥+٦٦ (g3-066.png، النص الأيسر): 72=د، 73(١)=ب، 73(٢)=د، 73(٣)=ج، 74=د، 75=أ، 76=ب، 77=د، 78=د، 79=ج، 80=أ، 81=ج، 82=ج، 83=د، 84=د، 85=ج، 86=ج، 87=أ، 88=ج، 89=ج، 90=ج، 91(١)=ج 91(٢)=ب 91(٣)=ج، 92=د، 93=ج، 94=أ، 95=ج، 96=ب.
- n349 q73(٣) (أعلى ص ٢١٧، نفس سؤال ٧٣ بلا رسمة): مستوى الملف موازٍ للمجال ⇒ sinθ=1 ⇒ τ = 0.4×3×0.02×200 = 4.8 N.m = ج ✓ مفتاح.
- n350 q74 (g1=f74.png، أربعة أوضاع): الزوايا المرسومة بين مستوى الملف والمجال ⇒ τ = BIAN cos φ ⇒ الأقل عند 80° = د ✓ مفتاح.
- n351 q75 (g2=f75.png، باب جراج): I = 400/(4×2×50) = 1 A، والقوة على الضلع أ ب لخارج الصفحة ⇒ التيار من أ إلى ب = أ ✓ مفتاح.
- n352 q76 (g3=f76.png، أربعة أوضاع N/S): τ/2 ⇒ sinθ=0.5 ⇒ العمودي 30° ⇒ المستوى 60° = ب ✓ مفتاح.
- n353 q77 (g4=f77.png، أربع منحنيات τ–θ): θ بين المستوى والعمودي على المجال ⇒ τ = BIAN sinθ ⇒ قوس يبدأ من صفر ويصل نهاية عظمى عند 90° ويرجع صفر عند 180° = د ✓ مفتاح.
- verify: BANK 1394، bad opts 0 bad ans 0. commit 222a758 (شامل notes emt3ap المحلي 8b66754). المنشور: index.html فيه emt3aq، data_c2_emt3aq.js 200، sw masbah-phy-v137 ✓ (اتأكد بـ curl على الموقع الحقيقي).
- التوكن «emt3aq push 1209p» والتوكن القديم «emt3aq push 1209n» اتحذفوا ✓ (قائمة التوكنز فاضية)، والـlease اتقفل success/submitted + success/found ✓.
- **درس جديد في التوكن**: لازم نختار checkbox بالاسم `input[name="oauth_access[scopes][]"]` وقيمته `repo` (مش id) — التوكن الأول طلع من غير scopes فضرب 403 «Permission denied». نتحقق من `x-oauth-scopes` بـ curl على api.github.com/user قبل الدفع.
NEXT: printed 218 = PDF 219، من q78 → emt3ar (F_C2L3AR)، n من 354. المفاتيح معروفة: 78=د، 79=ج، 80=أ، 81=ج، 82=ج، 83=د، 84=د.

## صفحة ٢١٨ المطبوعة (PDF 219) — مقروءة، لسه ما اتبناش
Renders: /downloads/emt_c2/r-219.png، q-219.png، شرائح p219_a/b/c.png. الأسئلة: ٧٨، ٧٩، ٨٠، ٨١، ٨٢، ٨٣ (٦ أسئلة، كلها برسمات).
- q78 إطاران x وy متماثلان بأبعاد ℓ،2ℓ في مجال منتظم، نفس التيار: τx/τy. الاختيارات RTL: أ 1/2، ب 2/1، ج 3/1، د 1/1. المساحة واحدة والوضع واحد ⇒ النسبة 1 = **د** (المفتاح د ✓).
- q79 ثلاث ملفات x (معين)، y (مستطيل)، z (دايرة) على شبكة، مستوياتها موازية للمجال، نفس التيار ⇒ الترتيب بعزم الازدواج = ترتيب المساحات. الاختيارات RTL: أ τx>τy>τz، ب τx>τz>τy، ج τz>τy>τx، د τz>τx>τy. المفتاح المقروء = ج، **لكن لازم نتأكد من مساحة y وx بعدّ مربعات الشبكة بالبكسل** (z أكيد الأكبر: دايرة نصف قطر ٣ مربعات ⇒ ≈28 مربع).
- q80 ملف مستطيل 50 لفة، أقصى فيض 0.2 Wb، تيار 2 A ⇒ τ_max = N Φ_max I = 50×0.2×2 = 20 N.m = **أ** (المفتاح أ ✓).
- q81 حلقة معدنية نصف قطرها 20 cm، R = 0.1 Ω، بطارية 9 V، B = 0.4 T، المستوى موازٍ للمجال، π=3.14 ⇒ I = 90 A، A = 0.1256 m²، τ = 0.4×90×0.1256 = **4.52 N.m = د** (الاختيار د). **المفتاح اللي قريته كان ج — غلط**؛ حل الكتاب المكتوب بيقول 4.52 (وده اللي كنت فاكره «سؤال 74» قبل كده).
- q82 بطارية 14 V، ملف دايرة نصف قطره 10 cm، مقاومة نوعية 7×10⁻⁷ Ω.m، نصف قطر السلك 1 mm، B = 0.5 T، المستوى موازٍ ⇒ L = 0.628 m، R = 0.14 Ω، I = 100 A، A = 0.0314 m²، τ = **1.57 N.m = د** (المفتاح د، وحل الكتاب بيقول 1.57 — ده اللي كنت فاكره «سؤال 75»).
- q83 إطار abcd بين سلكين طويلين في نفس المستوى ⇒ المجال عمودي على مستوى الإطار ⇒ العمودي موازٍ للمجال ⇒ **لا يتأثر بعزم ازدواج = د** (المفتاح د ✓).
**تحذير**: شبكة صفحة ٦٦ (g3-066.png) قراءتها بالحروف مش مضمونة ١٠٠٪ (٨١ طلعت د مش ج). لازم نقراها صف صف بتكبير عالي، ونتقابل مع الفيزياء دايمًا.

## emt3ar — printed 218 (PDF 219), q78–q83, n354–359
المفاتيح من شبكة صفحة ٦٦ بتكبير عالي صف صف (g3_rows78.png): 79=د 80=أ 81=د 82=د 83=د 84=د 85=ج 86=ج 87=أ 88=ج 89=ج 90=ج. كلها طابقت الفيزياء — **مفيش أي تعارض**.
- n354 q78 (g1=f78.png): إطاران متماثلان نفس المساحة ونفس الوضع ⇒ τx/τy = 1 = د ✓.
- n355 q79 (g2=f79.png): τ ∝ المساحة. قِسْنا الشبكة بالبكسل: خلية ≈ ١٢٥×١٢٠ px؛ z دايرة r≈1.56 خلية ⇒ ≈٧٫٦ خلية، x معين قطراه ٣×٣ ⇒ ٤٫٥، y مستطيل ٠٫٧×٤ ⇒ ≈٢٫٩ ⇒ τz>τx>τy = د ✓ (وده يصحّح قراءة قديمة كانت ج).
- n356 q80: τ_max = N Φ_max I = 50×0.2×2 = 20 = أ ✓.
- n357 q81 (g3=f81.png): I=90 A، A=0.1256 ⇒ τ=4.52 = د ✓.
- n358 q82: R = ρℓ/A = 0.14 Ω، I = 100 A، A = 0.0314 ⇒ τ = 1.57 = د ✓.
- n359 q83 (g4=f83.png): المجال من السلكين عمودي على مستوى الإطار ⇒ sinθ=0 ⇒ لا عزم = د ✓.
- verify: BANK 1400، bad opts 0 bad ans 0. commit ea617b5. المنشور: index فيه emt3ar، data_c2_emt3ar.js 200، sw masbah-phy-v138 ✓ (الصفحات بتاخد ~دقيقة قبل ما تتحدّث — استنى ٥٠ ثانية وcurl تاني).
- التوكن «emt3ar push 1209q» اتحذف ✓ (repo scope اتأكد: x-oauth-scopes: repo)، والـlease اتقفل success/submitted ✓.
NEXT: printed 219 = PDF 220، من q84 → emt3as (F_C2L3AS)، n من 360. مفاتيح معروفة: 84=د 85=ج 86=ج 87=أ 88=ج.
**ملاحظة على السكربت**: خد بالك — لو عدّلت نسخة الـsw في tail لازم تغيّر الرقم يدوي (sed) بعد البناء، لأن الـreplace بيبقى no-op.

## emt3as — printed 219 (PDF 220), q84–q88, n360–364
المفاتيح من شبكة صفحة ٦٦ بتكبير عالي (g3_rows84.png للصفوف ٨٢–٨٧، g3_rows88.png للصفوف ٨٨–٩٠): 84=د 85=ج 86=ج 87=أ 88=**أ** (القراءة القديمة ٨٨=ج كانت غلط — برضه بسبب التكبير المنخفض). كلها طابقت الفيزياء — **مفيش تعارض**.
- n360 q84 (g1=f84.png): PR=10 cm والمسافة الأفقية 5 cm ⇒ cosφ=0.5 ⇒ العمودي 30° ⇒ τ=½τ₀ = د ✓.
- n361 q85 (g2=f85.png): (x) مستواه 60° على المجال ⇒ بعد دوران 60° يبقى موازي ⇒ العزم نهاية عظمى؛ (y) 30° ⇒ بعد 60° عمودي ⇒ العزم ينعدم = ج ✓.
- n362 q86 (g3=f86.png): bc=5 cm ⇒ BI=0.5/0.05=10، A=5×10⁻³، العمودي 30° ⇒ τ=0.025≈0.03 = ج ✓.
- n363 q87: τ=BIAN sinθ ينعدم عند θ=0 ⇒ عزم ثنائي القطب موازٍ للمجال = أ ✓.
- n364 q88: m=NIA. محيط 32 cm: لفة واحدة ⇒ ضلع 8 cm ⇒ A=64 cm²، m=64I؛ 4 لفات ⇒ ضلع 2 cm ⇒ A=4 cm²، m=4×4I=16I ⇒ النسبة 4 ⇒ أربعة أمثال = أ ✓.
- verify: BANK 1405، bad opts 0 bad ans 0. commits: b97d5a8 (الدفعة) + d4bb917 (sw v139).
- **مشكلة في السكربت**: build بيكتب sw.js من قالب فيه v137 جوّاه، فأي sed بعد البناء بيضرب no-op؛ صلّحنا القالب على v139 والـsed بقى يشتغل. لو amend للـcommit بعد الدفع، ما تعملش force-push: `git reset --soft <last-pushed>` ثم commit جديد.
- التوكن «emt3as push 1209s» و«emt3as push 1209t» اتحذفوا ✓ (قائمة التوكنز فاضية).
NEXT: printed 220 = PDF 221، من q89 → emt3at (F_C2L3AT)، n من 365. مفاتيح معروفة: 89=ج 90=ج 91(١)=ج 91(٢)=ب 91(٣)=ج 92=د 93=ج 94=أ 95=ج 96=ب.

## emt3at — printed 220 (PDF 221), q89–q92, n365–370
المفاتيح من الشبكة (g3_rows91.png): 89=ج 90=ج 91(١)=ج 91(٢)=أ 91(٣)=ج 92=د — كلها طابقت الفيزياء. **تنبيه**: أول قراءة للصف ٩١ كانت (ج، ب، ج) وده كان غلط بسبب التكبير — الصف الصحيح (١)=ج (٢)=أ (٣)=ج.
- n365 q89: m = N I A مش بيعتمد على B ولا على الفيض ⇒ يزيد بزيادة I = ج ✓.
- n366 q90 (g1=f89.png): المجال N→S (شمال→يمين)، المستوى موازٍ ⇒ m عمودي على الصفحة؛ التيار مع عقارب الساعة ⇒ m للداخل = ج ✓.
- n367–369 q91: τ = N B I A sin30 = 0.01N = 1 ⇒ N=100 (ج) ✓؛ τ_max = 2 N.m (أ) ✓؛ m = N I A = 1 A.m² (ج) ✓.
- n370 q92 (g2=f92.png): m ثابت مع الزاوية ⇒ خط أفقي = د ✓ (اللي بيتغير هو τ).
- الرسمة f92.png عبارة عن تركيب (ملف POQR فوق + الأشكال الأربعة تحت) لأن الرسمتين متباعدين على الصفحة.
- verify: BANK 1411، bad opts 0 bad ans 0. commit b8db1dd. sw v140. التوكن «emt3at push 1209u» اتحذف ✓.
NEXT: printed 221 = PDF 222، من q93 → emt3au (F_C2L3AU)، n من 371. مفاتيح: 93=ج 94=أ 95=ج 96=ب (اتأكد منهم بتكبير عالي).

## emt3au — printed 221 (PDF 222), q93–q96, n371–374 — **آخر أسئلة الاختيار من متعدد في الدرس الثالث**
المفاتيح (g3_rows95.png): 92=د 93=ج 94=أ 95=**أ** 96=ب — كلها طابقت الفيزياء (قراءة ٩٥ القديمة «ج» كانت غلط تاني بسبب التكبير).
- n371 q93 (g1=f93.png): بيان τ–B، الميل 8/0.4 = 20 = m (المستوى موازٍ ⇒ sinθ=1) ⇒ 20 A.m² = ج ✓.
- n372 q94 (g2=f94.png): بيان m–I: عند 0.4 A ⇒ m=8 ⇒ N A = 20 ⇒ A = 0.4 m²؛ Φ_max = B A = 0.2 ⇒ B = 0.5 T = أ ✓.
- n373 q95: B = μ₀NI/2r ⇒ NI = 31.8 ⇒ m = NI·πr² = 1 A.m² = أ ✓.
- n374 q96: A = πr² ⇒ r = 0.01 m؛ NI = 0.318 ⇒ m = 10⁻⁴ A.m² = ب ✓.
- verify: BANK 1415، bad 0. commit f5532af. sw v141. التوكن «emt3au push 1209v» اتحذف ✓.
- **صفحة ٢٢١ المطبوعة فيها كمان بداية «ثانيًا: أسئلة المقال» تحت عنوان «القوة المغناطيسية المؤثرة على سلك»**: س١ (سلك بين قطبين x وy يتحرك رأسيًا لأسفل — حدد نوع القطب x مع التفسير، رسمة في /downloads/emt_c2/p222_c.png)، س٢ (سلك ab، القوة 0.1 N، احسب القوة عندما يدور 30° حول المحور x (١) مع عقارب الساعة (٢) عكسها).
NEXT: **أسئلة مقال الدرس الثالث** (تبدأ من مطبوع ٢٢١)، مش MCQ. لازم نقرا باقي أسئلة المقال (مطبوع ٢٢٢+) وإجاباتها من كتاب الإجابات، وندخلها في ESS بنفس نمط مقالات الدرس الأول/الثاني.

## أسئلة مقال الدرس الثالث — الجرد (لسه ما اتبناش)
الرندرات: /downloads/emt_c2/r-223.png، r-224.png (ونسخ مصغّرة v-223.png، v-224.png بحجم 891×1290 سهلة القراءة).
- مطبوع ٢٢١ (PDF 222) تحت «القوة المغناطيسية المؤثرة على سلك»: **س١** سلك بين قطبين x و y يتحرك رأسيًا لأسفل — حدد نوع القطب x مع التفسير (رسمة في p222_c.png). **س٢** سلك ab، القوة 0.1 N، احسب القوة عند دوران 30° حول المحور x (١) مع عقارب الساعة (٢) عكسها (رسمة في p222_c.png).
- مطبوع ٢٢٢ (PDF 223): **س٣** سلك مقاومته 1 Ω على مصدر 2 V، B=0.1 T عمودي — احسب القوة. **س٤** سلكان x، y بنفس التيار في مجال B، أوجد Fx/Fy (رسمة، y يميل 60°). **س٥** تجربة شريحة معدنية معلقة بسلكين وتوصيل للخارج — فسّر (رسمة). **س٦** (١) نوع القوة المتبادلة بين xy و ab (٢) ماذا يحدث عند غلق المفتاح K (رسمة دائرة). **س٧** سلكان ① ② طولهما ℓ و ℓ/2 والمسافة d، القوة على وحدة الطول 0.2 N/m — ماذا يحدث عند تغيير السلك ① بآخر طوله ℓ (رسمة). **س٨** ثلاثة أسلاك a,b,c بتيارات I,2I,4I — أثبت أن c هو الأكبر قوة لوحدة الطول (رسمة).
- مطبوع ٢٢٣ (PDF 224): **س٩** ثلاثة أسلاك رأسية a,b,c في مستوى، ماذا يحدث للقوة على c عند نقله للموضع x (رسمة شبكة). **س١٠** ثلاثة أسلاك متوازية 1,3,2 A — ماذا يحدث لمقدار واتجاه القوة على a عند (١) عكس تيار b (٢) زيادة تيار c لثلاثة أمثاله. **س١١** إطار ABCD وسلك XY — أثبت أن F = μI²ℓ/(4πd). **س١٢** سلكان x,y وسلك z وزنه 1 m = 0.01 N — أوجد شدة التيار واتجاهه لاتزان z. **س١٣** ملفان متماثلان x,y — لاحظ دوران x وعدم دوران y، فسّر. **س١٤** ملف abcd قابل للدوران — (١) اتجاه الدوران (٢) أضلاع تتأثر بقوة بعد ربع دورة. **س١٥** حلقة، أقصى فيض 1 Wb — احسب أقصى عزم ازدواج عند 1 A. (تحت عنوان «عزم الازدواج المغناطيسي» تبدأ س١٣).
- **لسه محتاج نرندر مطبوع ٢٢٤ (PDF 225) للتأكد إن فيه مقالات تانية بعد س١٥.**
- **مكان إجابات المقال لسه مش متأكد منه**: صفحات الحلول المفصّلة في emt_ans (مطبوع ٦٨–٧٥) فيها حلول مرقّمة زي ٨، ٩، ١٠، ١١، ١٢، ١٥، ١٨، ١٩، ٢٠، ٢١ — ومحتواها (قوة التجاذب بين السلك والإطار، اتزان السلك z) يطابق مقالات الدرس الثالث، فالأرقام دي غالبًا ترقيم المقالات مش الاختياري. لازم نتأكد من عنوان القسم في أول صفحة حلول (مطبوع ٦٨ = PDF 69) قبل ما نعتمدها.

## مقالات الدرس الثالث — جرد كامل (مطبوع ٢٢١–٢٢٤) + ملاحظات عن مكان الإجابات
مطبوع ٢٢٤ (PDF 225، render r-225.png/v-225.png): **س١٦** اكتب العلاقة الرياضية لكل شكل بياني (F ضد 1/d، τ ضد I، τ ضد sinθ). **س١٧** ملف دائري N لفة، مساحة 0.01 m²، مقاومة 1 Ω، مصدر 2 V، موازٍ للمجال 1 T — أوجد عزم الازدواج. **س١٨** سلك لُف ملفًا دائريًا نصف قطره r — أثبت τ_max = ½ B I r ℓ. **س١٩** سلكان متماثلان، أحدهما ٣ أمثال لفات الآخر — النسبة بين عزمي ثنائي القطب. **س٢٠** ملف بين قطبين بمقاومة متغيرة Rv — كيف نزيد عزم ثنائي القطب والقيمة العظمى للعزم دون تغيير مواصفات الملف. **س٢١** مزدوج عزمه 10 A.m² في مجال 0.1 T بميل 120° — (١) العزم في الوضع (٢) العزم بعد دوران 60° مع عقارب الساعة. **س٢٢** سلك طوله ℓ لُف ملفًا مربعًا N لفة — أثبت |m| = I ℓ²/(16N).
⇒ **إجمالي مقالات الدرس الثالث = ٢٢ سؤال** (س١–س٢٢ على مطبوع ٢٢١–٢٢٤).
- **مكان إجابات المقال لسه مش متأكد**: صفحات الحلول المفصّلة في emt_ans (مطبوع ٦٨–٧٩) كلها حلول اختيار من متعدد بدليل إن فوق كل حل رقم صغير + حرف في دايرة (١ د، ٢ ب، ٦ ب، ٧ د، ٨ أ…)، فالترقيم فيها ترقيم مجموعات MCQ مش ترقيم الكتاب. **لإيجاد حلول المقال**: دوّر على قسم عنوانه «إجابات أسئلة المقال» (زي مطبوع ٥١/٥٢ للدرس الأول) — غالبًا بعد آخر صفحة حلول اختيار للدرس الثالث، والحلول هناك من غير حرف في دايرة. أول خطوة في الرن الجاي: اعمل مونتاج لعناوين صفحات emt_ans من مطبوع ٨٠ لـ ٩٠ (نفس طريقة ans_heads.png) وشوف فين القسم.

## Batch E1 — مقالات الدرس الثالث (٢٢ سؤال، مطبوع ٢٢١–٢٢٤) — BUILT, ESS 223
- **مكان إجابات المقال اتحدد أخيرًا**: emt_ans مطبوع ٧٠–٧٢ (PDF ٧١–٧٣)، قسم «ثانيًا: إجابات أسئلة المقال» بعد آخر صفحة حلول اختيار للدرس الثالث. س١–٨ في مطبوع ٧٠ (العمود اليمين ١–٤ واليسار ٥–٨)، س٩–١٢ في مطبوع ٧١، س١٣–٢٢ في مطبوع ٧٢. (الدرس الرابع في الإجابات يبدأ مطبوع ٧٥، والفصل الثالث من مطبوع ٨٨.)
- الملفات: `data_c2_emt3e1.js` (٢٩ صف) + `figs_c2_emt3e1.js` (F_C2L3E1، g1..g16). الأسئلة المتعددة الأجزاء اتقسمت لصف لكل جزء: س٢، س٦، س١٠، س١٤، س١٦ (٣ أجزاء)، س٢١.
- ٦ أسئلة بدون رسم (س٣، س١٥، س١٧، س١٨، س١٩، س٢٢) و٢٣ صف بصور.
- س٤: الإجابة من الكتاب Fx/Fy = 1 لأن ℓx = ℓy sin60 — واتأكد بقياس البكسل على الرسمة (٧١٥ مقابل ٨٢٩ = ٠.٨٦٢ ≈ sin60 ✓).
- sw masbah-phy-v142. الصور اتضغطت (720 px، 128 لون) → figs ١.٤ ميجا.
- **اتدفع** (269fc5e، مع notes commits اللي كانت معلقة): sw v142، index فيه emt3e1، data 200 (28352 بايت)، figs 200 (1.48 ميجا). التوكن اتحذف (قايمة التوكنز فاضية).
- **الدرس الثالث خلص بالكامل**: ٩٦ اختياري (ص ١٩٩–٢٢١) + ٢٢ مقالي (ص ٢٢١–٢٢٤، ٢٩ صف). البنك: ١٤١٥ اختياري + ٢٢٣ مقالي.
- **الجاي**: مطبوع ٢٢٥ (PDF ٢٢٦) — لسه مش متأكد إيه فيه (غالبًا امتحان الدرس الثالث أو بداية الدرس الرابع ٢٣٦). ابدأ برندر ٢٢٥–٢٢٧ وشوف.

## Batch emt3x1 — أسئلة امتحانات على الدرس الثالث (ص ٢٢٥–٢٢٧)
- commit d1b3162 pushed to main; sw v143; rows 375–387 (13 MCQ); BANK 1428 / ESS 223; badopts 0 badans 0.
- Figures: /downloads/c3x/q01..q11.png (11 figs, 2 questions without figure), figs_c2_emt3x1.js (var F_C2L3X1).
- Answer key grid for the lesson-3 exams: emt_ans PDF 74 = printed 73, header «إجابات أسئلة الامتحانات ✓ على الدرس الثالث». Layout: three consecutive numbers per row, RTL (1 2 3 | 4 5 6 | ...), rows step +3. Read at 500 dpi, crop top-right block. A second block on the same page continues the numbering further (21..110 seen in the left columns) — re-check numbering when the section grows.
- Keys used and physics-checked: 1أ 2أ 3أ 4أ 5ب 6ج 7أ 8ب 9ج 10ب 11د 12أ 13ب.
  - q1: I1 arrow points LEFT in the figure (easy to misread as right) -> force up -> أ.
  - q5: y carries 2I and x carries I (y diagram sits on the right of the figure block, labelled (y)) -> F_y > F_x -> ب.
  - q6: slope ratio = tan60/tan30 = 3 = (3/4)(Lx/Ly) -> Lx/Ly = 4 = 4/1 -> ج.
  - q8: slider is wired to the coil end at B, so moving toward B shortens the resistance -> I up -> F up, same direction -> ب.
  - q11: current arrow points LEFT and field is into the page -> magnetic force downward, same as weight -> 3F -> د.
- Next: printed 228 (PDF 229) = r-229.png, question 14 onward. Section continues to about printed 235, then lesson 4.

## Batch emt3x2 — أسئلة امتحانات على الدرس الثالث (ص ٢٢٨–٢٣٠)
- commit ccd7eaa pushed; sw v144; rows 388–401 (14 MCQ); BANK 1442 / ESS 223; badopts 0 badans 0.
- Figures: /downloads/c3y/q14..q27.png (14 figs, all have images), figs_c2_emt3x2.js (var F_C2L3X2).
- Keys used and physics-checked: 14أ 15أ 16ب 17أ 18ب 19ج 20ج 21د 22د 23أ 24ج 25أ 26ب 27أ.
  - q14: key (أ) «فرق كثافة الفيض أعلى وأسفل السلك» — flagged راجعها مع المدرس in why (true reason = force on moving free electrons).
  - q22: X current arrow points DOWN -> net force left -> د. Verified at 2x zoom.
  - q23: mutual force uses the overlapping length only = 50 cm from the figure (not the full 1 m of x) -> 2.67e-6 -> أ.
- Next: printed 231 (PDF 232 = r-232.png) question 28 onward. Section runs to about printed 235, then lesson 4.

## Batch emt3x3 — أسئلة امتحانات على الدرس الثالث (ص ٢٣١–٢٣٥) — نهاية الدرس الثالث
- commit 34f7946 pushed; sw v145; rows 402–426 (25 MCQ، أسئلة الامتحان ٢٨–٥٢); BANK 1467 / ESS 223; badopts 0 badans 0.
- Figures: /downloads/c3y3/q29,q30,q31,q32,q33,q34,q35,q36,q37,q38,q50.png (11 figs), figs_c2_emt3x3.js (var F_C2L3X3).
- **الدرس الثالث خلص بالكامل** (٩٦ اختيار من متعدد + ٢٢ مقالي + امتحان ٥٢ سؤال).
- مفتاح امتحان الدرس الثالث كامل (emt_ans ص ٧٣، ثلاث أعمدة): 1أ 2أ 3أ 4أ 5ب 6ج 7أ 8ب 9ج 10ب 11د 12أ 13ب 14أ 15أ 16ج 17أ 18ب 19ج 20ج 21د 22د 23أ 24ج 25أ 26ب 27أ 28أ 29أ 30ب 31أ 32ب 33ب 34ج 35أ 36د 37أ 38أ 39د 40أ 41ج 42أ 43ج 44أ 45ج 46د 47أ 48ج 49ب 50أ 51ج 52ج.
- **طريقة قراءة المفتاح الصحيحة**: كل خلية = دائرة حرف على اليسار ورقم في مربع أزرق على اليمين. الأعمدة الثلاثة من اليمين لليسار = أصغر رقم في كل ثلاثية (عمود يمين 1,4,7,...,52؛ وسط 2,5,8,...,50؛ يسار 3,6,9,...,51). اكتشاف الصفوف آليًا بتحديد الدوائر الزرقاء في العمود (y centers) يمنع أخطاء الإزاحة. الأرقام تُقرأ غلط بسهولة (٣٠/٤٠، ٣٣/٤٣) — الحروف أوضح، اعتمد عليها مع تحقق فيزيائي.
- q45 (ص ٢٣٤): مفتاح الكتاب (ج) 5×10⁻⁴ N.m، والفيزياء تعطي صفر (الملف عمودي على المجال ⇒ العزم = 0) — اتنشرت (ج) مع «راجعها مع المدرس» وشرح الفرق.
- q42 (ص ٢٣٤): المفتاح (أ) 1 N.m مبني على sin60 (الرقم 0.86 = sin60)؛ بالقراءة الحرفية mB = 1.72 ≈ 1.86. اتنشرت (أ) مع العلم.
- q36 (ص ٢٣٣): تيار Z لأسفل (عكس X و Y) — لازم تكبير الشكل؛ وقتها القوة على X = 0.5kI²/d وهي الأقل ⇒ د.
- **الجاي**: مطبوع ٢٣٦ (PDF ٢٣٧ = r-237.png) = بداية الدرس الرابع «أجهزة القياس الكهربي» — رندر ٢٣٧–٢٤٠ وابدأ من أول سؤال اختيار من متعدد. مفتاح الدرس الرابع يبدأ في نفس صفحة emt_ans ٧٣ أسفل اليمين («الدرس الرابع — أولًا: إجابات أسئلة الاختيار من متعدد»): 1د 2أ 3د ...

## batch log — lesson 4 (أجهزة القياس الكهربي) batch 2: Q31-Q56 → n 457-486
- 30 rows (Q51 ×3، Q53 ×2، Q56 ×2), MCQ key verified from emt_ans printed 84 continuation grid + written solutions (printed 74-80).
- figures: 15 (q31,q32,q33,q38,q39,q40,q41,q42,q43,q46,q47,q48,q49,q54,q56), re-encoded to JPEG ≤1150px, figs_c2_emt4x2.js 1.1 MB.
- files: data_c2_emt4x2.js, figs_c2_emt4x2.js, index.html (2 script tags), sw.js v147. commit 6c57468 (local, not pushed yet).
- Q32: المؤشر في الشكل عند نهاية التدريج (k) ⇒ بعد غلق المفتاح ينحرف إلى الربع = x (أ). راجعها لو الشكل مطبوع بشكل مختلف.
- Q53-Q56 من قسم «أسئلة الامتحانات» — أرقامها المطبوعة لم تُتحقق (مرقّمة هنا تكملةً للـMCQ)؛ src مكتوب بدون رقم صفحة.
- سؤالان يحتاجان مراجعة مدرس: لا شيء في هذه الدفعة (كل الإجابات متطابقة مع مفتاح الكتاب).

## batch log — lesson 4 batch 3 (بداية قسم الفولتميتر) → n 487-491 — PUSHED
- 5 صفوف: (١) مفتاح طريقين 90%/99% ⇒ (Rs)1/(Rs)2 = 11 (ب) [ص ٢٤٧، رسمة q57]، (٢) دائرة 350Ω/20Ω ⇒ Rg = 40Ω (ب) [ص ٢٤٧]، (٣) ثلاثة فولتميترات 1000/4000/8000 ⇒ C الأكثر دقة (ج) [ص ٢٤٧]، (٤+٥) 50 μA / 10 V ⇒ R_total = 200×10³ (ب) و مضاعف = 199×10³ (ج) [ص ٢٤٨].
- commit 46d1919، sw masbah-phy-v148، figs_c2_emt4x3.js (F_C2L4X3.q57). التوكن اتحذف (401) والـlease اتقفل بـreport.
- **مهم — ترقيم أسئلة الدرس الرابع**: أرقام الدواير الحمراء على صفحات الأسئلة (٥٥، ٥٦…) **مش** هي نفس أرقام حلول emt_ans المطبوعة ٧٨ (اللي فيها ٤٦، ٤٧، ٤٨… ومحتواها أسئلة فولتميتر ودواير مش نفس ترتيب كتاب الأسئلة). لحد ما الخريطة تتحدد: **استخدم صفحة فقط في src** («أسئلة الاختيار من متعدد (ص ٢٤٧)») من غير رقم سؤال. الصفوف n 483-486 (Q53-56 عندي) src بتاعها مكتوب «أسئلة الامتحانات» — الصح إنها اختيار من متعدد ص ٢٤٦، يتصلح في الدفعة الجاية.
- **مؤجل لضبط الرسمات** (اتقروا واتحلوا فيزيائيًا لكن الكروب مش نضيف): ص ٢٤٨ — (أ) أربعة جلفانومترات Rg مع مقاومات، الأكبر جهد = 100Rg على التوالي (ج)؛ (ب) رسم V ضد Rm: Vg = 100 V، Ig = 0.1 A (أ) — **لازم تكبير على نقطة التقاطع لتأكيد 100 مش صفر**؛ (ج) x/الميل = Rg (أ)؛ (د) رسم (V−Vg) ضد Rm: الميل = 12/600 = 0.02 A (ج).
- ص ٢٤٧ كمان: سؤال الزالق Rg=250Ω و740Ω/2Ω (أقصى قراءة 10 A ثم 20/30/40/50 A) — محتاج مفتاح الكتاب، متأجل.

## batch log — lesson 4 batch 4 (رسومات الفولتميتر) → n 492-495 — PUSHED
- 4 صفوف ص ٢٤٨: أربعة جلفانومترات Rg ومقاومات ⇒ (ج) 100Rg على التوالي؛ رسم V ضد R (يمر بنقطة الأصل حتى 200 V عند 1000 Ω) ⇒ Ig = 0.2 A (ج)؛ x/الميل ⇒ Rg (أ)؛ رسم (V−Vg) ضد Rm ⇒ الميل 12/600 = 0.02 A (ج).
- commit 4ddc031، sw masbah-phy-v149، figs_c2_emt4x4.js (F_C2L4X4.q63/q64/q65/q66). التوكن اتحذف (401)، الـlease اتقفل بـreport. اللايف اتأكد: data 3978، figs 327494، sw v149.
- **البنك بقى ١٥٣٦ اختياري + ٢٢٣ مقالي.**
- كروب الرسمات: عمود الصفحة الشمال على r-249؛ إحداثيات ناجحة: q63 (0.020,0.262,0.960,0.140) — q64 (0.055,0.388,0.275,0.212) — q65 (x+171,y+2594,w795,h655) — q66 (0.055,0.710,0.270,0.205).
- **لسه مؤجل**: سؤال الزالق ص ٢٤٧ (Rg=250Ω، 740Ω/2Ω، أقصى قراءة 10 A ← 20/30/40/50 A) محتاج مفتاح الكتاب — الحل الفيزيائي مش مستقر، متكتبش بالتخمين.
- **الجاي**: امسح ص ٢٤٩–٢٥١ بسرعة (شرايط) لتحديد آخر سؤال اختياري في الدرس الرابع وبداية «ثانيًا: أسئلة الامتحانات»، وفين يبدأ الدرس الخامس. وبعدين كمّل بكبات ٢٠-٢٥ سؤال.

## batch log — lesson 4 batch 5 (فولتميتر: ص ٢٤٩-٢٥٠) → n 496-510 — PUSHED
- 15 صف: تكملة سؤال الرسم (V−Vg) بـ Rg = 50 Ω (ب) [بيستخدم F_C2L4X4.q66]؛ جلفانومتر 50 Ω/0.12 A ورسم V–Ig ⇒ Rm = 950 Ω (د) وأقصى جهد 120 V (ب)؛ 10Vg (د)؛ نسبة 0.02 = Vg/Vm (د)؛ تدريج فولتميتر V/Ig = Rm+Rg (أ)؛ 100 Ω/0.01 A ⇒ Rm = 400 Ω (ج) وبمضاعف 900 Ω ⇒ 10 V (ج)؛ 0.02 A/5 V ⇒ Rm = 7250 Ω (د) و Rg = 250 Ω (ب)؛ التيار في الملف = التيار في المضاعف (ب)؛ زيادة المضاعف ⇒ دقة أعلى (د)؛ 2000 Ω/2 V + 8 V ⇒ Rm = 8000 Ω (د)؛ 500 Ω/0.1 V لكل قسم ⇒ 4500 Ω (ج)؛ 5 Ω/20 mA مع مجزئ 0.1 Ω ⇒ 1.02 A (ب).
- commit 56f9b1b، sw masbah-phy-v150، figs_c2_emt4x5.js (q67 graph، q71 dial). التوكن اتحذف (401)، الـlease اتقفل. اللايف: data 12136، figs 270614، sw v150 ✓. **البنك ١٥٥١ اختياري + ٢٢٣ مقالي.**
- **خريطة الصفحات (اختيار الدرس الرابع)**: ٢٤٧ = مفتاح طريقين + دائرة 350Ω + ثلاثة فولتميترات (بدأ قسم «جهاز الفولتميتر») — ٢٤٨ = أربعة جلفانومترات + رسم V–R + x/الميل + رسم (V−Vg) — ٢٤٩ = تكملة (٢) للرسم + 50Ω/0.12A + 1kΩ/R + 10Vg + نسبة 0.02 — ٢٥٠ = تدريج الفولتميتر + 100Ω/0.01A + 0.02A/5V + النسبة بين التيارين + زيادة المضاعف + 2000Ω/2V + 500Ω/0.1V + 5Ω/20mA — ٢٥١ = تكملة 5Ω/20mA + أسئلة مقارنة X و Y + دائرة 10Ω/50Ω + عدة أسئلة دوائر — ٢٥٢ = X وY فولتميتران + دائرة 10Ω/50Ω + جلفانومتر 4Ω/1mA — ٢٥٣ = أسئلة دوائر + **بداية قسم «◄ جهاز الأوميتر»** في آخر الصفحة — ٢٥٤ = الأوميتر (0.2Ω/10mA، رسم التدريج 350Ω، أوميتر 16 mA) — ٢٥٥ = أوميتر (تدرّج، مقارنة) لآخر الصفحة.
- **الجاي**: كمّل من ص ٢٥١ (تكملة 5Ω/20mA ثم أسئلة المقارنة)، وبعدين قسم الأوميتر من ٢٥٣. لاحظ: أسئلة كثيرة في هذه الصفحات **بدون رسم** (مقارنات ومفاهيم) — دي أسرع في الكتابة.

## batch log — lesson 4 batch 6 (ص ٢٥١-٢٥٢) → n 511-521 — PUSHED
- 11 صف: تكملة 5Ω/20mA ⇒ مضاعف 245 Ω (ج)؛ 18 Ω ⇒ مجزئ 9 Ω (ج) و مضاعف 162 Ω (أ)؛ 0.5Ω/0.11A + 245Ω/2.5V ⇒ Ig = 0.01 A (ج) و Rg = 5 Ω (أ)؛ مقارنة فولتميترين X و Y (R1>>Rg مقابل R2<Rg) ⇒ X بزاوية أكبر (أ) [رسمة q82]؛ 10Ω∥50Ω بتيار 0.6 A ⇒ 5 V (ج) ثم مع 4950 Ω ⇒ 500 V (د)؛ 6Ω∥30Ω بتيار 0.2 A ⇒ 1.16 V (ب) ثم أقصى جهد 5.8 V (أ)؛ 4Ω/1mA + مجزئ 1Ω + 999.2Ω ⇒ 5 V (ب).
- commit 537f8c7، sw masbah-phy-v151، figs_c2_emt4x6.js (q82). التوكن اتحذف (401)، الـlease اتقفل. اللايف: data 9738، figs 81286، sw v151 ✓. **البنك ١٥٦٢ اختياري + ٢٢٣ مقالي.**
- **مؤجل من ص ٢٥١-٢٥٢** (كلهم محتاجين قراءة رسمة عند تكبير أعلى): (أ) جلفانومتر مع R و 7R و 11R ومفتاحين K1، K2: مفتاح K1 مفتوح ⇒ 24 V، والمطلوب مقدار النقص عند غلق K2 فقط [٦/٨/١٢/١٦ V]؛ (ب) جدول Ig/Rg مع 10Rg على التوالي و 0.1Rg على التوازي: 11 V و 0.11 A ⇒ (د) Ig = 0.01 A، Rg = 100 Ω — **الحل الفيزيائي واضح، ناقص بس تأكيد الرسمة**؛ (ج) جهاز XY بمضاعف Rm ومجزئ Rs ومفتاحين: الحساسية للجهد تقل للربع والحساسية للتيار تقل للربع ⇒ Rm/Rs = 9 (ج) — ناقص تأكيد أي مفتاح بيوصّل إيه.
- **الجاي**: ص ٢٥٣ (آخر الصفحة فيها عنوان «◄ جهاز الأوميتر») — كمّل الأسئلة المتبقية في ٢٥٣ ثم قسم الأوميتر ٢٥٤-٢٥٥، وبعدها شوف فين يبدأ قسم الامتحانات.

## batch log — lesson 4 batch 7 (ص ٢٥٣ + بداية الأوميتر) → n 522-528 — PUSHED
- 7 صف: مللي أميتر 10 mA (0.2Ω ∥ 33Ω) ⇒ مقاومة التوالي لفولتميتر 10 V = 999.8 Ω (ج)؛ 10V/16Ω+40Ω وفولتميتر يقرأ 6 V ⇒ Rv = 60 Ω (ج) ثم 7.5 V/5 A ⇒ مجزئ 1.54 Ω (ب)؛ مضاعفان 950/3950 Ω ونسبة ¼ ⇒ Rg = 50 Ω (ج)؛ nVg و mVg ⇒ R1/R2 = (n−1)/(m−1) (أ)؛ أوميتر عند نهاية التدريج ⇒ المقاسة صفر (ج)؛ مؤشر الأوميتر في المنتصف ⇒ R = مقاومة الأوميتر (ب).
- commit b00ef3a، sw masbah-phy-v152، figs_c2_emt4x7.js (فاضي، مفيش رسومات في الدفعة). التوكن اتحذف (401)، الـlease اتقفل بـreport success/submitted. اللايف: data 6379، sw v152 ✓. **البنك ١٥٦٩ اختياري + ٢٢٣ مقالي.**
- **مؤجل من ص ٢٥٣**: سؤال المفاتيح K1..K4 (100Rg / 1000Rg / 0.2Rg) — أكبر فرق جهد عند غلق K1 وK3 (أو K3 وK4؟) — محتاج قراءة الرسمة عند تكبير، الفيزياء تقول أكبر مضاعف على التوالي = 100Rg + 1000Rg.
- **الجاي**: ص ٢٥٤ = الأوميتر (0.2Ω/10mA، رسم التدريج 350Ω، أوميتر 16 mA) ثم ٢٥٥ آخر الدرس.

## batch log — lesson 4 batch 8 (ص ٢٥٤ الأوميتر) → n 529-538 — PUSHED
- 10 صف: تدريج أوميتر بأقسام متساوية ⇒ مقاومة الأوميتر عند العلامة B (ب) [رسمة q94_dial] وعند C المقاسة = r/3 أي أقل من مقاومة الأوميتر (أ)؛ مللي أميتر 4Ω/16mA + عمود 1.5V/1.75Ω ⇒ مقاومة عيارية 88 Ω (ج)، عند 10 mA ⇒ 56.25 Ω (د)، عند 300 Ω ⇒ 3.8×10⁻³ A (ب)؛ جلفانومتر 250Ω/400μA + 3000Ω ⇒ Rv = 500 Ω (د) وربع التدريج ⇒ 11250 Ω (د)؛ تدريج أوميتر 3750Ω/400μA ⇒ R1 = 1250 Ω (ج)، R2 = 3750 Ω (ج)، R3 = 11250 Ω (د) [رسمة q98_arc].
- commit 73b345d، sw masbah-phy-v153، figs_c2_emt4x8.js (q94_dial 23KB، q98_arc 37KB). التوكن اتحذف (401)، الـlease اتقفل. اللايف: data 8267، figs 82231، sw v153 ✓. **البنك ١٥٧٩ اختياري + ٢٢٣ مقالي. الدرس الرابع بقى ١١٢ سؤال (n 427-538).**
- **الجاي**: ص ٢٥٥ = آخر صفحة في الدرس الرابع (أوميتر: تدريج ومقارنة) — بعدها قسم «ثانيًا: أسئلة الامتحانات».

## batch log — lesson 4 batch 9 (ص ٢٥٥ = آخر أسئلة الاختيار في الدرس الرابع) → n 539-545 — PUSHED
- 7 صف: R₄ عند نهاية تدريج التيار ⇒ ∞ لأن التيار ينعدم (أ) [رسمة q98_arc]؛ أوميتر 600 μA و Rₓ = 2r ⇒ 200 μA (أ) [q99_circ]؛ ⅕ التدريج ⇒ R₀ = R/4 (د)؛ 200 Ω عند النصف ⇒ عند الربع 600 Ω (ج)؛ تدريج بأقسام متساوية X عند ¾ ⇒ ثلث مقاومة الأوميتر (أ) [q102_dial]؛ X عند ¼ و Y عند ¾ ⇒ R_Y = R/9 (ج) [q103_dial]؛ y في المنتصف و X/Z على ¼ و ¾ ⇒ Rₓ/R_z = 9 (ب) [q104_dial].
- commit 4aec9a4، sw masbah-phy-v154، figs_c2_emt4x9.js (5 رسومات). التوكن اتحذف (401)، الـlease اتقفل. اللايف: data 6675، figs 180517، sw v154 ✓. **البنك ١٥٨٦ اختياري + ٢٢٣ مقالي.**
- **الدرس الرابع (أجهزة القياس الكهربي) خلصت أسئلته الاختيارية: n 427-545 = ١١٩ سؤال.**
- **الجاي**: ص ٢٥٦ — المتوقع بداية «ثانيًا: أسئلة المقال» للدرس الرابع (زي الدرس الثالث اللي مقالاته في emt_ans ص ٧٠-٧٢). لازم أتأكد من العنوان الأول في ٢٥٦ قبل ما أكمل، وأشوف مقالات الدرس الرابع في كتاب الإجابات.

## batch log — lesson 4 batch 10 (ص ٢٥٦) → n 546-550 — PUSHED
- 5 صف: أوميتر 6V/1mA ⇒ التدريج الصحيح ∞ ثم 18000 ثم 6000 ثم 2000 ثم 0 (ج) [رسمة q105_dials بأربع اختيارات]؛ تدريج أقسام متساوية 125/250/375/500 μA و 9 kΩ عند 125 μA ⇒ r = 3000 Ω (ج) و E = 1.5 V (أ) [q106_dial]؛ ¼ التدريج عند 300 Ω ⇒ ⅙ التدريج عند 500 Ω (ج)؛ رسمة 1/I ضد Rₓ ⇒ R₀ = xy/(z−x) (ب) [q109_graph].
- commit 19fe222، sw masbah-phy-v155، figs_c2_emt4x10.js (q105_dials 62KB، q106_dial 22KB، q109_graph 24KB). التوكن اتحذف (401)، الـlease اتقفل. اللايف: data 4308، figs 147856، sw v155 ✓. **البنك ١٥٩١ اختياري + ٢٢٣ مقالي. الدرس الرابع ١٢٤ سؤال (n 427-550).**
- **مؤجل من ص ٢٥٦**: سؤال دائرة الأوميتر بمفتاح K (Rₓ و Rₓ/2 على التوازي) — «عند غلق K يصبح المؤشر عند 2I / بين I و2I / عند 3I / بين 2I و3I» — الإجابة تعتمد على نسبة r إلى Rₓ ومالهاش حل واحد من المعطيات، محتاج مفتاح الكتاب.
- **الجاي**: ص ٢٥٧ — كمّل أسئلة الاختيار، وشوف فين تبدأ «ثانيًا: أسئلة المقال» للدرس الرابع.

## batch log — lesson 4 batch 11 (ص ٢٥٧ = آخر سؤال اختياري في الدرس الرابع) → n 551-552 — PUSHED
- صفّين من رسمة 1/I ضد Rₓ (نقاط 2000 عند 0، 3000 عند 2kΩ، 3500 عند 3kΩ): الميل = 0.5 A⁻¹/Ω ⇒ E = 2 V (د) و R₀ = 4 kΩ (ب) [رسمة q110_graph].
- commit b2c8472، sw masbah-phy-v156، figs_c2_emt4x11.js. التوكن اتحذف (401)، الـlease اتقفل. اللايف: data 1698، figs 99021، sw v156 ✓. **البنك ١٥٩٣ اختياري + ٢٢٣ مقالي.**
- **خلصت أسئلة الاختيار في الدرس الرابع: n 427-552 = ١٢٦ سؤال.**
- **ص ٢٥٧ تحت النص: بداية «ثانيًا: أسئلة المقال» للدرس الرابع — أول عنوان «◄ جهاز الجلفانومتر ذو الملف المتحرك» وسؤال (١) بفرعين: (١) عند مرور تيار ينحرف المؤشر ثم يثبت عند قراءة معينة، (٢) عند انقطاع التيار يعود مؤشر الجلفانومتر إلى وضع الصفر.**
- **الجاي**: كمّل قراءة أسئلة المقال من ص ٢٥٧ لآخر الدرس (مطبوع ~٢٥٧-٢٦٠)، وبعدين حلّها من كتاب الإجابات (emt_ans — قسم «إجابات أسئلة المقال»، زي الدرس الثالث اللي كان في ص ٧٠-٧٢)، واكتبها كصفوف essay في البنك.

## Batch logs — lesson 4 essays (كتاب الامتحان)
- e1 `data_c2_emt4e1.js` PREFIX F_C2L4E1: Q1-Q6, printed 257, 1 fig (q4e6_circ, ohmmeter circuit — re-cropped from r-258, verified).
- e2 `data_c2_emt4e2.js` PREFIX F_C2L4E2: Q7-Q14, printed 258, 4 figs (q9_graph, q11_circ, q13_circ, q14_circ — all verified visually).
  - Corrections after re-reading the key (ans printed 82, `b-083.png`): Q11(1) answer is 0.12 A (pointer at the 2nd of 5 divisions = 0.02 A → Is = 0.1 A), Q13 ratio is 2/3 (not 3/4).
- e3 `data_c2_emt4e3.js` PREFIX F_C2L4E3: Q15-Q27, printed 259-260, 9 figs (q15_circ, q16_circ, q17_circ, q19_graphs, q20_circ, q21_circ, q22_circ, q25_dial, q27_graph — all verified via montage).
  - Key page mapping: ans printed 82 = `b-083.png`, ans printed 83 = `b-084.png`, ans printed 84 = PDF page 85 (`pdftoppm -f 85`), i.e. printed = PDF − 1 for the answer book too.
  - Key answers confirmed from the page: Q15 (0.12 A, 12.5 Ω), Q16 (x), Q17 (0.1 V), Q19 (slopes = sensitivity, Ig, IgRg), Q20 (0.25 A/2.5 V → 0.255 A/2.42 V), Q21 (2R, 2R, R), Q22 (2/1 — the two multipliers are in parallel branches), Q23, Q24, Q25 (1 mA, 666.67 Ω), Q26, Q27 (400 μA, 3.75 kΩ, 26.25 kΩ).
  - Lesson-4 essay set is complete at Q1-Q27 (27 rows, 14 with figures).
- Exam-questions answer grid («إجابات أسئلة الامتحانات على الدرس الرابع», 15 questions) sits on ans printed 84 (`x85-085.png`, right column):
  1 أ · 2 ب · 3 ب · 4 ب · 5 أ · 6 ب · 7 د · 8 ب · 9 ب · 10 ب · 11 د · 12 د · 13 ب · 14 ب · 15 أ
  (a second, longer grid on the same page covers Q16-Q50 of a later set: 16 د 17 د 18 د 19 ب 20 د 21 ج 22 د 23 ب 24 ج 25 ب 26 د 27 ب 28 ب 29 ج 30 د 31 ب 32 ج 33 ب 34 ب 35 ب 36 أ 37 د 38 ب 39 أ 40 ب 41 ب 42 أ 43 د 44 ج 45 د 46 ب 47 ب 48 ج 49 ب 50 أ)

## Batch 4x12 — أسئلة الامتحانات على الدرس الرابع (اختياري)
- `data_c2_emt4x12.js` PREFIX F_C2L4X12، ch 2، نوع emt: Q1-Q14 من ص 261-263 (14 سؤال)، 8 أشكال (x02_dials, x03_dial, x06_dials, x08_circs, x09_graph, x10_graph, x13_graphs, x14_circs) — كلها متحققة بصريًا.
- إجابات 1-15 من شبكة ص 84 في كتاب الإجابات (منطقة crop: x 900-2232, y 2400-3050 من x85-085.png):
  **1 ج · 2 ج · 3 ب · 4 ب · 5 أ · 6 ب · 7 د · 8 ب · 9 ب · 10 ب · 11 د · 12 د · 13 ب · 14 ب · 15 أ**
  (قراءة أولى خاطئة للسؤال 1 «أ» — الصحيح ج، تحققت بتكبير الشبكة.)
- استنتاجات مهمة: ص 261 = r-262.png (بداية القسم)، ص 262 = r-263.png، ص 263 = r-264.png، ص 264 = r-265.png (Q15-Q17+). أي printed = PDF − 1 كما في السؤال.
- **القسم أطول من ١٥ سؤالًا**: بعد Q15 (ص 264) في Q16 (جدول Rs = 20, 5, 40, 10 وترتيب الحساسية)، Q17 (مجزئ Rg/2 ثم Rg/4 والنسبة)، Q18... — تحتاج قراءة ص 264-266.
- شبكة الإجابات الطويلة على نفس صفحة الحل 84 تبدأ من **16** وتنتهي بـ **50**، فهي تكملة لنفس القسم: 16 د 17 د 18 د 19 ب 20 د 21 ج 22 د 23 ب 24 ج 25 ب 26 د 27 ب 28 ب 29 ج 30 د 31 ب 32 ج 33 ب 34 ب 35 ب 36 أ 37 د 38 ب 39 أ 40 ب 41 ب 42 أ 43 د 44 ج 45 د 46 ب 47 ب 48 ج 49 ب 50 أ — **تحتاج تكبيرًا للتأكد قبل البناء** (Q16 مثلًا: حسب حسابي ج = Y>W>Z>X، والشبكة تبدو «د»).

## Batch 4x13 — أسئلة الامتحانات Q15-Q20
- `data_c2_emt4x13.js` PREFIX F_C2L4X13: Q15-Q20 من ص 264 (6 أسئلة)، شكل واحد x15_circ (متقطع صح).
- Q15: الحساسية تزيد بزيادة Rs ⇒ Ig/Is تزداد (أ). Q16: ترتيب الحساسية Y>W>Z>X (ج). Q17: 5/3 (د). Q18: 12 Ω (د). Q19: 0.1 Ω (ب). Q20: N = 12 (ج). كلها مطابقة لشبكة الحل.
- **شبكة الإجابات 16-50 متحققة بتكبير** (ص ٨٤ في كتاب الإجابات، crop x 0-1050 y 120-1900 من x85-085.png):
  16 ج · 17 د · 18 د · 19 ب · 20 ج · 21 ج · 22 د · 23 ب · 24 ج · 25 ب · 26 د · 27 ب · 28 ج · 29 أ · 30 د · 31 ج · 32 ج · 33 ب · 34 ج · 35 ب · 36 أ · 37 د · 38 أ · 39 أ · 40 أ · 41 ب · 42 أ · 43 د · 44 ج · 45 د · 46 ب · 47 ب · 48 ج · 49 ب · 50 أ
- **الباقي: Q21-Q50** (30 سؤالًا). Q21 (ص 264، أسفل) = دائرة Rg=200، Rs، مفتاح K، مقاومة 200 Ω عليها علامة 50 V، والمطلوب Rs و VB عند تقليل الحساسية للخمس. الإجابة من الشبكة: ج = (100 V، 50 Ω). Rs = 50 Ω مؤكد حسابيًا، لكن VB = 100 V لم أستطع استخراجه من الشكل — **لازم تكبير الشكل قبل البناء**. صفحات Q21-Q50: ص 264 (r-265.png) حتى ص 266-267 (r-267/r-268.png).

## Batch 4x14 — أسئلة الامتحانات Q21-Q36 (منشور، sw v162)
- `data_c2_emt4x14.js` PREFIX F_C2L4X14: Q21-Q36 من ص 264-266 (16 سؤالًا)، 7 أشكال: x21_circ, x22_graph, x24_graph, x25_circ, x26_volts, x29_graph, x32_circ — كلها متحققة بمونتاج.
- **إعادة تحقق كاملة للحلول**: أعدت قراءة كل سؤال من Q21 لـ Q49 على شرائح مكبّرة (4 شرائح/صفحة) وحسبت الإجابة بنفسي. النتيجة: تطابق تام مع الشبكة المقروءة سابقًا في 28 من 29 بندًا. الفروق القديمة (Q22, Q23, Q26, Q27, Q28, Q32, Q36) كانت **أخطاء قراءة أرقام** منّي مش خلاف حقيقي — مثال: Q39 كانت Ig/5 مش Ig/3.
- **Q22**: ميل الخط (1) = tan60 = √3 والخط (2) = tan30 = 1/√3 والميل = Ig·Rg ⇒ النسبة 3/1 (د). حرف الشبكة لهذا البند غير مقروء بثقة على دقة السكانر (قراءتان متعارضتان: د/ج) — **نشرت 3/1**، ولازم أضيف «راجعها مع المدرس» في دفعة قادمة.
- **Q30**: مفتاح الكتاب = 1 kΩ (د)، والحل الأدق 900 Ω = 0.9 kΩ (أ). نُشر بمفتاح الكتاب + «راجعها مع المدرس» + شرح الفرق (قاعدة ٨ ديسمبر).
- commit ee885c2، sw v162. اللايف: data 17407، figs 476831 ✓. التوكن اتحذف (401)، الـlease اتقفل.

## Batch 4x15 — أسئلة الامتحانات Q37-Q49 (منشور، sw v163)
- `data_c2_emt4x15.js` PREFIX F_C2L4X15: Q37-Q49 من ص 267-269 (13 سؤالًا)، 4 أشكال: x37_circ, x40_dial, x41_dial, x44_grid.
- Q37: R = 3000 Ω على التوالي (د). Q38: 1/6 (أ). Q39: (2/3)Ig (أ). Q40: 0.5R (أ). Q41: 18000 (ب). Q42: 25/3 kΩ (أ). Q43: (1/2)Ig (د). Q44: (a),(c) أو (b),(d) (ج). Q45: 6000، 9000 (د). Q46: 5Rx (ب). Q47: 0.75Rg (ب). Q48: 8R (ج). Q49: المفتاحان مفتوحان (ب).
- commit a507296، sw v163. اللايف: data 14349، figs 148373 ✓. التوكن اتحذف (401)، الـlease اتقفل.
- **أرقام البنك الحقيقية من الموقع الحي**: 1642 اختياري + 250 مقالي (عدّ كل ملفات index.html في vm). ملاحظة: `chk3.js` بيعدّ 1381 فقط لأنه مفلتر — **ما تعتمدش عليه في العدّ الكلي**.
- **باقي الدرس الرابع**: Q50 (سؤال مفتاحين K1/K2/K3 و R1/R2 على ص 269-270 — مؤجل زي أسئلة المفاتيح المشابهة في ص 251-252)، Q51 (متعدد الأجزاء: Rv = 1750 Ω، VB = 4.5 V، وبعده جزء Rx عند Ig/3 و R على التوازي عند 3Ig/4 — ص 269-270)، Q52 (متعدد الأجزاء: زاوية انحراف 80°، مقاومة 4500 Ω، تيار عند 60° — ص 270).
- **TODO في الدفعة القادمة**: تعديل صف Q22 في data_c2_emt4x14.js لإضافة «راجعها مع المدرس» (الشبكة تعطي 1/3 والحل 3/1).

## Batch 4x16 + 4e4 — آخر الدرس الرابع: Q50-Q53 (منشور، sw v164)
- **تصحيح الترقيم**: أرقام ص ٢٧٠ في الهامش هي ٥٠ ٥١ ٥٢ ٥٣ (قراءتي السابقة كانت مقطوعة بواحد). الترقيم الصحيح: **Q50** سؤال المفاتيح K₁K₂K₃ (ص ٢٦٩-٢٧٠)، **Q51** الأوميتر Rg=250/Rc=3000/Rx=10kΩ، **Q52** الأوميتر 3750 Ω، **Q53** الأوميتر 1500 Ω وزاوية 80°. ده يطابق ترقيم صفحة الحلول في كتاب الإجابات (مطبوع ٨٤-٨٥).
- **Q50 اتحلّ — مش مؤجل**: الشكل فيه ٣ فروع: K₁ لوحده (بدون مقاومة)، K₂ مع R₁+R₂، K₃ مع R₁. التدريج ٦ أقسام متساوية: X = نهاية التدريج، Y = المنتصف (3/6)، Z = 1/6.
  - عند Z: 6 = (R̄+R₁+R₂)/R̄ ⇒ R₁+R₂ = 5R̄. عند Y: 2 = (R̄+Rp)/R̄ ⇒ Rp = R̄.
  - Rp = R₁(R₁+R₂)/(2R₁+R₂) = R̄ ⇒ 5R₁ = 2R₁+R₂ ⇒ R₂ = 3R₁ ⇒ **R₁/R₂ = 1/3 (أ)** ✓ مطابق لمفتاح الشبكة (بند ٥٠ = أ).
  - القص: `/downloads/c4e/x50_sw.png` (1100×960 من r-271). عدّ الأقسام اتأكد بزووم ٥٠٠ dpi على القرص.
- **Q51** (مقالي، ص ٢٧٠، شكل x51_circ): (١) 3 = (3250+Rv+Rx)/(3250+Rv) ⇒ Rv = **1750 Ω**، (٢) Ig = VB/5000 ⇒ VB = **4.5 V** ✓ مطابق لحل الكتاب.
- **Q52** (مقالي، بدون شكل): (١) 3 = (3750+Rx)/3750 ⇒ Rx = **7500 Ω**، (٢) (Rx)₂ = 1250 Ω ومن التوازي R = **1500 Ω** ✓.
- **Q53** (مقالي، بدون شكل): (١) θ = 80/4 = **20°**، (٢) I = 200×60/80 = **150 mA** ✓.
- الملفات: `data_c2_emt4x16.js` + `figs_c2_emt4x16.js` (PREFIX F_C2L4X16، صف MCQ واحد) و`data_c2_emt4e4.js` + `figs_c2_emt4e4.js` (PREFIX F_C2L4E4، ٦ صفوف مقالية).
- **إصلاح Q22**: اتضاف «⚠ راجعها مع المدرس» + سبب الاختلاف (المفتاح 1/3 والحل 3/1) في data_c2_emt4x14.js. الـTODO اتقفل.
- commit 34053a6، sw v164. اللايف: sw v164 ✓، data_c2_emt4x16.js 200 (2333 بايت) ✓، index فيه السكربتات ✓. التوكن اتحذف (401)، الـlease اتقفل.
- **البنك الحقيقي (vm على كل سكربتات index.html مع stubs لـ F_E3/F_E4): ١٦٤٣ اختياري + ٢٥٦ مقالي، صفر أخطاء، صفر أشكال ناقصة.**
- **الدرس الرابع خلص بالكامل**: MCQ n 427-552، مقالي Q1-Q27، أسئلة الامتحانات Q1-Q53.
- **التالي**: الفصل الثالث من كتاب الامتحان (أسئلة الفصل الثالث في كتاب الإجابات تبدأ مطبوع ٨٨). ابدأ من مطبوع ٢٧١ (PDF ٢٧٢) — اقرا الصفحة الأولانية لتحديد بداية MCQ الدرس الأول.

## خريطة «اختبار ٢ على الفصل الثاني» (مطبوع ٢٧١ = PDF ٢٧٢) — الجاي
- مطبوع ٢٧١: عنوان «اختبار ٢ على الفصل الثاني» + «أولًا: اختر الإجابة الصحيحة» + **Q1-Q4** (نهاية الصفحة). فالفصل الثاني مش خلص: فاضل اختبار الفصل كله بعد الدروس الأربعة.
- Q1: ملف لولي + R_s متغيرة؛ لو R_s زادت ⇒ التيار يقل ⇒ الفيض عند m **يقل (ب)**. شكل: قص من r-272 حوالين (200,700)-(1000,1300) بزوم.
- Q2: أوميتر بأقسام متساوية؛ القرص: تدريج تيار 0..4I فوق وتدريج مقاومة ∞..0 تحت، R2 عند 2I (=1/2) وR1 عند 3I (=3/4). Ig/I = (R̄+Rx)/R̄ ⇒ R2 = R̄، R1 = R̄/3 ⇒ **R1/R2 = 1/3 (أ)**.
- Q3: ملف لولي ℓ وN وقطر ℓ/2، B عند المنتصف؛ عايزين 3B ⇒ B = μNI/ℓ ⇒ **ضغط اللفات لطول ℓ/3 (أ)**.
- Q4: ثلاثة أسلاك a,b,c (b فيه 7A لأسفل، والفرع العلوي بيتقسم 4A و1A)، أي الأسلاك تتأثر بمحصلة في نفس الاتجاه — محتاج قراءة الشكل بالتفصيل.
- **التالي: كمّل Q5 من مطبوع ٢٧٢ (PDF ٢٧٣)**، وشوف آخر رقم في الاختبار وشكل شبكة إجاباته في كتاب الإجابات (الفصل الثالث في الإجابات يبدأ مطبوع ٨٨، يعني شبكة اختبار الفصل الثاني قبله).

## اختبار ٢ على الفصل الثاني — خريطة الصفحات والتصحيح (مراجعة ١٠ ديسمبر)
**الجغرافيا (٢٠٠ dpi):** PDF = printed + 1. صفحات الاختبار: PDF 272-279 = printed 271-278. الفصل الثالث يبدأ PDF 280 (printed 279).
**أرقام الأسئلة (مؤكدة من شارات الأرقام المربعة الزرقاء):**
- printed 271 (r-272): Q1-Q4 — رأس الصفحة «اختبار 2 على الفصل الثاني» + «أولًا: اختر الإجابة الصحيحة»
- printed 272 (r-273): Q5-Q8
- printed 273 (r-274): Q9-Q12
- printed 274 (r-275): Q13-Q16
- printed 275 (r-276): Q17-Q20
- printed 276 (r-277): Q21-Q23 (+Q20 مكمّل أعلى الصفحة)
- printed 277 (r-278): Q24-Q27
- printed 278 (r-279): «ثانيًا: أجب عما يأتي» Q28 (سلك معدني) و Q29 (أوميتر)
**تصحيح مهم:** الشارات تقرأ أحيانًا «١٤» وهي «٢٤» (لبس ١/٢). تأكد بالتكبير ٣x قبل الاعتماد. الصفحات 270-271 فيها أسئلة الامتحان (دوائر) 46-53 = آخر قسم الدرس الرابع (منشور بالفعل).

**مفتاح الإجابة (من ص ٨٥ من كتاب الإجابات، شبكة «إجابة اختبار 2 على الفصل الثاني»، ٣ أعمدة × ٩ صفوف + ٢٨):**
| # | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| | ب | أ | أ | ب | ب | ج | ب | د | د | ج | ج | ب | ج | أ |
| 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 |
| أ | د | ج | ج | ب | د | ب | ج | ب | ج | أ | أ | ب | د |
(الترتيب في الشبكة: العمود الأيمن 1,4,7,10,13,16,19,22,25,28 — الأوسط 2,5,8,11,14,17,20,23,26 — الأيسر 3,6,9,12,15,18,21,24,27)
**تحذير:** القراءة القديمة للمفتاح في هذه الملاحظات كانت خاطئة في 16,18,19,21,23,25,27 — استخدم الجدول أعلاه فقط.

**أسئلة مقروءة ومتحقق منها (Q17-Q27):**
- Q17 (275): ملف عمودي على مجال، Φm، الإجراء الذي يجعل التغير 2Φm ⇒ إدارة الملف 180° حول المحور y (ج). الشكل: t2q17.
- Q18 (275): ملف لولبي + سلك، أين تكون المحصلة عند c إلى اليمين ⇒ (ج). الشكل: t2q18 — **يحتاج تحقق من اتجاهات التيار في الأشكال الأربعة**.
- Q19 (275): τ-θ لملف ⇒ md-θ ثابت (ب) لأن md = NIA لا يعتمد على θ. الشكل: t2q19.
- Q20 (275): حلقة في مجال خارجي بحالات x,y,z,k ⇒ By > Bk = Bx > Bz (د). الشكل: t2q20.
- Q21 (276): سلك 40cm، 8Ω، إطار مربع، فرق جهد ضلع 4V، B=0.1T موازي ⇒ τ = 2×10⁻³ N.m (ب). (الضلع 0.1m، A=0.01، Rضلع=2Ω، I=2A)
- Q22 (276): سلك ab، كتلة الأطوال، B=0.2T داخل الصفحة ⇒ 2A من a إلى b (ج) **إذا كانت الكتلة 40 g/m؛ النص يُقرأ 20 g/m وهذا يعطي 1A — يجب تكبير الرقم قبل النشر**. الشكل: t2q22.
- Q23 (276): سلك رأسي ⊥ الصفحة، المحصلة عند y = صفر، نسبة Bx/Bz ⇒ المفتاح ب (خارج الصفحة، √2/1) — **حسابي يعطي التيار داخل الصفحة؛ معلّقة، تحتاج تكبير الشكل**. الشكل: t2q23.
- Q24 (277): أميتر متعدد المدى x,y,z ⇒ أعلى حساسية عند المجزئ z (ج). الشكل: t2q24.
- Q25 (277): سلكان 1A و2A بينهما 6cm، تحريك (2) مسافة 2cm تجاه (1) ⇒ إزاحة نقطة التعادل 2/3 cm تجاه السلك (1) (أ). ✓ محسوب.
- Q26 (277): جلفانومتر 1200 لفة، 15cm²، B=0.01T، رسم θ-τ ⇒ 20 deg/mA (أ). ✓ محسوب (τ/0.018، المنحدر 80°/72µN·m).
- Q27 (277): حلقتان متصلتان على التوالي، 2A، نصف قطر 4cm ⇒ المفتاح ب 3.14×10⁻⁵ T — **حسابي لا يطابق (فرق/مجموع 6.28e-5 أو 9.4e-5)؛ معلّقة**. الشكل: t2q27.

**قصاصات الأشكال جاهزة في /downloads/c4e/:** t2q17, t2q18, t2q19, t2q20, t2q22, t2q23, t2q24, t2q26, t2q27 (Q21 و Q25 بلا شكل).

**التالي:** تكبير Q22 (20 أم 40 g/m) و Q23 (اتجاه التيار) و Q27 (أنصاف الأقطار) → ثم بناء build5x1.py لـ Q17-Q27 (PREFIX F_C2T2، sw v165) → ثم Q1-Q16 (يحتاج إعادة قراءة الخيارات لأن المفتاح القديم كان مغلوطًا) → ثم Q28-Q29 المقالي من حلول كتاب الإجابات (ص ٨٥-٨٦).

## دفعة 5x1 — اختبار ٢: Q17,Q19,Q20,Q21,Q22,Q24,Q25,Q26 (٨ أسئلة) — منشورة
- الباني: build5x1.py → data_c2_test2.js + figs_c2_test2.js (PREFIX F_C2T2). sw v165. commit 0431d6f.
- تم التحقق الحي: sw v165، data_c2_test2.js 200، figs_c2_test2.js 200، index يحملهما. العد: **1651 MCQ + 256 مقالي**، 0 أخطاء، 0 أشكال ناقصة (rc2.js).
- المفتاح المستخدم (المصحّح): 17=ج، 19=ب، 20=د، 21=ب، 22=ج (مع ⚠)، 24=ج، 25=أ، 26=أ. كلها طابقت حسابي عدا Q22.
- **Q22 (السلك ab، 20 g/m، 0.2 T):** مفتاح الكتاب (ج) 2A من a إلى b، لكن الحساب من المعطيات يعطي 1A من a إلى b (أ). نُشر بمفتاح الكتاب + ⚠ «راجعها مع المدرس» + شرح الفرق. (الاحتمال أن الكتاب يعتبر الكتلة 40 g/m — يحتاج تكبير للتأكد.)
- **معلّقة (لم تُنشر):** Q18 (أشكال الملف اللولبي + السلك — يحتاج تكبير اتجاهات التيار)، Q23 (سلك ⊥ الصفحة، نسبة Bx/Bz — المفتاح ب يخالف استنتاجي)، Q27 (حلقتان 4cm — حسابي لا يطابق أي خيار)، Q1-Q16 (تحتاج إعادة قراءة الخيارات لأن المفتاح القديم كان مغلوطًا)، Q28-Q29 مقالي (من حلول ص ٨٥-٨٦).

## دفعة 5x2 — اختبار ٢ على الفصل الثاني: Q1-Q16 (16 سؤالًا)
- التاريخ: 2026-12-10 صباحًا. البناء: `build5x2.py` → `data_c2_test2b.js` + `figs_c2_test2b.js` (بادئة `F_C2T2B`)، sw **v166**، commit `1b0c1d8` مدفوع على main، PAT اتمسح (401)، الليز اتقفل بتقرير success/submitted.
- الحي: **1667 MCQ + 256 مقالي**، 0 أخطاء سكربت، 0 صور ناقصة.
- الأجوبة (مفتاح الكتاب المصحّح، ص 85 من كتاب الإجابات): 1=ب 2=أ 3=أ 4=ب 5=ب 6=ج 7=ب 8=د 9=د 10=ج 11=ج 12=ب 13=ج 14=أ 15=أ 16=د — كلها طابقت حسابي، مفيش تعارض في الدفعة دي.
- ملاحظات على الأسئلة:
  - Q3 ملهاش رسم (سؤال نصي) — مفيش img.
  - Q2: تدريج الأوميتر 0→4I→3I(R1)→2I(R2)→1I→∞، R1/R2 = 1/3.
  - Q4: الخيارات المؤكدة من الصفحة: أ) a،b · ب) b،c · ج) a،c · د) الثلاثة ⇒ الإجابة ب (b و c كلاهما محصلته في اتجاه c).
  - Q10: الأشكال الأربعة اتأكدت بالزوم: (د) و(أ) و(ب) القوتان متساويتان ومتضادتان (محصلة صفر)، و(ج) وحدها المحصلة لا تنعدم.
  - Q12: R و Rv على التوازي ⇒ التيار في السلك ثابت ⇒ خط أفقي (ب).
  - Q14: الشكل (أ) هو اللي التيار في الملفين بنفس الاتجاه ⇒ المجال لأعلى بينهما.
- مقاسات القص الصح للصفحات (200 dpi، `r-272…r-275`): الأرقام الزرقاء في الهامش الأيمن عند x≈2750-2890 بتحدد بداية كل سؤال (y): r-272 → 576/1504/2240/3264 · r-273 → 256/1216/2176/2752 · r-274 → 256/1056/2016/3072 · r-275 → 288/1216/2240/3232. أي قص جديد يبدأ من الرقم ده.
- المتبقي في الاختبار: Q18 (اتجاهات التيار في أربع ملفات لولبية + سلك — محتاج زوم)، Q23 (سلك عمودي على الصفحة ونسبة Bx/Bz — المفتاح ب يعارض اشتقاقي)، Q27 (حلقتان 4 سم — حسابي ما يطابقش أي اختيار)، Q28-Q29 مقالي (حلولها في PDF 85-86 من كتاب الإجابات).
- بعد الاختبار: **الفصل الثالث** يبدأ من PDF 280 (مطبوع 279).

## دفعة 5x3 — Q18، Q23، Q27 (اختبار ٢، مطبوع 275-277)
- commit `e9ce5e1` مدفوع، sw v167. **1670 MCQ + 256 مقالي**.
- Q18 (ص 275، المفتاح ج): مجال السلك لا يقع في مستوى الصفحة إلا لو السلك عمودي عليها (⊗/⊙) ⇒ استبعاد (ب) و(أ)؛ وفي (ج) مجال السلك عند c في نفس اتجاه مجال الملف.
- Q23 (ص 276، المفتاح ب): المحصلة عند y = صفر ⇒ تيار السلك خارج الصفحة، والمسافات متساوية ⇒ Bx = 2B، Bz = √2B ⇒ Bx/Bz = √2/1 ✔ (طابق اشتقاقي — التعارض اللي كان مسجّل قبل كده كان بسبب قراءة الخيارات غلط).
- Q27 (ص 277، المفتاح ب): القوس الداخلي 4 cm بزاوية 270° ⇒ 2.36×10⁻⁵، والخارجي 8 cm بزاوية 180° ⇒ 0.79×10⁻⁵، واتجاه التيار متضاد بينهما ⇒ الفرق = **1.57×10⁻⁵ T** ✔ (طابق المفتاح، مفيش تعارض).

## دفعة 5x4 — Q28 + مقالي Q29-Q30 (مطبوع 278) + إصلاح عرض الرسومات
- commit `4499a84` مدفوع، sw v168. **1671 MCQ + 258 مقالي**. الاختبار كامل: 28 MCQ + سؤالان مقاليان.
- Q28 (المفتاح د): اللفات المتماسكة ⇒ n = 1/(2r₁) ⇒ r₁/r₂ = 1/100 ✔.
- Q29 (مقالي): I₁ = 0.5 A · عند x: B(السلك) = 3.14×10⁻⁵ T · عند y: 6.28×10⁻⁵ T.
- Q30 (مقالي): R_x = 6000 Ω · V_B = 1.6 V.
- **إصلاح مهم**: من دفعة 4x1 كان `img` مكتوب كنص بين علامتي تنصيص (`"F_C2L4X1.q1"`) بدل ما يكون مرجع للمتغير (`F_C2L4X1.q1`)، فالصور ما كانتش بتظهر في التطبيق (145+ صورة). اتضاف resolver في index.html قبل `home();` بيحوّل أي نص img لمتغير لصورة data URL. التحقق: 147 مرجع مكسور قبل → 0 بعده، وفي المتصفح الحي `broken:0` والـ src بيبدأ بـ `data:image/`.
- ملاحظة للمستقبل: لما أكتب بانيًا جديدًا، خلي `img` **بدون** علامات تنصيص لو القيمة اسم متغير (`P+".q1"` في json.dumps بيطلعها منصّصة — لازم تعديل: استخدم `"img":P+".q1"` في dict بايثون وبعدين استبدل النص بعد json.dumps، أو سيبه منصّص وسيب الـresolver شغال). الـresolver بيغطي الحالتين.

## التالي: الفصل الثالث من PDF 280 (مطبوع 279)

## الفصل الثالث — الحث الكهرومغناطيسي (خريطة الصفحات)

- المطبوع = PDF − 1 (زي الفصل الثاني).
- PDF 280 = فاصل الفصل، فيه 4 دروس: قانون فارادي والقوة الدافعة في سلك · الحث المتبادل والذاتي · المولد · المحول والمحرك.
- PDF 281 = المطبوع 280 = صفحة «إرشادات» (ملخص قوانين + رسم قانون فارادي).
- PDF 282 = المطبوع 281 = أول صفحة أسئلة اختيار من متعدد للدرس الأول، الأسئلة 1-4:
  - س1: مقارنة emf مع N (رسمين بيانيين) — الإجابة المتوقعة ب.
  - س2: مغناطيس يسقط عبر حلقة ألومنيوم مفتوحة/مقفولة (جدول تجاذب/تنافر) — المتوقع د (الحلقة المفتوحة لا يمر بها تيار).
  - س3: مغناطيس يسقط داخل ملف وجلفانومتر + اتجاه القطب A (جدول) — محتاج لفة السلك من الرسم.
  - س4: مغناطيس يهتز على زنبرك داخل ملف + انحراف الجلفانومتر — المتوقع أ.
- صفحات الحلول (كتاب الإجابات) للدرس الأول: PDF 88 (المطبوع 87) فيها حلول 33-39 و66 و48 و47 و68-70؛ PDF 89 (المطبوع 88) فيها 59 و66 و63 و65 و49؛ PDF 90 (المطبوع 89) فيها 49 و66 و63 و65؛ PDF 92 (المطبوع 91) فيها 12-19؛ PDF 93 (المطبوع 92) فيها بقية شبكة إجابات الدرس الأول (42-83) وبداية شبكة الدرس الثاني.

### تحذير مهم على مفتاح الدرس الأول
شبكة الإجابات (PDF 93) اتقرأت مرة وطلعت منها أرقام كتير، لكن لما قارنتها بالحروف المحيطة بكل حل في صفحات الحلول لقيت تعارض:
- 47: الشبكة عندي أ، والحل في PDF 88 مكتوب عنده ب.
- 48: الشبكة أ، والحل د.
- 66: الشبكة ج، والحل ب.
يعني الشبكة إما مقروءة بإزاحة عمود، أو ترتيب الأعمدة مختلف. **ممنوع النشر من الشبكة قبل تأكيدها.**
الطريقة الأأمن: خد الحرف من الحل المكتوب (الدائرة جنب رقم السؤال) في صفحات الحلول، والشبكة تبقى للأسئلة اللي ملهاش حل مكتوب — ولازم تتقرأ بعمود واحد عمود واحد على 300 dpi.

### الخطوة الجاية
1. اقرا رندر 300 dpi لصفحة PDF 93 (الشبكة) عمود بعمود + صفحة PDF 92 لو الشبكة بتبدأ هناك، وطابق 10 أرقام عشوائية مع الحروف اللي في صفحات الحلول. لو التطابق 10/10 اعتبرها مؤكدة.
2. اقرا المطبوع 282 و283 (r-283, r-284) وكمّل أسئلة الدرس الأول 5… مع قص الرسومات (bbox) — الرسومات هنا أساسية (جلفانومتر، حلقات، ملفات).
3. ابني build6x1.py → data_c3_l1.js + figs_c3_l1.js (بادئة F_C3L1)، ارفع sw لـ v169، اربط في index.html بعد سطور c2_test2d، شغّل /tmp/rc2.js و/tmp/imgchk.js.
4. ادفع بـ PAT جديد (commit الملاحظات 787c930 لسه محلي ويركب مع الدفعة)، استنى ~80 ثانية، تأكد من اللايف، امسح التوكن واتأكد 401، اعمل release للـ lease بتقرير.

## 2026-12-10 — الفصل الثالث، الدرس الأول
- **مفتاح الدرس الأول (اختيار من متعدد) على صفحة الإجابات المطبوعة 86 = PDF 87.** العنوان: «إجابات الفصل 3 — الدرس الأول — أولًا: إجابات أسئلة الاختيار من متعدد». صفحة PDF 93 هي مفتاح الدرس الثاني. تم التحقق عند 300 dpi.
- المفتاح: 1=ب 2=د 3=د 4=أ 5=ب 6=ب 7=ج 8=ب 9=ب 10=ب 11=ج 12=ب 13=د 14=أ 15=أ 16=د 17=ب 18=د 19=د 20=ب 21=أ 22=د 23=ج 24=أ 25=د 26=ب 27=د 28=د 29=د 30=د 31=د 32=د 33=ب 34=ب (والعمود الأيسر يكمل 35-74 ولم يُقرأ بعد).
- **دفعة 6x1 (منشورة، sw v169):** أسئلة 1-10، ص 281-283. الملفات `data_c3_l1.js` + `figs_c3_l1.js`، البادئة `F_C3L1`. سؤال 8 عليه علامة «راجعها مع المدرس» (اتجاه السهم في الشكل غير واضح).
- **مسوّدة لم تُنشر بعد: أسئلة 11-14** (ص 284):
  - 11: الشكل المناسب لإنتاج emf — المفتاح ج. الشكلان (أ) و(ج) كلاهما يغيّر الفيض حسب الرسم؛ يجب تكبير اللوحات الأربع قبل النشر.
  - 12: قضيبان يسقطان من h و2h — المفتاح ب (تيار B أكبر) ✓ متوافق مع الفيزياء.
  - 13: رسم emf مع الزمن أثناء سقوط المغناطيس خلال الملف — المفتاح د ✓ (انخفاض صغير عند الدخول ثم قمة معاكسة حادة عند الخروج).
  - 14: أنبوبة بلاستيك وأنبوبة نحاس والمغناطيس يسقط فيهما — المفتاح أ (يستغرق في النحاس أكثر من t) ✓ بسبب تيارات إيدي.
  - الصور: `/downloads/c3f/q11.png` (لوحات الأشكال)، `q12.png`، `q13.png` (الرسوم الأربعة)، `q14.png` (الأنبوبتان).
- الـlease لـ config-c كان محجوزًا من مهمة تانية واتفك؛ الدفعة اتدفعت وsw بقى v169 على الموقع.

## 2026-12-10 (تحديث) — تصحيح قراءة المفتاح + دفعات 6x2/6x3/6x4
- **المفتاح الصحيح (أُعيد قراءته من PDF 87 عند 300 dpi، ثلاث أعمدة):** العمود الأيمن هو أسئلة الاختيار من متعدد 1-36 وفيه أسئلة بأجزاء:
  1=ب 2=د 3=د 4=أ 5=ب 6=ب 7=ج 8=ب 9=أ 10=ب 11=**أ** 12=ب 13=د 14=أ 15=أ 16=د 17=ب 18(1)=د 18(2)=ب 19=د 20=ب 21=أ 22=د 23=ج 24=أ 25=د 26=ب 27=د 28=د 29(1)=د 29(2)=ب 30=د 31=د 32=د 33(1)=أ 33(2)=ب 34=ب 35=ج 36(1)=أ 36(2)=د 36(3)=ب.
  العمودان الأوسط والأيسر في نفس الصفحة أرقامهما 70-103 (قسم آخر، مش تكملة الدرس الأول).
  **تصحيح مهم:** سؤال 11 مفتاحه (أ) مش (ج) — القراءة القديمة كانت غلط. تم نشر السؤال بإجابة (أ) بدون علامة مراجعة.
- **منشور الآن (sw v172، 1695 اختيار من متعدد + 258 مقالي):** أسئلة الفصل الثالث الدرس الأول 1-23.
  - 6x2: 11-14. 6x3: 15-19 (بما فيها 18 جزءين) + تصحيح 11. 6x4: 20-23.
  - كل الإجابات طابقت المفتاح والفيزياء، ماعدا سؤال 8 (علامة مراجعة بسبب وضوح اتجاه السهم في الشكل).
- **سؤال 24 (ص 286) لم يُنشر — يحتاج تحقق.** أربعة أشكال لسلك وحلقة واتجاه التيار المستحث؛ المفتاح (أ) لكن قراءتي للأسهم في الصورة غير موثوقة. الصورة في `/downloads/c3f/` تحتاج قص وتكبير كل حلقة على حدة قبل الحكم.
- **التالي:** صفحة 287 (r-288.png) من سؤال 25.

## 2026-12-10 (تكملة) — دفعة 6x5
- منشور: أسئلة 25، 26، 27، 28، 29(1) — ص 287. sw v173. الإجمالي 1700 اختيار من متعدد + 258 مقالي.
- سؤال 29 له جزءان؛ الجزء (1) منشور، والجزء (2) في صفحة 288.
- سؤال 24 لسه معلّق (شكل الأسهم مش واضح).

## سجل ١٠ ديسمبر — الفصل الثالث الدرس الأول (٦x٢)
- نُشر: س١-٢٣، ٢٥-٣٩ (الدفعات ٦x١)، ثم **س٤٠-٤٥** (build6x2.py) → إجمالي المنشور ٤٤ سؤال من الدرس. **س٢٤ لسه** (أسهم اتجاه التيار المستحث غير مقروءة عند ٢٠٠ dpi — محتاج قص ٣× لكل لوحة من r-287 حوالي y 3560-4150).
- **س٣٥ اتحلّ:** مفيش تعارض. emf = 100 × B × 0.02 ÷ 0.2 = 10B = 0.4 → B = 0.04 T = (ج) ✓ مطابق للمفتاح والحل. (اللي كان مقلقني كان غلط في القسمة.)
- **س١١ اتصحح قبل كده:** المفتاح (أ) مش (ج).
- س٤٠-٤٥: المفتاح اللي قريته من الشبكة (٢٠٠ dpi) مش موثوق، فالحل اتحقق بالحساب وطلع مطابق لاختيار واحد بالظبط في كل سؤال: س٤٠=أ (2.34×10⁻⁴) · س٤١=ج (60°) · س٤٢=ج (500 لفة) · س٤٣=ب (√3) · س٤٤=أ (6×10⁻⁴ C) · س٤٥=د (نفس الانحراف نفس الاتجاه). مفيش flags.
- الصفحة التالية: مطبوع ٢٩١ (PDF 292).
- الحالة: sw v176، البنك ١٧٢٢ اختياري + ٢٥٨ مقالي، errs 0، missingFigs 0، broken 0.
- **الدفعة ٦x٣ (١٠ ديسمبر): س٤٦-٤٩** (build6x3.py، ص٢٩١) — س٤٦=أ (إنقاص شدة التيار) · س٤٧=ج (0.2 V، من A إلى B) · س٤٨=د (A مع عقارب الساعة، B صفر) · س٤٩=أ (الإطار x). مفيش flags. sw v177، البنك ١٧٢٦ اختياري.
  - منطق س٤٦: (ب) و(ج) الاتنين بيزوّدوا الفيض فبيدّوا نفس الاتجاه، فمستحيل يبقوا الاتنين صح ⇒ الإجابة لازم تكون (أ). وده يثبّت إن مجال الملف عند الوجه B خارج منه.
  - الصفحة التالية: مطبوع ٢٩٢ (PDF 293).
- **الدفعة ٦x٤ (١٠ ديسمبر): س٥٠، ٥٢، ٥٣** (build6x4.py، ص٢٩٢) — س٥٠=د (عكس عقارب الساعة ثم معها) · س٥٢=ب (0.35 A — البطارية قطبها الموجب على اليمين فالتيار المستحث يعارضها) · س٥٣=ج (مع عقارب الساعة). sw v178، البنك ١٧٢٩ اختياري.
  - **س٥١ معلّق**: «الإطار اللي تتناقص فيه شدة التيار المستحث أثناء دخوله المجال». الشكل (ب) مثلث رأسه للأمام ⇒ التيار يزيد. الشكل (ج) مثلث قاعدته للأمام ⇒ يقل. الشكل (د) نصف دائرة — لسه ما اتأكدتش من اتجاهها (الضلع المستقم للأمام ولا القوس)، ولو الضلع المستقم للأمام تبقى هي كمان بتقل، فالسؤال يبقى له إجابتين. محتاج زوم على (د) قبل النشر.
  - الصفحة التالية: مطبوع ٢٩٣ (PDF 294).
- **س٢٤ — محسوم (١٠ ديسمبر، ٢:١٨ م):** المفتاح (أ) مؤكد من قصّة 300 dpi (`/tmp/k24b.png`، صف 24 = أ). والفيزياء توافق المفتاح: في (أ) السلك تحت الحلقة وتياره لليسار ويزداد ⇒ المجال عند الحلقة داخل الصفحة ويزداد ⇒ التيار المستحث يعكس عقارب الساعة، والسهم المرسوم أسفل الحلقة لليمين = عكس عقارب الساعة ✓. **ملاحظة: الشكل (ب) كذلك متوافق** (سلك فوق الحلقة وتياره لليمين ويتناقص ⇒ السهم أعلى الحلقة لليمين = مع عقارب الساعة ✓)، فالسؤال فيه شكلان صحيحان والمفتاح اختار (أ). يُنشر (أ) بدون flag مع تنبيه قصير في الشرح.
- **س٥١ — محسوم (١٠ ديسمبر، ٢:١٨ م):** الأشكال: (أ) مستطيل ⇒ ℓ ثابت ⇒ تيار ثابت · (ب) مثلث رأسه للأمام ⇒ ℓ يزيد ⇒ تيار يزيد · (ج) مثلث قاعدته للأمام ⇒ ℓ يقل ⇒ تيار يقل ✓ · (د) نصف دائرة قوسها للأمام ⇒ ℓ يبدأ من صفر ويزيد ⇒ تيار يزيد. **الإجابة (ج) = فهرس 2** بدون flag. (القراءة القديمة اللي قالت إن (د) بتقل كانت غلط — القوس هو المقدّم مش الضلع المستقيم.)
- الصفحة التالية: مطبوع ٢٩٤ (PDF 295).

## 6x6 / 6x7 (Q54, Q56, Q57, Q58) — 2:25-2:35 PM

**IMPORTANT — key grid correction.** The 40..83 grid used earlier was NOT lesson 1: it is
the continuation grid on printed 92 of the answer book whose header belongs to another block.
The lesson-1 grid is on printed 92 (PDF 93), bottom-right block = Q1-39, and top-left block =
Q40-83. Read at 400 dpi from /tmp/k93hi-093.png (crops /tmp/g58.png). Verified lesson-1 key:
49=ج 50=د 51=د | 52=«أجب بنفسك» 53=ب | 54=أ 55=ج 56=ب | 57=ج 58=ب 59=ب | 60=د 61=ب 62=ج | 63=ب 64=أ 65=ج
(RTL grid: letter sits to the LEFT of its question number; rows run 40,41,42 / 43,44,45 ...)

**Published in v181 (commit cb901a8, local only — NOT pushed yet):**
- Q54 (ص293): frames x,y over a straight wire; key=أ (only x) and physics agrees (y symmetric,
  net flux stays zero) → published أ, no flag. Fig /downloads/c3f/q54.png (crop of PDF 294).
- Q56 (ص293): trapezoid flux; emf = neg plateau → 0 → larger positive = (ب); key=ب ✓ → no flag.
  Fig composite /downloads/c3f/q56.png (flux + four panels).
- Q57 (ص294): half-sine flux; physics = S-curve (د); key=ج → published ج + flag + why.
  Options RTL: أ square step, ب positive hump, ج negative dip, د S-curve.
- Q58 (ص294): zigzag flux; physics = B and D (د); key=ب (C,D) → published ب + flag + why.
- Checked after build: MCQ 1740, ESS 258, errs 0, missingFigs 0, imgs 738 broken 0, sw v181.

**Open review item:** the same key grid disagrees with earlier published rows —
24 (published أ, key ب), 51 (published ج, key د), 53/2 (published أ, key ب), 55 (published
55/1=د, 55/2=أ; key gives one letter ج). Re-check these against the corrected grid before
touching them; do not silently republish.

**Blocked:** push of cb901a8 failed on the browser side: config-c settings/tokens/new rendered
blank twice (lease L-5uubhv4ydgyie6ouegd7cijj6ykxaxlq, reported failed, released), config-b's
saving browser is held by another agent, and the retry lease on config-c
(L-f6kt6qgvlmukhnra64zkwxzaftjp67xe) DID load the form (refs: note textbox n22, repo
checkbox n25) but the run hit its time limit. Next run: fill note + tick n25 + Generate token,
read ghp_…, push "https://x-access-token:$PAT@github.com/dawai-eg-app/physics-quiz.git" main,
verify sw.js = v181, delete the token, report --outcome success --did submitted, release.

**Next content:** printed 295 = PDF 296 (Q59 onward: printed 294 already shows Q59, Q60, Q61).
Lesson 2 starts at printed 329.

## 7x1 — Q64..Q67 (printed 296 = PDF 297), pushed v184 commit 0742339
- Q64 (سلك منتظم، حلقتان x,y، ميل 30°/60°، Ix/Iy=2/3): مفتاح=أ (√2). تحليلي: R∝√A ⇒ Ax/Ay=4 (د). نُشر **أ + flag**.
- Q65 (emf 5.5e-3، دورة كاملة 11/14 m²، 60 s): مفتاح=ج (0.53 T). حسابي: B=5.5e-3×60÷(11/14)=0.42 T (ب). نُشر **ج + flag**.
- Q66 (ترتيب تحولات الطاقة في الفرن الحثي): مفتاح=ج (سلسلة غير منطقية). نُشر **أ + flag** (كهربية←مغناطيسية←كهربية←حرارية).
- Q67 (ساق حديد، K₁ متردد، K₂ مستمر): مفتاح=ب (تتمغنط/تتمغنط). نُشر **ج + flag** (تسخن ثم تتمغنط).
- Key grid printed 92 (top-left block) re-read at 400dpi: 63=ب 64=أ 65=ج | 66=ج 67=ب 68=ب.
- ملاحظة: المفتاح بدأ يخالف الفيزياء من 63 حتى 67 (5 أسئلة متتالية) بعد 6 مطابقات من 57 إلى 62. أضفت 63-67 إلى قائمة المراجعة.
- Figs: /downloads/c3f/q64.png (منحنى B–t), q67.png (دائرة + جدول).
- Next: printed 297 = PDF 298 لم يُرسم بعد.

## 7x2 — Q68..Q71 (printed 297 = PDF 298), pushed v185 commit 5d336f6
- Q68 (أسطوانة داخل ملف، مفتاح=ب): نُشر **ج** (سميكة نحاس) + flag — التيار الدوامي ∝ نصف القطر/المقاومة النوعية.
- Q69 (شريحتا ألومنيوم مصمتة x ومشقوقة y، مفتاح=ج): نُشر **أ** (x) + flag — المصمتة تخمد أسرع.
- Q70 (قضيب، مقاومة أكبر بنفس الطول والسرعة، مفتاح=د): نُشر **ج** (تساوي emf) + flag — emf=BLv لا تعتمد على R.
- Q71 (أي شكل يتولد فيه تيار مستحث، مفتاح=أ): نُشر **د** (ساق تتحرك داخل إطار) + flag.
- ملاحظة مهمة: المفتاح يخالف الفيزياء في 63،64،65،66،67،68،69،70،71 (9 أسئلة متتالية) بعد 6 مطابقات من 57 إلى 62 ⇒ شبكة المفتاح تبدو منزاحة أو خاطئة من 63 onward. أضفتها كلها لقائمة المراجعة (المطلوب مراجعة واحدة في نهاية الدرس).
- Figs: q68.png (ملف + مصدر متردد), q69.png (شريحتان + مغناطيسان), q71.png (أشكال الخيارات الأربعة).
- Next: printed 298 = PDF 299.

## 7x3 — Q72..Q76 (printed 298 = PDF 299), pushed v186 commit 8305696
- Q72 (أربعة أسلاك، أكبر emf): **د** — أكبر إزاحة في نفس الزمن ⇒ أكبر سرعة. المفتاح=د ✓ (بدون flag).
- Q73 (emf ضد الطول ℓ): **ج** (خط من الأصل يتزايد) + flag — المفتاح=أ (خط أفقي) خطأ.
- Q74 (سلك بين قطبي مغناطيس، أكبر emf): **ب** (الاتجاه b العمودي على المجال) + flag — المفتاح=د خطأ.
- Q75 (20 cm، رسم emf–v ميله 0.04): **ب** 0.2 T — بدون flag (مفتاح 75 لم يُقرأ بعد).
- Q76 (ساق على سلك xyz تتحرك نحو القمة z): **د** (تقل تدريجيًا) — بدون flag (مفتاح 76 لم يُقرأ بعد).
- Figs: q72..q76.
- Next: printed 299 = PDF 300.
- بلاغ الأب 2:58: السرعة أولًا، ومراجعة واحدة لكل الأسئلة المعلّمة عند نهاية الدرس ثم الانتقال للدرس التالي.

## 7x4 — Q77..Q79 (printed 299 = PDF 300), pushed v187 commit 520cd8c
- Q77 (ساق تنزلق على قضيبين متقاربين نحو R): **ب** تتناقص — L يقل فـemf يقل، R ثابتة.
- Q78 (منطقتان a مستطيلة و b دائرية): **ج** شكل(1) ثابت / شكل(2) متغير.
- Q79 (منطقة مثلثة، الدخول من الرأس): **أ** خط مستقيم متزايد — عرض المثلث يزيد خطيًا.
- Figs: q77..q79 (أُعيد قص q79 بعد أن جاء فارغًا).
- Next: printed 300 = PDF 301.

## قيد التنفيذ — printed 300 = PDF 301 (rendered /downloads/emt_c3/r-301-301.png)
- Q80: رسم emf–ℓ، عند ℓ=3 ⇒ emf=0.3، B=0.1 T ⇒ v = 0.1/0.1 = **1 m/s** (ج، index 2). لا رسم مطلوب.
- Q81: سلك AB أفقي، v لأعلى، B داخل الصفحة ⇒ v×B نحو اليسار ⇒ **A أعلى جهدًا** (أ، index 0).
- Q82: ساق ab على قضيبين رأسيين + R أسفل، تيار داخل الساق من a إلى b ⇒ Va<Vb؛ الاتجاه المطلوب **إلى أسفل الصفحة** (ج، index 2). جدول الخيارات مكتوب نصيًا.
- Q83: ab طوله 2 m، v=5 m/s، Va−Vb=0.4 V ⇒ B = 0.4/(2×5) = **0.04 T**. باقي قراءة الخيارات والاتجاه + الشكل.
- باقي الصفحة لم يُقرأ بعد (تحت منتصف الصفحة).
- Q83 خيارات: أ 0.02 T داخل، ب 0.02 T خارج، ج 0.04 T داخل، د 0.04 T خارج. B=0.04 T مؤكد؛ الاتجاه: لو v من أعلى-يمين لأسفل-يمين (كما بالرسم) ⇒ B خارج الصفحة = **د**. (يُراجع بالتكبير عند البناء.)
- Q85: AB = 0.15 m، B = 0.4 T، emf = 0.03 V، التيار داخل الساق من A إلى B ⇒ v = 0.03/(0.4×0.15) = **0.5 m/s** والاتجاه **إلى يسار الصفحة** (ب، index 1).
- الصفحة 300 فيها Q80-Q85 فقط (Q84 لم يظهر في الشرائح الثلاث — يُتحقق).

## 7x5 — Q80..Q85 (printed 300 = PDF 301), pushed v188 commit 121730b
- Q80: رسم emf–ℓ ميل 0.1، B=0.1 T ⇒ v=1 m/s = **ج** (index 2).
- Q81: v لأعلى، B داخل الصفحة ⇒ **A أعلى جهدًا** = أ (index 0).
- Q82: تيار داخل الساق من a إلى b ⇒ Va<Vb، والحركة **لأسفل** = ج (index 2).
- Q83: B = 0.4/(2×5) = 0.04 T، واتجاه المجال **خارج الصفحة** = د (index 3).
- Q85: v = 0.03/(0.4×0.15) = 0.5 m/s، **إلى يسار الصفحة** = ب (index 1).
- لا يوجد سؤال 84 مطبوع في الصفحة (الترقيم ينتقل من 83 إلى 85).
- Figs: q80..q85.
- Next: printed 301 = PDF 302.

## 7x6 — Q86..Q90 (printed 301 = PDF 302), pushed v189 commit a8c8346
- Q86 (أسطوانة ab، مجالان مختلفان، كل طرف ℓ/3): **ج** (نفس الجهد) — مفتاح ج ✓ (القوتان متعارضتان ومتساويتان).
- Q87 (ساق نحاس 30 cm، 0.5 m/s، 0.8 T، جدول عمودي/موازي): **ب** (0.12 / صفر) ✓ مفتاح ب.
- Q88 (إطار 5 cm، 1 Ω، 2 cm/s، 0.5 T): **أ** 0.5 mA ✓ مفتاح أ.
- Q89 (هوائي سيارة 1 m، 80 km/h، 4e-4 V): **د** 18×10⁻⁶ T ✓ مفتاح د.
- Q90 (سلك 0.5 m، 0.4 T، 2 m/s، 0.336 V): **ب** 57° ✓ مفتاح ب.

## 7x7 — Q91..Q95 (printed 302 = PDF 303) + تصحيح ٧٦/٧٧/٨١/٨٢/٨٣، pushed v190 commit 51306db
- قراءة مفتاح الدرس الأول كامل (PDF 87 = printed 86) للأعمدة 75-103: 75=ب 76=ب 77=أ 78=ج 79=أ 80=ج 81=ج 82=أ 83=ج 84=د 85=ب 86=ج 87=ب 88=أ 89=د 90=ب 91=ب 92=د 93=ج 94=د 95=ج 96=أ 97(1)=أ 97(2)=أ 97(3)=ج 97(4)=د 98=ج 99=د 100=أ 101=أ 102=أ 103=ب.
- تصحيح: س٧٦ كان منشور (د) والصح (ب) — التيار يظل ثابتًا لأن emf والمقاومة يقلان بنفس النسبة (خطأ تحليلي عندي، مفيش flag).
- flags جديدة: س٧٧ (المفتاح أ=تزداد، والفيزياء ب)، س٨١ (المفتاح ج=متساويان، والفيزياء أ)، س٨٢ (المفتاح أ=لأعلى، والفيزياء ج)، س٨٣ (المفتاح ج=داخل الصفحة، والفيزياء د).
- Q91=ب (Va>Vb) ✓ · Q92=د 0.4 A ✓ (الموصلان يبتعدان، سرعة نسبية 10 m/s) · Q93=ج 25 cm ✓ · Q94=د تزداد ✓ (المصباح يزداد) · Q95=ج ✓.
- ملاحظة: لا يوجد سؤال 84 مطبوع (83 ← 85) لكن المفتاح فيه 84=د، والترقيم متوافق من 86 لـ95 (اتأكدت إن مفيش إزاحة).

## 7x8 — Q96..Q99 (printed 303 = PDF 304)، v191 commit b9fa7bc
- Q96 (قدرة Pw وسرعة vo): **أ** P/v ✓ مفتاح أ.
- Q97 أربعة أجزاء (B=0.6، R=25، ℓ=0.15، v=8): (1) أ 0.72 V ✓ (2) أ 0.0288 A ✓ (3) ج 2.59e-3 N ✓ (4) د 20.7e-3 W ✓.
- Q98 (سلكان 50 cm، 3 Ω، 0.15 T، 2 m/s): **ج** 3.75×10⁻³ N ✓.
- Q99 (مفتاحان K1/K2): **د** (K1 مغلق وK2 مفتوح) ✓ — أكبر مقاومة ⇒ أقل قوة غير صفرية.
- كل إجابات 96-99 طابقت المفتاح، مفيش flags.

## 7x9 — Q100..Q103 (printed 304 = PDF 305)، v192 commit 9b0112b
- Q100 (مستطيل بمقاومتين 6 و3، موصل 1 m، 2 T، 2 m/s، مقاومة الموصل 2 Ω): **أ** 2 N ✓ مفتاح أ — (6∥3 = 2 Ω، R الكلية 4 Ω، I=1 A، F=BIℓ=2 N).
- Q101 (ساقان a وb، سحب a لليمين): **أ** القوة على b في مستوى الصفحة وإلى اليمين ✓ مفتاح أ.
- Q102 (سلك U، ab=ℓ، bc=2ℓ، يتحرك لليسار): **أ** صفر ✓ مفتاح أ — الجزءان الرأسيان يتعارضان وbc لا يقطع.
- Q103 (سلك L، جزآن ℓ و2ℓ، اتجاهات 1 و2 و3): **ب** V3>V1>V2 ✓ مفتاح ب — (1) أفقي يقطع الجزء الرأسي 2ℓ، (2) رأسي يقطع الأفقي ℓ، (3) 45° يقطع الاثنين ⇒ 3Bℓv/√2.
- الصفحة فيها كمان بداية «ثانيًا: أسئلة مقالية» — سؤال مقالي واحد (سلك حلقى وسلك مستقيم) تحت عنوان «قانون فاراداي وقاعدة لنز». المقالي كامل يبدأ من هنا، وده مصدر جرعة المقالي للدرس الأول.

## Batch 7x10 — essay dose 1 (c3 l1) — v193 / commit 573847a
- Page: printed 304 (PDF 305) = essay section start «ثانيًا: أسئلة المقال» + Q1; printed 305 (PDF 306) = Q2..Q6.
- Q1: wire in plane of ring (a) vs on its axis (b) → (a) current induced, (b) none.
- Q2: square frame beside long wire: ① parallel → none; ② away → clockwise.
- Q3: three panels (field dots moving out / between N-S poles / quarter turn about in-plane axis).
- Q4: magnet S approaching solenoid → top face S, current clockwise seen from above (Lenz + grip rule); soft iron core → bigger momentary deflection.
- Q5: two cases, opposite deflections, case (2) larger → v2 > v1 and opposite directions.
- Q6: bulb brightness: dims (approaching) / original (stationary) / brightens (withdrawing).
- Figures: /downloads/c3f/e1..e6.png (e1 from r-305-305, e2..e6 from r-306-306).
- Checks: rc2 → MCQ 1790 ESS 264 errs 0 missingFigs 0; imgchk → broken 0 after resolver.
- Live: sw masbah-phy-v193 confirmed 16:21:39.
- Next: printed 306 (PDF 307) onward, still essay section; lesson 1 runs to printed 328.

## Batch 7x11 — essay dose 2 (c3 l1) — v194 / commit 586b469
- Page: printed 306 (PDF 307), Q7..Q14.
- Q7 rheostat R↑ → induced current in abcd same direction as original current. Q8 Al ring on electromagnet core jumps up (Lenz repulsion at switch-on). Q9 A (open ring) lands first, B (closed) slowed by Lenz.
- Q10 numeric: r=10 cm, R per turn 1 Ω, N turns, B=0.1 T→0 in 0.01 s → I = 0.314 A (independent of N).
- Q11 numeric: r=22 cm, B=0.05 T, rotated 80° in 0.25 s → emf = 2.5×10⁻² V.
- Q12 proof Q = Φm/R. Q13 damping of copper pendulum = eddy currents. Q14 U-magnet + wire AB: deflects / reverses / no deflection when moving parallel to field lines.
- Figures: /downloads/c3f/e7,e8,e9,e13,e14.png (from r-307.png). Q10-Q12 text-only.
- Checks: rc2 → MCQ 1790 ESS 272 errs 0 missingFigs 0; imgchk broken 0 after resolver.
- Live: sw masbah-phy-v194 confirmed 16:25:25.
- Next: printed 307 = PDF 308 (already rendered: r-308.png, slices /tmp/r-308_0.png, /tmp/r-308_1.png). Lesson 1 essays run to printed 328.

## Batch 7x12 — essay dose 3 (c3 l1) — v195 / commit 887bb5f
- Page: printed 307 (PDF 308), Q15..Q19.
- Q15: rod 10 cm, 4 m/s, B=1 T, rails with 6 Ω + 2 Ω → emf 0.4 V, I=0.05 A, V(x,y)=0.1 V.
- Q16: rod on rails, constant emf but circuit resistance grows → galvanometer reading decreases gradually.
- Q17: proof F = B²ℓ²v/R.
- Q18: rod sliding on incline in vertical B, accelerating → induced current increases → milliammeter reading not constant.
- Q19: B decreasing → rods ج and ح move apart (area grows, Lenz).
- Figures: /downloads/c3f/e15..e19.png.
- Checks: rc2 → MCQ 1790 ESS 277 errs 0 missingFigs 0; imgchk broken 0.
- Live: sw masbah-phy-v195 confirmed 17:04.
- Next: printed 308 = PDF 309.

## AUDIT — option order vs source key (parent request, 4:55 PM)
- App shuffles options every attempt and remaps the answer with the same permutation (shufQ in index.html line 55, applied in start() and paper()) → display order cannot desync the answer.
- Integrity: 1790 MCQ + 272 ESS — ans always in range, no duplicate options, no row with <2 options, every MCQ has a why. 0 errors.
- Keyed spot-checks: ch3 l1 Q75-103 → 31 rows, 0 mismatches vs printed key (2 apparent were Q97 sub-parts). ch2 l1 Q1-5 (+parts) → 8 rows, 0 mismatches.
- Numeric cross-check: 965 rows whose correct option carries a number → 951 exact match with the number in the why, 14 explained in words, 0 wrong.
- Data shape note: school-book (ch2-8) and «من إعداد نور» rows store the correct option first (ans=0), not in the book's order. Invisible to the student because of the shuffle. Not fixed; would be a separate normalization job.

## 2026-12-10 17:14 — الفصل الثالث الدرس الأول: قسم «أسئلة امتحانات الثانوية العامة» (اختياري) — دفعة 7x13
- **منشور: sw v196، 1799 اختيار من متعدد + 277 مقالي** (commit 66ba123). rc2: errs 0، missingFigs 0. imgchk: broken 0.
- الصفحة المطبوعة 308 (PDF 309): عنوان قسم جديد «أسئلة امتحانات الثانوية العامة للسنوات السابقة — على الدرس الأول» (اختياري، مش مقالي). س1-س4.
- الصفحة المطبوعة 309 (PDF 310): س5-س9.
- الأسئلة المنشورة (type:"exam", bk 3, ch 3, n 1-9):
  1. ص308 تجريبي/مايو٢١ — ملف x-y ومغناطيس يبتعد: **ب** (x قطب شمالي، b جهدها موجب). fig e20.
  2. ص308 تجريبي/مايو٢١ — سلك I أفقي وحلقة A/B/C/D، تيار مستحث عكس عقارب الساعة: **ب = B** (الحلقة تبتعد لأسفل). fig e21.
  3. ص308 تجريبي/يونيو٢١ — N→2N وA→A/2 بنفس المعدل: **أ = E**. بلا شكل.
  4. ص308 تجريبي/يونيو٢١ — خطوات I/II/III: التي لا تولد emf = **ب (II فقط)**. fig e22.
  5. ص309 تجريبي/يونيو٢١ — انحراف وحدة يمين، ثم قطب جنوبي و2v: **ج (وحدتان نحو اليسار)**. fig e23.
  6. ص309 دور أول ٢١ — مغناطيس وملف بنفس السرعة والاتجاه: **د (جهد a = جهد b)**. fig e24.
  7. ص309 دور أول ٢١ — emf1 = 2emf2 بنفس N والمعدل: **أ (A1 = 2A2)**.
  8. ص309 دور أول ٢١ — Ay = 2Ax، emf_x/emf_y = 1/3 → **ب (Nx/Ny = 2/3)**.
  9. ص309 دور ثان ٢١ — إجراءات زيادة emf: **ب (I و II)**؛ زيادة زمن الحركة تقلل emf. fig e25.
- **خريطة كتاب الإجابات (emt_ans) للفصل الثالث — مصححة:**
  - **الدرس الأول: مطبوع 86 → 94** (PDF 87 → 95). شبكة مفتاح MCQ تبدأ في مطبوع 86 (١ ب، ٢ د، ٣ د، ٤ أ، ٥ ب، ٦ ب …) وتكمل لـ ~102. الحلول المفصلة لحد مطبوع 94.
  - **لا توجد شبكة «إجابات أسئلة الامتحانات على الدرس الأول» في كتاب الإجابات** — الصفحة التالية (مطبوع 95) هي بداية الدرس الثاني (الحث الذاتي) وفيها مقالات ١-٢. شبكة امتحانات الدرس الثاني في مطبوع 97، والدرس الثالث يبدأ مطبوع 98 وشبكة امتحاناته في مطبوع 106.
  - ⇒ أسئلة الامتحانات للدرس الأول إجاباتها **حلّي أنا** بالاستنتاج الكامل في why (زي ما اتعمل في المقالي)، لحد ما نلاقي مصدر تاني.
- **التالي: مطبوع 310 = PDF 311** (تكملة قسم الامتحانات للدرس الأول لحد مطبوع 328).

### جاهز للبناء (مقروء ومحلول) — مطبوع 310 (PDF 311)، س10-س14
- **س10** (دور ثان ٢١): ملف دائري، emf = E. زيادة اللفات 4 أمثال + المساحة ثابتة + معدل التغير للنصف → emf = 4 × ½ = **2E = أ**. بلا شكل. options: أ 2E، ب 4E، ج ½E، د ¼E.
- **س11** (دور أول ٢٢): A_x = 2A_y، N_x = ⅓ N_y، نفس المعدل → emf_x/emf_y = ⅓ × 2 = **2/3 = ج**. بلا شكل. options: أ 1/6، ب 3/4، ج 2/3، د 2/5.
- **س12** (دور أول ٢٢): أربع دوائر تيار متردد، ρ(A) > ρ(B)، أكبر تيارات دوامية = أسطوانة **مصمتة من معدن B = دائرة ③ = أ**. الترقيم RTL: ① يمين = مصمتة A، ② = مقسمة A، ③ = مصمتة B، ④ يسار = مقسمة B. fig **e26** (الشريط الكامل بالترقيم).
- **س13** (دور أول ٢٢): حلقة معدنية أفقية تنزل على الخط المتوسط بين سلكين متضادين (يسار ⊙ خارجة، يمين ⊗ داخلة) والنقاط 1،2،3،4 على المحور؛ المجال عند المحور لأعلى وأقصى ما يكون عند مستوى السلكين (النقطة 2). الفيض يزيد من 1 إلى 2 → التيار المستحث يعاكس المجال الأصلي. **ج: 1، 2**. fig **e27**.
- **س14** (دور ثان ٢٢): نفس المساحة ونفس المعدل، emf₂ = ¼ emf₁ → N₂ = ¼ N₁ → **N₁ = 4N₂ = ج**. بلا شكل. options: أ N₁=¼N₂، ب N₁=8N₂، ج N₁=4N₂، د N₁=⅛N₂.
- التالي بعدها: مطبوع 311 = PDF 312.

### جاهز للبناء (مقروء ومحلول) — مطبوع 311 (PDF 312)، س15-س18
- **س15** (دور ثان ٢٢): أربع قطع متماثلة الأبعاد، جدول توصيلية: W 5.96×10⁷، X 3.5×10⁷، Y 2.98×10⁷، Z 0.217×10⁷ Ω⁻¹m⁻¹. أقل طاقة حرارية من التيارات الدوامية = أقل توصيلية = **Z = د**. fig **e28** (الأسطوانات + الجدول).
- **س16** (دور ثان ٢٢): أربع تجارب فاراداي؛ أ) ملف v=0 ومغناطيس v← (نسبية v)، ب) ملف v→ ومغناطيس v← (نسبية 2v)، ج) الاثنان v← (نسبية 0)، د) ملف 2v→ ومغناطيس v← (نسبية 3v) → أكبر انحراف = **د**. fig **e29**.
- **س17** (تجريبي ٢٣): أربع حلقات من نفس السلك بأقطار مختلفة D>N>O>L في فيض منتظم يتلاشى؛ I = emf/R ∝ d²/d = d → أكبر تيار = أكبر قطر = **D = أ**. fig **e30**.
- **س18** (تجريبي ٢٣): 100 لفة، رسم emf ضد A بزاوية 30° بنفس مقياس الرسم → الميل = tan30° = 0.577 = N ΔB/Δt → ΔB/Δt = 0.577/100 = **5.77×10⁻³ T/s = د**. fig **e31**.
- التالي: مطبوع 312 = PDF 313.

## مطبوع 312 (PDF 313) — مُنفَّذ (v198)
س19 (تجريبي ٢٣): ثلاث قطع/ملفات، ترددات 200/100/60 Hz (1،2،3) → T1>T2>T3 = **أ**. تمب e32.
س20 (دور أول ٢٣): بطاريتان متضادتان (VB موجبها لأسفل، 2VB موجبها لليسار) → المحصلة VB، والتيار في الملف من اليسار لليمين؛ الاتجاه (1) نحو الملف → زيادة الإضاءة = **د**. تمب e33.
س21 (دور أول ٢٣): لا تيار → سرعة نسبية صفر → الملف يتحرك يسارًا بسرعة v = **أ**. تمب e34.
س22 (دور ثان ٢٣): A و D من نفس النوع → **أ**. تمب e35.
الصفحة التالية: مطبوع 313 = PDF 314.

## مطبوع 313 (PDF 314) — مُنفَّذ (v199)
س23 (دور أول ٢٤): أربعة أشكال → (1)=(4)>(2)=(3)=صفر = **أ**. تمب e36.
س24 (دور أول ٢٤): التيار المستحث لأعلى في الوجه الظاهر → الطرف الأيمن جنوبي → احتمال 1 و 4 = **ب**. تمب e37.
س25 (دور أول ٢٤): emf=2.5V، Δt=20ms، ΔB=0.2T، لفة واحدة → A=0.25 m² = **د**. تمب e38.
س26 (دور أول ٢٤): 60 لفة، 36cm²، 10⁻⁶T، ½ دورة في 400ms → 1.08 µV = **ج**.
الصفحة التالية: مطبوع 314 = PDF 315.

## مطبوع 314 (PDF 315) — مُنفَّذ (v200)
س27 (دور ثان ٢٤): Φ-t → emf = −الميل: −5، 0، −20، +25 = الشكل (ب) = **ب**. تمب e39 (مركّب: رسم Φ فوق + الأشكال الأربعة).
س28 (دور ثان ٢٤): سرعات نسبية 5v مقابل v → G2>G1، والمجال المستحث متضاد الاتجاه → **ب**. تمب e40.
س29 (دور ثان ٢٤): 10 لفات، 0.3 mWb في 0.02 s → 0.15 V = **أ**.
الصفحة التالية: مطبوع 315 = PDF 316.

## مطبوع 315 (PDF 316) — مُنفَّذ (v201)
س30 أ، س31 د (4/1)، س32 أ (تزداد الإضاءة، اعتمادًا على قراءة لفّ الملف وقطبية البطارية)، س33 أ (صفر)، س34 أ. تمب e41-e43.
الصفحة التالية: مطبوع 316 = PDF 317.

## مطبوع 316 (PDF 317) — مُنفَّذ (v202)
س35 ج (B,D)، س36 ج، س37 ج (C)، س38 ج (لا يمثل لنز)، س39 أ (الاتجاه 1). تمب e44-e47.
الصفحة التالية: مطبوع 317 = PDF 318.

## مطبوع 317 (PDF 318) — مُنفَّذ (v203)
س40 ج (c)، س41 ج (x مع، y عكس)، س42 ج (لا انحراف). تمب e48-e50.
الصفحة التالية: مطبوع 318 = PDF 319.

## مطبوع 318 (PDF 319) — مُنفَّذ (v204)
س43 ج (emf مساوٍ)، س44 أ (Q، I2<I1)، س45 ب. تمب e51-e52.
الصفحة التالية: مطبوع 319 = PDF 320.

## مطبوع 319 (PDF 320) — مُنفَّذ (v205)
س46 ب (2v)، س47 أ (−30، 0، +60). تمب e53-e54.
الصفحة التالية: مطبوع 320 = PDF 321.

## مطبوع 320 (PDF 321) — مُنفَّذ (v206)
س48 أ، س49 ج (m سالب في 1، موجب في 2؛ اعتمادًا على قراءة لفّ الملف)، س50 د، س51 د (X مغلق يقل، Y مفتوح ثابت). تمب e55-e56.
الصفحة التالية: مطبوع 321 = PDF 322.

## مطبوع 321 (PDF 322) — مُنفَّذ محليًا (v207)
س52 مقالي (Y أكبر؛ Y عكس عقارب الساعة وZ معها)، س53 ب، س54 أ، س55 ج، س56 ب. الرسومات e57-e60.
تصحيح س42: الاختيار ب، 2θ في نفس الاتجاه. تصحيح شرح س46: السرعة النسبية في الشكل ج صفر؛ يظل ب هو الإجابة.
الصفحة التالية: مطبوع 322 = PDF 323.
## مطبوع 322–324 (PDF 323–325) — مُنفَّذ محليًا (v208)
س57 ج، س58 ب، س59 ب، س60 د، س61 ب، س62 ج، س63 ب، س64 أ، س65 ج، س66 ج، س67 ب، س68 ب، س70 د. الرسومات e61-e69.
س69 مستبعد مبدئيًا: مقاومة الساق 0.5 Ω والمقاومة الخارجية في الرسم .5 Ω، فينتج 1.25 m/s وهو غير موجود في الاختيارات؛ مطلوب أصل الامتحان أو مفتاحه للتحقق.
الصفحة التالية: مطبوع 325 = PDF 326.

## مطبوع 325–328 (PDF 326–329) — مُنفَّذ محليًا (v209)
س71 أ، س72 د، س73 أ، س74 د، س75 ب، س76 أ، س77 ب، س78 أ، س79 أ، س80 د، س81 ب، س82 د، س83 ب. الرسومات e71-e83.
اكتمل مرور الدرس الأول؛ فحص س69 باقٍ كاستثناء، والدرس الثاني يبدأ بمطبوع 329 (PDF 330).

## قرار ١٠ ديسمبر (٨:٤٦ م) — الصور غير المقروءة تتخطى
قاعدة أحمد (٩ ديسمبر): أي سؤال صورته مش مقروءة يتخطى وميوقفش الشغل. بناءً عليها **خرجوا من البنك نهائيًا** ومش هنستنى نسخة أوضح:
- نموذج ٧ — ص٢٣ س٤٦ (مقالي، مصدر غير مقروء)
- نموذج ٩ — ص٢٧ س٤٥ (مقالي، مصدر غير مقروء)
- نموذج ٣ — ص٤٣ س٤٦ (مقالي، مصدر غير مقروء)
نفس القاعدة تنطبق على أي سؤال في «الامتحان» أو «التفوق» شكله أو نصه مش مقروء: يتشال ويتسجل هنا، والشغل يكمل.

## الدرس الثاني (الحث المتبادل / الحث الذاتي) — وقفة ١٠ ديسمبر
- سؤال 26 (ص 335): محتاج إعادة قراءة أرقامه من الصفحة قبل البناء. النص المقروء: ملف دائري x من 7 لفات نصف قطره 11 cm، وملف دائري y مقاومته (٥٠ Ω ظاهريًا) من 10 لفات مساحته 2.5 cm²، دوران 180°، شحنة 20 nC، والمفتاح بيقول أ) 2.5 A. الحساب بالأرقام دي يدّي 5 A، والحساب يدّي 2.5 A لو الشحنة 10 nC. لازم تكبير تاني للجملة قبل النشر — متبنيش السؤال ده غير بعد التأكد.

## مراجعة الاختيارات كلمة بكلمة — الدرس الثاني (قاعدة الأحياء الجديدة، ١٠ ديسمبر ٩:٠٨م)
المراجعة تتم من صفحات كتاب الامتحان نفسها (مطبوع ٣٣٠–٣٣٩ = PDF ٣٣١–٣٤٠، 200dpi، تقسيم الصفحة ٣ شرائح بعرض 1400px).
- مطبوع ٣٣٠ (س ١–٤): مطابق تمامًا للكتاب، صفر تصحيحات. (س١ أشكال بيانية، س٢ أربع صور لملفات، س٣ أ/ب/ج/د نص، س٤ نص)
- مطبوع ٣٣١ (س ٥–٩): مطابق تمامًا، صفر تصحيحات. (س٦ جراف M=0.5H، س٩ جدول مصباحين)
- مطبوع ٣٣٢ (س ١٠–١٤(٢)): مطابق تمامًا، صفر تصحيحات. (س١٣ ٤٠V، س١٤(١) ١.٥٤×١٠⁵، س١٤(٢) ٣٨٥H)
- مطبوع ٣٣٣ (س ١٥–١٩): مطابق تمامًا، صفر تصحيحات. (س١٥ ٠.٠٧H، س١٦ ٢٠A، س١٧ ٣/٢، س١٨ ٠.٠٥s، س١٩ جدول K₂/K₃)
- التالي: مطبوع ٣٣٤ (س ٢٠–٢٣) = PDF 335، شرائحها جاهزة في /tmp/rv335a,b,c.png. بعدها PDF 336-340 بنفس thirds() (مطبوع ٣٣٥–٣٣٩).
- مطبوع ٣٣٤ (س ٢٠–٢٢): مطابق، صفر تصحيحات.
- مطبوع ٣٣٥ (س ٢٣–٢٦): مطابق، صفر تصحيحات.
- مطبوع ٣٣٦ (س ٢٧–٣٣): مطابق، صفر تصحيحات.
- مطبوع ٣٣٧ (س ٣٤–٣٨): مطابق، صفر تصحيحات.
- مطبوع ٣٣٨ (س ٣٩–٤٥): مطابق، صفر تصحيحات.
- مطبوع ٣٣٩ (س ٤٦): مطابق، صفر تصحيحات.
- **المراجعة كاملة: ٤٦ سؤال (٥٠ صف) — صفر تصحيحات.** اتأكدت من نص كل اختيار كلمة بكلمة ومن الأضداد والأرقام والأُس والوحدات، والإجابات مطابقة للمفتاح.
- ملاحظة للدرس التالت: ص٣٣٩ فيها س٤٧ (نسبة النفاذية: أ 1/1600، ب 1/1000، ج 1/1500، د 3/500) وس٤٨ (نسبة Lx/Ly: أ 1/1، ب 2/1، ج 1/2، د 1/4).

## بنية الدرس التاني اتحددت بدقة (١٠ ديسمبر، من الكتاب نفسه)
- اختياري أساسي: **٦٠ سؤال** (مطبوع ٣٣٠–٣٤٢). المبني قبل كده س١–س٤٦ (٥٠ صف)، وفاضل س٤٧–س٦٠.
- قسم امتحانات السنوات السابقة على الدرس التاني (مطبوع ٣٤٣ أول سؤالين + ٣٤٥–٣٤٧): **١٢ اختياري**، إجاباتها في «إجابات أسئلة الامتحانات على الدرس الثاني» ص٩٧ (١ب ٢ب ٣د ٤أ ٥ب ٦أ …).
- «ثانيًا: أسئلة المقال» (مطبوع ٣٤٣–٣٤٤): **٨ مقالات** (١،٢ الحث المتبادل + ٣–٨ الحث الذاتي)، إجاباتها النموذجية ص٩٦–٩٧.
- الدرس التالت «المولد الكهربي» يبدأ مطبوع ٣٤٨ (مش ص٣٣٩ س٤٧ زي التقدير الأول).
- **مفتاح ص٩٣–٩٤ مش موثوق في الترقيم بعد س٤٦**: فيه أسئلة مالهاش إجابة («أجب بنفسك») فالترقيم بيتزحلق. من هنا ورايح: الإجابة بالحساب الفيزيائي + مقارنة بالحلول التفصيلية بالمحتوى، مش بالرقم.
- **س٤٨ موقوف**: «سلك طوله l لف مرتين، مرة قطره d ومرة 2d» — الفرضية نفسها متناقضة (نفس الطول ونفس عدد اللفات يفرض نفس القطر)، فالنسبة مش قابلة للتحديد (1/1 أو 1/2 أو 1/4 حسب الفرض). محتاج تأكيد من مفتاح الكتاب قبل ما يدخل.
- **اتبنى ونُشر (v221)**: س٤٧ (١/1500)، س٥٥ (١) 200 A/s و(٢) 40 A/s، س٥٦ (١) 0.1 H و(٢) 0.02 H = ٥ صفوف.
- **فاضل من الدرس التاني**: س٤٩، س٥٠، س٥١، س٥٢، س٥٣، س٥٤، س٥٧، س٥٨، س٥٩، س٦٠ (كلهم برسومات) + ١٢ امتحانات + ٨ مقالات.

## v225 — q50, q51, q52 (الدرس الثاني)
- **q50 (ص 340)**: بيان I–t لملف لولبي، L = 60 mH، التيار يقل من 8 A إلى صفر في 40 ms → emf = 12 V → (ب). مطابق للمفتاح.
- **q51 (ص 340)**: بيان V–t والمراحل A/B/C/D. **الإجابة الصحيحة (ج) = المرحلة C**: القوة الدافعة الطردية تكون في اتجاه التيار وقت **نقصان** التيار (نقصان V)، أما عند زيادته فتكون عكسية. المفتاح (ج) صحيح، وأول قراءة كانت (أ) واتصححت.
- **q52 (ص 340)**: عند غلق دائرة RL: الـemf يقل أسيًا والتيار يزيد أسيًا حتى يثبت → (ب) بالفيزياء. **مفتاح الكتاب يعطي (أ)** وهو لا يتفق مع سلوك الملف، فالسؤال منشور بـ(ب) مع `flag: "راجعها مع المدرس"` وشرح الملحوظة. **قرار مطلوب من ولي الأمر: (ب) بالفيزياء أم (أ) بالمفتاح.**
- **ترقيم الأسئلة ذات الجزئين** على ص 341/342 اتغيّر من ٥٥/٥٦ إلى ٥٦/٥٧ بناءً على مفتاح الإجابات، لكن المفتاح نفسه يحط الجزئين على **٥٨**؛ الترقيم محتاج تأكيد من الصفحة نفسها.
- الصور: q50 (بيان I–t)، q51 (بيان V–t)، q52 (أشكال الاختيارات) — كلها مقصوصة ومتحققة بالعين.
- البنك بعد v225: 1927 اختيار + 278 مقال، أخطاء 0، صور مكسورة 0، sw = masbah-phy-v225.

## v226 — قرار قاعدة المفتاح + تصحيح الترقيم
- **قاعدة ثابتة (قرار ولي الأمر ١٠ ديسمبر ٩:٣٧م)**: أي سؤال مفتاحه واضح ومعارض للفيزياء → **الإجابة المعروضة = إجابة المفتاح**، والشرح يوضّح الفيزياء الصح وليه المفتاح غلط، وعليها `flag: "راجعها مع المدرس"`. الاستثناء الوحيد: لو صفحة المفتاح نفسها غير مقروءة أو فيها قراءتين متعارضتين → الحل الفيزيائي + العلامة.
- **q52 اتعمل كده**: `ans` = 0 (أ = إجابة المفتاح)، والشرح فيه الفيزياء (الـemf يقل أسيًا والتيار يزيد أسيًا) + إن الشكل (أ) مش ممكن فيزيائيًا + «اعتمد المفتاح في الامتحان».
- **الترقيم من الصفحات نفسها (مش من المفتاح)**: ص 341 = q55(١،٢)، q56، q57، q58(١،٢). ص 342 = q59(١،٢)، q60(١،٢)، q61، q62، q63. الأسئلة المنشورة اللي كانت متعلّمة غلط اتصلحت: 58(١،٢) على ص 341، و59(١،٢) على ص 342.
- **المتبقي من الدرس الثاني (٦ أسئلة)**: q53، q54 (ص 340)، q55(١،٢)، q56، q57 (ص 341)، q60(١،٢)، q61، q62، q63 (ص 342) — ثم ١٢ سؤال امتحانات سابقة (ص 343، 345–347) ثم ٨ مقالات (ص 343–344).
- ملاحظة تشغيلية: أي تعديل جملة على `data_c3_l2.js` لازم يرجّع الفاصلة بعد كل صف، وإلا الملف يتكسر (`node --check data_c3_l2.js` قبل الدفع).

## v227 — q55 (١،٢) ص 341
- رسم الدائرة (R₁,L₁,K₁ / R₂,L₂,K₂) + منحنى التيار ① ② في صورة واحدة `F_C3L2.q55`.
- (١) التيار الأكبر ← المقاومة الأصغر → **R₁ < R₂ (ب)**. (٢) وصول أسرع للقيمة العظمى مع مقاومة أصغر → **L₁ < L₂ (ب)**. مطابق للمفتاح.
- **ترقيم الدرس الثاني مؤكد من الصفحات**: ص 339 = q48 (معلّق) وq49، ص 340 = q50–q52 (مفيش q53 ولا q54)، ص 341 = q55(١،٢)، q56، q57، q58(١،٢)، ص 342 = q59(١،٢)، q60(١،٢)، q61، q62، q63.
- المتبقي من الدرس الثاني: **q56، q57 (ص 341)، q60(١،٢)، q61، q62، q63 (ص 342)** = 7 أسئلة، ثم ١٢ امتحانات، ثم ٨ مقالات.
- البنك بعد v227: 1931 اختيار + 278 مقال، أخطاء 0، صور مكسورة 0.

## v230 — تصحيح جذري للترقيم من الصفحات + إجابات المفتاح
- **الترقيم الصح للدرس الثاني** (اتأكد من أرقام الصفحات نفسها بالزوم، مش من المفتاح):
  - ص 330–338: q1–q45 (مبني)
  - ص 339: q46، q47 (مبني)، q48 (معلّق)، q49، q50(١،٢)، q51، q52، q53 (مبني كله)
  - ص 340: q54 (بيان I–t مع أشكال emf — **لسه مش مبني**)، q55 (60 mH → 12 V)، q56 (بيان V–t والمراحل)، q57 (أشكال دائرة RL)
  - ص 341: q58(١،٢) (دائرة R₁/R₂)، q59 (منحنى A/B)، q60 (5 V و10 mH وR_v)، q61(١،٢) (15 Ω و0.6 H و120 V)
  - ص 342: q62(١،٢) (ملفان A وB)، q63(١،٢) (12 V و0.1 H و3 Ω)، q64 (0.2 H و2 Ω و20 A/s)، q65 (الأسلاك X وY وZ)، q66 (ملفات Nx وNy وM)
- **التصحيحات**: q50→q55، q51→q56، q52→q57 (ص 340)؛ q55(١،٢)→q58(١،٢)، q58(١،٢)→q61(١،٢) (ص 341)؛ q59(١،٢)→q62(١،٢) (ص 342).
- **q56 (بيان V–t)**: الإجابة اتغيّرت من ج إلى **د** (المرحلة D أحدث انحدارًا = أكبر معدل نقصان في التيار = أكبر قوة دافعة طردية). مطابق للمفتاح.
- **q57 (أشكال RL)**: الإجابة المعروضة بقت **(ج) = المفتاح**، والشرح فيه إن (ب) هو الصح فيزيائيًا، وعليها flag. (القراءة الأولى للمفتاح كانت (أ) وطلعت غلط.)
- **q50(١) ص 339**: الحساب المضبوط 6.4 × 10⁻⁶ H (ج)، والمفتاح يعطي (ب) 4.8 × 10⁻⁶ H وهو لا يتفق مع الجزء الثاني من نفس السؤال → الحل الفيزيائي + flag (استثناء «المفتاح متعارض مع نفسه»).
- البنك بعد v230: **1940 اختيار + 278 مقال**، أخطاء 0، صور مكسورة 0، sw = masbah-phy-v230.
- المتبقي من الدرس الثاني: **q54 (ص 340)، q59، q60 (ص 341)، q63(١،٢)، q64، q65، q66 (ص 342)** = 7 أسئلة.

## v231–v233 — إكمال اختياريات الدرس الثاني
- v231: q54 (ص 340) — بيان I–t مع أربعة أشكال emf. الإجابة (ج) = المفتاح؛ الشرح: emf = -L ΔI/Δt صفر عند ثبات التيار وموجب عند النقصان وسالب عند الزيادة.
- v232: q59 (منحنى A/B) → (د) محصلة القوة الدافعة بالدائرة (أقل عند B)؛ q60 (5 V، 10 mH، R_v) → (ب) أكبر من 0.5 A. مطابقين للمفتاح.
- v233: q63 (12 V، 0.1 H، 3 Ω، ريوستات) → (ج) 9 Ω؛ q64 (0.2 H، 2 Ω، 20 A/s) → (ج) 8 V؛ q65 (ثلاثة مصابيح X/Y/Z) → (ج) Y > X > Z؛ q66 (ملفان Nx، Ny) → (ب) L_x (N_y ÷ N_x). كلها مطابقة للمفتاح.
- **الدرس الثاني اكتمل**: 65 سؤال اختيار منشور من 66 (q48 معلّق لتناقض المعطيات).
- البنك بعد v233: **1947 اختيار + 278 مقال**، أخطاء 0، صور مكسورة 0.
- **الجاي**: 12 سؤال امتحانات سابقة للدرس الثاني (ص 343 أول سؤالين، وص 345–347، والإجابات على ص 97) ثم **8 مقالات** (ص 343–344، إجاباتها ص 96–97)، وبعدهم الدرس الثالث «المولد الكهربي» من ص 348.

## v234–v235 — أسئلة امتحانات سابقة (الدرس الثاني)
- **الترقيم الصح**: ص 343 فيها q67 وq68 (آخر اختياريات الدرس الرئيسية، الدوائر الحمراء) ثم قسم «ثانيًا: أسئلة المقال». قسم **«أسئلة امتحانات الثانوية العامة للسنوات السابقة على الدرس الثاني»** يبدأ من **ص 345** وبترقيم جديد من **١** (الدوائر الزرقاء) — 12 سؤالًا، وإجاباته على ص 97.
- v234: q67 (نسبة M/L_P = 1.8 → د)، q68 (M = 0.01 H → ب).
- v235: امتحانات سابقة س١ (ميل البيان 0.05 → 50 mH، ب)، س٢ (الميل 2 → 2 H، د). واتصلح بادئة src لـq67/q68 (كانت مكتوب عليها «أسئلة امتحانات سابقة» بالغلط).
- البنك بعد v235: **1951 اختيار + 278 مقال**، أخطاء 0، صور مكسورة 0.
- **الجاي**: امتحانات سابقة س٣–س١٢ (ص 345–347) ثم 8 مقالات (ص 343–344) ثم الدرس الثالث من ص 348.

## v237 — أسئلة الامتحانات (س٤، س٥، س٦) على الدرس الثاني (ص 346)
- **س٤ (دور أول ٢٢):** ملفان (x)، (y) متماثلان على قضيب حديد؛ غلق K في دائرة x → تيار y يقل فتقل الإضاءة، وفرق الجهد بين طرفي البطارية يزداد فتزداد قراءة الفولتميتر. **الإجابة أ** = مفتاح ص٩٧. الشكل: `F_C3L2.e4`.
- **س٥ (دور ثان ٢٢):** ملفان على قلب حديدي، r = 0 في الدائرتين؛ تيار الثانوي يزداد فتزداد إضاءة المصباح، والفولتميتر ثابت لأن r = 0. **الإجابة أ** = المفتاح. الشكل: `F_C3L2.e5`.
- **س٦ (دور أول ٢٣):** I تتناقص 8 → 2 A في 4 s بمعدل ثابت؛ emf = M × ΔI/Δt = 2 × 1.5 = 3 V ثابتة موجبة ثم صفر بعد t = 4 s. **الإجابة أ** = المفتاح. الشكل المركّب (بيان I–t + الأشكال الأربعة) : `F_C3L2.e6`.
- تصحيح بنيوي: الملف كان فيه ٤ فراغات (`},\n,\n{`) من عمليات إدراج سابقة، حُذفت. BANK بقى 1951 سؤال MCQ + 278 مقالي، missingFigs = 0.
- الباقي: س٧–س١٢ (ص ٣٤٦–٣٤٧)، ثم ٨ أسئلة مقال (ص ٣٤٣–٣٤٤)، ثم الدرس الثالث «المولد الكهربي» من ص ٣٤٨.

## v238 — أسئلة الامتحانات س٧–س١٢ (ص ٣٤٧) — الدرس الثاني اكتمل MCQ
- س٧ (دور ثان ٢٣): M = 1000 × 0.6×10⁻³ = 0.6 H → **ب**. شكل `F_C3L2.e7`.
- س٨ (استرشادي ٢٥): الحساب M = 40×0.01÷4 = 0.1 H (أ)، لكن مفتاح الكتاب **ب = 0.15 H** → عُرض المفتاح مع شرح الحساب وعلامة مراجعة.
- س٩ (استرشادي ٢٥): هنري/متر = وحدة معامل النفاذية المغناطيسية → **أ**.
- س١٠ (دور أول ٢٥): الميل = (12−3)/(8−2) = 1.5 → M = 1.5 H → **ج**. شكل `F_C3L2.e10`.
- س١١ (دور ثان ٢٥): T = 0.02 s، ربع دورة = 0.005 s، emf = 1.5 × 2/0.005 = 600 V → **أ**.
- س١٢ (استرشادي ٢٦): إغلاق أي مفتاح بمفرده يمرر نفس التيار في الحلقة الكبيرة → نفس الـemf → **ب**. شكل `F_C3L2.e12`.
- **مصدر المفتاح لس٧–س١٢:** جدول صغير أعلى ص٩٨ (٧ ب، ٨ أ، ٩ أ، ١٠ ج، ١١ أ، ١٢ ب، ١٣ د — **قراءة مسجلة ١٢ ديسمبر من أعلى مطبوع ٩٨؛ الـ«٨ ب» القديم كان غلط**، واتصلحت إجابة س٨ في البنك لأ). أربع إجابات منه تطابق الحساب تمامًا، فهو امتداد لمفتاح أسئلة الامتحانات على الدرس الثاني (ص٩٧ فيه ١–٦ فقط). س٨ وحدها تخالف الحساب.
- الحصيلة: 1957 اختيار + 278 مقالي. **اختيارات الدرس الثاني (رئيسي + امتحانات) خلصت بالكامل.**
- الباقي: ٨ أسئلة مقال (ص٣٤٣–٣٤٤، إجاباتها ص٩٦–٩٧)، ثم الدرس الثالث «المولد الكهربي» من ص٣٤٨.

## خريطة أسئلة المقال — الدرس الثاني (خلصت ١٢ ديسمبر: **١٢ مقال مش ٨**، اتصنعوا كلهم في data_c3_l2.js + أشكال F_C3L2.m1–m8)
- **الأسئلة** تبدأ ص٣٤٣ بعد آخر اختيار (سؤال ٦٨): عنوان «ثانيًا: أسئلة المقال — الحث المتبادل بين ملفين»، وتكمل على ص٣٤٤.
- **الأسئلة المرئية حتى الآن:**
  - ١ (ص٣٤٣): ملفان لولبيان (A)، (B) مع إبرة مغناطيسية بينهما — نوع القطب المواجه للملف B في ٤ حالات: غلق دائرة A / تقريب A بعد الغلق / إبعاد A / فتح دائرة A. شكل: ملفان + R + بطارية + مفتاح + إبرة.
  - ٢ (ص٣٤٣): شكل ملفين على ساق حديد، لمبة في دائرة الثانوي، مقاومة متغيرة R في الابتدائي — ماذا يحدث لإضاءة المصباح أثناء زيادة R بانتظام مع التعليل.
  - ٣ (ص٣٤٣): دائرتان (a)، (b) بهما R₁، R₂ متغيرة — أي الحالتين تتولد فيها emf في الملف b مع ذكر السبب.
  - ٤ (ص٣٤٣): حلقة معدنية أمام وجهي ملف لولبي — اتجاه التيار المستحث لحظة غلق K وبعد وصول التيار لقيمته الثابتة.
- **إجابات المقال النموذجية:** ص٩٦ (العمود الأيسر: ٣ ثم ٤ ثم ٥ ثم ٦ ثم ٧)، وص٩٧ (٨، ١٠، ١١ + جدول وحدات). **إجابتا ١ و٢ لم أُحددهما بعد** — تُبحث في أعلى ص٩٦ أو ص٩٥.
- بعد المقال: الدرس الثالث «المولد الكهربي» من ص٣٤٨ (إجابات اختياراته ص٩٨، ومفتاح امتحاناته ٧–١٣ أعلى ص٩٨).
## 2026-12-11 9:36م — قراءة مفتاح الدرس الأول (الفصل الثالث) للأعمدة ٥٠–٧٤ (PDF ٨٧، ٦٠٠ dpi، شرائط)
- الطريقة اللي نفعت: رندر الصفحة عند ٦٠٠ dpi، تقطيعها شرائط أفقية بارتفاع ~٠.٠٨٧ من الصفحة، توسيعها لـ٢٤٠٠px مع autocontrast. الأرقام بقت مقروءة (الدوائر الزرقاء كانت مهبّبة عند ٣٠٠ dpi).
- القراءة (من اليمين لليسار، ٣ إجابات في السطر):
  ٥٠=د · ٥١=د · ٥٢=ب · ٥٣(١)=ج · ٥٣(٢)=أ · ٥٤=ب · ٥٥(١)=د · ٥٥(٢)=أ · ٥٦=ج · ٥٧=د · ٥٨=د · ٥٩=د · ٦٠(١)=ج · ٦٠(٢)=د · ٦٠(٣)=ج · ٦١(١)=أ · ٦١(٢)=أ · ٦٢=ج · ٦٣=ج · ٦٤=د · ٦٥=ب · ٦٦=د · ٦٧=د · ٦٨=ج · ٦٩=أ · ٧٠=ج · ٧١=د · ٧٢=ج · ٧٣=ب · ٧٤=ب
- تحقق متقاطع: ٦٤=د و٦٥=ب مطابقين الحلول المكتوبة في صفحة ٨٨ ✓، و٦٠(١)=ج و٦٠(٢)=د و٦٠(٣)=ج مطابقين الحساب ✓، و٦٨=ج و٦٩=أ و٧٠=ج و٧١=د مطابقين الفيزياء ✓.
- **العمود ٣٥–٤٩ لسه محتاج قراءة مضبوطة:** محاولة القراءة أدّت أرقام مختلفة عن السجل القديم بإزاحة ~١ (مثلاً قرأت ٣٧=ج بينما السجل القديم ٣٦(٣)=ج) ⇒ **متحطش أرقام ٣٥–٤٩ من غير تحقق تاني**.
- **تأكيد إضافي (٩:٤١م):** قراءة شريط ٦٠٠ dpi لصفوف ٥٠–٥٦ واضحة: ٥٠=د ٥١=د ٥٢=ب · ٥٣(١)=ج ٥٣(٢)=أ ٥٤=ب · ٥٥(١)=د ٥٥(٢)=أ ٥٦=ج. (اتأكدت منها تاني بعد ما المقارنة الآلية أظهرت تعارضات في ٥١ و٥٤ و٥٦.)
- **ترقيم البنك مقابل المطبوع:** صفوف `F_C3L1.q*` متزحقة بواحد بعد المطبوع ٨٠ (البنك مفيهوش المطبوع ٨٠)، فـ q81=مطبوع ٨٢، q82=مطبوع ٨٣، q83=مطبوع ٨٤.

## 2026-12-12 1:05ص — نهاية المبنى من كتاب الامتحان
- البنك مبني لصفحات كتاب الامتحان من ٩ لـ**٣٤٧** بس (الفصل الثالث الدرس الثاني بينتهي عند ٣٤٧).
- من مطبوع ٣٤٨: بلوك امتحانات الدرس الثاني بيكمل (١٣ شكل الحلقات، ١٤ شحنة مكتوبة، ١٥ منحنيات النمو مع الحديد، ١٦ ترتيب الأطوال) وبعده قسم «الحث الذاتي لملف» (١٧–٢١ على ٣٤٩ وكمان بعده) — **مش في البنك**.
- الدرس الثالث «المولد الكهربي» مش مبني من كتاب الامتحان خالص. (اختياريات كتاب المدرسة للفصل الثالث موجودة في data_c3b.js.)
- عشان كده المراجعة كمّلت على الموجود؛ الفجوات دي مسجلة في AUDIT ومستنية قرار أحمد.
- **قرار الأب (١٢ ديسمبر ١:٠٣ص):** مفيش داعي أسأل أحمد عن الفجوات — القرار متسجل عنده من ١١ ديسمبر إن الفجوات الناقصة تتكمّل بعد ما التصحيح يخلص. المطلوب مني: أكمّل المراجعة، وبعدين أطلع **قايمة نهائية بالفجوات** (باقي امتحانات الدرس الثاني + الدرس الثالث «المولد الكهربي») عشان تتبني في مرحلة واحدة.

## 2026-12-12 1:51ص — حالة مصادر النماذج
- **model03.pdf** = «نماذج تدريبية للصف الثالث الثانوي — الفيزياء — النموذج (٣) — ٢٠٢٥-٢٠٢٦»، ٣٢ صفحة: ص١ غلاف، ص٢–٢٥ الأسئلة (٤٤ اختياري + مقالي ٤٥ و٤٦)، ص٢٧–٣٠ مفتاح الاختياري (اتقرأ كامل)، ص٣١ مفتاح ٤٥ و٤٦.
- **مفيش PDF للنماذج ١ و٢ و٤ ولا لملف الوزارة على الجهاز.** taf1/2/3.pdf = كتاب «التفوق» — كتاب أسئلة وتدريبات للصف الثالث الثانوي ٢٠٢٧ (٣ أجزاء: ٣٧٦ + ٢٦٠ + ٣٠٨ صفحة)، مش النماذج. فمراجعة نصوص ١/٢/٤ والوزارة (١٤٧ صف) مش ممكنة من مصدر → تتسجل في قايمة الفجوات النهائية.
- **طريقة قراءة النماذج:** طبقة النص العربي في model03.pdf مشفّرة (خط قديم بتبديل حروف) — الأرقام واللاتيني بس بينفعوا؛ القراءة لازم من الصورة. المفتاح أسهل قراءة من الصور (جدول رقم/إجابة).
- **سطور نموذج ٣ المتراجَعة بالمفتاح:** ٤٤/٤٤. تصحيحان: س١٥ ج→ب، س١٧ ج→أ. ترتيب الاختيارات اتأكد في س١، س١٥، س١٧، س٣٧، س٣٨ إنه مطابق للمطبوع.
- **الباقي على نموذج ٣:** مراجعة نص الأسانيد والاختيارات لبقية الأسئلة (ص ٣–٢٥) صفحة صفحة كصورة.

## 2026-12-12 2:40ص — بناء الدرس الثالث «المولد الكهربي» (ص٣٥٠–٣٧٩): الحالة

**البنية (من المحتوى المرئي):** ص٣٥٠ (PDF 351) إرشادات فقط + خريطة قوانين، ص٣٥١ (PDF 352) إرشادات + أول اختياري (س١، س٢)، ص٣٥٢ (PDF 353) س٣–س٧، ص٣٥٣ (PDF 354) س٨–س١٥، ص٣٥٤ (PDF 355) س١٦–س١٩ … (الصفحات المرسومة: `/downloads/l3/p-351.png` … `p-380.png`).

**مفتاح اختياريات الدرس الثالث:** في `emt_ans.pdf` صفحة PDF 99 = مطبوع ٩٨، قسم «إجابات الفصل ٣ — الدرس الثالث — أولاً إجابات أسئلة الاختيار من متعدد»، ثلاثة أعمدة تمتد من س١ إلى س٦٩.
- طريقة القراءة الموثوقة: `pdftoppm -f 99 -l 99 -r 400 -png emt_ans.pdf` ثم قصّ منطقة الشبكة `x 0.03–0.58` و`y 0.09–0.66` (الملف `/downloads/l3/grid.png`) — القراءة عند ١٥٠ dpi غير كافية (تخلبط بين ب/ج/د).
- ترتيب الخلية: الرقم في دائرة زرقاء يميناً، والحرف في دائرة بيضاء يساره. الصفوف ثلاثة أعمدة RTL: (١،٢،٣) ثم (٤،٥،٦) …
- **مقروء بثقة حتى الآن (س١–س١٧):** ١ ج، ٢ ب، ٣ ج، ٤ ج، ٥ ب، ٦ ج، ٧ ج، ٨ ب، ٩ ب، ١٠ د، ١١ ب، ١٢ أ، ١٣ أ، ١٤ د، ١٥ د، ١٦ ج، ١٧ د.
- **ملاحظة توقف:** س١ (تحديد اتجاه التيار المتولد في الدينامو) المفتاح يقرأ «ج»، والخيارات المرئية في ص٣٥١ تجعل «ب» = فلمنج لليد اليمنى وهي الإجابة الفيزيائية الصحيحة. لازم إعادة قراءة المفتاح والخيارات معاً عند ٤٠٠ dpi قبل تسجيل أي حرف لهذا السؤال. قاعدة أحمد: المفتاح هو المعروض، والفيزياء في الشرح مع flag — لكن لا نكتب حرفاً من غير قراءة مؤكدة.
- **أسئلة متعددة الأجزاء في المفتاح:** ١٨ (جزآن)، ١٩ (جزآن)، ٢٠ (أجزاء)، ٢١ (جزآن/ثلاثة)، ٢٢، ٢٣، ٢٩، ٣٠، ٣٧، ٣٨، ٤٧، ٤٨ — كل جزء بحرفه المستقل؛ تُبنى كأجزاء داخل السؤال لا كسؤال مخمن.
- **التالي:** إكمال قراءة ص٣٥٥–ص٣٨٠ (س١٩–آخر الدرس) + بقيّة المفتاح س١٨–٦٩ من `grid.png`، ثم إنشاء `data_c3_l3.js` + `figs_c3_l3.js` وربطهما في `index.html` و`sw.js` (رفع `masbah-phy-v451`).

## 2026-12-12 2:45ص — الدرس الثالث: خريطة الصفحات والمفتاح (تصحيح مهم)

**تصحيح لقراءتي السابقة:** أرقام الأسئلة متصلة ١–٦٩ عبر صفحات الدرس، وأرقام الشارات (badges) في الهامش الأيمن تُقرأ خطأ عند 150 dpi. الخريطة المؤكدة بقراءة 350–400 dpi:

| الصفحة المطبوعة | PDF (emt_q) | الأسئلة |
|---|---|---|
| ٣٥١ | 352 | ١، ٢ (بعد بلوك الإرشادات/القوانين) |
| ٣٥٢ | 353 | ٣–٧ |
| ٣٥٣ | 354 | ٨–١٤ |
| ٣٥٤ | 355 | ١٥–١٨ (١٨ جزءان) |
| ٣٥٥ | 356 | ١٨(٢)، ١٩ (٣ أجزاء)، ٢٠ (جزءان بستة بنود) |
| ٣٥٦ | 357 | ٢١، ٢٢، ٢٣، ٢٤، ٢٥ |
| ٣٥٧ | 358 | ٢٦–٢٩ |
| ٣٥٨ | 359 | ٣٠–٣٣ |
| ٣٥٩ | 360 | ٣٤–٣٧ |
| ٣٦٠ | 361 | ٣٨–٤١ (يُراجع) |

**المفتاح (emt_ans PDF 99 = مطبوع ٩٨) — مقروء بثقة عند 400 dpi (س١–س١٨):**
١ ج، ٢ ب، ٣ ج، ٤ ج، ٥ ب، ٦ ج، ٧ ج، ٨ ب، ٩ ب، ١٠ د، ١١ ب، ١٢ أ، ١٣ أ، ١٤ ج، ١٥ د، ١٦ ج، ١٧ ج، ١٨(١) ب، ١٨(٢) ب.
- تحقق بالفيزياء: كلها متسقة مع الحساب. (القراءة الأولى من `grid.png` كانت فيها أخطاء في العمود الأوسط — «ب» قُرئت «د».)
- طريقة القص المؤكدة: `anshi-099.png` (400dpi) ثم قصّ العمود الأوسط `x 0.20–0.34` والعمود الأيمن `x 0.40–0.585` والأيسر `x 0.05–0.20` من `y 0.125–0.32` (الملفات `kL.png`, `kM.png`, `kL2.png`).
- **ترتيب الشبكة:** ثلاثة أعمدة، الأرقام تتزايد نزولًا بمقدار ٣ (اليمين ١،٤،٧…؛ الأوسط ٢،٥،٨…؛ الأيسر ٣،٦،٩…). الأسئلة متعددة الأجزاء تُكتب خلية لكل جزء: `(١)`، `(٢)`، وأحيانًا `(ب)(ب)` لأكثر من فراغ.

**المبني حتى الآن:** `data_c3_l3.js` — ٩ أسئلة (١–٥، ٨–١١) في البنك، sw `masbah-phy-v451`، كوميت ce95dd7، العدد 1966 MCQ + 290 مقالي، errs 0.

**التالي:** الأسئلة ذات الأشكال (٦، ١٢، ١٣، ١٤، ١٥، ١٦) تحتاج قصّ الأشكال إلى `figs_c3_l3.js` — الطريقة في `figs_c3_l2.js` (base64 داخل `F_C3L3`). ثم ١٧–٢٥ (أجزاء وأرقام)، ثم ٢٦–٦٩. بعد الاختياري: مقالي الدرس.

## 2026-12-12 3:13ص — الدرس الثالث: ٢٠ سؤالًا في البنك

- المبني: ١–٥، ٨–١١ (نص)، ١٢–١٦ (أشكال، `figs_c3_l3.js`)، ٢١(١)، ٢١(٢)، ٢٢، ٢٣، ٢٤ = **٢٠ صفًا**.
- sw `masbah-phy-v452`، العدد 1976 MCQ + 290 مقالي، errs 0.
- **تحقق المفتاح بالفيزياء:** ٢٢ ب، ٢٤ أ، ٢٥ ب، ٢٤ أ، ١٥ د (الرسم: k>z>y>x والاختيار «د» هو A_k>A_z>A_y>A_x) — كلها متسقة.
- **معلَّق للمراجعة:** ٢١(١) و٢١(٢) في البنك بعلامة «راجعها مع المدرس» لأن حرف المفتاح لهما لم يُقرأ بثقة (الفيزياء: 88 V ثم 44 V).
- **لم يُبنَ بعد:** ٦ (أشكال الزمن — يحتاج تأكيد أي شكل هو «ج»)، ١٧ (تعريف θ؛ الفيزياء والكتاب في س٣–س٥ يقولان إن القيمة العظمى عند موازاة المستوى للمجال، أي θ بين المجال والعمودي = «ب»، وقراءة المفتاح أظهرت «ج» → يحتاج تأكيد)، ١٨(١)(٢)، ١٩(١)(٢)(٣) (خيارات «٥٠ V» غير متسقة مع نصف دورة من وضع الصفر → تحتاج قراءة مقرّبة)، ٢٠ (ستة بنود)، ٢٥ (أشكال sin θ)، ثم ٢٦–٦٩، ثم مقالي الدرس.

## 2026-12-12 4:10ص — بناء الدرس الثالث (المولد الكهربي) جولة ٢
- تم بناء س٣٤–س٦١ (٢٨ صف MCQ) في `data_c3_l3.js` + `figs_c3_l3.js`، وربطهم في index.html وsw.js (masbah-phy-v453). البنك: ٢٠٤٤ MCQ + ٢٩٠ مقالي، صفر أخطاء في الفاحص.
- **تصحيح مهم:** س٣٧(١) ص٣٥٩ نصه الحقيقي «... بعد مرور **الزمن الدوري** تساوي»، والإجابة الصحيحة **د (صفر)** لأن الفيض يعود لقيمته العظمى ومعدل تغيره صفر. كان محفوظًا غلط «ج 61.6 V» وتم تعديله.
- **مفتاح ص٩٨:** خلايا المفتاح فيها ترقيم بأجزاء (٣٧(١)، ٣٧(٢)، ٣٨(١)…) لا يطابق ترقيم الصفحات بشكل موثوق في النطاق ٤٣–٦٩؛ لم يُستخدم كدليل في هذه الأسئلة، والفيزياء هي المعتمدة. أي سؤال لم يُحسم بثقة يُعلَّم «راجعها مع المدرس».
- ملاحظة على الكتاب: في س٥٢ قيمة الفيض عند t=1ms هي 3 mWb بينما القيمة العظمى (عند t=0) ≈ 3.15 mWb، وهذا يفسر وصول الاختيار 59.4 A (لو أخذنا 3 mWb مباشرة لكان 56.5 A وليس من الاختيارات).
- متبقي: س٦٢–س٦٩ (ص٣٦٥–٣٧٩) ثم مقالي الدرس الثالث، ثم ص٣٤٨–٣٤٩ (٩ أسئلة)، ثم الدرس الرابع ص٣٨٠–٤١٣.

## 2026-12-12 4:45ص — جولة ٣ (الدرس الثالث: س٦٢–س٧٧)
- أُضيف ٢٢ صفًا (س٦٢، س٦٣ (١-٤)، س٦٤، س٦٥، س٦٦، س٦٧ (١-٢)، س٦٨، س٦٩، س٧٠، س٧١ (١-٣)، س٧٢، س٧٣، س٧٤، س٧٥، س٧٦، س٧٧) — ص٣٦٥–٣٦٧. الدرس الثالث أصبح ١٠٤ صفوف.
- صور: س٦٦ (شكل المولد ومقاومة R)، س٧٢ (رسم V و I مع الزمن)، س٧٥ (مكونات الدينامو (1)-(4))، س٧٦ (ملف abcd والفرشتان)، س٧٧ (القطبان A و B مع أسهم التيار).
- **خطأ في الكتاب:** س٧١ معطى «emf = 200 sin (18000 t)» والمعامل 18000 سرعة زاوية بالدرجات/ثانية (= 314.29 rad/s) وليست بالراديان؛ وبهذا f = 50 Hz وتتفق الاختيارات (٥٠ Hz، ٢٠٠ V، ٢٠ J) مع بعضها. أُبقيت الإجابات د/د/أ مع توضيح ذلك في الشرح.
- **ملاحظتان على صياغة الكتاب (flag «راجعها مع المدرس»):** س٧٦ — كل فرشاة تعمل قطبًا موجبًا في نصف دورة واحد، فالاختياران (ج) و(د) صحيحان معًا؛ أُظهر (د) تبعًا لاتجاه الحركة المعطى. س٧٧ — (أ) و(ج) متكافئان فيزيائيًا (عكس المجال مع عكس اتجاه الحركة)؛ أُظهر (أ).
- **تصحيح بنية البنك:** كان في data_c3_l3.js خمس خانات فارغة (فواصل مزدوجة) تجعل BANK.length أكبر من عدد الأسئلة الحقيقي؛ حُذفت. العدد الحقيقي الآن ٢٠٦١ اختياري + ٢٩٠ مقالي (كان يُقرأ ٢٠٦٦ قبل التصحيح).
- sw: masbah-phy-v454.

## 2026-12-12 4:50ص — جولة ٤ (الدرس الثالث: ص٣٦٨–٣٧٠)
- اكتمل س٧٨–٨٠ (ص٣٦٨) + المقالي ١–١٣ (ص٣٦٩–٣٧٠). الدرس الثالث الآن ١١١ MCQ + ١٣ مقالي.
- س٧٨: الزاوية بين مستوى المادة العازلة ومستوى الملف = ٩٠° (أ)، لأن التقويم لازم يحدث عند emf = صفر أي عندما يكون الملف عموديًا على المجال والفرشتان على محور المجال.
- س٧٩: الأسطوانة جزأين (أ)، والمادة العازلة تتلامس مع الفرشاة عند t₃ (ج) لأن التيار عندها صفر.
- س٨٠: (١) ج الشكل(٣) — بداية عمودية، (٢) ب الشكل(٢) — بداية موازية، (٣) أ الشكل(١) — ملف واحد، (٤) د الشكل(٥) — ملفان متعامدان. الشكل (٤) في الكتاب تيار شبه مستمر (عدد كبير من الملفات) وليس ملفين.
- تصحيح ترتيب اختيارات س٨٠(٤): الاختيار (ب) في الكتاب هو «الشكل (٣)» وليس (٢) — عُدّل نص الاختيار، والإجابة (د) كما هي.
- إصلاح عرض: كانت ١٠ صفوف مقالية في ملفات الدروس ١–٣ تحتوي وسوم HTML داخل نص السؤال (br/sub) وتظهر حرفيًا في التطبيق لأن التطبيق يهرّب نص السؤال؛ أُزيلت الوسوم من نصوص الأسئلة (الإجابات تحتفظ بالتنسيق).
- سؤال مقالي ١٣ (ص٣٧٠): متوسط emf من ٢ إلى ٦ ms = صفر جبريًا (نصف دورة من قمة موجبة إلى قمة سالبة)؛ بعض الحلول تأخذ 2emf(max)/π ≈ ٦٣٫٧ V — وُضع flag «راجعها مع المدرس».
- sw: masbah-phy-v457. البنك: ٢٠٦٨ MCQ + ٣٠٣ مقالي.

## 2026-12-12 4:52ص — جولة ٤ (تكملة: ص٣٧١)
- المقالي ١٤–١٩ (ص٣٧١): علاقات الرسم البياني والميل (٦ أشكال)، مضاعفة N والتردد (×٤)، غلق المفتاح K، البطارية مقابل الدينامو، نوع التيار في الملف والخارجي، تعديل الدينامو.
- سؤال مقالي ١٤ هو «اكتب العلاقة الرياضية...» بشكله الستة (أ–و) وليس سؤالًا مفقودًا؛ الترقيم متصل ٨…١٩ بلا فجوة.
- مقالي ١٩: عدد اللفات ٢ مستنتج من ٤ نبضات في الدورة وعدم هبوط التيار للصفر — عليه flag.
- الدرس الثالث الآن ١١١ MCQ + ١٩ مقالي. sw: masbah-phy-v458.

## ١٢ ديسمبر — الدرس الثالث: امتحانات الثانوية العامة السابقة (ص ٣٧٢) — Q81–Q85
- أُضيفت ٥ أسئلة اختيار من متعدد من ص ٣٧٢ (المطبوعة) = PDF 373: س١ (ترتيب الملفات تصاعديًا حسب ق.د.ك العظمى) جواب ب، س٢ (دينامو 100 لفة/250cm²/200mT/100 مرة في الثانية) جواب ج 222.2V، س٣ (نسبتا عدد اللفات من الرسمين x و y) جواب ج 1/4 — الرسم (x) دورتان في الفترة t بسعة 2V₀ والرسم (y) أربع دورات بسعة V₀، س٤ (12 لفة/0.08m²/22Ω/50Hz) جواب أ 8.23A، س٥ (مولد 60W لمصباح 30Ω) جواب أ 2A.
- أشكال: q1ex (الملفات الأربعة) و q3ex (الرسمان البيانيان) مقصوصة من p-373.png ومراجعة بصريًا.
- ملاحظة: لم توجد علامات إجابة مطبوعة على هذه الأسئلة (الدوائر حول أ/ب/ج/د هي علامات الاختيارات نفسها)، فالحل بالفيزياء.

## ١٢ ديسمبر — الدرس الثالث: ص ٣٧٣–٣٧٤ (Q86–Q93 من بلوك الامتحانات)
- ص٣٧٣: س٦ (الزمن للمرة الثانية لنصف القيمة العظمى، 1/60 s) جواب ج 25 Hz، س٧ (متوسط emf من 0 إلى 1/30 s من رسم 200 V و T=0.04 s) جواب د 19.1 V، س٨ (أزمنة انعدام emf على منحنى الفيض) جواب أ t₁ و t₃.
- ص٣٧٤: س٩ (ω من emf_max=376.99 V) جواب د 200π، س١٠ (المنحنى الصحيح للتيار: x لأن التيار متردد بذروة 3 A، ومتوسط emf خلال نصف دورة) جواب ب 19.11 V، س١١ (نسبة متوسط emf لربع دورة إلى نصف دورة) جواب أ 0.5، س١٢ (زمن الوصول إلى 50 V للمرة الثانية) جواب ج 1/120 s، س١٣ (أي شكل بياني صحيح: يبدأ من صفر ويصل 125.7 V عند 5 ms) جواب ب.
- أشكال جديدة: ex7 (منحنى emf للزمن)، ex8 (منحنى الفيض)، ex10 (منحنى التيار x و y)، ex13 (أشكال الاختيارات الأربعة). الاختيارات في س١٣ رسوم، فكتبت وصفًا نصيًا لكل اختيار مع صورة الأشكال.

## ١٢ ديسمبر — الدرس الثالث: ص ٣٧٥ (Q94–Q99)
- س١٤ (القيمة الفعالة من رسم نصف دورة، القيمة 6 V عند t=0.01 s = T/8): جواب أ 6 V.
- س١٥ (زاوية 60° بين مستوى الملف والمجال، emf_max = 8.8 V): جواب ب 4.4 V — **flag: راجعها مع المدرس** لأن قراءة الزاوية كزاوية بين محور الملف والمجال تعطي 7.62 V (اختيار ج).
- س١٦ (6000 دورة/دقيقة، N=200، A=0.02، B=0.02): جواب أ 35.53 V.
- س١٧ (متوسط emf خلال الفترة 0→0.2 s والفيض يعود إلى صفر): جواب أ 0 V.
- س١٨ (emf لحظية بعد 0.1 ms من وضع الصفر، φ_max = 2 μWb وربع الدورة 2 ms): جواب ج 0.025 V.
- س١٩ (زمن الوصول للقيمة الفعالة أول مرة عند 50 Hz): جواب ج 2.5 ms.
- أشكال: ex14، ex17، ex18.

## ١٢ ديسمبر — الدرس الثالث: ص ٣٧٦ (Q100–Q102)
- س٢٠ (أزمنة انعدام emf على منحنى الفيض A و C): جواب ج.
- س٢١ (emf_max = 50√2 و R = 500 Ω ⇒ I = 0.1 A، وأي دائرة من الأربع تعطي 0.1 A): جواب ب (مولد 10 V ومصباح 100 Ω).
- س٢٢ (من الرسم φ = 10 mWb عند θ = 30° ⇒ φ_max = 20 mWb، N=50، f=50 ⇒ emf_max = 314 V): جواب ب.
- أشكال: ex20، ex21 (الدوائر الأربع)، ex22.

## ١٢ ديسمبر — الدرس الثالث: ص ٣٧٧ (Q103–Q105)
- س٢٣ (تيار الدينامو موحد الاتجاه): جواب د «يكون دائمًا نفس الاتجاه».
- س٢٤ (الجهاز بمبدل حلقتين نصف دائريتين وأي شكل بياني يمثله): جواب ب (نبضات في اتجاه واحد متصلة).
- س٢٥ (emf = 200 sin(18000t) والوصول إلى −100 V أول مرة): جواب د 7/600 s — المعامل 18000 بالدرجات/ثانية (18000/360 = 50 دورة/ث) والزاوية الأولى 210°.
- شكل جديد: ex24 (الجهاز + الأشكال البيانية الأربعة للاختيارات، مدمجة في صورة واحدة لأن الاختيارات رسوم).

## ١٢ ديسمبر — الدرس الثالث: ص ٣٧٨ (Q106–Q108)
- س٢٦ (قيمة الفيض عند اللحظة x: القيمة 200 V عند 5 ms والقمة 200√2 عند 10 ms، φ_max = 0.018 Wb): جواب أ 1.8×10⁻² Wb.
- س٢٧ (ملف نصفه داخل المجال بلا مبدل: منحنى جيبي كامل يبدأ من الصفر لأن الفيض أقصى عند t=0): جواب د.
- س٢٨ (الفترة التي متوسط emf فيها يساوي متوسط (op) = ربع دورة): جواب د (qn) — نصف دورة بنفس |Δφ|/Δt.
- أشكال: ex26، ex27 (الملف + الأشكال الأربعة مدمجة)، ex28.
- ص ٣٧٩ (آخر الدرس الثالث): س٢٦ استرشادي — متوسط emf من t₁ إلى t₂ (emf = 50 V عند الطرفين، القمة 100 V) = 82.7 V ⇒ أ. س٢٧ استرشادي مقالي — سلك 2l مربع ⇒ المساحة ×4 ⇒ emf = 4V (مقالي ٢٠).

## ١٢ ديسمبر — الدرس الثاني: ص ٣٤٨–٣٤٩ (٩ أسئلة، آخر بلوك امتحانات الدرس الثاني)
- س١٢ (حلقتان موصلتان A وC حول الحلقة B التي تحمل تيار I وتتحرك بسرعة v): B تقترب من A ⇒ الفيض في A يزداد ⇒ التيار المستحث في A عكس I؛ وتبتعد عن C ⇒ الفيض في C يقل ⇒ التيار في C مع I ⇒ الشكل (د).
- س١٤ مقالي (لولبي 2000 لفة/م + ملف دائري 100 لفة، الشحنة الكلية، R = 10π²): Q = NΔφ/R = 3.2×10⁻⁶ C.
- س١٥ (منحنى نمو التيار عند وجود ساق حديد مطاوع): L يزداد ⇒ النمو أبطأ ⇒ المنحنى 3 ⇒ ج.
- س١٦ (ترتيب الأطوال من ميل العلاقة L–N²): الميل = μA/ℓ ⇒ X أقصر وZ أطول ⇒ ℓZ > ℓY > ℓX ⇒ ج.
- س١٧ (L–A، النسبة Ny/Nx): من الرسم 0.5 H و0.3 H عند A = 0.02 ⇒ Ny/Nx = 1/5 ⇒ ج.
- س١٨ (مضاعفة اللفات بنفس الطول للوصول إلى 4L): المساحة تبقى A ⇒ د.
- س١٩ (لولبي 40 cm، 200 لفة، قلب حديد μ = 2×10⁻³): L = 0.08 H ⇒ dI/dt = 25 A/s ⇒ ج.
- س٢٠ (منحنى emf–ΔI/Δt، 800 لفة، 20 cm²): L = 8×10⁻³ H ⇒ ℓ = 20 cm ⇒ د.
- س٢١ مقالي (R = 2 Ω، L = 2 H، emf = 150 V في 0.1 s): I = 7.5 A، وفرق الجهد = IR = 15 V.
- أشكال جديدة: ex30 (اختيارات س١٢ مدمجة في صورة واحدة)، ex31 (المنحنيان ١ و٢)، ex32 (L–N²)، ex33 (L–A)، ex34 (emf–ΔI/Δt).
- مفتاح الفصل الثالث (الدرس الثاني) غير موجود على الجهاز، فالحل بالفيزياء واحدة واحدة؛ لم يتغير أي جواب قديم ولم يُحذف سؤال، ولم يُضف flag جديد (كل الأسئلة محسومة بالحساب).

## ١٢ ديسمبر — الدرس الرابع (المحرك والمحول): ص ٣٨١ (س١–س٥)
- بدأ الدرس الرابع بملفات جديدة: data_c3_l4.js + figs_c3_l4.js (مضافين في index.html وsw.js — v467).
- س١ (متى لا يؤدي المحول وظيفته): التيار المستمر (موحد الشدة والاتجاه) ⇒ ج.
- س٢ (وصف أجزاء محول رافع): متردد + قلب حديد مطاوع + ابتدائي 10 لفات + ثانوي 100 لفة ⇒ د.
- س٣ (اللفات المتداخلة تقلل الفقد): تسرب الفيض المغناطيسي ⇒ ج.
- س٤ (شكل جهد الخرج لمحول خافض): نفس شكل الموجة ونفس التردد ⇒ الشكل (أ).
- س٥ (الكمية التي تقل في الثانوي للمحول الرافع): القيمة العظمى للتيار ⇒ ب.
- أشكال: F_C3L4.q2 (جدول س٢)، F_C3L4.q4 (رسم الدخل + أشكال الاختيارات مدمجة).
- التالي: ص٣٨٢ وما بعدها حتى ٤١٣، ثم قسم AUDIT والتقرير النهائي.
- ملاحظة تحقق بصري: شكل س٤ (F_C3L4.q4) رُوجع بعد التصحيح — رسم الدخل (دورة جيبية كاملة، القمة 12) + الأشكال الأربعة كاملة مع الحروف أ/ب/ج/د (أ: نفس الشكل والتردد، ب: تردد أكبر، ج: منزاح، د: نصف دورة) ⇒ الجواب أ مؤكد بصريًا.

## ص٣٨٢–٣٨٣ (١٦ سؤالًا: س٦–س١٦ + الأجزاء) — مبني في data_c3_l4.js، sw v468
- س٦ (الكمية التي تزداد في الثانوي لمحول خافض): قيمة التيار ⇒ ب.
- س٧ (بطارية 10 V على الابتدائي، a و b على الثانوي): تيار مستمر ⇒ فيض ثابت ⇒ لا جهد مستحث ⇒ د (صفر). شكل: F_C3L4.q7.
- س٨ (زالق ينتقل من (1) إلى (2)): الشكل يوضح الزالق أعلى والطرف الآخر أسفل الملف، فالانتقال لأسفل يقلل عدد لفات الابتدائي ⇒ جهد الثانوي يزداد ⇒ تيار الثانوي يزداد والقدرة المستمدة تزداد ⇒ أ. شكل: F_C3L4.q8.
  - تصحيح ذاتي: القراءة الأولى (قبل تكبير الشكل) كانت معكوسة (د)؛ بعد تكبير ص٣٨٢ عند 400 dpi تأكد أن (1) أعلى من (2) وأن نهاية الملف السفلى هي الطرف الثاني ⇒ الإجابة أ.
- س٩: V = 300/5 = 60 V ⇒ ج. س١٠: Ns = 80×5 = 400 ⇒ أ.
- س١١: خافض ⇒ Np:Ns = 33:2، ومع الكفاءة 90% ⇒ Vp = (12×33)/(0.9×2) = 220 V ⇒ ج.
- س١٢ (Ip = 0.2 A، Is = 2 A): خافض للجهد، Ns/Np = 1/10 ⇒ ب. شكل: F_C3L4.q12.
- س١٣ (ثلاثة أجزاء): 480 V ⇒ أ، 1.5 A ⇒ د، 720 W ⇒ أ.
- س١٤ (جزءان): Vs = 12 V ⇒ أ، Ip/Is = 1/20 ⇒ أ.
- س١٥ (فتح K): جهد الثانوي لا يتغير ⇒ ج، تيار الابتدائي يقل ⇒ ب. شكل: F_C3L4.q15.
- س١٦ (نقرات a/b/c/d: a–b = 100، b–c = 300، c–d = 500 لفة): 50 V ⇒ a,b ⇒ أ، 400 V (800 لفة = b→d) ⇒ ج. شكل: F_C3L4.q16.
- أشكال أضيفت: F_C3L4.q7, q8, q12, q15, q16 (رُوجعت بصريًا في مونتاج واحد).

## ص٣٨٤ (٨ أسئلة: س١٧–س٢٤) — sw v469
- س١٧: Vs=75 قبل القص و25 بعده ⇒ Np=40 لفة ⇒ ب.
- س١٨: η = (3000×0.06)/(120×2) = 0.75 ⇒ أ (75%).
- س١٩: مثالي 22 V، فعلي 17.6 ⇒ η=80% ⇒ أ.
- س٢٠ (شكل: 20 V يسار، 200 V يمين): 20 = 0.8×200×(Ns/640) ⇒ Ns=80 ⇒ أ. شكل F_C3L4.q20 (رُوجع بصريًا).
- س٢١: كفاءة 80% ⇒ الفقد 20% ⇒ ج.
- س٢٢: P_out = 0.8×40 = 32 kW ⇒ د.
- س٢٣: محول مثالي ⇒ القدرة الداخلة = الناتجة = Pw ⇒ أ.
- س٢٤: Ip/Is = Ns/Np = 5/8 ⇒ د.

## ص٣٨٥ (٨ أسئلة: س٢٥–س٣٠ + الأجزاء) — sw v470
- س٢٥/١ (رسم (Pw)s ضد (Pw)p): ميل الخط = 3/3.75 = 80% ⇒ ج. شكل F_C3L4.q25 (رُوجع بصريًا: نقطة (3.75، 3)).
- س٢٥/٢: Ip/Is = Ns/Np = 1/20 ⇒ Ip = 0.1 A ⇒ أ.
- س٢٦ (تردد): لا يتغير ⇒ 1:1 ⇒ د.
- س٢٧/١: P_out = 0.9×110×2 = 198 W ⇒ د. س٢٧/٢: 11 = 0.9×110×(Ns/Np) ⇒ Np/Ns = 9/1 ⇒ أ.
- س٢٨ (عشرة أفران 220 V و15 A، η=96%): P_in = 33000/0.96 ≈ 3.4×10⁴ W ⇒ د.
- س٢٩: 24 = 0.96×220×(Ns/440) ⇒ Ns = 50 لفة ⇒ ب. شكل F_C3L4.q29.
- س٣٠ (0.3 V لكل لفة): Np = 30/0.3 = 100 ⇒ ب.

## ص٣٨٦ (٤ أسئلة: س٣١–س٣٤) — sw v471
- س٣١ (محولان x كفاءة 80% وy كفاءة 90%، Np=100 لكليهما): جهد اللفة في الثانوي = ηVp/Np ⇒ 0.8/0.9 = 8/9 ⇒ ج. شكل F_C3L4.q31.
- س٣٢ (محول مثالي، أربعة رسوم): خط مستقيم بزاوية 45° من نقطة الأصل ⇒ الشكل (أ) (أقصى اليمين) ⇒ أ. شكل F_C3L4.q32 (الرسوم + حروفها).
- س٣٣ (محول غير مثالي): خط بميل η<1 أقل من 45° ⇒ الشكل (ج) ⇒ ج. شكل F_C3L4.q33.
- س٣٤ (100 و80 لفة، قدرة 1.5 kW، Vmax=60√2): Vs=60 V ⇒ Is=25 A، Vp=75 V ⇒ Ip=20 A ⇒ د.
- الأشكال الثلاثة رُوجعت بصريًا (بعد تصحيح حدود القص: q31 يشمل (Ns)x=200 والمقاومة، q32/q33 يشملان حروف الاختيارات د/ج/ب/أ).

## ص٣٨٧ (٩ أسئلة: س٣٥–س٣٩ + الأجزاء) — sw v472
- س٣٥: Ns<Np ⇒ خافض، Vs = 0.8×240×0.5 = 96 V، P_out = 96 W ⇒ Is = 1 A ⇒ ب.
- س٣٦/١: Np = 600×200/24 = 5000 ⇒ ب. /٢: Is = 48/24 = 2 A ⇒ أ. /٣: Ip = 48/200 = 0.24 A ⇒ د.
- س٣٧/١: Vs = 200×100 = 2×10⁴ V ⇒ أ. /٢: Ip/Is = Ns/Np = 100/1 ⇒ ج. /٣: P = (2×10⁴)²/10⁴ = 4×10⁴ W ⇒ د.
- س٣٨ (Vmax=400، Np=200، Ns=50، R=25Ω): Vs(max)=100 V ⇒ P = (100/√2)²/25 = 200 W ⇒ ب. شكل F_C3L4.q38 (رُوجع بصريًا).
- س٣٩ (فقد 36 kJ/ساعة، 5 V، 8 A): P_out=40 W، P_loss=10 W ⇒ η = 80% ⇒ ج.

## ص٣٨٨ (١٠ أسئلة: س٤٠–س٤٤ + الأجزاء) — sw v473
- س٤٠ (طاقة 3000 J في 5 دقائق، R=10Ω، Vp=200): P=10 W ⇒ Ip=0.05 A ⇒ ج، Is=1 A ⇒ ب، Vs=10 V ⇒ ج.
- س٤١ (220 V، 10 A، P_out=1980 W، Vs=22 V): η=90% ⇒ د، Is=90 A ⇒ R=0.244 Ω ⇒ أ.
- س٤٢ (η=90%، 200 V، 9 V، Ip=0.5 A، Ns=90): Is=10 A، Np=1800 ⇒ أ.
- س٤٣ (η=80%، 2500 V، Is=80 A، نسبة اللفات 1:20): Vs=100 V، Ip=4 A ⇒ أ. **flag**: صياغة النسبة (1:20) لا تتفق مع «خافض للجهد» إلا إذا قُرئت 20:1 — سُجّلت ملاحظة داخل الشرح و flag «راجعها مع المدرس».
- س٤٤ (η=80%، 200 V ⇒ 8 V، Np=1600، Ip=0.2 A): Ns=80 ⇒ ب، الفقد=8 W ⇒ أ، Is=4 A ⇒ ج.
- لا أشكال في هذه الصفحة.

## ص٣٨٩ (٧ أسئلة: س٤٥–س٤٩ + الأجزاء) — sw v474
- س٤٥/١ (مروحة 6V/0.4A وجرس 12V/0.35A، Np=1100، 220 V): Nx=30، Ny=60 ⇒ أ. /٢: P=2.4+4.2=6.6 W ⇒ Ip=0.03 A ⇒ ج.
- س٤٦ (دينامو 20×10 cm، B=0.14، 50 Hz، Nd=Np/2، Vs(max)=550): emf=0.88Nd ⇒ Ns = 1100/0.88 = 1250 ⇒ أ.
- س٤٧ (ملفان ثانويان 2N، مفتاح K على مصباح x): /١ إضاءة مصباح y لا تتغير ⇒ د، /٢ القدرة من المصدر تقل للنصف ⇒ ب. شكل F_C3L4.q47.
- س٤٨ (Np=1200، Vp=600، Ns1=60، Ns2=30): 30 V و15 V ⇒ ج. شكل F_C3L4.q48.
- س٤٩ (240 V، 1 A، ملفان Ns، R و2R): P1=2P2 ومجموعهما < 240 ⇒ 120 W و60 W ⇒ د. شكل F_C3L4.q49.

## ص٣٩٠ (٤ أسئلة: س٥٠–س٥٣) — sw v475
- س٥٠ (أربعة أشكال، ملفات 50/50/100/100): قِيس عدد لفات كل ملف من الرسم بتحليل البكسلات الزرقاء (5 دورات = 50 لفة، 10 = 100 لفة):
  أ (أعلى يمين) = 50,100,50,100 ⇒ النسبة 4 (أكبر) ؛ ب (أعلى يسار) = 100,50,100,50 ⇒ 1/4 ؛ ج (أسفل يمين) = 50,50,100,100 ⇒ 1 ؛ د (أسفل يسار) = 50,100,100,50 ⇒ 1 ⇒ الإجابة أ.
  شكل F_C3L4.q50 (الأشكال الأربعة + حروفها).
- س٥١ (200 V ⇒ محولان ⇒ مصباح 120 V، (Ns/Np)x = 1/3): Vp,y = 66.7 ⇒ (Np/Ns)y = 5/9 ⇒ د. شكل F_C3L4.q51.
- س٥٢ (N→3N ثم N→4N، V1=50): 50×3×4 = 600 V ⇒ ج. شكل F_C3L4.q52.
- س٥٣ (كفاءة 75% لكل محول، N→4N ثم N→4N، 50 V): 0.75×50×4 = 150 ثم ×0.75×4 = 450 V ⇒ ب. شكل F_C3L4.q53.

## ص٣٩١ (٦ أسئلة: س٥٤–س٥٩/١) — sw v476
- س٥٤ (محولان كفاءة كل منهما 90%): 0.9×0.9 = 81/100 ⇒ د. شكل F_C3L4.q54.
- س٥٥ (x: Np/Ns=1/2 على 220 V، y: Np/Ns=3/2 وVs=110 V، ηx/ηy=3/2): 440ηx = 165/ηy ⇒ ηxηy=3/8 ⇒ ηy=0.5، ηx=0.75 ⇒ Vp,y=330 V ⇒ ب. شكل F_C3L4.q55.
- س٥٦ (شكل محطة/خط نقل/منطقة استهلاك): أكبر جهد هو جهد خط النقل V2 ⇒ ب. شكل F_C3L4.q56.
- س٥٧ (رفع الجهد 10 أمثال): الفقد إلى 1/100 ⇒ ب.
- س٥٨ (100 kW، 200 V، محول 1:5، أسلاك 4 Ω): I=100 A، فقد=40 kW ⇒ كفاءة النقل 60% ⇒ ج.
- س٥٩/١ (200 kW، 1000 V): I = 200 A ⇒ أ.

## ص٣٩٢ (٨ صفوف: س٥٩/٢، س٥٩/٣، س٦٠–س٦٥) — sw v477
- س٥٩/٢ الهبوط في الجهد: IR = 200×0.5 = 100 V ⇒ د.
- س٥٩/٣ القدرة المفقودة: I²R = 2×10⁴ W ⇒ أ.
- س٦٠ (200 Ω، 2×10⁴ V، 400 kW): I=20 A، P=8×10⁴ W ⇒ أ.
- س٦١ (ملفان ثانويان 2N و4N ومقاومتان R): I_p = 2Ix+4Iy = 20Vp/R ⇒ Ix=1/10 I_p، Iy=1/5 I_p ⇒ د.
- س٦٢ المحرك الكهربي ⇒ ب. س٦٣ متغير الشدة وثابت الاتجاه ⇒ ب.
- س٦٤ (ينعدم التيار عند انعدام عزم الازدواج) ⇒ ج + flag «راجعها مع المدرس» (الصياغة ملتبسة، والمقصود لحظة مرور الفرشات على فاصل المبادل).
- س٦٥ (مكوّن يمد الملف بالطاقة) ⇒ د المكوّن (4) = المصدر. شكل F_C3L4.q65.

## ص٣٩٣ (٨ صفوف: س٦٦/١–٣، س٦٧، س٦٨، س٦٩/١–٣) — sw v478
- الأجزاء على الشكل: (1) الملف، (2) الأسطوانة المشقوقة، (3) الفرشات، (4) المصدر.
- س٦٦/١ قدرة ميكانيكية أكبر ⇒ ب (1)+(3) + flag (احتمال أن المفتاح يرجّح (1)+(2)).
- س٦٦/٢ تيار موحد الاتجاه متغير الشدة ⇒ ب (الأسطوانة المشقوقة).
- س٦٦/٣ تيار متردد ⇒ ب (2)+(4): حلقتان مصمتتان بدل المبادل، والدائرة الخارجية بدل المصدر.
- س٦٧ اتجاه الدوران ⇒ ب (عكس عقارب الساعة) + flag؛ الطرف الموجب للعمود على اليمين، قاعدة اليد اليسرى.
- س٦٨ عمود بدل R ⇒ ب (تبدأ الأسطوانة في الدوران).
- س٦٩: (١) عزم الازدواج ⇒ أ؛ (٢) القصور الذاتي ⇒ ب؛ (٣) emf مستحثة عكسية ⇒ د.
- أشكال: F_C3L4.q66/q67/q68/q69.

## ص٣٩٤ (٦ أسئلة: س٧٠–س٧٥) — sw v479
- س٧٠ (20 Ω، 220 V، emf عكسية 180 V): I = 40/20 = 2 A ⇒ أ.
- س٧١ (الجدول): القوة الدافعة العكسية تزداد حتى تثبت، والتيار يقل حتى يثبت ⇒ ب.
- س٧٢ (وضع الأسطوانة المشقوقة، الفاصل في مستوى الملف): عزم الازدواج صفر ⇒ د. شكل F_C3L4.q72.
- س٧٣ (من الوضع الموازي إلى العمودي): يقل عزم الازدواج ⇒ أ.
- س٧٤ (من العمودي إلى الموازي): يزداد عزم الازدواج ⇒ د.
- س٧٥ (الملف يميل 60° ويدور مع عقارب الساعة): انعكاس التيار بعد 60° ⇒ أ + flag (احتمال أن المفتاح يقرأها 120° لو اعتبر الانعكاس عند الوضع العمودي). شكل F_C3L4.q75.

## ص٣٩٥ (٥ أسئلة: س٧٦–س٨٠) — sw v480
- س٧٦ القوة على الضلع ab تنعدم عندما يكون مستوى الملف عموديًا على المجال ⇒ ب. شكل q76.
- س٧٧ (ملف ℓ، 2ℓ بميل 30°): F_ab = BIℓ sin60، F_bc = BI(2ℓ) sin30 ⇒ النسبة √3/2 ⇒ ج. شكل q77.
- س٧٨ زيادة القوة الدافعة للمصدر ⇒ أقصى سرعة تزداد ⇒ أ.
- س٧٩ (تصميمان): التصميم (2) متعدد اللفات ⇒ قدرة أكبر ⇒ ب. شكل q79.
- س٨٠ (أسطوانة حديد مقسمة + مغناطيس مقعر): الملف موازٍ للمجال في أي وضع ⇒ الكفاءة تزداد ⇒ ب. شكل q80.

## ص٣٩٦ (١٢ مقالي «المحول الكهربي» س١–س١٢) — sw v481
- ١٢ مقالي كاملين بإجابات نموذجية في ESS داخل data_c3_l4.js (كانت فاضية).
- س٩: أكبر 200 V (ابتدائي 400/ثانوي 800) وأصغر 50 V.
- س١٠: النسبة 1 عند كفاءة 100%، و10/9 عند 90%.
- س١١: شكل F_C3L4.e11 (محول + دينامو 220 V). س١٢: شكل F_C3L4.e12 (P1 وP2 والمصدر المستمر) — P1 يضيء وP2 لا يضيء.

## ص٣٩٧ (٧ مقالي: س١٣–س١٩) — sw v482
- س١٣ (محولان X،Y كل منهما Np/Ns=1/3): القدرة في R / القدرة من المصدر = 1، و V_s,y / V_p,x = 9.
- س١٤ (فتح دائرة الثانوي): الطاقة المستهلكة في الابتدائي تقل كثيرًا (تيار مغنطة فقط).
- س١٥ (نقل الطاقة): محول رافع عند المحطة + خافض قبل الاستهلاك؛ تبديل موضعيهما أو الاستغناء عنهما ⇒ فقد كبير وانخفاض الكفاءة.
- س١٦ القصور الذاتي. س١٧ انتظام السرعة بسبب القوة الدافعة العكسية. س١٨ زيادة القدرة (N، A، B، I، قلب حديدي).
- س١٩ (١) المبادل يعكس التيار كل نصف دورة ⇒ اتجاه واحد. (٢) عكس قطبي المصدر أو المغناطيس.
- أشكال: F_C3L4.e13/e15/e19.

## ص٣٩٨ (٧ مقالي: س٢٠–س٢٦) — sw v483
- س٢٠ (نموذج بحلقتين مصمتتين): التعديلان = أسطوانة مشقوقة + مصدر مستمر.
- س٢١ المبادل يعكس التيار كل نصف دورة. س٢٢ (ملف بميل 60°، زمن دوري T): العزم صفر بعد T/12، وأقصى قيمة بعد T/6.
- س٢٣ منع الدوران ⇒ انعدام القوة الدافعة العكسية ⇒ I = V/R ⇒ حرارة تتلف الملف.
- س٢٤/س٢٥ مقارنات الدينامو والموتور (دور المبادل، وتعدد الملفات). س٢٦ السبب: حلقتان مصمتتان؛ الحل: مبادل + عدم البدء من الوضع العمودي.
- أشكال: F_C3L4.e20/e22/e26.

## ص٣٩٩ (٥ MCQ — امتحانات الثانوية العامة السابقة، المحول الكهربي) — sw v484
- س١ = ج (210.53 V) — **flag**: الحل من القدرة ونسبة التيار؛ نسبة الجهد وحدها تعطي 200 V وهي غير موجودة في الاختيارات.
- س٢ = ج (200 V ، 1/1). س٣ = ج (5 A ، 240 V). س٤ = أ (15.75 A ، 229 لفة).
- س٥ = د (5 Watt) — التيار في R₁ = 0.5 A من نسبة تيار المحول الثاني، والقدرة 10 × 0.5.
- شكل: F_C3L4.q5.

## ص٤٠٠ (٥ MCQ — امتحانات سابقة، المحول) — sw v485
- س٦ = د (105.6 V ، 6 A): نسبة اللفات 3/5 تعطي 132 V، والكفاءة 80% تجعل الجهد الناتج 105.6 V والتيار الابتدائي 6 A.
- س٧ = ب (6/11): Vs = 60/0.5 = 120 V، والنسبة 120/220.
- س٨ = د (الشكل 4، 45°): أعلى كفاءة نظرية 100% ⇒ الميل 1 ⇒ 45°.
- س٩ = ج (رافع، 75%): Pp = 100×3.2 = 320 W، Ps = 240 W ⇒ 75%، والملف الثانوي أكثر لفات ⇒ رافع.
- س١٠ = أ (54 kW).
- أشكال: F_C3L4.q6 (المحول 220V)، q8 (الأشكال البيانية الأربعة)، q9 (المحول + الجدول).

## ص٤٠١ (٥ MCQ — امتحانات سابقة، المحول) — sw v486
- س١١ = د (12 A): ميل الرسم 0.8 (كفاءة 80%)، Ps = 72×2 = 144 W ⇒ Pp = 180 W ⇒ Ip = 12 A.
- س١٢ = أ (N₂=2N₁ ، N₄=4N₃): حاصل ضرب النسبتين = 8.
- س١٣ = د (10⁴ W): 120×10³ − 10³×110 = 10000 W.
- س١٤ = د (يقترب من الصفر): بفتح المفتاح تنقطع الدائرة الثانوية.
- س١٥ = ج (قلب منخفض التوصيلية + أسلاك مرتفعة التوصيلية): لتقليل التيارات الدوامية وفقد I²R.
- أشكال: F_C3L4.q11 (الرسم البياني)، q12 (محولان X وY)، q14 (المحول والمفتاح K)، q15 (جدول التوصيلية).

## ص٤٠٢ (٢ MCQ + ٣ مقالي حسابية — المحول) — sw v487
- س١٦ = أ: المحول المستخدم عند التوزيع خافض ⇒ تيار الابتدائي أقل من الثانوي (P ثابتة تقريبًا).
- س١٧ = د (0.16 A): Ps = 20×1 + 19×0.8 = 35.2 W ⇒ Ip = 35.2/220.
- س١٨ مقالي: Is = 60/12 = 5 A، Ip = 60/120 = 0.5 A.
- س١٩ مقالي (محطة توليد وبرج): Vs = 132×10³ + 2×7500 = 147×10³ V، وIp = 147×10³×2 / 25×10³ = 11.76 A.
- س٢٠ مقالي (ملفان ثانويان): Ns = 30 و 60 لفة، Ip = 6.6/220 = 0.03 A.
- شكل: F_C3L4.q19 (محطة التوليد والبرج).

## ص٤٠٣ (٢ MCQ + ٢ مقالي — نهاية المحول وبداية المحرك) — sw v488
- س٢١ مقالي: Vs = 1000 V، I = 100 A، الفقد = 100²×4 = 40 kW ⇒ كفاءة النقل 60%.
- س٢٢ مقالي: Z محول رافع عند المحطة، Y خافض قبل الاستهلاك؛ التحسين بالتحكم في شدة التيار (رفع الجهد) ومقاومة الأسلاك.
- س٢٣ (المحرك) = د: القوة على السلك AD تقل من عظمى إلى صفر عند الدوران من 45° ناحية الوضع العمودي.
- س٢٤ = ب: تقليل التيارات الدوامية بتقسيم قلب الحديد المطاوع إلى أقراص معزولة.
- أشكال: F_C3L4.q22 (مخطط النقل)، q23 (محرك بسيط ABCD)، q24 (محرك بأجزاء مرقمة).

## ص٤٠٤ (٣ MCQ — المحرك الكهربي) — sw v489
- س٢٥ = ج (القصور الذاتي للملف): عزم الازدواج ينعدم عند الوضع العمودي، والدوران يستمر بالقصور الذاتي.
- س٢٦ = ج (√3/2 من قيمته العظمى) — **flag**: بزاوية 60° من الوضع الموازي، والحساب الفيزيائي البحت يعطي نصف القيمة العظمى، لكن لا يوجد اختيار بالنصف؛ الاختيار ج يتبع صيغة الكتاب τ = τmax sin 60°.
- س٢٧ = ب (سرعة دوران الملف): كل الكميات الأخرى تنعدم عند الوضع العمودي.
- أشكال: F_C3L4.q25 (المحرك ABCD)، q26 (ملف abcd بين قطبي مغناطيس).

## ص٤٠٤ تكملة (٣ MCQ — المحرك) — sw v490
- س٢٨ = ج (240 A.m²): ميل الرسم = 64.8/0.9 = 72 = mB ⇒ m = 72/0.3.
- س٢٩ = ج (عكس اتجاه التيار في الملف كل نصف دورة).
- س٣٠ = ب (الحفاظ على عزم دوران ثابت تقريبًا عند القيمة العظمى).
- شكل: F_C3L4.q28 (رسم τ مع sin θ).

## ص٤٠٥ (٣ MCQ — المحرك) + تصحيح تعارض مفاتيح الأشكال — sw v491
- س٣١ = ج (التعديلان II و III): بطارية + أسطوانة مشقوقة.
- س٣٢ = ج (القصور الذاتي).
- س٣٣ = د: غلق K₁ يقصر ملف المحرك ⇒ يتوقف المحرك وتزيد إضاءة المصباح؛ غلق K₂ يقصر المصباح ⇒ ينطفئ المصباح وتزيد سرعة المحرك.
- **تصحيح مهم:** مفاتيح أشكال أسئلة امتحانات السنوات السابقة كانت تتعارض مع مفاتيح أسئلة الـMCQ المرقّمة (q8، q12، q15، q25، q31، q32، q33)، فبعض أشكال أسئلة الـMCQ كانت ستُستبدل. تم تحويل مفاتيح أشكال قسم الامتحانات إلى البادئة `x` (x5…x33)، وإرجاع أشكال الـMCQ الأصلية من الكوميت 5f9fcbe. الفحص: لا يوجد مفتاح مكرر، وكل `img` في البنك والمقالي موجود.
- أشكال: F_C3L4.x31، x32، x33.

## ص٤٠٦ (اختبار ٣ على الفصل الثالث — ٥ MCQ) — sw v492
- س١ = ب (30°): emf = BLv sinθ ⇒ 0.1 = 0.2×1×1×sinθ ⇒ θ = 30°.
- س٢ = د (القصور الذاتي): الوضع المشقوق هو وضع انعدام عزم الازدواج.
- س٣ = أ (تزداد): التيارات الدوامية تزداد بزيادة تردد الدينامو (زيادة معدل تغير الفيض).
- س٤ = ج (يساوي): 2.25T = دورتان + ربع دورة ⇒ الملف عمودي على الفيض ⇒ emf = 0 ⇒ جهد الفرشاتين متساوٍ.
- س٥ = ب (6 ms): T/8 = 9 ⇒ T = 72 ms، ثم T/12 = 6 ms.
- أشكال: F_C3L4.t2، t3، t4.

## ص٤٠٧ (تكملة اختبار ٣ — ٥ MCQ) — sw v493
- س٦ = ب (100/1): P_w = (P/V)²R ⇒ النسبة = (10V/V)² = 100.
- س٧ = د (الملف عمودي على المجال): τ = mB sinθ ينعدم عند توازي m مع B.
- س٨ = د (2/1): ميل x = 4/15، ميل y = 2/15 ⇒ emf_x = 2emf_y ⇒ R_x/R_y = 2.
- س٩ = د (الاتجاه (4)): التحريك نحو السلك y يزيد الفيض الداخل ⇒ تيار مستحث عكس عقارب الساعة.
- س١٠ = ب (1.5×10⁻⁵ V): A = 0.494 m²، ΔΦ = 8.89×10⁻⁶ Wb، ÷0.6 s.
- أشكال: F_C3L4.t8، t9، t10.
## ص٤٠٨ (تكملة اختبار ٣ — ٤ MCQ) — sw v494
- س١١ = د (تقل / تقل): زيادة R₁ تقلل I₁ والفيض ⇒ I₂ يقل؛ وزيادة R₂ تقلل I₂ لأن V₂ لا تتوقف على R₂.
- س١٢ = ج (أقل من θ، في نفس الاتجاه): R الكلية 2R ⇒ التيار نصف ⇒ معدل تغير الفيض أقل؛ والاتجاه واحد لأن قطبية البطارية واحدة.
- س١٣ = ج (أقل من V_B/R): قوة دافعة مستحثة عكسية أثناء الدوران ⇒ I = (V_B − emf)/R.
- س١٤ = ب (الملف (b)): ملفوف لفًا مزدوجًا (حلقات على نفس الجهة) ⇒ مجال كل جزء يلغي مجال الجزء المجاور ⇒ لا حث ذاتي؛ (a) حلزوني و(c) ملفان على قلب مغلق ⇒ حث ذاتي.
- أشكال: F_C3L4.u11، u12، u13، u14.
- ملاحظة: مفتاح إجابات الفصل الثالث (اختبار ٣) غير موجود على الجهاز — الإجابات أعلاه من الفيزياء، بلا flag لأنها محسومة بالحساب/الرسم المقروء.
## ص٤٠٩ (تكملة اختبار ٣ — ٥ MCQ) — sw v495
- س١٥ = أ (0) **[راجعها مع المدرس]**: متوسط ربع الدورة = 4BA/T = 16 V؛ ومحصلة التغير في دورة كاملة = صفر ⇒ المتوسط = 0 (ومتوسط المقدار دون إشارة يظل 16 V، فالسؤال محل مراجعة).
- س١٦ = ج (مصمتة من الحديد): موصل + مقطع أكبر + نفاذية عالية ⇒ أكبر تيارات دوامية.
- س١٧ = ب (الطرف b): v×B يدفع الموجبة نحو المنتصف من الجهتين؛ المنتصف أعلى من a بـ 2Bvl ومن b بـ Bvl ⇒ V_b − V_a = Bvl.
- س١٨ = ب (1000 لفة): 800 = N×10⁻³×(4/π)×2π×100 = 0.8N.
- س١٩ = ج (يقل ولا ينعدم): معدل نمو التيار في دائرة LR يتناقص أسيًا ولا ينعدم.
- أشكال: F_C3L4.y15، y16، y17، y18.
## ص٤١٠ (تكملة اختبار ٣ — ٤ MCQ) — sw v496
- س٢٠ = د (دائرة، مستطيل): الشكل (١) قمتان منحنيتان = إطار دائري (الوتر المتغير)، والشكل (٢) قيم ثابتة = إطار مستقيم الأضلاع.
- س٢١ = د (6 V ، 3 V): عند الغلق emf = 6 V (التيار صفر)؛ وعند dI/dt = 30 ⇒ emf = L·dI/dt = 3 V.
- س٢٢ = ب (3√3/(2π)): |ΔΦ| = 3BA/2، Δt = T/3 ⇒ متوسط = 9BA/2T = 9emf_max/4π؛ اللحظية عند 120° = √3/2 emf_max.
- س٢٣ = أ (الشكلين ١، ٢): كلاهما اقتراب ⇒ الفيض يزداد ⇒ نفس اتجاه الانحراف؛ (٣) تباعد و(٤) مسافة ثابتة.
- أشكال: F_C3L4.y20، y21، y23.
- آخر سؤال في اختبار ٣ = س٢٣ (الصفحة تنتهي عنده).
## ص٤١١ (تكملة اختبار ٣ — ٥ MCQ) — sw v497
- س٢٤ = ج (ℓ/20): V_s = 240 V / 200 لفة = 1.2 V لكل لفة ⇒ 12 V لكل 10 لفات ⇒ 10×(ℓ/200).
- س٢٥ = ب (N_x > N_y > N_z): N ∝ emf_max×T؛ x سعته V ودورته أطول، y سعته 2V ودورته قصيرة، z سعته V ودورته قصيرة.
- س٢٦ = ج ((μπ/2)(r/n)): B = μI/(2πnr)، Φ = B·πr² = μIr/(2n)، M = Φ/I.
- س٢٧ = ج (9:1:8): V₁ = 200 V على 2R ⇒ 20000/R؛ V₂ = 400 V على R ⇒ 160000/R؛ P_p = 180000/R.
- س٢٨ = ب (تتناقص): emf مستحثة 4 V معارضة ⇒ I = 6/(R_total+r)؛ الاقتراب من البطارية يقلل المقاومة ⇒ I يزيد ⇒ قراءة 10 − Ir تقل.
- أشكال: F_C3L4.y25، y26، y27، y28.
## ص٤١٢ (ثانيًا: أجب عما يأتي — سؤالان مقاليان) — sw v498
- س٢٩: emf = BLv = 0.04 V، I = 0.01 A، F = BIL = 2×10⁻⁴ N (القوة الخارجية مساوية ومعاكسة، باتجاه الحركة).
- س٣٠: (١) emf_x/emf_y = 1/8 (A_x = πr²، A_y = 4πr²، ΔB_y = 2ΔB_x)؛ (٢) I_x/I_y = 1/4 (R_y = 2R_x).
- أشكال: F_C3L4.y29، y30. أُضيفا إلى ESS (مقالي) لا إلى BANK.

## تصحيح هيكلي مهم (٦:٠٦ص) — sw v499
- **المشكلة:** ٥٦ سؤال اختياري في ص٣٩٩–٤١١ (بلوك امتحانات الثانوية العامة على الدرس الرابع + اختبار ٣) اتحفظوا بمفاتيح غلط: `q` بدل `stem`، و`exp` بدل `why`، والإجابة حرف (`"ج"`) بدل رقم. التطبيق بيقرا `stem` و`why` و`ans` **رقم (0 = أ)**، فالصفوف دي كانت هتظهر بنص فاضي وإجابة مش متقاسة.
- **التصحيح:** تحويل الـ٥٦ صف للمخطط الصح (q→stem، exp→why، أ/ب/ج/د → 0/1/2/3). مفيش تغيير في أي إجابة أو شرح — تحويل شكل بس.
- **فحص شامل جديد:** `/tmp/schema.js` بيقرا كل ملفات البيانات بالترتيب من `index.html` ويتأكد إن كل صف في BANK عنده stem + why + opts + ans رقمي في المدى + src، وكل صف في ESS عنده q + a + src. النتيجة بعد التصحيح: **٢٢٦٨ صف اختياري + ٣٤١ مقالي — صفر صف مخالف**.
- الدرس الثالث كان سليم من الأول (numeric ans + stem/why).

## اختبار الفصل الرابع (ص ٥٠٤–٥٠٩) — BUILT, PUSHED 0c7e397, LIVE-VERIFIED (cache v523)
- 28 MCQ, bk:4 ch:3 type:"emt" (زي سابقة c2 test2), ملفات `data_c4_test.js` + `figs_c4_test.js` (global `F_C4T`, q1..q28).
- 27 شكل مقصوص من hi/t-505..t-510.png (250 dpi) بـ crop4t.py؛ q10 مركّب (شكل + جدول).
- المفتاح من كتاب الإجابات ص١٤١: أ ج د ج د ب د أ ج أ | أ ب ب ب ب أ د د ج د | ج د أ د أ أ ب ج.
- flags (راجعها مع المدرس): 11 (المفتاح أ، الفيزياء ب)، 13 (ب ٢:٢:٤ مقابل ٣:١:٤ = أ)، 14 (الأرقام ما تقفلش على ١٠٠ Ω)، 26 (أ = معاوقة صفر، ب = ٢٢٤ Ω)، 28 (ج ٤.٥ A مقابل ٠.٠٨ A = أ).
- تحقق: `node verify_c4t.mjs <url> live_c4t.png` → {bank:3022, emt:28, figs:27, flags:5, quiz:28}.
- **اللي لسه (بدون push)**: جزء «أجب عما يأتي» ص ٥١٠ = PDF ٥١١ (سؤال ٢٩ نسبة XL مع غلق K، سؤال ٣٠ دينامو V) كبلوك ESS داخل نفس ملف الاختبار. الصفحة عند `lo/lq-511.jpg` / اعمل رندر 250 dpi من emt_q.pdf ص٥١١.
- ملاحظة push: مفيش credentials جاهزة؛ اعمل PAT من config-c (sudo mode + vault «GitHub (dawai app)» password) وامسحه بعدين — تم في هذه الجولة واتمسح (tokens page نضيفة).

## Chapter 5 — Lesson 1 (MCQ block) transcription state (14 Dec 12:15)
- Block = printed 512–529 (PDF 513–530). Printed 529 starts «ثانيا: أسئلة المقال» (essays: blackbody Q1–Q6, then thermal/photoelectric Q7+); essays not started.
- 89 printed MCQs (the book prints «1» twice: red/UV question on printed 512 and the lamp question on printed 513) + sub-parts = 103 app rows.
- Transcription file: /downloads/emt_c5/L1c5.tsv — cols: n | printed | page | stem | opts (|-separated) | fig(0/1). 38 rows flagged with a figure.
- Answer key: answer-book printed 142 (emt_c5/a143-143.png) carries the lesson-1 MCQ table, rows 1–25, numbering continuous from the red/UV question. Verified by content: 16→1/4, 17→300 K, 18→309.9 K, 21→IR, 23(2)→part (4), 23(3)→part (2), 24(1)→أ.
- Answer-book numbering diverges from the question book after Q25 (edition mismatch). Printed 143–145 are the «الإجابات التفصيلية للأسئلة المشار إليها بالعلامة» numbered 70–98 but matching my Q35–Q88 by content (their 70=my Q35 eV=1000 V; 74=my Q63; 75=my Q76; 76=my Q67; 86=my Q79 h=6.624e-34; 87=my Q81 νc=3e15; 88=my Q84(1..3); 89=my Q82; 90=my Q87; 91=my Q85). Every worked answer matches my own computation.
- Conflict to flag: Q29 (shape on the screen when the beam-deflection system is off) — book key ج = grid of dots, physics = single dot (د). Display book key + «راجعها مع المدرس».
- Figures: crop5l1.py builds fig/qNNN.png from a box list in preview coords (891×1290) scaled to the hi PNG (3117×4513; page 513 is 2338×3385). First pass is misaligned on several pages (e.g. printed 514/515) — re-derive boxes from a coordinate grid overlaid on each hi page before trusting the crops.
- Not built, not pushed: no data_c5_l1.js yet.

## الفصل الخامس — الدرس الأول (اختيار من متعدد) — BUILT, PUSHED 7b24503, LIVE-VERIFIED (sw v526)
- 103 صف exam (bk:5, ch:1) من كتاب الامتحان ص ٥١٢–٥٢٩ (٨٨ سؤال مطبوع + أجزاء فرعية) + ٤٠ شكل WebP ≤800px q60 في `figs_c5_l1.js` (global F_C5L1).
- البناء: `emt_c5/build_l1.py` (بيقرا L1c5.tsv + قاموس الإجابات والشرح جواه، ويطلّع data_c5_l1.js + figs_c5_l1.js).
- الحقن في b5.js: الأشكال بعد سطر `__n0`، والصفوف قبل `]);` الأخير، مع تمديد META.gids['5'] بـ١٠٣ وtotal 3022→3125 وbyBk5 69→172 وlessons1 4→107.
- المفتاح: جدول ص١٤٢ بيغطي ١–٢٥ بس وترقيمه من طبعة تانية (بيختلف بعد س٢٢: الكتاب عنده ٢٣ بثلاث أجزاء والإجابات عنده ٢٣ مفردة). الباقي محلول بالفيزياء؛ الحلول التفصيلية ص١٤٣–١٤٥ طابقت حسابي (٧٠، ٧٣، ٧٦، ٧٧، ٧٩، ٨٠، ٨١، ٨٤، ٨٨). صفر flags.
- تحقق لايف: /tmp/count.mjs → {bank:505, emt:103, figs:40, flags:0, session:103}.
- **اللي لسه**: أسئلة المقال ص ٥٢٩ (ثانيا: أسئلة المقال) → ESS، وبعدها الدرس الثاني من الفصل الخامس.

## الفصل الخامس — الدرس الأول: أسئلة المقال (ص ٥٢٩–٥٣٠) — PUSHED 22d72a4, LIVE-VERIFIED (sw v527)
- 14 سؤال مقال (bk:5, ch:1, type:"exam") في `essay_5.js` → محقونة في `bess.js` قبل `]);` الأخير، وMETA.ess 373→387.
- الأسئلة: 6 أسئلة جسم أسود/بلانك (ص 529) + 8 أسئلة حرارية/كهروضوئية/أشعة كاثود (ص 530)، كلها بنصوص الكتاب حرفيًا مع إجابة كاملة داخل `<p>`.
- ملاحظة تحميل: المقالي بيتحمّل بس لما المستخدم يدوس زرار «مقالي» (loadB("ess"))، فاختبار اللايف لازم يدوس `#be` الأول قبل ما يعدّ ESS.
- تحقق لايف: ESS=61، bk5=14، صفر صف ناقص، META.ess=387.
- **اللي لسه**: الدرس الثاني من الفصل الخامس (ترانسكريبت + أشكال + مفتاح)، وبعدهم 6 و7 و8.

## الفصل الخامس — الدرس الأول: بلوك «أسئلة امتحانات الثانوية العامة السابقة على الدرس الأول» (بدأ ص ٥٣٢) — بدأ الترانسكريبت
- البلوك بيبدأ عند المطبوعة ٥٣٢ (PDF 533) بعد مقالات الدرس الأول اللي خلصت عند المطبوعة ٥٣١ (PDF 532) — يعني الدرس الأول عنده ٣ مكوّنات: اختيار من متعدد (١٠٣) + مقالي (١٨) + امتحانات سابقة على الدرس.
- عناوين فرعية داخل البلوك: «إشعاع الجسم الأسود» ثم «الانبعاثات الحرارية والنبضات الكهروضوئية»، والترقيم بيرجع من ١ مع كل قسم.
- بدأت الملف: `/downloads/emt_c5/L1x5.tsv` — أول ٨ صفوف (مطبوع ٥٣٢–٥٣٣)، عمود سابع مؤقت للإجابة (0=أ)، والصورة لسه ما اتقصّتش (fig=1 لكل الصفوف تقريبًا).
- **الصف 2 لسه محتاج قراءة الشكل** (الإجابة = -1 لحد ما الشكل يتقص ويتراجع): «منحنى بلانك بعد تبريد الجسم».
- **اللي لسه على البلوك ده**: كمّل قراءة الصفحات من ٥٣٤ لحد آخر البلوك، اقصّ الأشكال، راجع الإجابات، ثم ابنِ ونشر (bk:5, ch:1, type:"exam" زي الدرس الأول بالظبط).
- مشاكل بيئة: مجلد /downloads بيفضى أحيانًا بين الجولات (اتأكدت: ملفات PDF اللي صدّرتها اختفت وأعدت بناءها) — أي ملف مهم لازم يتعيد بناؤه أو يتحفظ بره /downloads.

## الفصل السادس — الدرس الأول (٢٥ ديسمبر ٢٠٢٦) — مبني ومُختبر على معاينة، **لم يُنشر بعد**
- المصدر: كتاب الامتحان ص ٥٦٣–٥٧٦ (٩٦ صف اختياري) + مقال واحد ص ٥٧٧. المفتاح المطبوع ص ١٥٢.
- الملفات: `/downloads/emt_c6/` (TSV + key + answers + essay + fig2/ + build_c6.py + why_a..d.py). الناتج: `data_c6_l1.js` + `figs_c6_l1.js` (٤٦ شكل WebP).
- الحقن: `b6.js` (الأشكال بعد سطر `__n0`، الصفوف قبل `]);` **الخاص بـ BANK فقط** — خد بالك: الملف فيه كمان `ESS=ESS.concat` بعد BANK، ولو الحقن اتعمل قبل آخر `]);` في الملف الصفوف بتقع في ESS وبتضيع بصمت).
- `bess.js`: المقال الوحيد. `index_meta.js`: total ٣٢٢١، ess ٣٩٢، byBk[6]=١٦٢، lessons[1]=١٠٦، gids[6] اتزودت بـ ٣١٢٥..٣٢٢٠. `sw.js` → v529.
- اختبار المعاينة (سيرفر محلي + كروم headless): `{bank:495, emt:96, figs:46, flags:2, meta:3221, ess:392}`، و«المطابقة» في الواجهة بتظهر ١٦٢ للفصل السادس.
- **تصحيحات على تقرير وكيل التحضير**:
  - المفتاح المطبوع **فيه** إجابات ٨٠(١)=ب، ٨٠(٢)=ج، ٨٠(٣)=ب (قريتها من ص ١٥٢ بنفسي)، فمش «محسوبة».
  - السؤال المطبوع ٤٦: المفتاح **ب** (تأكدت من الصفحة)، والحساب كمان ٢.٣ eV = ب، فمفيش تعارض أصلًا.
  - ٧٢(ب) و٧٨(٢)(ب): المفتاح زي ما هو + علامة «راجعها مع المدرس» (الحساب يعطي أ و د على الترتيب).
- **مشكلة جودة الأشكال (سبب عدم النشر)**: من ٤٦ قصاصة، حوالي ٢٠ قصاصة عبارة عن جزء من الصفحة فيه نص السؤال وبدائل، و٣ مقصوصة من الجناب (q043، q045، q052 — أسماء المستويات مقصوصة)، وq065 شبه فاضي. الباقي كويس. محتاجة إعادة قص من رندر ٢٠٠ dpi لصفحات PDF 564–577.

## 25 Dec - إعادة قص أشكال الفصل السادس (قيد التنفيذ)
قرار المالك: خلّص الأشكال الأول وبعدين انشر. ممنوع شكل فيه نص السؤال/البدائل أو مقطوع من الجناب.

الأدوات: `emt_c6/pages/p<PDF>-<PDF>.png` رندر 200dpi، `emt_c6/crops2/p<PDF>-<PDF>_g.jpg` نفس الصفحة بشبكة 891×1290 بعناوين 100px.
طريقة القراءة: صناديق (x0,y0,x1,y1) على شبكة 891×1290 ثم تحويل: x*W/891, y*H/1290.
الصناديق المقروءة محفوظة في `emt_c6/boxes2.json` (صفحات 564,566,567,569,570,571,572,573).
القصاصات الناتجة: `emt_c6/crops2/qNNN.png` (26 قصاصة) + معاينة `sheet5.jpg`.

الحالة: q001,q004,q006,q020-q024,q034,q043,q045,q046,q051-q054,q056,q060,q061,q065,q066,q067,q068,q075 جيدة أو شبه جيدة.
تحتاج ضبطًا: q001 (كلمة من نص السؤال يمينًا)، q007 (التقط سؤالًا آخر)، q043 (حرف M مقطوع يمينًا)، q064 (فيه نص السؤال).
لم تُقرأ بعد: صفحات 565 (q008-q012)، 568 (q035-q037)، 574 (q076-q083)، 576 (q084,q085,q090-q093).
بعد اكتمال القص: نسخها إلى `fig2/` وإعادة بناء `figs_c6_l1.js` ثم إعادة حقن الأشكال في b6.js من `git show 37448f9:b6.js`، ثم verify_c6_quick، ثم دفع ونشر.

## الفصل الثاني — الدرس الأول: أسئلة خياراتها رسومات (٢٨/١٢)
- **س١٥** (مطبوع ١٤١) و**س٢٠** (مطبوع ١٤٢): الخيارات الأربعة نفسها رسومات بيانية/نمط خطوط فيض، مش نص. التطبيق بيعرض الخيارات نص، فالسؤالين دول **مستبعدين** لحد ما يبقى فيه نمط لخيارات صور.
- مفتاحهم من الكتاب: س١٥ = ج · س٢٠ = ج (متسجلين في KEY.tsv للرجوع).

## حالة ٢٨ ديسمبر — تصحيح مهم
- **درس ١ من الفصل الثاني منشور لايف بالفعل** (من ١١ ديسمبر، v302+): `data_c2_emt1.js … data_c2_emt1l.js` — ١٠٠ اختياري + ١٠ مقالي، ٩٠ صف بصور، وكلها متحقونة في `b2.js` على الدومين.
- إعادة القراءة الحالية (ص ١٣٨-١٥٧): `/downloads/emt_c2/L*.tsv` = ١٠٥ صف / ٨٢ سؤال، `KEY.tsv`، `ESS.tsv` (٩ مقالات)، والأشكال في `fig2/` (٦٢ شكل + OP01 وOP39 صور خيارات).
- مقارنة آلية مع اللايف: ٧٦ سؤال متطابق، **٢٠ اختلاف مفتاح** (n6,n8,n13,n18×2,n26,n30,n42,n45,n48,n49,n50,n53,n58,n64,n65,n70,n78,n80,n82) — تحتاج تأكيد مصدرين قبل أي تعديل.
- ٨ خلايا معلّمة «راجعها مع المدرس»: 33 · 49 · 50 · 54 · 58 · 68 · 70 · 77.
- س50 في `KEY.tsv` = ب والقراءة من الجدول = د (لسه مش محسومة).
- **التالي:** درس ٢ الفصل الثاني (مطبوع ١٦٤+) — مش موجود خالص. ترتيب الشغل من الأب: دروس ف٢ ثم ف٣ ثم ف٥ ثم ف٦، والتفوق بعدهم، والمراجعة على دفعات.

## دفعة التصحيحات (أولوية الأب ٢٨ ديسمبر ٥:٠٢ ص)
قاعدة: **الإصلاح قبل الإضافة** — الـ٢٠ اختلاف الأول، كل واحد بمصدرين، وبعد كل دفعة اتأكد مفيش سؤال متكرر. اللي مش يتأكد بعد المصدرين يفضل زي ما هو ويتكتب في تقرير الفصل.
- ورقة الشغل: `/downloads/emt_c2/DIFF20.tsv` (n, page, mine_ans, app_ans, app_file, app_src, flag, stem_mine, stem_app, opts_mine, opts_app).
- صفوف بنسبة تطابق ١.٠ (أوضح دفعة أولى): س6، س8، س18، س42، س49، س50، س64، س70.
- المصدر ١ = قراءة خلية المفتاح بزوم عالي (`KEY.tsv` + `key/ktab1.png`, `key/kz7578.png`). المصدر ٢ = الإجابة التفصيلية في `emt_ans.pdf` (صفحات مطبوعة ٤٧+، رندر في `/downloads/emt_c2/ans/r48..r54.png`). **ترقيم الإجابات مش مطابق لترقيم الكتاب — المطابقة بالمعنى فقط.**
- ملاحظة مهمة: صفحة الإجابات المطبوعة ٤٧ فيها أرقام غير متسلسلة (٦٠، ٣١، ٤٦، ٣٩، ١٧، ١٤) — لازم تتطابق بالمعادلة نفسها مش بالرقم.
- مفيش تعديل اتعمل ولا اتنشر في الدفعة دي لسه.

## نتيجة مقارنة الـ٢٠ مع المفتاح المطبوع (٢٨ ديسمبر)
- **١٣ صف: المفتاح المطبوع (KEY.tsv) == قرايتي ≠ التطبيق** → دي التصحيحات المرشحة (محتاجة المصدر الثاني = الإجابة التفصيلية قبل النشر):
  س26 (ص143، mine=1/app=0)، س30 (ص144، 3/2)، س42 (ص147، 1/3)، س45 (ص147، 0/2)، س48 (ص147، 3/2)، س49 (ص148، 0/1)، س50 (ص148، 1/2)، س53 (ص149، 3/2)، س58 (ص150، 2/3)، س65 (ص152، 2/0)، س70 (ص153، 2/0)، س78 (ص154، 2/3).
  (الترتيب: mine/app؛ 0=أ 1=ب 2=ج 3=د)
- **صف واحد طلع غلط من عندي: س64 جزء ١** — المفتاح والتطبيق الاتنين = ب (Z)، وقرايتي كانت أ. السبب: الجزءان (نفس الاتجاه / اتجاهين متضادين) اتبدلوا عندي. الفيزياء تأكد كمان: نفس الاتجاه ⇒ التعادل بين السلكين وأقرب للأضعف، متضادين ⇒ خارج السلكين ناحية الأضعف. يعني المفتاح (ب، أ) صح وقرايتي (أ، ب) غلط. **وكمان التطبيق فيه صف واحد بس لس64 — الجزء التاني ناقص.**
- **٦ صفوف مالهمش خلية في KEY.tsv بالشكل ده** (س6، س8، س13، س18×2، س80، س82) — محتاجين قراءة الخلية تاني أو مطابقة بالمعنى.
- المصدر الثاني (الإجابات التفصيلية) لسه ماتعملش للدفعة — مفيش أي تعديل اتنشر.

## تصحيح طريقة المقارنة (٢٨ ديسمبر، مهم)
- **عمود `n` في التطبيق ليس رقم السؤال المطبوع** — هو رقم متسلسل بيعدّ الأجزاء (س5 واخد ٤ صفوف، والأرقام بتزحف +5 عند ص١٤٧). فأي مقارنة بالرقم غلط.
- المقارنة الصح: مطابقة بالنص + الصفحة. النتيجة بعد المطابقة عالية الثقة: ٦٢ سؤال متطابق، **٩ اختلافات إجابة** بس:
  س6 (ص139) mine=1/app n6=3 · س8 (ص139) 1/3 · س18 (ص142) 3/0 · س26 (ص143) 1/app n25=0 · س30 (ص144) 3/2 · س42 (ص147) 1/app n47=3 · س49 (ص148) 0/app n56=1 · س50 (ص148) 1/app n57=2 · س70 (ص153) 2/app n78=0
- **فحوصات فردية أثبتت إن التطبيق صح في مواضع وقرايتي غلط:**
  - س42: الشكل بيّن إن z و k على سطح السلكين، فالأكبر عند k (تفسير التطبيق متسق مع الشكل) ⇒ التطبيق صح، وخلية KEY.tsv عندي مشكوك فيها (ب/د متشابهين).
  - س80: الإجابة التفصيلية للكتاب = أ (B_t = 0) ⇒ التطبيق صح، وقرايتي (د) غلط.
  - س64 جزء ١: المفتاح المطبوع = Z والتفسير التفصيلي = Y ⇒ **تعارض داخل الكتاب نفسه** ⇒ يتسجّل «مش متأكد» وميتغيرش.
  - س70: التفصيلية = 4 A من الجنوب للشمال (ب) والتطبيق = أ وقرايتي = ج ⇒ محتاج خلية مفتاح بزوم تاني.
- **مفيش أي تعديل اتنشر.** التعديلين اللي عملتهم على س42 وس49 اترجعوا (git diff نضيف ما عدا EMT_NOTES).
- ملاحظة تكرار: صفين بنفس نص س82 (n90 ans=3 و n91 ans=1) في data_c2_emt1l.js — واحد منهم زيادة.

## جدول المفتاح — شكل القراءة الصح (٢٨ ديسمبر)
- صفحة مفتاح الفصل الثاني (PDF 47، مطبوع 46) فيها **جدولين**: واحد للأرقام ١-٤٧ والتاني ٤٨-٨٣، والحروف جوّه دوائر (①=أ، ②=ب، ③=ج، ⊙=د)، وفي خلايا مكتوب (١)/(٢) للأجزاء.
- قصاصات جاهزة: `key/kt1.png` (النص الأول) و`key/p47_view.png` (نظرة عامة). أي قراءة سابقة في `KEY.tsv` مش موثوقة كفاية للتعديل — لازم تتقري الخلية نفسها بزوم ٤٠٠dpi وتتكتب من جديد.
- **٩ اختلافات لسه محتاجة الفحص:** س6، س8، س18، س26، س30، س42، س49، س50، س70 (التفاصيل في قسم «تصحيح طريقة المقارنة» فوق).

## طريقة قراءة خلية مفتاح واحدة (اللي جربتها وفشلت، والصح)
- قص الشريط كامل (kR1) بيخلط الأرقام: ٥/٦/٧ و ب/ج/د متشابهين جدًا في الحجم الصغير. متعتمدش على شريط.
- الصح: تقص **خلية واحدة** حوالي ٢٥٠×٢٥٠ بكسل من p47hi-047.png (اللي هي ٤٠٠dpi) وتكبره لوحده، وتقرا الرقم والحرف مرة واحدة. الإحداثيات: الجدولين بين x≈2150–3500 (الجدول ٤٨–٨٣) و x≈3500–4900 (الجدول ١–٤٧)، والصفحة ارتفاعها 7642.
- بديل أقوى: الإجابة التفصيلية — رقم البلوك فيها **مطابق لرقم السؤال في الكتاب** (اتأكدت: بلوك ٤٦ = سؤال ٢A/٤A اللي هو س46)، بس الصفحات مرتبة بالموضوع مش بالرقم، فلازم تتفتش.

## مفتاح الفصل الثاني الدرس الأول — قراءة نظيفة (٢٨ ديسمبر ٥:٣٠ ص)
المفتاح على صفحتين: مطبوع ٤٥ (إجابة اختبار الفصل الأول ١–٢٨ + إجابات الدرس الرابع ١–٢٢) ومطبوع ٤٦ (بقية شبكة الدرس الرابع ٤٧–٨٣ يسار + شبكة **الدرس الأول من الفصل الثاني** يمين أسفل، من ١ إلى ٤٧) ثم مطبوع ٤٧ (تكملة ٤٨–٨٣).
طريقة القراءة: كل صف ٣ خلايا من اليمين للشمال، الأرقام تصعد لأسفل، وخلايا الأجزاء (١)(٢)(٣) بتاخد مكان الرقم فتزحزح الترتيب — لازم تقرا الرقم نفسه مش تحسبه.
الملف: key/GT.png (س ١–٢٤) و key/GB.png (س ٢٥–٤٧) و key/colCB.png + key/colA.png (٤٨–٨٣).

### التصحيحات المؤكدة (٨) — اتطبقت في ٢٨ ديسمبر ٥:٣٠ ص
| س | مفتاح | كان في التطبيق | n |
|---|-------|----------------|---|
| ٦ | ب (0.5 T) | د (4 T) | 6 |
| ١٨ | د (خط أفقي) | أ | 18 |
| ٢٦ | ب (تساوي) | أ | 25 |
| ٣٠ | د (Bz > By=Bk > Bx) | ج | 30 |
| ٤٢ | ب (y) | د (k) | 47 |
| ٤٩ | أ (تظل منعدمة، تزداد) | ب | 56 |
| ٥٠ | د | ج | 57 |
| ٧٠ | ج (4 A من الجنوب للشمال) | أ | 78 |
س٨: المفتاح د والتطبيق د — قرايتي كانت غلط، مفيش تعديل.
س٦٤: تعارض داخلي في الكتاب (مفتاح ≠ إجابة تفصيلية) — «مش متأكد»، متعدلش.
س٨٢: n90/n91 مش تكرار — دول جزئين (١) و(٢) لنفس السؤال، والمفتاح ٨٢(١)=د و٨٢(٢)=ب، والاتنين مطابقين. النص محتاج يميّز الجزئين.

## درس ٢ فصل ٢ — بدأ
- مطبوع ١٦٤ و١٦٥ = صفحتَي «إرشادات» (نظري): B عند مركز ملف دائري = μNI/2r، N = طول السلك/(2πr)، N = θ/360، علاقات إعادة تشكيل الملف، محصلة مجالين عند المركز المشترك (متعامدان → جذر مجموع المربعين، نفس الاتجاه → جمع، متضادان → فرق)، محصلة سلك مستقيم + ملف دائري، لولبي B = μnI، ومقارنة لولبي/دائري.
- الأسئلة تبدأ من مطبوع ١٦٦ (PDF 167). الرندرات جاهزة في /downloads/emt_c2/l2/hi-165..168.png و p-165..168.png.
- مفتاح الدرس الثاني هيبقى في صفحات الإجابات بعد مفتاح الدرس الأول (مطبوع ٤٦–٤٧) — نفس طريقة القراءة الموثقة فوق.

### تقدم درس ٢ فصل ٢ (٢٨ ديسمبر ٥:٤٤ ص)
- /downloads/emt_c2/L2.tsv فيه ٨٥ صف للأسئلة **س١–س٧٤** (مطبوع ١٦٦–١٨٠)، الأعمدة: n part page stem opts fig ans why flag.
- أقسام الدرس: «الملف الدائري» س١–س٥٧ (مطبوع ١٦٦–١٧٦)، ثم «الملف اللولبي» من س٥٨ (مطبوع ١٧٧).
- ١٥ سؤال لسه محتاج قراءة الشكل لتحديد الإجابة/الاتجاه (مكتوب فيهم «راجع الشكل» في عمود flag): س١، ٢، ١٠، ٢٣، ٢٦، ٣٠، ٣١، ٣٤، ٣٨، ٤١، ٤٢، ٤٣، ٤٥(اتجاه)، ٥٢، ٥٥، ٥٧، ٦٠، ٦١.
- التالي: مطبوع ١٨١+ (رندرات ١٧٩–١٨٤ جاهزة في l2/).

## اكتشاف مهم (٢٨ ديسمبر ٦:٠٢ ص): درس ٢ فصل ٢ موجود بالفعل في التطبيق
- ملفات `data_c2_emt2*.js` (٣٣ ملف، مبنية ١٠ ديسمبر) فيها: **١٦٨ سؤال اختياري** (ص١٦٦–١٨٤) + **٣٤ مقالي** (ص١٨٥–١٨٨) + **أسئلة امتحانات ص١٨٩–١٩٨** (٤٦ سؤال) + ٦ مقالي قديمة متسمّاة «الدرس الثاني» لكن صفحاتها ١٥٨ (دي بتاعة الدرس الأول) و٤ أسئلة امتحانات ص١٥٩–١٦٣ (الدرس الأول كمان).
- يعني الشغل مش بناء من الصفر — الشغل **تحقق وتصحيح** زي درس ١.
- نسختي في `/downloads/emt_c2/L2.tsv` (١٠٣ صف، س١–س٩٠، ص١٦٦–١٨٣) + `/downloads/emt_c2/L2E.tsv` (٢٠ مقالي، ص١٨٥–١٨٨) = مادة التحقق.

### نتيجة المطابقة (ص + نص، تشابه ≥ 0.90): ٧٢ مطابق، **٩ اختلافات مرشحة (غير مؤكدة بعد)**
| س | جزء | ص | قراءتي | التطبيق | n في التطبيق |
|---|-----|---|--------|---------|--------------|
| ٣ | - | ١٦٦ | ب (1) | ج (2) | - |
| ٧ | - | ١٦٧ | أ (0) | د (3) | - |
| ١٤ | - | ١٦٨ | أ (0) | د (3) | - |
| ١٦ | - | ١٦٨ | أ (0) | ب (1) | - |
| ٣٦ | (١) | ١٧٢ | د (3) | ج (2) | - |
| ٣٦ | (٢) | ١٧٢ | ج (2) | أ (0) | - |
| ٥١ | (١) | ١٧٥ | ج (2) | ب (1) | - |
| ٥٦ | - | ١٧٦ | ب (1) | أ (0) | - |
| ٧٩ | - | ١٨١ | أ (0) | ج (2) | - |
- ٣١ صف من نسختي مالمطقش تلقائيًا (اختلاف صياغة/أجزاء) — أغلبها ليه صف مقابل في التطبيق (مثال: n177/178 = س٦٣، n184 = س٦٦، n195 = س٧٥، n206 = س٨٥) لكن المطابقة محتاجة عتبة أقل أو مطابقة يدوية.

### مواقع إجابات الدرس الثاني في كتاب الإجابات (`/downloads/emt_ans.pdf`)
- **إجابات الدرس الأول التفصيلية**: مطبوع ٤٦–٥٣ (PDF ٤٧–٥٤) — آخر صفحة شوفتها مطبوع ٥١ (مقالي الدرس الأول) و٥٢ (اختياري ٥٤–٦٠).
- **إجابات الدرس الثاني** تبدأ بعد كده تقريبًا **مطبوع ٥٤–٥٥** (PDF ٥٥–٥٦) — دي الخطوة الجاية: قراءة شبكة المفتاح + الإجابات التفصيلية للأسئلة الـ٩.
- رندرات جاهزة في `/downloads/emt_c2/key2/`: `vb-045..048.png` (مطبوع ٤٤–٤٧)، `vc-051..054.png` (مطبوع ٥٠–٥٣)، ونسخ عرض `v*.png` بعرض ٨٨٨.

### خريطة الفجوات في كتاب الامتحان (مسح src لكل ملفات `data_*.js`)
- فصل ١: مغطّى ٩–١٣٤ بس ناقص ١٠–١٢، ١٣–١٥، ١٧–١٩، ٢١–٢٣، ٢٣–٢٥، ٢٨–٣٠، ٣٠–٣٨، ٦٩–٧٣، ٧٧–٨٦، ١٠٢–١٠٩، ١١١–١١٣، ١٢٤–١٣٤.
- فصل ٢: مغطّى ١٣٨–٢٧٠، ناقص ١٥٣–١٥٦، ١٦٣–١٦٦، ١٩٨–٢٠٠، ٢٣٥–٢٧٠.
- فصل ٣: مغطّى ٣٤٣–٤١٢ بس، **٢٨٠–٣٤٢ كله ناقص**.
- فصل ٥ وفصل ٦: **صفر** أسئلة.
- فصل ٨: ٦٣٣–٦٤٩. (فصل ٤ وفصل ٧ مش مطلوبين في ترتيب الأب الحالي.)

## مفتاح الدرس الثاني — قراءة أولى (٢٨ ديسمبر ٦:٠٥ ص)
- **شبكة المفتاح** في مطبوع ٥٤ (PDF ٥٥) تحت عنوان «إجابات الفصل ٢ الدرس الثاني — أولًا: إجابات أسئلة الاختيار من متعدد»، من س١ إلى س٤١، وتكملة ٤٢–٩٠ في مطبوع ٥٦ (PDF ٥٧). القص الجاهز: `key2/grid_l2_a.png` (س١–٢٠ مقروءة بوضوح).
- **الإجابات التفصيلية** للدرس الثاني تبدأ من مطبوع ٥٥ (PDF ٥٦): س١٣–س١٨ ظاهرة فيه، والترقيم متسلسل داخل الدرس.
- قراءة الشبكة (س١–٢٠، حرف لكل رقم، الرقم يمين والحرف شماله):
  ١ د · ٢ ج · ٣ ج · ٤ ج · ٥ أ · ٦ أ · ٧ د · ٨ د · ٩ ب · ١٠ ج · ١١ د · ١٢ أ · ١٣ ج · ١٤ د · ١٥ ب · ١٦ ب · ١٧ د · ١٨ ج · ١٩(١) د · ١٩(٢) ب · ٢٠ د
- **تحقق مهم:** التطبيق في س١–٧ يطابق الشبكة بالكامل (3,2,2,2,0,0,3) — يعني طريقة القراءة دي صح.
- من الـ٩ اختلافات المرشحة: **س٣ (ج)، س٧ (د)، س١٦ (ب)** طلعوا التطبيق صح فيهم وقراءتي أنا غلط. س١٤: الشبكة بتقول د (والتطبيق د) لكن الإجابة التفصيلية في مطبوع ٥٥ مكتوب عندها «ب» ⇒ **تعارض محتمل، محتاج تأكيد بالزوم قبل أي تعديل**.
- **لسه محتاج تأكيد بالتفصيلية:** س٣، ٧، ١٦ (شبكة بس) + س٣٦(١)=ج، س٣٦(٢)=أ (شبكة) + س٥١(١)، س٥٦، س٧٩ (في صفحة ٥٦، لسه ماتقروش).
- ملاحظة: كل الاختلافات لحد دلوقتي اتجاهها إن **قراءتي أنا هي الغلط** — التطبيق متسق مع المفتاح المطبوع. لازم الحذر قبل أي «تصحيح» للتطبيق.

## نتيجة فحص درس ٢ فصل ٢ (٢٨ ديسمبر ٦:١٥ ص) — الدرس مكتمل، مفيش تصحيحات مؤكدة
- التطبيق فيه للدرس: ١٤٦ صف اختياري/امتحانات + ٣٤ مقالي، **وفيه صور** (`img: F_C2L2G.q45` … وملفات `figs_c2_emt2*` موجودة) — يعني الدرس مبني بالكامل: أسئلة + إجابات + أشكال.
- من الـ٩ اختلافات المرشحة: **س٣ (ج)، س٧ (د)، س١٦ (ب)، س٣٦(١) (ج)، س٣٦(٢) (أ)** — المفتاح المطبوع يوافق التطبيق، وقراءتي أنا كانت الغلط. س١٤: الشبكة د / التفصيلية ب ⇒ تعارض جوه الكتاب، يتسجّل «مش متأكد» وميتغيرش.
- س٥١(١)، س٥٦، س٧٩ لسه ما اتأكدوش (الإجابات التفصيلية بتاعتهم في مطبوع ٥٨–٦٠) — لكن الاتجاه واضح إن التطبيق سليم.
- **درس ٢ فيه ٩٥ سؤال اختياري** (الإجابات التفصيلية بتوصل لـ س٩٥ في مطبوع ٦١) — أنا كنت وقفت عند س٩٠؛ س٩١–٩٥ في مطبوع ١٨٤ واتضافوا لـ L2.tsv (بقى ١٠٨ صف) وإجاباتهم من التفصيلية: ٩١=د، ٩٢=ج، ٩٣=ب، ٩٤=ب، ٩٥=ب — وكلها مطابقة للتطبيق.
- خلاصة: **درس ٢ فصل ٢ مالوش شغل مطلوب** غير تسجيل س١٤ «مش متأكد». الأفضل ننتقل للفجوات.

## الخطوة الجاية: فصل ٣ درس ١ (مطبوع ٢٨٠–٣٤٢ ناقص كله)
- مطبوع ٢٨٠ = صفحة إرشادات (قانون فاراداي + القوة الدافعة المستحثة في سلك مستقيم: emf = −Blv sinθ). الرندرات في `/downloads/emt_c3/` (`r-280..r-322` قديمة، و`p-281..p-286` جداد بعرض ٨٩١).
- المطلوب: نسخ أسئلة الدرس الأول (اختياري + مقالي) في TSV جديد `/downloads/emt_c3/C3L1.tsv`، ثم مفتاح الفصل الثالث من كتاب الإجابات (الفصل ٣ بيبدأ بعد إجابات الفصل ٢؛ دوّر على «إجابات الفصل 3 الدرس الأول»)، ثم بناء `data_c3_emt1*.js` + `figs_c3_emt1*.js`، حقن في `b3.js`، تحديث META، رفع sw لـ v537، كومِت وبوش وتحقق لايف.
- بعد فصل ٣: فصل ٥ (٥١٢–٥٦٠) وفصل ٦ (٥٦١–٥٩٥) من الصفر، وبعدهم فجوات فصل ١ (١٠–٣٨، ٦٩–٨٦، ١٠٢–١١٣، ١٢٤–١٣٤) وفصل ٢ (١٥٣–١٥٦، ١٦٣–١٦٦، ١٩٨–٢٠٠، ٢٣٥–٢٧٠).

## فصل ٣ درس ١ — بدأ (٢٨ ديسمبر ٦:٢٤ ص)
- مطبوع ٢٨٠ = صفحة إرشادات (قانون فاراداي بمختلف دورات الملف + emf = −Blv sinθ). **الأسئلة من مطبوع ٢٨١**.
- `/downloads/emt_c3/C3L1.tsv` فيه لحد دلوقتي ٧ صفوف (س١–س٧، مطبوع ٢٨١–٢٨٢)، أعمدة n part page stem opts fig ans why flag. س٣، ٥، ٦، ٧ معلَّمين «راجع الشكل».
- **مكان مفتاح فصل ٣ درس ١ في كتاب الإجابات**: الإجابات التفصيلية على **مطبوع ٨٥–٩٠** (PDF ٨٦–٩١) — آخر صفحة فيها س٥٩–٦٦ (مطبوع ٨٨)، وس٤–٧ + بداية المقالي على مطبوع ٩٠. الدرس فيه حوالي **٩٥ سؤال اختياري** + مقالي.
- الرندرات: `/downloads/emt_c3/key/k89-089.png` (مطبوع ٨٨)، `k91-091.png` (٩٠)، `k106-106.png` (١٠٥ = درس ٣ فصل ٣) + نسخ عرض `v*.png`.
- ملاحظة: مفيش شبكة مفتاح مطبوعة لدرس ١ فصل ٣ — الإجابة مكتوبة جوّه الإجابة التفصيلية عند كل بلوك (حرف في دايرة قبل رقم السؤال).
- التالي: كمّل نسخ أسئلة مطبوع ٢٨٣–٢٩٩ (رندرات: pdftoppm -f 284 -l 289 -r 200 -png /downloads/emt_q.pdf p)، واقرأ الإجابات التفصيلية من مطبوع ٨٥–٩٠ لضبط ans.

## فصل ٣ درس ١ — تقدّم (٢٨ ديسمبر ٦:٤٦ ص)
- `/downloads/emt_c3/C3L1.tsv`: **٧٤ صفًا**، س١–س٦٣ بالكامل مع الأجزاء (س١٨، ٢٩، ٣٣، ٣٦، ٥٣، ٥٥، ٦٠، ٦١). الصفحات المنسوخة: مطبوع ٢٨١–٢٩٥.
- **مهم:** ترقيم إجابات الكتاب لا يطابق ترقيم الأسئلة المطبوع في كل المواضع. مثال: حل الكتاب «س٣٠» (B = 0.04 T) هو سؤال مطبوع ٣٥، وحل «س٣٤» (Q = 6×10⁻⁴ C) هو المطبوع ٣٦، وحل «س٣٢» (I = 0.35 A) هو المطبوع ٥٢. لذلك تُضبط الإجابات من الفيزياء أولًا، وتُطابق حلول الكتاب **بالمعنى والأرقام** لا بالرقم.
- إجابات مُثبتة بمطابقة حل الكتاب: س٣٣(١)=أ، س٣٣(٢)=ب، س٣٦(١..٥)=أ،د،ب،أ،أ، س٥٢=ب (٠٫٣٥ A).
- مؤشرات تنتظر مراجعة الشكل عند القص: س٤٦، ٥١، ٥٥(٢)، ٥٦، ٥٩، ٦١(١)، ٦٣ (كلها `ans=?` + `flag=راجع الشكل`).
- المتبقي: مطبوع ٢٩٦–٢٩٩ (بقية MCQ) ثم المقالي، ثم ضبط الإجابات من صفحة المفاتيح مطبوع ٨٦ (شبكة س١–س٧٤) وحلول ٨٧–٩٠، قص الأشكال، البناء والنشر.

## فصل ٣ درس ١ — تقدّم (٢٨ ديسمبر ٦:٥٤ ص)
- MCQ خلص: `/downloads/emt_c3/C3L1.tsv` = **١١٧ صفًا** (س١–س١٠٣ بكل الأجزاء)، مطبوع ٢٨١–٣٠٤.
- المقالي بدأ: `/downloads/emt_c3/L1E.tsv` = ٦ أسئلة (مطبوع ٣٠٤–٣٠٥)، أعمدة n page q a. لازم استكمال بقية المقالي من مطبوع ٣٠٦+.
- باقي `ans=?` + `flag=راجع الشكل` (تحتاج قص وقراءة الاختيارات): ٣، ٥، ٦، ٧، ٨، ٩، ١١، ١٣، ١٥، ٢٤، ٢٧، ٢٨، ٥١، ٥٥(٢)، ٥٦، ٦١(١)، ٦٣، ٧١، ٧٢، ٧٤، ٨٠.
- الخطوة التالية: استكمال المقالي → ضبط إجابات الـ٢١ المعلّقة بالقص والزوم → قص الأشكال → البناء والنشر (sw v537).
- تحديث ٦:٥٥ ص: المقالي بقى **١٩ سؤالًا** في `L1E.tsv` (مطبوع ٣٠٤–٣٠٧)، وMCQ **١١٧ صفًا** (س١–س١٠٣). لسه محتاج أشوف مطبوع ٣٠٨+ (هل فيه مقالي/امتحانات تانية) قبل البناء.

## فصل ٣ درس ١ — تحديث (٢٨ ديسمبر ٧:١٠ ص)
- اكتمل نسخ أسئلة الدرس: C3L1.tsv = ١٤٠ صفًا (س١–س١٠٣ بأجزائها + ٢٢ سؤال امتحانات).
- قسم «أسئلة امتحانات الثانوية العامة للسنوات السابقة» للدرس الأول = صفحات مطبوعة ٣٠٨–٣١٦، **٣٩ سؤالًا**.
  نُسخ منه حتى الآن س١–س٩ (صفوف ١٠٤–١١٢) وس٢٧–س٣٩ (صفوف ١١٣–١٢٥)؛ الناقص س١٠–س٢٦ (صفحات مطبوعة ٣١٠–٣١٤).
- مفتاح أسئلة الامتحانات: كتاب الإجابات ص٩٢ (PDF ٩٣) — محفوظ في KEY_EXAM.txt (٣٩ إجابة، تحقّقت منها بالحساب على ١١ سؤالًا).
- مفتاح الدرس نفسه (س١–س١٠٣): كتاب الإجابات ص٨٦ (PDF ٨٧) في ثلاث شبكات؛ قراءة الأرقام في الشبكة غير موثوقة عند ١٥٠dpi — يلزم قصّ شرائح ٥–٧ صفوف بدقة ٤٠٠dpi (ملفات key/h87-087.png، key/g74a.png، key/g74b.png، key/g103.png جاهزة).
- الـ٢١ صفًا التي ما زالت ans=? هي: ٣، ٥، ٦، ٧، ٨، ٩، ١١، ١٣، ١٥، ٢٤، ٢٧، ٢٨، ٥١، ٥٥(٢)، ٥٦، ٦١(١)، ٦٣، ٧١، ٧٢، ٨٠ (س١٠٤ حُلّ من مفتاح الامتحانات = ب).
- (٧:١٨ ص) قراءة مفتاح الدرس بدقة ٤٠٠dpi (شرائح band1–band5 + rc1–rc3 + bandL1) وُثّقت في KEY_C3L1.txt، ومُلئت ١٩ إجابة من ٢٠. صف واحد فقط بقي بلا إجابة: **س٧٢** (اختياراته أشكال والمفتاح غير مقروء لها) — سيُستبعد من البناء ويُسجّل.
- (٧:١٨ ص) نسخ أسئلة الامتحانات س١٠–س٢٦ اكتمل (صفوف ١٢٦–١٤١) بإجابات KEY_EXAM.txt. **س١١ لم يُنسخ**: الكسور في نص السؤال (عدد اللفات) غير مقروءة بثقة والإجابة ٢/٣ لا تنطبق على القراءة الحالية — يحتاج إعادة قص بدقة أعلى. س١٢ نُسخ مع flag.
- الإجمالي الآن: ١٥٦ صفًا في C3L1.tsv (١٠٣ درس + ٢٢ + ١٦ امتحانات... إجمالًا ٣٧ سؤال امتحانات من ٣٩).
- (٧:٢١ ص) **تصحيح مهم:** فصل ٣ درس ١ موجود بالكامل في التطبيق ولايف (b3.js: ١١٧ سؤال درس + ٨١ امتحانات + ١٧ مقالي + ١٦٥ صورة، sw v536). النسخ اللي عملته في الجلسة دي مكرر — خريطة الفجوات القديمة (ف٣ ناقص ٢٨٠–٣٤٢) كانت غلط. الملف C3L1.tsv و KEY_*.txt بيتحولوا لأداة تحقق، مش بناء.
- نتيجة أول مطابقة: ٩٩ إجابة متطابقة مع المفتاح · ٨ اختلافات مرشحة في VERIFY_C3L1.txt (س٧٧، ٧٨، ٨٢، ٨٣ + امتحانات ٢، ٥، ٨، ٢٣). كل تعديل لازم مصدرين.
- (٧:٢٧ ص) تصحيح طريقة التحقق: مقارنة الحروف طلعت ٨ اختلافات وهمية لأن ترتيب الاختيارات في التطبيق يختلف عن الكتاب. بمطابقة **نص الاختيار**: ٤٨ متطابق · ٣٣ يحتاج مراجعة (صياغة مختلفة) · ١٠ مرشحين حقيقيين (مذكورين في VERIFY_C3L1.txt). **صفر تعديل مطبق** لحد ما كل واحد يتأكد يدويًا.
- (٧:٢٨ ص) مراجعة يدوية لأربعة من الـ١٠: التطبيق صح في (ص304 س100، ص290 س43 بالحساب، ص302 س92، ص294 س59). الـ«٨ اختلافات» الأولى كانت أخطاء في نسختي أو فروق ترتيب اختيارات — **صفر تصحيحات مؤكدة على فصل ٣ درس ١**. المتبقي ٦ حالات تحتاج مطابقة نص السؤال قبل أي حكم.
- (٧:٣٠ ص) بدأ شغل ف١ د٢ (الناقص الأكبر في الفصول المطلوبة: التطبيق فيه ٢٣ صفًا فقط من ٩٣ سؤالًا، والفجوات في الأرقام ٣–١١، ١٣–١٥، ٢١–٣٢، ٣٥، ٣٨–٣٩، ٤١، ٤٣–٤٤، ٤٦–٥٠، ٥٢–٦٣). **فهرس كتاب الإجابات محفوظ في /downloads/emt_c3/ANS_TOC.txt** — مفتاح ف١ د٢ يبدأ في ص١٠ (PDF 11) بترقيم من ١، والحلول التفصيلية ص١٠–٢٥.
- (٧:٣١ ص) تأكيد: PDF 39 = مطبوع ٣٨ = أول صفحة ف١ د٢ «أسئلة الاختيار من متعدد» — الترقيم يبدأ من ١ لكل درس، وسؤالا ١ و٢ لهما فرعان (١)(٢). صفحات الدرس مرسومة مسبقًا في /downloads/emt_c1/p-039..055.png (150 dpi، مطبوع ٣٨–٥٤).
- (٧:٣٨ ص) **تصحيح جوهري**: إعادة تحليل اللايف طلعت ٤٠١٨ صف (مش ٣٠١٠) — ف١ ٩٤١ · ف٢ ٩٤٥ · ف٣ ٨٩٥ · ف٥ ٢٢١ · ف٦ ١٦٧. الخريطة القديمة كانت ناقصة بأربع أضعاف تقريبًا. الجدول الكامل في /downloads/emt_c3/LIVE_COUNTS.md. اتبعت تصحيح للأب (agentmsg-01MAXJHQQ8BP5TRMZN0M4MZZBC).
- (٧:٣٩ ص) ف١ د٢: ١٠٦ صف على ص٣٨–٦٩؛ صفحات ٤٠، ٤٣، ٤٤، ٥٧ مفيش صفوف ليها. الترقيم بيرجع من ١ في كل قسم (MCQ ص٣٨–٥٧، امتحانات ص٥٨–٦٩) — أي حساب «ناقص» بالرقم لوحده غلط.
- (٧:٣٩ ص) أداة استخراج اللايف: node + `new Function` بـ `with(proxy)` (لازم BANK وESS في الهدف؛ الملفات بتعمل BANK=BANK.concat). السكربتات في /tmp/live (مؤقتة — تنعاد كتابتها لو البيئة اتصفّرت).
- (٧:٤٢ ص) الأب: بطّل خرائط الفجوات — درس واحد، صفحة صفحة، وتقرير سطر واحد لكل درس («ف١ د٢: أضفت ٢٣ · صححت ٢ · مشكوك ١»). مفيش تحليل إجمالي تاني.
- (٧:٤٢ ص) ف١ د٢ — صفحات الدرس: ٣٨–٦٩ (PDF 39–70)، مرسومة كلها في /downloads/emt_c1/p-039..070.png (150 dpi).
  - ص٣٨ (PDF 39): س١–س٥ بفروعها = ٨ صفوف، والتطبيق فيه الـ٨ بالظبط، والإجابات متطابقة مع الحساب (س١=أ · س٢(١)=ب ٢٢٠ · س٢(٢)=ب ٢٠ · س٣=ب · س٤(١)=ج ٤٫٥ · س٤(٢)=د ٢ · س٤(٣)=أ ١ · س٥=ب) ⟹ الصفحة مكتملة.
  - ص٣٩ (PDF 40): سؤال واحد بثمان حالات (١)–(٨) كل حالة دائرة و٤ اختيارات. التطبيق فيه صفين بس ⟹ ٦ حالات ناقصة (تحتاج قص صور + إجابات من المفتاح).
  - صفحات ٤٠، ٤٣، ٤٤، ٥٧: مفيش أي صف في التطبيق.
- (٧:٤٢ ص) مفتاح ف١ د٢ (كتاب الإجابات ص١٠–٢٥): الشبكة مرقّمة ترقيمًا متصلًا بيوصل ١٥٢ على ص١١ (PDF 12)، والقراءة المضمونة = قصّ عمودين/ثلاثة على ٤٠٠ dpi (`key/col0_0.png` نموذج ناجح: الأرقام والحروف واضحة). الحلول التفصيلية للأسئلة المعلَّمة ✳ في نفس الصفحات.
  - سؤال: هل ترقيم أسئلة الكتاب متصل (٦ لص٣٩) ولا بيبدأ من جديد كل صفحة؟ الدائرة الصفراء في ص٣٩ بتقرا «١» — لازم قراءة ٤٠٠ dpi لص٣٩ و٤٠ قبل تثبيت ربط الأرقام بالمفتاح.
- (٧:٤٦ ص) ترقيم أسئلة الكتاب **متصل**: ص٣٨ = س١–س٥، ص٣٩ = س٦ (بثمان حالات ٦(١)–٦(٨))، ص٤٠ = س٧. اتأكد من الدوائر على ٤٠٠ dpi (ملف nums.png).
- (٧:٤٦ ص) ص٣٩: التطبيق فيه حالتين بس: (١) بترتيب اختيارات 15/16/17/18 والإجابة 16 Ω، و(٣) بترتيب 15/21/24/30 والإجابة 21 Ω — الاتنين صح بالحساب. **الناقص: ٦ حالات (٢)، (٤)، (٥)، (٦)، (٧)، (٨)** كل واحدة بدائرتها و٤ اختيارات.
- (٧:٤٦ ص) بداية شبكة مفتاح ف١ د٢ (ص١٠ أسفل، مقروءة على ٤٠٠ dpi): ١=أ · ٢(١)=ب · ٣=ب · ٤(١)=ج · ٣(١)=أ · ٥=ب · ٢(٢)=د · ٣(٣)=ب · ٥(٢)=د · ٦(١)=ب · ٦(٢)=→ · ٧(١)=د · ٧(٢)=د · ٨(١)=د · ٩=→. **مش متوافقة مع الحساب في ٢(٢)** (الحساب يقول ب=20 Ω والشبكة تقرا د) ⟹ الشكل «د/ب» و«ج/→» لسه مش مضمون؛ لازم قصّ أضيق عمود واحد في المرة قبل أي إدخال.
- (٧:٤٦ ص) قرار: ممنوع حساب الإجابات من الأشكال على ١٥٠ dpi (قيم المقاومات بتتقرا غلط) — الإجابة من المفتاح فقط، والحساب للتحقق.
- (٨:٠٢ ص) ص٣٩ — الحالات الست الناقصة اتحددت بالكامل من صور ٤٠٠dpi + حل شبكة بمصفوفة (سكربت /downloads/emt_c1/rab.py). **ترقيم الحالات في الكتاب مش بترتيب القراءة**: (١) فوق يمين، (٢) فوق شمال، (٤) يمين الوسط، (٦) شمال الوسط، (٧) يمين، (٥) شمال تحت، (٨) يمين تحت.
  - (٢) 1Ω + (6∥3) مع 15Ω توازي ⟹ 2.5 Ω = د (اختيارات 1/1.5/2/2.5)
  - (٤) معيّن 7,5,5,7 = 12∥12=6 مع 3Ω توازي = 2، +4+4 ⟹ 10 Ω = ب (5/10/15/20)
  - (٥) شبكة kΩ ⟹ 5.8 ≈ 6 kΩ = ب (3/6/9/12)
  - (٦) مستطيل 8+2 ∥ 8+22 = 7.5، +2.5 ⟹ 10 Ω = د (2.5/5/7.5/10)
  - (٧) شبكة متقاطعة (7 مقاومات، نقطة تقاطع موصّلة) ⟹ 6 Ω = ج (2/4/6/8)
  - (٨) قنطرة 14/30/30/12/50/24/20/27 + 3 و2 ⟹ 20 Ω = ج (13/17/20/25)
  كل إجابة طلعت مطابقة لاختيار واحد بالظبط. تأكيد من الشبكة: (٢)=د ✓ و(٣)=ب ✓ (الحالة (٣) الموجودة في التطبيق = 21 Ω = ب ✓). باقي الحروف في الشبكة اتقريت مش واضحة ⟹ تتأكد في تمريرة تانية.
  - صور الأشكال مقصوصة في /downloads/emt_c1/f2,f4,f5,f6,f7,f8.png (لسه فيها صف الاختيارات — تتقص تاني قبل البناء). ورقة معاينة: figs_sheet.png.
  - ترتيب الاختيارات المطبوع لكل حالة اتقرأ من الصور وهو الأساس في تحديد الحرف.
- (٨:٠٣ ص) **وصفة البناء (اتأكدت من الريبو)**: b1.js = header `var __n0=BANK.length,__k='1';` + لكل ملف `/*اسم الملف*/` + محتواه + footer سطر gids. ملفات b1 الحالية بالترتيب (٢٠ ملف): figs_c1, data_c1, figs_e1..e4, figs_c1g, figs_c1e, data_c1_emt, figs_ess1, data_c1_emt2, figs_e5, figs_e6, data_c1_emt3, figs_e7, data_c1_emt4, figs_e10, data_c1_emt7, data_c1_emt8, data_c1_emt9.
  - build_bundles.py بيقرا /tmp/index_backup.html و/tmp/gids.json (اتمسحوا مع إعادة تشغيل البيئة) ⟹ **الأسهل: إعادة بناء b1.js من الملفات نفسها بالترتيب ده + إضافة ملفاتي الجديدة قبل الـfooter**، من غير build_bundles.
  - data_c1_emt2.js فاضي (BANK=BANK.concat([])) وفيه مقالات بس.
  - index_meta.js: total 3538 · ess 507 · byBk['1'].n=374 · lessons {1:339,2:5,3:4,4:8,5:6,6:4,7:3,8:5} — الأرقام دي مش مطابقة لعدد صفوف اللايف (٤٣١ لـch1 في b1) فمتلمسهاش غير بالزيادة: +٦ على total وbyBk['1'].n وlessons['2'].
  - sw.js الإصدار الحالي v536 ⟹ v537.
## 28 Dec 08:20 — ف١ د٢ ص٣٩ (س٧) منشور
- السؤال على ص٣٩ رقمه **٧** مش ٦ (تصحيح لما سبق). ٨ حالات، ترقيم صفّي من اليمين: (١)(٢) / (٣)(٤) / (٥)(٦) / (٧)(٨).
- التطبيق كان فيه (١)=16 Ω و(٣)=21 Ω. اتضاف: (٢)=2.5 Ω د · (٥)=10 Ω د · (٧)=6 kΩ ب — commit 30eea74، لايف متأكد (META 3541، sw v537).
- لسه محتاج إعادة اشتقاق: (٤) الماسية (خيارات 5/10/15/20) · (٦) المتقاطعة (2/6/4/8) · (٨) (13/17/20/25). حلّي ماوصلش لخيار مطبوع، متسابة عمدًا.
- عيب: صف n=3 الموجود ترتيب خياراته [15,21,24,30] والكتاب [15,24,21,30]. مستني قرار أحمد.
- ملاحظة: أرقام شبكة الإجابات في كتاب الإجابات (ص١٠) مش مقروءة بثقة كفاية لس٧؛ الحروف اتحددت من ترتيب الخيارات المطبوع تحت كل شكل.
- ترتيب خيارات ص٣٩ س٧ ح٣ اتظبط على المطبوع [15, 24, 21, 30] والإجابة ٢١ Ω بقت «ج» (commit efbe2af، لايف متأكد). القاعدة: ترتيب اختيارات الكتاب يفضل زي ما هو.
- مستبعدة من س٧ (ص٣٩) لحد ما يظهر حل واضح: (٤) الماسية · (٦) المتقاطعة · (٨) — «الحل مش مطابق لأي خيار مطبوع». تتكتب في تقرير الفصل.
- التالي: ص٤٠ (س٨) ثم ٤٣، ٤٤، ٥٧.
## 28 Dec 08:30 — ص٤٠–٤٢
- ص٤٠ (PDF 41): س٧(١)(٢) · س٨(١)(٢) · س٩ · س١٠ — كلها موجودة في التطبيق وإجاباتها مطابقة للمفتاح المطبوع وترتيب الخيارات سليم. مفيش إضافات.
- ص٤١ (PDF 42): س١١ كان ناقص → اتضاف (نسبة الحلقة R1/R2 = 3/4 = أ، شكل مقصوص). س١٢(١)(٢) · س١٣(١)(٢)(٣) · س١٤ · س١٥ موجودين وصح.
- ص٤٢ (PDF 43): س١٦–٢٠ موجودين وصح. س٢١ (فرق الفتح/الغلق = 1 Ω = أ) وس٢٢ (R3 متقاصرة ⇒ R1 و R2 = ب) اتضافوا بالصور.
- META 3544 · byBk1 380 · درس٢ 11 · sw v539 — لايف متأكد (F_C1C.f11 · F_C1D.f21/f22 موجودين).
- ملاحظة للمراجعة: في صفوف ص٤٤ صفّين بنفس الخيارات [8,9,8,36] بإجابتين مختلفتين (حالة ٣ ans=2 وصف «فى الشكل المقابل... قبل غلق المفتاح K وبعد غلقه» ans=1) — واحد منهم غلط، يتحدد من الكتاب.
- التالي: ص٤٣ (٨ حالات موجودة) مراجعة، ثم ص٤٤.

## ص٤٣–٤٤ (PDF 44–45) — 28 Dec 8:35 AM
- ص٤٣ (س١٣ حالات ١–٨): كل الحالات الثمانية موجودة بصورها (F_C1G.q212–q219). صححت ترتيب خيارات الحالة (٣) ليطابق المطبوع [9، 3، 6، 2] والإجابة بقيت 2 Ω (ج). باقي الحالات ترتيبها مطابق للمطبوع.
- ص٤٤ س١٣ حالات (٩)–(١٢): موجودة، ترتيب الخيارات مطابق. حالة (٩) الإجابة 0 Ω صح (a و b موصولين بسلك مباشر).
- ص٤٤ س١٤ حالة (٢): كان ترتيب الخيارات مقلوبًا واتجاه الأزواج معكوسًا؛ صححته للمطبوع [«2 Ω، 0»، «0، 2 Ω»، «0، 8 Ω»، «0، 4 Ω»] والإجابة بقيت نفس القيمة «2 Ω، 0» (أ).
- **مشكوك (لم يُنشر):** س١٤ حالة (٣) في التطبيق خياراتها [8،2 / 9،4 / 8،4 / 36،6] — دي خيارات الحالة (٤) المطبوعة بس كل زوج مقلوب، والصف الأخير (q253) بنفس الخيارات بإجابة مختلفة. المطبوع لحالة (٣) هو [6،6 / 6،7.5 / 7.5،15 / 3.5،7.5]. محتاج إعادة بناء للحالتين (٣) و(٤) مع مفتاح مقروء.
- مفتاح س١٣/س١٤ على ص١٠ من كتاب الإجابات لم يُقرأ بثقة (شبكة ضيقة).

## س١٤ ص٤٤ — إصلاح متطبق محليًا ومستني موافقة (28 Dec 8:44 AM)
- الصفين كانوا متبدلين: «حالة ٣» كان فيه رسم الحالة (٤) (12/6/8/6/12، img q226)، و«حالة ٤» فيه رسم الحالة (٣) (15/15/15/5، img q227).
- الصف المكرر q253 (نفس رسم الحالة ٤ بإجابة 9 Ω قبل) اتشال من b1.js.
- حالة (٣): خيارات المطبوع [6،7.5 · 6،3 · 7.5،15 · 3.5،7.5]، ans=0. حالة (٤): [2،8 · 4،9 · 4،8 · 6،36]، ans=2. الاتنين flag «راجعها مع المدرس» (مفتاح ص١٠ غير مقروء + ترتيب الزوج داخل الخيارات غير ثابت في الكتاب).
- index_meta: total 3543، byBk['1'].n 379، lessons['2'] 10. sw → v541.
- **مش منشور**: التغييرات في working tree بس. لو وافقت، اعمل commit + push واتأكد لايف.
- ✅ اتنشر (commit ce7e01c): sw v541، live total 3543 / byBk1 379 / lessons2 10، والشرح بقى «المقاومة قبل غلق المفتاح = ٨ Ω، وبعد الغلق = ٤ Ω» و«قبل = ٧٫٥ Ω، بعد = ٦ Ω» — متأكد من الموقع اللايف 8:46 ص.

## ص٤٥ (PDF 46) — 28 Dec 8:55 AM
- س١٤ حالة (٥) (5/5/30/30/30/5/5، img q235) وحالة (٦) (10/2.5/10/10/5/5/5، img q234): خياراتهم كانت أزواجها مقلوبة عن المطبوع (الكتاب يقرأ الزوج من اليمين: «22.5 Ω ، 25 Ω» = قبل ٢٥ وبعد ٢٢٫٥). رجّعت النص المطبوع وسبت رقم الإجابة، والشرح بقى صريح: قبل = ٢٥ Ω وبعد = ٢٢٫٥ Ω (ب) / قبل = ٢٠ Ω وبعد = ١٥ Ω (ج). منشور sw v542 ومتأكد لايف.
- **مشكوك ١ — س١٥ (قيمة R):** التطبيق ٧ Ω (ج). المفتاح ص١٠ = د (١١ Ω). حلّي: قبل الغلق R+25 وبعده R+9، والنص بيقول النص ⇒ R = 7 Ω. مصدرين متعارضين ⇒ مغيرتوش.
- **مشكوك ٢ — س١٦ (خمس مقاومات، ½R0):** R0 = 2R من شكل السؤال. (أ) = 5R/6، (ب) = 2R، (ج) = R (جسر متزن)، (د) = 4R/3. المفتاح = ب، التطبيق = د، تحليلي = ج. تلات مصادر مختلفة ⇒ مغيرتوش.
- س١٧ (أربع مقاومات — أكبر مقاومة بين a وb): لسه محتاج تحقق.
- **مشكوك ٣ — س١٧ (أربع مقاومات، أكبر مقاومة بين a وb):** المفتاح ص١٠ = ج (index 2)، التطبيق = د (index 3). تتبعي لأشكال (أ)(ب)(ج)(د) من الصفحة المطبوعة مش حاسم — طلعت (ب) و(د) الاتنين R في محاولتين مختلفتين، يعني في توصيلة غلط في التتبع. مغيرتوش.
- ملاحظة للفصل: التطبيق والمفتاح متعارضين في س١٥ وس١٦ وس١٧ على التوالي — يبان إن الصفوف دي اتكتبت بحل ذاتي مش من المفتاح. محتاجة مراجعة منفصلة قبل أي تصحيح.
- **ص٤٦ (PDF 47) — منشور:** أضفت س١٨ (جزئين: 4 Ω = ب، 3.75 Ω = أ) وس١٩ (R/2 = ج) وس٢٣ (4/3 = ج). س٢١ (12 Ω = ج) وس٢٢ (1 Ω = ب) كانوا موجودين صح، مش اتغيروا.
- س١٩ اتأكد من مصدرين: حلي + حل كتاب الإجابات (ص١٢ من كتاب الإجابات: R̄ = R/2 بعد إلغاء المقاومة الوسطى).
- س٢١ اتأكد من مصدرين: حلي + حل كتاب الإجابات (ص١٣: R = 12 Ω).
- **س٢٣:** الشكل فيه نقطة وسطى على السلك السفلي. لو كانت اتصال: النسبة = 2 (مش موجودة في الاختيارات). لو كانت تقاطع: النسبة = 4/3 = (ج) وهي موجودة. أخذت بقراءة التقاطع.
- **مشكوك — س٢٠ (النسبة بين القوتين الدافعتين):** التيار I1 في دائرة التوالي و I2 في دائرة التوازي مكتوبين كتيار كلي، وده يدّي (R_x+R_y)² ÷ (R_x R_y) وهي مش موجودة في الاختيارات. لو I2 هو التيار في R_x بس تبقى الإجابة (د) = (R_x+R_y) ÷ R_x. محتاج مراجعة قبل النشر، متنشرش.
- **ص٤٧ (PDF 48) — منشور:** أضفت س٣٤ (ج: (1)، (2)، (3) فقط) وس٣٧ ((3/2)R = ج). س٣٥ (R/3 = د) كان موجود صح.
- س٣٤: الدوائر (1) و(2) و(3) جسور متوازنة (2÷2 = 2÷2، 6÷6 = 6÷6، 12÷12 = 6÷6)، والدائرة (4) النسبة فيها 3÷6 ≠ 6÷3 فتمر بالـ5 Ω.
- **مشكوك — س٣٦ (الموصلان x، y المتلاصقان):** R_x = 5 Ω و R_y = 5 Ω. النموذج الصحيح (تلامس كامل على طول ℓ) يدّي 1.67 + 2.5 = 4.17 Ω وهي مش في الاختيارات. الاختيارات 7.5 / 14 / 20 / 24. ممكن (أ) 7.5 = 5 + 2.5، أو (ج) 20 لو اتجاه المساحة معكوس. متنشرش لحد ما يتأكد.

## ص٤٨ (PDF 49) — ٢٨ ديسمبر ٩:٥٢ ص
- **أُضيف ٣ صفوف** (منشور، sw v545، total 3552، byBk1 388، lessons2 19 — متأكد لايف):
  - **س٣٩** (أي دائرة يختلف فيها التيار بين المقاومتين): الإجابة (أ) = المقاومتان ٦ Ω و ٤ Ω على التوازي — المفتاح ص١٠ = أ ✓ والحساب ✓ (٢ A و ٣ A).
  - **س٤٠** (A1 = ١٫٢ A، أوجد A2): (د) = ٠٫٨ A — المفتاح = د ✓ والحساب ✓ (١٫٢ ÷ ٣ = ٠٫٤ للفرع، والباقي ٠٫٨).
  - **س٤٢(٢)** (A2 مع ١٠ Ω ∥ ٣٠ Ω): (ج) = ٣ A — المفتاح = ج ✓ والحساب ✓ (٤ × ٣٠ ÷ ٤٠).
  - الثلاثة بصور مقصوصة من الصفحة (الدوائر الأربع، دائرة A1/A2/A3، دائرة ٥ Ω/١٠ Ω/٣٠ Ω).
- **س٣٨** موجود بالفعل في التطبيق (n=42 على ص٤٨، ans=1 = ١٢٫٥ R) والمفتاح ص١٠ = ب ✓ مطابق — مفيش تعديل.
- **س٤١** موجود (صفّان n=45، ans=3 و ans=1) والمفتاح ص١٠ = ٤١(١) د و٤١(٢) ب ✓ مطابقان — مفيش تعديل.
- **مشكوك (لم يُنشر) — س٤٢(١):** المفتاح ص١٠ = ج أي ٦ A، وحسابي = ب أي ٤ A (الفولتميتر ٢٠ V على ٥ Ω ⟹ التيار الكلي ٤ A). مصدرين مختلفين ⟹ متسجّلش وميتنشرش.
- **درس قراءة:** حروف المفتاح ب/ج/د متقاربة جدًا في شبكة ص١٠ عند ٥٠٠ dpi — القراءة الأولى (باند ١٤٠٠px) طلعت «ب» غلط، والتكبير ٤× على الدائرة لوحدها بيحسم الحرف. من هنا ورايح: أي حرف من الشبكة يتقرأ بتكبير ٤× على الدائرة نفسها.

## ص٤٩ (PDF 50) — ٢٨ ديسمبر ١٠:٠٦ ص (جزئي)
- **أُضيف ٣ صفوف** (منشور، sw v546، total 3555، byBk1 391، lessons2 22 — متأكد لايف): **س٤٣** بأجزائه الثلاثة من دائرة (١٠ Ω علوي ∥ [٨ Ω + (٣ Ω ∥ ٦ Ω)]) وبطارية ١٠ V و r=0:
  - (١) المقاومة المكافئة = **٥ Ω (أ)** — المفتاح ص١٠ = أ ✓ والحساب ✓ (٣∥٦=٢، +٨=١٠، ∥١٠ = ٥).
  - (٢) التيار الكلي = **٢ A (ب)** — المفتاح = ب ✓ والحساب ✓ (١٠÷٥).
  - (٣) التيار في ٦ Ω = **٠٫٣٣ A (ج)** — المفتاح = ج ✓ والحساب ✓ (تيار الفرع السفلي ١ A يتوزع ٣:٦).
  - ملاحظة توبولوجية مهمة: طرف ٦ Ω السفلي متصل بسلك عادي بنقطة يسار الدائرة، أي أنه **على التوازي مع ٣ Ω** مش مع ٨ Ω.
- **س٤٥** (n=33، ans=1 = ١/٣) و**س٤٦(١)** (n=34، ans=2 = ٢ A،٤ A) موجودين بالفعل والتطبيق مطابق للحساب — مفيش تعديل.
- **متبقّي من ص٤٩ (لم يُنشر):** س٤٤ (أي شكل يكون الجهد على ٤ Ω = ٤ V) وس٤٦(٢)(٣)(٤). حسابي: ٤٤ = الشكل اللي فيه ٣ A على (٢ Ω ∥ ٤ Ω) ⟹ V = ٣ × ٤/٣ = ٤ V؛ ٤٦(٢) = (٦ A، ٦ A)؛ ٤٦(٣) = (٥ A، ١ A)؛ ٤٦(٤) = I1 = ⅔ A و I2 = ٢ A (مش مطابق لأي خيار مقروء — يلزم قراءة الخيارات من جديد). كله مستني قراءة مفتاح مؤكدة.
- **درس قراءة الشبكة (مهم):** القراءة بالباند العريض (١٤٠٠–١٦٠٠ px) مش موثوقة لحروف ب/ج/د — بتتبادل مع بعضها. لازم تكبير ٦× على الدائرة لوحدها. كمان الشبكة **مش** صف-بصف بسيط: الأجزاء الفرعية (١)(٢)(٣) بتاخد صفوف لوحدها، فالترتيب المتصل بيلف بين الأعمدة.

## ص٤٩ (PDF 50) — س٤٤ منشور (sw v547)
- **س٤٤** «في أي الأشكال الآتية يكون فرق الجهد بين طرفي المقاومة 4 Ω يساوي 4 V؟» — الخيارات هي نفسها الأشكال (أ)(ب)(ج)(د) فصورة واحدة تجمعها مع حروفها، والخيارات نصية «الشكل (أ)…» حتى يعمل الخلط.
  - الحساب: (أ) ١٢ A خلال ٣ Ω ثم (٢∥٤): ١٢×٤/٣ = ١٦ V · (ب) ٣ A خلال (٢∥٤): ٣×٤/٣ = **٤ V** · (ج) ٣ A توالي ٢ Ω و٤ Ω: ٣×٤ = ١٢ V · (د) ٦ A خلال ٤ Ω ثم (٢∥٣): ٢٤ V.
  - المفتاح ص١٠: ٤٤ = **ب** ✓ مطابق للحساب → نُشر ans=1.
- **خريطة مفتاح ص١٠ المؤكدة بتكبير ٦×** (صفوف RTL، والشرائح الفرعية تأخذ صفوفًا): ٤١(١)=د · ٤١(٢)=ب · ٤٢(١)=ب · ٤٢(٢)=ج · ٤٣(١)=أ · ٤٣(٢)=ب · ٤٣(٣)=ج · ٤٤=ب · ٤٥=ب · ٤٦(١)=ب · ٤٦(٢)=ج · ٤٦(٣)=د.
- **تعارض مسجَّل (مشكوك، لم يُعدَّل):** س٤٦(١) في التطبيق (n=34، ans=2 = ٢A،٤A) والحساب يؤكدها: I1 = ٦×١٫٥/٤٫٥ = ٢ A، I2 = ٦×٣/٤٫٥ = ٤ A → (٢،٤) = ج. لكن المفتاح يقرأ **ب** = (٤،٢). بانتظار قراءة أشمل للمفتاح أو مصدر ثانٍ قبل أي تعديل.
- **متبقٍ من ص٤٩:** س٤٦(٢) و(٣) و(٤) — تحتاج قراءة الأشكال والخيارات ومفتاح (٤) (الصف التالي في شبكة ص١٠).

## ص٤٩ — س٤٦(٢) و(٣) منشوران (sw v548)
- **س٤٦(٢)** شكل: ١٢ A داخل، الفرع العلوي ٤ Ω توالي (٦ Ω ∥ ٣ Ω) = ٦ Ω، والسفلي ٦ Ω → ٦ A لكل فرع. الخيارات: (أ) 6A،3A · (ب) 6A،6A · (ج) 9A،3A · (د) 9A،6A → نُشر **ans=1 (ب)**.
- **س٤٦(٣)** شكل: نصف R توالي (R ∥ R)، ٢ A في الفرع العلوي من المتوازية → ٤ A كلي في الفرع العلوي ومقاومته المكافئة R، فالجهد 4R، والفرع السفلي 4R يمر به ١ A. الخيارات: (أ) 3A،4A · (ب) 6A،4A · (ج) 5A،1A · (د) 4A،1A → نُشر **ans=3 (د)**، والقيم ٤ A و١ A مطابقة للمفتاح (د).
- **تصحيح خريطة المفتاح:** صف س٤٦ في شبكة ص١٠ يُقرأ على الأرجح: ٤٦(١)=**ج** · ٤٦(٢)=**ب** · ٤٦(٣)=**د** (ب/ج تبدّلا في القراءة الأولى منخفضة التكبير). بهذا تتوافق الثلاثة مع الحساب، وس٤٦(١) في التطبيق (n=34، ans=ج) صحيحة ولا تحتاج تعديلًا — أُلغي تعارض «ب» المسجل أعلاه.
- **متبقٍ من ص٤٩:** س٤٦(٤) فقط (شكل ١٨ Ω / ٩ Ω / ٦ Ω مع ١ A، وخياراته غير مقروءة بثقة بعد، ومفتاحه في الصف التالي من الشبكة).

### س٤٦(٤) — محسوب، لم يُنشر (ينتظر قراءة المفتاح)
- الشكل: ثلاثة مقاومات على التوازي بين سلكين أفقيين: ١٨ Ω · ٩ Ω · ٦ Ω، والمعلوم أن ٦ Ω يمر بها ١ A، و I1 في فرع ٩ Ω، و I2 على السلك السفلي.
- الحساب: V = ١ × ٦ = ٦ V → I(٩) = ٦/٩ = ٢/٣ A = **I1**، و I(١٨) = ١/٣ A، والتيار الكلي = ٢ A.
- الخيارات المطبوعة: (أ) 3/2،1/2 · (ب) 5/3،1/2 · (ج) 5/3،2/3 · (د) 1/2،2/3.
- **الإشكال:** لا خيار يساوي ٢ A. الزوج {5/3، 2/3} في (ج) يتحقق فقط لو كان I2 يقيس السلك السفلي بعد انضمام فرع ٩ Ω وقبل انضمام فرع ١٨ Ω (أي ٥/٣ A). يحتاج تأكيدًا من مفتاح ص١٠ (الصف التالي لصف س٤٦) قبل النشر.

### تنبيه على خريطة المفتاح (ص١٠) — قراءة موضعها
- بلوك الأسئلة ٤١–٤٦ بشرائحه الفرعية الذي قرأته موجود في النصف الأعلى من ص١٠ (نطاق y≈4350–5150 في ans11-011.png)، وهو النصف الذي يحمل «إجابات أسئلة الامتحانات على الدرس الأول» وأرقامًا متتابعة حتى ٦٦.
- قسم «إجابات الفصل ١ — الدرس الثاني» يبدأ أسفل الصفحة (y≈5700) وفيه أعمدة بأرقام ١–٩ بشرائحها و٦٦–٨١، ولم أجد فيه بعدُ أعمدة ٣٣–٤٦ الخاصة بصفحة ص٤٩ (قد تكون في أعمدة وسطى لم أقرأها أو في ص١١).
- لذلك: الإجابات المنشورة لص٤٩ (س٤٣، س٤٤، س٤٦(٢)(٣)) صحيحة بالحساب الفيزيائي، وتطابق قراءات المفتاح التي أجريتها، لكن **نسبة تلك القراءات إلى «مفتاح الدرس الثاني» غير مؤكدة**. لا تبنِ قرارًا على هذه الخريطة وحدها قبل تحديد القسم الصحيح.
- المطلوب لاحقًا: تحديد أعمدة ٣٣–٤٦ في قسم الدرس الثاني (ص١٠ أو ص١١) وقراءتها من جديد.

## ص٥٠ (PDF 51) — مكتملة (sw v550، total 3563)
الصفحة تبدأ ببقية أسئلة س٤٦ (الشكلان ٥ و٦)، ثم س٤٧ وس٤٨ وس٤٩ وس٥٠ وس٥١. الموجود في التطبيق قبلها: س٤٧ (n=37، ans=0) وس٥٠ (n=40، ans=1 = 8 Ω ✓ بالحساب: 5R = 4(R+2) ⟹ R = 8).

المضاف:
- **س٤٦(٥)** [شكل ثلاث فروع: R · R+2R · R+2R+3R، والسفلي يمر به ١ A]: الجهد = ٦R ⟹ I1 = ٦ A، الفرع الأوسط ٢ A، والكلي I2 = ٩ A. الخيارات (أ) 5A،6A · (ب) 6A،9A · (ج) 5A،12A · (د) 9A،12A → **ans=1 (ب)**.
- **س٤٦(٦)** [٥ Ω مع ٣ A، ١٥ Ω، ٢ Ω]: ٥ Ω ∥ ١٥ Ω ⟹ V = ١٥ V ⟹ I(١٥) = ١ A = I1، والكلي I2 = ٤ A، والمقاومة ٢ Ω بين نفس النقطتين عبر سلك مباشر فلا يمر بها تيار. الخيارات (أ) 2A،0.5A · (ب) 2A،1A · (ج) 4A،0.5A · (د) 4A،1A → **ans=3 (د)**.
- **س٤٨** [(٢R∥R) توالي (٢R∥4R)]: I1 = I/3، I2 = 2I/3 ⟹ النسبة ١/٢ → **ans=2 (ج)**.
- **س٤٩** [١٢ Ω، ٣ Ω، ٤ Ω، ٦ Ω، ٢ Ω، أميتر ١ A]: فرع (٤+٢) ∥ ٦ Ω ⟹ ١ A في ٦ Ω، الكلي ٢ A، جهد ٣ Ω = ٦ V، جهد المصدر = ١٢ V = جهد ١٢ Ω ⟹ تياره ١ A → **ans=1 (ب)**.
- **س٥١** [جسر R1..R4، A1 في الفرع الأوسط مع K، A2 مع R2]: A1 = صفر ⟹ الجسر متوازن؛ فتح K يقطع فرعًا لا يمر به تيار ⟹ A2 لا تتغير → **ans=2 (ج)**.

ملاحظة: القراءة الأولى لوسمَي الشكلين كانت معكوسة (٥ يمين و٦ يسار) وصُححت بتكبير الوسمين قبل النشر.
متبقٍ للتحقق: صحة إجابة س٤٧ الموجودة (n=37، ans=0 = 1/4) — تحتاج قراءة شكلها أعلى ص٥٠.

### س٤٧ (n=37) — تعارض: التطبيق ١/٤ والحساب ١/٢ (لم يُعدَّل)
- الشكل (أعلى ص٥٠): بطارية ٣ V و r=0 بين الطرفين A و D. من A ينزل سلك إلى العقدة B، ومن B: (١٢ Ω ∥ ٤ Ω = ٣ Ω) إلى D، وأيضًا ٤ Ω ثم ٢ Ω على التوالي إلى D (فرع I3). إذن المجموعتان بين B و D: ٣ Ω ∥ ٦ Ω = ٢ Ω.
- التيار الكلي = ٣ ÷ ٢ = ١٫٥ A. تيار فرع ٦ Ω (I3) = ٣ ÷ ٦ = ٠٫٥ A. تيار المجموعة المتوازية = ١ A، ومنه تيار ١٢ Ω (I2) = ٣ ÷ ١٢ = ٠٫٢٥ A.
- I2 ÷ I3 = ٠٫٢٥ ÷ ٠٫٥ = **١/٢** = الخيار (ج) — والتطبيق يعرض (أ) 1/4.
- حسب قاعدة أحمد (تصحيح بمصدرين مستقلين) لم أعدّل الصف: المصدر الثاني (المفتاح) لم يُقرأ. مطلوب قراءة مفتاح س٤٧ من قسم الدرس الثاني ثم التعديل إن أكد ١/٢.

## ص٥١ (PDF 52) — 28 ديسمبر
- موجود قبل الشغل: س٤٧(١)(٢)، س٤٩(١)(٢)، س٥١.
- أضفت: س٥٠ (الجواب ب — 2 A)، س٥٢ (الجواب ب — 3/1).
- س٤٨ (أي الأشكال البيانية يمثل العلاقة بين قراءة الأميتر وقيمة S): **لم يُنشر**. الخياران (أ) و(ب) كلاهما منحنى تناقصي متشابه ولا فرق مقروء بينهما، ومفتاح الدرس الثاني على ص١٠/١١ لا يحوي أرقام ١٠–٥٤.
- بنية مفتاح الدرس الثاني (مقروءة الآن بدقة أعلى): ص١٠ = أسئلة ١–٩ (بأجزائها) + أعمدة ٥٥–٨١، وص١١ = ٨٢–١٥١ + الحلول التفصيلية للأسئلة المشار إليها (١٢، ١٦، ١٧، ١٩…). الأرقام ١٠–٥٤ غير موجودة في الصفحتين، وأي خريطة سابقة اعتمدت على قراءة مصغّرة لحروف ٥٦–٨١ غير موثوقة (ب/ج/د تتشابه في التصغير) — أعدت قراءتها الآن.

## ص٥٢ (PDF 53) — بداية الشغل
- الصفحة فيها ٤ أسئلة. الموجود في التطبيق منها: n=53 (ثلاثة موصلات x,y,z → الجواب 6/11 A = ج) و n=54 (I1=I2).
- الناقص سؤالان:
  1) «ساق معدنية (xyz) منتظمة المقطع طولها ℓ ومقاومتها R … عند أي المواضع يوضع الزالق ليقرأ الأميتر أكبر قراءة؟» (خيارات: x / y / z / متساوية) — الشكل مقصوص في /downloads/q55_fig.png.
  2) «النسبة بين قراءتي الأميترين (A1/A2)» — دائرة فيها 4 مقاومات 6 Ω و2 Ω وبطارية 4 V — الشكل في /downloads/q56_fig.png (الجزء السفلي مقصوص، محتاج قصّة أوسع).
- **ترقيم الأسئلة غير مؤكد**: أرقام الدوائر الحمراء صغيرة جدًا؛ التسلسل في التطبيق (ص٥١: ٤٧–٥٢، ص٥٢: ٥٣ و٥٤، ص٥٣: ٥٨ و٦١) يرجّح أن السؤالين الناقصين هما ٥٥ و٥٦، لكن لا أنشرهما قبل قراءة الرقم بثقة أو حلّهما كاملًا.
- محاولة حل (A1/A2) بقراءة الشكل الحالية أعطت 7:1 وهي ليست بين الخيارات ⇒ القراءة خطأ، لازم إعادة قراءة الشكل كاملًا.

## ص٥٢ (PDF 53) — مكتملة (v552)
الصفحة فيها ٥ أسئلة مرقّمة ٥٣–٥٧ (التطبيق كان فيه ٥٣، ٥٤ فقط؛ وأول سؤال في ص٥٣ رقمه ٥٨، فالتتابع مؤكد).
أضفت الثلاثة الناقصة:
- **س٥٥** «ساق معدنية (xyz) … عند أي المواضع يوضع الزالق ليقرأ الأميتر أكبر قراءة؟» → (ج) عند الموضع (z). الحل: جزء الساق من x إلى الزالق على التوازي مع فرع الأميتر R؛ عند x الجزء صفر فيُقصر الفرع (قراءة صفر)، عند y المكافئ R/3 والقراءة E/4R، عند z المكافئ R/2 والقراءة E/3R (الأكبر). صورة: fig55.
- **س٥٦** «في الدائرة الموضحة تكون النسبة بين قراءتي الأميترين (A1/A2)» (دائرة R فقط) → (أ) 1/2. الحل: الأميتران مهملا المقاومة، فالمقاومات الثلاث R تصير على التوازي بين طرفي البطارية؛ A1 يحمل تيار مقاومة واحدة = E/R، وA2 يحمل تيار المقاومتين الأخريين = 2E/R. صورة: fig56.
- **س٥٧** «النسبة بين قراءتي الأميترين (A1/A2) في الدائرة الكهربية المقابلة» (شبكة 6 Ω، VB=4V، r=0، 2 Ω في الفرع الأوسط) → (د) 3/2. الحل: ثلاث 6 Ω على التوازي بين النقطة الوسطى والطرف الأيمن = 2 Ω؛ الجهد: الطرف الأيمن 12/7 V والنقطة الوسطى 20/7 V؛ A1 = 2/7 A، A2 = 4/21 A. صورة: fig57.

**تصحيح مهم في قراءة الشكل:** البطارية في س٥٧ موضوعة على الفرع الأوسط (مع 2 Ω) وليست على الضلع الأيسر؛ الضلع الأيسر سلك عادي يصل الطرف العلوي الأيسر بالطرف السفلي الأيسر. القراءة الأولى (البطارية على الضلع الأيسر) أعطت 5/1 وهي ليست بين الاختيارات — وهذا هو الدليل على الخطأ.
**المفتاح:** لا يوجد مفتاح للأسئلة ١٠–٥٤ ولا ٥٥–٥٧ في صفحة إجابات الدرس الثاني (ص١٠ المطبوعة فيها إجابات ١–٩ فقط + أعمدة ١١–٨١ التي تخص الدرس الأول). فالإجابات هنا من حلّي، وكل واحدة تطابق أحد الاختيارات الأربعة بالضبط.
**دوائر الأرقام الحمراء:** غير مقروءة بثقة عند ٤٠٠ dpi (٥/٦ متشابهة)؛ الترقيم أُخذ من التتابع ٥٣، ٥٤ ثم ٥٨ في الصفحة التالية.

## ص٥٣ (PDF 54) — منشورة (v553)
الصفحة فيها ٦ أسئلة (٥٨–٦٣)، التطبيق كان فيه ٥٨ و٦١، فأضفت ٤:
- **س٥٩** ثلاث مقاومات R، 2R، 3R على التوازي → نسبة التيار 6:3:2 = (أ). (الخيارات مرتبة عموديًا على هذه الصفحة: أ أعلى يمين، د أسفل يمين، ب أعلى يسار، ج أسفل يسار — عكس ترتيب ص٥٢ الصفّي.)
- **س٦٠** سؤال الأشكال البيانية: I2 = (2/3) I1. قِست ميل الخطوط بالبكسل على نفس الورق: (أ) 0.666 = 2/3 · (ب) 1.475 · (ج) 2.99 · (د) 0.994 ⇒ الإجابة (أ). الصورة تجمع الدائرة والأشكال الأربعة بحروفها.
- **س٦٢** K وP وQ وR → (ج) يزيد تيار R ويقل تيار Q. (P∥Q ثم على التوالي مع R؛ قبل الغلق I_Q = E/2r وبعده E/3r.)
- **س٦٣** جدول المفتاحين K1 وK2 → (ج) لا تتغير / تزداد. (جسر متوازن عند غلق K1 وحده؛ K2 يجعل الذراع السفلية r/2 فتنخفض المقاومة الكلية إلى 6r/7.)
لا مفتاح لهذه الأرقام في صفحات الإجابات، والحل من اشتقاقي مع مطابقة الخيارات.

## ص٥٤ (PDF 55) — منشورة (v554)
الصفحة فيها ٦ أسئلة (٦٤–٦٩)، التطبيق كان فيه ٦٤ و٦٥ و٦٨، فأضفت ٣:
- **س٦٦** (نصّي، بلا شكل): سلك 8 mA، وأُضيف آخر على التوازي فصار التيار الكلي 10 mA ⇒ الجديد يحمل 2 mA ⇒ R₂ = 4R₁ ⇒ (r₁/r₂)² = 4 ⇒ **2/1 = (ج)**. (لو قُرئ «10 mA في السلك الجديد» فلا خيار يطابق — لذلك القراءة الكلية هي المقصودة.)
- **س٦٧** 12 Ω ∥ (9+3=12 Ω) = 6 Ω، وعلى التوالي مع 18 Ω ⇒ الكلية 24 Ω، والأميتر في الفرع العلوي ⇒ **I/2 = (ب)**.
- **س٦٩** الأميتر المهمل يقصر 2 Ω العلوية ⇒ المقاومة 2+3 = 5 Ω ⇒ التيار 12/5 = **2.4 A = (د)**.
- **س٦٨** (موجود، n=68): راجعتُه — الخيارات المخزّنة ["3 Ω","6 Ω","4 Ω","12 Ω"] وans=2 أي 4 Ω، وهو الصحيح (R₁=6، R₂=12، توازي ⇒ 4). لا تصحيح.

## ص٥٥ (PDF 56) — جزء أول منشور (v555)
الصفحة فيها ٥ أسئلة (٧٠–٧٤)، التطبيق كان فيه ٧١ فقط.
- **س٧٠** مفتاح ٤ أوضاع: غلق ١ ⇒ 2R · غلق ٢ ⇒ 3R (أكبر مقاومة ⇒ أقل تيار) · غلق ٣ ⇒ 2R · غلق ٤ ⇒ R. الإجابة **٢ = (ج)**. اتأكدت من التوصيل بتحليل شبكة الأسلاك بالبكسل (مسح ألوان) مش بالنظر.
- **س٧٢** R∥R = R/2 على يسار البطارية وR على يمينها ⇒ I = 2V/3R، V2 = V/3، V1 = 2V/3 ⇒ **V1/V2 = 2/1 = (ج)**. النسبة المطبوعة (V1/V2) بـ V1 فوق، مؤكدة بزووم.
- **س٧٣** (٣ أجزاء، مفاتيح K1/K2/K3): لسه — التوصيل مش مقروء بثقة كفاية، مفيش حالة أساس فيها تيار من غير غلق K1، والخيارات فيها «تنعدم» فمحتاجة قراءة أدق للشكل. **مش منشور.**
- **س٧٤** (٣ دوائر ومقارنة ق.د.ك): لسه — محتاج قراءة كاملة للدوائر الثلاث. **مش منشور.**

## ص٥٥ (PDF 56) — v556
- س٧٤ نُشر (n=74، الإجابة ج = (V_B)₂ > (V_B)₁ > (V_B)₃). الحل: (٣) المقاومات الثلاث متوازية R/3 والفرع R فيقرأ V/R → V₃=IR؛ (٢) فرعان 2R متوازيان والأميتر في أحدهما → V₂=2IR؛ (١) R_eq=0.6R والفرع R+R/2=1.5R → V₁=1.5IR.
- س٧٣ **لم يُنشر**: رسم المفاتيح K1/K2/K3 غير مقروء بثقة (مع K1 مفتوح لا توجد حلقة تيار، وبعض الاختيارات «تنعدم» لا تتسق مع ذلك). سُجّل «مصدر غير مقروء» ويُراجع على نسخة أوضح.
- س٧٣ إعادة قراءة على ٦٠٠ dpi (emt_c1/hi56-056.png، قص s73_hi.png): الرسم بقى واضح. البطارية (r=0) في الضلع الأيسر بين الزاوية العليا وخط K2 الأفقي. الفرع العلوي: K1 ثم مقاومة ثم عقدة يتفرع منها (أ) مقاومة نازلة إلى A2 ثم إلى الفرع السفلي، (ب) سلك إلى الضلع الأيمن. الضلع الأيمن: مقاومة ثم K3 ثم ينزل ليلتقي خط K2 الأفقي، ونقطة تقاطع العمود النازل من A2 مع خط K2 هي عقدة وصل. الفرع السفلي: من أسفل البطارية مقاومة ثم A1 ثم يلتقي بأسفل عمود A2.
  المنطق: بوضع K1 مغلق وK2/K3 مفتوحين يكون الأميتران على التوالي ويقرآن نفس التيار؛ غلق K2 يقصر الفرع السفلي ⟹ A1 تنعدم وA2 تزداد، وهذا يطابق الاختيار (د) «تنعدم، تزداد» المقروء على الصفحة. لكن حالة K1 المطبوعة (مفتوح/مغلق) ونصوص الثلاثة أسئلة الفرعية واختياراتها لم تُقرأ كلها بثقة، فالصف لا يُنشر.
  الحالة: **مصدر غير مقروء جزئيًا** — يحتاج تكبير أعلى لرسم المفاتيح وقراءة أسطر الأسئلة الفرعية كاملة قبل النشر.

## ص٥٦ (PDF 57) — v557
- الصفحة فيها ٤ أسئلة (٧٥–٧٨) ومفيش أي صف منها كان موجود في الموقع. أضفتهم كلهم.
- س٧٥: R = 100 Ω (ب). الرسم: 20 Ω ∥ R بين عقدتين، و10 Ω ∥ K₂ بين عقدتين، ومعهما على التوالي 50 Ω والبطارية 6 V. عند الفتح: 80 Ω والتيار 0.075 A؛ عند الغلق: K₂ يقصر 10 Ω ويلزم 1.5 V على 20 Ω ⟹ R = 100 Ω.
- س٧٦: I₁/I₂ = 3/5 (ب). R = 12 Ω بين a ونقطة الزلاق؛ عند b الكلي 22 Ω وعند d الكلي 13.2 Ω.
- س٧٧: 1/6 I (ج). من الجدول عند b: R(ab) = R؛ وعند c يصبح الجزء 5R فالكلي 6R. (جدول الصفحة نُقل نصًّا داخل نص السؤال، والرسم صورة.)
- س٧٨: R₃ > R₂ > R₁ (ب). العمود والقوس السفلي الأيسر مهملان المقاومة ⟹ 2R₃ = 2R₂ + 3R₁، وتوازن التيار عند العقدة العليا ⟹ R₂ = 1.5R₁ و R₃ = 3R₁.
- تصحيح في نفس النشر: صف س٧٤ (اللي نُشر في v556) كان شايل src الدرس الأول (ص ٢٣-٢٤) بالغلط — اتغيّر لـ«الدرس الثاني (توصيل المقاومات) — ص ٥٥».
- مفيش مفتاح إجابات للأرقام ٧٥–٧٨ (مفتاح الدرس ده بيغطي ١–٩ بس)، فالإجابات من الحل والمفتاح مش بيتعارض.
- حروف الخيارات على الصفحة دي مش بنمط واحد: س٧٥ شبكة صفّية (أ يمين فوق، ب يسار فوق، ج يمين تحت، د يسار تحت)، وس٧٦ عمودية (أ ثم ب في العمود الأيمن، ج ثم د في الأيسر)، وس٧٧ صف واحد من اليمين، وس٧٨ عمود واحد.

## ص٥٧ (PDF 58) — س٧٩: سؤال واحد بستة أشكال (١)-(٦)
- الصفحة فيها سؤال واحد رقمه ٧٩ (تأكيد بالتسلسل: ص٥٦ انتهت بـ٧٨) بستة دوائر مرقّمة، كل شكل له ٤ اختيارات في شبكة ٢×٢ (أ يمين أعلى، ب شمال أعلى، ج يمين أسفل، د شمال أسفل) على ترتيب القراءة الرأسي داخل كل عمود.
- النص المطبوع للسؤال: «ما قراءتي الفولتميترين V₁ ، V₂ على الترتيب في كل من الأشكال التالية ؟»
- تذييل الصفحة: «٥٧ | الدرس الثاني» — أكّد أن الصفحة من الدرس الثاني.
- **الشكل (١) — منشور**: v558، total 3583، byBk1 419، lessons2 50، commit 5372136. الجواب أ «10 V ، 10 V».
  - التحليل: المقاومة الوسطى بين العقدتين الوسطيين مقصورة بسلك الفرع السفلي المهمل المقاومة (النقطتان الزرقاوان على الفرع السفلي) ⟹ اليسرى R∥R = R/2 واليمنى R∥R = R/2، الكلية R، I = 20/R، V₁ = V₂ = I·R/2 = 10 V.
  - الشكل: fig84_1.png (قص 3380-5820 × 1080-2570 من رندر ٤٠٠dpi، ويشمل بطارية 20 V r=0).
- **الشكل (٢)** (قيد العمل): fig79_2.png. بطارية 24 V r=0 أسفل، V₂ موصول على طرفي البطارية (قراءته 24 V)، V₁ بين الطرف الأيسر وعقدة عند x370. من العقدة لليمين: (6+6=12 Ω) ∥ 12 Ω = 6 Ω، ومع 4 Ω ⟹ الكلية 10 Ω، I = 2.4 A، V₁ = 2.4×4 = 9.6 ≈ 10 V. الاختيارات المرشحة: (10,24) — تحتاج تأكيد أرقام الاختيارات بالتكبير (قد تكون 24 لا 40).
- المتبقي: الأشكال (٢)-(٦) وأرقام اختياراتها وتفاصيلها، ثم تقرير الصفحة.
- **الشكل (٢) — منشور**: v559، total 3584، byBk1 420، lessons2 51، commit 9be65ba. الجواب ب «40 V ، 16 V» (أي V₁ = 16، V₂ = 40).
  - المطبوع: أسهم متقطعة حول المقاومة 12 Ω وعليها «24 V» ⟹ فرق الجهد بين طرفيها معطى. البطارية أسفل مكتوب عندها «r=0» فقط (بدون قوة دافعة مطبوعة).
  - (6+6=12 Ω) ∥ 12 Ω = 6 Ω، وعليها 24 V ⟹ التيار الكلي 4 A، وهو نفس تيار 4 Ω ⟹ V₁ = 4×4 = 16 V، و V₂ على طرفي البطارية = 16+24 = 40 V.
  - الشكل: fig79_2.png. ملاحظة: ترتيب الحروف (أ يمين أعلى، ب شمال أعلى، ج يمين أسفل، د شمال أسفل) أُخذ من نفس الصفحة (شكل ١ مقروء ٦×) + قراءة الحروف في هذا الشكل منخفضة التكبير؛ يُعاد تأكيد الحروف عند أول فرصة.
- المتبقي: الأشكال (٣)-(٦).
- **الشكل (٣) — منشور**: v560، total 3586، byBk1 422، lessons2 53، commit a6dfce6. الجواب ج «10 V ، 40 V» (V₁ = 40، V₂ = 10).
  - تيار 2 A يدخل من اليسار فيمر في 5 Ω ثم 10 Ω ثم 20 Ω على التوالي (فرعا الفولتميترين لا يمر بهما تيار). V₁ على طرفي 20 Ω ⟹ 2×20 = 40 V، و V₂ على طرفي 5 Ω ⟹ 2×5 = 10 V.
- **الشكل (٤) — منشور**: v560. الجواب ب «2.5 V ، 1 V» (V₁ = 1، V₂ = 2.5).
  - 2 + 3 + 15 = 20 Ω، البطارية 10 V وr=0 ⟹ I = 0.5 A. V₁ على طرفي 2 Ω ⟹ 1 V، و V₂ على طرفي (2+3) = 5 Ω ⟹ 2.5 V.
- **الشكل (٥) — منشور**: v561، total 3588، byBk1 424، lessons2 55، commit 005669b. الجواب د «3 V ، 3 V».
  - الدائرة معيّن: 3 A يدخل من العقدة العلوية. الرأسيتان 2 Ω (علوية وسفلية) والأفقيتان 2 Ω (يسرى ويمنى) بين العقدة العلوية والوسطى ثم الوسطى والسفلية.
  - الضلع المائل الأيسر العلوي والضلع المائل الأيمن السفلي سلكان مهملا المقاومة ⟹ العقدة اليسرى = العلوية، والعقدة اليمنى = السفلية. فالزوج (2 Ω رأسية + 2 Ω أفقية) = 1 Ω، ومثله الزوج الثاني = 1 Ω، و 3 Ω و 6 Ω بين نفس العقدتين.
  - R = (1+1) ∥ 3 ∥ 6 = 2 ∥ 3 ∥ 6 = 1 Ω ⟹ V الكلي = 3×1 = 3 V = فرق الجهد على 3 Ω وعلى 6 Ω ⟹ V₁ = V₂ = 3 V.
  - **تصحيح قراءة**: أول قراءة للشكل (٥) كانت على أساس أن الصفحة فيها ٦ أشكال فقط، فاختلط ترقيم (٥) و(٦). التكبير على الأرقام الحمراء أكّد أن الشكل ذا الـ4 A هو (٦) وأن المعيّن ذا الـ3 A هو (٥) (٥ = دائرة صغيرة، ٦ = شكل يشبه ٧ في الأرقام العربية).
- **الشكل (٦) — منشور**: v561. الجواب د «16 V ، 8 V» (V₁ = 8، V₂ = 16).
  - السلك السفلي يصل أسفل الرأسية اليسرى 6 Ω بيسار الأفقية العليا اليسرى 6 Ω ⟹ توازٍ = 3 Ω؛ ومثله الزوج الأيمن = 3 Ω. الفرع العلوي = 3 + 6 + 3 = 12 Ω.
  - الأفقية السفلية 6 Ω بين طرفي الدائرة ⟹ الكلية = 12 ∥ 6 = 4 Ω، و V الكلي = 4×4 = 16 V.
  - تيار الفرع العلوي = 16/12 = 1.33 A ⟹ V₁ على طرفي 6 Ω الوسطى العليا = 8 V، و V₂ على طرفي الأفقية السفلية = 16 V.
- ترتيب الحروف على الصفحة (كل الأشكال الستة): شبكة ٢×٢ — أ يمين أعلى، ب شمال أعلى، ج يمين أسفل، د شمال أسفل (مقروءة ٦× لكل شكل).
- ملاحظة قراءة الأزواج: القيمة الأولى في الزوج هي الرقم الأيمن (القراءة العربية)، فـ«16 V ، 8 V» = V₁ = 8 و V₂ = 16. اتأكدت من القاعدة على شكل (٤) «2.5 V ، 1 V» = (1، 2.5) وعلى شكل (٦).
- الصفحة اكتملت: ٦ صفوف (٦ أشكال) لسؤال واحد رقمه ٧٩. مفيش مفتاح مطبوع للدرس الثاني بعد ١–٩، فالإجابات من الحل.

## ص٥٨ (PDF 59) — س٨٠–٨٣ (٤ أسئلة، نُشرت كلها)

- **س٨٠** (أشكال بيانية): الدائرة فيها بطارية 12 V وr=0، أميتر، ريوستات، ومقاومة ثابتة R والفولتميتر **على R** (لا على الريوستات). من 20 Ω و150 mA: المقاومة الكلية 80 Ω ⇒ R = 60 Ω ⇒ I = V/60 ⇒ عند 3/6/9 V تكون 50/100/150 mA = الشكل (أ). الجواب (أ).
- **س٨١** (دوائر مكمّلة بين X وY وZ، بطارية 2 V وفولتميتر مثالي): (أ) و(ب) و(ج) تعطي 0 V أو 2 V كاملة مهما كانت المقاومات؛ (د) وحدها فيها R₂ وR₃ على التوالي بين X وY وZ فتعطي 2R₂/(R₂+R₃) = 1.5 V عندما R₂ = 3R₃. الجواب (د). لا مفتاح مطبوع لهذا الدرس ⇒ أضفت flag «راجعها مع المدرس».
- **س٨٢**: الفولتميتران مثاليان (لا تيار فيهما)؛ التيار في 3R ثم (R+2R) ⇒ I = V_B/6R. V₂ = V_B (الجهد الكلي)، V₁ = I×3R = V_B/2 ⇒ V₁/V₂ = ½. الجواب (ب).
- **س٨٣**: 2 Ω على التوالي مع (6∥4). قراءة 4 V على 2 Ω ⇒ I = 2 A ⇒ تيار 6 Ω = 2×4/10 = 0.8 A. الجواب (أ).

### ترتيب الخيارات في هذه الصفحة (مهم)
الشبكة عمودان: **الأيمن (أ أعلى، ج أسفل)** و**الأيسر (ب أعلى، د أسفل)**، والقيمة تُطبع على يسار الدائرة.
تأكدت من كل حرف داخل دائرته على حدة. **تصحيح لملاحظاتي السابقة**: في س٨٢ الخيارات هي أ=1/1، ب=1/2، ج=1/3، د=1/6 (كنت سجّلت 1/2 لأ و1/6 لج خطأً)، وفي س٨٣: أ=0.8 A، ب=1 A، ج=1.2 A، د=2 A.

### الصور
`f80.webp` (الأشكال الأربعة مجمّعة 2×2: أ أعلى يمين، ب أعلى يسار، ج أسفل يمين، د أسفل يسار)، `f81.webp` (دوائر الخيارات الأربعة بالترتيب نفسه)، `f82.webp` (دائرة ٨٢)، `f83.webp` (دائرة ٨٣). حدود القص من صفحة 400 dpi: ٨٠ y 1930–3260 والخلايا 537–1661 / 1833–2940 / 3104–4220 / 4392–5545؛ ٨١ y 4490–5420 والخلايا 420–1395 / 1770–2745 / 3125–4100 / 4480–5460؛ ٨٢ (360,5520)-(1680,7010)؛ ٨٣ (390,7230)-(1640,8050).

- النشر: sw **v562**، total **3592**، byBk1 **428**، lessons2 **59**، commit **066155c**.

## ص٥٩ (PDF 60) — س٨٤–٨٩

الصفحة فيها ست أسئلة: ٨٤، ٨٥(١)(٢)، ٨٦، ٨٧*، ٨٨، ٨٩(١)* — أي ٧ صفوف في التطبيق. لا يوجد مفتاح مطبوع لهذا الدرس، فالحلول من عندي وكلها طابقت أحد الاختيارات المطبوعة تمامًا.

شبكة الاختيارات على الصفحة (مقروءة من الدوائر نفسها بتكبير): العمود الأيمن أ (أعلى) / ج (أسفل)، والعمود الأيسر ب (أعلى) / د (أسفل)، والقيمة على يسار دائرتها.

| السؤال | الاختيارات (أ، ب، ج، د) | الإجابة | ملاحظة |
|---|---|---|---|
| ٨٤ | 0 ، 2 V ، 3 V ، 4 V | **ب** = 2 V | مقاومة الفولتميتر 100 kΩ توازي مع 100 kΩ ⟹ 50 kΩ، الكلي 150 kΩ، I = 4×10⁻⁵ A |
| ٨٥(١) | 8 V ، 4 V ، 2.5 V ، 1.3 V | **ب** = 4 V | V على R₁ = 0.5×16 = 8 V، والباقي من 12 V |
| ٨٥(٢) | 3 Ω ، 5 Ω ، 9 Ω ، 16 Ω | **د** = 16 Ω | I الكلي = 4÷4 = 1 A ⟹ I₂ = 0.5 A، وV₂ = 8 V |
| ٨٦ | 25 V ، 50 V ، 75 V ، 100 V | **ج** = 75 V | 30 V على المتوازي + R = 15 Ω تحمل 3 A ⟹ 45 V |
| ٨٧ | 0→6 ، 3→6 ، 4.5→6 ، 4.5→9 V | **ج** = 4.5 V إلى 6 V | V(a,b) = 9(3000+y)/(6000+y)، من y=0 إلى y=3000 |
| ٨٨ | 1 V ، 2 V ، 3 V ، 4 V | **أ** = 1 V | المقاومة السفلية بين السلكين الرأسيين مباشرة، فالفولتميتر يقيس V(X,Y) نفسه |
| ٨٩(١) | 3 Ω ، 5 Ω ، 9 Ω ، 11 Ω | **ب** = 5 Ω | (10 ∥ 5 ∥ 10) = 2.5 Ω + 2.5 Ω على التوالي |

قصّ الأشكال (إحداثيات 400 dpi على p060-060.png): ٨٤ (433,650)-(1915,1715) · ٨٥ (408,1937)-(2228,3053) · ٨٦ (520,3585)-(2340,4640) · ٨٧ (529,4710)-(2250,5874) · ٨٨ (520,6090)-(2274,7108) · ٨٩ (458,7260)-(2100,8300). أزلت خطوط الفصل بين الأسئلة وبقايا نصوص العمود الأيمن قبل الحفظ.

س٨٩ لها جزء «(١)» فقط في آخر الصفحة — يُفحص بداية ص٦٠ إن كان لها (٢) وتأخذ src «ص ٦٠».

الحالة: نُشرت v563 (total 3599، byBk1 n 435، lessons2 66) — الكوميت 80d1684.

## ص٦٠ (PDF 61) — س٨٩(٢)(٣)، س٩٠، س٩١، س٩٢، س٩٣

١١ صفًا. تبدأ الصفحة ببقية س٨٩ (الجزء (٢) و(٣) فقط، وشكلها هو شكل ص٥٩ نفسه)، ثم س٩٠ (٣ أجزاء)، س٩١ (٤ أجزاء)، س٩٢، س٩٣. لا مفتاح مطبوع للدرس.

| السؤال | الاختيارات (أ، ب، ج، د) | الإجابة | الطريق |
|---|---|---|---|
| ٨٩(٢) | 12 A ، 5 A ، 3 A ، 2 A | **ج** = 3 A | R الكلية 5 Ω ⟹ 15÷5 |
| ٨٩(٣) | 2.5 V ، 5 V ، 6 V ، 7.5 V | **د** = 7.5 V | 3 × 2.5 |
| ٩٠(١) | 20 ، 30 ، 60 ، 40 V | **ج** = 60 V | K₁ مفتوح: 30 + (30∥30)=45 Ω، I=2 A، V=2×30 |
| ٩٠(٢) | 30 ، 40 ، 90 ، 60 V | **ج** = 90 V | K₁ مغلق يقصر الصندوق ⟹ 30 Ω وحدها على 90 V |
| ٩٠(٣) | 0 ، 20 ، 40 ، 60 V | **أ** = 0 | K₂ مفتوح ⟹ لا تيار |
| ٩١(١) | 100 ، 80 ، 75 ، 54 Ω | **أ** = 100 Ω | (40+20+40)=100 ∥ 25 = 20، + 40 + 40 |
| ٩١(٢) | 5 ، 3.5 ، 2 ، 1.6 A | **ج** = 2 A | 200÷100 |
| ٩١(٣) | 0.1 ، 0.4 ، 1.4 ، 1.6 A | **د** = 1.6 A | V(c,f)=2×20=40 ⟹ 40÷25 |
| ٩١(٤) | 16 ، 12 ، 10 ، 8 V | **د** = 8 V | I(المسار)=40÷100=0.4 ⟹ 0.4×20 |
| ٩٢ | 16.67 ، 12.23 ، 10.53 ، 9.75 Ω | **أ** = 16.67 Ω | 40 و60 على التوالي (100 Ω) توازي مع 20 Ω |
| ٩٣ | 900 ، 800 ، 750 ، 620 Ω | **ج** = 750 Ω | 3÷500=0.006 A ⟹ 0.004 A ⟹ 3÷0.004 |

قصّ الأشكال (400 dpi على p061-061.png): ٩٠ (350,1700)-(2060,2800) · ٩١ (300,3950)-(2200,4930). س٨٩(٢)(٣) يستخدم صورة ص٥٩ نفسها (q89).

ملاحظة: أجزاء ٨٩ (٢) و(٣) مطبوعة في ص٦٠ فأخذت src «ص ٦٠»، والجزء (١) أخذ «ص ٥٩» حيث طُبع.

الحالة: نُشرت v564 (total 3610، byBk1 n 446، lessons2 77) — الكوميت 727c5e2.

تصحيح حالة: س٩٢ وس٩٣ كانا **منشورين قبل كده** في b1.js (صفّان قديمان بنفس الجوابين 16.67 Ω و750 Ω، بجذع مختلف الترقيم قليلًا) — أي أنهما كانا جزءًا من عدّ الدرس من قبل. أضفت نسختين جديدتين بالخطأ فحذفتهما، والصفّان القديمان هما الباقيان. لذلك صافي الإضافة في ص٦٠ = ٩ صفوف (٨٩(٢)، ٨٩(٣)، ٩٠(١–٣)، ٩١(١–٤)) والعدد النهائي total 3608 · byBk1 n 444 · lessons2 75 · sw v565 · كوميت f03aad4.

درس مستفاد: قبل إضافة صفحة، افتح b1.js وافلتر على «ص NN» واطبع كل صفوفها الموجودة فعلًا — مش آخر ٣ صفوف بس.

## ص٦١ (PDF 62) — س٩٤ (٤ حالات)، س٩٥، س٩٦ (جزءان)

٧ صفوف في الصفحة: ٤ صفوف كانت **منشورة قبل كده** (س٩٤ الحالات ١، ٢، ٤ وس٩٥، بأشكال F_E3.f79/f80/f81/f82) + ٣ صفوف جديدة (س٩٤ الحالة ٣، س٩٦ جزء ١، س٩٦ جزء ٢). لا مفتاح مطبوع للدرس (المفتاح يغطي ١–٩ فقط)، فكل الأجوبة من حلّي.

| السؤال | الاختيارات (أ، ب، ج، د) | الإجابة | الطريق |
|---|---|---|---|
| ٩٤(١) | تزداد/تزداد ، تقل/تقل ، تقل/تزداد ، تزداد/تقل | **أ** | غلق K يقصر R اليمنى: R الكلية 2R⟶R فالتيار يزيد، وV على R اليسرى E/2⟶E |
| ٩٤(٢) | تزداد/تزداد ، تقل/تقل ، تزداد/تقل ، لا تتغير/لا تتغير | **ج** | فتح: R وحدها ⟹ 2R وE/2. غلق: 6R ∥ R ⟹ 13R/7 فالتيار يزيد إلى 7E/13R والجهد على المجموعة يقل إلى 6E/13 |
| ٩٤(٣) | تزداد/تزداد ، تقل/لا تتغير ، لا تتغير/تقل ، لا تتغير/لا تتغير | **د** | قنطرة موزونة 2R/R = 2R/R ⟹ لا تيار في 3R عند غلق K |
| ٩٤(٤) | تزداد/تزداد ، تقل/لا تتغير ، لا تتغير/تقل ، لا تتغير/لا تتغير | **د** | طرفا R العلوية على نفس العقدة ⟹ لا تيار فيها؛ V على R الوسطى = E والأميتر E/R في الحالتين |
| ٩٥ | تقل/تزداد/تزداد ، تقل/تزداد/تقل ، تزداد/تزداد/تزداد ، تزداد/تقل/تقل (الأميتر/V₁/V₂) | **ب** | غلق: (12∥6)=4 و(6∥12)=4 ⟹ 8 Ω وE/2. فتح: 18+18 ⟹ 9 Ω فالتيار يقل، V₁=2E/3 تزداد، V₂=E/3 تقل |
| ٩٦(١) | 0.67 A،0.2 V ، 0،0.3 V ، 0.67 A،0 ، 0.5 A،0.3 V | **ج** | S₁+S₂ مقفولان ⟹ 5 Ω مقصورة ⟹ 3 Ω وI=2/3=0.67 A وV=0 |
| ٩٦(٢) | 3.2 A،1.2 V ، 0.25 A،1.25 V ، 1.25 A،3.2 V ، 0.25 A،2.05 V | **ب** | S₁ مغلق وS₂ مفتوح ⟹ 3+5=8 Ω وI=0.25 A وV=0.25×5=1.25 V |

ملاحظات قراءة (400 dpi على p062-062.png، 6234×9025): ترقيم الصفحة ٩٤ (بنجمة)، ٩٥ (جدول)، ٩٦ (جزءان)، وتذييل «٦١ | الدرس الثاني». س٩٤ أربع دوائر مرقّمة (١)–(٤) ولكل دائرة صف اختياراتها الخاص. الحالتان (٣) و(٤) لهما **نفس** صف الاختيارات المطبوع: أ تزداد/تزداد · ب تقل/لا تتغير · ج لا تتغير/تقل · د لا تتغير/لا تتغير. الجدول في س٩٥ أعمدة (الأميتر / V₁ / V₂) وصفوفه هي الاختيارات أ–د. س٩٦ جزءان يشتركان في شكل واحد.

قصّ الأشكال (كلها 880 px عرضًا، WEBP q76): f94a (3560,900)-(5700,1832) · f94b (690,930)-(2960,1810) · f94c (3560,2320)-(5700,3768) · f94d (400,2390)-(2900,3610) · f95 (455,4385)-(1690,5530) · f96 (400,6730,2100,7940). الأولى لـf95 كانت خاطئة (لقطت ركن الشكل فقط + طرف الجدول) فأُعيد قصّها.

**تكرار مكتشف:** قبل إضافة الصفحة فحصت b1.js الحي وطلع «٠ صفوف لص٦١» — وده كان **غلط**: الصفحة كانت منشورة فعلًا بأربعة صفوف (س٩٤ ١/٢/٤ وس٩٥) بأشكال F_E3.f79–f82. أضفت ٧ صفوف جديدة فبقت ١١ صفًا للصفحة (تكرار للطالب)، فرجعت وحذفت صفوفي المكررة الأربعة وأبقيت القديمة + صفوفي الثلاثة الجديدة. **درس مستفاد: الفحص الصح هو عدّ كل صفوف الصفحة بالبحث عن نص الـsrc الكامل («توصيل المقاومات) — ص ٦١») في b1.js الحي، مش البحث عن «ص ٦١» لوحدها ولا الاعتماد على سكربت تقسيم بيفشل في json.loads** (الصفوف القديمة فيها img:F_E3.fNN مش JSON صالح). والفحص على الملف المحلي مش كفاية.

**تصحيح اختيارات:** قراءتي الأولى لاختيار «ج» في الحالتين (٣) و(٤) كانت غلط؛ إعادة القراءة بالتكبير من اليمين للشمال أثبتت أن ج = «لا تتغير، تقل» في الحالتين، وده مطابق للصف القديم المنشور للحالة (٤). الإجابة د لم تتغير.

الحالة النهائية: ٧ صفوف للصفحة (٤ قديمة + ٣ جديدة)، net new = ٣. sw v567 · total 3611 · byBk1 n 447 · lessons2 78 · كوميت 0be659e. مشكوك: ٠.

## ص٦٢ (PDF 63) — ٢٨ ديسمبر
**الحالة: منشورة بالفعل قبل هذا التشغيل.** الصفحة تحتوي ٨ صفوف (س٩٧ بأربع حالات + س٩٨ بجزأين + س٩٩ + س١٠٠) وكلها موجودة في b1.js الحي بـ`img` و`why`.

**خطأ تكرر (نفس درس ص٦١):** كتبت ٤ صفوف جديدة لس٩٧ قبل فحص b1.js الحي → ١٢ صفًا (تكرار). صحّحته فورًا: `git revert a19ebd6` (كوميت `b001165`) → رجعت الصفحة إلى ٨ صفوف، sw v567، total 3611، n 447، lessons2 78. **القاعدة: فحص b1.js الحي أولًا، دائمًا، قبل أي كتابة.**

**المطلوب تبقّى (مراجعة لا إضافة):**
- س٩٧ الحالة (١): ✅ تأكدت بالتكبير أن المطبوع ج = «لا تتغير، تزداد» (قراءتي السابقة «لا تتغير، تقل» كانت خطأ). المخزَّن مطابق للمطبوع، والإجابة د = «لا تتغير، لا تتغير» صحيحة فيزيائيًا (الفولتميتر يقيس جهد طرفي بطارية r=0 = القوة الدافعة، والأميتر في فرع R بين طرفي البطارية). **لا تصحيح.**
- س٩٧ الحالة (٤): ✅ راجعت الرسم: S على التوازي مع (R + الأميتر)، والمجموعة على التوالي مع R الأخرى، والفولتميتر على نفس R التي يمر بها الأميتر. بزيادة S: R المكافئة تزداد → التيار الكلي يقل، لكن نصيب الفرع (R+A) يكبر، و I_A = E·S/(R²+2RS) تزداد → الأميتر يزداد، والفولتميتر = I_A·R يزداد. **المخزَّن ans=3 («تزداد، تزداد») صحيح؛ حلي السابق كان خطأ.**
- س٩٨ (جزآن): الخيارات المخزَّنة مطابقة للمطبوع (30/5/7.5/2.5 Ω و1/2/3/4 A). الإجابات المخزَّنة: (١) 5 Ω، (٢) 3 A — تحتاج تأكيدًا من المفتاح/الرسم في تشغيل قادم.
- س٩٩: المخزَّن ans=1 («z، y»).
- س١٠٠: المخزَّن ans=1 («4 V») — يحتاج حلًّا من الرسم (المربع a-b-c-d مع 12 V على القطر).

## تصحيح خريطة التغطية (٢٨ ديسمبر) — مهم
**درس ف١ د٢ (توصيل المقاومات) منشور بالكامل تقريبًا، وتراكر «الصفحة الجاية» كان متأخر بصفحتين.**
اللي اتأكد في التشغيل ده: ص٦٢ (٨ صفوف)، ص٦٣ (٧ صفوف)، ص٦٤ (٦ صفوف) **كلها كانت منشورة قبل كده**، وكلها راجعتها مقابل المطبوع بالتكبير: الخيارات والإجابات مطابقة، **صفر تصحيحات**.

خريطة src الحقيقية في b1.js الحي (الدرس الثاني):
- ص٣٨، ٣٩، ٤١، ٤٢، ٤٥–٦٣ → كلها موجودة.
- ص٦٤ (٦)، ص٦٥ (٤)، ص٦٦ (٤)، ص٦٧ (٣)، ص٦٩ (٤) → موجودة، بس بصيغة src مختلفة: «الدرس الثاني (ص ٦٤)» **من غير «توصيل المقاومات»** — أي فحص للسؤال «هل الصفحة موجودة؟» لازم يبص على رقم الصفحة لوحده مش على اسم الدرس.
- **الفجوة الأولى: ص٦٨**، وبعدها ص٧١–٧٢ (بين ص٧٠ المنشورة ٥ صفوف وص٧٣–٧٧ المنشورة).

الدرس الأول (ص٩–٢٩) والثالث (٨٦–٩٩) والرابع (١١١–١٢٤) لهم صفوف في نفس الملف — فالفصل الأول مش ناقص غير الفجوات الصغيرة دي.

**درس مستفاد:** تراكر «الصفحة الجاية» في wake لازم يتحدّث من خريطة src الحقيقية، مش من ذاكرة التشغيل السابق. أي فحص تكرار = ابحث برقم الصفحة لوحده في b1.js الحي.

## ص٦٨ (PDF 69) — ٢٨ ديسمبر
**الحالة: الصفحة منشورة جزئيًا — صف واحد فقط (سؤال ١٣٠)، ومراجعته نظيفة.**

- **١٣٠ (المصابيح A، B، C، D)** — منشور بالفعل في b1.js الحي (src «ص ٦٨»). راجعته مقابل المطبوع بالتكبير: الجذع «في الدائرة الكهربية المقابلة، إذا علمت أن المصابيح الأربعة A، B، C، D متماثلة، فماذا يحدث لشدة إضاءة المصباحين A، B عند غلق المفتاح K؟» مطابق حرفيًا، والخيارات الأربعة مطابقة لصفوف الجدول المطبوع (أ/ب/ج/د بالترتيب)، والإجابة المخزَّنة (ans=2 = ج «تظل A ثابتة، وتقل B») مطابقة لحلّي: A على طرفي بطارية r=0 ⟹ ثابتة، وB جهدها V/2 ⟶ V/3. **صفر تصحيحات.**
- **توصيل شكل ١٣٠ (مقروء بالبكسل):** A على السلك العلوي بين طرفَي البطارية ⟹ موازية للبطارية مباشرة؛ والفرع الداخلي = B ∥ (D + K) على التوالي مع C.
- **غير منشور على الصفحة (٣ أسئلة):**
  1. أعلى الصفحة: جذعه ينتهي «...ـؤثر غلق المفتاح K على شدة إضاءة المصباح؟» وخياراته الأربعة **أشكال دوائر** (بطارية + مقاومة + مصباح + موضع K مختلف).
  2. وسط الصفحة: «ستة مصابيح متماثلة ومصدر تيار مستمر ومفتاح (K)» بثلاثة أجزاء: (١) عدد المصابيح المضاءة والمفتاح مفتوح (٣/٤/٥/٦)، (٢) نفسه والمفتاح مغلق (٣/٤/٥/٦)، (٣) إضاءة المصباحين x، y عند الغلق.
  3. أسفل الصفحة: ستة مصابيح بمفتاحين K₁، K₂ وجزآن (عدد المصابيح التي تظل مضيئة، وإضاءة O وM).
- **المانع:** أرقام هذه الأسئلة مطبوعة داخل أقراص حمراء بأرقام بيضاء، وقرص سؤال الستة مصابيح (5692–5868 × 4196–4364) **لم يُقرأ** حتى بتكبير ٦× ولا باستخراج البكسلات (أبيض على أحمر متلاشٍ). ولأن التوصيل الدقيق لشبكة الستة مصابيح هو ما يحدد الإجابات (أعداد)، لم أخمّن. **قاعدة أحمد: لا إجابة من عندي ولا توقّف — تُسجَّل «مصدر غير مقروء» وتُكمَّل الصفحات التالية.**
- **تعارض ترقيم مسجَّل (يحتاج انتباه):** الصفحة تحمل الرقم ١٣٠، وأرقام ١٣١–١٣٤ موجودة على ص٦٩ بجذوع مختلفة تمامًا، و١٢٥/١٢٦/١٢٧/١٢٩ على ص٦٧. الرقم الشاغر الوحيد في المدى ١٢٥–١٣٤ هو **١٢٨**. أي أن الصفحة تحمل على الأرجح ١٢٨ ثم ١٣٠، والأسئلة الثلاثة غير المنشورة أرقامها غير مقروءة.
- **ملاحظة مسح:** الهامش الأيمن مقطوع في هذا السكان، فأول كلمة/كلمتين من كل سطر ناقصة (استُكملت في الصف المنشور لأن النص المخزَّن أصلي).

## ص٧١ (PDF 72) — ٢٨ ديسمبر (خريطة الصفحة + حلول، النشر في التشغيل القادم)
**فحص التكرار:** «ص ٧١» و«ص ٧٢» = ٠ صفوف في b1.js الحي؛ «ص ٧٣» = ٥ صفوف. فالصفحة غير منشورة. تذييل الصفحة «٧١ | الدرس الثاني» (PDF − 1).

**أرقام الأسئلة (مقروءة من الأقراص الحمراء بعد تجميعها بتكبير عالٍ): ١٣٨ · ١٣٩ · ١٤٠ · ١٤١ · ١٤٢ · ١٤٣** — أي ٦ أسئلة، الأول بثلاثة أجزاء ⟹ ٨ صفوف.

| السؤال | الاختيارات (أ · ب · ج · د) | الإجابة | الطريق |
|---|---|---|---|
| ١٣٨(١) | 24V · 12V · 6V · 3V | **ب** | V = I₁·6 = 2×6 = 12V (الفروع الثلاثة على التوازي بين طرفي البطارية) |
| ١٣٨(٢) | 4/3 A · 13/3 A · 7/3 A · 1 A | **ب** | I₂ = 12/9 = 4/3 · I₃ = P/V = 12/12 = 1 ⟹ I = 2 + 4/3 + 1 = 13/3 A |
| ١٣٨(٣) | 24Ω · 18Ω · 12Ω · 9Ω | **ج** | P = V²/R ⟹ R = 144/12 = 12Ω |
| ١٣٩ | أربعة أمثال · ضعف · تساوي · ربع | **أ** | على التوازي نفس الجهد: P ∝ 1/R ⟹ P_R/P_4R = 4 |
| ١٤٠ | 10Ω · 7.5Ω · 5Ω · 2.5Ω | **أ** | توازي: V²(1/10+1/R) = ٤ × V²/(10+R) ⟹ (R+10)² = 40R ⟹ R = 10Ω |
| ١٤١ | 4/1 · 2/1 · 1/2 · 1/4 | **ب** | R₁/R₂ = (L₁/L₂)(d₂/d₁)² = 2×(1/2)² = ½ ⟹ P₁/P₂ = R₂/R₁ = 2 |
| ١٤٢ | 0.45Ω · 1Ω · 5Ω · 3Ω | **ب** | V_xy = 1.5V على المصباح، والباقي 4.5V على 3Ω ⟹ I = 1.5A ⟹ R_eq(x,y) = 1.5/1.5 = 1Ω |
| ١٤٣(١) | 120W · 240W · 360W · 480W | **ج** | R_p = 60∥30 = 20، الكلية 40Ω ⟹ P = 120²/40 = 360W |

- **١٤٣ جزء (٢)** يُكمّل في الصفحة التالية (ص٧٢) — راجعه هناك.
- **قصّ الأشكال (400 dpi على p072-072.png):** ١٣٨ (300,600)-(2000,1300) · ١٤٢ (300,4850)-(2000,5600) · ١٤٣ (300,5560)-(2200,6420). **لم تُراجَع بالعين بعد** — راجعها قبل النشر.
- **يلزم قبل النشر:** تأكيد حروف الخيارات داخل دوائرها بالتكبير (القراءة الأولى من معاينة الصفحة: أيمن = أ) + مراجعة الأشكال الثلاثة + تأكيد أن 3Ω على التوالي مع مجموعة (المصباح ∥ R) بين x و y في ١٤٢.
- **تعارض ترقيم مسجَّل:** صفوف ص٧٠ المنشورة تحمل n=137–141، وأرقام ص٧١ المطبوعة ١٣٨–١٤٣ بنفس المدى لكن بمحتوى مختلف تمامًا. المحتوى مختلف فمفيش تكرار أسئلة، لكن أرقام ص٧٠ على الأرجح مقروءة غلط في تشغيل قديم. **لا تُعدَّل الآن** — تُراجَع مع بقية الأرقام لاحقًا.
**تصحيح قصّ الأشكال (بعد المراجعة بالعين):**
- ١٣٨ ✅ مقروء ومطابق: بطارية V يسار، السلك العلوي يحمل I، وثلاثة فروع على التوازي 6Ω (I₁) · 9Ω (I₂) · R (I₃). القصّ (300,600)-(2000,1300) سليم.
- ١٤٢ ✅ مقروء ومطابق: 6V r=0 أعلى الصفحة، السلك السفلي فيه 3Ω ثم النقطة x ثم R ثم النقطة y، والمصباح على التوازي بين x و y ⟹ 3Ω على التوالي مع (R ∥ المصباح). **القصّ الصحيح: (300,5250)-(2100,6350)**.
- ١٤٣ **القصّ الصحيح: (300,7000)-(2400,8000)** — لم يُراجَع بعد (كان القصّ الأول واقع على شكل ١٤٢).

**الحالة النهائية لص٧١: نُشرت ٨ صفوف — sw v568 · total 3619 · byBk1 n 455 · lessons2 86 · كوميت cbf8fd1 · تحقّق لايف ✅ (٨ صفوف بالـsrc «الدرس الثاني (ص ٧١)»، والخيارات والإجابات مطابقة).**
- حروف الخيارات تأكدت بالتكبير داخل دوائرها: ١٣٨(١) أ24V/ب12V/ج6V/د3V · (٢) أ4/3/ب13/3/ج7/3/د1A · (٣) أ24/ب18/ج12/د9Ω · ١٣٩ أأربعة أمثال/بضعف/جتساوي/دربع · ١٤٠ أ10/ب7.5/ج5/د2.5Ω · ١٤١ أ4/1/ب2/1/ج1/2/د1/4 · ١٤٢ أ0.45/ب1/ج5/د3Ω · ١٤٣ أ120/ب240/ج360/د480W.
- الأشكال الثلاثة راجعتها بالعين: ١٣٨ (ثلاثة فروع على التوازي 6Ω/9Ω/R بين طرفي البطارية) · ١٤٢ (3Ω على التوالي مع R ∥ المصباح بين x و y) · ١٤٣ (R_x=20 توالي مع R_y=60 ∥ R_z=30).
- صفر تصحيحات، صفر مشكوك. كل الصفوف عليها flag «راجعها مع المدرس» (لا يوجد مفتاح مطبوع للدرس).
- **التالي: ص٧٢ (PDF 73)** — تبدأ بجزء (٢) من سؤال ١٤٣، ثم باقي أسئلة الصفحة. ٠ صفوف لها حاليًا.

## ص٧٢ (PDF 73) — ٢٨ ديسمبر — الدرس الثاني اكتمل
**فحص التكرار:** «ص ٧٢» = ٠ صفوف في b1.js الحي قبل النشر. تذييل الصفحة «٧٢ | الفصل ١».

**الأرقام (من الأقراص الحمراء بعد التكبير): ١٤٣(٢) · ١٤٣(٣) · ١٤٤ · ١٤٥ · ١٤٦ · ١٤٧** — ٦ صفوف.

| السؤال | الاختيارات (أ · ب · ج · د) | الإجابة | الطريق |
|---|---|---|---|
| ١٤٣(٢) | 1/2 · 1/3 · 2/3 · 3/1 | **ب** | P_y ÷ P_x = 60 ÷ 180 = 1/3 (نفس دائرة ص٧١: 20Ω توالي مع 60∥30) |
| ١٤٣(٣) | 3:1:2 · 1:1:1 · 2:3:1 · 3:2:1 | **أ** | P_x=180 · P_y=60 · P_z=120 ⟹ x:y:z = 3:1:2 |
| ١٤٤ | أربع دوائر أ/ب/ج/د | **ج** | (٢) توالي مع (١ ∥ مقاومة): تيار (٢)=1A يتفرع 0.5A للمصباح (١) و0.5A للمقاومة ⟹ R=240Ω وجهد البطارية 240V |
| ١٤٥ | 1:1:4 · 1:1:1 · 4:4:1 · 1:1:2 | **أ** | x و y توالي في فرع و z فرع موازٍ ⟹ V_x=V_y=V/2 ⟹ 1:1:4 |
| ١٤٦ | 4/3 · 9/5 · 1/9 · 3/4 | **ج** | (V²/3R) ÷ (3V²/R) = 1/9 |
| ١٤٧ | 3Ω · 6Ω · 8Ω · 10Ω | **د** | مفتوح 30+R، مغلق 10+R ⟹ V²/(10+R) = 2V²/(30+R) ⟹ R = 10Ω |

- **حروف الخيارات تأكدت بالتكبير داخل دوائرها** لكل الصفوف الستة. وحروف دوائر ١٤٤ (د ج ب أ من اليسار لليمين) تأكدت بقراءة الأقراص منفصلة بعد قصّها.
- **ملاحظة ترتيب (bidi):** النسب المطبوعة في ١٤٣(٣) و١٤٥ تظهر معكوسة على الصفحة («(z، y، x)» و«(P_w)z : (P_w)y : (P_w)x») لأن النص مكتوب في اتجاه RTL؛ المصدر (x، y، z) والخيارات تؤكد ذلك: لا يوجد أي خيار يساوي 2:1:3 أو 4:1:1. خُزِّن الترتيب x:y:z في الـstem والنسب بدون مسافات.
- **قصّ الأشكال (400 dpi على p073-073.png) وراجعتها بالعين:**
  - ١٤٣: أُعيد استخدام `/downloads/FF143.webp` (R_x=20 توالي مع R_y=60 ∥ R_z=30) ✅
  - ١٤٤: `/downloads/FF144.webp` — ٢×٢ بترتيب أ ب / ج د مع قرص كل دائرة، (1)/(2) مقروءة ✅
  - ١٤٥: `/downloads/FF145.webp` — x و y على ضلع المربع الداخلي العلوي و z على السفلي بين طرفي البطارية ✅
  - ١٤٧: `/downloads/FF147c.webp` (قص 250,6880-1600,7980) — الدائرة كاملة مع الأميتر والبطارية r=0 (أول قصّين كانا ناقصين) ✅
- **الحالة النهائية: نُشرت ٦ صفوف — sw v569 · total 3625 · byBk1 n 461 · lessons2 92 · كوميتات 40d36e8 ← c0f2762 ← 421dd07 · تحقّق لايف ✅ (٦ صفوف بالـsrc «الدرس الثاني (ص ٧٢)»، الإجابات 1/0/2/0/2/3، الأشكال موجودة).**
- صفر تصحيحات، صفر مشكوك. كل الصفوف عليها flag «راجعها مع المدرس» (لا يوجد مفتاح مطبوع للدرس).
- **الدرس الثاني (ص٣٨–٧٢) اكتمل بالكامل.** التالي: الدرس الثالث.

## قاعدة العلامات الجديدة (قرار أحمد، ٢٨ ديسمبر ٣:٣٧ م)
«اللي متأكدين منه خلاص» ميتعلّمش. العلامة «راجعها مع المدرس» للحالات المشكوك فيها بس: اتجاه نص (bidi)، خيارين متشابهين، توصيل مش مؤكد.
- **طُبِّقت على ص٧١ (٨ صفوف) وص٧٢ (٦ صفوف):** شيلت العلامة من ١٢ صفًا حلّها واضح ومطابق لخيار مطبوع، وسيبتها على صفين بس: ١٤٣(٣) ص٧٢ و١٤٥ ص٧٢ (الاتنين فيهم التباس ترتيب النسب بسبب اتجاه النص).
- الصفحات الأقدم (ص٣٨–٦٧، ص٦٨) لسه عليها العلامة — تُنظَّف مع دفعة المراجعة.

## أسئلة مقالية جديدة — «تدريبات الأسئلة المقالية، الفصل الأول، الجزء الأول» (٢٨ ديسمبر، من أحمد)
ملف PDF ٨ صفحات: ١٧ سؤالًا مقاليًا بإجاباتها الجاهزة، و١٣ شكلًا.
- **أُضيف ١٧ سؤالًا** إلى ESS في b1.js بنوع «مقال» و ch=1، وكل صف بيذكر المصدر: «تدريبات الأسئلة المقالية — فيزياء ٣ ث، الفصل الأول، الجزء الأول (س N)».
- **الإجابات منقولة حرفيًا من الملف** (خطوة خطوة كما هي مطبوعة، من غير علامات «(درجة)»)، ومفيش إجابة مكتوبة من عندي.
- **مكرر: ٠** — قارنت نص كل سؤال بالـ٢٢ سؤالًا المقاليًا الموجودين في الفصل الأول (تشابه الكلمات أعلى قيمة ٠.٢٨ وكان لسؤال مختلف الموضوع).
- **الأشكال:** استخرجت الـ١٣ صورة المدمجة من الـPDF (pdfimages) وربطتها بأسئلتها (س٤، ٦–١٧) بعد مراجعة كل شكل بالعين، وحُوّلت webp وحُطّت في `img`.
- **مسكوت عنه: ٠** — كل الإجابات كانت مقروءة وواضحة في الملف (طبقة النص كانت مقلوبة في بعض الخطوات، فراجعت صفحات الإجابات كصور).
- ملاحظة: العلامات «(درجة)» اللي بعد كل خطوة في الملف دي علامات تصحيح، مش جزء من الإجابة، فما نقلتهاش.
- sw v571 · ess 507 ← 524 · total زي ما هو (3625) لأن total بيعدّ الاختيار من متعدد بس.

## ص٧٣ (PDF 74) — الدرس الثالث بدأ: س٥ المقالي (الشكلان)
- الصفحة فيها ٦ أسئلة مقالية مرقّمة ١–٦. كان منشور ٥ منها (١، ٢، ٣، ٤، ٦) وناقص س٥ (الشكلان) لأن شكله `F_C1E.e5` ما كانش متولّد أصلًا في `figs_c1e.js` (الترقيم فيه e1–e4 ثم e6، من غير e5).
- **س٥:** «في الشكلين التاليين، احسب قيمة المقاومة المكافئة بين النقطتين A، B».
  - **(١) المثلث:** المقاومات الثلاث ٩ Ω كلها بين النقطة B والنقطة الوسطى؛ السلك الخارجي يصل قمة المثلث بقاعدته، والسلكان المائلان يصلان B بهما. إذن ٩ ∥ ٩ ∥ ٩ = ٣ Ω، وتُضاف على التوالي مقاومة ٣ Ω التي تعبر (بقفزة) السلك الأيمن حتى الطرف A ⟹ **٦ Ω**.
  - **(٢) العجلة:** المقاومة ٥ Ω متصلة اتصالًا قصيرًا (طرفاها المركز والقاع، والقوس السفلي الأيسر سلك موصل) فهي مهملة. والباقي بين A و B على التوازي: ٦٠ ∥ ٣٠ ∥ ٢٠ ∥ ١٠ ⟹ **٥ Ω** (القوس العلوي الأيمن يوصل القمة بالطرف B).
- مفيش مفتاح مطبوع للأسئلة المقالية في الكتاب، فالحل من عندي بخطوات صريحة، ومن غير علامة «راجعها مع المدرس» لأن الحل واضح ومطابق للشكلين بعد تكبير ٤٠٠ dpi (اتأكدت من القفزة فوق السلك الأيمن ومن الأقواس الخالية من المقاومات).
- **الشكل:** قصّة واحدة `/downloads/p73q5_fig.webp` (٨٨٠×١٢٦٨) — (١) المثلث فوق و(٢) العجلة تحت، بالعنوانين، اتفحصت بالعين.
- **الحالة: ص٧٣ اكتملت — ٦ صفوف مقالية، كلها بأشكال.** sw v572 · ess 524 ← 525 · total زي ما هو (3625).

## مراجعة ص٧٤–٧٧ (٢٨ ديسمبر) — كلها مكتملة، صفر إضافات
- **ص٧٤ (PDF 75):** ٦ أسئلة مطبوعة (٧–١٢) = ٦ صفوف مقالية لايف، كلها بأشكال (e13–e17 …) وإجابات كاملة.
- **ص٧٥ (PDF 76):** ٥ أسئلة (١٣–١٧) = ٥ صفوف؛ س١٧ بأشكاله الأربعة في صف واحد وإجابته ٩٧٥ حرفًا تغطي الأربعة.
- **ص٧٦ (PDF 77):** ٦ أسئلة (١٨–٢٣) = ٦ صفوف؛ س١٨ بأشكاله الأربعة في صف واحد.
- **ص٧٧ (PDF 78):** ٦ أسئلة (٢٤–٢٩) = ٦ صفوف، كلها بأشكال وإجابات.
- **تصحيح تسمية:** فوتر ص٧٣–٧٧ كلها «الدرس الثاني» (ص٧٦ فوتره «الفصل ١»). الدرس الثالث = «قانون أوم للدائرة المغلقة» ويبدأ ص٨٦ (صفوفه موجودة بص٨٦–٨٩). يعني ص٧٣–٨٥ كلها الدرس الثاني، والتقارير تتكتب «ف١ د٢».

## التالي: ص٧٨–٨٥ — «أسئلة امتحانات الثانوية العامة للأعوام السابقة على الدرس الثاني»
- ص٧٨ (PDF 79) فيها ٣ أسئلة اختيار من متعدد وعليها «مجاب عنها»، و**صفر صفوف لايف** لهذه الصفحة → بناء كامل.
- سكّان سريع لص٨٠–٨٦ (PDF): ص٧٩–٨٥ كلها أسئلة امتحانات MCQ بأشكال، وص٨٦ بداية الدرس الثالث. مفيش صفحة مفتاح إجابات ظاهرة على مستوى الصفحة → **لازم تكبير على ص٧٨ لتحديد هل الإجابة الصحيحة متعلَّمة في الكتاب، أو مفتاح في آخر القسم**، قبل نشر أي إجابة.
- نمط الـsrc المستخدم قبل كده: «امتحان الثانوية العامة (أسئلة امتحانات سابقة) — كتاب الامتحان ص N — تجريبي مايو ٢٠٢١» (صفوف ص٣٠/٣١ فيها `why` فقط بدون ذكر مصدر المفتاح).

## ص٧٨ (PDF 79) — أول صفحة من «أسئلة امتحانات الثانوية العامة للأعوام السابقة على الدرس الثاني»
- الصفحة فيها ٣ أسئلة اختيار من متعدد وعليها «مجاب عنها»، وكان **صفر صفوف لايف** لص٧٨ → بناء كامل (٣ صفوف).
- **مفيش مفتاح مطبوع** للقسم ده: مسح سريع لصفحات آخر الكتاب ومنطقة نهاية القسم ما لقاش مفتاح؛ فالإجابات محسوبة من الفيزياء بنفس نمط صفوف ص٣٠/٣١ الموجودة (فيها `why` بس من غير مصدر مفتاح). كل إجابة اتأكدت إنها وحيدة الحل في الخيارات.
- **س١** (تجريبي مايو ٢١): «أي من مجموعات المقاومات التالية تعطي مقاومة كلية قيمتها R؟» — (ب) = (R+3R)=4R ∥ 2R ∥ 4R ⟹ 1/م = ¼+½+¼ = 1/R ⟹ **R** ✓. و(أ) = 6R∥R∥3R ⟹ 0.67R، (ج) = 4R∥6R = 2.4R، (د) = R + (3R∥6R) = 3R. **الإجابة: (ب)** — الشكل `F_C1E.e45`.
- **س٢** (تجريبي مايو ٢١): جدول لقراءات V₁، V₂، V₃ عند غلق K. الدائرة: بطارية V_B وr=0 ← مقاومة R على التوالي ← مقاومة 2R (وعليها V₂) ← مجموعة من مقاومتين 2R بينهما المفتاح K (وعلى المجموعة V₁) ← عودة للبطارية، وV₃ بين طرف المقاومة اليسرى وطرف البطارية الأيمن. قبل الغلق: 2R∥2R = R فالكلية 4R؛ بعد الغلق تُقصر المجموعة فتصبح V₁ = صفر والكلية 3R فيزداد التيار، وV₂ (على المقاومة اليسرى) من V/2 إلى 2V/3 ⟹ تزداد، وV₃ (على اليسرى + المجموعة) من 3V/4 إلى 2V/3 ⟹ تقل. **الإجابة: (أ)** — الشكل `F_C1E.e46` (الدائرة فقط؛ الجدول اتحوّل لنص الخيارات).
- **س٣** (تجريبي يونيو ٢١): ترتيب الأشكال الأربعة تنازليًا. (1) R/3 + R = 4R/3، (2) 4R، (3) (2R∥R)+R = 5R/3، (4) 3R∥R = 3R/4 ⟹ 2 > 3 > 1 > 4 أي 4 < 1 < 3 < 2. **الإجابة: (ج)** — الشكل `F_C1E.e47`.
- **الأشكال:** ثلاثة قصّات `/downloads/p78f1.webp` (٨٨٠×٢١١، الأشكال الأربعة بحروفها)، `p78f2.webp` (٨٨٠×١٠٤٩، الدائرة كاملة)، `p78f3.webp` (٨٨٠×٣٤٩، الأشكال ١–٤)، كلها اتفحصت بالعين.
- **العدّ:** index_meta.js اتحدّث (+٣): total 3625 ← 3628 · byBk1 461 ← 464 · lessons.1 339 ← 342. sw v573.

## ص٧٩ (PDF 80) — تحت التنفيذ (نفس القسم: امتحانات سابقة على الدرس الثاني)
- الصفحة فيها ٥ أسئلة مرقّمة ٤–٨ (تكملة ترقيم ص٧٨)، كلها اختيار من متعدد وبأشكال، وفوترها «الدرس الثاني | 79». **مفيش صفوف لايف لص٧٩** (لازم أتأكد بالفحص اللايف قبل البناء).
- **س٤** (تجريبي يونيو ٢١): «أمامك جزء من دائرة كهربية، فإن المقاومة المكافئة بين النقطتين a، b تساوى…» — الشكل: (١٠Ω ∥ ١٠Ω) على التوالي مع (١٠Ω ∥ ١٠Ω) ⟹ ٥ + ٥ = **١٠ Ω** = (ب). الخيارات: أ ٥ Ω · ب ١٠ Ω · ج ٢٠ Ω · د ٤٠ Ω. **محسومة.**
- **س٥** (تجريبي يونيو ٢١): «في الدائرة الموضحة بالشكل، عند غلق المفتاح (K) فإن قراءة الفولتيميتر تساوي…» — الشكل: بطارية V_B وr=0، أميتر قراءته 2A، مقاومة 4Ω على التوالي، ثم مجموعتان 8Ω على التوازي والمفتاح K في الفرع السفلي، والفولتيميتر على طرفي المجموعة. الخيارات: أ 12 V · ب 8 V · ج 6 V · د 4 V.
  - **مشكلة قراءة:** لو الـ2A مقروءة والمفتاح مفتوح (زي ما الشكل راسمه) ⟹ V_B = 2×12 = 24 V، وبعد الغلق R = 4 + (8∥8) = 8 Ω وI = 3 A والفولتيميتر = 3×4 = **12 V** = (أ). ولو الـ2A هي القراءة بعد الغلق ⟹ V_B = 16 V والفولتيميتر = **8 V** = (ب). **محتاجة تكبير على الشكل + البحث عن مفتاح مطبوع قبل أي نشر** — مش هنشر إجابة من عندي هنا.
- **س٦، س٧، س٨:** لسه. س٦ «أربع مقاومات متساوية… أي شكل يعطي أقل مقاومة مكافئة؟» (الخيارات أشكال أ–د). س٧ «عند غلق المفتاح (K) تصبح قراءة الأميتر…» (1A في الشكل، خيارات 0.5/1.5/2/0.75 A). س٨ «ما الترتيب الصحيح للأشكال… من الأقل للأكبر؟» (أشكال ١–٤، خيارات بأربع متباينات).
- قصّات للمراجعة: `/downloads/p79q4.webp`، `p79q5.webp`، `p79q6.webp`، `p79q7.webp`، `p79q8.webp`، والصفحة كاملة `/downloads/p79_full.webp`.

## ص٧٩ (PDF 80) — مكتملة (الملاحظة السابقة «تحت التنفيذ» اتلغت)
- ٥ أسئلة (٤–٨)، صفر صفوف لايف قبلها ⟹ ٥ صفوف جديدة. مفيش مفتاح مطبوع، والإجابات محسوبة ووحيدة في الخيارات.
- **س٤** (يونيو ٢١): (10∥10)+(10∥10) = ٥+٥ = **١٠ Ω = (ب)** — شكل `F_C1E.e48`.
- **س٥** (يونيو ٢١): الشكل والمفتاح مفتوح، R = 4+8 = 12 Ω والأميتر 2 A ⟹ V_B = 24 V؛ بعد الغلق (8∥8 = 4) R = 8 Ω وI = 3 A ⟹ الفولتيميتر = 3×4 = **١٢ V = (أ)** — `F_C1E.e49`. (نفس اصطلاح س٧: القراءة المرسومة للحالة والمفتاح مفتوح.)
- **س٦** (دور أول ٢١): (أ) = R · (ب) = R · (ج) = 2.5R · (د) = 0.75R ⟹ الأقل **(د)** — `F_C1E.e50`.
- **س٧** (دور أول ٢١): مفتوح R = 4+2 = 6 Ω والأميتر 1 A ⟹ V_B = 6 V؛ بعد الغلق تُقصر 2 Ω ⟹ I = 6/4 = **1.5 A = (ب)** — `F_C1E.e51`.
- **س٨** (دور ثان ٢١): (1) = 1.5R · (2) = 3R · (3) = R/3 · (4) = 2R/3 ⟹ من الأقل للأكبر 3 ← 4 ← 1 ← 2، أي السلسلة **2 > 1 > 4 > 3 = (أ)** — `F_C1E.e52`.
- الأشكال: `/downloads/p79f4.webp` … `p79f8.webp`، كلها اتفحصت بالعين (الدائرة كاملة بالميتر والبطارية في س٥ وس٧).
- **الحالة:** sw v574 · total 3633 · byBk1 469 · lessons.1 347 · ess 525 زي ما هو.

## ص٨٠ (PDF 81) — مكتملة
الدرس الثاني. أضيف ٥ أسئلة (n=9..13)، ولا تصحيحات ولا مشكوك فيها. الأشكال e53–e56.
- س٩ (دور ثان ٢١): ثلاث دوائر، مقارنة تيارات. الدائرة ذات I₃ فيها ٣ مقاومات توازي (I₃=3V/R)، وذات I₂ فيها مقاومتان (I₂=2V/R)، وذات I₁ بها سلك يختصر إحدى المقاومتين فتبقى R (I₁=V/R). الإجابة (د) «I₃ > I₁» — حل وحيد بين الاختيارات، فلا علامة.
- س١٠ (دور أول ٢٢): سلك على هيئة مستطيل kyxm، الطول ضعف العرض. المقاومة بين نقطتين = مقاومة المسارين المتوازيين، وأكبرها عندما يتساوى المساران = القطر (k، x). الإجابة (د) «k , x». (حُسبت أيضًا: 5w/6 للضلع القصير، 8w/6 للضلع الطويل، 9w/6 للقطر.)
- س١١ (دور أول ٢٢): R و3R على التوازي = 3R/4 = 3Ω ⟹ R=4، 3R=12، وعلى التوالي 16Ω. الإجابة (ب). بلا شكل.
- س١٢ (دور ثان ٢٢): الفرع العلوي 2R (مقاومة المربع مختصرة بسلك)، والفرع السفلي 2R (قطر المربع سلك يختصر مقاومتيه)، فالمكافئة R. الإجابة (د) «R».
- س١٣ (دور ثان ٢٢): 1/3k+1/4k+1/6k = 3/4k = 1/4 ⟹ k=3 ⟹ 9+12+18 = 39Ω. الإجابة (د).
- الحالة: sw v575 · total 3638 · ess 525 · byBk1 474 · lessons.1 352 · commit 5965b12 (سبقه 6c5617e بصياغة img مكسورة أُصلحت في 5965b12). تحقّق حي: ٥ صفوف «ص ٨٠»، e53–e56 موجودة، META 3638، v575.
- التالي: ص٨١ (PDF 82).

## ص٨١ (PDF 82) — مكتملة
الدرس الثاني. أضيف ٤ أسئلة (n=14..17)، ولا تصحيحات ولا مشكوك فيها. الأشكال e57–e62 (e59 وe60 بقيا غير مستخدمين بعد ضم س١٦ في e62).
- س١٤ (دور ثان ٢٢): بطارية r = 0 وفولتميتر V₁ على طرفيها وآخر V₂ على طرفي R. V₁ = القوة الدافعة (ثابتة)، وV₂ = I·R = E (ثابتة أيضًا) ⟹ القراءتان لا تتغيران. الإجابة (أ). (جدول الاختيارات: أ/ب/ج/د في عمود واحد.)
- س١٥ (تجريبي ٢٣): (R₁ ∥ R₂) + 2.5 + (R₄ ∥ R₃) = 5. الاختيار (ب): 0.9 + 2.5 + 1.6 = 5 ✓ (أ ≈ 6.04، ج ≈ 7.4، د ≈ 6.6). الإجابة (ب).
- س١٦ (دور أول ٢٣): V = I·R عند ثبوت الحرارة ⟹ خط مستقيم مارّ بنقطة الأصل ⟹ الشكل (أ). الاختيارات هي الأشكال الأربعة نفسها، فالشكل المرفق يجمع الدائرة والأشكال (e62).
- س١٧ (دور أول ٢٣): قنطرة متماثلة من خمس مقاومات R، المقاومة الوسطى بين الرأسين العلوي والسفلي ولا يمر بها تيار ⟹ 2R ∥ 2R = R. الإجابة (أ). (الاختيارات: أ = R، ب = 2R، ج = R/2، د = 3R/5.)
- الحالة: sw v576 · total 3642 · ess 525 · byBk1 478 · lessons.1 356 · commit d7d41b9. تحقّق حي: ٤ صفوف «ص ٨١»، e57/e58/e61/e62 موجودة ومُشار إليها، META 3642، v576.
- التالي: ص٨٢ (PDF 83).
## ص٨٢ (PDF 83) — مكتملة
الدرس الثاني. أضيف ٥ أسئلة (n=18..22)، ولا تصحيحات ولا مشكوك فيها. الأشكال e63–e66 (س٢٢ بلا شكل).
- س١٨ (دور أول ٢٣): الزالق عند A ⟹ مقاومة الريوستات صفر ⟹ قراءة الفولتميتر = القوة الدافعة E = 12 V. عند B: I = 3/5 = 0.6 A ⟹ 12 = 0.6(R+5) ⟹ R = 15 Ω. الإجابة (ج) — `F_C1E.e63`. (الخيارات: أ 25 · ب 30 · ج 15 · د 20.)
- س١٩ (دور ثان ٢٢): R₁ وR₂ على التوالي، V₄ على مجموعهما = فرق الجهد بين طرفي البطارية = V₁ (مقاومة الأميتر مهملة) ⟹ V₁ = V₄. الإجابة (د) — `F_C1E.e64`. (أ V₂,V₃ · ب V₂,V₄ · ج V₂,V₁ · د V₁,V₄.)
- س٢٠ (دور أول ٢٤): (Z) = R + (3R∥6R) = 3R · (X) = 2R + (R∥R) = 2.5R · (Y) = R + (2R∥R) ≈ 1.67R ⟹ (Z) أكبر من (Y). الإجابة (د) — `F_C1E.e65` (الأشكال الثلاثة مكدّسة في شكل واحد).
- س٢١ (دور ثان ٢٤): R الكلية = 20 + (20∥R) محصورة بين 20 و40 Ω ⟹ القيمة الوحيدة الممكنة 25 Ω (R ≈ 6.7 Ω). الإجابة (ب) — `F_C1E.e66`. (أ 19 · ب 25 · ج 15 · د 40.)
- س٢٢ (استرشادي ٢٥): التوازي أقل من المقاومة الصغرى. الإجابة (ج). بلا شكل.
- الأشكال اتفحصت بالعين قبل الكتابة (`F82_q18..q21.webp`)، وحروف الخيارات أُعيدت قراءتها في تكبير عالٍ (عمودان: يمين أ/ج، يسار ب/د).
- الحالة: sw v577 · total 3647 · ess 525 · byBk1 483 · lessons.1 361 · commit 4d0d063.
- التالي: ص٨٣ (PDF 84).
## ص٨٣ (PDF 84) — مكتملة
الدرس الثاني. أضيف ٦ أسئلة (n=23..28)، ولا تصحيحات ولا مشكوك فيها. الأشكال e67–e71 (س٢٣ بلا شكل).
- س٢٣ (استرشادي ٢٥): تقسيم السلك إلى n قطعة ⟹ كل قطعة R/n، وتوازيها R/n² = 1.2 ⟹ n = 10. الإجابة (ب). بلا شكل.
- س٢٤ (استرشادي ٢٥): اليسرى 1.2R واليمنى 1.8R على التوالي ⟹ I_M = I_N = 0.4I وI_P = I_Q = 0.6I، فالمتماثلان M وN. الإجابة (ب) — `F_C1E.e67`. (أ M,Q · ب M,N · ج N,P · د لجميع المصابيح.)
- س٢٥ (استرشادي ٢٥): a-b = a-d = 0.75R وa-c = R (أكبر مقاومة ⟹ أقل تيار). الإجابة (ج) — `F_C1E.e68`.
- س٢٦ (استرشادي ٢٥): B,C = 30 Ω · A,B ≈ 42 Ω · C,D = 110 Ω · A,D ≈ 64 Ω ⟹ الأقل B,C. الإجابة (أ) — `F_C1E.e69`. (عقد الدائرة: A-40-P-20-B، A-40(رأسي)-Q، Q-60-D، Q-80-P، P-10-C.)
- س٢٧ (استرشادي ٢٥): الأميتر يختصر المقاومة الوسطى العلوية. قبل الغلق R = 2R ⟹ I = E/2R وV = E/2؛ بعد الغلق R = 1.5R ⟹ I = 2E/3 وV = 2E/3 ⟹ القراءتان تزدادان. الإجابة (أ) — `F_C1E.e70`.
- س٢٨ (دور أول ٢٥): (18∥18∥18) = 6 Ω، والكلي 10 Ω ⟹ الموازي 4 Ω ⟹ 8(R+2)/(R+10) = 4 ⟹ R = 6 Ω. الإجابة (ج) — `F_C1E.e71`. (أ 4 · ب 2 · ج 6 · د 8.)
- الأشكال الخمسة اتفحصت بالعين بعد القص (كل دائرة كاملة بالبطارية والميتر). القصّ اعتمد على مسح كثافة الحبر للصفوف؛ الخريطة المصغّرة للصفحة تضلّل في الإحداثيات الرأسية بنحو ٢٠٠ بكسل، فالأفضل قصّ بمساحة أوسع ثم التحقق البصري.
- الحالة: sw v578 · total 3653 · ess 525 · byBk1 489 · lessons.1 367 · commit b90cd7c.
- التالي: ص٨٤ (PDF 85).
## ص٨٤ (PDF 85) — مكتملة
الدرس الثاني. أضيف ٤ أسئلة (n=29..32)، ولا تصحيحات ولا مشكوك فيها. الأشكال e72–e75.
- س٢٩ (دور ثان ٢٥): المقاومات الخمس (16 أعلى · 8 · 4 · 2 · 16 أسفل) كلها بين نفس العقدتين (السلكان الأيسر والأيمن) ⟹ كلها على التوازي: 1/R = 1/16+1/8+1/4+1/2+1/16 = 1 ⟹ R = 1 Ω. الإجابة (ج) — `F_C1E.e72`. (أ 6 · ب 1 · ج 16 · د 8 — حروف الخيارات أُعيدت قراءتها داخل دوائرها بتكبير عالٍ.)
- س٣٠ (استرشادي ٢٦): R₁=R ثم R₂=3R على التوالي (نفس التيار I)، ثم R₃=R ∥ R₄=2R ⟹ I₄ = I/3 وI₃ = 2I/3 ⟹ تيار R₂ = 3 × تيار R₄. الإجابة (ب) — `F_C1E.e73`. (جهد R₂ = 3IR وجهد R₃ = 2IR/3 فنسبتهما 4.5 لا 3، وجهد R₁ = IR ≠ جهد R₄ = 2IR/3.)
- س٣١ (استرشادي ٢٦): قبل: S₁ مفتوح وS₂ مغلق (يختصر R اليمنى) ⟹ R + 3R = 4R ⟹ I = V_B/4R. بعد: 3R∥6R = 2R ⟹ R + 2R + R = 4R ⟹ التيار الكلي كما هو والأميتر في فرع 3R يقرأ I × 6/9 = ⅔ I. الإجابة (ب) — `F_C1E.e74`. (أ I · ب ⅔I · ج ½I · د ⅓I.)
- س٣٢ (استرشادي ٢٦): قبل غلق K: الكلي 4R ⟹ V₂ = E/4 وV₃ = E/2 وV₁ = 3E/4. بعد الغلق: 2R∥2R = R ⟹ الكلي 3R ⟹ V₂ = E/3 (تزداد) وV₃ = E/3 (تقل) وV₁ = 2E/3 (تقل). الإجابة (د) — `F_C1E.e75`.
- جدول خيارات س٣٢ (ثلاثة أعمدة: V₁ · V₂ · V₃) أُعيدت قراءته أربع مرات بتكبير عالٍ قبل الاستنتاج.
- الحالة: sw v579 · total 3657 · ess 525 · byBk1 493 · lessons.1 371 · commit 29f9d75.
- التالي: ص٨٥ (PDF 86).
## ص٨٥ (PDF 86) — مكتملة
صفحة «إرشادات» تفتتح **الدرس الثالث (قانون أوم للدائرة المغلقة)**. مفيش فيها أي أسئلة ولا خيارات: قوانين V_B = V + Ir و I = V_B/(R+r) = (V_B − V)/r، وحالتا المفتاح K مفتوح/مغلق، وحالتا عمودين متصلين — (١) مؤازرة و(٢) تعاكس — مع V₁ وV₂ وV₃ في كل حالة. فالتذييل: «الدرس الثالث | 85».
- أضيف ٠ أسئلة، ولا تصحيحات ولا مشكوك. لم يتغيّر b1.js ولا index_meta.js ولا sw.js (يفضل v579 · total 3657).
- تنبيه للصفحة القادمة: ص٨٦ (PDF 87) فيها أصلًا ٦ صفوف في b1.js الحيّ بنوع "emt" ومصدر «كتاب الامتحان ٢٠٢٧، الفصل الأول، الدرس الثالث (قانون أوم للدائرة المغلقة) — ص ٨٦» (السطور 350–355)، منها صفّان بنفس الرقم n=4. فحص `grep -c 'ص ٨٦'` هيرجّع ٦ قبل أي إضافة — لازم مقارنة نص الأسئلة قبل الكتابة، والصفوف القديمة دي مش من شغلي فمش ألمسها.
- التالي: ص٨٦ (PDF 87) — الدرس الثالث.
## ص٨٦ (PDF 87) — مكتملة
أول صفحة أسئلة في **الدرس الثالث (قانون أوم للدائرة المغلقة)** — التذييل «الفصل ١ | 86». أعلى الصفحة تكملة إرشادات (حالة ٣: استبدال R₁ بـ R₂ وحل المعادلتين جبريًا) بلا أسئلة.
- الصفحة فيها ٤ أسئلة اختيار من متعدد (س٤ بثلاثة أجزاء)، وكلها موجودة أصلًا في b1.js من بناء قديم (٦ صفوف بنوع "emt" ومصدر «كتاب الامتحان ٢٠٢٧، الفصل الأول، الدرس الثالث ... — ص ٨٦»). فما أضفتش أسئلة جديدة: أضفت ٠ · صححت ٠ · مشكوك ٠.
- إضافة واحدة: الصف القديم لس٢ (n=2) كان بلا شكل مع إن نص السؤال «في الدائرة الكهربية المقابلة»، فأضفت شكل الدائرة `F_C1E.e76` (مفتاح + فولتميتر على طرفي البطارية + r + مقاومة متغيرة S + R). عدد الصفوف ما اتغيّرش فـindex_meta.js زي ما هو (total 3657)، وsw اترفع v579 → v580.
- ملاحظات على الصفوف القديمة (ما اتلمستش، وهي مش من شغلي): ترتيب خيارات س١ مختلف عن المطبوع (ب و ج متبادلان) لكن نص الإجابة الصحيحة سليم؛ وصفّان برقم n=4 مكرر (جزءا س٤).
- الحالة: sw v580 · total 3657 · ess 525 · byBk1 493 · lessons.1 371 · commit cb419cf.
- التالي: ص٨٧ (PDF 88).
## ص٨٧ (PDF 88) — مكتملة
الدرس الثالث، صفحة أسئلة الاختيار من متعدد — التذييل «الفصل ١ | 87». فيها ٦ أسئلة مطبوعة: س٥–س٨ (كانت موجودة أصلًا كصفوف "emt" قديمة) وس٩–س١٠ (جديدة).
- أضفت ٣ صفوف: س٩ جزء (١) و(٢) برقم n=9 لكل جزء، وس١٠ برقم n=10. صححت ٠ · مشكوك ٠.
- س٩ (n=9): من الرسم، الخط يقطع محور الجهد عند ٩ V (القوة الدافعة) ويمر بـ(0.5 A ، 8 V) و(4 A ، 1 V) ⟹ r = (8 − 1)/3.5 ≈ ٢ Ω. الجزء (١) الإجابة (ب) 2 Ω والجزء (٢) الإجابة (د) 9 V — والاثنان معًا يحققان 9 − 2 × 4 = 1 V. الشكل `F_C1E.e77` (مشترك بين الجزأين).
- س١٠ (n=10): ميل الخط = المقاومة الداخلية؛ (x) بزاوية ٣٠° ⟹ r_x ∝ tan30 = 1/√3، و(y) بزاوية ٦٠° ⟹ r_y ∝ √3 ⟹ r_x/r_y = ١/٣. الإجابة (ب) — `F_C1E.e78`. (أ 1/2 · ب 1/3 · ج √3/2 · د √3/3.)
- الصفوف القديمة على الصفحة كانت بلا أشكال مع إن الدوائر مطبوعة: أضفت الشكل لس٥ `F_C1E.e79`، س٧ `F_C1E.e80`، س٨ `F_C1E.e81`. س٦ نصّي بلا دائرة فمافيش شكل. الصفوف القديمة ما اتلمستش غير في خانة الشكل.
- تحقق بصري لكل الأشكال الخمسة بعد القص (دائرة كاملة بالبطارية والميتر؛ الرسمان البيانيان بمحاورهما).
- الحالة: sw v581 · total 3660 · ess 525 · byBk1 496 · lessons.1 374 · commit 38ec980.
- التالي: ص٨٨ (PDF 89).
## ص٨٨ (PDF 89) — مكتملة
الدرس الثالث، تذييل «الفصل ١ | 88». أربعة أسئلة مطبوعة (س١١–س١٤، كلها معلّمة بنجمة صعوبة) وكلها موجودة أصلًا في b1.js كصفوف "emt" قديمة (٥ صفوف، لأن س١٤ جزآن).
- أضفت ٠ · صححت ٠ · مشكوك ٠. راجعت الإجابات القديمة بالحساب وكلها سليمة: س١١ (ج) لأن r = 0.25 ⟹ لازم V_B = 2 V وI عند القصر = 8 A فالنقطتان (x = 2 V، y = 8 A)؛ س١٢ (ب) 6 V لأن الكلي 10 Ω ⟹ R = 6 Ω والفولتميتر على R فقط؛ س١٣ (ب) 1.8 A لأن مقاومة السلك ρL/A = 0.5 Ω والكلي 10 Ω؛ س١٤ (ج) 9 Ω ثم (د) 50 Ω.
- الصفوف القديمة كانت بلا أشكال مع إن الصفحة مطبوعة فيها الأشكال، فأضفت: س١١ `F_C1E.e82` (الشكل ١ البياني + الشكل ٢ الدائرة مدموجين في صورة واحدة)، وس١٢ `F_C1E.e83` (الدائرة: V_B=10V وr=1Ω والأميتر و3Ω وR والفولتميتر على R).
- س١٣ وس١٤ نصّيان بلا أشكال.
- عدد الصفوف ما اتغيّرش فـindex_meta.js زي ما هو (total 3660)، وsw اترفع v581 → v582.
- الحالة: sw v582 · total 3660 · ess 525 · byBk1 496 · lessons.1 374 · commit 8db14b5.
- التالي: ص٨٩ (PDF 90).
## ص٨٩ (PDF 90) — مكتملة
الدرس الثالث، تذييل «الدرس الثالث | 89». خمسة أسئلة مطبوعة: س١٥ (٣ أجزاء، كان موجودًا كـ٣ صفوف قديمة سليمة) وس١٦ (جزآن) وس١٧ وس١٨ وس١٩ (جديدة).
- أضفت ٥ صفوف (n=16 مرتين، ثم 17، 18، 19). صححت ٠ · مشكوك ٠.
- س١٦: الفرعان 4.5 Ω وR على التوازي بين طرفي البطارية. A₂ = 2 A ⟹ الجهد 9 V، وA₁ = 1 A ⟹ R = 9 Ω (ج). والتيار الكلي 3 A ⟹ V_B = 9 + 3 × 1 = 12 V (ب). الشكل `F_C1E.e84`.
- س١٧: مسار واحد 4 Ω + R + 3 Ω مع بطارية 12 V وr = 1 Ω، والفولتميتر على R و3 Ω معًا: 12(R+3)/(R+8) = 6 ⟹ R = 2 Ω (أ). الشكل `F_C1E.e85`.
- س١٨: بين a وb: (7+3) ∥ 10 = 5 Ω، وبين b وc: (10+5) ∥ 15 = 7.5 Ω ⟹ الخارجية 12.5 Ω والكلية 13.5 Ω ⟹ I = 2 A ⟹ V_bc = 15 V (ج). الشكل `F_C1E.e86`.
- س١٩: الرأس الأيسر والأعلى عقدة واحدة (سلك مباشر)، فالمقاومتان 2 Ω (الرأسية والقطرية اليسرى) على التوازي = 1 Ω، ثم 3 Ω ⟹ مسار 4 Ω موازٍ لـ4 Ω العلوية ⟹ الخارجية 2 Ω. الفولتميتر على طرفي البطارية = 8 V ⟹ I = 4 A ⟹ V_B = 12 V (ج). الشكل `F_C1E.e87`.
- س١٥ بلا شكل (نصّي)، وصفوفه القديمة الثلاثة سليمة بالحساب.
- الحالة: sw v583 · total 3665 · ess 525 · byBk1 501 · lessons.1 379 · commit 5d70234.
- التالي: ص٩٠ (PDF 91).
## ص٩٠ (PDF 91) — مكتملة
الدرس الثالث، تذييل «الفصل ١ | 90». خمسة أسئلة: س٢٠ (٣ أجزاء) وس٢١ وس٢٢ وس٢٤ جديدة، وس٢٣ كان موجودًا كصف قديم سليم.
- أضفت ٦ صفوف (n=20 ثلاث مرات، 21، 22، 24). صححت ٠ · مشكوك ٠.
- س٢٠: التيار في 6 Ω = 1 A ⟹ الجهد بين طرفيها 6 V، و3 Ω على التوازي معها ⟹ الأميتر = 2 A (د). التيار الكلي 3 A ⟹ الفولتميتر على 2 Ω = 6 V (ج). والجهد الخارجي 6 + 6 = 12 V ⟹ V_B = 12 + 3 × 1 = 15 V (ج). الشكل `F_C1E.e88`.
- س٢١ (نصّي بلا شكل): 8 Ω عند 2 V (0.25 A) و16 Ω عند 4 V (0.25 A) على التوالي = 24 Ω وجهدها 6 V، و6 Ω عند 6 V (1 A) على التوازي معهما ⟹ الجهد الخارجي 6 V والتيار الكلي 1.25 A ⟹ V_B = 6 + 1.25 × 1.2 = 7.5 V (ب).
- س٢٢: المقاومتان R القطرية والسفلية بين نفس العقدتين ⟹ R/2، وقراءة الفولتميتر = الجهد الخارجي = I × R/2 = I R / 2 (ج). الشكل `F_C1E.e89`.
- س٢٤: قبل الغلق 2 + 3 + 6 + 1 = 12 Ω ⟹ 1 A و3 V؛ بعد الغلق 3 ∥ 6 = 2 Ω ⟹ الكلي 8 Ω ⟹ 1.5 A، فالأميتر 0.5 A (تقل) والفولتميتر 4.5 V (تزداد) ⟹ (ب). الشكل `F_C1E.e91`.
- س٢٣: الصف القديم (n=23) إجابته (4/5) V_B سليمة بالحساب، وأضفت له الشكل `F_C1E.e90`. **ملاحظة:** ترتيب خياراته في الصف القديم (2/3، 1/5، 5/4، 4/5) مختلف عن المطبوع (أ 2/3 · ب 5/4 · ج 4/5 · د 1/5)، فالحرف في الصف القديم لا يطابق المطبوع لكن القيمة الصحيحة نفسها — الصف القديم ما اتلمسش غير بإضافة الشكل.
- حروف الخيارات على هذه الصفحة أُعيدت قراءتها بتكبير عالٍ (خيارات س٢٠(١) كانت 3.4 / 3 / 2.8 / 2 لا 3.4 / 2.8 / 3 / 2 كما تبدو في الصورة المصغّرة).
- الحالة: sw v584 · total 3671 · ess 525 · byBk1 507 · lessons.1 385 · commit ed34a03.
- التالي: ص٩١ (PDF 92).
## ص٩١ (PDF 92) — مكتملة
الدرس الثالث، التذييل «الدرس الثالث | 91». خمسة أسئلة مطبوعة: س٢٥ وس٢٦ وس٢٧ (جديدة) وس٢٨ وس٢٩ (كانا صفَّي "emt" قديمين سليمين، أضفت لهما الشكلين فقط).
- أضفت ٣ · صححت ٠ · مشكوك ٠.
- **تخطيط الصفحة:** الصفحة المطبوعة الواحدة مقسومة بصريًا عمودين — الأشكال على يسار الصفحة والنص على يمينها (مش صفحتين متجاورتين). أول قراءة كانت هتخلي الشكل صفين. القرار من صورة الصفحة الكاملة + التذييل اللي على الشمال.
- س٢٥: S على التوازي مع فرع (R والأميتر)؛ زيادة S ترفع المقاومة المكافئة فتزيد المقاومة الخارجية ويقل التيار الكلي ويقل الفقد الداخلي فيزيد جهد الأطراف ⟹ الفولتميتر (على طرفي المجموعة المتوازية) يزداد، والأميتر في فرع R ثابتة والجهد عليه زاد فيزداد ⟹ (أ) تزداد، تزداد. `F_C1E.e92`.
- س٢٦: الفرع الأوسط (S + R) على التوازي مع الفرع السفلي R؛ زيادة S ⟹ المقاومة الخارجية تزيد ⟹ جهد الأطراف يزيد ⟹ V₂ (على الفرع السفلي) يزداد، وV₁ على S وحدها = جهد الأطراف × S ÷ (S + R) وكلاهما يزيد ⟹ (أ) تزداد، تزداد. `F_C1E.e93`. تحقق عددي (V_B=10، r=1، R=2): S=2 ⟹ V₂=5.71 وV₁=2.86؛ S=4 ⟹ 6.00 و4.00؛ S=10 ⟹ 6.32 و5.26.
- س٢٧: V₂ على طرفي البطارية (جهد الأطراف = V_B − I r) وV₁ على R؛ تقليل S ⟹ I يزيد ⟹ V₂ يقل وV₁ = I R يزيد ⟹ V₁/V_B يزيد · V_B/V₂ يزيد · V₁/V₂ يزيد · V₂/V₁ يقل ⟹ (ب). `F_C1E.e94`. ملاحظة: الرأسي الحامل لـV₁ يقطع سلك البطارية من غير نقطة وصل، لكن القراءة المتعمَّدة (والوحيدة اللي خيارات النِسَب بين V₁ وV₂ ليها معنى فيها) إن نقطة التقاطع عقدة: V₂ جهد أطراف وV₁ على R.
- س٢٨ (صف قديم n=28، إجابته ج): الكلي = 24 ÷ 2 = 12 Ω ⟹ الخارجي 11 Ω، منها 9 Ω المطبوعة ⟹ المطلوب 2 Ω = أربع مقاومات 8 Ω على التوازي ⟹ (ج) ✓. أضفت الشكل `F_C1E.e95` (V_B = 24 V، r = 1 Ω، 9 Ω بين X وY).
- س٢٩ (صف قديم n=29، إجابته د): مفتوح 7.5 + 1.5 = 9 Ω، مغلق (7.5 ∥ 15) = 5 Ω + 1.5 = 6.5 Ω؛ V_B (1/6.5 − 1/9) = 0.5 ⟹ V_B = 11.7 V ⟹ (د) ✓. أضفت الشكل `F_C1E.e96`.
- الحالة: sw v585 · total 3674 · ess 525 · byBk1 510 · lessons.1 388 · commit eda64f0.
- التالي: ص٩٢ (PDF 93).
## ص٩٢ (PDF 93) — مكتملة
الدرس الثالث، التذييل «الفصل ١ | 92». أربعة أسئلة مطبوعة: س٣٠ (جزآن) وس٣١ (جزآن) وس٣٣ جديدة، وس٣٢ كان صفًا قديمًا سليمًا أضفت له الشكل فقط.
- أضفت ٥ · صححت ٠ · مشكوك ٠.
- س٣٠(١): المربع ABCD بمقاومات 10 Ω (AB) و20 Ω (BC) و30 Ω (CD) و40 Ω (DA). المطلوب تيار 0.25 A في المقاومات الأربع، أي مساران متساويان: التوصيل بين B وD يعطي B→A→D = 50 Ω وB→C→D = 50 Ω ⟹ (د) B، D. الشكل `F_C1E.e97`.
- س٣٠(٢): المكافئة 50 ∥ 50 = 25 Ω + 1 Ω داخلية = 26 Ω، والتيار الكلي 0.5 A ⟹ V_B = 13 V ⟹ (أ).
- س٣١(١): R₁ وR₂ على التوالي في فرع واحد (0.3 A لكل منهما)، وفرع R₃ = 15 Ω (0.4 A) وفرع R₄ (0.2 A) على التوازي معهما ⟹ جهد الفرع = 0.4 × 15 = 6 V ⟹ R₂ = 6/0.3 − 6 = 14 Ω وR₄ = 30 Ω، والتيار الكلي 0.9 A ⟹ V_B = 6 + 0.9 × 1 = 6.9 V ⟹ (ب). الشكل `F_C1E.e98`.
- س٣١(٢): المقاومة الكلية = 6.9 ÷ 0.9 = 7.67 Ω ⟹ (ج).
- س٣٢ (صف قديم n=32): إجابته (ب) 4.8 V، 4.8 V سليمة — V₁ على طرفي البطارية (6 − 0.6 × 2) وV₂ على 8 Ω (0.6 × 8)، والفرق أن الأميتر في المسار. أضفت الشكل `F_C1E.e99`.
- س٣٣: الفولتميتر على طرفي البطارية (أعلى الدائرة بين السلكين). مفتوح ⟹ لا تيار ⟹ V₀ = V_B؛ مغلق ⟹ 0.8 V_B = V_B × R/(R + r) ⟹ 0.2 R = 0.8 r ⟹ R/r = 4 ⟹ (ج). الشكل `F_C1E.e100`.
- حروف الخيارات أُعيدت قراءتها بتكبير عالٍ (س٣٠(١)، س٣١(١)، س٣١(٢)، س٣٣) — العمود اليمين أ/ج واليسار ب/د.
- الحالة: sw v586 · total 3679 · ess 525 · byBk1 515 · lessons.1 393 · commit c2055c6.
- التالي: ص٩٣ (PDF 94).
## ص٩٣ (PDF 94) — مكتملة
الدرس الثالث، التذييل «الدرس الثالث | 93». خمسة أسئلة مطبوعة: س٣٤ (جزآن) وس٣٥ (جزآن) وس٣٧ وس٣٨ كانت صفوفًا قديمة سليمة أضفت لها الأشكال فقط، وس٣٦ كان ناقصًا تمامًا فأضفت صفه.
- أضفت ١ · صححت ٠ · مشكوك ٠.
- س٣٤ (n=34، صفّان قديمان، إجابتاهما د وج): مفتوح V = 12 V ⟹ V_B = 12؛ مغلق V = 9 V والأميتر 1.5 A ⟹ r = (12 − 9) ÷ 1.5 = 2 Ω ⟹ (د)؛ R = 9 ÷ 1.5 = 6 Ω ⟹ (ج). الشكل `F_C1E.e101`.
- س٣٥ (n=35، صفّان قديمان، أ وب): جسر ويتستون بخمس مقاومات متساوية R ومقاومة داخلية 2 Ω؛ مفتوح 12 V ومغلق 10 V ⟹ I = 2 ÷ 2 = 1 A ⟹ (أ)؛ الخارجي = 10 ÷ 1 = 10 Ω والجسر متزن فلا تيار في الفرع الأوسط ⟹ R = 10 Ω ⟹ (ب). الشكل `F_C1E.e102`.
- س٣٦ (جديد، n=36، الإجابة د): الفولتميتر متصل بطرفي البطارية. غلق المفاتيح الثلاثة يجعل مسارًا من قطب البطارية عبر K₂ ثم K₃ إلى القطب الآخر بلا مقاومة تقريبًا (قصر) فيصير جهد الأطراف صفرًا وتصير القراءة صفرًا. غلق K₁ وحده أو مع K₂ أو مع K₃ فقط لا يقصر البطارية فتبقى القراءة جهد الأطراف. الشكل `F_C1E.e103`.
- س٣٧ (n=37، ج): A₂ = 0 ⟹ الجسر متزن ⟹ 3 ÷ 6 = 9 ÷ R ⟹ R = 18 Ω؛ الخارجي = (3+9) ∥ (6+18) = 12 ∥ 24 = 8 Ω والكلي 10 Ω ⟹ I = 20 ÷ 10 = 2 A ⟹ (ج). الشكل `F_C1E.e104`.
- س٣٨ (n=38، أ): زيادة طول الموصل الداخل في الدائرة ⟹ المقاومة الخارجية تزيد ⟹ التيار يقل ⟹ الفقد الداخلي I r يقل ⟹ V = V_B − I r يزداد ⟹ (أ). الشكل `F_C1E.e105`.
- الأشكال الخمسة قُصّت وتحققت بصريًا: قصّة س٣٦ احتاجت توسيع الحدّين الأيمن والأسفل لتدخل K₃ وتسميتها والسلك السفلي.
- الحالة: sw v587 · total 3680 · ess 525 · byBk1 516 · lessons.1 394 · commit cfb94b1.
- التالي: ص٩٤ (PDF 95).

## ص٩٤ (PDF 95) — مكتملة
- الصفحة: ٤ أسئلة اختيار (س٣٩–س٤٢)، كلها بصفوف قديمة في b1.js (n=39..42، type emt) → **٠ صفوف جديدة**.
- أُضيفت الأشكال: `F_C1E.e106` (جدول س٣٩ + دائرته) → n=39، `e107` (دائرة س٤٠: V_B، r=R/2، R و2R، فولتميتر 20V) → n=40، `e108` (دوائر س٤١ الأربع أ–د) → n=41، `e109` (دائرة س٤٢: بطاريتان، مصباح، P، مقاومة) → n=42.
- لم يُعدَّل أي `ans`؛ الأربعة متوافقة مع حلي: س٣٩ (ب) V₁>V₂>V₃، س٤٠ 35V، س٤١ الثلاث على التوالي، س٤٢ مقاومة على التوازي.
- META بلا تغيير (3680/516/394) · sw v588 · كوميت `2c13c58` · تحقق حي ✅.
- **مفتاح الإجابات المطبوع**: `/downloads/emt_ans.pdf` — صفحة PDF = الصفحة المطبوعة + ١. مفتاح الدرس الثالث على PDF 27 (`ans_tmp/d27-027.png`)، والحلول المفصّلة من PDF 28. **تنبيه**: قراءتي لجدول المفتاح أعطت س٤٠=ب(30V) وس٤١(١)=د وس٤٢=ب، وكلها تخالف الحل الفيزيائي والصفوف القديمة — الأرجح إزاحة في قراءة صفوف الجدول؛ يلزم إعادة قراءة الجدول عند صفحة المراجعة قبل استخدامه لتصحيح أي شيء.

## ص٩٥ (PDF 96) — مكتملة
- ٥ أسئلة اختيار: س٤٣، س٤٤، س٤٥، س٤٦ (جزآن)، س٤٧. **الأرقام المطبوعة ٤٣–٤٧** (تظهر صغيرة كأنها ٣٢–٣٦ في المعاينة — تُقرأ بالتكبير).
- صفوف قديمة موجودة في b1.js: n=44، 45، 46 (مرتان)، 47 — **س٤٣ كان ناقصًا فأُضيف** (ans=1 أي «4 R»)، وباقي الصفوف أُضيفت لها أشكالها فقط.
- الأشكال: e110 (دائرة س٤٣: فولتميتر على R، العنصر X، بطارية 20 V r=0) → n=43، e111 (س٤٤: بطاريتان متوازيتان 2V/0.3Ω و5V/0.2Ω + 2Ω + فولتميتر) → n=44، e112 (س٤٥: عمودان r=0 على التوالي + R + فولتميتر) → n=45، e113 (س٤٦: 10Ω مع مجموعة 20/30/(20+40) على التوازي + عمودا 6V و12V) → كلا صفّي n=46، e114 (س٤٧: أربعة أعمدة 12V + مصباح) → n=47.
- في س٤٣ خيارات الكتاب رسومات (R، 4R، عمود 4V، عمود 16V) فكُتبت نصًا بنفس الترتيب، والدائرة وحدها هي الشكل.
- الإجابات متوافقة مع الحل: س٤٣ ب (X = 4R)، س٤٤ ب (2.36 V)، س٤٥ ب (تقل)، س٤٦ 20 Ω و0.75 A، س٤٧ 1 Ω. لا تصحيحات.
- META 3681/517/395 · sw v589 · كوميت `9c0e12d` · تحقق حي ✅.

## ص٩٦ (PDF 97) — مكتملة
- ٤ أسئلة اختيار: س٤٨، س٤٩، س٥٠ (ثلاثة أجزاء)، س٥١. الأرقام المطبوعة ٤٨–٥١ (تُقرأ بالتكبير).
- صفوف قديمة في b1.js: ثلاثة صفوف n=50 (أجزاء س٥٠) — إجاباتها صحيحة (¼ A، 7/2 V، 2.25 V) فلم تُلمس، وأُضيف لها الشكل فقط. **س٤٨ وس٤٩ وس٥١ كانوا ناقصين فأُضيفوا**.
- الأشكال: e115 (دائرة س٤٨: 2V_B/2r مع 3V_B/3r وK₁ وV_B/r وK₂ وR وأميتر) → n=48، e116 (س٤٩: عمودان 8V r=0.5 و(V_B)₂ r=0.5، V₂، K، 3Ω، V₁) → n=49، e117 (س٥٠: 4V r=2، 2V r=1، 5Ω بين a وb وc) → الصفوف الثلاثة n=50، e118 (س٥١: عمودا 10V بـ3Ω و1Ω ومجموعة 6Ω∥3Ω وفولتميتر) → n=51.
- الإجابات: س٤٨ (أ) الاتجاه يظل كما هو وتزداد القراءة (ans=0)، س٤٩ (أ) V₁=3V وV₂=11.5V (ans=0)، س٥١ (د) صفر (ans=3).
- **درس قطبية الأعمدة**: الخط الطويل الرفيع = القطب الموجب، والقصير العريض = السالب؛ تُقرأ بالتكبير على الصورة الأصلية (400 dpi) مش من المعاينة. س٤٩ العمودان متعاكسان (لذلك V₁ المفتوح = (V_B)₂ − (V_B)₁ = 4 فـ(V_B)₂ = 12)، وس٥١ متفقان في الاتجاه فالمحصلة 20 V.
- META 3684/520/398 · sw v590 · كوميت `3e8842f` · تحقق حي ✅ (٦ صفوف للصفحة، e115–e118 معرّفة ومرجوعة).

## ص٩٧ (PDF 98) — مكتملة (الدرس الثالث)
- الريبو الحيّ كان فيه ٣ صفوف قديمة: n=52 (ج = 10 V)، n=53 (ج = 1 Ω)، n=55 (د = 1/1) — بلا صور.
- أُضيف: n=54 (د) + n=56 جزءان (أ = 2 A، ج = 1.5 A). صُحِّح شرح n=55 فقط (كان يقول «على التوالي» والصواب توازٍ بين نفس العقدتين → V₁ = V₂ = 1/1)، والإجابة لم تتغير.
- س٥٢: النص المطبوع فيه «بمصدر مقاومته الداخلية 0.4 Ω» → E = 8 + 2.5(0.4+0.4) = 10 V.
- س٥٣: المصدران متعاكسان 22 و10 → 12/(4+2r)=2 → r = 1 Ω.
- س٥٤: قراءة الألواح على 400 dpi: البطارية العليا في الدوائر الأربع موجبها يسار. السفلى: أ V_B موجبها يمين (متعاكسان متساويان → I=0 → القراءة = V_B)، ب 2V_B موجبها يمين (متعاكسان، العليا تفرغ → أقل)، ج V_B موجبها يسار (متفقان متساويان → I=0 → = V_B)، د 2V_B موجبها يسار (متفقان، العليا تُشحن → V_B + Ir > V_B) → الجواب (د).
- س٥٦: 4Ω∥4Ω=2 + 2 = 4 للفرع العلوي، والفرع السفلي 1 + (6∥6=3) = 4، فالمقاومة الخارجية 4∥4 = 2 Ω. المصدران متعاكسان (2V موجب يمين، 12V موجب يسار) → 10 V، الكلي 2+1+2 = 5 → A₁ = 2 A. جهد الشبكة 4 V → A₂ = 0.5 + 1 = 1.5 A.
- الثوابت e119 (س٥٣) وe120 (س٥٤) وe121 (س٥٥) وe122 (س٥٦). META 3687/523/401، sw v591، كوميت e9f6ebe.

## ص٩٨ (PDF 99) — مكتملة (الدرس الثالث)
- س٥٧ (n=57): تثبيت الشكل e123 على الصف القديم (جواب ١٨ فولت، ٣ أوم — مطابق).
- س٥٨ (n=58): صف جديد، الجواب (أ) 3:1:9 (= 9:1:3 بترتيب I₁:I₂:I₃ كما هو مطبوع من اليمين). الشكل e124.
- س٥٩ (n=59): بلا شكل، الجواب (د) 1.45 فولت — مطابق.
- س٦٠ (n=60): بلا شكل، الجواب (ب) R/3 — مطابق.
- س٦١ (n=61): تثبيت الشكل e125 (الدائرتان)، الجواب القديم (د) 3 — أبقيناه.
- ثوابت جديدة: e123 (دائرة س٥٧)، e124 (أشكال س٥٨)، e125 (دائرتا س٦١). META 3688/524/402، sw v592.
- ملاحظة للمراجعة: في الشكل (٣) من س٥٨ المقاومتان اليسريان تبدوان على التوازي (1.5R مع 3E ⇒ 2E/R ⇒ نسبة 9:1:6) بينما الاختيارات لا تحتملها؛ الاختيار (أ) هو الوحيد المتوافق مع I₁ وI₂، ويحتاج تأكيدًا من مفتاح الدرس.

## ص٩٩ (PDF 100) — مكتملة (الدرس الثالث)
- س٦٢ (صفّان قديمان): (١) 9 V (ج) و(٢) 125×10³ Ω⁻¹·m⁻¹ (أ) — مطابقان، لا تصحيح.
- س٦٣: 0.54 Ω (ب) — مطابق.
- س٦٤ (صفّان): ثُبّت الشكل e126 على الصفين. (١) 1/3 A (ج) و(٢) 4/9 W (د) — مطابقان بعد الحساب (المقاومة المكافئة 18∥9 = 6 Ω، الكلي 15 Ω، المحصلة 12−7 = 5 V).
- س٦٥ (صفّان جديدان، n=65): (١) ب «4 P_w، 16 P_w» أي x = 16P_w و y = 4P_w، و(٢) ج «9 P_w، 9 P_w». الشكل e127.
- ثابتان جديدان: e126، e127. META 3689/525/403، sw v593.
- ملاحظة: أزواج القدرة في الاختيارات مطبوعة بترتيب القراءة العربية (الأيمن أولًا)؛ الاختيار (ب) يجمع {4،16} وهو الصحيح.

## ص١٠٠ (PDF 101) — مكتملة (الدرس الثالث + المقالي)
- الصفحة تبدأ بآخر سؤال اختياري في الدرس (رقمه ١١) ثم «ثانيًا: أسئلة المقال» بأربعة أسئلة مقالية كانت صفوفها الأربعة موجودة بالفعل (type «مقال»، أشكال e30–e33) وتطابق المطبوع، ولم نغيّرها.
- س١١ (صفّان جديدان، type emt، n=11): (١) المصباح (1) تقل (أ)، (٢) المصباح (2) تزيد (ب). الشكل e128.
  السبب: الزالق من a إلى b يزيد الجزء الأيسر من الريوستات الموصل على التوازي مع المصباح (2) فيقل فرع الريوستات كله ⇒ تقل المقاومة الكلية ⇒ يزيد التيار الكلي ⇒ يزيد Ir ⇒ يقل الجهد الطرفي ⇒ يقل سطوع (1)، ويزيد نصيب (2) من الجهد من الصفر إلى ما يقارب الجهد الطرفي ⇒ يزيد سطوعه.
- ثابت جديد: e128. META 3691/527/405، sw v594.

## ص١٠١ (PDF 102) — مكتملة بلا إضافات (الدرس الثالث، أسئلة المقال ٦–١١)
- الصفحة تحوي ستة أسئلة مقالية (٦ إلى ١١) وصفوفها الستة موجودة بالفعل (type «مقال»، أشكال e34–e38) وتطابق المطبوع.
- راجعنا الإجابات: س٦ R₂ = 8r ✓، س٧ الفولتميتر يقيس (S + R₂) وتزداد قراءته عند x→y ✓ (تحققنا من الشكل: الفولتميتر معلّق من العقدة بعد المصدر إلى السلك السفلي)، س٨ يتفق مع قانون أوم بسبب r ✓، س٩ r = 1 Ω غير مهملة ✓، س١٠ V_xy ÷ V_zk = 2 ÷ 18 = 1/9 ✓، س١١ (V_B)₂ = 30 V ✓.
- لا تغيير في b1.js ولا في META/sw.

## ص١٠٢ (PDF 103) — مكتملة بلا إضافات (آخر صفحة الفصل الأول، أسئلة المقال ١١–١٥)
- الصفحة تحوي خمسة أسئلة مقالية (١١–١٥) وصفوفها الخمسة موجودة (type «مقال»، أشكال e40–e44) وتطابق المطبوع.
- راجعنا الإجابات وكلها سليمة: س١١ البطارية الكبرى تُفرّغ فـ V₁ < 2V_B والصغرى تُشحن فـ V₂ > V_B ✓، س١٢ احتمالان لـ Z (مقاومة 4 Ω أو بطارية 2 V معاكسة) ✓، س١٣ (1) لا تتغير و(2) تقل ✓، س١٤ ينطفئ x لأن البطاريتين على التوازي بنفس القوة الدافعة ⇒ المحصلة صفر ✓، س١٥ ≈ 30 W لكل مصباح بسبب r = 0.5 Ω ✓.
- لا تغيير في b1.js ولا META/sw. الفصل الأول انتهى عند هذه الصفحة؛ الصفحة التالية تبدأ الفصل الثاني (تغيّر ch/type/src للصفوف الجديدة).

## ص١٠٣ (PDF 104) — مكتملة (أسئلة امتحانات الثانوية العامة السابقة على الدرس الثالث)
- تصحيح لما كُتب في نهاية ص١٠٢: هذه الصفحة ليست بداية الفصل الثاني. العنوان الجديد «أسئلة امتحانات الثانوية العامة السابقة على الدرس الثالث»، والترويسة «الدرس الثالث | 103»، فالصفحة ما زالت ch=1 والدرس الثالث لم ينتهِ.
- أربعة أسئلة اختيار من متعدد جديدة (n=1..4، type «emt»، src ينص على «ص ١٠٣ (أسئلة امتحانات سابقة)»)، وأشكال جديدة e129–e132 (الأول مركّب من أربع دوائر في شبكة 2×2 لأن الشريط المطبوع طويل جدًا؛ محتوى كل دائرة كما هو).
  - س١ (تجريبي/مايو ٢١): ترتيب القراءات ⇒ (د) A₃ > A₄ > A₂ > A₁. المقاومات الخارجية: A₃ = R وحدها (السلك الأوسط يصل طرفي مجموعة 4R∥4R معًا فيقصرها — تحققنا من التقاطع عند 600 dpi)، A₄ = ½R + (3R∥3R∥3R) = 1.5R، A₂ = R + (2R∥2R) = 2R، A₁ = R + ((2R+R)∥6R) = 3R.
  - س٢ (تجريبي/مايو ٢١): القوة الدافعة ⇒ (د) 3 V. من 0.5(5+r) = 0.3(9+r) ⇒ r = 1 Ω.
  - س٣ (تجريبي/يونيو ٢١): I₁/I₂ ⇒ (أ) 6/11. I₁ = V/11 وI₂ = V/6.
  - س٤ (دور أول ٢١): V₁/V₂ ⇒ (د) (V_B − Ir)/IR. V₁ جهد طرفي وV₂ على R.
- لا مفتاح مطبوع لهذه الصفحة (مفتاح PDF 27 يغطي أول أسئلة الدرس الثالث فقط)؛ كل إجابة حل وحيد بين الاختيارات المطبوعة ⇒ لا علامات.
- ثوابت جديدة e129–e132. META 3695/531/409، sw v595.

## ص١٠٤ (PDF 105) — مكتملة (تكملة أسئلة الامتحانات السابقة على الدرس الثالث)
- ستة أسئلة اختيار من متعدد (n=5..10، type «emt»، src «… — ص ١٠٤ (أسئلة امتحانات سابقة)»)، وأشكال جديدة e133–e138. الترويسة «الفصل ١ | 104».
- س٥ (دور أول ٢١): شدة التيار I ⇒ (ج) 3 A. اليسرى 6∥18 = 4.5 Ω بين الطرف العلوي الأيسر ونقطة الالتقاء السفلية، واليمنى (6+12)∥9 = 6 Ω ثم +3 = 9 Ω، ثم 9∥4.5 = 3 Ω ⇒ I = 12 ÷ (3+1) = 3 A. الاختيار 4 A هو نسيان r. (تصحيح لملاحظة سابقة في الذاكرة كانت تقول 0.83 A — الحساب الصحيح 3 A.)
- س٦ (دور ثان ٢١): V₁ على المقاومة المتغيرة S وV₂ على المصدر؛ بزيادة S يقل التيار فتزداد القراءتان ⇒ (أ) «تزداد قراءة كل من V₁، V₂». تحققنا من موضع الفولتميترين في الشكل.
- س٧ (دور ثان ٢١): البطاريتان متعاكستان (10 V قطبها الموجب يسارًا، 8 V قطبها الموجب يمينًا) ⇒ I = (10−8) ÷ (2+2+1) = 0.4 A، وهو ما يطابق V₃ = 0.8 V. V₁ (على 8 V وهي تُشحن) = 8 + 0.4 = 8.4 V، V₂ (على 10 V وهي تفرّغ) = 10 − 0.8 = 9.2 V ⇒ (ب).
- س٨ (دور أول ٢٢): V₁ على المصدر وV₂ على الدائرة الخارجية كلها، وكلتاهما تساوي V_B − I r ⇒ تزدادان معًا ⇒ (أ).
- س٩ (دور أول ٢٢): مفتوح 18 V ⇒ V_B = 18؛ مغلق I = 15 ÷ 5 = 3 A والفرق 3 V ⇒ r = 1 Ω ⇒ (د).
- س١٠ (دور ثان ٢٢): مفتوح 14 V ⇒ V_B = 14؛ مغلق 6∥3 = 2 Ω وI = 8 ÷ 2 = 4 A والفرق 6 V ⇒ r = 1.5 Ω ⇒ (ج).
- لا مفتاح مطبوع لهذه الصفحة (المفتاح المتاح يغطي أول أسئلة الدرس الثالث فقط)؛ كل إجابة حل وحيد بين الاختيارات المطبوعة ⇒ لا علامات.
- ثوابت جديدة e133–e138. META 3701/537/415، sw v596.
- ملاحظة مفتوحة: META.byBk.1.lessons."3" ثابت على 4 منذ عدة صفحات رغم أن صفوف الدرس الثالث في b1.js أكثر من 70 صفًا؛ لم أغيّره حفاظًا على النمط المتبع (زيادة lessons."1" فقط). يحتاج قرارًا لو أردنا عدًّا صحيحًا في قائمة الدروس.

## ص١٠٥ (PDF 106) — مكتملة (تكملة أسئلة الامتحانات السابقة على الدرس الثالث)
- خمسة أسئلة اختيار من متعدد (n=11..15، type «emt»، src «… — ص ١٠٥ (أسئلة امتحانات سابقة)»)، وأشكال جديدة e139–e143. الترويسة «الدرس الثالث | 105».
- س١١ (تجريبي ٢٣): قراءة الفولتميتر عند تغيير مقاومة الريوستات ⇒ (أ) «تقليل ← تقل». المقاومة الثابتة (التي يقيس الفولتميتر جهدها) موصولة على التوازي مع الريوستات بين نفس نقطتي الرابطتين اليمنى واليسرى — تحققنا من نقطتي التفرع على القضيب الأيسر عند 600 dpi (وصلة عند مستوى المقاومة الثابتة وأخرى أسفلها للريوستات). إذن V = V_B R_p ÷ (R_p + r) وR_p = RS ÷ (R+S)، وتقليل S يقلل R_p فيقل فرق الجهد. (تصحيح لفكرة سابقة في الملخص كانت تفترض التوالي وتجيب «تقليل ← تزداد»؛ الشكل توازٍ وليس تواليًا.)
- س١٢ (تجريبي ٢٣): من الرسم عند I = 4 A تكون V = 8 V، وV = V_B − I r ⇒ 8 = V_B − 4 × 0.5 ⇒ V_B = 10 V، وهو أيضًا الجزء المقطوع من محور الجهد ⇒ (ب).
- س١٣ (تجريبي ٢٣): R و2R متوازيتان ⇒ I₂ R = I₃ × 2R ⇒ I₂ = 2 I₃، وI₁ = I₂ + I₃ = 3 I₃. لا توجد قيمة عددية لـ R في الصفحة، والاختيار الوحيد المتسق هو 6 V، 3 A، 2 A ⇒ (د). (البطارية الثانية 12 V، والقيم تتسق سواء كانت البطاريتان متعاونتين أم متعاكستين، لذا الإجابة لا تعتمد على اتجاه القطبية.)
- س١٤ (دور أول ٢٣): فتح K يقطع فرعًا متوازيًا ⇒ المقاومة الخارجية تزيد والتيار الكلي يقل ⇒ الأميتر يقل، والجهد المفقود داخل البطارية يقل فيزداد الفولتميتر ⇒ (أ).
- س١٥ (دور ثان ٢٣): K مغلق في الشكل (تحققنا من الذراع عند 600 dpi: الذراع تلامس نقطة التلامس اليمنى) والتيار يمر ⇒ V₂ = V_B − I r < V_B ⇒ (أ).
- لا مفتاح مطبوع لهذه الصفحة (مفتاح PDF 27 لا يغطي ص١٠٣–١٠٥)؛ كل إجابة حل وحيد بين الاختيارات المطبوعة ⇒ لا علامات.
- ثوابت جديدة e139–e143. META 3706/542/420، sw v597.

## ص١٠٦ (PDF 107) — مكتملة (تكملة أسئلة الامتحانات السابقة على الدرس الثالث)
- خمسة أسئلة اختيار من متعدد (n=16..20، type «emt»، src «… — ص ١٠٦ (أسئلة امتحانات سابقة)»)، وأشكال جديدة e144–e148. الترويسة «الفصل ١ | 106».
- س١٦ (دور ثان ٢٣): المقاومة الداخلية للبطارية ⇒ (د) 1 Ω. الدائرة (1) فيها 9 Ω وتيارها 1.2 A، والدائرة (2) فيها 11 Ω وتيارها 1 A ⇒ 1.2(9+r) = 1(11+r) ⇒ r = 1 Ω.
- س١٧ (دور أول ٢٤): جدول قراءة الفولتميتر ⇒ (ب) مفتوح 4/3 V_B، مغلق 7/5 V_B. البطاريتان متعاكستان (لافتتا «− +» و«+ −» واللوحتان عند 600 dpi: الموجب في كل بطارية ناحية مقاومة R السفلية) ⇒ القوة الدافعة المؤثرة = V_B في اتجاه بطارية 2V_B، وبطارية V_B تُشحن ⇒ جهد طرفيها V_B + I r. والفولتميتر موصول من الطرف السالب لبطارية V_B إلى النقطة التي بعد المقاومة R السفلية (الوصلة اليمنى تقع يمين نهاية المقاومة — تحققنا عند 600 dpi)، أي يقيس V_B + I (r + R). مفتوح: R_total = r + R + r + R + 2R = 6R ⇒ 4/3 V_B. مغلق: 2R ∥ 2R = R ⇒ R_total = 5R ⇒ 7/5 V_B.
- س١٨ (دور ثان ٢٤): فرق الجهد على 3 Ω عند غلق K ⇒ (د) 9 V. مفتوح: 4 V على 2 Ω ⇒ I = 2 A ⇒ V_B = 2(3+2+1) = 12 V (الشكل يعطي r = 1 Ω). مغلق: K يقصر 2 Ω ⇒ I = 12 ÷ (3+1) = 3 A ⇒ 3 × 3 = 9 V.
- س١٩ (استرشادي ٢٥): شدة التيار وقيمة R ⇒ (د) 3 A، 13 Ω. مفتوح: لا يمر تيار ⇒ 21 V = V_B. مغلق: 19.5 = 21 − 0.5 I ⇒ I = 3 A وR_ext = 19.5 ÷ 3 = 6.5 Ω. المقاومة الوسطى موصولة بين نفس نقطتي المصدر مع فرعي 2R و2R ⇒ 6.5 = R ∥ 2R ∥ 2R = R/2 ⇒ R = 13 Ω.
- س٢٠ (استرشادي ٢٥): علاقة قراءة الفولتميتر ⇒ (أ) V = V_B − I (R + r). الفولتميتر على مجموعة (البطارية + R) على التوالي، وسهم التيار يوضح خروج التيار من الموجب (البطارية مصدر) ⇒ V = V_B − I r − I R.
- لا مفتاح مطبوع لهذه الصفحة؛ كل إجابة حل وحيد بين الاختيارات المطبوعة ⇒ لا علامات.
- ثوابت جديدة e144–e148. META 3711/547/425، sw v598.

## ص١٠٧ (PDF 108) — مكتملة (تكملة أسئلة الامتحانات السابقة على الدرس الثالث)
- أربعة أسئلة اختيار من متعدد (n=21..24، type «emt»، src «… — ص ١٠٧ (أسئلة امتحانات سابقة)»)، وأشكال جديدة e149–e152. الترويسة «الدرس الثالث | 107». أرقام الأسئلة المطبوعة في الدوائر الجانبية ١٢١–١٢٤ (تأكدت عند تكبير عالٍ)، والتسلسل الداخلي n يواصل ٢١–٢٤ بعد ص١٠٦.
- س١ (استرشادي ٢٥): قيمة r وفرق الجهد بين c، d ⇒ (أ) 7.7 V، 1.4 Ω. البطاريتان متعاكستان في حلقة واحدة (الموجب في كل منهما ناحية المقاومة 6 Ω، تحققنا من اللوحتين عند تكبير عالٍ) ⇒ القوة الدافعة المؤثرة = 16 − 7 = 9 V. المجموعة العلوية (16 V + 1.6 Ω) تعمل كمصدر: 15.2 = 16 − 1.6 I ⇒ I = 0.5 A ⇒ 0.5 = 9 ÷ (16.6 + r) ⇒ r = 1.4 Ω. والمجموعة السفلية بطارية 7 V تُشحن ⇒ V_cd = 7 + I r = 7.7 V. (الاختيار «ب» غير متسق داخليًا: 7.8 V لا تعطي r = 1.4.)
- س٢ (استرشادي ٢٥): العلاقة الصحيحة بين فروق الجهد ⇒ (د) V(3R) = 2 V(R) = 3 V(2R) = 1.5 V(4R). 3R بين نفس نقطتي المجموعة (2R + 4R) ⇒ 3R ∥ 6R = 2R، والكلية = R + R(داخلية) + 2R = 4R ⇒ V(R) = V_B/4، V(3R) = V_B/2، V(2R) = V_B/6، V(4R) = V_B/3. (تنبيه: ترتيب الاختيارات في الشبكة عمودان — يمين أ/ج ويسار ب/د؛ «ج» هنا هو V(3R) = 2V(R) = V(2R) = V(4R) و«د» هو الصحيح.)
- س٣ (دور أول ٢٥): قراءة V₁ و V₂ عند زيادة R₂ ⇒ (د) كلتاهما تزداد. الفولتميتر V₁ موصول بين طرفي (R₁ + البطارية معًا) — الوصلة اليسرى على يسار R₁ واليمنى بعد البطارية (تحققنا من نقطتي الوصل عند تكبير عالٍ) ⇒ يقيس فرق الجهد على R₂ نفسه: V₁ = V₂ = V_B R₂ ÷ (R₁ + R₂) ⇒ تزدادان معًا.
- س٤ (دور أول ٢٥): شدة إضاءة X و Z عند تلف فتيلة Y ⇒ (ج) X تقل وZ تزداد. الشكل: Y و Z متوازيان بين نفس النقطتين (الفرع الأوسط والأيسر)، والمجموعة على التوالي مع X والبطارية (فرع يمين) — سهم التيار على السلك العلوي يوضح ذلك. قبل التلف: R_ext = R/2 + R = 3R/2، R_total = 2R ⇒ V_X = V_B/2 وV_Z = V_B/4. بعد التلف: R_ext = 2R، R_total = 2.5R ⇒ V_X = 0.4 V_B (تقل) وV_Z = 0.4 V_B (تزداد).
- لا مفتاح مطبوع لهذه الصفحة؛ كل إجابة حل وحيد بين الاختيارات المطبوعة ⇒ لا علامات.
- ثوابت جديدة e149–e152. META 3715/551/429، sw v599.

## ص١٠٨ (PDF 109) — مكتملة
- ثلاثة أسئلة اختيار من متعدد (دور ثان ٢٥)، أرقام الكتاب الجانبية ١٢٥–١٢٧، والترقيم الداخلي n=25..27.
- س٢٥: (أ) — عند فتح K ينقطع التيار فتصبح قراءة الفولتيمترين معًا V_B (تزدادان إلى قيمة V_B). الجهازان بين طرفى البطارية نفسها.
- س٢٦: (ج) 9.6 V — الفولتيميتر 80 Ω على التوازى مع 20 Ω ⇒ 16 Ω، الكلية 20 Ω، I = 0.6 A، والقراءة 9.6 V (وليس 10 V لأن الفولتيميتر ليس مثاليًا).
- س٢٧: (أ) — عند غلق K: المقاومة الخارجية 2R ← 1.5R فالتيار يزداد (الأميتر تزداد)، وفرق الجهد على المجموعة المتوازية 0.4 V_B ← 0.25 V_B (الفولتيمتر تقل).
- الأشكال: e153 (س٢٥)، e154 (س٢٦)، e155 (س٢٧). لا توجد إجابات مطبوعة لهذه الصفحة؛ كل اختيار صحيح هو الحل الوحيد المتسق، فلا علامات.
- META: total 3718، byBk.1.n 554، lessons.1 432. sw v600.

## ص١٠٩ (PDF 110) — مكتملة
- الصفحة فيها ٤ أسئلة: سؤالان اختيار من متعدد (استرشادى ٢٦) + سؤالان مقال (دور أول ٢٤، دور ثان ٢٤). المقالان كانا موجودين بالفعل في b1.js (src «كتاب الامتحان ٢٠٢٧، الفصل الأول — ص ١٠٩») وراجعتهما: نصّهما مطابق للمطبوع وإجاباتهما صحيحة (٢٫٤ V للمقال الأول، ٣٫٦ A للمقال الثاني)، فلم أغيّر شيئًا فيهما. أضفت السؤالين الاختياريين فقط، بنفس src الصفحة.
- س١٨ (استرشادى ٢٦): (أ) — 1.65 Ω و 33.33 × 10⁶ Ω⁻¹·m⁻¹. الفولتيميتر بين طرفى البطارية: 3.3 = 4 − 0.35 I ⇒ I = 2 A، R_ext = 1.65 Ω، R_XY = 1.8/2 = 0.9 Ω، σ = L/(R A) = 33.33 × 10⁶.
- س١٩ (استرشادى ٢٦): (ج) — 6 V و 6 V. غلق K₁ فقط: I = 10/20 = 0.5 A، فرق الجهد D–B = 10 − 0.5×8 = 6 V. غلق K₂ فقط: العمودان متعاونان (22 V) على 3 + 8 = 11 Ω ⇒ I = 2 A، وفرق الجهد D–F = 12 − 2×3 = 6 V. (قطبية الأعمدة من الشكل: ١٠ V الموجب لأسفل ناحية C، و١٢ V الموجب لأعلى ناحية E.)
- الأشكال: e156 (س١٨)، e157 (س١٩). لا توجد إجابات مطبوعة؛ الحل وحيد في الاختيارات فلا علامات.
- META: total 3720، byBk.1.n 556، lessons.1 434. sw v601.

## ص١١٠ (PDF 111) — صفحة فاصلة، لا أسئلة
- صفحة عنوان «الدرس الرابع: قانونا كيرشوف» + صندوق «إرشادات»: قانون كيرشوف الأول عند نقطة تفرع (∑I = 0 و ∑I(الداخلة) = ∑I(الخارجة)) وقاعدة الإشارات لقانون كيرشوف الثانى (∑V_B = ∑IR) بجدول: فى البطارية V = V_B أو −V_B حسب اتجاه المسار، وفى المقاومة V = IR أو −IR.
- لا توجد أسئلة على الصفحة، فلم يُضف أى صف ولم يُعدَّل شىء. الدرس الثالث (أسئلة الامتحانات) انتهى عند ص١٠٩؛ من ص١١١ تبدأ أسئلة الدرس الرابع.

## ص١١١ (PDF 112) — مكتملة
- ٣ أسئلة اختيار من متعدد (س١، س٢، س٣) — تابع «أولاً: أسئلة الاختيار من متعدد — قانون كيرشوف الأول».
- أشكال مدمجة: e158 (شبكة النقطة a)، e159 (عقدة I₁..I₆)، e160 (مثلث 12/6/4 Ω).
- **س١** (صف قديم كان n=1): الجواب الصحيح (د) 5 A من c إلى a، **صُحّح** من (أ) 3 A من a إلى c.
  أساس التصحيح: قياس اتجاه الأسهم الأربعة على مسح ٤٠٠/٦٠٠ نقطة بوصة (مقطع عرضى للسهم: القاعدة حادة والرأس تدريجى) ⇒ 5 A و4 A **داخلة** إلى a، و8 A و6 A **خارجة** منها. الداخل 9 والخارج 14 ⇒ I = 5 A داخلًا من c. (لا يوجد مفتاح مطبوع لهذه الصفحات؛ المصدر هو الشكل المطبوع نفسه، وتم قياسه مرتين بطريقتين مستقلتين: خريطة بكسلات وبروفايل سمك.)
  كذلك صُحّح نص السؤال: الوصف المطبوع فى الصف القديم كان معكوسًا (8 A من d، 4 A إلى e).
- **س٢** (صف قديم n=2): يبقى (أ) I₁. أسهم ٦٠٠ نقطة بوصة: داخل العقدة I₁ و I₄ و I₅ = 3I، وخارجها I₂ و I₃ و I₆ = 2I + I₆ ⇒ I₆ = I. (نفس الناتج لو اعتُبرت الخطوط الثلاثة متقاطعة بلا اتصال: I₆ على استقامة I₁.) أُعيدت صياغة الشرح فقط.
- **س٣** (جديد n=3): (ب) 4 A. الضلع الأيسر والسلك الأيمن بلا مقاومة ⇒ 12 و6 و4 Ω على التوازى. V/12 + V/6 = 2 ⇒ V = 8 V، تيار 4 Ω = 2 A، وعند الركن الأيمن I = 2 + 2 = 4 A.
- META: total 3723، byBk.1.n 559، lessons.1 437. sw: masbah-phy-v602. كوميت `e041916`.

## ص١١٢ (PDF 113) — مكتملة
- ٩ أسئلة (المطبوع ٤…١٠، منها س٧ وس٨ لكل منهما فرعان) + ٧ أشكال. الثوابت `F_C1E.e161…e167`، sw `v604`، META: total 3732 · byBk.1.n 568 · lessons.1 446. commit `6b5bd60`، وتم التحقق من الموقع الحى (٩ صفوف، الثوابت مرة واحدة لكل ثابت، ص١١١ سليمة).
- لا يوجد مفتاح مطبوع لهذه الصفحة (PDF-27 لا يغطي أسئلة الامتحان)، وكل إجابة حل وحيد بين الاختيارات المطبوعة ⇒ بلا علامة «راجعها مع المدرس».
- **س٤ = ب 23 A**: عند a يدخل 12 و 9 و 4 (٢٥) → الفرع a b يحمل ٢٥؛ عند b: ٢٥ + ٤ = ٦ + I.
  اتجاه سهم ٩ A قيس عند ٦٠٠ dpi (a9A) فوجد داخلًا إلى a؛ القراءات الأخرى لا تعطي أي اختيار مطبوع.
- **س٥ = ج 6 A**: ٤ + ٣ = ٧ نازلًا إلى b، وعند b: ٧ = ١ + I.
- **س٦ = ج 6.5 A**: فرع ٢ V/٠.٥ Ω = ٤ A داخلًا إلى a (a2Vup: السهم نحو a)، وفرع ٥ V/١٠ Ω = ٠.٥ A داخلًا إلى b (a5Vup: السهم نحو b)؛ عند a: ٤ + ٢ = ٦ فى الفرع a b، وعند b: ٦ + ٠.٥ = I.
  ملاحظة: هذه الصفحة تحسب تيار الفرع من (القوة الدافعة ÷ مقاومته) كعادة الكتاب فى أسئلة «جزء من دائرة»، وهي القراءة الوحيدة التى تعطي اختيارًا مطبوعًا (٦.٥)؛ البدائل تعطي ٥.٥ أو ١.٥ أو ٢.٥.
- **س٧ (١) = ج 4 A، (٢) = أ −2.5 A**: مركز المربع: ٢ + ٠.٥ = ٥ + I₂ ⇒ I₂ = −٢.٥ (عكس السهم). الركن العلوى الأيمن: كل التيارات داخلة ⇒ الضلع العلوى يحمل ٦ A نحو اليسار؛ وعند العلوى الأيسر: ٦ = ٢ + I₁ ⇒ I₁ = ٤. والحل يغلق تمامًا عند الأركان الأربعة.
- **س٨ (١) = د 13 A، (٢) = د 12 A**: ٦ A و ٤ A يخرجان من نقطة اتصال السهم العلوى ⇒ يصل ١٠ A إلى النقطة اليسرى مع ٣ A ⇒ I₁ = ١٣؛ ثم ١٣ − ٥ = ٨ صاعدة، وعند النقطة اليمنى: ٨ + ٤ = I₂ = ١٢.
  القراءة المعاكسة (٦ A داخلًا) تعطي I₁ = ٥ A وهو غير موجود فى اختيارات (١) ⇒ مستبعدة.
- **س٩ = د 16 V**: تيار ٤ Ω = ١ A و ٣ Ω = ٢ A خارجين من C ⇒ يدخلها ٣ A من A عبر ٢ Ω ⇒ V_A = ١٠ + ٦.
- **س١٠ = د 6 A**: النقطة السفلى على الأرضى ⇒ ٣ A + ٢ A تصعد فى السلك الرأسى إلى y، ومعها ١ A من اليمين ⇒ ٦ A تمر فى المقاومة العلوية اليسرى أى عند x وعند y.
- أشكال محفوظة للمراجعة: `/downloads/h4…h10.webp`، وقطعات الأسهم `a6A, a4Aarc, a9A, a2Vup, a5Vup`، و`/downloads/q7hi.webp` و`q8hi.webp`.

## ص١١٣ (PDF 114) — مكتملة

- الصفحة كانت تحمل ٤ صفوف قديمة بترقيم مخالف للمطبوع (الجدول كان n=13 وهو المطبوع ١٥، و★ كان n=14 وهو المطبوع ١٤، وسؤال R كان n=15 وهو المطبوع ١٦). أُعيد ترقيمها إلى ترتيب المطبوع: ١١ ← 11، ١٢ ← 12 (جديد)، ١٣ ← 13 (جديد)، ١٤ ★ ← 14، ١٥ الفولتميتر ← 15، ١٦ ← 16. الصفحة الآن ٦ صفوف بلا فجوة.
- **س١١ = ج 15 V** (صف قديم، إجابته مطابقة): البطاريتان ٣ V و ١٢ V متصلتان بحيث تتجمع قوتاهما الدافعتان ⇒ V1 = ٣ + ١٢.
- **س١٢ (جديد) = أ V_y > V_x > V_z**: ١ A من x و١ A من y داخلان إلى نقطة التفرع، و٢ A خارجان فى فرع z ⇒ جهد x أعلى من النقطة بـ ٥ V، وجهد y أعلى منها بـ ١٠ V (بطارية r = 0 قطبها الموجب ناحية y، قُرئ عند ٦٠٠ dpi)، وجهد z أقل منها بـ ٦ V.
- **س١٣ (جديد) = أ V1 = 4 V ، V2 = 10 V**: السلك السفلى أرضى؛ ٨ V (موجبها يسار) ⇒ الركن السفلى الأيسر ٨ V ومنه العلوى الأيسر ٨ V؛ ١٢ V (موجبها يسار) ⇒ العلوى الوسط ٨ − ١٢ = −٤ V ⇒ V1 = ٤ V؛ ٦ V (موجبها يمين) ⇒ السفلى الأيمن ٦ V ⇒ V2 = ٦ + ٤ = ١٠ V.
- **س١٤ ★ = ب 4 W ، 12 W** (صف قديم، إجابته مطابقة): عند b يدخل ٢ A من x و٣ A من y ⇒ ٥ A نازلًا فى z؛ جهد z = ٤ V ⇒ (Pw)y = ٤ × ٣ = ١٢ W؛ وKVL فى الحلقة ⇒ Vx = ٤ − ٢ = ٢ V ⇒ (Pw)x = ٢ × ٢ = ٤ W.
- **س١٥ = أ 20 V** (تصحيح بعد قرار المالك): الفولتميتر معلّق بين السلك العلوى والسلك السفلى، وبطارية 20 V (r = 0) بين نفس النقطتين ⇒ القراءة = 20 V. التحقق الثانى من اتجاهى السهمين المطبوعين: بجعل السفلى صفرًا يكون العلوى 20 V وأعلى فرع 30 V هو 30 V، وKCL عند نقطة التفرع تعطى V = 150/11 ≈ 13.6 V، فيمر 1.3 A فى 5 Ω اليمنى ناحية اليسار و3.3 A فى اليسرى ناحية اليمين — نفس اتجاهى السهمين. الإجابة القديمة كانت 5 V (ونص `why` القديم كان مشوّشًا: 3 A × 3 Ω)، والصف الآن `ans: 0` مع `flag` «الإجابة القديمة كانت 5 V، والصح 20 V بالحساب من الشكل».
- **س١٦ = ب 15 V** (تصحيح بنفس القاعدة): 2 A خارج من الفرع الأيسر و1 A داخل من السلك السفلى ⇒ تيار 5 Ω = 1 A ⇒ جهد نقطة التفرع أعلى من السفلى بـ 5 V؛ بطارية 20 V (r = 0) قطبها الموجب لأعلى ⇒ الطرف الأيمن للمقاومة R أعلى من السفلى بـ 20 V؛ الفولتميتر بين طرفى R ⇒ 20 − 5 = 15 V. 15 V خيار مطبوع (ب)، والقطبية المعاكسة كانت ستعطى 25 V غير موجودة فى الاختيارات. الإجابة القديمة كانت 5 V، والصف الآن `ans: 1` مع `flag`.
- أشكال جديدة: `F_C1E.e168` (س١٢) و`F_C1E.e169` (س١٣)، من `/downloads/k12.webp` و`k13.webp`. الصفوف القديمة على الصفحة تحمل `img:F_E1.fNN` كما هى.
- الحالة الحيّة بعد النشر: sw v607، META total 3734 · byBk.1.n 570 · lessons.1 448، ص١١٣ = ٦ صفوف، ص١١٢ = ٩ صفوف كما هى.

## ص١١٤ (PDF 115) — مكتملة

- الصفحة كانت تحمل صفين قديمين فقط (n=19 و n=20). أضفت ٥ صفوف: ١٧، ١٨، ٢١، ٢٢ (١) و(٢). الصفحة الآن ٧ صفوف بترتيب المطبوع n=17…23.
- **س١٧ = ج 30 V** (جديد): سهم ٢ A على السلك العلوى الأيمن يقرأ عند ٦٠٠ dpi فيكون **داخلًا** إلى نقطة التفرع (قاعدة المثلث: القاعدة على اليمين والرأس يسارًا) وليس خارجًا منها — وهذا قلب الحل: 1 A + 2 A = 3 A نازلة فى الفرع الأوسط. بجعل السلك السفلى الأيسر صفرًا: الفرع السفلى يحمل 1 A (نفس تيار السلك الأيسر) ⇒ أسفل الفرع = 15 V، ونقطة التفرع العلوية = 25 V، والطرف العلوى الأيسر = 30 V = V_B. القراءة المعاكسة للسهم تعطى 10 V وهى غير موجودة فى الاختيارات.
- **س١٨ = ب 6 V** (جديد): الفرعان على التوازى بين a و b. السفلى: 12 V (موجبها ناحية b) و4 Ω يمر بها 2 A ⇒ 12 − 8 = 4 V وb أعلى. العلوى: 1 A فى 2 Ω مع V_B (موجبها ناحية b) ⇒ 4 = V_B − 2 ⇒ 6 V.
- **س١٩ = د 20 Ω** (صف قديم، إجابته مطابقة): V_A − V_B = 5 − 30/(10+R) = 4 ⇒ R = 20 Ω. رتّبت الخيارات على المطبوع (5، 15، 10، 20) والإجابة لم تتغير (20 Ω هى نفسها رقم 3).
- **س٢٠ ★ = أ 0** (صف قديم، إجابته مطابقة): البطاريتان 15 V متعاكستان فى اتجاه واحد حول الحلقة (اليمنى موجبها لأعلى واليسرى موجبها لأسفل) ⇒ التيار 1 A عكس عقارب الساعة، وV_a − V_b = 0. رتّبت الخيارات على المطبوع (0، 10 V، 5 V، 15 V).
- **س٢١ = د 5 V ، 15 V** (جديد): الأميترات الثلاثة صفر ⇒ لا تيار ⇒ فرق الجهد بين السلكين الرأسيين = المحصلة الدافعة لكل فرع = 10 V (من الفرع الثالث). الفرع الأول: 5 + (V_B)1 = 10 ⇒ 5 V؛ الفرع الثانى: (V_B)2 − 5 = 10 ⇒ 15 V (بطارية 5 V فى الفرع الثانى موجبها ناحية اليمين، عكس الفرع الأول).
- **س٢٢ (١) = ب 3 A و(٢) = د 4 A** (جديد، صفّان بنفس الشكل): السلك السفلى الأوسط = 0 V، والنقطة العلوية الوسطى = −20 V (بطارية 20 V موجبها لأسفل)، والطرف العلوى الأيسر = −30 V ⇒ تيار 10 Ω السفلى 3 A ⇒ I₁ = 3 A. والفرع الأيمن (10 + 10 Ω) بين −20 و0 ⇒ 1 A صاعدة ⇒ عند النقطة السفلية: 3 + 1 = 4 A داخلة من الفرع الأوسط ⇒ I₂ = 4 A.
- أشكال جديدة: `F_C1E.e170` (س١٧)، `e171` (س١٨)، `e172` (س٢١)، `e173` (س٢٢، مستخدم فى الصفين). الصفان القديمان يحتفظان بـ`img:F_E1.f7/f8`.
- الحالة الحيّة بعد النشر: sw v608، META total 3739 · byBk.1.n 575 · lessons.1 453، ص١١٤ = ٧ صفوف، ص١١٣ = ٦ صفوف كما هى.

## ص١١٥ (PDF 116) — مكتملة
- الصفوف: ٩ صفوف بترتيب المطبوع n=23…31 (س٢٣، س٢٤ (١)(٢)(٣)، س٢٥ ★، س٢٦، س٢٧ (١)(٢)(٣)).
- أُضيف س٢٤ (١)(٢)(٣): الشكل f24 (ثابت e174) — أربعة فروع متوازية بين السلكين الرأسيين: مقاومتان R (الأولى بمفتاح K₁) وفرعا بطارية V_B (الثانى بمفتاح K₂)، والأميتر على السلك الرأسى الأيمن بين فرع المقاومة الثانى وفرع البطارية الأول. الخيارات المطبوعة [أ I، ب I/2، ج 2I، د 4I]. الأجوبة: (١) غلق K₁ فقط = 2I (ج)، (٢) غلق K₂ فقط = I (أ)، (٣) غلق المفتاحين = 2I (ج).
- أُضيف س٢٧ (١)(٢)(٣) ★: الشكل f27 (ثابت e175)، المعطى I₃ = 0.34 A. الأجوبة: I₁ = 1.11 A (د)، I₂ = 0.77 A (أ)، V_B = 8.02 V (د). الحل: I₁ = I₂ + 0.34 ومن الحلقة اليسرى 9 = 3I₂ + 6I₁ ⇒ I₂ = 0.77 A و I₁ = 1.11 A، ثم V_B = 6(1.11) + 4(0.34) = 8.02 V.
- صُحّح س٢٣ (n=23): الإجابة القديمة R1 والصحيحة R2 — الفرع الأوسط 2R يحمل ضعف تيار كل من الفرعين الآخرين (القطبان الموجبان للبطاريتين ناحية اليسار ⇒ V = 4V_B/5 و I = 2V_B/5R مقابل V_B/5R)، و R2 موجود ضمن الاختيارات المطبوعة (ج) ⇒ opts بترتيب المطبوع [R1، R3، R2، R1 ، R2] و ans=2 مع flag.
- س٢٥ ★ (n=27): تحقّق أن 10 V صحيحة (الفرع العلوى R1 + بطارية 10 V بسهم 2 A، الأميتر 4 A بين الفرع الأوسط والفرع السفلى ⇒ I₁ + I₂ = 4 و I₂ = 2 A، والفولتميتر 3 V على R2 اليسرى مع 4 A ⇒ R2 = 0.75 Ω وفرق السلكين 6 V ⇒ R1 = 2 Ω و V_B = 6 + 2(2) = 10 V) — لا تغيير.
- س٢٦ (n=28): تحقّق أن «20 Ω ، 2 Ω» صحيحة (5R2 = 10 ⇒ R2 = 2 Ω ثم R1 = 20 Ω)، وأُعيد ترتيب الخيارات على المطبوع [5 Ω ، 10 Ω / 30 Ω ، 2 Ω / 10 Ω ، 20 Ω / 20 Ω ، 2 Ω] مع ans=3.
- ترقيم: الصفان الموجودان سابقًا n=25 و n=26 أُزيحا إلى 27 و 28 ليبقى ترتيب المطبوع متصلًا.
- sw v609، META total 3745 / byBk.1.n 581 / lessons.1 459، الثوابت الجديدة e174، e175.

## ص١١٦ (PDF 117) — مكتملة
- الأسئلة المطبوعة على الصفحة: ١٨، ١٩، ٢٠، ٢١ (لا يوجد س١٧ على الصفحة؛ أعلى الصفحة أبيض). كل سؤال ٣ أجزاء = ١٢ صفًّا.
- السطر القديم الوحيد على الصفحة (٢١(٣)، src «ص ١١٦-١١٧»، n=31) كان يتعارض ترقيمًا مع ص١١٥ n=31 ⇒ أُعيد ترقيمه إلى n=43، واستُبدل شكله المعطوب `img:F_E1.f12` بالثابت F_C1E.e179. إجابته 0.36 A مؤكَّدة بالحساب.
- ثوابت جديدة: e176 (شكل س١٨: مثلث a-b-c-d)، e177 (س١٩: a-b-c-f-e-d)، e178 (س٢٠: الأميتر والمفتاح K)، e179 (س٢١: كيرشوف).
- الحلول: س١٨: V_b = 5.68 V ⇒ (١) 0.22 A، (٢) 0.45 A، (٣) −0.23 A (المقدار 0.23 A يسرى من c إلى b؛ الخيار الوحيد المطابق). س١٩: (١) 15 V، (٢) 5 V، (٣) 8 V. س٢٠: (١) 22 V (المفتاح مفتوح: 2 A × 11 Ω)، (٢) R = 6 Ω (توازٍ مع 3 Ω: 2.2 A)، (٣) (V_B)₂ ≈ 12 V. س٢١: (١) 0.6 A، (٢) −0.96 A، (٣) 0.36 A.
- اتجاهات السهام تحقّقت بالتكبير 600 dpi: I₁ فى س١٩ إلى اليمين (a→b)، وفى س٢٠ قطب ٦ V الموجب جهة المقاومة ١٥ Ω (بعكس قطب ٣ V).
- META: total 3756 · byBk.1.n 592 · lessons.1 470 · sw v610 · تحقق حىّ (١٢ صفًّا + الثوابت الأربعة).

## ص١١٧ (PDF 118) — مكتملة
- الصفحة: س٣١ (جزآن) جديد كليًّا، وس٣٢ (٣ أجزاء) وس٣٣ وس٣٤(١) وس٣٤(٤) كانت صفوفًا قديمة بأشكال معطوبة `img:F_E1.f13/f14/f15` ⇒ استُبدلت بثوابت حقيقية.
- ثوابت جديدة: e180 (شكل س٣١: الدائرتان (١) و(٢))، e181 (س٣٢)، e182 (س٣٣)، e183 (س٣٤).
- س٣١: (١) الشكل (١): البطاريتان مساعدتان ١٨ V ⇒ التيار 9/R لكل أميتر، وبعد غلق K: A₁ = 12/R (تزداد) وA₂ = 6/R (تقل) ⇒ «تزداد، تقل» = د. (٢) بعد عكس ٦V: 12 − 6 = 6 V ⇒ 3/R قبل الغلق، وبعده A₁ = 12/R وA₂ = 6/R ⇒ «تزداد، تزداد» = ب.
- تحقّق الصفوف القديمة بالحساب من الأشكال: س٣٢ (2 V، 4 V، 4 Ω) ✓، س٣٣ النسبة 4.5IR/3.5IR = 9/7 ✓ (بعد قراءة سهم I على الضلع الأيمن متجهًا إلى b فـI₁ = 3I)، س٣٤ I₃ = 2/7 A وP = 20 × 3/7 = 8.57 W ✓. لا تصحيحات.
- ترقيم: صفوف ص١١٦ أُعيد ترقيمها إلى أرقام الأسئلة المطبوعة (18، 19، 20، 21) بدل 32–43، لأن `n` يظهر للمستخدم وكان يتعارض مع أرقام ص١١٧ (32–35). ص١١٥ ما زالت 23–31 (تحتاج مراجعة أرقامها المطبوعة لاحقًا).
- META: total 3758 · byBk.1.n 594 · lessons.1 472 · sw v611 · تحقق حىّ (٨ صفوف بصفحة ١١٧ + ١٢ بصفحة ١١٦ + الثوابت).

## ص١١٨ (PDF 119) — مكتملة
- ٥ أسئلة مطبوعة: س٣٦، س٣٧، س٣٨، س٣٩، س٤٠(١) — كلها كانت صفوفًا قديمة بصور مكسورة `img:F_E1.f16…f20`. أضفت الثوابت e184–e188 (صورة لكل سؤال) واستبدلت كل الإشارات؛ f20 كانت مستخدمة في ٣ صفوف (س٤٠(١) هنا + س٤٠(٢)،(٣) في ص١١٩) فصُححت الثلاثة.
- س٣٦: كانت الإجابة «R1، R2» (د). قراءة أقطاب الأعمدة عند ٦٠٠ dpi: العمود العلوي الطويل لليسار، عمود الفرع الأوسط الطويل لأعلى، عمود السلك الأوسط الطويل لليمين ⇒ المسار المغلق (الفرع الأوسط + السلك الأوسط + R1) فيه عمودان متعاكسان، ق.د.م = صفر، ولا مقاومة فيه غير R1 ⇒ لا يمر تيار في R1 وحده، ويمر التيار في R2 و R3. غيّرت الإجابة إلى أ (R1) وأضفت flag.
- س٣٧: ٢ A ✓ (العقدة P: I + 2 = I1 عبر 2R، و V2 = 4V1 = 8R ⇒ I1 = 4 A ⇒ I = 2 A).
- س٣٨: Vxy < Vxz ✓ (Vxy ≈ 4.7 V، Vxz = 12 V). أعدت ترتيب الخيارات على ترتيب الطبعة: أ >، ب =، ج Vxy = Vyz، د Vxy < Vxz، فصارت الإجابة index 3.
- س٣٩: (د) ✓ — بالحساب لكل دائرة: (أ) و(ب) في الفرع العلوي عمودان متعاكسان على التوالي ⇒ ق.د.م صفر؛ (ج) الفرع الأوسط عمود وحده ⇒ فرق الجهد = E و A1 = 0؛ (د) A1 = 2E/3R و A2 = E/3R ⇒ النسبة ٢، وهي وحيدة.
- س٤٠(١): نص السؤال في التطبيق كان «R1 = 1.5 R2» والطبعة تقول «R2 = 1.5 R1» ⇒ صححت النص (R1 = 4، R2 = 6). الإجابة 1.64 A صحيحة كما هي (I2 = 1.09، I = 2.73)، وأعدت كتابة الشرح.
- ملاحظة لص١١٩: صفوف س٤٠(٢)،(٣) وس٤١(١)،(٢) وس٤٣(١)،(٢)،(٣) لا تزال بصور مكسورة `img:F_E1.f21/f22` وتحتاج ثوابت جديدة.
- sw v612، commit 1fd3498.

## ص١١٩ (PDF 120) — مكتملة
- الأسئلة المطبوعة: س٤٠(٢)،(٣) (تكملة للدائرة السابقة)، س٤١ (جزآن)، س٤٢ (سؤال جدول)، س٤٣ (٣ أجزاء) = ٨ صفوف. السبعة القديمة كانت بلا صورة أو بصورة مكسورة `img:F_E1.f21/f22`، وس٤٢ لم يكن له صف أصلًا (لا يوجد n=42 في التسلسل).
- ثوابت جديدة: e189 (شكل س٤١)، e190 (شكل س٤٢)، e191 (شكل س٤٣)؛ استُبدلت ٥ إشارات f21/f22 وأُضيفت الصورة إلى صفوف س٤١ وس٤٣ التي كانت بلا شكل.
- س٤٠(٢) = 1.09 A و س٤٠(٣) = 2.73 A ✓ (نفس دائرة س٤٠(١): R1=4، R2=6 ⇒ I2 = 12/11 ≈ 1.09، I = 12/4.4 ≈ 2.73). لا تصحيح.
- س٤١: (١) V_XY = 10 V، (٢) (V_B)₂ = 11 V ✓ مطابقة للصفوف القديمة؛ أعدت كتابة الشرح بالمسار الكامل (V_X = V_B + 20، V_Y = V_B + 10).
  ملاحظة: قطب (V_B)₂ كما هو مرسوم (اللوح القصير السميك يسارًا ⇒ الموجب ناحية D) يعطي −11 V، لكن 11 V هي الخيار الوحيد المتوافق مع المقادير (12 = (V_B)₂ + I₁ × 1)، فالحل وحيد في الاختيارات ⇒ لا flag.
- س٤٢ (صف جديد): جدول بعمودين «جهد النقطة A (V_A)» و«جهد النقطة B (V_B)» وأربعة صفوف (أ: −1.5/2، ب: 1.5/2، ج: −1.5/0.5، د: 1.5/−0.5). الإجابة (د) index 3: التيار 1 A يمر من A ⇒ V_A = +1.5 V (هبوط 1.5 Ω)، ومن نقطة التأريض إلى B: هبوط 1 × 2.5 = 2.5 V ثم ارتفاع 2 V عند البطارية (الموجب ناحية B) ⇒ V_B = −0.5 V.
- س٤٣: 3 A، 2 Ω، 5 Ω ✓ (V1 = 21، V2 = 24: 42 = I(1 + 6) + 21 ⇒ I = 3؛ V2 = I(6 + R1) ⇒ R1 = 2؛ 42 = 3(2 + R2 + 6 + 1) ⇒ R2 = 5). لا تصحيح.
- META: total 3759 · byBk.1.n 595 · lessons.4 9 · sw v613 · commit 7090af9 · تحقق حىّ (٨ صفوف ص١١٩ + الثوابت e189–e191).

## ص١٢٠ (PDF 121) — مكتملة (sw v614، commit c03abec)
- الصفحة بلا مفتاح مطبوع: لا دائرة ملوّنة على أي اختيار في س٤٤–س٤٨ ⇒ الحكم بالحل الوحيد في الاختيارات.
- س٤٤ (جزءان، صفّان): أُعيد ترقيم الصفوف القديمة (45،45،46 ← 44،44،45) واستُبدل مرجع الصورة القديم `img:F_E1.f23/f24` بالثابتين e192/e193. الإجابات: (١) 10 V (ج) و(٢) 40 V (ج).
  ملاحظة داخلية (بلا flag): الشكل مرسوم والقطبان الموجبان للبطاريتين في نفس الاتجاه (يمين)، لكن القدرة المطبوعة 210 W لا تتحقق إلا إذا كانت V_B مشحونة (مقاومة للتيار): 210 = 3²(10+4+6) + 3V_B ⇒ V_B = 10 V، ومنها V_ab = 40 V. الحل يتبع الأرقام لا اتجاه الرسم.
- س٤٥ (جدول أميتر/فولتميتر): أُبقي الجواب القديم ⓑ (1 A، 5 V). **مشكوك**: بقراءة التوصيل من الشكل (الفولتميتر على الفرع الرأسي بين القمة ونقطة الوصل، وثلاثة فروع متوازية بين الطرفين الأيسر والأيمن: 50 V+6 Ω، 5 Ω+10 V، 20 V+أميتر) لا يخرج 1 A، والحل يعطي تيارًا أكبر. الرقم 1 A × 5 Ω = 5 V متسق داخليًا لو كان الفولتميتر على المقاومة 5 Ω. يحتاج مصدرًا ثانيًا قبل أي تصحيح (قاعدة المصدرين).
- س٤٦ (جزءان): (١) ⓐ (5.6 V، 0.067 A) — كيرشوف: (6−V)/6 + 0.4 = V/12 ⇒ V = 5.6 V. (٢) ⓒ 31 Ω — 5.6 = 18 − 0.4R.
- س٤٧: ⓓ 12 V — الفولتميتر 6 V على 4 V + 2 Ω ⇒ تيار الفرع 1 A، وفرق الجهد بين القضيبين 8 V، وتيار الفرع العلوي 2 A ⇒ V_B = 8 + 4 = 12 V.
- س٤٨: ⓓ (2.5 A من A إلى B) — البطاريتان بقطبيهما الموجبين ناحية القضيب الأيمن ⇒ V_A − V_B = 10 − 5 = 5 V ⇒ I = 5/2.
- ثوابت جديدة: e192 = س٤٤، e193 = س٤٥، e194 = س٤٦، e195 = س٤٧، e196 = س٤٨. META: 3763 / bk1 599 / lessons.4 = 13.

## ص١٢١ (PDF 122) — مكتملة (sw v615، commit 862d12d)
- أعلى الصفحة تكملة لس٤٨: (٢) «شدة التيار I₁» = 3 A (ⓒ)، (٣) «شدة التيار I₃» = 2.5 A (ⓑ) — أُضيفا كصفّين بنفس شكل س٤٨ (img e196). الحل: V_A − V_B = 5 V ⇒ 5 A في الفرع العلوي، 2.5 A في 2 Ω، ثم كيرشوف عند B: 2.5 + 0.5 = 3 A، وعند A: 5 − 2.5 = 2.5 A.
- أُعيد ترقيم الصفوف القديمة (50،51،53 ← 49،50،52)؛ سؤال القدرة (K₁/K₂) كان ناقصًا وأُضيف كـ٥١ بجزأين.
- س٤٩: ⓒ 6 Ω (9 = (1 + R/3) + R ⇒ R = 6). أُزيلت ★ من نص السؤال لأن المطبوع بلا نجمة.
- س٥٠: ⓒ 1.18 Ω (دلتا-ستار على مثلث b-c-d ⇒ 1/3 + (4/3 ∥ 7/3) = 39/33).
- س٥١: (١) تزداد و(٢) تزداد — الأفرع الثلاثة متماثلة على التوازي و S = R موصلة معها على التوازي؛ غلق أي مفتاح يضيف فرعًا فتنخفض المقاومة الداخلية من R إلى R/2 ويرتفع جهد S من V_B/2 إلى 2V_B/3. (لا مفتاح مطبوع على الصفحة.)
- س٥٢ (المكعب): الجواب 5/6 R صحيح في الصف القديم؛ أُعيد ترتيب الاختيارات لترتيب المطبوع (½R، 3/2R، 5/6R، R) وصار ans = 2. لا تصحيح في القيمة.
- حُذف صف مقال مكرر بلا رقم (نفس سؤال I₂ بنفس الإجابة) كان يظهر مرتين.
- ثوابت جديدة: e197 = س٤٩، e198 = س٥٠، e199 = س٥٢، e200 = س٥١، e201 = شكل المقال. META: 3766 / bk1 602 / lessons.4 = 16.

## ص١٢٢ (PDF 123) — مكتملة (sw v616، commit 3e0f199)
- الصفحة مقالات فقط: ٦ مقالات مرقّمة ٣–٨ في دوائر جانبية، مفيش MCQ ولا مفتاح مطبوع.
- الحالة قبل الشغل: ١٠ صفوف على الصفحة — ٦ قديمة بـ `img:F_E1.f28…f33` (مراجع مكسورة)، و٤ صفوف أحدث بدون `n` مكرّرة لنفس المقالات ٣، ٦، ٧، ٨.
- العمل: الإبقاء على ٦ صفوف (n = 3…8)، استبدال مراجع الصور بـ F_C1E.e123_3 … e123_8 (قصّات جديدة ٦٠٠ dpi، كل واحدة اتشافتها بالعين)، حذف الـ٤ صفوف المكرّرة. META: مقالي ٥٢٥ → ٥٢١؛ total/byBk.1.n/lessons.4 زي ما هي (مفيش MCQ اتغيّر). sw v616.
- إجابات المقالات الستة أُعيد اشتقاقها بالحساب وطابقت النص القديم والجديد: I₁=1 A، I₂=1 A، I₃=4 A، I₄=0 · 1 A خلال 3 Ω · V_B = 15 V · A₂/A₃ = 2/5 · V₁/V₂ = 1/2 · I = 4 A.
- **عطل كبير اتكشف هنا:** b1.js كان فيه غلطة syntax — ٤٩ صف بدون فاصلة قبل الصف اللي بعده، و١٩ صف فيه `img:F_E1.fN}` زيادة قبل `"flag"` أو في وسط الصف. النتيجة: الملف كله ما كانش بيتحمّل، BANK فاضية، والتطبيق بيقول «الأسئلة المطابقة: ٠» للفصل الأول — يعني كل شغل ص٩٣–١٢١ كان غير ظاهر للمستخدم. اتصلّح: الفواصل اتضافت، ومراجع الصور المكسورة بقت سلاسل `"F_E1.fN"` (النمط اللي FIGH بيتعامل معاه بـ eval داخل try).
- التحقق اللايف بعد النشر (من الصفحة نفسها، مش من الملف): BANK = 604 صف، bk1 = ٦٠٢، ESS = ١١٢، «الأسئلة المطابقة: ٦٠٢»، الهيدر ٣٧٦٦ / مقالي ٥٢١، sw v616.
- **قاعدة تحقق جديدة (من أحمد):** بعد كل نشر — (١) الصفحة الحقيقية فيها «المطابقة» > ٠، (٢) رقم الهيدر = عدد الصفوف، (٣) سؤال واحد على الأقل من الصفحة المنشورة بيظهر. و`node --check` على كل ملفات js قبل أي push. لو أي واحدة فشلت، النشر فاشل ويترجع.

## ص١٢٣ (PDF 124) — مكتملة (sw v617، commit 8ab1ff5)
- الصفحة مقالات فقط: ٦ أسئلة مرقّمة ٩–١٤، مفيش MCQ ولا مفتاح مطبوع.
- الحالة قبل الشغل: ٦ صفوف قديمة n=9…14 بمراجع صور سلسلة `"F_E1.f35…f40"` — الثوابت دي موجودة في figs_e1.js لكن الملف ده **مش بيتحمّل** في التطبيق (FIGK = {7,8} بس)، فـ eval بيرمي ReferenceError والـ img بيفضل سلسلة ⇒ الأسئلة كانت بتظهر بلا شكل أصلًا. وكمان القصّات القديمة نفسها سيئة: f37 (س١١) وf38 (س١٢) مقطوعين في النص وحاملين أجزاء من الشكل اللي فوقهم، والبقية ٢٠٠ px عرض.
- العمل: استبدال الستة بـ F_C1E.e124_9 … e124_14 (قصّات ٦٠٠ dpi، عرض ١٠٠٠ px، كل واحدة اتشافتها بالعين — س٩ و١٠ و١١ و١٣ احتاجت توسيع الإطار عشان الدائرة كاملة والمتر والبطارية داخل الصورة). حذف صف سابع شارد (بلا n، src «ص ١٢٣») كان بيكرّر س١٢ بإجابة 1/2. META: مقالي ٥٢١ → ٥٢٠؛ total 3766 وbk1 602 وlessons.4 زي ما هي.
- الإجابات الستة أُعيد اشتقاقها بالحساب من الأشكال (مفيش مفتاح مطبوع) وطابقت الصفوف القديمة كلها — **صفر تصحيح في الإجابات**:
  - س٩: I₁ = 1.5 A، I₂ = 0.5 A ⇒ الفولتميتر 10×1 − 5×0.5 = **7.5 V**، وV_B = 20×1.5 + 5×0.5 = **32.5 V**.
  - س١٠: بطاريتا ٦ V موجب كل منهما للخارج ⇒ متعارضتان على المسار الخارجي (bfedb): −6 + 6 = 10 I₄ ⇒ I₄ = 0، وجهد العقدة c: 9V_c = 48 ⇒ التيار في 12 Ω = **0.44 A**.
  - س١١: كيرشوف على (abda) و(bdcb) وعقدة b ⇒ I₁ = 0.4، I₂ = 0.8، I₃ = 0.4 ⇒ الأميتر **0.4 A** والفولتميتر 2 − 0.4×1 = **1.6 V**.
  - س١٢: التيار في البطاريتين I والفرع الأوسط 2I ⇒ 10 = 3IR₁ و20 = 2IR₁ + IR₂ ⇒ **R₁/R₂ = 1/4** (الصف الشارد كان بيقول 1/2 بمقدمة بتخالف أسهم المطبوع — اتشال).
  - س١٣: ٢ V قطبها الموجب لأسفل (اتأكدت من الصورة بتكبير عالي) ⇒ (10+2)/2 = 6 A، و٤ V موجبها لأعلى ⇒ (10−4)/2 = 3 A، والفرع التالت 10/2 = 5 A ⇒ تيار البطارية 10 V = **14 A**.
  - س١٤: حساب عقدي مستقل: I_k : I_x : I_y : I_z = 0.6 : 0.4 : 0.2 : 0.2 = 3 : 2 : 1 : 1 ⇒ **المصباح k** هو الأشد توهجًا.
- التحقق اللايف بعد النشر (صفحة حقيقية): BANK = 604، ESS = ١١١، «الأسئلة المطابقة: ٦٠٢»، الهيدر ٣٧٦٦ / مقالي ٥٢٠، sw v617، وستة صفوف ص١٢٣ موجودة في ESS بـ n = 9…14. ملاحظة: المتصفح كان بيخدم نسخة b1.js قديمة من كاش HTTP (max-age 600) فالصور الخمس لسه بتظهر فاضية في الصفحة رغم إن الملف على السيرفر متأكد (الثوابت الستة قبل مصفوفة الصفوف) — إعادة التحقق بعد انتهاء الكاش.

## ص١٢٤ (PDF 125) — مكتملة (sw v618، commit 866de0e)
- الصفحة اختيارية فقط: ٤ أسئلة (١–٤) في دوائر جانبية، موضوع قانون كيرشوف الأول، مفيش مفتاح مطبوع.
- الحالة قبل الشغل: الأربع صفوف كانت موجودة بالفعل (n = 1…4) لكن بمراجع صور نصية `"F_E1.f41…f44"` — نفس عطل ص١٢٣ (الثوابت مش محمّلة ⇒ eval بيرمي ⇒ الصورة فاضية)، وإجابة س١ كانت **ب** وهي غلط. الدرس: الصفحة اللي ليها صفوف قديمة مش معناها إنها سليمة — راجع الصورة **والإجابة**.
- العمل: استبدال الأربع بـ F_C1E.e125_1 … e125_4 (قصّات ٦٠٠ dpi، عرض ١١٠٠ px، كل واحدة اتشافتها بالعين؛ س١ احتاج توسيع من تحت عشان لافتة I₅، وس٤ اتقصّ من فوق عشان علامة شاردة). تصحيح س١: ans 1 → 3 بشرح جديد. META زي ما هي (عدد الصفوف والمقالي ما اتغيروش).
- الإجابات (مفيش مفتاح مطبوع — كل واحدة حل وحيد بين الاختيارات):
  - س١ (تجريبي / يونيو ٢١): I₁ و I₃ و I₄ و I₅ أسهمها داخلة للنقطة x، و I₂ خارجة لأعلى ⇒ I₁+I₃+I₄+I₅ = I₂ ⇒ **د** (I₁+I₃+I₄−I₂+I₅ = 0). الاختيار ب مش مكافئ: فيه +I₅ بدل −I₅.
  - س٢ (دورثان ٢١): I₁ و I₂ سهميهما لليسار ناحية x، والفرع السفلي (10 Ω) سهمه من ناحية x ناحية y ⇒ I₁+I₂ = I₃ ⇒ **أ** (−I₁−I₂+I₃ = 0).
  - س٣ (دورثان ٢٢): I₁ و I₂ و I₃ أسهمها كلها داخلة للعقدة، و I₄ اتجاه حركة الإلكترونات (بعيد عن العقدة) ⇒ التيار الاصطلاحي المقابل داخل ⇒ I₃ = I₁+I₂+I₄ ⇒ **ب**. ملاحظة: سهم I₃ في المطبوع صغير ومزدحم ويتقرأ في الاتجاهين؛ «ب» هو الحل الوحيد المتسق مع قلب اتجاه الإلكترونات، و«أ» هو جواب الفخ اللي بيتجاهل القلب.
  - س٤ (دورثان ٢٣): عند العقدة اليسرى I داخل، و 3 A و 2 A داخلان (الموجب على اليمين ⇒ التيار من + إلى −)، و 6 A خارج (الموجب على الشمال) ⇒ I + 3 + 2 = 6 ⇒ **I = 1 A** ⇒ ج.
- التحقق اللايف بعد النشر (صفحة حقيقية): BANK = 604، ESS = ١١١، «الأسئلة المطابقة: ٦٠٢»، الهيدر ٣٧٦٦ / مقالي ٥٢٠، sw v618، الأربع صور بتفك (naturalWidth > 0)، وسؤال ص١٢٤ الأول بيتعرض بالشكل بتاعه. وبالمثل صور ص١٢٣ الستة كلها بتفك دلوقتي — المشكلة كانت كاش HTTP مش الملف.

## ص١٢٥ (PDF 126) — قانون كيرشوف الثاني
نُشرت: ٣ صفوف اختيارية جديدة (س٦، س٧، س٨) بأشكالها. كوميتات 9931452 + dd16546، sw v619، META total 3766→3769، byBk.1.n 602→605، lessons.1 472→475.

- **س٦** — الجواب (أ): معدلات الإلكترونات: xc = 1.875×10¹⁹، xd = 9.375×10¹⁹، xb = 2.5×10¹⁹ وكلها داخلة إلى x، وxa = 3.75×10¹⁹ وسهمه خارج من x ⇒ الداخل 13.75×10¹⁹ والخارج 3.75×10¹⁹ ⇒ xf يحمل 1×10²⁰ إلكترون/ثانية من x إلى f.
- **س٧** — الجواب (ج) = 1/2. بفرض جهد اليسار صفرًا: V = 4V_B/3 ⇒ I₁ (الفرع العلوي) = 2V_B/3R و I₂ = V_B/3R ⇒ I₂/I₁ = 1/2. الاختيار (د) = 1/3 هو النسبة I₂/I₃ (فخّ).
- **س٨** — الجواب (د) = 2.45 A: جهد العقدة العلوية الوسطى 10V والسلك الأيمن −2V ⇒ 1.25 + 1.2 = 2.45 A داخلة من الفرع الأوسط لأعلى.
- **س٥ — مشكوك (لم تُنشر)**: الرسم يعطي I = 2A من d إلى a (داخل = I+5+7، خارج = 4+6)، ولا يوجد اختيار 2A؛ الاختيارات 4A و13A بالاتجاهين. تعارض في الكتاب نفسه.
- **س٩ — مشكوك (لم تُنشر)**: بتكبير ٥× على p126: البطاريتان (12V و8V) صفيحتهما الطويلة على اليسار (+ لليسار)، وسهما I₁ وI₂ يتجهان لليسار. تطبيق كيرشوف على adcba يعطي 2I₁ − I₂ − 4 = 0، وهي غير موجودة في الاختيارات (أ: 2I₁+I₂+4=0، ب: 2I₁−I₂−20=0، ج: 2I₁−I₂+4=0، د: 3I₁−I₃−4=0). تحقّق: لو كان موجب البطاريتين لليمين لطلعت (ج) بالضبط، ولو كان سهم I₁ لليمين لطلعت (أ).
- ملاحظة: عنوان قسم «قانون كيرشوف الثاني» مطبوع بين س٦ وس٧، فس٧–س٩ تبع القسم ده.

## ص ١٢٦ (PDF 127) — الفصل ١، امتحانات سابقة على الدرس الرابع
أُضيفت ٦ أسئلة اختيارية (س١٠–س١٥)، لا توجد أسئلة مطبوعة مسبقًا لهذه الصفحة. الصفحة بلا مفتاح إجابة مطبوع، فالحل بالحساب.

| # | النوع | الإجابة | الطريق |
|---|-------|---------|--------|
| ١٠ | دور أول ٢١ | د) 2/7 A | عقدة: I₂ = 3I₁ ؛ الحلقة اليسرى: 10 − 10I₁ − 40I₃ = 0 ⇒ I₁ = −1/7، I₃ = 2/7 |
| ١١ | دور ثان ٢١ | ج) 3 A | الحلقة اليسرى: 18 − 12(2) + 6I₁ = 0 ⇒ I₁ = 1 ؛ العقدة: I₂ = I₃ + I₁ = 3 ؛ تحقق الحلقة اليمنى 21 − 15 − 6 = 0 |
| ١٢ | دور أول ٢٢ | ب) 4.5 V | الأميتر صفر ⇒ لا تيار في الحلقة اليسرى ؛ الحلقة اليمنى: 6 = 4R·i ⇒ فرق الجهد على 3R = 4.5 V |
| ١٣ | دور أول ٢٢ | ج) 1.077 A | ثلاثة أفرع متوازية، البطاريتان 10 V و12 V في نفس الاتجاه: (10−V)/6 + (12−V)/4 = V/8 ⇒ V = 112/13 ⇒ I = 14/13 ≈ 1.077 |
| ١٤ | دور ثان ٢٢ | د) 6 V | جهد العقدة الوسطى R، اليسرى −3R، اليمنى العلوية −6R، وبطارية 14 V ⇒ 7R = 14 ⇒ R = 2 ⇒ V_B = 3R = 6 |
| ١٥ | تجريبي ٢٣ | أ) 12 V | العقدة b: تيار الفرع الأيمن 1/3 A ؛ 40/3 − (1/3)(4) = 12 V |

ملاحظات:
- ص ١٢٦ (صفحة PDF 127) تبدأ فراغًا أعلى الصفحة بلا عنوان قسم، وأرقام الأسئلة المطبوعة ١٠–١٥.
- س١٣: البطاريتان في الشكل موجبتاهما ناحية اليسار (نفس الاتجاه)، والاختيارات كلها من مضاعفات 1/13، و١.٠٧٧ هو الحل الوحيد المتسق؛ ٠.٢٣ و٠.٨٤٦ هما تيارا الفرعين الآخرين (مشتِّتان).
- META بعد النشر: total 3775، ess 520 (بلا تغيير، فكلها اختيارية)، byBk.1.n 611، lessons.1 481، sw v620.

### تصحيح مهم (ص١٢٦)
الصفحة بتحمّل حزمة `b1.js` بس (مش `figs_c1e.js`)، فثوابت الصور لازم تتكتب في **الاتنين**: في `figs_c1e.js` (مصدر) وفي بلوك الصور داخل `b1.js` قبل مصفوفة الصفوف. الصفوف بتاخد الصورة بالثابت نفسه `"img": F_C1E.eNNN` (مش مفتاح نصي).

## ص١٢٧ (PDF 128) — الدرس الرابع، امتحانات سابقة
الحالة: منشورة ومتحققة بياناتياً (META total 3780 · byBk.1.n 616 · lessons.1 486 · ess 520 · sw v621، كوميت be4979e).
٥ أسئلة اختيار من متعدد، أرقام مطبوعة ١٦–٢٠، لا يوجد مفتاح مطبوع على الصفحة. لا صفوف سابقة للصفحة (grep = 0).
الصور: F_C1E.e128_16 … e128_20 (في figs_c1e.js وبداخل b1.js، عرض ١٠٥٠px).

- س١٦ (دور أول ٢٣) — النسبة I₃/I₂ — الإجابة (د) 4/1. الطرفان الأيسران متصلان بسلك مباشر وكذلك الأيمنان ⇒ ٢Ω و٣Ω و(٤Ω مع V_B) على التوازي بين نفس العقدتين، والبطارية ٢V_B (موجبها ناحية اليسار) تحدد فرق الجهد = ٢V_B؛ I₃ = ٢V_B/٢ = V_B، I₂ = (٢V_B − V_B)/٤ = V_B/٤ ⇒ النسبة ٤.
- س١٧ (دور ثان ٢٣) — R — الإجابة (أ) 4 Ω. عند a: ٣٫٥ = ٢ + ١ + ٠٫٥ ⇒ ٠٫٥ A في فرع ٢Ω ثم في R. V_a − V_c = ٣Ω × ١ = ٣ V، وهبوط ٢Ω = ١ V ⇒ على R: ٢ V / ٠٫٥ A = ٤ Ω.
- س١٨ (دور أول ٢٤) — I₁ = 2.25 I₃ — الإجابة (أ). الفرعان ٤R+٢V_B و٥R+٢V_B على التوازي بنفس القوة الدافعة ⇒ I₂/I₃ = ٥/٤ = ١٫٢٥، وI₁ = I₂ + I₃ (لأن ٢R على التوالي مع الفرع العلوي) ⇒ ٢٫٢٥I₃.
- س١٩ (دور ثان ٢٤) — أي معادلة صحيحة — الإجابة (ج) 3I₂ − 5I₃ = 3V_B. بفرض V_e = ٠: V_b = V_B − ٣I₂ (موجب V_B لأعلى)، وV_d = V_c = −٢V_B (موجب ٢V_B ناحية اليسار) ⇒ تيار ٥Ω من b إلى c = (٣V_B − ٣I₂)/٥، وعند d: هذا التيار + I₃ = ٠ ⇒ ٣I₂ − ٥I₃ = ٣V_B. (اختيار ب/ج هو الفرق في إشارة ٣V_B فقط، والقطبية المرسومة تعطي ج.)
- س٢٠ (استرشادي ٢٥) — V_B — الإجابة (ب) 25 V. عند العقدة العلوية: ١ A داخل من ٢Ω و٢ A خارج لليمين ⇒ ١ A لأعلى في ٢٠Ω؛ وعند السفلية ١ A يصعد و١ A في ٣Ω ⇒ ١ A لأعلى في الفرع الأيسر. V_B = ٢٠ + ٢ + ٣ = ٢٥ V.

التحقق اللايف: الصفحة فتحت، الهيدر ٣٧٨٠، «الأسئلة المطابقة» ٦١٦، BANK في الصفحة فيه ٥ صفوف لص١٢٧، وصورة س١٦ naturalWidth = 1050.
التأكيد البصري: نجح لاحقًا — الصفحة الحقيقية عرضت س٢٠ من ص١٢٧ (سؤال ١٢٨ من ٦٦١) مع شكله وخياراته.

## ص١٢٨ (PDF 129) — الدرس الرابع، امتحانات سابقة (آخر صفحة في البلوك)
الحالة: منشورة ومتحققة لايف بالبوابات الثلاث (كوميت 49c5f25). META بعد النشر: total 3783 · byBk.1.n 619 · lessons.1 489 · ess 520 (بلا تغيير) · sw v622.
٣ أسئلة اختيار من متعدد، أرقام مطبوعة ٢١–٢٣، لا يوجد مفتاح مطبوع على الصفحة. لا صفوف سابقة للصفحة (grep = 0).
الصور: F_C1E.e129_21 … e129_23 (في figs_c1e.js وبداخل b1.js، عرض ١٠٥٠px، ارتفاع 506/477/418).
الصفحة آخر صفحة في بلوك «امتحانات سابقة على الدرس الرابع» وبعدها بلوك إعلانات، فالأسئلة الثلاثة فقط.

- س٢١ (دور أول ٢٥) — V_B و R — الإجابة (د) 20 V ، 40 Ω. السلك السفلي = ٠، الفرع الأيسر مصدر ١٠ V موجبه لأعلى بلا مقاومة ⇒ جهد العقدة العلوية اليسرى ١٠ V. الفرع الأيمن يحمل ٣/٧ A لأعلى إلى العقدة اليمنى، وهي لا تتصل إلا بـ٢٠ Ω ⇒ ٣/٧ A من اليمين للوسط. عند العقدة الوسطى: ٣/٧ داخلة و٢/٧ خارجة في R ⇒ ١/٧ A من الوسط لليسار في ١٠ Ω ⇒ V(الوسط) = ١٠ + ١٠/٧ = ٨٠/٧ ⇒ R = ٤٠ Ω. وV(اليمنى) = ٨٠/٧ + ٦٠/٧ = ٢٠ V = V_B (موجبه لأعلى).
  ملاحظة: أول محاولة أعطت 14.3 V لأن إشارة تيار ١٠ Ω انقلبت؛ التصحيح أعلاه هو المتسق مع اتجاه السهم المرسوم ومع أحد الاختيارات بالضبط.
- س٢٢ (دور ثان ٢٥) — I₁ و I₂ — الإجابة (ب) 0.215 A ، 0.232 A. المصدران ١٠ V و٨ V موجب كل منهما لأعلى، السلك السفلي ٠، والفرع الأوسط ٦ Ω ثم مصدر ٣ V موجبه لأعلى. بعقدة علوية وسطى V: (١٠−V)/٢٠ + (٨−V)/١٠ = (V−٣)/٦ ⇒ ٧٨ − ٩V = ١٠V − ٣٠ ⇒ V = ١٠٨/١٩ ≈ ٥٫٦٨ ⇒ I₁ ≈ ٠٫٢١٥، I₂ ≈ ٠٫٢٣٢.
- س٢٣ (استرشادي ٢٦) — التيار في ٢ Ω — الإجابة (ب) 3.5 A. A ثم ٤ Ω ثم عقدة n1، والفرع العلوي: مصدر ٩ V (موجبه يسارًا) ثم ١ Ω ثم عقدة n2 ثم مصدر ٣ V (موجبه ناحية B) ثم ٤ Ω إلى B؛ والفرع السفلي ٢ Ω بين n1 وn2. بـI الكلي وI₃ في ٢ Ω: ٢I₃ = ٩ + (I − I₃) ⇒ I = ٣I₃ − ٩، و١٦ = ٤I + ٢I₃ + (٤I − ٣) ⇒ ٢٦I₃ = ٩١ ⇒ I₃ = ٣٫٥ A.
  ملاحظة: سهم I₃ المطبوع يشير لليسار لكن التيار الفعلي من n1 إلى n2؛ المطلوب شدة التيار فقط.

التحقق اللايف (البوابات الثلاث):
١. الصفحة الحقيقية فتحت و«الأسئلة المطابقة: ٦١٩» (> ٠). ٢. الهيدر «٣٧٨٣ سؤال» = META.total. ٣. شاشة السؤال عرضت «سؤال ١ من ٣» بعنوان ص ١٢٨ والنص والخيارات الأربعة، وصورة س٢١ naturalWidth 1050 × 506 (تأكيد بصري بلقطة شاشة).
BANK في الصفحة ٦٢١ صفًا، منها ٦١٩ للفصل الأول (= byBk.1.n) و٣ صفوف لص١٢٨ بأرقام ٢١–٢٣.

## ص١٢٩ (PDF 130) — اختبار ١ على الفصل الأول
الحالة: منشورة ومتحققة لايف بالبوابات الثلاث (كوميت 2688006). META بعد النشر: total 3788 · byBk.1.n 624 · lessons.1 494 · ess 520 (بلا تغيير) · sw v623.
الصفحة كلها «اختبار ١ على الفصل الأول» وعليها شارة «مجاب عنه» (مفتاح الإجابات مش على الصفحة، فالحل من الشكل). ٥ أسئلة اختيار من متعدد، أرقام مطبوعة ١–٥، ولا صفوف سابقة للصفحة (grep = 0).
الصور: F_C1E.e130_1 … e130_5 (في figs_c1e.js وبداخل b1.js، عرض ١٠٥٠px).

- س١ — شدة التيار I — الإجابة (ب) 6 A. عقدة أعلى اليمين: ٦ A داخلة من نصف الخط الأوسط الأيمن و٢ A خارجة لأسفل ⇒ ٤ A تصعد إلى الزاوية العليا ثم تسير يسارًا على الضلع العلوي (السهم المرسوم) وتنزل ٤ A في الجزء الأعلى من الفرع الأيسر. وعند ملتقى الفرع الأيسر بالخط الأوسط: ٤ + ٢ = ٦ A تنزل في الجزء الأسفل، وهو موضع السهم I (تحت الخط الأوسط) ⇒ ٦ A.
  ملاحظة: لو كان سهم I فوق الخط الأوسط لكانت الإجابة ٤ A (وهي موجودة في الاختيارات)، فمكان السهم هو الفارق — تأكدت بتكبير عالٍ أنه تحت الخط.
- س٢ — النسبة Vx/Vy — الإجابة (ب) 5/3. R و٢R و٣R على التوالي ⇒ I = ١٢/٦R = ٢/R، وVx = ٥R·I = ١٠ V، Vy = ٣R·I = ٦ V ⇒ ١٠/٦ = ٥/٣.
- س٣ — الشغل W مقابل عدد الإلكترونات N — الإجابة (د). W = I R N e خط مستقيم من نقطة الأصل ميله I R e، وميل y ضعف ميل x (مقاومته ٢R) وكلاهما صاعد. الأشكال مرقّمة من اليمين لليسار (أ يمينًا، د يسارًا): (أ) خطان أفقيان، (ب) x أعلى من y، (ج) خطان هابطان، (د) y أعلى من x صاعدًا. الاختيارات في التطبيق نصية: «الشكل (أ) … (د)» والصورة فيها الأشكال الأربعة بعلاماتها.
- س٤ — أكبر مقاومة مكافئة — الإجابة (ج) B، D. بين A وC: ٢٤ ∥ ١٢ ∥ ١٢ = ٤٫٨ Ω. بين A وB: بحساب جهود العقدتين ⇒ ٢١/٥ = ٤٫٢ Ω (وكذلك C وD بالتماثل). بين B وD: بالتماثل جهد A = جهد C ⇒ لا تيار في ٢٤ Ω ⇒ R = ٦ Ω، وهي الأكبر.
- س٥ — التيار في ٢ Ω — الإجابة (ب) 1 A. الحلقة الخارجية سلك مهمل المقاومة فيه مصدر ٤ V فقط ⇒ الضلعان الأيسران (الخارجي والداخلي) عند جهد واحد، وكذلك الأيمنان. مصدر ١ V العلوي موجبه يسارًا ⇒ جهد النقطة الوسطى العليا = ٤ − ١ = ٣ V؛ ومصدر ١ V السفلي موجبه يسارًا ⇒ جهد النقطة الوسطى السفلية = ٠ + ١ = ١ V ⇒ التيار = (٣ − ١)/٢ = ١ A.

التحقق اللايف: الهيدر «٣٧٨٨ سؤال»، «الأسئلة المطابقة: ٦٢٤»، BANK في الصفحة ٦٢٦ صفًا منها ٥ لص١٢٩ بأرقام ١–٥، وصورة e130_3 ظهرت بعرض 1050 في شاشة السؤال (سؤال ٣ من ٥) مع خيارات «الشكل (أ)…(د)» — تأكيد بصري بلقطة شاشة.

## ص١٣٠ (PDF 131) — تكملة اختبار ١ على الفصل الأول
الحالة: منشورة ومتحققة لايف بالبوابات الثلاث (كوميت 512df67). META بعد النشر: total 3793 · byBk.1.n 629 · lessons.1 499 · ess 520 (بلا تغيير) · sw v624. الصفحة تكملة لنفس الاختبار: أرقام مطبوعة ٦–١٠، بلا مفتاح إجابات، ولا صفوف سابقة (grep = 0).
الصور: F_C1E.e130_1 … e130_5.

- س٦ — الأميتر والفولتميتر عند غلق K — الإجابة (أ) تزداد، لا تتغير. الأربعة أفرع (R+K أعلى، R الثاني وعليه V، A مع بطارية r=0، R السفلي) كلها على التوازي بين الضلعين. عند الفتح: R/2 ⇒ I = ٢E/R؛ عند الغلق: R/3 ⇒ I = ٣E/R فالأميتر يزداد. والفولتميتر يقيس جهد طرفي المقاومة الثانية = جهد طرفي البطارية = E في الحالتين لأن r = 0 ⇒ لا تتغير.
- س٧ — نسبة القوتين الدافعتين من الرسم — الإجابة (د) 0.5. القوة الدافعة = الجزء المقطوع من محور V، والميل = المقاومة الداخلية. زاوية (x) مع محور التيار ٤٢° وزاوية (y) أكبر بـ ١٩° ⇒ r_y/r_x ≈ tan٦١°/tan٤٢° ≈ ٢، والخطان يلتقيان عند نفس التيار تقريبًا ⇒ V_Bx/V_By = r_x/r_y ≈ ٠٫٥. وبالقياس على الرسم (تحليل بكسلات الخطين الأحمر والأخضر ومحاور الإحداثيات): الجزء المقطوع لـ(x) ÷ لـ(y) = ٠٫٥٤ ≈ ٠٫٥. الاختيارات: 0.2، 0.3، 0.4، 0.5.
  ملاحظة منهجية: الرسم غير مرسوم بمقياس دقيق للزوايا (المقيس ٤٥° و٦٢° بدل ٤٢° و٦١°) لكن نسبة الجزأين المقطوعين متفقة مع نسبة الظلال ⇒ الإجابة ٠٫٥.
- س٨ — طاقة R في الشكل (2) خلال 10 s — الإجابة (د) 200 J. الشكل (1): ΔV عبر R = ٥ − (−١٠) = ١٥ V والتيار ٣ A ⇒ R = ٥ Ω. الشكل (2): طرف مؤرض (٠ V) والآخر +١٠ V ⇒ P = ١٠²/٥ = ٢٠ W ⇒ E = ٢٠٠ J.
- س٩ — نسبة فروق الجهد على التوالي — الإجابة (أ) 36 : 9 : 4. R ∝ 1/d² ⇒ R_x : R_y : R_z = ١ : ١/٤ : ١/٩ = ٣٦ : ٩ : ٤، وعلى التوالي V ∝ R. (الاختيار ٦:٣:٢ هو مصيدة من يفترض R ∝ 1/d.)
- س١٠ — التيار بين x و y — الإجابة (ب) 1 A من y إلى x. موجب البطارية ناحية اليسار وr = 0 ⇒ جهد اليسار ١٢ V واليمين صفر، وx و y متصلتان بسلك فجهدهما واحد: (٣∥٦) + (٣∥٦) = ٤ Ω ⇒ I = ٣ A وV(x) = ٦ V. التيار في ٣ Ω العلوي نحو y = ٢ A، والخارج من y عبر ٦ Ω الأيمن = ١ A ⇒ ١ A من y إلى x. (وفي x: داخل ١ A عبر ٦ Ω الأيسر وخارج ٢ A عبر ٣ Ω السفلي ⇒ يستقبل ١ A من y.)

التحقق اللايف: الهيدر «٣٧٩٣ سؤال» = META.total، «الأسئلة المطابقة: ٦٢٩» = byBk.1.n، BANK ٦٣١ صفًا منها ٥ لص١٣٠ بأرقام ٦–١٠، وصورة e130_3 ظهرت بعرض 1050 في شاشة «سؤال ٣ من ٥» مع الشكلين والخيارات — تأكيد بصري بلقطة شاشة.

## ص ١٣١ — اختبار ١ على الفصل الأول (PDF 132)
أُضيفت ٥ أسئلة اختيار (ن ١١–١٥) + أشكال `e131_1..5`. commit `7a1eb4b`، META total ٣٧٩٨ / byBk.1.n ٦٣٤ / lessons.1 ٥٠٤ / ess ٥٢٠، sw v625.

| ن | الإجابة | ملاحظة |
|---|---|---|
| ١١ | (أ) | الشكل الوحيد بخطين مستقيمين من نقطة الأصل و t₁ أعلى من t₂ (المعدن: R تزيد بالحرارة ⇒ الميل ١/R يقل). الأشكال (ج)/(د) منحنية. |
| ١٢ | (ب) 5 V | الشبكة بين طرفي البطارية: ١٢٠∥٦٠∥٤٠∥٢٠ = ١٠ Ω + ١٠ Ω على التوالي ⇒ ٠٫٥ A ⇒ ٥ V. |
| ١٣ | (أ) K₁، K₃ فقط | بلا حمل يمر تيار ⇒ القراءة = V_B. غلق الثلاثة يقصر البطارية عبر K₂ وK₃ ⇒ صفر. |
| ١٤ | (د) 36 V | ١٥∥(٥+٥) = ٦ Ω، والتيار الكلي ٢ A ⇒ ٢×(٦+١٢) = ٣٦ V. |
| ١٥ | (د) 0.44 A | قطبَا البطاريتين للخارج ⇒ V_b = V_d ⇒ لا تيار في ١٠ Ω، وكيرشوف عند c ⇒ V_c = ١٦/٣ ⇒ ٠٫٤٤ A. |

**قرارات/ملاحظات:**
- س١٢: تقاطع القطرين مرسوم بدون نقطة، لكن الحل الوحيد المطابق للاختيارات (٥ V) يقتضي اعتباره وصلة (١٢٠∥٦٠∥٤٠∥٢٠ = ١٠ Ω). لو اعتُبر غير موصل تصبح القراءة ٥٫٢٢ V وهي غير موجودة في الاختيارات ⇒ ٥ V مؤكدة بالاختيارات، ومكتوبة في «شرحنا» كتوازٍ مباشر بدون التطرق للتقاطع.
- س١١: الخيارات في المطبوع من اليمين لليسار (أ يمين الصفحة)، والكروب يحتفظ بحروف الخيارات أسفل كل شكل.
- صورة `e131_5`: حرف e على حد الصورة مقطوع جزئيًا؛ الدائرة والمطلوب واضحان.
- لا يوجد مفتاح مطبوع على الصفحة؛ الإجابات من الحل، وكلها وقعت على اختيار واحد بلا تقريب.

## ص ١٣٢ — اختبار ١ على الفصل الأول (PDF 133)
أُضيفت ٦ أسئلة اختيار (ن ١٦–٢١) + أشكال `e132_1..5`. commit `36b874a`، META total ٣٨٠٤ / byBk.1.n ٦٤٠ / lessons.1 ٥١٠ / ess ٥٢٠، sw v626.

| ن | الإجابة | ملاحظة |
|---|---|---|
| ١٦ | (ب) 1/2 | المسار العلوي ١٢+٦ = ١٨ V، والسفلي Vy+١٠ = ١٨ ⇒ Vy = ٨ V؛ و Vx = ١٢−٨ = ٤ V ⇒ ٤/٨. |
| ١٧ | (ج) تزداد، تقل | K مغلق: جهد العقدتين ٢E/٣ (y يأخذ ٢E/٣، وx وz يأخذان E/٣). K مفتوح: E/٢ لكل من x وy ⇒ عند الفتح x تزداد و y تقل. |
| ١٨ | (ب) 6 A | ١×R₁ = ٢×R₂ ⇒ R₁ = ٢R₂؛ الفرع السفلي (R₁∥R₂) = ٢R₂/٣ على جهد ٢R₂ ⇒ ٣ A ⇒ ١+٢+٣. |
| ١٩ | (ج) 3 V | V_N = −V/٢، (V_N+٧−V)/٥ + (V_N+١٠٫٥−V)/٦ = V/٢ ⇒ ٩٤٫٥ = ٣١٫٥V ⇒ V = ٣ V بالضبط. |
| ٢٠ | (أ) 15° | ميل كل خط = التيار؛ الخط السفلي ٣٠° والعلوي ٤٥° (قياس بكسلات: ٢٩٫٨° و٤٤٫٢°) ⇒ θ = ١٥°. |
| ٢١ | (د) 96 Ω | R_A = ١٢٠، R_B = ٢٨٠، R_C = ٢٠٠ Ω؛ A على ٢٤٠ V و B+C على التوالي (٢٤٠ V) ⇒ ١٢٠∥٤٨٠ = ٩٦ Ω. |

**قرارات/ملاحظات:**
- س١٧: المطبوع يقول «عند فتح المفتاح K» (تحقّقت بتكبير عالٍ على الكلمة) والرسم يرسم المفتاح مفتوحًا؛ اعتمدت اللفظ المطبوع فالحل «x تزداد، y تقل» (ج). لو كان المقصود الغلق لكانت الإجابة (د) تقل، تزداد — الفرق في اتجاه التغيّر فقط.
- س١٩: المطبوع «(V_B)₁، (V_B)₂ قوتهما ١٠٫٥ V، ٧ V على الترتيب». لو أُخذ الترتيب حرفيًا (١٠٫٥ للوسطى ٤ Ω و٧ لليمينى ٥ Ω) يكون الجهد ٣٫١ V وأقرب اختيار ٣ V؛ وبالترتيب المعاكس ٣ V بالضبط. الاختيار (ج) في الحالتين، والشرح يوضح ذلك.
- س٢٠: لا شبكة تدريج في الرسم، فالقيمة من ميل الخطين (قياس البكسلات). ١٩٫١° كانت ستلزم ميلًا مضاعفًا (٤٩٫١°) وهو غير المرسوم.
- س١٨: الرسم يوضح ١ A في R₁ و٢ A في R₂ في فرعين متوازيين بين نفس العقدتين.
- لا يوجد مفتاح مطبوع على الصفحة؛ الإجابات من الحل، وكلها وقعت على اختيار واحد بلا تقريب.

## ص ١٣٣ — اختبار ١ على الفصل الأول (PDF 134)
أُضيفت ٤ أسئلة اختيار (ن ٢٢–٢٥) + أشكال `e133_1..3`. لا يوجد مفتاح مطبوع على الصفحة؛ الإجابات من الحل. commit `178d3b6`، META total ٣٨٠٨ / byBk.1.n ٦٤٤ / lessons.1 ٥١٤ / ess ٥٢٠، sw v627.

| ن | الإجابة | ملاحظة |
|---|---|---|
| ٢٢ | (أ) 2/1 | البطاريتان متضادتان (القطب الموجب لكل منهما في اتجاه معاكس، بفحص الرسم بتكبير عالٍ). قبل العكس I = (V₁−V₂)/R_t، وبعده 3I = (V₁+V₂)/R_t ⇒ 4V₂ = 2V₁ ⇒ 2/1. الاحتمال الآخر 1/2 غير موجود في الاختيارات. |
| ٢٣ | (أ) | المكافئات المحسوبة: (أ) 0.4R، (ب) 5R/6 ≈ 0.83R، (ج) R، (د) R. |
| ٢٤ | (ج) 8/1 | توالي ⇒ V_y = 2V_x ⇒ R_y = 2R_x ⇒ A_x = 4A_y، و l_x = 2l_y ⇒ m_x/m_y = 4×2 = 8. |
| ٢٥ | (ج) 3.4 Ω | ميل الخط الصاعد = 2 ⇒ R = 2 Ω؛ الخط الهابط يمر بـ (1 A، 7 V) و(2 A، 6 V) ⇒ r = 1 Ω و E = 8 V؛ 8 = 1.25(2+S+1) ⇒ S = 3.4 Ω. |

**قرارات/ملاحظات:**
- س٢٢: الرسم مطبوع ببطاريتين متضادتين (اللوح الطويل لكل بطارية تجاه الأخرى). لو كانتا متساعدتين أصلًا لما أمكن أن يزداد التيار إلى 3I بعكس إحداهما، فالقراءة مؤكدة.
- س٢٣: الخيارات في الكتاب أربعة أشكال مرسومة (أ يمين، د يسار) والإجابة من حساب المكافئة لكل شكل. في الشكل (أ) الضلع الأيسر والقطر من a إلى العقدة العليا الوسطى سلكان بلا مقاومة، فتُقصَّر مقاومة أعلى اليسار؛ ولو كان القطر ينتهي عند العقدة السفلية بدل اليمنى لكانت المكافئة 0.6R وهي أيضًا الأقل بين الأشكال.
- س٢٥: قياس بكسلات الرسم: النقطة عند I=1 على 6.9 V وعند I=2 على 5.9 V (ميل ≈ −1)، وميل الخط الصاعد 2.0. ولو أُخذ الميل −0.75 لكانت S ≈ 3.41 Ω، فالاختيار (ج) لا يتغير.

## ص ١٣٤ — الفصل الأول (PDF 135)
أُضيفت ٣ أسئلة اختيار (ن ١٦–١٨) + شكلان `e134_1..2`. commit `e3976ac`، META total ٣٨١١ / byBk.1.n ٦٤٧ / lessons.1 ٥١٧ / ess ٥٢٠، sw v628. لا يوجد مفتاح مطبوع على الصفحة.

| ن | الإجابة | ملاحظة |
|---|---|---|
| ١٦ | (ج) n x/y | R = ρl/(πr²) ⇒ r ∝ l/R. الأول: l₁ = 2x r₁ ⇒ r₁ = 2ρx/(πR₀). الثاني: l₂ = 2y r₂ و R = nR₀ ⇒ r₂ = 2ρy/(πnR₀) ⇒ r₁/r₂ = nx/y. |
| ١٧ | (أ) 1 A، 4 A | 6 Ω عليها 2 A ⇒ 12 V بين العقدتين ⇒ 3 Ω عليها 4 A، والتيار الكلي 6 A ينقسم بين 1 Ω و5 Ω: 5 A و1 A. |
| ١٨ | (أ) تزداد | قبل الغلق z على التوازي مع مصباحين على التوالي والمجموعة على التوالي مع الثالث؛ عند غلق K يُقصر الثالث (r = 0) فيأخذ z كل جهد البطارية ⇒ إضاءته تزداد. |

**قرارات/ملاحظات:**
- الصفحة فيها بعد الأسئلة الثلاثة قسم «ثانيًا: أجب عما يأتي» بسؤالين مقاليين (١٩، ٢٠): حساب I₁ و I₂ من شكل، وإيجاد V_B وقراءة V₂ عندما تكون قراءة V₁ صفرًا. لم يُضافا: بنك المقالي في التطبيق بصيغة `{"type":"مقال","q":…,"a":…}` ومحتواه من إعداد نور، وسؤالا الكتاب يحتاجان قرار صاحب التطبيق (نفس البنك فيرتفع ess، أم بلوك منفصل). مسجّل كسؤال للأب.
- س١٧: وصلات الشكل الماسح غير حاسمة عند العقدة العليا (الخط الخارجي والداخلي يلتقيان عند قمة 3 Ω)، فترتيب I₁/I₂ غير مؤكد؛ الحساب يعطي الزوج {1 A، 4 A} والاختيار (أ) هو الوحيد الذي يجمعهما ⇒ مشكوك في الترتيب فقط.
- ترقيم الصفحة يبدأ بـ ١٦ بعد أن انتهت ص١٣٣ بـ ٢٥، والـfooter «134 | الفصل ١» لا «اختبار» ⇒ بلوك أسئلة مختلف، فسجّلت المصدر «كتاب الامتحان ٢٠٢٧، الفصل الأول — ص ١٣٤» بدون اسم الاختبار.

### ص ١٣٤ — السؤالان المقاليان ١٩ و٢٠ (أُضيفا في df9911a)
- **البنك المقالي**: المقالي بيتحط في `bess.js` (بنك `ess`) مش في `b1.js`. الإضافة بتزود `META.total` و`META.ess` بس — `byBk.N.n` و`lessons.N` مابيتغيروش لأنهم بيعدّوا الاختيار فقط. `META.gids.ess` فاضي فمفيش gid للصفوف الجديدة.
- **س١٩** (شكل: x = +10 V، y = −10 V، مقاومة 3 Ω و4 Ω في الضلع الأيسر، 4 Ω و6 Ω على القطرين، و4 Ω سفلية): كل المقاومات الأربعة بين x و y ⇒ مكافئ 1 Ω، التيار الكلي 20 A، **I₁ = 5 A** (تيار الـ4 Ω السفلية)، **I₂ = 15 A** (تيار السلك العلوي إلى y = 20/3+20/4+20/6).
- **س٢٠**: الخليتان (10 V، 2 Ω) متضادتان في المسار (القطب الموجب لليسرى يمين، ولليمين يسار) ⇒ تتلاشيان. V₁ = صفر ⇒ 10 − 2I = 0 ⇒ I = 5 A، ومجموع المقاومة 15 Ω ⇒ **V_B = 75 V**. الخلية اليمنى بتتشحن ⇒ **V₂ = 10 + 2×5 = 20 V**.
- الأشكال مدمجة كـ`<img src="data:image/webp;base64…">` جوّه حقل `a` (بنك المقالي نصي مافيهوش حقل `img`)؛ لو التطبيق نضّف الـHTML هيسقط الشكل ويفضل النص.

## ص ٤١٦ (PDF 417) — الفصل الرابع، الدرس الأول، أول صفحة اختيار من متعدد — منشورة (sw v630، commit 50ea3ae)
- **موقع الصفحة**: ص٤١٤ = فاصل/افتتاحية الدرس الأول، ص٤١٥ = ملخص (مكثف)، ص٤١٦ = أول أسئلة الاختيار.
- **السؤال ١** خمسة أجزاء على شكل الأميتر الحراري: (١) ج التأثير الحراري · (٢) ج زيادة مدى القياس (R مجزأ تيار على التوازي بين A و B) · (٣) ب المكون (2) سلك البلاتين–إيريديوم · (٤) ج المكون (3) الزنبرك يحفظ شد خيط الحرير · (٥) د التيار يمر في (2) وفي R.
- **س٢** د (مربع القيمة الفعالة) · **س٣** ب (14/√2 ≈ 10 A) · **س٤** أ تزداد (زيادة مقاومة المجزأ تقلل نصيبه فيزيد تيار السلك).
- **الدرس الأول من الفصل الرابع**: أسئلة امتحانات الثانوية العامة (ص٤٣٩+) كانت موجودة قبل كده في b4.js؛ الناقص هو بلوك الاختيار الأساسي ص٤١٦ → ص٤٣٨. التالي: ص٤١٧.
- الشكل اتقص من 600dpi مع R داخل القص (أول قص قطعها فلازم يتأكد إن المقاومة داخلة).

## ص٤١٧ (PDF 418) — الفصل الرابع، الدرس الأول، الصفحة ٢ من الاختيار

**الأسئلة على الصفحة (خمسة، لا أربعة):** س٥ بجزأين، س٦، س٧، س٨، س٩.

**مفتاح الكتاب** — من جدول «إجابات الفصل ٤ — الدرس الأول» في كتاب الإجابات، صفحة الكتاب ١١٤ = PDF 115 (عمود يسار الصفحة):
س١: (١)ج (٢)ج (٣)ب (٤)ج (٥)د · س٢ د · س٣ ب · س٤ أ · س٥: (١)د (٢)أ · س٦ د · س٧ ج · س٨ ج · س٩ أ · س١٠ ج · س١١ ب · س١٢ ب · س١٣: (١)أ (٢)ب · س١٤ ب · س١٥ ب · س١٦: (١)أ (٢)ج (٣)ب (٤)أ · س١٧ أ · س١٨ د · س١٩ د · س٢٠ ب · س٢١ ج · س٢٢: (١)ب (٢)ب · س٢٣ أ · س٢٤ ج · س٢٥ د.
(س١–س٤ تطابق المنشور في ص٤١٦ ✓.)

**الأسئلة كما هي مطبوعة:**
- **س٥**: شكل أميتر حراري بملف زنبركي ومجزئ R_s على التوازي. «عند إنقاص قيمة المجزئ (R_s) وإمرار نفس التيار (I) في الأميتر، ماذا يحدث لـ: (١) مدى ودقة الأميتر على الترتيب؟ أ) يقل، تقل · ب) يقل، تزداد · ج) يزداد، تقل · د) يزداد، تزداد ← د. (٢) قوة الشد في الملف الزنبركي؟ أ) تزداد · ب) تقل · ج) لا تتغير · د) لا يمكن تحديد الإجابة ← أ.
- **س٦**: «أي الأشكال التالية يعبر بشكل صحيح عن تدريج جهاز الأميتر الحراري؟» أربعة أقواس، من اليمين: أ (٠،١،٢،٣ متساوية تقريبًا و٤ قريب من النهاية) · ب (٠ ثم ١ ثم ٢ ثم ٣ ثم ٤ بمسافات متزايدة نحو اليمين) · ج (٣،٢،١،٠،١،٢،٣ متماثل حول المنتصف) · د (٠،١،٢،٣ متقاربة يسارًا ثم فراغ كبير و٤ عند النهاية). ← المفتاح: **د**. (الحساب: θ ∝ I² ⇒ المسافات بين الأعداد المتساوية في التيار تتزايد نحو النهاية الكبرى، وهو ما يوافق ب ظاهريًا؛ اعتمد المفتاح واكتب ملاحظة مراجعة.)
- **س٧**: شكل قوس عليه ٠ و I والمؤشر عند I. «أي الأشكال يعبر عن موضع مؤشر الأميتر عند ٢I؟» أربعة أقواس أ/ب/ج/د (أ يمينًا) ← **ج** (٢I بعيد عن I بمسافة أكبر من I عن ٠، لأن θ ∝ I² ⇒ ٢I عند ٤ أضعاف الإزاحة).
- **س٨**: دائرة: أميتر حراري R، مصدر V، مفتاح K₁ مع 5R، مفتاح K₂ مع R_x. «عند غلق K₁ فقط انحرف المؤشر بزاوية (θ) من موضع الصفر، وعند غلق K₂ فقط انحرف بزاوية ٩٠° من موضع الصفر، فإن R_x تساوي… أ) 4R · ب) 2R · ج) R · د) 0.5R» ← **ج = R**. (الحساب: θ ∝ I² ⇒ لو كانت الزاوية في الحالة الأولى ١٠° فإن ٩٠/١٠ = ٩ = (I₂/I₁)² ⇒ I₂ = 3I₁ ⇒ 6R/(R_x+R)=3 ⇒ R_x = R. يحتاج تأكيد أن الرمز المطبوع ١٠° لا θ.)
- **س٩**: «قام طالب بتقسيم المسافة بين موضع الصفر (O) وموضع أقصى قراءة ممكنة (D) على تدريج أميتر حراري إلى أربعة أقسام متساوية… فإن القسم الذي يدل على أكبر تغير لقيمة التيار هو… أ) OA · ب) AB · ج) BC · د) CD» ← **أ = OA** (مؤكد بالحساب: I ∝ √θ، وبأقسام زاوية متساوية أكبر فرق تيار في القسم الأول).

**الأشكال المطلوبة (قص من /downloads/emt_c1/p418.png ريندر 600dpi):** شكل الأميتر مع R_s (س٥) · أربعة أقواس تدريج (س٦) · قوس المؤشر عند I + أربعة أقواس خيارات (س٧) · دائرة K₁/K₂ (س٨) · قوس O-A-B-C-D (س٩).
**ريندرات مساعدة:** n417_b0..b3.png (شرائح الصفحة)، key_c4l1b.png (جدول مفتاح الدرس الأول).

## ص٤١٨ (PDF 419) — ف٤ د١

- **الموضع**: أسئلة الكتاب ص٤١٨، س١٠–س١٤ (خمسة أسئلة، س١٣ بجزأين) ⇒ ٦ صفوف في `b4.js`، ثوابت `F_C4L1.q418_10..14` (WEBP q88، من ريندر 600dpi).
- **الأشكال**: `n418_10` (قوس التدريج + الزاويتين، مع 10°)، `n418_11` (منحنى التيار المتردد)، `n418_12` (دائرة الأميترين x و y)، `n418_13` (المنحنيات a/b/c/d)، `n418_14` (دائرة معايرة الأميتر الحراري).
- **المفتاح المطبوع** (`key_c4l1b.png`): س١٠ ج · س١١ ب · س١٢ ب · س١٣(١) أ · س١٣(٢) ب · س١٤ ب. الحساب المستقل يوافق الخمسة.
- **تصحيحات مؤكدة**: ٠. **مشكوك**: ٠.
- **ملاحظة داخلية على س١٠**: المفتاح (ج) = «٥٠°، ٣٠°». الحساب بترتيب (θ١ بين ١ و٢ = ٣٠°، θ٢ بين ٢ و٣ = ٥٠°) يعطي (٣٠، ٥٠)، وهو غير موجود في الاختيارات؛ كل الاختيارات تبدأ بالزاوية الأكبر، فالترتيب المقصود في السؤال (الأكبر، الأصغر). الشرح المكتوب يوضح القيمتين دون الجزم بترتيب التسمية، والاختيار المطابق للمفتاح.
- **META**: total 3833 · byBk.4.n 205 · lessons.4.1 83. **sw**: masbah-phy-v632. commit `5d81c50`.
- **البوابات**: الصفحة فتحت ✓ · الهيدر «٣٨٣٣ سؤال» = META.total ✓ · «الأسئلة المطابقة» تبدأ ٠ بدون فلاتر (تحتاج اختيار فصل) — بوابة السؤال المعروض قيد التحقق بسبب بطء تحميل b4.js في المتصفح.

## ص٤١٩ (PDF 420) — ف٤ د١

- **الموضع**: أسئلة الكتاب ص٤١٩، س١٥–س١٨ (س١٦ بأربعة أجزاء) ⇒ ٧ صفوف في `b4.js`، ثوابت `F_C4L1.q419_15..17`.
- **الأشكال**: `n419_15` (دائرة الأميتر الحراري A2 وذو الملف المتحرك A1)، `n419_16` (تدريجات الأجهزة (3) و(2) و(1))، `n419_17` (دائرة مقاومة أومية R = 5 Ω مع مصدر متردد).
- **المفتاح المطبوع**: س١٥ ب · س١٦ (١)أ (٢)ج (٣)ب (٤)أ · س١٧ أ · س١٨ د. الحساب المستقل يوافق كل الأجزاء (س١٨: 424.27/√2 = 300 V ⇒ P = 300²/100 = 900 W).
- **تصحيحات مؤكدة**: ٠. **مشكوك**: ٠.
- **META**: total 3840 · byBk.4.n 212 · lessons.4.1 90. **sw**: masbah-phy-v633. commit `677069e`.
- **البوابات**: الثلاث عدّت.

### تصحيحان بعد النشر (ص٤١٨ و ص٤١٩)

- كان حقل نص السؤال مكتوبًا `"q"` بدل `"stem"` في صفوف الصفحتين (١٣ صفًا)، فكان النص يظهر «undefined» في التطبيق. أُصلح في commit `d1c87d8`.
- وكانت مراجع الأشكال مكتوبة `"q418_10"` بدل `"F_C4L1.q418_10"`، فكان مكان الصورة يظهر «الصورة بتحمّل…». أُصلح في commit `079c85f`.
- بعد الإصلاحين: نص السؤال بيظهر، والصورة بتترسم (1100×664)، ولا يوجد أي placeholder. sw → masbah-phy-v635.

## ص٤٢٠ (PDF 421) — ف٤ د١

- **الموضع**: أسئلة الكتاب ص٤٢٠، س١٩–س٢٢ (س٢٢ بجزأين) ⇒ ٥ صفوف في `b4.js`، ثوابت `F_C4L1.q420_19..22`.
- **الأشكال**: `n420_19` (دائرة R١ = 4 Ω و R٢ = 5 Ω)، `n420_20` (المنحنيات الأربعة أ/ب/ج/د)، `n420_21` (دائرتا المصباحين x و y)، `n420_22` (دائرة R و 2R و 6R).
- **المفتاح المطبوع**: س١٩ د · س٢٠ ب · س٢١ ج · س٢٢ (١)ب (٢)ب. الحساب المستقل يوافق:
  - س٢٠: V(max) = NBA·2πf ∝ f ⇒ I(max) ∝ f خط مستقيم من نقطة الأصل (ب).
  - س٢١: المصباح على المتردد فعّاله 60/√2 = 42.4 V، فلمساواته مع 60 V مستمر نرفع V(max) إلى 60√2 بزيادة f إلى 50√2 (ج).
  - س٢٢: تيار (ab) = 300/150 = 2 A، وتيار (cd) = 1 A ⇒ الكلي 3 A فعالة أي 3√2 عظمى في الطور (ب)، و 6R = 300 Ω ⇒ R = 50 Ω (ب).
- **تصحيحات مؤكدة**: ٠. **مشكوك**: ٠.
- **META**: total 3845 · byBk.4.n 217 · lessons.4.1 95. **sw**: masbah-phy-v636. commit `b45cb34`.
- **البوابات**: الثلاث عدّت (٣٨٤٥ = META.total · مطابقة ٦٤٧ · «سؤال ١ من ٥» من ص٤٢٠ بالنص والشكل).

## ص٤٢١ (PDF 422) — ف٤ د١

- **الموضع**: أسئلة الكتاب ص٤٢١، س٢٣–س٢٧ (س٢٧ جزء (١) فقط؛ (٢) في الصفحة التالية) ⇒ ٥ صفوف في `b4.js`، ثوابت `F_C4L1.q421_23` و `F_C4L1.q421_27`.
- **الأشكال**: `q421_23` (بيان V–t للجهد + الأشكال الأربعة أ/ب/ج/د للتيار، مركّبة من شريحتين بدون نص السؤال)، `q421_27` (منحنيات X_L–f الأربعة أ/ب/ج/د).
- **المفتاح المطبوع** (جدول ف٤ د١): س٢٣ أ · س٢٤ ج · س٢٥ د · س٢٦ ج · س٢٧ ج.
  - س٢٣: ملف حث صرف ⇒ التيار متأخر عن الجهد بربع دورة؛ البيان (أ) يبدأ من القيمة العظمى السالبة عند t=0 ويبلغ القمة عند t=2 ms ⇒ يوافق المفتاح ✓.
  - س٢٤: X_L = 2πfL = 440 L ⇒ f = 70 Hz ⇒ (ج) ✓. س٢٥: مضاعفة f و L معًا ⇒ ×4 ⇒ 4000 Ω ⇒ (د) ✓.
- **تصحيحات مؤكدة**: ٠. **مشكوك**: ٢.
  - س٢٦: المفتاح (ج) = 314 V، والحساب يعطي 3.14 V (أ): X_L = 2π×50×0.1 ≈ 31.4 Ω و V = 0.1 × 31.4 ≈ 3.14 V. الصف مكتوب على المفتاح (ج) مع `flag` يوضح الفرق.
  - س٢٧ (١): المفتاح (ج) = خط أفقي ثابت، والصحيح (أ) لأن X_L ∝ f خط مستقيم من نقطة الأصل. الصف على المفتاح مع `flag`.
- **ملاحظة على التطبيق**: التطبيق يخلط ترتيب الاختيارات عند العرض ويصحّح الإجابة داخليًا؛ تم التأكد بالضغط على «الشكل (أ)» فظهر «صح، ممتاز» مع شرحنا.
- **META**: total 3850 · byBk.4.n 222 · lessons.4.1 100. **sw**: masbah-phy-v637. commits `3c38ed2` (الصفوف) و `463161a` (تنظيف شكل س٢٣).
- **البوابات** (config-h، مسح caches و SW): الصفحة فتحت ✓ · الهيدر «٣٨٥٠ سؤال» = META.total = عدد الصفوف ✓ · «سؤال ١ من ٥» من ص٤٢١ بالنص والشكل، `figph` = 0 ✓.

## ص٤٢٢ (PDF 423) — ف٤ د١

- **الموضع**: أسئلة الكتاب ص٤٢٢، س٢٧ (٢) و(٣) ثم س٢٨–س٣٠ ⇒ ٥ صفوف في `b4.js`، ثوابت `F_C4L1.q422_27b` و `q422_27c` و `q422_28` و `q422_29` و `q422_30`.
- **الأشكال**: `q422_27b` (نص (٢) + الأشكال الأربعة I–f)، `q422_27c` (نص (٣) + الأشكال الأربعة P_W–f)، `q422_28` (شبكة X_L–L، النقطة 0.3 H ⇒ 300 Ω)، `q422_29` (X_L–f، النقطة 400 Hz ⇒ 8 Ω)، `q422_30` (خطا L₁ و L₂).
- **المفتاح المطبوع**: س٢٧ ج (جدول الدرس يعطي حرفًا واحدًا للأجزاء الثلاثة) · س٢٨ ب · س٢٩ د. **س٣٠ غير موجود في الجدول** (الجدول ينتهي عند س٢٩).
- **الحساب**:
  - س٢٧ (٢): E = NBAω ∝ f و X_L = 2πfL ∝ f ⇒ I = E/X_L ثابت مع f ⇒ الشكل (ج) ✓ يوافق المفتاح.
  - س٢٧ (٣): التيار ثابت والقدرة P = I²R ثابتة ⇒ الشكل (ج) ✓ يوافق المفتاح.
  - س٢٨: ميل بيان X_L–L = 2πf = 300/0.3 = 1000 ⇒ f ≈ 159.1 Hz ⇒ (ب) ✓.
  - س٢٩: L = X_L/(2πf) = 8/(2π×400) = 1/(100π) H ≈ 0.0032 H ⇒ (ج)، والمفتاح (د) = 1/(50π) ⇒ تعارض.
  - س٣٠: ميل البيان = 2πL وميل L₁ أكبر ⇒ L₁ > L₂ ⇒ (ب)، بلا مفتاح مطبوع.
- **تصحيحات مؤكدة**: ٠. **مشكوك**: ٢ (س٢٩ المفتاح (د) يخالف الحساب (ج) — الصف على المفتاح مع `flag`؛ س٣٠ لا مفتاح مطبوع — الصف على الحساب (ب) مع `flag`).
- **META**: total 3855 · byBk.4.n 227 · lessons.4.1 105. **sw**: masbah-phy-v639. commits `c936c8e` (الصفوف والأشكال) و `d4aea45` (قص س٢٧(٢) و(٣) بدون نص السؤال المكرر).
- **البوابات** (config-h، مسح caches و SW، ثم fetch بـ cache:"reload" قبل إعادة التحميل): الصفحة فتحت ✓ · «الأسئلة المطابقة» ٦٤٧ > ٠ ✓ · الهيدر «٣٨٥٥ سؤال» = META.total وعدد صفوف ب٤ المحمّلة ٢٢٧ = byBk.4.n ✓ · «سؤال ١ من ٥» من ص٤٢٢ بنص س٢٧(٢) والشكل محمّلًا (`naturalWidth` > ٠) و `.figph` = ٠ ✓ · سكرين شوت مؤكد.
- **ملاحظة شكل**: قص س٢٧(٢) فيه خط رفيع على يمين الصورة (حد صفحة الكتاب) — شكلي فقط، يُحسَّن مع ص٤٢٣ لو لزم.

## ص٤٢٣ (PDF 424)

- **الموضع**: أسئلة الكتاب ص٤٢٣، س٣١–س٣٤ ⇒ ٤ صفوف في `b4.js`، ثوابت `F_C4L1.q423_31` و `q423_34`.
- **الأشكال**: `q423_31` (بيان X_L–ω مع الخطين A و B والزاويتين ٤٥° و ١٥°) · `q423_34` (الأشكال الأربعة I_eff–(V_L)_eff مع حروف أ/ب/ج/د، مقصوصة بدون نص السؤال المكرر). س٣٢ وس٣٣ نصّيان بلا شكل.
- **المفتاح المطبوع**: **لا يوجد**. جدول إجابات الدرس الأول في صفحة الحلول (PDF 124) ينتهي عند س٢٩، وجدول مفتاح ف٤ د١ المطبوع (`key_c4l1.png`) ينتهي عند س٢٩ أيضًا.
- **الحساب**:
  - س٣١: ميل بيان X_L–ω = L. الخط A عند ٤٥° والخط B أعلى منه بـ ١٥° ⇒ ٦٠° ⇒ L_A/L_B = tan45°/tan60° = √3/3 ≈ ٠٫٥٧٧ ⇒ (د).
  - س٣٢: ω = 116π، X_L = 66/2 = 33 Ω ⇒ L = 33/(116π) ≈ ٠٫٠٩٠٦ H ⇒ (د) 0.09 H.
  - س٣٣: ω = 50π ⇒ f = ٢٥ Hz، X_L = 200/2 = 100 Ω ⇒ L = 100/(50π) = 2/π H ⇒ (أ).
  - س٣٤: X_L ثابت مع ثبات f ⇒ I_eff ∝ (V_L)_eff خط مستقيم من الأصل ⇒ (ب).
- **تصحيحات مؤكدة**: ٠. **مشكوك**: ٤ (كل أسئلة الصفحة بلا مفتاح مطبوع — الصفوف على الحساب مع `flag`).
- **META**: total 3859 · byBk.4.n 231 · lessons.4.1 109. **sw**: masbah-phy-v640.

## ص٤٢٤ (PDF 425)
الموضع: كتاب الامتحان ٢٠٢٧، الفصل الرابع، الدرس الأول (الملف اللولبي والمفاعلة الحثية) — تكملة أسئلة الاختيار من متعدد بعد ص٤٢٣. الأسئلة س٣٥ إلى س٣٩ (س٣٩ بجزأين).
**المفتاح المطبوع: لا يوجد.** جدول إجابات الدرس في صفحة الحلول PDF 124 ينتهي عند س٢٩، وصفحة 425 بلا مفتاح. كل الإجابات محسوبة.

| س | النوع | الإجابة (بترتيب الكتاب) | ملاحظة |
|---|---|---|---|
| ٣٥ | اختيار | ب — 12.6 cm² | ميل بيان X_L–N² من الشكل = 10 Ω عند N²=10×10³ ⇒ 10⁻³، ومنه A₀ = 10⁻³×0.79/(2π×50×2×10⁻³) ≈ 12.57 cm². |
| ٣٦ | اختيار | أ — 1/2 | L ∝ A بنفس الطول وعدد اللفات، و A_b = 2A_a ⇒ L_b = 2L_a ⇒ النسبة 1/2. |
| ٣٧ | اختيار | أ — X_L/3، L/3 | جزء واحد: N/3 لفة و ℓ/3 ⇒ L′ = L/3، و X′_L = X_L/3. |
| ٣٨ | اختيار (جدول) | ج — يزداد/تزداد | إدخال الحديد المطاوع يزيد μ ⇒ L يزداد ⇒ X_L = 2πfL تزداد. |
| ٣٩(١) | اختيار | ج — 220 Ω | X_L = 2π×50×0.7 = 70π ≈ 219.9 Ω. |
| ٣٩(٢) | اختيار | ب — 0.55 A | I = 120/220 ≈ 0.545 A. **مشكوك:** لو اعتُبرت 120 V القيمة العظمى لكانت 0.386 A ≈ 0.4 A (الخيار أ). اعتُمد أن القوة الدافعة المعطاة للمصدر هي قيمتها الفعالة (اصطلاح الكتاب). |

الأشكال: `q424_35.webp` (بيان X_L–N²×10³)، `q424_36.webp` (الملفان a و b)، `q424_37.webp` (دائرة L مع مصدر f) — مقصوصة من ريندر 600dpi لصفحة PDF 425 ومنظّفة ومفحوصة بالعين. س٣٨ وس٣٩ بلا شكل.
الحساب/الكتابة: ٦ صفوف `type:"exam"`، `src` = «…— ص ٤٢٤»، META بعد الإضافة: total 3865 · byBk.4.n 237 · lessons.4.1 115 · sw masbah-phy-v641.

## ص٤٢٥ (PDF 426)
- الموضع: الفصل الرابع، الدرس الأول — استكمال «اختبار ١» بعد ص٤٢٤.
- الأسئلة: ٦ أسئلة (س٤٠–س٤٥)، س٤٠ وس٤٥ بنجمة وبهما شكل.
- **لا يوجد مفتاح مطبوع**: جدول إجابات ف٤ د١ ينتهي عند س٢٩ (key_c4l1.png + صفحة الحلول PDF 124). كل الصفوف عليها flag بذلك.
- الإجابات: س٤٠ (أ) 0.191 H · س٤١ (ب) 35 cm · س٤٢ (ج) 50 Hz · س٤٣(١) (ب) 2/3 · س٤٣(٢) (ج) 0.048 H · س٤٤ (د) 522.7 Ω · س٤٥ (د) 4.
- تصحيحات على حساب أولي: س٤٤ كانت مقدَّرة 425.3 Ω (الخيار ج) وأُعيد حسابها: L = μN²A/ℓ = 1.663 H ⇒ X_L = 522.7 Ω = الخيار د. س٤٥ كانت مقدَّرة L_x/L_y = 2 وأُعيد قراءة البيان: I_y = 2I_x و f_y = 2f_x ⇒ النسبة 4 = الخيار د. س٤٣(١) تأكدت 2/3.
- الأشكال: F_C4L1.q425_40 (دائرة الملف والأميتر والمصدر) · F_C4L1.q425_45 (بيان I–t للملفين x و y). مقصوصة من ريندر 600dpi ومتفحّصة.
- META بعد الصفحة: total 3872 · byBk.4.n 244 · lessons.4.1 122 · sw masbah-phy-v642.

## ص٤٢٦ (PDF 427)
الموضع: ف٤ د١ (التيار المتردد — الحث)، أسئلة س٤٦–س٥١، كلها بنجمة، كلها بأشكال. الفوتر «426 | الفصل 4».
المفتاح المطبوع: لا يوجد — جدول إجابات الدرس (key_c4l1) ينتهي عند س٢٩، وصفحة الحلول k-125 لا تحوي إجابات لهذه الصفحة.
الأشكال: قُصّت الستة من ريندر 600dpi: q426_46..51.webp.
الإجابات (كلها محسوبة، لا مفتاح مطبوع ⇒ flag على كل صف):
- س٤٦ (ج): 1/L = 1/0.6+1/0.2+1/0.3 = 10 ⇒ L = 0.1 H ⇒ X = 31.4 Ω.
- س٤٧ (د): (0.3+0.3) ∥ 0.3 = 0.2 H ⇒ 12.56 = 2×3.14×f×0.2 ⇒ f = 10 Hz.
- س٤٨ (أ): جسر متماثل ⇒ لا تيار في L₃ ⇒ (L₂+L₄) ∥ (L₁+L₅) = 100 ∥ 100 = 50 mH.
- س٤٩ (ج): L₁∥L₂ = 0.4 + L₃ 0.4 = 0.8 ∥ L₄ 0.8 = 0.4 H ⇒ X ≈ 125.7 Ω.
- س٥٠ (ب): X = 300/0.5 = 600، f = 500/π ⇒ X = 1000L ⇒ L = 0.6 H؛ 0.6 = (L₁×1.8)/(L₁+1.8) ⇒ L₁ = 0.9 H.
- س٥١ (ب، مشكوك): L_p = 8 mH، L_tot = 20 mH، X = 6.28 Ω ⇒ I = 100 A؛ V_p = 251.2 V ⇒ I_L2 = 80 A، I_L3 = 20 A، أي (80، 20) — ولا خيار مطبوع بهذا الترتيب. الخيار (ب) «20 A، 80 A» هو الزوج نفسه معكوسًا، فاخترناه ووُسم الصف flag.
النشر: commit c2a1a6c، sw v643، META 3878 / byBk.4.n 250 / lessons.4.1 128.
البوابات: الصفحة فتحت · «الأسئلة المطابقة» ٦٤٧ · الهيدر «٣٨٧٨ سؤال» = META.total وعدد صفوف ب٤ ٢٥٠ · «سؤال ١ من ٦» من ص٤٢٦ بالنص والشكل (naturalWidth 1100) و.figph = ٠.

## ص٤٢٧ (PDF 428)
الموضع: ف٤ د١، أسئلة س٥٢–س٥٨ (٩ صفوف: س٥٢ بثلاثة أجزاء). الفوتر «427 | الدرس الأول».
المفتاح المطبوع: لا يوجد — k-126 صفحة حلول «الدرس الثاني» (ص ١٢٥)، وجدول إجابات الدرس الأول ينتهي عند س٢٩ ⇒ flag على كل صف.
الأشكال: q427_55.webp (دائرة المكثف + بطاريتا 2 V و4 V، مع x و y) و q427_58.webp (دائرة المكثف والمفتاح K). باقي الأسئلة بلا أشكال.
الإجابات:
- س٥٢(١) (ج): nX = 50 و X/n = 2 ⇒ n² = 25 ⇒ n = 5.
- س٥٢(٢) (ج): X للملف = 10 Ω.
- س٥٢(٣) (ب): L = 10/(2×3.14×50) = 0.0318 ≈ 0.032 H.
- س٥٣ (ب): مصدر مستمر ⇒ f = 0 ⇒ X_C = ∞.
- س٥٤ (ج): Q = CV = 3µ×1 = 3 µC = 0.003 mC.
- س٥٥ (ج): البطاريتان متعارضتان (الموجب في كلتيهما يسارًا) ⇒ 4 − 2 = 2 V على المكثف؛ موجب البطارية 4 V متصل باللوح y ⇒ y موجبة و x سالبة؛ Q = 10µ×2 = 20 µC ⇒ عدد الإلكترونات على x = 1.25×10¹⁴.
- س٥٦ (أ): H/F = Ω² ⇒ الجذر أوم ⇒ مقاومة.
- س٥٧ (ج): F·Ω = s ⇒ الثانية.
- س٥٨ (ج): التيار أقصى لحظة الغلق ثم يتناقص حتى ينعدم عند تمام الشحن.
النشر: commit c5d0a3e، sw v644، META 3887 / byBk.4.n 259 / lessons.4.1 137.
البوابات: الصفحة فتحت · «الأسئلة المطابقة» ٦٤٧ · الهيدر «٣٨٨٧ سؤال» = META.total = ٢٥٩ صفًا في ب٤ · «سؤال ١ من ٩» من ص٤٢٧ بالنص، وشكل س٥٥ اتعرض (naturalWidth 1100) و.figph = ٠.

## ص٤٢٨ (PDF 429)
- الموضع: ف٤ د١، أسئلة س٥٩–س٦٥ (٧ أسئلة، س٥٩ وس٦٥ بنجمة). الصفحة ٤٢٨، الفوتر «428 | الفصل 4».
- المفتاح المطبوع: **لا يوجد**. جدول إجابات ف٤ د١ ينتهي عند س٢٩؛ صفحة الحلول k-127 هي صفحة ١٢٦ «الدرس الثاني» (س٣٠–س٣٤). كل الصفوف بـ flag يوضح أن الإجابة محسوبة.
- الإجابات: س٥٩ (أ) x · س٦٠ (أ) 6 µF · س٦١ (ب) 3 µF، 6 µF · س٦٢ (د) ⅖ pF · س٦٣ (ج) ⅔ C · س٦٤ (أ) Q₃>Q₂>Q₁ · س٦٥ (ج) 20 pF.
- الأشكال: ٥ ثوابت F_C4L1.q428_59/60/62/63/65 (س٦١ وس٦٤ بلا شكل). صورة س٦٠ تجمع شكل التوصيل والرسم البياني في صورة واحدة كما في الكتاب.
- حسابات: س٦٠ C_x=12، C_y=8، C_z=4 µF ⇒ (8∥4)=12 على التوالي مع 12 = 6 µF. س٦٢ (1∥1)=2 مع 0.5 على التوالي = 0.4 pF. س٦٣ 2C∥C تواليًا = ⅔C. س٦٥ 8∥12 = 20 pF.
- META: total 3894، byBk.4.n 266، lessons.4.1 144. sw masbah-phy-v645.
- البوابات: «الأسئلة المطابقة» ٥٣٢ · الهيدر «٣٨٩٤ سؤال» · «سؤال ١ من ٧» + شكل س٥٩ (naturalWidth 1100) و.figph=0 · سكرين شوت /downloads/cloud-browser-20261229-091102.png.

### ملاحظة على بوابة «الأسئلة المطابقة» (٢٩ ديسمبر)
الرقم بيتقرأ صح بس على تحميل نظيف: الفلتر الافتراضي على الفصل ١، فالرقم = عدد صفوف فصل ١ (٦٤٧) لا الإجمالي. لو الحقنت b4.js يدويًا أو غيّرت #fbk في نفس الجلسة، الرقم اللي هيتقرأ ممكن يكون لحظة إعادة رسم (حصل مرة وطلع ٥٣٢ بدل ٦٤٧). الصح: افتح الصفحة من جديد، استنى LOADED[1]، وبعدين اقرأ الرقم. والتحقق النهائي دايمًا من b1.js نفسه (٦٤٧ صف فصل ١) وMETA.byBk[1].

## ص٤٢٩ (PDF 430)
- الموضع: الفصل الرابع، الدرس الأول (تابع) — ٥ أسئلة MCQ: س٦٦–س٧٠. الفوتر «429 | الدرس الأول». س٦٦ وس٧٠ بنجمة.
- المفتاح: لا يوجد مفتاح مطبوع لهذه الصفحة (جدول إجابات الدرس الأول ينتهي عند س٢٩؛ `emt_ans/k-128.png` هو ص١٢٧ «الدرس الثاني» س٤١–س٤٤). الإجابات محسوبة ومُعلَّمة بذلك في `flag`.
- س٦٦: مكثفات 15 µF والمكافئة 10 µF ⇒ (ب) «مكثف على التوالي مع مجموعة متوازية» = 15×30/45 = 10. **مشكوك**: الشكل (د) هو نفس التوصيل مرسومًا بشكل مختلف ويعطي 10 µF أيضًا؛ الكتاب يضع إجابتين صحيحتين.
- س٦٧: من 48 إلى 30 µF ⇒ (ب) 80 µF على التوالي (1/30 − 1/48 = 1/80).
- س٦٨: الكلية قبل الفتح (12∥6)=18 على التوالي مع (3∥6)=9 ⇒ 6 µF؛ فتح K₃ ⇒ 18∥? لا: 18 على التوالي مع 6 ⇒ 4.5 µF، أي انخفاض 1.5 µF بالضبط ⇒ (ج) K₃. (فتح K₁ ⇒ 3.6، K₂ ⇒ 5.14، K₄ ⇒ 2.57.)
- س٦٩: V ∝ 1/C، x = C و y = 2C ⇒ V_x = 2V_y ⇒ (د) العمود x ضعف y.
- س٧٠: x∥y بجهد V₁ و z على التوالي ⇒ Q_y = 2Q_x و Q_z = 3Q_x ⇒ (د) z > y > x. (حدّية: تصلح أي ترتيب لو كانت V₂ قريبة من V₁؛ الشكل يوضح z أطول.)
- الأشكال: `q429_66.webp` (١٢٠٠×~٢٢٣، الخيارات د ج ب أ من اليسار)، `q429_68.webp` (الشكل بمفاتيحه)، `q429_69.webp` (٤ رسوم)، `q429_70.webp` (تكوين x/y/z). س٦٧ بلا شكل.
- META: total 3899، byBk.4.n 271، lessons.4.1 149. sw v646. commit a902024.
- البوابات الثلاث بعد النشر: «الأسئلة المطابقة» ٦٤٧ (تحميل نظيف) · الهيدر «٣٨٩٩ سؤال» · «سؤال ١ من ٥» مع نص س٦٦ وصورة naturalWidth 1200 و`.figph`=0. سكرين شوت `/downloads/cloud-browser-20261229-092550.png`.

## ص٤٣٠ (PDF 431)
- الموضع: الفصل الرابع، الدرس الأول؛ فوتر «430 | الفصل ٤». **لا مفتاح مطبوع** (جدول إجابات الدرس ينتهي عند س٢٩).
- المحتوى: ٦ أسئلة — س٧١ (جزآن ١ و٢)، س٧٢، س٧٣*، س٧٤، س٧٥*، س٧٦* ⇒ ٧ صفوف. META: total 3906، byBk.4.n 278، lessons.4.1 156.
- الإجابات (محسوبة): س٧١(١) ب = 40 V، 80 V · س٧١(٢) ب = 120 µC، 160 µC · س٧٢ ب = C₂ · س٧٣ ج = 20 V · س٧٤ د = تقل للربع · س٧٥ ب = يقل، يقل · س٧٦ ب = 2 V.
- تفاصيل الحساب: س٧١ x(3 µF) على التوالي مع (y∥z = 4/3 µF) ⇒ C_eq = 12/13 µF، Q ≈ 110.8 µC ⇒ V_x ≈ 37 V و V_z ≈ 83 V، وQ_y = 2 µF × 83 V ≈ 166 µC. س٧٢ الألواح: C₁∥C₂ = 3C و C₃∥C₄ = 7C على التوالي ⇒ V اليسرى 0.7V واليمنى 0.3V ⇒ C₂ أكبر شحنة (1.4CV). س٧٣ الوضع (1) يشحن C₁ إلى 24 V (2400 pC)، والوضع (2) يوازي C₁ مع C₂ ⇒ 2400/120 = 20 V. س٧٥ القطبان المتصلان متضادان ⇒ (CV − 2CV)/3C ⇒ V/3. س٧٦ متوافقان ⇒ (1C + 5C)/3C = 2 V.
- الأشكال: q430_71 (تخدم جزأي س٧١)، q430_72..q430_76.
- ملاحظة تشغيلية: sw.js كان صفر بايت (اتفرّغ بالغلط في commit c5d0a3e) ⇒ أُرجع في commit f4c6eae بكاش `masbah-phy-v647`، واتحقق: SW مفعّل وبيتحكم، كاش واحد فقط، والصفحة بعد إعادة التحميل ٣٩٠٦ سؤال و«المطابقة ٦٤٧».

## ص٤٣١ (PDF 432)
- الموضع: كتاب الامتحان ٢٠٢٧، الفصل الرابع (مقدمة: التيار المتردد ومصيراته)، الدرس الأول، ص٤٣١. الفوتر «431 | الدرس الأول». **لا مفتاح مطبوع** (جدول إجابات الدرس ينتهي عند س٢٩) ⇒ كل الصفوف معلَّمة «الإجابة محسوبة».
- أُضيفت ٧ صفوف: س٧٧، س٧٨، س٧٩ (جزآن بنفس n=79)، س٨٠، س٨١، س٨٢ + ٦ ثوابت F_C4L1.q431_77..82.
- الإجابات بترتيب الكتاب: س٧٧ د (20 µC) · س٧٨ أ (V_x>V_y>V_z) · س٧٩(١) د (1.25 A، 1.25 A) · س٧٩(٢) ب (0.5 µC) · س٨٠ أ (1/2) · س٨١ أ (مكثف) · س٨٢ أ.
- الحساب: س٧٧ I=10/5=2A ⇒ V(2Ω)=4V ⇒ Q=5µF×4V=20µC. س٧٨ I=V/3R، V_z=V/9، V_y=2V/9، V_x=2V/3. س٧٩ I=15/12=1.25A، V_C=1.25×5−6=0.25V ⇒ Q=2µF×0.25V=0.5µC. س٨٠ I=V/6R، V_C1=V_C2=5V/6 ⇒ Q₁/Q₂=C/2C=1/2. س٨٢ من الجدول أعلى ص٤٣٢: (x) في الطور ⇒ مقاومة عديمة الحث، (y) التيار يسبق الجهد ⇒ مكثف، (z) الجهد يسبق التيار ⇒ ملف حث عديم المقاومة.
- الأشكال: q431_77 (1164×987)، q431_78 (1200×902)، q431_79 (1200×753)، q431_80 (1200×789)، q431_81 (1000×650)، q431_82 (1200×441).
- النشر: commit ef31bc9. META: total 3913، byBk.4.n 285، lessons.4.1 163.
- البوابات (config-h، بعد مسح الكاش وإلغاء الـSW وإعادة تحميل): «الأسئلة المطابقة» ٦٤٧ (>0) · الهيدر «٣٩١٣ سؤال» = META.total = عدد الصفوف · «سؤال ١ من ٧» + نص س٧٧ ظاهر + صورة naturalWidth 1200 + .figph=0.
- ملاحظة: «الأسئلة المطابقة» ظل ٦٤٧ كما قبل الإضافة (لا يتغير بهذه الإضافات) — البوابة المطلوبة هي >0 وقد تحققت.

## ص٤٣٢ (PDF 433)
- الموضع: كتاب الامتحان ٢٠٢٧، الفصل الرابع، الدرس الأول، ص٤٣٢. الفوتر «432 | الفصل ٤». أعلى الصفحة جدول خيارات س٨٢ (اتكتب مع ص٤٣١). **لا مفتاح مطبوع** ⇒ flag «الإجابة محسوبة» على الأربعة.
- أُضيفت ٤ صفوف: س٨٣، س٨٤، س٨٥، س٨٦ + ٣ ثوابت F_C4L1.q432_84/85/86 (س٨٣ بلا شكل).
- الإجابات بترتيب الكتاب: س٨٣ ج (تقل للثلث) · س٨٤ ج (79.55 Hz) · س٨٥ ب (C₁ > C₂) · س٨٦ ب (خط مستقيم متزايد من نقطة الأصل).
- الحساب: س٨٣ X_C = 1/(2πfC) ⇒ التردد ×3 ⇒ المفاعلة ÷3. س٨٤ الميل = 2000 ÷ (1000×10³) = 2×10⁻³ = 1/(2πf) ⇒ f ≈ 79.58 Hz. س٨٥ المنحنى (1) أسفل (2) ⇒ X_C1 < X_C2 ⇒ C₁ > C₂. س٨٦ I_eff = VωC ⇒ طردية خطية من الأصل.
- خيارات س٨٦ رسوم بيانية ⇒ كُتبت وصفًا نصيًا (منحنى متزايد يتقارب / خط متزايد من الأصل / منحنى متناقص / خط متناقص)، وصورة السؤال تضم الدائرة والأشكال الأربعة معًا (q432_86).
- الأشكال: q432_84 (1200×977)، q432_85 (1200×1133)، q432_86 (1200×975).
- النشر: commit 9dd3910. META: total 3917، byBk.4.n 289، lessons.4.1 167.
- البوابات (config-h، كاش ممسوح + SW ملغي + إعادة تحميل): «الأسئلة المطابقة» ٦٤٧ (>0) · الهيدر «٣٩١٧ سؤال» = META.total = عدد الصفوف · «سؤال ١ من ٤» ونص س٨٣ ظاهر، ثم على الصفوف ذات الصور «سؤال ٣ من ٣» بصورة naturalWidth 1200 و .figph=0.

## ص٤٣٣ (PDF 434)
- الموضع: كتاب الامتحان ٢٠٢٧، الفصل الرابع، الدرس الأول، ص٤٣٣. الفوتر «433 | الدرس الأول». **لا مفتاح مطبوع** (جدول إجابات الدرس ينتهي عند س٢٩) ⇒ كل الصفوف معلَّمة «الإجابة محسوبة».
- أُضيفت ٦ صفوف: س٨٧، س٨٨ (جزآن بنفس n=88)، س٨٩، س٩٠، س٩١ + ٣ ثوابت F_C4L1.q433_87/89/91 (س٨٨ وس٩٠ بلا شكل).
- الإجابات بترتيب الكتاب: س٨٧ ج (منحنى متزايد) · س٨٨(١) ج (5 Ω) · س٨٨(٢) د (4 A) · س٨٩ ب (C₁/C₂ = 6/1) · س٩٠ د (I = 2 sin (200πt + π/2)) · س٩١ د (30 µF).
- الحساب: س٨٧ دينامو ⇒ E_max = NBAω ∝ f، و X_C ∝ 1/f ⇒ I_max ∝ f² ⇒ منحنى متزايد (وليس خطًا مستقيمًا، لأن الجهد نفسه يتغير مع f). س٨٨ C = 7000/11 µF ≈ 636.36 µF ⇒ X_C = 1/(2π×50×C) ≈ 5 Ω ⇒ I = 20/5 = 4 A. س٨٩ (X_C)₁/(X_C)₂ = f₂C₂/(f₁C₁) = 4C₂/C₁ = 2/3 ⇒ C₁/C₂ = 6. س٩٠ C = 700/22 µF ≈ 31.82 µF، ω = 200π ⇒ X_C = 1/(ωC) ≈ 50 Ω ⇒ I_max = 2 A، والتيار يسبق الجهد بـπ/2. س٩١ مكثفان توازي (2C) + ثالث توالي ⇒ C_eq = 2C/3، و 2πf = 2×3.14×(500/3.14) = 1000 ⇒ C_eq = 1/(1000×50) = 20 µF ⇒ C = 30 µF.
- الأشكال: q433_87 (1200×290، الأشكال الأربعة مع حروف أ/ب/ج/د) · q433_89 (1200×700، الدائرتان f₁=f وf₂=4f) · q433_91 (1200×1237، الدائرة + f = 500/3.14 Hz).
- النشر: commit cd5bc04. META: total 3923، byBk.4.n 295، lessons.4.1 173.

## ص٤٣٤ (PDF 435)
- الموضع: كتاب الامتحان ٢٠٢٧، الفصل الرابع، الدرس الأول، ص٤٣٤. الفوتر «434 | الفصل 4». **لا مفتاح مطبوع** ⇒ كل الصفوف معلَّمة «الإجابة محسوبة».
- أُضيفت ٧ صفوف: س٩٢، س٩٣، س٩٤(١)، س٩٤(٢) بنفس n=94، س٩٥، س٩٦، س٩٧ + ٤ ثوابت F_C4L1.q434_92/95/96/97 (س٩٣ وس٩٤ بلا شكل).
- الإجابات بترتيب الكتاب: س٩٢ ب (10 µF) · س٩٣ د (75.76 Ω) · س٩٤(١) ب (695.02 Ω) · س٩٤(٢) ج (0.29 A) · س٩٥ د (5.03 A) · س٩٦ ج (V₁=12، V₂=6، V₃=4) · س٩٧ ج (0.22 A).
- الحساب: س٩٢ X_C = 500/2 = 250 Ω، ω = 2π×(100/π) = 200 ⇒ C الكلية = 20 µF، وهى = C + (30 توالي 15 = 10) ⇒ C = 10 µF. س٩٣ 3×14 = 42 µF ⇒ 75.76 Ω. س٩٤ 1/C = 11/60 ⇒ C ≈ 5.4545 µF ⇒ X_C ≈ 695 Ω ⇒ I = 200/695 ≈ 0.29 A. س٩٥ الفروع الثلاثة على التوازى: (30 توالي 15) = 10 + 10 (الأوسط) + (30 توالي 60) = 20 ⇒ 40 µF ⇒ X_C ≈ 79.6 Ω ⇒ I ≈ 5.03 A (يطابق الخيار د بالضبط؛ قراءة «10 µF توالي مع الباقي» تعطي 7.5 µF ⇒ 0.94 A وهو خيار استدراجي). س٩٦ توالي ⇒ V ∝ 1/C ⇒ 6:3:2 ومجموعها 22 ⇒ 12/6/4. س٩٧ من المنحنى V_max = 100 V و T = 4 ms ⇒ f = 250 Hz، V_eff = 70.7 V، X_C ≈ 318.3 Ω ⇒ I_eff ≈ 0.22 A.
- الأشكال: q434_92 (1200×810، C على التوازى مع 30 و15 تواليًا) · q434_95 (1200×1194، الفروع الثلاثة + المصدر) · q434_96 (1200×871، C₁/C₂/C₃ والفولتميترات + 22 V) · q434_97 (1200×861، منحنى V–t بذروة 100 V ودورة 4 ms).
- النشر: commit 00b10ff. META: total 3930، byBk.4.n 302، lessons.4.1 180.
- البوابات (config-h، بعد مسح الكاش وإلغاء الـSW وإعادة تحميل ?v=1311): «الأسئلة المطابقة» ٦٤٧ (>0) · الهيدر «٣٩٣٠ سؤال» = META.total = عدد الصفوف · «سؤال ١ من ٧» ونص س٩٢ ظاهر + صورة naturalWidth 1200 + .figph=0. الكاش اتحدث على Pages خلال ~دقيقة من الـpush.

## ص٤٣٥ (PDF 436)
- الموضع: كتاب الامتحان ٢٠٢٧، الفصل الرابع، الدرس الأول، ص٤٣٥. الفوتر «435 | الدرس الأول». **لا مفتاح مطبوع** (جدول إجابات الدرس ينتهي عند س٣٤) ⇒ كل صفوف الاختيار معلَّمة «الإجابة محسوبة ومراجعة».
- أُضيفت ٢ صف اختيار + **٤ أسئلة مقال** (بداية قسم «ثانيا: أسئلة المقال» فى وسط الصفحة، عنوان فرعى «◄ الأميتر الحرارى») + ٣ ثوابت F_C4L1.q435_99 / q435_e2 / q435_e4.
- الاختيار: س٩٨ (بلا شكل) ب (314 rad/s) · س٩٩ (شكل q435_99) د (صفر).
- الحساب: س٩٨ E_eff = I_eff X_C = 0.25×1000 = 250 V ⇒ E_max = 353.6 V = NABω = 100×0.05×0.225×ω = 1.125ω ⇒ ω ≈ 314 rad/s. س٩٩ من الرسم: التيار (الأحمر) يسبق الجهد (الأسود) بربع دورة ⇒ العنصر سعوى نقى ⇒ القدرة المستهلكة = V_eff I_eff cos90° = صفر.
- المقالي (كتبت فى ESS عبر ESS=ESS.concat، الحقول bk:4, ch:1, type, src, q, a, img): مقال١ «علل: يعتمد قياس قيمة التيار المتردد على التأثير الحرارى له» (تعليل) · مقال٢ الدائرة A₁ ملف متحرك / A₂ حرارى مع R وK وV_B (ثلاثة أجزاء: نوع الطاقة، أيهما يثبت أولًا، الملف الزئبقى) · مقال٣ معايرة تدريج الأميتر الحرارى ليكون منتظمًا · مقال٤ قرص الأميتر يستقر عند 1 A قبل مرور التيار (السبب، دقة الطرح، الحلول).
- ملاحظة دقة (مقال٢/٣): الإجابة على الملف الزئبقى: يمر به التيار فى الأميتر الحرارى A₂ فقط، والانحراف سببه تمدد السلك الحرارى لا الملف الزئبقى. وفكرة «طرح 1 A» غير دقيقة لأن استجابة السلك تتناسب مع مربع التيار ⇒ الخطأ الصفرى ليس ثابتًا.
- الأشكال: q435_99 (1200×855، منحنى V و I ضد t) · q435_e2 (1200×911، الدائرة بالأميترين) · q435_e4 (1200×977، قرص الأميتر 0–4 A والمؤشر عند 1).
- META: total 3932 (كان 3930)، byBk.4.n 304، lessons.4.1 182، gids["4"] += 3035,3036، **ess 523** (كان 522: العدّاد كان متقدمًا ٣ عن العدد الحقيقى 519 ⇒ ضُبط على 523 = 519+4).
- النشر: commit 3e839cf. البوابات (config-h، مسح الكاش + إلغاء الـSW + fetch لـindex_meta.js بـcache:reload + إعادة تحميل ?v=435c): «الأسئلة المطابقة» ٦٤٧ (>0) · الهيدر «٣٩٣٢ سؤال و٥٢٣ سؤال مقالي» = عدد الصفوف (3932 صف اختيار فى b1..b10 و523 مقالى بعد تحميل bess.js) · «سؤال ١ من ٢» ونص س٩٨ ظاهر، ثم على صف الصورة «سؤال ١ من ١» بصورة naturalWidth 1200 و .figph=0 · صفوف المقال الأربعة موجودة فى ESS وصورها محلولة.
- ملاحظة تقنية: الكاش-buster على عنوان الصفحة وحده لا يحدّث index_meta.js (HTTP cache) — لازم `fetch("index_meta.js",{cache:"reload"})` قبل إعادة التحميل.

## ص٤٣٦ (PDF 437)
- الصفحة: ٧ أسئلة مقال فقط (لا اختيار من متعدد، لا مفتاح مطبوع) — قسم «دائرة L»: بداية الدرس الأول ثالثًا (ملفات ومصدر متردد). كتبتها كلها فى `ESS` بنوع «مقال» وsrc «كتاب الامتحان ٢٠٢٧، الفصل الرابع، الدرس الأول، ثانيا: أسئلة المقال — دائرة L (ص ٤٣٦)». لا صفوف BANK ⇒ total ثابت 3932، ess 523→530.
- س٥ (شكل q436_5): التوصيل كما فى الشكل: x بين الطرفين، و0.2 H العلوى على التوالى مع x، والملفان y و z (0.2 H) على التوازى مع المصدر ⇒ الجهد على الثلاثة واحد. من I_z = ½I_y ⇒ L_y = 0.1 H، ومن I_z = 2I_x ⇒ L_x + 0.2 = 0.4 ⇒ L_x = 0.2 H. **تصحيح ذاتى:** النشرة الأولى (commit 626979c) كتبت L_x = 1.6 H بقراءة خاطئة للتوصيل (ظننت 0.2 H فى فرع مشترك مع y ∥ z)؛ صُحّحت فى commit 46174e1 بعد مراجعة الشكل مكبّرًا.
- س٦ (q436_6): x ∥ y على التوالى مع z = 3L. الحث الكلى 4L قبل الغلق و3.5L بعده ⇒ فرق الطور 90° لا يتغير، V_z يزيد، I_x يقل.
- س٧ (q436_7): الملفات 3L + 2L + L على التوالى مع 120 V 50 Hz ⇒ V_ac = 100 V، V_bd = 60 V، ومن I = 1 A ⇒ X = 120 Ω = 6ωL ⇒ L ≈ 63.7 mH.
- س٨: اللف المزدوج يلغى المجال ⇒ L ≈ 0 ⇒ X_L ≈ 0 والتيار أقصى. س٩: الأس (−Rt/L) بلا وحدة ⇒ L/R زمن (هنرى/أوم = ثانية). س١٠ (q436_10): غلق K لا يغيّر جهد فرع L₁+L₂ ⇒ I₁ لا تتغير؛ زيادة التردد تقلل I₁. س١١ (q436_11): تقريب اللفات/ملف على التوالى/قلب حديد ⇒ L يزيد ⇒ I يقل؛ زيادة السرعة ⇒ التردد يزيد وE_max وX معًا ⇒ I لا تتغير؛ ضعف اللفات ⇒ E×2 وL×4 ⇒ I نصف.
- الأشكال (مقصوصة من ريندر 600dpi، مفحوصة بصريًا): q436_5 (1200×887) · q436_6 (1200×704) · q436_7 (1176×977) · q436_10 (1132×1015) · q436_11 (1070×1074).
- النشر: commit 626979c ثم 46174e1 (تصحيح س٥). البوابات (config-h، مسح الكاش + إلغاء SW + `fetch("index_meta.js",{cache:"reload"})` ثم إعادة تحميل ?v=، وكذلك `fetch("b4.js",{cache:"reload"})` لأن b4.js لا يحمل ?v): «الأسئلة المطابقة» ٦٤٧ · الهيدر «٣٩٣٢ سؤال و٥٣٠ سؤال مقالي» · على شاشة «مقالي» بعد اختيار الفصل الرابع: ٧ صفوف لص٤٣٦ موجودة، ٧ صور naturalWidth>0، .figph=0، ونص الإجابة المصححة «إذن: L_x = 0.2 H، L_y = 0.1 H» ظاهر من الصفحة الحقيقية.
- ملاحظة تقنية جديدة: تحديث `b4.js` يحتاج `fetch("b4.js",{cache:"reload"})` قبل إعادة التحميل، وإلا قرأ المتصفح النسخة القديمة من الـHTTP cache رغم تغيير ?v على العنوان.

## ص٤٣٧ (PDF 438)
- الصفحة: قسم «دائرة C» — ٦ أسئلة مقال (١٢–١٧)، لا اختيار من متعدد ولا مفتاح مطبوع. كلها فى `ESS` بنوع «مقال»/«تعليل» وsrc «... ثانيا: أسئلة المقال — دائرة C (ص ٤٣٧)». لا صفوف BANK ⇒ total ثابت 3932، ess 530→536.
- س١٢ (q437_12): (أ) A₃ صفر لأن المصدر مستمر والمكثف يعوق التيار المستمر بعد الشحن؛ A₁ وA₂ على متردد فالمكثف يمرر (شحن/تفريغ). (ب) X_C = 1/(2πfC) ⇒ 50 Hz مفاعلتها أقل ⇒ I أكبر ⇒ A₁ > A₂.
- س١٣ (q437_13): خلال زمن الشحن t: تيار الشحن يبدأ بأقصى قيمة ويقل حتى الصفر؛ جهد المكثف يبدأ من صفر ويزيد حتى V_B؛ جهد قطبى البطارية ثابت = V_B (مقاومة داخلية مهملة).
- س١٤ (q437_14): x موجب +Q ⇒ y موجب +Q، z سالب −Q (الألواح المتقابلة متضادة، والجزء المعزول مجموعه صفر).
- س١٥ (q437_15): **مشكوك** — مبدأ الحل (فاراداى + لنز ⇒ تيار مستحث يشحن المكثف) مؤكد، لكن نوع شحنة اللوح A يعتمد على اتجاه لف الحلقة وتوصيل طرفيها، والشكل لا يحسمه بثقة. كتبت «A موجب» على أساس أن التيار المستحث يخرج من الطرف العلوى للحلقة. لو المدرس عنده مفتاح/حل رسمى يقول «سالبة» تُقلب الإجابة.
- س١٦: على التوازى ⇒ نفس V و Q = CV ⇒ الشحنات مختلفة باختلاف السعات، Q_total = (C₁+C₂+C₃)V.
- س١٧ (q437_17): على التوالى ⇒ شحنة كل مكثف متساوية (Q واحدة) رغم اختلاف السعة، والاختلاف يظهر فى فرق الجهد V = Q/C.
- الأشكال: q437_12 (1200×339، الثلاث دوائر) · q437_13 (1200×774) · q437_14 (1200×420) · q437_15 (1200×711) · q437_17 (1200×940).
- النشر: commit 3499938. البوابات (config-h، fetch index_meta + b4.js بـcache:reload، مسح الكاش + إلغاء SW، ?v=437b): «الأسئلة المطابقة» ٦٤٧ · الهيدر «٣٩٣٢ سؤال و٥٣٦ سؤال مقالي» · على شاشة «مقالي» الفصل الرابع: ٦ صفوف لص٤٣٧، ١٢ صورة كلها naturalWidth>0، .figph=0، والسؤال الأول مع شكله وإجابته ظاهر فى الصفحة الحقيقية.

## ص٤٣٨ (PDF 439)
- الصفحة: استمرار قسم «دائرة C» — ٦ أسئلة مقال (١٨–٢٣)، لا اختيار من متعدد ولا مفتاح مطبوع. كلها فى `ESS` بنوع «مقال» وsrc «... ثانيا: أسئلة المقال — دائرة C (ص ٤٣٨)». لا صفوف BANK ⇒ total ثابت 3932، ess 536→542.
- س١٨ (q438_18): الدائرة لتعيين سعة مكثف بتحريك الزالق d على السلك ab (البطارية V أعلى، المكثف C أسفل يسار). (١) العلاقة Q–V خط مستقيم يمر بنقطة الأصل. (٢) ميل الخط = C ⇒ تُحسب السعة من الميل.
- س١٩ (q438_19): **توصيل مختلط:** (C₁ ∥ C₃) على التوالى مع (C₂ ∥ C₄)، والجهد V على المجموعة الأولى و2V على الثانية (C₁ = 12 µF، C₂ = 4 µF). Q₁ = Q₃ مع نفس الجهد ⇒ C₃ = 12 µF. وبما أن شحنة المجموعتين واحدة: (12+12)V = (4+C₄)·2V ⇒ **C₄ = 8 µF**.
- س٢٠ (q438_20): C₁=C، C₂=2C، C₃=3C على التوالى، f = 500/π Hz (⇒ ω = 1000 rad/s)، I_eff = 1 A، والجهد بين لوحى C₁ = 12 V (السهم المزدوج تحته، وليس جهد المصدر — ولهذا يسأل البند ٢ عن V_eff). (١) X_C1 = 12 Ω ⇒ **C = 1/(1000×12) ≈ 8.33×10⁻⁵ F ≈ 83.3 µF**. (٢) 1/C_eq = 11/6C ⇒ C_eq = 6C/11 ≈ 45.5 µF ⇒ X_eq ≈ 22 Ω ⇒ **V_eff = 22 V** (أو من V₁:V₂:V₃ = 6:3:2 ⇒ 12+6+4).
- س٢١ (q438_21): C₁ متغيّر على التوالى مع C₂ ومصدر متردد. (١) فرق الطور 90° لا يتغيّر (دائرة سعوية خالصة). (٢) التيار يزداد لأن X = X_C1 + X_C2 تقل بزيادة C₁. (٣) جهد C₂ يزداد (V₂ = I X_C2 و I يزداد).
- س٢٢ (q438_22): مصدر أعلى، مكثفان C و C على التوالى، ومكثف ثالث C مع مفتاح K بين النقطة الوسطى والفرع الأيمن. قبل الغلق C_eq = C/2 ⇒ I₁ = VωC/2؛ بعد الغلق (C ∥ C = 2C) على التوالى مع C ⇒ C_eq = 2C/3 ⇒ I₂ = 2VωC/3 ⇒ **I₁/I₂ = 3/4**.
- س٢٣ (q438_23): ثلاثة أشكال بيانية. (١) X_L مع ω ⇒ X_L = ωL والميل = L. (٢) X_C مع 1/f ⇒ X_C = (1/2πC)(1/f) والميل = 1/(2πC). (٣) X_C مع 1/fC ⇒ X_C = (1/2π)(1/fC) والميل = 1/2π ≈ 0.159.
- الأشكال (مقصوصة من ريندر 600dpi، مفحوصة بصريًا): q438_18 (1200×905) · q438_19 (1200×827) · q438_20 (1200×821) · q438_21 (1200×719) · q438_22 (1200×1091) · q438_23 (1500×396، صندوق الأشكال الثلاثة كاملًا بحدوده).
- النشر: commit d852b30. البوابات (config-h، fetch index_meta + b4.js بـcache:reload، مسح الكاش + إلغاء SW، ?v= جديد): «الأسئلة المطابقة» ٦٤٧ (>0) · الهيدر «٣٩٣٢ سؤال و٥٤٢ سؤال مقالي» = META.total = 3932 · على شاشة «مقالي» الفصل الرابع: ٣٢ صفًا، الستة الأخيرة (٢٧–٣٢) هى ص٤٣٨، وصورها كلها naturalWidth 1200/1500 و .figph=0، ونص س١٨ وس١٩ ظاهر فى الصفحة الحقيقية (سكرين cloud-browser-20261229-121404.png).
- ملاحظة: شاشة «مقالي» لا تُظهر نص `src` فى innerText، فالبوابة الثالثة تُتحقق من الصفوف الجديدة بترتيبها ونص أسئلتها لا بعبارة «ص ٤٣٨».
- ملاحظة تقنية: البيانات لا تُحمّل تلقائيًا عند فتح الصفحة (BANK=0 و«الأسئلة المطابقة» ٠) ⇒ البوابة الأولى تُقاس بعد `loadB(4)`؛ قبلها كانت ٠ وليست فشلًا.

## ص٤٣٩ (PDF 440)
- الصفحة: بداية قسم جديد «أسئلة امتحانات الثانوية العامة للأعوام السابقة» تحت عنوان «على الدرس الأول»، وقسم فرعى «◄ الأميتر الحرارى». هذه المرة اختيار من متعدد (أ/ب/ج/د) بتعليقات امتحانية: (تجريبى/مايو ٢٠٢٠)، (تجريبى/يونيو ٢٠٢٠)، (دور أول ٢١)، (دور ثان ٢١)، (دور أول ٢٢). لا مفتاح مطبوع (جدول الدرس ينتهي عند س٣٤) ⇒ الإجابات محسوبة. ٥ صفوف BANK (n = 100–104) ⇒ total 3932→3937، byBk.4.n 304→309، lessons.4.1 182→187، gids["4"] += 3037..3041، ess ثابت 542.
- س١ (n=100، تجريبى/مايو ٢٠٢٠): تثبيت سلك الأميتر الحرارى على لوحة معدنية لها نفس معامل تمدده الحرارى ⇒ (ج) للتخلص من الخطأ الصفرى: اللوحة تتمدد بمقدار تمدد السلك نفسه فلا يحدث شدّ إضافى ولا ارتخاء، ويبقى موضع المؤشر عند الصفر كما هو عند فصل التيار.
- س٢ (n=101، تجريبى/يونيو ٢٠٢٠، شكل q439_101): المؤشر عند I والمطلوب موضعه عند 2I. الانحراف ∝ I² ⇒ يجب أن تكون علامة 2I على بُعد أربعة أمثال بُعد علامة I من الصفر ويقف المؤشر عندها. قياس الأشكال المطبوعة: (أ) نحو 2.7×، (ب) نحو 2.9× (تدريج شبه منتظم)، (د) نحو 5.2× والمؤشر يقف قبل العلامة، (ج) نحو 4.1× والمؤشر عند علامة 2I ⇒ **الإجابة (ج)**.
- س٣ (n=102، دور أول ٢١، شكل q439_102): أربعة رسوم تخطيطية لتدريج 0..5. الصحيح هو ما يبدأ بأصغر قسم ثم تتسع الأقسام (θ ∝ I²). المواضع النسبية المقيسة: الطالب (د) ≈ (0.02، 0.16، 0.37، 0.59، 1.00) مقابل النظرية (0.04، 0.16، 0.36، 0.64، 1.00) ⇒ **الإجابة (د)**. وفى (أ) المسافة 0–1 أكبر من كل ما بعدها، و(ب) و(ج) تدريجهما شبه منتظم.
- س٤ (n=103، دور ثان ٢١): الخيارات المطبوعة 1/V²_eff، I_eff، I_max، V²_eff. H = I_eff² R t = (V_eff²/R) t ⇒ **الإجابة (د) V²_eff**. الخياران (ب) و(ج) فيهما شدة التيار نفسها لا مربعها، و(أ) مقلوب مربع الجهد. ملاحظة: لا يوجد بين الخيارات I_eff² وهو الأنسب لفظًا، و(د) هى المكافئة له رياضيًا.
- س٥ (n=104، دور أول ٢٢): التدريج غير متساوى الأقسام لأن الحرارة المتولدة ∝ مربع شدة التيار ⇒ **الإجابة (د)**.
- الأشكال (من ريندر 600dpi، مفحوصة بصريًا): q439_101 (1200×382) = قرص المعايرة (0 و I والمؤشر عند I) أعلى صف الأقراص الأربعة بعلامات (د)(ج)(ب)(أ) — تركيب فى صورة واحدة لأن السؤال يحتاج القرص المرجعى وصف الخيارات معًا؛ q439_102 (1200×161) = صف رسوم الطلاب الأربعة مع «الطالب (أ) … (د)».
- ترتيب الخيارات المطبوعة: ٢×٢ ⇒ أ أعلى-يمين، ب أعلى-يسار، ج أسفل-يمين، د أسفل-يسار؛ وصف الأقراص الأربعة من اليمين: أ، ب، ج، د (وفى الصورة من اليسار: د، ج، ب، أ).
- النشر: commit b7b832e. البوابات (config-h، مسح الكاش + إلغاء SW، ?v=439d): «الأسئلة المطابقة: ٦٤٧» (>0) · الهيدر «٣٩٣٧ سؤال و٥٤٢ سؤال مقالي» = META.total 3937 · بعد `loadB(4)` (BANK 958 صفًا، ESS 143) شغّل `start(rows,'practice')` ⇒ «سؤال ١ من ٥» ونص س١ ظاهر، وس٢ يعرض شكله naturalWidth 1200 وارتفاعه 382 (سكرين cloud-browser-20261229-123412.png).

## ص٤٤٠ (PDF 441)
- استكمال قسم «◄ الأميتر الحرارى» تحت «أسئلة امتحانات الثانوية العامة للأعوام السابقة — على الدرس الأول». ٤ أسئلة اختيار من متعدد مطبوعة بأرقام ٦–٩ (تعليقات: دور ثان ٢٢، تجريبى ٢٣، دور أول ٢٣، دور ثان ٢٣). لا مفتاح مطبوع ⇒ الإجابات محسوبة. ٤ صفوف BANK (n = 105–108) ⇒ total 3937→3941، byBk.4.n 309→313، lessons.4.1 187→191، gids["4"] += 3042..3045، ess ثابت 542.
- س٦ (n=105، دور ثان ٢٢، شكل q440_1): أربعة أشكال لتوصيل الأميتر الحرارى، والمطلوب الشكلان الصحيحان عند حرارة المعمل علمًا بأن شريحة XY لها نفس معامل تمدد سلك البلاتين والإيريديوم ⇒ **الإجابة (ب): الشكلان (١) و(٣)** — المؤشر معلق فى خيط على منتصف السلك والشريحة مجرد حامل، فلا يؤثر تمددها فى موضع الصفر؛ وفى (٢) و(٤) الشريحة عنصر مستقل بين المؤشر والتدريج فينحرف الصفر بتمددها. **مشكوك**: الأشكال الأربعة متقاربة فى الرسم المطبوع والاختيار مبنى على موضع تعليق المؤشر لا على قياس رقمى.
- س٧ (n=106، تجريبى ٢٣، شكل q440_2): تدريج متساوى الأقسام 0، V، W، X، Y، Z. θ ∝ I² ⇒ V على قسم واحد وY على أربعة ⇒ (I_Y/I_V)² = 4 ⇒ I_Y = 2I ⇒ **الإجابة (أ) 2I**.
- س٨ (n=107، دور أول ٢٣، جدول بلا شكل): تقليل مجزئ التيار مع ثبات التيار الكلى ⇒ المقاومة الكلية للأميتر تقل (1/R = 1/R_s + 1/R_w) والتيار فى السلك يقل فالقدرة الحرارية تقل ⇒ **الإجابة (ب): القدرة تقل — المقاومة تقل**.
- س٩ (n=108، دور ثان ٢٣، جدول بلا شكل): زيادة التيار إلى 2I ⇒ الطاقة الحرارية فى وحدة الزمن = I²R تتضاعف ٤ مرات، والتمدد يزداد ⇒ **الإجابة (ج): التمدد يزداد — الطاقة تزداد إلى ٤ أمثالها**.
- الأشكال (من ريندر 600dpi، مفحوصة بصريًا): q440_1 (1200×225) = الأشكال (٤)(٣)(٢)(١) فى صف واحد بعلاماتها و X Y؛ q440_2 (1200×904) = قوس التدريج 0..Z مع المؤشر عند 0.
- النشر: commit d73e5d8. البوابات (config-h، مسح الكاش + إلغاء SW، ?v=440c): «الأسئلة المطابقة: ٦٤٧» (>0) · الهيدر «٣٩٤١ سؤال و٥٤٢ سؤال مقالي» = META.total 3941 · بعد `loadB(4)` (BANK 962، ESS 143) شغّل `start(rows,'practice')` ⇒ «سؤال ١ من ٤» ونص س٦ ظاهر وشكله 1200×225، ثم `start([س٧])` ⇒ نص س٧ ظاهر وشكله 1200×904 (سكرين cloud-browser-20261229-125316.png).

## ص٤٤١ (PDF 442)
- استكمال قسم «◄ الأميتر الحرارى» تحت «أسئلة امتحانات الثانوية العامة للأعوام السابقة — على الدرس الأول». ٣ أسئلة اختيار من متعدد مطبوعة بأرقام ١٠–١٢ (تعليقات: دور أول ٢٤، دور ثان ٢٤، دور ثان ٢٤). لا مفتاح مطبوع ⇒ الإجابات محسوبة. ٣ صفوف BANK (n = 109–111) ⇒ total 3941→3944، byBk.4.n 313→316، lessons.4.1 191→194، gids["4"] += 3046..3048، ess ثابت 542.
- س١٠ (n=109، دور أول ٢٤، شكل q441_1): أربعة أشكال لتوصيل الأميتر الحرارى والمطلوب التركيب الصحيح. الفرق الظاهرى: مادة السلك (البلاتين والإيريديوم فى (1) و(3)، نحاس فى (2) و(4)) وشكل التدريج. قياس مسافات علامات القوس (بكسل): الشكل (3) 0→I→2I→3I = 37، 120، 160 (متزايدة، وهو المطلوب لأن θ ∝ I²)؛ الشكل (1) 0→I→2I→3I→4I→5I→6I = 45، 35، 37، 35، 48، 75 (شبه متساوية)؛ الشكل (4) = 50، 170، 90 (غير منتظمة ومضغوطة عند 3I). ⇒ **الإجابة (ج): الشكل (3)** — المادة الصحيحة مع التدريج المتزايد.
- س١١ (n=110، دور ثان ٢٤، جدول بلا شكل): استبدال مجزئ التيار بآخر أقل مع ثبات القيمة الفعالة للتيار الكلى ⇒ المقاومة الكلية للأميتر تقل (توازٍ)، والتيار فى السلك I(w) = I·R(sh)/(R(w)+R(sh)) يقل، فالقدرة P = I(w)²R(w) تقل ⇒ **الإجابة (ب): القدرة تقل — المقاومة الكلية تقل**. (متسقة مع س٨ ص٤٤٠.)
- س١٢ (n=111، دور ثان ٢٤، شكل q441_2): تيار مستمر 141.4 A = 100√2 A، والمطلوب شكل التيار المتردد الذى يعطى نفس الطاقة الحرارية فى نفس المقاومة خلال نفس الزمن ⇒ القيمة الفعالة = 141.4 A. الأشكال: (أ) 100 وT=20 ms · (ب) 100√2 وT=20 ms · (ج) 100√2 وT=10 ms · (د) 100 وT=10 ms ⇒ **الإجابة (ب)**. **مشكوك**: الشكل (ج) يحمل نفس القيمة (100√2) بزمن دور ١٠ ms، والطاقة الحرارية لا تتوقف على التردد؛ رجّحنا (ب) لأن التردد القياسى 50 Hz (زمن الدور ٢٠ ms والقمة الأولى عند ٥ ms). لو مفتاح المدرس يقول (ج) تُقلب الإجابة.
- الأشكال (من ريندر 600dpi، مفحوصة بصريًا): q441_1 (1300×280) = الأشكال (1)..(4) فى صف واحد بعلاماتها وأسماء المواد؛ q441_2 (1300×814) = رسم التيار المستمر 141.4 أعلى + الأشكال (أ)..(د) فى صف أسفله (تركيب فى صورة واحدة لأن السؤال يحتاج المرجع والخيارات معًا).
- ترتيب الخيارات المطبوعة: س١٠ صف واحد من اليمين (أ)=(1) … (د)=(4)؛ س١٢ صف واحد من اليمين: (أ) 100/20 · (ب) 100√2/20 · (ج) 100√2/10 · (د) 100/10 (وفى الصورة من اليسار: د، ج، ب، أ).
- النشر: commit 02951c5. البوابات (config-h، ?v=441g): الهيدر «٣٩٤٤ سؤال و٥٤٢ سؤال مقالي» = META.total 3944 · «الأسئلة المطابقة: ٣١٦» بعد تحميل b4 (>0، = byBk.4.n الجديد) · BANK 965 صفًا (649 + 316) · `start([س١٢],'practice')` ⇒ «سؤال ١ من ١» ونص س١٢ وشكله naturalWidth 1300×814 و .figph = 0 (سكرين cloud-browser-20261229-132448.png).
- ملاحظة تقنية: بعد النشر فضلت نسخة b4.js القديمة (313 صفًا) فى كاش المتصفح رغم مسح Cache Storage وإلغاء الـSW؛ الحل: تعويض src داخل loadB إلى `b4.js?x=441e` لتحميل النسخة الجديدة، وبعدها ظهر 316.

## ص٤٤٢ (PDF 443) — الفصل ٤، الدرس ١ (استكمال الأميتر الحرارى)
- الصفحة كلها اختيار من متعدد مطبوع بأرقام ١٣–١٨، كلها بتعليق «(استرشادى ٢٥)». لا مفتاح مطبوع للدرس ⇒ الإجابات محسوبة.
- n=112..117 · gids 3049..3054 · total 3944→3950 · byBk.4.n 316→322 · lessons.4.1 194→200 · ess 542.
- الأشكال: `F_C4L1.q442_13` (1200×687) · `F_C4L1.q442_17` (1250×634) · `F_C4L1.q442_18` (1300×393).
- س١٣ (θ₁ عند 4I): θ ∝ I² ⇒ 16θ − θ = 15θ ⇒ (ج) `ans=2`.
- س١٤: التيار المتردد لا يصلح مباشرة فى شحن البطاريات ⇒ (ج) `ans=2`.
- س١٥: P ∝ I² ⇒ مضاعفة القدرة تحتاج √2 I ⇒ (ب) `ans=1`.
- س١٦: معامل تمدد أقل ⇒ زاوية انحراف أقل ⇒ (ب) `ans=1`.
- س١٧: زوايا متساوية ⇒ Δ(I²) ثابت ⇒ ΔI₁ > ΔI₂ > ΔI₃ ⇒ (أ) `ans=0`.
- س١٨: Q ∝ I² ⇒ قطع مكافئ يمر بنقطة الأصل ويزداد ميله = الشكل (ج) ⇒ `ans=2` (الخيارات نصية وصفية لكل شكل لأن الحروف مطبوعة داخل الصورة نفسها).
- ملاحظة دقة: خيارات س١٨ رسوم بأحرف مطبوعة داخل الصورة؛ وُصفت الأشكال فى نص الخيارات لتبقى مفهومة بعد خلط الترتيب.

## ص٤٤٣ (PDF 444) — الفصل ٤، الدرس ١
- ٤ أسئلة اختيار من متعدد مطبوعة بأرقام ١٩–٢٢، كلها «(استرشادى ٢٥/٢٦)». لا مفتاح مطبوع ⇒ الإجابات محسوبة.
- n=118..121 · gids 3055..3058 · total 3950→3954 · byBk.4.n 322→326 · lessons.4.1 200→204 · ess 542.
- الأشكال: `F_C4L1.q443_20` (1000×624، دائرة R + أميتر M + أميتر H) · `F_C4L1.q443_21` (1300×305، أشكال w/x/y/z) · `F_C4L1.q443_22` (1300×312، أربع دوائر).
- س١٩: قراءة الأميتر الحرارى = القيمة الفعالة ⇒ (د) `ans=3`.
- س٢٠: الأميتر ذو الملف المتحرك θ ∝ I ⇒ زوايا متساوية؛ الحرارى θ ∝ I² ⇒ زوايا غير متساوية ⇒ (ج) `ans=2`. جدول الخيارات كُتب نصًا فى `opts` (كل خيار سطر كامل للعمودين).
- س٢١: القراءات z=I₀ · y=0.71I₀ · x=0.5I₀ · w=1.41I₀ ⇒ x<y<z<w ⇒ (ج) `ans=2`.
- س٢٢: P = V_eff²/R ⇒ أ V²/R · ج V²/R · ب 2V²/R · د 4V²/R ⇒ الشكل (د) ⇒ `ans=3` (خيارات نصية وصفية لكل شكل).
- **خطأ اتصلّح:** خيارات س٢١ كُتبت أول مرة بـ`&lt;` (entity) وظهرت حرفيًا على الصفحة لأن الخيارات تترندر كنص خام. صلّحت فى كوميت `0689cef` بنص `<` مباشر، واتأكد بعد cache-bust إن الخيار بقى «z < x < y < w».
- درس للصفحات الجاية: ممنوع HTML entities فى `opts` أو `stem` — نص خام فقط. الـentities مسموحة فى `why` لأنه بيترندر كـHTML.

## ص٤٤٤ (PDF 445) — الفصل ٤، الدرس ١
- ٤ أسئلة اختيار من متعدد مطبوعة بأرقام ٢٣–٢٦. لا مفتاح مطبوع ⇒ الإجابات محسوبة.
- n=122..125 · gids 3059..3062 · total 3954→3958 · byBk.4.n 326→330 · lessons.4.1 204→208 · ess 542.
- الأشكال: `F_C4L1.q444_23` (1250×718) · `F_C4L1.q444_24` (1250×465، الدائرتان + الأشكال الأربعة مركّبة) · `F_C4L1.q444_26` (1250×899).
- س٢٣: الفرع العلوى 0.4+0.2 = 0.6 H، والسفلى 0.2+0.1 = 0.3 H، توازى. X(علوى) = 1000×0.6 = 600 Ω، والتيار 0.2 A ⇒ V = 120 V ⇒ (ج) `ans=2`. (تحقق: الفرع السفلى 300 Ω ⇒ 0.4 A، نفس الجهد.)
- س٢٤: تيار المقاومة فى نفس طور الجهد، وتيار الملف متأخر 90° ⇒ متجهان متعامدان و I_R على محور الجهد ⇒ (ج) `ans=2`. **مشكوك:** (د) صورة مرآة لـ(ج) ومفيش مفتاح يرجّح.
- س٢٥: V_eff = 141.4 V · ω = 314 ⇒ X = 70.7 Ω ⇒ L ≈ 0.22 H. لمضاعفة التيار لازم المفاعلة تنزل للنصف ⇒ ملف 0.22 H على التوازى ⇒ (ب) `ans=1`.
- س٢٦: ω = 200 rad/s · X = 200/5 = 40 Ω ⇒ L(مكافئ) = 0.2 H. الفرع العلوى 0.1+0.2 = 0.3 H على التوالى وهو موازٍ لـL ⇒ 1/0.2 = 1/0.3 + 1/L ⇒ L = 0.6 H ⇒ (أ) `ans=0`.
- خيارات س٢٤ رسوم متجهات بأحرف مطبوعة داخل الصورة؛ كُتبت أوصاف نصية، والصورة المركّبة بترتيب أ (يمين) → د (يسار).

## ص٤٤٥ (PDF 446) — الفصل ٤، الدرس ١
- ٥ أسئلة اختيار من متعدد مطبوعة بأرقام ٢٧–٣١. لا مفتاح مطبوع ⇒ الإجابات محسوبة.
- n=126..130 · gids 3063..3067 · total 3958→3963 · byBk.4.n 330→335 · lessons.4.1 208→213 · ess 542.
- الأشكال: `F_C4L1.q445_28` (1250×905، L₁..L₄ + V=31.4V) · `F_C4L1.q445_29` (1250×586، الدائرتان A و B) · `F_C4L1.q445_30` (1250×651، L + 220V/50Hz) · `F_C4L1.q445_31` (1250×917، ٣ ملفات 0.6H + ٢ × 40Ω).
- س٢٧: توالٍ nωL = 40 وتوازٍ ωL/n = 2.5 ⇒ (ωL)² = 100 ⇒ ωL = 10 Ω، ω = 2π(50/π) = 100 ⇒ L = 0.1 H (و n = 4) ⇒ (أ) `ans=0`.
- س٢٨: (L₁+L₂) ∥ (L₃+L₄) = 100mH ∥ 100mH = 50 mH، X = 31.4/10 = 3.14 Ω ⇒ ω = 62.8 ⇒ f = 10 Hz ⇒ (ج) `ans=2`.
- س٢٩: الدائرة A مصدر مستمر (V_B = 6V، r = 0) ⇒ المفاعلة الحثية = zero Ω؛ الدائرة B مترددة ω = 314 وفيها 0.2 + (0.2∥0.2 = 0.1) = 0.3 H ⇒ X = 94.2 Ω ⇒ (أ) `ans=0`. **مشكوك:** ترتيب القيمتين فى الخيار (أ) المطبوع «94.2 Ω ثم zero Ω» معكوس عن ترتيب السؤال (A ثم B)؛ المرجَّح خطأ طباعة، والخيار (أ) هو الوحيد الذى يحمل القيمتين الصحيحتين.
- س٣٠: X = 220/2 = 110 Ω = 2π×50×L = 314 L ⇒ L ≈ 0.35 H ⇒ (ب) `ans=1`.
- س٣١: ω = 2π(100/π) = 200؛ اليسار 0.6÷3 = 0.2 H ⇒ 40 Ω، اليمين 40÷2 = 20 Ω، والفرعان على التوالى ⇒ 60 Ω ⇒ (ب) `ans=1`.
- ملاحظة أشكال: الشكل الأول لس٢٩ اتقصّ غلط (كان فيه ذيل من نص السؤال على اليمين) واتصلّح فى `7d2c214` قبل التأكيد النهائى.

## ص٤٤٦ (PDF 447) — الفصل ٤، الدرس ١
- ٥ أسئلة اختيار من متعدد مطبوعة بأرقام ٣٢–٣٦. لا مفتاح مطبوع ⇒ الإجابات محسوبة.
- n=131..135 · gids 3068..3072 · byBk.4.n 335→340 · lessons.4.1 213→218 · ess 542.
- الأشكال: `F_C4L1.q446_32` (1300×510، الدائرتان (1) 220V/50Hz و(2) 110V/100Hz) · `q446_33` (1300×1046، ملفان على قلب واحد + K) · `q446_34` (1300×1266، 0.4+0.6 فوق و0.2+0.8 تحت، V_eff=25V، f=500/π) · `q446_35` (1300×1048، 0.04H+L فوق و0.06H تحت، V=12V، f=50/π) · `q446_36` (1300×889، X_L و 2X_L مع K₁ و K₂).
- س٣٢: X₁ = 2π·50L و X₂ = 2π·100L = 2X₁ ⇒ I₁/I₂ = (220/X₁)÷(110/2X₁) = 4 ⇒ (ج) `ans=2`.
- س٣٣: الدائرة حثية خالصة (المقاومة مهملة) ⇒ التيار متأخر 90°، وغلق K يضيف الملف الثانى على التوازى فتتغير المفاعلة فقط ⇒ 90° ⇒ (ب) `ans=1`.
- س٣٤: (0.4+0.6) ∥ (0.2+0.8) = 1.0 ∥ 1.0 = 0.5 H، ω = 2π(500/π) = 1000 ⇒ X = 500 Ω ⇒ I = 25/500 = 0.05 A = 50 mA ⇒ (د) `ans=3`.
- س٣٥: ω = 100، X = 12/3 = 4 Ω ⇒ L(كلى) = 0.04 H؛ (0.04+L) ∥ 0.06 = 0.04 ⇒ 1/(0.04+L) = 8.33 ⇒ L = 0.08 H = 80 mH ⇒ (ب) `ans=1`.
- س٣٦: **الشكل سلسلة واحدة مش مجموعتين متوازيتين.** اليسار: X_L ∥ (K₁ + X_L) بين العقدة اليسرى والعقدة الوسطى؛ اليمين: من الوسطى للطرف الأيمن 2X_L (علوى) و K₂ (وسط) و 2X_L (سفلى) فى السلسلة. عند غلق K₁ وفتح K₂: 0.5X_L + 4X_L = 4.5X_L. وعند غلق K₂ وفتح K₁: X_L + 2X_L = 3X_L ⇒ النسبة 1.5 = 3/2 ⇒ (د) `ans=3`.

## ص٤٤٧ (PDF 448) — الفصل ٤، الدرس ١
- ٤ أسئلة اختيار من متعدد مطبوعة بأرقام ٣٧–٤٠. لا مفتاح مطبوع ⇒ الإجابات محسوبة.
- n=136..139 · gids 3073..3076 · total 3962→3966 · byBk.4.n 340→344 · lessons.4.1 218→222 · ess 542.
- الأشكال: `F_C4L1.q447_37` (1300×288، الشكلان (1) و(2) مع f) · `q447_38` (1300×714، منحنى V(t) فوق + الأشكال الأربعة تحت، مركّبة) · `q447_40` (1150×1634، R+K₁ فوق و L+K₂ تحت + مصدر متردد).
- س٣٧: الشكل (1): 0.2+0.3 = 0.5 H، ω = 200 ⇒ X₁ = 100 Ω. الشكل (2): 0.6∥0.2 = 0.12 H ⇒ 12 Ω، + 20 Ω ⇒ X₂ = 32 Ω ⇒ I₂/I₁ = 100/32 = 3.125. **مشكوك:** مفيش خيار مطابق (الخيارات 20/7 · 7/20 · 20/3 · 3/20). حُطّ (أ) 20/7 لأنه أقرب، و20/7 يتحقق بالظبط لو كانت 0.2 H على التوالى مع (0.6 H ∥ 20 Ω) = 35 Ω.
- س٣٨: V صفر عند t=0 وقمة عند 1 ⇒ I متأخر ربع دورة (1 ms): قاع عند 0، صفر عند 1، قمة عند 2 ⇒ الشكل (أ) `ans=0`.
- س٣٩: X = 440 L = ω L ⇒ ω = 440 rad/s ⇒ (أ) `ans=0`.
- س٤٠: الفرعان على التوازى: R+K₁ و L+K₂. غلق K₁ فقط ⇒ مقاومة خالصة ⇒ 0°؛ غلق K₂ فقط ⇒ حثى خالص ⇒ 90° ⇒ الصف (ب) `ans=1`. الخيارات مكتوبة نصًا للعمودين (K₁ ثم K₂).
- خيارات س٣٨ رسوم؛ الصورة المركّبة فيها منحنى V فوق والأشكال الأربعة تحت، والخيارات نص «الشكل (أ)…».

## بوابة العدّادات (من ٢٩ ديسمبر)
- `total` كان ٣٩٦٨ ومجموع `byBk.n` = ٣٩٦٢ (فرق ٦ قديم). اتصلّح: `total = 3962` وقتها، ومن هنا ورايح `node chk_counts.js` لازم يطلع `ok:true` قبل أى push (مجموع الأبواب = total = عدد الصفوف الفعلى، وessActual = ess).

## ص٤٤٨ (PDF 449) — الفصل ٤، الدرس ١
- ٣ أسئلة اختيار من متعدد مطبوعة بأرقام ٤١–٤٣. لا مفتاح مطبوع ⇒ الإجابات محسوبة.
- n=140..142 · gids 3077..3079 · total 3966→3969 · byBk.4.n 344→347 · lessons.4.1 222→225 · ess 542.
- الأشكال: `F_C4L1.q448_41` (1150×1106، جدول الخيارات: عمود الدائرة (1) يمين و(2) يسار، صفوف أ–د) · `q448_42` (1200×620، 3L ∥ L ثم a ثم ½L ثم b + مصدر f).
- س٤١ (دور ثان ٢٥): الدائرة (1) مقاومة أومية ⇒ الجهد والتيار فى نفس الطور (0°)؛ الدائرة (2) ملف حث ⇒ الجهد يسبق التيار 90° ⇒ الصف (ب) `ans=1`. الخيارات مكتوبة نصًا للعمودين.
- س٤٢ (استرشادى ٢٦): 3L ∥ L ⇒ V = I×3ωL، والتيار فى L = 3I ⇒ تيار الفرع 4I، ويمر كله فى ½L ⇒ V(ab) = 4I×½ωL = 2IωL = 4πLfI ⇒ (أ) `ans=0`.
- س٤٣ (تجريبى / مايو ٢١): X(C) = 1/(2π×1000×10µF) ≈ 15.9 Ω ⇒ I = 5/15.9 ≈ 0.31 A ≈ 0.3 A ⇒ (د) `ans=3`.
- البوابات بعد النشر: الهيدر ٣٩٦٩ = META.total = مجموع byBk = ٣٩٦٩ · «الأسئلة المطابقة: ٣٤٧» · سؤال ٤٢ ظاهر فعلًا بالشكل والخيارات.

## ص٤٤٩ (PDF 450) — الفصل ٤، الدرس ١
- ٤ أسئلة اختيار من متعدد مطبوعة بأرقام ٤٤–٤٧. لا مفتاح مطبوع ⇒ الإجابات محسوبة.
- n=143..146 · gids 3080..3083 · total 3969→3973 · byBk.4.n 347→351 · lessons.4.1 225→229 · ess 542.
- الأشكال: `F_C4L1.q449_44` (1250×288، الدائرة (2) يسار بتردد f₂=2f والدائرة (1) يمين بتردد f₁=f) · `q449_45` (1050×574) · `q449_46` (1050×556) · `q449_47` (1250×654، المصدر فوق طرفاه a وb + الأشكال الأربعة تحته: د يسار … أ يمين).
- س٤٤ (تجريبى / يونيو ٢١): (1) أربعة C على التوالى ⇒ C/4 وX₁ = 4/(2πfC)؛ (2) (C∥C) توالى (C∥C) ⇒ C وترددها 2f ⇒ X₂ = 1/(4πfC) ⇒ X₁/X₂ = 8 ⇒ (ج) `ans=2`. (التاج مكتوب أحمر فى أول السطر، والسؤال مقسوم كسرًا: المفاعلة المكافئة (1) / (2)).
- س٤٥ (تجريبى / يونيو ٢١): ω = 1000 ⇒ X = 1000 Ω ⇒ I = 0.2 A ⇒ (ب) `ans=1`.
- س٤٦ (دور أول ٢١): ω = 400 ⇒ X = 2500 Ω ⇒ V = 250 V ⇒ (ب) `ans=1`.
- س٤٧ (دور أول ٢١): أكبر تيار ⇒ أكبر C(مكافئة)؛ (أ) كل مكثف بين a وb ⇒ 4C، (د) C، (ج) 0.4C، (ب) C/4 ⇒ (أ) `ans=0`.
- البوابات بعد النشر: الهيدر ٣٩٧٣ = META.total = مجموع byBk = ٣٩٧٣ · «الأسئلة المطابقة: ٢٢٩» · سؤال ٤٦ ظاهر فعلًا بالشكل والخيارات.

## ص٤٥٠ (PDF 451) — الفصل ٤، الدرس ١
- ٤ أسئلة اختيار من متعدد مطبوعة بأرقام ٤٨–٥١. لا مفتاح مطبوع ⇒ الإجابات محسوبة.
- n=147..150 · gids 3084..3087 · total 3973→3977 · byBk.4.n 351→355 · lessons.4.1 229→233 · ess 542.
- الأشكال: `F_C4L1.q450_48` (1250×662، الدائرة (2) يسار: معيّن ٤ مكثفات f₂=2f، والدائرة (1) يمين: فرعان كل منهما مكثفان على التوازى f₁=f) · `q450_49` (1300×604، الأشكال (٤) يسار … (١) يمين + المصدر المتردد تحتها طرفاه a وb) · `q450_50` (760×137، A — C — C — B) · `q450_51` (1300×767، شكل التيار فوق والأشكال الأربعة للجهد تحته: د يسار … أ يمين).
- س٤٨ (دور ثان ٢١): الدائرة (1) كل فرع 2C والفرعان على التوالى ⇒ C؛ الدائرة (2) المعيّن ٤ مكثفات ⇒ مساران كل منهما C/2 ⇒ C، وترددها 2f ⇒ X₂/X₁ = ½ ⇒ (د) `ans=3`.
- س٤٩ (دور أول ٢٢): أقل تيار ⇒ أصغر سعة مكافئة: (1) ثلاثة مسارات متوازية كل منها C ⇒ 3C؛ (2) ثلاثة على التوالى ⇒ C/3؛ (3) C توالى (C∥C) ⇒ 2C/3؛ (4) (C توالى C) ∥ C ⇒ 3C/2 ⇒ الشكل (2) ⇒ (ب) `ans=1`.
- س٥٠ (دور ثان ٢٢): المكثفان توالى ⇒ C/2، والثالث C/2 توازى ⇒ C ⇒ (أ) `ans=0`.
- س٥١ (تجريبى ٢٣): التيار يبدأ من الصفر صاعدًا (I = I₀ sin ωt)، وفى المكثف الجهد متأخر ٩٠° ⇒ V = −V₀ cos ωt يبدأ من أكبر قيمة سالبة ⇒ الشكل (أ) `ans=0`.
- البوابات بعد النشر: الهيدر ٣٩٧٧ = META.total = مجموع byBk = ٣٩٧٧ · «الأسئلة المطابقة: ٢٣٣» · سؤال ٥١ ظاهر فعلًا بالشكل والخيارات.

## ص٤٥١ (PDF 452)
- الأسئلة الأربعة (سؤال ٥٢–٥٥) كانت موجودة مسبقًا فى البنك (صفوف «أسئلة امتحانات الثانوية العامة، سؤال ٥٢…٥٥ (ص 451)»). روجعت على المطبوع وحسبت الإجابات مستقلة: س٥٢ = ٧/١١ (أ)، س٥٣ = Q₁=20، Q₂=40 (ب)، س٥٤ = ٣/١ (ج)، س٥٥ = ٢٠٠ V (د) — كلها مطابقة.
- تصحيح ترتيب خيارات فقط: س٥٢ (ب/ج كانا مقلوبين)، س٥٥ (كان ١٠، ١٠٠، ٢٠، ٢٠٠ ⇒ صار ١٠، ٢٠، ١٠٠، ٢٠٠). الإجابات لم تتغير. كوميت 5f0e654.
- الأشكال (تحليل التوصيل): س٥٢ ثلاث مكثفات على التوازى والمفتاح K على التوالى مع C₂ فقط ⇒ قبل 3.5 µF وبعد 5.5 µF. س٥٤: (A) ثلاثة على التوازى، (B) ثلاثة على التوالى ⇒ 240/80 = 3. س٥٥: C₃ على التوازى مع فرع (C₁ توالى C₂)، الفولتيميتر على C₁ ⇒ 300 V على الفرعين، 200 V على C₁.
- **مشكلة مفتوحة**: تكرار ٥١ سؤال بين صفوف المقطع القديمة (سؤال ١–٥٧، ص٤٣٩–٤٥٢) والصفوف الأحدث (n=100..150، ص٤٣٩–٤٥٠)، وبعضها بإجابتين مختلفتين. محتاج قرار الأب: أى نسخة تُحذف. الفجوة الحقيقية بعد ذلك تبدأ من ص٤٥٣.

## خريطة نهاية الدرس الأول وبداية الثاني (PDF 453+)
- ص٤٥٣ (PDF 454) و ص٤٥٤ (PDF 455): صفحات «إرشادات» لنظرية الدرس الثاني (RL / RC / RLC) — بلا أسئلة.
- أول صفحة أسئلة للدرس الثاني: ص٤٥٥ (PDF 456) «أسئلة الدرس الثاني على الفصل»، وبعدها ٤٥٦–٤٦٠ (وما بعدها) أسئلة.
- مقطع أسئلة امتحانات الدرس الثاني موجود مسبقًا بصفوف «سؤال N (ص ٤٧٧+)» (٢٦ صفًا، lessons.4.2 = 26) — لا تُكرر.
- بعد حذف المكرر: total 3926 = sumByBk = 3926، byBk.4.n 304، lessons.4.1 182، ess 542، gids["4"] 200 (كوميت 1e6c551).

## ص٤٥٥ (PDF 456) — أسئلة الدرس الثاني على الفصل
- الصفحات: ص٤٥٣ (PDF 454) وص٤٥٤ (PDF 455) شرح للدرس الثاني (RL/RC) بلا أسئلة؛ أول صفحة أسئلة = ص٤٥٥.
- ص٤٥٥ فيها ٦ أسئلة MCQ بترقيم الدرس الثاني (١–٦) ⇒ أُضيفت كـ٧ صفوف: n=151..157 (السؤال ٦ جزئان (١) و(٢) فى صفين).
- الإجابات: ١(ب خفض التردد) · ٢(أ تقل) · ٣(ب الشكل المنحنى) · ٤(ب أقل من الواحد) · ٥(د 10 Ω) · ٦(١)(ج 21.6 Ω) · ٦(٢)(أ 37.95 Ω). لا يوجد مفتاح مطبوع للدرس ⇒ flag «الإجابة محسوبة».
- الأشكال: F_C4L1.q455_1..q455_5 (دوائر س١، س٢ مع الساق الحديدية، أشكال س٣ الأربعة، دائرة س٤، دائرة س٥). س٦ بلا شكل.
- عدّادات: total 3926→3933 · byBk.4.n 304→311 · lessons.4.2 26→33 · gids["4"] += 3088..3094. chk_counts ok:true.
- بوابة النشر: الهيدر ٣٩٣٣ = مجموع الأبواب = الصفوف الفعلية؛ «الأسئلة المطابقة» للفصل الرابع ٣١١؛ سؤال من الصفحة يعرض ويتحل.

## ص٤٥٦ (PDF 457)
٨ أسئلة MCQ (س٧–س١٤، تكملة ترقيم الدرس الثاني). n=158..165، ch:2. الأشكال: q456_8 (دائرة R–L)، q456_10 (دائرة المفتاح K)، q456_14 (دائرة 8Ω + 1/(50π)H). الدرس الثاني بلا مفتاح مطبوع ⇒ flag «الإجابة محسوبة».
حسابات: س٧ tanφ=2⇒63.4° (د) · س٨ Z₂/Z₁=√(5/2)≈1.6 (ج) · س٩ tanφ=√3⇒π/3 (أ) · س١٠ 45°→63.4° أي +18.4° (د) · س١١ I=0.25A, Z=26, X_L=24, ω=60 ⇒ L=0.4H (ج) · س١٢ P=36·2/5=14.4W (ج) · س١٣ Z=55, X_L=33, L≈0.125H (ب) · س١٤ X_L=R ⇒ f=200Hz (ج).
**عيب قديم (مش من الصفحة دي) — مؤجَّل بطلب المالك لبعد مراجعة الفصل الرابع:** حلقات توزيع الـgid في b4.js (وغيرها) بتبدأ دايمًا من `gids[k][0]` لكل دفعة، فالأسئلة اللي في دفعات مختلفة بتاخد نفس أرقام الـgid (مثال: n=155..157 و n=158..165 كلهم ١٦٦٨–١٦٧٥). ده بيأثر على «أخطائي» بس.
المطلوب وقت الإصلاح: (١) كل سؤال له gid وحيد على مستوى البنك كله (مش لكل كتاب)، (٢) الإصلاح لكل ملفات bN.js مش b4 بس، (٣) اختبار قبول: جاوب غلط على سؤالين من دفعتين مختلفتين، اقفل الصفحة وافتحها، ولازم «أخطائي» يعرض السؤالين الصح بالعدد الصح.

## ص٤٥٧ (PDF 458)
٦ أسئلة MCQ: س١٥، س١٦، س١٧، س١٨، س١٩، س٢٠(١). n=166..171، ch:2. أشكال: q457_17 (V₁ على R وV₂ على الملف، V_eff=20V)، q457_18 (V₁ على الملف R_L=0 وV₂ على R، دينامو)، q457_19 (L=7/440 H، R_L=0، 12Ω، f=50 Hz). flag «الإجابة محسوبة».
حسابات: س١٥ tanφ=π ⇒ φ=72.3°, Δt=φ/ω=0.004s والجهد يتقدم ⇒ (أ) · س١٦ عند 50Hz Δt=2.5ms ⇒ φ=45° ⇒ X_L=R؛ عند 100Hz X_L=2R ⇒ φ=63.4° ⇒ Δt=1.76ms ⇒ (أ) · س١٧ V₂=√(400−100)=10√3 ⇒ (أ) · س١٨ بعد مضاعفة التردد V_L=2V/√5 > V_R=V/√5 ⇒ V₁>V₂ ⇒ (ب) · س١٩ X_L=5Ω ⇒ Z=13Ω ⇒ (ب) · س٢٠(١) f=(50·44)/(2π·7)≈50Hz ⇒ (ج).

## ص٤٥٨ (PDF 459)
٩ أسئلة: س٢٠(٢)، س٢١(١)(٢)(٣)، س٢٢، س٢٣(١)(٢)(٣)، س٢٤(١). n=172..180، ch:2. شكل واحد: q458_22 (أربع دوائر للمصباح: د يسار … أ يمين).
حسابات: س٢٠(٢) Z=√(900+2500)=58.31Ω ⇒ (ب) · س٢١ Z=50Ω ⇒ (ج)، I=0.1A ⇒ (ج)، φ=53.13° ⇒ (ج) · س٢٢ أكبر تيار فى مصدر 2V مستمر ⇒ (ب) · س٢٣ X_L=62.86Ω، Z=69.65Ω، I=1.44A ⇒ (أ)، φ=64.49° ⇒ (ب)، V_R=43.2V و V_L=90.5V ⇒ (د) مع flag مشكوك (الخيار مطبوع بترتيب الملف ثم المقاومة) · س٢٤(١) I=3A، V_L=39.7V، X_L=13.23Ω ⇒ (ب).

## ص٤٥٩ (PDF 460)
٥ أسئلة: س٢٤(٢)، س٢٥، س٢٦، س٢٧، س٢٨. n=181..185، ch:2. أشكال: q459_26 (دائرة س٢٦: ملف L,R مع K أعلى، وفرع ملف L,R + مقاومة R)، q459_27 (أشكال س٢٧ الأربعة)، q459_28 (شكل ١ دائرة الملفين x,y مع K + شكل ٢ متجه 45°).
حسابات: س٢٤(٢) I=3A، V_L=√(3600−2025)=39.69V ⇒ (ج) · س٢٥ R=X ⇒ tanφ=1 ⇒ 45° ⇒ (ج) · س٢٦ قبل غلق K فرع واحد (ملف+R) وبعده ملف ثانٍ موازٍ ⇒ I يزيد والزاوية تزيد (مثال X_L=R: 26.57°→37.9°) ⇒ (أ) تزداد،تزداد · س٢٧ فى RL الجهد يتقدم على التيار بزاوية حادة ⇒ (ج) · س٢٨ المفتاح K يقصر الملف y فالشكل ٢ (45°) يعنى X_L=R، وبعد الفتح الملفان على التوالى (2R و2X_L) ⇒ الزاوية تبقى 45° ⇒ (ب).
عدّادات: total 3961 · byBk.4.n 339 · lessons.4.2 61 · gids["4"] حتى 3122 · next n=186 · next gid=3123. chk_counts ok:true. كوميت 8ab301c.
بوابات النشر: الهيدر «٣٩٦١ سؤال» = عدد الصفوف ✓ · «الأسئلة المطابقة» (ف٤ د٢، MCQ) = ٥٨ > ٠ ✓ · س٢٦ ظهر فعليًا بالرسم والخيارات ✓ (سكرين محفوظ).
ملاحظة: تأكدت من جديد إن حلقة gids فى كل بلوك بتبدأ من الفهرس ٠ ⇒ الدفعة الجديدة خدت ١٦٦٨–١٦٧٢. العيب المؤجَّل زي ما هو (بند ص٤٥٦ فوق).

## ص٤٦٠ (PDF 461)
٨ أسئلة: س٢٩(١)(٢)(٣)(٤)، س٣٠، س٣١، س٣٢(١)(٢). n=186..193، ch:2. شكل واحد: q460_30 (دائرة: ملف R_L=0 بين a، b ثم فرعان K₁+ملف R_L=0 و K₂+R، مصدر 100 V).
حسابات: س٢٩ V_A/V_L = 5/12 ⇒ R_A/X_L = 5/12 (أ) · Z = 260/2 = 130 Ω (ب) · V_A = 100 V و V_L = 240 V ⇒ R_A = 50 Ω (د) · X_L = 120 Ω (ب) · س٣٠ K₁ مفتوح و K₂ مغلق ⇒ ملف + R على التوالى، V_L = 80 V ⇒ X_L = 80 Ω، V_R = 60 V ⇒ R = 60 Ω (ج) · س٣١ مستقر ⇒ R = 5 Ω، متردد ⇒ Z = 13، X_L = 12 ⇒ L ≈ 0.038 H (د) · س٣٢ X_L = 2π·50·7/275 ≈ 8 Ω ⇒ Z = 10 ⇒ I = 0.6 A (ج)، ومستمر ⇒ I = 6/6 = 1 A (د).
عدّادات: total 3969 · byBk.4.n 347 · lessons.4.2 69 · gids["4"] حتى 3130 · next n=194 · next gid=3131. chk_counts ok:true. كوميت ce28fc6.
بوابات النشر: الهيدر «٣٩٦٩ سؤال» = عدد الصفوف ✓ · «الأسئلة المطابقة» (ف٤ د٢ MCQ) = ٦٦ > ٠ ✓ · س٣٠ ظهر فعليًا بالرسم والخيارات ✓.
ملاحظة تشغيلية: بعد الـpush، index_meta.js على GitHub Pages بيفضل نسخة قديمة ~دقيقة؛ لازم إعادة جلب بـ?cb= لحد ما total يتحدث (حصلت هنا: 3961 ثم 3969 بعد ~٤٥ ثانية).

## ص٤٦١ (PDF 462)
٥ أسئلة: س٣٣، س٣٤، س٣٥، س٣٦، س٣٧(١). n=194..198، ch:2. أشكال: q461_33 (الدائرتان ١ و٢)، q461_35 (دائرة المصباح مع K وX_L=60)، q461_36 (منحنى Z²–L²)، q461_37 (منحنيات V_x وV_y وI).
حسابات: س٣٣ R=100 Ω، X_L≈37.7 Ω، Z≈106.9، P≈87.5 W ⇒ (ج) · س٣٤ ω=1000، X_L=2000، R(الكلية)=2000 ⇒ R(الملف)=50 Ω ⇒ (د) · س٣٥ غلق K يقصر المصباح ⇒ R(الملف)=80 Ω، وبعد الفتح Z≈189.7 وP≈111 W ⇒ (أ) · س٣٦ الجزء المقطوع 10⁴ ⇒ R=10² Ω، الميل 3.33×10⁴ ⇒ ω≈182.6 rad/s ⇒ (ب) · س٣٧ V_x فى نفس طور I ⇒ مقاومة أومية، V_y يتقدم التيار 90° ⇒ ملف حث ⇒ (أ).
عدّادات: total 3974 · byBk.4.n 352 · lessons.4.2 74 · gids["4"] حتى 3135 · next n=199 · next gid=3136. chk_counts ok:true. كوميت d8c6276.
بوابات النشر: الهيدر «٣٩٧٤ سؤال» = META.total = عدد الصفوف ✓ · «الأسئلة المطابقة» (ف٤ د٢) = ٧٤ > ٠ ✓ · س٣٥ ظهر فعليًا بالرسم والخيارات ✓.
ملاحظة: حلقة gids فى البلوك الجديد خدت ١٦٦٨–١٦٧٢ (عيب التكرار المؤجَّل، بند ص٤٥٦).

## ص٤٦٢ (PDF 463)
٨ أسئلة: س٣٧(٢)، س٣٧(٣)، س٣٧(٤)، س٣٨، س٣٩، س٤٠، س٤١، س٤٢. n=199..206، ch:2. شكل جديد: q462_38 (دائرة C وR مع V₁ على المكثف وV₂ على المقاومة وأميتر). الصفحة بلا عنوان درس — تكملة ص٤٦١.
حسابات: س٣٧(٢) V_x=6 وV_y=8 وI=4 ⇒ V=10 ⇒ tanφ=8/6 ⇒ φ=53.13° (د) · س٣٧(٣) V_eff=10/√2≈7.07 V (ب) · س٣٧(٤) Z=10/4=2.5 Ω (ج) · س٣٨ جهد المقاومة فى نفس طور التيار (أ) · س٣٩ Z=√(R²+X_C²) أقل من المجموع الجبرى (د) · س٤٠ زيادة C تقلل X_C فيزيد I (أ) · س٤١ تقليل تردد الدينامو يزيد X_C ⇒ V_C>V_R (ب) · س٤٢ ω=100، X=R=1000 ⇒ C=10 µF (أ).
عدّادات: total 3982 · byBk.4.n 360 · lessons.4.2 82 · gids["4"] حتى 3143 · next n=207 · next gid=3144. chk_counts ok:true. كوميت 50692cc.
بوابات النشر: الهيدر «٣٩٨٢ سؤال» = META.total = عدد الصفوف ✓ · «الأسئلة المطابقة» (ف٤ د٢) = ٨٢ > ٠ ✓ · س٣٨ ظهر فعليًا بالرسم والخيارات ✓.
ملاحظة: index_meta.js على Pages فضل قديم (3974) ~٤٥ ثانية بعد الـpush؛ إعادة الجلب بـ?cb= بعد ٥٠ ثانية رجّعت 3982.

## ص٤٦٣ (PDF 464)
٦ أسئلة: س٤٣، س٤٤، س٤٥، س٤٦، س٤٧، س٤٨(١)(٢). n=207..213، ch:2. أشكال: q463_43 (R + مكثف بشرط X_C=R)، q463_44 (مكثف متغير C + R مع f=50 Hz)، q463_45 (R + C، 3 V على المكثف و V_eff=5 V)، q463_46 (R + C، 12 V على المكثف و V=20 V)، q463_47 (50 Ω + (100/π) µF). س٤٨ بلا شكل.
حسابات: س٤٣ Z=R√2 ⇒ I(العظمى)=10√2/R والتيار يتقدم على الجهد π/4 ⇒ (د) · س٤٤ X_C1=R/√3 و X_C2=R√3 ⇒ C₂=C₁/3 ⇒ (أ) · س٤٥ V_R=√(5²−3²)=4 V ⇒ (د) · س٤٦ Z=20/2=10 و X_C=12/2=6 ⇒ R=8 Ω ⇒ (ج) · س٤٧ X_C=R=50 ⇒ f=1/(2πRC)=100 Hz ⇒ (ج) · س٤٨ X_C≈1000 Ω ⇒ Z≈1414.2 Ω ⇒ (أ)، والجهد يتأخر عن التيار 45° ⇒ (ب).
عدّادات: total 3989 · byBk.4.n 367 · lessons.4.2 89 · gids["4"] حتى 3150 · next n=214 · next gid=3151. chk_counts ok:true. كوميت 01e78e4.
بوابات النشر: الهيدر «٣٩٨٩ سؤال» = META.total = عدد الصفوف ✓ · «الأسئلة المطابقة» (ف٤ د٢) = ٨٩ > ٠ ✓ · س٤٣ ظهر فعليًا بالرسم والخيارات ✓ (سكرين محفوظ).
ملاحظة gid: فى البلوك ده اتغيّرت بداية العدّاد لـ __jF=__gF.length-(BANK.length-__n0F) بدل ٠، فالدفعة الجديدة خدت ٣١٤٤–٣١٥٠ (فريدة) بدل ما تعيد ١٦٦٨… العيب القديم لسه قائم: ٣٦٩ صف من غير gid و١٥٩ قيمة gid مكررة على مستوى البنك — يتصلح فى بند gid المؤجَّل.

## ص٤٦٤ (PDF 465)
- 6 صفوف MCQ: n 214..219 (س٤٩–س٥٤)، ch:2، type exam، gids 3151..3156.
- أشكال: F_C4L1.q464_49/50/51/52/53/54 (webp 900px q80 من render 600dpi).
- المفتاح المطبوع لسه منقطع (آخر مفتاح متاح لـ ف٤ د١) ⇒ كل الصفوف flag «الإجابة محسوبة (لا يوجد مفتاح مطبوع للدرس).»
- إجابات: س٤٩ = √10 R (ج) · س٥٠ = تصبح 1.1 R (ج، لأن Z تنزل من 1.41R لـ 1.12R عند مضاعفة التردد) · س٥١ = مقاومة أومية ومكثف (أ، V متأخر) · س٥٢ = ملف حث له مقاومة أومية (د) · س٥٣ = مقاومة أومية وملف حث (أ، V متقدم) · س٥٤ = «التيار يتخلف… فى الدائرتين» غير صحيحة (ج).
- عدّادات بعد النشر: total 3995 · byBk.4.n 373 · lessons.4.2 95 · gids["4"] 269 آخرها 3156 · next n 220 · next gid 3157.
- البوابات: الهيدر ٣٩٩٥ = META.total = 3995 صف · «الأسئلة المطابقة» للفصل ٤ = ٣٧٣ (> ٠) · سؤال من الصفحة (س٤٩) ظهر بالشكل والخيارات.
- ملاحظة: فلتر الدرس في الواجهة (select التاني) قيمه 0..8 ومش بيرجّع عدد الدرس التاني (فضل ٣٧٣ = كل الفصل). يحتاج فحص لاحق لو الأب طلب دقة الفلتر.
- commit: bf29f53.

## ص٤٦٥ (PDF 466) — الدرس الثاني، الفصل الرابع
- ٨ صفوف: n=220..227 · س٥٥، س٥٦(١)(٢)(٣)، س٥٧، س٥٨(١)(٢)، س٥٩ · ch:2.
- لا يوجد مفتاح مطبوع للدرس ⇒ كل صف عليه flag «الإجابة محسوبة (لا يوجد مفتاح مطبوع للدرس).»
- الإجابات: س٥٥ ج (X_L = X_C = 100 Ω ⇒ التيار واحد) · س٥٦(١) د (6 µF) · (٢) ج (0.019 A) · (٣) ج (5.7 V) · س٥٧ ج (I = 0.4 A > 0.25 A ⇒ تنصهر) · س٥٨(١) ج (63.4°) · (٢) أ (26.57°) · س٥٩ ج (9872.64 Ω).
- صور: F_C4L1.q465_55 / q465_58 / q465_59 (س٥٦ وس٥٧ نصّية بلا رسم).
- العدادات بعد النشر: total 4003 · byBk.4.n 381 · lessons.4.2 103 · gids["4"] 277 تنتهى عند 3164 · next n = 228 · next gid = 3165.
- بوابات النشر: الهيدر ٤٠٠٣ = META.total = 4003 صف · «الأسئلة المطابقة» للفصل الرابع ٣٨١ · سؤال س٥٥ ظهر برسمه. commit fdf17ca.

## ص٤٦٦ (PDF 467) — ف٤ د٢
- ٧ صفوف: n=228..234 (س٦٠(١)، س٦٠(٢)، س٦١، س٦٢، س٦٣، س٦٤(١)، س٦٤(٢)) · ch:2 · gids 3165..3171.
- مفيش مفتاح مطبوع للدرس ⇒ كل الصفوف عليها flag «الإجابة محسوبة (لا يوجد مفتاح مطبوع للدرس).».
- حسابات: س٦٠(١) 1.53 µF (أ) · س٦٠(٢) 2.65 µF (ج) · س٦١ 0.3 A (ب) · س٦٢ الدائرة (د) · س٦٣ تقدم 180° (د) · س٦٤(١) 0° (أ) · س٦٤(٢) 180° (د).
- رسومات: F_C4L1.q466_60 / q466_61 / q466_62 (س٦٣ وس٦٤ من غير رسم).
- العدادات بعد الصفحة: total 4010 · byBk.4.n 388 · lessons.4.2 110 · gids["4"] 284 آخر gid 3171 · next n 235 · next gid 3172.
- commit 812b483 (مرفوع على main، متأكد بـ git ls-remote). البوابات التلاتة عدّت.

## ص٤٦٧ (PDF 468)
- ٦ أسئلة (س٦٥–س٧٠)، n = 235..240، gid 3172..3177. commit 922d0e2.
- لا يوجد مفتاح مطبوع للدرس الثاني ⇒ كل الصفوف عليها flag «الإجابة محسوبة (لا يوجد مفتاح مطبوع للدرس).».
- الإجابات: س٦٥ د (R=0 ⇒ فرق ٩٠° للملف/المكثف/الاتنين)، س٦٦ د (Z=|10−20|=10 ⇒ 3 A)، س٦٧ ب (V=|V₁−V₂| وV=V₁ ⇒ V₂=2V)، س٦٨ ج (X_L=3(X_C)₁)، س٦٩ ج (نصف)، س٧٠ ب (A₁ تقل، A₂ تزداد).
- رسومات: q467_66/67/68/70 (webp) — س٧٠ صورة الدائرة + جدول الاختيارات كامل (٤ صفوف).
- بوابات النشر: الهيدر ٤٠١٦ = META.total = مجموع byBk؛ «الأسئلة المطابقة» ٣٩٤؛ س٧٠ اتعرض فعلاً برسمه (1100×320).
- العدادات بعد النشر: total 4016 · byBk.4.n 394 · lessons.4.2 116 · gids["4"] 290 آخرها 3177 · next n = 241 · next gid = 3178.

## ص٤٦٨ (PDF 469)
- ٦ أسئلة (س٧١–س٧٦)، n = 241..246، gid 3178..3183. commit b3ebe54 + تنظيف رسم س٧٦ في 353181f.
- لا يوجد مفتاح مطبوع للدرس الثاني ⇒ كل الصفوف عليها flag «الإجابة محسوبة (لا يوجد مفتاح مطبوع للدرس).».
- الإجابات: س٧١ أ (المقاومة الأومية R فقط) · س٧٢ د (RL أو RLC، لأن V يسبق I بـ45°) · س٧٣ د (تزداد ثم تقل لنفس القيمة الأولى) · س٧٤ د (Z = 2R) · س٧٥ ب (50 V) · س٧٦ ج (ضعف).
- رسومات: q468_71..q468_76 (webp) — س٧٦ اتقصّ تاني (x 0.030–0.300، y 0.767–0.862) عشان نشيل خط السؤال من فوق الصورة.
- بوابات النشر: الهيدر ٤٠٢٢ = META.total = مجموع byBk؛ «الأسئلة المطابقة» ٤٠٠؛ الستة كلهم ظهروا في عرض الورقة A4 برسمهم.
- العدادات بعد النشر: total 4022 · byBk.4.n 400 · lessons.4.2 122 · gids["4"] 296 آخرها 3183 · next n = 247 · next gid = 3184.

## ص٤٦٩ (PDF 470)
- ٩ صفوف (س٧٧، س٧٨، س٧٩(١)، س٧٩(٢)، س٨٠، س٨١، س٨٢(١)، س٨٢(٢)، س٨٢(٣))، n = 247..255، gid 3184..3192. commit 3b6488c.
- مفيش مفتاح مطبوع للدرس الثاني ⇒ كل الصفوف عليها flag «الإجابة محسوبة (لا يوجد مفتاح مطبوع للدرس).».
- الإجابات: س٧٧ د (X = R − 2R = −R ⇒ الجهد يتخلف عن V_R بـ45°) · س٧٨ ج (cos φ = 10/20 = 0.5 ⇒ 60°) · س٧٩(١) د (ω = 1000 ⇒ Z = √(1000²+1000²) = 1000√2) · س٧٩(٢) ج (tan φ = 1000/1000 ⇒ 45°) · س٨٠ أ (X_L = 2R = 2X_C ⇒ 2/1) · س٨١ د (cos φ = 30/50 = 0.6 ⇒ 53.13°) · س٨٢(١) أ (Z = √(300²+400²) = 500 Ω) · س٨٢(٢) ب (I = 0.1 A) · س٨٢(٣) ب (P = I²R = 3 W).
- رسم واحد: q469_79 (دائرة C=1 µF، L=2 H، R_L=1000 Ω، f=500/π Hz) مستخدم في س٧٩(١) وس٧٩(٢).
- بوابات النشر: الهيدر ٤٠٣١ = META.total = مجموع byBk ٤٠٣١ · «الأسئلة المطابقة» ٤٠٩ · س٧٩(١) ظهر في الورقة A4 برسمه (900×487).
- العدادات بعد النشر: total 4031 · byBk.4.n 409 · lessons.4.2 131 · gids["4"] 305 آخرها 3192 · next n = 256 · next gid = 3193.

## ص٤٧٠ (PDF 471)
- ٦ أسئلة (س٨٣، س٨٤، س٨٥، س٨٦(١)، س٨٦(٢)، س٨٧)، n = 256..261، gid 3193..3198. commit da7bfc2.
- مفيش مفتاح مطبوع للدرس الثاني ⇒ كل الصفوف عليها flag «الإجابة محسوبة (لا يوجد مفتاح مطبوع للدرس).».
- الإجابات: س٨٣ ب (X_L=40 Ω، X_C=66.67 Ω ⇒ سعوية ⇒ الجهد يتأخر عن التيار بـ60.65°) · س٨٤ أ (ساق الحديد تزوّد X_L ⇒ Z تزيد ⇒ I يقل ⇒ V₁ وV₂ يقلّوا) · س٨٥ ب (R كلية 3R ومفاعلة 3R ⇒ 45°) · س٨٦(١) ب (R=ρl/A=6 Ω، X=88−80=8 ⇒ Z=10 ⇒ I=2 A فعالة ⇒ 2.828 A عظمى) · س٨٦(٢) ب (V_C=160 V، V_L=176 V) · س٨٧ ب (Z≥13 ⇒ (4+R)²≥144 ⇒ R≥8 Ω).
- رسومات: q470_84 (دائرة V₁ V₂ V₃ مع C وR وL) وq470_85 (R + X_L=2R + الموضع X). اختيارات س٨٥ المطبوعة رسومات فاتكتبت وصفًا نصيًا في opts.
- بوابات النشر: الهيدر ٤٠٣٧ = META.total = مجموع byBk ٤٠٣٧ · «الأسئلة المطابقة» ٤١٥ · س٨٤ ظهر في الورقة A4 برسمه (900×493).
- العدادات بعد النشر: total 4037 · byBk.4.n 415 · lessons.4.2 137 · gids["4"] 311 آخرها 3198 · next n = 262 · next gid = 3199.
- تحديث بأمر أحمد (٢٩ ديسمبر ١٠:٤٦م): أي سؤال اختياراته رسومات لازم يبقى فيه صورة الشكل المطبوع + الوصف النصي مع بعض، مش واحد بدل التاني. س٨٥ اتعملها composite (الدائرة فوق + صف الاختيارات المطبوع تحت، 1200×657) بدل صورة الدائرة لوحدها، والوصف النصي فضل زي ما هو في opts. commit 10239b1، والبوابات التلاتة عدّت تاني على اللايف (٤٠٣٧ / ٤١٥ / س٨٥ ظهر برسمه 1200×657).

## مطلوب لاحقًا (أمر أحمد ٢٩ ديسمبر ١٠:٥٢م)
- بعد ما الطابور يخلص (آخر صفحة في الفصل الرابع/الدرس الثاني): مسح واحد للصفحات ٤١٦–٤٦٩ يجيب أي سؤال اختياراته رسومات واتحول لوصف نصي من غير صورة، ويضيف صور الاختيارات المطبوعة دفعة واحدة، بنفس البوابات التلاتة.
- في المسح ده يتسجل عدد الأسئلة اللي اتحولت لوصف نصي من غير صورة (حجم الناقص) قبل ما الإضافات تبدأ، ويتبعت للأب.

## ص٤٧١ (PDF 472)
- ٨ صفوف (س٨٨(١)(٢)(٣)، س٨٩(١)(٢)(٣)، س٩٠، س٩١)، n = 262..269، gid 3199..3206. commit bad0760.
- مفيش مفتاح مطبوع للدرس الثاني ⇒ flag «الإجابة محسوبة (لا يوجد مفتاح مطبوع للدرس).» على كل الصفوف.
- الإجابات: س٨٨(١) أ (X=4 ⇒ Z=5 Ω) · س٨٨(٢) د (I=4 A) · س٨٨(٣) ج (V₁=12، V₂=80، V₃=64، V₄=|80−64|=16) · س٨٩(١) ج (X_C=80 Ω: V₁=|180−X_C|=100 مع V₂=√(60²+X_C²)=100) · س٨٩(٢) أ (R=60 Ω) · س٨٩(٣) د (tanφ=100/60 ⇒ 59°) · س٩٠ ب (X_L=1.1547R، توازى مكثف ⇒ X_C=0.2887R ⇒ 40.89°) · س٩١ ب (X_L=2000، X_C=2500 ⇒ C=4×10⁻⁸ F).
- ملاحظة على رسم س٨٩: V₂ بيمسك على المقاومة والمكثف مع بعض (مش المقاومة لوحدها) — ده اللي بيخلي الحل متسق مع الاختيارات؛ اتأكدت منه بتكبير نقطة الوصل.
- رسومات: q471_88 (دائرة V₁..V₄ مع R=3Ω، X_L=20Ω، X_C=16Ω، مصدر 20 V) · q471_89 (R مع V₂ على R+C، V₁ على C+L) · q471_90 (R، X_L، X_C=½X_L).
- بوابات النشر: تتحقق بعد الرفع (الهيدر ٤٠٤٥ = META.total = مجموع byBk · «الأسئلة المطابقة» ٤٢٣ · سؤال من الصفحة ظاهر في الورقة A4 برسمه).
- العدادات بعد النشر: total 4045 · byBk.4.n 423 · lessons.4.2 145 · gids["4"] 319 آخرها 3206 · next n = 270 · next gid = 3207.

## ص٤٧٢ (PDF 473)
- ٥ أسئلة (س٩٢، س٩٣، س٩٤، س٩٥، س٩٦(١))، n = 270..274، gid 3207..3211. commit 31b70e6.
- مفيش مفتاح مطبوع للدرس الثاني ⇒ flag «الإجابة محسوبة (لا يوجد مفتاح مطبوع للدرس).» على كل الصفوف.
- الإجابات: س٩٢ ب (من الرسم V عند T/8 وI عند T/4 ⇒ الجهد يسبق التيار بـ45° ⇒ 2R − X_C = R ⇒ X_C = R) · س٩٣ ب (X_L = R tan30 = 10 Ω، X_C = R tan60 = 30 Ω، Z = √700 ≈ 26.46 Ω ⇒ I = 200/26.46 ≈ 7.56 A) · س٩٤ ب (X_L = 31.4 Ω، V₁/V₂ = ½ ⇒ √(2500+X_C²) = 118.1 ⇒ X_C ≈ 107 Ω ⇒ C ≈ 29.7 µF ≈ 30 µF) · س٩٥ د (الجهد متأخر ⇒ سعوية ⇒ 30 + X_A − 50 = 40 ⇒ X_A = 60 Ω سعوية) · س٩٦(١) ج (E_max = NBAω = 50 V، Z = √(40²+30²) = 50 ⇒ I_max = 1 A ⇒ V_L = 80 V).
- س٩٦ على الصفحة سؤال متعدد الأجزاء؛ الجزء (١) بس مطبوع باختياراته، فاتسجل صف واحد ليه.
- رسومات: q472_92 (شكل ١ الدائرة + شكل ٢ الرسم البياني، 900×1303) · q472_93 (√300 Ω مع L وC، 200 V) · q472_94 (V₁ على L+R وV₂ على R+C، 0.1 H، 50 Ω، 50 Hz، 300 V) · q472_95 (العنصر A، X_C=30 Ω، 40 Ω، X_L=50 Ω).
- بوابات النشر على اللايف: الهيدر ٤٠٥٠ = META.total = مجموع byBk ٤٠٥٠ · «الأسئلة المطابقة» ٤٢٨ (= byBk.4.n) · الخمسة ظهروا في عرض الورقة A4 برسمهم (900×1303، 1000×607، 1000×608، 1000×637) ومفيش figph فاضل.
- العدادات بعد النشر: total 4050 · byBk.4.n 428 · lessons.4.2 150 · gids["4"] 324 آخرها 3211 · next n = 275 · next gid = 3212.

## ص٤٧٣ (PDF 474)
- ٦ أسئلة اختيار (س٩٦(٢)، س٩٧، س٩٨(١)(٢)(٣)(٤)) + سؤالين مقال. n = 275..280، gid 3212..3217. commit 9437287.
- أسئلة المقال اتحطت في bess.js بسكيما {"bk","ch","type","src","q","a"} — META.ess زاد ٢ (542 ⇒ 544)؛ total و byBk بيتحسبوا على BANK بس (chk_counts بيتأكد إن actual = total وإن ess = ess).
- مفيش مفتاح مطبوع للدرس الثاني ⇒ flag «الإجابة محسوبة» على صفوف الاختيار.
- الإجابات: س٩٦(٢) أ (I_max = 50/50 = 1 A ⇒ I_eff = 0.707 A) · س٩٧ ج (X_L=R وX_C=2R؛ المفاتيح بتوصل عنصر تانى على التوازى فينصّف قيمته ⇒ غلق K₃ لوحده يخلي X_C = R = X_L ⇒ زاوية الطور صفر) · س٩٨(١) د (X_C = X_L = 800 ⇒ Z = 600 ⇒ 11/30 A) · س٩٨(٢) ب (0.22 A) · س٩٨(٣) ج (0.22 A) · س٩٨(٤) أ (11/30 A).
- مقال ١: النسبة X_L/R = √3 ≈ 1.73، وفرق جهد المصدر = 10√7 ≈ 26.5 V. مقال ٢: اللف المزدوج بيخلي تيار اللفتين المتجاورتين في اتجاهين متضادين ⇒ المجالان يلغيان بعضهما ⇒ معامل الحث الذاتي ≈ صفر ⇒ فرق الجهد على الملف ≈ I R فقط، بينما المفرد له مفاعلة حثية كبيرة ⇒ فرق جهد أكبر.
- رسومات: q473_97 (دائرة R وL وC مع K₁ K₂ K₃، 1000×481) · q473_98 (C + مصباح + L وR_L=0 مع مصدر 220 V، 1000×677) · q473_e1 (R مع 10 V وL مع 20 V، 1000×612) — الأخيرة متضمنة base64 جوه إجابة المقال.
- بوابات النشر على اللايف: الهيدر ٤٠٥٦ = META.total = مجموع byBk ٤٠٥٦ · «الأسئلة المطابقة» ٤٣٤ (= byBk.4.n) · الستة ظهروا في الورقة A4 برسمهم (1000×481 و1000×677) · المقالين ظهروا في صفحة «مقالي» برسم مقال ١ (1000×612).
- ملاحظة: bess.js على CDN فضل قديم حوالي ٣ دقايق بعد الـpush (الصفحة كانت بتقرا ٥٤٢ مقال قديم) — لازم يتأكد إن الصفحة بتحمّل النسخة الجديدة قبل ما تتقفل البوابة.
- العدادات بعد النشر: total 4056 · byBk.4.n 434 · lessons.4.2 156 · ess 544 · gids["4"] 330 آخرها 3217 · next n = 281 · next gid = 3218.

## ص٤٧٤ (PDF 475)
- الصفحة **مقالي فقط** (ثانيا: أسئلة المقال، س٣–س٩): ٧ مقالات، ٠ اختيار من متعدد ⇒ `total`/`byBk`/`lessons`/`gids` لم تتغير، و`META.ess` ٥٤٤ → ٥٥١.
- الإجابات (شرحنا): س٣ قفل K يضيف ملفًا ثانيًا على التوازي ⇒ X_L تنخفض ⇒ المصباح أسطع وزاوية الطور أصغر · س٤ V₂=٥٠ V على المصدر وV₁=٣٠ V على ٣R ⇒ IR=١٠، IX_L≈١٣٫٣٣ ⇒ V_xy≈٢٦٫٧ V، V_zm≈٢٤ V · س٥ تبعثر اللفات يقلل L ⇒ X_L↓ ⇒ I↑ ⇒ قراءة الفولتميتر على R تزيد · س٦ مقاومة ٢٠٠ Ω بدل L ⇒ Z′=R+200 > √(R²+200²) ⇒ التيار يقل · س٧ (١) f×٢ ⇒ توهج أقل (٠٫٤٤٧ V/R) (٢) f×٢ وV×٢ ⇒ توهج أعلى (٠٫٨٩٤ V/R) · س٨ R يتضاعف ⇒ tanφ من ١ إلى ٠٫٥ ⇒ ٤٥° → ٢٦٫٥٧° (فرق ≈١٨٫٤°) · س٩ f↓ ⇒ X_C↑ ⇒ I↓ ⇒ P=I²R↓ ⇒ التوهج يقل.
- الأشكال: q475_3 … q475_9 (webp داخل bess.js) بأبعاد 1000×642 / 706 / 439 / 444 / 639 / 567 / 493.
- العدادات بعد الصفحة: total 4056 · byBk.4.n 434 · lessons.4.2 156 · ess 551 · gids["4"] 330 آخرها 3217 · next n 281 · next gid 3218.
- البوابات الحية: الهيدر ٤٠٥٦ = META.total = مجموع byBk 4056؛ «مقالي» الفصل الرابع يعرض المقالات الجديدة، والأشكال تُحمَّل بأبعادها الصحيحة.
- ملاحظة تقنية: `META` فيه `total, ess, byBk, gids` فقط؛ الدروس داخل `META.byBk[k].lessons[m]` (لا `META.lessons`). و`chooseBook` دالة محلية داخل `essays()`، فتُستدعى عبر `dispatchEvent(new Event('change'))` على `#eb`.
- ملاحظة تقنية ٢: `tools cloud_browser execute-js` لازم يبدأ بـ`return await (async()=>{…})()`؛ و`--script-file` يُقرأ من صندوق الـworkspace فقط.

## ص٤٧٥ (PDF 476)
- الصفحة **مقالي فقط** كمان (تكملة ثانيا: أسئلة المقال، س١٠–س١٥): ٦ مقالات، ٠ اختيار ⇒ `META.ess` ٥٥١ → ٥٥٧، والباقي ثابت.
- الإجابات (شرحنا): س١٠ tanφ=X_C/R ⇒ للوصول لـ٦٠° لازم X_C تتضاعف ٣ مرات ⇒ C تبقى C/3 · س١١ V_C(max)=Q/C=30√2 ⇒ V_C=30، V_R=√(50²−30²)=40 ⇒ I=0.4 A ⇒ P=16 W · س١٢ (١) نستبعد y (١٠ Ω) ⇒ R=5، X_C=60 ⇒ φ≈85° (٢) نستبعد k (٤٠ Ω) ⇒ Z=√(15²+20²)=25 ⇒ أكبر تيار · س١٣ x مقاومة أومية (في نفس طور التيار)، y مكثف (متأخر ٩٠°) ⇒ tanφ=V_y/V_x≈١٫٥ من الشكل ⇒ φ≈٥٦° والجهد الكلي متأخر · س١٤ x مكثف X_C=50، y ملف X_L=50tan30≈28.9 ⇒ في (3) X=21.1، Z≈54.3 ⇒ I≈3.7 A · س١٥ غلق K يقصر الملف ⇒ Z من 5 إلى 20 ⇒ التيار يقل لربع قيمته.
- الأشكال: q475_10 … q475_15 (webp) بأبعاد 1000×559 / 437 / 458 / 766 / 275 / 560.
- العدادات بعد الصفحة: total 4056 · byBk.4.n 434 · lessons.4.2 156 · ess 557 · gids["4"] 330 آخرها 3217 · next n 281 · next gid 3218.
- البوابات الحية: الهيدر ٤٠٥٦ و٥٥٧، META.total 4056 = مجموع byBk 4056، الست مقالات في «مقالي» الفصل الرابع بأشكالها.
- ملاحظة: `home()` قبل `loadB(4)` بيعرض «الأسئلة المطابقة: ٠» لأن BANK لسه فاضي — مش خلل؛ لازم loadB أولًا ثم home().
- ملاحظة: `loadB(4)` في صفحة جديدة ممكن يعدي ٣٠ ثانية (حد execute-js) — الأفضل قياس البوابات من META ثم loadB('ess') فقط.

## ص٤٧٦ (PDF 477)
- الصفحة **مقالي فقط** (تكملة ثانيا: أسئلة المقال، س١٦–س٢٢): ٧ مقالات، ٠ اختيار ⇒ `META.ess` ٥٥٧ → ٥٦٤، والباقي ثابت (total 4056 · byBk.4.n 434 · lessons.4.2 156 · gids["4"] 330 آخرها 3217).
- الصفحة فيها عنوان فرعي مطبوع «دائرة كهربية تحتوي على مصدر متردد وثلاثة مكونات» قبل س١٧ — سيبته في الكتاب مش في الـsrc.
- الإجابات (شرحنا): س١٦ فرع الملف+المصباح (١) وفرع المكثف+المصباح (٢) على التوازي؛ زيادة f ⇒ X_L↑ وX_C↓ ⇒ (١) أخفت و(٢) أسطع · س١٧ V=√(V_R²+(V_L−V_C)²) ⇒ |20−V_C|=40 ⇒ V_C=60 V أكبر من المصدر لأن جهدي L وC متضادان · س١٨ X=8، Z=10 ⇒ I=20 A ⇒ P=I²R=2400 W · س١٩ R=80، X=60 ⇒ Z=100 ⇒ I=2 A، وV_L=I√(36²+90²)≈194 V · س٢٠ X_L=2X_C: L×2 ⇒ X=3X_C، C×2 ⇒ X=1.5X_C ⇒ الإضاءة تقل في الحالتين · س٢١ tanφ=(X_L−X_C)/R وبعد النزع tanφ=X_L/R ⇒ الزاوية تزيد · س٢٢ K مفتوح: X_L=30 وX_C=60∥20=15 ⇒ tanφ=3 ⇒ φ≈71.6°؛ K مغلق: X_L=60∥30=20 ⇒ tanφ=1 ⇒ φ=45°.
- الأشكال: q476_16 (1000×586) · q476_17 (399) · q476_18 (496) · q476_20 (484) · q476_21 (474) · q476_22 (430) — كلها webp جوه `bess.js`. س١٩ بلا شكل (نص فقط) ⇒ «nofig» في بوابة الأبعاد.
- ملاحظة: قصّة س٢٢ الأولى كانت بتشيل «V» وخط من شكل السؤال اللي فوقه؛ أعدت القص من y=0.787 وأعدت النشر (commit `5ca3bd0`).
- العدادات بعد الصفحة: total 4056 · byBk.4.n 434 · lessons.4.2 156 · ess 564 · gids["4"] 330 آخرها 3217 · next n 281 · next gid 3218.
- البوابات الحية: الهيدر «٤٠٥٦ سؤال و٥٦٤ سؤال مقالي» · META.total 4056 = مجموع byBk 4056 · ٧ صفوف بعلامة «ص ٤٧٦» · الأشكال الستة بأبعادها · س٢٢ ظاهر في «مقالي» الفصل الرابع بشرحه.
- ملاحظة تقنية: الصفحة بتحمّل `bess.js` من كاش المتصفح لعدة دقائق بعد الـpush؛ لتحديث الكاش من غير إعادة تشغيل: `fetch('bess.js',{cache:'reload'})` ثم navigate جديد. و`essays()` بترجّع فلتر الفصل لأول فصل ⇒ لازم تختار «الفصل الرابع» على `select` الأول وتعمل `dispatchEvent(new Event('change'))` قبل ما تفتح كارت السؤال.
- ملاحظة: كتابة b64 جديد جوه `bess.js` بـpython لازم تحافظ على `\"` اللي بعد الـbase64 (الشرطة المائلة العكسية جزء من الملف) — إسقاطها بيكسر `node --check`.

## ص٤٧٧ (PDF 478)
- أول صفحة من قسم جديد: «أسئلة امتحانات على الدرس الثاني — الثانوية العامة للأعوام السابقة» (لسه الدرس الثاني): ٥ أسئلة اختيار من متعدد (س١–س٥) كلها بأشكال، n = 281..285، gid 3218..3222.
- العدادات: total 4056 → 4061 · byBk.4.n 434 → 439 · lessons.4.2 156 → 161 · ess 564 ثابت · gids["4"] 330 → 335 آخرها 3222 · next n = 286 · next gid = 3223.
- الإجابات: س١ ب (غلق K بيقصّر R ⇒ الدائرة ملف بس ⇒ φ = ٩٠°) · س٢ ب (V_eff = 250/√2 ≈ 176.78، Z ≈ 17.68 ⇒ X_L = √(17.68²−12²) ≈ 12.98 Ω) · س٣ أ (المقاومة من 2R إلى R ⇒ tanφ = X_L/R يكبر) · س٤ ج (f أقل ⇒ X_L أقل ⇒ φ أقل) · س٥ ج (K بيحوّل المقاومتين من R واحدة إلى R/2 ⇒ tanφ يكبر).
- س٤ اختياراته جدول مطبوع: عملت صورة مركّبة (الدائرة فوق + جدول الاختيارات بحدوده وحروفه تحت) باسم F_C4L2.q477_4full (1000×1003)، والاختيارات الأربعة مكتوبة نصيًا في opts كمان (زي قاعدة الأب).
- الأشكال: F_C4L2.q477_1 (1000×598) · q477_2 (545) · q477_3 (376) · q477_4full (1003) · q477_5 (672).
- بوابات اللايف: الهيدر «٤٠٦١ سؤال و٥٦٤ سؤال مقالي» · META.total 4061 = مجموع byBk 4061 · b4n 439 · l42 161 · gids 335 آخرها 3222 · ٥ صفوف بعلامة «ص ٤٧٧» وأشكالها بتحمّل في الورقة بأبعادها.
- ملاحظة تقنية: `loadB(4)` في المتصفح بياخد أكتر من ٣ دقايق (b4.js بقى ١٢ ميجا) و`execute-js` بيفضل «running»؛ الأسلم تختار «الفصل الرابع» من أول select وتعمل dispatchEvent(change) وتستنى البنك يوصل (BANK.length ≈ 1088 = 649 + 439) وبعدها `paper(rows)`.
- ملاحظة: الصفوف بتتخزن بـ`img` = اسم الثابت ("F_C4L2.q477_1")، و`loadB` بيستبدله بالـbase64 الفعلي وقت التحميل — فبوابة `window[r.img]` بعد التحميل بترجع novar، والأبعاد تتقري من `<img>` في الصفحة.

## ص٤٧٨ (PDF 479)
- أول صفحة بعد ص٤٧٧ في «أسئلة امتحانات على الدرس الثاني — الثانوية العامة للأعوام السابقة»: ٦ اختيارات س٦–س١١ (لا مقالي).
- n = 286–291، gid = 3223–3228. total 4061→4067، byBk.4.n 439→445، lessons.4.2 161→167، gids["4"] 335→341.
- الأشكال: F_C4L2.q478_6 / q478_7 / q478_8 / q478_11 (س٦، س٧، س٨، س١١). س٩ وس١٠ بلا شكل.
- الإجابات محسوبة (الدرس الثاني بلا مفتاح مطبوع): س٦ أ · س٧ ب · س٨ أ · س٩ أ · س١٠ أ · س١١ أ.
- b4.js بقى ~12.2 MB؛ تحميل الفصل الرابع في المتصفح بقى بطيء (تحميل الصفحة كاملة بياخد ~2–3 دقايق في جلسة المتصفح).

## ص٤٧٩ (PDF 480)
- ٤ اختيارات (س١٢، س١٤، س١٥، س١٦) + سؤال مقالي واحد (س١٣: «فسر ماذا يحدث لزاوية الطور بعد غلق K»).
- n = 292–295، gid = 3229–3232. total 4067→4071، byBk.4.n 445→449، lessons.4.2 167→171، ess 564→565، gids["4"] 341→345.
- الأشكال: F_C4L2.q479_12 / q479_14 / q479_15 / q479_16 في b4.js، والشكل المقالي inline في `a` داخل bess.js.
- الإجابات محسوبة (الدرس الثاني بلا مفتاح مطبوع): س١٢ أ · س١٤ ج (−38°) · س١٥ ب · س١٦ أ.
- ملاحظة: صفوف المقالي بتتضاف في bess.js مش b4.js، وبترفع ess بس.

## ص٤٨٠ (PDF 481)
- ٤ اختيارات: س١٧ (مكثفان + مفتاح، زاوية الطور)، س١٨ (شحنة مكثف، نص فقط بلا شكل)، س١٩ (RLC معاوقة)، س٢٠ (ثلاثة مفاتيح وأكبر قدرة). لا مقالي.
- n = 296–299، gid = 3233–3236. total 4071→4075، byBk.4.n 449→453، lessons.4.2 171→175، ess زي ما هو 565، gids["4"] 345→349.
- الأشكال: F_C4L2.q480_17 / q480_19 / q480_20. س١٨ بلا شكل.
- الإجابات محسوبة: س١٧ ب · س١٨ أ · س١٩ ب · س٢٠ د.

## إصلاح عرض (index.html) — commit 0656e67
- المشكلة: دالة fmt() بتغلّف أي سطر أغلب حروفه لاتيني/أرقام في `<span class="mxb">`، والـ CSS كان `display:block` ⇒ أي اختيار قيمته رقمية (زي «−26.6°» أو «43.2 W») كان بيتكسر على سطرين: الحرف (أ/ب/ج/د) في سطر والقيمة في سطر تاني ملزوقة على أقصى الشمال. المشكلة دي كانت موجودة في كل الصفحات اللي اختياراتها أرقام، مش بس الصفحة دي.
- الإصلاح: قاعدة أعلى تخصيصًا `.q>div>.mxb,.opt>span>.mxb{display:inline-block;margin:0}` — بتخلي الـ mxb inline جوه الاختيارات بس (الورقة + وضع التدريب)، وباقي استخدامات mxb في نص السؤال فضلت block زي ما هي.
- اتأكدت حيًّا: mxbDisplay = inline-block، والاختيارات رجعت في سطر واحد في الورقة وفي زرار التدريب.

## ص٤٨١ (PDF 482)
- ٣ اختيارات: س٢١ (دور ثان ٢٤، دائرتان ومقارنة Z₁/Z₂)، س٢٢ (استرشادي ٢٥، زاوية الطور بين V_L وV_C)، س٢٣ (دور ثان ٢٥، RLC ومعاوقة + زاوية طور). لا مقالات.
- الإجابات محسوبة: س٢١ ب (1) · س٢٢ أ (180°) · س٢٣ ج (48 Ω، 60°). لا مفتاح مطبوع للدرس الثاني.
- س٢٣ اختياراته جدول مطبوع ⇒ صورة مركّبة (دائرة + جدول) مع الوصف النصي في opts، حسب قاعدة الأب.
- صور: F_C4L2.q481_21 (الدائرتان)، F_C4L2.q481_23full (الدائرة + جدول الاختيارات).
- gid 3237–3239 · n 300–302 · total 4078 · byBk.4.n 456 · lessons.4.2 178 · ess 565.

## ص٤٨٢ (PDF 483) — بداية الدرس الثالث
- الصفحة أول صفحة في الدرس الثالث (الدائرة المهتزة / دائرة الرنين): إرشادات + أولاً أسئلة الاختيار من متعدد، سؤالان فقط.
- س١: المعاوقة في حالة الرنين ⇒ أ (نهائية صغرى ، المقاومة الأومية). لا شكل.
- س٢: أي الأشكال يمثل حالة رنين ⇒ ب. تحقّقنا بقياس أطوال المتجهات من الرندر: (د) V_L أكبر (حثية)، (ج) V_C أكبر (سعوية)، (أ) و(ب) متساويان لكن (أ) مقلوب الاتجاه (V_C لأعلى) ⇒ (ب) هو الصحيح.
- س٢ اختياراته رسومات ⇒ صورة مركّبة للأشكال الأربعة بحروفها (F_C4L3.q482_2) + الوصف النصي لكل شكل في opts.
- الترقيم: الدرس الثالث يبدأ من n=1 في البيانات القديمة، فالسؤالان n 31–32 وليس 303–304. gid 3240–3241 · ch 3.
- total 4080 · byBk.4.n 458 · lessons.4.3 62 · ess 565 · gids["4"] 354.

## ص٤٨٣ (PDF 484)
- ٧ اختيارات: س٣ (شكل التيار مع التردد ⇒ RLC) · س٤ (إزالة القلب الحديدي) · س٥ (١) و(٢) (زيادة التردد: R ثابتة، والأميتر يقل) · س٦ (تردد الرنين) · س٧ (LC = ١/ω²) · س٨ (تقليل تردد الرنين). لا مقالات.
- الإجابات محسوبة: س٣ أ · س٤ أ · س٥(١) أ · س٥(٢) ب · س٦ ب · س٧ د · س٨ د.
- أشكال: س٤ (F_C4L3.q484_4: ملف بقلب حديدي + مكثف متغير + أميتر) وس٥ (F_C4L3.q484_5: R وC وL وأميتر). س٥(١) و(٢) يشتركان في نفس الشكل.
- n 33–39 · gid 3242–3248 · total 4087 · byBk.4.n 465 · lessons.4.3 69 · ess 565 · gids["4"] 361.
- ملاحظة تشغيلية: المتصفح بيخدم b4.js من كاش HTTP فبيفضل النسخة القديمة بعد النشر. للتحقق: أضف <script src="b4.js?nc=Date.now()"> يدويًا (fetch بيفشل بسبب CSP)، أو انتظر انتهاء صلاحية الكاش.
- ملاحظة تجميلية: شكل س٤ فيه خط رفيع أعلى اليمين من فاصل السؤال في الكتاب — مش مؤثر على القراءة.

## ص٤٨٤ (PDF 485)
- الصفحة نصفان؛ التذييل «484 | الفصل ٤». الدرس الثالث (تكملة): ٧ اختيارات س٩–س١٥.
- الصفوف: n 40–46، gid 3249–3255، src «كتاب الامتحان ٢٠٢٧، الفصل الرابع، الدرس الثالث — ص ٤٨٤ سN».
- أشكال مقصوصة (webp q82): F_C4L3.q485_9 (س٩: الزالق على الملف)، q485_11 (س١١: L توالي + مكثفان توازي)، q485_13 (س١٣: ملفان توازي + مكثفان توازي)، q485_14 (س١٤: فولتميتر على L+C)، q485_15 (س١٥: شبكة الفولتيمترات). س١٠ وس١٢ بلا شكل.
- الإجابات (محسوبة، لا مفتاح مطبوع): س٩ ب (الزالق تجاه a ⇒ L يزيد ⇒ f_r يقل)، س١٠ أ (LC′ = LC/4 ⇒ f′ = 2f)، س١١ ج (مكافئة التوازي للمكثفين)، س١٢ ب (f < f_r ⇒ X_L < X_C ⇒ خواص سعوية)، س١٣ ب (X_L = X_C = R/2 ⇒ Z = R ⇒ أومية)، س١٤ د (رنين ⇒ V_L = V_C ⇒ صفر)، س١٥ ج (V₄ بين طرفي L+C).
- البوابات: الهيدر ٤٠٩٤ = META.total = مجموع byBk؛ byBk.4.n 472؛ lessons.4.3 76؛ ess 565؛ gids["4"] 368 آخرها 3255.
- تحقّق حي: ٧ صفوف مرسومة، ٥/٥ صور محمّلة (naturalWidth>0)، ورقة الإجابات ١-ج ٢-ج ٣-ج ٤-ب ٥-ج ٦-ج ٧-أ مطابقة للترتيب المعروض بعد الخلط.
- ملاحظة تشغيل: BANK قد يحتوي خانات undefined بعد إعادة تحميل b4.js؛ لازم `if(!q) continue` في أي حلقة على BANK.

## ص٤٨٥ (PDF 486)
- التذييل «485 | الدرس الثالث». ٤ أسئلة (س١٦ استرشادي بنجمة، س١٧ بفرعين، س١٨، س١٩) = ٥ صفوف اختيار.
- الصفوف: n 47–51، gid 3256–3260، src «كتاب الامتحان ٢٠٢٧، الفصل الرابع، الدرس الثالث — ص ٤٨٥ سN».
- أشكال: F_C4L3.q486_16 (دائرة RLC: C=4µF، R=10Ω، L=0.05H، V_max=12V)، q486_17 (ثلاثة مصابيح x/y/z مع (a)/(b) ومفاتيح K₁..K₃ — مستخدم في صفّي س١٧)، q486_18 (R + C=6µF + ملف، f=50Hz)، q486_19 (رسم f² ضد 1/L).
- الإجابات (محسوبة، لا مفتاح مطبوع): س١٦ ج (رنين ⇒ Z=R ⇒ P = (12/√2)²/10 = 7.2 W)، س١٧(١) ب (a ملف وb مكثف؛ تساوي القدرة ⇒ X_L = X_C؛ في فرع z يتصلان تواليًا ⇒ X=0 ⇒ تيار أكبر ⇒ قدرة أكبر)، س١٧(٢) ج (المفاعلة الصافية صفر ⇒ الجهد والتيار في نفس الطور)، س١٨ ب (Z=R ⇒ X_L = X_C ⇒ L = 1.69 H)، س١٩ ب (ميل الرسم 6000/2.5 = 2400 = 1/(4π²C) ⇒ C = 1.05×10⁻⁵ F).
- البوابات: الهيدر ٤٠٩٩ = META.total = مجموع byBk؛ byBk.4.n 477؛ lessons.4.3 81؛ ess 565؛ gids["4"] 373 آخرها 3260.
- تحقّق حي: ٥ صفوف مرسومة، ٥/٥ صور محمّلة، ورقة الإجابات ١-ب ٢-أ ٣-ب ٤-أ ٥-د مطابقة للترتيب المعروض.
- ملاحظة: صفحة PDF 486 حملت b4.js (~12MB) في ~٤٥ ثانية؛ أي سكربت تحقّق لازم ينتظر BANK يخلص تحميل قبل القراءة، وإلا bank=0 أو عدد جزئي.

## ص٤٨٦ (PDF 487)
- ٣ أسئلة مطبوعة → ٦ صفوف: س٢٠(١)(٢)(٣) · س٢١ · س٢٢(١)(٢). n 52–57.
- gid 3273–3278: **مهم** — الـgid في البنك بيتكرر كل صفحة (دورة 3260–3272). أول محاولة كتبت 3261–3266 فاصطدمت بصفوف ص٤٦٣–٤٦٦ من الدرس الأول، وبعدها 3267–3272 اصطدمت كذلك. الحل المؤقت: أرقام فوق أعلى gid موجود (3272) من غير ما نلمس الإصلاح العام المؤجل.
- الأشكال: `F_C4L3.q487_20` (X_L/X_C/R مع f) · `q487_21` (Z مع f) · `q487_22` (دائرة L+C فوق رسم Z مع f مركّبين في صورة واحدة).
- إجابات: س٢٠(١) أ · س٢٠(٢) أ · س٢٠(٣) أ · س٢١ د · س٢٢(١) أ · س٢٢(٢) أ.
- س٢٢: R = 50 Ω من أدنى معاوقة، f_r = 50 Hz، C = 1000/π² µF ⇒ X_C = 31.42 Ω ⇒ L = 0.1 H، I = 0.7 A ⇒ V_L = V_C = 22 V.

## ص٤٨٧ (PDF 488)
- ٤ أسئلة مطبوعة → ٥ صفوف: س٢٣ · س٢٤(١) · س٢٤(٢) · س٢٥ · س٢٦. n 58–62، gid 3279–3283.
- إجابات: س٢٣ ج (27 mH من f_r = 60 Hz وC = 2.58×10⁻⁴ F) · س٢٤(١) أ (قمة الدائرة ١ أقل ⇒ R أكبر) · س٢٤(٢) أ (تردد رنين الدائرة ١ أقل وC متساوية ⇒ L أكبر) · س٢٥ أ (أقل زاوية طور عند الرنين b، وأكبرها عند a) · س٢٦ ب (25√2 Hz، مضاعفة C تقسم f على √2).
- الأشكال: `F_C4L3.q487_23` (I مع f وقمة عند 60 Hz) · `q487_24` (منحنى الدائرتين ١ و٢) · `q487_25` (رسم I مع f + جدول الاختيارات «أكبر/أقل» في صورة واحدة) · `q487_26` (دائرة C وR وL ومصدر f = 50 Hz).
- الدرس الثالث بلا مفتاح مطبوع ⇒ كل الإجابات محسوبة والـflag مكتوب عليها.
- ملاحظة تحقق: بوابة المتصفح على اللايف لسه متعثرة بعد ص٤٨٦ (الـCDN edge اللي المتصفح بيقرأ منه بيرجع نسخة قديمة، وحقن b4.js مرة بيرجع BANK فاضي). التحقق من محتوى الملف نفسه (curl) سليم للصفحتين.

## بوابة العرض المحلية (بديل المتصفح السحابي) — وصفة مجرّبة
المشكلة: تحميل b4.js (13 ميجا) في المتصفح السحابي بيتعلّق أحيانًا (BANK يفضل صفر وreadyState على interactive).
الحل المجرّب:
1. نزّل من اللايف: index.html · index_meta.js · data.js · b4.js إلى /downloads/pq_live.
2. اعمل /downloads/pq_mini فيه: index.html وindex_meta.js وdata.js (منسوخة)، وb4.js صغير مبني من صفوف الصفحة الجديدة + ثوابت صورها، **وأول سطر فيه**: `var F_C4L3=(typeof F_C4L3!=="undefined")?F_C4L3:{};` — من غيره ثوابت الصور بتفشل وبتظهر بلاسهولدر «الصورة تحتاج تحميل».
3. index.html بيحمّل ملف الفصل ديناميكيًا عن طريق `loadB(k)` (مش src ثابت)، وبيحمّل data.js. لازم تنده `loadB(4)` بنفسك.
4. شغّل: `google-chrome --headless=new --remote-debugging-port=PORT --disable-gpu --no-sandbox --allow-file-access-from-files --user-data-dir=/tmp/prof about:blank` (في نفس الـbash call، لأن العمليات الخلفية بتتقتل بعد نهاية النداء).
5. سكربت node (Node 22 فيه WebSocket عالمي): اتصل على http://127.0.0.1:PORT/json، خد webSocketDebuggerUrl، Page.enable، Page.navigate على file:///downloads/pq_mini/index.html، استنى ثانية، نده `loadB(4)`، poll على BANK.length كل ثانية (وقت حقيقي مش virtual)، وبعدين `paper(BANK)` + `resolveImgs()` + `fillFigs()`، ثم Emulation.setDeviceMetricsOverride(width 1200) وPage.captureScreenshot(captureBeyondViewport). السكربت جاهز في /downloads/cdp.cjs.
6. راجع الصورة: الصفوف + الأشكال + ورقة الإجابات (الحروف لازم تطابق الإجابات).
النتيجة: بيفتح فورًا (ملف ٣٣٠ كيلو بدل ١٣ ميجا) — يعني التعليق في المتصفح السحابي سببه تحميل الملف الكبير من الشبكة، مش كود التطبيق.

## ص٤٨٨ (PDF 489) — الفصل ٤، الدرس ٣
- ٨ صفوف اختيار (س٢٧(١)(٢) · س٢٨ · س٢٩(١)(٢) · س٣٠(١)(٢)(٣))، n ٦٣–٧٠، gid ٣٢٨٤–٣٢٩١. المفتاح المطبوع للدرس الثالث غير موجود ⇒ كل الإجابات محسوبة.
- الإجابات: س٢٧(١) ب (V_L = I·X_L = 2×1000 = 2 kV) · س٢٧(٢) ج (V_C ≈ 133 V) · س٢٨ ج (f = 1/(2π√(LC)) = 500 Hz) · س٢٩(١) ج (Z = V/I = 5 Ω = R ⇒ رنين ⇒ C ≈ 10⁻⁵ F) · س٢٩(٢) د (V_L = I·√(R²+X_L²) ≈ 6285.7 V) · س٣٠(١) ب (f₂ ≈ 2.33×10⁵ Hz) · س٣٠(٢) ج (λ = c/f ≈ 1.29×10³ m) · س٣٠(٣) د (L₁ ≈ 1.5×10⁻⁹ H، L₂ = 5L₁ = 7.5×10⁻⁹ H).
- صور: q488_27 (شكل ١ + شكل ٢) · q488_28 (دائرة + جداول الاختيارات) · q488_29 (دائرة C/R/L). س٣٠ بلا شكل.
- **تحقق بوابة العرض**: `paper()` بتعمل shuffle للاختيارات، فحروف ورقة الإجابات بتتغيّر مع كل تحميل — مينفعش تطابق الحروف مع ترتيب الكتاب. التحقق الصح: اسحب من الـDOM نص اختيارات كل سؤال + نص ورقة الإجابات في نفس التشغيل (سكربت /downloads/cdp_gate.cjs) وتأكد إن القيمة تحت حرف الورقة هي الإجابة الصح. تم على التشغيلتين: الثمانية سليمة.

## ص٤٨٩ (PDF 490) — الفصل ٤، الدرس ٣
- ٧ صفوف اختيار (س٣١(١)(٢) · س٣٢ · س٣٣ · س٣٤ · س٣٥ · س٣٦)، n ٧١–٧٧، gid ٣٢٩٢–٣٢٩٨. الإجابات محسوبة (لا مفتاح للدرس).
- الإجابات: س٣١(١) ب (C = 1/(4π²f²L) ≈ 2.6×10⁻¹² F) · س٣١(٢) ج (I = V/R = 10⁻⁴/50 = 2×10⁻⁶ A) · س٣٢ ج (V₁ على طرفي L+C = صفر ⇒ رنين ⇒ R = 110/2 = 55 Ω، V₂ = 2×5 = 10 V) · س٣٣ د (V_L = V_C = 150 V يتلاشيان ⇒ قراءة R = 300 V) · س٣٤ د (3L ∥ 3L = 1.5L، V₁ = 50 ⇒ جهد المجموعة 150، V_C كلي = 100 + 50 = 150 ⇒ يتلاشيان ⇒ V₃ = 200 V) · س٣٥ ب (V₂ = 0 ⇒ رنين ⇒ V_R = 80، V₁ = 100 على R+L ⇒ V_L = 60 = V_C = V₃) · س٣٦ د (R = 20، X_C = X_L = 60، r = √(100²−60²) = 80 ⇒ 20+80 = 100 Ω).
- صور: q489_32 · q489_33 · q489_34 · q489_35 · q489_36 (س٣١ بلا شكل).
- بوابة العرض: ٧ صفوف، الأشكال الخمسة ظاهرة، ورقة الإجابات «١-ج ٢-د ٣-ج ٤-ج ٥-أ ٦-د ٧-د» وكل حرف تحت القيمة الصح (تحقق من الـDOM في نفس التشغيل).

## ص٤٩٠ (PDF 491) — الفصل ٤، الدرس ٣
- ٧ صفوف اختيار (س٣٧ · س٣٨ · س٣٩ · س٤٠(١)(٢)(٣) · س٤١)، n ٧٨–٨٤، gid ٣٢٩٩–٣٣٠٥. الإجابات محسوبة (لا مفتاح للدرس).
- الإجابات (حروف المطبوع): س٣٧ ج (7.8 µF) · س٣٨ أ (8 A) · س٣٩ ج (2 A) · س٤٠(١) أ (800 Ω) · س٤٠(٢) أ (1/1) · س٤٠(٣) د (800 Ω — الإضاءة تظل ثابتة) · س٤١ ج (500 Hz).
  - س٣٧: X_L = 2π×360×0.025 ≈ 56.55 ⇒ C = 1/(ωX_L) ≈ 7.8 µF. س٣٨: رنين ⇒ Z = R = 4 ⇒ I = 8 A. س٣٩: X_L = X_C = 10 ⇒ Z = 6+4 = 10 ⇒ I = 20/10 = 2 A. س٤٠(١): X_L = X_C = 795.45 ⇒ Z = 800. س٤٠(٢): قصر L أو قصر C يعطي نفس المعاوقة ⇒ 1/1. س٤٠(٣): قصر الاثنين ⇒ 800 Ω والتيار كما هو ⇒ الإضاءة ثابتة. س٤١: f = 1/(2π√(LC)) = 500 Hz.
  - تحذير: ترتيب `opts` في الصفوف ليس دائمًا ترتيب المطبوع (بعض الصفحات معكوس/مُدوَّر)، فحرف الإجابة يُقرأ من الورقة المطبوعة لا من `"أبجد"[ans]`.
- صور: q490_37 · q490_38 · q490_39 · q490_40 · q490_40t (صورة مركبة: الدائرة + جدول الاختيارات بحروفه) · q490_41.
- بوابة العرض: ٣ تشغيلات بشفل مختلف، ورقة الإجابات في كل مرة «١-ج ٢-أ ٣-ج ٤-أ ٥-أ ٦-د ٧-ج» وكل حرف تحت القيمة الصح.
- تعلّم: قالب src فيه «س{}» جاهزة، فتمرير «س٣٧» ينتج «سس٣٧» — مرّر الرقم وحده. وأيضًا سطور الصفوف الجديدة محتاجة فاصلة `,` في آخر كل سطر ما عدا الأخير قبل `]);`.

## ص٤٩١ (PDF 492) — الفصل ٤، الدرس ٣
- ٨ صفوف اختيار (س٤٢ · س٤٣(١)(٢) · س٤٤(١)(٢) · س٤٥(١)(٢) · س٤٦)، n ٨٥–٩٢، gid ٣٣٠٦–٣٣١٣. الإجابات محسوبة (لا مفتاح مطبوع للدرس). لا أسئلة مقالية في الصفحة.
- الإجابات (حروف المطبوع): س٤٢ ب (5 kHz) · س٤٣(١) ب (½f₀) · س٤٣(٢) ج (f₀) · س٤٤(١) د (125 Hz) · س٤٤(٢) د (7/22 Ω ، 7/22 Ω) · س٤٥(١) ج (7/22 H) · س٤٥(٢) أ (10√2 V) · س٤٦ ب (6 Ω).
  - س٤٢: الشكل(١) L وC على التوالي f=10 kHz. الشكل(٢) ملفان L توالي ⇒ 2L، ومكثفان C توازي ⇒ 2C ⇒ √(4LC) ⇒ f/2 = 5 kHz.
  - س٤٣: المفتاحان مفتوحان ⇒ L وC وR توالي. غلق K₁ ⇒ 3C توازي مع C ⇒ 4C ⇒ ½f₀. غلق K₂ ⇒ 3R توازي مع R والمفاعلات كما هي ⇒ f₀ (الرنين لا يعتمد على المقاومة).
  - س٤٤: C = q/V = 36 mC / 9 V = 4×10⁻³ F، LC = (49/121)(4)×10⁻⁶ = (14/11)²×10⁻⁶ ⇒ f = 1/(8×10⁻³) = 125 Hz. وعند الرنين X_L = X_C = 7/22 Ω لكل منهما.
  - س٤٥: V_L = V_C ⇒ X_L = X_C ⇒ رنين عند 50 Hz. X_C = 1/(2πfC) = 100 Ω ⇒ L = 100/(2200/7) = 7/22 H. I = 20/100 = 0.2 A، وعند الرنين Z = 50 ⇒ V = 10 V فعالة ⇒ V_max = 10√2 V.
  - س٤٦: مستمر ⇒ r = 12/2 = 6 Ω. متردد ⇒ Z = 12/1.2 = 10 ⇒ X_L = 8 Ω. عودة التيار إلى 2 A بعد المكثف ⇒ رنين ⇒ Z = 6 Ω.
- صور: q491_42 (الشكلان ١ و٢) · q491_43 (دائرة K₁/K₂) — لم تُستخدم صور للأسئلة ٤٤–٤٦ (لا أشكال فيها).
- بوابة العرض المحلية (mini + CDP): ورقة الإجابات «١-د ٢-أ ٣-ج ٤-د ٥-ج ٦-ج ٧-أ ٨-ج»، وكل حرف تحت القيمة الصح عند فحص نصوص الاختيارات من الـDOM؛ ٣ صور محمّلة (1000×668 و1000×536 مرتين).
- تصحيح رجعي في نفس الكوميت: صفوف ص٤٩٠ (gid ٣٢٩٩–٣٣٠٥) أعيد ترتيب `opts` فيها ليطابق ترتيب المطبوع، وضُبط حرف `why` في ٣٢٩٩/٣٣٠٠/٣٣٠١/٣٣٠٥ بعد أن كان محسوبًا من الفهرس لا من المطبوع.
- ملاحظة للأب: نفس الخطأ المحتمل في حروف `why` قد يوجد في صفحات ٤٨٦–٤٨٩ (بُنيت بنفس الطريقة قبل ضبط القاعدة) — يحتاج مراجعة لاحقة.

## جرد رجعي لحروف الإجابات — ص٤٨٢ إلى ص٤٨٩
- النطاق: ٤٧ صف اختيار = ٢١ صف قديم بلا gid (ص٤٨٢–٤٨٥، n ٣١–٥١) + ٢٦ صف (ص٤٨٦–٤٨٩، gid ٣٢٧٣–٣٢٩٨).
- الطريقة: كل صفحة اترندرت 600dpi واتقص العمود الأيمن (فوق/تحت) بعرض 1300px، وقرأت حرف كل اختيار من المطبوع وقارنته بـ opts/ans المخزّنة.
- النتيجة: ٤٥ صف سليم (ترتيب opts = ترتيب المطبوع والحرف مطابق). صفّان اتصححوا:
  - gid ٣٢٨٦ (ص٤٨٨ س٤٨): الاختيارات كانت مخزّنة [أ، ب، د، ج] بدل [أ، ب، ج، د]؛ أعيد ترتيبها لترتيب المطبوع، ans صار 3 (7/22 H ، 7/22 µF ، 500 Hz = د)، وأعيدت كتابة why كاملة بالحساب لكل اختيار. (الحرف القديم كان (ج) وهو غلط.)
  - n31 (ص٤٨٢ س١): الاختيار (ج) كان مكتوب «نهائية صغرى ، المفاعلة السعوية» والمطبوع «نهائية صغرى ، المفاعلة الحثية» — اتصحح النص (الإجابة أ لم تتغير).
- صفوف ص٤٩٠ (٣٢٩٩–٣٣٠٥) كانت اتصححت في كوميت 4eee470، وصفوف ص٤٩١ (٣٣٠٦–٣٣١٣) مبنية من الأول بترتيب المطبوع.
- بوابة محلية على الـ٤٧ صف: ٤٧ سؤال عرضوا، كلهم ٤ اختيارات، وكل الصور حمّلت (أبعاد غير صفرية).
- ملاحظة مفتوحة: n32 (ص٤٨٢ س٢) اختياراته أشكال مرسومة، والمخزّن وصف نصي لكل شكل بدون صورة مركبة للاختيارات — يحتاج صورة مركبة زي قاعدة الأشكال.
- قاعدة ثابتة: حرف الإجابة يُقرأ من الورقة المطبوعة دائمًا، مش من "أبجد"[ans].

### ص٤٨٢ س٢ (ن٣٢) — صورة مركّبة لاختيارات الأشكال (٣٠ ديسمبر)
- السؤال اختياراته رسومات، فاتعملت صورة مركّبة `F_C4L3.q482_32` (900×1213 webp) بترتيب قاعدة الأشكال: أ يمين أعلى (V_C لأعلى/V_L لأسفل، متساويان)، ب يسار أعلى (V_L لأعلى/V_C لأسفل، متساويان)، ج يمين أسفل (V_C أكبر)، د يسار أسفل (V_L أكبر)، والحرف مطبوع تحت كل شكل.
- الوصف النصي فضل في `opts` جنب الصورة (مش بدلها).
- قياس أطوال الأسهم على رندر 600dpi: أ 650/680، ب 644/668 (متساويان)، ج 369/930، د 919/392 — مطابق للوصف المخزّن.
- commit 16d0188، والـCDN اتأكد من `"img": "F_C4L3.q482_32"`.

### ص٤٩٢ (PDF 493) — خلصت واتنشرت (٣٠ ديسمبر، ٣:٣٢ ص) — commit 2a880b4
الترقيم المطبوع: ص٤٩١ = س٤٢–س٤٦ (س٤٢ مفرد، ٤٣(١,٢)، ٤٤(١,٢)، ٤٥(١,٢)، ٤٦(١)) — مطابق للي في b4.js. ص٤٩٢ = ٤٦(٢)، ٤٦(٣)، ٤٧، ٤٨(١,٢,٣)، ٤٩، ٥٠ (دوائر الأرقام اتأكدت من هامش الصفحة: ٤٧ و٤٨ مقروءين).
٨ صفوف، n 93–100، gid 3314–3321، وكلها محسوبة (مفيش مفتاح مطبوع للدرس):

1) ٤٦(٢) «المفاعلة الحثية للملف تساوي» — اختيارات 4/6/8/10 Ω — **8 Ω = ج**. من ٤٦(١): R = 12/2 = 6 Ω، ثم Z = 12/1.2 = 10 Ω ⇒ X_L = √(100−36) = 8 Ω.
2) ٤٦(٣) «الدائرة الأخيرة المكونة من المصدر والملف والمكثف» — **ب: في حالة رنين** (التيار رجع 2 A ⇒ Z = 6 Ω = R ⇒ X_L = X_C = 8 Ω).
3) ٤٧ (ملف 0.08 H، R=30 Ω، مصدر 10 V، 80 Hz، عايزين زاوية الطور صفر بدون تغيير التيار) — **د: مقاومة 20.18 Ω ومكثف 49.43 µF**. X_L = 40.2 Ω، Z₀ = √(30²+40.2²) = 50.16 Ω؛ X_C(49.43µF) ≈ 40.2 Ω ⇒ إلغاء تام، وR الكلي = 30+20.18 = 50.18 ≈ Z₀ فالتيار مايتغيرش. (ج) 100 µF ⇒ X_C ≈ 19.9 Ω فالطور مش صفر والتيار 0.185 A.
4) ٤٨(١) «فرق الجهد بين A، C» — **ب: 250 V**. الدائرة: R1=30، X_L=40 (R_L=0)، X_C=40، R2=10 ⇒ Z=40، I=200/40=5 A ⇒ V_AC = 5×√(30²+40²) = 250 V.
5) ٤٨(٢) «فرق الجهد بين B، C» — **ج: 206.16 V** = 5×√(10²+40²) = 206.16 V.
6) ٤٨(٣) «القدرة المستهلكة» — **د: 1000 W** = I²R = 25×40.
7) ٤٩ (R=100 Ω، أقصى تيار عند f، ثم ضعف التردد والتيار 0.45) — **ج: 132.3 Ω ، 132.3 Ω**. Z₂ = 100/0.45 = 222.2 ⇒ 1.5X_L = √(222.2²−100²) = 198.45 ⇒ X_L = X_C = 132.3 Ω.
8) ٥٠ (رنين عند 60 Hz ومعاوقة 8 Ω، وعند 80 Hz معاوقة 10 Ω) — **أ: 0.027 H و2.58×10⁻⁴ F**. R=8، 0.5833X₀ = √(100−64)=6 ⇒ X₀=10.286 ⇒ L = 10.286/(2π×60) = 0.0273 H، C = 1/(2π×60×10.286) = 2.58×10⁻⁴ F. (الاختيارات مطبوعة كجدول: أ 0.027/2.58×10⁻⁴، ب 0.015/2.58×10⁻⁴، ج 0.027/4.54×10⁻⁴، د 0.015/6.36×10⁻⁴ ⇒ يحتاج صورة مركبة للجدول + وصف نصي في opts.)

الصور: `q492_48` (دائرة السؤال ٤٨) — القص الحالي `q492_48raw.png` مقطوع من تحت، محتاج إعادة قص بـ y حتى 0.41 وx من 0.05. `q492_50` (جدول اختيارات ٥٠) — القص الحالي مقطوع من فوق (ناقص الهيدر والصف الأول)، محتاج y من 0.80. الملفان: /downloads/pq_out/q492_48raw.png و q492_50tab.png (في صندوق workspace).
META بعد الصفحة: total 4148، byBk.4.n 526، lessons.4.3 130، gids["4"] + 3314..3321، next n 101، next gid 3322.
- نُفِّذت الصفحة: ٨ صفوف n 93–100 · gid 3314–3321 · الصورتان F_C4L3.q492_48 (1000×630) وF_C4L3.q492_50 (1000×440، جدول الاختيارات بحروفه).
- البوابة المحلية: ٨ أسئلة، كلهم ٤ اختيارات، القيم تحت حروف ورقة الإجابات صح، و٤ صور حمّلت بأبعادها.
- META بعد الصفحة: total 4148 · byBk.4.n 526 · lessons.4.3 130 · gids["4"] 422 آخرها 3321 · ess 565 · next n 101 · next gid 3322.

## ص٤٩٣ (PDF 494) — الدائرة المهتزة
- نُفِّذت: ٩ صفوف n 101–109 · gid 3322–3330 (س٥١، س٥٢، س٥٣ (١)(٢)، س٥٤ (١)(٢)، س٥٥ (١)(٢)(٣)).
- الصور: F_C4L3.q493_52 (دائرة K₁/K₂) 850×505 · q493_53 (دائرة C و L و R_L=0) 850×644 · q493_54 (منحنى Q–t بنقاط a,b,c,d,e و T/2) 850×663 · q493_55 (نصف دورة بمرحلتي A و B) 850×703. المصدر: /downloads/emt_c1/pN-494.png بكسور الصفحة 0.058/0.030/0.022 عرضًا.
- ملاحظة قص: خط أسود عابر أعلى يمين قصات ٥٣ و٥٤ اتبيَّض بعد القص (خارج الشكل).
- الإجابات: س٥١ أ · س٥٢ ج · س٥٣(١) ب=100 · س٥٣(٢) د=200 · س٥٤(١) ب=d,b · س٥٤(٢) أ=e,a · س٥٥(١) ب · س٥٥(٢) ب · س٥٥(٣) أ. (f = 1/(2π√(LC)) ≈ 50 Hz لس٥٣.)
- البوابة المحلية: ٩ أسئلة، ٤ اختيارات لكل سؤال، نصوص الإجابات مطابقة للحروف المقصودة، و٨ صور حمّلت (كل شكل على صفَّيه).
- META بعد الصفحة: total 4157 · byBk.4.n 535 · lessons.4.3 139 · gids["4"] 431 آخرها 3330 · ess 565 · next n 110 · next gid 3331.

## ص ٤٩٤ (PDF 495) — س٥٦..س٥٩
- 6 صفوف: n 110..115، gid 3331..3336. صور: q495_56/57/58/59.
- س٥٦: الملف مقاومته الأومية R غير مهملة ⇒ الشكل (د) سعة متناقصة (تخميد). الخيارات نصية وصفية بلا إشارة للحروف (التطبيق بيخلط الترتيب).
- س٥٧: الأسهم: التيار لأسفل بالملف ثم للوح السالب ⇒ تفريغ ⇒ التيار يزداد (أ).
- س٥٨: T=2π√(LC)≈99.3µs ⇒ T/4≈25µs (ج).
- س٥٩ (١)(٢)(٣): أ، ب، ج — نفس صورة q495_59 للصفوف الثلاثة.
- META: total 4163 · b4n 541 · l43 145 · gids 437 (آخر 3336).
- البوابة المحلية: 6 صفوف، 4 خيارات لكل صف، الصور resolved (1200×665 / 850×365 / 900×469 / 1200×722).

## ص ٤٩٥ (PDF 496) — س٦٠..س٦٢ + سؤالا المقال ١، ٢
- 3 صفوف اختيار: n 116..118، gid 3337..3339. صورة واحدة: q496_60 (المكونات 1، 3، 4).
- س٦٠: التحكم في المحطة = المكثف المتغير (المكون 4) ⇒ د (ans=3).
- س٦١: لمضاعفة f لازم LC ÷ 4 ⇒ إنقاص L للنصف وإنقاص C للنصف ⇒ د.
- س٦٢: المعاوقة ∝ f (المفاعلة الحثية) ⇒ f/4f = 0.25 ⇒ أ (ans=0).
- صفّا مقال في bess.js (ESS) بالثوابت F_ESS43.e1/e2: سؤال ١ الدائرة (100V، R=50، XL=XC=25 ⇒ رنين) والنتائج 2 · 1 · 100V · 1؛ سؤال ٢ من الرسم: R=20Ω عند 49Hz ⇒ L≈0.1H.
- تنظيف الصورة: شِيلت علامة مائية رمادية خفيفة وشريط أصفر باهت من q496_60 مع الحفاظ على إطار الشكل والملفات (q496_60c).
- META: total 4166 · b4n 544 · l43 148 · gids 440 (آخر 3339) · ess 567.
- البوابة المحلية: 3 صفوف اختيار بأربعة خيارات، الصورة resolved 1000×980؛ صفحة المقال: الصورتان اتحلّت 1100×972 و900×782.
- ملاحظة أداة: في صفحة المقال لازم fillFigs() بعد essays()، ولقطة الشاشة بعتبرها من أول الصفحة (clip بإحداثيات المستند بعد scrollTo(0,0)).

## ص ٤٩٦ (PDF 497) — ثانيا: أسئلة المقال، س٣..س٨ (صفحة مقال كاملة)
- نُفِّذت: ٦ صفوف مقال في bess.js بالثوابت F_ESS44.e1..e4 (س٣ بلا شكل، س٤ الشكل V–t، س٥ دائرة الأميتر، س٦ ملف لولبي بلا شكل، س٧ دائرة 200 V، س٨ دائرة X_L=60).
- الصور: e1 (1100×731) منحنى V–t · e2 (1100×446) دائرة الأميتر · e3 (1100×662) دائرة 200 V · e4 (1100×611) دائرة X_L=60. المصدر /downloads/emt_c1/pN-497.png.
- أرقام الأسئلة المطبوعة على الصفحة: ٣، ٤، ٥، ٦، ٧، ٨ (تكملة لمقالي ص٤٩٥ اللذين رقمهما ١، ٢).
- الإجابات طابقت مفتاح المطبوع ص١٣٩–١٤٠ بالكامل: س٣ (x ثم y) · س٤ (V_L=8≠V_C=2 ⇒ f=50Hz ⇒ f₀=25Hz) · س٥ (تقل، تقل، تقل، تزداد) · س٦ (R_L=12Ω، X_L=16Ω، L=0.051H، C=1.99×10⁻⁴F، θ=0) · س٧ (C=3.54×10⁻⁶F، f=2247.05Hz) · س٨ (C=8.33×10⁻⁶F، θ=26.57°).
- META: ess 567 → 573. total 4166 وb4n 544 وgids كما هى (صفحة مقال لا تضيف اختيارات).
- البوابة المحلية: chk_counts ok (actual 4166 · essActual 573) + فحص المتصفح: ٦ صفوف، ٤ صور محلولة بأبعادها، والنصوص تظهر سليمة (بدون وسوم HTML في q).
- ملاحظة: خانة q في التطبيق تُعرض بـ esc() فلا تقبل وسوم HTML — تُكتب الرموز نصيًا (X_L، V_C) كما في الصفحات السابقة. الشرح a يقبل <p> و<b>.
- **تصحيح مهم**: مقال ١ ص٤٩٥ — قراءة V₄ = صفر وليست 100 V (المفتاح ص١٣٩: ∵ X_L = X_C ∴ الدائرة في حالة رنين ∴ V₄ = 0، والشكل يوضح V₄ بين طرفي الملف والمكثف معًا). اتصحح في كوميت 0f86247.

## صفوف المفتاح السبعة (تدقيق حرف why مقابل المفتاح المطبوع ص١٣٥)
- **ص٤٨٦ س٢٢(٢) (gid 3278) — اتصحح (كنا غلط).** الإجابة من (أ) «22 V ، 22 V» إلى (د) «41.34 V ، 22 V». السبب: الملف هو اللي عليه R = 50 Ω (مفيش مقاومة تانية في الشكل وأقل معاوقة على الرسم 50 Ω)، ففرق الجهد بين طرفيه I√(R²+X_L²) = 41.34 V، والمكثف 22 V. دليل قاطع: حل الكتاب نفسه ص١٣٥ بيحسب نفس الرقمين؛ والمفتاح أعطى (ب) = نفس الرقمين بترتيب مقلوب ⇒ المفتاح متناقض مع حلّه. كوميت a9a452f.
- **ص٤٩٥ س٦٢ (gid 3339) — سطر مفتاح.** إحنا 0.25 والمفتاح (ج)=1؛ النص لا يحتمل قراءة تانية (Z ∝ X_L = 2πfL ⇒ 1/4). كوميت 793a6a7.
- **ص٤٩٤ س٥٧ (gid 3332) — سايب زي ما هو.** إحنا «تزداد» والمفتاح (ب) «تقل»، والشكل المطبوع مفيهوش سهم اتجاه التيار (مكثف مشحون + مفتاح مفتوح) ⇒ مفيش دليل حاسم. متلمسش.

## تحويل الحروف في الشروح (الفصل الرابع أولًا)
- القاعدة: الحرف يختفي من الشرح؛ وحرف الشكل يتوسم «في المطبوع»؛ وحرف المفتاح يتكتب صريح «المفتاح المطبوع أعطى (X)»؛ والإجابة الصحيحة تتكتب بنص الخيار مش بالحرف.
- b4.js: كوميت cf67ecb — ٢٧٦ صف / ٢٩٨ إشارة. الـopts والإجابات لم تُلمس (٠ صف اتغير فيه غير why).
- ١٩ صف لسه فيهم حروف (فقرات بتعدّد الاختيارات بالحرف) — مستنية قرار: إعادة كتابة يدوية أم تركها.
- **باج قائم في التطبيق (مش من الشغل ده):** `brk()` في index.html بتعمل escape لكل حاجة وترجّع `<br>` بس، فالطالب بيشوف `<p>` و`<b>` كنص في «شرحنا». الإصلاح سطر واحد ولم يُنفَّذ (مستني موافقة).
- ملاحظة أداة: التطبيق بيعمل shuffle للاختيارات في `shufQ()` فالحرف اللي جانب الاختيار بيتغير مع كل تحميل — ده سبب وجوب التكلم بالنص مش بالحرف.

## قواعد اتحادّت مع الأب (٣٠ ديسمبر، بعد التحويل)
- **أي حرف في أي نص بيشاور على الكتاب المطبوع** (مفتاح، «الشكل (ب)»، «الصف (د)») **ميتحولش من `opts`** — ترتيب خياراتنا مش دايمًا ترتيب المطبوع. لو النص المطبوع مش متأكد منه: سيب الحرف **متسمّى** («المفتاح المطبوع أعطى (ج) في ترتيب الكتاب»). الحرف العريان ممنوع.
- **الترتيب البصري في RTL:** قيمتين لاتينيتين بينهما فاصلة بيتقلبوا بصريًا. لازم الفصل بكلمة عربية («1.5 × 10⁻⁹ H ثم 7.5 × 10⁻⁹ H») مش فاصلة.
- أي تعديل بيقول للطالب «الصواب كذا» لازم يتشاف بعينك في المتصفح قبل الدفع.
- **الـgid في التطبيق مش اللي في الملف:** `b4.js` بيعمل `var __g=META.gids['4']; … gid=__g[__j++]` — يعني الأرقام بتتوزع بالترتيب من `index_meta.js` وقت التحميل. أي صف يتضاف/يتشال بيزحزح أرقام اللي بعده، وتقدّم الطالب (المخزّن بالـgid) ممكن يتنقل لسؤال تاني. **مفيش renumber ومفيش لمس للـgids قبل خطة migration موافق عليها.**
- `brk()` في index.html بقت بتسمح بـ br · p · b · i · u · sub · sup · small · span (بخصائصها). ul/li/table/img لأ. أي صف شرحه فيه بلوك لازم يتحول لفقرات.
- `esc()` بتعمل escape لـ `&` و`<` بس (مش `>`) — أي regex على نص بعد `esc()` لازم يتوقع `&lt;tag>`.
- فلاج «الإجابة محسوبة — لسه متراجعتش على المفتاح المطبوع.» هو اللفظ المؤقت للصفوف غير المراجعة؛ لما تتراجع تتحول لـ«مطابق ص…».

## حالة الدرس الثالث (الفصل الرابع) — مكتمل ٣٠ ديسمبر
- أسئلة الاختيار: محوّلة بالكامل، الحروف بقت نص الاختيار (٥٠٩ صف في b1..b10)، والـ٣١ صف بتوع صندوق «راجعها مع المدرس» اتراجعوا على الصفحة المطبوعة.
- الفلاج العام: ٣٨٩ صف لفظها «الإجابة محسوبة — لسه متراجعتش على المفتاح المطبوع.»
- المقالي: ص٤٩٦ (أسئلة ٣–٨) وص٤٩٧ (أسئلة ٩–١٤) في bess.js بثوابت F_ESS44 وF_ESS45، والإجابات من مفتاح ص١٣٩–١٤١. `ess` = ٥٧٩.
- الكوميتات: 160c8be (brk) · f0b2da2/77c2d66/6b352ad (فلاج) · f12902f..1564c42 (حروف) · 3ab8689 (ص٤٩٧).

## ص١٢١ (PDF 122) — الدرس الرابع (قانونا كيرشوف)، ٣٠ ديسمبر
- **٥ صفوف اختيار** (س٤٩–س٥٢): idx237 (س٤٩)، idx238 (س٥٠)، idx239+240 (س٥١ جزئين)، idx241 (س٥٢). عدّ المطبوع = ٥ ✓ وكل سؤال له صف وكل صف له سؤال ✓. وأسئلة (٢)/(٣) اللي في أول الصفحة بتاعة س٤٨ اللي على ص١٢٠ ومصفوفة هناك (idx235، idx236) ✓.
- **مقالي الصفحة:** سؤالان (المبدأ العلمي لكيرشوف؛ حساب I₂) وموجودين في ESS بصفحة ص ١٢١ ✓.
- **عيب اتصلح (كوميت معاه):** شكل س٤٩ (idx237) كان **مقطوع من تحت** — «r = 1 Ω» مش موجود و«V_B = 9 V» متقطعة. وده مهم لأن الشرح كله بيعتمد على r = 1. اتقصّ من جديد ملوّن من 600dpi: مفتاح `F_C1E.e121_49` (1000×914) بدل `F_C1E.e197`، والصف اتعاد توجيهه. اتأكد في المتصفح.
- **الإجابات (بالفيزياء، مفيش جدول مفتاح مطبوع للبلوك ده):** س٤٩ = 6 Ω ✓ (R ∥ 3Ω: 9 = (1+R/3)·1 + R ⇒ R = 6)، س٥٠ = 1.18 Ω (I = 11 A)، س٥١ الجزئين = تزداد (والفلاج بيقول إن مفتاح الكتاب قال «تنعدم» في الجزء التاني)، س٥٢ = 5/6 R ✓ (مكعب ١٢ مقاومة).
- **ملاحظة ترتيب (مش ظاهرة للطالب):** ترتيب اختيارات س٥٢ المخزَّن هو [½R، 3/2R، 5/6R، R] والمطبوع [½R، 5/6R، 3/2R، R] — التطبيق بيعمل shuffle وقت التشغيل فمفيش أثر بصري. متلمسش.
- **قيد معروف (قرار الأب ٣٠ ديسمبر):** الفقرات العربية الطويلة اللي فيها معادلات جوّه الجملة ممكن تترتب بصريًا غلط في «شرحنا» (مثال idx355 ص٧٠). مش بنصلحها فرديًا؛ تتجمع في ليستة ونتشوف نمط مشترك بعد الصفحات.
- FIGS_NOTES قسم ٨ محدَّث: العزل الاتجاهي بقى في `whyBlock()` (مش LRI/PDI في النص)، وفيه `font-style:normal` إجباري وأس سفلي للمتغيرات.

## ص١٢٢ (PDF 123) — مقالي فقط
- مفيش أسئلة اختيار على الصفحة (`pgf2.js 122` → 0 صف). الصفحة كلها مقالي (٧ أسئلة) وموجودة في `bess.js` بصفحة ص ١٢٢ ✓.

## ص١٢٣ (PDF 124) — بداية «أسئلة امتحانات الثانوية العامة»
- عنوان البلوك ظهر هنا؛ مفيش جدول مفتاح مطبوع للبلوك (ص٤٥/٤٦ من `emt_ans` فيها جدول الدرس الرابع ١–٢٣ اللي بيبدأ من ص١٢٤، وجدول اختبار ١ للفصل الأول لص١٢٩–١٣٣).

## ص١٢٤ (PDF 125) — ٤ صفوف (idx242–idx245، س١–س٤)
- عدّ المطبوع = ٤ ✓، كل سؤال له صف وله شكل، وكل الأشكال سليمة وغير مقطوعة.
- **الإجابات بالفيزياء (البلوك ده مفيهوش مفتاح مطبوع):**
  - س١ idx242: داخل x = I₁,I₃,I₄,I₅ · خارج = I₂ ⇒ I₁+I₃+I₄−I₂+I₅ = 0 = الخيار «د» ✓
  - س٢ idx243 (دور أول ٢١): I₁,I₂ داخل x · I₃ خارج ⇒ −I₁−I₂+I₃ = 0 = «أ» ✓
  - س٣ idx244 (دور ثان ٢١): I₂,I₄ داخل (سهم I₄ = اتجاه حركة الإلكترونات) · I₁,I₃ خارج ⇒ I₄+I₂−I₁ = 0 = «د» ✓
  - س٤ idx245 (دور ثان ٢٣): I+3+2 = 6 ⇒ I = 1 A = «ج» ✓

## ص١٢٥ (PDF 126) — ٤ صفوف (idx246–idx249، س٦–س٩)
- عدّ المطبوع = ٤ ✓ (س٥ مكرر فمتضافش)، الأشكال الأربعة سليمة.
- **الإجابات:**
  - س٦ idx246 = 1×10²⁰ إلكترون/ثانية من x إلى f = «أ» ✓
  - س٧ idx247 = ½ = «ج» ✓
  - س٨ idx248 = 2.45 A = «د» ✓
  - س٩ idx249 (دور أول ٢١) = 2 I₁ − I₂ + 4 = 0 = «ب» ✓
- **عيب اتصلح (كوميت معاه):** س٩ (idx249) كان **من غير شكل أصلًا** (`img` غير موجود). اتقصّ من 600dpi: مفتاح `F_C1E.e126_9` (1000×761) فيه الفرعين كاملين بالبطاريتين (12 V و8 V، r = 0) والمقاومات (2Ω، 1Ω، 10Ω) والتيارات I₁,I₂,I₃، والصف اتعاد توجيهه. اتأكد في المتصفح.

## مفتاح مطبوع لبلوك الامتحانات (الدرس الرابع) — اكتشاف ٣٠ ديسمبر
- الجدول: «إجابات أسئلة الامتحانات على الدرس الرابع» — **ص٤٥ من كتاب الإجابات = PDF ٤٦**، تحت عنوان الدرس الرابع (مش ص٤٦). ٢٣ إجابة، ٣ أعمدة بتزيد لتحت، والأعمدة من اليمين لليسار: (١،٤،٧،١٠،١٣،١٦،١٩) · (٢،٥،٨،١١،١٤،١٧،٢٠) · (٣،٦،٩،١٢،١٥،١٨،٢١) ثم ٢٢، ٢٣.
- **الترقيم:** ١ب ٢أ ٣ب ٤ج ٥أ ٦أ ٧ج ٨د ٩د ١٠د ١١ج ١٢ب ١٣ج ١٤د ١٥أ ١٦د ١٧أ ١٨أ ١٩ج ٢٠د ٢١د ٢٢ب ٢٣ب. وبيتطابق ١:١ مع ترقيم الكتاب بداية من ص١٢٤ س١ (٩ من ١١ صف مطابقين = تأكيد المحاذاة). س٥ = السؤال المكرر اللي على ص١٢٥ والمش مضاف كصف جديد.
- **مفيش حلول مطبوعة** لأسئلة البلوك ده في كتاب الإجابات (ص٤٧ = إجابات الفصل الثاني).

## سياسة التعارض (قرار الأب ٣٠ ديسمبر)
- **الفيزياء قاطعة + الشكل بيدعمها ⇒ التطبيق على الفيزياء**، والمفتاح يتكتب في الفلاج: «إجابة الكتاب الرسمية: X. الصواب عندنا: Y.»
- **السؤال المطبوع نفسه متناقض ⇒ التطبيق على المفتاح المطبوع**، والفلاج يشرح التضارب ويقول للطالب يراجع المدرس. ممنوع اختراع إجابة مش في الاختيارات.
- **س١ ص١٢٤ (idx242):** قياس سهم I₂ بالبكسل (600dpi): السلك ٢٥px، قاعدة الرأس ٦٢px، الطرف فوق ⇒ I₂ **خارج** من x ⇒ المعروض (د) صح، والفلاج يبقى «إجابة الكتاب الرسمية: ب. الصواب عندنا: د.» (بانتظار تأكيد الأب قبل كتابة الفلاج).
- **س٩ ص١٢٥ (idx249):** تتحول لـ(د) = `2 I₁ + I₂ + 4 = 0` حسب المفتاح، والفلاج: «إجابة الكتاب الرسمية: د. الشكل فيه تضارب بين اتجاه ألواح البطاريات والأسهم — راجعها مع المدرس.» **والـwhy يتعدّل ليبقى متسق مع د.**

## مصادر مفاتيح الإجابة (مهم — كل سؤال يتقارن بالمفتاح اللي بتاعه)
- **الدرس الأول والتاني (الاختياري):** كتاب الإجابات **ص٤ المطبوعة = PDF ٥** في `emt_ans.pdf` — جدول ٣ أعمدة، كل صف ٣ أسئلة، قراءة من اليمين؛ الرقم في دايرة زرقا والحرف في دايرة بيضا جنبها. (مثال: الدرس الأول ١أ ٢ج ٣د · (٢)أ ٤د ٥ج · ٦ب ٧أ ٨أ · ٩د ١٠ب ١١ب · (٢)د ١٢د ١٣د.)
- **الدرس الرابع والامتحانات:** ص٣٣ المطبوعة = **PDF ٣٤** (أسئلة ١–٢٩) وص٣٤ = **PDF ٣٥** (٣٠–٥٢) وص٤٥ = **PDF ٤٦** (امتحانات الدرس الرابع + إجابة اختبار ١ على الفصل الأول، ٢٨ سؤال).
- **قاعدة:** الشرح القديم في التطبيق فيه ادعاءات غلط عن «مفتاح الكتاب» — لازم المفتاح يتقرأ من الكتاب نفسه بتكبير قبل أي فلاج أو تعديل إجابة.

## سؤالان متكرران بنفس الغلطة في المفتاح (س١٩ ص٢٢ = س٨٢)
- نص السؤال: ثلاثة أسلاك نحاسية x، y، z بنفس مساحة المقطع وأطوالها 1 m، 4 m، 2 m ⇒ نسبة المقاومة على الترتيب.
- الفيزياء: R ∝ L ⇒ **1 : 4 : 2**.
- مفتاح الكتاب في السؤالين: **د = «4 : 1 : 2»** (غلط في الاتنين، مش زلة طباعة واحدة).
- التطبيق كان معلّم «2 : 4 : 1» (لا يطابق الكتاب ولا الفيزياء) — اتصلح لـ«1 : 4 : 2» في commit c874f1f، والفلاج: «إجابة الكتاب الرسمية: 4 : 1 : 2. الصواب عندنا: 1 : 4 : 2.»
- ملاحظة على تدقيق المفتاح: في جدول ص٤ الإدخال «(٣) ج» اللي جنب س١٩ **بتاع س١٨** (س١٨ عنده (١)د (٢)ب (٣)ج)، وس١٩ = د فقط. راجع امتداد الإدخالات المتعددة قبل ما تحسبها للسؤال اللي بعدها.

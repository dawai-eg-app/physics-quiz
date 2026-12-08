# Model 4 — د. رزق ٢٠٢٦ (الامتحان الاسترشادي الرابع) — STATE

Source: /downloads/model04/m4.pdf (32 pp). Renders: /downloads/model04/r/pg-01..32.png @330dpi (real size 2729x3859; `tools read` shows them at 901x1275 — multiply by 3.029 for crop coords).
Question pages PDF 2..25. Key pages 27-31. Pages 26, 32 blank.

## Transcription — COMPLETE
44 MCQ + 2 essays, all transcribed with my own explanation.
- /tmp/pq/m4_a.json (1,3,4,5,6) · m4_b (7,8,9,10) · m4_c (11,12) · m4_d (13,14,15,16) · m4_e (17,18) · m4_f (19,20) · m4_g (21,22) · m4_h (23,24) · m4_i (25,26,27) · m4_j (28,29) · m4_k (30..36) · m4_l (37..40) · m4_m (41..44) · m4_n (2)
- /tmp/pq/essay_4.js (45, 46) — ESS=ESS.concat([...])
- q2 RESOLVED = د (0.25 A in 4Ω): ladder simplifies 9Ω total, 1A, then 0.5A, then 0.25A. No flag.

## Flags (only these two)
- q18 (page 11, dynamo coil positions): published ans=2 (ج = المخطط c, the key's own answer) + flag explaining the physics points to المخطط b (emf zero when the coil plane is perpendicular to the field).
- q30 (hologram): published ans=2 (ج, both images real = the key's answer) + light flag noting the textbook usually describes one real and one virtual image.

## Figures
Crops: /downloads/model04/f/qN.png for N = 2,3,4,5,6,7,8,12,15,16,17,18,20,21,22,29,30,31,32,33,34,35,36,37,38,41,43,44,45,46 (30 files).
Generated from xm/m4.xml image boxes (pdftohtml -xml -f 2 -l 25 ../m4.pdf m4.xml), scaled to the render; vector-only figures (q21, q37, q46, q43) cropped straight from the page render with hand-picked boxes in 901x1275 display space (multiply by 3.029 for the real 2729x3859 render).
- VERIFIED good: q2.
- q21 and q37 were re-cropped twice (q21: page 13, 70,112-290,320; q37: page 21, 70,258-742,460) because the first boxes cut the figures off at the bottom. NOT yet re-checked.
- Everything else NOT yet visually checked. Run `tools read` on each and fix any that include question text or cut a drawing.
- q18 crop has only the coil diagrams (the four graphs may be vector and missing); q22 crop has only the LC circuit (its four graphs may be missing). Check both; if the graphs are missing, crop them from the render (q18: page 11 lower area; q22: page 13 lower area).

## Build — PUBLISHED
- Pushed commit f187d1f (index.html, data.js, sw.js, figs_model4.js, data_model4.js, essay_4.js) with a temporary classic PAT (public_repo), token deleted in the UI afterwards, browser lease released.
- LIVE VERIFIED at https://dawai-eg-app.github.io/physics-quiz/ : BANK 1032, model questions 176 with img 122, flagged 6 (4 old + q18 + q30). essay_4.js / data_model4.js / figs_model4.js all HTTP 200 with matching md5.
- Parent reported 8:45 م.

## Fix — PUSHED 9:08 م commit 666cd48, live md5 eb6a9cb verified, BANK 1032 ✔
- The contact sheet of all 30 crops showed q5 and q43 were wrong (q5 grabbed a text strip, q43 was nearly empty). Both re-cropped and checked: q5 = page 4 box (75,258,712,458) shows the four diagrams A-D; q43 = page 24 box (75,295,720,445) shows the spectrum graph + the Coolidge tube. figs_model4.js has been regenerated locally (4.45 MB, 30 crops) and is UNCOMMITTED — `git status` shows ` M figs_model4.js`.
- q37 crop is usable (shows circuit 1 + graph 2) but has a sliver of text at the right edge; acceptable, improve if time allows.
- Next run: commit + push figs_model4.js only (same token procedure), verify the live md5 changes, then delete the token and release the lease.

## Audit of all books (done 8 Dec, see EMT_NOTES.md)
كتاب المدرسة 447 (كل الفصول) · الامتحان 289 (الفصل الأول فقط) · الملزمة 56 · نور 64 · نماذج رزق 176 · الوزارية (المقالي).
Missing: الامتحان الفصول ٢-١٤ (يبدأ الفصل الثاني ص ١٣٦) and التفوق كله.


## Service worker (٨ ديسمبر ٩:٢٧ م)
- الفحص: sw تطبيق الفيزياء كان **أصلاً** بيحصر المسح في البادئة `masbah-phy-` — مشكلة «بيمسح كاشات التطبيقات التانية» اللي ظهرت في الأحياء مش موجودة هنا.
- الإصلاح اللي اتعمل برضه: (١) بدل `addAll` مرة واحدة → حفظ ملف ملف بـ `Promise.all(ASSETS.map(u=>c.add(...).catch(()=>{})))` عشان ملف ناقص ما يمنعش الأوفلاين كله؛ (٢) القائمة كانت ناقصة data/figs model3 و model4 و essay_3/essay_4 → بقت ٤٨ سكربت من index.html؛ (٣) الكاش v71 → **v72**.
- commit 65435ae · حي على https://dawai-eg-app.github.io/physics-quiz/sw.js (v72) · BANK 1032 زي ما هو · التوكن المؤقت اتمسح والـlease اترجع.

// عدّاد المقالي — منفصل عن عدّاد الاختياري.
// الاستخدام: node ess_rows.js [--json]
// الصفحات المدرجة في AUDITED هي صفحات المقالي اللي اتدققت بالكامل.
const fs = require('fs'), vm = require('vm');

// صفحات المقالي المدققة (تتحدث يدويًا بعد كل صفحة تخلص)
const AUDITED = new Set([122,123]);

const ar = s => String(s).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
const pg = r => { const m = /ص\s*([٠-٩]+)/.exec(r.src || ''); return m ? +ar(m[1]) : null; };

const ctx = { console, document: {}, window: {}, BANK: [], ESS: [], META: {}, F_E3: {}, F_E4: {} };
ctx.globalThis = ctx; vm.createContext(ctx);
for (const f of ['data.js', 'index_meta.js', 'b1.js', 'b2.js', 'b3.js', 'bess.js']) {
  try { vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f }); } catch (e) { console.error('load fail', f, e.message); }
}
const ESS = ctx.ESS.filter(r => r && typeof r === 'object');

const byPage = {};
for (const r of ESS) {
  const p = pg(r);
  if (p === null) continue;
  const k = p;
  if (!byPage[k]) byPage[k] = { bk: r.bk, ch: r.ch, rows: 0 };
  byPage[k].rows++;
}

// عدّاد الاختياري: نفس منطق rebuild_rows.js (الصفوف على الصفحات اللي في done)
const mcqDone = new Set();
{
  const src = fs.readFileSync('rebuild_rows.js', 'utf8');
  const m = /const done=new Set\(\[([^\]]*)\]\)/.exec(src);
  if (m) for (const x of m[1].split(',')) { const v = +x.trim(); if (v) mcqDone.add(v); }
}
let mcq = 0;
for (const f of ['b1.js']) {
  const c2 = { console, document: {}, window: {}, BANK: [], ESS: [], META: {}, F_E3: {}, F_E4: {} };
  c2.globalThis = c2; vm.createContext(c2);
  try { vm.runInContext(fs.readFileSync(f, 'utf8'), c2, { filename: f }); } catch (e) { console.error('load fail', f, e.message); }
  for (const r of c2.BANK.filter(x => x && typeof x === 'object')) {
    if (mcqDone.has(pg(r))) mcq++;
  }
}

const auditedPages = Object.keys(byPage).map(Number).filter(p => AUDITED.has(p)).sort((a, b) => a - b);
const essayAudited = auditedPages.reduce((s, p) => s + byPage[p].rows, 0);

let out = ['page,bk,ch,rows,audited'];
for (const p of Object.keys(byPage).map(Number).sort((a, b) => a - b)) {
  out.push([p, byPage[p].bk, byPage[p].ch, byPage[p].rows, AUDITED.has(p) ? 1 : 0].join(','));
}
fs.writeFileSync('ess_status.csv', out.join('\n') + '\n');

const res = {
  mcq_rows: mcq,
  essay_rows_audited: essayAudited,
  essay_pages_audited: auditedPages,
  essay_rows_total_in_bank: ESS.length,
  line: mcq + ' صف اختياري · ' + essayAudited + ' صفوف مقالي'
};
if (process.argv.includes('--json')) console.log(JSON.stringify(res));
else console.log(JSON.stringify(res, null, 1));

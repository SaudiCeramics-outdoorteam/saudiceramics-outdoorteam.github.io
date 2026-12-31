/**
 * شطّب بيتك · السجل + متابعة العملاء (CRM)
 * 1) احذف الكود القديم والصق هذا كامل  2) شغّل setup مرة وحدة ووافق على الصلاحية
 * 3) Deploy > Manage deployments > ✏️ > Version: New version > Deploy (الرابط يبقى نفسه)
 * بيانات العملاء تبقى داخل هذا الملف فقط، وما يقرأها الموقع إلا بجوال الموظف ورقمه السري.
 */
const SHEET_NAME = 'العملاء';
const HEADERS = ['الوقت', 'الحدث', 'اسم العميل', 'الجوال', 'عدد المنتجات', 'المنتجات', 'الجهاز', 'رقم الزيارة'];
const T = {
  emp: ['CRM الموظفين', ['الجوال', 'الاسم', 'المدينة', 'الدور', 'الرقم السري', 'فعال'], ['p', 'n', 'ci', 'ro', 'pin', 'on']],
  c: ['CRM العملاء', ['المعرف', 'الاسم', 'الجوال', 'النوع', 'المدينة', 'الحي', 'مرحلة البناء', 'المرحلة', 'المتابعة الجاية', 'خط العرض', 'خط الطول', 'قيمة العرض', 'سبب الخسارة', 'ملاحظة', 'جوال الموظف', 'تاريخ الإضافة', 'آخر تحديث'],
    ['id', 'n', 'p', 'ty', 'ci', 'di', 'bs', 'st', 'nx', 'lat', 'lng', 'q', 'lost', 'nt', 'r', 'at', 'up']],
  k: ['CRM الكتالوجات', ['المعرف', 'معرف العميل', 'جوال الموظف', 'التاريخ', 'نوع الملف', 'العنوان', 'المنتجات', 'عدد مرات الفتح', 'أول فتح', 'آخر فتح', 'اختيارات العميل'],
    ['id', 'c', 'r', 'at', 'kd', 'lb', 'it', 'op', 'fo', 'lo', 'pk']],
  a: ['CRM المتابعات', ['المعرف', 'معرف العميل', 'جوال الموظف', 'التاريخ', 'النوع', 'النص', 'صورة'], ['id', 'c', 'r', 'at', 'ty', 't', 'im']]
};
const STAGES = ['Pre-lead', 'Lead', 'Potential customer', 'Catalog shared', 'Product proposal / Submittal', 'Quotation shared', 'Under purchasing', 'Invoiced', 'Lost'];

function setup() {
  Object.keys(T).forEach(tab_);
  const p = PropertiesService.getScriptProperties();
  if (!p.getProperty('SECRET')) p.setProperty('SECRET', Utilities.getUuid() + Utilities.getUuid());
  const sh = tab_('emp'), v = sh.getDataRange().getValues();
  for (let i = 1; i < v.length; i++) {   // رقم سري لكل موظف ما عنده رقم
    if (v[i][0] && !v[i][4]) sh.getRange(i + 1, 5).setValue(String(Math.floor(100000 + Math.random() * 900000)));
    if (v[i][0] && v[i][5] === '') sh.getRange(i + 1, 6).setValue('نعم');
  }
}

// يعبي الرقم السري لحاله أول ما ينكتب جوال موظف جديد
function onEdit(e) {
  if (e.range.getSheet().getName() !== T.emp[0] || e.range.getRow() < 2 || e.range.getColumn() > 4) return;
  const sh = e.range.getSheet(), r = e.range.getRow(), v = sh.getRange(r, 1, 1, 6).getValues()[0];
  if (v[0] && !v[4]) sh.getRange(r, 5).setValue(String(Math.floor(100000 + Math.random() * 900000)));
  if (v[0] && !v[5]) sh.getRange(r, 6).setValue('نعم');
}

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];
  if (sh.getLastRow() === 0) sh.appendRow(HEADERS);
  return sh;
}

function tab_(k) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(T[k][0]);
  if (!sh) {
    sh = ss.insertSheet(T[k][0], ss.getSheets().length);
    sh.getRange(1, 1, sh.getMaxRows(), T[k][1].length).setNumberFormat('@');
    sh.getRange(1, 1, 1, T[k][1].length).setValues([T[k][1]]).setFontWeight('bold').setBackground('#1f4e8c').setFontColor('#ffffff');
    sh.setFrozenRows(1);
    sh.setRightToLeft(true);
  }
  return sh;
}

function clean_(v, max) {
  // plain text only: no formulas from the web, bounded length
  let s = String(v == null ? '' : v).slice(0, max || 500);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}
function phone_(v) {
  let p = String(v || '').replace(/\D/g, '').replace(/^(00)?966/, '0');
  if (/^5\d{8}$/.test(p)) p = '0' + p;
  return /^05\d{8}$/.test(p) ? p : '';
}
function rows_(k) {
  const v = tab_(k).getDataRange().getValues(), f = T[k][2];
  return v.slice(1).map((r, i) => { const o = { _r: i + 2 }; f.forEach((n, j) => o[n] = r[j] instanceof Date ? r[j].toISOString() : String(r[j])); return o; }).filter(o => o[f[0]]);
}
function put_(k, o) {
  const sh = tab_(k), row = T[k][2].map(n => o[n] == null ? '' : String(o[n]));
  const r = o._r || sh.getLastRow() + 1;
  if (r > sh.getMaxRows()) sh.insertRowsAfter(sh.getMaxRows(), 200);
  sh.getRange(r, 1, 1, row.length).setNumberFormat('@').setValues([row]);
}
const id_ = () => Utilities.getUuid().replace(/-/g, '').slice(0, 14);
const now_ = () => new Date().toISOString();
const emps_ = () => rows_('emp').map(e => Object.assign(e, { p: phone_(e.p) })).filter(e => e.p && !/^(لا|no|0)$/i.test(e.on.trim()));
const boss_ = e => /مشرف|مدير|admin/i.test(e.ro);

function sign_(e, exp) {
  const s = PropertiesService.getScriptProperties().getProperty('SECRET');
  if (!s) throw new Error('setup');
  return Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(e.p + '|' + exp + '|' + e.pin, s));
}
function auth_(tok) {
  const [p, exp, sig] = String(tok || '').split('.');
  const e = emps_().find(x => x.p === p);
  if (!e || !e.pin || !(+exp > Date.now()) || sign_(e, exp) !== sig) throw new Error('auth');
  return e;
}

function api_(d) {
  if (d.a === 'login') {
    const p = phone_(d.p), c = CacheService.getScriptCache(), key = 'f' + p, n = +(c.get(key) || 0);
    if (n >= 5) return { err: 'wait' };
    const e = emps_().find(x => x.p === p);
    if (!e || !e.pin || e.pin.trim() !== String(d.pin || '').trim()) { c.put(key, String(n + 1), 900); return { err: 'pin' }; }
    const exp = Date.now() + 30 * 864e5;
    return { tok: e.p + '.' + exp + '.' + sign_(e, exp), me: { p: e.p, n: e.n, boss: boss_(e) } };
  }
  if (d.a === 'open' || d.a === 'pick') {   // العميل يفتح الرابط: بدون دخول، وما يرجع أي بيانات عن العميل
    const k = rows_('k').find(x => x.id === String(d.k || ''));
    if (!k) return { err: 'none' };
    if (d.a === 'open' && !d.staff) { k.op = (+k.op || 0) + 1; k.lo = now_(); if (!k.fo) k.fo = k.lo; put_('k', k); }
    if (d.a === 'pick') {
      const ok = k.it.split('|').map(s => s.split('*')[0]), L = (Array.isArray(d.L) ? d.L : []).map(String).filter(c => ok.indexOf(c) >= 0).slice(0, 100);
      if (!L.length) return { err: 'none' };
      k.pk = L.join('|'); put_('k', k); put_('a', { id: id_(), c: k.c, r: k.r, at: now_(), ty: 'pick', t: L.join('|') });
    }
    const e = emps_().find(x => x.p === k.r) || {};
    return { lb: k.lb, it: k.it, rep: { n: e.n || '', p: e.p || '' } };
  }
  const me = auth_(d.tok), boss = boss_(me), mine = o => boss || o.r === me.p;
  if (d.a === 'sync') {
    const C = rows_('c').filter(mine), S = {}; C.forEach(c => S[c.id] = 1);
    const strip = o => { delete o._r; return o; };
    return { me: { p: me.p, n: me.n, boss: boss }, emp: boss ? emps_().map(e => ({ p: e.p, n: e.n, ci: e.ci })) : [], c: C.map(strip), k: rows_('k').filter(x => S[x.c]).map(strip), a: rows_('a').filter(x => S[x.c]).slice(-3000).map(strip) };
  }
  const C = rows_('c'), own = id => { const c = C.find(x => x.id === String(id)); if (!c || !mine(c)) throw new Error('none'); return c; };
  if (d.a === 'saveC') {
    const f = d.c || {}, o = f.id ? own(f.id) : { id: id_(), r: me.p, at: now_(), st: 'Pre-lead' }, was = o.st, L = { n: 80, ty: 20, ci: 40, di: 60, bs: 30, nx: 10, lat: 12, lng: 12, q: 20, lost: 60, nt: 1000 };
    if (f.p !== undefined) {
      const p = f.p ? phone_(f.p) : ''; if (f.p && !p) return { err: 'phone' };
      const x = p && C.find(y => y.p === p && y.id !== o.id);
      if (x) { const e = emps_().find(z => z.p === x.r) || {}; return mine(x) ? { err: 'dup', id: x.id, n: x.n } : { err: 'dup', rep: e.n || x.r }; }
      o.p = p;
    }
    Object.keys(L).forEach(k => { if (f[k] !== undefined) o[k] = clean_(f[k], L[k]); });
    if (STAGES.indexOf(f.st) >= 0) o.st = f.st;
    if (boss && f.r && emps_().some(e => e.p === f.r)) o.r = f.r;
    if (!o.n) return { err: 'name' };
    o.up = now_(); put_('c', o);
    if (f.id && was !== o.st) put_('a', { id: id_(), c: o.id, r: me.p, at: o.up, ty: 'stage', t: o.st });
    delete o._r; return { c: o };
  }
  if (d.a === 'cat') {
    const c = own(d.c), it = (Array.isArray(d.it) ? d.it : []).slice(0, 400).map(i => [String(i[0]).replace(/[^\w\-]/g, '').slice(0, 20), Math.max(1, +i[1] || 1), String(i[2] || '').replace(/[|*]/g, ' ').slice(0, 30)].join('*')).join('|');
    const k = { id: id_(), c: c.id, r: me.p, at: now_(), kd: clean_(d.kd, 60), lb: clean_(d.lb, 120), it: it, op: '0', fo: '', lo: '', pk: '' };
    put_('k', k);
    const st = /ms/.test(k.kd) ? 4 : 3;
    if (STAGES.indexOf(c.st) < st) c.st = STAGES[st];
    c.up = k.at; put_('c', c); delete c._r; return { k: k, c: c };
  }
  if (d.a === 'act') {
    const c = own(d.c), im = /^data:image\/jpeg;base64,[\w+\/=]+$/.test(d.im || '') && d.im.length < 48000 ? d.im : '';
    const a = { id: id_(), c: c.id, r: me.p, at: now_(), ty: ['note', 'visit', 'call'].indexOf(d.ty) >= 0 ? d.ty : 'note', t: clean_(d.t, 1500), im: im };
    put_('a', a); c.up = a.at; put_('c', c); return { a: a };
  }
  return { err: 'action' };
}

const json_ = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);

function doPost(e) {
  let d = {};
  try { d = JSON.parse(e.postData.contents || '{}'); } catch (x) { return json_({ err: 'json' }); }
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    if (d.a) return json_(api_(d));
    sheet_().appendRow([new Date(), clean_(d.event, 120), clean_(d.name, 80), clean_(d.phone, 20), Number(d.count) || 0, clean_(d.items, 4000), clean_(d.device, 20), clean_(d.session, 40)]);
  } catch (err) {
    if (d.a) return json_({ err: String(err.message || err) });
  } finally { try { lock.releaseLock(); } catch (x) {} }
  return ContentService.createTextOutput('ok');
}

function doGet(e) {
  if (e && e.parameter && e.parameter.a === 'ping') return json_({ crm: 1 });
  return ContentService.createTextOutput('سجل العملاء يعمل ✓');
}

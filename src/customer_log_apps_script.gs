/**
 * شطّب بيتك · السجل + متابعة العملاء (CRM)
 * 1) احذف الكود القديم والصق هذا كامل  2) شغّل setup مرة وحدة ووافق على الصلاحية
 * 3) Deploy > Manage deployments > ✏️ > Version: New version > Deploy (الرابط يبقى نفسه)
 * البيانات والصور تبقى بحسابك (هذا الملف + مجلد بالدرايف)، وما يقرأها الموقع إلا بجوال الموظف ورقمه السري.
 */
const SHEET_NAME = 'العملاء';
const HEADERS = ['الوقت', 'الحدث', 'اسم العميل', 'الجوال', 'عدد المنتجات', 'المنتجات', 'الجهاز', 'رقم الزيارة'];
const T = {
  emp: ['CRM الموظفين', ['الجوال', 'الاسم', 'المدينة', 'الدور', 'الرقم السري', 'فعال', 'الرقم الوظيفي'], ['p', 'n', 'ci', 'ro', 'pin', 'on', 'em']],
  c: ['CRM العملاء', ['المعرف', 'الاسم', 'الجوال', 'النوع', 'المدينة', 'الحي', 'مرحلة البناء', 'المرحلة', 'المتابعة الجاية', 'خط العرض', 'خط الطول', 'قيمة العرض', 'سبب الخسارة', 'ملاحظة', 'جوال الموظف', 'تاريخ الإضافة', 'آخر تحديث', 'رقم الحي', 'رقم الـLead', 'بيانات اللوحة', 'الخطوة الجاية', 'تاريخ الشراء المتوقع', 'رقم الفاتورة', 'تنبيه', 'تاريخ المرحلة', 'الشركة'],
    ['id', 'n', 'p', 'ty', 'ci', 'di', 'bs', 'st', 'nx', 'lat', 'lng', 'q', 'lost', 'nt', 'r', 'at', 'up', 'd', 'src', 'bd', 'ns', 'xd', 'inv', 'fl', 'sa', 'co']],
  k: ['CRM الكتالوجات', ['المعرف', 'معرف العميل', 'جوال الموظف', 'التاريخ', 'نوع الملف', 'العنوان', 'المنتجات', 'عدد مرات الفتح', 'أول فتح', 'آخر فتح', 'اختيارات العميل'],
    ['id', 'c', 'r', 'at', 'kd', 'lb', 'it', 'op', 'fo', 'lo', 'pk']],
  a: ['CRM المتابعات', ['المعرف', 'معرف العميل', 'جوال الموظف', 'التاريخ', 'النوع', 'النص', 'صورة'], ['id', 'c', 'r', 'at', 'ty', 't', 'im']],
  h: ['CRM الصور', ['المعرف', 'معرف العميل', 'جوال الموظف', 'التاريخ', 'النوع', 'SHA', 'بصمة التشابه', 'خط العرض', 'خط الطول', 'الدقة', 'مرحلة البناء', 'مصغرة', 'ملف الدرايف'], ['id', 'c', 'r', 'at', 'kd', 'sha', 'dh', 'lat', 'lng', 'ac', 'bs', 'th', 'fi']],
  f: ['CRM المرفقات', ['المعرف', 'معرف العميل', 'جوال الموظف', 'التاريخ', 'النوع', 'اسم الملف', 'القيمة', 'ملف الدرايف'], ['id', 'c', 'r', 'at', 'kd', 'n', 'v', 'fi']],
  n: ['CRM ملاحظات الأحياء', ['المعرف', 'الملاحظة', 'التاريخ', 'جوال الموظف'], ['id', 't', 'at', 'r']],
  j: ['CRM المراجعة', ['المعرف', 'جوال الموظف', 'التاريخ', 'السبب', 'معرف العميل'], ['id', 'r', 'at', 't', 'c']],
  dt: ['CRM بيانات', ['المفتاح', 'الجزء', 'النص'], ['k', 'i', 't']]
};
const REVISIT = { 'أرض فاضية': 210, 'حفر': 150, 'عظم بادئ': 120, 'عظم مع طوب': 42, 'لياسة': 7, 'تشطيب': 7 };
const STAGES = ['Pre-lead', 'Lead', 'Potential customer', 'Catalog shared', 'Product proposal / Submittal', 'Quotation shared', 'Under purchasing', 'Invoiced', 'Lost'];

function setup() {
  Object.keys(T).forEach(tab_);
  const p = PropertiesService.getScriptProperties();
  if (!p.getProperty('SECRET')) p.setProperty('SECRET', Utilities.getUuid() + Utilities.getUuid());
  folder_();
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

function folder_() {
  const p = PropertiesService.getScriptProperties(), id = p.getProperty('FOLDER');
  if (id) return DriveApp.getFolderById(id);
  const f = DriveApp.createFolder('شطّب بيتك · صور ومرفقات العملاء');
  p.setProperty('FOLDER', f.getId());
  return f;
}
const save_ = (b64, mime, name) => folder_().createFile(Utilities.newBlob(Utilities.base64Decode(b64), mime, name)).getId();
const load_ = fi => { const b = DriveApp.getFileById(fi).getBlob(); return { b: Utilities.base64Encode(b.getBytes()), m: b.getContentType() }; };

/* بيانات الخريطة والشركات: مخزنة بأجزاء لأن الخلية لها حد */
function data_(k) { return rows_('dt').filter(x => x.k === k).sort((a, b) => a.i - b.i).map(x => x.t.slice(1)).join(''); }
function setData_(k, txt) {
  const sh = tab_('dt'), v = sh.getDataRange().getValues();
  for (let i = v.length - 1; i > 0; i--) if (String(v[i][0]) === k) sh.deleteRow(i + 1);
  for (let i = 0; i * 45000 < txt.length; i++) put_('dt', { k: k, i: i, t: '~' + txt.slice(i * 45000, (i + 1) * 45000) });
}
const nk_ = s => String(s || '').replace(/[\s\u064B-\u0652ـ.]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/(شركه|مؤسسه|موسسه|للمقاولات|المقاولات|للتجاره|التجاريه|العامه|المحدوده)/g, '').toLowerCase();
function company_(name, phone) {   // الشركة عند أي موظف؟
  let L = []; try { L = JSON.parse(data_('idx') || '[]'); } catch (e) {}
  const k = nk_(name), x = L.find(c => (phone && c[1] === phone) || (k.length >= 5 && nk_(c[0]) === k));
  return x ? { n: x[0], em: String(x[2]), rep: x[3], s26: x[4], tot: x[5] } : null;
}
const dist_ = (a, b, c, d) => { const R = 6371e3, r = x => x * Math.PI / 180, h = Math.pow(Math.sin(r(c - a) / 2), 2) + Math.cos(r(a)) * Math.cos(r(c)) * Math.pow(Math.sin(r(d - b) / 2), 2); return 2 * R * Math.asin(Math.sqrt(h)); };
const bits_ = n => { let c = 0; while (n) { n &= n - 1; c++; } return c; };
const ham_ = (a, b) => { if (a.length !== 16 || b.length !== 16) return 64; let c = 0; for (let i = 0; i < 16; i++) c += bits_(parseInt(a[i], 16) ^ parseInt(b[i], 16)); return c; };
/* كل صورة لها 4 بصمات: كاملة + 3 قصات، عشان تنكشف حتى لو انقصت */
const near_ = (x, y) => { const A = String(x).split(','), B = String(y).split(','); let m = 64; B.forEach(b => m = Math.min(m, ham_(A[0], b))); A.forEach(a => m = Math.min(m, ham_(a, B[0]))); return m; };
const plus_ = n => Utilities.formatDate(new Date(Date.now() + n * 864e5), 'Asia/Riyadh', 'yyyy-MM-dd');
/* شروط الانتقال بين المراحل */
function need_(c, st) {
  const has = (k, f) => rows_(k).some(x => x.c === c.id && (!f || f(x)));
  if (st === 'Lost') return c.lost ? '' : 'needLost';
  const i = STAGES.indexOf(st);
  if (i >= 1 && !c.p) return 'needPhone';
  if (i === 2 && !has('a', a => ['call', 'visit', 'wa', 'note', 'pick'].indexOf(a.ty) >= 0)) return 'needTalk';
  if (i === 3 && !has('k') && !has('f', f => f.kd === 'catalog')) return 'needCat';
  if (i === 4 && !has('f', f => f.kd === 'proposal') && !has('k', k => /ms/.test(k.kd))) return 'needProp';
  if (i === 5 && !has('f', f => f.kd === 'quote')) return 'needQuote';
  if (i === 6 && !(c.xd && +c.q > 0)) return 'needBuy';
  if (i === 7 && !/^600\d{4,}$/.test(c.inv) && !has('f', f => f.kd === 'invoice')) return 'needInv';
  return '';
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
    return { tok: e.p + '.' + exp + '.' + sign_(e, exp), me: { p: e.p, n: e.n, em: e.em, boss: boss_(e) } };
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
    const slim = o => { delete o._r; delete o.th; delete o.fi; delete o.sha; delete o.dh; return o; };
    return { me: { p: me.p, n: me.n, em: me.em, ci: me.ci, boss: boss }, emp: boss ? emps_().map(e => ({ p: e.p, n: e.n, ci: e.ci, em: e.em })) : [],
      h: rows_('h').filter(x => S[x.c]).map(slim), f: rows_('f').filter(x => S[x.c]).map(slim), n: rows_('n').filter(x => boss || x.id.split('_')[0] === me.em).map(strip),
      j: boss ? rows_('j').slice(-200).map(strip) : [], sum: boss ? JSON.parse(data_('sum') || '[]') : [], asof: data_('asof'), c: C.map(strip), k: rows_('k').filter(x => S[x.c]).map(strip), a: rows_('a').filter(x => S[x.c]).slice(-3000).map(strip) };
  }
  if (d.a === 'dash') {
    const em = String(d.em || me.em); if (!boss && em !== me.em) throw new Error('none');
    return { r: JSON.parse(data_('r' + em) || 'null') };
  }
  if (d.a === 'data') {   // المشرف يرفع ملف البيانات
    if (!boss) throw new Error('none');
    if (!/^(r\d{3,8}|sum|idx|asof)$/.test(d.k)) return { err: 'action' };
    setData_(d.k, String(d.t));
    if (d.k === 'sum') { const E = rows_('emp'); JSON.parse(d.t).forEach(r => { if (!E.some(e => e.em === String(r.emp))) { const e = E.find(e => nk_(e.n) === nk_(r.ar)); if (e) put_('emp', Object.assign(e, { em: r.emp })); else put_('emp', { p: '', n: r.ar, ci: r.ci || '', ro: 'موظف', em: r.emp }); } }); }
    return { ok: 1 };
  }
  if (d.a === 'thumbs') { const S = {}; rows_('c').filter(mine).forEach(c => S[c.id] = 1); const o = {}; rows_('h').filter(h => S[h.c] && (d.ids || []).indexOf(h.id) >= 0).slice(0, 60).forEach(h => o[h.id] = h.th); return { th: o }; }
  if (d.a === 'near') {   // مواقع مسجلة ضمن 30 متر، عند أي موظف
    const H = rows_('h');
    return { L: rows_('c').filter(c => c.lat && dist_(+c.lat, +c.lng, +d.lat, +d.lng) < 30).slice(0, 3).map(c => { const h = H.filter(x => x.c === c.id && x.kd === 'building').pop(); return { id: c.id, mine: mine(c), n: mine(c) ? c.n : '', rep: (emps_().find(e => e.p === c.r) || {}).n || '', bs: c.bs, at: c.at, m: Math.round(dist_(+c.lat, +c.lng, +d.lat, +d.lng)), th: h ? h.th : '' }; }) };
  }
  if (d.a === 'match') { const m = company_(d.n, phone_(d.p)); if (!m) return { m: null }; m.mine = m.em === me.em; if (!m.mine && !boss) { delete m.s26; delete m.tot; } return { m: m }; }
  if (d.a === 'note') { const em = boss && d.em ? String(d.em) : me.em, id = em + '_' + String(d.d).replace(/\D/g, ''), o = rows_('n').find(x => x.id === id) || { id: id }; o.t = clean_(d.t, 2000); o.at = now_(); o.r = me.p; put_('n', o); delete o._r; return { n: o }; }
  const C = rows_('c'), own = id => { const c = C.find(x => x.id === String(id)); if (!c || !mine(c)) throw new Error('none'); return c; };
  if (d.a === 'saveC') {
    const f = d.c || {}, o = f.id ? own(f.id) : { id: id_(), r: me.p, at: now_(), st: 'Pre-lead' }, was = o.st, L = { n: 80, ty: 20, ci: 40, di: 60, bs: 30, nx: 10, lat: 12, lng: 12, q: 20, lost: 60, nt: 1000, d: 14, src: 20, ns: 200, xd: 10, inv: 20 };
    if (f.p !== undefined) {
      const p = f.p ? phone_(f.p) : ''; if (f.p && !p) return { err: 'phone' };
      const x = p && p !== o.p && C.find(y => y.p === p && y.id !== o.id && !(o.lat && mine(y)));
      if (x) { const e = emps_().find(z => z.p === x.r) || {}; return mine(x) ? { err: 'dup', id: x.id, n: x.n } : { err: 'dup', rep: e.n || x.r }; }
      o.p = p;
    }
    Object.keys(L).forEach(k => { if (f[k] !== undefined) o[k] = clean_(f[k], L[k]); });
    if (f.st && f.st !== was && STAGES.indexOf(f.st) >= 0) {
      if (o.id && f.id) { const e = need_(o, f.st); if (e) return { err: e }; }
      o.st = f.st; o.sa = now_();
    }
    if (boss && f.fl === '') o.fl = '';
    if (!f.id) o.sa = o.at;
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
    if (STAGES.indexOf(c.st) < st) { c.st = STAGES[st]; c.sa = now_(); }
    c.up = k.at; put_('c', c); delete c._r; return { k: k, c: c };
  }
  if (d.a === 'act') {
    const c = own(d.c), im = /^data:image\/jpeg;base64,[\w+\/=]+$/.test(d.im || '') && d.im.length < 48000 ? d.im : '';
    const a = { id: id_(), c: c.id, r: me.p, at: now_(), ty: ['note', 'visit', 'call', 'wa'].indexOf(d.ty) >= 0 ? d.ty : 'note', t: clean_(d.t, 1500), im: im };
    put_('a', a); c.up = a.at; put_('c', c); return { a: a };
  }
  if (d.a === 'img' || d.a === 'file') { const x = rows_(d.a === 'img' ? 'h' : 'f').find(h => h.id === String(d.id)); if (!x) throw new Error('none'); own(x.c); return Object.assign(load_(x.fi), { n: x.n || '' }); }
  if (d.a === 'addFile') {
    const c = own(d.c), m = { 'application/pdf': '.pdf', 'image/jpeg': '.jpg' }[d.m];
    if (!m || !d.b || d.b.length > 11e6 || ['catalog', 'proposal', 'quote', 'invoice', 'other'].indexOf(d.kd) < 0) return { err: 'file' };
    const f = { id: id_(), c: c.id, r: me.p, at: now_(), kd: d.kd, n: clean_(d.n, 120), v: String(d.v || '').replace(/[^\d.]/g, '').slice(0, 14) };
    f.fi = save_(d.b, d.m, c.n + ' - ' + f.n); put_('f', f);
    const i = { proposal: 4, quote: 5, invoice: 7 }[d.kd] || 0;
    if (f.v && (d.kd === 'quote' || !c.q)) c.q = f.v;
    if (c.st !== 'Lost' && c.p && STAGES.indexOf(c.st) < i) { c.st = STAGES[i]; c.sa = f.at; put_('a', { id: id_(), c: c.id, r: me.p, at: f.at, ty: 'stage', t: c.st }); }
    c.up = f.at; put_('c', c); delete c._r; delete f.fi; return { f: f, c: c };
  }
  if (d.a === 'site') {   // موقع جديد أو زيارة متابعة بالصورة
    const P = (d.ph || []).slice(0, 2), lat = +d.lat, lng = +d.lng, H = rows_('h'), rej = (t, c) => put_('j', { id: id_(), r: me.p, at: now_(), t: t, c: c || '' });
    if (!P.length || P[0].kd !== 'building') return { err: 'photo' };
    if (!(lat > 15 && lat < 33 && lng > 34 && lng < 56) || !(+d.ac <= 30)) return { err: 'gps' };
    if (!REVISIT[d.c.bs]) return { err: 'bs' };
    let fl = [];
    for (const p of P) {
      if (!/^[a-f0-9]{64}$/.test(p.sha) || !/^[a-f0-9]{16}(,[a-f0-9]{16}){0,3}$/.test(p.dh) || !p.b || p.b.length > 3e6) return { err: 'photo' };
      for (const h of H) {
        const m = h.sha === p.sha ? 0 : near_(h.dh, p.dh);
        if (m <= 6) { rej('صورة مكررة مرفوضة', h.c); const c = C.find(x => x.id === h.c) || {}; return { err: 'dupPhoto', n: mine(c) ? c.n : '', at: h.at }; }
        if (m <= 12 && p.kd === 'building' && h.kd === 'building' && dist_(+h.lat, +h.lng, lat, lng) < 500 && !(d.cid && h.c === d.cid) && fl.indexOf('صورة مشتبهة') < 0) fl.push('صورة مشتبهة');
      }
    }
    const at = now_(), nx = plus_(REVISIT[d.c.bs]); let c;
    if (d.cid) {
      c = own(d.cid);
      if (c.lat && dist_(+c.lat, +c.lng, lat, lng) > 50 + (+d.ac || 0)) return { err: 'far' };
      if (!c.lat) { c.lat = lat; c.lng = lng; c.d = clean_(d.c.d, 14); }
      c.bs = d.c.bs; c.nx = nx; c.up = at; if (fl.length) c.fl = fl.join('، ');
    } else {
      const p = d.c.p ? phone_(d.c.p) : ''; if (d.c.p && !p) return { err: 'phone' };
      const b = d.c.bd || {}, bd = {}; ['owner', 'contractor', 'consultant', 'permit', 'phone', 'project'].forEach(k => { if (b[k]) bd[k] = clean_(b[k], 80); });
      if (bd.permit && C.some(x => { try { return JSON.parse(x.bd || '{}').permit === bd.permit; } catch (e) { return false; } })) fl.push('رقم رخصة مكرر');
      if (d.other) fl.push('ضمن 30م من موقع مسجل');
      const o = p && C.find(y => y.p === p && !mine(y)); if (o) fl.push('العميل عند ' + ((emps_().find(e => e.p === o.r) || {}).n || o.r));
      const m = company_(d.c.n, p) || company_(bd.contractor, '') || company_(bd.owner, ''); if (m && m.em !== me.em && !boss) fl.push('شركة عند ' + m.rep);
      c = { id: id_(), r: me.p, at: at, up: at, sa: at, n: clean_(d.c.n || bd.owner || bd.contractor || 'موقع بدون اسم', 80), p: p, ty: clean_(d.c.ty, 20), nt: clean_(d.c.nt, 1000), ci: clean_(d.c.ci, 40), di: clean_(d.c.di, 60), d: clean_(d.c.d, 14), bs: d.c.bs, st: p ? 'Lead' : 'Pre-lead', nx: nx, lat: lat, lng: lng, src: clean_(d.c.src, 20), bd: Object.keys(bd).length ? JSON.stringify(bd) : '', fl: fl.join('، '), co: m ? m.n : '' };
    }
    const hs = P.map(p => { const h = { id: id_(), c: c.id, r: me.p, at: at, kd: p.kd === 'board' ? 'board' : 'building', sha: p.sha, dh: p.dh, lat: lat, lng: lng, ac: Math.round(+d.ac), bs: d.c.bs, th: /^[\w+\/=]+$/.test(p.th || '') && p.th.length < 30000 ? p.th : '' }; h.fi = save_(p.b, 'image/jpeg', c.n + ' ' + at.slice(0, 10) + '.jpg'); put_('h', h); return h; });
    put_('c', c);
    const a = { id: id_(), c: c.id, r: me.p, at: at, ty: 'visit', t: clean_((d.cid ? 'زيارة متابعة' : 'تسجيل الموقع') + ' · ' + c.bs + (d.t ? ' · ' + d.t : ''), 1500), im: '' }; put_('a', a);
    delete c._r; return { c: c, a: a, h: hs.map(h => { delete h.fi; delete h.sha; delete h.dh; return h; }) };
  }
  return { err: 'action' };
}

const json_ = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);

function doPost(e) {
  let d = {};
  try { d = JSON.parse(e.postData.contents || '{}'); } catch (x) { return json_({ err: 'json' }); }
  const lock = LockService.getScriptLock();
  try {
    if (['sync', 'dash', 'thumbs', 'img', 'file', 'near', 'match'].indexOf(d.a) < 0) lock.waitLock(25000);
    if (d.a) return json_(api_(d));
    sheet_().appendRow([new Date(), clean_(d.event, 120), clean_(d.name, 80), clean_(d.phone, 20), Number(d.count) || 0, clean_(d.items, 4000), clean_(d.device, 20), clean_(d.session, 40)]);
  } catch (err) {
    if (d.a) return json_({ err: String(err.message || err) });
  } finally { try { lock.releaseLock(); } catch (x) {} }
  return ContentService.createTextOutput('ok');
}

function doGet(e) {
  if (e && e.parameter && e.parameter.a === 'ping') return json_({ crm: 2 });
  return ContentService.createTextOutput('سجل العملاء يعمل ✓');
}

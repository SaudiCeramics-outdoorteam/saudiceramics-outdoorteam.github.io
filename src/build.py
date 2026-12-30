"""index.html = classic.html (products, 3D, PDF engine) + the app shell (src/app.css, src/app.js).
Edit those three files, never index.html. Run from the site root: python3 src/build.py"""
s=open('classic.html',encoding='utf-8').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
i=s.index('<div id="app">');s=s[:i]+'<style>\n'+open('src/app.css',encoding='utf-8').read()+'</style>\n'+s[i:]
R('}\n\npaint();\n})();','}\n\npaint();\n'+open('src/app.js',encoding='utf-8').read()+'})();')
# staff member signs in once; the customer is entered at export
s=s.replace('"scc-customer"','"scc-emp"')
R('let CUSTOMER=null;try','let CLIENT=null,CUSTOMER=null;try')
R('gate.hidden=true;showWho()});','gate.hidden=true;showWho();try{if(typeof window.__who==="function")window.__who()}catch(e){}});')
R('whoBtn.textContent=`${CUSTOMER.name} · ${CUSTOMER.phone}`','whoBtn.textContent=CUSTOMER.name')
R('<h2>شطّب بيتك وأنت مرتاح مع الخزف السعودي</h2>\n      <p>اختر منتجاتك على بيتك ثلاثي الأبعاد، واحصل على كتالوج بالمنتجات والكميات. نبدأ ببياناتك عشان نجهز الكتالوج باسمك.</p>','<h2>تسجيل دخول الموظف</h2>\n      <p>اسمك ورقمك يطلعون بالملفات كموظف مسؤول. اسم العميل تضيفه وقت التصدير.</p>')
R('<label for="gName">الاسم<input','<label for="gName">اسم الموظف<input');R('type="submit">ابدأ التصميم<','type="submit">دخول<')
R('اكتب اسمك عشان نجهز الكتالوج باسمك.";err','اكتب اسمك.";err')
# a customer opening a shared design is not asked for a staff sign-in
R('showWho();if(!CUSTOMER)openGate();','showWho();if(!CUSTOMER&&!/[#&]s=/.test(location.hash))openGate();')
# names inside the PDF
R('<span>فريق المبيعات الخارجية · Outdoor Team</span>${CUSTOMER?`<span>العميل: ${esc(CUSTOMER.name)} · <span dir="ltr">${esc(CUSTOMER.phone)}</span></span>`:""}</div>`;',
  '${CLIENT?`<span>العميل: ${esc(CLIENT.name)}${CLIENT.phone?` · <bdi dir="ltr">${esc(CLIENT.phone)}</bdi>`:""}</span>`:"<span>فريق المبيعات الخارجية</span>"}${CUSTOMER?`<span>الموظف المسؤول: ${esc(CUSTOMER.name)} · <bdi dir="ltr">${esc(CUSTOMER.phone)}</bdi></span>`:""}</div>`;')
R('${CUSTOMER?`<div><small>إعداد لـ</small><b>${esc(CUSTOMER.name)}</b></div>`:""}','${CLIENT?`<div><small>العميل</small><b>${esc(CLIENT.name)}</b>${CLIENT.phone?`<bdi dir="ltr">${esc(CLIENT.phone)}</bdi>`:""}</div>`:""}')
R('<div><small>إعداد</small><b>فريق المبيعات الخارجية</b></div>','<div><small>الموظف المسؤول</small><b>${CUSTOMER?esc(CUSTOMER.name):"فريق المبيعات الخارجية"}</b>${CUSTOMER?`<bdi dir="ltr">${esc(CUSTOMER.phone)}</bdi>`:""}</div>')
R('.xcu b{font-size:14px;font-weight:600}','.xcu b{font-size:14px;font-weight:600;display:block}.xcu bdi{font-size:13px;color:#5d6670}')
R('ملخص الطلب${CUSTOMER?` · ${esc(CUSTOMER.name)} · <span dir="ltr">${esc(CUSTOMER.phone)}</span>`:""}','ملخص الطلب${CLIENT?` · ${esc(CLIENT.name)}${CLIENT.phone?` · <span dir="ltr">${esc(CLIENT.phone)}</span>`:""}`:""}')
R('(CUSTOMER?`${CUSTOMER.name} · `:"")+`${cart.length} منتج مختار`','(CLIENT?`${CLIENT.name} · `:"")+`${cart.length} منتج مختار`')
R('const who=CUSTOMER?CUSTOMER.name:""','const who=CLIENT?CLIENT.name:""');R('CUSTOMER?`بيت ${CUSTOMER.name}`:"بيتك"','CLIENT?`بيت ${CLIENT.name}`:"بيتك"')
R('if(cart.length>1){const c=coverPage()','if(window._qtyOnly)pages=pages.slice(-1);else if(!window._quick&&(cart.length>1||CLIENT)){const c=coverPage()')
R('    for(let i=0;i<pages.length;i++){\n      const el=','    for(let i=0;i<pages.length;i++){try{window.__prog&&window.__prog(i+1,pages.length)}catch(e){}\n      const el=')
R('<span class="cE">${kick}</span><h2 dir="auto">','<span class="cE">${kick.replace(/^كتالوج( · )?/,"")}</span><h2 dir="auto">')
R('const pk=document.createElement("div");pk.id="pickCat"','window.__PCATS=PCATS;\nconst pk=document.createElement("div");pk.id="pickCat"')
R('function found(x,how){stop();if(!x.code&&x.raw){const m=match(x.raw);if(m)x=m}','function found(x,how){stop();if(!x.code&&x.raw){const m=match(x.raw);if(m)x=m}if(window.__scanCb){const f=window.__scanCb;window.__scanCb=null;return f(x)}')
i=s.index('function exportList(L){const list=L.map(itemFor);')
s=s[:i]+'function exportList(L){return openExport({items:L.map(itemFor).map(i=>({...i,qty:i.qty||1}))});'+s[i+len('function exportList(L){const list=L.map(itemFor);'):]
R('track("المساعد: تصدير "+L.length)}','}') if s.count('track("المساعد: تصدير "+L.length)}')==1 else None
# short splash, once per visit
R('?600:3600','?300:(()=>{try{if(sessionStorage.getItem("scc-in"))return 0;sessionStorage.setItem("scc-in","1")}catch(e){}return 1500})()');R('setTimeout(go,Math.max(500,min','setTimeout(go,Math.max(150,min')
R('window.__pause3d=false;clearTimeout(timer)','window.__pause3d=!document.getElementById("sh").hidden;clearTimeout(timer)') if 'function stop(){live=false;window.__pause3d=false;clearTimeout(timer)' in s else None
# devices without 3D support: everything except the 3D view keeps working
R('const renderer=new THREE.WebGLRenderer({antialias:true});','''let NO3D=false;const renderer=(()=>{try{return new THREE.WebGLRenderer({antialias:true})}catch(e){NO3D=true;
  THREE.PMREMGenerator=function(){return{fromScene:()=>({texture:null}),fromEquirectangular:()=>({texture:null}),dispose(){}}};
  return{domElement:document.createElement("canvas"),shadowMap:{},info:{render:{},memory:{}},capabilities:{getMaxAnisotropy:()=>1,isWebGL2:false,maxTextureSize:2048},setPixelRatio(){},getPixelRatio:()=>1,setSize(){},setClearColor(){},setAnimationLoop(){},render(){},setRenderTarget(){},getContext:()=>null,compile(){},dispose(){},getSize:v=>v}}})();''')
en={"الرئيسية":"Home","المنتجات":"Products","صمّم بيتك":"Design","المزيد":"More","وش تبي تسوي؟":"What would you like to do?","ابحث وحمّل المنتج مباشرة، أو جهّز كتالوج لعميلك":"Search and download a product, or prepare a catalog for your customer","جهّز كتالوج":"Prepare a catalog","اختر المنتجات وصدّر ملف باسم العميل":"Pick products and export a file in the customer's name","شوف البلاط والأدوات على المكان":"See tiles and fittings in place","المجموعات":"Collections","كل تصميم بكل مقاساته":"Every design in all its sizes","لصق أكواد":"Paste codes","الصق قائمة أكواد وتنضاف مرة وحدة":"Paste a list of codes to add them all","مواعيد الإنتاج":"Production dates","خطة إنتاج الشهر":"This month's production plan","اكتب وش تحتاج ويطلع لك الخيارات":"Type what you need and get options","آخر ملفاتي":"My recent files","عرض الكل":"View all","تعديل":"Edit","سكان":"Scan","تحميل":"Download","للسلة":"Cart","بالسلة":"In cart","تصفية":"Filter","أضف الكل":"Add all","إلغاء الكل":"Remove all","تصفية المنتجات":"Filter products","مسح":"Clear","تفاصيل المنتج":"Product details","نسخ الكود":"Copy code","تحميل المنتج PDF":"Download PDF","جدار":"Wall","هلا":"Hi","الداتا شيت فقط":"Datasheet only","الصورة فقط":"Photo only","شوفه على البيت":"View on the house","نفس التصميم بمقاسات ثانية":"Same design in other sizes","صدّر الملف":"Export file","معاينة":"Preview","عدّل الكميات إذا تبيها بالملف، وبعدها صدّر":"Adjust quantities if you want them in the file, then export","+ لصق أكواد":"+ Paste codes","+ منتجات":"+ Products","تفريغ السلة":"Empty cart","اضغط مرة ثانية للتأكيد":"Tap again to confirm","تصدير ملفات الشركة فقط":"Export company files only","ملفات الشركة":"Company files","الملف التعريفي والتأهيل المسبق":"Company profile and pre-qualification","بيانات الموظف":"Staff details","الملف لعميل؟ (اختياري)":"For a customer? (optional)","اسم العميل":"Customer name","جوال العميل":"Customer mobile","الموظف المسؤول بالملف:":"Responsible staff member:","تغيير":"Change","وش تبي بالملف؟":"What should the file include?","صور المنتجات ومواصفاتها":"Product photos and specs","الداتا شيت":"Datasheets","الداتا شيت الرسمية لكل منتج":"Official datasheet for each product","الكميات":"Quantities","جدول الكميات بآخر الملف":"Quantity table at the end","رتّب البلاط كمجموعات":"Group tiles by collection","كل تصميم بصفحتين مع كل مقاساته":"Two pages per design with all sizes","ملف التأهيل المسبق":"Pre-qualification file","السجلات والشهادات والاعتمادات والمشاريع":"Registrations, certificates, approvals, projects","الملف التعريفي للشركة":"Company profile","القوائم المالية":"Financial statements","لغة ملفات الشركة":"Company files language","جهّز الملف PDF":"Create PDF","الملف جاهز":"Your file is ready","أرسله واتساب":"Share","نزّله مرة ثانية":"Download again","محادثة العميل":"Customer chat","تسجيل دخول الموظف":"Staff sign in","اسم الموظف":"Staff name","دخول":"Continue","اسمك ورقمك يطلعون بالملفات كموظف مسؤول. اسم العميل تضيفه وقت التصدير":"Your name and number appear in files as the responsible staff member. Add the customer when exporting","أضف للسلة":"Add to cart","انضاف للسلة":"Added to cart","انحذف من السلة":"Removed from cart","جاري تجهيز ملف المنتج":"Preparing product file","اسم المنتج أو الكود أو المقاس":"Product name, code or size","الموظف المسؤول":"Responsible staff","الموظف المسؤول:":"Responsible staff:","العميل:":"Customer:","أرضيات داخلية":"Indoor floors","الشكل":"Look","البلاط":"Tiles","مكملات التركيب":"Installation accessories","القسم":"Category"}
import json,re
have=set(re.findall(r'"([^"]+)":',s[s.index('const D={'):s.index('const PH=[[')]))
R('const D={','const D={'+''.join(f'{json.dumps(k,ensure_ascii=False)}:{json.dumps(v,ensure_ascii=False)},' for k,v in en.items() if k not in have))
open('index.html','w',encoding='utf-8').write(s);print('index.html',len(s))

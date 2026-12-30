/* ================= new shell: home / products / design / cart / more ================= */
{
const $=id=>document.getElementById(id),mk=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const LS={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const I={home:'<path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',grid:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
 cube:'<path d="m12 3 8 4.5v9L12 21l-8-4.500v-9z"/><path d="m4 7.500 8 4.500 8-4.500M12 12v9"/>',cart:'<path d="M3 4h2.500l2 11h10l2-8H7"/><circle cx="9" cy="19" r="1.400"/><circle cx="16.500" cy="19" r="1.400"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
 search:'<circle cx="11" cy="11" r="6.500"/><path d="m16 16 4.500 4.500"/>',cam:'<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M8 8.500v7M11 8.500v7M13.500 8.500v7M16 8.500v7"/>',
 filter:'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',dl:'<path d="M12 4v11m0 0 4.500-4.500M12 15l-4.500-4.500M5 19h14"/>',plus:'<path d="M12 5v14M5 12h14"/>',check:'<path d="m5 12.500 4.500 4.500L19 7.500"/>',
 file:'<path d="M6 3h8l4 4v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 3v4h4M8.500 12h7M8.500 16h7"/>',img:'<rect x="4" y="5" width="16" height="14" rx="2"/><circle cx="9" cy="10" r="1.500"/><path d="m5 18 5-5 3 3 2.500-2.500L20 18"/>',cal:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',
 chat:'<path d="M4 5h16v11H9l-5 4z"/>',heart:'<path d="M12 20S4 15 4 9.300A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.300C20 15 12 20 12 20z"/>',clock:'<circle cx="12" cy="12" r="8"/><path d="M12 7.500V12l3 2"/>',list:'<path d="M9 6h11M9 12h11M9 18h11M4.500 6h.01M4.500 12h.01M4.500 18h.01"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4.500 20a7.500 7.500 0 0 1 15 0"/>',share:'<path d="M12 15V4m0 0L8 8m4-4 4 4M5 13v6a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-6"/>',eye:'<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>',house:'<path d="M4 20V9l8-5 8 5v11M4 20h16M9 20v-6h6v6"/>'};
const ic=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${I[n].replace(/(\d)\.(\d)00/g,"$1.$2")}</svg>`;
const nrm=t=>String(t||"").toLowerCase().replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[\s·×x*\-_,.]+/g," ").trim();
const idx=()=>window.__idx();
const key=x=>x.k==="stairs"?x.o.tread:String(x.code);
const itemKey=i=>String(i.code).split(" · ")[0];
const byCode=c=>idx().find(x=>key(x)===String(c)||String(x.code).split(" ").includes(String(c)));
const catKey=x=>x.k==="tile"?x.o.src:x.k==="cat"?x.o.cat:x.k;
/* one way to turn any product into a cart/export item */
function mkItem(x,q,zone){q=q||1;zone=zone||"كتالوج";
  if(x.k==="tile"){const t=x.o;return{code:t.code,name:t.name,color:"",thumb:t.thumb||(t._p&&t._p.thumb),tile:t,zone,qty:q,unit:"كرتون",sqmPer:parseFloat((t.pack||{}).sqm)||0,spec:tileSpec(t)}}
  if(x.k==="bathing"){const m=x.o,v=x.v||m.variants[0];return{code:v.code,name:v.name,color:"أبيض",thumb:m.img,photo:m.photo,sheet:"b"+m.id,dim:m.dim||null,zone,qty:q,unit:"قطعة",spec:[["المقاس",v.label]].concat(m.spec)}}
  if(x.k==="stairs"){const s=x.o;return{code:s.tread+" · "+s.riser,name:s.name+" · Stair Tread 32×120 + Riser 15×120",color:"",thumb:s.treads[0],photo:s.photo,_sheet:s.sheet,zone,qty:q,unit:"درجة"}}
  return catItem(x.o,q,zone)}
async function enrich(it){if(it.tile&&!it._en){const r=await pageImg(it.tile);it.photo=r.photo||it.photo;it._sheet=r.sheet;it._ds=await officialDS(it.tile);it._en=1}return it}
const sheetsOf=it=>{const off=it._ds&&it._ds.length?it._ds:(it.ds&&it.ds.length?it.ds:null);return dimP((off||[it._sheet||SHEETS[it.sheet]]).filter(Boolean),it.dim)};
const inC=k=>cart.findIndex(i=>itemKey(i)===k);

/* ---------- busy overlay ---------- */
const busy=mk("div");busy.id="busy";busy.hidden=true;busy.innerHTML='<div role="status"><span id="bzT"></span><progress id="bzP" max="1" value="0"></progress><small id="bzS"></small></div>';document.body.appendChild(busy);
const setBusy=t=>{busy.hidden=!t;if(t){$("bzT").textContent=t;$("bzP").removeAttribute("value");$("bzS").textContent=""}};
window.__prog=(i,n)=>{if(busy.hidden)return;$("bzP").value=i/n;$("bzS").textContent=`${i} / ${n}`};

/* ---------- build one PDF from what was ticked ---------- */
async function sheetsPdf(L){const seen=new Set();let pdf=null;for(const it of L){await enrich(it);for(const s of sheetsOf(it)){if(seen.has(s))continue;seen.add(s);let im;try{im=await loadImg(s)}catch(e){continue}
    const land=im.naturalWidth>im.naturalHeight*1.2,W=land?297:210,H=land?210:297,o=land?"landscape":"portrait";if(!pdf)pdf=new window.jspdf.jsPDF({orientation:o,unit:"mm",format:"a4"});else pdf.addPage("a4",o);
    const m=6,r=Math.min((W-2*m)/im.naturalWidth,(H-2*m)/im.naturalHeight),w=im.naturalWidth*r,h=im.naturalHeight*r;const c=document.createElement("canvas");c.width=im.naturalWidth;c.height=im.naturalHeight;const g=c.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0);
    pdf.addImage(c.toDataURL("image/jpeg",.92),"JPEG",(W-w)/2,(H-h)/2,w,h,undefined,"FAST")}}return pdf}
async function buildFile(items,o){if(!window.jspdf||!window.html2canvas)throw new Error("lib");
  const parts=[],saved=cart.splice(0,cart.length),prev=[window._catMode,window._noSheets,window._guide];
  try{const list=items.map(i=>({...i}));
    if(list.length&&(o.photos||o.qty)){cart.push(...list);await Promise.all(cart.map(enrich));window._catMode=!o.qty;window._noSheets=!o.sheets||!!o.col;window._quick=!!o.quick;window._guide=null;
      if(o.sheets&&o.qty&&cart.some(i=>i.tile))try{window._guide=(await getChunk("ds_0")).guide||null}catch(e){}
      if(o.col){const fam=list.filter(i=>i.tile&&famOf(i.tile)),rest=list.filter(i=>!(i.tile&&famOf(i.tile)));
        window._colMode=true;pages=buildPages();parts.push((await renderPagesPdf()).output("arraybuffer"));window._colMode=false;
        if(rest.length){cart.splice(0,cart.length,...rest);window._quick=window._catMode=true;pages=buildPages();parts.push((await renderPagesPdf()).output("arraybuffer"));window._quick=!!o.quick;window._catMode=!o.qty}
        if(o.sheets){const p=await sheetsPdf(list);if(p)parts.push(p.output("arraybuffer"))}
        if(o.qty){cart.splice(0,cart.length,...list);window._qtyOnly=true;parts.push((await renderPagesPdf()).output("arraybuffer"));window._qtyOnly=false}}
      else{pages=buildPages();parts.push((await renderPagesPdf()).output("arraybuffer"))}}
    else if(list.length&&o.sheets){const p=await sheetsPdf(list);if(p)parts.push(p.output("arraybuffer"))}
  }finally{window._colMode=false;window._qtyOnly=false;window._quick=false;cart.splice(0,cart.length,...saved);[window._catMode,window._noSheets,window._guide]=prev;try{renderCart()}catch(e){}}
  const get=async u=>{const r=await fetch(u);if(!r.ok)throw new Error(u);return r.arrayBuffer()};
  if(o.profile)parts.push(await get(DOCS.profile[o.lang||"ar"]));if(o.pq)parts.push(await get(DOCS.pq[o.lang||"ar"]));if(o.fin)for(const f of FIN)parts.push(await get(f));
  if(!parts.length)return null;return parts.length===1?new Blob(parts,{type:"application/pdf"}):mergePdfs(parts)}
const clean=s=>String(s).replace(/[\\/:*?"<>|]+/g," ").replace(/\s+/g," ").trim();
const mb=b=>b.size>1e6?(b.size/1048576).toFixed(1)+" MB":Math.round(b.size/1024)+" KB";
/* one tap: photo + specs + datasheet of one product */
async function quick(x,what){const it=mkItem(x),base=clean(`${it.name.replace(/^Ceramic (Wall|Floor) Tile /,"Ceramic Tile ")} ${itemKey(it)}`);setBusy("جاري تجهيز ملف المنتج…");let bl,nm;
  try{if(what==="img"){await enrich(it);const u=await hiURL((it.tile&&colRoom(it.tile))||it.photo||it.thumb);bl=await (await fetch(u)).blob();nm=base+(bl.type==="image/png"?".png":".jpg")}
    else{const c=CLIENT;CLIENT=null;try{bl=await buildFile([it],what==="ds"?{sheets:true}:{photos:true,sheets:true,quick:true})}finally{CLIENT=c}nm=(what==="ds"?"Datasheet ":"")+base+".pdf"}
    if(!bl){setBusy();say("ما في داتا شيت لهذا المنتج");return}
    setBusy();await saveBlob(bl,nm);done(bl,nm);try{track((what==="img"?"تحميل صورة: ":what==="ds"?"تحميل داتا شيت: ":"تحميل منتج: ")+it.code)}catch(e){}
  }catch(e){setBusy();console.error(e);say("ما قدرنا نجهز الملف، حاول مرة ثانية")}}

/* ---------- sheets ---------- */
function sheet(id,wide,title){let s=$(id);if(!s){s=mk("div","scrim");s.id=id;s.hidden=true;s.innerHTML=`<div class="sheet${wide?" wide":""}" role="dialog" aria-modal="true"><div class="hd"><h2></h2><button type="button" class="xb" aria-label="إغلاق">×</button></div><div class="bd"></div><div class="ft"></div></div>`;document.body.appendChild(s);
    s.addEventListener("click",e=>{if(e.target===s)closeSh()});s.querySelector(".xb").onclick=()=>closeSh()}
  s.querySelector("h2").textContent=title;s.querySelector(".sheet").setAttribute("aria-label",title);return{el:s,bd:s.querySelector(".bd"),ft:s.querySelector(".ft"),open(){const was=openS;openS.length&&openS.forEach(q=>q.hidden=true);if(!openS.includes(s)){openS=openS.concat(s);history.pushState({v:view,s:openS.length},"")}s.hidden=false;this.bd.scrollTop=0}}}
let openS=[];
function closeSh(){if(openS.length)history.back()}
addEventListener("keydown",e=>{if(e.key==="Escape"&&openS.length&&$("lightbox").hidden&&busy.hidden)closeSh()});
addEventListener("popstate",e=>{const n=(e.state&&e.state.s)||0;while(openS.length>n)openS.pop().hidden=true;if(openS.length)openS[openS.length-1].hidden=false;const v=(e.state&&e.state.v)||"home";if(v!==view)go(v,true)});

function done(bl,nm){const s=sheet("dnS",false,"الملف جاهز");let f=null;try{f=new File([bl],nm,{type:bl.type})}catch(e){}
  const can=!!(f&&navigator.canShare&&navigator.canShare({files:[f]}));
  s.bd.innerHTML=`<p class="lead" style="margin:0"><b dir="auto">${esc(nm)}</b><br><bdi dir="ltr">${mb(bl)}</bdi> · انحفظ بالتنزيلات</p>`;
  s.ft.innerHTML=`${can?`<button type="button" class="big p" data-a="sh">${ic("share")}أرسله واتساب</button>`:""}<button type="button" class="big${can?"":" p"}" data-a="dl">${ic("dl")}نزّله مرة ثانية</button>${CLIENT&&CLIENT.phone?`<a class="big" target="_blank" rel="noopener" href="https://wa.me/${CLIENT.phone.replace(/^0/,"966")}">${ic("chat")}محادثة العميل</a>`:""}`;
  s.ft.querySelector("[data-a=dl]").onclick=()=>saveBlob(bl,nm);const b=s.ft.querySelector("[data-a=sh]");if(b)b.onclick=()=>navigator.share({files:[f]}).catch(()=>{});s.open()}

/* ---------- product details ---------- */
async function detail(x){const it=mkItem(x),t=it.tile,s=sheet("dtS",true,"تفاصيل المنتج"),k=key(x);try{track("تفاصيل منتج: "+it.code)}catch(e){}
  const rows=(t?tileSpec(t):[].concat(it.spec||[],it.full||[])).filter(r=>r&&r[1]!=null&&r[1]!==""&&r[1]!=="-"&&r[1]!=="—");
  const sib=t?sibs(t):[];
  s.bd.innerHTML=`<div class="dt"><div><div class="gal2" id="dtG"><img alt="${esc(it.name)}" src="${it.photo||it.thumb}"></div></div>
   <div class="d2"><h2>${esc(it.name)}</h2><div class="cd2"><button type="button" id="dtC">نسخ الكود</button><span>${esc(String(it.code))}</span></div>
   ${sib.length>1?`<div class="fl">نفس التصميم بمقاسات ثانية</div><div class="fchips">${sib.map(q=>`<button type="button" data-c="${q.code}" aria-pressed="${q===t}"><bdi dir="ltr">${tSize(q)}</bdi>${q.app==="Wall"?" جدار":q.app==="Floor"?" أرضية":""}</button>`).join("")}</div>`:""}
   <table class="sp2">${rows.map(([a,b])=>`<tr><td>${esc(String(a))}</td><td><bdi>${esc(String(b))}</bdi></td></tr>`).join("")}</table></div><div id="dtD"></div></div>`;
  const foot=()=>{const on=inC(k)>=0;s.ft.innerHTML=`<button type="button" class="big p" data-a="q">${ic("dl")}تحميل المنتج PDF</button><button type="button" class="big" data-a="c">${ic(on?"check":"plus")}${on?"بالسلة":"أضف للسلة"}</button><div style="flex:1 0 100%;display:flex;gap:4px;justify-content:space-around;flex-wrap:wrap"><button type="button" class="lk" data-a="ds">الداتا شيت فقط</button><button type="button" class="lk" data-a="img">الصورة فقط</button>${x.k==="stairs"||x.k==="tile"||x.k==="bathing"||BCATS.some(b=>b[0]===catKey(x))||["basin"].includes(catKey(x))?'<button type="button" class="lk" data-a="3d">شوفه على البيت</button>':""}</div>`;
    const on2=(a,f)=>{const b=s.ft.querySelector(`[data-a="${a}"]`);if(b)b.onclick=f};
    on2("q",()=>quick(x));on2("ds",()=>quick(x,"ds"));on2("img",()=>quick(x,"img"));on2("c",()=>{toggle(x);foot()});
    on2("3d",()=>{openS.forEach(q=>q.hidden=true);openS=[];go("design");window.__open(x)})};foot();
  $("dtC").onclick=()=>{const c=String(it.code);(navigator.clipboard?navigator.clipboard.writeText(c):Promise.reject()).then(()=>say("انتسخ الكود"),()=>say(c))};
  s.bd.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{const y=byCode(b.dataset.c);if(y)detail(y)});
  if($("dtS").hidden)s.open();else s.bd.scrollTop=0;
  await enrich(it);if(!s.bd.querySelector("#dtG"))return;const G=t&&colImgs(t).length?colImgs(t).slice(0,2).map(a=>a[1]):[it.photo||it.thumb];
  const fc=t&&famOf(t)&&(famOf(t).fc||{})[t.code];if(fc)G.push(NC(fc));else if(t&&famOf(t)&&(famOf(t).im||{})[t.code]&&famOf(t).im[t.code].f)G.push(NC(famOf(t).im[t.code].f));
  const g=$("dtG");g.className="gal2"+(G.length>1?" multi":"");g.innerHTML=G.map((u,i)=>`<img alt="${esc(it.name)}" src="${u}"${t&&i<2&&G.length>1?' class="cv"':""}>`).join("");g.querySelectorAll("img").forEach(m=>m.onclick=()=>zoom(m.src,it.name));
  const D=sheetsOf(it);$("dtD").innerHTML=D.length?`<div class="fl">الداتا شيت (${D.length})</div><div class="dsr">${D.map((d,i)=>`<button type="button" data-z="${i}" aria-label="صفحة ${i+1}"><img alt="" src="${d}"></button>`).join("")}</div>`:"";
  $("dtD").querySelectorAll("button").forEach(b=>b.onclick=async()=>zoom(await hiURL(D[+b.dataset.z]),it.name))}
function toggle(x){const k=key(x),i=inC(k);if(i>=0){cart.splice(i,1);renderCart();say("انحذف من السلة")}else{cart.push(mkItem(x));renderCart();say("انضاف للسلة")}
  document.querySelectorAll(`.pc[data-k="${k}"]`).forEach(c=>paintCard(c,inC(k)>=0));fab()}

/* ---------- views ---------- */
const sh=mk("main");sh.id="sh";document.body.appendChild(sh);
const bn=mk("nav");bn.id="bn";bn.setAttribute("aria-label","القائمة الرئيسية");
bn.innerHTML=[["home","home","الرئيسية"],["products","grid","المنتجات"],["design","cube","صمّم بيتك"],["cart","cart","السلة"],["more","menu","المزيد"]].map(([v,i,l])=>`<button type="button" data-v="${v}">${ic(i)}<span>${l}</span>${v==="cart"?'<i class="bdg" id="bdg" style="font-style:normal" hidden></i>':""}</button>`).join("");document.body.appendChild(bn);
bn.querySelectorAll("button").forEach(b=>b.onclick=()=>go(b.dataset.v));
let view="";const st={cat:"cer",q:"",f:{}};
function go(v,back){if(v==="design"&&NO3D){say("جهازك ما يدعم العرض ثلاثي الأبعاد");if(view)return;v="home"}view=v;if(!back)history.pushState({v,s:0},"");if(!back){openS.forEach(q=>q.hidden=true);openS=[]}
  bn.querySelectorAll("button").forEach(b=>b.setAttribute("aria-current",String(b.dataset.v===(v==="collections"?"products":v))));
  sh.hidden=v==="design";window.__pause3d=v!=="design";sh.innerHTML="";sh.scrollTop=0;
  if(v!=="design")(({home:vHome,products:vProducts,cart:vCart,more:vMore,collections:vCols})[v]||vHome)()}
const act=(root,m)=>root.querySelectorAll("[data-a]").forEach(b=>{if(m[b.dataset.a])b.onclick=()=>m[b.dataset.a](b)});
const card=(a,i,t,d,p)=>`<button type="button" class="hc${p?" pri":""}" data-a="${a}"><span class="ic">${ic(i)}</span><span><b>${t}</b>${d?`<small>${d}</small>`:""}</span></button>`;
const sbar=()=>`<div class="sbar"><label class="in">${ic("search")}<input id="pq" type="search" autocomplete="off" enterkeyhint="search" placeholder="اسم المنتج أو الكود أو المقاس" aria-label="ابحث عن منتج"></label><button type="button" class="ib" data-a="scan" aria-label="صوّر الكود">${ic("cam")}<span class="t">سكان</span></button></div>`;
const scan=()=>{window.__scanCb=x=>{const y=x.k?x:byCode(x.code||x.raw);if(y)detail(y);else{st.q=x.raw||"";go("products");say("الكود غير موجود على الموقع حالياً")}};$("scanBtn").click()};
const wait=f=>{if(TILES.length&&COL)f();else{let n=0;const w=setInterval(()=>{if((TILES.length&&COL)||++n>80){clearInterval(w);f()}},150)}};

function vHome(){const F=LS.get("scc-files",[]);sh.innerHTML=`<div class="wrap"><h2>${CUSTOMER?`<span>هلا</span> <bdi>${esc(CUSTOMER.name.split(" ")[0])}</bdi>، <span>وش تبي تسوي؟</span>`:"وش تبي تسوي؟"}</h2><p class="lead">ابحث وحمّل المنتج مباشرة، أو جهّز كتالوج لعميلك.</p>${sbar()}
  <div class="home">${card("cat","file","جهّز كتالوج","اختر المنتجات وصدّر ملف باسم العميل",1)}${card("des","cube","صمّم بيتك","شوف البلاط والأدوات على المكان")}${card("cols","grid","المجموعات","كل تصميم بكل مقاساته")}${card("paste","list","لصق أكواد","الصق قائمة أكواد وتنضاف مرة وحدة")}${card("prod","cal","مواعيد الإنتاج","خطة إنتاج الشهر")}${card("ai","chat","المساعد الذكي","اكتب وش تحتاج ويطلع لك الخيارات")}</div>
  ${F.length?`<div class="sec"><span>آخر ملفاتي</span><button type="button" class="lk" data-a="files">عرض الكل</button></div><div id="fl"></div>`:""}</div>`;
  act(sh,{scan,cat:()=>go("products"),des:()=>go("design"),cols:()=>go("collections"),paste:pasteS,prod:()=>window.openPT(),ai:()=>window.openAssistant(),files:filesS});
  if(F.length)fileRows($("fl"),F.slice(0,3));
  const q=$("pq");q.onkeydown=e=>{if(e.key==="Enter"){st.q=q.value;go("products")}};q.oninput=()=>{if(q.value.trim().length>=2){st.q=q.value;go("products");const p=$("pq");p.focus();p.setSelectionRange(p.value.length,p.value.length)}}}

const uses=t=>(t.zones||[]).map(z=>({floor:"أرضيات داخلية",wall:"جدران",court:"أحواش",roof:"أسطح",pool:"مسابح",facade:"واجهات"})[z]);
const tSz=t=>`${Math.min(+t.w,+t.h)}×${Math.max(+t.w,+t.h)}`;
const FD=()=>["cer","por","fac"].includes(st.cat)?[["size","المقاس (سم)",x=>[tSz(x.o)]],["th","السماكة (سم)",x=>[String(x.o.t)]],["use","الاستخدام",x=>uses(x.o)],["look","الشكل",x=>{const f=famOf(x.o);return f?[LKA[f.k]||f.k]:[]}],["tone","اللون",x=>{const f=famOf(x.o);return f&&f.tn?[TNA[f.tn]||f.tn]:[]}]]:[["col","اللون",x=>x.o.color?[x.o.color]:[]]];
const pool=()=>{const w=nrm(st.q).split(" ").filter(Boolean);if(w.length){const S=x=>{const h=" "+nrm(x.name)+" "+x.q;return w.every(k=>h.includes(" "+k))?0:1};return idx().filter(x=>w.every(k=>(x.q+" "+nrm(x.name)).includes(k))).map((x,i)=>[S(x),i,x]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(a=>a[2])}return idx().filter(x=>catKey(x)===st.cat)};
window.__who=()=>{if(view==="home"||view==="more"){const v=view;go(v,true)}const e=document.querySelector("#exS .emp b");if(e&&!$("exS").hidden){e.textContent=CUSTOMER.name;e.nextElementSibling.textContent=CUSTOMER.phone}};
const filt=(L,skip)=>nrm(st.q)?L:L.filter(x=>FD().every(([k,,g])=>k===skip||!st.f[k]||!st.f[k].length||g(x).some(v=>st.f[k].includes(v))));
function cardSrc(x){if(x.k!=="tile")return[x.k==="cat"?(x.o.photo||x.o.img):x.k==="stairs"?x.o.photo:x.o.photo||x.o.img,""];const t=x.o,f=famOf(t);
  if(f){const p=f.l==="Porcelain",m=p?f.im[t.code]||{}:null;const face=p?m.f:(f.fc||{})[t.code];return[NC(p?(m.t||f.t||m.r):(f.t||f.r)),face?NC(face):t.thumb]}
  if(t.src==="fac")return[t._p.photo||t._p.thumb,""];return[`data/th/${t.tpf||t.src+"_"+t.page}.jpg`,t.tpf?"":t.thumb]}
function paintCard(c,on){c.classList.toggle("on",on);const b=c.querySelector(".ad");b.innerHTML=ic(on?"check":"plus")+`<span class="t2">${on?"بالسلة":"للسلة"}</span>`;b.setAttribute("aria-pressed",String(on));b.setAttribute("aria-label",on?"احذف من السلة":"أضف للسلة")}
function mkCard(x){const k=key(x),t=x.k==="tile"?x.o:null,[a,b]=cardSrc(x),c=mk("div","pc"+(t?" tile":"")+(t&&t.tpf&&!famOf(t)?" bk":""));c.dataset.k=k;
  const r=t?Math.max(+t.w,+t.h)/Math.min(+t.w,+t.h):1;
  c.innerHTML=`<button type="button" class="op"><span class="im"><img alt="" loading="lazy" src="${a||x.img}">${b?`<span class="fc" style="aspect-ratio:${r.toFixed(2)};background-image:url('${b}')"></span>`:""}${t?`<em>${tSz(t)}</em>`:""}</span><span class="tx"><b dir="auto">${esc(t?t.name:x.name)}</b><small>${esc(k)}</small></span></button><div class="pca"><button type="button" class="dl" aria-label="تحميل المنتج">${ic("dl")}تحميل</button><button type="button" class="ad"></button></div>`;
  c.querySelector(".op").onclick=()=>detail(x);c.querySelector(".dl").onclick=()=>quick(x);c.querySelector(".ad").onclick=()=>toggle(x);paintCard(c,inC(k)>=0);return c}
function fab(){const b=$("fab");if(b){b.hidden=!cart.length;b.innerHTML=`${cart.length} بالسلة · صدّر الملف`}}
function vProducts(){sh.innerHTML=`<div class="wrap"><div class="stick">${sbar()}<div class="crw" id="crw"><label class="dd"><select id="pc" aria-label="القسم"></select><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9.5 6 6 6-6"/></svg></label><button type="button" class="ib" id="pf">${ic("filter")}تصفية</button></div></div><div class="cnt"><span id="pn"></span><span><button type="button" class="lk" id="pa"></button></span></div><div class="pg" id="pg"></div><div class="more" id="pm"></div><button type="button" class="fab" id="fab" hidden></button></div>`;
  sh.querySelector(".sbar .ib").insertAdjacentHTML("beforebegin","");act(sh,{scan});$("fab").onclick=()=>go("cart");$("pf").onclick=filterS;$("pf").querySelector("svg").style.cssText="width:18px;height:18px;fill:none;stroke-width:1.8";
  const q=$("pq");q.value=st.q;let tm;q.oninput=()=>{clearTimeout(tm);tm=setTimeout(()=>{st.q=q.value;draw()},140)};
  let L=[],n=0;const pg=$("pg"),io=new IntersectionObserver(e=>{if(e[0].isIntersecting)add()},{root:sh,rootMargin:"600px"});
  const add=()=>{const f=document.createDocumentFragment();L.slice(n,n+24).forEach(x=>f.appendChild(mkCard(x)));n+=24;pg.appendChild(f);if(n>=L.length)io.disconnect()};
  const draw=()=>{if(!$("pg"))return;const s=!!nrm(st.q);
    $("crw").hidden=s;const cn={};idx().forEach(x=>{const k=catKey(x);cn[k]=(cn[k]||0)+1});
    const P=window.__PCATS,G=[["البلاط",["cer","por","fac","stairs"]],["الأدوات الصحية",["toilet","vanity","basin","bathing","mixer","shower","shattaf","mirror","acc","drain","fitting","kitchen"]],["السخانات",["heater"]]];const used=G.flatMap(g=>g[1]);G.push(["مكملات التركيب",P.map(p=>p[0]).filter(k=>!used.includes(k))]);
    $("pc").innerHTML=G.map(([l,K])=>{const o=K.map(k=>P.find(p=>p[0]===k)).filter(p=>p&&cn[p[0]]).map(([k,t])=>`<option value="${k}"${k===st.cat?" selected":""}>${t} (${cn[k]})</option>`).join("");return o?`<optgroup label="${l}">${o}</optgroup>`:""}).join("");
    $("pc").onchange=e=>{st.cat=e.target.value;st.f={};sh.scrollTop=0;draw()};
    L=filt(pool());n=0;pg.innerHTML="";const nf=Object.values(st.f).filter(a=>a&&a.length).length;$("pf").setAttribute("aria-pressed",String(!!nf));$("pf").lastChild.textContent=nf?`تصفية (${nf})`:"تصفية";
    $("pn").textContent=`${L.length} منتج`;const pa=$("pa"),all=L.length&&L.every(x=>inC(key(x))>=0);pa.hidden=!L.length||L.length>150;pa.textContent=all?"إلغاء الكل":"أضف الكل";
    pa.onclick=()=>{if(all)L.forEach(x=>{const i=inC(key(x));if(i>=0)cart.splice(i,1)});else L.forEach(x=>{if(inC(key(x))<0)cart.push(mkItem(x))});renderCart();draw()};
    if(!L.length)pg.innerHTML=`<div class="empty2" style="grid-column:1/-1">ما لقينا منتج بهذا الاسم أو الكود.<br>جرّب جزء من الكود أو المقاس فقط، مثل 60×120.</div>`;else{io.disconnect();add();io.observe($("pm"))}fab()};
  vProducts.draw=draw;$("pn").textContent="جاري التحميل…";wait(draw)}
function filterS(){const s=sheet("flS",false,"تصفية المنتجات");const nat=(a,b)=>{const g=v=>{const m=String(v).split("×").map(parseFloat);return m.length>1?m[0]*m[1]:m[0]};const x=g(a)-g(b);return isNaN(x)?String(a).localeCompare(String(b),"ar"):x};
  const dr=()=>{s.bd.innerHTML=FD().map(([k,l,g])=>{const v=[...new Set(filt(pool(),k).flatMap(g).filter(Boolean))].sort(nat);return v.length>1||(st.f[k]||[]).length?`<div class="fl">${l}</div><div class="fchips">${v.map(q=>`<button type="button" data-f="${k}" data-v="${esc(q)}" aria-pressed="${(st.f[k]||[]).includes(q)}"><bdi>${esc(q)}</bdi></button>`).join("")}</div>`:""}).join("")||'<p class="lead">ما في تصفية لهذا القسم.</p>';
    s.bd.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{const a=st.f[b.dataset.f]||(st.f[b.dataset.f]=[]),i=a.indexOf(b.dataset.v);i<0?a.push(b.dataset.v):a.splice(i,1);dr()});
    s.ft.innerHTML=`<button type="button" class="big p" data-a="ok">اعرض ${filt(pool()).length} منتج</button><button type="button" class="big" data-a="cl" style="flex:0 1 auto">مسح</button>`;act(s.ft,{ok:()=>{closeSh();vProducts.draw()},cl:()=>{st.f={};dr()}})};dr();s.open()}

function vCart(){const n=cart.length;sh.innerHTML=`<div class="wrap"><h2>السلة</h2><p class="lead">${n?"عدّل الكميات إذا تبيها بالملف، وبعدها صدّر.":""}</p>${n?`<div class="cartw"><div id="cl"></div><div class="bar2"><button type="button" class="big p" data-a="x">${ic("dl")}صدّر الملف</button><button type="button" class="big" data-a="pv" style="flex:0 1 auto">${ic("eye")}معاينة</button></div></div><div style="display:flex;justify-content:center;gap:14px;flex-wrap:wrap"><button type="button" class="lk" data-a="paste">+ لصق أكواد</button><button type="button" class="lk" data-a="add">+ منتجات</button><button type="button" class="lk" data-a="clr" style="color:#b42318">تفريغ السلة</button></div>`:`<div class="empty2">السلة فاضية.<br>أضف منتجات من صفحة المنتجات، أو الصق قائمة أكواد.</div><div class="bar2"><button type="button" class="big p" data-a="add">${ic("grid")}المنتجات</button><button type="button" class="big" data-a="paste">${ic("list")}لصق أكواد</button></div><div style="text-align:center;margin-top:12px"><button type="button" class="lk" data-a="x">تصدير ملفات الشركة فقط</button></div>`}</div>`;
  let arm=0;act(sh,{x:()=>exportS(),add:()=>go("products"),paste:pasteS,pv:()=>$("openCat").click(),clr:b=>{if(!arm){arm=1;b.textContent="اضغط مرة ثانية للتأكيد";setTimeout(()=>{arm=0;if(b.isConnected)b.textContent="تفريغ السلة"},3000);return}cart.splice(0,cart.length);renderCart()}});
  const cl=$("cl");if(cl)cart.forEach((it,i)=>{const r=mk("div","crow"+(it.tile?" tile":""));r.innerHTML=`<img alt="" src="${it.thumb}"><div><b dir="auto">${esc(it.name)}</b><small><bdi dir="ltr">${esc(String(it.code))}</bdi>${it.tile?` · <bdi dir="ltr">${tSize(it.tile)}</bdi>`:""}${it.color?" · "+esc(it.color):""}</small><div class="q"><div class="stepper"><button type="button" aria-label="أنقص">−</button><input type="number" inputmode="numeric" min="1" value="${it.qty}" aria-label="كمية ${esc(it.name)}"><button type="button" aria-label="زد">+</button></div><span class="u"></span></div></div><button type="button" class="xb" aria-label="حذف ${esc(it.name)}">×</button>`;
    const inp=r.querySelector("input"),u=()=>{r.querySelector(".u").textContent=it.unit+(it.sqmPer?` · ${fmt(it.qty*it.sqmPer,2)} م²`:"");persist()},[m,p]=r.querySelectorAll(".stepper button");
    m.onclick=()=>{it.qty=Math.max(1,it.qty-1);inp.value=it.qty;u()};p.onclick=()=>{it.qty++;inp.value=it.qty;u()};inp.onchange=()=>{const v=parseInt(inp.value,10);if(v>0)it.qty=v;inp.value=it.qty;u()};
    r.querySelector(".xb").onclick=()=>{cart.splice(i,1);renderCart()};r.querySelector("img").onclick=()=>{const x=byCode(itemKey(it));if(x)detail(x)};u();cl.appendChild(r)})}

function vMore(){sh.innerHTML=`<div class="wrap"><h2>المزيد</h2><p class="lead"></p><div class="ml">${card("files","clock","آخر ملفاتي")}${card("cols","grid","المجموعات")}${card("prod","cal","مواعيد الإنتاج")}${card("ai","chat","المساعد الذكي")}${card("fav","heart","المفضلة")}${card("paste","list","لصق أكواد")}${card("co","file","ملفات الشركة","الملف التعريفي والتأهيل المسبق")}${card("me","user","بيانات الموظف",CUSTOMER?`${esc(CUSTOMER.name)} · <bdi dir="ltr">${CUSTOMER.phone}</bdi>`:"")}</div></div>`;
  act(sh,{files:filesS,cols:()=>go("collections"),prod:()=>window.openPT(),ai:()=>window.openAssistant(),fav:()=>$("favBtn").click(),paste:pasteS,co:()=>exportS({company:1}),me:openGate})}
function vCols(){sh.innerHTML='<iframe id="colF" title="المجموعات" src="collections.html"></iframe>';$("colF").onload=e=>{try{const d=e.target.contentDocument;const c=d.createElement("style");c.textContent="a.back,#slb{display:none!important}a.home{pointer-events:none}";d.head.appendChild(c);e.target.contentWindow.addSL=(f,i)=>{const x=byCode(i.code);if(!x)return say("هذا المنتج غير متاح للإضافة حالياً");if(inC(key(x))>=0)return say("موجود بالسلة");cart.push(mkItem(x));renderCart();say("انضاف للسلة")}}catch(_){}}}

/* ---------- paste codes ---------- */
function pasteS(){const s=sheet("psS",false,"لصق أكواد");s.bd.innerHTML='<label class="fld">الصق الأكواد من إيميل أو واتساب أو إكسل، بأي ترتيب<textarea id="psT" dir="ltr" placeholder="110136280700904&#10;130031380075200"></textarea></label><p class="err2" id="psE" aria-live="polite"></p>';
  s.ft.innerHTML=`<button type="button" class="big p" data-a="ok">أضف للسلة</button>`;act(s.ft,{ok:()=>{const tx=$("psT").value.replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)),C=[...new Set(tx.match(/\d{8,16}/g)||[])];if(!C.length){$("psE").textContent="الصق كود واحد على الأقل.";return}
    let a=0;const no=[];C.forEach(c=>{const x=byCode(c.replace(/^0+/,""))||byCode(c);if(!x)no.push(c);else if(inC(key(x))<0){cart.push(mkItem(x));a++}});renderCart();
    if(no.length){$("psT").value=no.join("\n");$("psE").textContent=`انضاف ${a} منتج. هذي الأكواد مو موجودة على الموقع (${no.length}):`}else{closeSh();setTimeout(()=>{go("cart");say(`انضاف ${a} منتج للسلة`)},60)}}});s.open()}

/* ---------- export ---------- */
const phoneOk=v=>{let p=String(v||"").replace(/[\s\-()]/g,"").replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/^(\+|00)?966/,"0");if(/^5\d{8}$/.test(p))p="0"+p;return/^05\d{8}$/.test(p)?p:null};
function exportS(o){o=o||{};const items=o.items||(o.company?[]:cart.slice()),has=items.length>0,fam=items.some(i=>i.tile&&famOf(i.tile)),s=sheet("exS",false,has?"تصدير الملف":"ملفات الشركة"),d=o.opts||{photos:true,sheets:false,qty:items.some(i=>i.qty>1)};
  const c=o.client||CLIENT||{};
  const op=(k,t,h,on)=>`<label class="opt"><input type="checkbox" data-o="${k}"${on?" checked":""}><span><b>${t}</b><small>${h}</small></span></label>`;
  s.bd.innerHTML=`${has?`<div class="fl" style="margin-top:4px">الملف لعميل؟ (اختياري)</div><div class="two"><label class="fld">اسم العميل<input id="exN" maxlength="60" autocomplete="off" value="${esc(c.name||"")}"></label><label class="fld">جوال العميل<input id="exP" type="tel" inputmode="tel" dir="ltr" autocomplete="off" placeholder="05XXXXXXXX" value="${esc(c.phone||"")}"></label></div>`:""}<p class="emp">الموظف المسؤول بالملف: <b>${CUSTOMER?esc(CUSTOMER.name):"—"}</b> <bdi dir="ltr">${CUSTOMER?CUSTOMER.phone:""}</bdi> <button type="button" class="lk" data-a="me" style="padding:0 4px">تغيير</button></p>
  <div class="fl">وش تبي بالملف؟</div>${has?op("photos","صور المنتجات ومواصفاتها",`${items.length} منتج`,d.photos)+op("sheets","الداتا شيت","الداتا شيت الرسمية لكل منتج",d.sheets)+op("qty","الكميات","جدول الكميات بآخر الملف",d.qty)+(fam?op("col","رتّب البلاط كمجموعات","كل تصميم بصفحتين مع كل مقاساته",d.col):""):""}${op("pq","ملف التأهيل المسبق","السجلات والشهادات والاعتمادات والمشاريع",d.pq)}${op("profile","الملف التعريفي للشركة","Company Profile",d.profile)}
  <div id="exL" hidden>${op("fin","القوائم المالية","2025 · 2024 وملخص 2023",d.fin)}<div class="fl">لغة ملفات الشركة</div><div class="fchips"><button type="button" data-l="ar" aria-pressed="${d.lang!=="en"}">عربي</button><button type="button" data-l="en" aria-pressed="${d.lang==="en"}">English</button></div></div><p class="err2" id="exE" aria-live="polite"></p>`;
  const ck=k=>{const e=s.bd.querySelector(`[data-o=${k}]`);return!!(e&&e.checked)},syn=()=>{$("exL").hidden=!(ck("pq")||ck("profile"));$("exE").textContent=""};s.bd.querySelectorAll("[data-o]").forEach(e=>e.onchange=syn);syn();
  s.bd.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>s.bd.querySelectorAll("[data-l]").forEach(q=>q.setAttribute("aria-pressed",String(q===b))));
  if($("exP"))$("exP").oninput=()=>$("exE").textContent="";
  act(s.bd,{me:openGate});s.ft.innerHTML=`<button type="button" class="big p" data-a="go">${ic("dl")}جهّز الملف PDF</button>`;
  act(s.ft,{go:async()=>{const opt={};["photos","sheets","qty","col","pq","profile","fin"].forEach(k=>opt[k]=ck(k));if(!(opt.pq||opt.profile))opt.fin=false;if(opt.col)opt.photos=true;opt.lang=(s.bd.querySelector("[data-l][aria-pressed=true]")||{dataset:{l:"ar"}}).dataset.l;
    if(!["photos","sheets","qty","pq","profile"].some(k=>opt[k])){$("exE").textContent="اختر شي واحد على الأقل.";return}
    let cl=null;if(has){const n=$("exN").value.trim(),pv=$("exP").value.trim(),p=pv?phoneOk(pv):"";if(pv&&!p){$("exE").textContent="رقم جوال العميل لازم يكون 10 أرقام ويبدأ بـ 05.";$("exP").focus();return}if(p&&!n){$("exE").textContent="اكتب اسم العميل مع رقمه.";$("exN").focus();return}if(n)cl={name:n,phone:p}}
    CLIENT=cl;await runExport(items,opt,cl)}});s.open()}
async function runExport(items,opt,cl){setBusy(items.length>12?"جاري تجهيز الملف، قد ياخذ دقيقة…":"جاري تجهيز الملف…");
  try{const bl=await buildFile(items,opt);setBusy();if(!bl){say("ما في داتا شيت رسمية للمنتجات المختارة");return}
    const T=!items.length?(opt.pq?"التأهيل المسبق":"الملف التعريفي"):opt.photos?(opt.sheets&&opt.qty?"Material Submittal":"كتالوج"):opt.sheets?"داتا شيت":"كميات",nm=clean(`${T} ${cl?cl.name:"الخزف السعودي"}`)+".pdf";
    if(items.length){const F=LS.get("scc-files",[]);F.unshift({d:Date.now(),n:nm,cl,o:opt,i:items.map(i=>[itemKey(i),i.qty,i.zone])});LS.set("scc-files",F.slice(0,20))}
    await saveBlob(bl,nm);try{track(`تصدير ${T}${cl?` · العميل: ${cl.name} ${cl.phone||""}`:""}`)}catch(e){}
    openS.forEach(q=>q.hidden=true);const n=openS.length;openS=[];if(n)history.replaceState({v:view,s:0},"");done(bl,nm)}
  catch(e){setBusy();console.error(e);say("ما قدرنا نجهز الملف، حاول مرة ثانية")}}
/* the assistant and the preview use the same export sheet */
openExport=ctx=>exportS(ctx&&ctx.items?{items:ctx.items}:{});

/* ---------- my last files ---------- */
const revive=f=>f.i.map(([c,q,z])=>{const x=byCode(c);return x&&mkItem(x,q,z)}).filter(Boolean);
function fileRows(host,F){host.innerHTML="";F.forEach(f=>{const r=mk("div","crow");r.style.gridTemplateColumns="minmax(0,1fr) auto";r.innerHTML=`<div><b dir="auto">${esc(f.cl?f.cl.name:f.n.replace(/\.pdf$/,""))}</b><small>${f.i.length} منتج · <bdi dir="ltr">${new Date(f.d).toLocaleDateString("en-GB")}</bdi></small></div><div style="display:flex;gap:6px"><button type="button" class="ib" style="height:42px" data-a="ed">تعديل</button><button type="button" class="ib" style="height:42px;min-width:42px" data-a="dl" aria-label="تنزيل">${ic("dl")}</button></div>`;
    r.querySelector("svg").style.cssText="width:19px;height:19px;fill:none;stroke-width:1.9";
    act(r,{ed:()=>wait(()=>{if(cart.length){const o=LS.get("scc-files",[]),cur=JSON.stringify(cart.map(i=>[itemKey(i),i.qty,i.zone]));if(!o.some(q=>JSON.stringify(q.i)===cur)){o.unshift({d:Date.now(),n:"سلة محفوظة",cl:null,o:null,i:JSON.parse(cur)});LS.set("scc-files",o.slice(0,20))}}
      cart.splice(0,cart.length,...revive(f));CLIENT=f.cl||null;renderCart();go("cart")}),dl:()=>wait(()=>exportS({items:revive(f),client:f.cl||{},opts:f.o||undefined}))});host.appendChild(r)})}
function filesS(){const s=sheet("fiS",false,"آخر ملفاتي"),F=LS.get("scc-files",[]);s.ft.innerHTML="";s.ft.style.display="none";if(F.length)fileRows(s.bd,F);else s.bd.innerHTML='<div class="empty2">ما في ملفات محفوظة لسه.<br>كل ملف تصدّره ينحفظ هنا على جهازك.</div>';s.open()}

/* ---------- cart stays after refresh ---------- */
let rest=false;
function persist(){if(rest)LS.set("scc-cart",{i:cart.map(i=>[itemKey(i),i.qty,i.zone]),c:CLIENT})}
const _rc=renderCart;renderCart=function(){_rc();const n=cart.length,b=$("bdg");b.hidden=!n;b.textContent=n;if(busy.hidden){persist();if(view==="cart"){const y=sh.scrollTop;vCart();sh.scrollTop=y}}fab()};
wait(()=>{const c=LS.get("scc-cart",null);if(c&&c.i&&!cart.length&&!/[#&]s=/.test(location.hash)){cart.push(...revive(c));CLIENT=c.c||null}rest=true;renderCart()});

/* ---------- start ---------- */
const hd=document.querySelector("header.top"),mh=()=>document.documentElement.style.setProperty("--hh",hd.offsetHeight+"px");new ResizeObserver(mh).observe(hd);mh();
window.openSearch=()=>go("products");window.openPicker=()=>go("products");
history.replaceState({v:"home",s:0},"");go(/[#&]s=/.test(location.hash)?"design":"home",true);
}

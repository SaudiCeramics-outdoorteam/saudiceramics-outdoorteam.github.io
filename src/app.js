/* ================= new shell: home / products / design / cart / more ================= */
{
const $=id=>document.getElementById(id),mk=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const LS={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const I={phone:'<path d="M6 3.500h3l1.500 4.500-2 1.500a12 12 0 0 0 6 6l1.500-2 4.500 1.500v3a2 2 0 0 1-2 2A15.500 15.500 0 0 1 4 5.500a2 2 0 0 1 2-2z"/>',pin:'<path d="M12 21s-6.500-6-6.500-11a6.500 6.500 0 0 1 13 0c0 5-6.500 11-6.500 11z"/><circle cx="12" cy="10" r="2.500"/>',users:'<circle cx="9" cy="8.500" r="3.500"/><path d="M2.500 19.500a6.500 6.500 0 0 1 13 0M15.500 5.300a3.500 3.500 0 0 1 0 6.400M18 14.300a6.500 6.500 0 0 1 3.500 5.200"/>',home:'<path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',grid:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
 cube:'<path d="m12 3 8 4.5v9L12 21l-8-4.500v-9z"/><path d="m4 7.500 8 4.500 8-4.500M12 12v9"/>',cart:'<path d="M3 4h2.500l2 11h10l2-8H7"/><circle cx="9" cy="19" r="1.400"/><circle cx="16.500" cy="19" r="1.400"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
 size:'<rect x="3.5" y="3.5" width="17" height="17" rx="1.500"/><path d="M3.500 14h6.500v6.500"/>',search:'<circle cx="11" cy="11" r="6.500"/><path d="m16 16 4.500 4.500"/>',cam2:'<path d="M4 8h3l1.500-2.500h7L17 8h3a1 1 0 0 1 1 1v9.500a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.500" r="3.500"/>',cam:'<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M8 8.500v7M11 8.500v7M13.500 8.500v7M16 8.500v7"/>',
 filter:'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',dl:'<path d="M12 4v11m0 0 4.500-4.500M12 15l-4.500-4.500M5 19h14"/>',plus:'<path d="M12 5v14M5 12h14"/>',check:'<path d="m5 12.500 4.500 4.500L19 7.500"/>',
 file:'<path d="M6 3h8l4 4v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 3v4h4M8.500 12h7M8.500 16h7"/>',img:'<rect x="4" y="5" width="16" height="14" rx="2"/><circle cx="9" cy="10" r="1.500"/><path d="m5 18 5-5 3 3 2.500-2.500L20 18"/>',cal:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',
 chat:'<path d="M4 5h16v11H9l-5 4z"/>',heart:'<path d="M12 20S4 15 4 9.300A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.300C20 15 12 20 12 20z"/>',clock:'<circle cx="12" cy="12" r="8"/><path d="M12 7.500V12l3 2"/>',list:'<path d="M9 6h11M9 12h11M9 18h11M4.500 6h.01M4.500 12h.01M4.500 18h.01"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4.500 20a7.500 7.500 0 0 1 15 0"/>',share:'<path d="M12 15V4m0 0L8 8m4-4 4 4M5 13v6a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-6"/>',eye:'<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>',brief:'<rect x="3.5" y="8" width="17" height="12" rx="2"/><path d="M9 8V6a1.5 1.5 0 0 1 1.5-1.5h3A1.500 1.500 0 0 1 15 6v2M3.5 13h17"/>',house:'<path d="M4 20V9l8-5 8 5v11M4 20h16M9 20v-6h6v6"/>'};
const ic=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${I[n].replace(/(\d)\.(\d)00/g,"$1.$2")}</svg>`;
const nrm=t=>String(t||"").toLowerCase().replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[\s·×x*\-_,.]+/g," ").trim();
const idx=()=>window.__idx();
const key=x=>x.k==="stairs"?x.o.tread:String(x.code);
const itemKey=i=>String(i.code).split(" · ")[0];
const byCode=c=>idx().find(x=>key(x)===String(c)||String(x.code).split(" ").includes(String(c))||x.o&&x.o.old===String(c));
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
    if(list.length&&(o.photos||o.qty)){cart.push(...list);await Promise.all(cart.map(enrich));window._catMode=!o.qty;window._noSheets=!o.sheets||!!o.col;window._quick=!!o.quick;window._big=list.length>60;window._sheets=!!o.sheets&&!o.col;window._guide=null;
      if(o.sheets&&o.qty&&cart.some(i=>i.tile))try{window._guide=(await getChunk("ds_0")).guide||null}catch(e){}
      if(o.col){const fam=list.filter(i=>i.tile&&famOf(i.tile)),rest=list.filter(i=>!(i.tile&&famOf(i.tile)));
        window._colMode=true;pages=buildPages();parts.push((await renderPagesPdf()).output("arraybuffer"));window._colMode=false;
        if(rest.length){cart.splice(0,cart.length,...rest);window._quick=window._catMode=true;pages=buildPages();parts.push((await renderPagesPdf()).output("arraybuffer"));window._quick=!!o.quick;window._catMode=!o.qty}
        if(o.sheets){const p=await sheetsPdf(list);if(p)parts.push(p.output("arraybuffer"))}
        if(o.qty){cart.splice(0,cart.length,...list);window._qtyOnly=true;parts.push((await renderPagesPdf()).output("arraybuffer"));window._qtyOnly=false}}
      else{pages=buildPages();parts.push((await renderPagesPdf()).output("arraybuffer"))}}
    else if(list.length&&o.sheets){const p=await sheetsPdf(list);if(p)parts.push(p.output("arraybuffer"))}
  }finally{window._colMode=false;window._qtyOnly=false;window._quick=false;window._big=false;cart.splice(0,cart.length,...saved);[window._catMode,window._noSheets,window._guide]=prev;try{renderCart()}catch(e){}}
  const get=async u=>{const r=await fetch(u);if(!r.ok)throw new Error(u);return r.arrayBuffer()};
  if(o.profile)parts.push(await get(DOCS.profile[o.lang||"ar"]));if(o.pq)parts.push(await get(DOCS.pq[o.lang||"ar"]));if(o.fin)for(const f of FIN)parts.push(await get(f));
  if(!parts.length)return null;return parts.length===1?new Blob(parts,{type:"application/pdf"}):mergePdfs(parts)}
const clean=s=>String(s).replace(/[\\/:*?"<>|]+/g," ").replace(/\s+/g," ").trim();
const mb=b=>b.size>1e6?(b.size/1048576).toFixed(1)+" MB":Math.round(b.size/1024)+" KB";
/* catalogue in sections: contents, then for every size a title page, its products and its datasheet */
function secOf(it){const t=it.tile;if(t){const fc=isFac({k:"tile",o:t}),ty=t.src==="cer"?"سيراميك":fc?"بورسلان واجهات":"بورسلان";return{k:`0${t.src==="cer"?1:fc?3:2}|${String(Math.round(t.w*t.h)).padStart(6,"0")}|${tSz(t)}|${t.t}`,t:tSz(t),u:"سم",ty,th:t.t,tile:t}}
  const x=byCode(itemKey(it));for(let g=0;g<GR.length;g++)for(let i=0;i<GR[g].s.length;i++){const s=GR[g].s[i];if(x&&s[0]!=="سبارك هيت"&&s[1](x))return{k:`${g+1}|${String(i).padStart(2,"0")}`,t:s[0],ty:GR[g].t}}return{k:"9",t:"منتجات",ty:""}}
const sheetPg=(src,h,n)=>`<div class="sheetp"><div class="sheethead"><span class="eyebrow">Official Datasheet · الداتا شيت الرسمية${n||""}</span><b dir="auto">${esc(h)}</b></div><div class="sheetimg"><img alt="" src="${src}"></div></div>`;
window.__sections=()=>{const M=new Map();cart.forEach(it=>{const s=secOf(it);if(!M.has(s.k))M.set(s.k,Object.assign(s,{L:[]}));M.get(s.k).L.push(it)});const S=[...M.values()].sort((a,c)=>a.k<c.k?-1:1);
  cart.splice(0,cart.length,...S.flatMap(s=>s.L));const many=S.length>1,out=[],seen=new Set();let n=0;
  const nm2=s=>s.tile?`${s.t} سم · سماكة ${s.th} سم`:s.t;
  S.forEach((s,si)=>{s.pg=out.length;if(many)out.push(()=>divPage(s,si,S.length));
    /* the rule: a product, then its own datasheet, then the next product. Only a very large tile file (over 60) keeps one datasheet per size */
    const grp=window._big&&!!s.tile;s.L.forEach(it=>{const i=n++;out.push(()=>proPage(it,i));(it.feat||[]).forEach(d=>out.push(()=>`<div class="sheetp"><div class="sheethead"><span class="eyebrow">Features · المزايا</span><b dir="ltr">${esc(it.name)}</b></div><div class="sheetimg"><img alt="" src="${d}"></div></div>`));
      if(window._sheets&&!grp){const D=sheetsOf(it);D.forEach((d,k)=>out.push(()=>sheetPg(d,it.name,D.length>1?` (${k+1}/${D.length})`:"")))}});
    if(window._sheets&&grp){const D=[];s.L.forEach(it=>sheetsOf(it).forEach(d=>{if(!seen.has(d)){seen.add(d);D.push(d)}}));D.forEach((d,i)=>out.push(()=>sheetPg(d,`${s.ty} ${nm2(s)}`,D.length>1?` (${i+1}/${D.length})`:"")))}});
  const per=many?(S.length<10?1:1+Math.ceil((S.length-9)/15)):0,front=many?per:(cart.length>1||CLIENT?1:0);S.forEach(s=>s.pg+=front+1);
  const F=many?Array.from({length:per},(_,p)=>contPage(p?S.slice(9+(p-1)*15,9+p*15):S.slice(0,9),p,per,S,nm2)):front?[coverPage()].filter(Boolean):[];
  if(!many&&front&&!F.length)S.forEach(s=>s.pg--);
  const R=F.concat(out.map(f=>f()));if(!window._catMode){const pm=window._pdfMode;window._pdfMode=false;try{const A=buildPages();if(window._guide)R.push(...A.filter(h=>h.includes("Tiles Installation Guide")));R.push(A[A.length-1])}finally{window._pdfMode=pm}}
  return R};
/* which part of a room photo to keep when it is cropped: the floor for floor tiles; old page photos carry a sample at the bottom */
const focY=(t,im)=>!t||!im?.5:t.src==="cer"&&!colRoom(t)?1:im.naturalWidth/im.naturalHeight<1.2&&(t.zones||[]).some(z=>["floor","court","roof","pool"].includes(z))?.68:.5;window.__focY=focY;
const cnt=n=>`${n} منتج`;
function contPage(P,p,per,S,nm2){const h=p?null:(cart.find(i=>i._hero&&!i._white&&i.tile)||cart.find(i=>i._hero&&!i._white));const ar=h?h._hero.naturalHeight/h._hero.naturalWidth:0;
  return `<div class="prodp xpg">${h?phBox(h._hero,`width:794px;height:${P.length>6?300:Math.min(400,Math.round(794*ar))}px`,h.tile?{fy:focY(h.tile,h._hero)}:{contain:1}):""}<div class="xbt" style="gap:12px"><span class="cE">الخزف السعودي · Saudi Ceramics</span><h1 class="ctH">${p?"محتويات الكتالوج (تابع)":window._sheets?"كتالوج المنتجات والمواصفات":"كتالوج المنتجات"}</h1>
  ${p?"":`<div class="xcu" style="margin:0">${CLIENT?`<div><small>العميل</small><b>${esc(CLIENT.name)}</b>${CLIENT.phone?`<bdi dir="ltr">${esc(CLIENT.phone)}</bdi>`:""}</div>`:""}<div><small>التاريخ</small><b dir="ltr">${new Date().toLocaleDateString("en-GB")}</b></div><div><small>الموظف المسؤول</small><b>${CUSTOMER?esc(CUSTOMER.name):""}</b>${CUSTOMER?`<bdi dir="ltr">${esc(CUSTOMER.phone)}</bdi>`:""}</div></div>`}
  <table class="ctT"><tr><th></th><th>محتويات الكتالوج</th><th>النوع</th><th>العدد</th><th>الصفحة</th></tr>${P.map((s,i)=>{const t=s.tile,m=t?Math.max(+t.w,+t.h):0,k=34/Math.max(m,60);return `<tr><td>${t?`<i style="width:${Math.max(5,Math.min(+t.w,+t.h)*k).toFixed(1)}px;height:${Math.max(5,m*k).toFixed(1)}px"></i>`:""}</td><td><b>${t?`<bdi dir="ltr">${s.t}</bdi> سم`:esc(s.t)}</b>${t?`<small>سماكة ${s.th} سم</small>`:""}</td><td>${esc(s.ty)}</td><td>${cnt(s.L.length)}</td><td class="pn">${s.pg}</td></tr>`}).join("")}</table></div></div>`}
function divPage(s,i,n){const t=s.tile,H=s.L.find(q=>q._hero&&!q._white)||null,im=H&&H._hero,p=t&&t.pack||{};
  const facts=t?[["المقاس",`${s.t} سم`],["السماكة",`${s.th} سم`],["النوع",s.ty],["عدد التصاميم",s.L.length],["قطع بالكرتون",p.pcs],["م² بالكرتون",p.sqm],["كغ بالكرتون",p.kg]].filter(f=>f[1]):[["القسم",s.ty],["عدد المنتجات",s.L.length]];
  let F="";if(t){const r=Math.max(+t.w,+t.h)/Math.min(+t.w,+t.h),w=112,h=w/r,L=s.L.filter(q=>q._faces&&q._faces[0]).slice(0,r>2.5?18:12);F=`<div class="dvF">${L.map(q=>phBox(q._faces[0],`width:${w}px;height:${h.toFixed(1)}px`,{rot:r>1.05,line:1})).join("")}</div>`}
  else{const L=s.L.filter(q=>q._hero).slice(0,6);F=`<div class="dvF">${L.map(q=>{const a=q._hero.naturalWidth/q._hero.naturalHeight,h=108;return phBox(q._hero,`width:${(h*Math.min(a,1.1)).toFixed(1)}px;height:${h}px`,{line:1})}).join("")}</div>`}
  return `<div class="prodp xpg dvP">${im?phBox(im,`width:794px;height:430px${t?"":";background:#fff"}`,t?{fy:focY(t,im)}:im.naturalWidth/im.naturalHeight>1.2?{}:{contain:1}):""}<div class="xbt" style="justify-content:center"><div class="xrw"><div class="xhd"><span class="cE">${esc(s.ty)}</span><h1 class="dvH">${t?`<bdi dir="ltr">${s.t}</bdi> <small>سم</small>`:esc(s.t)}</h1>${t?`<div class="dvS">سماكة ${s.th} سم</div>`:""}</div><div class="xno">${String(i+1).padStart(2,"0")}</div></div>${specRows(facts,"two")}${F}</div></div>`}
window.__pno=(el,i,n)=>{const b=el.querySelector(".pbar");if(b)b.insertAdjacentHTML("beforeend",`<span class="pgn" dir="ltr">${i} / ${n}</span>`)};
/* one tap: photo + specs + datasheet of one product */
async function quick(x,what){const it=mkItem(x),base=clean(`${it.name.replace(/^Ceramic (Wall|Floor) Tile /,"Ceramic Tile ")} ${itemKey(it)}`);setBusy("جاري تجهيز ملف المنتج…");let bl,nm;
  try{if(what==="face"){bl=await (await fetch(faceU(it.tile))).blob();nm=base+" tile.jpg"}
    else if(what==="img"){await enrich(it);const u=await hiURL((it.tile&&(colRoom(it.tile)||it.tile.src==="fac"&&facRoom(it.tile)))||it.photo||it.thumb);bl=await (await fetch(u)).blob();nm=base+(bl.type==="image/png"?".png":".jpg")}
    else{const c=CLIENT;CLIENT=null;try{bl=await buildFile([it],what==="ds"?{sheets:true}:{photos:true,sheets:true,quick:true})}finally{CLIENT=c}nm=(what==="ds"?"Datasheet ":"")+base+".pdf"}
    if(!bl){setBusy();say("ما في داتا شيت لهذا المنتج");return}
    setBusy();await saveBlob(bl,nm);done(bl,nm);try{track((what==="img"||what==="face"?"تحميل صورة: ":what==="ds"?"تحميل داتا شيت: ":"تحميل منتج: ")+it.code)}catch(e){}
  }catch(e){setBusy();console.error(e);say("ما قدرنا نجهز الملف، حاول مرة ثانية")}}

/* ---------- sheets ---------- */
function sheet(id,wide,title){let s=$(id);if(!s){s=mk("div","scrim");s.id=id;s.hidden=true;s.innerHTML=`<div class="sheet${wide?" wide":""}" role="dialog" aria-modal="true"><div class="hd"><h2></h2><button type="button" class="xb" aria-label="إغلاق">×</button></div><div class="bd"></div><div class="ft"></div></div>`;document.body.appendChild(s);
    s.addEventListener("click",e=>{if(e.target===s)closeSh()});s.querySelector(".xb").onclick=()=>closeSh()}
  s.querySelector("h2").textContent=title;s.querySelector(".sheet").setAttribute("aria-label",title);return{el:s,bd:s.querySelector(".bd"),ft:s.querySelector(".ft"),open(){const was=openS;openS.length&&openS.forEach(q=>q.hidden=true);if(!openS.includes(s)){openS=openS.concat(s);history.pushState({v:view,s:openS.length,g:st.g,b:st.s},"")}s.hidden=false;this.bd.scrollTop=0}}}
let openS=[];
function closeSh(){if(openS.length)history.back()}
addEventListener("keydown",e=>{if(e.key==="Escape"&&openS.length&&$("lightbox").hidden&&busy.hidden)closeSh()});
addEventListener("popstate",e=>{const n=(e.state&&e.state.s)||0;while(openS.length>n)openS.pop().hidden=true;if(openS.length)openS[openS.length-1].hidden=false;const v=(e.state&&e.state.v)||"home";const G=(e.state&&e.state.g)||null,B=e.state&&e.state.b!=null?e.state.b:null;if(v==="products"&&(G!==st.g||B!==st.s)){nav(G,B,true)}else if(v!==view)go(v,true)});

function done(L,nm){if(!Array.isArray(L))L=[[L,nm]];const s=sheet("dnS",false,L.length>1?"الملفات جاهزة":"الملف جاهز"),many=L.length>1;let F=[];try{F=L.map(([b,n])=>new File([b],n,{type:b.type}))}catch(e){}
  const can=!!(F.length&&navigator.canShare&&navigator.canShare({files:F}));
  s.bd.innerHTML=L.map(([b,n],i)=>`<div class="frow"><span><b dir="auto">${esc(n)}</b><small><bdi dir="ltr">${mb(b)}</bdi></small></span><button type="button" class="ib" data-i="${i}">${ic("dl")}<span class="t">تنزيل</span></button></div>`).join("")+`<p class="lead" style="margin:8px 0 0">${many&&matchMedia("(pointer:coarse)").matches?"اضغط تنزيل على كل ملف.":"إذا ما نزل الملف، اضغط تنزيل."}</p>`;
  s.bd.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>saveBlob(...L[+b.dataset.i]));
  s.ft.innerHTML=`${can?`<button type="button" class="big p" data-a="sh">${ic("share")}<span>أرسله واتساب</span></button>`:""}${CLIENT&&CLIENT.phone?`<a class="big" target="_blank" rel="noopener" href="https://wa.me/${CLIENT.phone.replace(/^0/,"966")}">${ic("chat")}<span>محادثة العميل</span></a>`:""}`;s.ft.style.display=s.ft.innerHTML?"":"none";
  const b=s.ft.querySelector("[data-a=sh]");if(b)b.onclick=()=>navigator.share({files:F}).catch(()=>{});s.open()}

/* ---------- product details ---------- */
let hdP=null;
/* the tile on its own: best local file, and the shop's 1000 px photo where there is one */
let FC={};fetch("data/faces.json?v=10").then(r=>r.json()).then(o=>{FC=o;if(view==="products"&&faceV&&$("pg"))vProducts.draw()}).catch(()=>{});
let faceV=LS.get("scc-face",0);
const RM2=new Set(["110101655900916", "110158112401416", "110158122401416", "110126082501516", "110138911701016", "110126072501516", "110139002401416", "110139012401416", "110126062501516", "110101640700916"]);const FAL={"110101625900916":4,"110101635900916":4,"110101620700916":4,"110159455900916":12,"110159465900916":12,"110159535900916":12,"110159545900916":12,"110159475900916":12,"110159485900916":12,"110159452501016":12,"110159532501016":12,"110159472501016":12,"110159432501016":12,"110159435900916":12,"110159445900916":12,"110159512501016":12,"110159515900916":12,"110159525900916":12,"110159552501016":12,"110159555900916":12,"110159565900916":12};const faceU=t=>FC[t.code]?NC(FC[t.code]):t.thumb;window.__faceU=faceU;const facRoom=t=>`data/nc/${t.code}_room.jpg`;window.__facRoom=facRoom;
async function faceHd(t){const m=await (hdP=hdP||fetch("data/shop.json?v=3").then(r=>r.json()).catch(()=>({})));if(m[t.code]==null)return"";const h=new Image(),u=`https://shop.saudiceramics.com/media/catalog/product/${t.code[0]}/${t.code[1]}/${t.old||t.code}${m[t.code]}.jpg`;return new Promise(r=>{h.onload=()=>r(h.naturalWidth>500?u:"");h.onerror=()=>r("");h.src=u})}
async function detail(x){const it=mkItem(x),t=it.tile,s=sheet("dtS",true,"تفاصيل المنتج"),k=key(x);try{track("تفاصيل منتج: "+it.code)}catch(e){}
  const rows=(t?tileSpec(t):[].concat(it.spec||[],it.full||[])).filter(r=>r&&r[1]!=null&&r[1]!==""&&r[1]!=="-"&&r[1]!=="—");
  const sib=t?sibs(t):[];
  s.bd.innerHTML=`<div class="dt"><div><div class="gal2" id="dtG"><img alt="${esc(it.name)}" src="${it.photo||it.thumb}"></div></div>
   <div class="d2"><h2>${esc(it.name)}</h2><div class="cd2"><button type="button" id="dtC">نسخ الكود</button><span>${esc(String(it.code))}</span></div>
   ${sib.length>1?`<div class="fl">نفس التصميم بمقاسات ثانية</div><div class="fchips">${sib.map(q=>`<button type="button" data-c="${q.code}" aria-pressed="${q===t}"><bdi dir="ltr">${tSize(q)}</bdi>${q.app==="Wall"?" جدار":q.app==="Floor"?" أرضية":""}</button>`).join("")}</div>`:""}
   <table class="sp2">${rows.map(([a,b])=>`<tr><td>${esc(String(a))}</td><td><bdi>${esc(String(b))}</bdi></td></tr>`).join("")}</table></div><div id="dtD"></div></div>`;
  const foot=()=>{const on=inC(k)>=0;s.ft.innerHTML=`<button type="button" class="big p" data-a="q">${ic("dl")}تحميل المنتج PDF</button><button type="button" class="big" data-a="c">${ic(on?"check":"plus")}${on?"بالسلة":"أضف للسلة"}</button><div style="flex:1 0 100%;display:flex;gap:4px;justify-content:space-around;flex-wrap:wrap"><button type="button" class="lk" data-a="ds">الداتا شيت فقط</button>${t?`<button type="button" class="lk" data-a="face">صورة البلاطة</button>`:""}<button type="button" class="lk" data-a="img">${t?"صورة المكان":"الصورة فقط"}</button>${x.k==="stairs"||x.k==="tile"||x.k==="bathing"||BCATS.some(b=>b[0]===catKey(x))||["basin"].includes(catKey(x))?'<button type="button" class="lk" data-a="3d">شوفه على البيت</button>':""}</div>`;
    const on2=(a,f)=>{const b=s.ft.querySelector(`[data-a="${a}"]`);if(b)b.onclick=f};
    on2("q",()=>quick(x));on2("ds",()=>quick(x,"ds"));on2("img",()=>quick(x,"img"));on2("face",()=>quick(x,"face"));on2("c",()=>{toggle(x);foot()});
    on2("3d",()=>{openS.forEach(q=>q.hidden=true);openS=[];go("design");window.__open(x)})};foot();
  $("dtC").onclick=()=>{const c=String(it.code);(navigator.clipboard?navigator.clipboard.writeText(c):Promise.reject()).then(()=>say("انتسخ الكود"),()=>say(c))};
  s.bd.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{const y=byCode(b.dataset.c);if(y)detail(y)});
  if($("dtS").hidden)s.open();else s.bd.scrollTop=0;
  await enrich(it);if(!s.bd.querySelector("#dtG"))return;const P=t?colImgs(t):[],G=t?[["بالمكان",(P[0]||[])[1]||(t.src==="fac"?facRoom(t):it.photo)||it.thumb,"cv"],["البلاطة",faceU(t),"fce"],...(P[1]&&P[1][0]==="عن قرب"?[["عن قرب",P[1][1],"cv"]]:[]),...(RM2.has(t.code)?[["المكان عن قرب",`data/nc/rm_${t.code}.jpg`,"cv"]]:[]),...(FAL[t.code]?[["كل الأوجه",`data/nc/pa_${t.code}.jpg`,"fce"]]:[])]:[["",it.photo||it.thumb,""]];
  const g=$("dtG");g.className="dtg";let cur=t&&faceV?1:0;
  const pic=()=>{const[,u,c]=G[cur];g.innerHTML=`<button type="button" class="dtm ${c}" aria-label="تكبير الصورة"><img alt="${esc(it.name)}" src="${u}"><span class="zl">${ic("search")||""}كبّر الصورة</span></button>${G.length>1?`<div class="dth">${G.map(([l,v,c2],i)=>`<button type="button" data-p="${i}" aria-pressed="${i===cur}"><i class="${c2}"><img alt="" src="${v}"></i><span>${l}</span></button>`).join("")}</div>`:""}`;
    {const im=g.querySelector(".dtm.fce img");if(im){const fit=()=>{const m=Math.max(im.naturalWidth,im.naturalHeight);im.style.maxWidth=im.style.maxHeight=m<600?Math.round(m*.8)+"px":""};im.complete&&im.naturalWidth?fit():im.onload=fit}}g.querySelector(".dtm").onclick=()=>zoom(G[cur][1],it.name);g.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{cur=+b.dataset.p;pic()})};pic();
  if(t)faceHd(t).then(u=>{if(u&&g.isConnected){G[1][1]=u;pic()}});
  const D=sheetsOf(it);const dm=new Set((it.dim||[]).map(String)),isD=(d,i)=>dm.size&&(dm.has(String(d))||(D.length>dm.size&&i>=1&&i<=dm.size&&![...dm].some(q=>D.includes(q)))),row=(t,F)=>F.length?`<div class="fl">${t}</div><div class="dsr">${F.map(([d,i])=>`<button type="button" data-z="${i}" aria-label="${t} ${i+1}"><img alt="" src="${d}"></button>`).join("")}</div>`:"",E=D.map((d,i)=>[d,i]);
  $("dtD").innerHTML=row("صورة المقاسات",E.filter(e=>isD(...e)))+row(`الداتا شيت (${E.filter(e=>!isD(...e)).length})`,E.filter(e=>!isD(...e)));
  $("dtD").querySelectorAll("button").forEach(b=>b.onclick=async()=>zoom(await hiURL(D[+b.dataset.z]),it.name))}
function toggle(x){const k=key(x),i=inC(k);if(i>=0){cart.splice(i,1);renderCart();say("انحذف من السلة")}else{cart.push(mkItem(x));renderCart();say("انضاف للسلة")}
  fab()}

/* ---------- views ---------- */
const sh=mk("main");sh.id="sh";document.body.appendChild(sh);
const bn=mk("nav");bn.id="bn";bn.setAttribute("aria-label","القائمة الرئيسية");
bn.innerHTML=[["home","home","الرئيسية"],["products","grid","المنتجات"],["design","cube","صمّم بيتك"],["cart","cart","السلة"],["crm","users","CRM"],["more","menu","المزيد"]].map(([v,i,l])=>`<button type="button" data-v="${v}">${ic(i)}<span>${l}</span>${v==="cart"?'<i class="bdg" id="bdg" style="font-style:normal" hidden></i>':""}</button>`).join("");document.body.appendChild(bn);
bn.querySelectorAll("button").forEach(b=>b.onclick=()=>go(b.dataset.v));
const SEL=new Map();
let view="";const st={g:null,s:null,q:"",f:{}};
/* product groups, the way the company shop arranges them */
const nm=x=>x.name+" "+((x.o.spec||[]).map(a=>a[1]).join(" ")),ck=(...k)=>x=>k.includes(catKey(x)),zn=z=>x=>x.k==="tile"&&(x.o.zones||[]).includes(z),both=(a,r)=>x=>a(x)&&r.test(nm(x)),nt=(a,r)=>x=>a(x)&&!r.test(nm(x)),nN=(a,r)=>x=>a(x)&&r.test(x.name);
/* façade porcelain: 60×120 and 40×80 at 2 cm */
const isFac=x=>x.k==="tile"&&(x.o.src==="fac"||x.o.src==="por"&&(x.o.zones||[]).includes("facade"));
const GR=[
 {k:"tiles",t:"البلاط",d:"أرضيات، جدران، بورسلان، خارجي",s:[["أرضيات داخلية",zn("floor")],["جدران الحمام والمطبخ",zn("wall")],["بلاط سيراميك",ck("cer")],["بلاط بورسلان",x=>ck("por")(x)&&!isFac(x)],["بلاط خارجي",x=>zn("court")(x)||zn("roof")(x)],["بورسلان واجهات",x=>isFac(x)],["بلاط الأسطح",x=>x.k==="tile"&&x.o.app==="Roof"],["بلاط المسابح",zn("pool")],["بلاط الدرج",ck("stairs")],["الترويبة والغراء",ck("tile")],["بروفايلات",ck("profile")],["كل السيراميك والبورسلان",x=>x.k==="tile"]],p:[["حسب النوع",[11,2,3]],["حسب المكان",[0,1,4,5,7,8]],["مواد التركيب",[9,10]]]},
 {k:"san",t:"الأدوات الصحية",d:"كراسي، مغاسل، بانيو",s:[["كراسي معلقة",x=>ck("toilet")(x)&&/Wall Hung|معلق/i.test(x.name)&&!/مبولة/.test(x.name)],["كراسي أرضية",x=>ck("toilet")(x)&&!/Wall Hung|معلق|مبولة|عربي|احتياجات|Smart/i.test(x.name)],["كراسي ذكية",nN(ck("toilet"),/Smart/i)],["كراسي عربية",nN(ck("toilet"),/عربي/)],["مباول",nN(ck("toilet"),/مبولة/)],["مغاسل معلقة",x=>ck("basin")(x)&&/معلقة|Wall Hung/i.test(x.name)&&!/احتياجات/.test(x.name)],["مغاسل فوق وتحت الرف",nN(ck("basin"),/فوق الرف|تحت الرف/)],["مغاسل بقاعدة",x=>ck("basin")(x)&&!/معلقة|Wall Hung|فوق الرف|تحت الرف|احتياجات/i.test(x.name)],["مغاسل بدولاب",ck("vanity")],["ذوي الاحتياجات الخاصة",nN(ck("toilet","basin"),/احتياجات/)],["بانيو",nN(ck("bathing"),/Bathtub/i)],["أحواض قدم",nN(ck("bathing"),/Shower Tray/i)],["خزانات وصمامات طرد",nN(ck("fitting"),/RAPID|ماكينة|طرد|خزان/)]]},
 {k:"mix",t:"الخلاطات",d:"للمغاسل، الدش، البانيو والمطبخ",s:[["خلاطات مغاسل",ck("mixer")],["خلاطات دش وبانيو",nN(ck("shower"),/Bath Mixer|خلاط/i)],["أعمدة دش",nN(ck("shower"),/Shower Column|بانل/i)],["خلاطات مطبخ",nN(ck("kitchen"),/خلاط/)],["شطافات",ck("shattaf")],["أذرع ورؤوس دش",nN(ck("fitting"),/Shower|رأس دش/i)],["محابس زاوية",nN(ck("fitting"),/Angle Valve|محبس/i)]]},
 {k:"heat",t:"السخانات",d:"كهربائية، فورية، مركزية وشمسية",s:[["سخانات عمودية",x=>ck("heater")(x)&&(/Vertical|SLIM/i.test(x.name)||/عمودي/.test(nm(x)))&&!/فوري|مركزي|المغسلة|سبارك/.test(nm(x))],["سخانات أفقية",x=>ck("heater")(x)&&(/Horizontal/i.test(x.name)||/أفقي/.test(nm(x)))],["سخانات صغيرة",nN(ck("heater"),/QUAD|Sink|المغسلة/i)],["سخانات فورية",nN(ck("heater"),/فوري/)],["سخانات مركزية",nN(ck("heater"),/مركزي/)],["سخانات شمسية",nN(ck("heater"),/شمسي/)],["سبارك هيت",both(ck("heater"),/سبارك|Spark/i)]]},
 {k:"bath",t:"مستلزمات الحمام",d:"إكسسوارات، مرايا، صفايات",s:[["أطقم إكسسوارات",nN(ck("acc"),/BR Acc/i)],["مرايا الحمام",ck("mirror")],["حوامل وعلاقات",x=>ck("acc")(x)&&/حامل|علاقة|صحن/.test(x.name)&&!/مقبض/.test(x.name)],["موزعات ومجففات",nN(ck("acc"),/موزع|مجفف/)],["مقابض أمان وكراسي استحمام",nN(ck("acc"),/مقبض|كرسي/)],["صفايات مربعة",nt(ck("drain"),/خطية/)],["صفايات خطية",nN(ck("drain"),/خطية/)],["قواطع شاور",nN(ck("shower"),/قاطع/)],["سيفونات ووصلات",nN(ck("fitting"),/سيفون (P|قارورة)|وصلة كوع/)],["أحواض مطبخ",nN(ck("kitchen"),/حوض/)]]}];
GR[1].p=[["كراسي",[0,1,2,3,4,9,12]],["مغاسل",[5,6,7,8]],["بانيو ودش",[10,11]]];GR[4].p=[["إكسسوارات ومرايا",[0,1,2,3,4]],["صفايات ووصلات",[5,6,8]],["شاور ومطبخ",[7,9]]];
/* the types of a category in their order, under small headings */
const parts=g=>g.p||[["",g.s.map((_,i)=>i)]];
const gOf=k=>GR.find(g=>g.k===k),inG=(g,s)=>idx().filter(x=>s==null||s<0?g.s.some(q=>q[1](x)):g.s[s][1](x));
window.__gaps=()=>idx().filter(x=>!GR.some(g=>g.s.some(q=>q[1](x)))).map(x=>catKey(x)+": "+x.name);
function nav(g,s,back){st.g=g;st.s=s;st.f={};st.q="";go("products",back,1)}
function go(v,back,keep){if(v==="products"&&!keep&&!back&&!st.q){st.g=st.s=null;st.f={}}if(v==="design"&&NO3D){say("جهازك ما يدعم العرض ثلاثي الأبعاد");if(view)return;v="home"}view=v;if(!back)history.pushState({v,s:0,g:st.g,b:st.s},"");if(!back){openS.forEach(q=>q.hidden=true);openS=[]}
  bn.querySelectorAll("button").forEach(b=>b.setAttribute("aria-current",String(b.dataset.v===(v==="collections"?"products":v))));
  sh.hidden=v==="design";window.__pause3d=v!=="design";sh.innerHTML="";sh.scrollTop=0;
  if(v!=="design")(({home:vHome,products:vProducts,cart:vCart,more:vMore,collections:vCols,crm:vCrm,client:vClient})[v]||vHome)()}
const act=(root,m)=>root.querySelectorAll("[data-a]").forEach(b=>{if(m[b.dataset.a])b.onclick=()=>m[b.dataset.a](b)});
const card=(a,i,t,d,p)=>`<button type="button" class="hc${p?" pri":""}" data-a="${a}"><span class="ic">${ic(i)}</span><span><b>${t}</b>${d?`<small>${d}</small>`:""}</span></button>`;
const sbar=()=>`<div class="sbar"><label class="in">${ic("search")}<input id="pq" type="search" autocomplete="off" enterkeyhint="search" placeholder="اسم المنتج أو الكود أو المقاس" aria-label="ابحث عن منتج"></label><button type="button" class="ib" data-a="pic" aria-label="ابحث بصورة البلاطة" title="ابحث بصورة البلاطة">${ic("cam2")}<span class="t">صورة</span></button><button type="button" class="ib" data-a="scan" aria-label="صوّر الكود">${ic("cam")}<span class="t">سكان</span></button></div>`;
const scan=()=>{window.__scanCb=x=>{const y=x.k?x:byCode(x.code||x.raw);if(y)detail(y);else{st.q=x.raw||"";go("products");say("الكود غير موجود على الموقع حالياً")}};$("scanBtn").click()};
const wait=f=>{if(TILES.length&&COL)f();else{let n=0;const w=setInterval(()=>{if((TILES.length&&COL)||++n>80){clearInterval(w);f()}},150)}};


/* ---------- find a tile by photo: a small vision model runs in the browser (nothing is uploaded) and ranks our tiles by look ---------- */
const ORT="https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/";
let tmP=null;
const addJs=u=>new Promise((ok,no)=>{const e=document.createElement("script");e.src=u;e.onload=ok;e.onerror=no;document.head.appendChild(e)});
const tmLoad=()=>tmP||(tmP=(async()=>{await addJs(ORT+"ort.wasm.min.js");ort.env.wasm.wasmPaths=ORT;ort.env.wasm.numThreads=1;
  const[m,j]=await Promise.all([fetch("data/tilematch.onnx?v=1").then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}),fetch("data/tilematch.json?v=5").then(r=>r.json())]);
  const s=await ort.InferenceSession.create(m,{executionProviders:["wasm"]}),b=atob(j.e),e=new Int8Array(b.length);for(let i=0;i<b.length;i++)e[i]=b.charCodeAt(i);
  return{s,c:j.c,n:j.n,d:j.d,g:j.g||[],e}})().catch(e=>{tmP=null;throw e}));
/* crop -> 224×224, halving in steps so fine veins are averaged and not skipped */
function tmPix(im,r){let w=Math.max(1,Math.round(r[2])),h=Math.max(1,Math.round(r[3])),c=document.createElement("canvas");const k=Math.min(1,1792/Math.max(w,h));c.width=Math.max(1,w*k|0);c.height=Math.max(1,h*k|0);let g=c.getContext("2d");g.imageSmoothingQuality="high";g.drawImage(im,r[0],r[1],r[2],r[3],0,0,c.width,c.height);
  while(c.width>448||c.height>448){const d=document.createElement("canvas");d.width=c.width>448?c.width>>1:c.width;d.height=c.height>448?c.height>>1:c.height;g=d.getContext("2d");g.imageSmoothingQuality="high";g.drawImage(c,0,0,d.width,d.height);c=d}
  const d=document.createElement("canvas");d.width=d.height=224;g=d.getContext("2d",{willReadFrequently:true});g.imageSmoothingQuality="high";g.drawImage(c,0,0,224,224);return g.getImageData(0,0,224,224).data}
async function tmFind(im,r){const M=await tmLoad(),N=224*224,D=M.d,[X,Y,W,H]=r;let lum=0;
  /* the whole frame, its middle, and its four quarters: a grout line or a plant in one part does not spoil the rest */
  const V=[r,[X+W*.2,Y+H*.2,W*.6,H*.6],[X,Y,W/2,H/2],[X+W/2,Y,W/2,H/2],[X,Y+H/2,W/2,H/2],[X+W/2,Y+H/2,W/2,H/2]],Z=[];
  for(let q=0;q<V.length;q++){const p=tmPix(im,V[q]),x=new Float32Array(N*6);
    for(let i=0;i<N;i++){const y=i/224|0,u=i%224,k=u*224+(223-y);for(let c=0;c<3;c++){const v=p[i*4+c]/255;x[c*N+i]=v;x[(3+c)*N+k]=v;if(!q)lum+=v}}
    const o=(await M.s.run({x:new ort.Tensor("float32",x,[2,3,224,224])})).z.data,z=new Float32Array(D);let n=0;for(let i=0;i<D;i++){z[i]=o[i]+o[D+i];n+=z[i]*z[i]}n=Math.sqrt(n);for(let i=0;i<D;i++)z[i]/=n;Z.push(z);await new Promise(k=>setTimeout(k))}
  const R=[];let a=0;M.c.forEach((c,i)=>{let one=-1,mx=-1;for(let k=0;k<M.n[i];k++,a++){const f=a*D;let l=0;for(let t=0;t<D;t++)l+=M.e[f+t]**2;l=Math.sqrt(l);Z.forEach((z,q)=>{let s=0;for(let t=0;t<D;t++)s+=M.e[f+t]*z[t];s/=l;if(!q&&s>one)one=s;if(s>mx)mx=s})}R.push([c,(one+mx)/2])});
  return{g:M.g,L:R.sort((p,q)=>q[1]-p[1]),lum:lum/(N*3)}}
window.__tmFind=tmFind;
/* first guess for the frame: grow from the middle of the photo while the colour stays the same (a grout line is stepped over) */
function tmBox(im){const k=120/Math.max(im.naturalWidth,im.naturalHeight),W=Math.max(8,im.naturalWidth*k|0),H=Math.max(8,im.naturalHeight*k|0),c=document.createElement("canvas");c.width=W;c.height=H;const g=c.getContext("2d",{willReadFrequently:true});g.imageSmoothingQuality="high";g.drawImage(im,0,0,W,H);const p=g.getImageData(0,0,W,H).data;
  const av=(x0,y0,x1,y1)=>{let r=0,G=0,b=0,n=0;for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const i=(y*W+x)*4;r+=p[i];G+=p[i+1];b+=p[i+2];n++}return[r/n,G/n,b/n]};
  let wl=0,wr=W,wt=0,wo=H;{const wh=(x0,y0,x1,y1)=>{let n=0,k=0;for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const i=(y*W+x)*4;k++;if(p[i]>250&&p[i+1]>250&&p[i+2]>250)n++}return n>=k*.96};
    while(wl<W/2&&wh(wl,0,wl+1,H))wl++;while(wr>W/2&&wh(wr-1,0,wr,H))wr--;while(wt<H/2&&wh(wl,wt,wr,wt+1))wt++;while(wo>H/2&&wh(wl,wo-1,wr,wo))wo--;
    if(wr-wl<W*.2||wo-wt<H*.2){wl=wt=0;wr=W;wo=H}}
  const cw=wr-wl,ch=wo-wt;let l=wl+cw*.42|0,r=wl+cw*.58|0,t=wt+ch*.42|0,o=wt+ch*.58|0;const m0=av(l,t,r,o),far=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),on=[1,1,1,1];
  const strip=(d,j)=>d===0?(l-j<wl?null:av(l-j,t,l-j+1,o)):d===1?(r+j>wr?null:av(r+j-1,t,r+j,o)):d===2?(t-j<wt?null:av(l,t-j,r,t-j+1)):(o+j>wo?null:av(l,o+j-1,r,o+j));
  while(on.some(Boolean))for(let d=0;d<4;d++){if(!on[d])continue;let j=1;for(;j<=4;j++){const q=strip(d,j);if(!q){j=9;break}if(far(q,m0)<30)break}if(j>4){on[d]=0;continue}if(d===0)l-=j;else if(d===1)r+=j;else if(d===2)t-=j;else o+=j}
  const px=(r-l)*.05,py=(o-t)*.05;let B=[(l+px)/W,(t+py)/H,(r-l-2*px)/W,(o-t-2*py)/H];return B[2]<.14*cw/W||B[3]<.1*ch/H?[(wl+cw*.25)/W,(wt+ch*.25)/H,cw*.5/W,ch*.5/H]:B}
function photoS(){const s=sheet("imS",true,"ابحث بصورة البلاطة"),co=matchMedia("(pointer:coarse)").matches;SEL.clear();
  setTimeout(()=>tmLoad().catch(()=>{}),50);
  s.bd.innerHTML=`<p class="lead" id="imT" style="margin-top:0">صوّر البلاطة أو ارفع صورتها، ونطلع لك كودها أو أقرب البدائل من بلاطنا، حتى لو كانت من شركة ثانية.</p>
   <div class="imb">${co?`<button type="button" class="big p" data-a="cam">${ic("cam2")}<span>صوّر البلاطة</span></button>`:""}<button type="button" class="big${co?"":" p"}" data-a="up">${ic("img")}<span>ارفع صورة</span></button></div>
   <input type="file" accept="image/*" capture="environment" id="imC" hidden><input type="file" accept="image/*" id="imU" hidden>
   <div id="imW" hidden><div class="imv"><img id="imI" alt="الصورة المرفوعة"><div class="imf" id="imF"><i data-h="nw"></i><i data-h="ne"></i><i data-h="sw"></i><i data-h="se"></i></div></div><p class="imn">حرّك الإطار وخله على البلاطة بس، بدون أثاث أو ظل.</p></div>
   <div id="imX" aria-live="polite"></div>`;
  s.ft.style.display="none";
  const I=$("imI"),F=$("imF"),X=$("imX");let B=[.15,.15,.7,.7],run=0,res=null,flt={k:"",z:""},url="",tm=null;
  const put=()=>{F.style.left=B[0]*100+"%";F.style.top=B[1]*100+"%";F.style.width=B[2]*100+"%";F.style.height=B[3]*100+"%"};
  const xOf=c=>idx().find(x=>x.k==="tile"&&x.o.code===c),grp=x=>/^Ceramic .*Tile/i.test(x.name)?x.o.code:x.name;
  const draw=()=>{if(!res)return;const all=res.L.map(([c,v])=>[xOf(c),v]).filter(a=>a[0]),kd=x=>x.o.src==="cer"?"cer":"por";
    const Z=[...new Set(all.filter(([x])=>!flt.k||kd(x)===flt.k).map(([x])=>tSz(x.o)))].sort((a,b)=>parseFloat(a)-parseFloat(b)||parseFloat(a.split("×")[1])-parseFloat(b.split("×")[1]));if(flt.z&&!Z.includes(flt.z))flt.z="";
    const seen=new Set(),L=[];for(const[x,v]of all){if(flt.k&&kd(x)!==flt.k||flt.z&&tSz(x.o)!==flt.z)continue;const g=grp(x);if(seen.has(g))continue;seen.add(g);L.push([x,v]);if(L.length>=12)break}
    const top=all[0][1],t0=L[0]&&L[0][0].o,mates=t0&&L[0][1]>=.5?[...new Set([...(res.g.find(g=>g.includes(t0.code))||[]),...sibs(t0).map(q=>q.code)])].filter(c=>c!==t0.code).map(xOf).filter(Boolean).slice(0,8):[];
    X.innerHTML=`<div class="imr"><b>${top>=.78?"أول النتائج غالباً هي نفسها":"أقرب الخيارات عندنا"}</b><small>${res.lum<.16&&top<.62?"الصورة غامقة، جرّب إضاءة أحسن. ":""}${top>=.78?"قارنها بالعينة قبل ما تأكد الكود.":"ما في تطابق مؤكد، هذي أقرب البدائل بالشكل واللون."}</small></div>
     <div class="imk"><div class="fv" role="group" aria-label="الخامة">${[["","الكل"],["cer","سيراميك"],["por","بورسلان"]].map(([k,t])=>`<button type="button" data-k="${k}" aria-pressed="${flt.k===k}">${t}</button>`).join("")}</div>
     <label class="dd"><select id="imZ" aria-label="المقاس"><option value="">كل المقاسات</option>${Z.map(z=>`<option value="${z}"${z===flt.z?" selected":""}>${z}</option>`).join("")}</select><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9.5 6 6 6-6"/></svg></label></div>${mates.length?`<div class="img2"><b>من نفس مجموعة أول نتيجة</b><div>${mates.map(x=>`<button type="button" data-m="${x.o.code}"><i style="background-image:url('${faceU(x.o)}')"></i><bdi dir="ltr">${x.o.code}</bdi><small><bdi dir="ltr">${tSize(x.o)}</bdi></small></button>`).join("")}</div></div>`:""}<div class="pg" id="imG"></div>`;
    X.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{const y=xOf(b.dataset.m);if(y)detail(y)});
    const G=$("imG");L.forEach(([x,v])=>{const fv=faceV;faceV=1;const c=mkCard(x);faceV=fv;const t=v>=.78?["قريب جداً","a"]:v>=.62?["قريب","b"]:["ممكن","c"];c.querySelector(".tx").insertAdjacentHTML("afterbegin",`<u class="ims ${t[1]}">${t[0]}</u>`);G.append(c)});
    X.querySelectorAll(".fv [data-k]").forEach(b=>b.onclick=()=>{flt.k=b.dataset.k;draw()});$("imZ").onchange=e=>{flt.z=e.target.value;draw()};
    const foot=()=>{const K=L.filter(([x])=>SEL.has(key(x))).map(a=>a[0]),W=K.length?K:L.map(a=>a[0]);s.ft.style.display="";
      s.ft.innerHTML=`<button type="button" class="big p" data-a="x">${ic("dl")}<span>${K.length?"صدّر المحدد":"صدّر الكل"}</span> <span>(${W.length})</span></button><button type="button" class="big" data-a="c">${ic("cart")}<span>أضف للسلة</span></button>`;
      act(s.ft,{x:()=>exportS({items:W.map(x=>mkItem(x)),label:""}),c:()=>{let a=0;W.forEach(x=>{if(inC(key(x))<0){cart.push(mkItem(x));a++}});renderCart();say(`انضاف ${a} منتج للسلة`)}})};
    G.addEventListener("click",()=>setTimeout(foot,0));foot()};
  const go1=async()=>{const n=++run;if(!I.naturalWidth)return;const first=!tmP||!res;X.innerHTML=`<div class="imw"><i></i><span>${first?"جاري التحليل… أول مرة تاخذ ثواني":"جاري التحليل…"}</span></div>`;s.ft.style.display="none";
    try{const W=I.naturalWidth,H=I.naturalHeight,r=await tmFind(I,[B[0]*W,B[1]*H,B[2]*W,B[3]*H]);if(n!==run)return;res=r;wait(draw);try{track("بحث بصورة: "+r.L[0][0])}catch(e){}}
    catch(e){if(n!==run)return;console.error(e);X.innerHTML=`<div class="imr"><b>ما قدرنا نحلل الصورة</b><small>تأكد من النت وجرّب مرة ثانية.</small></div><button type="button" class="big" id="imR">جرّب مرة ثانية</button>`;$("imR").onclick=go1}};
  const take=f=>{if(!f)return;if(f.type&&!/^image\//.test(f.type))return say("اختر ملف صورة");if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(f);SEL.clear();res=null;flt={k:"",z:""};
    I.onload=()=>{$("imT").hidden=true;$("imW").hidden=false;try{B=tmBox(I)}catch(e){B=[.2,.2,.6,.6]}put();go1()};I.onerror=()=>{$("imW").hidden=true;X.innerHTML=`<div class="imr"><b>ما قدرنا نفتح الصورة</b><small>جرّب صورة JPG أو PNG، أو لقطة شاشة.</small></div>`};I.src=url};
  act(s.bd,{cam:()=>$("imC").click(),up:()=>$("imU").click()});[$("imC"),$("imU")].forEach(q=>q.onchange=()=>{take(q.files[0]);q.value=""});
  s.bd.ondragover=e=>e.preventDefault();s.bd.ondrop=e=>{e.preventDefault();take(e.dataTransfer.files[0])};
  document.onpaste=e=>{if(s.el.hidden)return;const f=[...(e.clipboardData&&e.clipboardData.files||[])][0];if(f)take(f)};
  let D=null;F.onpointerdown=e=>{e.preventDefault();const b=I.getBoundingClientRect();D={x:e.clientX,y:e.clientY,w:b.width,h:b.height,b:[...B],k:e.target.dataset.h||""};F.setPointerCapture(e.pointerId)};
  F.onpointermove=e=>{if(!D)return;const dx=(e.clientX-D.x)/D.w,dy=(e.clientY-D.y)/D.h,b=D.b,m=.08,C=(v,a,z)=>Math.min(z,Math.max(a,v));
    if(!D.k)B=[C(b[0]+dx,0,1-b[2]),C(b[1]+dy,0,1-b[3]),b[2],b[3]];
    else{let l=b[0],t=b[1],r=l+b[2],o=t+b[3];if(D.k[1]==="w")l=C(l+dx,0,r-m);else r=C(r+dx,l+m,1);if(D.k[0]==="n")t=C(t+dy,0,o-m);else o=C(o+dy,t+m,1);B=[l,t,r-l,o-t]}put()};
  F.onpointerup=F.onpointercancel=()=>{if(!D)return;D=null;clearTimeout(tm);tm=setTimeout(go1,250)};
  s.open()}

const gcard=g=>`<button type="button" class="gc" data-g="${g.k}" style="background-image:url('data/cat/${g.k}.jpg')"><span><b>${g.t}</b><small>${g.d}</small></span></button>`;
const bindG=r=>r.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>nav(b.dataset.g,null));
function vHome(){const F=LS.get("scc-files",[]);sh.innerHTML=`<div class="wrap"><h2>${CUSTOMER?`<span>هلا</span> <bdi>${esc(CUSTOMER.name.split(" ")[0])}</bdi>، <span>وش تبي تسوي؟</span>`:"وش تبي تسوي؟"}</h2><p class="lead">ابحث وحمّل المنتج مباشرة، أو جهّز كتالوج لعميلك.</p>${sbar()}
  <div class="home top2">${card("cat","file","جهّز كتالوج","اختر المقاس أو المنتجات وصدّر",1)}${card("co","brief","ملفات الشركة","التعريفي، التأهيل، الأداء المالي")}</div>
  ${card("pic","cam2","ابحث بصورة البلاطة","صوّرها أو ارفعها، ونطلع لك الكود أو أقرب بديل").replace('class="hc','class="hc hpic')}<div class="sec"><span>أقسام المنتجات</span><button type="button" class="lk" data-a="all">كل المنتجات</button></div><div class="gg">${GR.map(gcard).join("")}</div>
  <div class="sec"><span>أدوات ثانية</span></div><div class="home sm">${card("des","cube","صمّم بيتك","شوف البلاط والأدوات على المكان")}${card("cols","grid","المجموعات","كل تصميم بكل مقاساته")}${card("paste","list","لصق أكواد","الصق قائمة أكواد وتنضاف مرة وحدة")}${card("prod","cal","مواعيد الإنتاج","خطة إنتاج الشهر")}${card("ai","chat","المساعد الذكي","أكواد، داتا شيت، كراتين، مقارنة، بدائل")}</div>
  ${F.length?`<div class="sec"><span>آخر ملفاتي</span><button type="button" class="lk" data-a="files">عرض الكل</button></div><div id="fl"></div>`:""}</div>`;
  act(sh,{scan,pic:photoS,cat:catS,co:companyS,all:()=>go("products"),des:()=>go("design"),cols:()=>go("collections"),paste:pasteS,prod:()=>window.openPT(),ai:()=>window.openAssistant(),files:filesS});bindG(sh);
  if(F.length)fileRows($("fl"),F.slice(0,3));
  const q=$("pq");q.onkeydown=e=>{if(e.key==="Enter"){st.q=q.value;go("products")}};q.oninput=()=>{if(q.value.trim().length>=2){st.q=q.value;st.g=st.s=null;go("products");const p=$("pq");p.focus();p.setSelectionRange(p.value.length,p.value.length)}}}

const uses=t=>(t.zones||[]).map(z=>({floor:"أرضيات داخلية",wall:"جدران",court:"أحواش",roof:"أسطح (خفيف)",pool:"مسابح",facade:"واجهات"})[z]);
const tSz=t=>`${Math.min(+t.w,+t.h)}×${Math.max(+t.w,+t.h)}`;
const brand=x=>/GROHE/i.test(x.name)?"GROHE":/سبارك|Spark/i.test(nm(x))?"سبارك":/سافيتو/.test(x.name)?"سافيتو":/سلون|SLOAN/i.test(x.name)?"SLOAN":/الخزف السعودي/.test(nm(x))||/EWH|^SCC/.test(x.name)?"الخزف السعودي":null;
const spv=(x,k)=>((x.o.spec||[]).find(a=>a[0]===k)||[])[1]||null;
const base=()=>st.g?inG(gOf(st.g),st.s):idx();
const FD=()=>{const P=base();const T=g=>x=>x.k==="tile"?g(x):[];return P.length&&(st.g==="tiles"?P.some(x=>x.k==="tile"):P.every(x=>x.k==="tile"))?[["size","المقاس (سم)",x=>[tSz(x.o)]],["th","السماكة",x=>[tSz(x.o)+"|"+x.o.t]],["kind","الخامة",x=>[x.o.src==="cer"?"سيراميك":"بورسلان"]],["use","الاستخدام",x=>uses(x.o)],["look","الشكل",x=>{const f=famOf(x.o);return f?[LKA[f.k]||f.k]:[]}],["tone","اللون",x=>{const f=famOf(x.o);return f&&f.tn?[TNA[f.tn]||f.tn]:[]}]].map(([k,l,g])=>[k,l,T(g)]):[["size","مقاس البلاط (سم)",x=>[x.k==="tile"?tSz(x.o):null]],["br","الماركة",x=>[brand(x)]],["cap","السعة",x=>[spv(x,"السعة")]],["wd","العرض",x=>[spv(x,"العرض")]],["col","اللون",x=>x.o.color?[x.o.color]:[]]]};
const pool=()=>{const w=nrm(st.q).split(" ").filter(Boolean);if(w.length){const S=x=>{const h=" "+nrm(x.name)+" "+x.q;return w.every(k=>h.includes(" "+k))?0:1};return idx().filter(x=>w.every(k=>(x.q+" "+nrm(x.name)).includes(k))).map((x,i)=>[S(x),i,x]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(a=>a[2])}return base()};
window.__who=()=>{if(view==="home"||view==="more"){const v=view;go(v,true)}const e=document.querySelector("#exS .emp b");if(e&&!$("exS").hidden){e.textContent=CUSTOMER.name;e.nextElementSibling.textContent=CUSTOMER.phone}};
/* thickness is chosen per size: 60×60 at 1.5 leaves the other sizes alone */
const thOk=x=>{const T=st.f.th||[];if(x.k!=="tile")return true;const z=tSz(x.o),m=T.filter(t=>t.startsWith(z+"|"));return m.length?m.includes(z+"|"+x.o.t):!T.some(t=>t[0]==="*")||T.includes("*|"+x.o.t)};
const filt=(L,skip)=>{if(nrm(st.q))return L;const D=FD();return L.filter(x=>D.every(([k,,g])=>k===skip||!st.f[k]||!st.f[k].length||(k==="th"?thOk(x):g(x).some(v=>st.f[k].includes(v)))))};
function cardSrc(x){if(x.k!=="tile")return[x.k==="cat"?(x.o.photo||x.o.img):x.k==="stairs"?x.o.photo:x.o.photo||x.o.img,""];const t=x.o,f=famOf(t);
  if(f){const p=f.l==="Porcelain",m=p?f.im[t.code]||{}:null;const face=p?m.f:(f.fc||{})[t.code];return[NC(p?(m.t||f.t||m.r):(f.t||f.r)),(FC[t.code]||"").startsWith("hf_")?t.thumb:face?NC(face):t.thumb]}
  if(t.src==="fac")return[facRoom(t),faceU(t)];return[`data/th/${t.tpf||t.src+"_"+t.page}.jpg?v=6`,t.tpf?"":t.thumb]}
function paintCard(c,on){c.classList.toggle("on",on);const b=c.querySelector(".ad");b.innerHTML=`<i class="cb">${on?ic("check"):""}</i><span>${on?"محدد":"حدد"}</span>`;b.setAttribute("aria-pressed",String(on))}
function mkCard(x){const k=key(x),t=x.k==="tile"?x.o:null,V=t&&faceV,[a,b]=V?[faceU(t),""]:cardSrc(x),c=mk("div","pc"+(V?" tv":"")+(t?" tile":"")+(t&&t.tpf&&!famOf(t)?" bk":""));c.dataset.k=k;const mz=t?[...new Set(sibs(t).map(q=>tSz(q)))]:[];
  const r=t?Math.max(+t.w,+t.h)/Math.min(+t.w,+t.h):1;
  c.innerHTML=`<button type="button" class="op"><span class="im"><img alt="" loading="lazy" src="${a||x.img}">${b?`<span class="fc" style="aspect-ratio:${r.toFixed(2)};background-image:url('${b}')"></span>`:""}${t?`<em><bdi dir="ltr">${tSz(t)}</bdi> · <bdi>${t.t}</bdi> سم</em>`:""}</span><span class="tx"><b dir="auto">${esc(t?t.name:x.name)}</b>${mz.length>1?`<span class="mz">${ic("size")}<span>${mz.length} مقاسات:</span> <bdi dir="ltr">${mz.join(" · ")}</bdi></span>`:""}<small>${esc(k)}</small></span></button><button type="button" class="zm" aria-label="تكبير الصورة" title="تكبير الصورة"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5M10.5 7.8v5.4M7.8 10.5h5.4"/></svg></button><div class="pca"><button type="button" class="dl" aria-label="تحميل المنتج">${ic("dl")}تحميل</button><button type="button" class="ad"></button></div>`;
  c.querySelector(".op").onclick=()=>detail(x);c.querySelector(".zm").onclick=async()=>{const u=V?await faceHd(t).catch(()=>a):t?a:x.o.photo||a||x.img;zoom(u||a,t?t.name:x.name)};c.querySelector(".dl").onclick=()=>quick(x);c.querySelector(".ad").onclick=()=>{SEL.has(k)?SEL.delete(k):SEL.set(k,x);paintCard(c,SEL.has(k));fab();const pa=$("pa");if(pa&&pa._s)pa._s()};paintCard(c,SEL.has(k));return c}
let shown=[];
/* bar under the list: works on what is ticked, or on everything shown */
function fab(){const b=$("fab");if(!b)return;const n=SEL.size,L=n?[...SEL.values()]:shown;b.hidden=!L.length||!$("pg")&&!n;if(b.hidden)return;
  b.innerHTML=`<button type="button" class="big p" data-a="x">${ic("dl")}<span>${n?"صدّر المحدد":"صدّر الكل"}</span> <span>(${L.length})</span></button><button type="button" class="big" data-a="c">${ic("cart")}<span class="t">أضف للسلة</span></button>${n?`<button type="button" class="big cl" data-a="n" aria-label="إلغاء التحديد">×</button>`:""}`;
  act(b,{x:()=>exportS({items:L.map(x=>mkItem(x)),label:n?"":lbl()}),c:()=>{let a=0;L.forEach(x=>{if(inC(key(x))<0){cart.push(mkItem(x));a++}});SEL.clear();renderCart();document.querySelectorAll(".pc").forEach(c=>paintCard(c,false));fab();say(`انضاف ${a} منتج للسلة`)},n:()=>{SEL.clear();document.querySelectorAll(".pc").forEach(c=>paintCard(c,false));fab();const pa=$("pa");if(pa&&pa._s)pa._s()}})}
const secSel=()=>{const g=gOf(st.g),o=i=>{const n=inG(g,i).length;return n?`<option value="${g.k}|${i}"${st.s===i?" selected":""}>${g.s[i][0]} (${n})</option>`:""};
  return `<label class="dd"><select id="pc" aria-label="نوع المنتج">${g?`<option value="${g.k}|-1"${st.s==null||st.s<0?" selected":""}>${`كل ${g.t}`} (${inG(g).length})</option>${parts(g).map(([t,L])=>t?`<optgroup label="${t}">${L.map(o).join("")}</optgroup>`:L.map(o).join("")).join("")}`:`<option value="|">كل المنتجات</option>${GR.map(q=>`<option value="${q.k}|-1">${q.t} (${inG(q).length})</option>`).join("")}`}</select><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9.5 6 6 6-6"/></svg></label>`};
/* first the category (photos), then only the types that belong to it */
const catRow=()=>`<div class="fl" style="margin-top:4px">القسم</div><div class="cr">${GR.map(g=>`<button type="button" data-c="${g.k}" aria-pressed="${st.g===g.k}"><i style="background-image:url('data/cat/${g.k}.jpg')"></i><b>${g.t}</b></button>`).join("")}</div><div class="fl">النوع</div>`;
const secVal=e=>{const[g,s]=e.target.value.split("|");return[g||null,s===""||s==null?null:+s]};
const subImg=L=>{const x=L.find(q=>q.k!=="tile"&&(q.o.photo||q.o.img))||L[0];return cardSrc(x)[0]||x.img};
function vProducts(){sh.innerHTML=`<div class="wrap"><div class="stick">${sbar()}</div><div id="pv"><p class="lead">جاري التحميل…</p></div><div class="fabx" id="fab" hidden></div></div>`;
  act(sh,{scan,pic:photoS});
  const q=$("pq");q.value=st.q;let tm;q.oninput=()=>{clearTimeout(tm);tm=setTimeout(()=>{st.q=q.value;paint2()},140)};
  let L=[],n=0,io=null;
  const crumbs=()=>{const g=gOf(st.g);return st.g?`<nav class="bc" aria-label="المسار"><button type="button" data-n="|">المنتجات</button><i>›</i>${st.s==null&&!st.l?`<b>${g.t}</b>`:`<button type="button" data-n="${g.k}|">${g.t}</button><i>›</i><b>${st.s>=0?g.s[st.s][0]:"الكل"}</b>`}</nav>`:""};
  const bindN=()=>$("pv").querySelectorAll("[data-n]").forEach(b=>b.onclick=()=>{const[g,s]=b.dataset.n.split("|");nav(g||null,s===""?null:+s)});
  const list=()=>{const s=!!nrm(st.q);$("pv").innerHTML=`${s?"":crumbs()}<div class="crw"${s?" hidden":""}>${s?"":secSel()}<button type="button" class="ib" id="pf">${ic("filter")}<span>تصفية</span></button></div><div class="cnt"><span id="pn"></span><span class="fv" id="fv" hidden><button type="button" data-v="0">بالمكان</button><button type="button" data-v="1">البلاطة لحالها</button></span><span><button type="button" class="lk" id="pa"></button></span></div><div class="pg" id="pg"></div><div class="more" id="pm"></div>`;
    bindN();const pc=$("pc");if(pc)pc.onchange=e=>nav(...secVal(e));$("pf").onclick=()=>filterS();draw()};
  const add=()=>{const pg=$("pg");if(!pg)return;const f=document.createDocumentFragment();L.slice(n,n+24).forEach(x=>f.appendChild(mkCard(x)));n+=24;pg.appendChild(f);if(n>=L.length&&io)io.disconnect()};
  const draw=()=>{const pg=$("pg");if(!pg)return;if(io)io.disconnect();L=filt(pool());n=0;pg.innerHTML="";const nf=Object.values(st.f).filter(a=>a&&a.length).length;$("pf").setAttribute("aria-pressed",String(!!nf));$("pf").querySelector("span").textContent=nf?`تصفية (${nf})`:"تصفية";
    $("pn").innerHTML=`<b>${L.length}</b> <span>منتج</span>`;{const fv=$("fv");fv.hidden=!L.some(x=>x.k==="tile");fv.querySelectorAll("button").forEach(b=>{b.setAttribute("aria-pressed",String(+b.dataset.v===+faceV));b.onclick=()=>{faceV=+b.dataset.v;LS.set("scc-face",faceV);draw()}})}shown=L;const pa=$("pa");pa.hidden=!L.length;pa._s=()=>{const all=L.every(x=>SEL.has(key(x)));pa.textContent=all?"إلغاء التحديد":"تحديد الكل";pa._a=all};pa._s();
    pa.onclick=()=>{L.forEach(x=>pa._a?SEL.delete(key(x)):SEL.set(key(x),x));pg.querySelectorAll(".pc").forEach(c=>paintCard(c,SEL.has(c.dataset.k)));pa._s();fab()};
    if(!L.length)pg.innerHTML=`<div class="empty2" style="grid-column:1/-1">ما لقينا منتج بهذا الاسم أو الكود.<br>جرّب جزء من الكود أو المقاس فقط، مثل 60×120.<br><button type="button" class="big p" id="aiGo" style="margin:14px auto 0;max-width:260px">${ic("chat")}<span>اسأل المساعد الذكي</span></button></div>`,$("aiGo").onclick=()=>aiS(st.q);else{add();io=new IntersectionObserver(e=>{if(e[0].isIntersecting)add()},{root:sh,rootMargin:"600px"});io.observe($("pm"))}fab()};
  const paint2=()=>{if(!$("pv"))return;shown=[];if(nrm(st.q))return list();
    if(!st.g){$("pv").innerHTML=`<div class="gg big5">${GR.map(gcard).join("")}</div>`;bindG($("pv"));fab();return}
    if(st.s==null){const g=gOf(st.g);$("pv").innerHTML=`${crumbs()}<div class="sg"><button type="button" class="sc all" data-n="${g.k}|-1">${ic("grid")}<b><span>الكل</span></b><small>${inG(g).length} <span>منتج</span></small></button>${parts(g).map(([t,I])=>(t?`<div class="sgh">${t}</div>`:"")+I.map(i=>{const s=g.s[i],M=inG(g,i);return M.length?`<button type="button" class="sc" data-n="${g.k}|${i}"><img alt="" loading="lazy" src="${subImg(M)}"><b>${s[0]}</b><small>${M.length} <span>منتج</span></small></button>`:""}).join("")).join("")}</div>`;bindN();fab();return}
    list()};
  vProducts.draw=()=>$("pg")?draw():list();wait(paint2)}
const lbl=()=>{const a=[];const T=st.f.th||[];if(st.g){const g=gOf(st.g);a.push(st.s>=0&&st.s!=null?g.s[st.s][0]:g.t)}Object.entries(st.f).forEach(([k,v])=>{if(v&&v.length&&k!=="th")a.push(v.length>4?`${v.length} ${k==="size"?"مقاسات":"خيارات"}`:v.map(z=>{const m=k==="size"?T.filter(t=>t.startsWith(z+"|")).map(t=>t.split("|")[1]):[];return m.length?`${z} (${m.join("، ")} سم)`:z}).join("، "))});const W=T.filter(t=>t[0]==="*").map(t=>t.slice(2));if(W.length)a.push(`(${W.join("، ")} سم)`);return a.join(" ")};
/* filter sheet; mode "cat" = pick a section and size, then export straight away */
function filterS(mode){const s=sheet("flS",false,mode?"جهّز كتالوج":"تصفية المنتجات");const nat=(a,b)=>{const g=v=>{const m=String(v).split("×").map(parseFloat);return m.length>1?m[0]*m[1]:m[0]};const x=g(a)-g(b);return isNaN(x)?String(a).localeCompare(String(b),"ar"):x};
  const thBox=()=>{const L=filt(base(),"th").filter(x=>x.k==="tile");if(!L.length)return"";const M=new Map();L.forEach(x=>{const z=tSz(x.o);if(!M.has(z))M.set(z,new Set());M.get(z).add(String(x.o.t))});const pick=st.f.size||[];
    const Z=[...M].filter(([z,t])=>pick.includes(z)||(!pick.length&&M.size===1)).sort((a,c)=>nat(a[0],c[0]));
    /* no size chosen yet: every thickness there is */
    if(!Z.length){const A=[...new Set(L.map(x=>String(x.o.t)))].sort(nat);return `<div class="fl">السماكة</div><div class="fchips">${A.map(q=>`<button type="button" data-f="th" data-v="*|${q}" aria-pressed="${(st.f.th||[]).includes("*|"+q)}"><bdi>${q}</bdi> سم</button>`).join("")}</div>`}
    return `<div class="fl">السماكة لكل مقاس</div>${Z.map(([z,t])=>`<div class="thr"><b dir="ltr">${z}</b><div class="fchips">${t.size<2?`<span class="th1"><bdi>${[...t][0]}</bdi> سم</span>`:[...t].sort(nat).map(q=>`<button type="button" data-f="th" data-v="${z}|${q}" aria-pressed="${(st.f.th||[]).includes(z+"|"+q)}"><bdi>${q}</bdi> سم</button>`).join("")}</div></div>`).join("")}`};
  const dr=()=>{s.bd.innerHTML=(mode?`${catRow()}${secSel().replace('id="pc"','id="pc2"')}`:"")+(FD().map(([k,l,g])=>{if(k==="th")return thBox();const ht=st.f.th;if(k==="size")st.f.th=[];const v=[...new Set(filt(base(),k).flatMap(g).filter(Boolean))].sort(nat);st.f.th=ht;return v.length>1||k==="size"&&v.length||(st.f[k]||[]).length?`<div class="fl">${l}</div><div class="fchips">${v.map(q=>`<button type="button" data-f="${k}" data-v="${esc(q)}" aria-pressed="${(st.f[k]||[]).includes(q)}"><bdi>${esc(q)}</bdi></button>`).join("")}</div>`:""}).join("")||(mode?"":'<p class="lead">ما في تصفية لهذا القسم.</p>'));
    s.bd.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{st.g=b.dataset.c;st.s=-1;st.f={};dr()});const p=$("pc2");if(p)p.onchange=e=>{[st.g,st.s]=secVal(e);st.f={};dr()};
    s.bd.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{const a=st.f[b.dataset.f]||(st.f[b.dataset.f]=[]),i=a.indexOf(b.dataset.v);i<0?a.push(b.dataset.v):a.splice(i,1);if(b.dataset.f==="size"&&i<0){const z=b.dataset.v,G=(st.f.th||[]).filter(t=>t[0]==="*").map(t=>t.slice(2));if(G.length)st.f.th=st.f.th.filter(t=>t[0]!=="*").concat(G.filter(q=>base().some(x=>x.k==="tile"&&tSz(x.o)===z&&String(x.o.t)===q)).map(q=>z+"|"+q))}
      if(b.dataset.f==="size"&&i>=0)st.f.th=(st.f.th||[]).filter(t=>!t.startsWith(b.dataset.v+"|"));const y=s.bd.scrollTop;dr();s.bd.scrollTop=y});
    const L=filt(base());s.ft.innerHTML=mode?`<button type="button" class="big p" data-a="pk"><span>اعرض</span> <span>${L.length}</span> <span>منتج</span></button><button type="button" class="big" data-a="ex">${ic("dl")}<span>صدّرهم مباشرة</span></button>`:`<button type="button" class="big p" data-a="ok"><span>اعرض</span> <span>${L.length}</span> <span>منتج</span></button><button type="button" class="big" data-a="cl" style="flex:0 1 auto">مسح</button>`;
    act(s.ft,{ok:()=>{closeSh();vProducts.draw()},cl:()=>{st.f={};dr()},ex:()=>{if(!L.length)return say("ما في منتجات بهذا الاختيار");exportS({items:L.map(x=>mkItem(x)),label:lbl()})},pk:()=>{if(st.s==null)st.s=st.g?-1:null;const g=st.g;if(!g){openS.forEach(q=>q.hidden=true);openS=[];go("products");return}go("products",false,1)}})};dr();s.open()}
function catS(){st.q="";st.g="tiles";st.s=2;st.f={};wait(()=>filterS("cat"))}

function vCart(){const n=cart.length;sh.innerHTML=`<div class="wrap"><h2>السلة</h2><p class="lead">${n?"عدّل الكميات إذا تبيها بالملف، وبعدها صدّر.":""}</p>${n?`<div class="cartw"><div id="cl"></div><div class="bar2"><button type="button" class="big p" data-a="x">${ic("dl")}صدّر الملف</button><button type="button" class="big" data-a="pv" style="flex:0 1 auto">${ic("eye")}معاينة</button></div></div><div style="display:flex;justify-content:center;gap:14px;flex-wrap:wrap"><button type="button" class="lk" data-a="paste">+ لصق أكواد</button><button type="button" class="lk" data-a="add">+ منتجات</button><button type="button" class="lk" data-a="clr" style="color:#b42318">تفريغ السلة</button></div>`:`<div class="empty2">السلة فاضية.<br>أضف منتجات من صفحة المنتجات، أو الصق قائمة أكواد.</div><div class="bar2"><button type="button" class="big p" data-a="add">${ic("grid")}المنتجات</button><button type="button" class="big" data-a="paste">${ic("list")}لصق أكواد</button></div><div style="text-align:center;margin-top:12px"><button type="button" class="lk" data-a="co">ملفات الشركة</button></div>`}</div>`;
  let arm=0;act(sh,{x:()=>exportS(),co:companyS,add:()=>go("products"),paste:pasteS,pv:()=>$("openCat").click(),clr:b=>{if(!arm){arm=1;b.textContent="اضغط مرة ثانية للتأكيد";setTimeout(()=>{arm=0;if(b.isConnected)b.textContent="تفريغ السلة"},3000);return}cart.splice(0,cart.length);renderCart()}});
  const cl=$("cl");if(cl)cart.forEach((it,i)=>{const r=mk("div","crow"+(it.tile?" tile":""));r.innerHTML=`<img alt="" src="${it.thumb}"><div><b dir="auto">${esc(it.name)}</b><small><bdi dir="ltr">${esc(String(it.code))}</bdi>${it.tile?` · <bdi dir="ltr">${tSize(it.tile)}</bdi>`:""}${it.color?" · "+esc(it.color):""}</small><div class="q"><div class="stepper"><button type="button" aria-label="أنقص">−</button><input type="number" inputmode="numeric" min="1" value="${it.qty}" aria-label="كمية ${esc(it.name)}"><button type="button" aria-label="زد">+</button></div><span class="u"></span></div></div><button type="button" class="xb" aria-label="حذف ${esc(it.name)}">×</button>`;
    const inp=r.querySelector("input"),u=()=>{r.querySelector(".u").textContent=it.unit+(it.sqmPer?` · ${fmt(it.qty*it.sqmPer,2)} م²`:"");persist()},[m,p]=r.querySelectorAll(".stepper button");
    m.onclick=()=>{it.qty=Math.max(1,it.qty-1);inp.value=it.qty;u()};p.onclick=()=>{it.qty++;inp.value=it.qty;u()};inp.onchange=()=>{const v=parseInt(inp.value,10);if(v>0)it.qty=v;inp.value=it.qty;u()};
    r.querySelector(".xb").onclick=()=>{cart.splice(i,1);renderCart()};r.querySelector("img").onclick=()=>{const x=byCode(itemKey(it));if(x)detail(x)};u();cl.appendChild(r)})}

function vMore(){sh.innerHTML=`<div class="wrap"><h2>المزيد</h2><p class="lead"></p><div class="ml">${card("crm","users","CRM","العملاء والخريطة والمتابعة")}${card("files","clock","آخر ملفاتي")}${card("cols","grid","المجموعات")}${card("prod","cal","مواعيد الإنتاج")}${card("ai","chat","المساعد الذكي")}${card("fav","heart","المفضلة")}${card("paste","list","لصق أكواد")}${card("co","file","ملفات الشركة","الملف التعريفي والتأهيل المسبق")}${card("me","user","بيانات الموظف",CUSTOMER?`${esc(CUSTOMER.name)} · <bdi dir="ltr">${CUSTOMER.phone}</bdi>`:"")}</div></div>`;
  act(sh,{crm:()=>go("crm"),files:filesS,cols:()=>go("collections"),prod:()=>window.openPT(),ai:()=>window.openAssistant(),fav:()=>$("favBtn").click(),paste:pasteS,co:companyS,me:openGate})}
function vCols(){sh.innerHTML='<iframe id="colF" title="المجموعات" src="collections.html?v=5"></iframe>';$("colF").onload=e=>{try{const d=e.target.contentDocument;const c=d.createElement("style");c.textContent="a.back,#slb{display:none!important}a.home{pointer-events:none}";d.head.appendChild(c);const w=e.target.contentWindow;w.__face=async c=>{const t=(byCode(c)||{}).o;if(!t)return"";const u=await faceHd(t).catch(()=>"");return u||faceU(t)};
  w.__colAdd=c=>{const x=byCode(c);if(!x)return say("هذا المنتج غير متاح للإضافة حالياً");if(inC(key(x))>=0)return say("موجود بالسلة");cart.push(mkItem(x));renderCart();say("انضاف للسلة")}}catch(_){}}}

/* ---------- paste codes ---------- */
function pasteS(){const s=sheet("psS",false,"لصق أكواد");s.bd.innerHTML='<label class="fld">الصق الأكواد من إيميل أو واتساب أو إكسل، بأي ترتيب<textarea id="psT" dir="ltr" placeholder="110136280700916&#10;130031380075200"></textarea></label><p class="err2" id="psE" aria-live="polite"></p>';
  s.ft.innerHTML=`<button type="button" class="big p" data-a="ok">أضف للسلة</button>`;act(s.ft,{ok:()=>{const tx=$("psT").value.replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)),C=[...new Set(tx.match(/\d{8,16}/g)||[])];if(!C.length){$("psE").textContent="الصق كود واحد على الأقل.";return}
    let a=0;const no=[];C.forEach(c=>{const x=byCode(c.replace(/^0+/,""))||byCode(c);if(!x)no.push(c);else if(inC(key(x))<0){cart.push(mkItem(x));a++}});renderCart();
    if(no.length){$("psT").value=no.join("\n");$("psE").textContent=`انضاف ${a} منتج. هذي الأكواد مو موجودة على الموقع (${no.length}):`}else{closeSh();setTimeout(()=>{go("cart");say(`انضاف ${a} منتج للسلة`)},60)}}});s.open()}

/* ---------- export ---------- */
const phoneOk=v=>{let p=String(v||"").replace(/[\s\-()]/g,"").replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/^(\+|00)?966/,"0");if(/^5\d{8}$/.test(p))p="0"+p;return/^05\d{8}$/.test(p)?p:null};
const KIND={cat:["كتالوج الصور","صور المنتجات ومواصفاتها فقط"],ds:["الداتا شيت فقط","الداتا شيت الرسمية لكل مقاس أو منتج"],ms:["كتالوج مع الداتا شيت","Material Submittal · بعد كل منتج الداتا شيت تبعه"],profile:["الملف التعريفي للشركة","Company Profile"],pq:["ملف التأهيل المسبق","السجلات والشهادات والاعتمادات والمشاريع"],fin:["الأداء المالي","القوائم المالية 2025 · 2024 وملخص 2023"]};
const opt1=(k,on,t,h)=>`<label class="opt"><input type="checkbox" data-o="${k}"${on?" checked":""}><span><b>${t||KIND[k][0]}</b><small>${h||KIND[k][1]}</small></span></label>`;
/* financial statements: one tick, then the person says which file carries them */
const finOpt=on=>`<div class="finc">${opt1("finT",on,"الأداء المالي (آخر 3 سنين)",KIND.fin[1])}<div id="exF"></div></div>`;
function finBox(s,own){const box=s.bd.querySelector("#exF");if(!box)return;const on=!!s.bd.querySelector('[data-o="finT"]:checked'),K=Object.keys(KIND).filter(k=>k!=="fin"&&s.bd.querySelector(`[data-o="${k}"]:checked`)),was=new Set([...box.querySelectorAll("[data-w]:checked")].map(i=>i.dataset.w));(own||[]).forEach(k=>was.add(k));if(!K.length)was.add("fin");
  box.innerHTML=on?`<div class="fl">مع أي ملف تبيه؟</div>${[...K,"fin"].map(k=>`<label class="fw"><input type="checkbox" data-w="${k}"${was.has(k)?" checked":""}><span>${k==="fin"?"بملف لحاله":`<span>مع</span> <span>${KIND[k][0]}</span>`}</span></label>`).join("")}`:"";
  box.querySelectorAll("[data-w]").forEach(e=>e.onchange=()=>$("exE").textContent="")}
const finMiss=s=>s.bd.querySelector('[data-o="finT"]:checked')&&!s.bd.querySelector("[data-w]:checked")&&(s.bd.querySelector("#exF").scrollIntoView({block:"center"}),"حدد الأداء المالي مع أي ملف تبيه.");
const langBox=l=>`<div id="exL" hidden><div class="fl">لغة ملفات الشركة</div><div class="fchips"><button type="button" data-l="ar" aria-pressed="${l!=="en"}">عربي</button><button type="button" data-l="en" aria-pressed="${l==="en"}">English</button></div></div>`;
function wire(s,fin){const syn=()=>{finBox(s,fin);fin=null;const on=k=>!!s.bd.querySelector(`[data-o="${k}"]:checked`);$("exL").hidden=!(on("pq")||on("profile"));$("exE").textContent=""};s.bd.querySelectorAll("[data-o]").forEach(e=>e.onchange=syn);
  s.bd.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>s.bd.querySelectorAll("[data-l]").forEach(q=>q.setAttribute("aria-pressed",String(q===b))));syn()}
const readO=s=>({k:Object.keys(KIND).filter(k=>s.bd.querySelector(k==="fin"?'[data-w="fin"]:checked':`[data-o="${k}"]:checked`)),qty:!!s.bd.querySelector('[data-o="qty"]:checked'),col:!!s.bd.querySelector('[data-o="col"]:checked'),fin:[...s.bd.querySelectorAll("[data-w]:checked")].map(i=>i.dataset.w).filter(k=>k!=="fin"),lang:(s.bd.querySelector("[data-l][aria-pressed=true]")||{dataset:{l:"ar"}}).dataset.l});
function companyS(){const s=sheet("coS",false,"ملفات الشركة");s.ft.style.display="";s.bd.innerHTML=`<p class="lead" style="margin:0 0 10px">اختر ملف أو أكثر، وكل واحد يطلع بملف لحاله.</p>${opt1("profile",true)}${opt1("pq",false)}${finOpt(false)}${langBox()}<p class="err2" id="exE" aria-live="polite"></p>`.replace(/id="ex([FLE])"/g,'id="ex$1"');
  dropIds("exS");wire(s);s.ft.innerHTML=`<button type="button" class="big p" data-a="go">${ic("dl")}<span>نزّل PDF</span></button>`;act(s.ft,{go:()=>{const o=readO(s),fm=finMiss(s);if(fm){$("exE").textContent=fm;return}if(!o.k.length){$("exE").textContent="اختر ملف واحد على الأقل.";return}runExport([],o,null)}});s.open()}
/* both sheets use the same ids: clear the other one first */
const dropIds=id=>{const e=$(id);if(e)e.querySelector(".bd").innerHTML=""};
const oldO=o=>o&&!o.k?{k:[o.photos?(o.sheets?"ms":"cat"):o.sheets?"ds":null,o.pq?"pq":null,o.profile?"profile":null].filter(Boolean),qty:!!o.qty,col:!!o.col,fin:[],lang:o.lang}:o;
function exportS(o){o=o||{};const items=o.items||cart.slice();if(!items.length)return companyS();const fam=items.some(i=>i.tile&&famOf(i.tile)),s=sheet("exS",false,"تصدير الملف"),d=oldO(o.opts)||{k:["cat"],qty:items.some(i=>i.qty>1),fin:[]},c=o.client||CLIENT||{};dropIds("coS");
  s.bd.innerHTML=`<p class="lead" style="margin:0 0 4px"><b>${items.length}</b> <span>منتج</span>${o.label?` · <bdi>${esc(o.label)}</bdi>`:""}</p><div class="fl" style="margin-top:4px">الملف لعميل؟ (اختياري)</div>${CR.d&&CR.d.c.length?`<datalist id="exC">${CR.d.c.slice(0,500).map(q=>`<option value="${esc(q.n)}">${esc(q.p)}</option>`).join("")}</datalist>`:""}<div class="two"><label class="fld">اسم العميل<input id="exN" list="exC" maxlength="60" autocomplete="off" value="${esc(c.name||"")}"></label><label class="fld">جوال العميل<input id="exP" type="tel" inputmode="tel" dir="ltr" autocomplete="off" placeholder="05XXXXXXXX" value="${esc(c.phone||"")}"></label></div>
  <p class="emp"><span>الموظف المسؤول بالملف:</span> <b>${CUSTOMER?esc(CUSTOMER.name):"—"}</b> <bdi dir="ltr">${CUSTOMER?CUSTOMER.phone:""}</bdi> <button type="button" class="lk" data-a="me" style="padding:0 4px">تغيير</button></p>
  <div class="fl">اختر الملفات (كل واحد بملف لحاله)</div>${["cat","ds","ms"].map(k=>opt1(k,d.k.includes(k))).join("")}
  <details${d.k.some(k=>k==="pq"||k==="profile")?" open":""}><summary>ومعها ملفات الشركة</summary>${["profile","pq"].map(k=>opt1(k,d.k.includes(k))).join("")}</details>${finOpt(d.k.includes("fin")||(d.fin||[]).length)}${langBox(d.lang)}
  <details${d.qty||d.col?" open":""}><summary>خيارات إضافية</summary>${opt1("qty",d.qty,"أظهر الكميات","جدول الكميات بآخر الكتالوج أو السبمتل")}${fam?opt1("col",d.col,"رتّب البلاط كمجموعات","كل تصميم بصفحتين مع كل مقاساته"):""}</details><p class="err2" id="exE" aria-live="polite"></p>`;
  wire(s,[...(d.fin||[]),...(d.k.includes("fin")?["fin"]:[])]);$("exP").oninput=()=>$("exE").textContent="";$("exN").onchange=()=>{const q=cFind($("exN").value.trim());if(q&&q.p&&!$("exP").value)$("exP").value=q.p};act(s.bd,{me:openGate});s.ft.innerHTML=`<button type="button" class="big p" data-a="go">${ic("dl")}<span>جهّز الملف PDF</span></button>`;
  act(s.ft,{go:()=>{const O=readO(s),er=(t,f)=>{$("exE").textContent=t;if(f)$(f).focus()};O.label=o.label||"";const fm=finMiss(s);if(fm)return er(fm);if(!O.k.length)return er("اختر ملف واحد على الأقل.");
    const mx=matchMedia("(pointer:coarse)").matches?120:300;if(items.length>mx&&(O.k.includes("cat")||O.k.includes("ms")))return er(`العدد كبير على ملف واحد (${items.length} منتج). اختر مقاس محدد، أو صدّر الداتا شيت فقط.`);
    const n=$("exN").value.trim(),pv=$("exP").value.trim(),p=pv?phoneOk(pv):"";if(pv&&!p)return er("رقم جوال العميل لازم يكون 10 أرقام ويبدأ بـ 05.","exP");if(p&&!n)return er("اكتب اسم العميل مع رقمه.","exN");
    CLIENT=n?{name:n,phone:p}:null;runExport(items,O,CLIENT)}});s.open()}
async function runExport(items,O,cl){const out=[],miss=[];
  try{for(let i=0;i<O.k.length;i++){const k=O.k[i],nmk=KIND[k][0];setBusy(O.k.length>1?`جاري تجهيز ${nmk} (${i+1} من ${O.k.length})…`:items.length>12&&k!=="ds"?"جاري تجهيز الملف، قد ياخذ دقيقة…":"جاري تجهيز الملف…");await new Promise(r=>setTimeout(r,30));
      const co=k==="pq"||k==="profile"||k==="fin";window._lbl=O.label||"";
      const bl=await buildFile(co?[]:items,{photos:k==="cat"||k==="ms",sheets:k==="ds"||k==="ms",qty:O.qty&&(k==="cat"||k==="ms"),col:O.col&&(k==="cat"||k==="ms"),pq:k==="pq",profile:k==="profile",fin:k==="fin"||O.fin.includes(k),lang:O.lang});
      if(!bl){miss.push(nmk);continue}
      const T={cat:"كتالوج",ds:"داتا شيت",ms:"Material Submittal",profile:"الملف التعريفي",pq:"التأهيل المسبق",fin:"الأداء المالي"}[k];out.push([bl,clean([T,O.fin.includes(k)?"مع الأداء المالي":"",co?"":O.label,cl?cl.name:"الخزف السعودي"].filter(Boolean).join(" "))+".pdf"])}
    setBusy();window._lbl="";if(!out.length){say("ما في داتا شيت رسمية للمنتجات المختارة");return}
    if(items.length){const F=LS.get("scc-files",[]);F.unshift({d:Date.now(),n:out[0][1],cl,o:O,i:items.map(i=>[itemKey(i),i.qty,i.zone])});LS.set("scc-files",F.slice(0,20))}
    try{track(cl?"تصدير لعميل":"تصدير",{items:`${cl?`العميل: ${cl.name} ${cl.phone||""} | `:""}${out.map(a=>a[1].replace(/\.pdf$/,"")).join(" + ")} | ${items.map(itemKey).join(" ")}`,count:items.length})}catch(e){}
    const cr=O._re?null:await cExported(items,O,cl);
    if(out.length===1||!matchMedia("(pointer:coarse)").matches)for(const[b,n]of out){await saveBlob(b,n);await new Promise(r=>setTimeout(r,500))}
    openS.forEach(q=>q.hidden=true);const n=openS.length;openS=[];if(n)history.replaceState({v:view,s:0,g:st.g,b:st.s},"");done(out);if(cr){const f=$("dnS").querySelector(".ft"),a=mk("a","big",`${ic("share")}<span>أرسل الرابط للعميل</span>`);a.target="_blank";a.rel="noopener";a.href=cWa(cr.c.p||"",cMsg(cr.c,cr.k));f.style.display="";f.appendChild(a);$("dnS").querySelector(".bd").appendChild(mk("p","lead",`انحفظ عند العميل «${esc(cr.c.n)}». الرابط يعلمك متى يفتحه وشو اختار.`))}if(miss.length)say("ما في داتا شيت رسمية للمنتجات المختارة")}
  catch(e){setBusy();window._lbl="";console.error(e);say("ما قدرنا نجهز الملف، حاول مرة ثانية")}}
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
wait(()=>{const c=LS.get("scc-cart",null);if(c&&c.i&&!cart.length&&!/[#&][sk]=/.test(location.hash)){cart.push(...revive(c));CLIENT=c.c||null}rest=true;renderCart()});

/* ---------- start ---------- */
const hd=document.querySelector("header.top"),mh=()=>document.documentElement.style.setProperty("--hh",hd.offsetHeight+"px");new ResizeObserver(mh).observe(hd);mh();
window.__hi=hiURL;window.openSearch=()=>go("products");window.openPicker=()=>catS();
history.replaceState({v:"home",s:0},"");go(KID?"client":/[#&]s=/.test(location.hash)?"design":"home",true);
}

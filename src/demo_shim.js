/* a tiny in-memory Google Sheets, so the demo and the tests run the real server file */
function gsEnv(){class Sh{constructor(n){this.n=n;this.v=[];this.mr=1000}getName(){return this.n}getLastRow(){return this.v.length}getMaxRows(){return this.mr}insertRowsAfter(a,b){this.mr+=b}appendRow(r){this.v.push(r.slice())}deleteRow(i){this.v.splice(i-1,1)}setFrozenRows(){}setRightToLeft(){}
 getDataRange(){return{getValues:()=>this.v.map(r=>Array.from(r,x=>x==null?'':x))}}
 getRange(r,c){const s=this,o={setNumberFormat:()=>o,setFontWeight:()=>o,setBackground:()=>o,setFontColor:()=>o,setValue:x=>{s.v[r-1][c-1]=x;return o},setValues:V=>{V.forEach((q,i)=>{const R=s.v[r-1+i]=s.v[r-1+i]||[];q.forEach((x,j)=>R[c-1+j]=x)});return o}};return o}}
const S=[new Sh('العملاء')],ss={getSheetByName:n=>S.find(s=>s.n===n)||null,getSheets:()=>S,insertSheet:n=>{const s=new Sh(n);S.push(s);return s}},P={},C={},F={};
const uid=()=>Array.from({length:32},()=>'0123456789abcdef'[Math.random()*16|0]).join('');
const hash=(a,b)=>{let h=[];for(let k=0;k<8;k++){let x=k*2654435761>>>0;for(const c of b+a+k)x=Math.imul(x^c.charCodeAt(0),16777619)>>>0;h.push(x)}return h.join('')};
return{ss,SpreadsheetApp:{getActiveSpreadsheet:()=>ss},PropertiesService:{getScriptProperties:()=>({getProperty:k=>P[k]||null,setProperty:(k,v)=>P[k]=v})},
 Utilities:{getUuid:uid,computeHmacSha256Signature:hash,base64EncodeWebSafe:x=>x,base64Encode:x=>x,base64Decode:x=>x,newBlob:(b,m,n)=>({b,m,n}),formatDate:d=>new Date(d.getTime()+108e5).toISOString().slice(0,10)},
 DriveApp:{createFolder:()=>({getId:()=>'fold',createFile:b=>{const id=uid();F[id]=b;return{getId:()=>id}}}),getFolderById(){return this.createFolder()},getFileById:id=>({getBlob:()=>({getBytes:()=>F[id].b,getContentType:()=>F[id].m})})},
 CacheService:{getScriptCache:()=>({get:k=>C[k]||null,put:(k,v)=>C[k]=v})},LockService:{getScriptLock:()=>({waitLock(){},releaseLock(){}})},ContentService:{MimeType:{JSON:1},createTextOutput:t=>({t,setMimeType(){return this}})}}}

const fs=require('fs');
const E1='#VALUE!',E2='#N/A',E3='#REF!',E4='#NUM!',E5='#DIV/0!',E6='#NAME?',E7='#CIRC!';
const Y=Math.min,V=Math.max;
let m,u;
const IE=v=>v&&typeof v=='object'&&v.e!==undefined;
const ER=c=>{throw{e:c}};
const CE=e=>{if(!IE(e))throw e;return e};
const fin=x=>isFinite(x)?x:ER(E4);
const NT=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:typeof v=='boolean'?(v?1:0):(m=NT.exec(v))?m[4]?+m[1]/100:+m[1]:ER(E1);
const T=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const B=v=>typeof v=='boolean'?v:v===null?false:typeof v=='number'?v!==0:(u=v.toUpperCase(),{TRUE:1,FALSE:0}[u]??ER(E1));
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const Z=(a,b)=>{a=a??[0,'',!1][rk(b)];b=b??[0,'',!1][rk(a)];const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x==1){const s=a.toLowerCase(),t=b.toLowerCase();return s<t?-1:s>t?1:0}return a<b?-1:a>b?1:0};
const L=(v,l,t)=>{let f=-1;for(let k=0,x;k<l.length;k++){x=l[k];if(x===null||v===null||IE(x)||IE(v)||rk(x)!=rk(v))continue;const o=Z(x,v);if(t==0?o===0:t==1?o<=0:o>=0){if(t==0)return k;f=k}else if(t!=0)break}return f};
const DD=(y,m,d)=>y>=0&&y<100?Date.UTC(y+400,m,d)/864e5-146097:Date.UTC(y,m,d)/864e5;
const EP=DD(1899,11,30);
const TR=/\s*(\d+(\.\d+)?)|("([^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(:\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),])/g;
function tok(s){const o=[];TR.lastIndex=0;let m,p=0;while((m=TR.exec(s))!==null){p=TR.lastIndex;if(m[1]!=null)o.push([0,+m[1]]);else if(m[3]!=null)o.push([1,m[3].slice(1,-1).replaceAll('""','"')]);else if(m[5]!=null)o.push([2,m[5].replaceAll('$','')]);else if(m[7]!=null)o.push([3,m[7].toUpperCase()]);else o.push([4,m[8]])}if(p<s.length)throw 0;return o}
const cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function parse(s){const t=tok(s);let i=0;const io=v=>t[i]?.[0]==4&&t[i][1]==v;const ex=v=>{if(!io(v))throw 0;i++};const LV=['=<>','&','+-','*/','^'];
const e2=l=>{if(l>4)return up();let a=e2(l+1);while(t[i]&&t[i][0]==4&&LV[l].includes(t[i][1][0])){const o=t[i++][1];a=['b',o,a,e2(l+1)]}return a};
const pr=()=>{const x=t[i++];if(!x)throw 0;if(x[0]<2)return['l',x[1]];if(x[0]==2){const p=x[1].split(':');const a=cc(p[0]);if(p.length<2)return['r',...a];const b=cc(p[1]);return['g',Y(a[0],b[0]),Y(a[1],b[1]),V(a[0],b[0]),V(a[1],b[1])]}if(x[0]==3){const w=x[1];if(io('(')){i++;const a=[];if(!io(')')){do{a.push(e2(0))}while(io(',')&&i++>=0)}ex(')');return['f',w,a]}if(w=='TRUE'||w=='FALSE')return['l',w=='TRUE'];return['n',w]}if(x[1]=='('){const e=e2(0);ex(')');return e}throw 0};
const up=()=>{let a;if(io('-')||io('+')){const o=t[i++][1];a=['u',o,up()]}else a=pr();while(io('%')){i++;a=['p',a]}return a};
return e2(0)}
let at,vs=new Set();
function val(c,r){const x=at.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(x.v===void 0){if(vs.has(x))ER(E7);vs.add(x);try{x.v=ev(x.a)??0}catch(e){x.v=CE(e)}vs.delete(x)}if(IE(x.v))throw x.v;return x.v}
const Q=n=>n[0]=='g'?n.slice(1):n[0]=='r'?[n[1],n[2],n[1],n[2]]:null;
const C=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){try{o.push(val(c,r))}catch(e){o.push(CE(e))}}return o};
const NUM=a=>a.flatMap(x=>{const q=Q(x);if(q){const o=[];for(const v of C(q)){if(IE(v))throw v;if(typeof v=='number')o.push(v)}return o}return N(ev(x))});
const EV={l:n=>n[1],r:n=>val(n[1],n[2]),g:()=>ER(E1),n:()=>ER(E6),u:n=>n[1]=='+'?ev(n[2]):-N(ev(n[2])),p:n=>N(ev(n[1]))/100,f:n=>(F[n[1]]||ER(E6))(n[2]),b:n=>bi(n[1],ev(n[2]),ev(n[3]))};
const ev=n=>EV[n[0]](n);
const CM={'=':o=>o===0,'<>':o=>o!==0,'<':o=>o<0,'>':o=>o>0,'<=':o=>o<=0,'>=':o=>o>=0};
function bi(op,a,b){if(op=='&')return T(a)+T(b);const c=CM[op];if(c)return c(Z(a,b));const x=N(a),y=N(b);if(op=='^'){if(x===0)return y===0?ER(E4):y<0?ER(E5):0;const p=x**y;return isNaN(p)?ER(E4):fin(p)}return fin({'+':x+y,'-':x-y,'*':x*y}[op]??(y===0?ER(E5):x/y))}
const AC=(a,l,h)=>{if(a.length<l||a.length>h)ER(E1)};
const RQ=a=>Q(a)||ER(E1);
const WN=a=>Math.trunc(N(ev(a)));
function side(a,l){AC(a,1,2);const t=T(ev(a[0]));const n=a.length>1?WN(a[1]):1;if(n<0)ER(E1);return l?t.slice(0,n):n?t.slice(-n):''}
function part(a,k){AC(a,1,1);const n=WN(a[0]);if(n<61||n>2958465)ER(E4);const d=new Date((n+EP)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const M=(a,f)=>{const x=NUM(a);return x.length?f(...x):0};
const F={__proto__:null,
SUM:a=>fin(NUM(a).reduce((s,v)=>s+v,0)),
AVERAGE:a=>{const x=NUM(a);return fin(x.reduce((s,v)=>s+v,0)/(x.length||ER(E5)))},
MIN:a=>M(a,Y),
MAX:a=>M(a,V),
COUNT:a=>{let n=0;for(const x of a){const q=Q(x);if(q){for(const v of C(q))if(typeof v=='number')n++}else{try{const v=ev(x);if(v!==null)N(v),n++}catch(e){if(!IE(e))throw e}}}return n},
IF:a=>{AC(a,2,3);return B(ev(a[0]))?ev(a[1]):a[2]?ev(a[2]):false},
VLOOKUP:a=>{AC(a,3,4);const v=ev(a[0]);if(v===null)ER(E2);const q=RQ(a[1]);const c=WN(a[2]);const ap=a[3]?B(ev(a[3])):true;if(c<1)ER(E1);if(c>q[2]-q[0]+1)ER(E3);const k=L(v,C([q[0],q[1],q[0],q[3]]),ap?1:0);if(k<0)ER(E2);return val(q[0]+c-1,q[1]+k)},
INDEX:a=>{AC(a,2,3);const q=RQ(a[0]);let r=WN(a[1]);let c=1;if(a[2])c=WN(a[2]);else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)ER(E1);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)ER(E3);return val(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{AC(a,2,3);const v=ev(a[0]);if(v===null)ER(E2);const q=RQ(a[1]);const t=a[2]?Math.sign(WN(a[2])):1;if(q[1]!==q[3]&&q[0]!==q[2])ER(E2);const k=L(v,C(q),t);if(k<0)ER(E2);return k+1},
CONCAT:a=>a.flatMap(x=>{const q=Q(x);return q?C(q):[ev(x)]}).reduce((s,v)=>{if(IE(v))throw v;return s+T(v)},''),
LEFT:a=>side(a,1),
RIGHT:a=>side(a,0),
LEN:a=>{AC(a,1,1);return T(ev(a[0])).length},
DATE:a=>{AC(a,3,3);const[y,m,d]=a.map(WN);if(y<1900||y>9999)ER(E4);const s=DD(y,m-1,d)-EP;if(s<61||s>2958465)ER(E4);return s},
YEAR:a=>part(a,0),
MONTH:a=>part(a,1),
DAY:a=>part(a,2),
};
function book(t){at=new Map();for(const l of t.split('\n')){if(!l)continue;const b=l.indexOf('\t'),c=l.charCodeAt(0)-64,r=+l.slice(1,b),x=l.slice(b+1),f=x[0]=='=';at.set(r*32+c,{c,r,f,s:l.slice(0,b),a:f?parse(x.slice(1)):null,v:f?void 0:x[0]=="'"?x.slice(1):x=='TRUE'?true:x=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(x)?+x:x})}const fl=[...at.values()].filter(x=>x.f);return fl.map(x=>{let v;try{v=val(x.c,x.r)}catch(e){v=CE(e)}return x.s+'\t'+(IE(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+ +v)+'\n'}).join('')}
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',book(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}

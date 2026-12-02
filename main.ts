import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const E=c=>({e:c}),R=v=>v?.e;
const N='#NUM!',D='#DIV/0!',L='#VALUE!',G='#REF!',H='#NAME?',A='#N/A',J='#CIRC!';
const F=x=>isFinite(x)?x:E(N);
const T=/\s*(?:(\d[\d.]*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?!\w)|([A-Za-z_]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){const t=[],sg=[],rc=[];let m;while(m=T.exec(s))t.push(m);let i=0;const o=v=>t[i]&&t[i][5]===v,b=(n,q)=>()=>{let a=n();while(t[i]&&q.includes(t[i][5]))a=['B',t[i++][5],a,n()];return a};function p(){let x=t[i++];if(x[1])return['L',+x[1]];if(x[2])return['L',x[2].slice(1,-1).replace(/""/g,'"')];if(x[3]){const[a,c]=x[3].replace(/\$/g,'').split(':').map(at);const g=!c?['R',a[0],a[1],a[0],a[1]]:['G',Math.min(a[0],c[0]),Math.min(a[1],c[1]),Math.max(a[0],c[0]),Math.max(a[1],c[1])];(!c?sg:rc).push(g);return g}if(x[4]){const w=x[4].toUpperCase();if(o('(')){i++;const a=[];if(!o(')'))for(a.push(k());o(',');a.push(k()))i++;i++;return['F',w,a]}return w==='TRUE'||w==='FALSE'?['L',w==='TRUE']:['N']}return(x=k(),i++,x)}const u=()=>{let a=o('-')||o('+')?['U',t[i++][5],u()]:p();while(o('%')){i++;a=['P',a]}return a},k=b(b(b(b(b(u,'^'),'*/'),'+-'),'&'),'<><=>=');return[k(),sg,rc]}
const NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*(%?)\s*$/i;
const nN=v=>v==null?0:R(v)?v:typeof v=='boolean'?+v:NR.test(v)?+RegExp.$1/(RegExp.$2?100:1):E(L);
const nS=v=>typeof v=='string'?v:v==null?'':R(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const nB=v=>R(v)?v:v==null?false:typeof v=='number'?v!==0:/^true$/i.test(v)?true:/^false$/i.test(v)?false:E(L);
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const cp=(a,b)=>{a??=[0,'',!1][rk(b)];b??=[0,'',!1][rk(a)];const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
function bn(o,a,b){if(o==='&')return(s=>R(s)?s:(t=>R(t)?t:s+t)(nS(b)))(nS(a));if(/^[=<>]/.test(o)){if(R(a))return a;if(R(b))return b;const c=cp(a,b);return eval('c'+(o==='='?'==':o==='<>'?'!=':o)+'0')}const x=nN(a);if(R(x))return x;const y=nN(b);if(R(y))return y;return o==='/'?y===0?E(D):F(x/y):o==='^'?x===0?y===0?E(N):y<0?E(D):0:(p=>p!==p?E(N):F(p))(x**y):F(o=='+'?x+y:o=='-'?x-y:x*y)}
function W(t){const M=new Map(),ord=[];for(const line of t.split('\n')){if(!line)continue;const[f,s]=line.split('\t'),[c,r]=at(f),x={c,r};if(s[0]==='='){x.a=P(s.slice(1));ord.push([f,c,r])}else x.v=s[0]==="'"?s.slice(1):({TRUE:true,FALSE:false})[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);M.set(r*32+c,x)}
const q0=n=>n[0]==='G'||n[0]==='R'?n.slice(1):null;
const gv=(c,r)=>{const k=r*32+c,x=M.get(k);if(!x)return null;if(!x.a)return x.v;if(ci.has(k))return E(J);if(x.v===undefined)x.v=ev(x.a[0])??0;return x.v};
const cs=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(gv(c,r));return o};
const ns=args=>{const o=[];for(const a of args){const q=q0(a);if(q){for(const v of cs(q)){if(R(v))return v;if(typeof v=='number')o.push(v)}}else{const v=nN(ev(a));if(R(v))return v;o.push(v)}}return o};
const sm=x=>x.reduce((s,y)=>s+y,0);
const ag=(a,f)=>{const x=ns(a);return R(x)?x:f(x)};
const lk=(v,l,t)=>{let f=-1;const r=rk(v);for(let k=0;k<l.length;k++){const x=l[k];if(x==null||R(x)||rk(x)!==r)continue;const o=cp(x,v);if(t===0){if(o===0)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const ti=a=>{const v=nN(ev(a));return R(v)?v:v|0};
const ac=(a,l,h)=>a.length>=l&&a.length<=h;
const sd=(a,left)=>{if(!ac(a,1,2))return E(L);const t=nS(ev(a[0]));if(R(t))return t;const n=a[1]?ti(a[1]):1;if(R(n)||n<0)return R(n)?n:E(L);return left?t.slice(0,n):n?t.slice(-n):''};
const pt=(a,k)=>{if(!ac(a,1,1))return E(L);let n=nN(ev(a[0]));if(R(n))return n;if((n=Math.floor(n))<61||n>2958465)return E(N);const d=new Date((n-25569)*864e5).toJSON().slice(0,10).split('-');return+d[k]};
const Fn={
SUM:a=>ag(a,x=>F(sm(x))),
AVERAGE:a=>ag(a,x=>x.length?F(sm(x)/x.length):E(D)),
MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=q0(x);if(q){for(const v of cs(q))if(typeof v=='number')n++}else{const v=ev(x);n+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!R(nN(v))?1:0}}return n},
IF:a=>{if(!ac(a,2,3))return E(L);const c=nB(ev(a[0]));if(R(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(!ac(a,3,4))return E(L);const v=ev(a[0]);if(R(v))return v;if(v==null)return E(A);const q=q0(a[1]);if(!q)return E(L);const c=ti(a[2]);if(R(c))return c;const p=a.length===4?nB(ev(a[3])):true;if(R(p))return p;if(c<1||c>q[2]-q[0]+1)return E(c<1?L:G);const k=lk(v,cs([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?E(A):gv(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(!ac(a,2,3))return E(L);const q=q0(a[0]);if(!q)return E(L);let r=ti(a[1]);if(R(r))return r;let c=1;if(a.length===3){c=ti(a[2]);if(R(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1||r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E(r<1||c<1?L:G);return gv(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(!ac(a,2,3))return E(L);const v=ev(a[0]);if(R(v))return v;if(v==null)return E(A);const q=q0(a[1]);if(!q)return E(L);let t=1;if(a.length===3){t=ti(a[2]);if(R(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return E(A);const k=lk(v,cs(q),t);return k<0?E(A):k+1},
CONCAT:a=>{let s='';for(const x of a){const q=q0(x);for(const v of q?cs(q):[ev(x)]){const t=nS(v);if(R(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(!ac(a,1,1))return E(L);const t=nS(ev(a[0]));return R(t)?t:t.length},
DATE:a=>{if(!ac(a,3,3))return E(L);const p=a.map(ti);for(const v of p)if(R(v))return v;const[y,m,d]=p;if(y<1900||y>9999)return E(N);const mo=y*12+m-1,yy=Math.floor(mo/12),s=Date.UTC(yy,mo-yy*12,1)/864e5+d-1+25569;return s<61||s>2958465?E(N):s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){switch(n[0]){case'L':return n[1];case'N':return E(H);case'R':return gv(n[1],n[2]);case'G':return E(L);case'U':{const v=ev(n[2]);if(n[1]==='+')return v;const x=nN(v);return R(x)?x:-x||0}case'P':{const x=nN(ev(n[1]));return R(x)?x:x/100}case'F':return Fn[n[1]]?.(n[2])??E(H);default:return bn(n[1],ev(n[2]),ev(n[3]))}}
const dp=new Map();
for(const[k,x]of M){if(!x.a)continue;const o=new Set();for(const s of x.a[1]){const k2=s[2]*32+s[1];if(M.get(k2)?.a)o.add(k2)}for(const g of x.a[2])for(const[k2,y]of M)if(y.a&&y.c>=g[1]&&y.c<=g[3]&&y.r>=g[2]&&y.r<=g[4])o.add(k2);dp.set(k,[...o])}
const ci=new Set();
for(const k of dp.keys()){const s=new Set(dp.get(k)),q=[...s];while(q.length){const w=q.pop();if(w===k){ci.add(k);break}for(const y of dp.get(w))if(!s.has(y)){s.add(y);q.push(y)}}}
const fm=v=>R(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+v;
return ord.map(([f,c,r])=>f+'\t'+fm(gv(c,r))+'\n').join('')}
for(const id of readdirSync(I).sort()){const d=O+'/'+id;mkdirSync(d,{recursive:!0});writeFileSync(d+'/values.txt',W(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}

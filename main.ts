import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const er=c=>({e:c}),isE=v=>v?.e!=null;
const[V,D,R,N,A,U,C]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(er);
const isN=v=>typeof v=='number',isS=v=>typeof v=='string',isB=v=>typeof v=='boolean';
const TR=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const CP=['=','<>','<','>','<=','>='];
const co=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const tk=s=>{const o=[];let a=0;s=s.trimEnd();while(a<s.length){TR.lastIndex=a;const m=TR.exec(s);a=TR.lastIndex;let k=1;while(m[k]==null)k++;o.push([k,m[k]]);}return o;};
const ps=s=>{const t=tk(s);let i=0;
const io=v=>t[i]&&t[i][0]==5&&t[i][1]==v;
const bn=(nx,op)=>()=>{let a=nx();while(t[i]&&t[i][0]==5&&op.includes(t[i][1])){const o=t[i++][1];a=[7,o,a,nx()];}return a;};
const pr=()=>{const x=t[i++];
if(x[0]<3)return[0,x[0]==1?+x[1]:x[1].slice(1,-1).replaceAll('""','"')];
if(x[0]==3){const p=x[1].replaceAll('$','').split(':'),a=co(p[0]),b=co(p[1]||p[0]);return p.length<2?[1,a[0],a[1]]:[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];}
if(x[0]==4){const w=x[1].toUpperCase();if(io('(')){i++;const a=[];for(;;){if(io(')'))break;a.push(cm());if(!io(','))break;i++;}i++;return[6,w,a];}return w=='TRUE'||w=='FALSE'?[0,w=='TRUE']:[3,w];}
const e=cm();i++;return e;};
const un=()=>io('-')||io('+')?[4,t[i++][1],un()]:pr();
const pc=()=>{let a=un();while(io('%')){i++;a=[5,a];}return a;};
let cm=pc;for(const o of['^','*/','+-','&',CP])cm=bn(cm,o);
return cm();};
const df=(y,m,d)=>Date.UTC(y,m-1,d)/864e5+25569;
const cf=d=>{const t=new Date((d-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()];};
const ko=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const fm=v=>isE(v)?v.e:isB(v)?v?'TRUE':'FALSE':isS(v)?JSON.stringify(v):''+(v||0);
const sh=cl=>{
const at=new Map();
for(const c of cl){const t=c.content,f=t[0]=='=';at.set(c.r*32+c.c,{...c,f,a:f?ps(t.slice(1)):null,v:f?undefined:ko(t)});}
const Fs=[...at.values()].filter(x=>x.f);
const nm=(n,S,Q)=>{const k=n[0];if(k==1||k==2)(k==1?S:Q).push(n);else if(k==7){nm(n[2],S,Q);nm(n[3],S,Q);}else if(k==6)for(const a of n[2])nm(a,S,Q);else if(k>3)nm(n[k==4?2:1],S,Q);};
const dp=new Map();
for(const f of Fs){const S=[],Q=[];nm(f.a,S,Q);const o=new Set();
for(const s of S){const g=at.get(s[2]*32+s[1]);if(g&&g.f)o.add(g);}
for(const q of Q)for(const g of Fs)if(g.c>=q[1]&&g.c<=q[3]&&g.r>=q[2]&&g.r<=q[4])o.add(g);
dp.set(f,o);}
const cc=new Set();
const cyc=f=>{const sn=new Set([f]),st=[...dp.get(f)];while(st.length){const w=st.pop();if(w==f)return 1;if(!sn.has(w)){sn.add(w);st.push(...dp.get(w));}}return 0;};
for(const f of Fs)if(cyc(f))cc.add(f);
const fin=x=>isFinite(x)?x:U;
const cv=(c,r)=>{const x=at.get(r*32+c);if(!x||!x.f)return x?x.v:null;if(cc.has(x))return C;if(x.v===undefined)x.v=ev(x.a)??0;return x.v;};
const tn=v=>{if(isN(v))return v;if(v==null)return 0;if(isE(v))return v;if(isB(v))return v?1:0;const s=v.trim(),p=s.endsWith('%'),n=+(p?s.slice(0,-1):s);return s&&n===n?p?n/100:n:V;};
const tt=v=>isS(v)?v:v==null?'':isE(v)?v:isB(v)?v?'TRUE':'FALSE':''+(+v.toPrecision(15)||0);
const tb=v=>{if(isB(v))return v;if(isE(v))return v;if(v==null)return false;if(isN(v))return v!==0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:V;};
const zb=(v,w)=>v==null?(isN(w)?0:isS(w)?'':false):v;
const od=(a,b)=>{a=zb(a,b);b=zb(b,a);const t=typeof a,u=typeof b;if(t!=u)return t=='boolean'||u=='number'?1:-1;if(t=='string'){const l=a.toLowerCase(),m=b.toLowerCase();return l<m?-1:l>m?1:0;}const p=+a,q=+b;return p<q?-1:p>q?1:0;};
const rc=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null;
const cs=q=>{const o=[];for(let r=q[2],c;r<=q[4];r++)for(c=q[1];c<=q[3];c++)o.push(cv(c,r));return o;};
const ns=a=>{const o=[];for(const x of a){const q=rc(x);for(const v of q?cs(q):[tn(ev(x))]){if(isE(v))return v;if(isN(v))o.push(v);}}return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||isE(x)||typeof x!=typeof v)continue;const o=od(x,v);if(!t){if(o===0)return k;}else if(t==1?o<=0:o>=0)f=k;else break;}return f;};
const it=x=>{const v=tn(ev(x));return isE(v)?v:Math.trunc(v);};
const nc=(a,l,h)=>a.length<l||a.length>h;
const sd=(a,l)=>{if(nc(a,1,2))return V;const t=tt(ev(a[0]));if(isE(t))return t;const n=a.length==2?it(a[1]):1;if(isE(n))return n;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n);};
const pt=(a,k)=>{if(nc(a,1,1))return V;let n=tn(ev(a[0]));if(isE(n))return n;n=Math.floor(n);if(n<61||n>2958465)return U;return cf(n)[k];};
const ag=f=>a=>{const x=ns(a);return isE(x)?x:f(x);};
const F={
SUM:ag(x=>fin(x.reduce((s,v)=>s+v,0))),
AVERAGE:ag(x=>x.length?fin(x.reduce((s,v)=>s+v,0)/x.length):D),
MIN:ag(x=>x.length?Math.min(...x):0),
MAX:ag(x=>x.length?Math.max(...x):0),
COUNT(a){let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cs(q))n+=isN(v)?1:0;continue;}const v=ev(x);n+=isN(v)||isB(v)?1:isS(v)&&!isE(tn(v))?1:0;}return n;},
IF(a){if(nc(a,2,3))return V;const c=tb(ev(a[0]));return isE(c)?c:c?ev(a[1]):a.length==3?ev(a[2]):false;},
VLOOKUP(a){if(nc(a,3,4))return V;const v=ev(a[0]);if(isE(v))return v;if(v==null)return A;const q=rc(a[1]);if(!q)return V;const c=it(a[2]);if(isE(c))return c;const ap=a.length==4?tb(ev(a[3])):true;if(isE(ap))return ap;if(c<1)return V;if(c>q[3]-q[1]+1)return R;const k=lk(v,cs([2,q[1],q[2],q[1],q[4]]),ap?1:0);if(k<0)return A;return cv(q[1]+c-1,q[2]+k);},
INDEX(a){if(nc(a,2,3))return V;const q=rc(a[0]);if(!q)return V;let r=it(a[1]);if(isE(r))return r;let c=1;if(a.length==3){c=it(a[2]);if(isE(c))return c;}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return R;return cv(q[1]+c-1,q[2]+r-1);},
MATCH(a){if(nc(a,2,3))return V;const v=ev(a[0]);if(isE(v))return v;if(v==null)return A;const q=rc(a[1]);if(!q)return V;let t=1;if(a.length==3){t=it(a[2]);if(isE(t))return t;t=Math.sign(t);}if(q[2]!=q[4]&&q[1]!=q[3])return A;const k=lk(v,cs(q),t);return k<0?A:k+1;},
CONCAT(a){let s='';for(const x of a){const q=rc(x);for(const v of q?cs(q):[ev(x)]){const t=tt(v);if(isE(t))return t;s+=t;}}return s;},
LEN(a){if(nc(a,1,1))return V;const t=tt(ev(a[0]));return isE(t)?t:t.length;},
DATE(a){if(nc(a,3,3))return V;const p=a.map(it),e=p.find(isE);if(e)return e;if(p[0]<1900||p[0]>9999)return U;const s=df(p[0],p[1],p[2]);if(s<61||s>2958465)return U;return s;},
};
F.LEFT=a=>sd(a,1);F.RIGHT=a=>sd(a,0);F.YEAR=a=>pt(a,0);F.MONTH=a=>pt(a,1);F.DAY=a=>pt(a,2);
const EH=[n=>n[1],n=>cv(n[1],n[2]),()=>V,()=>N,n=>{const x=tn(ev(n[2]));return n[1]=='+'?ev(n[2]):isE(x)?x:-x||0;},n=>{const x=tn(ev(n[1]));return isE(x)?x:x/100;},n=>{const f=F[n[1]];return f===undefined?N:f(n[2]);},n=>bi(n[1],ev(n[2]),ev(n[3]))];
const ev=n=>EH[n[0]](n);
const bi=(o,a,b)=>{
if(o=='&'){const s=tt(a);if(isE(s))return s;const t=tt(b);return isE(t)?t:s+t;}
if(CP.includes(o)){if(isE(a))return a;if(isE(b))return b;const c=od(a,b);return[c==0,c!=0,c<0,c>0,c<=0,c>=0][CP.indexOf(o)];}
const x=tn(a);if(isE(x))return x;const y=tn(b);if(isE(y))return y;
if(o=='/'&&!y)return D;
if(o=='^'&&!x&&!y)return U;
if(o=='^'&&!x&&y<0)return D;
return fin(o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:o=='/'?x/y:Math.pow(x,y));};
return cv;
};
for(const id of fs.readdirSync(I).sort()){
const tx=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8');
const cl=[];
for(const l of tx.split('\n'))if(l){const p=l.split('\t');cl.push({ref:p[0],c:p[0].charCodeAt(0)-64,r:+p[0].slice(1),content:p[1]});}
const cv2=sh(cl);
fs.mkdirSync(O+'/'+id,{recursive:true});
fs.writeFileSync(O+'/'+id+'/values.txt',cl.filter(x=>x.content[0]=='=').map(x=>x.ref+'\t'+fm(cv2(x.c,x.r))+'\n').join(''));
}

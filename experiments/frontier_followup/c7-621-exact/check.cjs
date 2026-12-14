const fs0=require('fs');const M=new Map(JSON.parse(fs0.readFileSync(process.argv[2],'utf8')).vertices.map((a,i)=>[i,a.map(BigInt)]));
const ab=x=>x<0n?-x:x;const sq=x=>x*x;
const gcd=(a,b)=>b?gcd(b,a%b):ab(a);
const norm=(v)=>{
  let d=gcd(gcd(v[0],v[1]),v[2]);if(v[2]<0n)d=-d;
  return v.map(w=>w/d);
};
const subvec=(a,b)=>a.map((u,i)=>u-b[i]);
const eval3=(a,p)=>a[0]*p[0]+a[1]*p[1]+a[2]*p[2];
const key=(p)=>p.join(',');
const edge=(p,q,s,t)=>norm(p.map((v,i)=>s*q[i]-t*v));
const clip=(poly,h)=>{
  let out=[];
  const push=q=>{if(!out.length||key(out.at(-1))!==key(q))out.push(q)};
  for(let k=0;k<poly.length;k++){
    let p=poly[k],q=poly[(k+1)%poly.length],s=eval3(h,p),t=eval3(h,q);
    if(s>=0n)push(p);if((s>0n&&t<0n)||(s<0n&&t>0n))push(edge(p,q,s,t));
  }
  if(out.length>1&&key(out[0])===key(out.at(-1)))out.pop();
  return out;
};
const reduce=h=>{
 const d=gcd(gcd(h[0],h[1]),h[2]);return d?h.map(x=>x/d):h;
};
const average=poly=>{
 let c=1n;for(const q of poly)c=c*q[2]/gcd(c,q[2]);
 return norm([poly.reduce((s,q)=>s+q[0]*(c/q[2]),0n),poly.reduce((s,q)=>s+q[1]*(c/q[2]),0n),BigInt(poly.length)*c]);
};
const Pmax=[...M.values()].flat().map(ab).reduce((a,b)=>a>b?a:b);
const rad=120n*(8n*Pmax*Pmax+1n)**5n;
const gt=(a,b)=>a[0]*b[1]>b[0]*a[1],frac=(n,d)=>d<0n?[-n,-d]:[n,d];
const order=(a,b)=>a>b?1:a<b?-1:0;
const clamp=(lo,hi,L,h)=>{
 if(!L)return [lo,hi];
 const a=L.filter(v=>v<h).sort(order).at(-1),b=L.filter(v=>v>h).sort(order)[0];
 return [a===undefined?lo:(a+h)/2n,b===undefined?hi:(b+h)/2n];
};

function fit(T,S){
 const V=T.filter(x=>S.has(x)), N=[...S].filter(x=>!T.includes(x));
 if(!V.length||!N.length)return {ok:true};
 let poly=[[-rad,-rad,1n],[rad,-rad,1n],[rad,rad,1n],[-rad,rad,1n]];
 const planes=[], used=new Set;
 const note=L=>{for(const v of L)used.add(v);};
 const deny=()=>({ok:false,used});
 const apply=(h,L)=>{
  if(h[0]===0n&&h[1]===0n){if(h[2]<=0n){note(L);poly=[];}return;}
  if(poly.some(p=>eval3(h,p)<0n)){note(L);poly=clip(poly,h);}
 };
 for(const v of N)for(const w of V){
  const P=M.get(v),Q=M.get(w),[x,y,z]=subvec(P,Q);
  const h=[-2n*x,-2n*y,P.reduce((s,v,k)=>s+sq(v)-sq(Q[k]),0n)];
  const g=-2n*z;planes.push([h,g,v,w]);
  if(!g)apply(h,[v,w]);
  if(!poly.length)return deny();
 }
 for(let n=0;n<700;n++){
  const pt=average(poly);let lo,hi,L,H;
  for(const [h,g,v,w]of planes){
   const b=eval3(h,pt);
   if(!g){if(b<=0n){note([v,w]);return deny();}continue;}
   const t=frac(-b,g*pt[2]);
   if(g>0n&&(!lo||gt(t,lo))){lo=t;L=[h,g,v,w];}
   if(g<0n&&(!hi||gt(hi,t))){hi=t;H=[h,g,v,w];}
  }
  if(!lo||!hi||gt(hi,lo)){
   const z=lo&&hi ? [lo[0]*hi[1]+hi[0]*lo[1],2n*lo[1]*hi[1]] :
    lo ? [lo[0]+lo[1],lo[1]] : hi ? [hi[0]-hi[1],hi[1]] : [0n,1n];
   return {ok:true,C:[[pt[0],pt[2]],[pt[1],pt[2]],z].map(k=>k.map(String))};
  }
  const [a,p,i,j]=L,[b,q,k,l]=H;
  const h=reduce(b.map((w,i)=>p*w-q*a[i]));
  if(poly.every(v=>eval3(h,v)>=0n)){
   if(!poly.every(v=>eval3(h,v)===0n))throw Error('strict cut');
   note([i,j,k,l]);return deny();
  }
  apply(h,[i,j,k,l]);
  if(!poly.length)return deny();
 }
 throw Error('excess cuts');
}

const r=JSON.parse(fs0.readFileSync(process.argv[3],'utf8').trim().split('\n').at(-1));
const old=r.positives.map(t=>t.targets)
for(let i=0;i<27;i++)for(let j=0;j<27;j++){
 let [a,b,c]=[Math.floor(i/9),Math.floor(i/3)%3,i%3], [x,y,z]=[Math.floor(j/9),Math.floor(j/3)%3,j%3];
 if(b==y&&a!=x&&c!=z)old.push([i,54+9*x+3*b+c,108+j]);
 if(b!=y&&a==x&&c!=z)old.push([i,27+i,108+j]);
 if(b!=y&&c==z&&a!=x)old.push([i,81+j,108+j]);
}
const S=new Set(M.keys())
const D=BigInt(JSON.parse(fs0.readFileSync(process.argv[2])).D)
for(let [i,p] of M)M.set(i,p.map((a,k)=>10000n*a+D*(i===30?[800n,1200n,200n][k]:i===33?[1438n,651n,71n][k]:0n)))
for(let [i,p]of M)M.set(i,p.map(q=>q*100000n))
for(let [i,d]of [[80, [1414788155, 17351781, 347751]], [71, [22600902, 2727222, 214803]], [44, [-849308942, 15819237, 270065]], [17, [-932286416, 16010798, 286640]],[3, [820502433, 3877922, 310201]], [6, [633429488, 8422019, 596891]], [10, [-529393389, 44356635, 2063865]], [11, [-1267532601, 86587193, 4215358]], [13, [270581687, 3981242, 118899]], [14, [-228288367, 17486656, 751854]], [16, [310279155, 3168675, 105576]], [17, [506958076, 364017, 41533]], [19, [171220452, 40387838, 843298]], [20, [-276872055, 4768410, 140993]], [22, [100842039, 32176294, 691513]], [23, [250882217, 27638370, 570677]], [25, [572948911, 55503642, 1144443]], [30, [-172361351, 3146538, -1006811]], [33, [-191042376, 6190624, -1561096]], [37, [-166578968, 25203175, 1376736]], [38, [-1294969302, 88751259, 4310653]], [40, [164668510, 6709260, 203641]], [41, [-268178219, 18859771, 806721]], [43, [261263749, 4223400, 140704]], [44, [398224496, 1379511, 84445]], [46, [170897498, 40282625, 836347]], [47, [-277944257, 4717854, 119291]], [49, [100701659, 32094149, 685909]], [50, [249135380, 27565433, 562581]], [52, [573833648, 55254507, 1127664]], [55, [30600000, -125000000, -1800000]], [57, [-269522009, 3244007, 1013638]], [58, [24969385, 868627103, -3274475]], [59, [48725408, -173274348, -1395546]], [60, [-251339231, 3366306, 238885]], [61, [318246198, 2105895619, -12307740]], [62, [1122, -279848893, -56]], [63, [1220, -317446863, -100]], [64, [50388766, 18655765, 1043724]], [65, [-440389387, -247425, 100]], [66, [5162100, 263349652, -427412]], [67, [72308331, 15201406, 626184]], [68, [143831795, 8436411, 223735]], [69, [8507648, 345225014, -755486]], [70, [242569942, 18972587, 535599]], [71, [382407252, 16178080, 390465]], [72, [11323, -407723549, -3642]], [73, [26705768, -276632, 41464]], [74, [-172770037, 10568861, 273149]], [75, [2030509, -15558255, -69022]], [76, [-135237700, 1810156, 47118]], [77, [-54642155, 1664811, 33996]], [78, [5230288, 343068442, -271600]], [79, [-188298890, 2049806, 41853]], [82, [0, 40, 0]], [85, [49894002, 326979162, -1480835]], [86, [230613, 880510080, -113202]], [88, [1758098, 252053385, -148021]], [89, [444919794, 2807890881, -11708442]], [90, [9895452, -489220233, -4711639]], [93, [10416705, -151372811, -2446659]], [96, [2438764, 543732487, -216564]], [99, [3533716, -747972360, -1680304]], [102, [1606917, -83070918, -627021]], [105, [1891652, -63349811, -467887]], [112, [49858432, 322110812, -1463283]], [113, [1065731, 898205525, -138758]], [115, [2027844, 191532973, -128176]], [116, [454408623, 2854934518, -11958263]], [117, [9915255, -493768377, -4721034]], [120, [10521065, -154592988, -2443032]], [123, [2857470, 540423165, -197155]], [126, [3169457, -656314104, -1508784]], [129, [902313, 114171015, -429192]], [132, [2089052, -60693293, -462264]]])M.set(i,M.get(i).map((q,k)=>q+D*BigInt(d[k])))
const extra=[[53, 80, 132], [53, 80, 133], [53, 80, 107],[28, 55, 82], [10, 55, 82], [19, 55, 82], [30, 57, 84], [30, 57, 112], [31, 58, 85], [13, 58, 85], [22, 58, 85], [30, 57, 113], [32, 59, 86], [14, 59, 86], [23, 59, 86], [33, 60, 87], [33, 60, 115], [34, 61, 88], [16, 61, 88], [25, 61, 88], [33, 60, 116], [35, 62, 89], [17, 62, 89], [36, 63, 90], [37, 64, 117], [38, 65, 117], [18, 63, 90], [37, 64, 91], [38, 65, 118], [37, 64, 119], [38, 65, 92], [3, 66, 93], [39, 66, 93], [40, 67, 120], [41, 68, 120], [21, 66, 93], [40, 67, 94], [41, 68, 121], [40, 67, 122], [41, 68, 95], [6, 69, 96], [42, 69, 96], [43, 70, 123], [44, 71, 123], [24, 69, 96], [43, 70, 97], [44, 71, 124], [43, 70, 125], [44, 71, 98], [9, 72, 99], [45, 72, 99], [46, 73, 126], [47, 74, 126], [46, 73, 100], [47, 74, 127], [46, 73, 128], [47, 74, 101], [3, 75, 102], [12, 75, 102], [48, 75, 102], [49, 76, 129], [50, 77, 129], [49, 76, 103], [50, 77, 130], [49, 76, 131], [50, 77, 104], [6, 78, 105], [15, 78, 105], [51, 78, 105], [52, 79, 132], [52, 79, 106]]
const out=old.concat(extra)
if(out.length!==621||new Set(out.map(key)).size!==621||!extra.every(T=>r.negative.some(x=>key(x.targets)===key(T))))throw Error('roster')
let tested=0
for(let T of out){
 let f=fit(T,S);if(!f.ok)throw Error(T);
 let [[a,b],[c,d],[e,g]]=f.C.map(s=>s.map(BigInt)),v=[a*d*g,b*c*g,b*d*e],n=b*d*g;
 let lo,hi;
 for(let [i,p] of M){
  let q=n*eval3(p,p)-2n*eval3(p,v);
  if(T.includes(i)){if(lo==null||lo<q)lo=q}
  else if(hi==null||hi>q)hi=q;
 }
 if(n<=0n||!(lo<hi))throw Error('strict '+T);
 const w=[...v,n],den=w.reduce(gcd);const vv=w.map(x=>x/den)
 console.log(JSON.stringify([T,vv.map(String)]));tested+=M.size
}
console.error('strict',out.length,tested)

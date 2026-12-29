'use strict';
// Independent arithmetic replay. Run: node A1-volume-ellipsoid-query-batch-compression-replay.js
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){const t=a%b;a=b;b=t;}return a||1n;}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denominator');if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,abs=a=>[a[0]<0n?-a[0]:a[0],a[1]];
const eq=(a,b)=>cmp(a,b)===0,Z=Q(0),ONE=Q(1),HALF=Q(1,2),minQ=(a,b)=>cmp(a,b)<=0?a:b;
function assert(x,msg){if(!x)throw Error(msg);}
function solve(A,B){let n=A.length,M=A.map((a,i)=>a.concat(B[i])),b=B[0].length;
 for(let j=0;j<n;j++){let k=j;while(k<n&&eq(M[k][j],Z))k++;assert(k<n,'singular');[M[k],M[j]]=[M[j],M[k]];
 let p=M[j][j];for(let i=j;i<n+b;i++)M[j][i]=div(M[j][i],p);
 for(let r=0;r<n;r++)if(r!==j&&!eq(M[r][j],Z)){p=M[r][j];for(let i=j;i<n+b;i++)M[r][i]=sub(M[r][i],mul(p,M[j][i]));}}
 return M.map(a=>a.slice(n));}
function psdRank(G){let A=G.map(r=>r.slice()),n=G.length,rank=0;
 for(let i=0;i<n;i++){let p=A[i][i];assert(cmp(p,Z)>=0,'not PSD');if(eq(p,Z)){for(let j=i+1;j<n;j++)assert(eq(A[i][j],Z),'zero diag nonzero row');continue;}rank++;
 for(let j=i+1;j<n;j++)for(let k=j;k<n;k++)A[j][k]=A[k][j]=sub(A[j][k],div(mul(A[i][j],A[i][k]),p));}return rank;}

const dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z);
const scale=(a,s)=>a.map(x=>mul(x,s)),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),plus=(a,b)=>a.map((x,i)=>add(x,b[i]));
const ident=r=>Array.from({length:r},(_,i)=>Array.from({length:r},(_,j)=>Q(i===j?1:0)));
const sq=x=>mul(x,x);

const b=Q(8,15),k=Q(27,20),C=Q(107,100);
const maxQ=(a,b)=>cmp(a,b)>=0?a:b;
function isqrt(n){if(n<=0n)return 0n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)/2n;if(y>=x)return x;x=y;}}
const scaleRoot=100000000n;
function sqrtLo(q){assert(cmp(q,Z)>=0,'sqrt nonnegative');return Q(isqrt(q[0]*scaleRoot*scaleRoot/q[1]),scaleRoot);}
function sqrtHi(q){let x=sqrtLo(q);return eq(sq(x),q)?x:add(x,Q(1,scaleRoot));}
function kill(s0,s1,x0,x1){
 if(cmp(x0,s1)>0)return 1;
 const xmax=div(sub(k,sq(s0)),Q(2));
 if(cmp(x0,xmax)>0)return 2;
 x1=minQ(x1,minQ(s1,xmax));
 if(cmp(x1,Z)<=0)return 3;
 const H=add(mul(mul(Q(2),b),s1),sq(b)),W=sub(add(s1,b),HALF);
 let wl=div(sub(C,mul(HALF,H)),mul(Q(2),x1));
 if(cmp(wl,W)>0)return 4;
 let y2=sub(sq(s0),sq(x1)),Zhi=null;
 if(cmp(y2,Z)>0){
  const zz=div(sq(H),mul(Q(16),y2));
  wl=maxQ(wl,sqrtLo(maxQ(Z,sub(C,zz))));
  if(cmp(wl,W)>0)return 5;
  Zhi=sqrtHi(zz);
 }
 let horizontal=sq(add(wl,HALF));
 if(cmp(horizontal,sq(add(s1,b)))>0)return 6;
 if(Zhi!==null){
   const ml=sub(sqrtLo(add(add(ONE,sq(s0)),mul(Q(2),x0))),b);
   let zlo=sqrtLo(maxQ(Z,sub(sq(maxQ(Z,ml)),Q(1,4))));
   const vertical=sq(maxQ(Z,sub(zlo,Zhi)));
   if(cmp(add(horizontal,vertical),sq(add(s1,b)))>0)return 7;
 }
 return 0;
}
function boxCertificates(){
 let stack=[[HALF,ONE,Z,ONE,0]],counts=Array(8).fill(0),nodes=0,depth=0,maxStack=0,unresolved=[],leaves=[];
 while(stack.length){let [s0,s1,x0,x1,d]=stack.pop();nodes++;depth=Math.max(depth,d);const q=kill(s0,s1,x0,x1);if(q){counts[q]++;leaves.push({box:[s0,s1,x0,x1].map(x=>x.join('/')),reason:q});continue;}
 if(d>=42){unresolved.push([s0,s1,x0,x1].map(x=>x.join('/')));if(unresolved.length>10)break;continue;}
 if(cmp(sub(s1,s0),sub(x1,x0))>=0){let sm=mul(HALF,add(s0,s1));stack.push([s0,sm,x0,x1,d+1],[sm,s1,x0,x1,d+1]);}
 else{let xm=mul(HALF,add(x0,x1));stack.push([s0,s1,x0,xm,d+1],[s0,s1,xm,x1,d+1]);}
 maxStack=Math.max(maxStack,stack.length);
 }
 
 // Independent coverage audit of final closed rectangles: rational area,
 // pairwise disjoint interiors, containment in the root, and local prune.
 const parsed=leaves.map(v=>({q:v.reason,B:v.box.map(x=>Q(...x.split('/')))}));
 let area=Z,overlapChecks=0;
 for(let i=0;i<parsed.length;i++){let {q,B}=parsed[i];let [s0,s1,x0,x1]=B;
  assert(cmp(s0,HALF)>=0&&cmp(s1,ONE)<=0&&cmp(x0,Z)>=0&&cmp(x1,ONE)<=0&&cmp(s0,s1)<0&&cmp(x0,x1)<0,'leaf in initial rectangle');
  assert(kill(...B)===q,'independent leaf local reason check');
  area=add(area,mul(sub(s1,s0),sub(x1,x0)));
  for(let j=0;j<i;j++){let [u0,u1,v0,v1]=parsed[j].B;assert(cmp(maxQ(s0,u0),minQ(s1,u1))>=0||cmp(maxQ(x0,v0),minQ(x1,v1))>=0,'leaf interiors disjoint');overlapChecks++;}
 }
 assert(eq(area,HALF),'all root rectangle area exactly covered');
 return {counts,nodes,depth,maxStack,unresolved,leafCount:leaves.length,area:area.join('/'),overlapChecks,leaves};
}

function interior(){
 let z2=Q(293,400),h2=Q(107,400),R0=Q(29,50);
 assert(cmp(z2,sq(Q(17,20)))>0,'z lower');
 assert(cmp(z2,sq(Q(25,29)))<0,'switch radius > .58');
 assert(cmp(sq(div(sub(sub(Q(47,20),sq(R0)),ONE),Q(2))),h2)<0,'upper horizontal below H0');
 const rhs=add(Q(32,51),Q(64,225)),lhs=sub(mul(Q(4),z2),Q(2));
 assert(cmp(lhs,rhs)>0&&cmp(mul(Q(4),Q(17,20)),Q(16,15))>0,'exact switch inequality and derivative');
 assert(eq(add(z2,h2),ONE),'sum z0²+H0²');
 return {lhs:lhs.join('/'),rhs:rhs.join('/'),margin:sub(lhs,rhs).join('/')};
}
const dist=(a,b)=>dot(minus(a,b),minus(a,b));
function reflect(q,a,b){let v=minus(b,a);return minus(plus(a,scale(v,mul(Q(2),div(dot(minus(q,a),v),dot(v,v))))),minus(q,a));}
let seed=987123;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
function select(P,Qq){
 let D=Qq.map(q=>P.map(p=>dist(q,p))),w=D.map(row=>row.map((x,i)=>({x,i})).sort((a,b)=>cmp(a.x,b.x)||a.i-b.i)[0].i),S=[...new Set(w)],m=P.map((_,i)=>D.map(row=>row[i]).sort(cmp)[0]);
 if(S.length<=1)return {S:S.length,selected:null,bad:0,badShort:0,mirrorClasses:0};
 let pairs=[],amin=null;for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){let a=S[i],b=S[j],d=dist(P[a],P[b]);if(amin===null||cmp(d,amin)<0)amin=d;pairs.push({a,b,d,m:maxQ(m[a],m[b])});}
 const limit=mul(Q(107,100),amin);
 let chosen=pairs.filter(p=>cmp(p.d,limit)<=0).sort((a,b)=>cmp(a.m,b.m)||a.a-b.a||a.b-b.b)[0];
 let bad=0,badShort=0,mirrorClasses=0;
 for(let p of pairs){let M=new Map(),fails=false;for(let i=0;i<D.length;i++){let key=D[i][p.a].join('/')+';'+D[i][p.b].join('/');if(!M.has(key))M.set(key,{w:w[i],c:1});else{let old=M.get(key);old.c++;if(old.w!==w[i])fails=true;}}
  if(fails){bad++;if(cmp(p.d,limit)<=0)badShort++;}
  if(p===chosen){assert(!fails,'short edge minimal max feasible minima has no literal mirror conflict');mirrorClasses=[...M.values()].filter(x=>x.c>1).length;}}
 return {S:S.length,selected:[chosen.a,chosen.b],bad,badShort,mirrorClasses};
}
function banks(){
 let stats={banks:0,points:0,actualSites:0,fullFour:0,badPairs:0,badShortPairs:0,chosenMirrorClasses:0,mirrorConstructed:0,eligible:0},records=[];
 for(let z=0;z<200;z++){let n=4+rnd(3),P=[],attempt=0;
  while(P.length<n&&attempt++<200){let q=[Q(rnd(281)-140,100),Q(rnd(281)-140,100)];
   if(cmp(dot(q,q),Q(23,10))<=0&&P.every(p=>cmp(dist(p,q),ONE)>=0))P.push(q);}
  if(P.length<n)continue;
  let d=Q(13,50),width=mul(Q(2),d),lo=P.map(p=>maxQ(Z,sub(sqrtLo(dot(p,p)),mul(width,Q(rnd(101),100))))),hi=lo.map(x=>add(x,width));
  let Qq=[],keys=new Set();
  function accept(q){let key=q.map(x=>x.join('/')).join(',');if(keys.has(key))return false;let DD=P.map(p=>dist(p,q));
   if(DD.some((x,i)=>cmp(x,sq(lo[i]))<0||cmp(x,sq(hi[i]))>0)||cmp(DD.sort(cmp)[0],ONE)>0)return false;keys.add(key);Qq.push(q);return true;}
  accept([Z,Z]);for(let i=0;i<80;i++)accept([Q(rnd(201)-100,100),Q(rnd(201)-100,100)]);
  if(!Qq.length)continue;let original=Qq.slice();
  for(let q of original)for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){stats.mirrorConstructed++;let p=reflect(q,P[i],P[j]);assert(eq(dist(p,P[i]),dist(q,P[i]))&&eq(dist(p,P[j]),dist(q,P[j])),'literal reflected equality');accept(p);}
  let s=select(P,Qq);stats.banks++;stats.points+=Qq.length;stats.actualSites+=P.length;stats.eligible+=s.S;if(s.S>=4)stats.fullFour++;stats.badPairs+=s.bad;stats.badShortPairs+=s.badShort;stats.chosenMirrorClasses+=s.mirrorClasses;
  if(s.bad&&records.length<8)records.push({z,S:s.S,points:Qq.length,bad:s.bad,badShort:s.badShort,selected:s.selected});
 }

 // Targeted multiple-winner banks: all stations on a rational common circle.
 // Each station has an explicit near-origin witness in its own direction.
 function unit(t){const den=add(ONE,sq(t));return [div(sub(ONE,sq(t)),den),div(mul(Q(2),t),den)];}
 let cyclic={banks:0,points:0,possibleFour:0,possibleFive:0,badPairs:0,badShortPairs:0,chosenMirrorClasses:0,mirrorConstructed:0,intervalChecks:0};
 for(let g=0;g<144;g++){
  let n=g%2?4:5,rot=unit(Q(g+7,3*g+11)),r=Q(90+g%10,100),R=n===4?[[ONE,Z],[Z,ONE],[Q(-1),Z],[Z,Q(-1)]]:[unit(Z),unit(Q(73,100)),unit(Q(308,100)),unit(Q(-308,100)),unit(Q(-73,100))];
  let P=R.map(p=>scale([sub(mul(p[0],rot[0]),mul(p[1],rot[1])),add(mul(p[0],rot[1]),mul(p[1],rot[0]))],r));
  assert(P.every((p,i)=>P.every((q,j)=>i===j||cmp(dist(p,q),ONE)>=0)),'multiwinner physical separation');
  let d=Q(13,50),lo=sub(r,d),hi=add(r,d),Qq=[],keys=new Set();
  function accept(q){let key=q.map(x=>x.join('/')).join(',');if(keys.has(key))return false;let DD=P.map(p=>dist(p,q));cyclic.intervalChecks+=P.length;
   if(DD.some(x=>cmp(x,sq(lo))<0||cmp(x,sq(hi))>0)||cmp(DD.sort(cmp)[0],ONE)>0)return false;keys.add(key);Qq.push(q);return true;}
  for(let p of P)assert(accept(scale(p,div(Q(1,40),r))),'each radial query literal winner witness');
  for(let j=0;j<16;j++)accept(scale(unit(Q((j+1)*(g%3+1),17)),Q(2+g%5,100)));
  let original=Qq.slice();for(let q of original)for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){cyclic.mirrorConstructed++;let m=reflect(q,P[i],P[j]);assert(eq(dist(m,P[i]),dist(q,P[i]))&&eq(dist(m,P[j]),dist(q,P[j])),'multiple-winner exact mirror');accept(m);}
  let s=select(P,Qq);assert(s.S===n,'all labels actually possible');cyclic.banks++;cyclic.points+=Qq.length;cyclic.possibleFour+=Number(n===4);cyclic.possibleFive+=Number(n===5);cyclic.badPairs+=s.bad;cyclic.badShortPairs+=s.badShort;cyclic.chosenMirrorClasses+=s.mirrorClasses;
 }
 // Also preserve the earlier pure-additive closest-pair obstruction at d=.26.
 let P=[[Q(-1,2),Z],[Q(1,2),Z],[Q(10786,10000),Q(8157,10000)]],
 Qq=[[Q(9964,10000),Q(2610,10000)],[Q(9964,10000),Q(-2610,10000)],[Q(-2,10000),Q(8658,10000)]],prior=select(P,Qq);
 assert(prior.bad>=1&&prior.badShort>=1,'prior control has real bad short pair'); // The selected pair is verified by select, independently of station ordering.
 return {stats,records,cyclic,prior};
}
function run(){let box=boxCertificates();assert(box.unresolved.length===0,'complete exact dyadic exterior bound');return {box,interior:interior(),physical:banks()};}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));


// Exact rational physical nesting controls for prescribed radius fields.
// Both |grad r|=1 and >1, curved PH cylinder and plane.
"use strict";
let assertions=0,banks=0,pairs=0,strictPairs=0,physicalMemberships=0,monotoneMemberships=0,contactImages=0,fullIntervals=0,chargedPieces=0;
function ok(x){assertions++;if(!x)throw Error("assertion "+assertions);}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){const t=a%b;a=b;b=t;}return a;}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];}
const Z=Q(0),O=Q(1),add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),cmp=(a,b)=>Math.sign(Number(a[0]*b[1]-b[0]*a[1])),eq=(a,b)=>cmp(a,b)===0,abs=a=>a[0]<0n?neg(a):a,sq=a=>mul(a,a),sum=a=>a.reduce(add,Z);
const imin=a=>a.reduce((p,q)=>cmp(p,q)<=0?p:q),imax=a=>a.reduce((p,q)=>cmp(p,q)>=0?p:q);
const iadd=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])],im=(a,b)=>{const z=[mul(a[0],b[0]),mul(a[0],b[1]),mul(a[1],b[0]),mul(a[1],b[1])];return [imin(z),imax(z)];};

const dot=(a,b)=>sum(a.map((v,i)=>mul(v,b[i]))),vadd=(a,b)=>a.map((v,i)=>add(v,b[i])),vsub=(a,b)=>a.map((v,i)=>sub(v,b[i])),vs=(a,c)=>a.map(v=>mul(v,c)),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
function C(t,v){return [sub(t,div(mul(sq(t),t),Q(3))),sq(t),v];}
function T(t){const d=add(O,sq(t));return [div(sub(O,sq(t)),d),div(mul(Q(2),t),d),Z];}
function Td(t){const d=add(O,sq(t));return [div(mul(Q(-4),t),sq(d)),div(mul(Q(2),sub(O,sq(t))),sq(d)),Z];}
function R(t){return add(O,add(t,div(mul(sq(t),t),Q(3))));}
const Nv=[Z,Z,O];

function center(kind,t,v){return kind==="PH"?C(t,v):[t,Z,v];}
function rad(kind,t,h){return kind==="PH"?add(O,mul(h,sub(R(t),O))):add(O,mul(h,t));}
for(const kind of ["PH","plane"])for(const alpha of [O,Q(3,2),Q(2)]){
 banks++;
 const Tm=Array.from({length:25},(_,i)=>Q(i-12,64));
 const V=Array.from({length:7},(_,i)=>Q(i-3,16));
 const stock=[];
 for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++)for(let k=-3;k<=3;k++)stock.push([Q(i,4),Q(j,4),Q(k,8)]);
 for(const v of V){
  const balls=Tm.map(t=>({c:center(kind,t,v),r:rad(kind,t,alpha)}));
  for(let i=0;i<balls.length;i++)for(let j=i+1;j<balls.length;j++){
   const a=balls[i],b=balls[j],dr=sub(b.r,a.r),d=vsub(b.c,a.c),gap=sub(sq(dr),dot(d,d));
   ok(cmp(dr,Z)>0);ok(cmp(gap,Z)>=0);pairs++;if(cmp(gap,Z)>0)strictPairs++;
  }
  for(const p of stock){let inside=false,closed=false;for(const b of balls){
    const d=vsub(p,b.c),f=sub(dot(d,d),sq(b.r)),inn=cmp(f,Z)<0,cl=cmp(f,Z)<=0;
    ok(!inside||inn);ok(!closed||cl);inside=inn;closed=cl;physicalMemberships++;monotoneMemberships+=2;
  }}
  if(eq(alpha,O)&&kind==="PH")for(let i=0;i<Tm.length;i++){
   const t=Tm[i],b=balls[i],p=vsub(b.c,vs(T(t),b.r));
   ok(eq(dot(vsub(p,b.c),vsub(p,b.c)),sq(b.r)));
   for(let j=0;j<balls.length;j++){
    const d=vsub(p,balls[j].c),z=sub(dot(d,d),sq(balls[j].r));
    ok(j<i?cmp(z,Z)>=0:j>i?cmp(z,Z)<=0:eq(z,Z));contactImages++;
   }
  }
 }
}
// Independent full-slice interval greedy, including singleton intervals and
// duplicate labels. Enumerate all discrete domain intervals on 10 positions,
// then check every threshold and chosen set's actual heavy coverage.
let pieces=[];for(let a=0;a<10;a++)for(let b=a;b<10;b++)pieces.push([a,b]);fullIntervals=pieces.length;
for(let k=1;k<=pieces.length;k++){
 const selected=[],charges=new Set();
 for(let x=0;x<10;x++){
  const hits=[];for(let i=0;i<pieces.length;i++)if(pieces[i][0]<=x&&x<=pieces[i][1])hits.push(i);
  if(hits.length<k||selected.some(i=>hits.includes(i)))continue;
  for(const i of hits){ok(!charges.has(i));charges.add(i);chargedPieces++;}
  hits.sort((i,j)=>pieces[j][1]-pieces[i][1]);selected.push(hits[0]);
 }
 ok(selected.length*k<=pieces.length);
 for(let x=0;x<10;x++){const hits=pieces.map((p,i)=>p[0]<=x&&x<=p[1]?i:-1).filter(i=>i>=0);ok(hits.length<k||selected.some(i=>hits.includes(i)));}
}
console.log(JSON.stringify({assertions,banks,pairs,strictPairs,physicalMemberships,monotoneMemberships,contactImages,fullIntervals,chargedPieces}));

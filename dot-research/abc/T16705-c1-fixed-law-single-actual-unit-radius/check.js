// Exact rational parabolic-horn exposure and recursive unit ball isolation.
"use strict";
let assertions=0,parents=0,exposurePairs=0,children=0,siblingExposure=0,foreignExposure=0,unitTangencies=0,witnessPowers=0,foreignWitness=0;
function ok(x){assertions++;if(!x)throw Error("assertion "+assertions);}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){const t=a%b;a=b;b=t;}return a;}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];}
const Z=Q(0),O=Q(1),add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),cmp=(a,b)=>Math.sign(Number(a[0]*b[1]-b[0]*a[1])),eq=(a,b)=>cmp(a,b)===0,abs=a=>a[0]<0n?neg(a):a,sq=a=>mul(a,a),sum=a=>a.reduce(add,Z);
const imin=a=>a.reduce((p,q)=>cmp(p,q)<=0?p:q),imax=a=>a.reduce((p,q)=>cmp(p,q)>=0?p:q);
const iadd=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])],im=(a,b)=>{const z=[mul(a[0],b[0]),mul(a[0],b[1]),mul(a[1],b[0]),mul(a[1],b[1])];return [imin(z),imax(z)];};

const dot=(a,b)=>sum(a.map((v,i)=>mul(v,b[i]))),vadd=(a,b)=>a.map((v,i)=>add(v,b[i])),vsub=(a,b)=>a.map((v,i)=>sub(v,b[i])),vs=(a,c)=>a.map(v=>mul(v,c)),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);

const EZ=[Z,Z,O],NORM=p=>dot(p,p);
function horn(t,s){
 const tt=sq(t),ss=sq(s),w=div(mul(Q(2),t),sub(O,tt)),rt=div(add(O,tt),sub(O,tt)),e=[div(mul(Q(2),s),add(O,ss)),div(sub(O,ss),add(O,ss))],a=div(sq(w),Q(2));
 const p=[w,mul(a,e[0]),mul(a,e[1])],n=[div(neg(w),rt),div(e[0],rt),div(e[1],rt)],c=vadd(p,n);
 ok(eq(sq(rt),add(O,sq(w)))&&eq(dot(e,e),O)&&eq(NORM(n),O)&&eq(NORM(vsub(p,c)),O));unitTangencies++;
 return {p,n,c,w,e,a,rt};
}
function power(p,c){return sub(NORM(vsub(p,c)),O);}
function house(n,x){const v=vsub(EZ,n),vv=dot(v,v);if(eq(vv,Z))return x;return vsub(x,vs(v,div(mul(Q(2),dot(v,x)),vv)));}
const P=[];
for(let i of [-3,-2,-1,1,2,3])for(let j of [-1,0,1]){P.push(horn(Q(i,32),Q(j,64)));parents++;}
for(const p of P)for(const q of P){
 const diff=sub(q.w,p.w);
 const base=mul(sq(diff),add(sub(O,div(O,p.rt)),div(sq(add(q.w,p.w)),Q(4))));
 const angular=mul(mul(mul(Q(2),q.a),add(p.a,div(O,p.rt))),sub(O,dot(p.e,q.e)));
 const f=power(q.p,p.c);ok(eq(f,add(base,angular)));ok(p===q?eq(f,Z):cmp(f,Z)>0);exposurePairs++;
}
// Child horn apex at p, actual unit normal is p.n; rational Householder
// rotates our local basis to that normal, preserving all true Euclidean powers.
const C=[];
for(let i=0;i<P.length;i++){
 const parent=P[i];ok(eq(NORM(vsub(house(parent.n,EZ),parent.n)),Z));
 for(let a of [-2,-1,1,2])for(let b of [-1,1]){
  const L=horn(Q(BigInt(a),1n<<45n),Q(BigInt(b),1n<<45n)),pp=vadd(parent.p,house(parent.n,L.p)),cc=vadd(parent.p,house(parent.n,L.c));
  ok(eq(power(pp,cc),Z));C.push({i,pp,cc,L});children++;
 }
}
for(const p of C)for(const q of C){
 const f=power(q.pp,p.cc);
 ok(p===q?eq(f,Z):cmp(f,Z)>0);
 if(p.i===q.i){ok(eq(f,power(q.L.p,p.L.c)));siblingExposure++;}else foreignExposure++;
}
for(let i=0;i<P.length;i++){
 const parent=P[i];
 for(let a of [1,2,4,8])for(let b of [-1,0,1]){
  const u=Q(BigInt(a),1n<<45n),v=Q(BigInt(b),1n<<45n),d=add(O,sq(v)),e=[div(mul(Q(2),v),d),div(sub(O,sq(v)),d)],local=[u,e[0],e[1]],center=vadd(parent.p,house(parent.n,local));
  for(const ch of C){
   const f=power(ch.pp,center);
   if(ch.i!==i){ok(cmp(f,Z)>0);foreignWitness++;continue;}
   const x=div(u,ch.L.w),expected=mul(sq(ch.L.w),add(add(sub(sq(x),mul(Q(2),x)),sub(O,dot(ch.L.e,e))),div(sq(ch.L.w),Q(4))));
   ok(eq(f,expected));witnessPowers++;
  }
 }
}
console.log(JSON.stringify({assertions,parents,exposurePairs,children,siblingExposure,foreignExposure,unitTangencies,witnessPowers,foreignWitness}));

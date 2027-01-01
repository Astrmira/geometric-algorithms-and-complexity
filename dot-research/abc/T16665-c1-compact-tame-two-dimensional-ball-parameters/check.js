// Exact physical singular-parameter controls: cusp, cone and pure radius.
"use strict";
let assertions=0,cuspContacts=0,cuspDerivativeSigns=0,cuspPowers=0,coneContacts=0,coneDerivativeSigns=0,conePowers=0,pureRadiusPairs=0,pureRadiusPowers=0;
function ok(x){assertions++;if(!x)throw Error("assertion "+assertions);}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){const t=a%b;a=b;b=t;}return a;}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];}
const Z=Q(0),O=Q(1),add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),cmp=(a,b)=>Math.sign(Number(a[0]*b[1]-b[0]*a[1])),eq=(a,b)=>cmp(a,b)===0,abs=a=>a[0]<0n?neg(a):a,sq=a=>mul(a,a),sum=a=>a.reduce(add,Z);
const imin=a=>a.reduce((p,q)=>cmp(p,q)<=0?p:q),imax=a=>a.reduce((p,q)=>cmp(p,q)>=0?p:q);
const iadd=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])],im=(a,b)=>{const z=[mul(a[0],b[0]),mul(a[0],b[1]),mul(a[1],b[0]),mul(a[1],b[1])];return [imin(z),imax(z)];};

const dot=(a,b)=>sum(a.map((v,i)=>mul(v,b[i]))),vadd=(a,b)=>a.map((v,i)=>add(v,b[i])),vsub=(a,b)=>a.map((v,i)=>sub(v,b[i])),vs=(a,c)=>a.map(v=>mul(v,c)),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);

const unit=(a,b)=>{const d=add(O,add(sq(a),sq(b)));return [div(mul(Q(2),a),d),div(mul(Q(2),b),d),div(sub(O,add(sq(a),sq(b))),d)];};
for(let si=-5;si<=5;si++){
 const s0=Q(si,8),q0=[Z,s0,Z];
 for(const sg of [O,neg(O)]){
  const p=[Z,s0,sg],d=vsub(p,q0);ok(eq(dot(d,d),O)&&eq(d[0],Z)&&eq(d[1],Z));cuspContacts++;
 }
 for(let i=-8;i<=8;i++)for(let j=-8;j<=8;j++){
  const u=unit(Q(i,8),Q(j,8)),p=vadd(q0,u);ok(eq(dot(u,u),O));
  const pick=cmp(abs(u[0]),abs(u[1]))>=0?0:1;
  if(cmp(abs(u[pick]),Q(1,8))<0)continue;
  for(let h=-3;h<=3;h++)for(let k=-3;k<=3;k++){
   const t=Q(h,1024),s=add(s0,Q(k,1024)),c=[sq(t),s,mul(sq(t),t)],d=vsub(c,p);
   const grad=[add(d[0],mul(d[2],mul(Q(3,2),t))),d[1]];
   ok(cmp(grad[pick],Z)===cmp(neg(u[pick]),Z));cuspDerivativeSigns++;
   // Exact true power relative to anchor formula.
   const actual=sub(dot(d,d),O),dc=vsub(c,q0);
   ok(eq(actual,sub(dot(dc,dc),mul(Q(2),dot(dc,u)))));cuspPowers++;
  }
 }
}
for(let i=-32;i<=32;i++){
 const z=Q(i,16),den=add(O,sq(z)),U=div(sub(O,sq(z)),den),V=div(mul(Q(2),z),den);
 const radial=[U,V,O],angular=[neg(V),U,Z];
 ok(eq(dot(radial,angular),Z)&&eq(dot(radial,radial),Q(2))&&eq(dot(angular,angular),O));
 for(const s of [O,neg(O)]){
  const p=vs([neg(U),neg(V),O],s);ok(eq(dot(p,p),Q(2))&&eq(dot(p,radial),Z)&&eq(dot(p,angular),Z));coneContacts++;
 }
 // r is sqrt(2), so r^2=2 exact. Compare near-apex radial derivatives.
 for(const p of [radial,vs(radial,neg(O)),[neg(V),U,O],[V,neg(U),neg(O)]]){
  ok(eq(dot(p,p),Q(2)));const d0=dot(p,radial);ok(!eq(d0,Z));
  for(let j=1;j<=8;j++){
   const t=Q(j,128),c=vs(radial,t),dc=vsub(c,p),der=dot(dc,radial);
   ok(cmp(der,Z)===cmp(neg(d0),Z));coneDerivativeSigns++;
   const f=sub(dot(dc,dc),Q(2));ok(eq(f,sub(mul(Q(2),sq(t)),mul(Q(2),mul(t,d0)))));conePowers++;
  }
 }
}
for(let i=-8;i<=8;i++){
 const t=Q(i,16),c=[sq(t),Z,mul(sq(t),t)];
 for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++){
  const r1=add(O,Q(a,16)),r2=add(O,Q(b,16));if(a>=b)continue;
  ok(cmp(r1,Z)>0&&cmp(r2,r1)>0);pureRadiusPairs++;
  for(const p of [[Z,Z,Z],[O,O,O],[Q(1,2),Z,Z],c]){
   const d=vsub(c,p),f1=sub(dot(d,d),sq(r1)),f2=sub(dot(d,d),sq(r2));ok(cmp(f2,f1)<0);pureRadiusPowers++;
  }
 }
}
console.log(JSON.stringify({assertions,cuspContacts,cuspDerivativeSigns,cuspPowers,coneContacts,coneDerivativeSigns,conePowers,pureRadiusPairs,pureRadiusPowers}));

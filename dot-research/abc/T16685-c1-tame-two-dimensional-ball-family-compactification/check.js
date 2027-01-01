// Exact rational physical-power compactification and stationary fibers.
"use strict";
let assertions=0,planeContacts=0,sphereContacts=0,pointContacts=0,constantChecks=0,planeLimitPowers=0,zeroLimitPowers=0,constantLimitPowers=0,independentPlanePairs=0;
function ok(x){assertions++;if(!x)throw Error("assertion "+assertions);}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){const t=a%b;a=b;b=t;}return a;}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];}
const Z=Q(0),O=Q(1),add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),cmp=(a,b)=>Math.sign(Number(a[0]*b[1]-b[0]*a[1])),eq=(a,b)=>cmp(a,b)===0,abs=a=>a[0]<0n?neg(a):a,sq=a=>mul(a,a),sum=a=>a.reduce(add,Z);
const imin=a=>a.reduce((p,q)=>cmp(p,q)<=0?p:q),imax=a=>a.reduce((p,q)=>cmp(p,q)>=0?p:q);
const iadd=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])],im=(a,b)=>{const z=[mul(a[0],b[0]),mul(a[0],b[1]),mul(a[1],b[0]),mul(a[1],b[1])];return [imin(z),imax(z)];};

const dot=(a,b)=>sum(a.map((v,i)=>mul(v,b[i]))),vadd=(a,b)=>a.map((v,i)=>add(v,b[i])),vsub=(a,b)=>a.map((v,i)=>sub(v,b[i])),vs=(a,c)=>a.map(v=>mul(v,c)),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);

const phi=p=>[dot(p,p),...p,O],F=(q,p)=>dot(q,phi(p));
function truePower(c,r2,p){return sub(dot(vsub(p,c),vsub(p,c)),r2);}
function testPower(q,p){const a=q[0],c=vs(q.slice(1,4),div(Q(-1,2),a)),r2=sub(dot(c,c),div(q[4],a));ok(cmp(r2,Z)>0);ok(eq(F(q,p),mul(a,truePower(c,r2,p))));}
for(let m=1;m<=12;m++){
 const e=Q(1,1<<m),plane=[e,Z,Z,O,Q(-1,3)],zero=[O,Q(-2),Q(-4),Z,sub(Q(5),sq(e))],minusConst=[e,Z,Z,Z,neg(O)],plusConst=[sq(e),mul(Q(-2),e),Z,Z,sub(O,sq(e))];
 for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)for(let k=-3;k<=3;k++){
  const p=[Q(i,2),Q(j,2),Q(k,2)];
  testPower(plane,p);planeLimitPowers++;
  testPower(zero,p);zeroLimitPowers++;
  testPower(minusConst,p);testPower(plusConst,p);constantLimitPowers+=2;
 }
}
// Plane q=z=0, tangent function pair radial circle and x=0.
const qP=[Z,Z,Z,O,Z],vp=[O,Z,Z,Z,neg(O)],wp=[Z,O,Z,Z,Z];
ok(eq(dot(qP,vp),Z)&&eq(dot(qP,wp),Z));independentPlanePairs++;
for(let y of [O,neg(O)]){const p=[Z,y,Z];ok(eq(F(qP,p),Z)&&eq(F(vp,p),Z)&&eq(F(wp,p),Z));planeContacts++;}
for(let i=-8;i<=8;i++)for(let j=-8;j<=8;j++){const p=[Q(i,4),Q(j,4),Z];ok((eq(F(vp,p),Z)&&eq(F(wp,p),Z))===(i===0&&(j===4||j===-4)));}
// Two independent radial quadratics; eliminate leading, get y=0 and x²=1.
const wp2=[Q(2),Z,O,Z,Q(-2)];ok(eq(dot(qP,wp2),Z));independentPlanePairs++;
for(let x of [O,neg(O)]){const p=[x,Z,Z];ok(eq(F(qP,p),Z)&&eq(F(vp,p),Z)&&eq(F(wp2,p),Z));planeContacts++;}
for(let i=-8;i<=8;i++)for(let j=-8;j<=8;j++){const p=[Q(i,4),Q(j,4),Z];ok((eq(F(vp,p),Z)&&eq(F(wp2,p),Z))===(j===0&&(i===4||i===-4)));}
// Another affine plane z=2: tangent constraint v_z + gamma*(-2)=0.
const q2=[Z,Z,Z,O,Q(-2)],v2=[O,Z,Z,Q(-2),neg(O)],w2=[Z,O,Z,Z,Z];
ok(eq(dot(q2,v2),Z)&&eq(dot(q2,w2),Z));independentPlanePairs++;
for(const y of [O,neg(O)]){const p=[Z,y,Q(2)];ok(eq(F(q2,p),Z)&&eq(F(v2,p),Z)&&eq(F(w2,p),Z));planeContacts++;}
// genuine unit sphere and point/constant limits.
const qS=[O,Z,Z,Z,neg(O)],vs1=[Z,O,Z,Z,Z],vs2=[Z,Z,O,Z,Z];ok(eq(dot(qS,vs1),Z)&&eq(dot(qS,vs2),Z));
for(let z of [O,neg(O)]){const p=[Z,Z,z];ok(eq(F(qS,p),Z)&&eq(F(vs1,p),Z)&&eq(F(vs2,p),Z));sphereContacts++;}
const q0=[O,Q(-2),Q(-4),Z,Q(5)];
for(let i=-8;i<=8;i++)for(let j=-8;j<=8;j++){const p=[Q(i,4),Q(j,4),Z];ok(eq(F(q0,p),Z)===(i===4&&j===8));if(eq(F(q0,p),Z))pointContacts++;for(let s of [O,neg(O)]){ok(eq(F([Z,Z,Z,Z,s],p),s));constantChecks++;}}
console.log(JSON.stringify({assertions,planeContacts,sphereContacts,pointContacts,constantChecks,planeLimitPowers,zeroLimitPowers,constantLimitPowers,independentPlanePairs}));

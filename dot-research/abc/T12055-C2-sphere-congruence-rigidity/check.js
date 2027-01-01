"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));





let counts={assertions:0,R4queries:0,R4contacts:0,rankTwoCenters:0,actualTangencyPowers:0,actualContactDerivatives:0,positiveHessians:0,characteristicPlaneChecks:0,R3constantSphereContacts:0,R3coaxialCircleContacts:0,R3coaxialDerivativeChecks:0};
function ck(x,s){counts.assertions++;if(!x)throw Error(s)}
function row(x,y){
 let l=div(O,add(O,sq(x))),v=[mul(x,l),l],q=[mul(sub(sq(x),O),l),mul(T,mul(x,l))];
 return {p:cat(scale(v,y),scale(q,F(1,2))),dv:cat(v,[Z,Z]),l,q}
}
const xs=[F(-4),F(-1),Z,F(1,3),F(1,2),O,F(3),F(8)];
for(let b of [F(-3,2),Z,F(1,8),F(4,3)])
for(let c of [F(-1),Z,F(1,16),F(2)]){
  let C=[b,c,neg(div(sub(sq(b),sq(c)),T)),neg(mul(b,c))],
      Cb=[O,Z,neg(b),neg(c)],Cc=[Z,O,c,neg(b)],r2=sub(add(F(1,4),norm(C)),div(add(sq(b),sq(c)),T));
  ck(r2[0]>0n,"positive true radius");
  ck(eq(sub(mul(Cb[0],Cc[1]),mul(Cb[1],Cc[0])),O),"rank-two center map");counts.rankTwoCenters++;counts.R4queries++;
  let rrb=sub(dot(C,Cb),div(b,T)),rrc=sub(dot(C,Cc),div(c,T)),points=[];
  for(let x of xs){
   let {p,dv,l}=row(x,add(mul(b,x),c));points.push(p);
   ck(eq(norm(minus(p,C)),r2),"genuine tangent sphere");counts.actualTangencyPowers++;
   ck(eq(dot(minus(p,C),dv),Z),"zero tangent derivative");counts.actualContactDerivatives++;
   ck(eq(norm(dv),l)&&l[0]>0n,"strictly positive quadratic curvature");counts.positiveHessians++;
   ck(eq(add(dot(minus(p,C),Cb),rrb),Z)&&eq(add(dot(minus(p,C),Cc),rrc),Z),"both characteristic plane equations");counts.characteristicPlaneChecks++;
   counts.R4contacts++;
  }
  for(let i=0;i<points.length;i++)for(let j=0;j<i;j++)ck(!eq(norm(minus(points[i],points[j])),Z),"distinct characteristic contacts");
}
const V=t=>{let d=add(O,sq(t));return [div(sub(O,sq(t)),d),div(mul(T,t),d)]};
const vd=t=>{let D=sq(add(O,sq(t)));return [div(mul(F(-4),t),D),div(mul(T,sub(O,sq(t))),D)]};
for(let b of [Z,F(1,16),F(1,4)])for(let c of [Z,F(1,8),F(1,3)]){
 for(let i=0;i<3;i++){
  let x=F(i,2),y=add(add(mul(b,x),c),F(i,8)),u=V(y),du=vd(y),z=F(3*(i-1),5),a=i===1?O:F(4,5),P=cat(scale(u,a),[z]),Pprime=cat(scale(du,a),[Z]);
  ck(eq(norm(P),O)&&eq(dot(P,Pprime),Z)&&norm(Pprime)[0]>0n,"constant genuine sphere smooth row arcs");
  counts.R3constantSphereContacts++;
 }
 for(let u of [F(-3,2),Z,F(2,3),F(4)]){
  const C=[Z,Z,u],Cp=[Z,Z,O],r2=add(O,sq(u)),rr=u;
  for(let i=0;i<3;i++){
   let x=F(i,2),y=add(add(mul(b,x),c),F(5*i,4)),P=cat(V(y),[Z]),Pprime=cat(vd(y),[Z]);
   ck(eq(norm(minus(P,C)),r2)&&eq(dot(minus(P,C),Pprime),Z)&&norm(Pprime)[0]>0n,"coaxial genuine contact");
   counts.R3coaxialCircleContacts++;
   ck(eq(add(dot(minus(P,C),Cp),rr),Z)&&eq(P[2],Z)&&eq(norm(P),O),"coaxial characteristic circle derivative");
   counts.R3coaxialDerivativeChecks++;
  }
 }
}
process.stdout.write(JSON.stringify(counts)+"\n");
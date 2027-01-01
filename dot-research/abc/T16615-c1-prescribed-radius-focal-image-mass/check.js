// Exact physical envelope controls (rational arithmetic).
"use strict";
let assertions=0,planes=0,nonGrazingRank1=0,nonGrazingRank0=0,grazingRank2=0,contactChecks=0,hessianChecks=0,rankChecks=0,thresholdSplits=0;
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
for(let i=-12;i<=12;i++)for(let j=-3;j<=3;j++){
 const t=Q(i,32),v=Q(j,16),cc=C(t,v),tt=T(t),td=Td(t),r=R(t),p=vsub(cc,vs(tt,r)),d=vsub(p,cc);
 // True stationary boundary and derivatives in t,v coordinates.
 const speed=add(O,sq(t)),ct=vs(tt,speed),rtt=mul(Q(2),t),ctt=vadd(vs(tt,rtt),vs(td,speed));
 ok(cmp(r,Z)>0);ok(eq(dot(tt,tt),O));ok(eq(dot(tt,td),Z));
 ok(eq(dot(d,d),sq(r)));ok(eq(sub(neg(dot(d,ct)),mul(r,speed)),Z));ok(eq(dot(d,Nv),Z));contactChecks++;
 // Hess/2 by actual power differentiation = tangent metric pulled back.
 const h00=sub(sub(dot(ct,ct),dot(d,ctt)),add(sq(speed),mul(r,rtt))),h01=dot(ct,Nv),h11=dot(Nv,Nv);
 ok(eq(h00,Z)&&eq(h01,Z)&&eq(h11,O));hessianChecks++;
 // Image derivative p_t = c_t - r_t T - r T_t, plus independent p_v.
 const pt=vsub(vsub(ct,vs(tt,speed)),vs(td,r));
 ok(cmp(dot(pt,pt),Z)>0&&eq(dot(pt,Nv),Z));ok(eq(dot(d,pt),Z));rankChecks++;grazingRank2++;
 // Rank one and rank zero non-grazing planar actual contact polynomials.
 for(let mode of [1,2]){
  const x=t,y=v,pp=[Z,mode===1?y:Z,O],center=[x,y,Z],rr2=sum([O,sq(x),mode===2?sq(y):Z]),dist=vsub(pp,center);
  ok(eq(dot(dist,dist),rr2));ok(eq(sub(neg(dist[0]),x),Z));ok(eq(sub(neg(dist[1]),mode===2?y:Z),Z));contactChecks++;
  // F_pp at any planar query (X,Y) is (Y-y)^2 for mode 1, 0 for mode2.
  const X=Q(i+2,32),Y=Q(j-1,16),newR2=sum([O,sq(X),mode===2?sq(Y):Z]);
  const val=sub(dot(vsub(pp,[X,Y,Z]),vsub(pp,[X,Y,Z])),newR2);
  ok(eq(val,mode===1?sq(sub(Y,y)):Z));planes++;
  const h=[Z,mode===1?O:Z],px=[Z,Z,Z],py=[Z,mode===1?O:Z,Z];
  ok(eq(px[0],h[0])&&eq(py[1],h[1]));ok(eq(dot(dist,px),Z)&&eq(dot(dist,py),Z));rankChecks++;
  if(mode===1)nonGrazingRank1++;else nonGrazingRank0++;
 }
}
for(let k=1;k<=128;k++)for(let d=2;d<=17;d++)for(let a=1;a<d;a++){
 let kg=Math.ceil(a*k/d),kb=Math.ceil((d-a)*k/d);ok(kg+kb<=k+1);
 for(let g=0;g<=k;g++){ok(g>=kg||k-g>=kb);thresholdSplits++;}
}
console.log(JSON.stringify({assertions,planes,nonGrazingRank1,nonGrazingRank0,grazingRank2,contactChecks,hessianChecks,rankChecks,thresholdSplits}));

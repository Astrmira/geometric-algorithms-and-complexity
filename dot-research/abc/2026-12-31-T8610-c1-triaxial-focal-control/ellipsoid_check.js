"use strict";
let seed=0x0d7a2f39;const rnd=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;};
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b){let x=a%b;a=b;b=x;}return a;}
function R(a,b=1){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];}
const z=R(0),one=R(1),two=R(2),four=R(4),add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),cmp=(a,b)=>{const x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0;},eq=(a,b)=>cmp(a,b)===0,sum=a=>a.reduce(add,z),is0=a=>a[0]===0n,ab=a=>a[0]<0n?neg(a):a;
const va=(a,b)=>a.map((x,i)=>add(x,b[i])),vs=(a,b)=>a.map((x,i)=>sub(x,b[i])),vm=(a,c)=>a.map(x=>mul(x,c)),b1=[one,one,one],A=[R(9),R(4),R(1)],n=A.map(x=>div(one,x)); 
function ok(b,m){if(!b)throw Error(m);}
function X(u,v){
 const P=A.map((a,i)=>div(mul(a,mul(sub(a,u),sub(a,v))),A.filter((_,j)=>j!==i).map(x=>sub(a,x)).reduce(mul,one)));
 const U=A.map(a=>div(neg(one),mul(two,sub(a,u)))),V=A.map(a=>div(neg(one),mul(two,sub(a,v))));
 ok(P.every(x=>cmp(x,z)>0),"positive octant");
 return {P,U,V,UU:U.map(x=>neg(sq(x))),VV:V.map(x=>neg(sq(x))),UV:U.map((x,i)=>mul(x,V[i]))};
}
const dot=(P,a,b)=>sum(P.map((p,i)=>mul(p,mul(a[i],b[i]))));
function powerJet(S,C){const w=vs(b1,C);return [
 mul(two,dot(S.P,w,S.U)),mul(two,dot(S.P,w,S.V)),
 mul(two,add(dot(S.P,S.U,S.U),dot(S.P,w,S.UU))),
 mul(two,add(dot(S.P,S.U,S.V),dot(S.P,w,S.UV))),
 mul(two,add(dot(S.P,S.V,S.V),dot(S.P,w,S.VV)))];}
function isqrt(x){if(x<0n)throw Error("negative sqrt");if(x<2n)return x;
 let a=1n<<BigInt((x.toString(2).length+1)>>1);for(;;){let b=(a+x/a)>>1n;if(b>=a)return a;a=b;}}
const K=1n<<130n;
function sqrtI(x){const v=isqrt(x[0]*K*K/x[1]);return [R(v,K),R(v+1n,K)];}
function iadd(a,b){return[add(a[0],b[0]),add(a[1],b[1])];}
function imul(a,b){let x=[mul(a[0],b[0]),mul(a[0],b[1]),mul(a[1],b[0]),mul(a[1],b[1])].sort(cmp);return[x[0],x[3]];}
const point=x=>[x,x],ii0=point(z);
function powerI(Pold,C,r2,u,v){
 const S=X(u,v);let F=point(sub(add(sum(S.P),dot(Pold,C,C)),r2));
 for(let i=0;i<3;i++)F=iadd(F,imul(point(neg(mul(two,C[i]))),sqrtI(mul(Pold[i],S.P[i]))));
 return F;
}
function powerYI(Pold,C,u,v){const S=X(u,v);let y=ii0;for(let i=0;i<3;i++){const vI=iadd(point(S.P[i]),imul(point(neg(C[i])),sqrtI(mul(Pold[i],S.P[i]))));y=iadd(y,imul(point(mul(two,S.V[i])),vI));}return y;}
function sgn(a){return cmp(a[1],z)<0?-1:cmp(a[0],z)>0?1:0;}
function hessYYI(Pold,C,u0,u1,v0,v1){
 const cs=[X(u0,v0),X(u0,v1),X(u1,v0),X(u1,v1)];
 let h=ii0;
 for(let i=0;i<3;i++){
  let ps=cs.map(S=>S.P[i]).sort(cmp),vs=cs.map(S=>sq(S.V[i])).sort(cmp);
  let pI=[sqrtI(mul(Pold[i],ps[0]))[0],sqrtI(mul(Pold[i],ps[3]))[1]];
  h=iadd(h,imul(point(mul(two,C[i])),imul(pI,[vs[0],vs[3]])));
 }
 return h;
}
let geom=0,mixed=0,focal=0,positive=0,negative=0,stat=0,truePowerChecks=0,ambiguous=0,convexDomains=0,concaveDomains=0,exteriorRows=0,interiorRows=0,boundaryClipped=0,certHess=0,clippedDerivativeChecks=0,clippedDerivativeFailures=0,adaptiveSteps=0,exactAssertions=0;
for(let l=0;l<96;l++){
 // strict interior of confocal chart, avoid axes
 const U=R(20+rnd(12),4),V=R(6+rnd(7),4),u=l%2?V:U,v=l%2?U:V,S=X(u,v),P=S.P;
 ok(eq(dot(P,n,b1),one),"true ellipsoid equation");ok(is0(dot(P,S.U,S.V))&&is0(dot(P,n,S.UV)),"true curvature lines");exactAssertions+=3;
 const gx=dot(P,S.U,S.U),gy=dot(P,S.V,S.V),Gx=div(dot(P,S.UV,S.U),gx),Gy=div(dot(P,S.UV,S.V),gy);
 ok(S.UV.every((x,i)=>eq(x,add(mul(Gx,S.U[i]),mul(Gy,S.V[i])))),"Christoffel decomposition");exactAssertions++;
 const C=[R(rnd(13)-6,4),R(rnd(13)-6,4),R(rnd(13)-6,4)],F=powerJet(S,C);
 ok(eq(F[3],add(mul(Gx,F[0]),mul(Gy,F[1]))),"exact real sphere mixed identity");mixed++;exactAssertions++;
 const nxx=dot(P,n,S.UU),nyy=dot(P,n,S.VV);
 const a=R(rnd(7)-3,3);
 for(const sg of [-1,1]){
   const b=div(sub(sub(gy,mul(a,dot(P,S.U,S.VV))),R(sg)),nyy), C=va(va(b1,vm(S.U,a)),vm(n,b)),F=powerJet(S,C);
   ok(is0(F[1])&&eq(F[4],R(2*sg)),"true stationary prescribed transverse Hessian");
   ok(eq(F[3],mul(Gx,F[0])),"actual stationary identity");stat++;exactAssertions+=2;
 }
 // Actual normal-center sphere focal in x direction, genuine nonzero transverse y Hessian.
 const b=div(gx,nxx),C0=va(b1,vm(n,b)),F0=powerJet(S,C0);
 ok(is0(F0[0])&&is0(F0[1])&&is0(F0[2])&&is0(F0[3])&&!is0(F0[4]),"actual x focal normal center");focal++;exactAssertions++;
 const sign=cmp(F0[4],z);if(sign>0)positive++;else negative++;
 const r0=dot(P,vs(C0,b1),vs(C0,b1));
 // Certify an actual microrectangle where F_yy has the same sign by interval arithmetic.
 let h=R(1,64),u0,u1,v0,v1,HH;
 for(let j=0;j<40;j++){
   u0=sub(u,h);u1=add(u,h);v0=sub(v,h);v1=add(v,h);
   HH=hessYYI(P,C0,u0,u1,v0,v1);if(sgn(HH)===sign)break;h=div(h,two);adaptiveSteps++;
 }
 ok(sgn(HH)===sign,"uniform certified transverse sign");certHess++;exactAssertions++;
 if(sign>0)convexDomains++;else concaveDomains++;
 // Shift actual squared radius so center parameter lies slightly inside convex valley,
 // outside central part of concave ridge. Evaluate actual algebraic sphere signs on a 9x9 grid.
 const r2=add(r0,div(mul(F0[4],sq(h)),R(16)));
 if(cmp(r2,z)<=0)continue;
 if(l%4>=2){if(sign>0)v0=add(v,div(h,R(16)));else v1=sub(v,div(h,R(16)));for(let i=0;i<=8;i++){const x=add(u0,mul(R(i,4),h));const s=sgn(powerYI(P,C0,x,sign>0?v0:v1));ok(s>0,"actual clipped-row derivative sign");clippedDerivativeChecks++;exactAssertions++;}}
 let rows=Array.from({length:9},()=>[]);
 for(let i=0;i<=8;i++)for(let j=0;j<=8;j++){
  const x=add(u0,mul(R(i,4),h)),y=add(v0,mul(R(j,8),sub(v1,v0))),s=sgn(powerI(P,C0,r2,x,y));
  if(!s)ambiguous++;else truePowerChecks++;rows[i].push(s);
 }
 // Uniform transverse convexity/concavity implies sign sequence has at most 2 transitions;
 // for convex: one contiguous included run. For concave: central excluded run.
 for(const row of rows){const seq=row.filter(x=>x!==0);let changes=0;for(let i=1;i<seq.length;i++)if(seq[i]!==seq[i-1])changes++;
 ok(changes<=2,"certified vertical interval/sign pattern");
 if(sign>0){const idx=seq.map((s,i)=>s<0?i:-1).filter(i=>i>=0);if(idx.length){ok(idx[idx.length-1]-idx[0]+1===idx.length,"convex true trace contiguous");interiorRows++;}}
 else{const idx=seq.map((s,i)=>s>0?i:-1).filter(i=>i>=0);if(idx.length){ok(idx[idx.length-1]-idx[0]+1===idx.length,"concave true excluded contiguous");exteriorRows++;}}
 // actual clipped rows (drop one boundary) retain contiguity automatically.
 if(seq.length>5&&(seq[0]<0||seq[seq.length-1]<0))boundaryClipped++;
 exactAssertions++;
 }
 geom++;
}
console.log(JSON.stringify({trueTriaxialChartCases:geom,exactMixedIdentities:mixed,trueStationarySignedCenters:stat,trueRankOneFocalCenters:focal,positiveFocalTransverse:positive,negativeFocalTransverse:negative,certifiedUniformHessianRectangles:certHess,adaptiveHalvings:adaptiveSteps,exactPhysicalTraceSigns:truePowerChecks,ambiguousTraceSigns:ambiguous,convexDomains,concaveDomains,convexIncludedRows:interiorRows,concaveExcludedRows:exteriorRows,boundaryClippedRows:boundaryClipped,clippedDerivativeChecks,clippedDerivativeFailures,assertions:exactAssertions}));

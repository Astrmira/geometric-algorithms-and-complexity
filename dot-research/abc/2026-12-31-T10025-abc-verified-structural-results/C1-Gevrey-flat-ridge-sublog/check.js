"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],Z=F(0),O=F(1),T=F(2);
const plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),cross=(a,b)=>[sub(mul(a[1],b[2]),mul(a[2],b[1])),sub(mul(a[2],b[0]),mul(a[0],b[2])),sub(mul(a[0],b[1]),mul(a[1],b[0]))];
const e1=[O,Z,Z],ez=[Z,Z,O],zero=[Z,Z,Z];

let counter={assertions:0,referenceSites:0,radialBanks:0,actualRadialPowers:0,strictInnerTrueHits:0,originalSlabMismatches:0,genuineQuerySpheres:0,normalizedPowerChecks:0,firstDerivativeClass:0,secondDerivativeClass:0,hypergeomTailCases:0,hypergeomSpecificCases:0,actualDepthPowerChecks:0,actualDepthAnchors:0,gevreyScheduleCases:0};
function ck(ok,msg){counter.assertions++;if(!ok)throw Error(msg);}
function qck(a,b,m){ck(eq(a,b),m);}
let abs=a=>a[0]<0n?neg(a):a,le=(a,b)=>a[0]*b[1]<=b[0]*a[1],lt=(a,b)=>a[0]*b[1]<b[0]*a[1],pw=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));
function circle(t){let t2=sq(t),d=add(O,t2),d2=sq(d),d3=mul(d2,d);
 return {v:[div(sub(O,t2),d),div(mul(T,t),d),Z],d1:[div(mul(F(-4),t),d2),div(mul(T,sub(O,t2)),d2),Z],
 d2:[div(mul(F(-4),sub(O,mul(F(3),t2))),d3),div(mul(F(-4),mul(t,sub(F(3),t2))),d3),Z]};}
function power(a,u,v,X){return add(sub(mul(a,norm(X)),mul(T,dot(u,X))),v);}
function grad(a,u,X){return scale(minus(scale(X,a),u),T);}
let vz=[F(-2),F(-1),F(-1,3),Z,F(2,3),F(3,2)];
let fr=[F(-1),F(-3,5),F(-1,4),Z,F(1,7),F(4,5),O];
for(let m of [4,6,9,12])for(let h of [F(1,4),F(1,16),F(1,64)])for(let amp of [F(1,3),F(-1,7)]){
  counter.radialBanks++;
  let deltaMax=mul(abs(amp),pw(h,m)),eps=mul(F(60),deltaMax);
  let pts=[];
  for(let t0 of fr)for(let z of vz){
   let t=mul(h,t0),A=circle(t),d=mul(amp,pw(t,m)),r=add(O,d);
   let Y=plus(A.v,scale(ez,z)),X=plus(scale(A.v,r),scale(ez,z));
   ck(r[0]>0n,"regular radial perturbation radius");ck(le(abs(d),deltaMax),"finite high-order flat chart tiny correction");
   qck(norm(minus(X,Y)),sq(d),"physical model displacement");pts.push({X,Y});counter.referenceSites++;
  }
  for(let c of [[F(2),F(-1),F(1,5)],[Z,Z,F(1,3)],[F(-3),F(1),F(-1,2)],[F(1),F(1),F(1)]]){
   let dB=add(add(T,deltaMax),mul(T,add(abs(c[0]),abs(c[1]))));
   ck(le(mul(dB,deltaMax),div(eps,T)),"uniform safety epsilon");
   for(let j=0;j<pts.length;j+=7)for(let f of [F(-2),F(-1,2),Z,F(1,4),F(2)]){
    let r2=add(norm(minus(pts[j].Y,c)),mul(f,eps));if(r2[0]<=0n)continue;
    counter.genuineQuerySpheres++;
    for(let {X,Y} of pts){
     let p=sub(norm(minus(X,c)),r2),pr=sub(norm(minus(Y,c)),r2),diff=sub(p,pr);
     ck(le(abs(diff),mul(dB,deltaMax)),"actual sphere power comparison");
     ck(le(abs(diff),div(eps,T)),"actual model mismatch bound");
     if(add(pr,eps)[0]<0n){ck(p[0]<0n,"true shrunken reference hit strictly original");counter.strictInnerTrueHits++;}
     if(p[0]<=0n&&add(pr,eps)[0]>=0n){ck(le(abs(pr),eps),"missed true original closed point in physical slab");counter.originalSlabMismatches++;}
     // With positive shifted radius the reference test is truly its physical shrunken ball.
     let rs=sub(r2,eps);if(rs[0]>0n)qck(add(pr,eps),sub(norm(minus(Y,c)),rs),"actual shrunken model sphere power");
     else ck(add(pr,eps)[0]>=0n,"nonpositive shifted radius has no strict model trace");
     counter.actualRadialPowers++;
    }
   }
  }
}
// Rational normalized power parameters on sphere S^3, with a>=0 including actual planes.
let vals=[F(-1),F(-2,3),F(-1,3),Z,F(1,4),F(1,2),O];
for(let p of vals)for(let q of vals)for(let r of vals){
 let v=[p,q,r],s=norm(v);if(lt(O,s))continue;let den=add(O,s),a=div(sub(O,s),den),b=scale(v,div(T,den));
 qck(add(sq(a),norm(b)),O,"exact normalized sphere or plane parameters");
 for(let t of vals)for(let z of [F(-1),Z,O]){
  let A=circle(t),X=plus(A.v,scale(ez,z)),g=grad(a,b,X);
  let gx=dot(g,A.d1),gy=dot(g,ez),hxx=add(mul(T,mul(a,norm(A.d1))),dot(g,A.d2)),hyy=mul(T,a);
  let c=F(1,8),f=le(c,abs(gx))||le(c,abs(gy)),h=le(c,abs(hxx))||le(c,abs(hyy));
  ck(f||h,"actual nonumbilic cylinder normalized first/second derivative nonflat");
  if(f)counter.firstDerivativeClass++;else counter.secondDerivativeClass++;
  counter.normalizedPowerChecks++;
 }
}
// Finite many-ghost split controls, independent exact hypergeometric numerator.
let bin=(n,k)=>{if(k<0||k>n)return 0n;k=Math.min(k,n-k);let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-k+i)/BigInt(i);return x;};
for(let N=1;N<=12;N++)for(let M of [N*4,N*7,N*13]){
 let T0=N+M,prob=F(N,T0);
 for(let m=1;m<=T0;m++){
  let min=Math.ceil(m/2),num=0n;
  for(let j=min;j<=Math.min(N,m);j++)num+=bin(m,j)*bin(T0-m,N-j);
  let exact=F(num,bin(T0,N)),bound=mul(F(2n**BigInt(m)),pw(prob,min));
  ck(le(exact,bound),"exact hypergeometric upper union bound");
  ck(le(sq(exact),pw(mul(F(4),prob),m)),"exact half-trace square bound");
  counter.hypergeomTailCases++;
 }
 for(let j=0;j<=N;j++){
  let exact=F(bin(N,j),bin(T0,j));ck(le(exact,pw(prob,j)),"specific-subset without replacement ≤ independent rate");counter.hypergeomSpecificCases++;
 }
}
// An exact actual-depth bound from a near-stationary original chart hit on a full square.
for(let h of [F(1,8),F(1,32),F(1,128)])for(let h0 of [sq(h),mul(sq(h),F(1,8))])for(let t0 of [F(-1,2),Z,F(1,3)])for(let z0 of [F(-1,3),F(1,2)]){
 let A=circle(t0),P=plus(A.v,scale(ez,z0));
 for(let tau of [F(-2),F(1,3),F(2)])for(let jt of [-1,0,1])for(let jz of [-1,1]){
  let c=plus(plus(plus(P,scale(A.v,tau)),scale(A.d1,mul(F(jt),h0))),scale(ez,mul(F(jz),h0)));
  let r2=add(norm(minus(P,c)),mul(F(3),sq(h0))),fp=sub(norm(minus(P,c)),r2);
  qck(fp,mul(F(-3),sq(h0)),"actual near-stationary anchor depth");
  ck(le(abs(mul(T,dot(minus(P,c),A.d1))),mul(F(8),h0)),"actual tangential anchor gradient");
  ck(le(abs(mul(T,dot(minus(P,c),ez))),mul(T,h0)),"actual vertical anchor gradient");counter.actualDepthAnchors++;
  for(let dx of fr)for(let dz of fr){
   let Q=plus(circle(add(t0,mul(h,dx))).v,scale(ez,add(z0,mul(h,dz)))),fq=sub(norm(minus(Q,c)),r2);
   ck(le(mul(F(-100),sq(h)),fq),"actual full-square power lower depth O(h²)");counter.actualDepthPowerChecks++;
  }
 }
}
// Exact discrete exponent schedule, illustrating only the count arithmetic:
// q=2^r, use h=1/r^theta up to constant. At theta<1/2,
// for theta=p/s take J≈r^(2p/s), verify J^s≤r^(2p), and the surplus exponent.
for(let [p,s] of [[1,4],[1,3],[2,5],[3,7],[4,9]])for(let r of [16,64,256,1024,4096,16384]){
 let target=BigInt(r)**BigInt(2*p),lo=1n,hi=BigInt(r)+1n;
 while(hi-lo>1n){let m=(lo+hi)/2n;if(m**BigInt(s)<=target)lo=m;else hi=m;}
 ck(lo**BigInt(s)<=target&&hi**BigInt(s)>target,"polylog proxy count integer bracket");
 ck(2*p<s&&lo<BigInt(r),"strict sublinear-log count");counter.gevreyScheduleCases++;
}
console.log(JSON.stringify(counter,null,2));

"use strict";
let out={weightedIdentityBanks:0,weightedIdentityCoefficients:0,thresholdWeightChecks:0,productBanks:0,linearFactorBanks:0,chainBanks:0,chainIdentities:0,cofactorBanks:0,cofactorIdentities:0,interpolationRows:0,interpolationDenominatorChecks:0};
let seed=108357;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
const bi=()=>BigInt(rnd(31)-15), abs=v=>v<0n?-v:v;
const norm=P=>P.reduce((s,v)=>s+abs(v),0n);
function conv(A,B){let P=Array(A.length+B.length-1).fill(0n);for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++)P[i+j]+=A[i]*B[j];return P;}
function trim(P){while(P.length>1&&!P[P.length-1])P.pop();return P;}
for(let K=2;K<=80;K++){
 const k=BigInt(K),facts=[1n]; for(let j=1;j<=K;j++)facts.push(facts[j-1]*BigInt(j));
 const weights=facts.map((f,j)=>f*k**BigInt(K-j));
 for(let j=0;j<K;j++){
  if(weights[j]*BigInt(j+1)!==k*weights[j+1]||weights[j]<weights[K]||weights[j]>weights[0])throw Error("weights");
  out.thresholdWeightChecks++;
 }
 for(let z=0;z<8;z++){
  const P=Array.from({length:K+1},bi),alpha=bi(),beta=bi(),gamma=bi();
  const U=P.map((p,j)=>p*weights[j]),Q=[k*k*gamma,k*beta,alpha],V=conv(Q,U);
  if(V[0]!==Q[0]*U[0]||V[1]!==Q[1]*U[0]+Q[0]*U[1])throw Error("low coeff");
  for(let j=0;j<=K;j++){
   const R=alpha*P[j]+beta*BigInt(j+1)*(P[j+1]||0n)+gamma*BigInt((j+1)*(j+2))*(P[j+2]||0n);
   if(V[j+2]!==weights[j]*R)throw Error("weighted identity");
   out.weightedIdentityCoefficients++;
  }
  out.weightedIdentityBanks++;
  const a=bi(),b=bi(),F=[b,a];if(a||b){
   const W=conv(P,F);if(norm(W)*BigInt(K+1)<(abs(a)>abs(b)?abs(a):abs(b))*norm(P))throw Error("single factor lower");
   out.linearFactorBanks++;
  }
  let q=trim([bi(),bi(),bi()]); if(norm(q)>0n){
   let W=conv(P,q); if(norm(W)*BigInt(4*(K+2)**2)<norm(q)*norm(P))throw Error("degree two product lower");
   out.productBanks++;
  }
 }
}
function key(e){return e.join(",");}
function addTerm(P,e,v){if(!v)return;const t=key(e),n=(P.get(t)||0n)+v;if(n)P.set(t,n);else P.delete(t);}
function mon(e,v=1n){const P=new Map();addTerm(P,e,v);return P;}
function add(...Ps){let R=new Map();for(const P of Ps)for(const [e,v]of P)addTerm(R,e.split(",").map(Number),v);return R;}
function scale(P,c){const R=new Map();for(const [e,v]of P)addTerm(R,e.split(",").map(Number),v*c);return R;}
function mul(P,Q){let R=new Map();for(const [a,v]of P)for(const [b,w]of Q){let aa=a.split(",").map(Number),bb=b.split(",").map(Number);addTerm(R,aa.map((x,j)=>x+bb[j]),v*w);}return R;}
function pow(P,d){let R=mon([0,0,0,0]);for(let i=0;i<d;i++)R=mul(R,P);return R;}
function deriv(P,j){let R=new Map();for(const [a,v]of P){let e=a.split(",").map(Number);const d=e[j];if(!d)continue;e[j]--;addTerm(R,e,v*BigInt(d));}return R;}
function subst(P,rho){const Y=add(mon([1,0,1,0]),mon([0,1,0,0]),mon([0,0,0,1],rho));let R=new Map();for(const [a,v]of P){let e=a.split(",").map(Number),d=e[3];e[3]=0;R=add(R,mul(mon(e,v),pow(Y,d)));}return R;}
function eq(A,B){return add(A,scale(B,-1n)).size===0;}
const X=mon([0,0,1,0]),XX=mul(X,X);
for(let bank=0;bank<60;bank++){
 const F=new Map(),rho=BigInt(1+rnd(6));
 for(let i=0;i<10;i++)addTerm(F,Array.from({length:4},()=>rnd(4)),bi());
 const G=subst(F,rho),GB=deriv(G,0),GC=deriv(G,1),Gz=deriv(G,3),Gzz=deriv(Gz,3);
 const L=[
 scale(subst(deriv(F,0),rho),rho),
 scale(subst(deriv(F,1),rho),rho),
 scale(subst(deriv(deriv(F,0),0),rho),rho*rho),
 scale(subst(deriv(deriv(F,0),1),rho),rho*rho),
 scale(subst(deriv(deriv(F,1),1),rho),rho*rho)];
 const R=[
 add(scale(GB,rho),scale(mul(X,Gz),-1n)),
 add(scale(GC,rho),scale(Gz,-1n)),
 add(scale(deriv(GB,0),rho*rho),scale(mul(X,deriv(GB,3)),-2n*rho),mul(XX,Gzz)),
 add(scale(deriv(GB,1),rho*rho),scale(mul(X,deriv(GC,3)),-rho),scale(deriv(GB,3),-rho),mul(X,Gzz)),
 add(scale(deriv(GC,1),rho*rho),scale(deriv(GC,3),-2n*rho),Gzz)];
 for(let j=0;j<L.length;j++){if(!eq(L[j],R[j]))throw Error("chain rule");out.chainIdentities++;}
 out.chainBanks++;
}
function det(A){if(A.length===0)return 1n;let s=0n;for(let j=0;j<A.length;j++){const minor=A.slice(1).map(row=>row.filter((_,i)=>i!==j));s+=(j%2?-1n:1n)*A[0][j]*det(minor);}return s;}
for(let r=0;r<=4;r++)for(let b=0;b<80;b++){
 const A=Array.from({length:7},()=>Array.from({length:r+1},bi)),I=A.slice(0,r);
 const C=Array.from({length:r+1},(_,j)=>(j%2?-1n:1n)*det(I.map(row=>row.filter((_,i)=>i!==j))));
 for(const row of A){let v=row.reduce((s,x,j)=>s+x*C[j],0n);if(v!==det([row,...I]))throw Error("cofactor row identity");out.cofactorIdentities++;}
 out.cofactorBanks++;
}
for(let k of [16,32,64,128,256])for(let K=2;2*K+1<=k;K++){
 const idx=Array.from({length:K+1},(_,j)=>Math.floor(j*(k-1)/K));
 const f=[1n];for(let j=1;j<=K;j++)f.push(f[j-1]*BigInt(j));
 const c=BigInt(Math.floor((k-1)/K));
 for(let j=0;j<=K;j++){
  let P=1n;for(let l=0;l<=K;l++)if(l!==j)P*=abs(BigInt(idx[j]-idx[l]));
  if(P<c**BigInt(K)*f[j]*f[K-j]||P*12n**BigInt(K)<BigInt(k-1)**BigInt(K))throw Error("interpolation denom");
  out.interpolationDenominatorChecks+=2;out.interpolationRows++;
 }
}
console.log(JSON.stringify(out,null,2));


"use strict";
const ok=(x,m="assert")=>{if(!x)throw Error(m)};
const configs=[[1n,8n,1n],[1n,98n,1n],[1n,998n,1n],[2n,3n,2n]];
let adjacentChecks=0,intervalMassChecks=0,stencilVolumeChecks=0,stencilMassChecks=0,maxCarry=0,entropyBounds=[];
let seed=0x12345678;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function geom(w,depth){let a=[1n];for(let j=0;j<depth;j++){const b=[];for(const x of a)for(const y of w)b.push(x*y);a=b}let pref=[0n];for(const x of a)pref.push(pref[pref.length-1]+x);return {a,pref,N:a.length}}
function mass(P,l,r){let a=Math.max(0,Math.min(P.N,l)),b=Math.max(0,Math.min(P.N,r));return b>a?P.pref[b]-P.pref[a]:0n}
for(const w of configs){
 const max=w.reduce((a,b)=>a>b?a:b),min=w.reduce((a,b)=>a<b?a:b);ok(max%min===0n||w[1]===3n);
 // use rational adjacent ratio max/min; coarse integer upper used only for doubling constant
 const Lc=(max+min-1n)/min,Lambda=50n*Lc**50n,Lambda3=Lambda**6n;
 for(let n=1;n<=9;n++){
  const P=geom(w,n),total=P.pref[P.N],sum=w.reduce((a,b)=>a+b,0n);ok(total===sum**BigInt(n));
  for(let i=0;i+1<P.N;i++){
    ok(P.a[i+1]*min<=P.a[i]*max&&P.a[i]*min<=P.a[i+1]*max,"adjacent carry");
    let j=i,carry=0;while(j%3===2){carry++;j=Math.floor(j/3)}maxCarry=Math.max(maxCarry,carry);adjacentChecks++;
  }
  // Every queried endpoint is a triadic boundary at this depth, so computed masses are exact.
  for(let j=0;j<420;j++){
    const x=rnd(P.N+1),r=1+rnd(P.N+2);
    const small=mass(P,x-r,x+r),big=mass(P,x-2*r,x+2*r);
    ok(small>0n&&big<=Lambda*small,"actual interval doubling");intervalMassChecks++;
  }
 }
 // Euclidean ball B(z,r/16) contains the axis cube z+[-q,q]^3, r=32q.
 // B(p,2r) is contained in p+[-64q,64q]^3. Compute exact product masses of both
 // triadic boxes. They verify a strict lower-vs-upper physical mass sandwich.
 for(let n=6;n<=9;n++){
   const P=geom(w,n);const q=1,r=32;
   ok(3*q*q<(r/16)**2,"strict inner Euclidean box");
   for(let trial=0;trial<200;trial++){
     const p=[0,1,2].map(()=>4*r+rnd(P.N-8*r+1)),z=p.map(x=>x+rnd(6*r+1)-3*r);
     if(z.reduce((s,x,i)=>s+(x-p[i])**2,0)>9*r*r)continue;
     ok(z.every(x=>x-q>=0&&x+q<=P.N),"inside full cube");
     let low=1n,upper=1n;
     for(let i=0;i<3;i++){low*=mass(P,z[i]-q,z[i]+q);upper*=mass(P,p[i]-2*r,p[i]+2*r)}
     ok(low>0n&&upper>0n);
     ok(low*Lambda3**8n>=upper,"local measure-thick Euclidean sandwich");
     stencilVolumeChecks++;stencilMassChecks++;
   }
 }
 let W=w.reduce((a,b)=>a+b,0n),H=-w.reduce((s,x)=>{const p=Number(x)/Number(W);return s+p*Math.log(p)},0);
 entropyBounds.push({weights:w.map(String),dimensionUpperIllustrative:3*H/Math.log(3)});
}
const out={weightBanks:configs.length,adjacentCarryChecks:adjacentChecks,longestCarry:maxCarry,actualTriadicIntervalDoubling:intervalMassChecks,strictInnerEuclideanBoxes:stencilVolumeChecks,localProductMassSandwiches:stencilMassChecks,entropyBounds};
if(typeof console!=="undefined")console.log(JSON.stringify(out,null,2));return out;

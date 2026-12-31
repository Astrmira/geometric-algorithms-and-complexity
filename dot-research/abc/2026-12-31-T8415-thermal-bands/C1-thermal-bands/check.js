"use strict";
const ok=(x,m)=>{if(!x)throw Error(m)},abs=x=>x<0n?-x:x,dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),norm=a=>dot(a,a),dif=(a,b)=>a.map((x,i)=>x-b[i]);
const d3=A=>A[0][0]*(A[1][1]*A[2][2]-A[1][2]*A[2][1])-A[0][1]*(A[1][0]*A[2][2]-A[1][2]*A[2][0])+A[0][2]*(A[1][0]*A[2][1]-A[1][1]*A[2][0]);
function det(A){if(A.length===1)return A[0][0];if(A.length===3)return d3(A);let s=0n;for(let i=0;i<A.length;i++){let B=A.slice(1).map(r=>r.filter((x,j)=>j!==i));s+=(i%2?-1n:1n)*A[0][i]*det(B)}return s}
function combos(n,k,cb,a=[]){if(!k){cb(a);return}for(let i=a.length?a[a.length-1]+1:0;i<=n-k;i++)combos(n,k-1,cb,[...a,i])}
function sphere(P,ids){let o=P[ids[0]],M=ids.slice(1).map(i=>dif(P[i],o).map(x=>2n*x)),b=ids.slice(1).map(i=>norm(P[i])-norm(o)),D=d3(M);if(D===0n)return null;
 let v=[0,1,2].map(j=>d3(M.map((r,i)=>r.map((x,k)=>k===j?b[i]:x))));
 if(D<0n){D=-D;v=v.map(x=>-x)}let r=norm(o.map((x,i)=>D*x-v[i]));return {v,D,r,ids,power(p){return norm(p.map((x,i)=>D*x-v[i]))-r}}}
function tets(P){let all=[],gp=true;combos(P.length,4,ids=>{let B=sphere(P,ids);if(!B){gp=false;return}B.inc=0;B.support=ids.reduce((mask,i)=>mask|(1<<i),0);
 for(let i=0;i<P.length;i++){let s=B.power(P[i]);if(ids.includes(i)){ok(s===0n,"true circumsphere");}else if(s===0n)gp=false;else if(s<0n)B.inc|=1<<i}all.push(B)});return gp?all:null}
function bits(x){let j=0;while(x){x&=x-1;j++}return j}
function edges(T){let S=new Set();for(let B of T)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)S.add(B.ids[i]*32+B.ids[j]);return S}

function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a||1n}
function Q(n,d=1n){let g=gcd(n,d);return [n/g,d/g]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],toNum=a=>Number(a[0])/Number(a[1]);
let state=917292;function rng(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state}
const out={stocks:0,overlapBlocks:0,actualCandidateCertificates:0,globalSampleMasks:0,distinctAtoms:0,reusedAtoms:0,fullBlockEmptyCertificates:0,actualAtomActivationChecks:0,exactMassRateThinningComparisons:0,exactBandContributionIdentities:0,analyticKernelChecks:0,bankSummaries:[]};
for(let bank=0;bank<3;bank++){
 let n=7+bank,P=null;do{P=Array.from({length:n},()=>Array.from({length:3},()=>BigInt(rng()%101)-50n))}while(!tets(P));
 let events=[],atomUses=new Map,b=2;
 let lowX=P.reduce((s,p,i)=>p[0]<0n?s|(1<<i):s,0);
 for(let z=0;z<4;z++){let ids=Array.from({length:n},(_,i)=>i).filter(i=>rng()%4!==0);if(ids.length<4)ids=[0,1,2,3];let A=ids.map(i=>P[i]),m=A.length,Qmask=ids.reduce((s,i)=>s|(1<<i),0),B=null,G=null;
  do{G=A.concat([[1000n,1000n,1000n],[-1000n,-1000n,1000n],[-1000n,1000n,-1000n],[1000n,-1000n,-1000n]].map(v=>v.map(x=>x+BigInt(rng()%13)-6n)));B=tets(G)}while(!B);
  let scaffold=15<<m;function glob(mask){return ids.reduce((s,i,j)=>s|((mask&(1<<j))?1<<i:0),0)}
  for(let V of B){if(V.inc&scaffold)continue;let support=glob(V.support),C=glob(V.inc),atoms=[C&lowX,C&~lowX].filter(Boolean);if(!atoms.length)continue;
   events.push({support,C,atoms});ok((atoms.reduce((s,a)=>s|a,0))===C&&bits(support)<=4,"actual physical conflict atoms genuine");
   for(let a of atoms)atomUses.set(a,(atomUses.get(a)||0)+1);out.actualCandidateCertificates++;
  }
  events.push({support:0,C:Qmask,atoms:[Qmask]});atomUses.set(Qmask,(atomUses.get(Qmask)||0)+1);out.fullBlockEmptyCertificates++;out.overlapBlocks++;
 }
 let atoms=new Map([...atomUses.keys()].map(a=>[a,[]]));
 for(let S=0;S<(1<<n);S++){
  let active=new Set();for(let V of events)if((V.support&S)===V.support&&!(V.C&S))for(let a of V.atoms){ok(!(a&S),"actual reused atom absent under active witness");active.add(a);out.actualAtomActivationChecks++}
  for(let a of active)atoms.get(a).push(S);out.globalSampleMasks++;
 }
 function probability(M,p){let [a,d]=p,s=0n;for(let S of M){let h=bits(S);s+=a**BigInt(h)*(d-a)**BigInt(n-h)}return Q(s,d**BigInt(n))}
 let Wband=new Map(),perAtom=new Map();
 for(let [A,M] of atoms){let q=bits(A),l=Math.floor(Math.log2(q)),pA=Q(1n,BigInt(8*b*q)),base=probability(M,pA),W=mul(Q(BigInt(q),BigInt(n)),base);
  perAtom.set(A,{q,l,pA,base,W});Wband.set(l,add(Wband.get(l)||Q(0n),W));out.distinctAtoms++;if(atomUses.get(A)>1)out.reusedAtoms++;
 }
 for(let j=0;j<=Math.floor(Math.log2(n));j++){let k=1<<j,p=Q(1n,BigInt(k)),total=Q(0n),rhs=Q(0n),byBand=new Map();
  for(let [A,M] of atoms){let {q,l,pA,base,W}=perAtom.get(A);if(q*4*b<k)continue;
   let hi=probability(M,p),t=div(p,pA),ratio=Q(k===1?0n:BigInt(k-1)*pA[1],BigInt(k)*(pA[1]-1n)),factor=Q(t[0]**4n*ratio[0]**BigInt(q),t[1]**4n*ratio[1]**BigInt(q));
   ok(cmp(hi,mul(base,factor))<=0n,"exact actual mass-matched rate thinning inequality");out.exactMassRateThinningComparisons++;
   let norm=mul(hi,Q(BigInt(k),BigInt(n))),bound=mul(mul(W,Q(BigInt(8*b))),Q(t[0]**3n*ratio[0]**BigInt(q),t[1]**3n*ratio[1]**BigInt(q)));
   ok(cmp(norm,bound)<=0n,"actual normalized contribution dominated by mass-rate pressure");total=add(total,norm);rhs=add(rhs,bound);byBand.set(l,add(byBand.get(l)||Q(0n),norm));out.exactBandContributionIdentities++;
  }
  ok(cmp(total,rhs)<=0n,"sum actual contribution below atomwise exact kernel");let analytic=0;for(let [l,W] of Wband){let d=l-j;if(d< -Math.ceil(Math.log2(8*b)))continue;analytic+=8*b*(16*b)**3*2**(3*d)*Math.exp(1/(8*b)-2**d)*toNum(W)}
  ok(toNum(total)<=analytic+1e-12,"real analytic envelope for true actual kernel inputs");out.analyticKernelChecks++;
 }
 out.bankSummaries.push({n,events:events.length,atoms:atoms.size,bands:[...Wband].map(([l,w])=>[l,toNum(w)])});out.stocks++;
}
console.log({complete:true,...out});
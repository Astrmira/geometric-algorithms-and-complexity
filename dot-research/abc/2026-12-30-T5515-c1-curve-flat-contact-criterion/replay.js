
"use strict";
const ok=(x,m="assert")=>{if(!x)throw Error(m)};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),sub=(a,b)=>a.map((x,i)=>x-b[i]),d2=(a,b)=>dot(sub(a,b),sub(a,b));
const Q=16n,den=Q**3n;
function point(i){let x=BigInt(i);return [x*Q*Q,x*x*Q,x*x*x]}
const N=121,P=Array.from({length:N},(_,i)=>point(i-60)),cut=65;
let seeds=0x9345bc12;
function rnd(n){seeds=(Math.imul(seeds,1664525)+1013904223)>>>0;return seeds%n}
let tests=0,strictHits=0,ties=0,maxComponents=0,componentCases={},strideCases=0,goodHeavyCases=0;
for(let bank=0;bank<100;bank++){
 const c=[0,1,2].map(()=>BigInt(rnd(2*Number(den)+1)-Number(den)));
 const r2=d2(P[rnd(N)],c),Rats=[0n,1n,r2/2n,r2,r2+1n,r2? r2-1n:0n,r2+den*den,10000000000n];
 for(const radius2 of Rats){
  const H=P.map(p=>{const v=radius2-d2(p,c);tests++;if(v===0n)ties++;if(v>0n)strictHits++;return v>0n});
  let components=0,last=false;for(const a of H){if(a&&!last)components++;last=a}
  ok(components<=7,"polynomial sphere trace interval bound");maxComponents=Math.max(maxComponents,components);componentCases[components]=(componentCases[components]||0)+1;
  // two parameter blocks (with a removed middle interval, whose labels are bad).
  // every actual ball having >=k/2 good hits has one block with >=k/4 hits,
  // then one of its <=7 true intervals contains >=k/28 labels.
  const blocks=[Array.from({length:48},(_,i)=>i),Array.from({length:48},(_,i)=>N-48+i)];
  for(const k of [1,8,16,30,40,60,80,96,121]){
    const good=blocks.reduce((s,L)=>s+L.reduce((t,i)=>t+(H[i]?1:0),0),0);
    const stride=Math.max(1,Math.floor(k/28));
    const S=new Set(blocks.flatMap(L=>L.filter((_,j)=>j%stride===0)));strideCases++;
    if(2*good>=k){ok([...S].some(i=>H[i]),"ordered real good-net hit");goodHeavyCases++}
  }
 }
}
const out={momentCurveSites:N,spherePowerSigns:tests,strictHits,exactTies:ties,maxPositiveIntervalComponents:maxComponents,componentHistogram:componentCases,orderedStrideCases:strideCases,actualGoodHeavyTraceHits:goodHeavyCases};
if(typeof console!=="undefined")console.log(JSON.stringify(out,null,2));return out;

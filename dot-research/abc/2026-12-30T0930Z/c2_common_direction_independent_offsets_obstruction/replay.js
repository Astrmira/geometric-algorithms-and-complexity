"use strict";
const A=(x,m)=>{if(!x)throw Error(m)},gcd=(a,b)=>{while(b){let t=a%b;a=b;b=t}return a},sum=x=>x.reduce((s,v)=>s+v,0n);
const dist=(a,b,N)=>{let d=Math.abs(a-b)%N;return Math.min(d,N-d)};
function check(n,S){
 const sel=S.map((s,i)=>s?i:-1).filter(i=>i>=0),r=sel.length;let ticks=0,comparisons=0;
 // Midpoints of all 1/2-step angular intervals; the circumference is n units.
 for(let t=1;t<4*n;t+=2){
  let nearest=r?Math.min(...sel.map(i=>dist(t,4*i,4*n))):4*n;
  let hits=0;for(let i=0;i<n;i++){if(dist(t,4*i,4*n)<nearest)hits++;comparisons++}
  ticks+=hits;
 }
 let gs=r?sel.map((v,i)=>(i+1<r?sel[i+1]:sel[0]+n)-v):[];
 let formula=r?gs.reduce((s,g)=>s+g*(g-1),0):2*n*n;
 A(ticks===formula,"exact mean integral numerator");
 if(r)A(BigInt(ticks)*BigInt(r)>=BigInt(n)*BigInt(n-r),"Cauchy");
 A(BigInt(ticks)*BigInt(r+1)>=BigInt(n)*BigInt(n-r-1),"uniform r+1 bound");
 return {ticks,comparisons,gaps:gs};
}
let exhaustive=0,physicalComparisons=0;
for(let n=2;n<=12;n++)for(let mask=0;mask<(1<<n);mask++){
 let z=check(n,Array.from({length:n},(_,i)=>(mask>>>i)&1));exhaustive++;physicalComparisons+=z.comparisons;
}
let seed=82321;const rnd=()=>{seed=(1664525*seed+1013904223)>>>0;return seed};
const banks=[];
for(let [m,n,R] of [[8,64,32],[16,96,64],[32,128,64],[64,128,96]]){
 let T=0,ticks=0,maxHit=0,sumByAngle=Array(2*n).fill(0),comparisons=0;
 for(let b=0;b<m;b++){
  let target=Math.floor(R/8),S=Array(n).fill(false);
  for(let i=0;i<target;i++){let j;do{j=rnd()%n}while(S[j]);S[j]=true;T++}
  let z=check(n,S);ticks+=z.ticks;comparisons+=z.comparisons;
  let sel=S.map((s,i)=>s?i:-1).filter(i=>i>=0);
  for(let t=1;t<4*n;t+=2){
   let nearest=Math.min(...sel.map(i=>dist(t,4*i,4*n))),H=0;
   for(let i=0;i<n;i++)if(dist(t,4*i,4*n)<nearest)H++;
   sumByAngle[(t-1)/2]+=H;
  }
 }
 maxHit=Math.max(...sumByAngle);A(BigInt(T+m)*BigInt(ticks+m*n)>=BigInt(m*m*n*n),"all-color average lower");
 A(maxHit*R>=m*n,"heavy empty trace");
 A(sumByAngle.reduce((s,v)=>s+v,0)===ticks,"common-angle exact average");
 banks.push({m,n,R,labels:m*n,selected:T,maxHit,meanNumerator:ticks,meanDenominator:2*n,commonAngles:2*n,comparisons});
}
console.log(JSON.stringify({exhaustive,physicalComparisons,banks},null,2));
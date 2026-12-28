"use strict";
function pm(x){let p=0;for(;x;x&=x-1)p^=1;return p}
function span(B){let S=[0];for(let b of B){if(S.includes(b))throw Error("dep");S=S.concat(S.map(s=>s^b))}return S}
function spaces(r,h){
 let old=new Map([["0",[0]]]),list=[old];for(let k=1;k<=h;k++){let next=new Map;
  for(let U of old.values())for(let v=1;v<(1<<r);v++)if(!U.includes(v)){let V=U.concat(U.map(u=>u^v)).sort((a,b)=>a-b),key=V.join(",");next.set(key,V)}
  list.push(next);old=next;
 }return list;
}
function basis(U){let B=[],S=[0];for(let u of U)if(!S.includes(u)){B.push(u);S=S.concat(S.map(s=>s^u))}return{B,S}}
function allLocal(r,h,T,coef,den){
 let C=spaces(r,h),ns=[],maxActual=[],minNumer=[],phases=0;
 for(let k=0;k<=h;k++){
  let min=Infinity,max=0;
  for(let U of C[k].values()){
   let {S}=basis(U);max=Math.max(max,U.filter(u=>T.has(u)).length)
   for(let p=0;p<(1<<k);p++){
    let w=den;for(let i=1;i<S.length;i++)w+=coef(S[i])*(pm(i&p)?-1:1);
    if(w<0)throw Error("negative");
    min=Math.min(min,w);phases++;
   }
  }
  ns.push(C[k].size);maxActual.push(max);minNumer.push(min);
 }
 return{r,h,spacesByRank:ns,maxActualByRank:maxActual,minLocalMassNumeratorByRank:minNumer,denominatorBase:den,phaseChecks:phases};
}
function projective(r,h){
 let T=new Set(Array.from({length:(1<<r)-1},(_,i)=>i+1)),den=(1<<h)-1;
 let R=allLocal(r,h,T,()=>-1,den);
 return{...R,pseudoWeightNumerator:((1<<r)-1)*(1<<(h-1)),pseudoWeightDenominator:den,trueMax:(1<<(r-1))};
}
function clique(n,h){
 let r=n-1,T=new Set;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)T.add((i?1<<(i-1):0)^(j?1<<(j-1):0));
 let R=allLocal(r,h,T,u=>T.has(u)?-1:0,n-1),max=0;
 for(let p=0;p<(1<<r);p++)max=Math.max(max,[...T].reduce((a,t)=>a+pm(t&p),0));
 return{...R,n,Tsize:T.size,pseudoWeightNumerator:n*n,pseudoWeightDenominator:4,trueMax:max};
}
const result={projective:[projective(3,2),projective(4,3),projective(5,4)],graphic:[clique(5,2),clique(7,3)],analyticGraphic:{n:11,h:4,localEdgeCap:10,pseudoCut:[121,4],trueMax:30},status:"PASS"};
console.log(JSON.stringify(result,null,2));

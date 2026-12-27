#!/usr/bin/env node
"use strict";
// Complete fixed four-cube simplex classification, no search/tuning or physical stock.
// All arithmetic integer, bounded by tiny determinants/cofactors.
const N=16,R=4;
const cube=Array.from({length:N},(_,m)=>[1,...Array.from({length:R},(_,j)=>(m>>j)&1)]);
function det(A){
  if(A.length===0)return 1;
  if(A.length===1)return A[0][0];
  let s=0;
  for(let j=0;j<A.length;j++)if(A[0][j])
    s+=(j%2?-1:1)*A[0][j]*det(A.slice(1).map(row=>row.filter((_,k)=>k!==j)));
  return s;
}
function* combos(a,k,p=[]){
  if(!k){yield p;return;}
  for(let j=0;j<=a.length-k;j++)yield* combos(a.slice(j+1),k-1,[...p,a[j]]);
}
const all=Array.from(combos(Array.from({length:N},(_,i)=>i),5));
const dmap=new Map();
const mask=q=>q.reduce((m,i)=>m|(1<<i),0);
for(const q of all)dmap.set(mask(q),det(q.map(i=>cube[i])));
let hist={},allhist={},fail=[],processed=0;
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
for(const q of all){
  const delta=dmap.get(mask(q)),abs=Math.abs(delta);
  allhist[abs]=(allhist[abs]??0)+1;
  if(abs<2)continue;
  if(abs>3)throw Error("determinant bound");
  const A=q.map(i=>cube[i]),n=5;
  const adj=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>
    ((i+j)%2?-1:1)*det(A.filter((_,k)=>k!==j).map(row=>row.filter((_,k)=>k!==i)))));
  const forms=[];
  for(let p=0;p<(1<<n);p++){
    const v=Array.from({length:n},(_,j)=>(p>>j)&1);
    const num=adj.map(row=>row.reduce((s,e,j)=>s+e*v[j],0));
    if(num.some(e=>e%delta!==0))continue;
    const f=num.map(e=>e/delta);
    if(A.some((row,i)=>row.reduce((s,e,j)=>s+e*f[j],0)!==v[i]))throw Error("inverse check");
    forms.push(f);
  }
  const P=cube.map((row,i)=>forms.every(f=>{
    const z=row.reduce((s,e,j)=>s+e*f[j],0);
    return z===0||z===1;
  })?i:-1).filter(i=>i>=0);
  let idx=0;
  for(const I of combos(P,5)){
    idx=gcd(idx,dmap.get(mask(I)));
    if(idx===1)break;
  }
  if(!q.every(i=>P.includes(i)))throw Error("menu");
  const key=[abs,forms.length,P.length,idx].join(",");
  hist[key]=(hist[key]??0)+1;processed++;
  if(idx>1)fail.push({q,delta,forms,P,idx});
}
const res={all:all.length,allDetHistogram:allhist,processed,hist,fail};
console.log(JSON.stringify(res,null,2));
if(all.length!==4368||processed!==336||allhist[0]!==1360||allhist[1]!==2672||
   allhist[2]!==320||allhist[3]!==16||hist["2,16,9,1"]!==320||
   hist["3,10,16,1"]!==16||fail.length)throw Error("Unexpected fixed classification");

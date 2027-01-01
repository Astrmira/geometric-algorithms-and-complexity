"use strict";
let seed=185602;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
function perm(n){let a=Array.from({length:n},(_,i)=>i+1);for(let i=n-1;i>0;i--){let j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
function count(m){let t=0;while(m){m&=m-1;t++;}return t;}
function stock(n){let a=[perm(n),perm(n),perm(n)];return Array.from({length:n},(_,i)=>a.map(row=>row[i]));}
const inside=(p,t)=>p.every((x,j)=>x<t[j]);
let out={orthantBanks:0,sampleSubsets:0,candidateOrthants:0,maximalRecords:0,linearCountChecks:0,faceSupportChecks:0,appearanceIffChecks:0,boxBanks:0,heavyBoxChecks:0,lcaSplitChecks:0,anchorPieceChecks:0};
for(let bank=0;bank<35;bank++){
 let n=6+rnd(3),P=stock(n),records=new Map();
 for(let S=0;S<(1<<n);S++){
  const ids=P.map((p,i)=>i).filter(i=>(S>>i)&1),cuts=[0,1,2].map(j=>[...ids.map(i=>P[i][j]),n+1].sort((a,b)=>a-b));
  let ctr=0;
  for(let a of cuts[0])for(let b of cuts[1])for(let c of cuts[2]){
   let t=[a,b,c];out.candidateOrthants++;
   if(ids.some(i=>inside(P[i],t)))continue;
   let maximal=true;
   for(let j=0;j<3;j++)if(t[j]!==n+1){
    let q=t.slice();q[j]=cuts[j][cuts[j].indexOf(t[j])+1];
    if(!ids.some(i=>inside(P[i],q))){maximal=false;break;}
   }
   if(!maximal)continue;ctr++;let D=0,C=0;
   for(let j=0;j<3;j++)if(t[j]!==n+1){
    let support=ids.filter(i=>P[i][j]===t[j]&&P[i].every((x,v)=>v===j||x<t[v]));
    if(support.length!==1)throw Error("face support uniqueness");
    D|=1<<support[0];out.faceSupportChecks++;
   }
   for(let i=0;i<n;i++)if(inside(P[i],t))C|=1<<i;
   if(D&C)throw Error("D C disjoint");
   const key=t.join(","),rec=records.get(key);
   if(rec){if(rec.D!==D||rec.C!==C)throw Error("record instability");rec.samples.add(S);}
   else records.set(key,{D,C,samples:new Set([S])});
   out.maximalRecords++;
  }
  if(ctr>2*count(S)+1)throw Error("linear orthant count");
  out.linearCountChecks++;out.sampleSubsets++;
 }
 for(const rec of records.values())for(let S=0;S<(1<<n);S++){
  const pred=(S&rec.D)===rec.D&&(S&rec.C)===0;
  if(pred!==rec.samples.has(S))throw Error("appearance iff");
  out.appearanceIffChecks++;
 }
 out.orthantBanks++;
}
for(let bank=0;bank<70;bank++){
 const n=45+rnd(120),P=stock(n),k=9+rnd(20),h=Math.ceil(k/8);
 for(let b=0;b<130;b++){
  let ranges=Array.from({length:3},()=>{let x=1+rnd(n),y=1+rnd(n);return x<=y?[x,y]:[y,x];});
  let cond=p=>p.every((x,j)=>x>=ranges[j][0]&&x<=ranges[j][1]),Q=P.map((_,i)=>i),H=Q.filter(i=>cond(P[i]));
  if(H.length<k)continue;
  let signs=[];
  for(let j=0;j<3;j++){
   let node=Q.slice().sort((a,b)=>P[a][j]-P[b][j]),selected=new Set(H);
   while(true){
    if(node.length<h)throw Error("hit LCA stopped");
    let cut=Math.floor(node.length/2),left=node.slice(0,cut),right=node.slice(cut),HL=left.filter(i=>selected.has(i)),HR=right.filter(i=>selected.has(i));
    if(HL.length&&HR.length){
     if(HL.length>=HR.length){
      Q=left;H=HL;signs.push("lower");
      if(Q.some(i=>P[i][j]>ranges[j][1]))throw Error("upper bound not redundant");
     }else{
      Q=right;H=HR;signs.push("upper");
      if(Q.some(i=>P[i][j]<ranges[j][0]))throw Error("lower bound not redundant");
     }
     out.lcaSplitChecks++;break;
    }
    if(HL.length)node=left;else if(HR.length)node=right;else throw Error("lost hits");
   }
  }
  if(H.length<h)throw Error("lost threshold");
  let anchored=Q.filter(i=>P[i].every((x,j)=>signs[j]==="lower"?x>=ranges[j][0]:x<=ranges[j][1])).sort((a,b)=>a-b);
  if(anchored.join()!==H.slice().sort((a,b)=>a-b).join())throw Error("anchored trace mismatch");
  out.anchorPieceChecks+=Q.length;out.heavyBoxChecks++;
 }
 out.boxBanks++;
}
console.log(JSON.stringify(out,null,2));

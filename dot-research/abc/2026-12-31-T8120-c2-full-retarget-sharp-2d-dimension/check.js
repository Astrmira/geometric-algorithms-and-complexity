"use strict";
const ok=(v,m)=>{if(!v)throw Error(m)};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),sub=(a,b)=>a.map((x,i)=>x-b[i]),add=(a,b)=>a.map((x,i)=>x+b[i]),scale=(a,b)=>a.map(x=>x*b),norm=a=>dot(a,a);
let out={dimensions:[],banks:0,physicalStockLabels:0,originalSphereSigns:0,allActualComparisonLongitudinal:0,properMaximalSubsets:0,retargetRealSphereSigns:0,directCertificateComparisons:0,exactGapIdentities:0};
for(let d=2;d<=16;d++){let k=d-1,u=Array(k).fill(1n),H=BigInt(2*d),n=Array.from({length:k},(_,i)=>u.map((_,j)=>i===j?1n:0n));n.push(scale(u,-1n));
 let h=Array.from({length:k},(_,i)=>BigInt(i+1));h.push(H);
 for(let factor of [1n,100000000000000000000n]){let L=BigInt(100*d*d)*factor,P=[],S=[];
  for(let s=0;s<d;s++){let p=scale(u,h[s]).concat(L*h[s]),q1=add(p,n[s].concat(1n)),q2=add(p,n[s].concat(-1n));P.push(p,q1,q2);S.push(p)}
  out.banks++;out.physicalStockLabels+=P.length;ok(new Set(P.map(p=>p.join(","))).size===3*d,"distinct actual stock");
  for(let s=0;s<d;s++)for(let i=0;i<P.length;i++){let D=norm(sub(P[i],S[s]));ok((4n*D<1n)=== (i===3*s),"original true sphere");out.originalSphereSigns++;
    if(i!==3*s){let b=2n*(P[i][k]-S[s][k]);ok(b!==0n,"all physical comparison longitudinal nonzero");out.allActualComparisonLongitudinal++}}
  // one exact target full failure derived from physical local q+,q- comparisons
  let A=Array(k).fill(0n),C=0n,G=0n,lever=Array(k).fill(0n);
  for(let s=0;s<d;s++){let Bs=0n;for(let ix of [3*s+1,3*s+2]){let diff=sub(P[ix],S[s]),a=scale(diff.slice(0,k),2n),B=2n*diff[k],c=norm(P[ix])-norm(S[s]),g=norm(diff);A=add(A,a);Bs+=B;C+=c;G+=g;lever=add(lever,scale(a,L*h[s]));out.directCertificateComparisons++}
   ok(Bs===0n,"per ball longitudinal balance");}
  ok(A.every(x=>x===0n)&&C<0n&&G>0n,"global transverse balance real impossibility");
  ok(G===BigInt(6*d-4),"sharp original gap exact");
  ok((G-C)*L===-dot(lever,u),"exact angular lever identity");out.exactGapIdentities++;
  // Every proper subset inherits one of d explicit maximal proper subsets.
  for(let omit=0;omit<d;omit++){let Delta=Array(k).fill(0n);if(omit<k)Delta[omit]=BigInt(k)*H;out.properMaximalSubsets++;
   for(let s=0;s<d;s++){if(s===omit)continue;let center=Delta.concat(L*h[s]),inside=norm(sub(S[s],center)),outside=null;
    for(let i=0;i<P.length;i++){if(i===3*s)continue;let z=norm(sub(P[i],center));if(outside===null||z<outside)outside=z}
    ok(inside<outside,"true maximal subset target line feasible");let R2=inside+outside;
    for(let i=0;i<P.length;i++){let z=norm(sub(P[i],center));ok((2n*z<R2)===(i===3*s),"midpoint radius actual sign");out.retargetRealSphereSigns++}
   }
  }
  out.dimensions.push({d,longitudinalScale:L.toString(),minComparisons:2*d,minBalls:d,stock:3*d,certificateC:C.toString(),originalGap:G.toString()})
 }
}
console.log({complete:true,...out});

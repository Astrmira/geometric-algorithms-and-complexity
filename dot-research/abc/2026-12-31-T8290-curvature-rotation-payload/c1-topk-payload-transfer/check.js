"use strict";
const ok=(v,m)=>{if(!v)throw Error(m)}, norm=a=>a.reduce((s,x)=>s+x*x,0n), sub=(a,b)=>a.map((x,i)=>x-b[i]);
let P=[[0n,0n,0n],[2n,0n,0n],[5n,1n,0n],[1n,4n,0n],[-3n,2n,1n],[6n,6n,0n],[-4n,-3n,1n],[3n,-2n,2n]];
let Q=[{q:[0n,0n,0n],rr:10n},{q:[4n,2n,0n],rr:15n},{q:[-2n,1n,0n],rr:19n},{q:[0n,-2n,1n],rr:18n},{q:[3n,3n,1n],rr:28n}];
let F=[],gap=null;for(let B of Q){let dist=P.map(p=>norm(sub(p,B.q))),I=[],J=[];for(let i=0;i<P.length;i++)(dist[i]<B.rr?I:J).push(i);ok(I.length&&J.length,"true proper ball");
 let g=J.reduce((x,i)=>x===null||dist[i]<x?dist[i]:x,null)-I.reduce((x,i)=>x===null||dist[i]>x?dist[i]:x,null);ok(g>0n,"true top-k strict gap");if(gap===null||g<gap)gap=g;F.push({I,dist})}
let st={actualBallFamily:Q.length,groundLabels:P.length,minimumSquaredGap:gap.toString(),payloadCases:0,stableTopKSets:0,exactAggregateDifferences:0,physicalDistanceComparisons:0,multiChannelIndependenceTrials:0};
let seed=46571n;function bit(){seed=(seed*1664525n+1013904223n)%4294967296n;return (seed>>16n)&1n}
for(let m of [1,3,8,20]){let D=1000n; // δ=1/D, use scaled integer coordinates, so divide distances by D^2
 ok(BigInt(m+4)<gap*D*D,"payload scale below true gap");
 for(let rep=0;rep<24;rep++){let y=P.map(()=>Array.from({length:m},bit)),data=P.map((p,i)=>p.map(x=>D*x).concat(y[i]));st.payloadCases++;st.multiChannelIndependenceTrials++;
 for(let j=0;j<Q.length;j++)for(let l=0;l<m;l++){
 let q0=Q[j].q.map(x=>x*D),base=F[j].I,k=base.length,sums=[];
 for(let sign of [1n,-1n]){let payload=Array(m).fill(0n);payload[l]=sign;let q=q0.concat(payload),ds=data.map(p=>norm(sub(p,q)));st.physicalDistanceComparisons+=P.length;
 let order=ds.map((x,i)=>[x,i]).sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:a[1]-b[1]),set=order.slice(0,k).map(z=>z[1]).sort((a,b)=>a-b);
 ok(set.join(",")===base.slice().sort((a,b)=>a-b).join(","),"actual Euclidean top-k set unchanged");st.stableTopKSets++;
 sums.push(base.reduce((z,i)=>z+ds[i],0n));
 // exact individual distance perturbation formula with arbitrary independent payload vector.
 for(let i=0;i<P.length;i++)ok(ds[i]===D*D*F[j].dist[i]+y[i].reduce((z,b)=>z+b,0n)+1n-2n*sign*y[i][l],"physical perturbation formula");
 }
 ok(sums[1]-sums[0]===4n*base.reduce((z,i)=>z+y[i][l],0n),"actual top-k distance sums encode one payload channel");st.exactAggregateDifferences++;
 }}
}
console.log({complete:true,physical:st});

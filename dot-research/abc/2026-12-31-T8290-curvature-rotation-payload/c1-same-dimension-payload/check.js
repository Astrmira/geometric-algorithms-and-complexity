"use strict";
const ok=(v,m)=>{if(!v)throw Error(m)}, norm=a=>a.reduce((s,x)=>s+x*x,0n), sub=(a,b)=>a.map((x,i)=>x-b[i]);
let P=[[0n,0n,0n],[2n,0n,0n],[5n,1n,0n],[1n,4n,0n],[-3n,2n,1n],[6n,6n,0n],[-4n,-3n,1n],[3n,-2n,2n]];
let Q=[{q:[0n,0n,0n],rr:10n},{q:[4n,2n,0n],rr:15n},{q:[-2n,1n,0n],rr:19n},{q:[0n,-2n,1n],rr:18n},{q:[3n,3n,1n],rr:28n}];
let F=[],gap=null;for(let B of Q){let dist=P.map(p=>norm(sub(p,B.q))),I=[],J=[];for(let i=0;i<P.length;i++)(dist[i]<B.rr?I:J).push(i);ok(I.length&&J.length,"true proper ball");let g=J.reduce((x,i)=>x===null||dist[i]<x?dist[i]:x,null)-I.reduce((x,i)=>x===null||dist[i]>x?dist[i]:x,null);ok(g>0n,"strict true gap");if(gap===null||g<gap)gap=g;F.push({I,dist})}
let st={actualBallFamily:Q.length,groundLabels:P.length,minimumGap:gap.toString(),sameDimensionPayloadBanks:0,actualDistinctRoundedStocks:0,stableTopKSets:0,physicalDistanceComparisons:0,exactBaselineCorrectedSums:0,digitPackingBanks:0,exactDecodedBitCounts:0,digitPackingTopKSets:0};
let seed=87721n;function bit(){seed=(seed*1664525n+1013904223n)%4294967296n;return (seed>>19n)&1n}
function top(ds,k){return ds.map((x,i)=>[x,i]).sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:a[1]-b[1]).slice(0,k).map(x=>x[1]).sort((a,b)=>a-b).join(",")}
const D=1000n;
for(let m of [1,2,3])for(let rep=0;rep<30;rep++){let y=P.map(()=>Array.from({length:m},bit)),T=P.map((p,i)=>p.map((x,j)=>D*x+(y[i][j]||0n)));ok(new Set(T.map(p=>p.join(","))).size===P.length,"actual distinct original-dimension points");st.actualDistinctRoundedStocks++;st.sameDimensionPayloadBanks++;
 for(let j=0;j<Q.length;j++)for(let l=0;l<m;l++){
 let B=Q[j],K=F[j].I,sums=[];for(let sign of [1n,-1n]){let q=B.q.map((x,h)=>D*x+(h===l?sign:0n)),ds=T.map(p=>norm(sub(p,q)));st.physicalDistanceComparisons+=P.length;
 ok(top(ds,K.length)===K.join(","),"actual same-dimensional top-k unchanged");st.stableTopKSets++;sums.push(K.reduce((z,i)=>z+ds[i],0n));}
 let baseline=4n*D*K.reduce((s,i)=>s+P[i][l]-B.q[l],0n),count=K.reduce((s,i)=>s+y[i][l],0n);
 ok(sums[1]-sums[0]-baseline===4n*count,"same-dimensional genuine baseline-corrected sums");st.exactBaselineCorrectedSums++;
 }}
let Bbase=BigInt(P.length+1);
for(let m of [2,8,25])for(let rep=0;rep<20;rep++){let scale=Bbase**BigInt(m),y=P.map(()=>Array.from({length:m},bit)),digits=y.map(r=>r.reduce((z,b)=>z*Bbase+b,0n));
 let T=P.map((p,i)=>p.map((x,j)=>D*scale*x+(j===0?digits[i]:0n)));ok(new Set(T.map(p=>p.join(","))).size===P.length,"actual packed distinct data");st.digitPackingBanks++;
 for(let j=0;j<Q.length;j++){let K=F[j].I,sums=[];for(let sign of [1n,-1n]){let q=Q[j].q.map((x,h)=>D*scale*x+(h===0?sign*scale:0n)),ds=T.map(p=>norm(sub(p,q)));st.physicalDistanceComparisons+=P.length;ok(top(ds,K.length)===K.join(","),"packed actual topk unchanged");st.digitPackingTopKSets++;sums.push(K.reduce((s,i)=>s+ds[i],0n))}
 let baseline=4n*D*scale*scale*K.reduce((s,i)=>s+P[i][0]-Q[j].q[0],0n),num=sums[1]-sums[0]-baseline;ok(num%(4n*scale)===0n,"exact digit aggregate quotient");let enc=num/(4n*scale);for(let l=m-1;l>=0;l--){let digit=enc%Bbase;enc/=Bbase;let count=K.reduce((s,i)=>s+y[i][l],0n);ok(digit===count,"no carry actual recovered count");st.exactDecodedBitCounts++}ok(enc===0n,"all digit counts recovered")
 }}
console.log({complete:true,physical:st});

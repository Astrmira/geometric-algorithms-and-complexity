'use strict';
// Exact spectral q witness on the already fixed n6 source; n9 lower-degree moment refinement.
const rows=[[[0,1],[1,1],[2,1]],[[0,0],[1,0],[2,0]],[[3,0],[1,1],[2,1]],[[3,1],[1,0],[2,1]],[[0,1],[1,1],[2,0]],[[3,0],[4,0],[5,1]],[[0,0],[4,1],[5,1]],[[3,1],[4,0],[5,1]],[[3,1],[4,1],[5,0]],[[0,1],[4,1],[5,0]]];let fq=0n,dq=0n,q2=0n,m1=0n,m2=0n,hist=Array(11).fill(0);
for(let x=0;x<64;x++){let D=rows.reduce((s,r)=>s+Number(!r.some(([v,b])=>((x>>v)&1)===b)),0),q=3-Array.from({length:6},(_,i)=>((x>>i)&1)?-1:1).reduce((a,b)=>a+b,0);const z=BigInt(q*q);fq+=BigInt(1-D)*z;dq+=BigInt(D)*z;q2+=z;m1+=BigInt(D);m2+=BigInt(D*D);hist[D]++}
const badMix=[353n,28n,3n],ks=[1n,4n,5n],mixDen=384n;if(badMix.reduce((s,x)=>s+x,0n)!==mixDen||badMix.reduce((s,x,i)=>s+x*ks[i],0n)*64n!==m1*mixDen||badMix.reduce((s,x,i)=>s+x*ks[i]*ks[i],0n)*64n!==m2*mixDen||fq<=0)throw Error("comparison");
const h9=[39,153,190,97,30,2,1],moment3=h9.reduce((s,c,k)=>s+c*(1-k)*(3-k)*(4-k),0),n9mix=[1376n,1200n,496n],n9ks=[1n,2n,4n],n9den=3072n;
if(moment3!==42||n9mix.reduce((s,x)=>s+x,0n)!==n9den||n9mix.reduce((s,x,i)=>s+x*n9ks[i],0n)*512n!==960n*n9den||n9mix.reduce((s,x,i)=>s+x*n9ks[i]**2n,0n)*512n!==2352n*n9den)throw Error("n9 moment");
const out={n6:{hist,q2:String(q2),Dq2:String(dq),signedFilterSum:String(fq),denominator:64,badMomentMixtureNumerators:badMix.map(String),badMomentMixtureDenominator:String(mixDen),badMomentMixtureCounts:ks.map(String)},n9:{P:"(1-D)(3-D)(4-D)",sum:moment3,denominator:512,badMomentMixtureNumerators:n9mix.map(String),badMomentMixtureDenominator:String(n9den),badMomentMixtureCounts:n9ks.map(String)},allPass:true};
if(typeof console!=="undefined")console.log(JSON.stringify(out,null,2));out;

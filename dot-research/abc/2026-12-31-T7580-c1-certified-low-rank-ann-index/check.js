'use strict';
const A=require('./reference.js'),ok=(x,m)=>{if(!x)throw Error(m||'check');};
function run(){
 const P=[
 [-7,0,0,1,0,1],[ -5,1,1,0,1,0],[-4,-1,0,0,1,1],[-2,1,0,1,0,0],[-2,-1,0,-1,0,0],
 [-1,0,2,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[1,1,0,0,0,1],[2,-1,0,0,1,0],
 [3,0,1,1,0,0],[4,1,1,0,0,0],[5,-1,0,1,0,1],[7,0,0,0,1,0],[5,1,-1,0,0,1]
 ], lines=[
 {origin:[0,0,0,0,0,0],slope:[1,0,0,0,0,0]},
 {origin:[0,1,0,1,0,0],slope:[0,1,1,0,0,0]},
 {origin:[1,-1,0,0,0,2],slope:[1,-1,0,1,0,0]}], ks=[1,2,4,8];
 let E=A.enumerate(P,lines,ks,1,4,2,1),mins=E.sets.map(F=>A.minimumMask(F,P.length)),nested=mins.map((_,j)=>mins.slice(j).reduce((a,b)=>a|b,0));
 let out=ks.map((k,j)=>({k,distinctEligibleExactSets:E.sets[j].length,minimumLandmarks:A.pop(mins[j]),nestedLandmarks:A.pop(nested[j]),eligibleCells:0,zeroDimEligible:0,oneDimEligible:0,eligibleCutoffTies:0,eligibleGrowthEqualities:0,isolatedOnlySets:0,maxLocatorComparisons:0})), counts=[],only0=ks.map(()=>new Set),open=ks.map(()=>new Set), q=0,ineq=0,irr=0;
 E.atlas.forEach((C,c)=>{let index=nested.map(m=>A.buildLocator(C.F,m));counts.push({breakpoints:C.cuts.length,rational:C.cuts.filter(t=>!t.type).length,irrational:C.cuts.filter(t=>t.type).length,openIntervals:C.cuts.length+1,storedLocatorCuts:index.map(i=>i.cuts.length)});
   for(let cell of C.cells){cell.res.forEach((z,j)=>{if(!z.eligible)return;let o=out[j],t=cell.pt,i=index[j],rr=A.lookup(i,t);q++;o.eligibleCells++;if(cell.endpoint){o.zeroDimEligible++;only0[j].add(z.mask);}else{o.oneDimEligible++;open[j].add(z.mask);}
     if(z.cutTie)o.eligibleCutoffTies++;if(z.expandedEquality)o.eligibleGrowthEqualities++;if(t.type)irr++;
     o.maxLocatorComparisons=Math.max(o.maxLocatorComparisons,rr.comparisons);ok(rr.winner>=0&&(z.mask&(1<<rr.winner)));
     for(let b=0;b<P.length;b++)if((nested[j]>>b)&1){let s=A.polySign(A.sub(C.F[rr.winner],C.F[b]),t);ok(s<0||s===0&&rr.winner<=b);ineq++;}
    });}
 });
 for(let j=0;j<ks.length;j++)out[j].isolatedOnlySets=[...only0[j]].filter(x=>!open[j].has(x)).length;
 // A dedicated isolated-only tie: on the x axis symmetric competing sites
 // meet the selected origin-rank candidate at t=0. Only the smaller ID wins there.
 const Q=[[0,1],[-1,0],[1,0]],T=A.enumerate(Q,[{origin:[0,0],slope:[1,0]}],[1],1,4,3,1),L=T.atlas[0];let at=0,oo=0;
 for(let z of L.cells)if(z.res[0].eligible&&z.res[0].mask===1){if(z.endpoint)at++;else oo++;}ok(at===1&&oo===0);
 return{ambientDimension:P[0].length,stockLabels:P.length,queryLines:lines.length,closedEnlargement:'5/4',growthCap:2,completeSignAtlas:counts,tiers:out,allEligibleCellRankCertificates:q,irrationalBoundaryRankCertificates:irr,exactTieAndNearestComparisons:ineq,dedicatedIsolatedOnlyTop1:{boundaryCells:at,openCells:oo,stock:[[0,1],[-1,0],[1,0]]}};
}
console.log(JSON.stringify(run(),null,2));
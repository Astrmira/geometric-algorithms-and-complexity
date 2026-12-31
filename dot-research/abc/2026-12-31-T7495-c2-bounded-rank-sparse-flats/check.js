'use strict';
const check=x=>{if(!x)throw Error('check');};
const ov=(a,b)=>a.reduce((s,x)=>s+(b.has(x)?1:0),0);
function run(){
 let P=[],ids=new Map(),add=p=>{let k=p.join(',');if(!ids.has(k)){ids.set(k,P.length);P.push(p);}return ids.get(k);};
 for(let x=-9;x<=9;x++)for(let y=-4;y<=4;y++)for(let z=-4;z<=4;z++)add([10*x,10*y,10*z]);
 for(let x=-90;x<=90;x++)add([x,0,0]);
 let Q=[],unique=new Map,vec=[[0,1,0],[0,0,1],[1,0,0],[0,1,1],[0,1,-1],[0,1,2],[0,2,-1],[1,1,1],[1,2,-1],[1,0,1],[1,0,-1],[1,-1,0],[1,1,0]];
 for(let a of vec)for(let t=-50;t<=50;t+=10){let arr=P.flatMap((p,i)=>p[0]*a[0]+p[1]*a[1]+p[2]*a[2]===t?[i]:[]);
  if(arr.length>=15&&!unique.has(arr.join(','))){unique.set(arr.join(','),Q.length);Q.push({arr,S:new Set(arr),a,t});}}
 let lineMap=new Map,pset=new Map(),mx=0,cp=0,met=[],meet=[];
 for(let i=0;i<Q.length;i++){meet[i]=[];for(let j=0;j<i;j++){let pts=Q[i].arr.filter(x=>Q[j].S.has(x));cp++;mx=Math.max(mx,pts.length);
   if(pts.length>0){let key=pts.join(',');if(!lineMap.has(key)){lineMap.set(key,met.length);met.push(pts);}meet[i][j]=lineMap.get(key);}else meet[i][j]=-1;}}
 let rows=[],tops=0, filtered=0,accepted=0,resPairs=0,directed=0,maxAll=0,maxRem=0,maxRich=0,violators=0,all=0;
 const k=75,delta=7,q=15,cap=6*k;
 for(let F of Q)check(F.arr.length<=cap);
 for(let x=-61;x<=63;x+=13)for(let y=-39;y<=39;y+=7)for(let z=-39;z<=39;z+=11){
   let cc=[x,y,z],D=P.map(p=>p.reduce((v,a,h)=>v+(a-cc[h])**2,0)),v=D.slice().sort((a,b)=>a-b),rank=k+(Math.abs(3*x+5*y+z)%71);
   let r2=v[rank-1]+1,H=new Set(D.flatMap((a,i)=>a<r2?[i]:[]));all+=P.length;check(H.size>=k);
   let rich=Q.map((o,i)=>ov(o.arr,H)>=18?i:-1).filter(i=>i>=0);if(!rich.length)continue;
   let mm=met.map(A=>ov(A,H)),raw=Math.max(...mm);tops++;maxAll=Math.max(maxAll,raw);
   if(raw>=delta){filtered++;continue;}accepted++;maxRem=Math.max(maxRem,raw);
   let ev=[];for(let i=0;i<Q.length;i++)if(ov(Q[i].arr,H)>q)ev.push(i);maxRich=Math.max(maxRich,ev.length);
   for(let i=0;i<ev.length;i++)for(let j=0;j<i;j++){let si=ev[i],sj=ev[j],m=meet[Math.max(si,sj)][Math.min(si,sj)];resPairs++;if(m!==-1)check(mm[m]<delta);}
   let F=rich[0];rows.push({H,F});
 }
 let reps=new Map;for(let r of rows)if(!reps.has(r.F))reps.set(r.F,r);
 let ar=[...reps.keys()],adj=new Map(ar.map(i=>[i,new Set()]));for(let i of ar)for(let j of ar)if(i!==j&&ov(Q[j].arr,reps.get(i).H)>q){adj.get(i).add(j);adj.get(j).add(i);directed++;}
 let live=new Set(ar),ord=[],deg=0;while(live.size){let best=null,md=Infinity;for(let i of live){let n=[...adj.get(i)].filter(x=>live.has(x)).length;if(n<md){md=n;best=i;}}
 deg=Math.max(deg,md);ord.push(best);live.delete(best);}
 let colors=new Map,checks=0,markmax=0,fullmax=0;
 for(let i of ord.reverse()){let ban=new Set([...adj.get(i)].filter(j=>colors.has(j)).map(j=>colors.get(j)));let a=0;while(ban.has(a))a++;colors.set(i,a);}
 for(let i of ar)for(let j of ar)if(i!==j&&colors.get(i)===colors.get(j)){
  let m=Q[i].arr.filter(x=>reps.get(i).H.has(x)).slice(0,18);check(m.length===18);let d=ov(m,reps.get(j).H);check(d<=q);markmax=Math.max(markmax,d);fullmax=Math.max(fullmax,ov([...reps.get(i).H],reps.get(j).H));checks++;}
 // Genuine equal-distance shells and affine paraboloid equality, including both
 // interior levels and at-boundary multiplicities under closed vs open balls.
 let shellLevels=0,tieRows=0,maxTie=0,shellIdChecks=0;
 for(let c of [[0,0,0],[20,0,0],[1,0,0],[0,10,10],[10,-20,0],[30,20,10]]){let bins=new Map;
   P.forEach((p,i)=>{let sq=p.reduce((a,z)=>a+z*z,0),w=p.reduce((a,z,j)=>a+z*c[j],0),r=sq-2*w+c.reduce((a,z)=>a+z*z,0);
      check(r===p.reduce((a,z,j)=>a+(z-c[j])**2,0));if(!bins.has(r))bins.set(r,[]);bins.get(r).push(i);});
   let cumulative=0;for(let [r,A] of [...bins].sort((a,b)=>a[0]-b[0])){cumulative+=A.length;
    if(cumulative>=k&&cumulative<=2*k&&A.length>=8){tieRows++;maxTie=Math.max(maxTie,A.length);let full=new Set(P.flatMap((p,i)=>p.reduce((a,z,j)=>a+(z-c[j])**2,0)<=r?[i]:[]));
     check(full.size===cumulative&&A.every(i=>full.has(i)));shellIdChecks+=A.length;}shellLevels++;}}
 // Noninjective features: forty physical ball labels can share a feature point.
 let F=P.map(p=>[Math.floor((p[0]+100)/21),p[1]/10]),fib=new Map;
 F.forEach((r,i)=>{let id=r.join(',');if(!fib.has(id))fib.set(id,[]);fib.get(id).push(i);});
 let lines=[];for(let [a,b] of [[1,0],[0,1],[1,1],[1,-1]])for(let c=-5;c<=10;c++){let ar=F.flatMap((p,i)=>a*p[0]+b*p[1]===c?[i]:[]);if(ar.length)lines.push({a,b,c,ar,S:new Set(ar)});}
 let repeatedTests=0,repeatMax=0;for(let i=0;i<lines.length;i++)for(let j=0;j<i;j++){let A=lines[i],B=lines[j],v=A.ar.filter(x=>B.S.has(x));if(v.length){let id=F[v[0]].join(',');check(v.length===fib.get(id).length&&v.every(x=>F[x].join(',')===id));repeatMax=Math.max(repeatMax,v.length);}repeatedTests++;}
 return {noninjectiveFeatureReplay:{featureFibers:fib.size,maxFiber:Math.max(...[...fib.values()].map(x=>x.length)),featureLinePairs:repeatedTests,maxSharedPhysicalFiber:repeatMax},physicalSites:P.length,planeFootprints:Q.length,maxPlaneStock:Math.max(...Q.map(q=>q.arr.length)),maxAllowedStock:cap,allPairsOfPlanes:cp,distinctNonemptyIntersectionStocks:met.length,maxFullPairIntersection:mx,distinctRowsTestedCenters:tops,strictPowerTests:all,lowerRankHeavyRemoved:filtered,residualPlaneWitnessRows:accepted,maxPairIntersectionOnRawRow:maxAll,maxPairIntersectionOnSurvivor:maxRem,maxRichPlanesOnASurvivor:maxRich,pairwiseRowRelativeBoundsChecked:resPairs,chosenPlaneRepresentatives:ar.length,conflictArcs:directed,degeneracy:deg,colors:Math.max(...colors.values())+1,orderedSameColorChecks:checks,maxDirectedMarked:markmax,maxFullOverlap:fullmax,distanceShellsExamined:shellLevels,heavyMultiplicitiesCertified:tieRows,maxCertifiedMultiplicity:maxTie,affineShellWitnessLabels:shellIdChecks};
}
console.log(JSON.stringify(run(),null,2));
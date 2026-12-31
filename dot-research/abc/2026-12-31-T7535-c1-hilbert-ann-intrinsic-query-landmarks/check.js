'use strict';
const ok=x=>{if(!x)throw Error('check');}, dot=(a,b)=>a.reduce((s,x,j)=>s+x*b[j],0);
const D=13,P=[];let seed=115;
function rng(m){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return (seed>>>9)%m;}
function sq(p,q){return p.reduce((s,x,i)=>s+(x-q[i])**2,0);}
function main(){
 for(let i=0;i<54;i++){let p=Array.from({length:D},(_,j)=>j<5?rng(9)-4:rng(3)-1);P.push(p);}
 P.push(P[0].slice(),P[1].slice(),P[2].slice());
 let N=P.length,bn=10000,queries=[];
 for(let c of [0,1])for(let x=-4;x<=4;x++)for(let y=-3;y<=3;y++)for(let z=-2;z<=2;z++){
   let O=Array(D).fill(0);O[c?9:8]=1;let axes=c?[0,3,4]:[0,1,2],q=O.slice();[x,y,z].forEach((v,j)=>q[axes[j]]+=v);queries.push({q,O,axes});}
 let tiers=[3,6,12,24],sets=tiers.map(()=>[]),stats=tiers.map(()=>({eligible:0,cutoffTies:0,clouds:new Set(),containChecks:0})),scoreChecks=0;
 for(let {q,O,axes} of queries){
  let d=P.map(p=>sq(p,q)),ordered=d.map((v,i)=>[v,i]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
  P.forEach((p,i)=>{let y=axes.map(j=>p[j]-O[j]),t=axes.map(j=>q[j]-O[j]),w=sq(p,O);ok(w-2*dot(t,y)+dot(t,t)===d[i]);scoreChecks++;});
  let pert=d.map((v,i)=>bn*v+i+1),newOrder=pert.map((v,i)=>[v,i]).sort((a,b)=>a[0]-b[0]);
  ok(ordered.every((v,j)=>v[1]===newOrder[j][1]));
  for(let j=0;j<tiers.length;j++){let k=tiers[j],v=ordered[k-1][0],s=stats[j];let cap=P.filter((_,i)=>16*d[i]<=25*v).length;
   if(cap>2*k)continue;s.eligible++;let S=ordered.slice(0,k).map(x=>x[1]).sort((a,b)=>a-b);
   let rv=newOrder[k-1][0];ok(81*rv<=100*bn*v);let A=P.flatMap((_,i)=>pert[i]<=rv?[i]:[]);ok(A.join(',')===S.join(','));
   P.forEach((_,i)=>{if(64*pert[i]<=81*rv){ok(16*d[i]<=25*v);s.containChecks++;}});
   if(ordered[k][0]===v)s.cutoffTies++;
   let key=S.join(',');if(!s.clouds.has(key)){s.clouds.add(key);sets[j].push(new Set(S));}
  }}
 let guards=sets.map(F=>{let Q=F.slice(),L=new Set;while(Q.length){let best=-1,wt=0;for(let i=0;i<N;i++){let w=Q.filter(a=>a.has(i)).length;if(w>wt){wt=w;best=i;}}ok(wt);L.add(best);Q=Q.filter(a=>!a.has(best));}return L;});
 let nested=guards.map((_,j)=>new Set(guards.slice(j).flatMap(v=>[...v]))),actual=0;
 for(let {q} of queries){let ord=P.map((p,i)=>[sq(p,q),i]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);for(let j=0;j<tiers.length;j++){
   let k=tiers[j],cap=ord.filter(v=>16*v[0]<=25*ord[k-1][0]).length;if(cap>2*k)continue;let rank=ord.findIndex(v=>nested[j].has(v[1]));ok(rank>=0&&rank<k);actual++;}}
 // Disjoint/decreasing Vitali patch recharge on a finite Manhattan metric.
 let PP=[];for(let x=-23;x<=43;x++)for(let y=-4;y<=4;y++)PP.push([x,y]);
 let dd=(p,q)=>Math.abs(p[0]-q[0])+Math.abs(p[1]-q[1]),pack=[];
 for(let x=-14;x<=32;x+=3)for(let y of [-2,1]){let r=2+(x+20)%5,p=[x,y],B=PP.flatMap((w,i)=>dd(p,w)<=r?[i]:[]);pack.push({p,r,B});}
 pack.sort((a,b)=>b.r-a.r);let retained=[],displaced=0;
 for(let b of pack){let a=retained.find(x=>b.B.some(i=>x.S.has(i)));if(!a){b.S=new Set(b.B);retained.push(b);}else{
   ok(a.r>=b.r&&b.B.every(i=>dd(PP[i],a.p)<=3*a.r));if(b.B.some(i=>!a.S.has(i)))displaced++;}}
 // Strict exact signs for centers arbitrarily close to a line.
 let nn=10,kt=5,E=1000000n,negFamily=[],compares=0,centerPairs=0;
 for(let S=0;S<(1<<nn);S++){let cnt=S.toString(2).replace(/0/g,'').length;if(cnt!==kt)continue;let t=BigInt(negFamily.length+1);
  let r=(t*t+1n)*E*E+BigInt(kt)-E,actual=0;for(let i=0;i<nn;i++){let v=(t*t+1n)*E*E+BigInt(kt)-((S&(1<<i))?2n*E:0n);if(v<r)actual|=1<<i;compares++;}ok(actual===S);negFamily.push(S);}
 for(let i=0;i<negFamily.length;i++)for(let j=0;j<i;j++){let t=BigInt(i-j),h=BigInt((negFamily[i]^negFamily[j]).toString(2).replace(/0/g,'').length);
  ok(10000n*(t*t*E*E+h)<=10001n*t*t*E*E);centerPairs++;}
 let min=nn;for(let L=0;L<1<<nn;L++)if(negFamily.every(s=>s&L))min=Math.min(min,L.toString(2).replace(/0/g,'').length);ok(min===nn-kt+1);
 return {ambientDimension:D,physicalLabels:N,queryFlats:2,intrinsicDimension:3,queryCenters:queries.length,fullVsFeatureDistanceChecks:scoreChecks,eta:'1/4',rankGrowthCap:2,tiers:tiers.map((k,j)=>({k,eligible:stats[j].eligible,eligibleCutoffTies:stats[j].cutoffTies,distinctTopKSets:sets[j].length,expandedLiftedMemberships:stats[j].containChecks,finiteGreedy:guards[j].size,nestedFinite:nested[j].size})),actualNearestLandmarkRankVerifications:actual,metricVitali:{physicalSites:PP.length,patches:pack.length,retained:retained.length,noncontainedPatchesCapturedByTriple:displaced},negative:{n:nn,k:kt,distinctTopK:negFamily.length,exactSquaredScoreChecks:compares,nearLineMetricChecks:centerPairs,actualMinimumHittingNumber:min}};
}
console.log(JSON.stringify(main(),null,2));
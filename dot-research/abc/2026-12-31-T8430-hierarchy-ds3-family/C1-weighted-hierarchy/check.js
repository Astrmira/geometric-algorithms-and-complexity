"use strict";
const ok=(x,m)=>{if(!x)throw Error(m)},abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a||1n}
function Q(a,b=1n){let g=gcd(a,b);return[a/g,b/g]}const add=(x,y)=>Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),mul=(x,y)=>Q(x[0]*y[0],x[1]*y[1]),cmp=(x,y)=>x[0]*y[1]-y[0]*x[1],sq=x=>mul(x,x);
let state=123494;function rng(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state}
const out={trees:0,internalNodes:0,thresholds:0,sentinelMinimalHeavy:0,activeChildPieces:0,actualLocalQueries:0,heavyQueriesSentinelHit:0,heavyQueriesActiveMass:0,actualAntichainDisjointness:0,dyadicJensenChecks:0,pathCrossingIdentities:0,localSupportEnergyUpperChecks:0,massPathBudgetIdentities:0,logPotentialTelescopes:0,treeSummaries:[]};
for(let bank=0;bank<5;bank++){
 let N=[80,127,140,170,199][bank],nodes=[],leaf=0;
 function build(n,parent=null){
  let v={n,id:nodes.length,parent,children:[],labels:[]};nodes.push(v);
  if(n===1){v.labels=[leaf++];return v}
  let masses=[];if(bank===0)masses=[n-1,1];else if(bank===1){let h=Math.max(2,Math.min(8,n)),q=Math.floor(n/h),r=n%h;for(let i=0;i<h;i++)masses.push(q+(i<r?1:0))}
  else if(bank===2&&n>=16){let h=Math.max(2,Math.floor(Math.log2(n))),sing=Math.floor(n/4),rem=n-sing,q=Math.floor(rem/h),r=rem%h;for(let i=0;i<h;i++)masses.push(q+(i<r?1:0));for(let i=0;i<sing;i++)masses.push(1)}
  else if(bank===3){let rem=n,h=2+rng()%Math.max(1,Math.min(12,n-1));h=Math.min(h,n);for(let i=0;i<h-1;i++){let x=1+rng()%(rem-(h-i-1));masses.push(x);rem-=x}masses.push(rem)}
  else {let x=1+rng()%(n-1);masses=[x,n-x]}
  ok(masses.every(x=>x>=1)&&masses.reduce((s,x)=>s+x,0)===n,"actual leaf mass hierarchy");
  for(let m of masses){let c=build(m,v);v.children.push(c);v.labels.push(...c.labels)}v.D=Math.min(v.children.length,Math.ceil(2*Math.log(2+n)));
  out.internalNodes++;return v;
 }
 let root=build(N),internal=nodes.filter(v=>v.children.length),countCross=Array(nodes.length).fill(0),S_c=Array.from({length:nodes.length},()=>Q(0n)),sumEnergy=Q(0n),sumJensen=Q(0n);let maxF=0;
 for(let k=1;k<=N;k*=2){
  let sentinel=[],minHeavy=nodes.filter(v=>v.n>=k&&v.children.every(c=>c.n<k));for(let v of minHeavy)sentinel.push(v.labels[0]);ok(sentinel.length*k<=N,"actual minimal heavy subtree sentinel cost");out.sentinelMinimalHeavy+=sentinel.length;
  let used=new Set(),weighted=Q(0n),wSquare=Q(0n);
  for(let v of internal)if(v.n>=k){
   let act=v.children.filter(c=>c.n<k&&2*v.D*c.n>=k);
   for(let c of v.children)if(c.n<k){countCross[c.id]++;}
   for(let c of act){
    for(let a of c.labels){ok(!used.has(a),"actual globally disjoint frontier child subtrees");used.add(a)}
    out.activeChildPieces++;
    let cap=BigInt(Math.ceil(Math.log2(2+v.n/k))),t=Q(BigInt(k),BigInt(c.n)),f=cmp(t,Q(cap))<=0n?t:Q(cap),w=Q(BigInt(c.n),BigInt(N));
    weighted=add(weighted,mul(w,f));wSquare=add(wSquare,mul(w,sq(f)));S_c[c.id]=add(S_c[c.id],sq(f));
   }
   let actset=new Set(act),sentset=new Set(sentinel);
   // Full actual interval bank on local child order, with width D cap; bounded VC independent of D.
   for(let l=0;l<v.children.length;l++)for(let r=l;r<Math.min(v.children.length,l+v.D);r++){
    let Qs=v.children.slice(l,r),mass=Qs.reduce((s,c)=>s+c.n,0);out.actualLocalQueries++;
    if(mass<k)continue;if(Qs.some(c=>c.labels.some(i=>sentset.has(i)))){out.heavyQueriesSentinelHit++;continue}
    ok(Qs.every(c=>c.n<k),"every heavy child subtree has sentinel");
    let m=Qs.filter(c=>actset.has(c)).reduce((s,c)=>s+c.n,0);ok(2*m>=k,"actual every remaining heavy range retains half mass on active children");out.heavyQueriesActiveMass++;
   }
  }
  ok(used.size<=N,"actual total frontier mass bound");out.actualAntichainDisjointness++;
  ok(cmp(sq(weighted),wSquare)<=0n,"exact weighted Cauchy/Jensen energy charge");out.dyadicJensenChecks++;
  sumEnergy=add(sumEnergy,sq(weighted));sumJensen=add(sumJensen,wSquare);maxF=Math.max(maxF,Number(weighted[0])/Number(weighted[1]));out.thresholds++;
 }
 ok(cmp(sumEnergy,sumJensen)<=0n,"exact cumulative Jensen");
 let totalCross=nodes.filter(v=>v.parent).reduce((s,c)=>s+c.n*countCross[c.id],0),numScales=Math.floor(Math.log2(N));ok(totalCross===N*numScales,"actual each leaf crosses exactly one edge per nontrivial scale");out.pathCrossingIdentities++;
 let pathBudget=internal.reduce((s,v)=>s+BigInt(v.n*v.D*v.D),0n),leafBudget=0n;for(let a of nodes.filter(v=>!v.children.length)){let x=a.parent;while(x){leafBudget+=BigInt(x.D*x.D);x=x.parent}}
 ok(pathBudget===leafBudget,"exact mass-weighted support-square budget = mean leaf path budget");out.massPathBudgetIdentities++;
 for(let c of nodes.filter(v=>v.parent)){let cap=Q(BigInt(16*c.parent.D*c.parent.D));ok(cmp(S_c[c.id],cap)<=0n,"exact dyadic support bound");out.localSupportEnergyUpperChecks++}
 let telescope=nodes.filter(v=>v.parent).reduce((s,c)=>s+(c.n/N)*(Math.log(2+c.parent.n)**2-Math.log(2+c.n)**2),0);ok(Math.abs(telescope-(Math.log(2+N)**2-Math.log(3)**2))<1e-8,"log mass potential telescope (numeric control)");out.logPotentialTelescopes++;
 out.treeSummaries.push({N,internal:internal.length,maxNormalizedCharge:maxF,normalizedSquareSum:Number(sumEnergy[0])/Number(sumEnergy[1]),weightedSupportSquareBudget:Number(pathBudget)/N,logPotential:telescope});out.trees++;
}
console.log({complete:true,...out});
const result = (function(){

"use strict";
const pop=x=>{let c=0;while(x){x&=x-1;c++}return c};
let seed=0x4b1d2e9a; const rnd=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n};
const bit=(a,j)=>(a>>j)&1;
const range=n=>Array.from({length:n},(_,j)=>j);
const xor=a=>a.reduce((s,x)=>s^x,0);
const val=(labels,x)=>xor(labels.filter((_,j)=>bit(x,j)));
const span=vs=>{let S=new Set([0]);for(const v of vs)for(const s of [...S])S.add(s^v);return S};
const rank=vs=>Math.log2(span(vs).size);
const assert=(b,s)=>{if(!b)throw Error(s)};
const localOK=(D,x)=>D.includes(x);
function quotient(D,n,labels){
 if(!D.length)return null;
 const base=D[0], group=Array(n).fill(-1), reps=[];
 for(let j=0;j<n;j++){
  if(D.every(x=>bit(x,j)===bit(base,j)))continue;
  let g=reps.findIndex(k=>D.every(x=>(bit(x,j)^bit(base,j))===(bit(x,k)^bit(base,k))));
  if(g<0){g=reps.length;reps.push(j)}group[j]=g;
 }
 const d=reps.length, toY=x=>reps.reduce((y,j,g)=>y|( (bit(x,j)^bit(base,j))<<g),0);
 const toX=y=>range(n).reduce((x,j)=>x|((bit(base,j)^(group[j]<0?0:bit(y,group[j])) )<<j),0);
 const ys=D.map(toY), labs=range(d).map(g=>xor(labels.filter((_,j)=>group[j]===g))), t=val(labels,base);
 assert(ys.every(y=>D.includes(toX(y))),"alias roundtrip");
 assert(rank(ys)===d,"2CNF reduced affine full");
 assert(D.every(x=>val(labels,x)===(t^val(labs,toY(x)))),"quotient labels exact");
 return {base,group,reps,d,toY,toX,ys,labs,t,W:span(labs)};
}
function privateClose(problem){
 let Ds=problem.regions.map(r=>r.D.slice()), passes=0, removedDim=0, exhausted=0, stalled=0;
 while(true){
  const Q=Ds.map((D,i)=>quotient(D,problem.regions[i].n,problem.regions[i].labs));
  if(Q.some(q=>!q))return {fail:true,passes,removedDim};
  const t=xor(Q.map(q=>q.t)), b=problem.target^t;
  if(!span(Q.flatMap(q=>q.labs)).has(b))return {fail:true,passes,removedDim};
  let change=false;exhausted=0;stalled=0;
  const nd=Ds.map((D,i)=>{
   const q=Q[i], ext=span(Q.flatMap((r,j)=>j===i?[]:r.labs));
   const linear=range(1<<q.d).filter(y=>ext.has(b^val(q.labs,y)));
   if(!linear.length)return [];
   if(linear.length===(1<<q.d)){exhausted++;return D}
   const eq=[];
   for(let j=0;j<q.d;j++)for(let k=j;k<q.d;k++){
    const mask=j===k?1<<j:(1<<j)|(1<<k);
    const w=pop(linear[0]&mask)&1;
    if(linear.every(y=>(pop(y&mask)&1)===w))eq.push([mask,w]);
   }
   if(!eq.length){stalled++;return D}
   const out=D.filter(x=>eq.every(([mask,w])=>(pop(q.toY(x)&mask)&1)===w));
   assert(out.length<D.length,"nonzero private width2 should reduce domain");
   change=true;
   if(out.length){const q2=quotient(out,problem.regions[i].n,problem.regions[i].labs);removedDim+=q.d-q2.d;assert(q2.d<q.d,"private dimension strict")}
   return out;
  });
  if(nd.some(D=>!D.length))return {fail:true,passes,removedDim};
  if(!change)return {fail:false,Ds,Q,b,passes,removedDim,exhausted,stalled};
  Ds=nd;passes++;
 }
}
function allGlobal(problem,Ds){
 const out=[];
 function rec(xs,z){
  const i=xs.length;if(i===Ds.length){
   if(z===problem.target&&problem.cross.every(c=>c.some(([r,j,b])=>bit(xs[r],j)===b)))out.push(xs.join(","));
   return
  }
  for(const x of Ds[i])rec([...xs,x],z^val(problem.regions[i].labs,x));
 }rec([],0);return out.sort();
}
let stats={cases:0,initialFeasible:0,closureNo:0,passes:0,dimensionDrops:0,exhaustedRegions:0,stalledRegions:0,dominationChecks:0,localBanks:0,strictCompressedRegions:0,dpCases:0,dpStates:0,dpJoinNodes:0,joinPairs:0,feasibleCostComparisons:0,partialOracleComparisons:0,maxBank:0,maxStates:0,maxLambda:0};
function makeBanks(problem,C){
 const B=C.Q.map((q,i)=>{
  let E=0;
  for(const c of problem.cross)for(const [r,j,b] of c)if(r===i&&q.group[j]>=0&&bit(q.base,j)!==b)E|=1<<q.group[j];
  const r=rank(q.labs), up=range(q.d).map(g=>{
   let mask=0;for(let h=0;h<q.d;h++)if(q.ys.every(y=>!bit(y,g)||bit(y,h)))mask|=1<<h;
   return mask;
  });
  const bank=new Set();
  for(const e of range(1<<q.d).filter(y=>(y&~E)===0)){
   const K=range(q.d).filter(g=>bit(e,g)).reduce((s,g)=>s|up[g],0);
   for(const S of range(1<<q.d).filter(y=>pop(y)<=r)){
    const y=range(q.d).filter(g=>bit(S,g)).reduce((s,g)=>s|up[g],K);
    if((y&E)===e&&q.ys.includes(y))bank.add(y)
   }
  }
  for(const y of q.ys){
   stats.dominationChecks++;
   assert([...bank].some(t=>(t&~y)===0&&(t&E)===(y&E)&&val(q.labs,t)===val(q.labs,y)),"local domination");
  }
  assert(bank.size<=Math.pow(2,pop(E))*range(1<<q.d).filter(y=>pop(y)<=r).length,"bank count");
  stats.localBanks++;stats.maxBank=Math.max(stats.maxBank,bank.size);if(bank.size<q.ys.length)stats.strictCompressedRegions++;
  const weights=range(q.d).map(g=>1+(g+2*i)%3);
  const cost=y=>weights.reduce((s,w,g)=>s+w*bit(y,g),0);
  return {E,r,cost,items:[...bank].sort((a,b)=>a-b).map(y=>({y,x:q.toX(y),z:val(q.labs,y),cost:cost(y)}))};
 });return B
}
function buildTD(m,kind){
 const ns=[];
 const add=(type,bag,ch=[],v=-1)=>{ns.push({type,bag:[...bag].sort((a,b)=>a-b),ch,v});return ns.length-1};
 if(kind==="star"){
  let roots=[];
  for(let i=1;i<m;i++){
   let u=add("leaf",[]);u=add("intro",[0],[u],0);u=add("intro",[0,i],[u],i);u=add("forget",[0],[u],i);roots.push(u)
  }
  let u=roots[0];for(let k=1;k<roots.length;k++)u=add("join",[0],[u,roots[k]]);
  add("forget",[],[u],0)
 }else if(kind==="clique"){
  let u=add("leaf",[]),bag=[];
  for(let i=0;i<m;i++){bag.push(i);u=add("intro",bag,[u],i)}
  for(let i=0;i<m;i++){bag=bag.filter(j=>j!==i);u=add("forget",bag,[u],i)}
 }else{
  let u=add("leaf",[]);u=add("intro",[0],[u],0);
  for(let i=1;i<m;i++){u=add("intro",[i-1,i],[u],i);u=add("forget",[i],[u],i-1)}
  add("forget",[],[u],m-1)
 }
 return ns
}
function solveDP(problem,C,B,td){
 const all=range(B.length), tables=[], Vs=[];
 const eqkey=(p,z)=>p.join(",")+"|"+z;
 const getZ=(bag,p)=>xor(bag.map((i,k)=>B[i].items[p[k]].z));
 const checkCross=(vars,choices)=>problem.cross.every(c=>!c.every(([r])=>vars.includes(r))||c.some(([r,j,b])=>bit(B[r].items[choices[vars.indexOf(r)]].x,j)===b));
 for(const nd of td){
  const V=[...new Set([...nd.bag,...nd.ch.flatMap(j=>Vs[j])])].sort((a,b)=>a-b),U=V.filter(i=>!nd.bag.includes(i)),O=all.filter(i=>!V.includes(i));
  Vs.push(V);
  const ext=span(O.flatMap(i=>C.Q[i].labs)), inn=span(U.flatMap(i=>C.Q[i].labs));let lam=0;for(const z of inn)if(ext.has(z))lam++;
  const T=new Map();
  function put(p,z,cost){
   if(!inn.has(z)||!ext.has(C.b^getZ(nd.bag,p)^z)||!checkCross(nd.bag,p))return;
   const key=eqkey(p,z),old=T.get(key);if(!old||cost<old.cost)T.set(key,{p,z,cost})
  }
  if(nd.type==="leaf")put([],0,0);
  if(nd.type==="intro"){
   const child=td[nd.ch[0]];
   for(const s of tables[nd.ch[0]].values())for(let k=0;k<B[nd.v].items.length;k++){
    put(nd.bag.map(i=>i===nd.v?k:s.p[child.bag.indexOf(i)]),s.z,s.cost)
   }
  }
  if(nd.type==="forget"){
   const child=td[nd.ch[0]];
   for(const s of tables[nd.ch[0]].values()){
    const a=B[nd.v].items[s.p[child.bag.indexOf(nd.v)]];
    put(nd.bag.map(i=>s.p[child.bag.indexOf(i)]),s.z^a.z,s.cost+a.cost)
   }
  }
  if(nd.type==="join"){
   stats.dpJoinNodes++;const [a,b]=nd.ch;
   for(const s of tables[a].values())for(const t of tables[b].values())if(s.p.join(",")===t.p.join(",")){
    stats.joinPairs++;put(s.p,s.z^t.z,s.cost+t.cost)
   }
  }
  stats.maxLambda=Math.max(stats.maxLambda,Math.log2(lam));
  const P=new Map();for(const s of T.values()){const key=s.p.join(",");P.set(key,(P.get(key)||0)+1)}
  assert([...P.values()].every(c=>c<=lam),"target conditioned width");
  // Independent partial-assignment exact oracle: every bank assignment on V.
  const oracle=new Map();
  function rec(choices){
   if(choices.length<V.length){for(let k=0;k<B[V[choices.length]].items.length;k++)rec([...choices,k]);return}
   if(!checkCross(V,choices))return;
   const p=nd.bag.map(i=>choices[V.indexOf(i)]),z=xor(U.map(i=>B[i].items[choices[V.indexOf(i)]].z));
   if(!ext.has(C.b^getZ(nd.bag,p)^z))return;
   const cost=U.reduce((s,i)=>s+B[i].items[choices[V.indexOf(i)]].cost,0),key=eqkey(p,z);
   if(!oracle.has(key)||cost<oracle.get(key))oracle.set(key,cost);
  }rec([]);
  stats.partialOracleComparisons+=oracle.size+T.size;
  assert(T.size===oracle.size&&[...T].every(([k,s])=>oracle.get(k)===s.cost),"DP partial oracle");
  tables.push(T);stats.dpStates+=T.size;stats.maxStates=Math.max(stats.maxStates,T.size);
 }
 return tables.at(-1).get(eqkey([],C.b))?.cost??null
}
for(let it=0;it<512;it++){
 const m=it%2?3:4, kind=["path","star","clique"][it%3], regions=[];
 for(let i=0;i<m;i++){
  const n=2+rnd(2), base=rnd(1<<n), clauses=[], labs=range(n).map(()=>rnd(32));
  for(let k=0,kmax=rnd(6);k<kmax;k++){
   const j=rnd(n),h=(j+1+rnd(n-1))%n;
   let a=rnd(2),b=rnd(2);if(bit(base,j)!==a&&bit(base,h)!==b)a=bit(base,j);
   clauses.push([[j,a],[h,b]]);
  }
  const D=range(1<<n).filter(x=>clauses.every(c=>c.some(([j,b])=>bit(x,j)===b)));
  regions.push({n,base,labs,D});
 }
 const cross=[];
 for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)if(kind==="clique"||(kind==="star"?i===0:j===i+1)){
  for(let k=0,km=rnd(3);k<km;k++)cross.push([[i,rnd(regions[i].n),rnd(2)],[j,rnd(regions[j].n),rnd(2)]]);
 }
 const target=it%2?rnd(32):xor(regions.map(r=>val(r.labs,r.base))), problem={regions,cross,target};
 const orig=allGlobal(problem,regions.map(r=>r.D));
 stats.cases++;if(orig.length)stats.initialFeasible++;
 const C=privateClose(problem);stats.passes+=C.passes;stats.dimensionDrops+=C.removedDim;
 if(C.fail){stats.closureNo++;assert(!orig.length,"false closure NO");continue}
 stats.exhaustedRegions+=C.exhausted;stats.stalledRegions+=C.stalled;
 assert(allGlobal(problem,C.Ds).join(";")===orig.join(";"),"private closure changes global solutions");
 const B=makeBanks(problem,C), initialQ=regions.map(r=>quotient(r.D,r.n,r.labs));
 for(let i=0;i<m;i++)if(span(C.Q.flatMap((q,j)=>j===i?[]:q.labs)).size){
  const ext=span(C.Q.flatMap((q,j)=>j===i?[]:q.labs));
  const complete=C.Q[i].labs.every(v=>ext.has(v))&&ext.has(C.b);
  if(complete){
   const ext0=span(initialQ.flatMap((q,j)=>j===i?[]:q.labs));
   assert(C.Q[i].labs.every(v=>initialQ[i].W.has(v)&&ext0.has(v)),"private cut-rank bound");
  }
 }
 let best=null;
 for(const s of orig){
  const xs=s.split(",").map(Number),cost=xs.reduce((sum,x,i)=>sum+B[i].cost(C.Q[i].toY(x)),0);
  if(best===null||cost<best)best=cost;
 }
 const bankGlobal=allGlobal(problem,B.map(b=>b.items.map(a=>a.x)));
 let bestBank=null;
 for(const s of bankGlobal){
  const xs=s.split(",").map(Number),cost=xs.reduce((sum,x,i)=>sum+B[i].cost(C.Q[i].toY(x)),0);
  if(bestBank===null||cost<bestBank)bestBank=cost;
 }
 assert(best===bestBank,"simultaneous dominating bank global optimum");
 stats.feasibleCostComparisons++;
 const got=solveDP(problem,C,B,buildTD(m,kind));stats.dpCases++;assert(got===best,"nice TD optimum");
}

const randomStats={...stats};
const strict={path:[],independentMin:null,exceptionOmission:null,stalls:null};
for(let m=2;m<=5;m++)for(let h=1;h<=2;h++){
 const regions=[],cross=[];let target=(1<<(m-1))-1;
 for(let i=0;i<m;i++){
  const labs=[], left=i>0?labs.push(1<<(i-1))-1:-1, right=i<m-1?labs.push(1<<i)-1:-1;
  for(let j=0;j<h;j++){const lab=1<<(m-1+i*h+j);labs.push(lab);if((i+j)%2===1)target^=lab}
  const n=labs.length,D=range(1<<n).filter(x=>left<0||right<0||!(bit(x,left)&&bit(x,right)));
  regions.push({n,labs,D,left,right});
 }
 for(let i=0;i<m-1;i++)cross.push([[i,regions[i].right,0],[i+1,regions[i+1].left,0]]);
 const problem={regions,cross,target},C=privateClose(problem);
 assert(!C.fail&&C.exhausted===m&&C.stalled===0,"strict private exhaustion");
 const orig=allGlobal(problem,regions.map(r=>r.D));
 assert(orig.length===m,"strict path target count");
 const B=makeBanks(problem,C); const oldLambda=stats.maxLambda; stats.maxLambda=0; const best=solveDP(problem,C,B,buildTD(m,"path")); const pathLambda=stats.maxLambda; stats.maxLambda=Math.max(oldLambda,pathLambda); assert(pathLambda===0,"strict path lambda");
 assert(B.every((b,i)=>b.items.length===(i===0||i===m-1?2:3)&&b.E===0),"strict path bank size");
 assert(best!==null,"strict path solve");
 strict.path.push({m,h,initialGlobalRank:m*h+m-1,finalGlobalRank:m-1,dimDrops:C.removedDim,maxLocalRank:Math.max(...B.map(b=>b.r)),maxBank:Math.max(...B.map(b=>b.items.length)),pathLambda,targets:orig.length,best});
}
{
 const regions=[{n:2,labs:[1,1],D:range(4)},{n:2,labs:[2,2],D:range(4)}],cross=[[[0,0,0],[1,0,0]]],target=3;
 const p={regions,cross,target};
 const exact=allGlobal(p,regions.map(r=>r.D));assert(exact.length===3,"strict independent minima exact domain");
 const costs=exact.map(s=>s.split(",").map(Number).reduce((c,x)=>c+bit(x,1),0));
 assert(Math.min(...costs)===1&&!exact.includes("1,1"),"strict independent minima fail");
 strict.independentMin={localEach:1,locallyOptimalCombined:[1,1],trueTargets:exact,globalOpt:1};
}
{
 const p={regions:[{n:1,labs:[0],D:[0,1]},{n:1,labs:[0],D:[0,1]}],cross:[[[0,0,1],[1,0,1]]],target:0};
 assert(allGlobal(p,p.regions.map(r=>r.D)).length===3&&!allGlobal(p,[[0],[0]]).length,"exception omission failure");
 strict.exceptionOmission={realTargets:3,uncheckedMinimalOnlyTargets:0};
}
{
 const p1={regions:[{n:3,labs:[1,1,1],D:range(8)}],cross:[],target:1};
 const p2={regions:[{n:3,labs:[1,1,1],D:[0,4,6,7]}],cross:[],target:1};
 for(const p of [p1,p2]){const C=privateClose(p);assert(!C.fail&&C.stalled===1&&C.exhausted===0,"private closure stall")}
 const D1=allGlobal(p1,p1.regions.map(r=>r.D)),D2=allGlobal(p2,p2.regions.map(r=>r.D));
 assert(D1.length===4&&D2.join(",")==="4,7","strict stall fibers");
 strict.stalls={freeCubeOdd:D1,chainOdd:D2};
}
return {random:randomStats,strict,combined:stats};

})();
console.log(JSON.stringify(result,null,2));

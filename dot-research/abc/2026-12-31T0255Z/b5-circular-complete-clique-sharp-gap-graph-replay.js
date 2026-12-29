'use strict';
// Independent finite controls for the complete boundary-clique gap theorem.
// Exact integer coordinates (within safe Number arithmetic) and literal evaluation.
// Run: node b5-circular-complete-clique-sharp-gap-graph-replay.js
const assert=require('node:assert/strict');
let seed=0x9e3779b9;
function rand(n){seed=(Math.imul(seed^seed>>>15,0x85ebca6b)+0x27d4eb2d)>>>0;return seed%n;}
function shuf(a){for(let i=a.length-1;i>0;i--){let j=rand(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
function ori(a,b,c){return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);}
function between(a,b,p){return ori(a,b,p)===0&&Math.min(a[0],b[0])<=p[0]&&p[0]<=Math.max(a[0],b[0])&&Math.min(a[1],b[1])<=p[1]&&p[1]<=Math.max(a[1],b[1]);}
let stats={chainStocks:0,chainOldWords:0,randomStockAttempts:0,randomBanks:0,randomNonemptyBanks:0,randomCliqueStocks:0,chainExtensionStocks:0,actualPlaneEdgePairs:0,physicalCliques:0,cliquesSizeThreeOrMore:0,cliquesSizeFourOrMore:0,maxClique:0,representativeBankChecks:0,representatives:0,forcedFlipChecks:0,intervalChecks:0,nonemptyIntervals:0,gapConnectivityChecks:0,differenceComponents:0,conflictComponents:0,changingCoordinates:0,forcingAvoidanceChecks:0,properIntervalCrossings:0,polygonCandidateChecks:0,polygonSearchNodes:0,polygonCoverSolutions:0};
function intersects(pts,e,f){
 const [i,j]=e,[k,l]=f;if(i===k||i===l||j===k||j===l){
  // Adjacent segments must not overlap beyond their common endpoint.
  const u=i===k||i===l?i:j,v=u===i?j:i,w=u===k?l:k;
  return u===v||u===w||v===w||between(pts[u],pts[v],pts[w])||between(pts[u],pts[w],pts[v]);
 }
 const a=pts[i],b=pts[j],c=pts[k],d=pts[l];
 return ((ori(a,b,c)>0)!==(ori(a,b,d)>0)&&(ori(c,d,a)>0)!==(ori(c,d,b)>0)&&ori(a,b,c)!==0&&ori(a,b,d)!==0&&ori(c,d,a)!==0&&ori(c,d,b)!==0)||
 between(a,b,c)||between(a,b,d)||between(c,d,a)||between(c,d,b);
}
function canAdd(pts,edges,e){
 for(let i=0;i<pts.length;i++)if(i!==e[0]&&i!==e[1]&&between(pts[e[0]],pts[e[1]],pts[i]))return false;
 return edges.every(f=>!intersects(pts,e,f));
}
function checkPhysical(pts,edges){for(let i=0;i<edges.length;i++){for(let k=0;k<pts.length;k++)if(!edges[i].includes(k))assert(!between(pts[edges[i][0]],pts[edges[i][1]],pts[k]));for(let j=0;j<i;j++){stats.actualPlaneEdgePairs++;assert(!intersects(pts,edges[i],edges[j]));}}}
function bankFromComparisons(t,compar){
 let a=[];for(let m=0;m<2**t;m++){const b=Array.from({length:t},(_,q)=>(m>>q)&1);if(compar.every(([p,r])=>b[p>>1]!==p%2||b[r>>1]!==r%2))a.push(b);}return a;
}
function oldTraces(B,W){return W.map(w=>B.map((b,j)=>w.every(p=>b[p>>1]!==p%2)?j:-1).filter(j=>j>=0));}
function compGraph(t,compar,keep){
 const adj=Array.from({length:t},()=>[]);for(let [p,r] of compar){p>>=1;r>>=1;if(keep[p]&&keep[r]){adj[p].push(r);adj[r].push(p);}}
 const id=new Int32Array(t);id.fill(-1);let groups=[];
 for(let q=0;q<t;q++)if(keep[q]&&id[q]<0){const g=[q];id[q]=groups.length;for(let p of g)for(let r of adj[p])if(id[r]<0){id[r]=id[q];g.push(r);}groups.push(g);}
 return {id,groups};
}
function unionFind(n){const a=Array.from({length:n},(_,i)=>i);return {root(x){while(a[x]!==x){a[x]=a[a[x]];x=a[x];}return x;},join(x,y){a[this.root(x)]=this.root(y);}};}
function checkClique(t,compar,W,B,I,traces){
 const n=I.length;if(n<2)return;
 for(let j=0;j<n;j++){assert(traces[I[j]].length);for(let k=0;k<j;k++)assert(!traces[I[j]].some(x=>traces[I[k]].includes(x)));}
 stats.physicalCliques++;stats.maxClique=Math.max(stats.maxClique,n);if(n>=3)stats.cliquesSizeThreeOrMore++;if(n>=4)stats.cliquesSizeFourOrMore++;
 // Test all bases witnessing any selected old word. Not just the base in the proof.
 const bases=[...new Set(I.flatMap(i=>traces[i]))];
 for(const bi of bases){
  const b=B[bi],X=[],F=[];stats.representativeBankChecks++;
  for(const i of I){
   const opts=traces[i].map(k=>B[k]),forced=b.map((s,q)=>opts.every(a=>a[q]!==s)),x=b.map((s,q)=>s^Number(forced[q]));
   const distances=opts.map(a=>a.reduce((v,z,q)=>v+Number(z!==b[q]),0)),min=Math.min(...distances);
   assert.equal(distances.filter(d=>d===min).length,1);
   assert.deepEqual(opts[distances.indexOf(min)],x);
   for(let q=0;q<t;q++){stats.forcedFlipChecks++;if(forced[q])assert(x[q]!==b[q]);}
   X.push(x);F.push(forced);stats.representatives++;
  }
  const G=unionFind(n),cuts=[];
  for(let q=0;q<t;q++){
   const flip=F.map(f=>f[q]),g=[];for(let j=0;j<n;j++)if(flip[j]!==flip[(j+1)%n])g.push(j);
   stats.intervalChecks++;assert(g.length===0||g.length===2);assert(!flip.every(Boolean));
   if(g.length){stats.nonemptyIntervals++;G.join(...g);cuts.push(g);}
  }
  stats.gapConnectivityChecks++;assert.equal(new Set(Array.from({length:n},(_,j)=>G.root(j))).size,1);
  for(let i=0;i<cuts.length;i++)for(let j=0;j<i;j++){let [a,b]=cuts[i],[c,d]=cuts[j];if(new Set([a,b,c,d]).size===4&&((a<c&&c<b&&b<d)||(c<a&&a<d&&d<b)))stats.properIntervalCrossings++;}
  for(let i=0;i<n;i++)for(let j=0;j<i;j++){
   const keep=X[i].map((s,q)=>s!==X[j][q]),{id,groups}=compGraph(t,compar,keep);
   const Li=new Set(W[I[i]].map(p=>p>>1)),Lj=new Set(W[I[j]].map(p=>p>>1));
   let both=0;for(const C of groups){stats.differenceComponents++;const a=C.some(q=>Li.has(q)),b=C.some(q=>Lj.has(q));assert(a||b);both+=Number(a&&b);}
   assert(both>0);stats.conflictComponents+=both;stats.changingCoordinates+=keep.filter(Boolean).length;
   // Independent check of the forcing-avoidance invariant: a coordinate forced
   // after fixing q to base cannot distinguish two words each compatible with it.
   for(let q=0;q<(t<=8?t:0);q++)if(!F[i][q]&&!F[j][q]){
    const cond=B.filter(a=>a[q]===b[q]);for(let r=0;r<t;r++)if(cond.every(a=>a[r]===cond[0][r])){
     // The route assertion is about FORCED-OPPOSITE words, not every representative difference.
     const oi=traces[I[i]],oj=traces[I[j]];
     const ai=B[oi[0]][r],aj=B[oj[0]][r];
     if(oi.every(k=>B[k][r]===ai)&&oj.every(k=>B[k][r]===aj)){stats.forcingAvoidanceChecks++;assert.equal(ai,aj);}
    }
   }
  }
 }
}
function chain(t,jitter=false){
 const pts=[],compar=[],W=Array.from({length:t+1},()=>[]),M=[],E=[];
 for(let q=0;q<t;q++){
  pts.push([100*(2*q+1),jitter?-100-rand(21):-100],[100*(2*q+2),jitter?-100-rand(21):-100]);
  M.push([2*q,2*q+1]);if(q+1<t)compar.push([2*q+1,2*q+2]);
 }
 for(let i=0;i<=t;i++)pts.push([i===0?0:i===t?100*(2*t+1):100*(2*i)+50,0]);
 W[0]=[0];W[t]=[2*t-1];for(let i=1;i<t;i++)W[i]=[2*i-1,2*i];
 E.push(...M,...compar);W.forEach((w,i)=>w.forEach(p=>E.push([p,2*t+i])));
 checkPhysical(pts,E);return {pts,compar,W,M,E};
}
const rows=[];
for(let t=1;t<=32;t++){
 const {pts,compar,W,E}=chain(t), B=Array.from({length:t+1},(_,s)=>Array.from({length:t},(_,q)=>q<s?0:1)),T=oldTraces(B,W);
 assert(T.every(w=>w.length===1));stats.chainStocks++;stats.chainOldWords+=W.length;
 checkClique(t,compar,W,B,Array.from({length:t+1},(_,j)=>j),T);
 rows.push({kind:'chain',t,n:t+1,states:B.length,edges:E.length});
}
function allCliques(T){
 const n=T.length,valid=T.map(x=>x.length>0),C=[],ok=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>!T[i].some(x=>T[j].includes(x))));
 function go(A,next){if(A.length>=2)C.push(A);for(let i=next;i<n;i++)if(valid[i]&&A.every(j=>ok[i][j]))go([...A,i],i+1);}
 go([],0);return C;
}
let crossingExample=null;
function runStock(t,pts,compar,W,E,tag){
 checkPhysical(pts,E);
 let B=bankFromComparisons(t,compar);if(!B.length)return;stats.randomBanks++;
 const T=oldTraces(B,W);if(T.some(w=>w.length))stats.randomNonemptyBanks++;
 const C=allCliques(T);if(!C.length)return;
 stats.randomCliqueStocks++;
 // Every inclusion-maximal clique and all subcliques up to four vertices.
 const choose=C.filter(I=>I.length<=4||!C.some(J=>J.length>I.length&&I.every(i=>J.includes(i))));
 const before=stats.properIntervalCrossings;
 for(let I of choose)checkClique(t,compar,W,B,I,T);
 if(!crossingExample&&stats.properIntervalCrossings>before)crossingExample={tag,t,pts,compar,W,E,B,cliques:choose};
}
const oct=[[-1000,-500],[-500,-1000],[500,-1000],[1000,-500],[1000,500],[500,1000],[-500,1000],[-1000,500]];
for(let rep=0;rep<3000;rep++){
 stats.randomStockAttempts++;const t=1+rand(6),M=[],compar=[],W=Array.from({length:8},()=>[]);
 const pts=[...oct]; // temporary order: old labels first for integer matching generation
 let good=true;
 for(let q=0;q<t;q++){
  let ok=false;for(let z=0;z<100;z++){
   const p=[rand(1199)-599,rand(1199)-599],r=[rand(1199)-599,rand(1199)-599];
   if(p[0]===r[0]&&p[1]===r[1]||pts.some(v=>v[0]===p[0]&&v[1]===p[1]||v[0]===r[0]&&v[1]===r[1]))continue;
   const sep=[...pts,p,r];const e=[pts.length,pts.length+1];
   if(!canAdd(sep,M,e)||M.some(([a,b])=>between(sep[a],sep[b],p)||between(sep[a],sep[b],r)))continue;
   M.push(e);pts.push(p,r);ok=true;break;
  }
  if(!ok){good=false;break;}
 }
 if(!good)continue;
 const PP=[...pts.slice(8),...oct],E=M.map(([p,r])=>[p-8,r-8]);
 const H=Array.from({length:2*t},(_,i)=>i),O=Array.from({length:8},(_,i)=>i+2*t);
 const candidates=[];for(let p=0;p<2*t;p++){for(let r=p+1;r<2*t;r++)if((p>>1)!==(r>>1))candidates.push([p,r]);for(let o of O)candidates.push([p,o]);}
 const prob=30+rand(71);
 for(let e of shuf(candidates))if(rand(100)<prob&&canAdd(PP,E,e)){E.push(e);if(e[1]<2*t)compar.push(e);else W[e[1]-2*t].push(e[0]);}
 runStock(t,PP,compar,W,E,'random');
}
for(let rep=0;rep<500;rep++){
 const t=2+rand(7),{pts,compar,W,E}=chain(t,true);stats.chainExtensionStocks++;
 const candidates=[];for(let p=0;p<2*t;p++){
  for(let r=p+1;r<2*t;r++)if(!E.some(e=>e[0]===p&&e[1]===r||e[0]===r&&e[1]===p))candidates.push([p,r]);
  for(let i=0;i<=t;i++)if(!W[i].includes(p))candidates.push([p,2*t+i]);
 }
 const prob=10+rand(25);
 for(let e of shuf(candidates))if(rand(100)<prob&&canAdd(pts,E,e)){E.push(e);if(e[1]<2*t)compar.push(e);else W[e[1]-2*t].push(e[0]);}
 runStock(t,pts,compar,W,E,'chain-extension');
}

// Real nonlaminar four-old positive control: no hidden comparisons, t=4.
// The cyclic old order A,B,D,C differs from the symbolic word order A,B,C,D.
// With a base witnessing C, two flipping intervals cross at their gap endpoints.
{
 const t=4,pts=[[0,3],[0,2],[-1,0],[1,0],[-3,2],[-3,-2],[3,2],[3,-2],[-4,4],[4,4],[4,-4],[-4,-4]];
 const W=[[0,2,4],[0,3,6],[3,7],[2,5]],compar=[],E=[[0,1],[2,3],[4,5],[6,7]];
 W.forEach((w,i)=>w.forEach(p=>E.push([p,8+i])));
 const B=bankFromComparisons(t,compar), T=oldTraces(B,W);
 checkPhysical(pts,E);
 const before=stats.properIntervalCrossings;
 checkClique(t,compar,W,B,[0,1,2,3],T);
 assert(stats.properIntervalCrossings>before);
 crossingExample={tag:'explicit-nonlaminar',t,pts,compar,W,E,traceSizes:T.map(x=>x.length),properCrossings:stats.properIntervalCrossings-before};
}

// Purely combinatorial exhaustive control of Section 7, independent of signed banks.
// A candidate polygon must have at least three vertices, cover some rim edge,
// and every rim edge that it covers must have the same color.
function pop(x){let n=0;while(x){x&=x-1;n++;}return n;}
function alt(a,b,c,d){if(new Set([a,b,c,d]).size<4)return false;if(a>b)[a,b]=[b,a];return (a<c&&c<b)!==(a<d&&d<b);}
function compatible(A,B,n){
 if(pop(A&B)>=3)return false;
 const a=[],b=[];for(let i=0;i<n;i++){if(A>>i&1)a.push(i);if(B>>i&1)b.push(i);}
 for(let i=0;i<a.length;i++)for(let j=0;j<i;j++)for(let p=0;p<b.length;p++)for(let q=0;q<p;q++)if(alt(a[i],a[j],b[p],b[q]))return false;
 return true;
}
for(let n=4;n<=12;n+=2){
 const all=(1<<n)-1,P=[],by=Array.from({length:n},()=>[]);let black=0,white=0;
 for(let i=0;i<n;i++)if(i%2)black|=1<<i;else white|=1<<i;
 for(let mask=0;mask<=all;mask++)if(pop(mask)>=3){
  stats.polygonCandidateChecks++;let e=0;for(let j=0;j<n;j++)if((mask>>j&1)&&(mask>>((j+1)%n)&1))e|=1<<j;
  if(!e||((e&black)&&(e&white)))continue;
  const p={mask,e};P.push(p);for(let j=0;j<n;j++)if(e>>j&1)by[j].push(p);
 }
 const memo=new Map();function cmp(A,B){const key=A.mask<B.mask?A.mask+':'+B.mask:B.mask+':'+A.mask;if(!memo.has(key))memo.set(key,compatible(A.mask,B.mask,n));return memo.get(key);}
 const prev=stats.polygonSearchNodes;function dfs(sel,cov){stats.polygonSearchNodes++;if(cov===all){stats.polygonCoverSolutions++;throw Error('impossible polygon cover found');}
  let best=null;for(let j=0;j<n;j++)if(!(cov>>j&1)){const opts=by[j].filter(p=>!(p.e&cov)&&sel.every(q=>cmp(p,q)));if(!opts.length)return;if(best===null||opts.length<best.length)best=opts;}
  for(let p of best)dfs([...sel,p],cov|p.e);
 }
 dfs([],0);rows.push({kind:'polygon',n,candidates:P.length,nodes:stats.polygonSearchNodes-prev,compatibilityTests:memo.size});
}
console.log(JSON.stringify({stats,rows,crossingExample},null,2));

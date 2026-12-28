const result = (function(){

"use strict";
const range=n=>Array.from({length:n},(_,j)=>j),bit=(x,j)=>(x>>j)&1;
const assert=(x,s)=>{if(!x)throw Error(s)};
let seed=0x5e7c19d3;const rnd=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n};
const INF=Infinity;
const perms=n=>n===1?[[0]]:n===2?[[0,1],[1,0]]:[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const pairs=n=>n===3?[[0,1],[1,2],[2,0]]:n===2?[[0,1]]:[];
const finite=x=>Number.isFinite(x);
const min=(x,y)=>Math.min(x,y);
function eqs(C,P,Q){
 let out=[];
 for(let i=0;i<P.length;i++)for(let j=0;j<Q.length;j++){
  const [a,b]=P[i],[c,d]=Q[j],x=C[a][c],y=C[b][d],u=C[a][d],v=C[b][c];
  const D=finite(x)&&finite(y),O=finite(u)&&finite(v);
  if(D&&!O)out.push([i,j,0]);else if(O&&!D)out.push([i,j,1]);
  else if(D&&O){const z=x+y-u-v;if(z!==0)out.push([i,j,z>0?1:0])}
 }return out
}
function signs(P,o){return P.map(([a,b])=>o.indexOf(a)<o.indexOf(b)?0:1)}
function mono(C,a,b){
 for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)for(let k=0;k<b.length;k++)for(let l=k+1;l<b.length;l++){
  const x=C[a[i]][b[k]],y=C[a[j]][b[l]],u=C[a[i]][b[l]],v=C[a[j]][b[k]];
  if(finite(u)&&finite(v)&&(!finite(x)||!finite(y)||x+y>u+v))return false
 }return true
}
const isFull=C=>C.every(r=>r.every(finite));
const isPerm=C=>C.length===C[0].length&&C.every(r=>r.filter(finite).length===1)&&range(C[0].length).every(j=>C.filter(r=>finite(r[j])).length===1);
const arc=C=>C.every(r=>r.some(finite))&&range(C[0].length).every(j=>C.some(r=>finite(r[j])));
const additive=C=>isFull(C)&&C.every((r,i)=>r.every((v,j)=>v===C[i][0]+C[0][j]-C[0][0]));
function complete(C){
 const n=C.length,m=C[0].length,lo=C.map(r=>r.findIndex(finite)),hi=C.map(r=>r.length-1-[...r].reverse().findIndex(finite));
 assert(lo.every((a,i)=>a>=0&&C[i].every((v,j)=>finite(v)===(a<=j&&j<=hi[i]))&&(i===0||(lo[i-1]<=a&&hi[i-1]<=hi[i]))),"staircase interval");
 const D=range(n).map(()=>Array(m-1).fill(0));
 for(let j=0;j<m-1;j++){
  const K=range(n).filter(i=>finite(C[i][j])&&finite(C[i][j+1]));
  if(!K.length)continue;
  for(let i=0;i<n;i++){const h=K.filter(k=>k<=i).at(-1)??K[0];D[i][j]=C[h][j+1]-C[h][j]}
  assert(range(n-1).every(i=>D[i][j]>=D[i+1][j]),"monotone extension");
 }
 const F=D.map((r,i)=>{let x=[0];for(const d of r)x.push(x.at(-1)+d);const o=C[i][lo[i]]-x[lo[i]];return x.map(v=>v+o)});
 assert(mono(F,range(n),range(m))&&C.every((r,i)=>r.every((v,j)=>!finite(v)||v===F[i][j])),"exact Monge extension");
 return F
}
const threshold=(s,n)=>range(n-1).reduce((x,j)=>x|(s>j?1<<j:0),0);
function implicationHull(words,nb){
 const forces=[],imps=[];
 for(let i=0;i<nb;i++){
  if(words.every(x=>!bit(x,i)))forces.push([i,0]);
  if(words.every(x=>bit(x,i)))forces.push([i,1]);
  for(let j=0;j<nb;j++)if(i!==j&&words.every(x=>!bit(x,i)||bit(x,j)))imps.push([i,j]);
 }
 const test=x=>forces.every(([i,b])=>bit(x,i)===b)&&imps.every(([i,j])=>!bit(x,i)||bit(x,j));
 assert(range(1<<nb).every(x=>test(x)===words.includes(x)),"threshold hard sublattice implication hull");
 return {forces,imps}
}
let local={tables:0,arcTables:0,orderChecks:0,compatibleOrders:0,hardSupports:0,patternChecks:0,permutationExceptions:0,mongeCompletions:0,hardHullChecks:0,noGaugeTables:0};
for(let R=0;R<512;R++){
 const C=range(3).map(a=>range(3).map(b=>bit(R,3*a+b)?0:INF));
 if(!arc(C))continue;local.hardSupports++;
 if(!isFull(C)){
  if(isPerm(C))local.permutationExceptions++;
  else for(const M of [C,range(3).map(j=>range(3).map(i=>C[i][j]))]){
   const E=eqs(M,pairs(3),pairs(3));
   assert(range(3).some(j=>new Set(E.filter(e=>e[1]===j).map(e=>e[0])).size>=2),"ternary pattern lemma");
   local.patternChecks++;
  }
 }
}
for(let mask=0;mask<4**9;mask++){
 local.tables++;let t=mask;
 const C=range(3).map(()=>range(3).map(()=>{const v=[INF,-1,0,1][t&3];t>>=2;return v}));
 if(!arc(C))continue;local.arcTables++;
 const E=eqs(C,pairs(3),pairs(3));let got=false;
 for(const a of perms(3))for(const b of perms(3)){
  const A=signs(pairs(3),a),B=signs(pairs(3),b),x=E.every(([i,j,e])=>(A[i]^B[j])===e),y=mono(C,a,b);
  local.orderChecks++;assert(x===y,"pair order XOR equivalence");
  if(!x)continue;got=true;local.compatibleOrders++;
  const M=a.map(i=>b.map(j=>C[i][j]));complete(M);local.mongeCompletions++;
  const W=range(3).flatMap(i=>range(3).filter(j=>finite(M[i][j])).map(j=>threshold(i,3)|(threshold(j,3)<<2)));
  implicationHull(W,4);local.hardHullChecks++;
 }
 if(!got)local.noGaugeTables++;
}
// Actual 2SAT over component root bits.
function sat2(n,clauses){
 const adj=range(2*n).map(()=>[]);
 for(const c of clauses){if(!c.length)return null;const [a,b]=c.length===1?[c[0],c[0]]:c;const p=2*a[0]+a[1],q=2*b[0]+b[1];adj[p^1].push(q);adj[q^1].push(p)}
 const rev=range(2*n).map(()=>[]);for(let i=0;i<2*n;i++)for(const j of adj[i])rev[j].push(i);
 const seen=new Set(),order=[];function dfs(v){if(seen.has(v))return;seen.add(v);for(const u of adj[v])dfs(u);order.push(v)}
 for(let i=0;i<2*n;i++)dfs(i);const comp=Array(2*n).fill(-1);let k=0;function dfs2(v){if(comp[v]>=0)return;comp[v]=k;for(const u of rev[v])dfs2(u)}
 for(const v of order.reverse())if(comp[v]<0){dfs2(v);k++}
 if(range(n).some(i=>comp[2*i]===comp[2*i+1]))return null;
 const x=range(n).map(i=>comp[2*i+1]>comp[2*i]?1:0);
 assert(clauses.every(c=>c.some(([i,b])=>x[i]===b)),"2SAT witness");
 return x
}
function gauge(D,F){
 const P=D.map(n=>pairs(n)),offset=[];let N=0;for(const p of P){offset.push(N);N+=p.length}
 const adj=range(N).map(()=>[]),nontriv=range(D.length).map(()=>false);
 for(const f of F){
  const E=eqs(f.C,P[f.i],P[f.j]);
  if(!additive(f.C)){nontriv[f.i]=nontriv[f.j]=true}
  for(const [a,b,e] of E){const u=offset[f.i]+a,v=offset[f.j]+b;adj[u].push([v,e]);adj[v].push([u,e])}
 }
 const C=Array(N).fill(-1),s=Array(N).fill(0);let nc=0;
 for(let i=0;i<N;i++)if(C[i]<0){const Q=[i];C[i]=nc;for(let k=0;k<Q.length;k++)for(const [j,e] of adj[Q[k]]){const v=Q[k];if(C[j]<0){C[j]=nc;s[j]=s[v]^e;Q.push(j)}else if(s[j]!== (s[v]^e))return null}nc++}
 const clauses=[],isolated=[];
 for(let i=0;i<D.length;i++)if(D[i]===3){
  const J=range(3).map(j=>offset[i]+j),roots=[...new Set(J.map(j=>C[j]))];
  if(!nontriv[i]){isolated.push(i);continue}
  assert(roots.length<=2,"ternary nontrivial NAE at most two root bits");
  for(let k=0;k<(1<<roots.length);k++){
   const vals=J.map(j=>bit(k,roots.indexOf(C[j]))^s[j]);
   if(vals.every(v=>v===vals[0]))clauses.push(roots.map((r,j)=>[r,1-bit(k,j)]))
  }
 }
 const root=sat2(nc,clauses);if(!root)return null;
 const O=D.map((n,i)=>isolated.includes(i)?range(n):perms(n).find(o=>signs(P[i],o).every((v,j)=>v===(root[C[offset[i]+j]]^s[offset[i]+j]))));
 assert(O.every(Boolean)&&F.every(f=>mono(f.C,O[f.i],O[f.j])),"actual total order witness");
 return O
}
function enumerate(D,fn){function rec(x){if(x.length===D.length){fn(x);return}for(let j=0;j<D[x.length];j++)rec([...x,j])}rec([])}
function brute(P){let opt=INF,words=0;enumerate(P.D,x=>{const c=P.U.reduce((s,u,i)=>s+u[x[i]],0)+P.F.reduce((s,f)=>s+f.C[x[f.i]][x[f.j]],0);if(finite(c)){words++;opt=Math.min(opt,c)}});return {opt,words}}
function bruteGauge(D,F){let got=false;enumerate(D.map(n=>perms(n).length),a=>{if(got)return;const O=D.map((n,i)=>perms(n)[a[i]]);if(F.every(f=>mono(f.C,O[f.i],O[f.j])))got=true});return got}
function reduce(P){
 let B=P.D.map((n,i)=>({vs:[i],vals:range(n).map(x=>({[i]:x}))})),merges=0,deletions=0;
 function tables(){
  const owners=new Map();B.forEach((b,k)=>b.vs.forEach(i=>owners.set(i,k)));
  const U=B.map(b=>b.vals.map(x=>b.vs.reduce((s,i)=>s+P.U[i][x[i]],0)+P.F.filter(f=>b.vs.includes(f.i)&&b.vs.includes(f.j)).reduce((s,f)=>s+f.C[x[f.i]][x[f.j]],0)));
  const F=[];
  for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){
   const fs=P.F.filter(f=>(owners.get(f.i)===i&&owners.get(f.j)===j)||(owners.get(f.i)===j&&owners.get(f.j)===i));
   if(fs.length)F.push({i,j,C:B[i].vals.map(a=>B[j].vals.map(b=>{const x={...a,...b};return fs.reduce((s,f)=>s+f.C[x[f.i]][x[f.j]],0)}))})
  }return {D:B.map(b=>b.vals.length),U,F}
 }
 while(true){
  const T=tables(),kill=B.map(()=>new Set());
  for(let i=0;i<B.length;i++)for(let j=0;j<B[i].vals.length;j++)if(!finite(T.U[i][j]))kill[i].add(j);
  for(const f of T.F){for(let a=0;a<f.C.length;a++)if(!f.C[a].some(finite))kill[f.i].add(a);for(let b=0;b<f.C[0].length;b++)if(!f.C.some(r=>finite(r[b])))kill[f.j].add(b)}
  if(kill.some(s=>s.size)){
   for(let i=0;i<B.length;i++){deletions+=kill[i].size;B[i].vals=B[i].vals.filter((_,j)=>!kill[i].has(j))}
   if(B.some(b=>!b.vals.length))return {fail:true,merges,deletions};
   continue
  }
  const f=T.F.find(f=>isPerm(f.C));
  if(f){
   const a=B[f.i],b=B[f.j],newB={vs:[...a.vs,...b.vs],vals:a.vals.map((x,i)=>({...x,...b.vals[f.C[i].findIndex(finite)]}))};
   B[f.i]=newB;B.splice(f.j,1);merges++;continue
  }
  return {...T,B,merges,deletions,fail:false}
 }
}
function solveCut(D,U,F,O){
 const off=[];let n=0;for(const d of D){off.push(n);n+=d-1}
 const coef=Array(n).fill(0),edges=[],hard=[],seedForces=[],idx=(i,j)=>off[i]+j;
 let k0=0;
 function unary(i,vals){k0+=vals[0];for(let j=0;j<vals.length-1;j++)coef[idx(i,j)]+=vals[j+1]-vals[j]}
 for(let i=0;i<D.length;i++){
  unary(i,O[i].map(j=>U[i][j]));for(let j=1;j<D[i]-1;j++)hard.push([idx(i,j),idx(i,j-1)])
 }
 for(const f of F){
  const i=f.i,j=f.j,M=O[i].map(a=>O[j].map(b=>f.C[a][b])),A=complete(M),di=D[i],dj=D[j];
  const W=range(di).flatMap(a=>range(dj).filter(b=>finite(M[a][b])).map(b=>threshold(a,di)|(threshold(b,dj)<<(di-1))));
  const g=implicationHull(W,di+dj-2),map=k=>k<di-1?idx(i,k):idx(j,k-di+1);
  for(const [u,v] of g.imps)hard.push([map(u),map(v)]);
  for(const [u,b] of g.forces)seedForces.push([map(u),b]);
  k0+=A[0][0];
  for(let a=1;a<di;a++)coef[idx(i,a-1)]+=A[a][0]-A[a-1][0];
  for(let b=1;b<dj;b++)coef[idx(j,b-1)]+=A[0][b]-A[0][b-1];
  for(let a=1;a<di;a++)for(let b=1;b<dj;b++){
   const delta=A[a][b]-A[a-1][b]-A[a][b-1]+A[a-1][b-1];assert(delta<=0,"negative mixed");
   if(delta<0){edges.push([idx(i,a-1),idx(j,b-1),-delta]);coef[idx(i,a-1)]+=delta}
  }
 }
 // Directed source-side value 1. Check hard feasibility separately.
 const hc=[...hard.map(([i,j])=>[[i,0],[j,1]]),...seedForces.map(a=>[a])];
 if(!sat2(n,hc))return {opt:INF,x:null};
 const s=n,t=n+1,N=n+2,cap=range(N).map(()=>Array(N).fill(0));
 const total=coef.reduce((s,x)=>s+Math.abs(x),0)+edges.reduce((s,e)=>s+e[2],0),M=total+1;
 function add(u,v,w){cap[u][v]+=w}
 for(const [u,v,w] of edges)add(u,v,w);
 for(let i=0;i<n;i++)if(coef[i]>=0)add(i,t,coef[i]);else{add(s,i,-coef[i]);k0+=coef[i]}
 for(const [u,v] of hard)add(u,v,M);
 for(const [u,b] of seedForces)if(b)add(s,u,M);else add(u,t,M);
 const res=cap.map(r=>r.slice());let flow=0;
 while(true){
  const p=Array(N).fill(-1),Q=[s];p[s]=s;for(let k=0;k<Q.length;k++)for(let v=0;v<N;v++)if(p[v]<0&&res[Q[k]][v]>0){p[v]=Q[k];Q.push(v)}
  if(p[t]<0){const X=D.map((d,i)=>{let a=0;for(let j=0;j<d-1;j++)if(p[idx(i,j)]>=0)a++;return O[i][a]});
   const trueCost=U.reduce((z,u,i)=>z+u[X[i]],0)+F.reduce((z,f)=>z+f.C[X[f.i]][X[f.j]],0);
   assert(finite(trueCost)&&trueCost===flow+k0,"exact mincut cost/backfill");return {opt:trueCost,x:X}
  }
  let d=INF;for(let v=t;v!==s;v=p[v])d=Math.min(d,res[p[v]][v]);
  for(let v=t;v!==s;v=p[v]){res[p[v]][v]-=d;res[v][p[v]]+=d}flow+=d
 }
}
let global={cases:0,reducedNo:0,merges:0,stateDeletes:0,gaugeYes:0,gaugeNo:0,gaugeNoYetFeasible:0,exactMinCuts:0,exactWitnesses:0,bruteGaugeComparisons:0};
for(let it=0;it<400;it++){
 const m=3+rnd(3),D=range(m).map(()=>2+rnd(2)),U=D.map(d=>range(d).map(()=>rnd(7)-3)),F=[],orders=D.map(d=>perms(d)[rnd(perms(d).length)]);
 for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)if(rnd(3)>0){
  let C=range(D[i]).map(()=>range(D[j]).map(()=>rnd(5)-2));
  if(it%2===0){
   const a=orders[i],b=orders[j],base=range(D[i]).map(x=>range(D[j]).map(y=>x*x+y*y-2*x*y)),T=range(D[i]).map(()=>range(D[j]).map(()=>0));
   const lo=range(D[i]).map(()=>rnd(D[j])).sort((x,y)=>x-y),hi=range(D[i]).map((x)=>lo[x]+rnd(D[j]-lo[x])).sort((x,y)=>x-y);
   for(let x=0;x<D[i];x++)for(let y=0;y<D[j];y++)T[a[x]][b[y]]=y>=lo[x]&&y<=hi[x]?base[x][y]:INF;
   C=T;
  }else C=C.map(r=>r.map(v=>rnd(5)===0?INF:v));
  if(it%7===0&&D[i]===D[j]&&rnd(2)===0){
   const p=perms(D[i])[rnd(perms(D[i]).length)];C=range(D[i]).map(a=>range(D[j]).map(b=>p[a]===b?rnd(5)-2:INF));
  }
  F.push({i,j,C})
 }
 const P={D,U,F},orig=brute(P),R=reduce(P);global.cases++;global.merges+=R.merges;global.stateDeletes+=R.deletions;
 if(R.fail){global.reducedNo++;assert(!finite(orig.opt),"safe reductions false NO");continue}
 const red=brute(R);assert(red.opt===orig.opt&&red.words===orig.words,"physical reductions exact");
 const O=gauge(R.D,R.F),g=bruteGauge(R.D,R.F);assert(Boolean(O)===g,"global gauge exact");global.bruteGaugeComparisons++;
 if(!O){global.gaugeNo++;if(finite(orig.opt))global.gaugeNoYetFeasible++;continue}
 global.gaugeYes++;const got=solveCut(R.D,R.U,R.F,O);assert(got.opt===orig.opt,"true original optimum");
 global.exactMinCuts++;
 if(got.x){const x=Object.assign({},...R.B.map((b,i)=>b.vals[got.x[i]]));const cost=P.U.reduce((s,u,i)=>s+u[x[i]],0)+P.F.reduce((s,f)=>s+f.C[x[f.i]][x[f.j]],0);assert(cost===orig.opt,"actual original witness after permutation merge");global.exactWitnesses++}
}
return {local,global};

})();
console.log(JSON.stringify(result,null,2));

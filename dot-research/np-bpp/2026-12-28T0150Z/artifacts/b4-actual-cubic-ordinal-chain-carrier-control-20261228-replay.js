const result = (function(){
const math=(function(){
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

return {gauge,solveCut};})();

"use strict";
const range=n=>Array.from({length:n},(_,j)=>j),bit=(x,j)=>(x>>j)&1;
const pop=x=>{let c=0;while(x){x&=x-1;c++}return c};
const assert=(x,s)=>{if(!x)throw Error(s)};
let seed=0xb9c4295d;const rnd=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n};
function shuffle(a){for(let j=a.length-1;j>0;j--){const k=rnd(j+1);[a[j],a[k]]=[a[k],a[j]]}return a}
const pairKey=(a,b)=>a<b?a+","+b:b+","+a;
function makeSource(m,edges,kind="order"){
 const rows=[],owner=[],tags=[];
 const alloc=i=>{owner.push(i);return owner.length-1};
 for(let i=0;i<m;i++){
  const u=[alloc(i),alloc(i),alloc(i)],p=alloc(i),f=alloc(i),g=alloc(i),h=alloc(i),c0=alloc(i),c2=alloc(i);
  tags.push({u,c0,c2,p,f,g,h});
  rows.push([...u],[...u],[p,f,g],[p,g,h],[p,h,f],[u[0],c0,f],[u[2],c2,g]);
 }
 for(const [a,b] of edges){
  const x=tags[a],y=tags[b];
  if(kind==="order")rows.push([x.c0,y.u[0],alloc(a)],[x.u[2],y.c2,alloc(a)]);
  else for(let k=0;k<3;k++)rows.push([x.u[k],y.u[k],alloc(a)])
 }
 return {rows,owner,tags,kind,edges,m}
}
function compile(S){
 const rows=[],owners=[],logical=[],occs=range(S.owner.length).map(()=>[]);
 const alloc=(owner,lv)=>{owners.push(owner);logical.push(lv);return owners.length-1};
 const payload=[];
 for(let copy=0;copy<3;copy++)for(let i=0;i<S.rows.length;i++){
  const row=S.rows[i].map(v=>{const x=alloc(S.owner[v],v);occs[v].push(x);return x});
  payload.push({row,source:i,copy});rows.push(row);
 }
 for(let v=0;v<occs.length;v++){
  const O=occs[v],d=O.length/3;assert(d>=1&&d===Math.floor(d),"triple clone count");
  for(let p=0;p<2;p++)for(let j=0;j<d;j++){
   const a=alloc(S.owner[v],-1),b=alloc(S.owner[v],-1);
   for(let k=0;k<3;k++)rows.push([O[(3*j+p+k)%O.length],a,b])
  }
 }
 const N=owners.length,perm=shuffle(range(N));
 const map=r=>r.map(v=>perm[v]);
 const outRows=shuffle(rows.map(map)),owner=Array(N),lv=Array(N);
 for(let i=0;i<N;i++){owner[perm[i]]=owners[i];lv[perm[i]]=logical[i]}
 return {N,rows:outRows,owner,lv,payload:payload.map(p=>({...p,row:map(p.row)})),M:S.rows.length}
}
function parse(R,N){
 const deg=Array(N).fill(0),pairs=new Map(),distinct=new Set();
 for(let i=0;i<R.length;i++){
  const row=R[i];assert(row.length===3&&new Set(row).size===3,"proper physical row");
  const key=[...row].sort((a,b)=>a-b).join(",");assert(!distinct.has(key),"distinct physical rows");distinct.add(key);
  for(const v of row)deg[v]++;
  for(let a=0;a<3;a++)for(let b=a+1;b<3;b++){const k=pairKey(row[a],row[b]);if(!pairs.has(k))pairs.set(k,[]);pairs.get(k).push(i)}
 }
 assert(R.length===N&&deg.every(d=>d===3),"cubic actual");
 const parent=range(N),find=v=>parent[v]===v?v:parent[v]=find(parent[v]),un=(a,b)=>{parent[find(a)]=find(b)};
 const intern=new Set(),cloudRows=new Set(),clouds=[];
 for(const [key,L] of pairs)if(L.length>=2){
  assert(L.length===3,"shared pair appears exactly three times");
  const [a,b]=key.split(",").map(Number);
  const terminals=L.map(i=>R[i].find(v=>v!==a&&v!==b));
  assert(new Set(terminals).size===3&&!intern.has(a)&&!intern.has(b),"private cloud pair");
  for(const i of L){assert(!cloudRows.has(i),"cloud row disjoint");cloudRows.add(i)}
  intern.add(a);intern.add(b);for(const x of terminals)un(terminals[0],x);
  clouds.push({a,b,terminals});
 }
 assert(clouds.every(c=>c.terminals.every(v=>!intern.has(v))),"terminal not cloud internal");
 const tab=new Map();
 for(let i=0;i<R.length;i++)if(!cloudRows.has(i)){
  assert(R[i].every(v=>!intern.has(v)),"payload only clones");
  const a=R[i].map(find).sort((a,b)=>a-b);assert(new Set(a).size===3,"logical row proper");
  const k=a.join(",");if(!tab.has(k))tab.set(k,{a,rows:[]});tab.get(k).rows.push(i)
 }
 const T=[...tab.values()],tags=T.filter(t=>t.rows.length===6),other=T.filter(t=>t.rows.length===3);
 assert(tags.length+other.length===T.length&&tags.length>0,"actual quotient tags and payload multiplicities");
 const cat=new Map();for(let i=0;i<tags.length;i++)for(let k=0;k<3;k++){const x=tags[i].a[k];assert(!cat.has(x),"disjoint state tags");cat.set(x,[i,k])}
 const fixed=new Map();
 function pin(v,b){assert(!fixed.has(v)||fixed.get(v)===b,"force pins consistent");fixed.set(v,b)}
 // Exact force triangle detection from quotient rows, no source labels.
 const by=new Map();
 for(const t of other)for(const p of t.a){if(!by.has(p))by.set(p,[]);by.get(p).push(t.a.filter(v=>v!==p))}
 for(const [p,L] of by){
  const has=new Set(L.map(([a,b])=>pairKey(a,b))),J=[...new Set(L.flat())];
  for(let i=0;i<J.length;i++)for(let j=i+1;j<J.length;j++)for(let k=j+1;k<J.length;k++){
   const [a,b,c]=[J[i],J[j],J[k]];
   if(has.has(pairKey(a,b))&&has.has(pairKey(a,c))&&has.has(pairKey(b,c))){pin(p,1);pin(a,0);pin(b,0);pin(c,0)}
  }
 }
 assert([...cat.keys()].every(v=>!fixed.has(v)),"state cats not force pinned");
 const alias=new Map(),remain=[];
 for(const t of other){
  const fixeds=t.a.filter(v=>fixed.has(v)),live=t.a.filter(v=>!fixed.has(v));
  if(live.length===0){assert(t.a.reduce((s,v)=>s+fixed.get(v),0)===1,"forced source row exact");continue}
  if(live.length===2&&fixeds.length===1&&fixed.get(fixeds[0])===0){
   const a=live.find(v=>cat.has(v)),b=live.find(v=>!cat.has(v));
   assert(a!==undefined&&b!==undefined&&!alias.has(b),"actual complement row");
   alias.set(b,a);continue
  }
  assert(live.length===3,"remaining actual nonconstant row");remain.push(live)
 }
 const lit=v=>cat.has(v)?[...cat.get(v),0]:alias.has(v)?[...cat.get(alias.get(v)),1]:null;
 const slacks=new Map(),fac=new Map();
 for(const row of remain){
  const v=row.find(v=>!lit(v)),A=row.map(lit).filter(Boolean);
  assert(v!==undefined&&A.length===2&&!slacks.has(v)&&A[0][0]!==A[1][0],"actual private pair slack row");
  slacks.set(v,A);
  const [u,w]=A[0][0]<A[1][0]?A:[A[1],A[0]];
  const key=pairKey(u[0],w[0]);if(!fac.has(key))fac.set(key,{i:u[0],j:w[0],C:range(3).map(()=>range(3).map(()=>0))});
  const f=fac.get(key);
  for(let a=0;a<3;a++)for(let b=0;b<3;b++)if((Number(a===u[1])^u[2])+(Number(b===w[1])^w[2])>1)f.C[a][b]=Infinity
 }
 const roots=new Set(T.flatMap(t=>t.a));
 assert([...roots].every(v=>cat.has(v)||fixed.has(v)||alias.has(v)||slacks.has(v)),"all logical variables classified");
 function backfill(x){
  const value=new Map(fixed);
  for(const [v,[i,k]] of cat)value.set(v,Number(x[i]===k));
  for(const [v,a] of alias)value.set(v,1-value.get(a));
  for(const [v,A] of slacks){const s=1-A.reduce((z,[i,k,neg])=>z+(Number(x[i]===k)^neg),0);if(s<0)return null;value.set(v,s)}
  const y=Array(N).fill(-1);
  for(let v=0;v<N;v++)if(!intern.has(v))y[v]=value.get(find(v));
  for(const c of clouds){const b=y[c.terminals[0]];assert(c.terminals.every(v=>y[v]===b),"cloud same actual state");y[c.a]=1-b;y[c.b]=0}
  assert(y.every(x=>x===0||x===1)&&R.every(row=>row.reduce((s,v)=>s+y[v],0)===1),"ALL physical exact rows");
  assert(y.reduce((s,b)=>s+b,0)===N/3,"actual legal global size");return y
 }
 return {tags,cat,fixed,alias,slacks,F:[...fac.values()],clouds,find,intern,backfill,logicalRows:T.length}
}
// Compare physically recovered state factors against independent source truth on all small tag assignments.
function test(S,P){
 const T=parse(P.rows,P.N),m=S.m;
 assert(T.tags.length===m&&P.N===21*S.rows.length,"physical size and tag count");
 const recToOld=T.tags.map(t=>{
  const V=t.a.map(v=>P.lv[v]),i=S.tags.findIndex(t=>t.u.includes(V[0]));
  assert(i>=0&&V.every(v=>S.tags[i].u.includes(v)),"independent truth tag match");
  return {i,cols:V.map(v=>S.tags[i].u.indexOf(v))}
 });
 const oldToRec=range(m).map(i=>recToOld.findIndex(a=>a.i===i));
 const toRec=x=>recToOld.map(t=>t.cols.indexOf(x[t.i]));
 const good=x=>S.edges.every(([a,b])=>S.kind==="order"?x[a]<=x[b]:x[a]!==x[b]);
 let count=0,physical=0,opt=Infinity;const U=T.tags.map(t=>t.a.map(v=>(v%7)-3));const O=math.gauge(range(m).map(()=>3),T.F);if(S.kind==='order')assert(O,'raw acquired chain order');else assert(!O,'raw no gauge');
 function rec(x){if(x.length===m){
  const y=toRec(x),ok=T.F.every(f=>Number.isFinite(f.C[y[f.i]][y[f.j]]));assert(ok===good(x),"raw recovered pair exact");
  if(ok){assert(T.backfill(y),"actual all-row backfill");count++;physical+=P.N;opt=Math.min(opt,U.reduce((s,w,i)=>s+w[y[i]],0))}
  return
 }for(let i=0;i<3;i++)rec([...x,i])}
 if(m<=8)rec([]);
 let cutOpt=null;if(O){const r=math.solveCut(range(m).map(()=>3),U,T.F,O);assert(r.opt===opt,'actual parser mincut equals independent source optimum');const y=T.backfill(r.x);assert(y&&T.tags.reduce((s,t)=>s+t.a.reduce((z,v)=>z+((v%7)-3)*y[v],0),0)===r.opt,'actual physical weighted representative cost');cutOpt=r.opt;physical+=P.N}return {T,toRec,good,words:count,rowsChecked:physical,cutOpt}
}
function balancedControls(S,P,control){
 const m=S.m,T=control.T,toRec=control.toRec;
 let cuts=0,sumSyndromes=0,sumProfiles=0,maxMatch=0,minMatch=Infinity;
 for(let cut=0;cut<(1<<m);cut++)if(3*pop(cut)>=m&&3*pop(cut)<=2*m){ // also include broad balanced subset band; m=2r
  // True balanced size between m/3 and 2m/3.
  const crossing=S.edges.filter(([a,b])=>bit(cut,a)!==bit(cut,b));
  let used=new Set(),match=[];
  for(const e of crossing)if(e.every(v=>!used.has(v))&&!S.edges.some(([a,b])=>e.includes(a)&&used.has(b)||e.includes(b)&&used.has(a))){match.push(e);e.forEach(v=>used.add(v))}
  if(!match.length)continue;
  cuts++;maxMatch=Math.max(maxMatch,match.length);minMatch=Math.min(minMatch,match.length);
  // All slacks assigned tail. Independent legal head state 0→1 changes give distinct raw partial parity syndromes.
  const designated=match.map(([a,b])=>{
   const i=S.rows.findIndex(r=>r.includes(S.tags[a].c0)&&r.includes(S.tags[b].u[0]));
   assert(i>=0,"actual designated source row");return P.payload.find(p=>p.source===i&&p.copy===0).row
  });
  const set=new Set();
  for(let mask=0;mask<(1<<match.length);mask++){
   const x=range(m).map(()=>0);
   for(let j=0;j<match.length;j++)if(bit(mask,j))x[match[j][1]]=1;
   assert(control.good(x),"head flip legal");
   const w=T.backfill(toRec(x));assert(w,"physical head variation");
   const syn=designated.map(r=>r.reduce((z,v)=>z^(bit(cut,P.owner[v])?w[v]:0),0)).join("");
   set.add(syn)
  }
  assert(set.size===1<<match.length,"actual physical distinct cut syndrome profiles");sumSyndromes+=set.size;
  // Uniform orientation chosen on actual cut; one may treat either side as inside.
  for(const side of [cut,((1<<m)-1)^cut]){
   const A=match.filter(e=>bit(side,e[0])),B=match.filter(e=>!bit(side,e[0])),tailsInside=A.length>=B.length,K=tailsInside?A:B;
   const profile=new Set();
   for(let mask=0;mask<(1<<K.length);mask++){
    const x=range(m).map(i=>S.edges.some(e=>e[1]===i)?2:0);
    for(let j=0;j<K.length;j++)if(bit(mask,j))x[K[j][tailsInside?0:1]]=tailsInside?2:0;
    assert(control.good(x),"all profiles extendible");assert(T.backfill(toRec(x)),"all-profile physical extendibility");
    let p="";
    for(let j=0;j<K.length;j++){
     const y=x.slice();y[K[j][tailsInside?1:0]]=tailsInside?0:2;
     const ok=control.good(y);assert(ok===!bit(mask,j),"induced matching exterior distinguishability");p+=Number(ok);
    }profile.add(p)
   }
   assert(profile.size===1<<K.length,"distinct true exterior profiles");sumProfiles+=profile.size;
  }
 }
 return {cuts,sumSyndromes,sumProfiles,maxMatch,minMatch}
}
const tests=[];
for(const r of [2,3,4]){
 const edges=[];for(let a=0;a<r;a++)for(const b of [a,(a+1)%r])if(!edges.some(e=>e[0]===a&&e[1]===r+b))edges.push([a,r+b]);
 const S=makeSource(2*r,edges),P=compile(S),C=test(S,P),q=balancedControls(S,P,C);
 tests.push({kind:"order-cycle",r,edges:edges.length,N:P.N,clouds:C.T.clouds.length,logicalRows:C.T.logicalRows,tags:C.T.tags.length,actualWords:C.words,allPhysicalRowChecks:C.rowsChecked,actualMincutCost:C.cutOpt,...q})
}
{
 const S=makeSource(2,[[0,1]],"diseq"),P=compile(S),C=test(S,P);
 assert(C.words===6&&C.T.F.length===1,"actual disequality carrier");
 function ps(){let a=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j)a.push([i,j,3-i-j]);return a}
 const M=C.T.F[0].C;let gauges=0;
 for(const a of ps())for(const b of ps()){
  let ok=true;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)for(let k=0;k<3;k++)for(let l=k+1;l<3;l++)if(Number.isFinite(M[a[i]][b[l]])&&Number.isFinite(M[a[j]][b[k]])&&(!Number.isFinite(M[a[i]][b[k]])||!Number.isFinite(M[a[j]][b[l]])))ok=false;
  if(ok)gauges++
 }
 assert(gauges===0,"actual disequality no order gauge");
 tests.push({kind:"disequality-negative",N:P.N,clouds:C.T.clouds.length,tags:C.T.tags.length,actualWords:C.words,allPhysicalRowChecks:C.rowsChecked,gauges})
}
return tests;

})();
console.log(JSON.stringify(result,null,2));

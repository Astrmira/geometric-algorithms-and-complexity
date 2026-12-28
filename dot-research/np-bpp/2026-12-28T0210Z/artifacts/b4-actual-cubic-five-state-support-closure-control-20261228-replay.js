const result=(function(){
const cutlib=(function(){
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

return {solveCut,mono};})();

"use strict";
const range=n=>Array.from({length:n},(_,j)=>j),bit=(x,j)=>(x>>j)&1,assert=(x,s)=>{if(!x)throw Error(s)};
let seed=0x3f1ba9d4;const rnd=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n};
const pairs=n=>range(n).flatMap(i=>range(n-i-1).map(k=>[i,i+k+1]));
const finite=Number.isFinite;
function torFrom(n,mask){const T=range(n).map(()=>Array(n).fill(false));pairs(n).forEach(([a,b],j)=>{T[a][b]=!bit(mask,j);T[b][a]=bit(mask,j)});return T}
const f=(T,a,b)=>a===b?a:T[a][b]?a:b;
const g=(T,a,b)=>a===b?a:T[a][b]?b:a;
const maj=(T,a,b,c)=>f(T,f(T,g(T,a,b),g(T,a,c)),g(T,b,c));
function scc(T){
 const n=T.length,R=T.map((r,i)=>r.map((v,j)=>v||i===j));
 for(let k=0;k<n;k++)for(let i=0;i<n;i++)if(R[i][k])for(let j=0;j<n;j++)R[i][j]||=R[k][j];
 const left=new Set(range(n)),C=[];
 while(left.size){const a=left.values().next().value,S=[...left].filter(b=>R[a][b]&&R[b][a]);for(const b of S)left.delete(b);C.push(S)}
 C.sort((a,b)=>T[a[0]][b[0]]?-1:1);assert(C.every((S,i)=>C.slice(i+1).every(B=>S.every(a=>B.every(b=>T[a][b])))),"SCC condensation order");
 return C
}
function constraints(C,P,Q){
 let E=[];
 for(let i=0;i<P.length;i++)for(let j=0;j<Q.length;j++){
  const [a,b]=P[i],[c,d]=Q[j],x=C[a][c],y=C[b][d],u=C[a][d],v=C[b][c],D=finite(x)&&finite(y),O=finite(u)&&finite(v);
  if(D&&!O)E.push([i,j,0]);else if(O&&!D)E.push([i,j,1]);else if(D&&O&&x+y!==u+v)E.push([i,j,x+y>u+v?1:0]);
 }
 return E
}
function xorAcquire(D,F){
 const P=D.map(pairs),off=[];let n=0;for(const p of P){off.push(n);n+=p.length}
 const E=range(n).map(()=>[]);
 for(const h of F)for(const [a,b,e] of constraints(h.C,P[h.i],P[h.j])){const u=off[h.i]+a,v=off[h.j]+b;E[u].push([v,e]);E[v].push([u,e])}
 const s=Array(n).fill(-1);for(let i=0;i<n;i++)if(s[i]<0){s[i]=0;const Q=[i];for(let k=0;k<Q.length;k++)for(const [u,e] of E[Q[k]]){const b=s[Q[k]]^e;if(s[u]<0){s[u]=b;Q.push(u)}else if(s[u]!==b)return null}}
 const T=D.map((d,i)=>torFrom(d,P[i].reduce((a,_,j)=>a|(s[off[i]+j]<<j),0)));
 assert(stpOK(T,F),"actual acquired STP rectangle witness");return T
}
function stpOK(T,F){
 return F.every(h=>{
  const P=pairs(h.C.length),Q=pairs(h.C[0].length);
  return constraints(h.C,P,Q).every(([i,j,e])=>((T[h.i][P[i][0]][P[i][1]]?0:1)^(T[h.j][Q[j][0]][Q[j][1]]?0:1))===e)
 })
}
function enumerate(D,fn){function rec(x){if(x.length===D.length){fn(x);return}for(let j=0;j<D[x.length];j++)rec([...x,j])}rec([])}
function brute(P){let opt=Infinity,words=[];enumerate(P.D,x=>{const c=P.U.reduce((s,u,i)=>s+u[x[i]],0)+P.F.reduce((s,h)=>s+h.C[x[h.i]][x[h.j]],0);if(finite(c)){words.push(x);opt=Math.min(opt,c)}});return {words,opt}}
function close(P,T){
 const m=P.D.length,act=P.D.map(d=>range(d)),R=range(m).map(()=>[]);
 for(let i=0;i<m;i++)for(let j=0;j<m;j++)if(i!==j)R[i][j]=range(P.D[i]).map(()=>range(P.D[j]).map(()=>true));
 for(const h of P.F)for(let a=0;a<P.D[h.i];a++)for(let b=0;b<P.D[h.j];b++)if(!finite(h.C[a][b]))R[h.i][h.j][a][b]=R[h.j][h.i][b][a]=false;
 let rounds=0,deleted=0,pairDeleted=0;
 while(true){
  let change=false;
  for(let i=0;i<m;i++){
   const A=act[i].filter(a=>finite(P.U[i][a])&&range(m).every(j=>j===i||act[j].some(b=>R[i][j][a][b])));
   if(A.length<act[i].length){deleted+=act[i].length-A.length;act[i]=A;change=true}
   if(!A.length)return {fail:true,rounds,deleted,pairDeleted};
  }
  for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)for(const a of act[i])for(const b of act[j])if(R[i][j][a][b]&&!range(m).every(k=>k===i||k===j||act[k].some(c=>R[i][k][a][c]&&R[j][k][b][c]))){
   R[i][j][a][b]=R[j][i][b][a]=false;change=true;pairDeleted++;
  }
  if(!change)break;rounds++;
 }
 // All pairs now exact candidate support; preserve original finite costs on original pair factors, otherwise zero.
 const D=act.map(A=>A.length),U=act.map((A,i)=>A.map(a=>P.U[i][a])),F=[],TT=act.map((A,i)=>A.map(a=>A.map(b=>T[i][a][b])));
 for(let i=0;i<m;i++)for(let j=i+1;j<m;j++){
  const old=P.F.find(h=>h.i===i&&h.j===j);
  F.push({i,j,C:act[i].map(a=>act[j].map(b=>R[i][j][a][b]?(old?old.C[a][b]:0):Infinity))})
 }
 assert(stpOK(TT,F),"STP preserved after hard closure");
 return {fail:false,D,U,F,act,TT,R,rounds,deleted,pairDeleted}
}
function transport(Q,allowLarger=false){
 const {D,F,TT:T}=Q,C=T.map(scc),nodes=[],where=C.map(S=>Array(S.flat().length));
 for(let i=0;i<C.length;i++)for(let j=0;j<C[i].length;j++){const S=C[i][j];if(S.length>3&&!allowLarger)return {large:true};if(S.length>1){let a=nodes.length;nodes.push({i,S,E:[]});for(const v of S)where[i][v]=a}}
 let identical=0,transported=0;
 const get=(i,j)=>i<j?F.find(h=>h.i===i&&h.j===j).C:range(D[i]).map(a=>range(D[j]).map(b=>F.find(h=>h.i===j&&h.j===i).C[b][a]));
 for(let a=0;a<nodes.length;a++){
  const {i,S}=nodes[a];
  for(let j=0;j<D.length;j++)if(j!==i){
   const M=get(i,j),L=S.map(v=>range(D[j]).filter(b=>finite(M[v][b])));
   assert(L.every(x=>x.length),"actual state supports");
   if(L.every(r=>r.join(",")===L[0].join(","))){
    identical++;
    for(const u of S)for(const v of S)for(const x of L[0])for(const y of L[0])if(M[u][x]+M[v][y]!==M[u][y]+M[v][x]){if(allowLarger)return {unsupported:true};assert(false,"cyclic identical supports modular costs")}
   }else{
    if(!(L.every(l=>l.length===1)&&new Set(L.flat()).size===S.length)){if(allowLarger)return {unsupported:true};assert(false,"disjoint supports singleton in cyclic neighbor")}
    const v=where[j][L[0][0]];if(!(v!==undefined&&nodes[v].S.length===S.length&&L.every(l=>where[j][l[0]]===v))){if(allowLarger)return {unsupported:true};assert(false,"one transported triangle")}
    for(let k=0;k<S.length;k++){if(range(D[i]).filter(u=>finite(M[u][L[k][0]])).join(",")!==String(S[k])){if(allowLarger)return {unsupported:true};assert(false,"reverse true singleton support")}}
    const map=new Map(S.map((u,k)=>[u,L[k][0]]));nodes[a].E.push([v,map]);transported++;
   }
  }
 }
 const O=Array(nodes.length);
 for(let a=0;a<nodes.length;a++)if(!O[a]){
  O[a]=nodes[a].S.slice();const Q=[a];
  for(let k=0;k<Q.length;k++)for(const [j,map] of nodes[Q[k]].E){
   const order=O[Q[k]].map(v=>map.get(v));
   if(!O[j]){O[j]=order;Q.push(j)}else assert(O[j].join(",")===order.join(","),"true-support transport holonomy identity")
  }
 }
 const out=C.map((S,i)=>S.flatMap(U=>U.length===1?U:O[where[i][U[0]]]));
 assert(F.every(h=>cutlib.mono(h.C,out[h.i],out[h.j])),"actual acquired chain reorder");
 return {large:false,O:out,cyclic:nodes.length,identical,transported}
}

function shuffle(a){for(let j=a.length-1;j>0;j--){const k=rnd(j+1);[a[j],a[k]]=[a[k],a[j]]}return a}
const pairKey=(a,b)=>a<b?a+","+b:b+","+a;
function makeSource5(m,edges,bad){
 const rows=[],owner=[],tags=[];
 const alloc=i=>{owner.push(i);return owner.length-1};
 for(let i=0;i<m;i++){
  const u=range(5).map(()=>alloc(i)),t=range(3).map(()=>alloc(i)),v=range(3).map(()=>alloc(i)),p=alloc(i),f=alloc(i),g=alloc(i),h=alloc(i);
  tags.push({u,t,v,p,f,g,h});
  rows.push([p,f,g],[p,g,h],[p,h,f],[t[0],v[0],f],[t[1],v[1],g],[t[2],v[2],h]);
  for(const a of [[u[0],u[1],v[0]],[t[0],u[2],v[1]],[u[3],u[4],v[2]]])rows.push([...a],[...a]);
  for(let k=0;k<3;k++)rows.push([t[1],t[2],f]);
 }
 const allowed=(k,x,y)=>x<3&&y<3&&(x+(bad&&k===0?1:0))%3===y||x>=3&&y>=3&&x<=y;
 for(let k=0;k<edges.length;k++){
  const [a,b]=edges[k];
  for(let x=0;x<5;x++)for(let y=0;y<5;y++)if(!allowed(k,x,y))rows.push([tags[a].u[x],tags[b].u[y],alloc(a)]);
 }
 assert(rows.length===15*m+19*edges.length,"logical count");
 return {rows,owner,tags,bad,edges,m,allowed}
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

function parse5(R,N){
 const deg=Array(N).fill(0),pairs2=new Map(),distinct=new Set();
 for(let i=0;i<R.length;i++){
  const r=R[i];assert(r.length===3&&new Set(r).size===3,"physical proper rows");
  const key=[...r].sort((a,b)=>a-b).join(",");assert(!distinct.has(key),"physical simple rows");distinct.add(key);
  for(const v of r)deg[v]++;
  for(let a=0;a<3;a++)for(let b=a+1;b<3;b++){const k=pairKey(r[a],r[b]);if(!pairs2.has(k))pairs2.set(k,[]);pairs2.get(k).push(i)}
 }
 assert(R.length===N&&deg.every(d=>d===3),"actual cubic");
 const parent=range(N),find=v=>parent[v]===v?v:parent[v]=find(parent[v]),un=(a,b)=>{parent[find(a)]=find(b)};
 const intern=new Set(),cloudRows=new Set(),clouds=[];
 for(const [key,L] of pairs2)if(L.length>=2){
  assert(L.length===3,"repeated pair true3");
  const [a,b]=key.split(",").map(Number),terminals=L.map(i=>R[i].find(v=>v!==a&&v!==b));
  assert(!intern.has(a)&&!intern.has(b)&&new Set(terminals).size===3,"private pair");
  for(const i of L){assert(!cloudRows.has(i),"disjoint cloud rows");cloudRows.add(i)}
  intern.add(a);intern.add(b);terminals.forEach(x=>un(terminals[0],x));clouds.push({a,b,terminals})
 }
 assert(clouds.every(c=>c.terminals.every(v=>!intern.has(v))),"valid terminals");
 const tab=new Map();
 for(let i=0;i<R.length;i++)if(!cloudRows.has(i)){
  assert(R[i].every(v=>!intern.has(v)),"payload");
  const a=R[i].map(find).sort((a,b)=>a-b);assert(new Set(a).size===3,"proper quotient row");
  const k=a.join(",");if(!tab.has(k))tab.set(k,{a,rows:[]});tab.get(k).rows.push(i)
 }
 const T=[...tab.values()],rootTags=T.filter(t=>t.rows.length===9),addTags=T.filter(t=>t.rows.length===6),normal=T.filter(t=>t.rows.length===3);
 assert(rootTags.length+addTags.length+normal.length===T.length&&rootTags.length>0,"actual row tags");
 const fixed=new Map(),by=new Map();
 function pin(v,b){assert(!fixed.has(v)||fixed.get(v)===b,"force consistency");fixed.set(v,b)}
 for(const t of normal)for(const p of t.a){if(!by.has(p))by.set(p,[]);by.get(p).push(t.a.filter(v=>v!==p))}
 for(const [p,L] of by){
  const has=new Set(L.map(([a,b])=>pairKey(a,b))),J=[...new Set(L.flat())];
  for(let i=0;i<J.length;i++)for(let j=i+1;j<J.length;j++)for(let k=j+1;k<J.length;k++){
   const [a,b,c]=[J[i],J[j],J[k]];
   if(has.has(pairKey(a,b))&&has.has(pairKey(a,c))&&has.has(pairKey(b,c))){pin(p,1);pin(a,0);pin(b,0);pin(c,0)}
  }
 }
 const comp=new Map(),remain=[];
 for(const t of normal){
  const K=t.a.filter(v=>fixed.has(v)),V=t.a.filter(v=>!fixed.has(v));
  if(V.length===0){assert(K.reduce((s,v)=>s+fixed.get(v),0)===1,"exact force");continue}
  if(V.length===2&&K.length===1&&fixed.get(K[0])===0){
   const [a,b]=V;assert(!comp.has(a)&&!comp.has(b),"unique complement pair");comp.set(a,b);comp.set(b,a);continue
  }
  assert(V.length===3,"normal slack rows");remain.push(V)
 }
 const used=new Set(),doneAdd=new Set(),cat=new Map(),groups=[],order=[];
 for(const A of addTags)assert(A.a.every(v=>!fixed.has(v)),"actual nonconstant addition tag");
 function walk(t,i,leaves,updates){
  assert(!used.has(t)&&!fixed.has(t),"unique tree node");used.add(t);
  if(!comp.has(t)){const k=leaves.length;leaves.push(t);cat.set(t,[i,k]);return}
  const c=comp.get(t);assert(!used.has(c),"unused complement output");used.add(c);
  const a=addTags.filter(A=>A.a.includes(c));assert(a.length===1&&!doneAdd.has(a[0]),"unique actual addition row");doneAdd.add(a[0]);
  const J=a[0].a.filter(v=>v!==c);for(const v of J)walk(v,i,leaves,updates);
  updates.push({t,c,J});
 }
 for(const r of rootTags){
  const K=r.a.filter(v=>fixed.has(v)),V=r.a.filter(v=>!fixed.has(v));
  assert(K.length===1&&fixed.get(K[0])===0&&V.length===2,"root tag exact");
  const leaves=[],updates=[],i=groups.length;for(const t of V)walk(t,i,leaves,updates);
  assert(leaves.length===5&&updates.length===3,"recovered five-state tree");groups.push({leaves,updates,roots:V})
 }
 assert(doneAdd.size===addTags.length&&[...comp.keys()].every(v=>used.has(v)),"consume all addition/complement rows");
 const slack=new Map(),fac=new Map();
 for(const row of remain){
  const A=row.filter(v=>cat.has(v)),v=row.find(v=>!cat.has(v));assert(A.length===2&&v!==undefined&&!used.has(v)&&!slack.has(v),"actual private pair slack");
  const p=cat.get(A[0]),q=cat.get(A[1]);assert(p[0]!==q[0],"distinct state tree groups");
  const [a,b]=p[0]<q[0]?[p,q]:[q,p],k=pairKey(a[0],b[0]);if(!fac.has(k))fac.set(k,{i:a[0],j:b[0],C:range(5).map(()=>range(5).map(()=>0))});fac.get(k).C[a[1]][b[1]]=Infinity;
  slack.set(v,[a,b])
 }
 assert(T.flatMap(t=>t.a).every(v=>used.has(v)||fixed.has(v)||slack.has(v)),"all actual logical variables covered");
 function backfill(x){
  const val=new Map(fixed);
  for(const [v,[i,k]] of cat)val.set(v,Number(x[i]===k));
  for(const g of groups){
   for(const a of g.updates){const z=a.J.reduce((s,v)=>s+val.get(v),0);assert(z===0||z===1,"actual addition");val.set(a.t,z);val.set(a.c,1-z)}
   assert(g.roots.reduce((s,v)=>s+val.get(v),0)===1,"actual root sum")
  }
  for(const [v,[a,b]] of slack){const z=1-Number(x[a[0]]===a[1])-Number(x[b[0]]===b[1]);if(z<0)return null;val.set(v,z)}
  const y=Array(N).fill(-1);for(let v=0;v<N;v++)if(!intern.has(v))y[v]=val.get(find(v));
  for(const a of clouds){const x=y[a.terminals[0]];assert(a.terminals.every(v=>y[v]===x),"actual equal clone");y[a.a]=1-x;y[a.b]=0}
  assert(y.every(v=>v===0||v===1)&&R.every(r=>r.reduce((s,v)=>s+y[v],0)===1)&&y.reduce((s,v)=>s+v,0)===N/3,"actual all rows+size");return y
 }
 return {groups,F:[...fac.values()],backfill,clouds,logicalRows:T.length,rootTags:rootTags.length,addTags:addTags.length}
}
const controls=[];
for(let r=2;r<=4;r++)for(const bad of [false,true]){
 const m=2*r,E=[];for(let a=0;a<r;a++)for(const b of [a,(a+1)%r])if(!E.some(e=>e[0]===a&&e[1]===r+b))E.push([a,r+b]);
 const S=makeSource5(m,E,bad),P=compile(S),T=parse5(P.rows,P.N);
 assert(T.groups.length===m&&P.N===21*S.rows.length&&T.rootTags===m&&T.addTags===3*m,"actual recovered size");
 const recToOld=T.groups.map(g=>{const V=g.leaves.map(v=>P.lv[v]),i=S.tags.findIndex(t=>t.u.includes(V[0]));assert(i>=0&&V.every(v=>S.tags[i].u.includes(v)),"independent source tree leaf match");return {i,cols:V.map(v=>S.tags[i].u.indexOf(v))}});
 const toRec=x=>recToOld.map(t=>t.cols.indexOf(x[t.i])),good=x=>E.every(([a,b],k)=>S.allowed(k,x[a],x[b]));
 const model={D:range(m).map(()=>5),U:T.groups.map(g=>g.leaves.map(v=>v%7-3)),F:T.F},tor=xorAcquire(model.D,model.F);
 assert(tor,"raw acquired STP");
 let sourceWords=0,opt=Infinity,checks=0;
 enumerate(range(m).map(()=>5),x=>{
  const y=toRec(x),ok=T.F.every(h=>finite(h.C[y[h.i]][y[h.j]]));assert(ok===good(x),"exact raw pair quotient");
  if(ok){sourceWords++;assert(T.backfill(y),"physical legal backfill");checks+=P.N;opt=Math.min(opt,model.U.reduce((s,u,i)=>s+u[y[i]],0))}
 });
 const Q=close(model,tor);assert(!Q.fail&&Q.act.every((A,i)=>A.length===(bad?2:5)&&(!bad||A.every(a=>recToOld[i].cols[a]>=3))),"exact true inner state deletion");
 const R=transport(Q,true);
 assert(!R.large&&!R.unsupported,"verified transport from parsed actual STP");
 const got=cutlib.solveCut(Q.D,Q.U,Q.F,R.O),x=got.x.map((v,i)=>Q.act[i][v]),w=T.backfill(x);
 assert(got.opt===opt&&w&&T.groups.reduce((s,g)=>s+g.leaves.reduce((z,v)=>z+(v%7-3)*w[v],0),0)===opt,"physical exact objective");
 checks+=P.N;

 let cuts=0,syndromes=0,stateProfiles=0;
 if(bad){
  for(let cut=0;cut<(1<<m);cut++){
   const sz=range(m).filter(i=>bit(cut,i)).length;if(3*sz<m||3*sz>2*m)continue;
   const cross=E.filter(([a,b])=>bit(cut,a)!==bit(cut,b)),used=new Set(),K=[];
   for(const e of cross)if(e.every(v=>!used.has(v))&&!E.some(([a,b])=>e.includes(a)&&used.has(b)||e.includes(b)&&used.has(a))){K.push(e);e.forEach(v=>used.add(v))}
   if(!K.length)continue;cuts++;
   const designated=K.map(([a,b])=>{
    const j=S.rows.findIndex(row=>row.includes(S.tags[a].u[4])&&row.includes(S.tags[b].u[3]));
    assert(j>=0,"actual forbidden outer row");
    return P.payload.find(p=>p.source===j&&p.copy===0).row
   });
   const seen=new Set();
   for(let z=0;z<(1<<K.length);z++){
    const x=range(m).map(()=>3);for(let j=0;j<K.length;j++)if(bit(z,j))x[K[j][1]]=4;
    assert(good(x),"outer head flips legal");const w=T.backfill(toRec(x));
    seen.add(designated.map(row=>row.reduce((s,v)=>s^(bit(cut,P.owner[v])?w[v]:0),0)).join(""));
   }
   assert(seen.size===2**K.length,"distinct actual raw partial syndromes");syndromes+=seen.size;
   for(const side of [cut,((1<<m)-1)^cut]){
    const A=K.filter(e=>bit(side,e[0])),B=K.filter(e=>!bit(side,e[0])),tail=A.length>=B.length,L=tail?A:B;
    const seen2=new Set();
    for(let z=0;z<(1<<L.length);z++){
     const x=range(m).map(i=>i<r?3:4);
     for(let j=0;j<L.length;j++)if(bit(z,j))x[L[j][tail?0:1]]=tail?4:3;
     assert(good(x)&&T.backfill(toRec(x)),"actual profile extendible");
     let p="";for(let j=0;j<L.length;j++){let y=x.slice();y[L[j][tail?1:0]]=tail?3:4;const ok=good(y);assert(ok===!bit(z,j),"outer profile distinction");p+=Number(ok)}
     seen2.add(p);
    }
    assert(seen2.size===2**L.length,"outer profile exact distinct");stateProfiles+=seen2.size;
   }
  }
 }

 controls.push({r,bad,N:P.N,clouds:T.clouds.length,rootTags:T.rootTags,additionTags:T.addTags,semanticWords:sourceWords,actualRowsChecked:checks,initialStates:5*m,finalStates:Q.act.reduce((s,A)=>s+A.length,0),pathDeletedPairs:Q.pairDeleted,cyclicSCCs:R.cyclic,actualOpt:opt,cuts,syndromes,stateProfiles});
}
return controls;

})();
console.log(JSON.stringify(result,null,2));

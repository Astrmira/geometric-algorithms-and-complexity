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
const stats={majorityTournaments:0,majorityTriples:0,patternMasks:0,patternSTP:0,patternIdentical:0,patternDisjoint:0,patternDisjointLarge:0,costCycleChecks:0,
 cases:0,xorNo:0,closureNo:0,closurePairChecks:0,actualStatesDeleted:0,actualPairsDeleted:0,closureRounds:0,largeSCC:0,transportSuccess:0,cyclicSCCs:0,identicalChecks:0,transportLinks:0,exactMinCuts:0};
for(let n=2;n<=5;n++)for(let mask=0;mask<(1<<pairs(n).length);mask++){
 const T=torFrom(n,mask);stats.majorityTournaments++;
 for(let a=0;a<n;a++)for(let b=0;b<n;b++)for(let c=0;c<n;c++){
  const m=maj(T,a,b,c);assert([a,b,c].includes(m),"conservative majority term");
  if(a===b||a===c)assert(m===a,"majority a");if(b===c)assert(m===b,"majority b");stats.majorityTriples++
 }
}
const TC=torFrom(3,2);assert(scc(TC).length===1,"fixed cyclic triangle");
for(let d=2;d<=5;d++)for(let mask=0;mask<(1<<(3*d));mask++){
 const C=range(3).map(i=>range(d).map(j=>bit(mask,i*d+j)?0:Infinity));
 if(!C.every(r=>r.some(finite))||!range(d).every(j=>C.some(r=>finite(r[j]))))continue;
 stats.patternMasks++;
 const P=pairs(3),Q=pairs(d),need=Array(Q.length).fill(-1);let bad=false;
 for(const [i,j,e] of constraints(C,P,Q)){
  const v=(TC[P[i][0]][P[i][1]]?0:1)^e;
  if(need[j]>=0&&need[j]!==v)bad=true;need[j]=v;
 }
 if(bad)continue;stats.patternSTP++;
 const L=C.map(r=>range(d).filter(j=>finite(r[j]))),identical=L.every(s=>s.join(",")===L[0].join(","));
 if(identical)stats.patternIdentical++;
 else{
  assert(new Set(L.flat()).size===L.flat().length,"arbitrary neighbor cyclic support dichotomy");stats.patternDisjoint++;
  // All arbitrary free comparisons filled by zero; prescribed comparisons alone give every transported triangle.
  const T=torFrom(d,need.reduce((s,b,j)=>s|((b===1?1:0)<<j),0));
  for(const a of L[0])for(const b of L[1])for(const c of L[2])assert(T[a][b]&&T[b][c]&&T[c][a],"all partner triples cyclic");
  const S=scc(T).find(S=>S.includes(L[0][0]));assert(L.flat().every(x=>S.includes(x)),"entire disjoint union one SCC");
  if(L.flat().length>3)stats.patternDisjointLarge++;
 }
}
for(let mask=0;mask<3**6;mask++){
 let t=mask;const C=range(3).map(()=>range(2).map(()=>{const a=t%3-1;t=Math.floor(t/3);return a}));
 for(let q=0;q<2;q++)if(stpOK([TC,torFrom(2,q)],[{i:0,j:1,C}])){
  assert(C.every(r=>r[1]-r[0]===C[0][1]-C[0][0]),"cyclic finite gap cancellation");stats.costCycleChecks++
 }
}
function closureFromRandom(T1,T2){
 const n=T1.length,m=T2.length,S=new Set();
 for(let a=0;a<n;a++)for(let b=0;b<m;b++)if(rnd(3)===0)S.add(a*m+b);
 let change=true;while(change){change=false;for(const z of [...S])for(const w of [...S]){
  const a=Math.floor(z/m),b=z%m,c=Math.floor(w/m),d=w%m;
  for(const x of [f(T1,a,c)*m+f(T2,b,d),g(T1,a,c)*m+g(T2,b,d)])if(!S.has(x)){S.add(x);change=true}
 }}
 const u=range(n).map(()=>rnd(5)-2),v=range(m).map(()=>rnd(5)-2);
 return range(n).map(a=>range(m).map(b=>S.has(a*m+b)?u[a]+v[b]:Infinity))
}
for(let it=0;it<400;it++){
 const m=3+rnd(3),D=range(m).map(()=>2+rnd(4)),TT=D.map(d=>torFrom(d,rnd(1<<pairs(d).length))),U=D.map(d=>range(d).map(()=>rnd(7)-3)),F=[];
 for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)if(rnd(3)>0){
  let C=closureFromRandom(TT[i],TT[j]);if(it%8===0&&rnd(3)===0)C=C.map(r=>r.map(v=>rnd(4)===0?Infinity:v));
  F.push({i,j,C})
 }
 const P={D,U,F},orig=brute(P),T=xorAcquire(D,F);stats.cases++;
 if(!T){stats.xorNo++;continue}
 const Q=close(P,T);stats.actualStatesDeleted+=Q.deleted;stats.actualPairsDeleted+=Q.pairDeleted;stats.closureRounds+=Q.rounds;
 if(Q.fail){assert(!orig.words.length,"false support closure NO");stats.closureNo++;continue}
 for(let i=0;i<m;i++)for(let a=0;a<D[i];a++)assert(Q.act[i].includes(a)===orig.words.some(x=>x[i]===a),"exact true unary support");
 for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)for(let a=0;a<D[i];a++)for(let b=0;b<D[j];b++){
  const got=Q.act[i].includes(a)&&Q.act[j].includes(b)&&Q.R[i][j][a][b],want=orig.words.some(x=>x[i]===a&&x[j]===b);
  assert(got===want,"exact true pair support");stats.closurePairChecks++
 }
 const R=transport(Q);if(R.large){stats.largeSCC++;continue}
 stats.transportSuccess++;stats.cyclicSCCs+=R.cyclic;stats.identicalChecks+=R.identical;stats.transportLinks+=R.transported;
 const got=cutlib.solveCut(Q.D,Q.U,Q.F,R.O);assert(got.opt===orig.opt,"exact tournament transport mincut");stats.exactMinCuts++
}
function gainModel(m,edges,bad){
 const D=range(m).map(()=>5),U=D.map((d,i)=>range(d).map(j=>(3*i+2*j)%7-3)),F=[];
 for(let k=0;k<edges.length;k++){
  const [a,b]=edges[k],s=(bad&&k===0)?1:0,C=range(5).map(x=>range(5).map(y=>x<3&&y<3&&(x+s)%3===y||x>=3&&y>=3&&x<=y?0:Infinity));
  F.push({i:a,j:b,C})
 }
 return {D,U,F}
}
function certifiedCyclic(D){return D.map(()=>{const T=torFrom(5,0);T[0][2]=false;T[2][0]=true;return T})}
const strict=[];
for(let r=2;r<=4;r++)for(const bad of [false,true]){
 const m=2*r,E=[];for(let a=0;a<r;a++)for(const b of [a,(a+1)%r])if(!E.some(e=>e[0]===a&&e[1]===r+b))E.push([a,r+b]);
 const P=gainModel(m,E,bad),orig=brute(P),T=xorAcquire(P.D,P.F);assert(T,"gain actual XOR");
 const Q=close(P,T);assert(!Q.fail&&Q.act.every(A=>A.length===(bad?2:5)),"gain exact state pruning");
 if(bad){
  assert(Q.act.every(A=>A.join(",")==="3,4"),"remove exactly inner");
  const CP=[[0,1],[1,2],[2,0],[1,0],[2,1],[0,2]],pos=p=>p.map((a,i)=>p.indexOf(i));let gauges=0;
  enumerate(range(m).map(()=>6),z=>{
   const O=z.map(j=>CP[j]);
   if(E.every(([a,b],k)=>range(3).every(i=>(O[a][i]+(k===0?1:0))%3===O[b][i])))gauges++
  });
  assert(gauges===0,"nontrivial holonomy no inner chain order");
 }
 // Supplied cyclic STP used independently to exercise nontrivial transport on the consistent case.
 const Tc=certifiedCyclic(P.D);assert(stpOK(Tc,P.F),"certified cyclic control");
 const V=close(P,Tc),R=transport(V);assert(!R.large&&R.cyclic===(bad?0:m),"certified cycles transported");
 const mined=cutlib.solveCut(V.D,V.U,V.F,R.O);assert(mined.opt===orig.opt,"gain control exact mincut");
 const automatic=transport(Q);assert(!automatic.large&&cutlib.solveCut(Q.D,Q.U,Q.F,automatic.O).opt===orig.opt,"automatic gain exact");
 strict.push({r,bad,m,words:orig.words.length,deleted:Q.deleted,pairDeleted:Q.pairDeleted,cyclicCertified:R.cyclic,linksCertified:R.transported,opt:orig.opt});
}

const extra={};
{
 const D=[5,5,5],U=D.map(d=>range(d).map(j=>j%3-1)),F=[];
 for(const [i,j] of [[0,1],[1,2],[0,2]]){
  const C=range(5).map(a=>range(5).map(b=>Math.abs(Math.max(a-2,0)-Math.max(b-2,0))+(a%2)-(b%3)));
  F.push({i,j,C});
 }
 const P={D,U,F},T=certifiedCyclic(D);assert(stpOK(T,F),"cyclic SCC identical support valued");
 const Q=close(P,T),R=transport(Q),got=cutlib.solveCut(Q.D,Q.U,Q.F,R.O);
 assert(R.cyclic===3&&R.identical===6&&got.opt===brute(P).opt,"cyclic identical support exact reorder");
 extra.identical={cyclic:R.cyclic,identical:R.identical,opt:got.opt};
}
{
 const m=4,D=range(m).map(()=>7),U=D.map(d=>range(d).map(j=>j%3-1)),F=[];
 for(const [i,j] of [[0,2],[0,3],[1,2],[1,3]])F.push({i,j,C:range(7).map(a=>range(7).map(b=>a<5&&b===a||a>=5&&b>=5&&a<=b?0:Infinity))});
 const T=D.map(()=>{const t=torFrom(7,0);for(let a=0;a<5;a++)for(let b=0;b<5;b++)if(a!==b)t[a][b]=((b-a+5)%5)<=2;return t});
 const P={D,U,F},Q=close(P,T),R=transport(Q,true);assert(stpOK(T,F)&&!R.unsupported&&R.cyclic===4,"verified larger SCC transport");
 const got=cutlib.solveCut(Q.D,Q.U,Q.F,R.O);assert(got.opt===brute(P).opt,"exact larger SCC criterion");
 extra.larger={cyclic:R.cyclic,links:R.transported,opt:got.opt};
}
{
 const D=[3,6],U=[range(3).map(()=>0),range(6).map(()=>0)],F=[{i:0,j:1,C:range(3).map(a=>range(6).map(b=>Math.floor(b/2)===a?0:Infinity))}];
 const T0=TC,T1=torFrom(6,0);
 for(let a=0;a<6;a++)for(let b=0;b<6;b++)if(Math.floor(a/2)!==Math.floor(b/2))T1[a][b]=TC[Math.floor(a/2)][Math.floor(b/2)];
 const P={D,U,F},T=[T0,T1];assert(stpOK(T,F),"blown-up triangle module transport");
 const Q=close(P,T),R=transport(Q,true);assert(R.unsupported&&cutlib.mono(F[0].C,[0,1,2],[0,1,2,3,4,5]),"simple transport test strict limitation");
 extra.module={words:brute(P).words.length,simpleTransport:false,chainGauge:true};
}
return {stats,strict,extra};

})();
console.log(JSON.stringify(result,null,2));

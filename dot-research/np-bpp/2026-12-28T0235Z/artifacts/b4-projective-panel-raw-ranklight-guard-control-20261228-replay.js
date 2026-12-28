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

return {gauge,solveCut};})();

"use strict";
const range=n=>Array.from({length:n},(_,j)=>j),assert=(x,s)=>{if(!x)throw Error(s)};
const bit=(x,j)=>(x>>BigInt(j))&1n;
const pop=x=>{let k=0;while(x){x&=x-1n;k++}return k};
const dot=(a,b)=>pop(a&b)&1;
const sort=(a,b)=>a<b?-1:a>b?1:0,key=A=>A.map(String).join(","),uniq=A=>[...new Set(A.map(String))].map(BigInt).sort(sort);
let seed=0x84b79f31;const rnd=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n};
function shuffle(a){for(let j=a.length-1;j>0;j--){const k=rnd(j+1);[a[j],a[k]]=[a[k],a[j]]}return a}
function linearBasis(V){
 const B=[],piv=new Map();
 function add(v){let x=v,rep=1n<<BigInt(B.length);while(x){const k=x.toString(2).length-1;if(piv.has(k)){const p=piv.get(k);x^=p.x;rep^=p.rep}else{B.push(v);piv.set(k,{x,rep});return true}}return false}
 for(const v of V)add(v);
 function express(v){let x=v,rep=0n;while(x){const k=x.toString(2).length-1,p=piv.get(k);if(!p)return null;x^=p.x;rep^=p.rep}return rep}
 return {B,piv,add,express}
}
function span(V){let S=[0n];for(const v of linearBasis(V).B)S=[...S,...S.map(x=>x^v)];return S.sort(sort)}
let geom={ambientPartitions:0,distinctRank3:0,fullSupport2:0,spanningMoreThan2:0,sparseActualPlaneTests:0,mixedPlaneSubsetChecks:0,threshold4Forbidden:0};
for(const sizes of [[1,1,1],[2,1,1],[2,2,1],[3,1,1],[2,2,2],[3,3],[3,2,1],[2,1,1,1,1],[1,1,1,1,1,1]]){
 let masks=[],n=0;for(const d of sizes){masks.push(((1n<<BigInt(d))-1n)<<BigInt(n));n+=d}
 const ground=range(1<<n).map(BigInt).slice(1),spaces=new Map();
 for(let i=0;i<ground.length;i++)for(let j=i+1;j<ground.length;j++)for(let k=j+1;k<ground.length;k++){
  const W=span([ground[i],ground[j],ground[k]]).slice(1);if(W.length===7)spaces.set(key(W),W)
 }
 const supp=x=>masks.map((m,i)=>x&m?i:-1).filter(i=>i>=0);
 geom.ambientPartitions++;
 for(const W of spaces.values()){
  geom.distinctRank3++;
  const active=new Set(W.flatMap(supp));
  if(W.every(x=>supp(x).length<=2)){geom.fullSupport2++;assert(active.size<=2,"full rank3 support lemma")}
  const planes=new Map();for(let a=0;a<7;a++)for(let b=a+1;b<7;b++){const P=uniq([W[a],W[b],W[a]^W[b]]);planes.set(key(P),P)}
  const pairSupported=[...planes.values()].filter(P=>new Set(P.flatMap(supp)).size<=2);
  if(active.size>=3){geom.spanningMoreThan2++;assert(pairSupported.length<=3,"sparse 3+ active factors");geom.sparseActualPlaneTests++}
  if(active.size===2){
   const types=pairSupported.flatMap(P=>{
    const s=P.map(supp),u=new Set(s.flat());
    if(u.size===1)return [{P,kind:"internal"}];
    if(s.filter(x=>x.length===1).length===2&&s.filter(x=>x.length===2).length===1){
     const x=P[s.findIndex(x=>x.length===2)],ids=supp(x);return [{P,kind:"cross",parts:ids.map(i=>String(x&masks[i]))}]
    }return []
   });
   for(let I=0;I<(1<<types.length);I++){
    const chosen=types.filter((_,j)=>(I>>j)&1),cross=chosen.filter(x=>x.kind==="cross");
    if([0,1].some(q=>[...new Set(cross.map(x=>x.parts[q]))].some(v=>cross.filter(x=>x.parts[q]===v).length>=3)))continue;
    geom.mixedPlaneSubsetChecks++;assert(chosen.length<=3,"sparse mixed 2 factor threshold4");geom.threshold4Forbidden++;
   }
  }
 }
}
function makeSource(m,E,sparse,kind="order"){
 const rows=[],owner=[],groups=[];
 const alloc=i=>{owner.push(i);return owner.length-1};
 const L=range(8).slice(1).filter(l=>!sparse||l!==4),ts=sparse?[4,5,6,7]:[3,5,6,7],cats=sparse?[2,1,3]:[6,5,3];
 for(let i=0;i<m;i++){
  const map=new Map(L.map(l=>[l,alloc(i)]));groups.push({map,cats:cats.map(l=>map.get(l))});
  for(const t of ts){const row=L.filter(l=>!(dot(BigInt(l),BigInt(t)))).map(l=>map.get(l));assert(row.length===3,"actual Fano row");rows.push(row)}
 }
 for(const [a,b] of E)for(let j=0;j<3;j++)for(let k=0;k<3;k++)if(kind==="order"?j>k:j===k)rows.push([groups[a].cats[j],groups[b].cats[k],alloc(a)]);
 return {rows,owner,groups,m,E,sparse,kind}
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

function actualNormals(P){
 const n=P.N,R=P.rows.map(r=>r.reduce((s,v)=>s|(1n<<BigInt(v)),0n)),A=R.slice(),piv=[];let k=0;
 for(let j=0;j<n;j++){
  let h=A.findIndex((a,i)=>i>=k&&bit(a,j));if(h<0)continue;
  [A[h],A[k]]=[A[k],A[h]];for(let i=0;i<A.length;i++)if(i!==k&&bit(A[i],j))A[i]^=A[k];
  piv.push(j);k++;
 }
 const free=range(n).filter(j=>!piv.includes(j)),norm=Array(n).fill(0n);
 for(let i=0;i<free.length;i++){const v=1n<<BigInt(i);norm[free[i]]=v;for(let j=0;j<piv.length;j++)if(bit(A[j],free[i]))norm[piv[j]]|=v}
 assert(P.rows.every(r=>r.reduce((s,v)=>s^norm[v],0n)===0n),"actual homogeneous normal readouts");
 return {norm,d:free.length,rank:k}
}
function stabWeight(norm){
 const L=uniq(norm),set=new Set(L.map(String)),w=new Map();for(const x of norm)w.set(String(x),(w.get(String(x))||0)+1);
 const anchor=L[0],H=L.map(x=>x^anchor).filter(h=>L.every(x=>set.has(String(x^h)))),HB=linearBasis(H).B;
 assert(H.length===2**HB.length,"stab additive subspace");
 const B=linearBasis(HB),piv=B.piv;
 function reduce(x){let rep=0n;for(const [k,p] of [...piv.entries()].sort((a,b)=>b[0]-a[0]))if(bit(x,k)){x^=p.x;rep^=p.rep}return {x,rep}}
 const e=HB.length;if(e>12)return {e,pass:false,cap:true};
 const cos=new Map();
 for(const [x,freq] of w){const {x:y,rep}=reduce(BigInt(x)),k=String(y);if(!cos.has(k))cos.set(k,Array(1<<e).fill(0));cos.get(k)[Number(rep)]=freq}
 let minLower=Infinity,lowers=[];
 for(let c=1;c<(1<<e);c++){
  const z=[...cos.values()].reduce((s,A)=>{let l=0,r=0;for(let j=0;j<A.length;j++)if(dot(BigInt(j),BigInt(c)))r+=A[j];else l+=A[j];return s+Math.min(l,r)},0);
  lowers.push(z);minLower=Math.min(minLower,z)
 }
 return {e,pass:e===0||3*minLower>norm.length,minLower:e?minLower:null,lowers,quotient:norm.map(x=>reduce(x).x)}
}
function actualPlanes(norm,rows){
 const M=new Map();
 for(const row of rows){const P=row.map(v=>norm[v]).sort(sort);assert(P[0]&&P[0]!==P[1]&&P[1]!==P[2]&&(P[0]^P[1]^P[2])===0n,"actual distinct plane");M.set(key(P),P)}
 return [...M.values()]
}
function panelAcquire(norm,planes){
 const freq=new Map();for(const P of planes)for(const x of P)freq.set(String(x),(freq.get(String(x))||0)+1);
 const peel=[],logical=[];
 for(const P of planes){const priv=P.filter(x=>freq.get(String(x))===1);if(priv.length===2)peel.push({a:priv[0],b:priv[1],l:P.find(x=>!priv.includes(x))});else logical.push(P)}
 const removed=new Set(peel.flatMap(p=>[String(p.a),String(p.b)])),L=uniq(norm.filter(x=>!removed.has(String(x))));
 const LB=linearBasis(L),logicRank=LB.B.length;
 for(const p of peel){assert(!LB.express(p.a)&&!LB.express(p.b),"private pair outside logical span");assert(LB.express(p.l)!==null,"logical terminal")}
 const full=linearBasis(LB.B);for(const p of peel)assert(full.add(p.a),"outside quotient independent");assert(full.B.length===linearBasis(norm).B.length,"all private quotient spans");
 const set=new Set(L.map(String)),candidates=new Map(),fullPanels=new Map();
 for(let i=0;i<logical.length;i++)for(let j=i+1;j<logical.length;j++)if(logical[i].some(x=>logical[j].includes(x))){
  const A=span([...logical[i],...logical[j]]).slice(1);assert(A.length===7,"rank3");
  candidates.set(key(A),A)
 }
 for(const A of candidates.values())if(A.every(x=>set.has(String(x))))fullPanels.set(key(A),A);
 const qual=[...candidates.values()].filter(A=>logical.filter(P=>P.every(x=>A.includes(x))).length>=4);
 const QB=linearBasis([]),groups=[];
 for(const A of qual){const B=linearBasis(A).B;for(const v of B)assert(QB.add(v),"rank3 qualifying spaces disjoint");groups.push(B)}
 assert(QB.B.length===logicRank,"panels span actual logical chart");
 const groupSupport=v=>{const r=QB.express(v);assert(r!==null,"logical represented");return groups.map((_,i)=>i).filter(i=>((r>>BigInt(3*i))&7n)!==0n)};
 const unary=groups.map(()=>[]),binary=new Map();
 const val=(v,ys)=>{const a=QB.express(v);return 1^dot(a,ys.reduce((s,y,i)=>s|(BigInt(y)<<BigInt(3*i)),0n))};
 for(const P of logical){
  const z=[...new Set(P.flatMap(groupSupport))].sort((a,b)=>a-b);
  assert(z.length===1||z.length===2,"actual logical row factor arity");
  if(z.length===1)unary[z[0]].push(P);
  else{const k=z.join(",");if(!binary.has(k))binary.set(k,{i:z[0],j:z[1],P:[]});binary.get(k).P.push(P)}
 }
 const menus=groups.map((g,i)=>range(8).filter(y=>unary[i].every(P=>P.reduce((s,v)=>s+val(v,groups.map((_,j)=>i===j?y:0)),0)===1)));
 assert(menus.every(M=>M.length===3),"actual panel three-state menu");
 const F=[...binary.values()].map(h=>({i:h.i,j:h.j,C:range(3).map(a=>range(3).map(b=>{
  const ys=groups.map((_,j)=>j===h.i?menus[j][a]:j===h.j?menus[j][b]:0);
  return h.P.every(P=>P.reduce((s,v)=>s+val(v,ys),0)===1)?0:Infinity
 }))}));
 // Build actual full dual basis for true private backfill.
 const BB=linearBasis(QB.B);for(const p of peel)assert(BB.add(p.a),"private full basis");
 const read=norm.map(v=>{const x=BB.express(v);assert(x!==null,"full norm backfill");return x});
 function backfill(x){
  const y=menus.map((M,i)=>M[x[i]]);let evals=y.reduce((s,v,i)=>s|(BigInt(v)<<BigInt(3*i)),0n);
  for(let i=0;i<peel.length;i++)if(val(peel[i].l,y))evals|=1n<<BigInt(logicRank+i);
  return read.map(r=>1^dot(r,evals))
 }
 return {peel,logicRank,groups,menus,F,fullPanelsAmongActualPairSpans:fullPanels.size,sparsePanels:qual.length,val,groupSupport,backfill}
}
const physical=[];
for(const [sparse,r,kind] of [[false,2,'order'],[false,3,'order'],[true,2,'order'],[true,3,'order'],[false,1,'diseq'],[true,1,'diseq']]){
 const m=2*r,E=[];for(let a=0;a<r;a++)for(const b of [a,(a+1)%r])if(!E.some(e=>e[0]===a&&e[1]===r+b))E.push([a,r+b]);
 const S=makeSource(m,E,sparse,kind),P=compile(S),A=actualNormals(P),H=stabWeight(A.norm);
 assert(H.e===0&&H.pass,"actual base trivial stabilizer");
 assert(A.d===3*m+6*S.rows.length,"actual kernel dimension");
 const Z=panelAcquire(H.quotient,actualPlanes(H.quotient,P.rows));
 assert(Z.peel.length===6*S.rows.length&&Z.groups.length===m&&Z.logicRank===3*m,"actual private plane/panel chart");
 assert(Z.fullPanelsAmongActualPairSpans===(sparse?0:m)&&Z.sparsePanels===m,"strict sparse versus full");
 let words=0,checks=0,opt=Infinity;const costMat=Z.menus.map((M,i)=>range(3).map(a=>{const v=A.norm.findIndex(l=>{let g;try{g=Z.groupSupport(l)}catch(e){return false}if(g.length!==1||g[0]!==i)return false;return range(3).every(b=>Z.val(l,Z.groups.map((_,j)=>i===j?M[b]:0))===Number(a===b))});assert(v>=0,'actual singleton category material');return v}));const U=costMat.map(A=>A.map(v=>v%7-3));
 function rec(x){
  if(x.length===m){
   if(!Z.F.every(f=>Number.isFinite(f.C[x[f.i]][x[f.j]])))return;
   const y=Z.backfill(x);assert(P.rows.every(r=>r.reduce((s,v)=>s+y[v],0)===1)&&y.reduce((s,v)=>s+v,0)===P.N/3,"actual all rows legal");const cost=U.reduce((s,u,i)=>s+u[x[i]],0),physicalCost=costMat.reduce((s,A)=>s+A.reduce((z,v)=>z+(v%7-3)*y[v],0),0);assert(cost===physicalCost,'actual physical unary objective');words++;checks+=P.N;opt=Math.min(opt,cost);return
  }for(let a=0;a<3;a++)rec([...x,a])
 }rec([]);
 let semantic=0;function sr(x){if(x.length===m){if(E.every(([a,b])=>kind==='order'?x[a]<=x[b]:x[a]!==x[b]))semantic++;return}for(let a=0;a<3;a++)sr([...x,a])}sr([]);
 assert(words===semantic,"true source state count");
 const O=cutlib.gauge(range(m).map(()=>3),Z.F);let cutOpt=null;if(kind==='order'){assert(O,'blind panel chain gauge');const q=cutlib.solveCut(range(m).map(()=>3),U,Z.F,O),y=Z.backfill(q.x);assert(q.opt===opt&&P.rows.every(r=>r.reduce((s,v)=>s+y[v],0)===1)&&costMat.reduce((s,A)=>s+A.reduce((z,v)=>z+(v%7-3)*y[v],0),0)===opt,'actual panel mincut exact');checks+=P.N;cutOpt=q.opt}else assert(!O,'actual disequality panel no chain gauge');
 // Purely algebraic normal-multiset rank-one extension controls; not an actual graph lift.
 const h=1n<<BigInt(A.d),balanced=A.norm.flatMap(v=>[v,v^h]),b=stabWeight(balanced);
 const skew=A.norm.flatMap(v=>[v,v^h,v^h,v^h,v^h]),c=stabWeight(skew);
 assert(b.e===1&&b.pass&&b.minLower===P.N&&c.e===1&&!c.pass&&c.minLower===P.N&&key(uniq(b.quotient))===key(uniq(A.norm)),'verified multiplicity branch guard and quotient support');
 physical.push({sparse,r,kind,N:P.N,baseRank:A.rank,kernelDim:A.d,logicalRank:Z.logicRank,privatePlanes:Z.peel.length,fullPanelsAmongActualPairSpans:Z.fullPanelsAmongActualPairSpans,sparsePanels:Z.sparsePanels,semanticWords:words,actualRowChecks:checks,opt,cutOpt,syntheticBalancedN:balanced.length,syntheticBalancedLower:b.minLower,syntheticSkewN:skew.length,syntheticSkewLower:c.minLower});
}
return {geom,physical};

})();
console.log(JSON.stringify(result,null,2));

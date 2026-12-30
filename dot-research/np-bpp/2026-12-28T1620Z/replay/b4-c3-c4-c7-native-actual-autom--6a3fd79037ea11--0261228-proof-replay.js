// Derived replay of the PREVIOUS N588/N756 canonical two-onehot carriers.
// No raw input/new stock. Products inside each known block equal measured
// product quotient by the prior exact onehot algebra proof.
"use strict";
const mod=x=>((x%3)+3)%3, z=d=>Array(d).fill(0), add=(a,b)=>a.map((x,j)=>mod(x+b[j])),sub=(a,b)=>a.map((x,j)=>mod(x-b[j])),scale=(a,c)=>a.map(x=>mod(c*x)),key=a=>a.join("");
const prod=(a,b)=>a.map((x,j)=>mod(x*b[j]));
function pivot(v){return v.findIndex(x=>x!==0);}
function reduce(v,b){let u=v.slice();for(const w of b){let x=u[pivot(w)];if(x)u=sub(u,scale(w,x));}return u;}
function basis(vs){const b=[];for(const v of vs){let u=reduce(v,b),p=pivot(u);if(p<0)continue;if(u[p]===2)u=scale(u,2);for(let j=0;j<b.length;j++)if(b[j][p])b[j]=sub(b[j],scale(u,b[j][p]));b.push(u);b.sort((a,c)=>pivot(a)-pivot(c));}return b;}
const inSpan=(v,B)=>pivot(reduce(v,B))<0,bkey=B=>B.map(key).join("|");
function nullspace(A,n){const b=basis(A),ps=b.map(pivot),s=[];for(let j=0;j<n;j++)if(!ps.includes(j)){const v=z(n);v[j]=1;for(let k=b.length-1;k>=0;k--)v[ps[k]]=mod(-b[k].reduce((a,x,i)=>a+x*v[i],0));s.push(v);}return s;}
function lin(B,a){return B.reduce((v,w,i)=>add(v,scale(w,a[i])),z(B[0].length));}
function coordinates(v,B){
 const p=[];
 for(let i=0;i<B.length;i++){let u=B[i].slice(),a=z(B.length);a[i]=1;
  for(const [w,c] of p){let x=u[pivot(w)];if(x){u=sub(u,scale(w,x));a=sub(a,scale(c,x));}}
  if(pivot(u)<0)throw Error("coords basis");
  if(u[pivot(u)]===2){u=scale(u,2);a=scale(a,2);}
  p.push([u,a]);p.sort((a,b)=>pivot(a[0])-pivot(b[0]));
 }
 let u=v.slice(),a=z(B.length);
 for(const [w,c] of p){let x=u[pivot(w)];if(x){u=sub(u,scale(w,x));a=add(a,scale(c,x));}}
 return pivot(u)<0?a:null;
}
const dot=(a,b)=>mod(a.reduce((s,x,i)=>s+x*b[i],0));
function allF3(d){let a=[[]];for(let i=0;i<d;i++)a=a.flatMap(v=>[...Array(3)].map((_,x)=>[...v,x]));return a;}
function productClosed(B){return B.every(v=>B.every(w=>inSpan(prod(v,w),B)));}
function run(m,n){
 const modes=[];for(let i=0;i<m;i++)for(let j=0;j<n;j++)modes.push([i,j]);
 const d=m*n,unit=Array(d).fill(1),logical=new Map(),rows=[];
 const put=(k,v)=>{if(logical.has(k))throw Error("dup var");logical.set(k,v);return k;};
 const zero=put("Z",z(d)),one=put("F",unit);
 for(const a of ["a","b","c","z"])put(a,z(d));
 rows.push(["F","a","b"],["F","a","c"],["F","b","c"],["F","Z","z"]);
 function block(k,b){
  const x=Array.from({length:k},(_,i)=>put(b+"x"+i,modes.map(a=>Number(a[b]===i))));
  const s=[zero];for(let i=1;i<k;i++)s.push(put(b+"s"+i,modes.map(a=>Number(a[b]<i))));s.push(one);
  for(let i=1;i<=k;i++){const c=put(b+"sc"+i,logical.get(s[i]).map(a=>1-a));rows.push([s[i-1],x[i-1],c],[s[i],c,zero]);}
  for(let i=0;i<k;i++)for(let j=i+1;j<k;j++){
   const p=put(b+"p"+i+","+j,modes.map(a=>Number(a[b]===i||a[b]===j))),c=put(b+"pc"+i+","+j,logical.get(p).map(a=>1-a));
   rows.push([x[i],x[j],c],[p,c,zero]);
  }
 }block(m,0);block(n,1);
 const M=rows.length;if(M!==m*m+m+n*n+n+4)throw Error("logical count");
 const phys=[],materials=[],clones=new Map([...logical.keys()].map(k=>[k,[]]));
 const addmat=(v)=>{materials.push(v);return materials.length-1;};
 for(const r of rows)for(let i=0;i<3;i++)phys.push(r.map(v=>{const q=addmat(logical.get(v));clones.get(v).push(q);return q;}));
 for(const [v,C] of clones){
  const f=logical.get(v),t=C.length/3;if(!t||t%1)throw Error("occ");
  for(let j=0;j<t;j++)for(let b=0;b<2;b++){
   const J=b?[C[3*j],C[3*((j+1)%t)+1],C[3*((j+1)%t)+2]]:C.slice(3*j,3*j+3);
   const p=addmat(z(d)),q=addmat(f.map(x=>1-x));for(const c of J)phys.push([c,p,q]);
  }
 }
 const N=phys.length;if(N!==21*M||materials.length!==N||new Set(phys.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size!==N||phys.some(r=>new Set(r).size!==3))throw Error("physical");
 const deg=z(N);for(const r of phys)for(const v of r)deg[v]++;if(deg.some(x=>x!==3))throw Error("degree");
 // Independent affine identities across canonical GF2/GF3 charts and
 // physical connectivity. Mode vectors are an injective coordinate representation
 // since the onehot products affinely span both canonical charts.
 function aff(v,p){const red=x=>((x%p)+p)%p,c=[v[0]];
  for(let i=1;i<m;i++)c.push(red(v[i*n]-v[0]));
  for(let j=1;j<n;j++)c.push(red(v[j]-v[0]));
  for(let i=0;i<m;i++)for(let j=0;j<n;j++){let a=c[0]+(i?c[i]:0)+(j?c[m-1+j]:0);if(red(a)!==red(v[i*n+j]))throw Error("not affine");}
  return c;
 }
 for(const p of [2,3]){const A=materials.map(v=>aff(v,p));for(const r of phys){
  for(let j=0;j<A[0].length;j++)if((r.reduce((s,v)=>s+A[v][j],0)%p)!==(j===0?1:0))throw Error("physical affine identity");
 }}
 const ownerRows=Array.from({length:N},()=>[]);for(let i=0;i<phys.length;i++)for(const v of phys[i])ownerRows[v].push(i);
 const seenRows=new Set([0]),queue=[0];while(queue.length){const i=queue.pop();for(const v of phys[i])for(const j of ownerRows[v])if(!seenRows.has(j)){seenRows.add(j);queue.push(j);}}
 if(seenRows.size!==N)throw Error("physical connectivity");
 // Homogeneous signed classes: actual bits normalized at reference mode.
 const labels=[],freq=[],weight=[],lookup=new Map(),matLab=[];
 for(const v of materials){const flip=v[0],q=v.map(x=>x^flip),k=key(q);if(!lookup.has(k)){lookup.set(k,labels.length);labels.push(q.map(x=>x?2:1));const a=aff(q,2);if(a[0])throw Error("normal phase");freq.push(a.slice(1).reduce((s,x,i)=>s+x*2**i,0));weight.push(0);}const t=lookup.get(k);weight[t]++;matLab.push([t,flip]);}
 const Q=basis(labels),q=Q.length;if(q!==m+n-1)throw Error("Q rank");
 if(new Set(freq).size!==labels.length)throw Error("alias consistency");
 // Literal one-step translated GF3 relation quotient of actual GF2 character
 // dictionary. Measured product is coefficient convolution then mod relation span.
 const F=[...new Set(freq.flatMap(a=>freq.map(b=>a^b)))].sort((a,b)=>a-b),fpos=new Map(F.map((x,i)=>[x,i]));
 const R0=nullspace(Array.from({length:d},(_,j)=>labels.map(v=>v[j])),labels.length);
 const R=basis(R0.flatMap(r=>freq.map(t=>{const v=z(F.length);for(let i=0;i<r.length;i++)v[fpos.get(freq[i]^t)]=mod(v[fpos.get(freq[i]^t)]+r[i]);return v;})));
 const QB=[],Qinds=[];for(let i=0;i<labels.length;i++)if(!inSpan(labels[i],basis(QB))){QB.push(labels[i]);Qinds.push(i);}
 if(QB.length!==q)throw Error("actual label basis");
 const oneSig=i=>{const v=z(F.length);v[fpos.get(freq[i])]=1;return reduce(v,R);};
 const sigs=Qinds.map(oneSig),Sbasis=basis(sigs);if(Sbasis.length!==q)throw Error("quotient injection");
 function productSig(v,w){
  const a=coordinates(v,QB),b=coordinates(w,QB);if(!a||!b)throw Error("Q coords");
  const t=z(F.length);for(let i=0;i<q;i++)for(let j=0;j<q;j++){const k=fpos.get(freq[Qinds[i]]^freq[Qinds[j]]);t[k]=mod(t[k]+a[i]*b[j]);}
  return reduce(t,R);
 }
 function measured(v,w){const a=coordinates(productSig(v,w),sigs);if(!a)return null;const y=lin(QB,a);if(key(y)!==key(prod(v,w)))throw Error("measured product truth check");return y;}
 function productClosed(B){return B.every(v=>B.every(w=>{const x=measured(v,w);return x&&inSpan(x,B);}));}
 const allSigs=F.map((_,i)=>{const v=z(F.length);v[i]=1;return reduce(v,R);});
 const sigNorm=allSigs.map(v=>{const p=pivot(v);if(p<0)throw Error("zero frequency");return key(scale(v,v[p]));});
 if(new Set(sigNorm).size!==F.length)throw Error("proportional frequency");
 const nodes=[],map=new Map(),rowOwner=[];
 for(const row of phys){
  const U=basis([unit,...row.map(v=>labels[matLab[v][0]])]);if(!productClosed(U)||U.length>3)throw Error("row closure");
  const k=bkey(U);if(!map.has(k)){map.set(k,nodes.length);nodes.push({U,rows:[],O:new Set()});}
  const i=map.get(k);rowOwner.push(i);nodes[i].rows.push(row);
  for(const v of row)nodes[i].O.add(matLab[v][0]);
 }
 const labSet=U=>labels.flatMap((v,i)=>inSpan(v,U)?[i]:[]);
 const L0=nodes.map(a=>labSet(a.U)),mnodes=nodes.length;
 function wt(L){return L.reduce((a,i)=>a+weight[i],0);}
 function inter(A,B){const s=new Set(B);return A.filter(x=>s.has(x));}
 // Deterministic maximum-weight spanning tree on base advertisements.
 const edges=[];for(let i=0;i<mnodes;i++)for(let j=i+1;j<mnodes;j++)edges.push([i,j,wt(inter(L0[i],L0[j]))]);
 edges.sort((a,b)=>b[2]-a[2]||a[0]-b[0]||a[1]-b[1]);const par=Array.from({length:mnodes},(_,i)=>i),find=i=>{while(par[i]!==i){par[i]=par[par[i]];i=par[i];}return i;};
 const adj=nodes.map(()=>[]),tree=[];
 for(const [i,j,w] of edges){let a=find(i),b=find(j);if(a===b)continue;par[a]=b;adj[i].push(j);adj[j].push(i);tree.push([i,j]);}
 if(tree.length!==mnodes-1)throw Error("tree");
 function components(L,t){const map=new Map();let c=0;
  for(let i=0;i<L.length;i++)if(L[i].includes(t)&&!map.has(i)){const todo=[i];map.set(i,c);while(todo.length){const v=todo.pop();for(const w of adj[v])if(L[w].includes(t)&&!map.has(w)){map.set(w,c);todo.push(w);}}c++;}
  return {map,c};}
 function deficit(L,own=false){let a=0;for(let t=0;t<labels.length;t++){const {map,c}=components(L,t);let z=c;if(own){const seen=new Set();for(let i=0;i<mnodes;i++)if(nodes[i].O.has(t))seen.add(map.get(i));z=seen.size;}
   if(!z)throw Error("label coverage");a+=weight[t]*(z-1);
  }return a;}
 const baseAdvert=deficit(L0),baseOwner=deficit(L0,true);
 // Exact linear domain intersection (not enumeration of f).
 function domain(U){
  const cols=Q.map(v=>U.flatMap(u=>reduce(productSig(v,u),Sbasis)));
  const A=Array.from({length:cols[0].length},(_,i)=>cols.map(v=>v[i]));
  const D=basis(nullspace(A,q).map(a=>lin(Q,a)));
  if(!U.every(v=>inSpan(v,D)))throw Error("domain includes U");return D;
 }
 function candidates(i){
  const U=nodes[i].U;
  if(U.length===1)return [U]; // fixed constant owner packet, no claim all superspaces.
  const D=domain(U),C=[];let B=U.slice();
  for(const v of D)if(!inSpan(v,B)){C.push(v);B=basis([...B,v]);}
  if(C.length>2)throw Error("derived domain excess unexpectedly large");
  if(!C.length)return [U];
  const vec=allF3(C.length).filter(a=>a.some(Boolean)).map(a=>lin(C,a)),map=new Map();
  for(let mask=0;mask<(1<<vec.length);mask++){
   const V=basis([...U,...vec.filter((_,j)=>mask&(1<<j))]);if(productClosed(V))map.set(bkey(V),V);
  }
  return [...map.values()];
 }
 const cand=nodes.map((_,i)=>candidates(i)),excess=nodes.map(x=>x.U.length===1?null:domain(x.U).length-x.U.length);
 function states(U,i){
  if(!productClosed(U)||!nodes[i].U.every(v=>inSpan(v,U)))throw Error("candidate");
  const L=labSet(U),map=new Map();
  const Uone=coordinates(unit,U),prodCoords=U.map(a=>U.map(b=>coordinates(measured(a,b),U))),labelCoords=L.map(t=>coordinates(labels[t],U));
  for(const lambda of allF3(U.length)){
   if(dot(lambda,Uone)!==1)continue;
   if(prodCoords.some((row,i)=>row.some((v,j)=>dot(lambda,v)!==mod(lambda[i]*lambda[j]))))continue;
   const vals=labelCoords.map(v=>dot(lambda,v));if(vals.some(x=>x===0))continue;
   map.set(key(lambda),{U,L,vals,cost:wt(L)});
  }
  const truth=new Set(Array.from({length:d},(_,k)=>key(U.map(v=>v[k]))));
  if(map.size!==U.length||map.size!==truth.size||[...map.keys()].some(s=>!truth.has(s)))throw Error("eigenmenu vs independent true mode restriction");
  for(const s of map.values())for(const row of nodes[i].rows){
   const count=row.reduce((a,v)=>{const [t,f]=matLab[v],b=(s.vals[s.L.indexOf(t)]===2?1:0)^f;return a+b;},0);
   if(count!==1)throw Error("actual local owner row");
  }return [...map.values()];
 }
 function dp(C,checkExact=true){
  const st=C.map((a,i)=>a.flatMap(U=>states(U,i))),seen=new Set(),order=[],parents=Array(mnodes).fill(-1);
  function dfs(i){seen.add(i);for(const j of adj[i])if(!seen.has(j)){parents[j]=i;dfs(j);}order.push(i);}dfs(0);
  const val=[],back=[];
  for(const i of order){val[i]=[];back[i]=[];
   for(let k=0;k<st[i].length;k++){
    const a=st[i][k];let total=a.cost,bb=[];
    for(const j of adj[i].filter(j=>parents[j]===i)){
     let best=Infinity,idx=-1;
     for(let l=0;l<st[j].length;l++){
      const b=st[j][l],L=inter(a.L,b.L);
      if(L.some(t=>a.vals[a.L.indexOf(t)]!==b.vals[b.L.indexOf(t)]))continue;
      const v=val[j][l]-wt(L);if(v<best){best=v;idx=l;}
     }total+=best;bb.push([j,idx]);
    }val[i].push(total);back[i].push(bb);
   }
  }
  let idx=val[0].reduce((a,b,i)=>b<val[0][a]?i:a,0),cost=val[0][idx]-weight.reduce((a,b)=>a+b,0);if(!Number.isFinite(cost))throw Error("no target");
  const choose=[];function pick(i,k){choose[i]=st[i][k];for(const [j,l] of back[i][k])pick(j,l);}pick(0,idx);
  if(cost!==deficit(choose.map(s=>s.L)))throw Error("DP deficit");
  if(!checkExact)return {advertisedDeficit:cost,ownerDeficit:deficit(choose.map(s=>s.L),true),compatible:true};
  const x=Array(N).fill(-1);
  for(let i=0;i<phys.length;i++){const s=choose[rowOwner[i]];for(const v of phys[i]){const [t,f]=matLab[v],b=(s.vals[s.L.indexOf(t)]===2?1:0)^f;if(x[v]>=0&&x[v]!==b)throw Error("owner conflict");x[v]=b;}}
  const W=x.reduce((a,b)=>a+b,0);if(W!==N/3||phys.some(r=>r.reduce((a,i)=>a+x[i],0)!==1))throw Error("full row verify");
  return {advertisedDeficit:cost,ownerDeficit:deficit(choose.map(s=>s.L),true),W,D:0,chosenRanks:choose.map(s=>s.U.length),maxNodeStateCount:Math.max(...st.map(a=>a.length))};
 }
 const result=dp(cand);
 if(result.advertisedDeficit||result.ownerDeficit)throw Error("strict DP expected");
 function least(U,v){let V=basis([...U,v]);while(true){const P=V.flatMap(a=>V.map(b=>measured(a,b)));if(P.some(x=>!x))return null;const W=basis([...V,...P]);if(W.length===V.length)return V;V=W;}}
 function path(i,j){let prev=Array(mnodes).fill(-2),todo=[i];prev[i]=-1;while(todo.length){let v=todo.shift();if(v===j)break;for(const w of adj[v])if(prev[w]===-2){prev[w]=v;todo.push(w);}}const P=[];for(let k=j;k>=0;k=prev[k])P.push(k);return P;}
 const rel=nodes.map(a=>a.U),initialRanks=rel.reduce((a,b)=>a+b.length,0);let steps=0;const relayTrace=[];
 while(true){
  const L=rel.map(labSet),old=deficit(L,true);if(old===0)break;
  let found=false;
  outer:for(let t=0;t<labels.length;t++){const cc=components(L,t).map,O=nodes.flatMap((a,i)=>a.O.has(t)?[i]:[]);
   for(let a=0;a<O.length;a++)for(let b=a+1;b<O.length;b++)if(cc.get(O[a])!==cc.get(O[b])){
    const P=path(O[a],O[b]),R=P.map(i=>least(rel[i],labels[t]));if(R.some(x=>!x))continue;
    for(let k=0;k<P.length;k++)rel[P[k]]=R[k];
    if(deficit(rel.map(labSet),true)>=old)throw Error("no relay progress");steps++;const dpp=dp(rel.map(U=>[U]),false);relayTrace.push({label:t,oldOwnerDeficit:old,...dpp});found=true;break outer;
   }
  }
  if(!found)throw Error("relay failed");
 }
 const rr=dp(rel.map(U=>[U]));
 return {m,n,N,logicalRows:M,actualLabelCount:labels.length,Qdim:q,frequencyCount:F.length,oneStepRelationRank:R.length,productQuotientDim:F.length-R.length,actualAffineIdentityChecks:2*N,physicalConnected:true,basePacketCount:mnodes,baseRanks:nodes.map(x=>x.U.length),baseAdvertisedDeficit:baseAdvert,baseOwnerDeficit:baseOwner,
 domainExcess:excess,candidateCounts:cand.map(a=>a.length),candidateDP:result,relaySteps:steps,relayTrace,relayRankGrowth:rel.reduce((a,b)=>a+b.length,0)-initialRanks,relayDP:rr};
}
console.log(JSON.stringify([run(3,3),run(4,3)],null,2));
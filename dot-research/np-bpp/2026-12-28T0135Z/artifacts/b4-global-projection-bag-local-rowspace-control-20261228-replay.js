const result=(function(){

"use strict";
const range=n=>Array.from({length:n},(_,j)=>j),bit=(x,j)=>(x>>j)&1;
const pop=x=>{let c=0;while(x){x&=x-1;c++}return c};
const dot=(a,x)=>pop(a&x)&1,mask=js=>js.reduce((s,j)=>s|(1<<j),0);
const uniq=xs=>[...new Set(xs)].sort((a,b)=>a-b),xor=xs=>xs.reduce((s,x)=>s^x,0);
const assert=(b,s)=>{if(!b)throw Error(s)};
let seed=0x713986ad;const rnd=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n};
const eq=(R,x)=>R.every(([a,b])=>dot(a,x)===b);
const sy=(R,x)=>R.reduce((s,[a],i)=>s|(dot(a,x)<<i),0);
const rhs=R=>R.reduce((s,[,b],i)=>s|(b<<i),0);
const span=vs=>{let S=new Set([0]);for(let v of vs)for(let s of [...S])S.add(s^v);return S};
function independent(R){const out=[];let S=new Set([0]);for(const r of R)if(!S.has(r[0])){out.push(r);for(const s of [...S])S.add(s^r[0])}return out}
function rowSpace(R){let T=[[0,0]];for(const [a,b] of independent(R))T=[...T,...T.map(([u,v])=>[u^a,v^b])];return T}
const restrict=(M,n)=>range(1<<n).filter(x=>(x&~M)===0);
function hardOK(C,x,V){return C.every(c=>!c.every(([j])=>bit(V,j))||c.some(([j,b])=>bit(x,j)===b))}
function compGraph(G,V){
 const todo=new Set(G.map((_,i)=>i).filter(i=>bit(V,i))),out=[];
 while(todo.size){const x=todo.values().next().value,Q=[x];todo.delete(x);for(let k=0;k<Q.length;k++)for(const y of G[Q[k]])if(todo.has(y)){todo.delete(y);Q.push(y)}out.push(mask(Q))}
 return out
}
function separatorTree(G,S,k){
 const N=G.length, nodes=[];
 function rec(V,anc){
  if(!V)return -1;
  const W=restrict(V,N).filter(x=>pop(x)<=k).sort((a,b)=>pop(a)-pop(b)||a-b).find(s=>compGraph(G,V^s).every(C=>3*pop(C)<=2*pop(V)));
  if(W===undefined)return null;
  const i=nodes.length;nodes.push({bag:anc|W,ch:[],sep:W,V});
  for(const C of compGraph(G,V^W)){let j=rec(C,anc|W);if(j===null)return null;nodes[i].ch.push(j)}
  return i
 }
 const id=rec(S,0);if(id===null)return null;
 return {nodes,root:id}
}
function toNice(T,N){
 const out=[];const add=(type,bag,ch=[],v=-1)=>{out.push({type,bag,ch,v});return out.length-1};
 function move(id,bag){
  let x=out[id].bag;
  for(let j=0;j<N;j++)if(bit(x,j)&&!bit(bag,j)){x^=1<<j;id=add("forget",x,[id],j)}
  for(let j=0;j<N;j++)if(!bit(x,j)&&bit(bag,j)){x^=1<<j;id=add("intro",x,[id],j)}
  return id
 }
 if(T.root<0)return [ {type:"leaf",bag:0,ch:[],v:-1} ];
 function rec(i){
  const nd=T.nodes[i];let ch=nd.ch.map(c=>move(rec(c),nd.bag));
  if(!ch.length)return move(add("leaf",0),nd.bag);
  let id=ch[0];for(let j=1;j<ch.length;j++)id=add("join",nd.bag,[id,ch[j]]);
  return id
 }move(rec(T.root),0);return out
}
function verifyTD(T,clauses,S,n){
 if(T.root<0){assert(!S,"empty TD");return}
 const N=T.nodes.length,adj=range(N).map(()=>[]);
 for(let i=0;i<N;i++)for(let j of T.nodes[i].ch){adj[i].push(j);adj[j].push(i)}
 assert(clauses.every(c=>T.nodes.some(nd=>c.every(([j])=>bit(nd.bag,j)))),"hard edge coverage");
 for(let j=0;j<n;j++)if(bit(S,j)){
  const use=range(N).filter(i=>bit(T.nodes[i].bag,j));assert(use.length>0,"vertex coverage");
  const seen=new Set([use[0]]),queue=[use[0]];
  for(let k=0;k<queue.length;k++)for(let u of adj[queue[k]])if(use.includes(u)&&!seen.has(u)){seen.add(u);queue.push(u)}
  assert(seen.size===use.length,"running intersection");
 }
}
function factorR(R,n,S){
 // Normalize to independent coordinate pivots and reconstruct actual fundamental graph.
 let A=R.map(r=>r.slice()),piv=[],p=0;
 for(let j=0;j<n;j++)if(bit(S,j)){
  let k=A.findIndex(([a],i)=>i>=p&&bit(a,j));if(k<0)continue;
  [A[k],A[p]]=[A[p],A[k]];
  for(let h=0;h<A.length;h++)if(h!==p&&bit(A[h][0],j)){A[h][0]^=A[p][0];A[h][1]^=A[p][1]}
  piv.push(j);p++
 }
 A=A.slice(0,p);const G=range(n).map(()=>[]);
 for(let i=0;i<A.length;i++)for(let j=0;j<n;j++)if(j!==piv[i]&&bit(A[i][0],j)){G[piv[i]].push(j);G[j].push(piv[i])}
 return compGraph(G,S).map(M=>({M,R:A.filter(([a])=>a&M)}))
}
let stat={cases:0,hiddenProjectionWords:0,hardProjectionChecks:0,projectedBlocks:0,projectionFactorCutChecks:0,separatorTests:0,separatorSuccess:0,separatorFailure:0,niceNodes:0,localRanks:0,residualRanks:0,optimalLocalRankChecks:0,cutInvariantChecks:0,sideFilterChecks:0,strictNaiveRankReduction:0,dpStates:0,partialOracleChecks:0,joinNodes:0,joinPairs:0,globalOptChecks:0,complementChanges:0};
function dpCheck(R,hard,S,n,td,twist){
 const allSpace=rowSpace(R),local=[],LR=[],atNode=td.map(()=>[]);
 for(let i=0;i<td.length;i++){
  const avail=allSpace.filter(([a])=>a&&(a&~td[i].bag)===0);
  for(const r of avail)if(!span(LR.map(x=>x[0])).has(r[0])){LR.push(r);local.push({r,node:i});atNode[i].push(r)}
 }
 const union=allSpace.filter(([a])=>td.some(nd=>(a&~nd.bag)===0));
 assert(LR.length===independent(union).length,"optimal all bag-local rank");stat.optimalLocalRankChecks++;
 const full=independent([...LR,...R]),res=full.slice(LR.length);
 if(twist&&LR.length){for(let j=0;j<res.length;j++){const t=LR[j%LR.length];res[j]=[res[j][0]^t[0],res[j][1]^t[1]]}stat.complementChanges++}
 assert(independent([...LR,...res]).length===R.length,"res complement");
 stat.localRanks+=LR.length;stat.residualRanks+=res.length;
 const target=rhs(res),weights=range(n).map(j=>1+j%3),cost=(x,U)=>range(n).reduce((s,j)=>s+(bit(U,j)&&bit(x,j)?weights[j]:0),0);
 const Vs=[],des=[],tabs=[];
 const key=(s,z)=>s+":"+z;
 for(let t=0;t<td.length;t++){
  const node=td[t],X=node.bag,V=node.ch.reduce((v,j)=>v|Vs[j],X),U=V^X,O=S^V;
  Vs.push(V);
  const desc=new Set([t]);for(const j of node.ch)for(const a of des[j])desc.add(a);des.push(desc);
  const inside=local.filter(e=>desc.has(e.node)).map(e=>e.r),outside=local.filter(e=>!desc.has(e.node)).map(e=>e.r);
  assert(inside.every(([a])=>(a&~V)===0)&&outside.every(([a])=>!(a&U)),"local equations one side");
  const Uwords=restrict(U,n),Owords=restrict(O,n),Xu=restrict(X,n);
  const K_U=Uwords.filter(x=>LR.every(([a])=>!dot(a,x))),K_O=Owords.filter(x=>LR.every(([a])=>!dot(a,x)));
  const RU=uniq(K_U.map(x=>sy(res,x))),RO=new Set(K_O.map(x=>sy(res,x)));
  const lam=Math.log2(RU.filter(z=>RO.has(z)).length);
  const FU=uniq(Uwords.map(x=>sy(R,x))),FO=new Set(Owords.map(x=>sy(R,x))),original=Math.log2(FU.filter(z=>FO.has(z)).length);
  assert(lam===original,"intrinsic cut invariance");stat.cutInvariantChecks++;
  const naive=Math.log2(uniq(Uwords.map(x=>sy(res,x))).filter(z=>Owords.some(y=>sy(res,y)===z)).length);
  assert(naive>=lam,"unrestricted residual rank not smaller");if(naive>lam)stat.strictNaiveRankReduction++;
  const allowed=new Map();
  for(const s of Xu){
   const a=uniq(Uwords.filter(x=>eq(inside,x|s)).map(x=>sy(res,x)));
   const b=new Set(Owords.filter(x=>eq(outside,x|s)).map(x=>sy(res,x)));
   const z=a.filter(z=>b.has(target^sy(res,s)^z));
   assert(z.length===0||z.length===2**lam,"affine side fiber size invariant");
   allowed.set(s,new Set(z));stat.sideFilterChecks++;
  }
  const T=new Map();
  function put(s,z,c){
   if(!hardOK(hard,s,X)||!eq(atNode[t],s)||!allowed.get(s).has(z))return;
   const k=key(s,z);if(!T.has(k)||T.get(k).c>c)T.set(k,{s,z,c})
  }
  if(node.type==="leaf")put(0,0,0);
  if(node.type==="intro")for(const q of tabs[node.ch[0]].values())for(let b=0;b<2;b++)put(q.s|(b<<node.v),q.z,q.c);
  if(node.type==="forget")for(const q of tabs[node.ch[0]].values()){const v=q.s&(1<<node.v);put(q.s^v,q.z^sy(res,v),q.c+(v?weights[node.v]:0))}
  if(node.type==="join"){
   stat.joinNodes++;
   for(const a of tabs[node.ch[0]].values())for(const b of tabs[node.ch[1]].values())if(a.s===b.s){stat.joinPairs++;put(a.s,a.z^b.z,a.c+b.c)}
  }
  const oracle=new Map();
  for(const x of restrict(V,n)){
   if(!eq(inside,x)||!hardOK(hard,x,V))continue;
   const s=x&X,z=sy(res,x&U);if(!allowed.get(s).has(z))continue;
   const k=key(s,z),c=cost(x,U);if(!oracle.has(k)||oracle.get(k)>c)oracle.set(k,c);
  }
  assert(T.size===oracle.size&&[...T].every(([k,q])=>oracle.get(k)===q.c),"exact partial DP oracle");
  stat.dpStates+=T.size;stat.partialOracleChecks+=T.size+oracle.size;stat.niceNodes++;
  tabs.push(T);
 }
 const root=tabs.at(-1),got=root.get(key(0,target))?.c??null;
 const exact=restrict(S,n).filter(x=>eq(R,x)&&hardOK(hard,x,S)).map(x=>cost(x,S));
 assert(got===(exact.length?Math.min(...exact):null),"global exact optimum");stat.globalOptChecks++;
 return {localRank:LR.length,residualRank:res.length,got}
}
for(let it=0;it<384;it++){
 const n=2+rnd(5),all=(1<<n)-1,x0=rnd(1<<n);let S=rnd(1<<n);
 if(it%4===0)S=all;
 const R=independent(range(rnd(n+3)).map(()=>{const a=rnd(1<<n);return [a,dot(a,x0)]}));
 const full=range(1<<n).filter(x=>eq(R,x)),A=independent(rowSpace(R).filter(([a])=>(a&~S)===0));
 const proj=restrict(S,n).filter(x=>eq(A,x));
 assert(proj.join(",")===uniq(full.map(x=>x&S)).join(","),"exact invisible coordinate elimination");
 stat.cases++;stat.hiddenProjectionWords+=full.length;
 const J=range(n).filter(j=>bit(S,j)),hard=[];
 for(let i=0,m=rnd(8);i<m&&J.length;i++){
  const a=J[rnd(J.length)],b=J[rnd(J.length)];
  hard.push([[a,rnd(2)],[b,rnd(2)]]);
 }
 const trueProj=uniq(full.filter(x=>hardOK(hard,x,all)).map(x=>x&S));
 const got=proj.filter(x=>hardOK(hard,x,S));assert(trueProj.join(",")===got.join(","),"hard projection/backfill");
 stat.hardProjectionChecks+=got.length;
 if(S){
  const C=factorR(A,n,S);stat.projectedBlocks+=C.length;
  assert(restrict(S,n).filter(x=>C.every(c=>eq(c.R,x))).join(",")===proj.join(","),"direct sum after projection");
  for(const U of restrict(S,n)){const V=S^U,product=uniq(proj.map(x=>x&U)).length*uniq(proj.map(x=>x&V)).length===proj.length;
   assert(product===C.every(c=>!(c.M&U)||!(c.M&V)),"projected canonical cut");stat.projectionFactorCutChecks++
  }
 }
 const G=range(n).map(()=>[]);for(const c of hard){const a=c[0][0],b=c[1][0];if(a!==b){G[a].push(b);G[b].push(a)}}
 const k=1+it%3,T=separatorTree(G,S,k);
 stat.separatorTests++;
 if(!T){stat.separatorFailure++;continue}
 stat.separatorSuccess++;verifyTD(T,hard,S,n);
 const td=toNice(T,n);
 dpCheck(A,hard,S,n,td,true);
}
const randomStat={...stat};
const strict={hiddenBridge:[],invertibleHiddenBridge:[],denseParityChain:[],rankFilter:null};
for(let m=2;m<=5;m++){
 const n=4*m-1,S=(1<<(3*m))-1,R=[];
 for(let i=0;i<m;i++)R.push([7<<(3*i),1]);
 for(let i=0;i<m-1;i++)R.push([(1<<(3*m+i))|(1<<(3*i))|(1<<(3*(i+1))),0]);
 // Factorization in actual raw private coordinate matrix.
 assert(factorR(R,n,(1<<n)-1).length===1,"raw hidden bridge connected");
 assert(rowSpace(R).every(([a])=>!a||pop(a)>=3),"no unit/pair in raw bridge rowspace");
 const A=independent(rowSpace(R).filter(([a])=>(a&~S)===0)),C=factorR(A,n,S);
 assert(A.length===m&&C.length===m&&C.every(c=>pop(c.M)===3),"hidden bridge projects to triple factors");
 let exact=0;
 function rec(j,prev){if(j===m){exact++;return};for(let t=0;t<3;t++)if(!(prev===2&&t===0))rec(j+1,t)}
 rec(0,-1);
 let a=1,b=3;for(let i=2;i<=m;i++)[a,b]=[b,3*b-a];
 assert(exact===b,"path triple true word count");
 strict.hiddenBridge.push({m,rawRank:2*m-1,rawNullity:2*m,projectedRank:A.length,blocks:C.length,words:exact});
}
for(let m=2;m<=4;m++){
 const n=6*m-3,S=(1<<(3*m))-1,R=[];
 for(let i=0;i<m;i++)R.push([7<<(3*i),1]);
 for(let i=0;i<m-1;i++){
  const t=(1<<(3*m+3*i))|(1<<(3*i))|(1<<(3*(i+1)));
  const u=(1<<(3*m+3*i+1))|(1<<(3*i))|(1<<(3*(i+1)+1));
  const v=(1<<(3*m+3*i+2))|(1<<(3*i+1))|(1<<(3*(i+1)));
  R.push([t^u^v,0],[t^v,0],[u^v,0]);
 }
 assert(independent(R).length===4*m-3,"invertible hidden rank");
 const hiddenDegrees=range(3*(m-1)).map(j=>R.filter(([a])=>bit(a,3*m+j)).length);
 assert(Math.min(...hiddenDegrees)===2,"every hidden column occurs at least twice");
 assert(factorR(R,n,(1<<n)-1).length===1,"connected raw invertible bridge");
 assert(rowSpace(R).every(([a])=>!a||pop(a)>=3),"invertible bridge no units/pairs");
 const A=independent(rowSpace(R).filter(([a])=>(a&~S)===0));
 assert(A.length===m&&factorR(A,n,S).length===m,"invertible hidden projected decomposition");
 strict.invertibleHiddenBridge.push({m,rawRank:4*m-3,rawNullity:2*m,minHiddenColumnDegree:Math.min(...hiddenDegrees),projectedBlocks:m});
}
for(let m=2;m<=6;m++){
 // a_1..a_m, a_0, b_1..b_m. Cumulative RREF equations have support j+2.
 const n=2*m+1,S=(1<<n)-1,rows=[],dense=[],hard=[],T={nodes:[],root:0};
 for(let i=1;i<=m;i++){
  const u=i===1?m:i-2,v=i-1,w=m+i;
  const A=(1<<u)|(1<<v)|(1<<w);rows.push([A,1]);
  const d=(1<<v)|(1<<m)|mask(range(i).map(j=>m+1+j));dense.push([d,i%2]);
  const J=[u,v,w];for(let p=0;p<3;p++)for(let q=p+1;q<3;q++)hard.push([[J[p],0],[J[q],0]]);
  T.nodes.push({bag:A,ch:i<m?[i]:[]});
 }
 assert(factorR(rows,n,S).length===1,"projected parity path single component");
 assert(rowSpace(rows).every(([a])=>!a||pop(a)>=3),"no short parity path equation");
 assert(dense.every(([a,b])=>rowSpace(rows).some(([r,s])=>a===r&&b===s)),"dense true RREF");
 verifyTD(T,hard,S,n);
 const td=toNice(T,n),r=dpCheck(dense,hard,S,n,td,false);
 assert(r.localRank===m&&r.residualRank===0,"all true bag-local row rank recovered");
 let f0=1,f1=2;for(let i=2;i<=m+1;i++)[f0,f1]=[f1,f0+f1];
 const exact=range(1<<n).filter(x=>eq(rows,x)&&hardOK(hard,x,S)).length;
 assert(exact===f1,"parity triangle path independent set count");
 strict.denseParityChain.push({m,privateRank:m,nullity:m+1,maxDenseRowWeight:m+2,bagLocalRank:r.localRank,residual:0,words:exact});
}
{
 const r=3,n=4*r,S=(1<<n)-1,LR=[],res=[],good=[];
 const U=(1<<(2*r))-1,O=S^U;
 for(let j=0;j<r;j++){const l=(1<<(2*j))|(1<<(2*j+1)),g=(1<<(2*r+2*j))|(1<<(2*r+2*j+1));LR.push([l,0]);good.push([g,0]);res.push([l^g,0])}
 const all=[...LR,...good],US=restrict(U,n),OS=restrict(O,n);
 const KU=US.filter(x=>eq(LR,x)),KO=OS.filter(x=>eq(LR,x));
 const common=(A,B)=>Math.log2(uniq(A).filter(x=>B.includes(x)).length);
 const raw=common(US.map(x=>sy(res,x)),OS.map(x=>sy(res,x)));
 const intrinsic=common(KU.map(x=>sy(res,x)),KO.map(x=>sy(res,x)));
 const orig=common(US.map(x=>sy(all,x)),OS.map(x=>sy(all,x)));
 const alternate=common(US.map(x=>sy(good,x)),OS.map(x=>sy(good,x)));
 assert(raw===r&&intrinsic===0&&orig===0&&alternate===0,"strict basis-dependent naive rank");
 strict.rankFilter={rawComplement:raw,intrinsic,fullOriginal:orig,alternateComplement:alternate};
}
return {randomStat,strict,combinedStat:stat};

})();
console.log(JSON.stringify(result,null,2));

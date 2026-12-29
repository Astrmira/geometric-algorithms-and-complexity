'use strict';
const assert=require('node:assert/strict');
const INF=1e9;
let stats={graphs:0,cases:0,possible:0,impossible:0,dpStates:0,starCandidates:0,nonstarCandidates:0,filteredCandidates:0,oracleNodes:0,oracleCandidates:0,reconstructedObjects:0,reconstructedPairChecks:0,reconstructedDemandEdges:0};
function cross(a,b,c,d){if(a>b)[a,b]=[b,a];return new Set([a,b,c,d]).size===4&&((a<c&&c<b)!==(a<d&&d<b));}
function pop(x){let c=0;while(x){x&=x-1;c++;}return c;}
function pairs(n){let E=[],id=Array.from({length:n},()=>Array(n).fill(-1));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){id[i][j]=id[j][i]=E.length;E.push([i,j]);}return {E,id};}
function compatible(T,U){
 let overlap=0;for(let v of T)if(U.includes(v))overlap++;if(overlap>=3)return false;
 for(let i=0;i<T.length;i++)for(let j=0;j<i;j++)for(let a=0;a<U.length;a++)for(let b=0;b<a;b++)if(cross(T[i],T[j],U[a],U[b]))return false;
 return true;
}
function bankMask(A,B,id){let m=0;for(let a of A)for(let b of B)m|=1<<id[a][b];return m;}
function grouped(T,A){
 let k=0;for(let i=0;i<T.length;i++)if(A.includes(T[i])!==A.includes(T[(i+1)%T.length]))k++;return k===2;
}
function allSplits(T){const ans=[];for(let m=1;m<(1<<T.length)-1;m+=2){let A=T.filter((_,i)=>m>>i&1),B=T.filter((_,i)=>!(m>>i&1));if(grouped(T,A))ans.push([A,B]);}return ans;}
function setup(n,H,meta){
 const {E,id}=meta,safe=E.map(([a,b])=>!E.some(([c,d],k)=>(H>>k&1)&&cross(a,b,c,d)));
 const C=[],used=new Set();for(let i=0;i<E.length;i++)if(H>>i&1&&!used.has(i)&&!safe[i]){
  const L=[i];used.add(i);for(let v of L)for(let j=0;j<E.length;j++)if(H>>j&1&&!used.has(j)&&cross(...E[v],...E[j])){L.push(j);used.add(j);}C.push(L);
 }
 const tiles=Array.from({length:n},()=>Array.from({length:n},()=>[]));
 function add(T,A,B,kind){
  const mask=bankMask(A,B,id);if(mask&~H)return false;
  for(let k=0;k<T.length;k++)if(!safe[id[T[k]][T[(k+1)%T.length]]]){stats.filteredCandidates++;return false;}
  for(let i=0;i<T.length;i++)for(let j=0;j<i;j++)if(i-j!==1&&i-j!==T.length-1){let e=id[T[i]][T[j]];if((H>>e&1)&&!(mask>>e&1)){stats.filteredCandidates++;return false;}}
  tiles[T[0]][T[T.length-1]].push({T,mask,cost:1,kind});
  if(kind==='star')stats.starCandidates++;else stats.nonstarCandidates++;return true;
 }
 for(let L of C){
  const T=[...new Set(L.flatMap(e=>E[e]))].sort((a,b)=>a-b),adj=new Map(T.map(v=>[v,[]]));
  for(let e of L){let [u,v]=E[e];adj.get(u).push(v);adj.get(v).push(u);}
  let comp=0,col=new Map(),ok=true;
  for(let u of T)if(!col.has(u)){comp++;col.set(u,0);let Q=[u];for(let v of Q)for(let w of adj.get(v))if(!col.has(w)){col.set(w,col.get(v)^1);Q.push(w);}else if(col.get(v)===col.get(w))ok=false;}
  let choices=[];if(ok&&comp===1)choices=[[T.filter(v=>!col.get(v)),T.filter(v=>col.get(v))]];
  else if(ok&&comp===2&&T.length===4&&L.length===2)choices=allSplits(T);
  const cm=L.reduce((m,e)=>m|(1<<e),0);
  for(let [A,B] of choices){
   if(A.length<2||B.length<2||!grouped(T,A))continue;const mask=bankMask(A,B,id);
   if(mask&~H)continue;
   let cc=0;for(let k=0;k<E.length;k++)if(mask>>k&1&&E.some((e,j)=>(mask>>j&1)&&cross(...E[k],...e)))cc|=1<<k;
   if(cc!==cm||(mask&~cm)&&E.some((_,k)=>(mask>>k&1)&&!(cm>>k&1)&&!safe[k]))continue;
   add(T,A,B,'nonstar');
  }
 }
 for(let u=0;u<n;u++){
  const N=[];for(let i=1;i<n;i++){let v=(u+i)%n;if(H>>id[u][v]&1)N.push(v);}
  for(let i=0;i<N.length;i++)for(let j=i;j<N.length&&safe[id[u][N[j]]];j++)if(j>i){
   const B=N.slice(i,j+1),T=[u,...B].sort((a,b)=>a-b);add(T,[u],B,'star');
  }
 }
 return {E,id,safe,tiles};
}
function dpSolve(n,H,D,M){
 const {E,id,safe,tiles}=M;
 if(n<=1)return 0;
 const dp=Array.from({length:n},()=>Array.from({length:n},()=>[INF,INF])),pick=Array.from({length:n},()=>Array.from({length:n},()=>[null,null]));
 function residual(e,covered){return covered||!(H>>e&1)||(D>>e&1)?0:1;}
 for(let i=0;i+1<n;i++)dp[i][i+1][0]=0;
 for(let len=2;len<n;len++)for(let i=0;i+len<n;i++){
  const j=i+len,e=id[i][j];if(!safe[e])continue;
  const cand=tiles[i][j].slice();for(let k=i+1;k<j;k++)if(safe[id[i][k]]&&safe[id[k][j]])cand.push({T:[i,k,j],mask:0,cost:0,kind:'triangle'});
  for(let tile of cand){
   const {T,mask,cost}=tile,b=mask>>e&1;let v=cost,bits=[];
   for(let k=1;k<T.length;k++){
    let a=T[k-1],z=T[k],side=id[a][z],c=mask>>side&1;
    const x=dp[a][z][0]+residual(side,c),y=dp[a][z][1];let q=x<=y?0:1;bits.push(q);v+=Math.min(x,y);
   }
   if(v<dp[i][j][b]){dp[i][j][b]=v;pick[i][j][b]={tile,bits};}
  }
  stats.dpStates+=2;
 }
 const e=id[0][n-1],x=dp[0][n-1][0]+residual(e,0),y=dp[0][n-1][1],b=x<=y?0:1,val=Math.min(x,y);
 if(val>=INF)return INF;
 const Q=[];function edge(a,z,covered){const e=id[a][z];if(!covered&&(H>>e&1))Q.push({T:[a,z],mask:1<<e,cost:D>>e&1?0:1});}
 function walk(i,j,b){
  if(j===i+1){assert.equal(b,0);return;}
  let {tile,bits}=pick[i][j][b];if(tile.cost)Q.push(tile);
  for(let k=1;k<tile.T.length;k++){let a=tile.T[k-1],z=tile.T[k],e=id[a][z],c=tile.mask>>e&1;walk(a,z,bits[k-1]);edge(a,z,c||bits[k-1]);}
 }
 walk(0,n-1,b);edge(0,n-1,b);
 let cov=0,cost=0;for(let i=0;i<Q.length;i++){
  cov|=Q[i].mask;cost+=Q[i].cost;stats.reconstructedObjects++;stats.reconstructedDemandEdges+=pop(Q[i].mask);
  for(let j=0;j<i;j++){stats.reconstructedPairChecks++;assert(compatible(Q[i].T,Q[j].T));}
 }
 assert.equal(cov,H);assert.equal(cost,val);return val;
}
// Independent exhaustive grouped-bank family packing, without the DP subdivision,
// crossing-component candidate reduction or contiguous-star candidate restriction.
function bruteSetup(n,H,meta){
 const {E,id}=meta,P=[];
 for(let m=1;m<(1<<n);m++)if(pop(m)>=2){
  const T=Array.from({length:n},(_,i)=>i).filter(i=>m>>i&1);
  for(let [A,B] of allSplits(T)){
   let mask=bankMask(A,B,id);if(mask&~H)continue;
   // Necessity-only deletion: if a demanded edge outside this bank alternates
   // with two bank terminals, no compatible family can cover that edge.
   let bad=false;for(let k=0;k<E.length;k++)if((H>>k&1)&&!(mask>>k&1)){
    for(let i=0;i<T.length&&!bad;i++)for(let j=0;j<i;j++)if(cross(...E[k],T[i],T[j])){bad=true;break;}
    if(bad)break;
   }
   if(!bad)P.push({T,mask});
  }
 }
 const bits=P.map((_,i)=>1n<<BigInt(i)),cover=E.map((_,e)=>P.flatMap((p,i)=>p.mask>>e&1?[i]:[])),compat=P.map((a,i)=>P.reduce((m,b,j)=>i!==j&&compatible(a.T,b.T)?m|bits[j]:m,0n));
 stats.oracleCandidates+=P.length;return {P,bits,cover,compat,all:(1n<<BigInt(P.length))-1n};
}
function bruteSolve(H,D,M){
 const {P,bits,cover,compat,all}=M,cost=P.map(p=>p.T.length===2&&(D&p.mask)?0:1),memo=new Map();
 function go(rem,avail){
  stats.oracleNodes++;if(!rem)return 0;
  const key=rem+'/'+avail;if(memo.has(key))return memo.get(key);
  let best=null;for(let e=0;e<cover.length;e++)if(rem>>e&1){
   const list=cover[e].filter(i=>avail&bits[i]);if(!list.length){memo.set(key,INF);return INF;}
   if(best===null||list.length<best.length)best=list;
  }
  best.sort((i,j)=>cost[i]-cost[j]||pop(P[j].mask&rem)-pop(P[i].mask&rem));
  let val=INF;for(let i of best){val=Math.min(val,cost[i]+go(rem&~P[i].mask,avail&compat[i]));if(val===0)break;}
  memo.set(key,val);return val;
 }
 return go(H,all);
}
let rng=0x12345678;function rand(){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng;}
const rows=[];
for(let n=1;n<=6;n++){
 const meta=pairs(n), m=meta.E.length,prev={...stats};
 for(let H=0;H<(1<<m);H++){
  stats.graphs++;const M=setup(n,H,meta),B=bruteSetup(n,H,meta);
  const Ds=[0,H,rand()&H];for(let D of Ds){
   stats.cases++;const a=dpSolve(n,H,D,M),b=bruteSolve(H,D,B);
   assert.equal(a,b,JSON.stringify({n,H,D,a,b}));
   if(a<INF)stats.possible++;else stats.impossible++;
  }
 }
 rows.push({n,graphs:stats.graphs-prev.graphs,cases:stats.cases-prev.cases,possible:stats.possible-prev.possible,oracleNodes:stats.oracleNodes-prev.oracleNodes});
}
for(let n=7;n<=8;n++){
 const meta=pairs(n),m=meta.E.length,prev={...stats};
 for(let rep=0;rep<150;rep++){
  stats.graphs++;let H=rand()&((1<<m)-1);
  if(rep%3===0)H&=rand();else if(rep%3===1)H|=rand()&((1<<m)-1);H>>>=0;
  const M=setup(n,H,meta),B=bruteSetup(n,H,meta);for(let D of [0,H,rand()&H]){
   stats.cases++;const a=dpSolve(n,H,D,M),b=bruteSolve(H,D,B);assert.equal(a,b,JSON.stringify({n,H,D,a,b}));if(a<INF)stats.possible++;else stats.impossible++;
  }
 }
 rows.push({n,graphs:stats.graphs-prev.graphs,cases:stats.cases-prev.cases,possible:stats.possible-prev.possible,oracleNodes:stats.oracleNodes-prev.oracleNodes});
}
console.log(JSON.stringify({stats,rows},null,2));

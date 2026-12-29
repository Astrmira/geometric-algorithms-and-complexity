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

// Cubic implementation. The earlier O(n^4) recurrence and all-bank oracle
// are both retained as independent cost controls in this replay.
let cubicStats={safeRectangleQueries:0,componentScanSteps:0,linkedDeletes:0,nonstarTiles:0,implicitStars:0,prefixReferences:0,prefixEntryUpdates:0,constantStarEvaluations:0,emptyTriangles:0,cases:0};
function cubicSetup(n,H,meta){
 const {E,id}=meta,m=E.length;
 const P=Array.from({length:n+1},()=>Array(n+1).fill(0));for(let i=1;i<=n;i++)for(let j=1;j<=n;j++)P[i][j]=P[i-1][j]+P[i][j-1]-P[i-1][j-1]+Number(i!==j&&(H>>id[i-1][j-1]&1));
 function rect(a,b,c,d){if(a>b||c>d)return 0;return P[b+1][d+1]-P[a][d+1]-P[b+1][c]+P[a][c];}
 const safe=E.map(([i,j])=>{cubicStats.safeRectangleQueries++;return rect(i+1,j-1,0,i-1)+rect(i+1,j-1,j+1,n-1)===0;});
 const rt=Array(n).fill(-1),rh=rt.slice(),ct=rt.slice(),ch=rt.slice(),rp=Array(m).fill(-1),rn=rp.slice(),cp=rp.slice(),cn=rp.slice(),live=Array(m).fill(false);
 for(let e=0;e<m;e++)if(H>>e&1){
  const [i,j]=E[e];live[e]=true;rp[e]=rt[i];if(rt[i]<0)rh[i]=e;else rn[rt[i]]=e;rt[i]=e;
  cp[e]=ct[j];if(ct[j]<0)ch[j]=e;else cn[ct[j]]=e;ct[j]=e;
 }
 function del(e){assert(live[e]);live[e]=false;const [i,j]=E[e];
  if(rp[e]<0)rh[i]=rn[e];else rn[rp[e]]=rn[e];if(rn[e]<0)rt[i]=rp[e];else rp[rn[e]]=rp[e];
  if(cp[e]<0)ch[j]=cn[e];else cn[cp[e]]=cn[e];if(cn[e]<0)ct[j]=cp[e];else cp[cn[e]]=cp[e];
  cubicStats.linkedDeletes++;
 }
 const C=[],cid=Array(m).fill(-1);
 for(let e=0;e<m;e++)if(live[e]){
  let L=[e];del(e);for(let v of L){
   const [i,j]=E[v];for(let k=i+1;k<j;k++){cubicStats.componentScanSteps++;while(rt[k]>=0&&E[rt[k]][1]>j){const x=rt[k];del(x);L.push(x);}}
   for(let l=i+1;l<j;l++){cubicStats.componentScanSteps++;while(ch[l]>=0&&E[ch[l]][0]<i){const x=ch[l];del(x);L.push(x);}}
  }
  if(L.length>=2){for(let v of L)cid[v]=C.length;C.push(L);}
 }
 const tiles=Array.from({length:n},()=>Array.from({length:n},()=>[])),stars=Array.from({length:n},()=>Array.from({length:n},()=>[]));
 for(let ci=0;ci<C.length;ci++){
  const L=C[ci],T=[...new Set(L.flatMap(e=>E[e]))].sort((a,b)=>a-b),A0=new Map(T.map(v=>[v,[]]));
  for(let e of L){const [u,v]=E[e];A0.get(u).push(v);A0.get(v).push(u);}
  let comp=0,colors=new Map(),ok=true;for(let u of T)if(!colors.has(u)){colors.set(u,0);comp++;const Q=[u];for(let v of Q)for(let w of A0.get(v))if(!colors.has(w)){colors.set(w,colors.get(v)^1);Q.push(w);}else if(colors.get(v)===colors.get(w))ok=false;}
  let choices=[];if(ok&&comp===1)choices=[[T.filter(v=>!colors.get(v)),T.filter(v=>colors.get(v))]];else if(ok&&comp===2&&T.length===4&&L.length===2)choices=allSplits(T);
  for(let [A,B] of choices){
   if(A.length<2||B.length<2||!grouped(T,A))continue;
   let start=T.findIndex((x,i)=>A.includes(x)&&B.includes(T[(i+T.length-1)%T.length]));assert(start>=0);
   const TT=T.slice(start).concat(T.slice(0,start));A=TT.slice(0,A.length);B=TT.slice(A.length);
   const mask=bankMask(A,B,id),e0=id[A[0]][B[B.length-1]],e1=id[A[A.length-1]][B[0]];
   if(mask&~H||!safe[e0]||!safe[e1]||L.length!==A.length*B.length-2)continue;
   let bad=false;for(let a of A)for(let b of B){const e=id[a][b];if(e!==e0&&e!==e1&&cid[e]!==ci)bad=true;}
   for(let i=0;i<T.length;i++){if(!safe[id[T[i]][T[(i+1)%T.length]]])bad=true;for(let j=0;j<i;j++)if(i-j!==1&&i-j!==T.length-1){let e=id[T[i]][T[j]];if(H>>e&1&&!(mask>>e&1))bad=true;}}
   if(!bad){tiles[T[0]][T[T.length-1]].push({T,mask});cubicStats.nonstarTiles++;}
  }
 }
 const fans=[],refs=E.map(()=>[]);
 for(let u=0;u<n;u++){
  const N=[];for(let d=1;d<n;d++){const v=(u+d)%n;if(H>>id[u][v]&1)N.push(v);}
  const h=N.filter(v=>v>u).length,bad=[0];for(let k=0;k+1<N.length;k++){
   const e=id[N[k]][N[k+1]];bad.push(bad[bad.length-1]+Number(!safe[e]));if(k!==h-1){refs[e].push([u,k]);cubicStats.prefixReferences++;}
  }
  fans.push({N,h});
  for(let a=0;a<N.length;a++)for(let z=a;z<N.length&&safe[id[u][N[z]]];z++)if(z>a&&bad[z]===bad[a]){
   let i,j,b;if(z<h){i=u;j=N[z];b=1;}else if(a>=h){i=N[a];j=u;b=1;}else{i=N[h];j=N[h-1];b=0;}
   assert(i<j&&safe[id[i][j]]);stars[i][j].push({u,a,z,b});cubicStats.implicitStars++;
  }
 }
 return {E,id,safe,tiles,stars,fans,refs};
}
function cubicSolve(n,H,D,M){
 cubicStats.cases++;
 if(n<=1)return 0;
 const {E,id,safe,tiles,stars,fans,refs}=M;
 const dp=Array.from({length:n},()=>Array.from({length:n},()=>[INF,INF]));
 const sums=fans.map(f=>Array(f.N.length+1).fill(0)),bad=fans.map(f=>Array(f.N.length+1).fill(0)),known=fans.map(f=>Array(f.N.length+1).fill(0));
 function residual(e){return !(H>>e&1)||(D>>e&1)?0:1;}
 function f(i,j){if(i>j)[i,j]=[j,i];return Math.min(dp[i][j][0]+residual(id[i][j]),dp[i][j][1]);}
 function g(i,j){if(i>j)[i,j]=[j,i];return Math.min(...dp[i][j]);}
 function update(i,j){const e=id[i][j],w=f(i,j);for(let [u,k] of refs[e])for(let p=k+1;p<=fans[u].N.length;p++){cubicStats.prefixEntryUpdates++;known[u][p]++;if(w>=INF)bad[u][p]++;else sums[u][p]+=w;}}
 function sum(u,a,z){if(z<=a)return 0;assert.equal(known[u][z]-known[u][a],z-a);return bad[u][z]>bad[u][a]?INF:sums[u][z]-sums[u][a];}
 for(let i=0;i+1<n;i++){dp[i][i+1][0]=0;update(i,i+1);}
 for(let len=2;len<n;len++)for(let i=0;i+len<n;i++){
  const j=i+len,e=id[i][j];
  if(safe[e]){
   for(let k=i+1;k<j;k++)if(safe[id[i][k]]&&safe[id[k][j]]){cubicStats.emptyTriangles++;dp[i][j][0]=Math.min(dp[i][j][0],f(i,k)+f(k,j));}
   for(let {T,mask} of tiles[i][j]){let v=1;for(let k=1;k<T.length;k++)v+=(mask>>id[T[k-1]][T[k]]&1)?g(T[k-1],T[k]):f(T[k-1],T[k]);const b=mask>>e&1;dp[i][j][b]=Math.min(dp[i][j][b],v);}
   for(let {u,a,z,b} of stars[i][j]){
    cubicStats.constantStarEvaluations++;const {N,h}=fans[u];let v=1;
    if(z<h)v+=g(u,N[a])+sum(u,a,z);
    else if(a>=h)v+=g(N[z],u)+sum(u,a,z);
    else v+=g(u,N[a])+g(N[z],u)+sum(u,a,h-1)+sum(u,h,z);
    dp[i][j][b]=Math.min(dp[i][j][b],v);
   }
  }
  update(i,j);
 }
 return Math.min(INF,dp[0][n-1][0]+residual(id[0][n-1]),dp[0][n-1][1]);
}

let rng=0x12345678;function rand(){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng;}
const rows=[];
for(let n=1;n<=6;n++){
 const meta=pairs(n), m=meta.E.length,prev={...stats};
 for(let H=0;H<(1<<m);H++){
  stats.graphs++;const M=setup(n,H,meta),B=bruteSetup(n,H,meta),F=cubicSetup(n,H,meta);
  const Ds=[0,H,rand()&H];for(let D of Ds){
   stats.cases++;const a=dpSolve(n,H,D,M),b=bruteSolve(H,D,B);
   assert.equal(a,b,JSON.stringify({n,H,D,a,b}));assert.equal(cubicSolve(n,H,D,F),a,JSON.stringify({n,H,D,a,cubic:true}));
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
  const M=setup(n,H,meta),B=bruteSetup(n,H,meta),F=cubicSetup(n,H,meta);for(let D of [0,H,rand()&H]){
   stats.cases++;const a=dpSolve(n,H,D,M),b=bruteSolve(H,D,B);assert.equal(a,b,JSON.stringify({n,H,D,a,b}));assert.equal(cubicSolve(n,H,D,F),a,JSON.stringify({n,H,D,a,cubic:true}));if(a<INF)stats.possible++;else stats.impossible++;
  }
 }
 rows.push({n,graphs:stats.graphs-prev.graphs,cases:stats.cases-prev.cases,possible:stats.possible-prev.possible,oracleNodes:stats.oracleNodes-prev.oracleNodes});
}
console.log(JSON.stringify({stats,cubicStats,rows},null,2));

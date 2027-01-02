
"use strict";
const R={physicalBanks:0,forcedTrees:0,randomTrees:0,noQualY:0,noQualSelectors:0,qualY:0,qualPairs:0,gapStates:0,mainP:0,mainS:0,unblockedP:0,unblockedS:0,oneBlockP:0,oneBlockS:0,twoBlockP:0,twoBlockS:0,blockerOwnGap:0,blockerHelperRepairP:0,blockerHelperRepairS:0,blockerLeafRepair:0,repairTurns:0,fullCaps:0,capTurns:0,cupTurns:0,patchedPrefixTurns:0,patchedSuffixTurns:0};
function ck(x,msg="assert"){if(!x)throw Error(msg)}
function eq(a,b){return a.every((x,i)=>x===b[i])}
function le(a,b){return a.every((x,i)=>x<=b[i])}
function V(a,p){return a.every((x,i)=>x>=0&&x<=p&&(!i||a[i-1]>=x))}
function W(a,p){return [p,...a.slice(0,-1).map(x=>x+1)]}
function A(a,p,j){return W(a,p).slice(0,j).concat(a.slice(j))}
function tr(a,p){return Array.from({length:p},(_,i)=>a.filter(x=>x>=i+1).length)}
function ideals(p,q){let Z=[];function rec(a,m){if(a.length===q){Z.push(a);return}for(let x=0;x<=m;x++)rec(a.concat(x),x)}rec([],p);return Z}
let seed=8301427;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed*n/4294967296)}
function sample(p,q,a){let E=Array.from({length:q-1},()=>rnd(p)).sort((x,y)=>y-x).concat(0),D=[E],J=Array.from({length:4},(_,i)=>a+i),T=[];for(let i=3;i>0;i--){let j=rnd(i+1);[J[i],J[j]]=[J[j],J[i]]}for(let i=0;i<4;i++){let u=i<3?0:3,j=J[i],C=[];for(let x=0;x<p;x++)if(x!==D[u][j-1]){let G=D[u].slice();G[j-1]=x;if(V(G,p-1))C.push(G)}if(!C.length)return null;let G=C[rnd(C.length)];T.push({u,v:D.length,j});D.push(G)}return {D,T,a,b:a+3}}
function force(D0,edge){let D=[D0],T=[];for(let [u,j,x]of edge){let G=D[u].slice();G[j-1]=x;ck(!eq(G,D[u]));T.push({u,v:D.length,j});D.push(G)}let a=Math.min(...edge.map(x=>x[1]));return {D,T,a,b:a+3}}
function inc(T,v){return T.flatMap(e=>e.u===v?[{v:e.v,j:e.j}]:e.v===v?[{v:e.u,j:e.j}]:[]).sort((a,b)=>a.j-b.j)}
function qualPair(D,v,A0,B0){let j=A0.j,k=B0.j,E=D[A0.v],F=D[B0.v],Z=D[v];if(E[j-1]<Z[j-1]&&F[k-1]>Z[k-1]&&(k>j+1||E[j-1]>Z[k-1]&&F[k-1]<Z[j-1]))return {center:v,elo:A0.v,fhi:B0.v,j,k,E,F,Z};return null}
function pairs(D,T){let out=[];for(let v=0;v<D.length;v++){let I=inc(T,v);for(let i=0;i<I.length;i++)for(let j=i+1;j<I.length;j++){let Q=qualPair(D,v,I[i],I[j]);if(Q)out.push(Q)}}return out}
function chain(G,p,holes){let {E,F,j,k,Z}=G,arr=[E],X=E.slice();function step(c,h){while(X[c-1]<h){X=X.slice();X[c-1]++;ck(V(X,p-1));arr.push(X)}}if(k>j+1||F[k-1]<=E[j-1]){step(k,F[k-1]);step(j,F[j-1])}else{step(k,Z[k-1]+1);step(j,Z[j-1]-1);step(k,F[k-1]);step(j,F[j-1])}ck(eq(X,F));for(let Y of arr.slice(1,-1)){ck(!le(Y,Z)&&!le(Z,Y));for(let t=1;t<Y.length;t++)ck(!holes.has(A(Y,p,t).join()));R.gapStates++}return {plus:arr[1],minus:arr.at(-2)}}
function hybridCap(E,F,p){let P=[];ck(le(E,F)&&F.every((x,i)=>x<=E[i]+1));for(let j=E.length;j>=0;j--)P.push(W(E,p).slice(0,j).concat(F.slice(j)));return P}
function hybridCup(E,F,p){let q=E.length,e=tr(E,p),f=tr(F,p),P=[];ck(le(E,F)&&F.every((x,i)=>x<=E[i]+1));for(let j=p;j>=0;j--)P.push(tr(W(e,q).slice(0,j).concat(f.slice(j)),q));return P}
function testY(Y,p,q,ph,forced){let {D,T,a,b}=Y;ck(D.every(x=>V(x,p-1)));let holes=new Set(T.map(e=>A(D[e.u],p,e.j).join()));ck(holes.size===4);for(let i=0;i<D.length;i++){let got=[];for(let j=1;j<q;j++)if(holes.has(A(D[i],p,j).join()))got.push(j);ck(got.join()===inc(T,i).map(e=>e.j).join())}if(forced)R.forcedTrees++;else R.randomTrees++;let Q=pairs(D,T);
function full(P,E,F){ck(P.length===q+1&&eq(P[0],W(E,p))&&eq(P.at(-1),F)&&P.every(x=>!holes.has(x.join())));let C=hybridCup(E,F,p);ck(C.length===p+1&&C.every(x=>!holes.has(x.join())));R.capTurns+=ph.turn(P,false);R.cupTurns+=ph.turn(C,true);R.fullCaps++}
function padRepair(v,lo,hi,path){let X=D[v],P=[];for(let j=q;j>hi;j--)P.push(A(X,p,j));P.push(...path);for(let j=lo-1;j>=0;j--)P.push(A(X,p,j));full(P,X,X)}
if(!Q.length){R.noQualY++;let found=false;for(let X of D){let w=ph.repair(X,a-1,b+1,holes,true);if(w){found=true;R.noQualSelectors++;padRepair(D.indexOf(X),a-1,b+1,w);break}}ck(found,"real noqual ordinary slot selector");return}
R.qualY++;R.qualPairs+=Q.length;
for(let G of Q){let {plus,minus}=chain(G,p,holes);for(let side of ["P","S"]){let v=side==="P"?G.elo:G.fhi,edge=side==="P"?G.j:G.k,cut=side==="P"?G.k:G.j,block=inc(T,v).filter(e=>side==="P"?e.j>cut:e.j<cut),E=side==="P"?D[v]:minus,F=side==="P"?plus:D[v],P=hybridCap(E,F,p);R["main"+side]++;if(!block.length){R["unblocked"+side]++;full(P,E,F);continue}ck(block.length<=2&&block.every(e=>e.j!==edge&&inc(T,e.v).length===1&&Math.abs(e.j-edge)>=2));R[(block.length===1?"oneBlock":"twoBlock")+side]++;let lo=block[0].j-1,hi=block.at(-1).j+1;
if(block.length===2){let own=qualPair(D,v,block[0],block[1]);if(own){R.blockerOwnGap++;let o=chain(own,p,holes);full(hybridCap(own.E,o.plus,p),own.E,o.plus);full(hybridCap(o.minus,own.F,p),o.minus,own.F);continue}}
let helper=ph.repair(D[v],lo,hi,holes,false),found=!!helper;if(helper){R["blockerHelperRepair"+side]++;let i0=q-hi,i1=q-lo;ck(eq(P[i0],helper[0])&&eq(P[i1],helper.at(-1)));let T0=P.slice(0,i0).concat(helper,P.slice(i1+1));R[side==="P"?"patchedPrefixTurns":"patchedSuffixTurns"]+=ph.turn(T0,false);full(T0,E,F)}
for(let e of block){let w=ph.repair(D[e.v],lo,hi,holes,false);if(w){found=true;R.blockerLeafRepair++;padRepair(e.v,lo,hi,w)}}ck(found,"no blocker-side ordinary selector");}}
}
const forced=[
 {p:4,q:5,Y:force([3,2,1,0,0],[[0,2,1],[0,3,2],[0,1,2],[3,4,1]])},
 {p:4,q:5,Y:force([2,1,1,0,0],[[0,3,0],[0,4,1],[0,1,3],[3,2,2]])},
 {p:5,q:5,Y:force([4,3,3,2,0],[[0,1,3],[0,2,4],[0,4,1],[3,3,2]])},
 {p:4,q:7,Y:force([3,3,2,1,0,0,0],[[0,3,1],[0,4,2],[0,2,2],[3,5,1]])},
 {p:4,q:7,Y:force([3,2,1,1,0,0,0],[[0,4,0],[0,5,1],[0,2,3],[3,3,2]])},
 {p:6,q:5,Y:force([4,3,3,0,0],[[0,3,2],[0,4,1],[0,1,5],[3,2,4]])},
 {p:6,q:5,Y:force([5,2,2,1,0],[[0,1,3],[0,2,4],[0,4,0],[3,3,1]])}
];
let rng=9187;function coin(){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng&65536}
function physical(p,q,mode){if(!p||!q)return [[0n,0n]];let low=mode===0||mode>1&&coin(),L=physical(p-(low?0:1),q-(low?1:0),mode),K=physical(p-(low?1:0),q-(low?0:1),mode),X=L.at(-1)[0]+1n,minL=L.reduce((a,b)=>a<b[1]?a:b[1],L[0][1]),maxL=L.reduce((a,b)=>a>b[1]?a:b[1],L[0][1]),maxK=K.reduce((a,b)=>a>b[1]?a:b[1],K[0][1]),minK=K.reduce((a,b)=>a>b[1]?a:b[1],K[0][1]);let dy;if(low)dy=minL-maxK-1n;else{let S=1n;for(let B of [L,K])for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){let s=(B[j][1]-B[i][1])/(B[j][0]-B[i][0])+2n;if(s>S)S=s}dy=maxL-minK+S*(X+K.at(-1)[0])+1n}let P=L.concat(K.map(([x,y])=>[x+X,y+dy])),M=1n;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)if(P[j][1]-P[i][1]<0n){let a=(P[i][1]-P[j][1])/(P[j][0]-P[i][0])+1n;if(a>M)M=a}return P.map(([x,y])=>[x,y+M*x])}

function bank(p,q,mode,a){let P=physical(p,q,mode),n=P.length,Z=(i,j,k)=>(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[k][0]-P[i][0])*(P[j][1]-P[i][1]),U=Array.from({length:n},()=>Array(n).fill(0)),C=U.map(x=>x.slice());for(let j=n-1;j>=0;j--)for(let i=0;i<j;i++){U[i][j]=C[i][j]=1;for(let k=j+1;k<n;k++){let d=Z(i,j,k);ck(d!==0n);if(d>0n)U[i][j]=Math.max(U[i][j],U[j][k]+1);else C[i][j]=Math.max(C[i][j],C[j][k]+1)}}let O=U.map((u,i)=>Array.from({length:q},(_,c)=>Math.max(0,...u.filter((x,j)=>C[i][j]>c)))),idx=new Map(O.map((a,i)=>[a.join(),i]));ck(idx.size===n&&n===ideals(p,q).length&&O.every(x=>V(x,p))&&U.every(x=>x.every(y=>y<=p))&&C.every(x=>x.every(y=>y<=q)));R.physicalBanks++;
function turn(L,cup){let x=L.map(a=>idx.get(a.join()));ck(x.every((v,i)=>v!==undefined&&(!i||x[i-1]<v)));for(let i=2;i<x.length;i++){ck(cup?Z(x[i-2],x[i-1],x[i])>0n:Z(x[i-2],x[i-1],x[i])<0n);let mat=cup?C:U;ck(mat[x[i-2]][x[i-1]]<=mat[x[i-1]][x[i]])}return Math.max(0,x.length-2)}
function repair(D,lo,hi,holes,slot){let a0=A(D,p,hi),b0=A(D,p,lo),start=idx.get(a0.join()),end=idx.get(b0.join());ck(!holes.has(a0.join())&&!holes.has(b0.join()));let allow=O.flatMap((x,i)=>!holes.has(x.join())&&le(x,a0)&&le(b0,x)?[i]:[]),S=new Map([[start,{u:D[hi-1]+1,P:[start]}]]);for(let j=hi;j>lo;j--){let T=new Map(),L=j===lo+1;for(let [i,path]of S)for(let k of allow)if(i<k&&(!L||k===end)&&le(O[k],O[i])){let u=U[i][k];if(u<path.u||(L&&lo>0&&u>D[lo-1]+1))continue;if(slot&&(u<D[j-1]+1||u>W(D,p)[j-1]))continue;let old=T.get(k);if(!old||old.u>u)T.set(k,{u,P:path.P.concat(k)})}S=T;if(!S.size)break}if(!S.has(end))return null;let R0=S.get(end).P.map(i=>O[i]);ck(R0.length===hi-lo+1);R.repairTurns+=turn(R0,false);return R0}
let ph={turn,repair};
for(let z of forced)if(z.p===p&&z.q===q)testY(z.Y,p,q,ph,true);
for(let i=0;i<100;i++){let Y=sample(p,q,a);if(Y)testY(Y,p,q,ph,false)}}
for(let m=0;m<3;m++){bank(4,5,m,1);bank(5,5,m,1);bank(4,7,m,2)}bank(6,5,0,1);
console.log(JSON.stringify(R,null,2));

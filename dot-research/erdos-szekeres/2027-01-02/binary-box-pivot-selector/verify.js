"use strict";
const R={symbolicBanks:0,maxDepth:0,allCells:0,symbolicEdges:0,boundaryA:0,boundaryB:0,physicalBanks:0,physicalBoxes:0,physicalMaxDepth:0,physicalCapTurns:0,physicalCupTurns:0,rectanglePaths:0,fullCaps:0,physicalPivotRows:{}};
function ck(x,msg="assert"){if(!x)throw Error(msg)}
function eq(a,b){return a.every((x,i)=>x===b[i])}
function le(a,b){return a.every((x,i)=>x<=b[i])}
function V(a,p){return a.every((x,i)=>x>=0&&x<=p&&(!i||a[i-1]>=x))}
function W(a,p){return [p,...a.slice(0,-1).map(x=>x+1)]}
function A(a,p,j){return W(a,p).slice(0,j).concat(a.slice(j))}
function tr(a,p){return Array.from({length:p},(_,i)=>a.filter(x=>x>=i+1).length)}
function ideals(p,q){let Z=[];function rec(a,m){if(a.length===q){Z.push(a);return}for(let x=0;x<=m;x++)rec(a.concat(x),x)}rec([],p);return Z}
function diff(X,Y){ck(le(Y,X)&&!eq(X,Y));let z=[];for(let j=0;j<X.length;j++)for(let u=Y[j]+1;u<=X[j];u++)z.push([u,j+1]);return z}
function checkPath(P,coord,M=new Map()){let prev=0,n=0;for(let i=0;i+1<P.length;i++){let ds=diff(P[i],P[i+1]);if(M.has(i))ds=ds.filter(x=>x[1]===M.get(i));ck(ds.length);let z=ds.map(x=>x[coord]);ck(Math.min(...z)>=prev,"rank strip");prev=Math.max(...z);n+=z.length}return n}
function ranks(P,M){let first=diff(P[0],P[1]),last=diff(P.at(-2),P.at(-1));if(M.has(0))first=first.filter(x=>x[1]===M.get(0));if(M.has(P.length-2))last=last.filter(x=>x[1]===M.get(P.length-2));return [Math.min(...first.map(x=>x[0])),Math.max(...last.map(x=>x[0]))]}
function checkWindow(w,p,holes,physical){let {P,M,D,hi,lo}=w;ck(P.length===hi-lo+1&&eq(P[0],A(D,p,hi))&&eq(P.at(-1),A(D,p,lo)));ck(P.every(x=>!holes.has(x.join())&&V(x,p)));let [a,b]=ranks(P,M);if(hi>0)ck(a>=D[hi-1]+1);if(lo>0)ck(b<=D[lo-1]+1);if(physical)physical.turn(P,false);else checkPath(P,0,M)}


let seed=298718739;function rnd(n){ck(n>0);seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed*n/4294967296)}
function mix(L,H,lo,hi,on){return L.map((w,k)=>k+1>=lo&&k+1<=hi?on?H[k]:L[k]:on?w:H[k])}
function solve(L,H,p,a,b,cell,ph=null){
let q=L.length,i=cell[1];ck(a<=i&&i<=b+1);
let X=mix(L,H,i,b,true),path=[A(X,p,b+1)],tags=[];
for(let j=b;j>=i;j--){path.push(A(mix(L,H,i,j-1,true),p,b+1));tags.push(j+1)}
ck(eq(path.at(-1),A(L,p,b+1)));
path.push(A(H,p,a-1));tags.push(i);
for(let j=i-1;j>=a;j--){path.push(A(mix(L,H,j,i-1,false),p,a-1));tags.push(j)}
ck(eq(path.at(-1),A(X,p,a-1))&&path.length===b-a+3);
ck(path.every(x=>V(x,p)));
let before=0;for(let t=0;t+1<path.length;t++){let ds=diff(path[t],path[t+1]);if(t===b-i+1){ck(ds.some(z=>eq(z,cell)));ds=[cell]}else ck(ds.every(z=>z[1]===tags[t]));let lo=Math.min(...ds.map(z=>z[0])),hi=Math.max(...ds.map(z=>z[0]));if(t===0)ck(lo>=X[b]+1);if(t+2===path.length)ck(hi<=W(X,p)[a-1]);ck(lo>=before);R.symbolicEdges++;before=hi}
if(ph){R.physicalCapTurns+=ph.turn(path,false);let cap=[W(X,p)];for(let j=q-1;j>=b+1;j--)cap.push(A(X,p,j));ck(eq(cap.at(-1),path[0]));cap.push(...path.slice(1));for(let j=a-2;j>=0;j--)cap.push(A(X,p,j));ck(cap.length===q+1&&eq(cap.at(-1),X));R.physicalCapTurns+=ph.turn(cap,false);
let E=tr(X,p),Q=[];for(let j=p;j>=0;j--)Q.push(tr(A(E,q,j),q));ck(eq(Q[0],W(X,p))&&eq(Q.at(-1),X));R.physicalCupTurns+=ph.turn(Q,true);R.fullCaps++;R.physicalPivotRows[String(i-a)]??=0;R.physicalPivotRows[String(i-a)]++}
return {X,path}
}
function trial(L,H,p,a,b,ph=null){
let q=L.length;ck(V(L,p-1)&&V(H,p-1)&&L[q-1]===0&&H[q-1]===0);for(let j=a;j<=b;j++){ck(H[j-1]>L[j-1]);if(j>1)ck(H[j-1]<=L[j-2])}
let ds=diff(A(L,p,b+1),A(H,p,a-1));ck(ds.length&&ds.every(x=>a<=x[1]&&x[1]<=b+1));
R.symbolicBanks++;R.maxDepth=Math.max(R.maxDepth,b-a+1);if(a===1)R.boundaryA++;if(b===q-1)R.boundaryB++;for(let cell of ds){solve(L,H,p,a,b,cell);R.allCells++}
if(ph){let cell=ph.rank(A(L,p,b+1),A(H,p,a-1));solve(L,H,p,a,b,cell,ph);R.physicalBoxes++;R.physicalMaxDepth=Math.max(R.physicalMaxDepth,b-a+1);if(b===a+1)R.rectanglePaths++}
}
function randomBox(p,q,a,b){
let L=Array(q).fill(0),H=L.slice(),v=p-1;
for(let j=1;j<q;j++){
if(a<=j&&j<=b){let need=b-j;if(v<need+1)return null;let h=need+1+rnd(v-need),l=need+rnd(h-need);H[j-1]=h;L[j-1]=l;v=l}
else {let need=j<a?b-a+1:0;if(v<need)return null;let z=need+rnd(v-need+1);L[j-1]=H[j-1]=z;v=z}
}return [L,H]
}
let rng=9187;function coin(){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng&65536}
function physical(p,q,mode){if(!p||!q)return [[0n,0n]];let low=mode===0||mode>1&&coin(),L=physical(p-(low?0:1),q-(low?1:0),mode),K=physical(p-(low?1:0),q-(low?0:1),mode),X=L.at(-1)[0]+1n,minL=L.reduce((a,b)=>a<b[1]?a:b[1],L[0][1]),maxL=L.reduce((a,b)=>a>b[1]?a:b[1],L[0][1]),maxK=K.reduce((a,b)=>a>b[1]?a:b[1],K[0][1]),minK=K.reduce((a,b)=>a>b[1]?a:b[1],K[0][1]);let dy;if(low)dy=minL-maxK-1n;else{let S=1n;for(let B of [L,K])for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){let s=(B[j][1]-B[i][1])/(B[j][0]-B[i][0])+2n;if(s>S)S=s}dy=maxL-minK+S*(X+K.at(-1)[0])+1n}let P=L.concat(K.map(([x,y])=>[x+X,y+dy])),M=1n;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)if(P[j][1]-P[i][1]<0n){let a=(P[i][1]-P[j][1])/(P[j][0]-P[i][0])+1n;if(a>M)M=a}return P.map(([x,y])=>[x,y+M*x])}

function bank(p,q,mode){let P=physical(p,q,mode),n=P.length,Z=(i,j,k)=>(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[k][0]-P[i][0])*(P[j][1]-P[i][1]),U=Array.from({length:n},()=>Array(n).fill(0)),C=U.map(x=>x.slice());for(let j=n-1;j>=0;j--)for(let i=0;i<j;i++){U[i][j]=C[i][j]=1;for(let k=j+1;k<n;k++){let d=Z(i,j,k);ck(d!==0n);if(d>0n)U[i][j]=Math.max(U[i][j],U[j][k]+1);else C[i][j]=Math.max(C[i][j],C[j][k]+1)}}let O=U.map((u,i)=>Array.from({length:q},(_,c)=>Math.max(0,...u.filter((x,j)=>C[i][j]>c)))),idx=new Map(O.map((a,i)=>[a.join(),i]));ck(idx.size===n&&n===ideals(p,q).length&&O.every(x=>V(x,p))&&U.every(x=>x.every(y=>y<=p))&&C.every(x=>x.every(y=>y<=q)));R.physicalBanks++;
function turn(L,cup){let x=L.map(a=>idx.get(a.join()));ck(x.every((v,i)=>v!==undefined&&(!i||x[i-1]<v)));for(let i=2;i<x.length;i++){ck(cup?Z(x[i-2],x[i-1],x[i])>0n:Z(x[i-2],x[i-1],x[i])<0n);let mat=cup?C:U;ck(mat[x[i-2]][x[i-1]]<=mat[x[i-1]][x[i]])}return Math.max(0,x.length-2)}

function window(a0,b0,loU,hiU,len,holes){
let start=idx.get(a0.join()),end=idx.get(b0.join());if(start===undefined||end===undefined||start>=end)return null;let allow=O.flatMap((x,i)=>!holes.has(x.join())&&le(x,a0)&&le(b0,x)?[i]:[]),S=new Map([[start,{u:loU,P:[start]}]]);for(let j=0;j<len;j++){let T=new Map(),last=j===len-1;for(let [i,path]of S)for(let k of allow)if(i<k&&(!last||k===end)&&le(O[k],O[i])){let u=U[i][k];if(u<path.u||last&&u>hiU)continue;let old=T.get(k);if(!old||old.u>u)T.set(k,{u,P:path.P.concat(k)})}S=T;if(!S.size)break}if(!S.has(end))return null;let P0=S.get(end).P.map(i=>O[i]);turn(P0,false);return P0}

function rank(a,b){return [U[idx.get(a.join())][idx.get(b.join())],C[idx.get(a.join())][idx.get(b.join())]]}

let ph={turn,rank};for(let a=1;a<q;a++)for(let b=a;b<q&&b-a+1<=p-1;b++)for(let k=0;k<40;k++){let Z=randomBox(p,q,a,b);if(Z)trial(Z[0],Z[1],p,a,b,ph)}
}
for(let p=3;p<=6;p++)for(let q=3;q<=6;q++)if(p+q<=10)for(let mode=0;mode<4;mode++)bank(p,q,mode);
for(let k=0;k<10000;k++){let m=1+rnd(20),p=m+1+rnd(30),q=m+1+rnd(10),a=1+rnd(q-m),b=a+m-1,Z=randomBox(p,q,a,b);if(Z)trial(Z[0],Z[1],p,a,b)}
console.log(JSON.stringify(R,null,2));

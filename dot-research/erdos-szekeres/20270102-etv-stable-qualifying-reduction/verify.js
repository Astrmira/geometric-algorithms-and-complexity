
"use strict";
const R={physicalBanks:0,trees:0,qualPairs:0,sideAttempts:0,fullSides:0,crossInitial:0,legacyDisconnectedRuns:0,stableMerges:0,stableTouchingSeparate:0,stableUnits:0,virtualRootUnits:0,nonleafBlock:0,multiRuns:0,emptySide:0,selectorHypothesisPass:0,selectorHypothesisUnknown:0,ordinaryChoices:0,Pchoices:0,Schoices:0,combinations:0,rootSink:0,otherSink:0,mixed:0,rootMixed:0,mixedBase:0,prefixOnly:0,suffixOnly:0,ordinaryOnly:0,capTurns:0,cupTurns:0,repairTurns:0,gapStates:0};
function ck(x,msg="assert"){if(!x)throw Error(msg)}
function eq(a,b){return a.every((x,i)=>x===b[i])}
function le(a,b){return a.every((x,i)=>x<=b[i])}
function V(a,p){return a.every((x,i)=>x>=0&&x<=p&&(!i||a[i-1]>=x))}
function W(a,p){return [p,...a.slice(0,-1).map(x=>x+1)]}
function A(a,p,j){return W(a,p).slice(0,j).concat(a.slice(j))}
function tr(a,p){return Array.from({length:p},(_,i)=>a.filter(x=>x>=i+1).length)}
function ideals(p,q){let Z=[];function rec(a,m){if(a.length===q){Z.push(a);return}for(let x=0;x<=m;x++)rec(a.concat(x),x)}rec([],p);return Z}
let seed=8301427;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed*n/4294967296)}
function force(D0,edge){let D=[D0],T=[];for(let [u,j,x]of edge){let G=D[u].slice();G[j-1]=x;ck(!eq(G,D[u]));T.push({u,v:D.length,j});D.push(G)}let a=Math.min(...edge.map(x=>x[1]));return {D,T,a,b:a+3}}
function inc(T,v){return T.flatMap(e=>e.u===v?[{v:e.v,j:e.j}]:e.v===v?[{v:e.u,j:e.j}]:[]).sort((a,b)=>a.j-b.j)}
function qualPair(D,v,A0,B0){let j=A0.j,k=B0.j,E=D[A0.v],F=D[B0.v],Z=D[v];if(E[j-1]<Z[j-1]&&F[k-1]>Z[k-1]&&(k>j+1||E[j-1]>Z[k-1]&&F[k-1]<Z[j-1]))return {center:v,elo:A0.v,fhi:B0.v,j,k,E,F,Z};return null}
function pairs(D,T){let out=[];for(let v=0;v<D.length;v++){let I=inc(T,v);for(let i=0;i<I.length;i++)for(let j=i+1;j<I.length;j++){let Q=qualPair(D,v,I[i],I[j]);if(Q)out.push(Q)}}return out}
function chain(G,p,holes){let {E,F,j,k,Z}=G,arr=[E],X=E.slice();function step(c,h){while(X[c-1]<h){X=X.slice();X[c-1]++;ck(V(X,p-1));arr.push(X)}}if(k>j+1||F[k-1]<=E[j-1]){step(k,F[k-1]);step(j,F[j-1])}else{step(k,Z[k-1]+1);step(j,Z[j-1]-1);step(k,F[k-1]);step(j,F[j-1])}ck(eq(X,F));for(let Y of arr.slice(1,-1)){ck(!le(Y,Z)&&!le(Z,Y));for(let t=1;t<Y.length;t++)ck(!holes.has(A(Y,p,t).join()));R.gapStates++}return {plus:arr[1],minus:arr.at(-2)}}
function hybridCap(E,F,p){let P=[];ck(le(E,F)&&F.every((x,i)=>x<=E[i]+1));for(let j=E.length;j>=0;j--)P.push(W(E,p).slice(0,j).concat(F.slice(j)));return P}
function hybridCup(E,F,p){let q=E.length,e=tr(E,p),f=tr(F,p),P=[];ck(le(E,F)&&F.every((x,i)=>x<=E[i]+1));for(let j=p;j>=0;j--)P.push(tr(W(e,q).slice(0,j).concat(f.slice(j)),q));return P}

function gen(p,q){let h=2+rnd(q-2),a=1+rnd(q-h),b=a+h-1,J=Array.from({length:h},(_,i)=>i+a),D=[Array.from({length:q-1},()=>rnd(p)).sort((x,y)=>y-x).concat(0)],T=[];
for(let i=J.length-1;i>0;i--){let j=rnd(i+1);[J[i],J[j]]=[J[j],J[i]]}
for(let j of J){let u=rnd(D.length),C=[];for(let x=0;x<p;x++)if(x!==D[u][j-1]){let G=D[u].slice();G[j-1]=x;if(V(G,p-1))C.push(G)}if(!C.length)return null;T.push({u,v:D.length,j});D.push(C[rnd(C.length)])}
return {D,T,a,b}}
function force2(D0,edge){let z=force(D0,edge);z.b=Math.max(...edge.map(x=>x[1]));return z}
function test(t,p,q,ph){
let {D,T,a,b}=t;ck(D.every(x=>V(x,p-1)));let holes=new Set(T.map(e=>A(D[e.u],p,e.j).join()));ck(holes.size===T.length);
for(let i=0;i<D.length;i++){let got=[];for(let j=1;j<q;j++)if(holes.has(A(D[i],p,j).join()))got.push(j);ck(got.join()===inc(T,i).map(e=>e.j).join())}R.trees++;
let qual=pairs(D,T);R.qualPairs+=qual.length;
function activePath(P){return P.every(x=>!holes.has(x.join()))}
function opts(run){let {E,V0,a,b}=run,out=[];
for(let v of V0){let X=D[v],hi=b+1,lo=a-1;if(holes.has(A(X,p,hi).join())||holes.has(A(X,p,lo).join()))continue;let path=ph.repair(X,lo,hi,holes,false);if(path){out.push({kind:"O",v,hi,lo,path});R.ordinaryChoices++}}
for(let G of pairs(D,E)){let {plus,minus}=chain(G,p,holes);
let P=hybridCap(G.E,plus,p).slice(q-(b+1));if(activePath(P)){ph.turn(P,false);out.push({kind:"P",v:G.elo,hi:b+1,lo:0,path:P,F:plus});R.Pchoices++}
let S=hybridCap(minus,G.F,p).slice(0,q-(a-1)+1);if(activePath(S)){ph.turn(S,false);out.push({kind:"S",v:G.fhi,hi:q,lo:a-1,path:S,E:minus});R.Schoices++}}
return out}
function finish(sel,v,base){let X=D[v],chosen=sel.filter(s=>s.v===v&&(v!==base.v||base.kind==="P"&&s.order>base.order||base.kind==="S"&&s.order<base.order)),O=chosen.filter(s=>s.kind==="O").sort((x,y)=>y.hi-x.hi),PS=chosen.filter(s=>s.kind!=="O");if(v===base.v)PS.push(base);PS.sort((x,y)=>y.order-x.order);
let S=null,P=null;if(!PS.length)R.ordinaryOnly++;else if(PS[0].kind==="P"){P=PS[0];R.prefixOnly++}else if(PS.at(-1).kind==="S"){S=PS.at(-1);R.suffixOnly++}else{let i=PS.findIndex((x,i)=>x.kind==="S"&&PS[i+1]?.kind==="P");ck(i>=0);S=PS[i];P=PS[i+1];R.mixed++;if(v===base.v)R.rootMixed++;if(S===base||P===base)R.mixedBase++}
let E=S?S.E:X,F=P?P.F:X,high=S?S.lo:q,low=P?P.hi:0,cap=S?S.path.slice():[W(X,p)],cur=high;ck(high>=low&&eq(cap.at(-1),A(X,p,high)));
for(let o of O){if(o.lo>=high||o.hi<=low)continue;ck(o.hi<=cur&&o.lo>=low);for(let j=cur-1;j>=o.hi;j--)cap.push(A(X,p,j));ck(eq(cap.at(-1),o.path[0]));cap.push(...o.path.slice(1));cur=o.lo}
for(let j=cur-1;j>=low;j--)cap.push(A(X,p,j));if(P){ck(eq(cap.at(-1),P.path[0]));cap.push(...P.path.slice(1))}
ck(cap.length===q+1&&eq(cap[0],W(E,p))&&eq(cap.at(-1),F)&&activePath(cap));let cup=hybridCup(E,F,p);ck(activePath(cup));R.capTurns+=ph.turn(cap,false);R.cupTurns+=ph.turn(cup,true);R.combinations++;
}
for(let G of qual){let {plus,minus}=chain(G,p,holes);for(let side of ["P","S"]){R.sideAttempts++;let v=side==="P"?G.elo:G.fhi,c=side==="P"?G.k:G.j,ok=j=>side==="P"?j>c:j<c,rootEdges=inc(T,v).filter(e=>e.j!==(side==="P"?G.j:G.k)),E=[],maxDepth=0;
function dfs(x,pa,depth){maxDepth=Math.max(maxDepth,depth);for(let edge of T){let y=edge.u===x?edge.v:edge.v===x?edge.u:-1;if(y<0||y===pa)continue;E.push(edge);dfs(y,x,depth+1)}}
for(let e of rootEdges){E.push(T.find(x=>x.j===e.j));dfs(e.v,v,1)}
ck(E.every(e=>e.j!==G.j&&e.j!==G.k));if(rootEdges.some(e=>ok(e.j))&&E.some(e=>!ok(e.j)))R.crossInitial++;R.fullSides++;if(maxDepth>=2)R.nonleafBlock++;if(!E.length)R.emptySide++;
let f=E.slice().sort((a,b)=>a.j-b.j),runs=[];for(let e of f){let g=runs.at(-1);if(!g||e.j!==g.b+1){g={a:e.j,b:e.j,E:[],V0:[]};runs.push(g)}g.E.push(e);g.b=e.j;g.V0=[...new Set(g.V0.concat(e.u,e.v))]}
if(runs.some(g=>g.V0.length!==g.E.length+1))R.legacyDisconnectedRuns++;runs=f.map(e=>({a:e.j,b:e.j,E:[e],V0:[e.u,e.v]}));let changed=true;while(changed){changed=false;for(let i=0;i+1<runs.length;i++){let A=runs[i],B=runs[i+1];if(A.b+1===B.a&&A.V0.some(v=>B.V0.includes(v))){let E=A.E.concat(B.E),V0=[...new Set(A.V0.concat(B.V0))];ck(V0.length===E.length+1);runs.splice(i,2,{a:A.a,b:B.b,E,V0});R.stableMerges++;changed=true;break}}}for(let i=0;i+1<runs.length;i++)if(runs[i].b+1===runs[i+1].a){ck(!runs[i].V0.some(v=>runs[i+1].V0.includes(v)));R.stableTouchingSeparate++}R.stableUnits+=runs.length;if(runs.length>1)R.multiRuns++;
let C=runs.map(g=>{if(g.V0.includes(v)&&(side==="P"?g.b<c:g.a>c)){R.virtualRootUnits++;return [{kind:"V",v,hi:g.b+1,lo:g.a-1}]}return opts(g)});if(C.some(c=>!c.length)){R.selectorHypothesisUnknown++;continue}R.selectorHypothesisPass++;
let base0=side==="P"?{kind:"P",v,hi:c,lo:0,path:hybridCap(G.E,plus,p).slice(q-c),F:plus,order:c}:{kind:"S",v,hi:q,lo:c,path:hybridCap(minus,G.F,p).slice(0,q-c+1),E:minus,order:c};
ck(activePath(base0.path));ph.turn(base0.path,false);
let V0=[...new Set([v,...E.flatMap(e=>[e.u,e.v])])];let count=0;
function rec(sel){if(count>=100)return;if(sel.length===C.length){let vv=V0.find(x=>runs.every((g,i)=>!g.V0.includes(x)||sel[i].v===x));ck(vv!==undefined);if(vv===v)R.rootSink++;else R.otherSink++;finish(sel,vv,base0);count++;return}let i=sel.length;for(let s of C[i])rec(sel.concat({...s,order:runs[i].b+0.5}))}rec([]);
}}
}
let forced=[
 {p:5,q:6,Y:force2([4,3,2,1,0,0],[[0,1,3],[0,3,3],[1,4,2],[3,5,1],[0,2,2]])},
 {p:5,q:6,Y:force2([4,3,2,1,0,0],[[0,3,1],[0,5,1],[2,2,2],[3,1,3],[0,4,2]])},
 {p:5,q:6,Y:force2([4,2,2,1,1,0],[[0,1,3],[0,2,3],[1,5,0],[3,3,1],[3,4,0]])},
 {p:5,q:6,Y:force2([3,3,2,2,0,0],[[0,4,1],[0,5,1],[2,1,4],[3,3,3],[3,2,2]])},
 {p:5,q:6,Y:force2([4,2,2,1,0,0],[[0,1,3],[0,2,3],[1,3,1],[1,5,1],[0,4,0]])},
 {p:5,q:6,Y:force2([3,3,2,2,0,0],[[0,4,1],[0,5,1],[2,1,4],[2,3,3],[0,2,2]])},
 {p:4,q:7,Y:force2([3,3,1,1,0,0,0],[[0,2,2],[0,3,2],[1,5,1],[3,1,2],[4,6,1],[0,4,0]])}
];
let rng=9187;function coin(){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng&65536}
function physical(p,q,mode){if(!p||!q)return [[0n,0n]];let low=mode===0||mode>1&&coin(),L=physical(p-(low?0:1),q-(low?1:0),mode),K=physical(p-(low?1:0),q-(low?0:1),mode),X=L.at(-1)[0]+1n,minL=L.reduce((a,b)=>a<b[1]?a:b[1],L[0][1]),maxL=L.reduce((a,b)=>a>b[1]?a:b[1],L[0][1]),maxK=K.reduce((a,b)=>a>b[1]?a:b[1],K[0][1]),minK=K.reduce((a,b)=>a>b[1]?a:b[1],K[0][1]);let dy;if(low)dy=minL-maxK-1n;else{let S=1n;for(let B of [L,K])for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){let s=(B[j][1]-B[i][1])/(B[j][0]-B[i][0])+2n;if(s>S)S=s}dy=maxL-minK+S*(X+K.at(-1)[0])+1n}let P=L.concat(K.map(([x,y])=>[x+X,y+dy])),M=1n;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)if(P[j][1]-P[i][1]<0n){let a=(P[i][1]-P[j][1])/(P[j][0]-P[i][0])+1n;if(a>M)M=a}return P.map(([x,y])=>[x,y+M*x])}

function bank(p,q,mode,a){let P=physical(p,q,mode),n=P.length,Z=(i,j,k)=>(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[k][0]-P[i][0])*(P[j][1]-P[i][1]),U=Array.from({length:n},()=>Array(n).fill(0)),C=U.map(x=>x.slice());for(let j=n-1;j>=0;j--)for(let i=0;i<j;i++){U[i][j]=C[i][j]=1;for(let k=j+1;k<n;k++){let d=Z(i,j,k);ck(d!==0n);if(d>0n)U[i][j]=Math.max(U[i][j],U[j][k]+1);else C[i][j]=Math.max(C[i][j],C[j][k]+1)}}let O=U.map((u,i)=>Array.from({length:q},(_,c)=>Math.max(0,...u.filter((x,j)=>C[i][j]>c)))),idx=new Map(O.map((a,i)=>[a.join(),i]));ck(idx.size===n&&n===ideals(p,q).length&&O.every(x=>V(x,p))&&U.every(x=>x.every(y=>y<=p))&&C.every(x=>x.every(y=>y<=q)));R.physicalBanks++;
function turn(L,cup){let x=L.map(a=>idx.get(a.join()));ck(x.every((v,i)=>v!==undefined&&(!i||x[i-1]<v)));for(let i=2;i<x.length;i++){ck(cup?Z(x[i-2],x[i-1],x[i])>0n:Z(x[i-2],x[i-1],x[i])<0n);let mat=cup?C:U;ck(mat[x[i-2]][x[i-1]]<=mat[x[i-1]][x[i]])}return Math.max(0,x.length-2)}
function repair(D,lo,hi,holes,slot){let a0=A(D,p,hi),b0=A(D,p,lo),start=idx.get(a0.join()),end=idx.get(b0.join());ck(!holes.has(a0.join())&&!holes.has(b0.join()));let allow=O.flatMap((x,i)=>!holes.has(x.join())&&le(x,a0)&&le(b0,x)?[i]:[]),S=new Map([[start,{u:D[hi-1]+1,P:[start]}]]);for(let j=hi;j>lo;j--){let T=new Map(),L=j===lo+1;for(let [i,path]of S)for(let k of allow)if(i<k&&(!L||k===end)&&le(O[k],O[i])){let u=U[i][k];if(u<path.u||(L&&lo>0&&u>D[lo-1]+1))continue;if(slot&&(u<D[j-1]+1||u>W(D,p)[j-1]))continue;let old=T.get(k);if(!old||old.u>u)T.set(k,{u,P:path.P.concat(k)})}S=T;if(!S.size)break}if(!S.has(end))return null;let R0=S.get(end).P.map(i=>O[i]);ck(R0.length===hi-lo+1);R.repairTurns+=turn(R0,false);return R0}
let ph={turn,repair};

for(let z of forced)if(z.p===p&&z.q===q)test(z.Y,p,q,ph);
for(let t=0;t<350;t++){let Z=gen(p,q);if(Z)test(Z,p,q,ph)}
}
for(let mode=0;mode<3;mode++){bank(4,5,mode);bank(4,6,mode);bank(3,7,mode)}bank(5,6,2);bank(4,7,2);
console.log(JSON.stringify(R,null,2));

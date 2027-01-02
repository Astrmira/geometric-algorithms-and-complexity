
"use strict";
const R={attempted:0,valid:0,exactIncidence:0,physicalBanks:0,repeatEdges:0,maxRepeat:0,uniqueClusters:0,repeatSingletons:0,mixedChecks:0,uniqueExteriorChecks:0,qualUnits:0,noqualUnits:0,ordinary:0,P:0,S:0,unknown:0,complete:0,sinks:0,mixedJoin:0,capTurns:0,cupTurns:0,nonleaf:0,multiRepeatedValues:0};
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

let seed=9287352;function rnd(n){ck(n>0);seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed*n/4294967296)}
function hybridCup(D,p){let q=D.length,E=tr(D,p),Q=[];for(let j=p;j>=0;j--)Q.push(tr(A(E,q,j),q));return Q}
function set(D,j,x){let Z=D.slice();Z[j-1]=x;return Z}




function inc(E,v){return E.flatMap(e=>e.u===v?[{v:e.v,j:e.j}]:e.v===v?[{v:e.u,j:e.j}]:[]).sort((a,b)=>a.j-b.j)}
function qualifying(D,E){return D.some((X,i)=>{let I=inc(E,i);return I.some((a,k)=>I.slice(k+1).some(b=>{let e=D[a.v][a.j-1],f=D[b.v][b.j-1],s=X[a.j-1],t=X[b.j-1];return e<s&&f>t&&(b.j>a.j+1||e>t&&f<s)}))})}
function info(D,E,a,b){let V0=[...new Set(E.flatMap(e=>[e.u,e.v]))],lo=D[V0[0]].slice(),hi=lo.slice();for(let j=a;j<=b;j++){lo[j-1]=Math.min(...V0.map(v=>D[v][j-1]));hi[j-1]=Math.max(...V0.map(v=>D[v][j-1]));ck(lo[j-1]<hi[j-1])}
ck(V0.length===E.length+1&&E.length===b-a+1);let vl=V0.find(v=>eq(D[v],lo)),vh=V0.find(v=>eq(D[v],hi));return {a,b,E,V:V0,L:lo,H:hi,vl,vh}}
function merges(D,E){let U=E.map(e=>info(D,[e],e.j,e.j)).sort((x,y)=>x.a-y.a);let change=true;while(change){change=false;for(let i=0;i+1<U.length;i++){let A=U[i],B=U[i+1];if(A.b+1!==B.a)continue;let x=A.V.find(v=>B.V.includes(v));if(x===undefined)continue;let X=D[x];if(X[A.b-1]===A.L[A.b-1]&&X[B.a-1]===B.H[B.a-1]){ck(x===A.vl&&x===B.vh);let U0=info(D,A.E.concat(B.E),A.a,B.b);ck(U0.vl!==undefined&&U0.vh!==undefined);U.splice(i,2,U0);change=true;break}}}return U}
function equalLink(D,A,B){let x=A.V.find(v=>B.V.includes(v));if(A.b+1!==B.a||x===undefined)return false;let X=D[x];return X[A.b-1]===A.H[A.b-1]&&X[B.a-1]===B.L[B.a-1]&&B.H[B.a-1]===A.L[A.b-1]+1}
function shape(D,M){
let C=M.C;for(let n of C){ck(n.vl!==undefined&&n.vh!==undefined);for(let j=n.a+1;j<=n.b;j++)ck(n.H[j-1]===n.L[j-2]+1);n.states=[];for(let i=n.a-1;i<=n.b;i++){let v=n.V.find(v=>D[v].every((x,k)=>x===(k+1>=n.a&&k+1<=i?n.H[k]:n.L[k])));ck(v!==undefined);n.states.push(v)}}
function arm(A){ck(A.vl!==undefined&&A.vh!==undefined);for(let j=A.a+1;j<=A.b;j++)ck(A.H[j-1]<=A.L[j-2]+1);for(let j=A.a;j<=A.b+1;j++)if(j===A.a||j===A.b+1||A.H[j-1]<=A.L[j-2])ck(A.V.some(v=>D[v].every((x,k)=>x===(k+1>=j&&k+1<=A.b?A.H[k]:A.L[k]))))}
function w(A,C){return A.V.filter(v=>C.V.includes(v))}
if(M.lo){arm(M.lo);let v=w(M.lo,C[0]);ck(v.length===1&&v[0]===M.lo.vl&&v[0]!==C[0].vl);}
if(M.hi){arm(M.hi);let v=w(M.hi,C.at(-1));ck(v.length===1&&v[0]===M.hi.vh&&v[0]!==C.at(-1).vh)}
ck(M.B.length===C.length-1);
for(let i=0;i<M.B.length;i++){let A=C[i],B=C[i+1],E=M.B[i];if(E){arm(E);let v=w(E,A),z=w(E,B);ck(v.length===1&&z.length===1&&v[0]===E.vh&&z[0]===E.vl&&v[0]!==A.vh&&z[0]!==B.vl&&E.a===A.b+1&&E.b===B.a-1)}else{let v=w(A,B);ck(v.length===1&&v[0]!==A.vh&&v[0]!==B.vl&&(v[0]===A.vl||v[0]===B.vh)&&A.b+1===B.a)}}
return M
}
function macro(D,E,U){let out=[];for(let i=0;i<U.length;){let j=i;while(j+1<U.length&&equalLink(D,U[j],U[j+1]))j++;let O=U.slice(i,j+1),A=O[0],B=O.at(-1),M={a:A.a,b:B.b,units:O,E:O.flatMap(x=>x.E),V:[...new Set(O.flatMap(x=>x.V))],C:[],B:[],lo:null,hi:null};if(i<j){let links=O.slice(0,-1).map(x=>x.b),z=links[0],first=z,cores=[];for(let k=1;k<=links.length;k++)if(k===links.length||links[k]!==links[k-1]+1){cores.push([z,links[k-1]+1]);z=links[k]}let get=(a,b)=>a>b?null:info(D,M.E.filter(e=>e.j>=a&&e.j<=b),a,b);M.C=cores.map(([a,b])=>get(a,b));for(let k=1;k<M.C.length;k++)M.B.push(get(M.C[k-1].b+1,M.C[k].a-1));M.lo=get(M.a,M.C[0].a-1);M.hi=get(M.C.at(-1).b+1,M.b);shape(D,M)}out.push(M);i=j+1}return out}
function critLow(M){return !M.C.length?M.units[0].vl:M.hi?M.hi.vl:M.C.at(-1).vl}
function critHigh(M){return !M.C.length?M.units[0].vh:M.lo?M.lo.vh:M.C[0].vh}
function merge(D,A,B,mode){let M={a:A.a,b:B.b,E:A.E.concat(B.E),units:A.units.concat(B.units),V:[...new Set(A.V.concat(B.V))],C:[],B:[],lo:null,hi:null};
if(!A.C.length){ck(B.C.length&&!B.lo);M.C=B.C;M.B=B.B;M.lo=A.units[0];M.hi=B.hi}
else if(!B.C.length){ck(!A.hi);M.C=A.C;M.B=A.B;M.lo=A.lo;M.hi=B.units[0]}
else{ck(!A.hi||!B.lo);M.C=A.C.concat(B.C);M.B=A.B.concat([A.hi||B.lo||null],B.B);M.lo=A.lo;M.hi=B.hi}
return shape(D,M)}
function normalize(D,M){let change=true,z=0;while(change){change=false;for(let i=0;i+1<M.length;i++){let A=M[i],B=M[i+1];if(A.b+1!==B.a)continue;let X=A.V.find(v=>B.V.includes(v));if(X===undefined)continue;
let C=A.C.at(-1),E=B.C[0],canUp=C&&!A.hi&&C.V.includes(X)&&X!==C.vh&&X===B.units[0].vh,canDown=E&&!B.lo&&E.V.includes(X)&&X!==E.vl&&X===A.units.at(-1).vl,zero=C&&E&&!A.hi&&!B.lo&&X===C.vl&&X===E.vh;
if(canUp||canDown||zero){M.splice(i,2,merge(D,A,B,canUp?"up":canDown?"down":"zero"));R.normalizedMerges++;R[canUp?"mergeUp":canDown?"mergeDown":"mergeZero"]++;z++;change=true;break}}}R.maxMerge=Math.max(R.maxMerge,z);return M}


function chain0(D,E,p,holes){
let out=[];for(let v=0;v<D.length;v++){let I=E.flatMap(e=>e.u===v?[{v:e.v,j:e.j}]:e.v===v?[{v:e.u,j:e.j}]:[]).sort((a,b)=>a.j-b.j);for(let i=0;i<I.length;i++)for(let j=i+1;j<I.length;j++){let U=I[i],V0=I[j],a=U.j,b=V0.j,X=D[v],L=D[U.v],H=D[V0.v];if(!(L[a-1]<X[a-1]&&H[b-1]>X[b-1]&&(b>a+1||L[a-1]>X[b-1]&&H[b-1]<X[a-1])))continue;let Q=[L],G=L.slice();function step(c,h){while(G[c-1]<h){G=set(G,c,G[c-1]+1);ck(V(G,p-1));Q.push(G)}}if(b>a+1||H[b-1]<=L[a-1]){step(b,H[b-1]);step(a,H[a-1])}else{step(b,X[b-1]+1);step(a,X[a-1]-1);step(b,H[b-1]);step(a,H[a-1])}ck(eq(G,H));for(let G of Q.slice(1,-1)){for(let k=1;k<G.length;k++){ck(!holes.has(A(G,p,k).join()),"strict offcorner supports hole");R.uniqueExteriorChecks++}}out.push({elo:U.v,fhi:V0.v,E:L,F:H,plus:Q[1],minus:Q.at(-2)})}}return out}
function test(D,E,p,q,ph){if(!D.every(x=>V(x,p-1))||new Set(D.map(x=>x.join())).size!==D.length)return;R.valid++;
let holes=new Map();for(let e of E){let k=A(D[e.u],p,e.j).join();if(holes.has(k))return;holes.set(k,e.j)}
for(let i=0;i<D.length;i++){let got=[];for(let j=1;j<q;j++)if(holes.has(A(D[i],p,j).join()))got.push(j);if(got.join()!==inc(E,i).map(e=>e.j).join())return}R.exactIncidence++;
let cnt=new Map();for(let e of E)cnt.set(e.j,(cnt.get(e.j)||0)+1);let rep=[...cnt].filter(([j,n])=>n>1).map(([j])=>j);ck(rep.length&&rep.every(j=>!cnt.has(j-1)&&!cnt.has(j+1)));if(rep.length>1)R.multiRepeatedValues++;R.repeatEdges+=E.filter(e=>rep.includes(e.j)).length;R.maxRepeat=Math.max(R.maxRepeat,...cnt.values());if(D.some((x,i)=>inc(E,i).length>=3))R.nonleaf++;
let lo=D[0].map((x,i)=>Math.min(...D.map(t=>t[i]))),hi=D[0].map((x,i)=>Math.max(...D.map(t=>t[i])));function rec(G){if(G.length===q){for(let j=0;j<=q;j++){let k=holes.get(A(G,p,j).join());ck(k===undefined||k===j,"different cut support");R.mixedChecks++}return}for(let x of new Set([lo[G.length],hi[G.length]]))if(!G.length||x<=G.at(-1))rec(G.concat(x))}rec([]);
let hs=new Set(holes.keys()),units=E.map(e=>({a:e.j,b:e.j,E:[e],V:[e.u,e.v]})).sort((a,b)=>a.a-b.a);let changed=true;while(changed){changed=false;for(let i=0;i+1<units.length;i++){let A=units[i],B=units[i+1];if(A.b+1===B.a&&A.V.some(v=>B.V.includes(v))){ck(!rep.includes(A.b)&&!rep.includes(B.a));units.splice(i,2,{a:A.a,b:B.b,E:A.E.concat(B.E),V:[...new Set(A.V.concat(B.V))]});changed=true;break}}}
let objs=[];for(let U of units){let {a,b}=U,found=null;if(rep.includes(a)){ck(a===b&&U.E.length===1);R.repeatSingletons++;let e=U.E[0],v=D[e.u][a-1]<D[e.v][a-1]?e.u:e.v,w=v===e.u?e.v:e.u,L=D[v],H=D[w],R0=A(L,p,a+1),Q0=A(H,p,a-1);ck(!hs.has(R0.join())&&!hs.has(Q0.join()));let r=ph.rank(R0,Q0)[1];ck(r===a||r===a+1);let path=r===a?[A(H,p,a+1),R0,Q0]:[R0,Q0,A(L,p,a-1)];ph.turn(path,false);found={kind:"O",v:r===a?w:v,hi:a+1,lo:a-1,path,order:b};}
else{R.uniqueClusters++;let Q=chain0(D,U.E,p,holes);R[Q.length?"qualUnits":"noqualUnits"]++;for(let v of U.V){let X=D[v],P=ph.window(A(X,p,b+1),A(X,p,a-1),X[b]+1,W(X,p)[a-1],b-a+2,hs);if(P){found={kind:"O",v,hi:b+1,lo:a-1,path:P,order:b};break}}
if(!found)for(let G of Q){let P=ph.window(A(G.E,p,b+1),G.plus,G.E[b]+1,p,b+1,hs),S=ph.window(W(G.minus,p),A(G.F,p,a-1),1,W(G.F,p)[a-1],q-a+1,hs);if(P){found={kind:"P",v:G.elo,hi:b+1,lo:0,path:P,F:G.plus,order:b};break}if(S){found={kind:"S",v:G.fhi,hi:q,lo:a-1,path:S,E:G.minus,order:b};break}}
if(!found){ck(Q.length,"noqual unique unit missing selector");R.unknown++;return}}
objs.push(found);R[found.kind==="O"?"ordinary":found.kind]++;
}
let v=D.findIndex((X,i)=>units.every((U,j)=>!U.V.includes(i)||objs[j].v===i));ck(v>=0);R.sinks++;let X=D[v],O=objs.filter(s=>s.v===v&&s.kind==="O").sort((x,y)=>y.hi-x.hi),PS=objs.filter(s=>s.v===v&&s.kind!=="O").sort((x,y)=>y.order-x.order),S=null,P=null;
if(PS.length){if(PS[0].kind==="P")P=PS[0];else if(PS.at(-1).kind==="S")S=PS.at(-1);else{let i=PS.findIndex((x,i)=>x.kind==="S"&&PS[i+1]?.kind==="P");ck(i>=0);S=PS[i];P=PS[i+1];R.mixedJoin++}}
let A0=S?S.E:X,B0=P?P.F:X,high=S?S.lo:q,low=P?P.hi:0,cap=S?S.path.slice():[W(X,p)],cur=high;ck(high>=low&&eq(cap.at(-1),A(X,p,high)));
for(let o of O){if(o.lo>=high||o.hi<=low)continue;ck(o.hi<=cur&&o.lo>=low);for(let j=cur-1;j>=o.hi;j--)cap.push(A(X,p,j));ck(eq(cap.at(-1),o.path[0]));cap.push(...o.path.slice(1));cur=o.lo}for(let j=cur-1;j>=low;j--)cap.push(A(X,p,j));if(P){ck(eq(cap.at(-1),P.path[0]));cap.push(...P.path.slice(1))}
ck(cap.length===q+1&&cap.every(x=>!hs.has(x.join()))&&eq(cap[0],W(A0,p))&&eq(cap.at(-1),B0));let cup=hybridCup(A0,B0,p);ck(cup.every(x=>!hs.has(x.join())));R.capTurns+=ph.turn(cap,false);R.cupTurns+=ph.turn(cup,true);R.complete++
}
function sample(p,q,ph){R.attempted++;let j=1+rnd(q-1),J=[j,j,...Array.from({length:q-1},(_,i)=>i+1).filter(k=>Math.abs(k-j)>=2&&rnd(2))];if(rnd(3)===0)J.push(j);if(J.length<=2)return;
for(let k=J.length-1;k>0;k--){let t=rnd(k+1);[J[k],J[t]]=[J[t],J[k]]}let D=[Array.from({length:q-1},()=>rnd(p)).sort((a,b)=>b-a).concat(0)],E=[];for(let j of J){let a=rnd(D.length),V0=[];for(let h=0;h<p;h++)if(h!==D[a][j-1]){let G=set(D[a],j,h);if(V(G,p-1)&&!D.some(x=>eq(x,G)))V0.push(G)}if(!V0.length)return;E.push({u:a,v:D.length,j});D.push(V0[rnd(V0.length)])}test(D,E,p,q,ph)}
function force(D0,steps,p,ph){let D=[D0],E=[];for(let [u,j,x]of steps){E.push({u,v:D.length,j});D.push(set(D[u],j,x))}test(D,E,p,D0.length,ph)}
function hybridCup(E,F,p){let q=E.length,e=tr(E,p),f=tr(F,p),P=[];ck(le(E,F)&&F.every((x,i)=>x<=E[i]+1));for(let j=p;j>=0;j--)P.push(tr(W(e,q).slice(0,j).concat(f.slice(j)),q));return P}
let rng=9187;function coin(){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng&65536}
function physical(p,q,mode){if(!p||!q)return [[0n,0n]];let low=mode===0||mode>1&&coin(),L=physical(p-(low?0:1),q-(low?1:0),mode),K=physical(p-(low?1:0),q-(low?0:1),mode),X=L.at(-1)[0]+1n,minL=L.reduce((a,b)=>a<b[1]?a:b[1],L[0][1]),maxL=L.reduce((a,b)=>a>b[1]?a:b[1],L[0][1]),maxK=K.reduce((a,b)=>a>b[1]?a:b[1],K[0][1]),minK=K.reduce((a,b)=>a>b[1]?a:b[1],K[0][1]);let dy;if(low)dy=minL-maxK-1n;else{let S=1n;for(let B of [L,K])for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){let s=(B[j][1]-B[i][1])/(B[j][0]-B[i][0])+2n;if(s>S)S=s}dy=maxL-minK+S*(X+K.at(-1)[0])+1n}let P=L.concat(K.map(([x,y])=>[x+X,y+dy])),M=1n;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)if(P[j][1]-P[i][1]<0n){let a=(P[i][1]-P[j][1])/(P[j][0]-P[i][0])+1n;if(a>M)M=a}return P.map(([x,y])=>[x,y+M*x])}

function bank(p,q,mode,a){let P=physical(p,q,mode),n=P.length,Z=(i,j,k)=>(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[k][0]-P[i][0])*(P[j][1]-P[i][1]),U=Array.from({length:n},()=>Array(n).fill(0)),C=U.map(x=>x.slice());for(let j=n-1;j>=0;j--)for(let i=0;i<j;i++){U[i][j]=C[i][j]=1;for(let k=j+1;k<n;k++){let d=Z(i,j,k);ck(d!==0n);if(d>0n)U[i][j]=Math.max(U[i][j],U[j][k]+1);else C[i][j]=Math.max(C[i][j],C[j][k]+1)}}let O=U.map((u,i)=>Array.from({length:q},(_,c)=>Math.max(0,...u.filter((x,j)=>C[i][j]>c)))),idx=new Map(O.map((a,i)=>[a.join(),i]));ck(idx.size===n&&n===ideals(p,q).length&&O.every(x=>V(x,p))&&U.every(x=>x.every(y=>y<=p))&&C.every(x=>x.every(y=>y<=q)));R.physicalBanks++;
function turn(L,cup){let x=L.map(a=>idx.get(a.join()));ck(x.every((v,i)=>v!==undefined&&(!i||x[i-1]<v)));for(let i=2;i<x.length;i++){ck(cup?Z(x[i-2],x[i-1],x[i])>0n:Z(x[i-2],x[i-1],x[i])<0n);let mat=cup?C:U;ck(mat[x[i-2]][x[i-1]]<=mat[x[i-1]][x[i]])}return Math.max(0,x.length-2)}

function window(a0,b0,loU,hiU,len,holes){
let start=idx.get(a0.join()),end=idx.get(b0.join());if(start===undefined||end===undefined||start>=end)return null;let allow=O.flatMap((x,i)=>!holes.has(x.join())&&le(x,a0)&&le(b0,x)?[i]:[]),S=new Map([[start,{u:loU,P:[start]}]]);for(let j=0;j<len;j++){let T=new Map(),last=j===len-1;for(let [i,path]of S)for(let k of allow)if(i<k&&(!last||k===end)&&le(O[k],O[i])){let u=U[i][k];if(u<path.u||last&&u>hiU)continue;let old=T.get(k);if(!old||old.u>u)T.set(k,{u,P:path.P.concat(k)})}S=T;if(!S.size)break}if(!S.has(end))return null;let P0=S.get(end).P.map(i=>O[i]);turn(P0,false);return P0}

function rank(a,b){return [U[idx.get(a.join())][idx.get(b.join())],C[idx.get(a.join())][idx.get(b.join())]]}
let ph={turn,window,rank};for(let k=0;k<550;k++)sample(p,q,ph);
if(p>=4&&q===5)force([3,2,1,0,0],[[0,1,2],[1,3,2],[2,1,3]],p,ph);
if(p>=5&&q===7)force([4,3,2,1,1,0,0],[[0,1,3],[1,3,3],[2,4,2],[3,1,4]],p,ph);if(p>=5&&q===5)force([2,2,0,0,0],[[0,1,3],[1,3,1],[2,1,4],[3,3,2]],p,ph)
}
for(let p=3;p<=5;p++)for(let q=5;q<=7;q++)if(p+q<=11)for(let mode=0;mode<3;mode++)bank(p,q,mode);
console.log(JSON.stringify(R,null,2));

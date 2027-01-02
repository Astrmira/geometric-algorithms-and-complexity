
"use strict";
const R={symbolic:0,physical:0,physicalStocks:0,cores:0,bridges:0,zeroBridges:0,arrowPairs:0,activeSources:0,weakSources:0,dualSources:0,dualConversions:0,upRequests:0,downRequests:0,upAbsorptions:0,downAbsorptions:0,upTransfers:0,downTransfers:0,mutual:0,mutualLower:0,mutualUpper:0,mutualBridge:0,complete:0,physicalComplete:0,formalTurns:0,physicalTurns:0,actualDual:0,actualUpAbsorptions:0,actualDownAbsorptions:0,actualUpTransfers:0,actualDownTransfers:0,actualMutual:0,maxSources:0,shiftU:0,shiftL:0,dualShift:0,portChecks:0,bankTrimU:0,bankTrimL:0,padTrimU:0,padTrimL:0};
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



function gen(p,q,nc){
if(nc>p-3||2*nc>q-3)return null;let a0=2,extra=q-3-2*nc,C=[],B=[],lev=p-3,lo=Array(q).fill(0),hi=Array(q).fill(0),X=Array(q).fill(0);
for(let i=0;i<nc;i++){
let len=2+(extra>0?rnd(Math.min(extra,3)+1):0);extra-=len-2;let a=a0,b=a+len-1;for(let j=a;j<=b;j++){lo[j]=lev;hi[j]=lev+1}
C.push({a,b,w:null,z:null});a0=b+1;if(i<nc-1){let len=extra>0?rnd(Math.min(extra,3)+1):0;extra-=len;let u=a0,n=u+len-1;
if(len){if(lev<nc-i)return null;lev--;for(let j=u;j<=n;j++){if(j>u&&lev>nc-i-1&&rnd(3)===0)lev--;lo[j]=lev;hi[j]=lev+1}}B.push({u,n});a0=n+1;lev--;if(lev<1)return null}
}
for(let i=0;i<nc-1;i++){let A=C[i],D=C[i+1],bridge=B[i];let outLeft=A.w===A.b,lowEndpoint=!outLeft&&rnd(3)===0;A.z=lowEndpoint?A.a-1:A.a+rnd(A.b-A.a);let upEndpoint=bridge.n<bridge.u&&!lowEndpoint||rnd(3)===0;D.w=upEndpoint?D.b:D.a+rnd(D.b-D.a)}
let arrows=C.map((v,i)=>i&&v.w===v.b?-1:i+1<nc&&v.z===v.a-1?1:0);
ck(C.every((v,i)=>!(i&&i+1<nc&&v.w===v.b&&v.z===v.a-1)));return {p,q,C,B,L:lo,H:hi,arrows,shiftU:!!rnd(2),shiftL:!!rnd(2)}}
const baseA=A;
function core(K,physical){
let {p,q,C,B,L,H,arrows,shiftU,shiftL}=K,N=C.length,holes=new Set(),root=Array(q).fill(0),count=0,a0=C[0].a,b0=C.at(-1).b,actualEdges=[];
root[a0-2]=p-1;root[b0]=0;
function A(X,p,j){let Z;if(shiftU&&j===b0+1&&X[b0-1]===L[b0])Z=baseA(set(X,b0+1,1),p,b0);else if(shiftL&&j===a0-1&&X[a0-1]===H[a0])Z=baseA(set(X,a0-1,p-2),p,a0);else Z=baseA(X,p,j);Z._cut=j;Z._mid=X;return Z}
for(let i=0;i<N;i++){let D=C[i],w=i?D.w:D.a-1;for(let j=D.a;j<=D.b;j++)root[j-1]=j<=w?H[j]:L[j];if(i+1<N)for(let j=B[i].u;j<=B[i].n;j++)root[j-1]=H[j]}
function P0(x){return {v:[x],M:new Map()}}
function add(P,x,r=null){let i=P.v.length-1;P.v.push(x);if(r!==null)P.M.set(i,r);return P}
function join(P,Q){ck(eq(P.v.at(-1),Q.v[0]));let V={v:P.v.concat(Q.v.slice(1)),M:new Map(P.M)},s=P.v.length-1;for(let [i,r]of Q.M)V.M.set(s+i,r);return V}
function choose(a,b){ck(!holes.has(a.join())&&!holes.has(b.join()));let rs=[...new Set(diff(a,b).map(x=>x[1]))];return physical?physical.rank(a,b)[1]:rs[rnd(rs.length)]}
for(let i=0;i<N;i++){let D=C[i],w=i?D.w:D.a-1;D.S=new Map([[w,root]]);let G=root;for(let j=w+1;j<=D.b;j++){holes.add(A(G,p,j).join());actualEdges.push([G,set(G,j,H[j]),j]);G=set(G,j,H[j]);D.S.set(j,G)}
G=root;for(let j=w;j>=D.a;j--){holes.add(A(G,p,j).join());actualEdges.push([G,set(G,j,L[j]),j]);G=set(G,j,L[j]);D.S.set(j-1,G)}
D.Lo=D.S.get(D.a-1);D.Hi=D.S.get(D.b);D.R=A(D.Lo,p,D.b+1);D.Q=A(D.Hi,p,D.a-1);
if(i+1<N){let E=B[i];G=D.S.get(D.z);E.S=new Map([[E.u,G]]);let blocks=[],s=E.u;if(E.u<=E.n){for(let j=E.u+1;j<=E.n;j++){if(H[j]<=L[j-1]){blocks.push([s,j-1]);s=j}}blocks.push([s,E.n])}
for(let [x,y]of blocks){for(let j=y;j>=x;j--){holes.add(A(G,p,j).join());actualEdges.push([G,set(G,j,L[j]),j]);G=set(G,j,L[j])}E.S.set(y+1,G)}root=G;E.A=E.S.get(E.u);E.Z=G;
}else ck([...D.S.values()].every(X=>V(X,p-1)))}
ck(holes.size===b0-a0+1);let X0U=C.at(-1).Lo,X0L=C[0].Hi;if(shiftU)holes.add(baseA(X0U,p,b0+1).join());if(shiftL)holes.add(baseA(X0L,p,a0-1).join());for(let [i,D]of C.entries())ck([...D.S.values()].every(X=>V(X,p-1)));for(let E of B)ck([...E.S.values()].every(X=>V(X,p-1)));
function complete(P,X,h,l){
ck(C.every(D=>![...D.S.entries()].some(([j,V])=>j>=D.a&&j<D.b&&eq(V,X))),"selected internal core "+JSON.stringify({K,X}));
let xu=shiftU&&eq(X,X0U),xl=shiftL&&eq(X,X0L);if(xu)ck(h===b0+1,"shiftU not used");if(xl)ck(l===a0-1,"shiftL not used");
ck(P.v.length===h-l+1&&eq(P.v[0],h===b0+1&&xu?A(X,p,h):baseA(X,p,h))&&eq(P.v.at(-1),l===a0-1&&xl?A(X,p,l):baseA(X,p,l)),"complete endpoints "+JSON.stringify({K,h,l,X,P:P.v}));
let V0=[],M=new Map();for(let j=b0+1;j>h;j--)V0.push(baseA(X,p,j));let off=V0.length;V0.push(...P.v);for(let [i,r]of P.M)M.set(i+off,r);for(let j=l-1;j>=a0-1;j--)V0.push(baseA(X,p,j));
ck(V0.length===b0-a0+3&&V0.every(x=>V(x,p)&&!holes.has(x.join())),"complete holes "+JSON.stringify({K,V0}));try{checkPath(V0,0,M)}catch(e){throw Error("K "+JSON.stringify({K,V0,M:[...M],X,h,l})+" "+e.message)} auditPort(V0,M,X,xu,xl);let cup=hybridCup(X,p);ck(cup.every(x=>!holes.has(x.join())));checkPath(cup,1);if(physical){physical.turn(V0,false);physical.turn(cup,true);R.physicalComplete++;R.physicalTurns+=b0-a0+p}else{R.complete++;R.formalTurns+=b0-a0+p}count++;return null}

function auditPort(P,M,X,xu,xl){
let V0=actualEdges.flatMap(e=>[e[0],e[1]]),a=C[0],b=C.at(-1),hasMinus=actualEdges.some(([U,V,j])=>eq(X,U)&&V[j-1]<U[j-1]||eq(X,V)&&U[j-1]<V[j-1]),hasPlus=actualEdges.some(([U,V,j])=>eq(X,U)&&V[j-1]>U[j-1]||eq(X,V)&&U[j-1]>V[j-1]);
for(let Z of P)if(Z._mid&&V0.some(x=>eq(x,Z._mid))){let G=Z._mid;if(Z._cut===b0+1&&!eq(G,X)&&!eq(G,X0U))ck([...b.S.entries()].some(([i,V])=>i>=b.a&&i<b.b&&eq(V,G)),"outer upper support");if(Z._cut===a0-1&&!eq(G,X)&&!eq(G,X0L))ck([...a.S.entries()].some(([i,V])=>i>=a.a&&i<a.b&&eq(V,G)),"outer lower support")}
let topCanonical=eq(P[1],baseA(X,p,b0)),botCanonical=eq(P.at(-2),baseA(X,p,a0));
if(X[b0-1]===L[b0]&&!eq(X,X0U))ck(topCanonical,"low noncritical not pad");if(X[a0-1]===H[a0]&&!eq(X,X0L))ck(botCanonical,"high noncritical not pad");
if(X[b0-1]===H[b0]&&!topCanonical){ck(hasMinus,"bank no minus");ck(eq(P[1],shiftU?baseA(set(X,b0+1,1),p,b0):baseA(set(X,b0,L[b0]),p,b0+1)));if(!shiftU){let ds=diff(P[1],P[2]);if(M.has(1))ds=ds.filter(x=>x[1]===M.get(1));ck(Math.min(...ds.map(x=>x[0]))>=H[b0]+1);R.bankTrimU++}}
if(X[a0-1]===L[a0]&&!botCanonical){ck(hasPlus,"bank no plus");ck(eq(P.at(-2),shiftL?baseA(set(X,a0-1,p-2),p,a0):baseA(set(X,a0,H[a0]),p,a0-1)));if(!shiftL){let i=P.length-3,ds=diff(P[i],P[i+1]);if(M.has(i))ds=ds.filter(x=>x[1]===M.get(i));ck(Math.max(...ds.map(x=>x[0]))<=L[a0]+1);R.bankTrimL++}}
if(!shiftU&&topCanonical){let ds=diff(P[1],P[2]);if(M.has(1))ds=ds.filter(x=>x[1]===M.get(1));ck(Math.min(...ds.map(x=>x[0]))>=X[b0-1]+1);R.padTrimU++}
if(!shiftL&&botCanonical){let i=P.length-3,ds=diff(P[i],P[i+1]);if(M.has(i))ds=ds.filter(x=>x[1]===M.get(i));ck(Math.max(...ds.map(x=>x[0]))<=X[a0-1]+1);R.padTrimL++}
R.portChecks++;
}
function reqUp(i,tail,lo,dual=null){let D=C[i];ck(eq(tail.v[0],D.R)&&tail.v.length===D.a-lo+1);ck(tail.v.every(x=>V(x,p)&&!holes.has(x.join())));checkPath(tail.v,0,tail.M);let strip=diff(tail.v[0],tail.v[1]);if(tail.M.has(0))strip=strip.filter(x=>x[1]===tail.M.get(0));ck(Math.min(...strip.map(x=>x[0]))>=H[D.a]+1,"request up bound");R.upRequests++;return {i,dir:1,P:tail,lo,dual}}
function reqDown(i,head,hi,dual=null){let D=C[i];ck(eq(head.v.at(-1),D.Q)&&head.v.length===hi-D.b+1);ck(head.v.every(x=>V(x,p)&&!holes.has(x.join())));checkPath(head.v,0,head.M);let k=head.v.length-2,strip=diff(head.v[k],head.v[k+1]);if(head.M.has(k))strip=strip.filter(x=>x[1]===head.M.get(k));ck(Math.max(...strip.map(x=>x[0]))<=L[D.b]+1,"request down bound");R.downRequests++;return {i,dir:-1,P:head,hi,dual}}
function finishUp(req,pref,h){let D=C[req.i];ck(eq(pref.v[0],A(D.Hi,p,h))&&eq(pref.v.at(-1),D.R)&&pref.v.length===h-D.a+1);let P=join(pref,req.P);if(req.dual!==null){R.dualConversions++;return reqDown(req.dual,P,h)}return complete(P,D.Hi,h,req.lo)}
function finishDown(req,suf,l){let D=C[req.i];ck(eq(suf.v[0],D.Q)&&eq(suf.v.at(-1),A(D.Lo,p,l))&&suf.v.length===D.b-l+1);let P=join(req.P,suf);if(req.dual!==null){R.dualConversions++;return reqUp(req.dual,P,l)}return complete(P,D.Lo,req.hi,l)}
function bankLower(G,start,end,cut,P){for(let j=start;j>=end;j--){G=set(G,j,L[j]);add(P,A(G,p,cut))}return G}
function upAbsorb(req){R[physical?"actualUpAbsorptions":"upAbsorptions"]++;let i=req.i,D=C[i],U=C[i+1],E=B[i],z=D.z,u=E.u,n=E.n,c=U.a,d=U.b,M=A(U.Lo,p,d+1),P0a=A(D.S.get(z-1),p,u),r=choose(M,P0a);
if(r===z+1){let G=D.Hi,P=P0(A(G,p,d+1));G=bankLower(G,d,u,d+1,P);G=bankLower(G,D.b,z+1,d+1,P);ck(eq(P.v.at(-1),M));add(P,P0a,r);G=D.S.get(z-1);G=bankLower(G,z-1,D.a,u,P);return finishUp(req,P,d+1)}
let Y=r===d+1?U.Lo:r===c?U.Hi:E.S.get(r);ck(Y&&r>u);let S=P0(M);add(S,P0a,r);let G=D.S.get(z-1);G=bankLower(G,r-1,u+1,u,S);G=set(G,u,L[u]);add(S,A(G,p,D.b));for(let j=D.b-1;j>=z;j--)add(S,A(G,p,j));
if(r===c){R[physical?"actualUpTransfers":"upTransfers"]++;return reqUp(i+1,S,z)}
let P=P0(A(Y,p,d+1));bankLower(Y,d,r,d+1,P);return complete(join(P,S),Y,d+1,z)}
function downAbsorb(req){R[physical?"actualDownAbsorptions":"downAbsorptions"]++;let i=req.i,D=C[i],U=C[i-1],E=B[i-1],w=D.w,l=E.n,m=U.a,b=U.b,Q0=A(D.S.get(w+1),p,l),N0=A(U.Hi,p,m-1),r=choose(Q0,N0);
if(r===w+1){let P=P0(D.Q),G=D.Hi;G=bankLower(G,D.b,w+2,l,P);ck(eq(P.v.at(-1),Q0));add(P,N0,r);G=U.Hi;G=bankLower(G,w,D.a,m-1,P);G=bankLower(G,l,m,m-1,P);return finishDown(req,P,m-1)}
let Y=r===m?U.Hi:r===b+1?U.Lo:E.S.get(r);ck(Y&&r<=l);let G=set(Y,w+1,H[w+1]),P=P0(A(Y,p,w+1));add(P,A(G,p,w));for(let j=w-1;j>=l;j--)add(P,A(G,p,j));G=bankLower(G,l-1,r,l,P);ck(eq(P.v.at(-1),Q0));add(P,N0,r);
if(r===b+1){R[physical?"actualDownTransfers":"downTransfers"]++;return reqDown(i-1,P,w+1)}
bankLower(U.Hi,r-1,m,m-1,P);return complete(P,Y,w+1,m-1)}
function mutual(Areq,Breq){R[physical?"actualMutual":"mutual"]++;let i=Areq.i,j=Breq.i;ck(i+1===j&&Areq.dir===1&&Breq.dir===-1);let D=C[i],U=C[j],E=B[i],z=D.z,w=U.w,u=E.u,n=E.n,c=U.a,d=U.b,P0a=A(D.S.get(z-1),p,u),Q0=A(U.S.get(w+1),p,n),r=choose(Q0,P0a);
if(r===z+1){R.mutualLower++;let X=set(D.Hi,w+1,H[w+1]),P=P0(A(D.Hi,p,w+1));add(P,A(X,p,w));for(let k=w-1;k>=n;k--)add(P,A(X,p,k));X=bankLower(X,n-1,u,n,P);X=bankLower(X,D.b,z+1,n,P);ck(eq(P.v.at(-1),Q0));add(P,P0a,r);bankLower(D.S.get(z-1),z-1,D.a,u,P);return {req:finishUp(Areq,P,w+1),side:0}}
if(r===w+1){R.mutualUpper++;let P=P0(U.Q);bankLower(U.Hi,d,w+2,n,P);ck(eq(P.v.at(-1),Q0));add(P,P0a,r);let X=bankLower(D.S.get(z-1),w,c,u,P);X=bankLower(X,n,u+1,u,P);X=set(X,u,L[u]);add(P,A(X,p,D.b));for(let k=D.b-1;k>=z;k--)add(P,A(X,p,k));return {req:finishDown(Breq,P,z),side:1}}
R.mutualBridge++;let Y=E.S.get(r);ck(Y&&r>u&&r<=n);let X=set(Y,w+1,H[w+1]),P=P0(A(Y,p,w+1));add(P,A(X,p,w));for(let k=w-1;k>=n;k--)add(P,A(X,p,k));bankLower(X,n-1,r,n,P);ck(eq(P.v.at(-1),Q0));add(P,P0a,r);X=bankLower(D.S.get(z-1),r-1,u+1,u,P);X=set(X,u,L[u]);add(P,A(X,p,D.b));for(let k=D.b-1;k>=z;k--)add(P,A(X,p,k));return {req:complete(P,Y,w+1,z),side:0}
}
function weakSource(i){R.weakSources++;let D=C[i],U=C[i+1],E=B[i],a=D.a,b=D.b,c=U.a,d=U.b,R0=U.R,Q0=D.Q,r=choose(R0,Q0);
if(r===a){let P=P0(A(D.Hi,p,d+1));bankLower(D.Hi,d,a,d+1,P);ck(eq(P.v.at(-1),R0));add(P,Q0,r);return complete(P,D.Hi,d+1,a-1)}
if(r===d+1){let P=P0(R0);add(P,Q0,r);bankLower(D.Hi,d,a,a-1,P);return complete(P,U.Lo,d+1,a-1)}
if(E.n<E.u){ck(r===c);R.dualSources++;if(physical)R.actualDual++;let P=P0(R0);add(P,Q0,r);return rnd(2)?reqUp(i+1,P,b,i):reqDown(i,P,c,i+1)}
let Y=E.S.get(r);ck(Y);let P=P0(A(Y,p,d+1)),S=P0(R0);add(S,Q0,r);
if(r!==E.u)bankLower(D.Hi,r-1,a,a-1,S);if(r!==c)bankLower(Y,d,r,d+1,P);
if(r===E.u){add(P,Q0,r);return reqDown(i,P,d+1)}
if(r===c)return reqUp(i+1,S,a-1)
return complete(join(P,S),Y,d+1,a-1)}
function active(i){R.activeSources++;let D=C[i],r=choose(D.R,D.Q),P=P0(D.R);add(P,D.Q,r);return r===D.a?reqUp(i,P,D.a-1):reqDown(i,P,D.b+1)}
function prop(req){let steps=0;while(req){ck(++steps<2*N+4);let i=req.i,D=C[i];if(req.dir===1){if(i===N-1){let P=P0(A(D.Hi,p,D.b+1));bankLower(D.Hi,D.b,D.a,D.b+1,P);req=finishUp(req,P,D.b+1);continue}if(arrows[i+1]===-1){req=upAbsorb(req);continue}return req}
else{if(i===0){let P=P0(D.Q);bankLower(D.Hi,D.b,D.a,D.a-1,P);req=finishDown(req,P,D.a-1);continue}if(arrows[i-1]===1){req=downAbsorb(req);continue}return req}}
return null}
let sources=[];for(let i=0;i<N;i++){if(arrows[i]===0)sources.push([i,false]);if(arrows[i]===1&&arrows[i+1]===-1)sources.push([i,true])}ck(sources.length);R.maxSources=Math.max(R.maxSources,sources.length);
let pending=[];for(let [i,w]of sources){let req=w?weakSource(i):active(i);if(!req){ck(count===1);return}req=prop(req);if(!req){ck(count===1);return}pending.push(req)}
for(let k=0;k<=sources.length+2;k++){let j=pending.findIndex((x,i)=>x.dir===1&&pending[i+1]?.dir===-1);ck(j>=0,"no mutual "+JSON.stringify({K,pending:pending.map(x=>[x.i,x.dir,x.dual])}));let ans=mutual(pending[j],pending[j+1]);if(!ans.req){ck(count===1);return}let rr=prop(ans.req);if(!rr){ck(count===1);return}pending[j+ans.side]=rr}
throw Error("termination")
}
let cases=[];
function test(z,physical){if(!z)return;R[physical?"physical":"symbolic"]++;if(z.shiftU)R.shiftU++;if(z.shiftL)R.shiftL++;if(z.shiftU&&z.shiftL)R.dualShift++;R.cores+=z.C.length;R.bridges+=z.B.length;R.zeroBridges+=z.B.filter(b=>b.n<b.u).length;R.arrowPairs+=z.arrows.filter((v,i)=>v===1&&z.arrows[i+1]===-1).length;core(JSON.parse(JSON.stringify(z)),physical)}
for(let p=5;p<=13;p++)for(let q=7;q<=16;q++)for(let nc=2;nc<=Math.min(6,p-3,Math.floor((q-3)/2));nc++)for(let i=0;i<180;i++){let z=gen(p,q,nc);if(z){test(z,null);if(p===5&&q===7&&cases.filter(w=>w.p===p&&w.q===q).length<50)cases.push(z)}}
let rng=9187;function coin(){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng&65536}
function physical(p,q,mode){if(!p||!q)return [[0n,0n]];let low=mode===0||mode>1&&coin(),L=physical(p-(low?0:1),q-(low?1:0),mode),K=physical(p-(low?1:0),q-(low?0:1),mode),X=L.at(-1)[0]+1n,minL=L.reduce((a,b)=>a<b[1]?a:b[1],L[0][1]),maxL=L.reduce((a,b)=>a>b[1]?a:b[1],L[0][1]),maxK=K.reduce((a,b)=>a>b[1]?a:b[1],K[0][1]),minK=K.reduce((a,b)=>a>b[1]?a:b[1],K[0][1]);let dy;if(low)dy=minL-maxK-1n;else{let S=1n;for(let B of [L,K])for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){let s=(B[j][1]-B[i][1])/(B[j][0]-B[i][0])+2n;if(s>S)S=s}dy=maxL-minK+S*(X+K.at(-1)[0])+1n}let P=L.concat(K.map(([x,y])=>[x+X,y+dy])),M=1n;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)if(P[j][1]-P[i][1]<0n){let a=(P[i][1]-P[j][1])/(P[j][0]-P[i][0])+1n;if(a>M)M=a}return P.map(([x,y])=>[x,y+M*x])}

function bank(p,q,mode){let P=physical(p,q,mode),n=P.length,Z=(i,j,k)=>(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[k][0]-P[i][0])*(P[j][1]-P[i][1]),U=Array.from({length:n},()=>Array(n).fill(0)),C=U.map(x=>x.slice());for(let j=n-1;j>=0;j--)for(let i=0;i<j;i++){U[i][j]=C[i][j]=1;for(let k=j+1;k<n;k++){let d=Z(i,j,k);ck(d!==0n);if(d>0n)U[i][j]=Math.max(U[i][j],U[j][k]+1);else C[i][j]=Math.max(C[i][j],C[j][k]+1)}}let O=U.map((u,i)=>Array.from({length:q},(_,c)=>Math.max(0,...u.filter((x,j)=>C[i][j]>c)))),idx=new Map(O.map((a,i)=>[a.join(),i]));ck(idx.size===n&&n===ideals(p,q).length&&O.every(x=>V(x,p))&&U.every(x=>x.every(y=>y<=p))&&C.every(x=>x.every(y=>y<=q)));R.physicalStocks++;
function rank(a,b){let i=idx.get(a.join()),j=idx.get(b.join());ck(i!==undefined&&j!==undefined&&i<j);return [U[i][j],C[i][j]]}
function turn(L,cup){let x=L.map(a=>idx.get(a.join()));ck(x.every((v,i)=>v!==undefined&&(!i||x[i-1]<v)));for(let i=2;i<x.length;i++){ck(cup?Z(x[i-2],x[i-1],x[i])>0n:Z(x[i-2],x[i-1],x[i])<0n);let mat=cup?C:U;ck(mat[x[i-2]][x[i-1]]<=mat[x[i-1]][x[i]])}let n=Math.max(0,x.length-2);return n}let ph={turn,rank};

for(let z of cases)if(z.p===p&&z.q===q)test(z,ph);
}
bank(5,7,2);
console.log(JSON.stringify(R,null,2));

"use strict";
const R={attempts:0,valid:0,noqual:0,branched:0,originalUnits:0,normalizedMerges:0,mergeUp:0,mergeDown:0,mergeZero:0,maxMerge:0,physicalBanks:0,macroSelectors:0,dynamicDeps:0,bankTrim:0,padTrim:0,shifts:0,joins:0,strictJoins:0,capTurns:0,cupTurns:0,complete:0,nonlocal:0,longChain:0};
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

function dpTest(D,E,p,q,ph){
if(!D.every(x=>V(x,p-1)))return;R.valid++;if(qualifying(D,E))return;R.noqual++;if(D.some((x,i)=>inc(E,i).length>=3))R.branched++;
let holes=new Set(E.map(e=>A(D[e.u],p,e.j).join()));ck(holes.size===E.length);for(let i=0;i<D.length;i++){let got=[];for(let j=1;j<q;j++)if(holes.has(A(D[i],p,j).join()))got.push(j);ck(got.join()===inc(E,i).map(e=>e.j).join())}
let O=merges(D,E),M=normalize(D,macro(D,E,O));R.originalUnits+=O.length;if(M.some(m=>m.C.length>=3))R.longChain++;
let deps=M.map(()=>[]),contacts=[],flags=M.map(()=>({up:null,down:null})),chosen=Array(M.length).fill(null);
function internal(M,X){return M.C.some(c=>c.V.includes(X)&&X!==c.vl&&X!==c.vh)}
function own(A,j){return info(D,A.E.filter(e=>e.j===j),j,j)}
function edgeIncident(A,j,x){return A.E.some(e=>e.j===j&&(e.u===x||e.v===x))}
function flag(i,side,obj){ck(!flags[i][side]);flags[i][side]=obj}
for(let i=0;i+1<M.length;i++){let A=M[i],B=M[i+1];if(A.b+1!==B.a)continue;let X=A.V.find(v=>B.V.includes(v));if(X===undefined)continue;
let direct=A.units.at(-1).V.includes(X)&&B.units[0].V.includes(X);if(!direct)R.nonlocal++;let e=own(A,A.b),f=own(B,B.a),xb=D[X][A.b-1],xc=D[X][B.a-1],low=xb===e.L[A.b-1],high=xc===f.H[B.a-1],base={X,lowb:e.L[A.b-1],highb:e.H[A.b-1],lowc:f.L[B.a-1],highc:f.H[B.a-1]},cont={...base,i,kind:"skip"};contacts.push(cont);
function trimUpper(type="adaptive"){flag(i,"up",{...base,kind:"trim",type})}
function trimLower(type="adaptive"){flag(i+1,"down",{...base,kind:"trim",type})}
function shiftUpper(){flag(i,"up",{...base,kind:"shift"})}
function shiftLower(){flag(i+1,"down",{...base,kind:"shift"})}
if(internal(A,X)||internal(B,X)){if(edgeIncident(B,B.a,X)){if(!low)trimUpper();else if(X===critLow(A))shiftUpper();else trimUpper("canonical")}
if(edgeIncident(A,A.b,X)){if(!high)trimLower();else if(X===critHigh(B))shiftLower();else trimLower("canonical")}continue}
if(low&&high){ck(!(X===critLow(A)&&X===critHigh(B)));cont.kind="pad";if(X!==critLow(A))trimUpper("canonical");else trimLower("canonical")}
else if(low&&!high){if(X!==critLow(A)){cont.kind="pad";trimUpper("canonical")}else{cont.kind="depUp";trimLower();deps[i].push({other:i+1,side:"up",trim:"down",base});R.dynamicDeps++}}
else if(!low&&high){if(X!==critHigh(B)){cont.kind="pad";trimLower("canonical")}else{cont.kind="depDown";trimUpper();deps[i+1].push({other:i,side:"down",trim:"up",base});R.dynamicDeps++}}
else{let aa=inc(A.E,X).some(e=>D[e.v][e.j-1]<D[X][e.j-1]),bb=inc(B.E,X).some(e=>D[e.v][e.j-1]>D[X][e.j-1]);if(aa&&bb){ck(direct&&base.highc>base.lowb+1);cont.kind="strict";trimUpper("bank");trimLower("bank")}else{cont.kind="pad";if(!aa)trimUpper("canonical");else trimLower("canonical")}}
}
function chooseMacro(i){let K=M[i],a=K.a,b=K.b,F=flags[i],V0=K.V.filter(x=>!internal(K,x));for(let v of V0){let X=D[v],ups=[{A:A(X,p,b+1),bound:X[b]+1,N:0,type:"normal"}],downs=[{A:A(X,p,a-1),bound:W(X,p)[a-1],N:0,type:"normal"}];
if(F.up?.X===v){let F0=F.up;if(F0.kind==="shift")ups=[{A:A(set(X,b+1,F0.highc),p,b),bound:X[b]+1,N:0,type:"shift"}];else{ups=[];if(F0.type!=="bank")ups.push({A:A(X,p,b),bound:X[b-1]+1,N:1,type:"canonical"});if(F0.type!=="canonical")ups.push({A:A(set(X,b,F0.lowb),p,b+1),bound:F0.highb+1,N:1,type:"bank"})}}
if(F.down?.X===v){let F0=F.down;if(F0.kind==="shift")downs=[{A:A(set(X,a-1,F0.lowb),p,a),bound:W(X,p)[a-1],N:0,type:"shift"}];else{downs=[];if(F0.type!=="bank")downs.push({A:A(X,p,a),bound:X[a-1]+1,N:1,type:"canonical"});if(F0.type!=="canonical")downs.push({A:A(set(X,a,F0.highc),p,a-1),bound:F0.lowc+1,N:1,type:"bank"})}}
for(let U of ups)for(let B of downs){if(holes.has(U.A.join())||holes.has(B.A.join())||!V(U.A,p)||!V(B.A,p)||!le(B.A,U.A))continue;let n=b-a+2-U.N-B.N,path=ph.window(U.A,B.A,U.bound,B.bound,n,holes);if(path){R.macroSelectors++;for(let f0 of [U,B]){if(f0.type==="bank")R.bankTrim++;if(f0.type==="canonical")R.padTrim++;if(f0.type==="shift")R.shifts++}return {v,path,U,B}}}}
throw Error("no macro selector "+JSON.stringify({p,q,D,E,M,flags,i,chosen:chosen.map(x=>x&&{v:x.v,U:x.U,B:x.B})}))
}
for(let k=0;k<M.length;k++){let i=deps.findIndex((d,i)=>!chosen[i]&&d.every(x=>chosen[x.other]));ck(i>=0);for(let d of deps[i]){let c=chosen[d.other],f=c[d.trim==="up"?"U":"B"];if(c.v!==d.base.X||f.type==="bank")flag(i,d.side,{...d.base,kind:"shift"});else ck(f.type==="canonical")}chosen[i]=chooseMacro(i)}
let v=D.findIndex((X,v)=>M.every((m,i)=>!m.V.includes(v)||chosen[i].v===v));ck(v>=0);let X=D[v],sel=chosen.map((x,i)=>({...x,i})).filter(s=>s.v===v).sort((x,y)=>M[y.i].b-M[x.i].b);ck(sel.length);let P=[];for(let j=q;j>M[sel[0].i].b+1;j--)P.push(A(X,p,j));ck(eq(sel[0].path[0],A(X,p,M[sel[0].i].b+1)));P.push(...sel[0].path);
for(let k=1;k<sel.length;k++){let U=sel[k-1],L0=sel[k],h=M[U.i].a-1,l=M[L0.i].b+1;if(h>=l){ck(eq(U.path.at(-1),A(X,p,h))&&eq(L0.path[0],A(X,p,l)));for(let j=h-1;j>l;j--)P.push(A(X,p,j));if(h===l){ck(eq(P.at(-1),L0.path[0]));P.push(...L0.path.slice(1))}else P.push(...L0.path)}
else{ck(h===l-1);R.joins++;if(eq(P.at(-1),L0.path[0]))P.push(...L0.path.slice(1));else{let c=contacts.find(c=>c.i===L0.i&&c.X===v);ck(c?.kind==="strict");R.strictJoins++;P.push(...L0.path)}}}
let last=sel.at(-1);ck(eq(last.path.at(-1),A(X,p,M[last.i].a-1)));for(let j=M[last.i].a-2;j>=0;j--)P.push(A(X,p,j));ck(P.length===q+1&&eq(P[0],W(X,p))&&eq(P.at(-1),X)&&P.every(x=>!holes.has(x.join())));let C=hybridCup(X,X,p);ck(C.every(x=>!holes.has(x.join())));R.capTurns+=ph.turn(P,false);R.cupTurns+=ph.turn(C,true);R.complete++;
}
function sample(p,q,ph){let h=2+rnd(q-2),a=1+rnd(q-h),J=Array.from({length:h},(_,i)=>a+i),D=[Array.from({length:q-1},()=>rnd(p)).sort((a,b)=>b-a).concat(0)],E=[];for(let i=h-1;i>0;i--){let j=rnd(i+1);[J[i],J[j]]=[J[j],J[i]]}for(let j of J){let a=rnd(D.length),V0=[];for(let h=0;h<p;h++)if(h!==D[a][j-1]){let G=set(D[a],j,h);if(V(G,p-1))V0.push(G)}if(!V0.length)return;E.push({u:a,v:D.length,j});D.push(V0[rnd(V0.length)])}dpTest(D,E,p,q,ph)}
function force(D0,steps,p,ph){let D=[D0],E=[];for(let [u,j,x]of steps){E.push({u,v:D.length,j});D.push(set(D[u],j,x))}dpTest(D,E,p,D0.length,ph)}
function hybridCup(E,F,p){let q=E.length,e=tr(E,p),f=tr(F,p),P=[];ck(le(E,F)&&F.every((x,i)=>x<=E[i]+1));for(let j=p;j>=0;j--)P.push(tr(W(e,q).slice(0,j).concat(f.slice(j)),q));return P}
let rng=9187;function coin(){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng&65536}
function physical(p,q,mode){if(!p||!q)return [[0n,0n]];let low=mode===0||mode>1&&coin(),L=physical(p-(low?0:1),q-(low?1:0),mode),K=physical(p-(low?1:0),q-(low?0:1),mode),X=L.at(-1)[0]+1n,minL=L.reduce((a,b)=>a<b[1]?a:b[1],L[0][1]),maxL=L.reduce((a,b)=>a>b[1]?a:b[1],L[0][1]),maxK=K.reduce((a,b)=>a>b[1]?a:b[1],K[0][1]),minK=K.reduce((a,b)=>a>b[1]?a:b[1],K[0][1]);let dy;if(low)dy=minL-maxK-1n;else{let S=1n;for(let B of [L,K])for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){let s=(B[j][1]-B[i][1])/(B[j][0]-B[i][0])+2n;if(s>S)S=s}dy=maxL-minK+S*(X+K.at(-1)[0])+1n}let P=L.concat(K.map(([x,y])=>[x+X,y+dy])),M=1n;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)if(P[j][1]-P[i][1]<0n){let a=(P[i][1]-P[j][1])/(P[j][0]-P[i][0])+1n;if(a>M)M=a}return P.map(([x,y])=>[x,y+M*x])}

function bank(p,q,mode,a){let P=physical(p,q,mode),n=P.length,Z=(i,j,k)=>(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[k][0]-P[i][0])*(P[j][1]-P[i][1]),U=Array.from({length:n},()=>Array(n).fill(0)),C=U.map(x=>x.slice());for(let j=n-1;j>=0;j--)for(let i=0;i<j;i++){U[i][j]=C[i][j]=1;for(let k=j+1;k<n;k++){let d=Z(i,j,k);ck(d!==0n);if(d>0n)U[i][j]=Math.max(U[i][j],U[j][k]+1);else C[i][j]=Math.max(C[i][j],C[j][k]+1)}}let O=U.map((u,i)=>Array.from({length:q},(_,c)=>Math.max(0,...u.filter((x,j)=>C[i][j]>c)))),idx=new Map(O.map((a,i)=>[a.join(),i]));ck(idx.size===n&&n===ideals(p,q).length&&O.every(x=>V(x,p))&&U.every(x=>x.every(y=>y<=p))&&C.every(x=>x.every(y=>y<=q)));R.physicalBanks++;
function turn(L,cup){let x=L.map(a=>idx.get(a.join()));ck(x.every((v,i)=>v!==undefined&&(!i||x[i-1]<v)));for(let i=2;i<x.length;i++){ck(cup?Z(x[i-2],x[i-1],x[i])>0n:Z(x[i-2],x[i-1],x[i])<0n);let mat=cup?C:U;ck(mat[x[i-2]][x[i-1]]<=mat[x[i-1]][x[i]])}return Math.max(0,x.length-2)}

function window(a0,b0,loU,hiU,len,holes){
let start=idx.get(a0.join()),end=idx.get(b0.join());if(start===undefined||end===undefined||start>=end)return null;let allow=O.flatMap((x,i)=>!holes.has(x.join())&&le(x,a0)&&le(b0,x)?[i]:[]),S=new Map([[start,{u:loU,P:[start]}]]);for(let j=0;j<len;j++){let T=new Map(),last=j===len-1;for(let [i,path]of S)for(let k of allow)if(i<k&&(!last||k===end)&&le(O[k],O[i])){let u=U[i][k];if(u<path.u||last&&u>hiU)continue;let old=T.get(k);if(!old||old.u>u)T.set(k,{u,P:path.P.concat(k)})}S=T;if(!S.size)break}if(!S.has(end))return null;let P0=S.get(end).P.map(i=>O[i]);turn(P0,false);return P0}
let ph={turn,window};for(let k=0;k<250;k++){R.attempts++;sample(p,q,ph)}
if(p===5&&q===4){force([3,3,3,0],[[0,3,2],[1,2,2],[0,1,4]],5,ph);force([4,3,3,0],[[0,3,2],[1,2,2],[0,1,3]],5,ph)}if(p===4&&q===5){force([3,3,2,2,0],[[0,2,2],[1,1,2],[2,4,1],[3,3,1]],4,ph);force([3,2,2,2,0],[[0,1,2],[0,2,3],[2,3,3],[0,4,1]],4,ph)}if(p===5&&q===6)force([4,4,3,2,1,0],[[0,2,3],[1,1,3],[2,3,2],[3,5,2],[3,4,1]],5,ph);
}
for(let p=3;p<=5;p++)for(let q=4;q<=7;q++)if(p+q<=11)for(let mode=0;mode<3;mode++)bank(p,q,mode);
console.log(JSON.stringify(R,null,2));

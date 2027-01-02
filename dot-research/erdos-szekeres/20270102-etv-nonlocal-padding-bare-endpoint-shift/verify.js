
"use strict";
const R={symbolic:0,physical:0,physicalDual:0,physicalStocks:0,longCore:0,macroHigh:0,macroLow:0,actualHigh:0,actualLow:0,dualHigh:0,dualLow:0,joins:0,actualJoins:0,dualJoins:0,formalTurns:0,physicalTurns:0,physicalDualTurns:0};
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


function T(a,p){return a.slice().reverse().map(x=>p-x)}

function gen(p,q){let a=2+rnd(q-3),b=a+1+rnd(q-a-1),g=a-1,L=[],H=[],D=Array(q).fill(0);H[a]=1+rnd(p-2);L[a]=rnd(H[a]);D[a-1]=L[a];for(let j=a+1;j<=b;j++){H[j]=L[j-1]+1;L[j]=rnd(H[j]);D[j-1]=L[j]}
L[g]=H[a]+rnd(p-1-H[a]);H[g]=L[g]+1+rnd(p-1-L[g]);D[g-1]=H[g];for(let j=g-1;j>=1;j--)D[j-1]=H[g];return {p,q,a,b,g,L,H,D}}
function core(k,physical,dual=false){let {p,q,a,b,g,L,H,D}=k,u=b+1,N=new Map([[a-1,D]]),G=D,holes=new Set();
for(let j=a;j<=b;j++){holes.add(A(G,p,j).join());G=set(G,j,H[j]);N.set(j,G)}
let Lo=D,Hi=N.get(b),C=Hi,C1=set(C,g,L[g]);holes.add(A(C,p,g).join());ck(holes.size===b-a+2&&[...N.values(),C1].every(x=>V(x,p-1)));
let LB=X=>A(set(X,g,L[g]),p,a),R0=A(Lo,p,u),Q=LB(Hi),R1=A(C1,p,a),Q1=A(C,p,g-1);
function choose(A,B){ck(!holes.has(A.join())&&!holes.has(B.join()));return physical?[physical.rank(A,B)[1]]:[...new Set(diff(A,B).map(x=>x[1]))]}
let coreWays=[],ext=[];
for(let r of choose(R0,Q)){let P,X,M,sh=false;if(r===a){P=[];for(let j=b;j>=a-1;j--)P.push(A(N.get(j),p,u));P.push(Q);X=Hi;M=new Map([[P.length-2,a]]);sh=true;R[physical?(dual?"dualHigh":"actualHigh"):"macroHigh"]++}else{ck(r===u);P=[R0];for(let j=b;j>=a;j--)P.push(LB(N.get(j)));P.push(A(Lo,p,g));X=Lo;M=new Map([[0,u]]);R[physical?(dual?"dualLow":"actualLow"):"macroLow"]++}
ck(P.length===u-g+1&&P.every(x=>!holes.has(x.join())));checkPath(P,0,M);if(physical)physical.turn(P,false);coreWays.push({P,X,M,sh})}
for(let r of choose(R1,Q1)){let P,X,M,tr;if(r===g){P=[R1,Q1];X=C;M=new Map([[0,g]]);tr=true}else{ck(r===a);P=[R1,Q1,A(C1,p,g-1)];X=C1;M=new Map([[0,a]]);tr=false}ck(P.every(x=>!holes.has(x.join())));checkPath(P,0,M);if(physical)physical.turn(P,false);ext.push({P,X,M,tr})}
for(let B of coreWays)for(let E of ext){let P,M,X,hi,lo;if(eq(B.X,C)&&eq(E.X,C)){ck(B.sh&&E.tr&&eq(B.P.at(-1),E.P[0]));P=B.P.concat(E.P.slice(1));M=new Map(B.M);for(let [i,j]of E.M)M.set(B.P.length-1+i,j);X=C;hi=u;lo=g-1;R[physical?(dual?"dualJoins":"actualJoins"):"joins"]++}
else if(!eq(B.X,C)){P=B.P;M=B.M;X=B.X;hi=u;lo=g;ck(!B.sh)}
else{P=E.P;M=E.M;X=E.X;hi=a;lo=g-1;ck(!E.tr)}
let U=[],K=new Map();for(let j=q;j>hi;j--)U.push(A(X,p,j));let off=U.length;U.push(...P);for(let [i,j]of M)K.set(i+off,j);for(let j=lo-1;j>=0;j--)U.push(A(X,p,j));ck(U.length===q+1&&U.every(x=>!holes.has(x.join())&&V(x,p)));checkPath(U,0,K);let cup=hybridCup(X,p);ck(cup.every(x=>!holes.has(x.join())));checkPath(cup,1);if(physical){physical.turn(U,false);physical.turn(cup,true);R[dual?"physicalDualTurns":"physicalTurns"]+=p+q-2}else R.formalTurns+=p+q-2}
if(physical)R[dual?"physicalDual":"physical"]++;else{R.symbolic++;if(b-a>=2)R.longCore++}
}
let cases=[];for(let p=3;p<=11;p++)for(let q=4;q<=12;q++)for(let i=0;i<150;i++){let z=gen(p,q);core(z,null);if(p<=6&&q<=6&&cases.filter(w=>w.p===p&&w.q===q).length<50)cases.push(z)}
let rng=9187;function coin(){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng&65536}
function physical(p,q,mode){if(!p||!q)return [[0n,0n]];let low=mode===0||mode>1&&coin(),L=physical(p-(low?0:1),q-(low?1:0),mode),K=physical(p-(low?1:0),q-(low?0:1),mode),X=L.at(-1)[0]+1n,minL=L.reduce((a,b)=>a<b[1]?a:b[1],L[0][1]),maxL=L.reduce((a,b)=>a>b[1]?a:b[1],L[0][1]),maxK=K.reduce((a,b)=>a>b[1]?a:b[1],K[0][1]),minK=K.reduce((a,b)=>a>b[1]?a:b[1],K[0][1]);let dy;if(low)dy=minL-maxK-1n;else{let S=1n;for(let B of [L,K])for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){let s=(B[j][1]-B[i][1])/(B[j][0]-B[i][0])+2n;if(s>S)S=s}dy=maxL-minK+S*(X+K.at(-1)[0])+1n}let P=L.concat(K.map(([x,y])=>[x+X,y+dy])),M=1n;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)if(P[j][1]-P[i][1]<0n){let a=(P[i][1]-P[j][1])/(P[j][0]-P[i][0])+1n;if(a>M)M=a}return P.map(([x,y])=>[x,y+M*x])}

function bank(p,q,mode){let P=physical(p,q,mode),n=P.length,Z=(i,j,k)=>(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[k][0]-P[i][0])*(P[j][1]-P[i][1]),U=Array.from({length:n},()=>Array(n).fill(0)),C=U.map(x=>x.slice());for(let j=n-1;j>=0;j--)for(let i=0;i<j;i++){U[i][j]=C[i][j]=1;for(let k=j+1;k<n;k++){let d=Z(i,j,k);ck(d!==0n);if(d>0n)U[i][j]=Math.max(U[i][j],U[j][k]+1);else C[i][j]=Math.max(C[i][j],C[j][k]+1)}}let O=U.map((u,i)=>Array.from({length:q},(_,c)=>Math.max(0,...u.filter((x,j)=>C[i][j]>c)))),idx=new Map(O.map((a,i)=>[a.join(),i]));ck(idx.size===n&&n===ideals(p,q).length&&O.every(x=>V(x,p))&&U.every(x=>x.every(y=>y<=p))&&C.every(x=>x.every(y=>y<=q)));R.physicalStocks++;
function rank(a,b){let i=idx.get(a.join()),j=idx.get(b.join());ck(i!==undefined&&j!==undefined&&i<j);return [U[i][j],C[i][j]]}
function turn(L,cup){let x=L.map(a=>idx.get(a.join()));ck(x.every((v,i)=>v!==undefined&&(!i||x[i-1]<v)));for(let i=2;i<x.length;i++){ck(cup?Z(x[i-2],x[i-1],x[i])>0n:Z(x[i-2],x[i-1],x[i])<0n);let mat=cup?C:U;ck(mat[x[i-2]][x[i-1]]<=mat[x[i-1]][x[i]])}let n=Math.max(0,x.length-2);return n}let ph={turn,rank};

for(let z of cases)if(z.p===p&&z.q===q){core(z,ph);let dual={rank:(a,b)=>{let [u,c]=ph.rank(T(b,p),T(a,p));return [p+1-u,q+1-c]},turn:(P,cup)=>ph.turn(P.slice().reverse().map(x=>T(x,p)),cup)};core(z,dual,true)}
}
for(let p=3;p<=6;p++)for(let q=3;q<=6;q++)if(p+q<=10)for(let mode=0;mode<3;mode++)bank(p,q,mode);
console.log(JSON.stringify(R,null,2));
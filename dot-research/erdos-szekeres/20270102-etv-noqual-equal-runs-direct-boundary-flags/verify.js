
"use strict";
const R={symbolic:0,physical:0,physicalDual:0,physicalStocks:0,bothLow:0,bothHigh:0,strict:0,singleton:0,formalPaths:0,physicalPaths:0,physicalDualPaths:0,macroTrim:0,macroShift:0,externalTrim:0,externalShift:0,joins:0,bridgeJoins:0,actualJoins:0,actualDualJoins:0,formalTurns:0,physicalTurns:0,physicalDualTurns:0};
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
function gen(p,q){
let a=2+rnd(q-3),b=a+1+rnd(q-a-1),m=2+rnd(a-1),g=m-1,l=a-1,flag=["bothLow","bothHigh","strict"][rnd(3)],L=[],H=[],D=Array(q).fill(0);
H[a]=1+rnd(p-1);L[a]=rnd(H[a]);D[a-1]=L[a];for(let j=a+1;j<=b;j++){H[j]=L[j-1]+1;L[j]=rnd(H[j]);D[j-1]=L[j]}
let top=H[a];for(let j=l;j>=m;j--){if(top>=p-1)return null;L[j]=top+rnd(p-1-top);H[j]=L[j]+1+rnd(p-1-L[j]);D[j-1]=L[j];top=H[j]}
let mh=m===a?H[a]:H[m],ml=m===a?L[a]:L[m],r;
if(flag==="bothHigh"){if(m===a||mh>=p-1)return null;L[g]=mh+rnd(p-1-mh);H[g]=L[g]+1+rnd(p-1-L[g]);D[g-1]=H[g];r=m}
else if(flag==="bothLow"){if(mh>=p-1)return null;L[g]=mh+rnd(p-1-mh);H[g]=L[g]+1+rnd(p-1-L[g]);D[g-1]=L[g];r=m+1+rnd(a-m+1)}
else {if(mh-ml<2||m===a-1)return null;L[g]=ml+rnd(mh-ml-1);H[g]=mh+rnd(p-mh);D[g-1]=H[g];r=m+1}
for(let j=g-1;j>=1;j--)D[j-1]=H[g];return {p,q,a,b,m,g,l,flag,L,H,D,r}
}
function core(Z,physical,dual=false){
let {p,q,a,b,m,g,l,flag,L,H,D,r}=Z,u=b+1,holes=new Set(),Ncore=new Map([[a-1,D]]),X=D;
for(let j=a;j<=b;j++){holes.add(A(X,p,j).join());X=set(X,j,H[j]);Ncore.set(j,X)}
let Lo=D,Hi=Ncore.get(b),Center=Ncore.get(a),Arm=new Map([[a,Center],[a+1,Lo]]);X=Center;for(let j=l;j>=m;j--){holes.add(A(X,p,j).join());X=set(X,j,H[j]);Arm.set(j,X)}
let J=Arm.get(m),C=Arm.get(r),C1=set(C,g,C[g-1]===H[g]?L[g]:H[g]);holes.add(A(C,p,g).join());ck(holes.size===b-a+1+(a-m)+1&&[...Ncore.values(),...Arm.values(),C1].every(x=>V(x,p-1)));
let shift=flag==="bothHigh",trim=flag!=="bothHigh",R0=A(Lo,p,u),Q=A(Hi,p,l),coreWays=[];
function choose(A,B){ck(!holes.has(A.join())&&!holes.has(B.join()),"connector hole "+flag);return physical?[physical.rank(A,B)[1]]:[...new Set(diff(A,B).map(x=>x[1]))]}
function LB(X){return shift?A(set(X,g,L[g]),p,m):A(X,p,g)}
function addCore(S,V,hi,lo,M,sh=false,tr=false){
let P=[],N=new Map();for(let j=b+1;j>hi;j--)P.push(A(V,p,j));let k=P.length;P.push(...S);for(let [i,j]of M)N.set(i+k,j);for(let j=lo-1;j>=g;j--)P.push(A(V,p,j));
if(tr){ck(eq(P.at(-1),A(C,p,g)));P.pop();ck(!N.has(P.length-1));R.macroTrim++}if(sh)R.macroShift++;
ck(P.length===b-g+2-(tr?1:0)&&P.every(x=>!holes.has(x.join())&&Vfun(x,p)));
checkPath(P,0,N);if(physical)physical.turn(P,false);coreWays.push({P,M:N,X:V,sh,tr})
}
function Vfun(x,p){return V(x,p)}
for(let row of choose(R0,Q)){
if(row===a){let P=[];for(let i=b;i>=a-1;i--)P.push(A(Ncore.get(i),p,u));P.push(Q);addCore(P,Hi,u,l,new Map([[P.length-2,a]]));continue}
ck(row===u);
if(m===a){let S=[R0];for(let i=b;i>=a-1;i--)S.push(A(Ncore.get(i),p,l));addCore(S,Lo,u,l,new Map([[0,u]]),false,trim&&eq(Lo,C));continue}
let Q0=A(Ncore.get(a+1),p,l),N=LB(J);
for(let row2 of choose(Q0,N)){
if(row2===a+1){
let S=[R0];for(let i=b;i>=a+1;i--)S.push(A(Ncore.get(i),p,l));ck(eq(S.at(-1),Q0));let ix=S.length-1;S.push(N);X=set(J,a,L[a]);S.push(LB(X));for(let j=l;j>=m+(shift?1:0);j--){X=set(X,j,L[j]);S.push(LB(X))}
if(shift)S.push(A(Lo,p,g));addCore(S,Lo,u,g,new Map([[0,u],[ix,a+1]]),false,trim&&eq(Lo,C));
}else{
let W0=Arm.get(row2);ck(W0&&row2<=l);X=set(W0,a+1,H[a+1]);let S=[A(W0,p,a+1),A(X,p,a),A(X,p,l)];
for(let j=l-1;j>=row2;j--){X=set(X,j,L[j]);S.push(A(X,p,l))}ck(eq(S.at(-1),Q0));let ix=S.length-1;S.push(N);X=J;for(let j=row2-1;j>=m+(shift?1:0);j--){X=set(X,j,L[j]);S.push(LB(X))}
let sh=shift&&row2===m;if(shift&&row2>m)S.push(A(W0,p,g));addCore(S,W0,a+1,g,new Map([[ix,row2]]),sh,trim&&eq(W0,C));
}
}
}
let L0=flag==="bothLow"?C:C1,H0=flag==="bothLow"?C1:C,R1=flag==="bothLow"?A(set(L0,m,H[m]),p,g):A(L0,p,m),Q1=A(H0,p,g-1),ext=[];
for(let row of choose(R1,Q1)){
let P,X,M,sh=false,tr=false;if(row===g){P=[A(H0,p,m),R1,Q1];X=H0;M=new Map([[1,g]]);tr=flag!=="bothLow";if(tr){P.shift();M=new Map([[0,g]]);R.externalTrim++}}else{ck(row===m);P=[R1,Q1,A(L0,p,g-1)];X=L0;M=new Map([[0,m]]);sh=flag==="bothLow";if(sh)R.externalShift++}ck(P.every(x=>!holes.has(x.join())));checkPath(P,0,M);if(physical)physical.turn(P,false);ext.push({P,M,X,sh,tr})}
for(let B of coreWays)for(let E of ext){
let P=[],M=new Map(),V0,hi,lo;
if(eq(B.X,C)&&eq(E.X,C)){R.joins++;if(physical)R[dual?"actualDualJoins":"actualJoins"]++;V0=C;hi=b+1;lo=g-1;P=B.P.slice();M=new Map(B.M);let off=P.length;if(eq(P.at(-1),E.P[0])){off--;P.push(...E.P.slice(1))}else{ck(flag==="strict");R.bridgeJoins++;P.push(...E.P)}for(let [i,j]of E.M)M.set(off+i,j);
}else if(!eq(B.X,C)){V0=B.X;hi=b+1;lo=g;P=B.P;M=B.M;ck(!B.sh&&!B.tr)}
else{V0=E.X;hi=m;lo=g-1;P=E.P;M=E.M;ck(!E.sh&&!E.tr)}
let U=[],N=new Map();for(let j=q;j>hi;j--)U.push(A(V0,p,j));let off=U.length;U.push(...P);for(let [i,j]of M)N.set(i+off,j);for(let j=lo-1;j>=0;j--)U.push(A(V0,p,j));
ck(U.length===q+1&&U.every(x=>!holes.has(x.join())&&Vfun(x,p)),"full "+JSON.stringify({Z,U}));let cup=hybridCup(V0,p);ck(cup.every(x=>!holes.has(x.join())));checkPath(U,0,N);checkPath(cup,1);
if(physical){physical.turn(U,false);physical.turn(cup,true);R[dual?"physicalDualPaths":"physicalPaths"]++;R[dual?"physicalDualTurns":"physicalTurns"]+=q+p-2}else{R.formalPaths++;R.formalTurns+=q+p-2;let U1=U.slice().reverse().map(x=>T(x,p));ck(U1.every(x=>!holes.has(T(x,p).join())&&Vfun(x,p)));let M1=new Map(Array.from(N,([i,j])=>[q-1-i,q+1-j]));checkPath(U1,0,M1)}
}
if(physical){R[dual?"physicalDual":"physical"]++}else{R.symbolic++;R[flag]++;if(m===a)R.singleton++}
}
let cases=[];for(let p=4;p<=12;p++)for(let q=4;q<=13;q++)for(let i=0;i<500;i++){let z=gen(p,q);if(z){core(z,null);if(p<=6&&q<=7&&cases.filter(w=>w.p===p&&w.q===q).length<100)cases.push(z)}}
let rng=9187;function coin(){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng&65536}
function physical(p,q,mode){if(!p||!q)return [[0n,0n]];let low=mode===0||mode>1&&coin(),L=physical(p-(low?0:1),q-(low?1:0),mode),K=physical(p-(low?1:0),q-(low?0:1),mode),X=L.at(-1)[0]+1n,minL=L.reduce((a,b)=>a<b[1]?a:b[1],L[0][1]),maxL=L.reduce((a,b)=>a>b[1]?a:b[1],L[0][1]),maxK=K.reduce((a,b)=>a>b[1]?a:b[1],K[0][1]),minK=K.reduce((a,b)=>a>b[1]?a:b[1],K[0][1]);let dy;if(low)dy=minL-maxK-1n;else{let S=1n;for(let B of [L,K])for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){let s=(B[j][1]-B[i][1])/(B[j][0]-B[i][0])+2n;if(s>S)S=s}dy=maxL-minK+S*(X+K.at(-1)[0])+1n}let P=L.concat(K.map(([x,y])=>[x+X,y+dy])),M=1n;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)if(P[j][1]-P[i][1]<0n){let a=(P[i][1]-P[j][1])/(P[j][0]-P[i][0])+1n;if(a>M)M=a}return P.map(([x,y])=>[x,y+M*x])}

function bank(p,q,mode){let P=physical(p,q,mode),n=P.length,Z=(i,j,k)=>(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[k][0]-P[i][0])*(P[j][1]-P[i][1]),U=Array.from({length:n},()=>Array(n).fill(0)),C=U.map(x=>x.slice());for(let j=n-1;j>=0;j--)for(let i=0;i<j;i++){U[i][j]=C[i][j]=1;for(let k=j+1;k<n;k++){let d=Z(i,j,k);ck(d!==0n);if(d>0n)U[i][j]=Math.max(U[i][j],U[j][k]+1);else C[i][j]=Math.max(C[i][j],C[j][k]+1)}}let O=U.map((u,i)=>Array.from({length:q},(_,c)=>Math.max(0,...u.filter((x,j)=>C[i][j]>c)))),idx=new Map(O.map((a,i)=>[a.join(),i]));ck(idx.size===n&&n===ideals(p,q).length&&O.every(x=>V(x,p))&&U.every(x=>x.every(y=>y<=p))&&C.every(x=>x.every(y=>y<=q)));R.physicalStocks++;
function rank(a,b){let i=idx.get(a.join()),j=idx.get(b.join());ck(i!==undefined&&j!==undefined&&i<j);return [U[i][j],C[i][j]]}
function turn(L,cup){let x=L.map(a=>idx.get(a.join()));ck(x.every((v,i)=>v!==undefined&&(!i||x[i-1]<v)));for(let i=2;i<x.length;i++){ck(cup?Z(x[i-2],x[i-1],x[i])>0n:Z(x[i-2],x[i-1],x[i])<0n);let mat=cup?C:U;ck(mat[x[i-2]][x[i-1]]<=mat[x[i-1]][x[i]])}let n=Math.max(0,x.length-2);return n}let ph={turn,rank};

for(let z of cases)if(z.p===p&&z.q===q){core(z,ph);let dual={rank:(a,b)=>{let [u,c]=ph.rank(T(b,p),T(a,p));return [p+1-u,q+1-c]},turn:(P,cup)=>ph.turn(P.slice().reverse().map(x=>T(x,p)),cup)};core(z,dual,true)}
}
for(let p=3;p<=6;p++)for(let q=3;q<=6;q++)if(p+q<=10)for(let mode=0;mode<3;mode++)bank(p,q,mode);
console.log(JSON.stringify(R,null,2));
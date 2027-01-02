
"use strict";
const R={symbolic:0,physical:0,physicalStocks:0,longLower:0,longUpper:0,longBridge:0,weakBridge:0,lowerOut:0,upperOut:0,jointLower:0,jointUpper:0,jointBridge:0,actualLowerOut:0,actualUpperOut:0,actualJointLower:0,actualJointUpper:0,actualJointBridge:0,formalTurns:0,physicalTurns:0};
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


function gen(p,q){
let a=1+rnd(q-5),b=a+1+rnd(q-a-4),u=b+1,n=u+rnd(q-u-2),c=n+1,d=c+1+rnd(q-c-1);
let L=[],H=[],X=Array(q).fill(0);H[a]=1+rnd(p-1);L[a]=rnd(H[a]);X[a-1]=L[a];for(let j=a+1;j<=b;j++){H[j]=L[j-1]+1;L[j]=rnd(H[j]);X[j-1]=L[j]}
if(L[b]<2)return null;H[u]=2+rnd(L[b]-1);L[u]=1+rnd(H[u]-1);X[u-1]=H[u];for(let j=u+1;j<=n;j++){if(L[j-1]<1)return null;H[j]=2+rnd(L[j-1]+(L[j-1]===1?1:rnd(2))-1);if(H[j]>L[j-1]+1)return null;L[j]=1+rnd(H[j]-1);X[j-1]=H[j]}
H[c]=1+rnd(L[n]);L[c]=rnd(H[c]);X[c-1]=L[c];for(let j=c+1;j<=d;j++){H[j]=L[j-1]+1;L[j]=rnd(H[j]);X[j-1]=L[j]}
for(let j=1;j<a;j++)X[j-1]=H[a];let z=a+rnd(b-a),w=c+rnd(d-c);return {p,q,a,b,u,n,c,d,L,H,X,z,w}}
function fixed(p,q){let a=1,b=2,u=3,n=q-3,c=n+1,d=q-1,L=[],H=[],X=Array(q).fill(0);for(let j=a;j<=b;j++){L[j]=2;H[j]=3;X[j-1]=2}for(let j=u;j<=n;j++){L[j]=1;H[j]=2;X[j-1]=2}for(let j=c;j<=d;j++){L[j]=0;H[j]=1;X[j-1]=0}return {p,q,a,b,u,n,c,d,L,H,X,z:a,w:c}}
function core(K,physical){
let {p,q,a,b,u,n,c,d,L,H,X,z,w}=K,l=a-1,e=d+1;
let Aroot=X.slice();for(let j=a;j<=z;j++)Aroot[j-1]=H[j];for(let j=c;j<=w;j++)Aroot[j-1]=H[j];ck(V(Aroot,p-1));
let holes=new Set(),S1=new Map([[z,Aroot]]),G=Aroot;for(let j=z+1;j<=b;j++){holes.add(A(G,p,j).join());G=set(G,j,H[j]);S1.set(j,G)}
G=Aroot;for(let j=z;j>=a;j--){holes.add(A(G,p,j).join());G=set(G,j,L[j]);S1.set(j-1,G)}
let bridge=new Map([[u,Aroot]]),blocks=[],s=u;for(let j=u+1;j<=n;j++){ck(H[j]<=L[j-1]+1);if(H[j]<L[j-1]+1){blocks.push([s,j-1]);s=j}}blocks.push([s,n]);G=Aroot;for(let [x,y] of blocks){for(let j=y;j>=x;j--){holes.add(A(G,p,j).join());G=set(G,j,L[j])}bridge.set(y+1,G)}
let Broot=G,S2=new Map([[w,Broot]]);for(let j=w+1;j<=d;j++){holes.add(A(G,p,j).join());G=set(G,j,H[j]);S2.set(j,G)}
G=Broot;for(let j=w;j>=c;j--){holes.add(A(G,p,j).join());G=set(G,j,L[j]);S2.set(j-1,G)}
ck(holes.size===d-a+1&&[...S1.values(),...S2.values(),...bridge.values()].every(x=>V(x,p-1)));
let H1=S1.get(b),L1=S1.get(a-1),H2=S2.get(d),L2=S2.get(c-1),R1=A(L1,p,u),Q1=A(H1,p,l),R2=A(L2,p,e),Q2=A(H2,p,n),P0=A(S1.get(z-1),p,u),Q0=A(S2.get(w+1),p,n);
function choose(A,B){ck(!holes.has(A.join())&&!holes.has(B.join()));return physical?[physical.rank(A,B)[1]]:[...new Set(diff(A,B).map(x=>x[1]))]}
function validate(S,X,hi,lo,M,key){let U=[],N=new Map();ck(S.length===hi-lo+1&&eq(S[0],A(X,p,hi))&&eq(S.at(-1),A(X,p,lo)),"endpoints "+key);
for(let j=q;j>hi;j--)U.push(A(X,p,j));let off=U.length;U.push(...S);for(let [i,j]of M)N.set(i+off,j);for(let j=lo-1;j>=0;j--)U.push(A(X,p,j));
ck(U.length===q+1&&U.every(a=>!holes.has(a.join())&&V(a,p)),"availability "+key+JSON.stringify({K,U}));let cup=hybridCup(X,p);ck(cup.every(a=>!holes.has(a.join())));checkPath(U,0,N);checkPath(cup,1);
if(physical){physical.turn(U,false);physical.turn(cup,true);R["actual"+key[0].toUpperCase()+key.slice(1)]++;R.physicalTurns+=q+p-2}else{R[key]++;R.formalTurns+=q+p-2}}
for(let r1 of choose(R1,Q1))for(let r2 of choose(R2,Q2)){
if(r1===u){let P=[R1];for(let j=b;j>=a-1;j--)P.push(A(S1.get(j),p,l));validate(P,L1,u,l,new Map([[0,u]]),"lowerOut");continue}
if(r2===c){let P=[];for(let j=d;j>=c-1;j--)P.push(A(S2.get(j),p,e));P.push(Q2);validate(P,H2,e,n,new Map([[P.length-2,c]]),"upperOut");continue}
ck(r1===a&&r2===e);
for(let r of choose(Q0,P0)){
if(r===z+1){
let X=set(H1,w+1,H[w+1]),P=[A(H1,p,w+1),A(X,p,w)];for(let j=w-1;j>=n;j--)P.push(A(X,p,j));
for(let j=n-1;j>=u;j--){X=set(X,j,L[j]);P.push(A(X,p,n))}
for(let j=b;j>=z+1;j--){X=set(X,j,L[j]);P.push(A(X,p,n))}
ck(eq(P.at(-1),Q0));let ix=P.length-1;X=S1.get(z-1);P.push(P0);for(let j=z-1;j>=a;j--){X=set(X,j,L[j]);P.push(A(X,p,u))}
ck(eq(P.at(-1),R1));let iy=P.length-1;P.push(Q1);validate(P,H1,w+1,l,new Map([[ix,z+1],[iy,a]]),"jointLower");
}else if(r===w+1){
let P=[R2];for(let j=d;j>=w+1;j--)P.push(A(S2.get(j),p,n));ck(eq(P.at(-1),Q0));let ix=P.length-1;P.push(P0);let X=S1.get(z-1);
for(let j=w;j>=c;j--){X=set(X,j,L[j]);P.push(A(X,p,u))}
for(let j=n;j>=u+1;j--){X=set(X,j,L[j]);P.push(A(X,p,u))}
X=set(X,u,L[u]);P.push(A(X,p,b));for(let j=b-1;j>=z;j--)P.push(A(X,p,j));
validate(P,L2,e,z,new Map([[0,e],[ix,w+1]]),"jointUpper");
}else{
let Y=bridge.get(r);ck(Y&&r>u&&r<=n);let X=set(Y,w+1,H[w+1]),P=[A(Y,p,w+1),A(X,p,w)];for(let j=w-1;j>=n;j--)P.push(A(X,p,j));
for(let j=n-1;j>=r;j--){X=set(X,j,L[j]);P.push(A(X,p,n))}
ck(eq(P.at(-1),Q0));let ix=P.length-1;P.push(P0);X=S1.get(z-1);for(let j=r-1;j>=u+1;j--){X=set(X,j,L[j]);P.push(A(X,p,u))}
X=set(X,u,L[u]);P.push(A(X,p,b));for(let j=b-1;j>=z;j--)P.push(A(X,p,j));
validate(P,Y,w+1,z,new Map([[ix,r]]),"jointBridge");
}
}
}
if(physical)R.physical++;else{R.symbolic++;if(b-a>=2)R.longLower++;if(d-c>=2)R.longUpper++;if(n-u>=1)R.longBridge++;if(blocks.length<n-u+1)R.weakBridge++}
}
let cases=[];for(let p=4;p<=13;p++)for(let q=6;q<=14;q++)for(let i=0;i<500;i++){let z=gen(p,q);if(z){core(z,null);if(p<=6&&q<=8&&cases.filter(w=>w.p===p&&w.q===q).length<100)cases.push(z)}}
for(let p=4;p<=6;p++)for(let q=6;q<=8;q++)cases.push(fixed(p,q));cases.push({p:5,q:7,a:1,b:2,u:3,n:4,c:5,d:6,L:[0,3,3,2,1,0,0],H:[0,4,4,3,2,1,1],X:[3,3,3,2,0,0,0],z:1,w:5});
let rng=9187;function coin(){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng&65536}
function physical(p,q,mode){if(!p||!q)return [[0n,0n]];let low=mode===0||mode>1&&coin(),L=physical(p-(low?0:1),q-(low?1:0),mode),K=physical(p-(low?1:0),q-(low?0:1),mode),X=L.at(-1)[0]+1n,minL=L.reduce((a,b)=>a<b[1]?a:b[1],L[0][1]),maxL=L.reduce((a,b)=>a>b[1]?a:b[1],L[0][1]),maxK=K.reduce((a,b)=>a>b[1]?a:b[1],K[0][1]),minK=K.reduce((a,b)=>a>b[1]?a:b[1],K[0][1]);let dy;if(low)dy=minL-maxK-1n;else{let S=1n;for(let B of [L,K])for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){let s=(B[j][1]-B[i][1])/(B[j][0]-B[i][0])+2n;if(s>S)S=s}dy=maxL-minK+S*(X+K.at(-1)[0])+1n}let P=L.concat(K.map(([x,y])=>[x+X,y+dy])),M=1n;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)if(P[j][1]-P[i][1]<0n){let a=(P[i][1]-P[j][1])/(P[j][0]-P[i][0])+1n;if(a>M)M=a}return P.map(([x,y])=>[x,y+M*x])}

function bank(p,q,mode){let P=physical(p,q,mode),n=P.length,Z=(i,j,k)=>(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[k][0]-P[i][0])*(P[j][1]-P[i][1]),U=Array.from({length:n},()=>Array(n).fill(0)),C=U.map(x=>x.slice());for(let j=n-1;j>=0;j--)for(let i=0;i<j;i++){U[i][j]=C[i][j]=1;for(let k=j+1;k<n;k++){let d=Z(i,j,k);ck(d!==0n);if(d>0n)U[i][j]=Math.max(U[i][j],U[j][k]+1);else C[i][j]=Math.max(C[i][j],C[j][k]+1)}}let O=U.map((u,i)=>Array.from({length:q},(_,c)=>Math.max(0,...u.filter((x,j)=>C[i][j]>c)))),idx=new Map(O.map((a,i)=>[a.join(),i]));ck(idx.size===n&&n===ideals(p,q).length&&O.every(x=>V(x,p))&&U.every(x=>x.every(y=>y<=p))&&C.every(x=>x.every(y=>y<=q)));R.physicalStocks++;
function rank(a,b){let i=idx.get(a.join()),j=idx.get(b.join());ck(i!==undefined&&j!==undefined&&i<j);return [U[i][j],C[i][j]]}
function turn(L,cup){let x=L.map(a=>idx.get(a.join()));ck(x.every((v,i)=>v!==undefined&&(!i||x[i-1]<v)));for(let i=2;i<x.length;i++){ck(cup?Z(x[i-2],x[i-1],x[i])>0n:Z(x[i-2],x[i-1],x[i])<0n);let mat=cup?C:U;ck(mat[x[i-2]][x[i-1]]<=mat[x[i-1]][x[i]])}let n=Math.max(0,x.length-2);return n}let ph={turn,rank};

for(let z of cases)if(z.p===p&&z.q===q)core(z,ph);
}
for(let p=4;p<=5;p++)for(let q=6;q<=7;q++)if(p+q<=11)for(let mode=0;mode<3;mode++)bank(p,q,mode);bank(5,7,2);
console.log(JSON.stringify(R,null,2));
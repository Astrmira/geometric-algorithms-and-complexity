
"use strict";
const R={symbolic:0,physical:0,physicalStocks:0,bothArms:0,longArms:0,highNoArm:0,lowNoArm:0,highArm:0,highCore:0,lowArm:0,lowCore:0,actualHighNoArm:0,actualLowNoArm:0,actualHighArm:0,actualHighCore:0,actualLowArm:0,actualLowCore:0,formalTurns:0,physicalTurns:0};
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
let b=1+rnd(q-2),c=b+1,m=b-rnd(b),n=c+rnd(q-c),L=[],H=[],D=Array(q).fill(0);
let s=1+rnd(p-1),e=rnd(s),f=e+1,t=rnd(e+1);
L[b]=e;H[b]=s;L[c]=t;H[c]=f;D[b-1]=s;D[c-1]=t;
let top=s;for(let j=b-1;j>=m;j--){if(top>=p-1)return null;L[j]=top+rnd(p-1-top);H[j]=L[j]+1+rnd(p-1-L[j]);D[j-1]=L[j];top=H[j]}
for(let j=m-1;j>=1;j--)D[j-1]=top;
let bot=t;for(let j=c+1;j<=n;j++){if(bot<=0)return null;H[j]=1+rnd(bot);L[j]=rnd(H[j]);D[j-1]=H[j];bot=L[j]}
return {p,q,b,c,m,n,L,H,D};
}
function core(z,physical){
let {p,q,b,c,m,n,L,H,D}=z,l=b-1,u=c+1,s=H[b],e=L[b],t=L[c],f=H[c];ck(f===e+1&&V(D,p-1)&&n<q&&m<=b&&n>=c);
let E=set(D,b,e),F=set(D,c,f),G=D.slice(),Aarm=new Map([[b,D]]),Barm=new Map([[u,D]]),holes=new Set([A(D,p,b).join(),A(D,p,c).join()]);
for(let j=l;j>=m;j--){holes.add(A(G,p,j).join());G=set(G,j,H[j]);Aarm.set(j,G)}
G=D.slice();for(let j=u;j<=n;j++){holes.add(A(G,p,j).join());G=set(G,j,L[j]);Barm.set(j+1,G)}
let Z=Barm.get(n+1), HH=Aarm.get(m),P=A(E,p,c+1),Q=A(F,p,b-1);
ck(holes.size===n-m+1);ck([E,F,...Aarm.values(),...Barm.values()].every(X=>V(X,p-1)));
let md=diff(P,Q);ck(new Set(md.map(x=>x[1])).size===2&&md.every(x=>x[1]===b||x[1]===c+1));
function choose(a,b){return physical?[physical.rank(a,b)[1]]:[...new Set(diff(a,b).map(x=>x[1]))]}
function validate(S,X,hi,lo,M,key){
let U=[],N=new Map();ck(S.length===hi-lo+1&&eq(S[0],A(X,p,hi))&&eq(S.at(-1),A(X,p,lo)),"local endpoints "+key);
for(let j=q;j>hi;j--)U.push(A(X,p,j));let off=U.length;U.push(...S);for(let [i,j]of M)N.set(i+off,j);for(let j=lo-1;j>=0;j--)U.push(A(X,p,j));
ck(U.length===q+1&&U.every(a=>!holes.has(a.join())&&V(a,p)),"available "+key+JSON.stringify(U));
let cup=hybridCup(X,p);ck(cup.every(a=>!holes.has(a.join())));
checkPath(U,0,N);checkPath(cup,1);
if(physical){physical.turn(U,false);physical.turn(cup,true);R["actual"+key[0].toUpperCase()+key.slice(1)]++;R.physicalTurns+=q+p-2}else{R[key]++;R.formalTurns+=q+p-2}
}
for(let row of choose(P,Q)){
if(row===b){
if(n===c){validate([A(F,p,c+1),A(D,p,c+1),P,Q],F,c+1,b-1,new Map([[2,b]]),"highNoArm");continue}
let M=A(Z,p,n+1);ck(diff(M,P).every(x=>x[1]===c||x[1]>=u+1&&x[1]<=n+1));
for(let j of choose(M,P)){
if(j===c){
let X=F,S=[A(X,p,n+1)];for(let k=n;k>=u;k--){X=set(X,k,L[k]);S.push(A(X,p,n+1))}
let ix=S.length;S.push(M,P,Q);validate(S,F,n+1,b-1,new Map([[ix,c],[ix+1,b]]),"highCore");
}else{
let W0=Barm.get(j);ck(W0);let X=W0,S=[A(X,p,n+1)];for(let k=n;k>=j;k--){X=set(X,k,L[k]);S.push(A(X,p,n+1))}
ck(eq(S.at(-1),M));let ix=S.length-1;X=E;S.push(P);for(let k=j-1;k>=u+1;k--){X=set(X,k,L[k]);S.push(A(X,p,u))}
X=set(X,u,L[u]);S.push(A(X,p,c),A(W0,p,b));validate(S,W0,n+1,b,new Map([[ix,j]]),"highArm");
}
}
}else{
ck(row===c+1);
if(m===b){validate([P,Q,A(D,p,b-1),A(E,p,b-1)],E,c+1,b-1,new Map([[0,c+1]]),"lowNoArm");continue}
let N=A(HH,p,m-1);ck(diff(Q,N).every(x=>x[1]===c||x[1]>=m&&x[1]<=l));
for(let j of choose(Q,N)){
if(j===c){
let S=[P,Q,N],X=set(HH,b,e);S.push(A(X,p,m-1));for(let k=l;k>=m;k--){X=set(X,k,L[k]);S.push(A(X,p,m-1))}
validate(S,E,c+1,m-1,new Map([[0,c+1],[1,c]]),"lowCore");
}else{
let W0=Aarm.get(j);ck(W0);let X=set(W0,c,f),S=[A(W0,p,c),A(X,p,b),A(X,p,l)];for(let k=l-1;k>=j;k--){X=set(X,k,L[k]);S.push(A(X,p,l))}
ck(eq(S.at(-1),Q));let ix=S.length-1;S.push(N);X=HH;for(let k=j-1;k>=m;k--){X=set(X,k,L[k]);S.push(A(X,p,m-1))}
validate(S,W0,c,m-1,new Map([[ix,j]]),"lowArm");
}
}
}
}
if(physical)R.physical++;else{R.symbolic++;if(m<b&&n>c)R.bothArms++;if(b-m>=2||n-c>=2)R.longArms++}
}
let cases=[];
for(let p=3;p<=11;p++)for(let q=3;q<=11;q++)for(let i=0;i<400;i++){let z=gen(p,q);if(z){core(z,null);if(p<=6&&q<=6&&cases.filter(w=>w.p===p&&w.q===q).length<80)cases.push(z)}}
let rng=9187;function coin(){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng&65536}
function physical(p,q,mode){if(!p||!q)return [[0n,0n]];let low=mode===0||mode>1&&coin(),L=physical(p-(low?0:1),q-(low?1:0),mode),K=physical(p-(low?1:0),q-(low?0:1),mode),X=L.at(-1)[0]+1n,minL=L.reduce((a,b)=>a<b[1]?a:b[1],L[0][1]),maxL=L.reduce((a,b)=>a>b[1]?a:b[1],L[0][1]),maxK=K.reduce((a,b)=>a>b[1]?a:b[1],K[0][1]),minK=K.reduce((a,b)=>a>b[1]?a:b[1],K[0][1]);let dy;if(low)dy=minL-maxK-1n;else{let S=1n;for(let B of [L,K])for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){let s=(B[j][1]-B[i][1])/(B[j][0]-B[i][0])+2n;if(s>S)S=s}dy=maxL-minK+S*(X+K.at(-1)[0])+1n}let P=L.concat(K.map(([x,y])=>[x+X,y+dy])),M=1n;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)if(P[j][1]-P[i][1]<0n){let a=(P[i][1]-P[j][1])/(P[j][0]-P[i][0])+1n;if(a>M)M=a}return P.map(([x,y])=>[x,y+M*x])}

function bank(p,q,mode){let P=physical(p,q,mode),n=P.length,Z=(i,j,k)=>(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[k][0]-P[i][0])*(P[j][1]-P[i][1]),U=Array.from({length:n},()=>Array(n).fill(0)),C=U.map(x=>x.slice());for(let j=n-1;j>=0;j--)for(let i=0;i<j;i++){U[i][j]=C[i][j]=1;for(let k=j+1;k<n;k++){let d=Z(i,j,k);ck(d!==0n);if(d>0n)U[i][j]=Math.max(U[i][j],U[j][k]+1);else C[i][j]=Math.max(C[i][j],C[j][k]+1)}}let O=U.map((u,i)=>Array.from({length:q},(_,c)=>Math.max(0,...u.filter((x,j)=>C[i][j]>c)))),idx=new Map(O.map((a,i)=>[a.join(),i]));ck(idx.size===n&&n===ideals(p,q).length&&O.every(x=>V(x,p))&&U.every(x=>x.every(y=>y<=p))&&C.every(x=>x.every(y=>y<=q)));R.physicalStocks++;
function rank(a,b){let i=idx.get(a.join()),j=idx.get(b.join());ck(i!==undefined&&j!==undefined&&i<j);return [U[i][j],C[i][j]]}
function turn(L,cup){let x=L.map(a=>idx.get(a.join()));ck(x.every((v,i)=>v!==undefined&&(!i||x[i-1]<v)));for(let i=2;i<x.length;i++){ck(cup?Z(x[i-2],x[i-1],x[i])>0n:Z(x[i-2],x[i-1],x[i])<0n);let mat=cup?C:U;ck(mat[x[i-2]][x[i-1]]<=mat[x[i-1]][x[i]])}let n=Math.max(0,x.length-2);return n}let ph={turn,rank};

for(let z of cases)if(z.p===p&&z.q===q)core(z,ph);
}
for(let p=3;p<=6;p++)for(let q=3;q<=6;q++)if(p+q<=10)for(let mode=0;mode<3;mode++)bank(p,q,mode);
console.log(JSON.stringify(R,null,2));
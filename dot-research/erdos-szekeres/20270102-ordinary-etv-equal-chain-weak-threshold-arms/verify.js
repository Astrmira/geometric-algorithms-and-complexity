
"use strict";
const R={symbolic:0,physical:0,physicalStocks:0,bothArms:0,differentCenters:0,longN:0,longArms:0,upperAtL:0,upperAtH:0,lowerAtL:0,lowerAtH:0,bothMainReplaced:0,actualBothMainReplaced:0,weakFamilies:0,weakLinks:0,actualWeakFamilies:0,actualWeakLinks:0,highPlain:0,highSecondaryArm:0,highSecondaryCore:0,lowPlain:0,lowSecondaryArm:0,lowSecondaryCore:0,mainUpper:0,mainLower:0,actualHighPlain:0,actualHighSecondaryArm:0,actualHighSecondaryCore:0,actualLowPlain:0,actualLowSecondaryArm:0,actualLowSecondaryCore:0,actualMainUpper:0,actualMainLower:0,formalTurns:0,physicalTurns:0};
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
let a=1+rnd(q-2),b=a+1+rnd(q-a-1),m=a-rnd(a),n=b+rnd(q-b),L=[],H=[],D=Array(q).fill(0);
H[a]=1+rnd(p-1);L[a]=rnd(H[a]);D[a-1]=L[a];
for(let j=a+1;j<=b;j++){H[j]=L[j-1]+1;L[j]=rnd(H[j]);D[j-1]=L[j]}
let top=H[a];for(let j=a-1;j>=m;j--){if(top>=p-1)return null;L[j]=top+rnd(p-1-top);H[j]=L[j]+1+rnd(p-1-L[j]);D[j-1]=L[j];top=H[j]-(rnd(2)?1:0)}
if(m<a)top=Math.max(top,H[m]);for(let j=m-1;j>=1;j--)D[j-1]=top;
let bot=L[b];for(let j=b+1;j<=n;j++){if(bot<=0)return null;H[j]=1+rnd(bot);L[j]=rnd(H[j]);D[j-1]=H[j];bot=L[j]+(rnd(2)?1:0)}
let z=a-1+rnd(b-a+2),w=a-1+rnd(b-a+2);return {p,q,a,b,m,n,L,H,D,z,w};
}

function core(k,physical){
let {p,q,a,b,m,n,L,H,D,z,w}=k,l=a-1,u=b+1;ck(n<q&&m<=a&&a<b&&n>=b);
let chain=new Map([[a-1,D]]),G=D.slice(),holes=new Set();
for(let j=a;j<=b;j++){holes.add(A(G,p,j).join());G=set(G,j,H[j]);chain.set(j,G)}
let Lo=D,Hi=chain.get(b),Dz=chain.get(z),Dw=chain.get(w),Aarm=new Map([[a,Dw]]),Barm=new Map([[u,Dz]]);

function blocks(a,b){let O=[];if(a>b)return O;let x=a;for(let j=a+1;j<=b;j++){ck(H[j]<=L[j-1]+1);if(H[j]<L[j-1]+1){O.push([x,j-1]);x=j}}O.push([x,b]);return O}
let AB=blocks(m,l),BB=blocks(u,n),weak=(l-m+1-AB.length)+(n-u+1-BB.length);
G=Dw;for(let [x,y] of AB.slice().reverse()){for(let j=x;j<=y;j++){holes.add(A(G,p,j).join());G=set(G,j,H[j])}Aarm.set(x,G)}
G=Dz;for(let [x,y] of BB){for(let j=y;j>=x;j--){holes.add(A(G,p,j).join());G=set(G,j,L[j])}Barm.set(y+1,G)}
if(weak){R[physical?"actualWeakFamilies":"weakFamilies"]++;R[physical?"actualWeakLinks":"weakLinks"]+=weak}

let Z=Barm.get(n+1),J=Aarm.get(m),R0=A(Lo,p,u),Q=A(Hi,p,l),RA=n>b&&z===a-1,QA=m<a&&w===b,
hi=RA?n+1:u,lo=QA?m-1:l,Rstar=RA?A(Z,p,hi):R0,Qstar=QA?A(J,p,lo):Q;
ck(holes.size===n-m+1&&!holes.has(Rstar.join())&&!holes.has(Qstar.join()));ck([...chain.values(),...Aarm.values(),...Barm.values()].every(X=>V(X,p-1)));
let md=diff(Rstar,Qstar);ck(md.every(x=>x[1]===a||x[1]===u||RA&&x[1]>u||QA&&x[1]<a));
function choose(a,b){return physical?[physical.rank(a,b)[1]]:[...new Set(diff(a,b).map(x=>x[1]))]}
function validate(S,X,high,low,M,key){
let U=[],N=new Map();ck(S.length===high-low+1&&eq(S[0],A(X,p,high))&&eq(S.at(-1),A(X,p,low)),"local endpoints "+key);
for(let j=q;j>high;j--)U.push(A(X,p,j));let off=U.length;U.push(...S);for(let [i,j]of M)N.set(i+off,j);for(let j=low-1;j>=0;j--)U.push(A(X,p,j));
ck(U.length===q+1&&U.every(a=>!holes.has(a.join())&&V(a,p)),"available "+key+JSON.stringify({k,U}));
let cup=hybridCup(X,p);ck(cup.every(a=>!holes.has(a.join())));
checkPath(U,0,N);checkPath(cup,1);
if(physical){physical.turn(U,false);physical.turn(cup,true);R["actual"+key[0].toUpperCase()+key.slice(1)]++;R.physicalTurns+=q+p-2}else{R[key]++;R.formalTurns+=q+p-2}
}
for(let row of choose(Rstar,Qstar)){
if(row===a){
function finish(S,M,high,key){ck(eq(S.at(-1),Rstar));M.set(S.length-1,a);S.push(Qstar);if(QA){let X=J;for(let j=l;j>=m;j--){X=set(X,j,L[j]);S.push(A(X,p,lo))}}validate(S,Hi,high,lo,M,key)}
if(n===b||RA){
let X=Hi,S=[A(X,p,hi)];if(RA)for(let j=n;j>=u;j--){X=set(X,j,L[j]);S.push(A(X,p,hi))}
for(let j=b;j>=a;j--){X=set(X,j,L[j]);S.push(A(X,p,hi))}
finish(S,new Map(),hi,"highPlain");continue
}
let P0=A(chain.get(z-1),p,u),M=A(Z,p,n+1);ck(diff(M,P0).every(x=>x[1]===z+1||x[1]>=u+1&&x[1]<=n+1));
for(let r of choose(M,P0)){
if(r===z+1){
let X=Hi,S=[A(X,p,n+1)];for(let j=n;j>=u;j--){X=set(X,j,L[j]);S.push(A(X,p,n+1))}
for(let j=b;j>=z+1;j--){X=set(X,j,L[j]);S.push(A(X,p,n+1))}
ck(eq(S.at(-1),M));let ix=S.length-1;X=chain.get(z-1);S.push(P0);for(let j=z-1;j>=a;j--){X=set(X,j,L[j]);S.push(A(X,p,u))}
finish(S,new Map([[ix,z+1]]),n+1,"highSecondaryCore");
}else{
let Y=Barm.get(r);ck(Y);let X=Y,S=[A(X,p,n+1)];for(let j=n;j>=r;j--){X=set(X,j,L[j]);S.push(A(X,p,n+1))}
ck(eq(S.at(-1),M));let ix=S.length-1;X=chain.get(z-1);S.push(P0);for(let j=r-1;j>=u+1;j--){X=set(X,j,L[j]);S.push(A(X,p,u))}
X=set(X,u,L[u]);S.push(A(X,p,b));for(let j=b-1;j>=z;j--)S.push(A(X,p,j));
validate(S,Y,n+1,z,new Map([[ix,r]]),"highSecondaryArm");
}
}
}else if(row===u){
let prefix=[A(Lo,p,hi)],X=Lo;if(RA)for(let j=n;j>=u;j--){X=set(X,j,L[j]);prefix.push(A(X,p,hi))}
ck(eq(prefix.at(-1),Rstar));let im=prefix.length-1;prefix.push(Qstar);
if(m===a||QA){let X=QA?J:Hi,S=prefix.slice();for(let j=b;j>=a;j--){X=set(X,j,L[j]);S.push(A(X,p,lo))}if(QA)for(let j=l;j>=m;j--){X=set(X,j,L[j]);S.push(A(X,p,lo))}
validate(S,Lo,hi,lo,new Map([[im,u]]),"lowPlain");continue}
let Q0=A(chain.get(w+1),p,l),N=A(J,p,m-1);ck(diff(Q0,N).every(x=>x[1]===w+1||x[1]>=m&&x[1]<=l));
for(let r of choose(Q0,N)){
if(r===w+1){
let S=prefix.slice();for(let j=b-1;j>=w+1;j--)S.push(A(chain.get(j),p,l));
ck(eq(S.at(-1),Q0));let ix=S.length-1;S.push(N);let X=J;if(w>=a){X=set(J,w,L[w]);S.push(A(X,p,m-1));for(let j=w-1;j>=a;j--){X=set(X,j,L[j]);S.push(A(X,p,m-1))}}for(let j=l;j>=m;j--){X=set(X,j,L[j]);S.push(A(X,p,m-1))}
validate(S,Lo,hi,m-1,new Map([[im,u],[ix,w+1]]),"lowSecondaryCore");
}else{
let Y=Aarm.get(r);ck(Y);let X=set(Y,w+1,H[w+1]),S=[A(Y,p,w+1),A(X,p,w)];for(let j=w-1;j>=l;j--)S.push(A(X,p,j));
for(let j=l-1;j>=r;j--){X=set(X,j,L[j]);S.push(A(X,p,l))}
ck(eq(S.at(-1),Q0));let ix=S.length-1;S.push(N);X=J;for(let j=r-1;j>=m;j--){X=set(X,j,L[j]);S.push(A(X,p,m-1))}
validate(S,Y,w+1,m-1,new Map([[ix,r]]),"lowSecondaryArm");
}
}
}else if(row>u){
ck(RA);let Y=Barm.get(row),X=Y,S=[A(X,p,hi)];for(let j=n;j>=row;j--){X=set(X,j,L[j]);S.push(A(X,p,hi))}
ck(eq(S.at(-1),Rstar));let ix=S.length-1;X=QA?J:Hi;S.push(Qstar);
for(let j=row-1;j>=u;j--){X=set(X,j,L[j]);S.push(A(X,p,lo))}
for(let j=b;j>=a;j--){X=set(X,j,L[j]);S.push(A(X,p,lo))}
if(QA)for(let j=l;j>=m;j--){X=set(X,j,L[j]);S.push(A(X,p,lo))}
validate(S,Y,hi,lo,new Map([[ix,row]]),"mainUpper");
}else{
ck(QA&&row<a);let Y=Aarm.get(row),X=Y,S=[A(X,p,hi)];if(RA)for(let j=n;j>=u;j--){X=set(X,j,L[j]);S.push(A(X,p,hi))}
for(let j=b;j>=a;j--){X=set(X,j,L[j]);S.push(A(X,p,hi))}
for(let j=l;j>=row;j--){X=set(X,j,L[j]);S.push(A(X,p,hi))}
ck(eq(S.at(-1),Rstar));let ix=S.length-1;X=J;S.push(Qstar);for(let j=row-1;j>=m;j--){X=set(X,j,L[j]);S.push(A(X,p,lo))}
validate(S,Y,hi,lo,new Map([[ix,row]]),"mainLower");
}
}
if(physical){R.physical++;if(RA&&QA)R.actualBothMainReplaced++}else{R.symbolic++;if(m<a&&n>b){R.bothArms++;if(z!==w)R.differentCenters++}if(b-a>=2)R.longN++;if(a-m>=2||n-b>=2)R.longArms++;if(n>b&&z===a-1)R.upperAtL++;if(n>b&&z===b)R.upperAtH++;if(m<a&&w===a-1)R.lowerAtL++;if(m<a&&w===b)R.lowerAtH++;if(RA&&QA)R.bothMainReplaced++}
}
let cases=[];
for(let p=3;p<=11;p++)for(let q=3;q<=13;q++)for(let i=0;i<500;i++){let z=gen(p,q);if(z){core(z,null);if(p<=6&&q<=7&&cases.filter(w=>w.p===p&&w.q===q).length<100)cases.push(z)}}
let rng=9187;function coin(){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng&65536}
function physical(p,q,mode){if(!p||!q)return [[0n,0n]];let low=mode===0||mode>1&&coin(),L=physical(p-(low?0:1),q-(low?1:0),mode),K=physical(p-(low?1:0),q-(low?0:1),mode),X=L.at(-1)[0]+1n,minL=L.reduce((a,b)=>a<b[1]?a:b[1],L[0][1]),maxL=L.reduce((a,b)=>a>b[1]?a:b[1],L[0][1]),maxK=K.reduce((a,b)=>a>b[1]?a:b[1],K[0][1]),minK=K.reduce((a,b)=>a>b[1]?a:b[1],K[0][1]);let dy;if(low)dy=minL-maxK-1n;else{let S=1n;for(let B of [L,K])for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){let s=(B[j][1]-B[i][1])/(B[j][0]-B[i][0])+2n;if(s>S)S=s}dy=maxL-minK+S*(X+K.at(-1)[0])+1n}let P=L.concat(K.map(([x,y])=>[x+X,y+dy])),M=1n;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)if(P[j][1]-P[i][1]<0n){let a=(P[i][1]-P[j][1])/(P[j][0]-P[i][0])+1n;if(a>M)M=a}return P.map(([x,y])=>[x,y+M*x])}

function bank(p,q,mode){let P=physical(p,q,mode),n=P.length,Z=(i,j,k)=>(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[k][0]-P[i][0])*(P[j][1]-P[i][1]),U=Array.from({length:n},()=>Array(n).fill(0)),C=U.map(x=>x.slice());for(let j=n-1;j>=0;j--)for(let i=0;i<j;i++){U[i][j]=C[i][j]=1;for(let k=j+1;k<n;k++){let d=Z(i,j,k);ck(d!==0n);if(d>0n)U[i][j]=Math.max(U[i][j],U[j][k]+1);else C[i][j]=Math.max(C[i][j],C[j][k]+1)}}let O=U.map((u,i)=>Array.from({length:q},(_,c)=>Math.max(0,...u.filter((x,j)=>C[i][j]>c)))),idx=new Map(O.map((a,i)=>[a.join(),i]));ck(idx.size===n&&n===ideals(p,q).length&&O.every(x=>V(x,p))&&U.every(x=>x.every(y=>y<=p))&&C.every(x=>x.every(y=>y<=q)));R.physicalStocks++;
function rank(a,b){let i=idx.get(a.join()),j=idx.get(b.join());ck(i!==undefined&&j!==undefined&&i<j);return [U[i][j],C[i][j]]}
function turn(L,cup){let x=L.map(a=>idx.get(a.join()));ck(x.every((v,i)=>v!==undefined&&(!i||x[i-1]<v)));for(let i=2;i<x.length;i++){ck(cup?Z(x[i-2],x[i-1],x[i])>0n:Z(x[i-2],x[i-1],x[i])<0n);let mat=cup?C:U;ck(mat[x[i-2]][x[i-1]]<=mat[x[i-1]][x[i]])}let n=Math.max(0,x.length-2);return n}let ph={turn,rank};

for(let z of cases)if(z.p===p&&z.q===q)core(z,ph);
}
for(let p=3;p<=6;p++)for(let q=3;q<=6;q++)if(p+q<=10)for(let mode=0;mode<3;mode++)bank(p,q,mode);
console.log(JSON.stringify(R,null,2));
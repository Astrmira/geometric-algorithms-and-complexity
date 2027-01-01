// Node.js standalone. Exact integer rational geometry, no dependencies.
const assert = (v,m="assert")=>{if(!v)throw Error(m)};
let seed=0x7485ab39;function rand(m){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;seed>>>=0;return seed%m}
function det(p,q,r){return p[0]*(q[1]*r[2]-q[2]*r[1])-p[1]*(q[0]*r[2]-q[2]*r[0])+p[2]*(q[0]*r[1]-q[1]*r[0])}
function geom(P){
 let n=P.length,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
 let den=P[j][0]*P[i][2]-P[i][0]*P[j][2],num=P[j][1]*P[i][2]-P[i][1]*P[j][2];assert(den>0n,"x-order");E.push([i,j,num,den])}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)assert(det(P[i],P[j],P[k])!==0n,"GP");
 E.sort((a,b)=>{let d=a[2]*b[3]-b[2]*a[3];return d<0n?-1:d>0n?1:a[0]-b[0]||a[1]-b[1]});
 let rank=E=>{let A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:-999));for(let [i,j]of E)for(let h=0;h<=i;h++)if(A[h][i]>=0)A[h][j]=Math.max(A[h][j],A[h][i]+1);return A}
 let U=rank(E),C=rank(E.slice().reverse());return {E,U,C,H:U[0][n-1]+C[0][n-1]};
}

function construct(pi){let n=pi.length,M=BigInt(2*n+4),C=BigInt(2*n+1)*M**BigInt(n);return [[0n,0n,1n],...pi.map((k,i)=>{let r=BigInt(i+1),v=M**BigInt(k);return[r,1n,r+C-v]}),[1n,0n,1n]]}

function arbitrary(n){for(;;){let P=[[0n,0n,BigInt(n+1)],...Array.from({length:n},(_,i)=>[BigInt(i+1),BigInt(1+rand(50000)),BigInt(n+1)]),[BigInt(n+1),0n,BigInt(n+1)]],ok=true;outer:for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++)if(!det(P[i],P[j],P[k])){ok=false;break outer}if(ok)return P}}

function ranksAll(P){let n=P.length,E=geom(P).E,run=E=>{let A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:-999));for(let [i,j]of E)for(let h=0;h<=i;h++)if(A[h][i]>=0)A[h][j]=Math.max(A[h][j],A[h][i]+1);return A};let U=run(E),C=run(E.slice().reverse());return{U,C,H:U.map((r,i)=>r.map((x,j)=>x+C[i][j])),E}}

function choose(n,k){if(k<0||k>n)return 0n;let v=1n;for(let j=1;j<=k;j++)v=v*BigInt(n-j+1)/BigInt(j);return v}
function intArea(p,q,r){return(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0])}
function iBounds(P){let X=P.map(p=>p[0]),Y=P.map(p=>p[1]),mn=A=>A.reduce((a,b)=>a<b?a:b),mx=A=>A.reduce((a,b)=>a>b?a:b);return{x0:mn(X),x1:mx(X),y0:mn(Y),y1:mx(Y)}}
function iRanks(P){return ranksAll(P.map(p=>[...p,1n]))}
function joinHigh(A,B){let X=iBounds(A),Y=iBounds(B),dx=X.x1+1n-Y.x0,w=Y.x1+dx-X.x0,h=(X.y1-X.y0>Y.y1-Y.y0?X.y1-X.y0:Y.y1-Y.y0),dy=X.y1-Y.y0+(h+1n)*w;return[...A,...B.map(([x,y])=>[x+dx,y+dy])]}
function classical(u,v){if(!u||!v)return[[0n,0n]];return joinHigh(classical(u-1,v),classical(u,v-1))}
function place(centers,groups,high){let Cb=iBounds(centers),s=1n+Cb.y1-Cb.y0,sg=high?1n:-1n,C=centers.map(([x,y])=>[x,y+sg*s*x]),B=groups.map(U=>{let b=iBounds(U),h=1n+b.y1-b.y0;return U.map(([x,y])=>[x,y-sg*h*x])}),max=A=>A.reduce((a,b)=>a>b?a:b),abs=x=>x<0n?-x:x,M=max(B.flat().flat().map(abs)),L=max(C.flat().map(abs)),scale=64n*(M+L+1n)**2n,ids=[],Q=[];for(let i=0;i<C.length;i++)for(let p of B[i]){Q.push([scale*C[i][0]+p[0],scale*C[i][1]+p[1]]);ids.push(i)}
 return{Q,ids,centers:C,B}}
function maxima(P){let R=iRanks(P),U=0,H=P.length?1:0;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){U=Math.max(U,R.U[i][j]);H=Math.max(H,R.H[i][j])}return{U:U+1,H,R}}
function checkGP(P){for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){assert(P[i][0]<P[j][0]);for(let k=j+1;k<P.length;k++)assert(intArea(P[i],P[j],P[k])!==0n,"GP")}}

function bank(u,v){if(!u||!v)return [[0n,0n]];let A=bank(u-1,v),B=bank(u,v-1),mx=A.at(-1)[0],dx=mx+1n-B[0][0],lo=A.reduce((a,p)=>a<p[1]?a:p[1],A[0][1]),hi=A.reduce((a,p)=>a>p[1]?a:p[1],A[0][1]),bl=B.reduce((a,p)=>a<p[1]?a:p[1],B[0][1]),bh=B.reduce((a,p)=>a>p[1]?a:p[1],B[0][1]),w=B.at(-1)[0]+dx-A[0][0],dy=hi-bl+(1n+hi-lo+bh-bl)*w;return A.concat(B.map(([x,y])=>[x+dx,y+dy]))}
function clone(P,A,B,r,s){let W=P.map(p=>p[2]).reduce((x,y)=>x*y,1n),C=P.map(([x,y,w])=>[x*(W/w),y*(W/w)]),groups=[[[0n,0n]],...A.map((a,i)=>bank(r-a,s-B[i])),[[0n,0n]]];let max=(X)=>X.reduce((a,b)=>a>b?a:b),abs=x=>x<0n?-x:x,h=max(C.map(p=>abs(p[1])))+1n,S1=max(groups.flat().map(p=>abs(p[1])))+8n*h+1n;groups=groups.map(G=>G.map(([x,y])=>[x,y+S1*x]));let M=max(groups.flat().flat().map(abs)),L=max(C.flat().map(abs)),D=64n*(M+L+1n)**2n,Q=[];for(let i=0;i<C.length;i++)for(let p of groups[i])Q.push([D*C[i][0]+p[0],D*C[i][1]+p[1],D*W]);return Q}

function height(P){let d=Array(P.length).fill(1);for(let i=1;i<P.length-1;i++)for(let j=i+1;j<P.length-1;j++){let[x,y,w]=P[i],[u,v,z]=P[j];if(x*v<u*y&&(w-x)*v>(z-u)*y)d[j]=Math.max(d[j],d[i]+1)}return Math.max(...d)}
function capsmax(P){let G=ranksAll(P),U=0,C=0,H=P.length?1:0;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){U=Math.max(U,G.U[i][j]);C=Math.max(C,G.C[i][j]);H=Math.max(H,G.H[i][j])}return{U:U+1,C:C+1,H,G}}
function view(P,side){return P.slice(1,-1).map(([x,y,w])=>side===0?[y,w-x,x]:[y,x,w-x]).sort((a,b)=>a[0]*b[2]<b[0]*a[2]?-1:1)}
function bHeight(n,A,k){let C=[],B=[],M=0n;for(let j=A-k;j<=A-2;j++){C.push([BigInt(j),BigInt(j*j)]);B.push(classical(j,n-2-j));M+=choose(n-2,j)}let X=place(C,B,true).Q;assert(BigInt(X.length)===M);return X}
function putBank(X,B){let b=iBounds(B),S=1n+b.y1-b.y0,L=B.map(([x,y])=>[x-B[0][0],y-B[0][1]-S*(x-B[0][0])]),D=1n,sg=x=>x>0n?1:x<0n?-1:0,origin=[0n,0n,1n];
 for(;;){let G=L.map(p=>[...p,D]),ok=G.at(-1)[0]*X[0][2]<X[0][0]*D&&G.every(p=>p[1]<=0n);
 if(ok)outer:for(let p of G)for(let i=0;i<X.length;i++)for(let j=i+1;j<X.length;j++)if(sg(det(p,X[i],X[j]))!==sg(det(origin,X[i],X[j]))){ok=false;break outer}
 if(ok)return[...G,...X];D*=2n}
}
function test(P,A,B,S){let R=ranksAll(P),m=P.length-2,h=height(P);assert(R.H[0][m+1]<=4);
 for(let i=1;i<=m;i++){assert(R.H[0][i]<=A+2&&R.H[i][m+1]<=B+2);for(let j=i+1;j<=m;j++)assert(R.H[i][j]<=A+B)}
 let n=A+B+1;S.stocks++;S.points+=m;S.nMax=Math.max(S.nMax,m);S.h[h]=(S.h[h]||0)+1;S.capChecks+=2;
 for(let v=0;v<2;v++){let a=v===0?A:B,b=v===0?B:A,k=Math.min(a,h),b0=b+k+1,X=view(P,v);let W=capsmax(X);assert(W.U<=a+1&&W.C<=Math.min(a+b,b+h)&&W.H<=n-1,"view rank");if(k===1)continue;
 let M=0n,up=0n;for(let j=a-k;j<=a;j++){up+=choose(n-2,j);if(j<=a-2)M+=choose(n-2,j)}assert(up-M===choose(a+b,a));
 if(M>30n)continue;let bank=bHeight(n,a,k);let F=capsmax(bank.map(p=>[...p,1n]));assert(F.U<=a-1&&F.C<=b0-1&&F.H<=n-1,"bank");
 let Xb=[[0n,0n,1n],...X],Wb=capsmax(Xb);assert(Math.max(...Wb.G.U[0])<=2&&Math.max(...Wb.G.H[0])<=b+2,"finite anchor");
 let Z=putBank(X,bank);let G=capsmax(Z);assert(G.U<=a+1&&G.C<=b0-1&&G.H<=n-1,"height sensitive ETV transfer");assert(BigInt(Z.length)===BigInt(m)+M);
 S.augment++;S.bankLabels+=bank.length;S.augLabels+=Z.length;S.bankMax=Math.max(S.bankMax,bank.length);if(a===3&&b===3&&h===2){assert(Z.length<=25);S.schroederDirections++}else S.conditionalDirections++
 }
 if(A===3&&B===3&&h<=2){assert(m<=20);S.central++;S.centralMax=Math.max(S.centralMax,m);if(m===20)S.sharp++}
}
function ok33(P){let R=ranksAll(P),m=P.length-2;if(R.H[0][m+1]>4)return false;for(let i=1;i<=m;i++){if(R.H[0][i]>5||R.H[i][m+1]>5)return false;for(let j=i+1;j<=m;j++)if(R.H[i][j]>6)return false}return true}
function greedy(P){let n=P.length-2,I=new Set([0,n+1]),L=Array.from({length:n},(_,i)=>i+1);for(let i=n-1;i>0;i--){let j=rand(i+1);[L[i],L[j]]=[L[j],L[i]]}for(let i of L){I.add(i);if(!ok33(P.filter((p,j)=>I.has(j))))I.delete(i)}return P.filter((p,i)=>I.has(i))}
function perm2(n){let A=[],B=[];for(let i=n;i>=1;i--)(rand(2)?A:B).push(i);let Q=[];while(A.length||B.length)Q.push(!B.length||(A.length&&rand(2))?A.shift():B.shift());return Q}
function perm(n){let L=Array.from({length:n},(_,i)=>i+1);for(let i=n-1;i>0;i--){let j=rand(i+1);[L[i],L[j]]=[L[j],L[i]]}return L}
function run2(mode){let S={mode,stocks:0,points:0,nMax:0,h:{},capChecks:0,augment:0,bankLabels:0,augLabels:0,bankMax:0,schroederDirections:0,conditionalDirections:0,central:0,centralMax:0,sharp:0,clones:0,trials:0};let P0=[[0n,0n,2n],[1n,2n,2n],[2n,0n,2n]],Q=clone(P0,[0],[0],3,3);test(Q,3,3,S);assert(Q.length===22&&height(Q)===1);
 let count=mode==="tiny"?2:mode==="small"?120:900;
 for(let h=0;h<count;h++){let m=2+rand(mode==="small"?6:10),P=h%3===0?arbitrary(m):construct(h%3===1?perm2(m):perm(m));P=greedy(P);test(P,3,3,S);
 if(h%3!==2||rand(2)){let n=P.length-2;if(n>7)continue;let H=ranksAll(P).H,A=Array.from({length:n},(_,i)=>H[0][i+1]-2),B=Array.from({length:n},(_,i)=>H[i+1][n+1]-2);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let d=H[i+1][j+1]-B[i]-A[j];while(d>0){assert(A[j]<3||B[i]<3);if(B[i]===3||(A[j]<3&&rand(2)))A[j]++;else B[i]++;d--}}
 let Z=clone(P,A,B,3,3);assert(height(Z)===height(P),"height clone");test(Z,3,3,S);S.clones++
 }
 }
 let other=mode==="tiny"?0:mode==="small"?30:220;
 for(let h=0;h<other;h++){S.trials++;let m=2+rand(8),P=construct(perm(m));let R=ranksAll(P),A=Math.max(2,...R.H[0].slice(1,-1).map(x=>x-2)),B=Math.max(2,...R.H.slice(1,-1).map(x=>x.at(-1)-2));let maxH=0;for(let i=1;i<=m;i++)for(let j=i+1;j<=m;j++)maxH=Math.max(maxH,R.H[i][j]);A=Math.max(A,maxH-B);
 if(A+B>11)continue;if(rand(2)&&A+B<11)A++;test(P,A,B,S)}
 return S}
if(typeof process!=="undefined")console.log(JSON.stringify(run2(process.argv[2]||"default"),null,2));

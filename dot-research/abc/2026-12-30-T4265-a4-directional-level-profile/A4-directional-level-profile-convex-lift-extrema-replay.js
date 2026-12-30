'use strict';
let checks=0;const ck=x=>{if(!x)throw Error('assert '+checks);checks++};
const abs=x=>x<0n?-x:x,sign=x=>x<0n?-1:x>0n?1:0,ori=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),key=(i,j)=>i<j?i+','+j:j+','+i;
function comb(A,k,fn,s=0,V=[]){if(!k){fn(V.slice());return}for(let i=s;i<=A.length-k;i++){V.push(A[i]);comb(A,k-1,fn,i+1,V);V.pop()}}
function lift(P,i,j,k,l){let a=P[i],b=P[j],c=P[k],d=P[l],D=ori(a,b,c);return (D*d[2]-ori(b,c,d)*a[2]-ori(c,a,d)*b[2]-ori(a,b,d)*c[2])*BigInt(sign(D))}
function generic(P){let A=P.map((_,i)=>i),valid=true;comb(A,3,([i,j,k])=>{if(ori(P[i],P[j],P[k])===0n)valid=false});if(!valid)return false;comb(A,4,([i,j,k,l])=>{if(lift(P,i,j,k,l)===0n)valid=false});return valid}
function projHull(P,A){let S=A.slice().sort((i,j)=>P[i][0]!==P[j][0]?sign(P[i][0]-P[j][0]):sign(P[i][1]-P[j][1]));const half=S=>{let H=[];for(let i of S){while(H.length>=2&&ori(P[H[H.length-2]],P[H[H.length-1]],P[i])<=0n)H.pop();H.push(i)}return H};let L=half(S),U=half(S.slice().reverse());return [...L.slice(0,-1),...U.slice(0,-1)]}
let facetTests=0;
function hull(P,A){let V=new Set(),E=new Set(),T=[];comb(A,3,([i,j,k])=>{facetTests++;for(let l of A)if(l!==i&&l!==j&&l!==k&&lift(P,i,j,k,l)<0n)return;
 V.add(i);V.add(j);V.add(k);E.add(key(i,j));E.add(key(i,k));E.add(key(j,k));T.push([i,j,k])});
 let b=projHull(P,A).length;ck(E.size===3*V.size-b-3);return {V,E,T,b};
}
let feasibility=0,elims=0;
function feasible(rows){let pos=[],neg=[],zero=[];for(let r of rows){if(r[1]>0n)pos.push(r);else if(r[1]<0n)neg.push(r);else zero.push([r[0],r[2]])}
 let lo=null,hi=null;
 function bound(A,C){elims++;if(A===0n)return C>0n;if(A>0n){if(hi===null||C*hi[1]<hi[0]*A)hi=[C,A]}else{A=-A;C=-C;if(lo===null||C*lo[1]>lo[0]*A)lo=[C,A]}return lo===null||hi===null||lo[0]*hi[1]<hi[0]*lo[1]}
 for(let [a,c] of zero)if(!bound(a,c))return false;
 for(let [a,b,c] of neg)for(let [d,e,f] of pos)if(!bound(a*e-d*b,c*e-f*b))return false;
 return true;
}
function traces(P,A,m){let S=[],pairs=new Set();comb(A,m,V=>{feasibility++;let rows=[];for(let i of V)for(let j of A)if(!V.includes(j)){let p=P[i],q=P[j];rows.push([q[0]-p[0],q[1]-p[1],q[2]-p[2]])}
 if(feasible(rows)){S.push(V);comb(V,2,([i,j])=>pairs.add(key(i,j)))}});return {S,pairs}}
function equalSet(A,B){return A.size===B.size&&[...A].every(x=>B.has(x))}
function inTriangle(P,p,T){let D=sign(ori(P[T[0]],P[T[1]],P[T[2]]));return [0,1,2].every(i=>sign(ori(P[T[(i+1)%3]],P[T[(i+2)%3]],P[p]))===D)}

const arrEq=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]),sum=a=>a.reduce((s,x)=>s+x,0);
function bin(n,k){if(k<0||n<0||k>n)return 0;let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return Math.round(a)}
let seed=71882;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let levelTests=0,midpoints=0,quadTests=0,monotoneChecks=0,traceChecks=0,orientationChecks=0,hullSubsets=0;
function levels(P){let n=P.length,A=P.map((_,i)=>i),E=Array(n-2).fill(0);comb(A,3,T=>{let r=0;for(let i of A)if(!T.includes(i)){let z=lift(P,...T,i);ck(z!==0n);levelTests++;if(z<0n)r++}E[r]++});return E}
function cumulative(E){let s=0;return E.map(x=>s+=x)}
function Hside(P){let n=P.length,A=P.map((_,i)=>i),H=Array(n-1).fill(0);comb(A,2,([i,j])=>{let a=0;for(let k of A)if(k!==i&&k!==j){let v=ori(P[i],P[j],P[k]);ck(v!==0n);orientationChecks++;if(v>0n)a++}H[a]++;H[n-2-a]++});return H}
function events(P,Q){let A=P.map((_,i)=>i),L=[];comb(A,4,quad=>{let a=lift(P,...quad),b=lift(Q,...quad);quadTests++;if(!a||!b)throw Error('GP');if(sign(a)!==sign(b)){let num=a,den=a-b;if(den<0n){num=-num;den=-den}L.push({quad,num,den})}});L.sort((a,b)=>sign(a.num*b.den-b.num*a.den));for(let i=1;i<L.length;i++)if(L[i].num*L[i-1].den===L[i-1].num*L[i].den)return null;return L}
function mid(P,Q,a,b){let num=a[0]*b[1]+b[0]*a[1],den=2n*a[1]*b[1];return P.map((p,i)=>[p[0],p[1],p[2]*(den-num)+Q[i][2]*num])}
function interpolate(P,Q,E0,E1,L,up){let n=P.length,A=P.map((_,i)=>i),prev=[0n,1n],last=E0,conv=0,nonconv=0;
 if(!L.length){ck(arrEq(E0,E1));return {conv,nonconv}}
 // Initial midpoint retains starting level profile.
 let E=levels(mid(P,Q,prev,[L[0].num,L[0].den]));midpoints++;ck(arrEq(E,E0));
 for(let j=0;j<L.length;j++){
  let e=L[j],cur=[e.num,e.den],after=j+1<L.length?[L[j+1].num,L[j+1].den]:[1n,1n],P0=P.map((p,i)=>[p[0],p[1],p[2]*(e.den-e.num)+Q[i][2]*e.num]),X=levels(mid(P,Q,cur,after));midpoints++;
  let h=projHull(P,e.quad).length;
  if(h===4){conv++;ck(arrEq(X,last))}
  else {nonconv++;ck(h===3);let T=e.quad.slice(0,3),s=0;for(let i of A)if(!e.quad.includes(i)){let z=lift(P0,...T,i);ck(z!==0n);if(z<0n)s++}
    let expect=last.slice();expect[s]+=up?2:-2;expect[s+1]+=up?-2:2;ck(arrEq(X,expect))
  }
  let u=cumulative(last),v=cumulative(X);for(let i=0;i<u.length;i++){ck(up?v[i]>=u[i]:v[i]<=u[i]);monotoneChecks++}last=X;
 }
 ck(arrEq(last,E1));return {conv,nonconv};
}
function test(n,kind,t){let P=null,plus,minus,Lp,Lm;
 for(let tries=0;tries<10000;tries++){let XY=[];for(let i=0;i<n;i++){
  if(kind==='convex'){let x=BigInt(i*3+1);XY.push([x,x*x])}
  else if(kind==='hull3'){let R=[[-2000,-2000],[2000,-2000],[0,2500]];XY.push(i<3?R[i].map(BigInt):[BigInt(rnd(500)-250),BigInt(rnd(500)-250)])}
  else XY.push([BigInt(rnd(1000)-500),BigInt(rnd(1000)-500)]);
 }
 plus=XY.map(q=>[...q,q[0]*q[0]+q[1]*q[1]]);minus=plus.map(q=>[q[0],q[1],-q[2]]);if(!generic(plus))continue;
 P=XY.map(q=>[...q,BigInt(rnd(200000)-100000)]);if(!generic(P))continue;
 Lp=events(P,plus);Lm=events(P,minus);if(Lp&&Lm)break;P=null;
 }
 ck(P!==null&&Lp&&Lm&&generic(P)&&generic(plus)&&generic(minus));let A=P.map((_,i)=>i),H=Hside(P),B=cumulative(H),E=levels(P),Ep=levels(plus),Em=levels(minus),r=E.length,b=projHull(P,A).length,plusH=hull(plus,A),minusH=hull(minus,A);ck(plusH.V.size===n&&minusH.V.size===b);
 for(let j=0;j<r;j++){ck(Ep[j]===(j+1)*(2*n-j-2)-B[j]);ck(Em[j]===B[j]-(j+1)*(j+2))}
 let M=cumulative(E),Mp=cumulative(Ep),Mm=cumulative(Em);for(let j=0;j<r;j++)ck(Mm[j]<=M[j]&&M[j]<=Mp[j]);
 // Independent exact deletion/horizontal hull identity for every deletion size.
 for(let d=0;d<=n-3;d++){let m=n-d,bs=0;comb(A,m,S=>{bs+=projHull(P,S).length;hullSubsets++});let lhs=Ep.reduce((s,x,j)=>s+(j<=d?x*bin(n-3-j,d-j):0),0),rhs=(2*n-2*d-2)*bin(n,d)-bs,
 bs2=H.reduce((s,x,j)=>s+(j<=d?x*bin(n-2-j,d-j):0),0);ck(lhs===rhs&&bs===bs2)}
 let up=interpolate(P,plus,E,Ep,Lp,true),down=interpolate(P,minus,E,Em,Lm,false);
 let S=[],Sp=[],Sm=[];
 for(let k=1;k<n;k++){let count=X=>1+((X[k-1]||0)+(X[k-2]||0)+H[k-1])/2,x=count(E),xp=count(Ep),xm=count(Em);ck(xp===1+(2*k-1)*n-k*k-(B[k-2]||0));ck(xm===1+B[k-1]-k*k);if(kind==='convex')ck(x===k*(n-k)+1);
  for(let [V,C] of [[P,x],[plus,xp],[minus,xm]]){let T=traces(V,A,k);traceChecks++;ck(T.S.length===C)}
  S.push(x);Sp.push(xp);Sm.push(xm);
 }
 let c=cumulative(S),cp=cumulative(Sp),cm=cumulative(Sm);for(let j=0;j<c.length;j++)ck(cm[j]<=c[j]&&c[j]<=cp[j]);
 return {n,kind,b,H,E,Ep,Em,S,Sp,Sm,up,down};
}
let banks=[];
for(let n of [5,6,8,10])for(let kind of ['convex','hull3','random'])banks.push(test(n,kind,0));
console.log(JSON.stringify({checks,levelTests,quadTests,midpoints,monotoneChecks,traceChecks,orientationChecks,hullSubsets,facetTests,feasibility,elims,banks}));

"use strict";
function assert(x,m="assert"){if(!x)throw Error(m)}
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function F(a,b=1n){a=BigInt(a);b=BigInt(b);assert(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const one=F(1),zero=F(0);
function add(a,b){return F(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function neg(a){return [-a[0],a[1]]}function sub(a,b){return add(a,neg(b))}
function mul(a,b){return F(a[0]*b[0],a[1]*b[1])}
function div(a,b){return F(a[0]*b[1],a[1]*b[0])}
function pow(a,n){let r=one;while(n--)r=mul(r,a);return r}
function scale(a,v){return v.map(x=>mul(a,x))}
function plus(v,w){return v.map((x,i)=>add(x,w[i]))}function minus(v,w){return v.map((x,i)=>sub(x,w[i]))}
function dot(v,w){return v.reduce((s,x,i)=>add(s,mul(x,w[i])),zero)}
function sgn(a){return a[0]>0n?1:a[0]<0n?-1:0}
function J(v){return [neg(v[1]),v[0]]}
function hom(P){let d=P.reduce((s,x)=>s*x[1]/gcd(s,x[1]),1n);let r=[d,...P.map(x=>x[0]*(d/x[1]))],g=r.reduce((s,x)=>gcd(s,x),0n);return r.map(x=>x/g)}
function idot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0n)}
function idiff(p,q){return p.slice(1).map((x,i)=>x*q[0]-q[i+1]*p[0])}
function ivec(n){let r=hom(n).slice(1),g=r.reduce((s,x)=>gcd(s,x),0n);return r.map(x=>x/g)}
function comb(n,k){let R=[];function go(i,a){if(a.length===k){R.push(a.slice());return}for(let j=i;j<=n-k+a.length;j++){a.push(j);go(j+1,a);a.pop()}}go(0,[]);return R}
function det(M){if(!M.length)return 1n;let A=M.map(x=>x.slice()),n=A.length,sign=1n,old=1n;for(let k=0;k<n-1;k++){let p=k;while(p<n&&!A[p][k])p++;if(p===n)return 0n;if(p!==k){[A[p],A[k]]=[A[k],A[p]];sign=-sign}let z=A[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let t=A[i][j]*z-A[i][k]*A[k][j];assert(t%old===0n);A[i][j]=t/old}for(let i=k+1;i<n;i++)A[i][k]=0n;old=z}return sign*A[n-1][n-1]}
function qcoeff(p,q){let s=add(p,q),pq=mul(p,q);return [pow(pq,2),mul(F(-2),mul(pq,s)),add(add(pow(p,2),mul(F(4),pq)),pow(q,2)),mul(F(-2),s)]}
function circle(t,r){let d=add(one,pow(t,2));return scale(r,[div(mul(F(2),t),d),div(sub(one,pow(t,2)),d)])}
function f(t,k){return div(pow(t,k),add(one,pow(t,2)))}


function support(A){let n=A[0].length;return Array.from({length:n},(_,j)=>(j%2?-1n:1n)*det(A.map(r=>r.filter((_,k)=>k!==j))))}
function cmp(a,b){return sgn(sub(a,b))}
const P=e=>e>=0?F(1n<<BigInt(e)):F(1n,1n<<BigInt(-e));
function af(a){return a[0]<0n?neg(a):a;}
function flog(a){assert(sgn(a)>0);let k=a[0].toString(2).length-a[1].toString(2).length;if(cmp(a,P(k))<0)k--;return k;}
function residue(u,k){let t=div(u,P(k)),q=t[0]/t[1];if(t[0]<0n&&t[0]%t[1])q--;return Number((q%3n+3n)%3n)}
function bank(k,M){
 let U=Array.from({length:M},(_,i)=>F(i*i+i+1)),G=[],labels=[],checks=0,no3=0,edges=0,mutual=0;
 function make(X){
  let W=one,delta=one;for(let i=0;i<X.length;i++)for(let j=i+1;j<X.length;j++){let g=sub(X[j],X[i]);if(cmp(g,W)>0)W=g;if(cmp(g,delta)<0)delta=g}
  let eta0=div(pow(delta,3),mul(F(100),W)),K=F(1);
  while(cmp(K,div(pow(W,2),eta0))<0)K=mul(F(2),K);
  let eta=div(pow(delta,2),mul(F(8),add(K,one))),R=div(mul(F(4),mul(K,W)),delta),S=F(2);
  while(cmp(S,div(mul(F(2),pow(W,2)),eta0))<0||cmp(S,div(pow(K,2),pow(delta,2)))<0||cmp(S,div(R,eta))<0)S=mul(F(2),S);
  let mu=P(-60),z=X.map((_,j)=>div(one,pow(S,X.length-1-j))),BC=z.map(v=>[neg(mul(mu,mul(K,v))),pow(mul(mu,v),2)]);
  return {X,delta,eta,R,z,mu,BC,pair(a,b){return div(mul(mu,mul(K,z[b])),pow(sub(X[b],X[a]),2))}}
 }
 for(let i=0;i<M;i++){
  let X=make(Array.from({length:k},(_,a)=>F(a+1))),Y=make(Array.from({length:k},(_,b)=>F(b+1,2*k+i))),L=P(16+i),dlt=cmp(X.delta,Y.delta)<0?X.delta:Y.delta;
  assert(cmp(div(X.mu,X.eta),div(dlt,F(100)))<0&&cmp(div(Y.mu,Y.eta),div(dlt,F(100)))<0);
  let j=(i+1)%M,l=(i+2)%M,dR=add(add(L,X.X[1]),Y.pair(1,3)),dC=add(Y.X[3],X.pair(1,3)),alpha=div(sub(dR,dC),sub(U[j],U[l])),beta=sub(dR,mul(alpha,U[j])),d0=add(mul(alpha,U[i]),beta),Z=[];
  for(let a=0;a<k;a++)for(let b=0;b<k;b++){
   let x=X.X[a],y=Y.X[b],[bx,cx]=X.BC[a],[by,cy]=Y.BC[b],x2=pow(x,2),y2=pow(y,2),A=sub(add(x2,y2),mul(F(2),mul(L,x))),
   B=add(add(add(mul(F(2),mul(pow(L,2),x)),neg(mul(F(2),mul(L,y2)))),add(neg(mul(F(2),mul(x,y2))),neg(mul(F(2),mul(y,x2))))),add(bx,by)),
   C=add(add(mul(pow(add(L,x),2),y2),neg(mul(add(L,x),by))),add(add(cy,cx),neg(mul(y,bx))));
   Z.push([add(x,y),A,B,C]);
  }
  let I=[];
  function scales(center,P,h){let lo=add(center,div(mul(P.mu,P.z[h]),P.R)),hi=add(center,div(mul(P.mu,P.z[h]),P.eta)),d1=div(af(sub(lo,d0)),af(alpha)),d2=div(af(sub(hi,d0)),af(alpha));if(cmp(d1,d2)>0)[d1,d2]=[d2,d1];assert(sgn(d1)>0&&cmp(d2,mul(F(2),d1))<0);let a=flog(d1),b=flog(d2);assert(b-a<=1);return a===b?[a]:[a,b]}
  for(let a=1;a<k-1;a+=2)if(cmp(af(sub(add(L,X.X[a]),d0)),div(dlt,F(4)))>=0)
  for(let b=1;b<k-1;b+=2)if(cmp(af(sub(Y.X[b],d0)),div(dlt,F(4)))>=0){let K=[...new Set([...scales(add(L,X.X[a]),Y,b),...scales(Y.X[b],X,a)])];assert(K.length<=4);let l={i,id:a*k+b,K};I.push(l);labels.push(l);}
  G.push({X,Y,L,alpha,beta,d0,Z,I,edgeMap:new Map()});
 }
 function exposed(G,b,d){let [x,A,B,C]=G.Z[b];return add(add(mul(A,pow(d,2)),mul(B,d)),C)}
 for(let i=0;i<M;i++)for(let j=0;j<M;j++)if(i!==j){
  let g=G[i],d=add(mul(g.alpha,U[j]),g.beta),V=g.Z.map((_,b)=>exposed(g,b,d)),D=V.reduce((t,x)=>t*x[1]/gcd(t,x[1]),1n),DX=g.Z.reduce((t,x)=>t*x[0][1]/gcd(t,x[0][1]),1n),
  HV=V.map(x=>x[0]*(D/x[1])),XV=g.Z.map(x=>x[0][0]*(DX/x[0][1]));
  function orient(a,b,c){return (HV[c]-HV[a])*(XV[b]-XV[a])-(HV[b]-HV[a])*(XV[c]-XV[a])}
  for(let a=0;a<k*k;a++)for(let b=a+1;b<k*k;b++)for(let c=b+1;c<k*k;c++){assert(orient(a,b,c)!==0n,"tie");no3++}
  let E=[];for(let [a,b] of comb(g.I.length,2)){
   let A=g.I[a],B=g.I[b],p=A.id,q=B.id;if(XV[p]>XV[q]){[A,B]=[B,A];[p,q]=[q,p]}
   let ok=true;for(let c=0;c<k*k;c++)if(c!==p&&c!==q){checks++;if(orient(p,q,c)<=0n){ok=false;break}}if(!ok)continue;
   let ap=Math.floor(p/k),aq=Math.floor(q/k),bp=p%k,bq=q%k;assert(ap===aq||bp===bq);
   let mandatory=ap===aq?(bp>bq?A:B):(ap>aq?A:B),scale=flog(af(sub(U[i],U[j])));assert(mandatory.K.includes(scale),"missing mandatory");edges++;E.push([A.id,B.id]);
  }g.edgeMap.set(j,E);
 }
 let scaleSet=[...new Set(labels.flatMap(x=>x.K))].sort((a,b)=>a-b),keep=labels.slice(),assignment={};
 for(let [idx,s] of scaleSet.entries()){
  let V=[0,0,0];for(let l of keep)if(l.K.includes(s)){let r=residue(U[l.i],s),remaining=l.K.filter(x=>x>s).length;V[r]+=3**(4-remaining)}
  let r=V.indexOf(Math.max(...V));assignment[s]=r;keep=keep.filter(l=>!l.K.includes(s)||residue(U[l.i],s)===r);
 }
 assert(keep.length*81>=labels.length);let sets=G.map((_,i)=>new Set(keep.filter(l=>l.i===i).map(l=>l.id)));
 for(let i=0;i<M;i++)for(let j=i+1;j<M;j++){
  let A=G[i].edgeMap.get(j),B=G[j].edgeMap.get(i);if(A.length&&B.length)mutual++;
  assert(!(A.some(e=>e.every(x=>sets[i].has(x)))&&B.some(e=>e.every(x=>sets[j].has(x)))));
 }
 return {k,M,raw:M*k*k,candidates:labels.length,kept:keep.length,scales:scaleSet.length,noThree:no3,checks,edges,mutual,groupKept:sets.map(x=>x.size)};
}
let result=[bank(8,4),bank(8,5)];
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(result));
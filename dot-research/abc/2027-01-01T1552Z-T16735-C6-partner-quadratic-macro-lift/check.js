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
function bank(m,k,seed){
 let U=Array.from({length:m},(_,i)=>F(i+1,m+1)),P=[],A=[],B=[];
 let rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%19-9};
 for(let i=0;i<m;i++){
 A[i]=Array.from({length:k},(_,j)=>[F(rng()),F(rng()),F(rng()+j*j)]);
 B[i]=A[i].map(([a,b,c])=>[a,div(sub(mul(F(4),mul(U[i],a)),b),F(3)),div(add(sub(c,mul(U[i],b)),mul(F(3),mul(pow(U[i],2),a))),F(6))]);
 }
 function profile(i,a,v){let [p,q,r]=A[i][a];return add(add(mul(p,pow(v,2)),mul(q,v)),r)}
 function edges(i,j){let H=Array.from({length:k},(_,b)=>profile(i,b,U[j])),V=[];for(let [a,b] of comb(k,2)){
 let s=div(sub(H[b],H[a]),F(b-a)),c=sub(H[a],mul(s,F(a)));if(H.every((h,l)=>l===a||l===b||sgn(sub(h,add(mul(s,F(l)),c)))>0))V.push([a,b]);}
 return V;
 }
 let want=[];for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)for(let a of edges(i,j))for(let b of edges(j,i))want.push([...a.map(x=>i*k+x),...b.map(x=>j*k+x)]);
 assert(want.length);
 let success=false,L;for(let e=8;e<=64;e*=2){L=F(1n,1n<<BigInt(e));P=[];
 for(let i=0;i<m;i++)for(let b=0;b<k;b++){
 let u=U[i],x=F(b),[C,Y,Z]=B[i][b],f1=mul(F(2,3),pow(u,3)),f2=mul(F(1,6),pow(u,4)),v1=mul(F(2),pow(u,2)),v2=mul(F(2,3),pow(u,3)),l2=pow(L,2),lx=mul(L,x);
 P.push(hom([add(u,lx),add(add(f1,mul(lx,v1)),mul(l2,Y)),add(add(f2,mul(lx,v2)),mul(l2,Z)),add(add(pow(u,2),mul(F(2),mul(u,lx))),mul(l2,C))]));
 }
 let ok=true;for(let I of want){let n=support(I.map(i=>P[i]));if(n.every(x=>!x)){ok=false;break}let V=P.filter((_,i)=>!I.includes(i)).map(p=>idot(n,p));if(!(V.every(x=>x>0n)||V.every(x=>x<0n))){ok=false;break}}
 if(ok){success=true;break}
 }
 assert(success);return {m,k,N:m*k,lambdaDen:String(L[1]),facets:want.length,checks:want.length*(m*k-4),facetsPerPair:Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>i<j?edges(i,j).length*edges(j,i).length:0))};
}
let result=[[4,4,17],[5,5,312],[6,6,8123],[8,4,7181],[6,8,932]].map(x=>bank(...x));
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(result));
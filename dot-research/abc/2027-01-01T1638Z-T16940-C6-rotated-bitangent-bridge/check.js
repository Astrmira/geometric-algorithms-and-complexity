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
function bank(k){
 let P=[];for(let j=0;j<k;j++){let a=circle(F(j+1,10*k),one);P.push(a,[neg(a[0]),a[1]])} // mirror along y axis as base circle parametr gives
 // macro separation in fourth coordinate; macro support normal has n1=0,n3 negative for reflection along y (v-axis squared coefficient negative).
 let macro=[[zero,zero,zero,zero],[zero,zero,zero,F(1)],[zero,zero,F(-10),zero],[F(1),F(1),F(-20),zero]];
 function Q(p,tau){let c=circle(tau,one),x=sub(mul(c[1],p[0]),mul(c[0],p[1])),y=add(mul(c[0],p[0]),mul(c[1],p[1]));
 return [mul(F(3,5),x),mul(F(3,5),y),mul(F(4,5),sub(pow(x,2),pow(y,2))),mul(F(4,5),mul(F(2),mul(x,y)))];}
 let success=null;
 for(let e=8;e<=64;e*=2){let delta=F(1n,1n<<BigInt(e)),lambda=delta,H=[];for(let i=0;i<2;i++)for(let p of P)H.push(hom(plus(macro[i],scale(lambda,Q(p,mul(F(i+1),delta))))));for(let i=2;i<macro.length;i++)H.push(hom(macro[i]));
 let checks=0,ok=true;for(let j=0;j<k;j++){let I=[2*j,2*j+1,2*k+2*j,2*k+2*j+1],n=support(I.map(i=>H[i]));if(n.every(x=>!x)){ok=false;break}let V=H.filter((_,i)=>!I.includes(i)).map(p=>idot(n,p));if(!(V.every(x=>x>0n)||V.every(x=>x<0n))){ok=false;break}checks+=V.length}
 if(ok){success={k,N:H.length,logInvDelta:e,facets:k,checks};break;}
 }
 assert(success);return success;
}
let result=[3,5,10,20].map(bank);
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(result));
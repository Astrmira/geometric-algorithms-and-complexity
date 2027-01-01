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
function C(t,s,L,eps){
 let rA=F(3,5),rB=F(4,5),rA2=pow(rA,2),rB2=pow(rB,2),A=circle(t,rA),B=circle(s,rB),p=[...A,...B],q=sub(mul(rB2,f(t,4)),mul(rA2,f(s,4)));
 let U=plus(scale(div(q,rA2),A),scale(mul(L,f(s,3)),J(A))),V=plus(scale(neg(div(q,rB2)),B),scale(mul(L,f(t,3)),J(B))),W=[...U,...V];
 assert(!sgn(dot(p,W)));let z=mul(pow(eps,2),dot(W,W)),r=scale(div(one,add(one,z)),plus(scale(sub(one,z),p),scale(mul(F(2),eps),W)));assert(!sgn(sub(dot(r,r),one)));
 let h=hom(r);assert(h[0]*h[0]===idot(h.slice(1),h.slice(1)));return h;
}
function bank(m,k){
 let M=Math.max(m,k),L=F(100*M*M),T=Array.from({length:m},(_,i)=>F(i,10*M)),S=Array.from({length:k},(_,i)=>F(i,10*M)),E=BigInt(M)**10n,tries=0,H,Facts,checks,D,finalE;
 for(let outer=0;outer<10;outer++,E*=2n){
  D=E*E;let done=false;
  for(let inner=0;inner<12;inner++,D*=2n){tries++;let eps=F(1n,E),delta=F(1n,D);H=[];
   for(let a=0;a<m;a++)for(let b=0;b<k;b++){
    for(let d of [delta,mul(F(2),delta)])H.push(C(T[a],add(S[b],d),L,eps));
    for(let d of [delta,mul(F(2),delta)])H.push(C(add(T[a],d),S[b],L,eps));
   }
   if(new Set(H.map(r=>r.join(","))).size!==H.length)continue;Facts=[];checks=0;let ok=true;
   function facet(I,typ){
     let c=support(I.map(i=>H[i]));if(c.every(x=>x===0n)){ok=false;return;}
     assert(I.every(i=>idot(c,H[i])===0n));let O=H.filter((_,i)=>!I.includes(i)).map(r=>idot(c,r));if(!(O.every(x=>x>0n)||O.every(x=>x<0n))){ok=false;return}
     if(O[0]<0n)c=c.map(x=>-x);let g=c.reduce((s,x)=>gcd(s,x),0n);c=c.map(x=>x/g);checks+=O.length;Facts.push({typ,I,c:c.map(String)});
   }
   for(let a=0;a<m&&ok;a++)for(let [b,c] of comb(k,2)){let p=4*(a*k+b),q=4*(a*k+c);facet([p,p+1,q,q+1],"R");if(!ok)break}
   for(let b=0;b<k&&ok;b++)for(let [a,c] of comb(m,2)){let p=4*(a*k+b),q=4*(c*k+b);facet([p+2,p+3,q+2,q+3],"C");if(!ok)break}
   if(ok){done=true;finalE=E;break;}
  }if(done)break;
 }
 assert(Facts.length===m*comb(k,2).length+k*comb(m,2).length);
 let upper=2*m*k+m+k,N=H.length,maxBits=Math.max(...H.flat().map(x=>abs(x).toString(2).length));
 // A combinatorial selected set of that size agrees with the upper within the marked bank; not full-facet claim.
 let I=new Set();for(let a=0;a<m;a++)for(let b=0;b<k;b++){let p=4*(a*k+b);I.add(p);I.add(p+2);if(b===0)I.add(p+1);if(a===0)I.add(p+3)}
 assert(I.size===upper&&Facts.every(f=>!f.I.every(x=>I.has(x))));
 return {m,k,N,epsDen:String(finalE),deltaDen:String(D),tries,R:Facts.filter(f=>f.typ==="R").length,C:Facts.filter(f=>f.typ==="C").length,checks,maxBits,upper,coordinates:H.map(r=>r.map(String)),facets:Facts,markedIndependent:[...I]};
}
let result=[[3,3],[4,4],[5,5],[4,7],[6,6],[8,8]].map(x=>bank(...x));
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(result));

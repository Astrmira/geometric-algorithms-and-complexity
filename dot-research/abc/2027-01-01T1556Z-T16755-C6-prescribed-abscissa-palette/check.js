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


function signcmp(a,b){return sgn(sub(a,b))}
function bank(raw){
 let X=raw.map(x=>F(...x)),k=X.length,W=one,delta=one;
 for(let i=0;i<k;i++)for(let j=i+1;j<k;j++){let gap=sub(X[j],X[i]);assert(sgn(gap)>0);if(signcmp(gap,W)>0)W=gap;if(signcmp(gap,delta)<0)delta=gap}
 let eta=div(pow(delta,3),mul(F(100),W)),K=F(1);
 while(signcmp(K,div(pow(W,2),eta))<0)K=mul(F(2),K);
 let S=F(2),B=div(mul(F(2),pow(W,2)),eta),C=div(pow(K,2),pow(delta,2));while(signcmp(S,B)<0||signcmp(S,C)<0)S=mul(F(2),S);
 let Q=X.map((_,i)=>pow(S,k-1-i)),pairs=0,checks=0;
 let p=(i,d)=>add(add(mul(pow(X[i],2),pow(d,2)),neg(div(mul(K,d),Q[i]))),div(one,pow(Q[i],2)));
 for(let h=1;h<k;h++)for(let a=0;a<h;a++){let d=div(K,mul(Q[h],pow(sub(X[h],X[a]),2))),ha=p(a,d),hh=p(h,d),gap=sub(X[h],X[a]);for(let b=0;b<k;b++){let v=sub(mul(sub(p(b,d),ha),gap),mul(sub(hh,ha),sub(X[b],X[a])));assert(b===a||b===h?sgn(v)===0:sgn(v)>0);if(b!==a&&b!==h)checks++}pairs++;}
 return {k,raw,K:K[0].toString(),S:S[0].toString(),pairs,checks}
}
let result=[Array.from({length:12},(_,i)=>[i,1]),[[0,1],[1,1000],[2,3],[5,7],[101,9]], [[-9,1],[-7,3],[0,1],[1,8],[4,1],[43,2]],[[1,10],[1,9],[1,8],[1,7],[1,6],[1,5],[1,4],[1,3],[1,2]]].map(bank);
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(result));
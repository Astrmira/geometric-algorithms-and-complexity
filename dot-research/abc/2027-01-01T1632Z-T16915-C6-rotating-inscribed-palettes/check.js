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


function stock(ts,P0){
 let P=P0||ts.map(t=>circle(t,one)),directions=new Map(),Q=P.map(([x,y])=>[mul(F(3,5),x),mul(F(3,5),y),mul(F(4,5),sub(pow(x,2),pow(y,2))),mul(F(4,5),mul(F(2),mul(x,y)))]);Q.forEach(p=>assert(!sgn(sub(dot(p,p),one))));
 let edges=0,checks=0;
 for(let [a,b] of comb(P.length,2)){
 let d=minus(P[b],P[a]),r=J(d),key=ivec(r);if(key.find(x=>x!==0n)<0n)key=key.map(x=>-x);let id=key.join(",");if(!directions.has(id))directions.set(id,new Set());directions.get(id).add(a+b);let z=dot(r,P[a]);assert(!sgn(sub(dot(r,P[b]),z)));let [u,v]=r,
 n=[div(neg(mul(F(2),mul(z,u))),F(3,5)),div(neg(mul(F(2),mul(z,v))),F(3,5)),div(div(sub(pow(u,2),pow(v,2)),F(2)),F(4,5)),div(mul(u,v),F(4,5))],
 L=dot(n,Q[a]);assert(!sgn(sub(dot(n,Q[b]),L)));
 for(let c=0;c<P.length;c++){let d=sub(dot(n,Q[c]),L);assert(!sgn(sub(d,pow(sub(dot(r,P[c]),z),2))));assert(c===a||c===b?sgn(d)===0:sgn(d)>0);if(c!==a&&c!==b)checks++}edges++;
 }
 return {n:P.length,edges,checks,directions:directions.size,allSumDirections:[...directions.values()].every(a=>a.size===1)};
}
function regular(n){let count=Array(n).fill(0);for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)count[(a+b)%n]++;assert(count.every(x=>x>0));return {n,directions:count.length,min:Math.min(...count),max:Math.max(...count),pairs:count.reduce((s,x)=>s+x,0)}}
function progression(n){let P=[[one,zero]];for(let i=1;i<n;i++){let [a,b]=P.at(-1);P.push([sub(mul(F(3,5),a),mul(F(4,5),b)),add(mul(F(4,5),a),mul(F(3,5),b))]);}let R=stock(null,P);assert(R.directions===2*n-3&&R.allSumDirections);return R}
let result={progressions:[5,8,12,20].map(progression),rational:[6,9,12,20].map(n=>stock(Array.from({length:n},(_,i)=>F(i*i+i+1,n+1)))),regular:[3,4,5,6,9,10,32,100].map(regular)};
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(result));
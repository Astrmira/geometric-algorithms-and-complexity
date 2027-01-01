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
function bank(m,k,seed,convex=false){
 let U=Array.from({length:m},(_,i)=>F(i+1,m+1)),A=[],B=[],H=[];
 let rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%41-20};
 function profile(coeff,v){let [a,b,c]=coeff;return add(add(mul(a,pow(v,2)),mul(b,v)),c)}
 let gen=0;
 for(let i=0;i<m;i++){
 for(let tries=0;;tries++){
  let coeff=Array.from({length:k},(_,j)=>[F(rng()),F(rng()),F(rng()+(convex?1000:1)*j*j)]),valid=true;
  for(let j=0;j<m&&valid;j++)if(j!==i){let V=coeff.map(c=>profile(c,U[j]));for(let [a,b,c] of comb(k,3)){let d=sub(mul(F(b-a),sub(V[c],V[a])),mul(F(c-a),sub(V[b],V[a])));if(!sgn(d)){valid=false;break}}}
  gen++;if(valid){A[i]=coeff;break}assert(tries<100);
 }
 B[i]=A[i].map(([a,b,c])=>[a,div(sub(mul(F(4),mul(U[i],a)),b),F(3)),div(add(sub(c,mul(U[i],b)),mul(F(3),mul(pow(U[i],2),a))),F(6))]);
 }
 function edges(i,j){let V=A[i].map(c=>profile(c,U[j])),E=new Set();for(let [a,b] of comb(k,2)){let s=div(sub(V[b],V[a]),F(b-a)),z=sub(V[a],mul(s,F(a)));if(V.every((v,l)=>l===a||l===b||sgn(sub(v,add(mul(s,F(l)),z)))>0))E.add(a+","+b)}return E}
 let expect=new Set(),I=[];for(let i=0;i<m;i++)for(let a=1;a<k-1;a++)I.push(i*k+a);
 for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)for(let a of edges(i,j))for(let b of edges(j,i)){
 let v=[...a.split(",").map(Number).map(x=>i*k+x),...b.split(",").map(Number).map(x=>j*k+x)];if(v.every(x=>I.includes(x)))expect.add(v.join(","));}
 let candidates=[];for(let J of comb(I.length,4)){let labels=J.map(j=>I[j]);if(new Set(labels.map(i=>Math.floor(i/k))).size>1)candidates.push(labels)}
 for(let e=8;e<=128;e*=2){
 let lam=F(1n,1n<<BigInt(e)),lam2=pow(lam,2);H=[];
 for(let i=0;i<m;i++)for(let b=0;b<k;b++){let u=U[i],x=F(b),[C,Y,Z]=B[i][b],lx=mul(lam,x),f1=mul(F(2,3),pow(u,3)),f2=mul(F(1,6),pow(u,4)),v1=mul(F(2),pow(u,2)),v2=mul(F(2,3),pow(u,3));H.push(hom([add(u,lx),add(add(f1,mul(lx,v1)),mul(lam2,Y)),add(add(f2,mul(lx,v2)),mul(lam2,Z)),add(add(pow(u,2),mul(F(2),mul(u,lx))),mul(lam2,C))]));}
 let good=true,yes=0,zero=0,checks=0,three=0,two=0;
 for(let J of candidates){let n=support(J.map(i=>H[i])),want=expect.has(J.join(","));if(n.every(x=>!x)){if(want){good=false;break}zero++;continue}let p=false,q=false,tie=false;
 for(let i=0;i<H.length;i++)if(!J.includes(i)){let d=idot(n,H[i]);checks++;if(d>0n)p=true;else if(d<0n)q=true;else tie=true;if(p&&q)break}
 let actual=!(p&&q);if(actual!==want||actual&&tie){good=false;break}if(actual){yes++;let cnt=J.filter(x=>Math.floor(x/k)===Math.floor(J[0]/k)).length;assert(cnt===2)}else{let c=new Set(J.map(i=>Math.floor(i/k))).size;if(c>=3)three++;else two++}
 }
 if(good){assert(yes===expect.size);return {m,k,N:m*k,gen,logInvLambda:e,noThree:m*(m-1)*comb(k,3).length,interior:I.length,candidates:candidates.length,actual:yes,excludedTwo:two,excludedThreePlus:three,zero,checks}}
 }
 throw Error("no match");
}
let result=[[3,4,17],[4,5,312],[5,5,8123],[4,6,7181],[4,6,11921,true]].map(x=>bank(...x));
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(result));
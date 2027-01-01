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
function palette(X){
 let W=one,delta=one;for(let i=0;i<X.length;i++)for(let j=i+1;j<X.length;j++){let gap=sub(X[j],X[i]);if(cmp(gap,W)>0)W=gap;if(cmp(gap,delta)<0)delta=gap}
 let eta=div(pow(delta,3),mul(F(100),W)),K=F(1);while(cmp(K,div(pow(W,2),eta))<0)K=mul(F(2),K);
 let S=F(2);while(cmp(S,div(mul(F(2),pow(W,2)),eta))<0||cmp(S,div(pow(K,2),pow(delta,2)))<0)S=mul(F(2),S);
 let mu=F(1n,1n<<40n),Q=X.map((_,i)=>pow(S,X.length-1-i));
 return Q.map(q=>[neg(div(mul(mu,K),q)),div(pow(mu,2),pow(q,2))])
}
function verifyNonfaces(H,I){
 let sets=0,checks=0,zero=0;
 for(let J of comb(I.length,4)){let labels=J.map(j=>I[j]),n=support(labels.map(i=>H[i]));if(n.every(x=>!x)){zero++;continue}
 let p=false,q=false;for(let i=0;i<H.length;i++){if(labels.includes(i))continue;let d=idot(n,H[i]);checks++;if(d>0n)p=true;if(d<0n)q=true;if(p&&q)break}
 if(!(p&&q))return null;sets++;}
 return {sets,checks,zero};
}
function bank(m,k,M){
 let X=Array.from({length:m},(_,i)=>F(i+1)),Y=Array.from({length:k},(_,i)=>F(i+1,2*k)),BX=palette(X),BY=palette(Y),I=[];
 // Median x cut between selected rows 3 and 5 for m=k=12; general deterministic cut after first floor(A0/2) rows.
 let A0=Array.from({length:m},(_,i)=>i).filter(i=>i>0&&i<m-1&&i%2),B0=Array.from({length:k},(_,i)=>i).filter(i=>i>0&&i<k-1&&i%2),q=Math.floor(A0.length/2);
 let cut=div(add(X[A0[q-1]],X[A0[q]]),F(2)),kap=add(cut,F(1,4));let rows=A0.slice(0,q),cols=B0.filter(b=>cmp(div(add(Y[b],Y[b+1]),F(2)),F(1,4))<0);
 // col reflected intervals all strictly to the right; rows' intervals strictly to left.
 for(let a of rows)for(let b of cols)I.push(a*k+b);assert(I.length>=4);
 for(let e=8;e<=128;e*=2){
 let L=F(1n<<BigInt(e)),Z=[];for(let a=0;a<m;a++)for(let b=0;b<k;b++){
 let x=X[a],y=Y[b],[bx,cx]=BX[a],[by,cy]=BY[b],x2=pow(x,2),y2=pow(y,2),A=sub(add(x2,y2),mul(F(2),mul(L,x))),
 B=add(add(add(mul(F(2),mul(pow(L,2),x)),neg(mul(F(2),mul(L,y2)))),add(neg(mul(F(2),mul(x,y2))),neg(mul(F(2),mul(y,x2))))),add(bx,by)),
 C=add(add(mul(pow(add(L,x),2),y2),neg(mul(add(L,x),by))),add(add(cy,cx),neg(mul(y,bx))));
 Z.push([add(x,y),A,B,C]);}
 let loc=verifyNonfaces(Z.map(hom),I);if(!loc||loc.zero)continue;
 function value(i,d){let [x,A,B,C]=Z[i];return add(add(mul(A,pow(d,2)),mul(B,d)),C)}
 function exposed(d){let V=Z.map((_,i)=>value(i,d));return I.some(i=>{let lo=null,hi=null;for(let j=0;j<Z.length;j++)if(j!==i){let diff=sub(Z[j][0],Z[i][0]),sl=div(sub(V[j],V[i]),diff);if(sgn(diff)<0){if(lo===null||cmp(sl,lo)>0)lo=sl}else if(hi===null||cmp(sl,hi)<0)hi=sl;}return lo===null||hi===null||cmp(lo,hi)<=0;})}
 let times=[neg(L),F(-1),zero,F(1,4),one,div(L,F(2)),L,add(L,F(6)),add(L,F(100)),mul(F(2),L)];
 for(let a=0;a<m;a++){times.push(add(L,X[a]));if(a<m-1)times.push(add(L,div(add(X[a],X[a+1]),F(2))))}
 for(let b=0;b<k;b++){times.push(Y[b]);if(b<k-1)times.push(div(add(Y[b],Y[b+1]),F(2)))}
 if(times.some(d=>exposed(d)&&exposed(sub(add(L,kap),d))))continue;
 for(let l=128;l<=2048;l*=2){
 let lam=F(1n,1n<<BigInt(l)),lam2=pow(lam,2),P=[];
 for(let i=0;i<M;i++){let u=add(L,F(i+1)),shift=sub(div(add(L,kap),F(2)),u),f1=mul(F(2,3),pow(u,3)),f2=mul(F(1,6),pow(u,4)),v1=mul(F(2),pow(u,2)),v2=mul(F(2,3),pow(u,3));
 for(let [x,A,B,C] of Z){
 let a=A,b=add(B,mul(F(2),mul(A,shift))),c=add(add(C,mul(B,shift)),mul(A,pow(shift,2))),
 Y1=div(sub(mul(F(4),mul(u,a)),b),F(3)),Y2=div(add(sub(c,mul(u,b)),mul(F(3),mul(pow(u,2),a))),F(6)),lx=mul(lam,x);
 P.push(hom([add(u,lx),add(add(f1,mul(lx,v1)),mul(lam2,Y1)),add(add(f2,mul(lx,v2)),mul(lam2,Y2)),add(add(pow(u,2),mul(F(2),mul(u,lx))),mul(lam2,a))]));
 }}
 let globalI=[];for(let i=0;i<M;i++)for(let j of I)globalI.push(i*m*k+j);
 let full=verifyNonfaces(P,globalI);if(full&&!full.zero)return {m,k,M,raw:P.length,selected:I.length,selectedFull:globalI.length,logL:e,logInvLambda:l,rows,cols,times:times.length,local:loc,full};
 }
 }
 throw Error("no verification");
}
let result=[bank(12,12,3),bank(14,12,3)];
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(result));
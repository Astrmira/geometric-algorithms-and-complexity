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
function bank(m,k){
 let M=Math.max(m,k),L=F(100*M*M),rA=F(3,5),rB=F(4,5),rA2=pow(rA,2),rB2=pow(rB,2),ts=Array.from({length:m},(_,i)=>F(i,10*M)),vs=Array.from({length:k},(_,i)=>F(i,10*M));
 let A=ts.map(t=>circle(t,rA)),B=vs.map(t=>circle(t,rB)),base=[],W=[],wi=[0n,-1n,0n,1n];
 for(let a=0;a<m;a++)for(let b=0;b<k;b++){
   let p=[...A[a],...B[b]],q=sub(mul(rB2,f(ts[a],4)),mul(rA2,f(vs[b],4)));
   let C=plus(scale(div(q,rA2),A[a]),scale(mul(L,f(vs[b],3)),J(A[a]))),
       D=plus(scale(neg(div(q,rB2)),B[b]),scale(mul(L,f(ts[a],3)),J(B[b])));
   let z=[...C,...D];assert(sgn(sub(dot(p,p),one))===0&&sgn(dot(p,z))===0);base.push(p);W.push(z);
 }
 let E=BigInt(M)**10n,attempts=0,P,H,rows,cols,eps;
 for(;;){
  attempts++;eps=F(1n,E);P=base.map((p,i)=>{let z=W[i],q=mul(pow(eps,2),dot(z,z));let r=scale(div(one,add(one,q)),plus(scale(sub(one,q),p),scale(mul(F(2),eps),z)));assert(!sgn(sub(dot(r,r),one)));return r});
  H=P.map(hom);rows=[];cols=[];let ok=true;
  function row(a,p,q,swap){
    let X=swap?B:A,RX=swap?rB2:rA2,RY=swap?rA:rB,tt=swap?ts:vs;
    let [c0,c1,c2,c3]=qcoeff(tt[p],tt[q]),u=plus(scale(neg(div(one,RX)),X[a]),scale(div(c3,mul(L,RX)),J(X[a]))),
      v=[div(c1,mul(F(2),RY)),div(sub(c0,c2),mul(F(2),RY))];
    let I=swap?[p*k+a,q*k+a]:[a*k+p,a*k+q],d=minus(P[I[1]],P[I[0]]),DA=swap?d.slice(2):d.slice(0,2),DB=swap?d.slice(0,2):d.slice(2),de=mul(F(2),eps);
    let tau=neg(div(add(div(dot(u,DA),de),dot(v,DB)),DB[0]));v[0]=add(v[0],tau);
    let n=swap?[...scale(de,v),...u]:[...u,...scale(de,v)],ni=ivec(n);
    assert(idot(ni,idiff(H[I[1]],H[I[0]]))===0n);
    if((swap?-1n:1n)*idot(ni,wi)<=0n||!H.every((p,i)=>I.includes(i)||idot(ni,idiff(p,H[I[0]]))>0n)){ok=false;return}
    (swap?cols:rows).push({I,n:ni});
  }
  for(let a=0;a<m&&ok;a++)for(let [p,q] of comb(k,2)){row(a,p,q,false);if(!ok)break}
  for(let b=0;b<k&&ok;b++)for(let [p,q] of comb(m,2)){row(b,p,q,true);if(!ok)break}
  if(ok)break;E*=2n;assert(attempts<60);
 }
 let strictPlus=[],strictMinus=[],shadow=[],checks=0;
 for(let i=0;i<H.length;i++){
  function strict(R){
   let e=R.find(x=>x.I.includes(i)),j=e.I.find(q=>q!==i),q=idiff(H[j],H[i]),n=e.n,lam=F(1);
   for(let h=0;h<H.length;h++)if(h!==i&&h!==j){let d=idiff(H[h],H[i]),margin=idot(n,d),z=idot(q,d);assert(margin>0n);checks++;
     if(z<0n){let a=F(margin,-2n*z);if(a[0]*lam[1]<lam[0]*a[1])lam=a;}
   }
   let s=idot(n,wi),z=idot(q,wi);if(s*z<0n){let a=F(abs(s),2n*abs(z));if(a[0]*lam[1]<lam[0]*a[1])lam=a;}
   let u=n.map((x,j)=>x*lam[1]+q[j]*lam[0]),g=u.reduce((s,x)=>gcd(s,x),0n);u=u.map(x=>x/g);
   assert(idot(u,wi)*s>0n&&H.every((p,h)=>h===i||idot(u,idiff(p,H[i]))>0n));return u;
  }
  let u=strict(rows),v=strict(cols),s=idot(u,wi),t=idot(v,wi),n=u.map((x,j)=>-t*x+s*v[j]),g=n.reduce((s,x)=>gcd(s,x),0n);n=n.map(x=>x/g);assert(idot(n,wi)===0n);
  assert(H.every((p,h)=>h===i||idot(n,idiff(p,H[i]))>0n));
  strictPlus.push(u.map(String));strictMinus.push(v.map(String));shadow.push(n.map(String));
 }
 assert(new Set(H.map(r=>r.join(","))).size===P.length);let I=[0,k,2*k,1,2];assert(det(I.map(i=>H[i]))!==0n);
 let maxBits=Math.max(...H.flat().map(x=>abs(x).toString(2).length));
 return {m,k,N:P.length,E:String(E),attempts,rowPairs:rows.length,colPairs:cols.length,checks,maxBits,coordinates:H.map(r=>r.map(String)),rowNormals:rows.map(({I,n})=>({I,n:n.map(String)})),colNormals:cols.map(({I,n})=>({I,n:n.map(String)})),strictPlus,strictMinus,shadow};
}
let result=[[3,3],[4,4],[5,5],[6,6],[4,7],[8,8]].map(x=>bank(...x));
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(result));

'use strict';
function gcd(a,b){a=a<0n?-a:a;while(b){let t=a%b;a=b;b=t}return a;}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
const z=R(0),one=R(1),two=R(2);
const A=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),N=a=>R(-a[0],a[1]),S=(a,b)=>A(a,N(b)),M=(a,b)=>R(a[0]*b[0],a[1]*b[1]),D=(a,b)=>R(a[0]*b[1],a[1]*b[0]),pow=(a,k)=>R(a[0]**BigInt(k),a[1]**BigInt(k));
const C=(a,b)=>{let t=a[0]*b[1]-b[0]*a[1];return t>0n?1:t<0n?-1:0;};
const dot=(a,b)=>a.reduce((s,x,i)=>A(s,M(x,b[i])),z),scale=(a,r)=>a.map(x=>M(x,r)),add=(a,b)=>a.map((x,i)=>A(x,b[i])),sub=(a,b)=>a.map((x,i)=>S(x,b[i])),eq=(a,b)=>a.length===b.length&&a.every((x,i)=>C(x,b[i])===0),f=a=>a.map(String),vec=a=>a.map(x=>R(x)),num=a=>Number(a[0])/Number(a[1]);
function chk(v,s){if(!v)throw Error(s);}

function rnd(seed){let k=seed>>>0;return n=>{k=(Math.imul(1664525,k)+1013904223)>>>0;return k%n;};}
function gram(r,signs){let n=r.length,lo=r.reduce((s,x)=>C(x,s)<0?x:s),hi=r.reduce((s,x)=>C(x,s)>0?x:s),R0=D(hi,lo),k2=BigInt(Math.floor(n*n/4)),v=M(R(k2),M(S(R0,one),S(R0,one)));chk(C(v,one)<0,'strict spread');
 let e=D(S(one,v),R(8*n)),G=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?one:z));let k=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  let l=D(C(r[i],r[j])<0?r[i]:r[j],M(two,C(r[i],r[j])<0?r[j]:r[i])),h=D(C(r[i],r[j])>0?r[i]:r[j],M(two,C(r[i],r[j])>0?r[j]:r[i]));
  let sig=signs[k++];chk(sig!==1||C(r[i],r[j])!==0,'compat equality');
  let g=sig===0?S(l,e):sig===1?R(1,2):A(h,e);G[i][j]=G[j][i]=g;
 }
 return{G,R0,e,v};
}
function pd(G){let D0=G.flat().reduce((s,r)=>s/gcd(s,r[1])*r[1],1n),A0=G.map(r=>r.map(x=>x[0]*(D0/x[1]))),d=1n,n=G.length;
 for(let i=0;i<n;i++){let u=A0[i][i];chk(u>0n,'positive pivot');if(i===n-1)break;
  for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++){let v=A0[j][k]*u-A0[j][i]*A0[i][k];chk(v%d===0n,'Bareiss exact division');A0[j][k]=v/d;}d=u;
 }
 return n;
}
function checkSigns(r,G,signs){let n=r.length,k=0,checks=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  let v=signs[k++],yes1=v===2||(v===1&&C(r[i],r[j])<0),yes2=v===2||(v===1&&C(r[i],r[j])>0);
  chk(C(G[i][j],D(r[i],M(two,r[j])))===(yes1?1:-1),'forward');chk(C(G[j][i],D(r[j],M(two,r[i])))===(yes2?1:-1),'reverse');checks+=2;
 }
 return checks;
}
function signChoices(r){let S=[];for(let i=0;i<r.length;i++)for(let j=i+1;j<r.length;j++)S.push(C(r[i],r[j])===0?[0,2]:[0,1,2]);return S;}
function rationals(u){let k=u.reduce((s,x,i)=>Math.abs(x)>Math.abs(u[s])?i:s,0),sg=u[k]>=0?1:-1,p=u.map((x,i)=>i===k?z:R(BigInt(Math.round(x/(1+sg*u[k])*2**45)),2n**45n)),s=dot(p,p),d=A(one,s);return p.map((x,i)=>i===k?M(R(sg),D(S(one,s),d)):D(M(two,x),d));}
function physical(r,G,signs){let n=r.length,U=[];
 for(let i=0;i<n;i++){let u=Array(n).fill(0);for(let j=0;j<=i;j++){let s=num(G[i][j]);for(let k=0;k<j;k++)s-=u[k]*(i===j?u[k]:U[j][k]);u[j]=i===j?Math.sqrt(s):s/U[j][j];}U.push(u);}
 let V=U.map(rationals),P=V.map((u,i)=>scale(u,r[i]));V.forEach(u=>chk(C(dot(u,u),one)===0,'rational unit'));P.forEach((p,i)=>chk(C(dot(p,p),M(r[i],r[i]))===0,'radius'));
 let X=V.map(a=>V.map(b=>dot(a,b))),checks=checkSigns(r,X,signs),k=0,sep=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){chk(!eq(P[i],P[j]),'distinct');sep++;let v=signs[k++],yes1=v===2||(v===1&&C(r[i],r[j])<0),yes2=v===2||(v===1&&C(r[i],r[j])>0);chk(C(M(two,dot(P[i],P[j])),dot(P[i],P[i]))===(yes1?1:-1),'physical forward');chk(C(M(two,dot(P[j],P[i])),dot(P[j],P[j]))===(yes2?1:-1),'physical reverse');}
 return{checks,sep,norms:n};
}
function banks(r,all,id,N0=200){let Q=signChoices(r),rr=rnd(id),tot=0,signs=0,piv=0,phys=0,sep=0,norms=0;
 function check(S){let x=gram(r,S);piv+=pd(x.G);signs+=checkSigns(r,x.G,S);if(tot<4){let d=physical(r,x.G,S);phys+=d.checks;sep+=d.sep;norms+=d.norms;}tot++;}
 if(all){function rec(S,i){if(i===Q.length){check(S);return;}for(let v of Q[i]){S.push(v);rec(S,i+1);S.pop();}}rec([],0);}
 else{for(let i=0;i<N0;i++)check(Q.map(x=>x[rr(x.length)]));}
 return{id,n:r.length,R:f(D(r.reduce((a,b)=>C(a,b)>0?a:b),r.reduce((a,b)=>C(a,b)<0?a:b))),banks:tot,signs,piv,physicalSigns:phys,norms,distinctPairs:sep};
}
function hard(m,n,R0,distinct=false){
 let r=[],gap=R(1,1000000);if(!distinct){for(let i=0;i<m;i++)r.push(one);for(let j=0;j<n;j++)r.push(R0);}
 else{for(let i=0;i<m;i++)r.push(A(one,M(R(i),gap)));for(let j=0;j<n;j++)r.push(A(R0,M(R(j),gap)));}
 let h=r.slice(m).reduce((a,b)=>C(a,b)<0?a:b),l=r.slice(0,m).reduce((a,b)=>C(a,b)>0?a:b),q=D(h,l);
 chk(C(q,two)<0,'local both');
 let capM=R(m+1,2*m),capN=R(n+1,2*n),lhs=M(D(q,two),D(q,two)),rhs=M(capM,capN);chk(C(lhs,rhs)>=0,'hard exact cauchy');
 let pairs=0;for(let i=0;i<m+n;i++)for(let j=i+1;j<m+n;j++){let ratio=D(C(r[i],r[j])>0?r[i]:r[j],C(r[i],r[j])>0?r[j]:r[i]);if(i<m&&j>=m)chk(C(ratio,two)<0,'local cross feasibility');if(distinct)chk(C(r[i],r[j])!==0,'distinct prices');pairs++;}
 return{m,n,R:f(R0),distinct,q:f(q),lhs:f(lhs),rhs:f(rhs),pairs};
}
let small=[[R(1),R(1)],[R(1),R(19,10)],[R(1),R(6,5),R(7,5)],[R(1),R(1),R(5,3)],[R(1),R(1),R(1),R(1)],[R(1),R(21,20),R(6,5),R(149,100)],[R(1),R(1),R(7,5),R(7,5)]],cases=small.map((r,i)=>banks(r,true,i));
for(let n of [5,6,7,8,12,16,20]){let rr=rnd(n*722),K=Math.sqrt(Math.floor(n*n/4)),ratio=R(Math.floor((1+0.98/K)*10000),10000),r=Array.from({length:n},(_,i)=>i===0?one:i===1?ratio:A(one,M(S(ratio,one),R(rr(101),100))));cases.push(banks(r,false,n*79,120));}
let hardcases=[2,3,4,8,16,32,64].map(m=>hard(m,m,R(m+1,m)));
for(let m of [2,3,8,32])hardcases.push(hard(m,m,A(R(m+1,m),R(1,1000)),true));
for(let m of [1,2,3,8,32]){let R0=R(Math.ceil(100000*Math.sqrt((1+1/m)*(1+1/(m+1)))),100000);hardcases.push(hard(m,m+1,R0));}
const data={cases,hardcases};if(typeof console!=='undefined')console.log(JSON.stringify(data));data;
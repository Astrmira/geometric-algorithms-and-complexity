"use strict";
// Standalone Node.js or call replay() in any BigInt JavaScript runtime.
function replay(){
 const gcd=(x,y)=>{x=x<0n?-x:x;y=y<0n?-y:y;while(y)[x,y]=[y,x%y];return x};
 const F=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d===0n)throw Error("zero denominator");if(d<0n){n=-n;d=-d}const g=gcd(n,d);return [n/g,d/g]};
 const add=([a,b],[c,d])=>F(a*d+b*c,b*d),neg=([a,b])=>F(-a,b),sub=(x,y)=>add(x,neg(y)),mul=([a,b],[c,d])=>F(a*c,b*d),div=([a,b],[c,d])=>F(a*d,b*c),sq=x=>mul(x,x),cu=x=>mul(x,sq(x)),sg=([a])=>a<0n?-1:a>0n?1:0,cmp=(x,y)=>sg(sub(x,y)),eq=(x,y)=>!cmp(x,y),min=(x,y)=>cmp(x,y)<0?x:y,abs=x=>sg(x)<0?neg(x):x;
 const z=F(0),o=F(1),n1=F(-1),two=F(2),three=F(3);
 const assert=(b,tag)=>{if(!b)throw Error(tag)};
 const det=([a,b,c])=>sub(mul(a,c),sq(b)),mix=(A,B)=>sub(add(mul(A[0],B[2]),mul(A[2],B[0])),mul(two,mul(A[1],B[1])));
 const poly=(A,B)=>{const a=det(A),b=det(B),m=mix(A,B);return sub(sub(cu(m),mul(three,mul(mul(a,b),m))),mul(mul(a,b),add(a,b)))};
 const tr=(A,L)=>{let [[p,q],[r,s]]=L;let f=(x,y,u,v)=>add(add(mul(A[0],mul(x,u)),mul(A[2],mul(y,v))),mul(A[1],add(mul(x,v),mul(y,u))));return [f(p,q,p,q),f(p,q,r,s),f(r,s,r,s)]};
 const I=[o,z,o], Ts=[[[o,z],[z,o]],[[o,two],[z,o]],[[F(-2),o],[o,F(3)]],[[F(3,5),F(-4,5)],[F(4,5),F(3,5)]]];
 const frac=[];for(let b=1;b<=7;b++)for(let a=1;a<=13;a++){let f=F(a,b);if(!frac.some(x=>eq(x,f)))frac.push(f)}
 const stats={distinctAxisRationals:frac.length,axisPairs:0,classification:[0,0,0],affineCovariance:0,fourCrossingWitnesses:0,straddling:0,nested:0,roleSwaps:0,angleTrials:0,angleClass:[0,0,0],thresholdRow:[]};
 for(let i=0;i<frac.length;i++)for(let j=i;j<frac.length;j++){
  let A=frac[i],B=frac[j];if(cmp(A,B)<0)[A,B]=[B,A];
  let E=[sq(A),z,sq(B)],p=poly(I,E),pred=(cmp(sq(A),B)>0&&cmp(A,sq(B))>0);
  assert((sg(p)>0)===pred,"axis criterion");assert(eq(p,poly(E,I)),"swap");
  stats.axisPairs++;stats.classification[sg(p)+1]++;
  for(const L of Ts){let [u,v]=L[0],[w,x]=L[1],d=sub(mul(u,x),mul(v,w));assert(eq(poly(tr(I,L),tr(E,L)),mul(sq(cu(d)),p)),"affine covariance");stats.affineCovariance++}
  if(!pred)continue;
  if(cmp(mul(A,B),o)<0){[A,B]=[div(o,B),div(o,A)];stats.roleSwaps++}
  let t=z,xm=z;const H=(x,t)=>sub(add(sub(sq(B),o),sq(x)),mul(div(sq(B),sq(A)),sq(sub(x,t))));
  if(cmp(B,o)<0)stats.straddling++;
  else{stats.nested++;let q=div(sq(B),sq(A)),e=sub(o,div(sq(B),A)),delta=min(o,div(e,sub(o,q)));xm=sub(o,delta);
   let t0=sub(o,A),eps=min(div(sub(A,o),two),div(mul(e,delta),mul(F(4),mul(q,A))));t=add(t0,eps);
  }
  assert(cmp(xm,n1)>0&&cmp(xm,o)<0&&sg(H(n1,t))>0&&sg(H(o,t))>0&&sg(H(xm,t))<0,"quadratic bracket");stats.fourCrossingWitnesses++;
 }
 const angle=(r,t,h)=>{const cs=div(sub(o,sq(h)),add(o,sq(h))),sn=div(mul(two,h),add(o,sq(h)));const L=[[cs,neg(sn)],[sn,cs]],A=[sq(r),z,o],scale=cu(t),B=tr(A.map(x=>mul(x,sq(scale))),L);
  const left=mul(abs(sn),sub(r,div(o,r))),right=sub(t,div(o,t)),signed=cmp(left,right),v=sg(poly(A,B));
  // Concentric circles or identical metric have P=0 in the identity case.
  assert(v===signed,"angle threshold");stats.angleTrials++;stats.angleClass[v+1]++;return v};
 for(const r of [F(3,2),F(13,4),F(2),F(4)] )for(const t of [F(1),F(9,8),F(5,4),F(3,2),F(2)] )for(let j=1;j<=51;j++)for(const h of [F(1,j),F(2,j)])angle(r,t,h);
 for(const denom of [14,13,12])stats.thresholdRow.push([denom,angle(F(13,4),F(5,4),F(1,denom))]);
 assert(JSON.stringify(stats.thresholdRow)===JSON.stringify([[14,-1],[13,0],[12,1]]),"exact examples");
 return stats;
}
if(typeof module!=="undefined"&&typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(replay(),null,2));

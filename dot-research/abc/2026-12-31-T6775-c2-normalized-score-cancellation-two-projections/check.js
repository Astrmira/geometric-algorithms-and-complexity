"use strict";
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){const r=a%b;a=b;b=r}return a};
const q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denom");if(b<0n){a=-a;b=-b}const d=gcd(a,b);return [a/d,b/d]};
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), neg=a=>[-a[0],a[1]], sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>{const c=a[0]*b[1]-b[0]*a[1];return c<0n?-1:c>0n?1:0},sq=a=>mul(a,a);
const min=(a,b)=>cmp(a,b)<=0?a:b,max=(a,b)=>cmp(a,b)>=0?a:b;
const zero=q(0),one=q(1),two=q(2),four=q(4);
const sum=xs=>xs.reduce(add,zero), dot=(a,b)=>sum(a.map((x,j)=>mul(x,b[j]))), norm=a=>dot(a,a), scale=(a,b)=>a.map(x=>mul(x,b)), plus=(a,b)=>a.map((x,j)=>add(x,b[j])), minus=(a,b)=>plus(a,scale(b,q(-1)));
const assert=(s,msg)=>{if(!s)throw Error(msg)};
const score=(r,p)=>sub(sub(sub(sub(p[2],mul(r.alpha,p[0])),mul(r.beta,p[1])),mul(r.kappa,norm(p))),r.tau);
const ke=(r,t)=>add(r.kappa,mul(r.beta,t));
const repr=a=>a[0].toString()+"/"+a[1].toString(), label=p=>p.map(repr).join(",");
function center(r){return [div(neg(r.alpha),mul(two,r.kappa)),div(neg(r.beta),mul(two,r.kappa)),div(one,mul(two,r.kappa))]}
function checkPhysical(r,p){const c=center(r),R2=sub(norm(c),div(r.tau,r.kappa)),v=sub(R2,norm(minus(p,c)));assert(cmp(R2,zero)>0,"physical radius");assert(cmp(mul(v,r.kappa),score(r,p))===0,"actual ball power")}
const point=(t,s,L)=>{const Q=div(one,sum([sq(L),sq(t),sq(s)]));return {Q,plus:[mul(L,Q),mul(t,Q),mul(s,Q)],minus:[neg(mul(L,Q)),mul(t,Q),mul(s,Q)]}};

const result={banks:[],physicalSigns:0,normalizedIdentities:0,coefficientCancelChecks:0,exclusiveChecks:0,chordChecks:0,trueVarianceChecks:0,thinChecks:0,featureCollisionChecks:0};
const rho=q(1,16),w=q(1,2n**40n),sigma=q(1,4096),d=q(1,1024),d2=sq(d),delta=div(d2,q(4096));
function newToOld(r,u0,s){
 const A=add(div(one,s),div(mul(two,mul(r.kappa,u0[2])),sq(s)));
 return {alpha:div(sub(div(r.alpha,s),div(mul(two,mul(r.kappa,u0[0])),sq(s))),A),
 beta:div(sub(div(r.beta,s),div(mul(two,mul(r.kappa,u0[1])),sq(s))),A),
 kappa:div(div(r.kappa,sq(s)),A),tau:div(sum([div(u0[2],s),neg(div(mul(r.alpha,u0[0]),s)),neg(div(mul(r.beta,u0[1]),s)),div(mul(r.kappa,norm(u0)),sq(s)),r.tau]),A),A}
}
for(const M of [2,4,7,11]){
 const rows=[],stock=[],owns=[];
 for(let i=0;i<M;i++){
  const Y=mul(q(2*i-(M-1),2),d),r={alpha:mul(q(i),div(d2,q(4096))),beta:mul(q(-2),Y),kappa:add(q(1,4096),mul(q(i),div(d2,q(4096)))),tau:sq(Y),Y};
  const u0=[q((i%3)-1,8),q(i%2?1:-1,16),q((i%4)-2,16)],s=[q(1,2),q(2,3),q(3,4)][i%3];
  const old=newToOld(r,u0,s);assert(cmp(old.kappa,q(1,1000))<=0,"old radius");
  const Dz=sub(one,mul(two,mul(old.kappa,u0[2])));
  assert(cmp(div(add(old.alpha,mul(two,mul(old.kappa,u0[0]))),Dz),r.alpha)===0&&cmp(div(add(old.beta,mul(two,mul(old.kappa,u0[1]))),Dz),r.beta)===0&&cmp(div(mul(s,old.kappa),Dz),r.kappa)===0,"new coefficient identities");
  r.old=old;r.s=s;r.u0=u0;r.start=stock.length;
  for(let j=0;j<21;j++){
   const x=q(j-10,20),y=add(Y,mul(q((j*11+i*7)%5-2,2),w)),DEN=2n**60n;
   let lo=-DEN,hi=DEN;
   while(hi-lo>1n){const mid=(lo+hi)>>1n,p=[x,y,q(mid,DEN)];if(cmp(score(r,p),delta)>=0)hi=mid;else lo=mid}
   const p=[x,y,q(hi,DEN)];
   assert(cmp(score(r,p),delta)>=0&&cmp(score(r,p),mul(q(2),delta))<0,"true thin score");
   assert(cmp(score(r,p),mul(sigma,r.kappa))<0,"shallow");
   assert(cmp(sub(y,Y),w)<=0&&cmp(sub(Y,y),w)<=0,"thin true marks");result.thinChecks++;
   stock.push(p);owns.push(i)
  }
  rows.push(r);
 }
 assert(new Set(stock.map(label)).size===stock.length,"distinct physical labels");
 let actualHits=[];
 for(let i=0;i<M;i++){
  const r=rows[i],hit=[];
  for(let k=0;k<stock.length;k++){
   const p=stock[k],f=score(r,p),oldp=plus(r.u0,scale(p,r.s)),fo=score(r.old,oldp);
   assert(oldp.every(x=>cmp(x,one)<=0&&cmp(x,q(-1))>=0),"old cube containment");
   assert(cmp(mul(r.old.A,fo),f)===0,"old chart exact true score");
   const Dz=sub(one,mul(two,mul(r.old.kappa,r.u0[2])));assert(cmp(div(fo,mul(r.s,Dz)),f)===0,"renormalized true score");
   result.normalizedIdentities+=2;
   assert(cmp(f,zero)===(owns[k]===i?1:-1),"actual exclusive sign");checkPhysical(r,p);checkPhysical(r.old,oldp);result.physicalSigns+=2;
   if(cmp(f,zero)>0)hit.push(k);
  } actualHits.push(hit);
  for(let j=i+1;j<M;j++){
   const other=rows[j],coeff=[sub(other.alpha,r.alpha),mul(q(3),sub(other.kappa,r.kappa)),sub(other.beta,r.beta)],ct=sub(other.tau,r.tau);
   for(let k=0;k<stock.length;k++){
    const p=stock[k],Phi=[p[0],div(norm(p),q(3)),p[1]],sep=add(dot(coeff,Phi),ct),diff=sub(score(r,p),score(other,p));
    assert(cmp(sep,diff)===0,"exact z-cancellation");result.coefficientCancelChecks++;
    if(owns[k]===i||owns[k]===j){assert(cmp(sep,zero)===(owns[k]===i?1:-1),"true feature exclusive sep");result.exclusiveChecks++}
   }
  }
  const marks=stock.slice(r.start,r.start+21);
  for(let a=0;a<marks.length;a++)for(let b=a+1;b<marks.length;b++)for(let c=b+1;c<marks.length;c++){
   const A=marks[a],P=marks[b],B=marks[c],left=sub(P[0],A[0]),right=sub(B[0],P[0]);
   if(cmp(left,rho)<=0||cmp(right,rho)<=0)continue;
   const t=div(right,add(left,right)),mean=plus(scale(A,t),scale(B,sub(one,t))),Qb=add(mul(t,norm(A)),mul(sub(one,t),norm(B))),
    D=sub(Qb,norm(P)),n=sub(mean[1],P[1]),h=sub(mean[2],P[2]),
    V=add(mul(t,norm(minus(A,P))),mul(sub(one,t),norm(minus(B,P)))),
    df=sub(add(mul(t,score(r,A)),mul(sub(one,t),score(r,B))),score(r,P));
   assert(cmp(mean[0],P[0])===0,"x chord");
   assert(cmp(h,sum([mul(r.beta,n),mul(r.kappa,D),df]))===0,"actual score chord");
   const lhs=mul(sub(one,mul(two,mul(r.kappa,P[2]))),D),
    rhs=sum([V,mul(two,mul(add(P[1],mul(r.beta,P[2])),n)),mul(two,mul(P[2],df))]);
   assert(cmp(lhs,rhs)===0&&cmp(D,div(sq(rho),q(3)))>0,"true strong quadratic curvature");
   assert(cmp(V,mul(left,right))>=0,"true variance lower");result.chordChecks++;result.trueVarianceChecks++;
  }
 }
 result.banks.push({M,N:stock.length,eachRowHits:21,maxCodegree:1,oldChartScales:["1/2","2/3","3/4"]});
}
// Equal coordinates in the auxiliary map, distinct actual labels; exclusive strict separator remains genuine.
const P=[q(1,8),zero,q(1,8)],P2=[q(1,8),zero,q(-1,8)],A={alpha:zero,beta:zero,kappa:q(1,4096),tau:zero},B={...A,tau:q(1,4)};
const T=p=>[p[0],div(norm(p),q(3)),p[1]];
assert(label(T(P))===label(T(P2))&&label(P)!==label(P2),"noninjectivity");result.featureCollisionChecks++;
assert(cmp(score(A,P),zero)>0&&cmp(score(B,P),zero)<0&&cmp(score(A,P2),zero)<0&&cmp(score(B,P2),zero)<0,"actual labels distinct signs");result.featureCollisionChecks++;
for(const p of [P,P2]){assert(cmp(sub(score(A,p),score(B,p)),q(1,4))===0,"same exact score difference");checkPhysical(A,p);checkPhysical(B,p);result.featureCollisionChecks++}
console.log(JSON.stringify(result,null,2));
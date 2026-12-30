'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)};
const gcd=(a,b)=>b?gcd(b,a%b):a;
const R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let d=gcd(a<0n?-a:a,b);return[a/d,b/d]};
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]);
const abs=a=>a[0]<0n?neg(a):a;
const cmp=(a,b)=>{let d=a[0]*b[1]-b[0]*a[1];return d<0n?-1:d>0n?1:0};
const eq=(a,b)=>cmp(a,b)===0, sq=a=>mul(a,a),fmt=a=>a[0]+'/'+a[1], pow=(a,n)=>R(a[0]**BigInt(n),a[1]**BigInt(n));
const Z=R(0),O=R(1),half=R(1,2);
const Mat=(f)=>Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>f(i,j)));
const I=Mat((i,j)=>i===j?O:Z),D=Mat((i,j)=>i===j?R([4,2,1][i]):Z);
const trans=A=>Mat((i,j)=>A[j][i]);
const mm=(A,B)=>Mat((i,j)=>[0,1,2].reduce((s,k)=>add(s,mul(A[i][k],B[k][j])),Z));
const madd=(A,B)=>Mat((i,j)=>add(A[i][j],B[i][j]));
const mscale=(A,t)=>Mat((i,j)=>mul(A[i][j],t));
function inverse(A){
 let B=A.map((row,i)=>row.concat(I[i]));
 for(let k=0;k<3;k++){
   let p=k;while(p<3&&eq(B[p][k],Z))p++;assert(p<3,'invertible');
   [B[p],B[k]]=[B[k],B[p]];let u=B[k][k];B[k]=B[k].map(x=>div(x,u));
   for(let i=0;i<3;i++)if(i!==k){let c=B[i][k];B[i]=B[i].map((x,j)=>sub(x,mul(c,B[k][j])))}
 }
 return B.map(x=>x.slice(3));
}
const dot=(u,v)=>u.reduce((s,x,i)=>add(s,mul(x,v[i])),Z);
const qform=(u,A)=>dot(u,A.map(r=>dot(r,u)));
function rot(y,x,z){
 let K=[[Z,y,x],[neg(y),Z,z],[neg(x),neg(z),Z]];
 let V=mm(madd(I,mscale(K,half)),inverse(madd(I,mscale(K,neg(half)))));
 let B=mm(V,trans(V));assert(B.every((row,i)=>row.every((a,j)=>eq(a,I[i][j]))),'exact rotation orthogonal');
 return mm(mm(V,D),trans(V));
}
// axis2 signs have same u^TΣu; mixed and e3 actual rational u.
const up=[R(1,6),R(2,3),Z],um=[R(-7,18),R(4,9),Z],u3=[Z,Z,O];
assert(eq(qform(up,D),O)&&eq(qform(um,D),O)&&eq(qform(u3,D),O),'actual normalized rational rows');
const ellp=mul(R(4),mul(up[0],up[1])),ellm=neg(mul(R(4),mul(um[0],um[1])));
assert(eq(ellp,R(4,9))&&eq(ellm,R(56,81)),'linear gradients');
const wp=div(ellm,add(ellp,ellm)),wm=div(ellp,add(ellp,ellm));
assert(eq(wp,R(14,23))&&eq(wm,R(9,23)),'balance');
const A=mul(R(3),add(mul(wp,sq(up[0])),mul(wm,sq(um[0])))),
 B=add(mul(wp,sq(up[1])),mul(wm,sq(um[1])));
assert(eq(A,R(21,92))&&eq(B,R(8,23))&&eq(add(mul(wp,mul(up[0],up[1])),mul(wm,mul(um[0],um[1]))),Z),'optimized pair compression');
function Qplane(u,x,z){return mul(add(mul(u[0],x),mul(u[1],z)),add(mul(R(3),mul(u[0],x)),mul(u[1],z)))}
function values(S){let a=mul(half,S[1][1]);return [div(O,a),div(O,a),div(O,S[2][2]),div(O,qform(up,S)),div(O,qform(um,S))]}
let controls=0,robustChecks=0,maxScaledError=Z;
for(let y of [-1,0,1])for(let x of [-1,0,1])for(let z of [-1,0,1]){
 let t=R(y),v=R(x),w=R(z),lq=[mul(half,sq(w)),mul(half,sq(w)),neg(add(mul(R(3),sq(v)),sq(w))),add(mul(ellp,t),Qplane(up,v,w)),add(neg(mul(ellm,t)),Qplane(um,v,w))];
 for(let power of [6,8,10,12]){
  let sigma=R(1,2**power),s2=sq(sigma),S=rot(mul(s2,t),mul(sigma,v),mul(sigma,w)),f=values(S);
  assert(f.some(x=>cmp(x,O)<=0),'robust min never >1');if(y||x||z)assert(f.some(x=>cmp(x,O)<0),'unique actual robust diagonal control');robustChecks++;
  for(let i=0;i<5;i++){
   let err=abs(sub(div(sub(f[i],O),s2),lq[i])),scaled=div(err,sigma);if(cmp(scaled,maxScaledError)>0)maxScaledError=scaled;
   assert(cmp(err,mul(R(40),sigma))<0,'mixed-scale normalized quadratic limit');controls++;
  }
 }
}
// Strict true query comparison construction at q0=0. p_i=2u_i/(u_i·u_i).
let physical=0;
for(let u of [up,um,u3]){
 let n=dot(u,u),p=u.map(x=>mul(x,div(R(2),n))),slack=dot(p,p);
 assert(cmp(slack,Z)>0&&p.every((x,i)=>eq(div(mul(R(2),x),slack),u[i])),'true normalized distance comparison');
 physical++;
}
for(let sign of [-1,1]){let pCoeff=R(2*sign),uCoeff=R(sign,2),slack=mul(R(2),sq(pCoeff));assert(eq(slack,R(8))&&eq(div(mul(R(2),pCoeff),slack),uCoeff)&&eq(mul(R(4),sq(uCoeff)),O),'axis2 exact sqrt2 coefficient and true slack');physical++;}
const Cpow=div(pow(R(23),23),mul(pow(R(14),14),pow(R(9),9))), CLo=R(19529244,10000000),CHi=R(19529245,10000000);
assert(cmp(pow(CLo,23),Cpow)<0&&cmp(pow(CHi,23),Cpow)>0,'exact C enclosure');
function expBounds(x){
 assert(cmp(abs(x),O)<0,'Taylor scope');
 let p=O,s=O;for(let n=1;n<=16;n++){p=div(mul(p,x),R(n));s=add(s,p)}
 let tail=mul(R(2),abs(div(mul(p,x),R(17))));return[sub(s,tail),add(s,tail)]
}
function deriv(Y){
 const [aa,ab]=expBounds(neg(mul(div(B,R(2)),Y))),
 [ba,bb]=expBounds(neg(mul(R(1,4),Y))),
 [ca,cb]=expBounds(mul(half,Y));
 let lo=sub(sub(mul(half,ca),mul(half,bb)),mul(mul(div(B,R(2)),CHi),ab)),
 hi=sub(sub(mul(half,cb),mul(half,ba)),mul(mul(div(B,R(2)),CLo),aa));
 return [lo,hi]
}
const yl=R(7212,10000),yh=R(7213,10000);
assert(cmp(deriv(yl)[1],Z)<0&&cmp(deriv(yh)[0],Z)>0,'unique positive root bracket');
function logBounds(a){
 let v=div(sub(a,O),add(a,O)),p=v,sum=Z, vv=sq(v);
 for(let i=0;i<=18;i++){sum=add(sum,div(p,R(2*i+1)));p=mul(p,vv)}
 sum=mul(R(2),sum);let tail=div(mul(R(2),abs(p)),mul(R(39),sub(O,vv)));return[sub(sum,tail),add(sum,tail)]
}
let [ll,lh]=logBounds(R(9,14)), yLo=mul(R(81,46),sub(ll,mul(R(10,81),yh))),yHi=mul(R(81,46),sub(lh,mul(R(10,81),yl)));
assert(cmp(yLo,R(-9349,10000))>0&&cmp(yHi,R(-9347,10000))<0,'nonzero normal-scale coefficient');
function potentialUpper(Y){
 return add(add(mul(CHi,expBounds(neg(mul(div(B,R(2)),Y)))[1]),mul(R(2),expBounds(neg(mul(R(1,4),Y)))[1])),expBounds(mul(half,Y))[1]);
}
assert(cmp(potentialUpper(yl),R(4827,1000))<0&&cmp(R(4827,1000),add(CLo,R(3)))<0,'strict mixed improvement over optimized normal-only');
console.log(JSON.stringify({physicalComparisons:physical,rotationBanks:robustChecks,normalizedTaylorControls:controls,maxErrorOverSigma:fmt(maxScaledError),linear:[fmt(ellp),fmt(neg(ellm))],balancedPair:[fmt(wp),fmt(wm)],pairQuadratic:[fmt(A),fmt(B)],C:[fmt(CLo),fmt(CHi)],Ystar:[fmt(yl),fmt(yh)],normalCoefficient:['-9349/10000','-9347/10000'],potentialUpper:'4827/1000',normalOnlyLower:fmt(add(CLo,R(3)))},null,2));
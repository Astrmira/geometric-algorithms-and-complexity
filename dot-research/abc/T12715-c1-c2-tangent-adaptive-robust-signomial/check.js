"use strict";
let seed=237701;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c;}return a;}
function R(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,ar=a=>[abs(a[0]),a[1]],pow=(a,n)=>n<0?R(a[1]**BigInt(-n),a[0]**BigInt(-n)):R(a[0]**BigInt(n),a[1]**BigInt(n));
const zero=R(0),one=R(1);
function floor(a){let n=a[0],d=a[1];return n>=0?n/d:-((-n+d-1n)/d);}
function logApprox(x){ // log(1+x), |x|<=1/2, absolute Taylor-tail bound
 let y=zero;for(let j=1;j<=10;j++){let t=div(pow(x,j),R(j));y=add(y,j%2?t:neg(t));}
 let a=ar(x),err=div(pow(a,11),mul(R(11),sub(one,a)));return [y,err];
}
let out={banks:0,feasibleEndpointBanks:0,taylorIntervalChecks:0,gradientRoundingChecks:0,safeAffineHits:0,robustActualHits:0,smallMarginSafeHits:0,tinyTermChecks:0};
for(let bank=0;bank<3600;bank++){
 const r=1+rnd(3),rootDen=BigInt([4,8,16,32,64][rnd(5)]),gamma=R(1n,rootDen*rootDen),tau=div(gamma,R(16*9));
 const gradMesh=R(1n,1000n*rootDen),s_w=rnd(2)?1:-1;
 // |log(1+x)| <=2|x|; tiny enough that second-order error <<gamma.
 const xs=Array.from({length:r},()=>R(BigInt(rnd(17)-8),100000n*rootDen)),phys=xs.map(x=>add(one,x)),logs=xs.map(logApprox);
 let H0=sub(R(s_w),div(gamma,R(4))),F=R(s_w),S=one,grad=Array(r).fill(zero),valid=true;
 const m=2+rnd(6);
 for(let i=0;i<m;i++){
  const base=R(1+rnd(125),128),sign=rnd(2)?1:-1,a=Array.from({length:r},()=>rnd(7)-3);
  let term=base;for(let j=0;j<r;j++)term=mul(term,pow(phys[j],a[j]));
  if(cmp(base,tau)<0||cmp(term,tau)<0||cmp(term,one)>0){valid=false;break;}
  let sg=R(sign);H0=add(H0,mul(sg,base));F=add(F,mul(sg,term));S=add(S,term);
  for(let j=0;j<r;j++)grad[j]=add(grad[j],mul(R(sign*a[j]),base));
 }
 out.banks++;if(!valid)continue;out.feasibleEndpointBanks++;
 const H=sub(F,div(gamma,R(4)));
 const qgrad=grad.map(g=>mul(gradMesh,R(floor(add(div(g,gradMesh),R(1,2))))));
 let central=H0,err=zero;
 for(let j=0;j<r;j++){
  if(cmp(ar(sub(qgrad[j],grad[j])),div(gradMesh,R(2)))>0)throw Error("round grad");
  out.gradientRoundingChecks++;
  central=add(central,mul(qgrad[j],logs[j][0]));err=add(err,mul(ar(qgrad[j]),logs[j][1]));
 }
 const lo=sub(central,err),hi=add(central,err),margin=div(gamma,R(8));
 if(cmp(H,sub(lo,margin))<0||cmp(H,add(hi,margin))>0)throw Error("Taylor safe approximation");
 out.taylorIntervalChecks++;
 const tiny=div(tau,R(2)),tinySign=rnd(2)?1:-1,trueF=add(F,mul(R(tinySign),tiny)),trueS=add(S,tiny);
 if(cmp(ar(tiny),div(gamma,R(16)))>0)throw Error("tiny term bound");out.tinyTermChecks++;
 const isSafe=cmp(lo,div(gamma,R(4)))>=0;
 if(isSafe){out.safeAffineHits++;if(cmp(H,zero)<=0||cmp(trueF,zero)<=0)throw Error("safe false");if(cmp(trueF,mul(gamma,trueS))<0)out.smallMarginSafeHits++;}
 if(cmp(trueF,mul(gamma,trueS))>=0&&cmp(trueF,zero)>0){out.robustActualHits++;if(!isSafe)throw Error("robust missed");}
}
console.log(JSON.stringify(out,null,2));

"use strict";
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];};
const add=(x,y)=>Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),neg=x=>[-x[0],x[1]],sub=(x,y)=>add(x,neg(y)),mul=(x,y)=>Q(x[0]*y[0],x[1]*y[1]),div=(x,y)=>Q(x[0]*y[1],x[1]*y[0]),sq=x=>mul(x,x),cmp=(x,y)=>x[0]*y[1]<y[0]*x[1]?-1:x[0]*y[1]>y[0]*x[1]?1:0;
const pow=(x,n)=>Q(x[0]**BigInt(n),x[1]**BigInt(n));
const B=16384n,delta=Q(49,5120),gamma=sq(delta),halfStep=Q(1,1n<<21n);
let assertions=0;
function ok(v){if(!v)throw Error("assertion "+assertions);assertions++;}
const ratio=div(div(gamma,Q(192)),halfStep);
ok(cmp(ratio,Q(99,100))>0&&cmp(ratio,Q(101,100))<0);
function addr(s,n){let a=0n;for(let i=n-1;i>=0;i--)a=B*a+BigInt((s>>i)&1);return a;}
const fd=(a,b,n)=>a===b?0:n-31+Math.clz32(a^b);
const fact=[1n];for(let i=1;i<=16;i++)fact[i]=fact[i-1]*BigInt(i);
function cylinder(h0,k0){
 let h=mul(delta,h0),k=mul(delta,k0);
 let theta=mul(Q(1,2),add(h,k)),z=mul(Q(1,2),sub(h,k)),s=Q(0);
 // Actual f=r^2-||p-c||^2=2(1-cos(theta))-z^2, r=2.
 // With |theta|<1 the degree-12 alternating truncation is a lower bound.
 let a=sq(theta);
 ok(cmp(a,Q(1))<0);
 for(let j=1;j<=6;j++)s=add(s,mul(Q(j%2?2:-2,fact[2*j]),pow(a,j)));
 let e=mul(Q(2,fact[14]),pow(a,7));
 let low=div(sub(s,sq(z)),gamma),high=add(low,div(e,gamma));
 return[low,high];
}
function synthetic(h,k){
 // Different analytic pure orders and nonzero mixed/pure remainders.
 let mix=mul(mul(h,k),add(Q(1),mul(Q(1,10),add(h,k))));
 let p=mul(mul(halfStep,pow(h,3)),add(Q(1),mul(Q(1,10),h)));
 let q=mul(mul(neg(halfStep),pow(k,5)),sub(Q(1),mul(Q(1,10),k)));
 let f=add(add(mix,p),q);
 return[f,f];
}
const report=[];
for(let n=1;n<=4;n++){
 const start=assertions,D=1<<n,A=Array.from({length:D},(_,s)=>addr(s,n)),den=B**BigInt(n),cache=new Map;
 let actualCylinderHits=0,syntheticHits=0,centralChecks=0,bandCases=0,pairs=0,noncentralLosses=0;
 const thresholds=[];
 for(let L=2;L<=2*n;L++){let t=Q(1,B**BigInt(L));thresholds[L]={lo:mul(t,Q(1,2)),hi:mul(t,Q(2)),margin:mul(t,Q(1,10))};}
 for(let x=0;x<D;x++)for(let y=0;y<D;y++)for(let s=0;s<D;s++)for(let t=0;t<D;t++){
  pairs++;
  let i=fd(s,x,n),j=fd(t,y,n),h=A[s]-A[x],k=A[t]-A[y],key=h+","+k,vals=cache.get(key);
  if(!vals){let hh=Q(h,den),kk=Q(k,den);vals=[cylinder(hh,kk),synthetic(hh,kk)];cache.set(key,vals);}
  for(let L=2;L<=2*n;L++){
   let th=thresholds[L],target=i>0&&j>0&&i+j===L&&((s>x)===(t>y)),central=target&&5*i>=2*L&&5*i<=3*L;
   for(let a=0;a<2;a++){
    let [lo,hi]=vals[a];
    let hit=cmp(lo,th.lo)>0&&cmp(hi,th.hi)<0;
    let below=cmp(hi,th.lo)<0,above=cmp(lo,th.hi)>0;
    ok(hit||below||above); // interval proves exact true radial-band sign.
    ok(!hit||target);
    if(central){ok(hit);centralChecks++;}
    if(hit){ok(cmp(sub(lo,th.lo),th.margin)>0&&cmp(sub(th.hi,hi),th.margin)>0);if(a===0)actualCylinderHits++;else syntheticHits++;}
    else {
      ok((below&&cmp(sub(th.lo,hi),th.margin)>0)||(above&&cmp(sub(lo,th.hi),th.margin)>0));
      if(target)noncentralLosses++;
    }
    bandCases++;
   }
  }
 }
 report.push({n,D,pairs,distinctDifferencePairs:cache.size,bandCases,actualCylinderHits,syntheticHits,centralChecks,noncentralLosses,assertions:assertions-start});
}
let pre=assertions;
for(let L=20;L<2000;L++){
 let d=Math.floor(3*L/5)-Math.ceil(2*L/5)+1,e=Math.floor(3*(L+1)/5)-Math.ceil(2*(L+1)/5)+1;
 ok(10*d>=L&&d>=2);ok(e>=d-1&&e<=d+1&&d<=2*e&&e<=2*d);
}
const scaleAssertions=assertions-pre,aspect0=assertions;
let extremeCases=0,extremeCylinderLosses=0,extremeSyntheticLosses=0;
for(let i=1;i<=24;i++)for(let j=1;j<=24;j++)for(let sx of [-1,1])for(let sy of [-1,1])for(let perturb of [-1,0,1]){
 let h=mul(Q(sx,B**BigInt(i)),Q(B+BigInt(perturb),B)),k=mul(Q(sy,B**BigInt(j)),Q(B-BigInt(perturb),B));
 let vals=[cylinder(h,k),synthetic(h,k)];
 for(let L of [i+j-1,i+j,i+j+1]){
  if(L<2)continue;
  let target=L===i+j&&sx===sy,central=target&&5*i>=2*L&&5*i<=3*L,t=Q(1,B**BigInt(L)),low=mul(t,Q(1,2)),high=mul(t,Q(2)),margin=mul(t,Q(1,10));
  for(let a=0;a<2;a++){
   let [lo,hi]=vals[a],hit=cmp(lo,low)>0&&cmp(hi,high)<0,below=cmp(hi,low)<0,above=cmp(lo,high)>0;
   ok(hit||below||above);ok(!hit||target);if(central)ok(hit);
   if(hit)ok(cmp(sub(lo,low),margin)>0&&cmp(sub(high,hi),margin)>0);
   else{ok((below&&cmp(sub(low,hi),margin)>0)||(above&&cmp(sub(lo,high),margin)>0));if(target){if(a===0)extremeCylinderLosses++;else extremeSyntheticLosses++;}}
   extremeCases++;
  }
 }
}
console.log(JSON.stringify({report,centralScaleArithmetic:scaleAssertions,extremeCases,extremeCylinderLosses,extremeSyntheticLosses,extremeAssertions:assertions-aspect0,assertions}));

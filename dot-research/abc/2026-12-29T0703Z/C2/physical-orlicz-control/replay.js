"use strict";
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let r=a%b;a=b;b=r}return a;};
const Q=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(!d)throw "zero denominator";if(d<0n){n=-n;d=-d};let g=gcd(n,d);return [n/g,d/g]};
const add=(a,b)=>Q(a[0]*b[1]+a[1]*b[0],a[1]*b[1]);
const sub=(a,b)=>add(a,Q(-b[0],b[1]));
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]);
const div=(a,b)=>mul(a,Q(b[1],b[0]));
const cmp=(a,b)=>a[0]*b[1]-a[1]*b[0];
const fmt=a=>a[0]+"/"+a[1];
const sum=a=>a.reduce(add,Q(0));

function run(){
 let controls=[];
 for(let beta of [0,1,2])for(let J of [2,4,8,16,24,32]){
  let u=Array.from({length:J},(_,i)=>Q(1,(BigInt(i+2))**BigInt(beta))),H=sum(u),c=Q(1,4);
  let e=Array.from({length:J},(_,i)=>2n**BigInt(i+1));
  let f=u.map((v,j)=>div(mul(c,mul(v,v)),mul(Q(e[j]),H)));
  let f0=sub(Q(1),sum(f));
  let N=[f0,...f].reduce((acc,v)=>acc/gcd(acc,v[1])*v[1],1n);
  let counts=[f0,...f].map(v=>v[0]*(N/v[1]));
  if(counts.reduce((a,b)=>a+b,0n)!==N||counts.some(x=>x<=0n))throw "bad multiplicities";
  let Qexp=J+6,W=2n**BigInt(Qexp),prev=null,checks=0,maxBits=0;
  function x(u){const v=mul(u,u),den=add(Q(1),v);return [div(mul(Q(2),u),den),div(sub(Q(1),v),den)]}
  function inLayer(j,s){let v=mul(Q(W),s);if(j===0){if(cmp(v,Q(1))>=0n)return false;}else if(cmp(v,Q(2n**BigInt(j-1)))<=0n||cmp(v,Q(2n**BigInt(j)))>=0n)return false;return true;}
  for(let j=0;j<=J;j++){
   let lo=j?Q(5n*2n**BigInt(j),16n*W):Q(0),hi=j?Q(7n*2n**BigInt(j),16n*W):Q(1,4n*W);
   if(prev&&cmp(lo,prev)<=0n)throw "overlapping rational intervals";prev=hi;
   if(cmp(hi,Q(1))>=0n)throw "monotonicity domain";
   let [a,b]=[lo,hi].map(v=>x(v)[0]);if(!inLayer(j,a)||!inLayer(j,b))throw "layer endpoint failed";
   let point=k=>add(lo,mul(sub(hi,lo),Q(k,counts[j]+1n)));
   const first=point(1n),last=point(counts[j]);
   if(cmp(first,lo)<=0n||cmp(last,hi)>=0n||cmp(first,last)>0n)throw "partition error";
   // Strictly ordered rational list (affine in k), then injective circle map.
   for(let v of [first,last]){
    let [xx,yy]=x(v);
    if(cmp(add(mul(xx,xx),mul(yy,yy)),Q(1))!==0n||!inLayer(j,xx))throw "not a physical circle point in intended residual layer";
    let bits=Math.max(...[xx,yy].flatMap(w=>w.map(t=>(t<0n?-t:t).toString(2).length)));
    maxBits=Math.max(maxBits,bits);
    checks++;
   }
  }
  let bound=2*(N.toString(2).length+Qexp+6)+2;
  if(maxBits>bound)throw "position bit height bound contradicted";
  let maxM=add(f0,sum(f.map((v,j)=>mul(v,Q(e[j]*BigInt(j+2)**BigInt(beta))))));
  if(cmp(maxM,Q(5,4))>0n)throw "Orlicz budget upper not bounded";
  controls.push({beta,J,Nbits:N.toString(2).length,Qexp,nonemptyLayers:J+1,exactCheckedPhysicalEndpointPositions:checks,maximumEndpointCoordinateBits:maxBits,uniformAllCoordinateBitsBound:bound,meanBoundUsingDyadicWeights:fmt(maxM),numericalAllocationOptimum:fmt(mul(c,H))});
 }
 return {controls,description:"All intervening rational points are certified via monotonicity and rational interval arithmetic. No full empirical data file is required: the coordinate formula generates all labels by layer index and integer rank."};
}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(run(),null,2));

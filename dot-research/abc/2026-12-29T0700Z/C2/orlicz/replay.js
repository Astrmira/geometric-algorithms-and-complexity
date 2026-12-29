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
 let cases=[];
 for(let beta of [0,1,2])for(let J of [2,4,8,16,24,32]){
  let u=Array.from({length:J},(_,i)=>Q(1,(BigInt(i+2))**BigInt(beta))),H=sum(u),c=Q(1,4);
  let e=Array.from({length:J},(_,i)=>2n**BigInt(i+1));
  let f=u.map((v,j)=>div(mul(c,mul(v,v)),mul(Q(e[j]),H)));
  let f0=sub(Q(1),sum(f)); if(cmp(f0,Q(0))<0n)throw "bad residual distribution";
  let enrichment=sum(f.map((v,j)=>mul(v,Q(e[j]*BigInt(j+2)**BigInt(beta)))));
  if(cmp(enrichment,c)!==0n)throw "incorrect enriched mass";
  let t=u.map(v=>div(v,H));if(cmp(sum(t),Q(1))!==0n)throw "bad shares";
  let cost=sum(f.map((v,j)=>div(mul(v,Q(e[j])),t[j])));
  if(cmp(cost,mul(c,H))!==0n)throw "unequal method lower/upper";
  // Entire histogram as an honest finite rational empirical distribution.
  let N=[f0,...f].reduce((acc,v)=>acc/gcd(acc,v[1])*v[1],1n);
  let counts=[f0,...f].map(v=>v[0]*(N/v[1]));
  if(counts.reduce((a,b)=>a+b,0n)!==N||counts.some(x=>x<=0n))throw "bad multiplicities";
  let raw=counts.reduce((s,v,i)=>s+v*(i?e[i-1]:1n),0n);
  if(cmp(Q(raw,N),Q(5,4))>0n)throw "mean unexpectedly high";
  let exact=sum(f.map((v,j)=>mul(v,Q(e[j]))));
  cases.push({beta,J,H:fmt(H),positiveLayerEnrichedMass:fmt(enrichment),baseFraction:fmt(f0),dimensionlessMean:fmt(add(f0,exact)),exactOptimalSeparatedAllocationCost:fmt(cost),finiteHistogramBitLength:N.toString(2).length,firstLayerShare:fmt(t[0]),lastLayerShare:fmt(t[J-1])});
 }
 return {cases,identity:"the numerical allocation objective on positive layers equals H/4; all layer counts are exact integers after multiplication by a common denominator. This is not a geometric lower bound."}
}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(run(),null,2));

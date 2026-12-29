// Exact rational algebra/replay; no floating-point Gaussian probabilities estimated.
"use strict";
let gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
class Q{constructor(n=0n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d};let g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(y){y=q(y);return new Q(this.n*y.d+y.n*this.d,this.d*y.d)} sub(y){y=q(y);return new Q(this.n*y.d-y.n*this.d,this.d*y.d)} mul(y){y=q(y);return new Q(this.n*y.n,this.d*y.d)} div(y){y=q(y);return new Q(this.n*y.d,this.d*y.n)} neg(){return new Q(-this.n,this.d)} abs(){return this.n<0n?this.neg():this} pow(k){return new Q(this.n**BigInt(k),this.d**BigInt(k))} cmp(y){y=q(y);let z=this.n*y.d-y.n*this.d;return z<0n?-1:z>0n?1:0} eq(y){return this.cmp(y)==0} str(){return this.d==1n?String(this.n):this.n+"/"+this.d}}
const q=x=>x instanceof Q?x:new Q(x), z=q(0), one=q(1), sum=xs=>xs.reduce((a,b)=>a.add(b),z), prod=xs=>xs.reduce((a,b)=>a.mul(b),one), assert=(b,m)=>{if(!b)throw Error(m)}

let out={subGaussianMomentBanks:0,subGaussianMomentChecks:0,smallScaleInequalities:0,moderateScaleInequalities:0,conditionalShellCountChecks:0,exactPhysicalScores:0,sharedThresholdChecks:0,examples:[]};
function oddFact(m){let a=1n;for(let i=1;i<=m;i++)a*=BigInt(2*i-1);return a}
for(let d of [1,2,3,4,8,16,32,64,128,256,512,1024,4096]){for(let m=1;m<=16;m++){let den=1n;for(let j=0;j<m;j++)den*=BigInt(d+2*j);let moment=new Q(oddFact(m),den),major=new Q(oddFact(m),BigInt(d)**BigInt(m));assert(moment.cmp(major)<=0,"subgaussian coefficient domination");out.subGaussianMomentChecks++}out.subGaussianMomentBanks++}
let c=new Q(1,128),xi=new Q(1,128*512),a=c.div(1024);
for(let m of [2,3,4,5,8,12,16,24,32,48,64]){let d=m*m,R=q(1);
 for(let r of [new Q(1,2),q(1),q(2),q(16)]){
  for(let delta of [c.div(m),c.div(m).div(2),c.div(m).div(17)]){
   let w=delta.div(32*m),inner=r.sub(w).add(delta.mul(3).div(8*m)),outer=r.add(w).sub(delta.mul(3).div(8*m)).add(delta.pow(2).mul(4).div(r));
   assert(inner.cmp(outer)>0&&r.sub(w).cmp(delta.mul(2))>0,"small shell radial separation");
   out.smallScaleInequalities++;
   if(d<=576){let z=w.div(r).mul(d);let pi=one.sub(one.sub(w.div(r)).pow(d));assert(z.cmp(1)<=0&&pi.cmp(z.div(2))>=0,"inner shell mass");let po=r.add(w).pow(d).sub(r.pow(d));assert(po.cmp(r.pow(d-1).mul(w).mul(d))>=0,"outer mass");out.conditionalShellCountChecks+=2}
  }
  for(let delta of [c.div(m),q(1),q(16),q(256)]){let w=a.mul(r).div(d),base=r.pow(2).add(delta.pow(2).mul(new Q(5,4))),main=delta.mul(r).div(4*m),err=r.pow(2).mul(a).mul(3).div(d).add(delta.pow(2).mul(xi).mul(2).div(m)).add(delta.pow(2).mul(xi).div(d));assert(main.cmp(err)>0,"moderate uniform projected error separation");out.moderateScaleInequalities++;
   // Actual J=(0,1/2,...), V=(1,0,...), U=+/-e1; all satisfy qualification (stronger than thresholds).
   let rin=r.sub(w),rout=r.add(w),inner=rin.add(delta).pow(2).add(delta.pow(2).div(4)),outer=rout.neg().add(delta).pow(2).add(delta.pow(2).div(4));
   assert(inner.cmp(base)>0&&outer.cmp(base)<0,"shared squared threshold real vectors");out.exactPhysicalScores+=2;
  }
  if(d<=576){let pi=one.sub(one.sub(a.div(d)).pow(d)),po=one.add(a.div(d)).pow(d).sub(one);assert(pi.cmp(a.div(2))>=0&&po.cmp(a)>=0,"moderate shell mass constant");out.conditionalShellCountChecks+=2}
 }
 out.examples.push({dimension:d,deltaSmallOverR:c.div(m).str(),shellModerateOverR:a.div(d).str()})
}
// Deterministic threshold fact: # replacements <= max(#old insiders beyond moved kth,
// #old outsiders closer than moved kth). All perturbation orders over N<=8 may be enumerated.
function permutations(a,visit){if(a.length===0){visit([]);return}for(let i=0;i<a.length;i++)permutations(a.slice(0,i).concat(a.slice(i+1)),b=>visit([a[i],...b]))}
for(let n=2;n<=8;n++){let base=Array.from({length:n},(_,i)=>i);permutations(base,order=>{for(let k=1;k<n;k++){let t=order.indexOf(k-1),I=order.slice(t+1).filter(j=>j<k-1).length,O=order.slice(0,t).filter(j=>j>=k).length,D=order.slice(0,k).filter(j=>j>=k).length;assert(D<=Math.max(I,O),"moved kth threshold charging");out.sharedThresholdChecks++}})}
console.log(JSON.stringify(out,null,2));

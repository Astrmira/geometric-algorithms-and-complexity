// Exact rational algebra/replay; no floating-point Gaussian probabilities estimated.
"use strict";
let gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
class Q{constructor(n=0n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d};let g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(y){y=q(y);return new Q(this.n*y.d+y.n*this.d,this.d*y.d)} sub(y){y=q(y);return new Q(this.n*y.d-y.n*this.d,this.d*y.d)} mul(y){y=q(y);return new Q(this.n*y.n,this.d*y.d)} div(y){y=q(y);return new Q(this.n*y.d,this.d*y.n)} neg(){return new Q(-this.n,this.d)} abs(){return this.n<0n?this.neg():this} pow(k){return new Q(this.n**BigInt(k),this.d**BigInt(k))} cmp(y){y=q(y);let z=this.n*y.d-y.n*this.d;return z<0n?-1:z>0n?1:0} eq(y){return this.cmp(y)==0} str(){return this.d==1n?String(this.n):this.n+"/"+this.d}}
const q=x=>x instanceof Q?x:new Q(x), z=q(0), one=q(1), sum=xs=>xs.reduce((a,b)=>a.add(b),z), prod=xs=>xs.reduce((a,b)=>a.mul(b),one), assert=(b,m)=>{if(!b)throw Error(m)}

const min=(a,b)=>a.cmp(b)<=0?a:b,max=(a,b)=>a.cmp(b)>=0?a:b,positive=a=>max(a,z);
function M2(s2,c,z2){let h=s2.add(c.pow(2)).sub(z2).div(c.mul(2));return [z,c,h].map(t=>min(s2.sub(t.pow(2)),z2.sub(t.sub(c).pow(2)))).reduce(max).abs()}
let out={criticalDerivativeChecks:0,exactContractionBandChecks:0,fastLensChecks:0,recurrenceBanks:0,examples:[]};
for(let [M,U,H] of [[4,3,5],[12,5,13],[15,8,17],[24,7,25],[21,20,29],[35,12,37]]){let m=new Q(M,H),u=new Q(U,H),c=one.div(u.mul(2)),rho=one.sub(u.pow(2).mul(2)),eta=min(rho,one.sub(rho)).div(8);assert(m.pow(2).add(u.pow(2)).eq(1),"Pyth");assert(m.pow(2).add(c.sub(u).pow(2)).eq(c.pow(2))&&c.sub(u).div(c).eq(rho),"critical fixed point/derivative");out.criticalDerivativeChecks+=3;
 for(let n of [2,4,8,16,32,64,128,256]){let e=c.mul(eta).div(n),x=c.add(e),lens=m.pow(2).add(x.sub(u).pow(2));
 assert(lens.cmp(c.add(rho.sub(eta).mul(e)).pow(2))>0&&lens.cmp(c.add(rho.add(eta).mul(e)).pow(2))<0,"linear contraction strict band");out.exactContractionBandChecks+=2;
 let kap=eta.mul(m).mul(u).div(64),Mtarget=m.mul(one.sub(kap.mul(e))),zfast=c.add(rho.sub(eta).mul(e)),s2=one.add(eta.mul(e).mul(u).div(64));assert(M2(s2,x,zfast.pow(2)).cmp(Mtarget.pow(2))<0,"fast inverse lens gap");out.fastLensChecks++;
 }
 // Exact multiplicative recurrence to a rational surrogate w=n²/2^n (d=2^n).
 for(let n of [32,64,128,256]){let w=new Q(n*n,2n**BigInt(n)),e0=new Q(1,10),low=rho.sub(eta),high=rho.add(eta),a=e0,b=e0,li=0,hi=0;while(a.cmp(w)>0){a=a.mul(low);li++;assert(li<20000,"low rec cap")}while(b.cmp(w)>0){b=b.mul(high);hi++;assert(hi<20000,"upper rec cap")}assert(li<=hi,"ordered hitting counts");out.recurrenceBanks++;
 if(n===256)out.examples.push({m:m.str(),rho:rho.str(),eta:eta.str(),logDimension:n,lowerSteps:li,upperSteps:hi})}
}
console.log(JSON.stringify(out,null,2));

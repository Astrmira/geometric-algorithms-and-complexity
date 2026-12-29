// Exact rational algebra/replay; no floating-point Gaussian probabilities estimated.
"use strict";
let gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
class Q{constructor(n=0n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d};let g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(y){y=q(y);return new Q(this.n*y.d+y.n*this.d,this.d*y.d)} sub(y){y=q(y);return new Q(this.n*y.d-y.n*this.d,this.d*y.d)} mul(y){y=q(y);return new Q(this.n*y.n,this.d*y.d)} div(y){y=q(y);return new Q(this.n*y.d,this.d*y.n)} neg(){return new Q(-this.n,this.d)} abs(){return this.n<0n?this.neg():this} pow(k){return new Q(this.n**BigInt(k),this.d**BigInt(k))} cmp(y){y=q(y);let z=this.n*y.d-y.n*this.d;return z<0n?-1:z>0n?1:0} eq(y){return this.cmp(y)==0} str(){return this.d==1n?String(this.n):this.n+"/"+this.d}}
const q=x=>x instanceof Q?x:new Q(x), z=q(0), one=q(1), sum=xs=>xs.reduce((a,b)=>a.add(b),z), prod=xs=>xs.reduce((a,b)=>a.mul(b),one), assert=(b,m)=>{if(!b)throw Error(m)}

const min=(a,b)=>a.cmp(b)<=0?a:b,max=(a,b)=>a.cmp(b)>=0?a:b,positive=a=>max(a,z);
function M2(s2,c,z2){let t=s2.add(c.pow(2)).sub(z2).div(c.mul(2));return max(z,[z,c,t].map(u=>min(s2.sub(u.pow(2)),z2.sub(u.sub(c).pow(2)))).reduce(max))}
let out={fastLensBanks:0,exactLensGapChecks:0,lowerRecurrenceChecks:0,explorationGraphs:0,explorationStarts:0,explorationSteps:0,previousLabelInvariantChecks:0,improvementMustBeFresh:0,examples:[]};
let kap=new Q(1,64),gamma=new Q(1,64);
for(let m of [new Q(3,5),new Q(7,10),new Q(4,5)])for(let e of [new Q(1,8),new Q(1,16),new Q(1,32),new Q(1,64),new Q(1,128),new Q(1,1024)])for(let b of [-1,0,1]){
 let t0=m.add(e.mul(b).div(8)),s2=m.pow(2).add(t0.pow(2)),rho=m.mul(one.sub(kap.mul(e.pow(2)))),target=m.add(gamma.mul(e.pow(2))),tbound=m.add(e.div(2));
 assert(s2.sub(rho.pow(2)).cmp(tbound.pow(2))<=0,"fast-lens t upper");assert(target.pow(2).cmp(rho.pow(2).add(e.pow(2).div(4)))<0,"unreachable target radius");
 for(let a of [1,2,4,8]){let c=m.add(e.mul(a));assert(M2(s2,c,target.pow(2)).cmp(rho.pow(2))<0,"independent exact lens maximum");out.exactLensGapChecks++}out.fastLensBanks++
}
for(let B of [5,8,11,16])for(let n of [64,128,256,512,1024,2048]){let d=2n**BigInt(4*n),steps=Math.floor(Math.log2(n/B)),exponent=B*2**steps,u=new Q(1,2n**BigInt(exponent)),target=new Q(1,2n**BigInt(n));
 assert(u.cmp(target)>=0,"double exponential lower iterate");let threshold2=new Q(10000n*BigInt(4*n),d);assert(target.pow(2).cmp(threshold2)>0,"above scaled log threshold");out.lowerRecurrenceChecks+=2;
 if(B===8)out.examples.push({dimensionLog2:4*n,steps})
}
// Deterministic finite graph exploration invariant: exact kNN balls reveal only
// the candidate list itself, and strict greedy has never left a previously seen
// strictly better label. Integer coordinates and squared comparisons.
let seed=246003;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function d2(a,b){return a.reduce((s,x,i)=>s+(x-b[i])**2,0)}
for(let rep=0;rep<48;rep++){let n=12+rep%10,dim=2+rep%2,P=[],query=Array(dim).fill(0).map(()=>rnd(19)-9);
while(P.length<n){let x=Array.from({length:dim},()=>rnd(101)-50);if(P.some(y=>d2(x,y)===0)||P.some(y=>d2(x,query)===d2(y,query)))continue;P.push(x)}
let k=1+rep%(n-1),lists=P.map((x,i)=>P.map((y,j)=>({j,dist:d2(x,y)})).filter(o=>o.j!==i).sort((a,b)=>a.dist-b.dist||a.j-b.j).slice(0,k).map(o=>o.j));out.explorationGraphs++;
for(let s=0;s<n;s++){let j=s,seen=new Set([j]);out.explorationStarts++;while(true){let r=d2(P[j],query);for(let t of seen){assert(d2(P[t],query)>=r,"all previously revealed no better");out.previousLabelInvariantChecks++}let old=new Set(seen),best=j;for(let t of lists[j]){seen.add(t);if(d2(P[t],query)<d2(P[best],query))best=t}
 if(best===j)break;assert(!old.has(best),"improving label was unexposed");out.improvementMustBeFresh++;j=best;out.explorationSteps++;assert(seen.has(j),"current exposed")}
}
}
console.log(JSON.stringify(out,null,2));

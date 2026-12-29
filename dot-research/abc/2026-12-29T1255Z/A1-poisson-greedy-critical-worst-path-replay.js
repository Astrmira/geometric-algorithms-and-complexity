// Exact rational algebra/replay; no floating-point Gaussian probabilities estimated.
"use strict";
let gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
class Q{constructor(n=0n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d};let g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(y){y=q(y);return new Q(this.n*y.d+y.n*this.d,this.d*y.d)} sub(y){y=q(y);return new Q(this.n*y.d-y.n*this.d,this.d*y.d)} mul(y){y=q(y);return new Q(this.n*y.n,this.d*y.d)} div(y){y=q(y);return new Q(this.n*y.d,this.d*y.n)} neg(){return new Q(-this.n,this.d)} abs(){return this.n<0n?this.neg():this} pow(k){return new Q(this.n**BigInt(k),this.d**BigInt(k))} cmp(y){y=q(y);let z=this.n*y.d-y.n*this.d;return z<0n?-1:z>0n?1:0} eq(y){return this.cmp(y)==0} str(){return this.d==1n?String(this.n):this.n+"/"+this.d}}
const q=x=>x instanceof Q?x:new Q(x), z=q(0), one=q(1), sum=xs=>xs.reduce((a,b)=>a.add(b),z), prod=xs=>xs.reduce((a,b)=>a.mul(b),one), assert=(b,m)=>{if(!b)throw Error(m)}

const min=(a,b)=>a.cmp(b)<=0?a:b,max=(a,b)=>a.cmp(b)>=0?a:b,positive=a=>max(a,z);
let out={lensIntervalBanks:0,lensIntervalChecks:0,recurrenceInequalities:0,quadraticRecurrenceBanks:0,maxRecurrenceMoves:0,rankGraphMasks:0,rankGraphGood:0,rankPathChecks:0,examples:[]};
// Rational geometry with exact Pythagorean cross-section construction.
for(let [M,S,H] of [[3,4,5],[4,3,5],[5,12,13],[12,5,13],[8,15,17],[15,8,17]])for(let ds of [16,64,256,1024]){let s=one.sub(new Q(1,ds)),h=s.mul(new Q(M,H)),s0=s.mul(new Q(S,H)),m=h.sub(new Q(1,ds)),delta=new Q(1,ds*8);
for(let i=0;i<=32;i++){let c=new Q(i,8),t0=min(c,s0),z2=h.pow(2).add(c.sub(t0).pow(2));assert(s.pow(2).sub(t0.pow(2)).cmp(h.pow(2))>=0&&z2.sub(c.sub(t0).pow(2)).eq(h.pow(2)),"target cross section");
 let bound=h.pow(2).sub(delta.mul(12));for(let t of [t0.sub(delta),t0,t0.add(delta)]){assert(min(s.pow(2).sub(t.pow(2)),z2.sub(c.sub(t).pow(2))).cmp(bound)>=0,"uniform nearby cross-section");out.lensIntervalChecks++}
 let eps=positive(c.sub(m)),err=s0.sub(m).abs(),q=positive(c.sub(s0));assert(q.pow(2).cmp(eps.pow(2).add(err.pow(2)).mul(2))<=0,"quadratic recurrence upper");out.recurrenceInequalities++;out.lensIntervalBanks++
}}
for(let C of [2,5,11,23])for(let n of [16,24,32,48,64,96,128,192,256]){let u=new Q(n,2n**BigInt(n)),eps=new Q(1,8*C),target=u.mul(4*C),moves=0;
while(eps.cmp(target)>0){let nxt=eps.pow(2).mul(C).add(u.mul(C));assert(nxt.cmp(eps)<0,"strict recurrence descent before target");eps=nxt;moves++;assert(moves<32,"loglog step check")}
assert(moves<=Math.ceil(Math.log2(n))+2,"uniform loglog recurrence");out.quadraticRecurrenceBanks++;out.maxRecurrenceMoves=Math.max(out.maxRecurrenceMoves,moves);if(C===5&&n%32===0)out.examples.push({n,d:"2^"+n,moves})}
// Exhaust directed lower-rank edges at n≤6; require nested rank cutoffs for outer pools.
for(let n=3;n<=6;n++){let E=[];for(let j=2;j<=n;j++)for(let i=1;i<j;i++)E.push([j,i]);let idx=new Map(E.map(([j,i],k)=>[j+":"+i,k]));
for(let mask=0;mask<2**E.length;mask++){out.rankGraphMasks++;let t1=Math.ceil(n/2),t2=2,good=true;
for(let j=t1+1;j<=n;j++)if(!Array.from({length:t1},(_,i)=>i+1).some(i=>mask>>idx.get(j+":"+i)&1))good=false;
for(let j=t2+1;j<=t1;j++)if(!Array.from({length:t2},(_,i)=>i+1).some(i=>mask>>idx.get(j+":"+i)&1))good=false;
if(!good)continue;out.rankGraphGood++;for(let j0=1;j0<=n;j0++){let j=j0,steps=0;while(j>1){let i=1;while(i<j&&!(mask>>idx.get(j+":"+i)&1))i++;if(i===j)break;j=i;steps++}assert(steps<=t2+1,"two rank reductions then finite descent");out.rankPathChecks++}
}}
console.log(JSON.stringify(out,null,2));

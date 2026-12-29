// Exact rational algebra/replay; no floating-point Gaussian probabilities estimated.
"use strict";
let gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
class Q{constructor(n=0n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d};let g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(y){y=q(y);return new Q(this.n*y.d+y.n*this.d,this.d*y.d)} sub(y){y=q(y);return new Q(this.n*y.d-y.n*this.d,this.d*y.d)} mul(y){y=q(y);return new Q(this.n*y.n,this.d*y.d)} div(y){y=q(y);return new Q(this.n*y.d,this.d*y.n)} neg(){return new Q(-this.n,this.d)} abs(){return this.n<0n?this.neg():this} pow(k){return new Q(this.n**BigInt(k),this.d**BigInt(k))} cmp(y){y=q(y);let z=this.n*y.d-y.n*this.d;return z<0n?-1:z>0n?1:0} eq(y){return this.cmp(y)==0} str(){return this.d==1n?String(this.n):this.n+"/"+this.d}}
const q=x=>x instanceof Q?x:new Q(x), z=q(0), one=q(1), sum=xs=>xs.reduce((a,b)=>a.add(b),z), prod=xs=>xs.reduce((a,b)=>a.mul(b),one), assert=(b,m)=>{if(!b)throw Error(m)}

let out={weightBanks:0,exactVarianceIdentities:0,rankOnePairs:0,rankOneRelativeNorm2:{},synthetic:[]};
function weights(d,t){let W=Array.from({length:d},(_,i)=>q(t===0?1:t===1?i+1:1+((i*13)%17)));let S=sum(W);return W.map(x=>x.div(S))}
for(let d of [2,4,8,16,32,64,128,256,512,1024])for(let t=0;t<3;t++){let w=weights(d,t),q2=sum(w.map(v=>v.pow(2))),normVar=sum(w.map(v=>v.pow(2).mul(new Q(9,5)).sub(v.pow(2)))),dotVar=sum(w.map(v=>v.mul(v))),maxW=w.reduce((a,b)=>a.cmp(b)>=0?a:b);
assert(sum(w).eq(1),"normalized total RMS");assert(normVar.eq(q2.mul(new Q(4,5))),"exact squared norm variance");assert(dotVar.eq(q2)&&q2.cmp(maxW)<=0,"relative dot variance");let relVar=normVar.mul(2).add(dotVar.mul(4));assert(relVar.eq(q2.mul(new Q(28,5))),"relative squared norm variance");out.exactVarianceIdentities+=5;out.weightBanks++}
for(let v of [-1,1])for(let j of [-1,1]){let x=(v-j)**2;out.rankOneRelativeNorm2[x]=(out.rankOneRelativeNorm2[x]||0)+1;out.rankOnePairs++}assert(out.rankOneRelativeNorm2[0]===2&&out.rankOneRelativeNorm2[4]===2,"rank-one mixture");
let seed=541987;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed+.5)/4294967296}function gauss(){return Math.sqrt(-2*Math.log(rnd()))*Math.cos(2*Math.PI*rnd())}
function sphereFirst(d){if(d===1)return rnd()<.5?-1:1;let x=gauss(),s=x*x;for(let j=1;j<d;j++){let y=gauss();s+=y*y}return x/Math.sqrt(s)}
function Phi(x){let s=x<0?-1:1,z=Math.abs(x)/Math.sqrt(2),t=1/(1+.3275911*z);let erf=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-z*z);return .5*(1+s*erf)}
for(let d of [8,32,128,256])for(let shape of ["equalCube","linearCube","rankOne"])for(let a of [.5,1,2]){let N=10000,hit=0,rel2sum=0,rel4sum=0,proj2=0,w=weights(d,shape==="equalCube"?0:1).map(x=>Math.sqrt(3*Number(x.n)/Number(x.d)));
for(let i=0;i<N;i++){let rel2=0;if(shape==="rankOne"){rel2=rnd()<.5?0:4}else{for(let j=0;j<d;j++){let x=2*w[j]*(rnd()-rnd());rel2+=x*x}}let r=rnd()**(1/d),proj=sphereFirst(d),alpha=a/Math.sqrt(d);if(r*r+alpha*alpha*rel2+2*alpha*r*Math.sqrt(rel2)*proj<=1)hit++;rel2sum+=rel2;rel4sum+=rel2*rel2;proj2+=d*rel2*proj*proj}
let target=shape==="rankOne"?.5+Phi(-a):2*Phi(-a/Math.sqrt(2)),mean=rel2sum/N,ret=hit/N;out.synthetic.push({d,shape,a,N,retention:ret,limit:target,standardError:Math.sqrt(ret*(1-ret)/N),relativeNormSquaredMean:mean,relativeNormSquaredVar:rel4sum/N-mean*mean,projectionVariance:proj2/N})
}
console.log(JSON.stringify(out,null,2));

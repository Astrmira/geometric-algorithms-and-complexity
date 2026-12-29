// Exact rational algebra/replay; no floating-point Gaussian probabilities estimated.
"use strict";
let gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
class Q{constructor(n=0n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d};let g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(y){y=q(y);return new Q(this.n*y.d+y.n*this.d,this.d*y.d)} sub(y){y=q(y);return new Q(this.n*y.d-y.n*this.d,this.d*y.d)} mul(y){y=q(y);return new Q(this.n*y.n,this.d*y.d)} div(y){y=q(y);return new Q(this.n*y.d,this.d*y.n)} neg(){return new Q(-this.n,this.d)} abs(){return this.n<0n?this.neg():this} pow(k){return new Q(this.n**BigInt(k),this.d**BigInt(k))} cmp(y){y=q(y);let z=this.n*y.d-y.n*this.d;return z<0n?-1:z>0n?1:0} eq(y){return this.cmp(y)==0} str(){return this.d==1n?String(this.n):this.n+"/"+this.d}}
const q=x=>x instanceof Q?x:new Q(x), z=q(0), one=q(1), sum=xs=>xs.reduce((a,b)=>a.add(b),z), prod=xs=>xs.reduce((a,b)=>a.mul(b),one), assert=(b,m)=>{if(!b)throw Error(m)}

function fl(x){let a=x.n/x.d;if(x.n<0n&&x.n%x.d)a--;return Number(a)}
const near=x=>q(fl(x.add(new Q(1,2)))),dot=(a,b)=>sum(a.map((v,i)=>v.mul(b[i]))),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),n2=a=>dot(a,a);
let out={exactLensCoverBanks:0,exactShunkenSamples:0,roundCentersTested:0,synthetic:[]};
// Pythagorean rectangle steps in two dimensions and four equal steps in four.
for(let h of [[new Q(3,5),new Q(4,5)],[new Q(1,2),new Q(1,2),new Q(1,2),new Q(1,2)],[new Q(6,13),new Q(8,13)]]){
 let d=h.length,half=d===4?new Q(1,2):h[0].eq(new Q(3,5))?new Q(1,2):new Q(5,13);assert(dot(h,h).eq(half.pow(2).mul(4)),"exact half-diagonal");
 for(let j=0;j<12;j++){let a=h.map((v,i)=>v.mul((j+i)%3-1)),b=h.map((v,i)=>v.mul((2*j+i)%5-2)),ra=q(3).add(new Q(j,8)),rb=q(2).add(new Q(j,7));out.exactLensCoverBanks++;
 for(let i=0;i<200;i++){let x=h.map((v,l)=>v.mul(new Q((i*(17+l*2)+j*7+l)%31-15,7)));if(n2(sub(x,a)).cmp(ra.sub(half).pow(2))>0||n2(sub(x,b)).cmp(rb.sub(half).pow(2))>0)continue;
 out.exactShunkenSamples++;let y=x.map((v,l)=>h[l].mul(near(v.div(h[l]))));assert(n2(sub(x,y)).cmp(half.pow(2))<=0,"rectangular rounding half diagonal");assert(n2(sub(y,a)).cmp(ra.pow(2))<=0&&n2(sub(y,b)).cmp(rb.pow(2))<=0,"eroded lens covered by cells of centers in full lens");out.roundCentersTested++}
 }
}
// Direct truncated old-rank real shared-grid rounding probes, no graph simulation.
// All true ranks up to M generated. New nearest among those labels only;
// theorem handles far-label tails analytically, not these approximate probes.
let seed=762519;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed+.5)/4294967296}function gauss(){return Math.sqrt(-2*Math.log(rnd()))*Math.cos(2*Math.PI*rnd())}
function direction(d){let x=Array.from({length:d},gauss),n=Math.hypot(...x);return x.map(v=>v/n)}
function d2(a,b){let s=0;for(let j=0;j<a.length;j++)s+=(a[j]-b[j])**2;return s}
function Phi(x){let sg=x<0?-1:1,z=Math.abs(x)/Math.sqrt(2),t=1/(1+.3275911*z);let erf=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-z*z);return .5*(1+sg*erf)}
function recall(sigma){let n=4000,L=12,dx=2*L/n,acc=0;for(let i=0;i<=n;i++){let z=-L+i*dx,p=1/(Phi(-z)+Math.exp(sigma*z+sigma*sigma/2)*Phi(z+sigma)),v=Math.exp(-z*z/2)/Math.sqrt(2*Math.PI)*p;acc+=v*(i===0||i===n?1:i%2?4:2)}return acc*dx/3}
for(let d of [16,64,256])for(let a of [.5,1,2]){let M=48,N=250,h=a/d,oldHit=0,ties=0,edgeChange=0,edgeCount=0,logMean=0,log2=0,beta=0,R2=2;
for(let rep=0;rep<N;rep++){let phase=Array.from({length:d},()=>rnd()-.5),T=0,P=[],Q=[],scores=[];for(let i=0;i<M;i++){T+=-Math.log(rnd());let r=T**(1/d),x=direction(d).map(v=>v*r),grid=x.map((v,j)=>Math.round(v/h+phase[j])),s=grid.reduce((s,j)=>s+j*j,0);if(i===0){let lr=d*(Math.log(h*Math.sqrt(s))-Math.log(r));if(Number.isFinite(lr)){logMean+=lr;log2+=lr*lr}}if(i<5){P.push(x);Q.push(grid.map(v=>v*h))}scores.push({i,s,t:rnd()})}
scores.sort((a,b)=>a.s-b.s||a.t-b.t);if(scores[0].i===0)oldHit++;if(scores[0].s===scores[1].s)ties++;for(let i=0;i<5;i++)for(let j=0;j<i;j++){let f=d2(P[i],P[j])<R2,g=d2(Q[i],Q[j])<R2;edgeCount++;if(f!==g)edgeChange++}
}out.synthetic.push({d,a,N,oldCandidateCutoff:M,nearestRetentionWithinTruncation:oldHit/N,limit:recall(a/Math.sqrt(6)),quantizedNearestTies:ties,criticalRadiusProxyEdgeDifference:edgeChange/edgeCount,logVolumeNoiseMean:logMean/N,logVolumeNoiseSecond:log2/N,theoryLogMean:a*a/12,theoryLogVariance:a*a/6})
}
console.log(JSON.stringify(out,null,2));

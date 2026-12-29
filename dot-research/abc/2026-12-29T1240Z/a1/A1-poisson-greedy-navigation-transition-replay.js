// Exact rational algebra/replay; no floating-point Gaussian probabilities estimated.
"use strict";
let gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
class Q{constructor(n=0n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d};let g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(y){y=q(y);return new Q(this.n*y.d+y.n*this.d,this.d*y.d)} sub(y){y=q(y);return new Q(this.n*y.d-y.n*this.d,this.d*y.d)} mul(y){y=q(y);return new Q(this.n*y.n,this.d*y.d)} div(y){y=q(y);return new Q(this.n*y.d,this.d*y.n)} neg(){return new Q(-this.n,this.d)} abs(){return this.n<0n?this.neg():this} pow(k){return new Q(this.n**BigInt(k),this.d**BigInt(k))} cmp(y){y=q(y);let z=this.n*y.d-y.n*this.d;return z<0n?-1:z>0n?1:0} eq(y){return this.cmp(y)==0} str(){return this.d==1n?String(this.n):this.n+"/"+this.d}}
const q=x=>x instanceof Q?x:new Q(x), z=q(0), one=q(1), sum=xs=>xs.reduce((a,b)=>a.add(b),z), prod=xs=>xs.reduce((a,b)=>a.mul(b),one), assert=(b,m)=>{if(!b)throw Error(m)}

const min=(a,b)=>a.cmp(b)<=0?a:b,max=(a,b)=>a.cmp(b)>=0?a:b,positive=a=>max(a,z);
function M2(c,z2){if(c.eq(0))return min(one,z2);let h=one.add(c.pow(2)).sub(z2).div(c.mul(2)),ts=[z,c,h];return max(z,ts.map(t=>min(one.sub(t.pow(2)),z2.sub(t.sub(c).pow(2)))).reduce(max))}
function analyticM2(c,z2){let c2=c.pow(2);if(z2.cmp(one.add(c2))>=0)return one;if(c2.add(z2).cmp(1)<=0)return z2;let t=one.add(c2).sub(z2).div(c.mul(2));return positive(one.sub(t.pow(2)))}
let out={exactLensMaxChecks:0,exactInverseChecks:0,exactCriticalChecks:0,exactLensVolumeChecks:0,enumeratedGraphMasks:0,exactRankPatternWeights:0,exactNoMinProducts:0,finiteRankSimulation:[]};
for(let i=1;i<=30;i++)for(let j=1;j<=30;j++){let c=new Q(i,7),z2=new Q(j*j,49);assert(M2(c,z2).eq(analyticM2(c,z2)),"lens piece formula");out.exactLensMaxChecks++}
for(let [M,S,H] of [[3,4,5],[4,3,5],[5,12,13],[12,5,13],[8,15,17],[15,8,17],[7,24,25],[24,7,25],[20,21,29],[21,20,29]]){let m=new Q(M,H),s=new Q(S,H),crit=m.cmp(s)<=0?m:one.div(s.mul(2));assert(m.pow(2).add(s.pow(2)).eq(1),"unit Pyth");
 for(let i=1;i<=60;i++){let c=new Q(i,13),z2=m.pow(2).add(positive(c.sub(s)).pow(2)),step=min(m.pow(2).div(5),new Q(1,100));assert(M2(c,z2).eq(m.pow(2))&&M2(c,z2.sub(step)).cmp(m.pow(2))<0&&M2(c,z2.add(step)).cmp(m.pow(2))>0,"inverse lens threshold");out.exactInverseChecks+=3;assert((z2.cmp(c.pow(2))<0)===(c.cmp(crit)>0),"critical c test");out.exactCriticalChecks++}}
// Independent exact cross-sectional integration for odd dimension (d-1 even).
function mulPoly(a,b){let c=Array(a.length+b.length-1).fill(z);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=c[i+j].add(a[i].mul(b[j]));return c}
function polyPow(p,m){let a=[one];for(let i=0;i<m;i++)a=mulPoly(a,p);return a}
function integrate(p,a,b){return sum(p.map((v,i)=>v.div(i+1).mul(b.pow(i+1).sub(a.pow(i+1)))))}
function volLens(c,r,d){let a=max(q(-1),c.sub(r)),b=min(one,c.add(r));if(a.cmp(b)>=0)return z;let h=one.add(c.pow(2)).sub(r.pow(2)).div(c.mul(2)),ts=[a,b];if(h.cmp(a)>0&&h.cmp(b)<0)ts.splice(1,0,h);let p=[one,z,q(-1)],qpoly=[r.pow(2).sub(c.pow(2)),c.mul(2),q(-1)],m=(d-1)/2,S=z;
for(let i=1;i<ts.length;i++){let x=ts[i-1].add(ts[i]).div(2),first=one.sub(x.pow(2)),other=r.pow(2).sub(x.sub(c).pow(2));S=S.add(integrate(polyPow(first.cmp(other)<=0?p:qpoly,m),ts[i-1],ts[i]))}
return S.div(integrate(polyPow(p,m),q(-1),one))}
for(let d of [1,3,5,7])for(let i=1;i<=12;i++){let c=new Q(i,5),prev=z;for(let j=1;j<=15;j++){let r=new Q(j,5),v=volLens(c,r,d);assert(v.cmp(0)>=0&&v.cmp(1)<=0&&v.cmp(prev)>=0,"lens volume/order");if(c.cmp(one.add(r))>=0)assert(v.eq(0),"disjoint");if(r.cmp(one.add(c))>=0)assert(v.eq(1),"containment");prev=v;out.exactLensVolumeChecks++}}
// Exact finite rank-local-minimum distribution G(m,p) vs independent indicators.
// Standalone enumeration by edge mask, weighted with numerator products for rational p.
for(let m=2;m<=6;m++){let E=[];for(let j=1;j<m;j++)for(let i=0;i<j;i++)E.push([i,j]);let L=E.length;
 for(let [P,Den] of [[1,2],[1,3],[2,3]]){let hist=Array(1<<(m-1)).fill(0n),P0=BigInt(P),Q0=BigInt(Den),total=0n,powP=Array.from({length:L+1},(_,i)=>P0**BigInt(i)),powF=Array.from({length:L+1},(_,i)=>(Q0-P0)**BigInt(i));
 for(let mask=0;mask<(1<<L);mask++){let found=0,k=0;for(let e=0;e<L;e++)if(mask>>e&1){found|=1<<(E[e][1]-1);k++}let loc=((1<<(m-1))-1)^found;let w=powP[k]*powF[L-k];hist[loc]+=w;total+=w;out.enumeratedGraphMasks++}
 assert(total===Q0**BigInt(L),"total graph weight");let p=new Q(P,Den);
 for(let mask=0;mask<hist.length;mask++){let v=one;for(let j=1;j<m;j++){let u=one.sub(p).pow(j);v=v.mul(mask>>(j-1)&1?u:one.sub(u))}assert(v.eq(new Q(hist[mask],total)),"independent local rank pattern");out.exactRankPatternWeights++}
 assert(new Q(hist[0],total).eq(prod(Array.from({length:m-1},(_,j)=>one.sub(one.sub(p).pow(j+1))))),"no extra minima product");out.exactNoMinProducts++
 }}
// Floating synthetic critical-window finite nearest ranks only, deterministic radius proxy R.
// Actual kNN-radius sandwich and high-dimensional graph convergence are analytical.
let seed=38111;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed+.5)/4294967296}function gauss(){return Math.sqrt(-2*Math.log(rnd()))*Math.cos(2*Math.PI*rnd())}
function unit(d){let a=Array.from({length:d},gauss),r=Math.hypot(...a);return a.map(x=>x/r)}
function dotF(a,b){let s=0;for(let i=0;i<a.length;i++)s+=a[i]*b[i];return s}
function Phi(x){let s=x<0?-1:1,z=Math.abs(x)/Math.sqrt(2),t=1/(1+.3275911*z);let erf=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-z*z);return .5*(1+s*erf)}
for(let d of [16,64,256,1024])for(let beta of [-.7,0,.7]){let N=1500,M=5,R2=2*Math.exp(2*beta/Math.sqrt(d)),p=Phi(2*beta),sumE=0,zero=0,rank2=0,local=Array(M).fill(0);
for(let rep=0;rep<N;rep++){let U=Array.from({length:M},()=>unit(d)),rs=[],T=0;for(let j=0;j<M;j++){T+=-Math.log(rnd());rs.push(T**(1/d))}let nlocal=0;
for(let j=0;j<M;j++){let found=false;for(let i=0;i<j;i++){let D2=rs[i]*rs[i]+rs[j]*rs[j]-2*rs[i]*rs[j]*dotF(U[i],U[j]);if(D2<R2){sumE++;found=true;if(i===0&&j===1)rank2++}}if(!found){local[j]++;nlocal++}}if(nlocal===1)zero++}
let targetNo=1;for(let j=1;j<M;j++)targetNo*=1-(1-p)**j;out.finiteRankSimulation.push({d,beta,N,M,edgeMean:sumE/(N*M*(M-1)/2),rank2Connected:rank2/N,targetP:p,zeroExtraMinima:zero/N,targetNoExtra:targetNo,localRankMeans:local.map(v=>v/N)})
}
console.log(JSON.stringify(out,null,2));

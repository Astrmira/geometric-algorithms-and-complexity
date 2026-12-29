// Exact rational algebra/replay; no floating-point Gaussian probabilities estimated.
"use strict";
let gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
class Q{constructor(n=0n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d};let g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(y){y=q(y);return new Q(this.n*y.d+y.n*this.d,this.d*y.d)} sub(y){y=q(y);return new Q(this.n*y.d-y.n*this.d,this.d*y.d)} mul(y){y=q(y);return new Q(this.n*y.n,this.d*y.d)} div(y){y=q(y);return new Q(this.n*y.d,this.d*y.n)} neg(){return new Q(-this.n,this.d)} abs(){return this.n<0n?this.neg():this} pow(k){return new Q(this.n**BigInt(k),this.d**BigInt(k))} cmp(y){y=q(y);let z=this.n*y.d-y.n*this.d;return z<0n?-1:z>0n?1:0} eq(y){return this.cmp(y)==0} str(){return this.d==1n?String(this.n):this.n+"/"+this.d}}
const q=x=>x instanceof Q?x:new Q(x), z=q(0), one=q(1), sum=xs=>xs.reduce((a,b)=>a.add(b),z), prod=xs=>xs.reduce((a,b)=>a.mul(b),one), assert=(b,m)=>{if(!b)throw Error(m)}

const fac=n=>{let a=1n;for(let i=2n;i<=BigInt(n);i++)a*=i;return a},choose=(n,k)=>fac(n)/(fac(k)*fac(n-k));
function oddFact(m){let a=1n;for(let i=1;i<=m;i++)a*=BigInt(2*i-1);return a}
let out={weightBanks:0,weightedSphereMomentChecks:0,weightedLatticeCounts:[],independentTinyCounts:0,overlapSynthetic:[]};
function weights(d,t){let a=Array.from({length:d},(_,i)=>q(t===0?1:t===1?i+1:1+i%2));let S=sum(a);return a.map(x=>x.div(S))}
function weightedGaussianMoment(w,M){let moments=Array(M+1).fill(z);moments[0]=one;for(let a of w){let B=[];for(let m=0;m<=M;m++){let v=z;for(let j=0;j<=m;j++)v=v.add(moments[m-j].mul(a.pow(j)).mul(oddFact(j)).mul(choose(m,j)));B.push(v)}moments=B}return moments}
for(let d of [2,3,4,8,16,32,64,128])for(let shape=0;shape<3;shape++){let w=weights(d,shape),G=weightedGaussianMoment(w,6),q2=sum(w.map(a=>a.pow(2)));
 assert(G[1].eq(1)&&G[2].eq(one.add(q2.mul(2))),"weighted Gaussian moments");let den=1n;for(let m=0;m<=6;m++){if(m)den*=BigInt(d+2*(m-1));let sph=G[m].mul(new Q(BigInt(d)**BigInt(m),den));assert(sph.cmp(G[m])<=0,"Gaussian mgf term domination");if(m===2)assert(sph.eq(q(d).div(d+2).mul(one.add(q2.mul(2)))),"sphere weighted second");out.weightedSphereMomentChecks++}out.weightBanks++}
function count(t,Q){let dp=Array(Q+1).fill(0n);dp[0]=1n;for(let a of t){let tmp=dp.slice();for(let m=1;a*m*m<=Q;m++){let sq=a*m*m;for(let s=sq;s<=Q;s++)if(dp[s-sq])tmp[s]+=2n*dp[s-sq]}dp=tmp}return dp.reduce((a,b)=>a+b,0n)}
function brute(t,Q){let n=0;function f(i,s){if(i===t.length){n++;return}for(let m=-Math.floor(Math.sqrt((Q-s)/t[i]));s+t[i]*m*m<=Q;m++)f(i+1,s+t[i]*m*m)}f(0,0);return BigInt(n)}
for(let d of [2,4,8,16,32,48,64])for(let a of [.5,1,2]){let t=Array.from({length:d},(_,i)=>1+i%2),S=t.reduce((x,y)=>x+y,0),Q=Math.floor((S*d)/(12*a*a)),N=count(t,Q);if(d<=4){assert(N===brute(t,Q),"independent weighted lattice");out.independentTinyCounts++}
 let cellLog=t.reduce((s,j)=>s+.5*Math.log(12*a*a*j/(d*S)),0),fact=1;for(let i=1;i<=d/2;i++)fact*=i;let v=Math.PI**(d/2)/fact;out.weightedLatticeCounts.push({d,a,Q,N:N.toString(),countVolumeRatio:Number(N)*Math.exp(cellLog)/v})}
let seed=1397101;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed+.5)/4294967296}function gauss(){return Math.sqrt(-2*Math.log(rnd()))*Math.cos(2*Math.PI*rnd())}
function sphere(d){let v=Array.from({length:d},gauss),s=Math.hypot(...v);return v.map(x=>x/s)}
function dot(a,b){let s=0;for(let j=0;j<a.length;j++)s+=a[j]*b[j];return s}
function Phi(x){let s=x<0?-1:1,z=Math.abs(x)/Math.sqrt(2),t=1/(1+.3275911*z);let erf=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-z*z);return .5*(1+s*erf)}
for(let d of [8,32,128,256])for(let shape of [1,2])for(let a of [.5,1,2]){let ws=weights(d,shape).map(x=>Number(x.n)/Number(x.d)),h=ws.map(w=>Math.sqrt(12*a*a*w/d)),N=3000,sum1=0,sum2=0,prod=0,rad2=0,radCross=0,err2=0;
for(let rep=0;rep<N;rep++){let phase=Array.from({length:d},()=>rnd()-.5),I=[],scores=[];for(let j=0;j<2;j++){let r=rnd()**(1/d),x=sphere(d).map(v=>r*v),y=x.map((v,l)=>h[l]*Math.round(v/h[l]+phase[l])),e=y.map((v,l)=>v-x[l]),s=d*dot(x,e);scores.push(s);I.push(dot(y,y)<=1?1:0);if(j===0){rad2+=s*s;err2+=d*dot(e,e)}}sum1+=I[0];sum2+=I[1];prod+=I[0]*I[1];radCross+=scores[0]*scores[1]}
out.overlapSynthetic.push({d,shape,a,N,retention1:sum1/N,retention2:sum2/N,pairedCovariance:prod/N-sum1*sum2/(N*N),targetRetention:2*Phi(-a/Math.sqrt(2)),radialSecond:rad2/N,radialCross:radCross/N,sqErrorDrift:err2/N,theory:2*a*a})
}
console.log(JSON.stringify(out,null,2));

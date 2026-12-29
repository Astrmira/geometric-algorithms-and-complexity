// Exact rational algebra/replay; no floating-point Gaussian probabilities estimated.
"use strict";
let gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
class Q{constructor(n=0n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d};let g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(y){y=q(y);return new Q(this.n*y.d+y.n*this.d,this.d*y.d)} sub(y){y=q(y);return new Q(this.n*y.d-y.n*this.d,this.d*y.d)} mul(y){y=q(y);return new Q(this.n*y.n,this.d*y.d)} div(y){y=q(y);return new Q(this.n*y.d,this.d*y.n)} neg(){return new Q(-this.n,this.d)} abs(){return this.n<0n?this.neg():this} pow(k){return new Q(this.n**BigInt(k),this.d**BigInt(k))} cmp(y){y=q(y);let z=this.n*y.d-y.n*this.d;return z<0n?-1:z>0n?1:0} eq(y){return this.cmp(y)==0} str(){return this.d==1n?String(this.n):this.n+"/"+this.d}}
const q=x=>x instanceof Q?x:new Q(x), z=q(0), one=q(1), sum=xs=>xs.reduce((a,b)=>a.add(b),z), prod=xs=>xs.reduce((a,b)=>a.mul(b),one), assert=(b,m)=>{if(!b)throw Error(m)}

function fac(n){let a=1n;for(let i=2n;i<=BigInt(n);i++)a*=i;return a}
let out={rationalMultiplierBanks:0,independentOccupationChecks:0,exactRecall1Checks:0,monotoneRankControls:0,examples:[],gaussianNumeric:[]};
const min=(a,b)=>a.cmp(b)<=0?a:b;
function finiteSum(L,A,B,C){let rate=A.add(B).add(C),s=z;for(let i=0;i<L;i++)for(let j=0;j<L-i;j++)for(let k=0;k<L-i;k++){let n=i+j+k,v=C.pow(i).mul(A.pow(j)).mul(B.pow(k)).mul(fac(n)).div(fac(i)*fac(j)*fac(k)).div(rate.pow(n+1));s=s.add(v)}return s}
function occ(L,A,B,C){let rate=A.add(B).add(C),D=Array.from({length:L+1},()=>Array(L+1).fill(z));for(let i=L-1;i>=0;i--)for(let j=L-1;j>=0;j--)D[i][j]=one.add(A.mul(D[i+1][j])).add(B.mul(D[i][j+1])).add(C.mul(D[i+1][j+1])).div(rate);return D[0][0]}
for(let rep=1;rep<=24;rep++){let n=2+rep%4,W=Array.from({length:n},(_,j)=>new Q(1+((rep*7+j*11)%17),1+((rep+j*3)%7))),P=Array.from({length:n},(_,j)=>q(1+(rep+j*5)%11));let S=sum(P);P=P.map(p=>p.div(S));let scale=sum(P.map((p,j)=>p.div(W[j])));W=W.map(w=>w.mul(scale));assert(sum(P.map((p,j)=>p.div(W[j]))).eq(1),"rate preserved");
 let recall1=z;
 for(let L=1;L<=9;L++){let overlap=z;for(let i=0;i<n;i++){let w=W[i],C=sum(P.map((p,j)=>p.mul(min(one,w.div(W[j]))))),A=one.sub(C),B=w.sub(C);assert(A.cmp(0)>=0&&B.cmp(0)>=0,"nonnegative split rates");let v=finiteSum(L,A,B,C),u=occ(L,A,B,C);assert(v.eq(u),"independent time-to-boundary occupation recurrence");out.independentOccupationChecks++;if(L===1){assert(v.eq(one.div(one.add(w).sub(C))),"nearest label retention");out.exactRecall1Checks++}overlap=overlap.add(P[i].mul(v))}
 let R=overlap.div(L);assert(R.cmp(0)>0&&R.cmp(1)<=0,"recall bounded");if(L===1)recall1=R;if(rep===1||rep===11)out.examples.push({rep,L,recall:R.str()})
 }out.rationalMultiplierBanks++;
}
let seed=181818;function rndI(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
for(let n=2;n<=12;n++)for(let rep=0;rep<25;rep++){let times=Array.from({length:n},(_,i)=>q(2*i+1)),marks=times.map(()=>rndI(9)-4);for(let L=1;L<n;L++){let old=-1;for(let b of [1,2,3,5,8]){let T=times.map((t,i)=>({i,s:t.mul(marks[i]>=0?q(b).pow(marks[i]):one.div(q(b).pow(-marks[i])))}));T.sort((x,y)=>x.s.cmp(y.s)||x.i-y.i);let D=T.slice(0,L).filter(j=>j.i>=L).length;assert(D>=old,"monotone overlap vs noise amplitude");old=D;out.monotoneRankControls++}}}
// Numerical one-dimensional quadrature and independent Monte Carlo nearest-label
// retention in the limiting marked PPP over W, not a real-corpus simulation.
function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed+.5)/4294967296}function gauss(){return Math.sqrt(-2*Math.log(rnd()))*Math.cos(2*Math.PI*rnd())}
function Phi(x){let sign=x<0?-1:1,t0=Math.abs(x)/Math.sqrt(2),t=1/(1+.3275911*t0),erf=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-t0*t0);return .5*(1+sign*erf)}
const phi=x=>Math.exp(-x*x/2)/Math.sqrt(2*Math.PI);
function retentionFactor(s,Z){return 1/(Phi(-Z)+Math.exp(s*Z+s*s/2)*Phi(Z+s))}
function numeric(s){let n=10000,L=14,dx=2*L/n,acc=0;for(let i=0;i<=n;i++){let x=-L+i*dx,v=phi(x)*retentionFactor(s,x);acc+=v*(i===0||i===n?1:i%2?4:2)}return acc*dx/3}
for(let sigma of [.01,.03,.1,.5,1,2,4,8]){let n=24000,m=0,m2=0,yes=0;
for(let i=0;i<n;i++){let Z=gauss(),p=retentionFactor(sigma,Z);m+=p;m2+=p*p;if(rnd()<p)yes++}let v=numeric(sigma);out.gaussianNumeric.push({sigma,quadrature:v,conditionalExpectationMC:m/n,SE:Math.sqrt(Math.max(0,m2/n-(m/n)**2)/n),rank1BernoulliSimulation:yes/n,smallSigmaLossRatio:(1-v)/sigma,largeSigmaAsymptotic:Math.PI*phi(sigma/2)/sigma})}
console.log(JSON.stringify(out,null,2));

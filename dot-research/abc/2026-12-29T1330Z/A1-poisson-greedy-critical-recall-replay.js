// Exact rational algebra/replay; no floating-point Gaussian probabilities estimated.
"use strict";
let gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
class Q{constructor(n=0n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d};let g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(y){y=q(y);return new Q(this.n*y.d+y.n*this.d,this.d*y.d)} sub(y){y=q(y);return new Q(this.n*y.d-y.n*this.d,this.d*y.d)} mul(y){y=q(y);return new Q(this.n*y.n,this.d*y.d)} div(y){y=q(y);return new Q(this.n*y.d,this.d*y.n)} neg(){return new Q(-this.n,this.d)} abs(){return this.n<0n?this.neg():this} pow(k){return new Q(this.n**BigInt(k),this.d**BigInt(k))} cmp(y){y=q(y);let z=this.n*y.d-y.n*this.d;return z<0n?-1:z>0n?1:0} eq(y){return this.cmp(y)==0} str(){return this.d==1n?String(this.n):this.n+"/"+this.d}}
const q=x=>x instanceof Q?x:new Q(x), z=q(0), one=q(1), sum=xs=>xs.reduce((a,b)=>a.add(b),z), prod=xs=>xs.reduce((a,b)=>a.mul(b),one), assert=(b,m)=>{if(!b)throw Error(m)}

function perm(a,f){if(a.length===0){f([]);return}for(let i=0;i<a.length;i++)perm(a.slice(0,i).concat(a.slice(i+1)),p=>f([a[i],...p]))}
function addMap(M,k,v){M.set(k,(M.get(k)||z).add(v))}
function ranks(M,p,pb){let q0=one.sub(p),qb=one.sub(pb),D=[null];for(let j=1;j<=M;j++){let x=new Map();addMap(x,j,q0.pow(j-1));for(let i=1;i<j;i++)for(let [r,v] of D[i])addMap(x,r,p.mul(q0.pow(i-1)).mul(v));D.push(x)}let T=new Map;addMap(T,0,qb.pow(M));for(let i=1;i<=M;i++)for(let [r,v] of D[i])addMap(T,r,pb.mul(qb.pow(i-1)).mul(v));return T}
let out={sharedEdgeMasks:0,permutationsChecked:0,finiteRankMarginalChecks:0,oldNearestRecallChecks:0,rationalGeomMixtureChecks:0,examples:[],numeric:[]};
for(let M of [3,4,5])for(let [pn,pd,bn,bd] of [[1,2,1,3],[2,3,1,2]]){let p=new Q(pn,pd),pb=new Q(bn,bd),T=ranks(M,p,pb),E=[];for(let i=0;i<M;i++)for(let j=i+1;j<M;j++)E.push([i,j]);let nE=E.length,idx=new Map(E.map(([i,j],e)=>[i+":"+j,e]));for(let i=0;i<M;i++)idx.set(i+":"+M,nE+i);
 let order=Array.from({length:M},(_,i)=>i),perms=[];perm(order,q=>perms.push(q));
 // Precompute exact weight of every graph; separate internal and entry edge probabilities.
 let denom=BigInt(pd)**BigInt(nE)*BigInt(bd)**BigInt(M),W=[];
 for(let mask=0;mask<2**(nE+M);mask++){let a=0,b=0;for(let e=0;e<nE+M;e++)if(mask>>e&1){if(e<nE)a++;else b++}W.push(BigInt(pn)**BigInt(a)*BigInt(pd-pn)**BigInt(nE-a)*BigInt(bn)**BigInt(b)*BigInt(bd-bn)**BigInt(M-b));out.sharedEdgeMasks++}
 function terminal(mask,o){let j=M;while(true){let r=o.indexOf(j);if(j===M)r=M;let v=j;for(let a=0;a<r;a++){let i=o[a],key=Math.min(i,j)+":"+Math.max(i,j);if(mask>>idx.get(key)&1){v=i;break}}if(v===j)return j;j=v}}
 let old=W.map((_,mask)=>terminal(mask,order));
 for(let o of perms){let hist=Array(M+1).fill(0n),match=0n,oldTrue=0n;
  for(let mask=0;mask<W.length;mask++){let z=terminal(mask,o),r=z===M?0:o.indexOf(z)+1;hist[r]+=W[mask];if(z===old[mask])match+=W[mask];if(z===0)oldTrue+=W[mask]}
  for(let r=0;r<=M;r++){assert(new Q(hist[r],denom).eq(T.get(r)||z),"same rank-law under shared edges and rank permutation");out.finiteRankMarginalChecks++}
  assert(new Q(oldTrue,denom).eq(T.get(o.indexOf(0)+1)),"old-nearest recall conditional rank");out.oldNearestRecallChecks++;out.permutationsChecked++;
  if(M===4&&o.join(",")==="1,0,2,3")out.examples.push({p:p.str(),pb:pb.str(),rankOrder:o,baselineLabelRetention:new Q(match,denom).str(),oldTrueNearestRecall:new Q(oldTrue,denom).str()})
 }
}
function fac(n){let a=1n;for(let i=2n;i<=BigInt(n);i++)a*=i;return a}
for(let rep=1;rep<=24;rep++){let n=2+rep%4,W=Array.from({length:n},(_,j)=>new Q(1+((rep*7+j*11)%17),1+((rep+j*3)%7))),P=Array.from({length:n},(_,j)=>q(1+(rep+j*5)%11));let S=sum(P);P=P.map(x=>x.div(S));let scale=sum(P.map((x,j)=>x.div(W[j])));W=W.map(w=>w.mul(scale));
 for(let w of W){let A=w.sub(sum(P.map((x,j)=>x.mul(w.div(W[j]).cmp(1)<0?w.div(W[j]):one)))),theta=one.div(one.add(A));for(let r=1;r<=12;r++){let integral=A.pow(r-1).mul(fac(r-1)).div(fac(r-1)).div(one.add(A).pow(r));assert(integral.eq(theta.mul(one.sub(theta).pow(r-1))),"geometric Poisson exponential mixing identity");out.rationalGeomMixtureChecks++}}
}
// Approximate analytic Gaussian integral and independent seeded rank-mixture Monte Carlo.
let seed=1247812;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed+.5)/4294967296}function gauss(){return Math.sqrt(-2*Math.log(rnd()))*Math.cos(2*Math.PI*rnd())}
function Phi(x){let s=x<0?-1:1,z=Math.abs(x)/Math.sqrt(2),t=1/(1+.3275911*z),erf=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-z*z);return .5*(1+s*erf)}const phi=x=>Math.exp(-x*x/2)/Math.sqrt(2*Math.PI);
function theta(s,Z){return 1/(Phi(-Z)+Math.exp(s*Z+s*s/2)*Phi(Z+s))}
function piranks(p,pb,M){let q=1-p,qb=1-pb;let D=new Float64Array(M);for(let r=1;r<=M;r++){let v=pb*qb**(r-1)*q**(r-1),prod=1;for(let j=r+1;j<=M;j++){v+=pb*qb**(j-1)*p*q**(2*r-2)*prod;prod*=1+p*q**(j-1)}D[r-1]=v;}return D}
function geom(p){if(p>=1)return 1;if(p<=0)return Infinity;return 1+Math.floor(Math.log(rnd())/Math.log1p(-p))}
for(let [beta,b] of [[0,0],[0,.7],[.7,0],[-.7,0]]){let p=Phi(2*beta),pb=Phi(2*beta-b),M=500,P=piranks(p,pb,M),base=P[0];
 for(let s of [0,.5,1,2,4]){let N=10000,yes=0;for(let i=0;i<N;i++){let oldRank=geom(theta(s,gauss())),j=geom(pb);while(j>1){let t=geom(p);if(t>=j)break;j=t}if(j===oldRank)yes++}
 let n=4000,h=24/n,acc=0,ret=0;for(let i=0;i<=n;i++){let z=-12+i*h,th=theta(s,z),v=0,qp=1;for(let r=0;r<M;r++){v+=P[r]*th*qp;qp*=1-th}let w=i===0||i===n?1:i%2?4:2;acc+=w*phi(z)*v;ret+=w*phi(z)*th}
 let recall=acc*h/3,oldRet=ret*h/3;out.numeric.push({beta,b,p,pb,sigma:s,baselineCriticalSuccess:base,nearestLabelRetention:oldRet,incorrectProduct:base*oldRet,recallIntegral:recall,simulation:yes/N,SE:Math.sqrt((yes/N)*(1-yes/N)/N)})
 }
}
console.log(JSON.stringify(out,null,2));

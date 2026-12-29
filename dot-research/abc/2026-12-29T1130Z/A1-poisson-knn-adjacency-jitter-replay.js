// Exact rational algebra/replay; no floating-point Gaussian probabilities estimated.
"use strict";
let gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
class Q{constructor(n=0n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d};let g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(y){y=q(y);return new Q(this.n*y.d+y.n*this.d,this.d*y.d)} sub(y){y=q(y);return new Q(this.n*y.d-y.n*this.d,this.d*y.d)} mul(y){y=q(y);return new Q(this.n*y.n,this.d*y.d)} div(y){y=q(y);return new Q(this.n*y.d,this.d*y.n)} neg(){return new Q(-this.n,this.d)} abs(){return this.n<0n?this.neg():this} pow(k){return new Q(this.n**BigInt(k),this.d**BigInt(k))} cmp(y){y=q(y);let z=this.n*y.d-y.n*this.d;return z<0n?-1:z>0n?1:0} eq(y){return this.cmp(y)==0} str(){return this.d==1n?String(this.n):this.n+"/"+this.d}}
const q=x=>x instanceof Q?x:new Q(x), z=q(0), one=q(1), sum=xs=>xs.reduce((a,b)=>a.add(b),z), prod=xs=>xs.reduce((a,b)=>a.mul(b),one), assert=(b,m)=>{if(!b)throw Error(m)}

let out={exactShellBanks:0,exactPairReversals:0,exactReplacementLower:0,exactExcludedOutsiders:0,simulationTraces:0,simulationPoints:0,simulationShellChecks:0,simulation:[]};
const dot=(a,b)=>sum(a.map((v,i)=>v.mul(b[i]))),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),sc=(a,c)=>a.map(v=>v.mul(c)),n2=a=>dot(a,a),axis=(d,j,sg=1)=>Array.from({length:d},(_,i)=>q(i===j?sg:0));
for(let d of [1,2,3,4])for(let k of [1,2,5,9])for(let m=1;m<=k;m++)for(let n of [1,2,5]){let R=q(10),delta=new Q(1,2),P=[],V=[],inner=[],outer=[],E=sc(axis(d,0),delta.div(32));
 for(let j=0;j<k-m;j++){let u=axis(d,j%d,j%2===0?1:-1),r=q(3).add(new Q(j,2));P.push(sc(u,r));V.push(u.map(()=>z))}
 for(let j=0;j<m;j++){let u=axis(d,j%d,j%2===0?1:-1),r=R.sub(delta.div(8).mul(new Q(m-1-j,m+1)));inner.push(P.length);P.push(sc(u,r));V.push(sc(u,delta.div(2)))}
 for(let j=0;j<n;j++){let u=axis(d,(j+1)%d,j%2===0?1:-1),r=R.add(delta.div(8).mul(new Q(j+1,n+1)));outer.push(P.length);P.push(sc(u,r));V.push(sc(u,delta.div(-2)))}
 for(let j=0;j<3;j++){let u=axis(d,j%d,j%2===0?1:-1),r=R.add(delta.mul(4)).add(new Q(j+1,8));P.push(sc(u,r));V.push(sc(u,delta.neg()))}
 let orig=P.map(n2),newD=P.map((p,j)=>n2(sub(add(p,V[j]),E))),old=P.map((_,i)=>i).sort((a,b)=>orig[a].cmp(orig[b])).slice(0,k),now=P.map((_,i)=>i).sort((a,b)=>newD[a].cmp(newD[b])).slice(0,k);
 assert(orig[old.at(-1)].eq(R.pow(2)),"old kth radius");for(let i of inner)for(let j of outer){assert(newD[i].cmp(newD[j])>0,"all qualifying cross pairs");out.exactPairReversals++}let lost=old.filter(i=>!now.includes(i)).length;assert(lost>=Math.min(m,n),"count lower");out.exactReplacementLower++;for(let j=k+n;j<P.length;j++){assert(!now.includes(j),"outside cutoff");out.exactExcludedOutsiders++}out.exactShellBanks++}
// Explicit reproducible synthetic Palm-PPP simulation. Rescale lambda*v_d=1.
// Ordered radial volume arrivals are sums of exponential variates.
// Generate until radius > R_k+4delta: all later labels are impossible to enter,
// since every relative distance changes by at most 2delta. Floating-point only.
let seed=83934191;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed+.5)/4294967296}
function gauss(){return Math.sqrt(-2*Math.log(rnd()))*Math.cos(2*Math.PI*rnd())}
function unit(d){if(d===1)return [rnd()<.5?-1:1];let a=Array.from({length:d},gauss),h=Math.hypot(...a);return a.map(v=>v/h)}
function ball(d,delta){let r=delta*rnd()**(1/d);return unit(d).map(x=>x*r)}
function point(d,r){return unit(d).map(x=>x*r)}
function dsq(a,b){let s=0;for(let i=0;i<a.length;i++)s+=(a[i]-b[i])**2;return s}
function trial(d,k,delta){let T=0,rad=[],P=[];
 for(let i=0;i<k;i++){T+=-Math.log(rnd());let r=T**(1/d);rad.push(r);P.push(point(d,r))}
 let cutoff=rad.at(-1)+4*delta;while(true){T+=-Math.log(rnd());let r=T**(1/d);if(r>cutoff)break;rad.push(r);P.push(point(d,r));if(P.length>1e6)throw Error("simulation cap")}
 let J=ball(d,delta),A=P.map((p,i)=>({i,d:dsq(p.map((x,j)=>x+0),Array(d).fill(0)),newd:0}));for(let i=0;i<P.length;i++){let v=ball(d,delta);A[i].newd=dsq(P[i].map((x,j)=>x+v[j]),J)}
 A.sort((a,b)=>a.newd-b.newd);let newK=A.slice(0,k),lost=newK.filter(a=>a.i>=k).length,shell=P.length-k;assert(lost<=Math.min(k,shell),"shell bound trial");for(let a of newK)assert(rad[a.i]<=cutoff+1e-10,"cutoff");out.simulationShellChecks++;
 // direct distance check of new kth radius bound (allow roundoff)
 assert(Math.sqrt(newK.at(-1).newd)<=rad[k-1]+2*delta+1e-10,"radius movement");
 return {lost,shell,pointCount:P.length}
}
for(let d of [1,2,3])for(let k of [1,4,16,64]){let levels=[.03,.15,.5,1,2,k/2].filter((v,i,a)=>a.indexOf(v)===i&&v/k<=2);
 for(let x of levels){let delta=x/(k**(1-1/d)),trials=180,any=0,loss=0,shell=0,points=0;for(let j=0;j<trials;j++){let r=trial(d,k,delta);if(r.lost)any++;loss+=r.lost;shell+=r.shell;points+=r.pointCount}
 out.simulation.push({d,k,xScaled:x,deltaOverTypicalRadius:x/k,trials,changed: any,meanReplacements:loss/trials,meanOutsiderShell:shell/trials,normalizedProbability:any/trials/Math.min(1,x),normalizedMeanLoss:(loss/trials)/Math.min(k,x)});out.simulationTraces+=trials;out.simulationPoints+=points;
 }
}
console.log(JSON.stringify(out,null,2));

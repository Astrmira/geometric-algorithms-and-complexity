// Exact rational algebra/replay; no floating-point Gaussian probabilities estimated.
"use strict";
let gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
class Q{constructor(n=0n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d};let g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(y){y=q(y);return new Q(this.n*y.d+y.n*this.d,this.d*y.d)} sub(y){y=q(y);return new Q(this.n*y.d-y.n*this.d,this.d*y.d)} mul(y){y=q(y);return new Q(this.n*y.n,this.d*y.d)} div(y){y=q(y);return new Q(this.n*y.d,this.d*y.n)} neg(){return new Q(-this.n,this.d)} abs(){return this.n<0n?this.neg():this} pow(k){return new Q(this.n**BigInt(k),this.d**BigInt(k))} cmp(y){y=q(y);let z=this.n*y.d-y.n*this.d;return z<0n?-1:z>0n?1:0} eq(y){return this.cmp(y)==0} str(){return this.d==1n?String(this.n):this.n+"/"+this.d}}
const q=x=>x instanceof Q?x:new Q(x), z=q(0), one=q(1), sum=xs=>xs.reduce((a,b)=>a.add(b),z), prod=xs=>xs.reduce((a,b)=>a.mul(b),one), assert=(b,m)=>{if(!b)throw Error(m)}

function add(a,b){return a.map((v,i)=>v.add(b[i]))}function sub(a,b){return a.map((v,i)=>v.sub(b[i]))}function sc(a,s){return a.map(v=>v.mul(s))}function neg(a){return sc(a,-1)}function dot(a,b){return sum(a.map((v,i)=>v.mul(b[i])))}function cross(a,b){return a[0].mul(b[1]).sub(a[1].mul(b[0]))}function key(a){return a.map(x=>x.str()).join(",")}function abs(v){return v.abs()}
const origin=[z,z], vec=(a,b)=>[q(a),q(b)];
function area(P){let A=z;for(let i=0;i<P.length;i++)A=A.add(cross(P[i],P[(i+1)%P.length]));return A.div(2)}
function linInt(P,n){let v=z;for(let i=0;i<P.length;i++){let a=P[i],b=P[(i+1)%P.length];v=v.add(cross(a,b).mul(dot(n,add(a,b))).div(6))}return v}
function clip(P,n){let ret=[];for(let i=0;i<P.length;i++){let a=P[i],b=P[(i+1)%P.length],l=dot(n,a),r=dot(n,b);if(l.cmp(0)>=0)ret.push(a);if(l.cmp(0)*r.cmp(0)<0)ret.push(add(a,sc(sub(b,a),l.div(l.sub(r)))))}return ret.filter((a,i,x)=>i===0||key(x[i-1])!==key(a))}
function fn(A,p){return sum(A.map(a=>abs(dot(a,p))))}
function intF(A,P){return sum(A.map(a=>linInt(clip(P,a),a).add(linInt(clip(P,neg(a)),neg(a)))))}

let out={exactNestedBoundChecks:0,exactD1OverlapChecks:0,exactD1Examples:[],simulation:[]};
function perm(a,f){if(a.length===0){f([]);return}for(let i=0;i<a.length;i++)perm(a.slice(0,i).concat(a.slice(i+1)),b=>f([a[i],...b]))}
for(let n=1;n<=6;n++){let original=Array.from({length:n},(_,i)=>i);perm(original,order=>{
for(let k=1;k<=n;k++){let exactK=original.slice(0,k),quantK=order.slice(0,k),C=exactK.filter(j=>quantK.includes(j)).length;
for(let na=0;na<=n;na++)for(let nb=0;nb<=n;nb++){let A=original.slice(0,na),B=order.slice(0,nb),c=A.filter(j=>B.includes(j)).length;assert(Math.abs(C-c)<=Math.abs(na-k)+Math.abs(nb-k),"nested difference intersection");out.exactNestedBoundChecks++}
}
})}
// Independent exact 1D overlap average via clipping the (V,J) square.
function affineClip(P,n,b){let ret=[];for(let i=0;i<P.length;i++){let a=P[i],c=P[(i+1)%P.length],l=dot(n,a).add(b),r=dot(n,c).add(b);if(l.cmp(0)>=0)ret.push(a);if(l.cmp(0)*r.cmp(0)<0)ret.push(add(a,sc(sub(c,a),l.div(l.sub(r)))))}return ret}
let sq=[vec(-1,-1),vec(1,-1),vec(1,1),vec(-1,1)];
for(let i=1;i<=40;i++){let a=new Q(i,10),D=vec(1,-1),limit=q(2).div(a),ans=z;for(let sg of [1,-1]){let n=sc(D,sg),P=affineClip(affineClip(sq,n,z),neg(n),limit);ans=ans.add(area(P).sub(linInt(P,n).mul(a).div(2)))}ans=ans.div(4);
let formula=a.cmp(1)<=0?one.sub(a.div(3)):one.div(a).sub(one.div(a.pow(2).mul(3)));assert(ans.eq(formula),"1D independent overlap integral");out.exactD1OverlapChecks++;if(i%5===0)out.exactD1Examples.push({alpha:a.str(),retention:formula.str()})}
// Direct conditional unit-ball overlap probes. Fixed s=||J|| (0 or 1).
let seed=96375317;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed+.5)/4294967296}function gauss(){return Math.sqrt(-2*Math.log(rnd()))*Math.cos(2*Math.PI*rnd())}
function sphereFirst(d){if(d===1)return rnd()<.5?-1:1;let x=gauss(),s=x*x;for(let j=1;j<d;j++){let t=gauss();s+=t*t}return x/Math.sqrt(s)}
function Phi(x){ // Abramowitz-Stegun approximate CDF, used only to display asymptotic target
 let s=x<0?-1:1,z=Math.abs(x)/Math.sqrt(2),t=1/(1+.3275911*z);let erf=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-z*z);return .5*(1+s*erf)
}
for(let d of [2,4,8,16,32,64,128,256])for(let a of [.2,.5,1,2,4])for(let s of [0,1]){let N=6000,alpha=a/Math.sqrt(d),hits=0;
for(let i=0;i<N;i++){let r=rnd()**(1/d),rv=rnd()**(1/d),t=s===0?0:sphereFirst(d),L=Math.sqrt(Math.max(0,rv*rv+s*s-2*rv*s*t)),z=sphereFirst(d);if(r*r+alpha*alpha*L*L+2*alpha*r*L*z<=1)hits++}
let mean=hits/N,limit=2*Phi(-a*Math.sqrt(1+s*s)/2);out.simulation.push({d,a,sourceNorm:s,trials:N,retention:mean,limit,absDiff:Math.abs(mean-limit),standardError:Math.sqrt(mean*(1-mean)/N)})
}
console.log(JSON.stringify(out,null,2));

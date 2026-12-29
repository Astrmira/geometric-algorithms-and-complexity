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

function affineClip(P,n,b){let ret=[];for(let i=0;i<P.length;i++){let a=P[i],c=P[(i+1)%P.length],l=dot(n,a).add(b),r=dot(n,c).add(b);if(l.cmp(0)>=0)ret.push(a);if(l.cmp(0)*r.cmp(0)<0)ret.push(add(a,sc(sub(c,a),l.div(l.sub(r)))))}return ret}
function min(a,b){return a.cmp(b)<=0?a:b}function max(a,b){return a.cmp(b)>=0?a:b}function positive(a){return max(a,z)}function fl(x){let a=x.n/x.d;if(x.n<0n&&x.n%x.d)a--;return Number(a)}function ceil(x){return -fl(x.neg())}
let out={phaseAreaChecks:0,phasePolygons:0,exactSmallGapConstants:{},bulkPhaseChecks:0,oscillationExamples:[],simulation:[]};
let box=[vec(0,new Q(-1,2)),vec(1,new Q(-1,2)),vec(1,new Q(1,2)),vec(0,new Q(1,2))];
function binClip(P,n,b,k){let c=affineClip(P,n,b.sub(k).add(new Q(1,2)));return affineClip(c,neg(n),q(k).add(new Q(1,2)).sub(b))}
for(let i=0;i<=120;i++){let s=new Q(i,40);
 for(let sg of [1,-1]){let a=z,cover=z;
 for(let k=-2;k<=3;k++)for(let j=-2;j<=7;j++){let P=binClip(binClip(box,vec(1,1),z,k),vec(1,sg),s,j),v=area(P);if(v.cmp(0)>0){cover=cover.add(v);out.phasePolygons++;if(j<k)a=a.add(v);else if(j===k)a=a.add(v.div(2))}}
 assert(cover.eq(1),"phase rectangle partition");let pred=sg===1?positive(one.sub(s)).div(2):positive(q(2).sub(s)).pow(2).div(8);assert(a.eq(pred),"exact shared rounding pair preference");out.phaseAreaChecks++
 }}
let same=new Q(1,4),opposite=new Q(1,3),avg=same.add(opposite).div(2);assert(avg.eq(new Q(7,24)),"shared first coefficient");out.exactSmallGapConstants={sameIntegral:same.str(),oppositeIntegral:opposite.str(),average:avg.str(),lambdaCoefficient:avg.mul(2).str(),iidScalarCoefficient:"11/24",ratio:avg.mul(2).div(new Q(11,24)).str()};
// Bulk exact overlap averaged over u∈[-a/2,a/2] using independent piecewise linear trapezoids.
function L(b,u){if(b.cmp(0)<=0)return z;return positive(min(one,b.sub(u)).sub(max(q(-1),b.neg().sub(u)))).div(2)}
function intOverlap(b,a){if(b.cmp(0)<=0)return z;let A=a.div(2),ts=[A.neg(),A,z];for(let x of [one.sub(b),b.sub(one),one.add(b),one.add(b).neg()])if(x.cmp(A.neg())>0&&x.cmp(A)<0)ts.push(x);ts.sort((x,y)=>x.cmp(y));ts=ts.filter((x,i)=>!i||!x.eq(ts[i-1]));
let S=z;for(let j=1;j<ts.length;j++)S=S.add(L(b,ts[j-1]).add(L(b,ts[j])).mul(ts[j].sub(ts[j-1])).div(2));return S.div(a)}
function calc(a){let m=Math.max(0,ceil(one.div(a).sub(new Q(1,2)))),outer=a.mul(q(m).add(new Q(1,2))),inner=m===0?z:outer.sub(a),tau=one.sub(inner).div(outer.sub(inner)),h=intOverlap(inner,a).mul(one.sub(tau)).add(intOverlap(outer,a).mul(tau)),loss=one.sub(h);
 assert(tau.cmp(0)>=0&&tau.cmp(1)<=0,"boundary fraction");if(a.cmp(1)<=0){let f=outer.sub(1).div(a),pred=f.mul(one.sub(f)).add(f.mul(positive(f.sub(new Q(1,2))).pow(2)).add(one.sub(f).mul(positive(new Q(1,2).sub(f)).pow(2))).div(2));assert(loss.eq(a.mul(pred)),"bulk sawtooth formula");assert(pred.cmp(new Q(1,8))>=0&&pred.cmp(new Q(1,4))<=0,"bulk coefficient bracket")}
 out.bulkPhaseChecks++;return {a:a.str(),m,tau:tau.str(),loss:loss.str(),slope:loss.div(a).str()}}
for(let i=1;i<=80;i++)calc(new Q(i,25));
for(let m of [2,5,10,50,100,500]){let e=calc(new Q(2,2*m+1)),f=calc(new Q(1,m));assert(e.slope==="1/8"&&f.slope==="1/4","oscillation subsequences");out.oscillationExamples.push([e,f])}
// Reproducible floating simulation of actual shared phase quantized d1 rank sets, rate radial volume 1 (lambda=1/2).
let seed=8647214;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed+.5)/4294967296}
function trial(k,h){let u=rnd()-.5,T=0,P=[];for(let i=0;i<k;i++){T+=-Math.log(rnd());P.push({id:i,r:T,x:(rnd()<.5?-1:1)*T,mark:rnd()})}let r=T;while(true){T+=-Math.log(rnd());if(T>r+2*h)break;P.push({id:P.length,r:T,x:(rnd()<.5?-1:1)*T,mark:rnd()})}
 for(let p of P)p.score=Math.abs(Math.round(p.x/h+u));P.sort((p,q)=>p.score-q.score||p.mark-q.mark);return P.slice(0,k).filter(p=>p.id>=k).length}
for(let k of [1,4,16,64])for(let h of [.02,.05,.1,.2]){let N=3000,n=0,mean=0;for(let i=0;i<N;i++){let d=trial(k,h);if(d)n++;mean+=d}out.simulation.push({k,h,trials:N,probability:n/N,probabilityDivH:n/N/h,meanD:mean/N,meanDivH:mean/N/h,theoryInfinitesimal:7/24})}
console.log(JSON.stringify(out,null,2));

// Exact rational algebra/replay; no floating-point Gaussian probabilities estimated.
"use strict";
let gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
class Q{constructor(n=0n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d};let g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(y){y=q(y);return new Q(this.n*y.d+y.n*this.d,this.d*y.d)} sub(y){y=q(y);return new Q(this.n*y.d-y.n*this.d,this.d*y.d)} mul(y){y=q(y);return new Q(this.n*y.n,this.d*y.d)} div(y){y=q(y);return new Q(this.n*y.d,this.d*y.n)} neg(){return new Q(-this.n,this.d)} abs(){return this.n<0n?this.neg():this} pow(k){return new Q(this.n**BigInt(k),this.d**BigInt(k))} cmp(y){y=q(y);let z=this.n*y.d-y.n*this.d;return z<0n?-1:z>0n?1:0} eq(y){return this.cmp(y)==0} str(){return this.d==1n?String(this.n):this.n+"/"+this.d}}
const q=x=>x instanceof Q?x:new Q(x), z=q(0), one=q(1), sum=xs=>xs.reduce((a,b)=>a.add(b),z), prod=xs=>xs.reduce((a,b)=>a.mul(b),one), assert=(b,m)=>{if(!b)throw Error(m)}
function fac(n){let a=1n;for(let i=2n;i<=BigInt(n);i++)a*=i;return a}
function choose(n,k){return fac(n)/(fac(k)*fac(n-k))}
function evalPoly(p,x){let y=z;for(let i=p.length-1;i>=0;i--)y=y.mul(x).add(p[i]);return y}
function shift(p,a){let r=p.map(()=>z);for(let i=0;i<p.length;i++)for(let j=0;j<=i;j++)r[j]=r[j].add(p[i].mul(choose(i,j)).mul(a.pow(i-j)));return r}
function anti(p){return [z,...p.map((v,i)=>v.div(i+1))]}
function uniq(xs){return xs.sort((a,b)=>a.cmp(b)).filter((a,i,x)=>!i||!a.eq(x[i-1]))}
function intervalIndex(bs,x){let j=-1;while(j+1<bs.length&&x.cmp(bs[j+1])>=0)j++;return j}
function polyAt(bs,ps,x){let j=intervalIndex(bs,x);return j<0?[z]:ps[j]}
// Integral of a continuous piecewise polynomial from -infinity.
// bs contains left endpoints; the final piece holds the unbounded tail.
function integratePiecewise(bs,ps){let qs=[],v=z;for(let j=0;j<bs.length;j++){let a=anti(ps[j]);a[0]=v.sub(evalPoly(a,bs[j]));qs.push(a);if(j+1<bs.length)v=evalPoly(a,bs[j+1])}return qs}
function exactCDFAbs(widths){let bs=[z],ps=[[one]],segments=0;
 for(let w of widths){let Fs=integratePiecewise(bs,ps);let nb=uniq([...bs,...bs.map(b=>b.add(w))]),np=[];
 for(let j=0;j<nb.length;j++){let mid=j+1<nb.length?nb[j].add(nb[j+1]).div(2):nb[j].add(1);let a=polyAt(bs,Fs,mid),b=shift(polyAt(bs,Fs,mid.sub(w)),w.neg()),r=[];for(let i=0;i<Math.max(a.length,b.length);i++)r.push((a[i]||z).sub(b[i]||z).div(w));np.push(r)}
 bs=nb;ps=np;segments+=bs.length;
 // Independently insist CDF is continuous after each nonzero uniform convolution.
 for(let j=1;j<bs.length;j++)assert(evalPoly(ps[j-1],bs[j]).eq(evalPoly(ps[j],bs[j])),"CDF continuity");
 assert(evalPoly(ps[0],z).eq(0),"CDF lower endpoint");assert(evalPoly(ps.at(-1),bs.at(-1)).eq(1),"CDF upper endpoint")
 }
 let L=sum(widths).div(2),Fs=integratePiecewise(bs,ps);return {value:evalPoly(polyAt(bs,Fs,L),L).mul(2),segments}
}
function inclusionAbs(widths){let k=widths.length,L=sum(widths).div(2),a=z;
 for(let mask=0;mask<(1<<k);mask++){let v=L,s=1;for(let j=0;j<k;j++)if(mask>>j&1){v=v.sub(widths[j]);s=-s}if(v.cmp(0)>0)a=a.add(v.pow(k+1).mul(s))}
 return a.mul(2).div(fac(k+1)).div(prod(widths))
}

let out={exactD1:{},exactMomentChecks:0,conditionalAngles:0,simulation:[]};
let a=inclusionAbs([q(2),q(2)]),b=inclusionAbs([q(2),q(2),q(4)]),aa=exactCDFAbs([q(2),q(2)]).value,bb=exactCDFAbs([q(2),q(2),q(4)]).value;
assert(a.eq(aa)&&b.eq(bb),"independent exact projected moments");assert(a.eq(new Q(2,3))&&b.eq(new Q(7,6)),"d1 absolute moments");
let c=a.add(b).div(4);assert(c.eq(new Q(11,24)),"d1 reversal coefficient");
out.exactD1={sameAngleAbsolute:a.str(),oppositeAngleAbsolute:b.str(),positivePartMean:c.str(),fixedSourcePositivePart:a.div(2).str()};
for(let d=1;d<=128;d++)for(let ang of d===1?[q(-1),q(1)]:[q(-1),new Q(-3,5),z,new Q(3,5),new Q(12,13),q(1)]){
 let v=[one,one,q(2).sub(ang.mul(2))].map(L2=>L2.div(d+2)),m4=sum([one,one,q(2).sub(ang.mul(2))].map(L2=>L2.pow(2).mul(3).div((d+2)*(d+4))));
 for(let i=0;i<3;i++)for(let j=0;j<i;j++)m4=m4.add(v[i].mul(v[j]).mul(6));
 let V=sum(v);assert(V.eq(q(4).sub(ang.mul(2)).div(d+2)),"conditional variance");assert(m4.cmp(V.pow(2).mul(3))<=0,"kurtosis upper");assert(V.cmp(new Q(2,d+2))>=0&&V.cmp(new Q(6,d+2))<=0,"variance interval");
 out.exactMomentChecks+=4;out.conditionalAngles++;
}
// Independent synthetic scalar-projection simulation. Not an exact probability result.
// For a uniform unit-ball sample in d, first coordinate = U^(1/d) Z_1/||Z||.
// Angle between two independent sphere directions has law of Z_1/||Z||.
let seed=10384133;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed+.5)/4294967296}
function gauss(){return Math.sqrt(-2*Math.log(rnd()))*Math.cos(2*Math.PI*rnd())}
function sphereFirst(d){if(d===1)return rnd()<.5?-1:1;let x=gauss(),s=x*x;for(let j=1;j<d;j++){let y=gauss();s+=y*y;}return x/Math.sqrt(s)}
function ballFirst(d){return rnd()**(1/d)*sphereFirst(d)}
for(let d of [1,2,3,4,8,16,32,64,128]){let N=24000,sum=0,sq=0,raw2=0;
for(let i=0;i<N;i++){let angle=sphereFirst(d),A=ballFirst(d)-ballFirst(d)+Math.sqrt(2-2*angle)*ballFirst(d),B=Math.max(0,A);sum+=B;sq+=B*B;raw2+=A*A}
let mean=sum/N,se=Math.sqrt(Math.max(0,sq/N-mean*mean)/N);
out.simulation.push({d,N,positivePartMean:mean,standardError:se,sqrtDMean:Math.sqrt(d)*mean,sqrtDSE:Math.sqrt(d)*se,empiricalRawSecond:raw2/N,theoryRawSecond:4/(d+2)})
}
console.log(JSON.stringify(out,null,2));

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
let seed=246789;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let out={uniformBanks:0,independentExactMeans:0,varianceMomentChecks:0,polynomialPieces:0,maxDimension:0,ditherGridCodes:0,ditherGridMultisets:0,strictStationRows:0,terminalMarginChecks:0,bitAllocationExamples:[],orientationExamples:[]};
for(let k=1;k<=7;k++)for(let rep=0;rep<24;rep++){let widths=Array.from({length:k},()=>new Q(1+rnd(9),1+rnd(4)));let a=inclusionAbs(widths),b=exactCDFAbs(widths);assert(a.eq(b.value),"independent absolute-moment mismatch");
 let vs=widths.map(w=>w.pow(2).div(12)),v=sum(vs),m4=sum(widths.map(w=>w.pow(4).div(80)));for(let i=0;i<k;i++)for(let j=0;j<i;j++)m4=m4.add(vs[i].mul(vs[j]).mul(6));
 assert(m4.cmp(v.pow(2).mul(3))<=0,"fourth moment");assert(a.pow(2).cmp(v)<=0,"Cauchy");assert(a.pow(2).mul(3).cmp(v)>=0,"lower moment");
 out.uniformBanks++;out.independentExactMeans++;out.varianceMomentChecks+=3;out.polynomialPieces+=b.segments;out.maxDimension=Math.max(out.maxDimension,k)
}
// Dither modulo codes: integer grid of dither residues, checking cyclic permutation
// for every aligned (including endpoint) exact query. Continuous law follows from Haar uniformity.
for(let b=0;b<=6;b++)for(let D of [3,5,7,16,31]){let M=1<<b,ref=null;for(let x=0;x<=M*D;x++){let seen=[];for(let u=0;u<D;u++){let c=Math.floor((x+u)/D);assert(c>=0&&c<=M,"finite code");let e=2*c*D+D-2*u-2*x;assert(Math.abs(e)<=D,"dither support");seen.push(e);out.ditherGridCodes++}
 seen.sort((a,b)=>a-b);let s=seen.join(",");if(ref===null)ref=s;assert(ref===s,"dither residue permutation");out.ditherGridMultisets++}}
// A strictly all-ordered navigable 4D graph with two independent terminal comparisons.
let H=4,points=[[1,0,-H,0],[-1,0,-H,0],[0,1,H,0],[0,-1,H,0],[0,0,0,3*H/2]].map(a=>a.map(q)),adj=[[1,4],[0,4],[3,4],[2,4],[0,1,2,3]];
let d2=(a,b)=>sum(a.map((v,i)=>v.sub(b[i]).pow(2)));
for(let s=0;s<5;s++)for(let t=0;t<5;t++)if(s!=t){assert(adj[s].some(j=>d2(points[j],points[t]).cmp(d2(points[s],points[t]))<0),"strict nav");out.strictStationRows++}
function terminal(s,x,y){let query=[x,y,z,z].map(q),seen=new Set;while(true){assert(!seen.has(s),"strict cycle");seen.add(s);let c=s;for(let j of adj[s])if(d2(points[j],query).cmp(d2(points[c],query))<0)c=j; // strictly closer, no tie
 if(c===s)return s;s=c}}
for(let i=-7;i<=7;i++)for(let j=-7;j<=7;j++){let x=new Q(i,3),y=new Q(j,5);for(let s=0;s<4;s++){let t=terminal(s,x,y),h=s<2?x:y,start=s<2?0:2;assert(t===(h.cmp(0)>0?start:h.cmp(0)<0?start+1:s),"terminal");out.terminalMarginChecks++}}
// Orthogonal axes, dyadic k. Same determinant and exact integral bit budget; F-ratio (k+1/k)/2.
// Weighted comparison risk asymptotics follow from the separate Gaussian integral inequality.
for(let e=1;e<=16;e++){let k=q(2**e),w=one.div(k.pow(4)),range=k.mul(2),dF=[range.div(k.pow(6)),range.div(k.pow(2))],dG=[range.div(k.pow(5)),range.div(k.pow(3))];
 assert(prod(dF).eq(prod(dG)),"budget");assert(dF[0].eq(w.mul(dF[1])),"F equiprice");assert(dG[0].pow(2).eq(w.mul(dG[1].pow(2))),"trace equiprice");
 let f=dF[0].add(w.mul(dF[1])),g=dG[0].add(w.mul(dG[1])),ratio=g.div(f);
 assert(ratio.eq(k.add(one.div(k)).div(2)),"risk proxy ratio");
 // exact lower/upper coefficient, after stripping common phi(0)/4, infinite unsaturated risk.
 let lo=dG[0].mul(one.sub(dG[0].pow(2).div(48))).add(w.mul(dG[1]).mul(one.sub(dG[1].pow(2).div(48))));
 assert(lo.div(f).cmp(ratio.mul(new Q(99,100)))>0,"Taylor bound");
 out.bitAllocationExamples.push({k:k.str(),totalResolutionBits:8*e,Fwidths:dF.map(x=>x.str()),traceWidths:dG.map(x=>x.str()),ratio:ratio.str(),gaussianInfiniteRatioLower:lo.div(f).str()})
}
// Two equal weighted, nonorthogonal comparison directions with rational half-angle.
for(let [p,r,t] of [[4,3,5],[12,5,13],[15,8,17],[24,7,25],[35,12,37]]){let a=new Q(p,t),b=new Q(r,t),c=a.pow(2).sub(b.pow(2)),s=a.mul(b).mul(2),d=[q(r),q(p)],det=prod(d);assert(a.pow(2).add(b.pow(2)).eq(1)&&c.cmp(0)>0,"acute controls");
 // Principal-axis F optimum, equal lengths, orthogonal images.
 assert(d[0].mul(a).eq(d[1].mul(b)),"F isotropy");let F2=d[0].mul(a).pow(2).add(d[1].mul(b).pow(2));assert(F2.eq(s.mul(det)),"F attained area lower bound");
 let gb=d[0].mul(a).mul(2).add(d[1].mul(b).mul(2));let gr=d[0].mul(one.add(c)).add(d[1].mul(s));
 // For this parametrization the rotated G-optimal widths have same ratio r/p and determinant.
 assert(d[0].mul(one.add(c)).eq(d[1].mul(s)),"rotated G equiprice");assert(gb.div(gr).eq(one.div(a)),"review ratio");
 // Rotation by one generator gives F strictly larger than its minimum:
 // transformed dot = d1^2 c > 0, so determinant Hadamard strict.
 assert(d[0].pow(2).mul(c).cmp(0)>0,"strict F objective loss");
 out.orientationExamples.push({u1:[a.str(),b.str()],u2:[a.str(),b.neg().str()],cos:c.str(),sin:s.str(),det:det.str(),reviewAtRiskBasis:gb.str(),reviewAtOptimalBasis:gr.str(),ratio:gb.div(gr).str()})
}
console.log(JSON.stringify(out,null,2));

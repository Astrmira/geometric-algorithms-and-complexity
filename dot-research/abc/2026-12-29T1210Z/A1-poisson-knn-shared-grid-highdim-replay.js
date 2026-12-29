// Exact rational algebra/replay; no floating-point Gaussian probabilities estimated.
"use strict";
let gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
class Q{constructor(n=0n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d};let g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(y){y=q(y);return new Q(this.n*y.d+y.n*this.d,this.d*y.d)} sub(y){y=q(y);return new Q(this.n*y.d-y.n*this.d,this.d*y.d)} mul(y){y=q(y);return new Q(this.n*y.n,this.d*y.d)} div(y){y=q(y);return new Q(this.n*y.d,this.d*y.n)} neg(){return new Q(-this.n,this.d)} abs(){return this.n<0n?this.neg():this} pow(k){return new Q(this.n**BigInt(k),this.d**BigInt(k))} cmp(y){y=q(y);let z=this.n*y.d-y.n*this.d;return z<0n?-1:z>0n?1:0} eq(y){return this.cmp(y)==0} str(){return this.d==1n?String(this.n):this.n+"/"+this.d}}
const q=x=>x instanceof Q?x:new Q(x), z=q(0), one=q(1), sum=xs=>xs.reduce((a,b)=>a.add(b),z), prod=xs=>xs.reduce((a,b)=>a.mul(b),one), assert=(b,m)=>{if(!b)throw Error(m)}

let out={exactPhaseCovariance:0,exactPhasePieces:0,latticeCounts:[],smallLatticeIndependent:0,bulkSynthetic:[],firstScaleSynthetic:[]};
const min=(a,b)=>a.cmp(b)<=0?a:b;
for(let d of [5,9,17,31])for(let i=0;i<d;i++)for(let j=0;j<d;j++){let f=new Q(i,d),g=new Q(j,d),P=[new Q(-1,2),new Q(1,2).sub(f),new Q(1,2).sub(g),new Q(1,2)].sort((a,b)=>a.cmp(b)).filter((v,i,a)=>i===0||!v.eq(a[i-1])),
 m1=z,m2=z,s1=z,s2=z,cr=z;
for(let k=1;k<P.length;k++){let l=P[k].sub(P[k-1]),u=P[k].add(P[k-1]).div(2),B=u.cmp(new Q(1,2).sub(f))>=0?one.sub(f):f.neg(),C=u.cmp(new Q(1,2).sub(g))>=0?one.sub(g):g.neg();
 m1=m1.add(l.mul(B));m2=m2.add(l.mul(C));s1=s1.add(l.mul(B.pow(2)));s2=s2.add(l.mul(C.pow(2)));cr=cr.add(l.mul(B).mul(C));out.exactPhasePieces++}
assert(m1.eq(0)&&m2.eq(0)&&s1.eq(f.mul(one.sub(f)))&&s2.eq(g.mul(one.sub(g)))&&cr.eq(min(f,g).sub(f.mul(g))),"conditional shared phase covariance");
out.exactPhaseCovariance+=5}
function countLattice(d,L){let Q=L*L,dp=Array(Q+1).fill(0n);dp[0]=1n;for(let j=0;j<d;j++){let v=dp.slice();for(let m=1;m<=L;m++){let sq=m*m;for(let i=sq;i<=Q;i++)if(dp[i-sq])v[i]+=2n*dp[i-sq]}dp=v}return dp.reduce((x,y)=>x+y,0n)}
function brute(d,L){let N=0;function rec(j,g){if(j===d){N++;return}for(let m=-L;m<=L;m++)if(g+m*m<=L*L)rec(j+1,g+m*m)}rec(0,0);return BigInt(N)}
for(let d of [2,4,8,16,32,48,64])for(let a of [1,2,4]){if(d%a)continue;let L=d/a,N=countLattice(d,L),fact=1;for(let i=1;i<=d/2;i++)fact*=i;let volume=(Math.PI**(d/2)/fact)*L**d;
 if(d<=4){assert(N===brute(d,L),"independent lattice count");out.smallLatticeIndependent++}
out.latticeCounts.push({d,a,L,exactN:N.toString(),countVolumeRatio:Number(N)/volume})}
// Direct independent synthetic shared-grid unit-ball overlap, same phase for two labels.
let seed=772913;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed+.5)/4294967296}function gauss(){return Math.sqrt(-2*Math.log(rnd()))*Math.cos(2*Math.PI*rnd())}
function sphere(d){let v=Array.from({length:d},gauss),s=Math.hypot(...v);return v.map(x=>x/s)}
function dotF(a,b){let s=0;for(let i=0;i<a.length;i++)s+=a[i]*b[i];return s}
function Phi(x){let s=x<0?-1:1,z=Math.abs(x)/Math.sqrt(2),t=1/(1+.3275911*z);let erf=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-z*z);return .5*(1+s*erf)}
for(let d of [8,16,32,64,128])for(let a of [.5,1,2,4]){let h=a/d,N=4000,oneHit=0,twoHit=0,paired=0,firstRad=0,sqErr=0,rad2=0,radCross=0;
for(let i=0;i<N;i++){let U=Array.from({length:d},()=>rnd()-.5),ret=[],rad=[];
for(let j=0;j<2;j++){let r=rnd()**(1/d),x=sphere(d).map(v=>r*v),y=x.map((v,k)=>h*Math.round(v/h+U[k])),e=y.map((v,k)=>v-x[k]);ret.push(dotF(y,y)<=1?1:0);let z=d*dotF(x,e);rad.push(z);if(j===0){firstRad+=z;rad2+=z*z;sqErr+=d*dotF(e,e)}}
oneHit+=ret[0];twoHit+=ret[1];paired+=ret[0]*ret[1];radCross+=rad[0]*rad[1]}
let p1=oneHit/N,p2=twoHit/N,target=2*Phi(-a/(2*Math.sqrt(6)));
out.bulkSynthetic.push({d,a,N,retention1:p1,retention2:p2,pairedOverlap:paired/N,covariance:paired/N-p1*p2,target,radialMean:firstRad/N,radialSecond:rad2/N,radialCross:radCross/N,sqErrorMean:sqErr/N,theoryVarianceAndSqDrift:a*a/6})
}
// Small first-scale PPP graph traces, common grid as above. Coordinates measured
// in integer grid units; squared integer distances are exactly represented for
// these parameter sizes. Random priority ties and actual geometric cutoff 2h sqrt(d).
let configs=[[8,32],[16,64],[32,128],[64,128],[64,256]];
for(let [d,k] of configs)for(let a of [.5,1,2]){let N=220,R=k**(1/d),h=a*R/(k*d),sumD=0,zero=0,pts=0,ties=0;
for(let rep=0;rep<N;rep++){let T=0,rs=[],scores=[],phase=Array.from({length:d},()=>rnd()-.5);function add(r,i){let U=sphere(d),y=U.map((u,j)=>Math.round(r*u/h+phase[j])),D2=dotF(y,y);scores.push({i,D2,m:rnd()});rs.push(r)}
for(let i=0;i<k;i++){T+=-Math.log(rnd());add(T**(1/d),i)}
let cutoff=rs.at(-1)+2*h*Math.sqrt(d);while(true){T+=-Math.log(rnd());let r=T**(1/d);if(r>cutoff)break;add(r,rs.length)}
scores.sort((a,b)=>a.D2-b.D2||a.m-b.m);let D=scores.slice(0,k).filter(j=>j.i>=k).length;sumD+=D;if(!D)zero++;if(scores.length>k&&scores[k-1].D2===scores[k].D2)ties++;pts+=scores.length
}out.firstScaleSynthetic.push({d,k,a,N,meanD:sumD/N,zeroPr:zero/N,points:pts,rankCutoffTies:ties})
}
console.log(JSON.stringify(out,null,2));

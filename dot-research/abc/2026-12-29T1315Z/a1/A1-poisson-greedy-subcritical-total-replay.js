// Exact rational algebra/replay; no floating-point Gaussian probabilities estimated.
"use strict";
let gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
class Q{constructor(n=0n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d};let g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(y){y=q(y);return new Q(this.n*y.d+y.n*this.d,this.d*y.d)} sub(y){y=q(y);return new Q(this.n*y.d-y.n*this.d,this.d*y.d)} mul(y){y=q(y);return new Q(this.n*y.n,this.d*y.d)} div(y){y=q(y);return new Q(this.n*y.d,this.d*y.n)} neg(){return new Q(-this.n,this.d)} abs(){return this.n<0n?this.neg():this} pow(k){return new Q(this.n**BigInt(k),this.d**BigInt(k))} cmp(y){y=q(y);let z=this.n*y.d-y.n*this.d;return z<0n?-1:z>0n?1:0} eq(y){return this.cmp(y)==0} str(){return this.d==1n?String(this.n):this.n+"/"+this.d}}
const q=x=>x instanceof Q?x:new Q(x), z=q(0), one=q(1), sum=xs=>xs.reduce((a,b)=>a.add(b),z), prod=xs=>xs.reduce((a,b)=>a.mul(b),one), assert=(b,m)=>{if(!b)throw Error(m)}

const fac=n=>{let a=1n;for(let i=2n;i<=BigInt(n);i++)a*=i;return a},choose=(n,k)=>fac(n)/(fac(k)*fac(n-k));
function mulPoly(a,b){let c=Array(a.length+b.length-1).fill(z);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=c[i+j].add(a[i].mul(b[j]));return c}
function powP(p,m){let a=[one];for(let i=0;i<m;i++)a=mulPoly(a,p);return a}function integral(a,x,y){return sum(a.map((v,i)=>v.div(i+1).mul(y.pow(i+1).sub(x.pow(i+1)))))}
let out={freshDistanceChecks:0,approxMarginChecks:0,hingeIntegralChecks:0,shiftCancellationChecks:0,driftRecurrenceControls:0,examples:[]};
for(let [M,U,H] of [[4,3,5],[12,5,13],[15,8,17],[24,7,25],[35,12,37]]){let m=new Q(M,H),u=new Q(U,H),c=one.div(u.mul(2)),rho=one.sub(u.pow(2).mul(2)),B=u.div(m.pow(2)),smin=new Q(7,8),count=0;
 for(let i=-12;i<=12;i++)for(let j=-12;j<=12;j++){let px=c.mul(new Q(i,3)),py=c.mul(new Q(j,3)),p2=px.pow(2).add(py.pow(2)),dist=px.sub(c).pow(2).add(py.pow(2));if(p2.cmp(c.pow(2))<0||dist.cmp(smin.pow(2))<0)continue;
 let lhs=c.pow(2).add(p2).sub(c.sub(u).mul(px).mul(2)),rhs=one.sub(rho).mul(c.pow(2).add(p2)).add(rho.mul(dist));
 assert(lhs.eq(rhs)&&lhs.cmp(one.add(rho.mul(smin.pow(2))))>=0,"fresh-cap deterministic squared margin");out.freshDistanceChecks++;count++;
 // small explicit rational perturbation of the typical transverse point away from ideal section.
 let dlt=rho.div(q(1000).mul(c.add(px.abs()).add(py.abs()).add(1))),t=u.add(dlt),rad=m.sub(dlt),obs=c.sub(t).pow(2).add(rad.pow(2)).add(p2).sub(c.sub(t).mul(px).mul(2));
 assert(obs.cmp(one.add(rho.div(4)))>=0,"perturbed fresh angular margin");out.approxMarginChecks++
 }
 // exact lens hinge at trap radius y=c; t ranges [0,u] in query-side ball and [u,1] in source-side ball.
 let max2=m.pow(2),pRight=[one,z,q(-1)],pLeft=[z,c.mul(2),q(-1)];
 for(let d of [3,5,9,17,33,65]){let n=(d-1)/2,I=integral(powP(pLeft,n),z,u).add(integral(powP(pRight,n),u,one)),norm=I.mul(d).div(max2.pow(n));
 // Exact finite inequalities derived from linear hinge slopes. Use generous constants depending m,u,c.
 assert(norm.cmp(new Q(1,1000).mul(m.pow(2)).div(c.add(1)))>0&&norm.cmp(q(8).mul(m.pow(2)).div((c.sub(u)).cmp(u)<0?c.sub(u):u))<0,"hinge integral / M^(d-1)/d bounds");out.hingeIntegralChecks+=2;
 if(d===65)out.examples.push({m:m.str(),rho:rho.str(),normalizedLensIntegralApprox:Number(norm.n)/Number(norm.d),priorCenters:count})}
 let L=one.div(B.mul(one.sub(rho)).mul(2));
 for(let X of [q(-3),z,q(7)])for(let Y of [q(-2),one,q(11)]){let left=new Q(-1,2).add(B.mul(Y.add(L).sub(rho.mul(X.add(L))))),right=B.mul(Y.sub(rho.mul(X)));assert(left.eq(right),"center shift cancels log d factor");out.shiftCancellationChecks++}
 for(let n=1;n<=8;n++){let rbar=rho.add(one.sub(rho).div(2)),K=q(3),x=q(100),rec=x.mul(rbar.pow(n)).add(K.mul(one.sub(rbar.pow(n))).div(one.sub(rbar))),step=x;for(let j=0;j<n;j++)step=rbar.mul(step).add(K);assert(rec.eq(step),"drift recursion");out.driftRecurrenceControls++}
}
console.log(JSON.stringify(out,null,2));

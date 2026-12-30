'use strict';
const assert=(x,m)=>{if(!x)throw Error(m||"assert")},abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a);
class Q{constructor(n,d=1n){n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d;}let g=gcd(n,d);this.n=n/g;this.d=d/g;}add(q){return new Q(this.n*q.d+q.n*this.d,this.d*q.d);}sub(q){return new Q(this.n*q.d-q.n*this.d,this.d*q.d);}mul(q){return new Q(this.n*q.n,this.d*q.d);}sq(){return this.mul(this);}sign(){return this.n<0n?-1:this.n>0n?1:0;}cmp(q){return this.sub(q).sign();}}
const q=(a,b=1)=>new Q(a,b),zero=q(0),one=q(1),two=q(2),sum=L=>L.reduce((x,y)=>x.add(y),zero),norm=P=>sum(P.map(x=>x.sq())),sub=(P,Q)=>P.map((x,i)=>x.sub(Q[i]));
function dot(P,Q){return sum(P.map((x,i)=>x.mul(Q[i])));}
function depthBank(e){let eta=q(1,2**12),R=e>=0?q(1n<<BigInt(e)):q(1,1<<(-e)),c=[R,zero,zero],D=zero,W=[one,R.mul(q(-2)),zero,zero,zero],W2=norm(W),Cbound=q(16).mul(one.add(R));
 assert(W2.cmp(Cbound.sq())<=0,"true normalized coefficient bound");let points=[];
 for(let s of [-1,1]){let t=R.cmp(one)<0?q(s,8):new Q(BigInt(s)*R.d,4n*R.n),D=one.add(t.sq()),vx=new Q(t.sq().sub(one).n*D.d,t.sq().sub(one).d*D.n),vy=new Q(two.mul(t).n*D.d,two.mul(t).d*D.n),l=eta.mul(q(1,8)),M=R.sub(l),p=[R.add(M.mul(vx)),M.mul(vy),zero],f=norm(sub(p,c)).sub(R.sq());assert(f.sign()<0,"actual hit deep bound");points.push({p,f});}
 let miss=[eta.mul(q(-1)),zero,zero];assert(norm(sub(miss,c)).cmp(R.sq())>0,"true miss");
 let depthChecks=0;for(let {p,f} of points){assert(f.cmp(dot(W,[norm(p),...p,one]))===0);if(e>=0){assert(f.sq().cmp(eta.sq().mul(W2).mul(q(16)))<=0,"normalized near boundary power");let upper=new Q(-f.n*R.d,f.d*R.n);assert(upper.cmp(eta.mul(q(8)))<=0,"physical depth valid without extracting sqrt");depthChecks++;}}
 return{exponent:e,actualHits:points.length,actualMisses:1,depthChecks};
}
function circleBank(n){let t=q(1,n),eta=t.sq(),eps=eta.sq().mul(q(1,16)),spread=[],tangent=[];
 let R=one.sub(eps);for(let j of [-3,-2,-1,0,1,2,3]){let z=q(j,3),D=one.add(z.sq()),Y=new Q(one.sub(z.sq()).n*D.d,one.sub(z.sq()).d*D.n).mul(R),Z=new Q(two.mul(z).n*D.d,two.mul(z).d*D.n).mul(R);spread.push([eta.mul(q((j%2)?1:-1,8)),Y,Z]);}
 for(let j of [-2,-1,0,1,2]){let z=t.mul(q(j,4));tangent.push([one.sub(z.sq().mul(q(1,2))).sub(eps),zero,z]);}
 let planeChecks=0,linearCircleChecks=0,tangentPointChecks=0;
 for(let p of spread){assert(norm(p).cmp(one)<0,"central circle hit");assert(p[0].sq().cmp(eta.sq())<=0);planeChecks++;let near=eta.sq().mul(q(2));let radiusErr=R.sub(one);assert(p[0].sq().add(radiusErr.sq()).cmp(near)<=0,"circle linear bound");linearCircleChecks++;}
 for(let p of tangent){assert(norm(p).cmp(one)<0,"central tangent hit");assert(p[0].sub(one).sq().cmp(eta.sq())<=0);planeChecks++;assert(norm(sub(p,[one,zero,zero])).cmp(eta)<=0,"near tangent circle point");tangentPointChecks++;}
 let Dstar=zero;for(let p of spread)for(let q0 of spread)if(norm(sub(p,q0)).cmp(Dstar)>0)Dstar=norm(sub(p,q0));assert(Dstar.cmp(q(3))>0,"nonconcentrated remaining stock");
 return{n,spreadPoints:spread.length,tangentPoints:tangent.length,planeChecks,linearCircleChecks,tangentPointChecks};
}
const depths=[-3,0,4,24,96,300].map(depthBank),circles=[16,64,256,2048].map(circleBank);
const result={depths,circles,totalHits:depths.reduce((s,b)=>s+b.actualHits,0)+circles.reduce((s,b)=>s+b.spreadPoints+b.tangentPoints,0),trueMisses:depths.length,totalDepthChecks:depths.reduce((s,b)=>s+b.depthChecks,0),planeChecks:circles.reduce((s,b)=>s+b.planeChecks,0),linearCircleChecks:circles.reduce((s,b)=>s+b.linearCircleChecks,0),tangentPointChecks:circles.reduce((s,b)=>s+b.tangentPointChecks,0)};
console.log(JSON.stringify(result,null,2));
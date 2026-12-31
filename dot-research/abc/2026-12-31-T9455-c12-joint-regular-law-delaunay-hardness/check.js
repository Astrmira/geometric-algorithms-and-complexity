// Exact rational real-sphere witnesses for strict moment-curve pairs and
// arbitrary small finite clusters. Not a stochastic layout simulation.
"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){[a,b]=[b,a%b]}return a||1n};
class Q{
 constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d}let g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(y){return new Q(this.n*y.d+y.n*this.d,this.d*y.d)}
 neg(){return new Q(-this.n,this.d)}
 sub(y){return this.add(y.neg())}
 mul(y){return new Q(this.n*y.n,this.d*y.d)}
 div(y){return new Q(this.n*y.d,this.d*y.n)}
 abs(){return this.n<0n?this.neg():this}
 sq(){return this.mul(this)}
 pow(k){let a=q(1);for(let i=0;i<k;i++)a=a.mul(this);return a}
 cmp(y){let d=this.n*y.d-y.n*this.d;return d<0n?-1:d>0n?1:0}
}
const q=(a,b=1)=>new Q(a,b),sum=a=>a.reduce((s,x)=>s.add(x),q(0)),dot=(a,b)=>sum(a.map((x,i)=>x.mul(b[i]))),add=(a,b)=>a.map((x,i)=>x.add(b[i])),sub=(a,b)=>a.map((x,i)=>x.sub(b[i])),scale=(a,t)=>a.map(x=>x.mul(t)),norm2=x=>dot(x,x),dist2=(a,b)=>norm2(sub(a,b));
const polyMul=(a,b)=>{let r=Array.from({length:a.length+b.length-1},()=>q(0));for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]=r[i+j].add(a[i].mul(b[j]));return r};
let checks={},data=[];function ok(k,x){checks[k]=(checks[k]||0)+1;if(!x)throw Error(k+":"+checks[k])}
function moment(t){return [t,t.sq(),t.pow(3)]}
function wit(u,v){
 let S=u.add(v),P=u.mul(v),B=q(1).add(q(3).mul(S.sq())).sub(q(2).mul(P));
 let poly=polyMul(polyMul([P,S.neg(),q(1)],[P,S.neg(),q(1)]),[B,q(2).mul(S),q(1)]);
 ok("monicFixedHighCoeffs",poly[6].cmp(q(1))===0&&poly[5].cmp(q(0))===0&&poly[4].cmp(q(1))===0);
 let c=[poly[1].neg().div(q(2)),q(1).sub(poly[2]).div(q(2)),poly[3].neg().div(q(2))];
 let r2=norm2(c).sub(poly[0]);
 ok("truePositiveRadius",r2.cmp(q(0))>0);
 return {c,r2}
}
let rng=0x123abc99;const rnd=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng};
for(let n of [6,10,16,25]){
 let ts=Array.from({length:n},(_,i)=>q(i,n)),P=ts.map(moment),lambda=q(1,BigInt(n)**8n),C=[],all=[];
 for(let i=0;i<n;i++){
  let cluster=[];for(let j=0;j<3;j++){
   let off=[q((rnd()%17)-8,8),q((rnd()%17)-8,8),q((rnd()%17)-8,8)];
   let point=add(P[i],scale(off,lambda));cluster.push(point);all.push({i,j,p:point})
  }C.push(cluster)
 }
 let found=0;
 for(let i=0;i<n;i++)for(let j=0;j<i;j++){
  let old=wit(ts[i],ts[j]),{c,r2}=old,v=sub(P[j],P[i]);
  ok("strictRepBoundary",dist2(c,P[i]).cmp(r2)===0&&dist2(c,P[j]).cmp(r2)===0);
  for(let k=0;k<n;k++)if(k!==i&&k!==j){
   let f=dist2(c,P[k]).sub(r2);
   ok("outsidePolynomialGap",f.cmp(q(1,BigInt(n)**4n))>=0)
  }
  // Along z=c+eta*v, difference of squared distances is affine.
  // Try exact crossing of one point from each actual cluster and accept
  // only when both are minima of their respective clusters.
  let good=null;
  for(let a of C[i])for(let b of C[j]){
   let den=q(2).mul(dot(v,sub(a,b)));if(den.cmp(q(0))===0)continue;
   let eta=dist2(c,a).sub(dist2(c,b)).div(den),z=add(c,scale(v,eta)),rr=dist2(z,a);
   ok("crossingIdentity",rr.cmp(dist2(z,b))===0);
   if(rr.cmp(q(0))<=0)continue;
   if(C[i].some(x=>dist2(z,x).cmp(rr)<0)||C[j].some(x=>dist2(z,x).cmp(rr)<0))continue;
   if(all.some(x=>x.i!==i&&x.i!==j&&dist2(z,x.p).cmp(rr)<=0))continue;
   good={z,rr,eta,a,b};break
  }
  ok("actualCrossSlotEmptySphereExists",!!good);
  for(let x of all){
   let f=dist2(good.z,x.p).sub(good.rr);
   if(x.i===i||x.i===j)ok("sameSlotNonnegative",f.cmp(q(0))>=0);
   else ok("differentSlotStrictExterior",f.cmp(q(0))>0)
  }
  // Constructed center is close enough to old center uniformly.
  ok("movingCenterSmall",norm2(sub(good.z,c)).cmp(q(100).mul(lambda).mul(q(n)).sq())<=0);
  found++
 }
 data.push({n,perturbedLabels:3*n,distinctSlotPairs:found});
}
console.log(JSON.stringify({scope:"exact real-sphere identities and actual empty pair witnesses on rational cluster banks",data,checks,total:Object.values(checks).reduce((a,b)=>a+b,0)},null,2));

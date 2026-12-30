'use strict';
const assert=(x,m)=>{if(!x)throw Error(m||"assert")},abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a);
class Q{constructor(n,d=1n){n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d;}let g=gcd(n,d);this.n=n/g;this.d=d/g;}add(q){return new Q(this.n*q.d+q.n*this.d,this.d*q.d);}sub(q){return new Q(this.n*q.d-q.n*this.d,this.d*q.d);}mul(q){return new Q(this.n*q.n,this.d*q.d);}sq(){return this.mul(this);}sign(){return this.n<0n?-1:this.n>0n?1:0;}cmp(q){return this.sub(q).sign();}}
const q=(a,b=1)=>new Q(a,b),zero=q(0),one=q(1),two=q(2),sum=L=>L.reduce((x,y)=>x.add(y),zero),norm=P=>sum(P.map(x=>x.sq())),sub=(P,Q)=>P.map((x,i)=>x.sub(Q[i]));
function dot(P,Q){return sum(P.map((x,i)=>x.mul(Q[i])));}
function add(P,Q){return P.map((x,i)=>x.add(Q[i]));}
function scale(P,k){return P.map(x=>x.mul(k));}
function dist2(P,Q){return norm(sub(P,Q));}
function pow(W,p){return dot(W,[norm(p),...p,one]);}
function physical(W,p){let A=W[0];assert(A.sign()>0);let center=W.slice(1,4).map(x=>new Q(-x.n*A.d,2n*x.d*A.n)),rad=norm(center).sub(new Q(W[4].n*A.d,W[4].d*A.n));assert(rad.sign()>0);return norm(sub(p,center)).sub(rad).mul(A);}
const ex=i=>[0,1,2,3,4].map(j=>q(i===j?1:0));
let controls=[];
for(const n of [32,64,256,1024]){
 const t=q(1,n),h=t.sq(),h2=h.sq(),small=h2.mul(q(1,16));
 for(const kind of ["circle","tangent","line-transverse","point"]){
  let W,T,Us,Es,P=[];
  if(kind==="point"){W=[one,zero,zero,zero,h2.mul(q(-1,16))];T=scale([h2.mul(q(1,16)),zero,zero,zero,one],h2.mul(q(1,8)));Us=[ex(1),ex(2),ex(3)];Es=[ex(2),ex(3),ex(1)];for(let i=0;i<3;i++)for(let s of [-1,1])P.push([0,1,2].map(j=>i===j?h.mul(q(s,32)):zero));P.push([zero,zero,zero]);}
  else if(kind==="tangent"){W=[one,zero,zero,zero,q(-1)];T=scale([one,one,zero,zero,one],h2);Us=[[q(-1,2),one,zero,zero,q(-1,2)],ex(2)];Es=[ex(3),ex(3)];for(let z of [-2,-1,0,1,2].map(i=>t.mul(q(i,4))))P.push([one.sub(z.sq().mul(q(1,2))).sub(small),zero,z]);}
  else {W=[one,zero,zero,zero,q(-1)];T=scale([one,zero,zero,zero,one],h2);Us=kind==="circle"?[ex(1)]:[ex(1),ex(2)];Es=kind==="circle"?[ex(2)]:[ex(3),ex(3)];
   if(kind==="circle"){let R=one.sub(h2.mul(q(1,16)));for(let z of [-2,-1,0,1,2].map(x=>q(x,2))){let D=one.add(z.sq());P.push([zero,new Q(one.sub(z.sq()).n*D.d,one.sub(z.sq()).d*D.n).mul(R),new Q(two.mul(z).n*D.d,two.mul(z).d*D.n).mul(R)]);}}
   else for(let s of [-1,1])for(let i of [-1,0,1])for(let j of [-1,0,1])P.push([h.mul(q(i,8)),h.mul(q(j,8)),one.sub(h2.mul(q(1,16))).mul(q(s))]);
  }
  let neighbors=[],tangentDefects=0,virtualChecks=0,signs=0,identities=0;
  assert(dot(W,T).sign()===0);
  for(let j=0;j<Us.length;j++){let U=Us[j],E=Es[j],extra=scale(E,h2.mul(q(1,16)));assert(dot(W,U).sign()===0&&dot(T,U).sign()===0&&dot(W,E).sign()===0&&dot(T,E).sign()===0&&dot(U,E).sign()===0);
   for(let k=0;k<j;k++)assert(dot(U,Us[k]).sign()===0,"independent tangent axes");
   let denominator=null;
   for(let sign of [-1,1]){
    let mid=add(add(W,T),scale(U,h.mul(q(sign)))),plus=add(mid,extra),minus=add(mid,scale(extra,q(-1)));
    assert(dot(W,plus).cmp(norm(W))===0&&dot(W,minus).cmp(norm(W))===0);
    assert(norm(plus).cmp(norm(minus))===0);if(denominator===null)denominator=norm(plus);else assert(denominator.cmp(norm(plus))===0,"same exact normalization within chord");
    assert(norm(plus).cmp(norm(W).mul(two))<0,"normalized neighbor dist <1");
    const avg=scale(add(plus,minus),q(1,2));assert(dist2(avg,mid).sign()===0,"true virtual average (same normalization)");
    neighbors.push(plus,minus);virtualChecks++;
   }
   assert(norm(T).cmp(h2.mul(h2).mul(norm(U)).mul(q(8)))<=0,"squared tangent d/r O(h²)");tangentDefects++;
  }
  for(const p of P){let f=pow(W,p);assert(f.sign()<0&&f.cmp(physical(W,p))===0,"central real hit");for(const Z of neighbors){let g=pow(Z,p);assert(g.sign()>0&&g.cmp(physical(Z,p))===0,"actual virtual-support neighbor miss");signs++;identities++;}}
  let separations=0;
  if(kind==="tangent")for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){assert(dist2(P[i],P[j]).cmp(h.mul(q(1,16)))>=0);separations++;}
  controls.push({n,kind,m:Us.length,points:P.length,neighbors:neighbors.length,tangentDefects,virtualChecks,signs,identities,separations});
 }
}
const result={controls,totalPoints:controls.reduce((s,c)=>s+c.points,0),totalGuardMisses:controls.reduce((s,c)=>s+c.signs,0),virtualAverages:controls.reduce((s,c)=>s+c.virtualChecks,0),tangentDefectChecks:controls.reduce((s,c)=>s+c.tangentDefects,0),sharpSeparations:controls.reduce((s,c)=>s+c.separations,0)};
console.log(JSON.stringify(result,null,2));
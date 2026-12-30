'use strict';
const assert=(x,m)=>{if(!x)throw Error(m||"assert")},abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a);
class Q{constructor(n,d=1n){n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d;}let g=gcd(n,d);this.n=n/g;this.d=d/g;}add(q){return new Q(this.n*q.d+q.n*this.d,this.d*q.d);}sub(q){return new Q(this.n*q.d-q.n*this.d,this.d*q.d);}mul(q){return new Q(this.n*q.n,this.d*q.d);}sq(){return this.mul(this);}sign(){return this.n<0n?-1:this.n>0n?1:0;}cmp(q){return this.sub(q).sign();}}
const q=(a,b=1)=>new Q(a,b),zero=q(0),one=q(1),two=q(2),sum=L=>L.reduce((x,y)=>x.add(y),zero),norm=P=>sum(P.map(x=>x.sq())),sub=(P,Q)=>P.map((x,i)=>x.sub(Q[i]));
function power(a,P,u,v,deg=false){let x=P[0],y=P[1],f=norm(P).sub(one).add(u.sq()).add(v.sq());if(!deg)f=f.add(u.mul(x.sub(q(a)))).add(v.mul(y));return f;}
function radius2(a,u,v,deg=false){let R=one.sub(u.sq()).sub(v.sq());if(!deg)R=R.add(q(a).mul(u)).add(u.sq().add(v.sq()).mul(q(1,4)));return R;}
let cases=[];
for(const n of [64,128,256,1024,4096]){
 let t=q(1,n),h=t.sq(),d=h.sq().mul(q(1,16)),eta=q(150).mul(h);
 for(const kind of ["transverse","tangent","rank-deficient"]){
  const a=kind==="tangent"?1:0,deg=kind==="rank-deficient",points=[];
  if(kind==="tangent"){for(let z of [-2,-1,0,1,2].map(i=>t.mul(q(i,4))))points.push([one.sub(z.sq().mul(q(1,2))).sub(d),zero,z]);}
  else if(kind==="transverse"){for(let s of [-1,1])for(let i of [-1,0,1])for(let j of [-1,0,1])points.push([h.mul(q(i,8)),h.mul(q(j,8)),one.sub(h.sq().mul(q(1,16))).mul(q(s))]);}
  else{let r=one.sub(h.sq().mul(q(1,4)));for(let i=0;i<3;i++)for(let s of [-1,1]){let p=[zero,zero,zero];p[i]=r.mul(q(s));points.push(p);}}
  let signs=0,powerIds=0,tubes=0,sharp=0;
  let dirs=[[one,zero],[zero,one],[q(1,2),q(1,2)]];
  for(const P of points){
   let f0=power(a,P,zero,zero,deg);assert(f0.sign()<0,"center hit");assert(norm(P).cmp(q(4))<0);
   for(const [r,s] of dirs)for(let sign of [-1,1]){
    let u=h.mul(r).mul(q(sign)),v=h.mul(s).mul(q(sign)),R2=radius2(a,u,v,deg),c=deg?[zero,zero,zero]:[u.mul(q(-1,2)),v.mul(q(-1,2)),zero];
    assert(R2.sign()>0);let f=power(a,P,u,v,deg),actual=norm(sub(P,c)).sub(R2);assert(f.cmp(actual)===0&&f.sign()>0,"true neighboring sphere miss");signs++;powerIds++;
   }
   if(!deg){
    let derivative=kind==="tangent"?P[0].sub(one):P[0];assert(derivative.sq().cmp(h.sq())<=0&&P[1].sq().cmp(h.sq())<=0);
    let dist2=f0.sq().add(derivative.sq()).add(P[1].sq());assert(dist2.cmp(eta.sq())<=0,"true lifted affine line tube");tubes++;
    let c=kind==="tangent"?[one,zero,zero]:[zero,zero,P[2].sign()<0?q(-1):one];
    let d2=norm(sub(P,c));assert(d2.cmp(eta.mul(q(3)))<=0,"cluster within sqrt-bound");
   }
  }
  if(kind==="tangent"){for(let i=0;i<points.length;i++)for(let j=i+1;j<points.length;j++){assert(norm(sub(points[i],points[j])).cmp(h.mul(q(1,16)))>=0,"sqrt h point separation");sharp++;}}
  if(deg){for(let i=0;i<points.length;i++)for(let j=i+1;j<points.length;j++){assert(norm(sub(points[i],points[j])).cmp(one)>0,"rank-zero wide contacts");sharp++;}}
  cases.push({n,kind,points:points.length,centerHits:points.length,neighborMisses:signs,powerIdentities:powerIds,tubeChecks:tubes,separationChecks:sharp});
 }
}
const result={cases,totalPoints:cases.reduce((s,c)=>s+c.points,0),neighborMisses:cases.reduce((s,c)=>s+c.neighborMisses,0),powerIdentities:cases.reduce((s,c)=>s+c.powerIdentities,0),tubeChecks:cases.reduce((s,c)=>s+c.tubeChecks,0),separationChecks:cases.reduce((s,c)=>s+c.separationChecks,0)};
console.log(JSON.stringify(result,null,2));
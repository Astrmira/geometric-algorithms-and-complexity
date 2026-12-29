"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let x=a%b;a=b;b=x}return a};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;

const min=(a,b)=>a.cmp(b)<=0?a:b;
const unit=t=>[q(1).sub(t.pow(2)).div(q(1).add(t.pow(2))),t.mul(2).div(q(1).add(t.pow(2)))];
const inv=p=>scale(p,q(1).div(norm(p)));
const key=p=>p.map(x=>x.str()).join(",");
let physicalSites=0,physicalEdges=0,exactPowerSigns=0,inversionPowerIdentities=0,openPowerSigns=0,supportMemberships=0,foreignLosses=0,localNetTests=0;
const banks=[];
for(let [g,qLocal,b] of [[2,3,8],[3,2,20],[4,2,40],[2,1,120],[2,1,500]]){
 const r=8*g, O=v(0,0,-5), P=[],z=[];
 for(let i=0;i<r/2;i++){
   const [y,h]=unit(q(i+1).mul(dyad(b)));z.push(h);
   for(let side of [-1,1])P.push({p:v(0,y.mul(side),h),group:i<g?i:-1,edge:0});
 }
 let eps=q(1);for(let i=1;i<g;i++)eps=min(eps,z[i].sub(z[i-1]).abs().div(20));assert(eps.cmp(0)>0,"positive circle radius");
 const queries=[{c:v(0,0,0),r2:q(1),edge:0}],localMarks=[];
 for(let j=0;j<g;j++)for(let a=0;a<qLocal;a++){
   const c=v(10+4*a,0,z[j]),edge=queries.length;queries.push({c,r2:eps.pow(2),edge});
   for(let i=0;i<r;i++){
     let [co,si]=unit(q(i+1,r+1)),p=add(c,v(co.mul(eps),si.mul(eps),0));assert(norm(sub(p,c)).eq(eps.pow(2)),"local circle exact");
     if(i===0)localMarks.push(P.length);
     P.push({p,group:j,edge});
   }
 }
 assert(new Set(P.map(a=>key(a.p))).size===P.length,"distinct sites");
 const trans=P.map(a=>sub(a.p,O)),transNorm=trans.map(norm),Y=trans.map((x,i)=>scale(x,q(1).div(transNorm[i])));assert(new Set(Y.map(key)).size===P.length,"inversion distinct");physicalSites+=P.length;
 let active=new Set(P.map((_,i)=>i)),removed=0;
 for(let j=0;j<g;j++){
   let hit=0,deleted=0, h=z[j].sub(O[2]),sc=v(0,0,q(1).div(h.mul(2))),sr2=q(1).div(h.pow(2).mul(4));
   for(let i=0;i<P.length;i++){
     const plane=P[i].p[2].eq(z[j]),sphere=norm(sub(Y[i],sc)).eq(sr2);
     assert(plane===(P[i].group===j)&&sphere===plane,"exact support membership");
     supportMemberships+=2;
     if(active.has(i)&&plane){active.delete(i);deleted++;if(P[i].edge===0)hit++}
   }
   assert(deleted===qLocal*r+2&&hit===2,"exact deletion and foreign-circle loss");
   removed+=deleted;foreignLosses+=hit;
 }
 const surviving=[...active].filter(i=>P[i].edge===0);
 assert(surviving.length===r-2*g&&surviving.length*4===3*r&&active.size===surviving.length&&removed+active.size===P.length,"residual mass");
 for(let j=0;j<queries.length;j++){
   let {c,r2,edge}=queries[j],zC=sub(c,O),d=norm(zC).sub(r2);assert(d.cmp(0)>0,"inversion pole outside sphere");
   const cI=scale(zC,q(1).div(d)),rI2=r2.div(d.pow(2));
   let gap0=null,gap1=null;const powers=[];
   for(let i=0;i<P.length;i++){
     let own=P[i].edge===edge,delta=norm(sub(P[i].p,c)).sub(r2),deltaI=norm(sub(Y[i],cI)).sub(rI2);
     assert(delta.cmp(0)===(own?0:1)&&deltaI.cmp(0)===(own?0:1),"true empty contact");
     assert(deltaI.eq(delta.div(d.mul(transNorm[i]))),"true power identity");powers.push([delta,deltaI]);
     exactPowerSigns+=2;inversionPowerIdentities++;
     if(!own){gap0=gap0===null?delta:min(gap0,delta);gap1=gap1===null?deltaI:min(gap1,deltaI)}
   }
   for(let i=0;i<P.length;i++){
     const own=P[i].edge===edge;
     assert((powers[i][0].cmp(gap0.div(2))<0)===own&&(powers[i][1].cmp(gap1.div(2))<0)===own,"strict true trace");
     openPowerSigns+=2;
   }
   const marked=localMarks.filter(i=>P[i].edge===edge);assert(marked.length===(edge===0?0:1),"group local mark vs residual");localNetTests++;
   physicalEdges+=2;
 }
 banks.push({g,qLocal,r,b,points:P.length,selectedSupports:g,trueEdgesPerModel:queries.length,foreignLossPerSupport:2,residualForeignLabels:surviving.length,groupNetMarks:localMarks.length});
}
// Independently check all exponent-power inequalities with arbitrary integer thresholds.
// A,K large symbolic stand-ins; these are algebraic accounting checks, not constants
// for the external incidence theorem.
let groupScalingChecks=0,residualScalingChecks=0;
const A=123n,K=159n,L=16n;
for(let R=1n;R<=500n;R++){
 for(let f of [1n,2n,3n,7n,16n]){
  const n=f*R*R,m=A*R;
  assert(n**3n*A*R**2n<=L**3n*m*R**7n,"group first");
  assert(n**2n*A<=L**2n*m*R**3n,"group second");
  assert(n**6n*A**2n*R<=L**6n*m**2n*R**11n,"group third");
  groupScalingChecks+=3;
 }
 for(let s of [1n,2n,5n,13n,100n]){
  const N=(R**3n+s-1n)/s;if(N<R)continue;
  for(let qmax of [1n,R,A*R]){
   let m=(K*N+R-1n)/R;
   assert(N**3n*K<=m*R**7n,"res first");
   assert(N**2n*qmax*K**2n<=A*m**2n*R**3n,"res second");
   assert(N**6n*qmax**4n*K**6n*R<=A**4n*m**6n*R**11n,"res third");
   residualScalingChecks+=3;
  }
 }
}
const report={physicalSites,physicalEdges,exactPowerSigns,inversionPowerIdentities,openPowerSigns,supportMemberships,foreignLosses,localNetTests,groupScalingChecks,residualScalingChecks,banks};
if(typeof console!=="undefined")console.log(JSON.stringify(report,null,2));else text(JSON.stringify(report,null,2));

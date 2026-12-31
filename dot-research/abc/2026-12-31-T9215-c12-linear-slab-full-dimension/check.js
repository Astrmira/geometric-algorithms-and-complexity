// Exact rational controls for c12_linear_power_density_hard_law.
// Controls only: not a simulation or substitute for the Bernstein existence proof.
"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){[a,b]=[b,a%b]}return a||1n};
class Q{
 constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}if(!d)throw Error("zero denominator");let g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(y){return new Q(this.n*y.d+y.n*this.d,this.d*y.d)}
 sub(y){return this.add(y.neg())}
 mul(y){return new Q(this.n*y.n,this.d*y.d)}
 div(y){return new Q(this.n*y.d,this.d*y.n)}
 neg(){return new Q(-this.n,this.d)}
 abs(){return this.n<0n?this.neg():this}
 sq(){return this.mul(this)}
 pow(k){let a=q(1);for(let i=0;i<k;i++)a=a.mul(this);return a}
 cmp(y){let d=this.n*y.d-y.n*this.d;return d>0n?1:d<0n?-1:0}
}
const q=(n,d=1)=>new Q(n,d), min=(a,b)=>a.cmp(b)<=0?a:b,max=(a,b)=>a.cmp(b)>=0?a:b;
const sum=a=>a.reduce((s,x)=>s.add(x),q(0)),dot=(a,b)=>sum(a.map((x,i)=>x.mul(b[i]))),scale=(a,t)=>a.map(x=>x.mul(t)),add=(a,b)=>a.map((x,i)=>x.add(b[i])),sub=(a,b)=>a.map((x,i)=>x.sub(b[i]));
let checks=Object.create(null);
function ok(k,x){checks[k]=(checks[k]||0)+1;if(!x)throw Error(k+" assertion "+checks[k])}
// Part 1: exact polynomial/linear normalization of actual power coefficients.
// Stereographic hemisphere coordinates; restriction p+r*z.
for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++)for(let k=-4;k<=4;k++){
 const u=[q(i,8),q(j,8),q(k,8)], uu=dot(u,u), den=q(1).add(uu);
 const a=q(1).sub(uu).div(den),b=scale(u,q(2).div(den));
 ok("normalized",a.cmp(q(0))>=0&&a.sq().add(dot(b,b)).cmp(q(1))===0);
 for(let e=0;e<=8;e++)for(let p of [[q(0),q(0),q(0)],[q(1),q(-1),q(1)],[q(-1,2),q(1,3),q(1,4)],[q(-1),q(-1),q(-1)]]){
  const r=q(1,2**e),A=a.mul(r.sq()),B=scale(sub(b,scale(p,a)),r);
  ok("restrictionLower",A.sq().add(dot(B,B)).cmp(r.pow(4).div(q(7)))>=0);
  const z=[q(1,3),q(-1,2),q(2,3)],x=add(p,scale(z,r));
  const F=y=>a.mul(dot(y,y)).sub(q(2).mul(dot(b,y)));
  const G=A.mul(dot(z,z)).sub(q(2).mul(dot(B,z)));
  ok("restrictionIdentity",F(x).sub(F(p)).cmp(G)===0)
 }
}
// Part 2: rational translated interval convolution (uniform kernel toy).
// The exact smooth-kernel domination follows in the proof from convolution
// of a bounded center density with ANY probability kernel.
function conv1(x,c,m,o,h){
 // c +/- m center distribution, o +/- h additive kernel distribution.
 let l=max(c.sub(m),x.sub(o).sub(h)),u=min(c.add(m),x.sub(o).add(h));
 return max(q(0),u.sub(l)).div(q(4).mul(m).mul(h))
}
let m=q(7,8),offsets=[[q(0),q(0),q(0)],[q(1,32),q(-1,32),q(0)],[q(-1,32),q(0),q(1,32)]],h=q(1,64),c=[q(0),q(0),q(0)];
for(let i=-16;i<=16;i++)for(let j=-16;j<=16;j+=2)for(let k=-16;k<=16;k+=4){
 const x=[q(i,16),q(j,16),q(k,16)];
 let y=sum(offsets.map(o=>x.map((v,d)=>conv1(v,c[d],m,o[d],h)).reduce((a,b)=>a.mul(b),q(1)))).div(q(offsets.length));
 ok("hardMeanDomination",y.cmp(q(1).div(q(2).mul(m).pow(3)))<=0);
 if(x.some(v=>v.abs().cmp(q(1))>=0))ok("hardMeanContained",y.cmp(q(0))===0)
}
for(let Qn of [2,3,4,5]){
 let r=q(1,Qn),subM=r.mul(q(7,8)),subH=r.mul(q(1,32));
 for(let i=-64;i<=64;i++){
  const x=q(i,64),row=sum(Array.from({length:Qn},(_,j)=>conv1(x,q(2*j+1,Qn).sub(q(1)),subM,q(0),subH))).div(q(Qn));
  ok("benignMeanDomination1D",row.cmp(q(4,7))<=0)
 }
}
// Part 3: compact C1 radial polynomial density f=C*(1-|x|²/r²)^2_+.
// Normalization and exact pushforward density formula tested by antiderivative.
const polyMass=s=>q(105,8).mul(s.pow(3).div(q(3)).sub(q(2).mul(s.pow(5)).div(q(5))).add(s.pow(7).div(q(7))));
const radialG=s=>q(105,16).mul(s).mul(q(1).sub(s.sq()).sq());
const planePrimitive=s=>q(35,32).mul(s.sub(s.pow(3)).add(q(3,5).mul(s.pow(5))).sub(s.pow(7).div(q(7))));
ok("radialNormalizes",polyMass(q(1)).cmp(q(1))===0);
ok("planeNormalizes",planePrimitive(q(1)).sub(planePrimitive(q(-1))).cmp(q(1))===0);
for(let i=0;i<128;i++){
 const s=q(i,128),t=q(i+1,128),delta=t.sq().sub(s.sq());
 const mass=polyMass(t).sub(polyMass(s));
 ok("radialDensityIntervalUpper",mass.cmp(q(105,16).mul(delta))<=0);
 ok("radialNonnegative",radialG(s).cmp(q(0))>=0);
 // |p(s)-p(t)| <= 8|s-t| for polynomial p=105/16*s(1-s²)^2.
 ok("radialHolderControl",radialG(t).sub(radialG(s)).abs().cmp(q(8).mul(t.sub(s)))<=0)
}
for(let i=-128;i<128;i++){
 const s=q(i,128),t=q(i+1,128),mass=planePrimitive(t).sub(planePrimitive(s));
 ok("planeDensityIntervalUpper",mass.cmp(q(35,32).mul(t.sub(s)))<=0)
}
// Part 4: actual nested balls and cubes. Small physical bank, no hard-order claim.
const sites=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].map(x=>x.map(v=>q(v,64)));
const witnesses=sites.map((x,i)=>({c:x,r:q(1,128),hits:new Set([i])}));
witnesses.push({c:[q(0),q(0),q(0)],r:q(1,32),hits:new Set([0,1,2,3,4,5])});
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(Math.floor(i/2)!==Math.floor(j/2))witnesses.push({c:scale(add(sites[i],sites[j]),q(1,2)),r:q(1,72),hits:new Set([i,j])});
const childHalf=q(1,1024),insertScale=q(1,64);
function bank(parent,sh){
 const S=parent.r.mul(insertScale),w=add(parent.c,scale(sh,parent.r));
 return {cells:sites.map(x=>({c:add(w,scale(x,S)),r:S.mul(childHalf)})),balls:witnesses.map(z=>({c:add(w,scale(z.c,S)),r:S.mul(z.r),hits:z.hits}))}
}
const insideCube=(o,i)=>sub(o.c,i.c).every(x=>x.abs().add(i.r).cmp(o.r)<0);
function ballPowerWindow(ball,box){
 const d=sub(ball.c,box.c).map(x=>x.abs()),lo=sum(d.map(x=>max(q(0),x.sub(box.r)).sq())),hi=sum(d.map(x=>x.add(box.r).sq()));
 return [lo.sub(ball.r.sq()),hi.sub(ball.r.sq())]
}
const gap=(a,b)=>sub(a.c,b.c).map(x=>x.abs().sub(a.r).sub(b.r)).reduce(max,q(0));
let root={c:[q(0),q(0),q(0)],r:q(1)},shifts=[[q(0),q(0),q(0)],[q(7,8),q(-7,8),q(3,4)],[q(-7,8),q(7,8),q(-3,4)]];
for(let sh of shifts){
 let b=bank(root,sh);
 for(let c of b.cells)ok("childContained",insideCube(root,c));
 for(let z of b.balls)ok("witnessContained",insideCube(root,z));
 for(let i=0;i<b.cells.length;i++)for(let j=0;j<i;j++)ok("childGap",gap(b.cells[i],b.cells[j]).cmp(b.cells[i].r.mul(q(4)))>=0);
 for(let z of b.balls)for(let i=0;i<b.cells.length;i++){
  let [lo,hi]=ballPowerWindow(z,b.cells[i]);
  ok("wholeChildTrueSign",z.hits.has(i)?hi.cmp(q(0))<0:lo.cmp(q(0))>0)
 }
 for(let i=0;i<b.cells.length;i++){
  let subBank=bank(b.cells[i],shifts[(i+1)%shifts.length]);
  for(let c of subBank.cells)ok("grandchildContained",insideCube(b.cells[i],c));
  for(let z of subBank.balls){
   ok("grandWitnessContained",insideCube(b.cells[i],z));
   for(let j=0;j<b.cells.length;j++)if(i!==j)ok("witnessOtherParentMiss",ballPowerWindow(z,b.cells[j])[0].cmp(q(0))>0)
  }
  for(let z of b.balls)for(let c of subBank.cells){
   const [lo,hi]=ballPowerWindow(z,c);
   ok("ancestorTrueSign",z.hits.has(i)?hi.cmp(q(0))<0:lo.cmp(q(0))>0)
  }
 }
}
let result={scope:"Exact rational formula/geometry controls only; no stochastic existence experiment",checks,total:Object.values(checks).reduce((a,b)=>a+b,0)};
console.log(JSON.stringify(result,null,2))

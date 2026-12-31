"use strict";
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){const r=a%b;a=b;b=r}return a};
const q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denom");if(b<0n){a=-a;b=-b}const d=gcd(a,b);return [a/d,b/d]};
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), neg=a=>[-a[0],a[1]], sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>{const c=a[0]*b[1]-b[0]*a[1];return c<0n?-1:c>0n?1:0},sq=a=>mul(a,a);
const min=(a,b)=>cmp(a,b)<=0?a:b,max=(a,b)=>cmp(a,b)>=0?a:b;
const zero=q(0),one=q(1),two=q(2),four=q(4);
const sum=xs=>xs.reduce(add,zero), dot=(a,b)=>sum(a.map((x,j)=>mul(x,b[j]))), norm=a=>dot(a,a), scale=(a,b)=>a.map(x=>mul(x,b)), plus=(a,b)=>a.map((x,j)=>add(x,b[j])), minus=(a,b)=>plus(a,scale(b,q(-1)));
const assert=(s,msg)=>{if(!s)throw Error(msg)};
const score=(r,p)=>sub(sub(sub(sub(p[2],mul(r.alpha,p[0])),mul(r.beta,p[1])),mul(r.kappa,norm(p))),r.tau);
const ke=(r,t)=>add(r.kappa,mul(r.beta,t));
const repr=a=>a[0].toString()+"/"+a[1].toString(), label=p=>p.map(repr).join(",");
function center(r){return [div(neg(r.alpha),mul(two,r.kappa)),div(neg(r.beta),mul(two,r.kappa)),div(one,mul(two,r.kappa))]}
function checkPhysical(r,p){const c=center(r),R2=sub(norm(c),div(r.tau,r.kappa)),v=sub(R2,norm(minus(p,c)));assert(cmp(R2,zero)>0,"physical radius");assert(cmp(mul(v,r.kappa),score(r,p))===0,"actual ball power")}
const point=(t,s,L)=>{const Q=div(one,sum([sq(L),sq(t),sq(s)]));return {Q,plus:[mul(L,Q),mul(t,Q),mul(s,Q)],minus:[neg(mul(L,Q)),mul(t,Q),mul(s,Q)]}};

const result={banks:[],physicalPowerChecks:0,inversionChecks:0,affineWitnessChecks:0,debtPairChecks:0,planeSlabChecks:0,apexCases:0};
const power=(r,p)=>sub(r.R2,norm(minus(p,r.c))),inv=p=>scale(p,div(one,norm(p)));
const pow=(a,n)=>n>=0?q(BigInt(a)**BigInt(n)):q(1,BigInt(a)**BigInt(-n));
function run(G,m,C,mode){
 const bmax=pow(G,m),centerY=pow(G,4*(m+1)),c=[zero,centerY,zero],R={c,R2:sub(sq(centerY),C)},Ri={c:scale(c,div(one,C)),R2:div(R.R2,sq(C))};
 assert(cmp(R.R2,zero)>0,"real radius");
 const marks=[],stock=[[zero,zero,zero]],other=[];
 for(let j=-m;j<=m;j++){
  const x=pow(G,j),target=mode==="small"?div(min(sq(x),C),q(1024)):mul(q(16),mul(x,bmax)),
    y=div(sum([C,sq(x),mul(q(3,2),target)]),mul(two,centerY)),
    p=[x,y,zero],miss=[x,neg(y),zero],g=power(R,p),Q=norm(p),D=div(Q,sq(x)),v=inv(p);
  assert(cmp(sq(y),div(target,two))<0,"exact perturb residual");
  assert(cmp(g,target)>=0&&cmp(g,mul(two,target))<0,"true positive target power");
  assert(cmp(D,one)>=0&&cmp(D,q(3))<=0,"dominant chart");
  marks.push({p,x,g,Q,D,v,xp:v[0],gp:power(Ri,v)});stock.push(p,miss);other.push(miss);
 }
 assert(cmp(power(R,stock[0]),neg(C))===0,"apex actual miss");result.physicalPowerChecks++;
 const lifted=stock.slice(1).map(p=>{const v=inv(p),g=power(R,p),gp=power(Ri,v);
  assert(cmp(gp,div(g,mul(C,norm(p))))===0,"actual squared inverted ball");
  assert(cmp(div(gp,v[0]),div(g,mul(C,p[0])))===0,"exact inverse normalized slack");
  assert(cmp(g,zero)===cmp(gp,zero)&&cmp(g,zero)!==0,"strict physical signs");
  result.physicalPowerChecks+=2;result.inversionChecks+=2;return {p,v,g,gp}
 });
 for(const p of other)assert(cmp(power(R,p),zero)<0,"all actual misses");
 const mN=marks.length,forward=[],backward=[],pf=[],pb=[];
 for(let j=0;j<mN;j++){
  const p=marks[j];if(j){assert(cmp(div(p.x,marks[j-1].x),q(G))===0,"true radial gap");assert(cmp(p.xp,marks[j-1].xp)<0,"actual reversed order")}
  let F=0,B=0;
  for(let l=j;l<mN;l++){if(cmp(div(p.g,p.x),mul(q(3),marks[l].x))>=0)F++;result.debtPairChecks++}
  for(let l=0;l<=j;l++){if(cmp(div(p.gp,p.xp),mul(q(3),marks[l].xp))>=0)B++;result.debtPairChecks++}
  forward.push(F);backward.push(B)
 }
 for(let l=0;l<mN;l++){
  const b=marks[l].x,bp=marks[l].xp;let orig=0,invert=0;
  for(const {p,v,g,gp} of lifted){
   if(cmp(p[0],b)<=0){
    const A=sub(sub(mul(two,dot(c,p)),C),mul(q(3),mul(b,p[0])));
    assert(cmp(A,g)<=0,"original prefix no false hit");
    if(cmp(div(g,p[0]),mul(q(3),b))>=0){assert(cmp(A,zero)>0,"orig certificate strict");orig++}result.affineWitnessChecks++
   }
   if(cmp(v[0],bp)<=0){
    const A=sub(sub(mul(two,dot(Ri.c,v)),div(one,C)),mul(q(3),mul(bp,v[0])));
    assert(cmp(A,gp)<=0,"inverted prefix no false hit");
    if(cmp(div(gp,v[0]),mul(q(3),bp))>=0){assert(cmp(A,zero)>0,"inverse certificate strict");invert++}result.affineWitnessChecks++
   }
  }
  pf.push(orig);pb.push(invert)
 }
 const nsum=a=>a.reduce((s,x)=>s+x,0);
 assert(nsum(forward)===nsum(pf)&&nsum(backward)===nsum(pb),"exact double rank debt");
 if(mode==="small"){
  assert(nsum(forward)===0&&nsum(backward)===0,"zero debt actual comb");
  const Lambda=q(4),L2=sq(Lambda);
  for(let j=0;j<mN;j++){
   const u=marks[j],low=j+1<mN&&cmp(sq(marks[j+1].x),div(C,L2))<=0,
        high=j>0&&cmp(sq(marks[j-1].x),mul(C,L2))>=0;
   if(low){const val=sub(div(mul(two,dot(c,u.p)),C),one);
    assert(cmp(val,zero)>0&&cmp(val,div(q(6),L2))<=0,"true low plane slab");result.planeSlabChecks++}
   if(high){const val=sub(mul(two,dot(c,u.v)),one);
    assert(cmp(val,zero)>0&&cmp(val,div(q(4),L2))<=0,"true high inverted plane slab");result.planeSlabChecks++}
  }
 }else assert(Math.max(...pf)===mN&&Math.max(...pb)===mN,"both true clear-prefix witnesses");
 result.banks.push({G,m:mN,C:repr(C),mode,forwardDebt:nsum(forward),backwardDebt:nsum(backward),originalMaxPrefixWitness:Math.max(...pf),invertedMaxPrefixWitness:Math.max(...pb)})
}
for(const G of [16,64])for(const C of [one,q(9,4)])for(const mode of ["small","large"])run(G,6,C,mode);
for(const C of [one,q(9,4)])run(32,10,C,"small");
const c=[zero,q(4),zero],R={c,R2:norm(c)};
for(const p of [[q(1,2),q(1,2),zero],[q(1,2),q(-1,2),zero],[q(1),q(1,4),q(1,3)]]){
 const v=inv(p),g=power(R,p),h=sub(mul(two,dot(c,v)),one);
 assert(cmp(h,div(g,norm(p)))===0&&cmp(h,zero)===cmp(g,zero),"through apex exact affine");result.apexCases++;
}
console.log(JSON.stringify(result,null,2));
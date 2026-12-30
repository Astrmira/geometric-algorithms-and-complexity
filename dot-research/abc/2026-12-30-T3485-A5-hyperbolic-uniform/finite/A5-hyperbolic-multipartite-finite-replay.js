'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)};
const gcd=(a,b)=>{while(b){let t=a%b;a=b;b=t}return a};
const R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a<0n?-a:a,b);return[a/g,b/g]};
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]);
const sq=a=>mul(a,a),cmp=(a,b)=>{let d=a[0]*b[1]-b[0]*a[1];return d<0n?-1:d>0n?1:0},eq=(a,b)=>cmp(a,b)===0,Z=R(0),O=R(1),fmt=a=>a[0]+'/'+a[1],min=(a,b)=>cmp(a,b)<0?a:b;
function quad(m,a,g,h){
 let z=sub(O,a),w=add(O,mul(R(m-1),a)),perp=div(mul(g.hp,h.hp),z),ones=div(mul(g.ho,h.ho),w);
 return [div(add(mul(R(m-1),perp),ones),R(m)),div(sub(ones,perp),R(m))];
}
const ndot=(i,j)=>Math.floor(i/2)===Math.floor(j/2)?(i===j?1:-1):0;
function radSign(p,q,t2){let a=cmp(p,Z),b=cmp(q,Z);if(!b)return a;if(!a||a===b)return b;let c=cmp(sq(p),mul(sq(q),t2));return c*a}
function bank(m,r,a){
 const onea=sub(O,a),w=add(O,mul(R(m-1),a)),Lambda=div(a,mul(onea,w)),invR2=sub(mul(R(2),a),O);
 assert(cmp(invR2,Z)>0&&cmp(invR2,O)<0,'real hyperbolic shell');
 let u=min(R(1,16),min(div(onea,R(16)),div(O,mul(R(16*(m-1)),Lambda))));
 u=min(u,div(onea,R(1000000*m*m*m*m)));let groups=[],gamma=div(onea,R(4));
 for(let g=0;g<r;g++){
  let v=div(mul(Lambda,sq(u)),R(8)),hp=neg(add(u,v)),ho=add(neg(u),mul(R(m-1),v)),G={u,v,hp,ho};
  let [D,C]=quad(m,a,G,G),t2=sub(mul(R(2),u),D);
  assert(cmp(t2,Z)>0&&cmp(v,u)<0&&cmp(C,neg(mul(Lambda,sq(u))))<=0,'general shell perturbation');
  assert(eq(add(sub(O,mul(R(2),u)),add(D,t2)),O),'actual unit');
  G.D=D;G.C=C;G.t2=t2;groups.push(G);
  gamma=min(gamma,min(div(mul(R(3),mul(Lambda,sq(u))),R(4)),div(v,R(2))));
  u=div(sq(v),R(16));
 }
 const n=m*r,delta=div(gamma,R(20)),lambda=Array.from({length:n},(_,i)=>add(O,mul(delta,R(i+1,n+1))));
 const qq=invR2;
 // inverted actual v_i = R_shell * λ_i * normalized direction B_i.
 // R_shell²=1/qq. Divide all dot comparisons by R_shell².
 const cache=Array.from({length:r},(_,g)=>Array.from({length:r},(_,h)=>quad(m,a,groups[g],groups[h])));
 function dotB(i,j){
   let g=Math.floor(i/m),h=Math.floor(j/m),k=i%m,l=j%m,G=groups[g],F=groups[h],c=cache[g][h];
   let rat=k===l?sub(add(O,c[0]),add(G.u,F.u)):add(add(a,c[1]),add(G.v,F.v)),z=R(ndot(k,l)),t2=mul(G.t2,F.t2);
   if(g===h)return {p:add(rat,mul(z,G.t2)),q:Z,t:O};
   return {p:rat,q:z,t:t2};
 }
 function dotV(i,j){let z=dotB(i,j),v=mul(lambda[i],lambda[j]);return{p:mul(z.p,v),q:mul(z.q,v),t:z.t}}
 function scale(x,z){return{p:mul(x,z.p),q:mul(x,z.q),t:z.t}}
 function shift(z,x){return{p:add(z.p,x),q:z.q,t:z.t}}
 function baseAdd(p,q){ // at least one rational, or equal radical
   if(eq(p.q,Z))return shift(q,p.p);
   if(eq(q.q,Z))return shift(p,q.p);
   assert(eq(p.t,q.t),'common radical');return{p:add(p.p,q.p),q:add(p.q,q.q),t:p.t}
 }
 const minus=(z,x)=>baseAdd(z,scale(R(-1),x));
 const sign=z=>radSign(z.p,z.q,z.t);
 let pairs=0,edges=0,miss=0,radicals=0,distBounds=0,etaBounds=0,squeezes=0,obtuse=0,close=0,gram=0,projections=0;
 for(let i=0;i<n;i++){
   let V=dotV(i,i);assert(eq(V.p,sq(lambda[i]))&&eq(V.q,Z),'actual unequal-radius norm');
   for(let j=0;j<n;j++){
     let d=dotV(i,j),z=shift(scale(R(2),d),neg(add(sq(lambda[j]),qq))),expected=i===j||Math.floor(i/m)!==Math.floor(j/m);
     assert(sign(z)===(expected?1:-1),'actual hyperbolic directed strict comparison after unequal radii');pairs++;if(expected)edges++;else miss++;if(!eq(z.q,Z))radicals++;
   }
 }
 const kmin=sub(sq(lambda[0]),qq);
 for(let i=0;i<n;i++){
  let ki=sub(sq(lambda[i]),qq);
  assert(cmp(ki,kmin)>=0&&cmp(ki,mul(R(9),kmin))<=0,'radius scale ≤9');etaBounds++;
  let z=shift(scale(R(-2),dotV(0,i)),add(sq(lambda[0]),sq(lambda[i])));
  assert(sign(shift(z,neg(mul(R(9),kmin))))<=0,'scaled distance ≤3');distBounds++;
 }
 for(let g=0;g<r;g++)for(let h=g+1;h<r;h++)for(let i=0;i<m;i++)for(let j=0;j<m;j++)if(i!==j){
  let ai=g*m+i,bi=h*m+i,aj=g*m+j,bj=h*m+j;
  let X=minus(dotV(aj,ai),dotV(aj,bi)),Y=minus(dotV(bj,ai),dotV(bj,bi)),nd=sub(sq(lambda[ai]),sq(lambda[bi]));
  assert(sign(X)<0&&sign(Y)>0&&sign(shift(scale(R(2),X),neg(nd)))<0&&sign(shift(scale(R(2),Y),neg(nd)))>0,'target-radius squeeze for actual unequal stock');squeezes++;
  assert(sign(minus(X,Y))<0,'actual difference strict obtuse');obtuse++;
 }
 
 const eps=R(1,100*m*m),xi=div(qq,kmin);
 const squareRad=z=>({p:add(sq(z.p),mul(sq(z.q),z.t)),q:mul(R(2),mul(z.p,z.q)),t:z.t});
 for(let g=0;g<r;g++)for(let h=g+1;h<r;h++){
  let eta0=div(sub(sq(lambda[g*m]),qq),kmin);
  for(let i=0;i<m;i++){
   let ai=g*m+i,bi=h*m+i,d2=shift(scale(R(-2),dotV(ai,bi)),add(sq(lambda[ai]),sq(lambda[bi])));
   assert(sign(shift(d2,neg(mul(kmin,sq(eps)))))<0,'actual close groups');close++;
   for(let j=0;j<m;j++){
    let aj=g*m+j,base=i===j?add(xi,eta0):add(xi,div(eta0,R(2))),actual=div(dotV(ai,aj).p,kmin),dev=sub(actual,base);
    assert(cmp(dev,mul(R(24),eps))<=0&&cmp(dev,neg(mul(R(24),eps)))>=0,'uniform Gram entry deviation');gram++;
    let X=minus(dotV(aj,ai),dotV(aj,bi)),xx=squareRad(X),bound=scale(mul(mul(R(9,4),sq(eps)),kmin),d2);
    assert(sign(minus(xx,bound))<=0,'actual normalized difference radial projection bound');projections++;
   }
  }
  assert(cmp(sub(div(eta0,R(2)),mul(R(24*m),eps)),R(1,4))>0,'actual Gershgorin conditioning');
 }
 return{m,r,a:fmt(a),d:m+Math.ceil(m/2),sites:n,pairs,edges,miss,radicals,distBounds,etaBounds,squeezes,obtuse,close,gram,projections,maxDenBits:lambda[n-1][1].toString(2).length};
}
let banks=[];
for(let m of [2,3,5,8])for(let r of [2])for(let a of [R(50000001,100000000),R(3,4),R(99999999,100000000)])banks.push(bank(m,r,a));
let out={banks:banks.length,sites:banks.reduce((s,x)=>s+x.sites,0),physicalLorentzComparisons:banks.reduce((s,x)=>s+x.pairs,0),edges:banks.reduce((s,x)=>s+x.edges,0),miss:banks.reduce((s,x)=>s+x.miss,0),radicalComparisons:banks.reduce((s,x)=>s+x.radicals,0),distanceBounds:banks.reduce((s,x)=>s+x.distBounds,0),radiusBounds:banks.reduce((s,x)=>s+x.etaBounds,0),targetSqueezes:banks.reduce((s,x)=>s+x.squeezes,0),strictObtuse:banks.reduce((s,x)=>s+x.obtuse,0),close: banks.reduce((s,x)=>s+x.close,0),gram: banks.reduce((s,x)=>s+x.gram,0),projections: banks.reduce((s,x)=>s+x.projections,0),maxDenBits:Math.max(...banks.map(x=>x.maxDenBits)),samples:banks};
console.log(JSON.stringify(out,null,2));
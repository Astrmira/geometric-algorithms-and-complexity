// Exact physical shallow zigzag strip, robust Radon virtual anchors,
// and same-row common quadratic shear. Run node check.js.
"use strict";
function ck(x,s){if(!x)throw Error(s)}
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a}
function f(a,b=1n){if(b<0n){a=-a;b=-b}let d=gcd(a,b);return [a/d,b/d]}
const z=f(0n),o=f(1n),
 add=(a,b)=>f(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>f(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),
 mul=(a,b)=>f(a[0]*b[0],a[1]*b[1]),div=(a,b)=>f(a[0]*b[1],a[1]*b[0]),
 sq=a=>mul(a,a),neg=a=>[-a[0],a[1]],abf=a=>[abs(a[0]),a[1]],
 cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,
 le=(a,b)=>cmp(a,b)<=0,lt=(a,b)=>cmp(a,b)<0,eq=(a,b)=>cmp(a,b)===0;
const sum=A=>A.reduce(add,z),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),norm2=p=>dot(p,p),
 subv=(a,b)=>a.map((x,i)=>sub(x,b[i])),mulv=(a,b)=>a.map(x=>mul(x,b)),addv=(a,b)=>a.map((x,i)=>add(x,b[i]));
const R={actualSphereRowMarks:0,actualShallowSigns:0,actualStripChecks:0,
 radonVirtualAnchors:0,radonTrueFeatureEqualities:0,anchorDeletionChecks:0,
 initialCentralChords:0,positiveCurvatureChordChecks:0,centralCandidates:0,
 ratioQuantileChecks:0,actualRatioInterpolationIdentities:0,guaranteedIntervalChecks:0,
 guaranteedSelectedMarks:0,actualSelectedMarks:0,actualShearedBarycenters:0,actualVarianceChecks:0,
 actualDeletionRealizations:0,trueOtherBallSignChecks:0,competitorExclusiveRealizations:0,
 actualCommonTNonzero:0,commonIntervalPositive:0,banks:[]};
const m=129,rho=f(1n,64n),w=f(1n,1n<<30n),kap=f(1n,1n<<12n),sig=f(1n,1n<<20n),
 slope=f(1n,3n),b=f(1n,10n),alpha=f(1n,5n),beta=f(-1n,7n),
 target=div(mul(sig,kap),f(2n)),den=1n<<70n;
function score(p){return sub(sub(sub(p[2],mul(alpha,p[0])),mul(beta,p[1])),mul(kap,norm2(p)))}
function trueRoot(C){
 function good(Z){return (Z*den*kap[1]-kap[0]*Z*Z)*C[1]>=C[0]*den*den*kap[1]}
 let lo=-den,hi=den;ck(!good(lo)&&good(hi),"exact physical sphere root bracket");
 while(hi-lo>1n){let md=(lo+hi)>>1n;if(good(md))hi=md;else lo=md}
 return f(hi,den);
}
const P=[];
for(let i=0;i<m;i++){
 const x=f(BigInt(i-64),128n),e=mul(w,f(BigInt((i*i*17+i*31)%43-21),21n)),
       y=add(add(mul(slope,x),b),e),
       C=add(add(mul(alpha,x),mul(beta,y)),add(mul(kap,add(sq(x),sq(y))),target)),
       zz=trueRoot(C),u=[x,y,zz],Q=norm2(u);
 ck(lt(z,score(u))&&le(score(u),mul(sig,kap)),"actual shallow strict sphere power");
 ck(le(abf(sub(sub(y,mul(slope,x)),b)),w),"actual zigzag thin strip");
 P.push([...u,Q]);R.actualSphereRowMarks++;R.actualShallowSigns++;R.actualStripChecks++;
}
// All feature combinations are exact rational. Six points in R4 yield a
// Radon partition, hence two disjoint actual representations of one fixed
// anchor. This replay tests resistance to one arbitrary deletion, while the
// theorem uses general Helly robustness.
function featureAvg(terms){let v=[z,z,z,z];
 for(const [i,w]of terms)v=addv(v,mulv(P[i],w));return v}
function radon(ids){
 ck(ids.length>=6,"robust anchor group size");const a=ids.slice(0,6),
 M=Array.from({length:5},(_,r)=>a.map(i=>r===0?o:P[i][r-1]));
 let piv=[],rr=0;
 for(let c=0;c<6&&rr<5;c++){
  let u=rr;while(u<5&&eq(M[u][c],z))u++;if(u===5)continue;
  [M[rr],M[u]]=[M[u],M[rr]];const val=M[rr][c];
  for(let j=c;j<6;j++)M[rr][j]=div(M[rr][j],val);
  for(let r=0;r<5;r++)if(r!==rr&&!eq(M[r][c],z)){
   const b=M[r][c];for(let j=c;j<6;j++)M[r][j]=sub(M[r][j],mul(b,M[rr][j]));
  }
  piv.push(c);rr++;
 }
 const free=Array.from({length:6},(_,i)=>i).find(i=>!piv.includes(i));ck(free!==undefined,"Radon nullspace");
 const ns=Array(6).fill(z);ns[free]=o;
 for(let r=0;r<rr;r++)ns[piv[r]]=neg(M[r][free]);
 ck(eq(sum(ns),z),"Radon zero affine sum");
 const pos=[],negp=[];for(let j=0;j<6;j++)if(lt(z,ns[j]))pos.push([a[j],ns[j]]);else if(lt(ns[j],z))negp.push([a[j],neg(ns[j])]);
 const tot=sum(pos.map(x=>x[1]));ck(lt(z,tot)&&eq(tot,sum(negp.map(x=>x[1]))),"Radon two positive parts");
 const rep=[pos,negp].map(A=>A.map(([i,w])=>[i,div(w,tot)])),P0=featureAvg(rep[0]),P1=featureAvg(rep[1]);
 ck(P0.every((x,i)=>eq(x,P1[i])),"exact true Radon 4-feature equality");R.radonTrueFeatureEqualities+=4;
 for(const i of a){ck(rep.some(T=>T.every(([j,w])=>j!==i)),"one-deletion robust anchor");R.anchorDeletionChecks++}
 R.radonVirtualAnchors++;return {P:P0,rep,ids:a};
}
function chord(X,Y,p){
 if(lt(Y.P[0],X.P[0]))[X,Y]=[Y,X];
 const dx=sub(Y.P[0],X.P[0]),t=div(sub(P[p][0],X.P[0]),dx),l=sub(o,t);
 ck(lt(z,t)&&lt(t,o),"bracketing actual projected x means");
 const V=addv(mulv(X.P,l),mulv(Y.P,t)),d=sub(V[3],P[p][3]),n=sub(V[1],P[p][1]),
  variance=add(sub(V[3],mul(f(2n),dot(P[p].slice(0,3),V.slice(0,3)))),P[p][3]);
 ck(le(div(sq(rho),f(3n)),d)&&le(sq(rho),variance),"actual chord curvature variance");R.positiveCurvatureChordChecks++;
 return {P:V,n,d,r:div(n,d),terms:[[X,l],[Y,t]]};
}
const A=radon(Array.from({length:16},(_,i)=>i)),B=radon(Array.from({length:16},(_,i)=>m-16+i));
const central=[];
for(let p=33;p<=95;p++){const c=chord(A,B,p);central.push({p,c});R.initialCentralChords++}
central.sort((a,b)=>cmp(a.c.r,b.c.r));
const lcnt=Math.floor(central.length/4),C0=radon(central.slice(0,lcnt).map(a=>a.p)),
 C1=radon(central.slice(-lcnt).map(a=>a.p));
function abAt(C){
 const t=div(sub(C.P[0],A.P[0]),sub(B.P[0],A.P[0])),l=sub(o,t),
  I=addv(mulv(A.P,l),mulv(B.P,t)),d=sub(I[3],C.P[3]),n=sub(I[1],C.P[1]);
 ck(lt(z,d),"actual central virtual curvature deficit positive");return {d,n,r:div(n,d)}
}
const r0=abAt(C0),r1=abAt(C1),Dr=sub(r1.r,r0.r),c=div(mul(rho,sq(rho)),f(18n));
ck(le(z,Dr),"ordered robust curvature ratio virtual quantiles");
const candidates=[];
for(const {p,c:AB}of central.slice(lcnt,central.length-lcnt)){
 ck(le(r0.r,AB.r)&&le(AB.r,r1.r),"true virtual ratio quantile sandwich");R.ratioQuantileChecks++;
 if(lt(abf(sub(P[p][0],C0.P[0])),rho)||lt(abf(sub(P[p][0],C1.P[0])),rho))continue;
 const q0=chord(lt(P[p][0],C0.P[0])?A:C0,lt(P[p][0],C0.P[0])?C0:B,p),
       q1=chord(lt(P[p][0],C1.P[0])?A:C1,lt(P[p][0],C1.P[0])?C1:B,p);
 for(const [q,C,T]of [[q0,C0,r0],[q1,C1,r1]]){
  const weight=q.terms.find(([a,w])=>a===C)[1],
   rhs=add(AB.r,mul(div(mul(weight,T.d),q.d),sub(AB.r,T.r)));
  ck(eq(q.r,rhs),"exact physical curvature-ratio chord interpolation identity");R.actualRatioInterpolationIdentities++;
 }
 const lo=sub(AB.r,mul(c,sub(r1.r,AB.r))),hi=add(AB.r,mul(c,sub(AB.r,r0.r))),quarter=div(mul(c,Dr),f(4n)),
  ll=add(lo,quarter),hh=sub(hi,quarter);
 ck(le(q1.r,lo)&&le(hi,q0.r)&&le(ll,hh),"actual guaranteed shared shear interval");R.guaranteedIntervalChecks++;
 const actualQuarter=div(sub(q0.r,q1.r),f(4n));
 candidates.push({p,q0,q1,ll,hh,quarter,realLo:add(q1.r,actualQuarter),realHi:sub(q0.r,actualQuarter)});
}
R.centralCandidates=candidates.length;ck(candidates.length>0,"nonempty actual rowwise candidate set");
let best=[],tstar=z;
for(const t of candidates.flatMap(p=>[p.ll,p.hh])){
 const S=candidates.filter(p=>le(p.ll,t)&&le(t,p.hh));if(S.length>best.length){best=S;tstar=t}
}
ck(best.length>0&&le(abf(tstar),div(mul(f(6n),w),sq(rho))),"guaranteed common row shear exists");
R.guaranteedSelectedMarks=best.length;
// The universal lower bound uses the quite pessimistic rho^3/18 factor.
// Independently use the exact two available chord ratios to identify an
// actual shared interval for more marks; this is a stronger local control.
best=[];
for(const t of candidates.flatMap(p=>[p.realLo,p.realHi])){const S=candidates.filter(p=>le(p.realLo,t)&&le(t,p.realHi));if(S.length>best.length){best=S;tstar=t}}
ck(best.length>=R.guaranteedSelectedMarks,"actual interval recovery");
R.actualSelectedMarks=best.length;if(!eq(tstar,z))R.actualCommonTNonzero++;if(lt(z,Dr))R.commonIntervalPositive++;
for(const {p,q0,q1,quarter}of best){
 const lo=sub(q1.n,mul(tstar,q1.d)),hi=sub(q0.n,mul(tstar,q0.d));
 ck(le(lo,z)&&le(z,hi),"opposite exact shear residual signs");
 const w1=eq(hi,lo)?z:div(neg(lo),sub(hi,lo)),w2=sub(o,w1),
  Q=addv(mulv(q0.P,w1),mulv(q1.P,w2)),V=add(sub(Q[3],mul(f(2n),dot(P[p].slice(0,3),Q.slice(0,3)))),P[p][3]);
 ck(eq(Q[0],P[p][0])&&eq(sub(Q[1],mul(tstar,Q[3])),sub(P[p][1],mul(tstar,P[p][3]))),"exact shared nonlinear projection barycenter");R.actualShearedBarycenters++;
 ck(le(sq(rho),V),"exact true Euclidean group variance");R.actualVarianceChecks++;
 // Reconstruct by genuine surviving physical labels after each one of four
 // representative deletion choices (all single-deletion possibilities for
 // each virtual anchor independently checked above).
 function realize(del){
  let terms=[];
  for(const [q,W]of [[q0,w1],[q1,w2]])for(const [C,U]of q.terms){
   const rep=C.rep.find(T=>T.every(([i,v])=>i!==del));
   ck(rep!==undefined,"virtual anchor survives real deletion");
   terms.push(...rep.map(([i,a])=>[i,mul(mul(a,U),W)]));
  }
  ck(terms.every(([i,a])=>i!==p&&i!==del&&lt(z,score(P[i].slice(0,3)))),"actual surviving own-hit labels");
  const F=featureAvg(terms);ck(F.every((x,i)=>eq(x,Q[i])),"actual physical surviving exact convex reconstruction");
  R.actualDeletionRealizations++;
  return terms;
 }
 for(const C of [A,B,C0,C1])realize(C.rep[0][0][0]);
 // A concrete second ordinary small ball with p as its only one marked
 // hit; all other row marks are genuine competitor misses, not merely
 // removed entries. Its center is p's physical coordinate.
 const center=P[p].slice(0,3),R2=f(1n,1n<<22n);
 for(let i=0;i<P.length;i++){
  const g=sub(R2,norm2(subv(P[i].slice(0,3),center)));
  ck((g[0]>0n)===(i===p),"actual competitor miss stock signs");R.trueOtherBallSignChecks++;
 }
 const terms=realize(-1);
 ck(terms.every(([i,a])=>le(sub(R2,norm2(subv(P[i].slice(0,3),center))),z)),"actual exclusive true competitor misses in exact shear bracket");
 R.competitorExclusiveRealizations++;
}
R.banks.push({m,central:central.length,candidates:candidates.length,selected:best.length,tNumeratorBits:abs(tstar[0]).toString(2).length,tSign:tstar[0]<0n?-1:tstar[0]>0n?1:0,tDenominatorBits:tstar[1].toString(2).length,
 robustDeletionControl:1,smallFiniteInterfaceControl:true});
console.log(JSON.stringify(R,null,2));

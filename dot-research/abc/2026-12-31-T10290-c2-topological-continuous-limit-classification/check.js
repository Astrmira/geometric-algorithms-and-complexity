"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let counter={assertions:0,horizontalReflectionBanks:0,verticalReflectionBanks:0,axisLineNonconcyclicTargets:0,reflectedEndpointSignPairs:0,angularIndependentQuadChecks:0,actualGenericFiveChecks:0,actualFittedSphereQuads:0,actualStrictOffSigns:0,actualCommonOrientationChecks:0,transverseLineBanks:0,exactAsymmetricDeterminants:0,oppositeProductPairs:0,exactPlanarInversionDeterminants:0,actualCoordinateCircleChecks:0};
function ck(ok,m){counter.assertions++;if(!ok)throw Error(m);}
function qck(a,b,m){ck(eq(a,b),m);}
const abs=a=>a[0]<0n?neg(a):a,le=(a,b)=>a[0]*b[1]<=b[0]*a[1],lt=(a,b)=>a[0]*b[1]<b[0]*a[1],sgn=a=>a[0]===0n?0:a[0]>0n?1:-1;
function rref(A,n){A=A.map(r=>r.slice());let piv=[],r=0;for(let j=0;j<n&&r<A.length;j++){let k=r;while(k<A.length&&!A[k][j][0])k++;if(k===A.length)continue;[A[r],A[k]]=[A[k],A[r]];let t=A[r][j];A[r]=A[r].map(x=>div(x,t));for(let i=0;i<A.length;i++)if(i!==r&&A[i][j][0])A[i]=minus(A[i],scale(A[r],A[i][j]));piv.push(j);r++;}return {A,piv};}
function solve(A,b){let n=A.length,R=rref(A.map((r,i)=>cat(r,[b[i]])),n);ck(R.piv.length===n,"invertible actual evaluation");return R.A.map(r=>r[n]);}
function rank(A,n){return rref(A,n).piv.length;}
function det(A){A=A.map(r=>r.slice());let d=O,n=A.length;for(let j=0;j<n;j++){let k=j;while(k<n&&!A[k][j][0])k++;if(k===n)return Z;if(k!==j){[A[j],A[k]]=[A[k],A[j]];d=neg(d);}let t=A[j][j];d=mul(d,t);for(let i=j+1;i<n;i++)if(A[i][j][0]){let s=div(A[i][j],t);for(let l=j;l<n;l++)A[i][l]=sub(A[i][l],mul(s,A[j][l]));}}return d;}
function combos(xs,k){let out=[];function rec(i,a){if(a.length===k){out.push(a.slice());return;}for(let j=i;j<=xs.length-(k-a.length);j++){a.push(xs[j]);rec(j+1,a);a.pop();}}rec(0,[]);return out;}
const B=p=>[O,p[0],p[1],sq(p[1])],phi=p=>cat(B(p),[sq(p[0])]),L=p=>cat([O],cat(p,[norm(p)])),G=p=>cat([O],cat(p,[norm(p)])),inv=p=>scale(p,div(O,norm(p)));
function ellpt(t,a,b){let D=add(O,sq(t));return[div(mul(a,sub(O,sq(t))),D),div(mul(b,mul(T,t)),D)];}
function fit(P){return cat(solve(P.map(B),P.map(p=>neg(sq(p[0])))),[O]);}
function ellipseOK(q){let C=q[3];if(C[0]<=0n)return false;let h=neg(div(q[1],T)),k=neg(div(q[2],mul(T,C))),r=sub(add(sq(h),mul(C,sq(k))),q[0]);return r[0]>0n;}
function sfit(P){let q=solve(P.map(p=>cat([O],p)),P.map(p=>neg(norm(p)))),c=scale(q.slice(1),neg(F(1,2))),r2=sub(norm(c),q[0]);ck(r2[0]>0n,"actual sphere positive radius");return{c,r2};}
let seed=7723;function rn(){seed=(1664525*seed+1013904223)>>>0;return Number(seed%199)-99;}
const ts=[F(1,9),F(2,7),F(5,11),F(7,8)];
for(let horiz of [true,false])for(let eps of [F(1,256),F(1,2048)]){
 let a=horiz?T:eps,b=horiz?eps:T,chart=p=>horiz?[p[0],add(p[1],pow(p[0],3))]:[add(p[0],pow(p[1],3)),p[1]],P0=ts.map(t=>ellpt(t,a,b)),mirrorT=ts.map(t=>horiz?neg(t):div(O,t)),P1=mirrorT.map(t=>ellpt(t,a,b)),
     line=P0.map(p=>horiz?[p[0],Z]:[Z,p[1]]),det0=det(line.map(p=>L(chart(p))));
 ck(det0[0]!==0n,"axis line four true nonconcyclic target images");counter.axisLineNonconcyclicTargets++;
 let s0=sgn(det(P0.map(B))),s1=sgn(det(P1.map(B))),l0=sgn(det(P0.map(p=>L(chart(p))))),l1=sgn(det(P1.map(p=>L(chart(p)))));
 ck(s0!==0&&s1===-s0,"exact reflected source B sign");
 ck(l0===sgn(det0)&&l1===l0,"both actual chart target determinants have nonzero limiting same sign");
 counter.reflectedEndpointSignPairs++;
 // Angular perturbation: keep endpoint signs and obtain every four independent.
 let base=[];
 for(let t0 of ts.concat(mirrorT)){
  let found=false;
  for(let j=0;j<128;j++){
   let tp=add(t0,F(j,1000000000)),p=ellpt(tp,a,b),trial=base.concat([p]),r=Math.min(4,trial.length);
   if(combos(trial,r).every(S=>rank(S.map(B),4)===r)){base=trial;found=true;break;}
  }
  ck(found,"angular generic role within tiny rational neighborhood");
 }
 for(let Q of combos(base,4)){ck(det(Q.map(B))[0]!==0n,"all four angular roles independent");counter.angularIndependentQuadChecks++;}
 ck(sgn(det(base.slice(0,4).map(B)))===s0&&sgn(det(base.slice(4).map(B)))===s1,"angular genericization keeps source flip");
 ck(sgn(det(base.slice(0,4).map(p=>L(chart(p)))))===l0&&sgn(det(base.slice(4).map(p=>L(chart(p)))))===l1,"angular genericization keeps target same sign");
 // Generic actual source labels, then genuine actual spheres for all mixed-role choices.
 let P,ids=base.map((_,i)=>i);
 for(let trial=0;trial<20;trial++){
  let temp=base.map(p=>plus(p,[F(rn(),10n**16n),F(rn(),10n**16n)]));
  if(combos(ids,5).every(I=>det(I.map(i=>phi(temp[i])))[0]!==0n)){P=temp;break;}
 }
 ck(!!P,"nearby generic actual source stock");
 for(let I of combos(ids,5)){ck(det(I.map(i=>phi(P[i])))[0]!==0n,"actual five rows generic");counter.actualGenericFiveChecks++;}
 let X=P.map(([x,y])=>[x,y,mul(F(1,10n**38n),sq(y))]),e0;
 for(let I of combos(ids,4)){
  let q=fit(I.map(i=>P[i]));ck(ellipseOK(q),"nearby genuine fitted ellipse");
  let sphere=sfit(I.map(i=>X[i])),e=sgn(div(det(I.map(i=>cat([O],X[i]))),det(I.map(i=>B(P[i])))));
  if(e0===undefined)e0=e;else{ck(e===e0,"actual common orientation component");counter.actualCommonOrientationChecks++;}
  for(let i of ids){let src=dot(q,phi(P[i])),phys=sub(norm(minus(X[i],sphere.c)),sphere.r2);
   if(I.includes(i)){qck(src,Z,"actual source fitted ellipse boundary");qck(phys,Z,"actual true sphere boundary");}
   else{ck(src[0]!==0n&&sgn(src)===sgn(phys),"each strict source off-sign exact physical sphere");counter.actualStrictOffSigns++;}
  }
  counter.actualFittedSphereQuads++;
 }
 if(horiz)counter.horizontalReflectionBanks++;else counter.verticalReflectionBanks++;
}
// Transverse transformed straight arcs with arbitrary asymmetric parameter velocities.
const vv=[[O,Z],[F(3,5),F(4,5)]],pole=[F(5,7),F(-3,8)],dAxes=det(vv);
for(let bank=0;bank<4;bank++){
 let AP=a=>mul(F(bank+1),pow(a,3+bank)),AM=a=>mul(F(2),pow(a,5)),BP=b=>mul(F(3),pow(b,2+bank)),BM=b=>pow(b,4),signs=[];
 for(let [a,b] of [[F(1,2),F(1,512)],[F(1,512),F(1,2)],[F(1,4),F(1,4)],[F(1,5),F(1,3)]]){
  let ap=AP(a),am=AM(a),bp=BP(b),bm=BM(b),X=[scale(vv[0],ap),scale(vv[1],bp),scale(vv[0],neg(am)),scale(vv[1],neg(bm))],P=[[a,Z],[Z,b],[neg(a),Z],[Z,neg(b)]],
      dx=det(X.map(L)),ds=det(P.map(B)),diff=sub(mul(bp,bm),mul(ap,am)),formula=mul(dAxes,mul(add(ap,am),mul(add(bp,bm),diff)));
  qck(ds,mul(F(4),mul(a,pow(b,3))),"exact source cardinal determinant");
  qck(dx,formula,"exact asymmetric transverse target determinant");
  ck(sgn(dx)===sgn(diff)*sgn(dAxes),"product difference sign independent of asymmetric rates");
  signs.push(sgn(dx));counter.exactAsymmetricDeterminants++;
  let W=X.map(p=>minus(p,pole)),Y=W.map(inv),den=W.reduce((m,x)=>mul(m,norm(x)),O);
  qck(det(Y.map(L)),neg(div(dx,den)),"planar inversion true homogeneous determinant sign");
  counter.exactPlanarInversionDeterminants++;
 }
 ck(signs[0]===-signs[1]&&signs[0]!==0,"opposite product choices necessarily flip");counter.oppositeProductPairs++;
 for(let v of vv){
  let X=[F(-1),F(-1,4),F(1,3),F(5,7)].map(a=>scale(v,a)),Y=X.map(x=>inv(minus(x,pole)));
  qck(det(Y.map(L)),Z,"inverse transverse straight line is actual generalized circle");
  counter.actualCoordinateCircleChecks++;
 }
 counter.transverseLineBanks++;
}
console.log(JSON.stringify(counter,null,2));

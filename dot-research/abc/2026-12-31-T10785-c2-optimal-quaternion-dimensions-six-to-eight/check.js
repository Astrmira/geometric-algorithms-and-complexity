"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let maxerrs=[Z,Z,Z,Z];function errRatio(i,e,t){let q=div(abs(e),sq(t)); if(lt(maxerrs[i],q))maxerrs[i]=q;}

let counter={assertions:0,threeByThreeExtensionBanks:0,threeByThreeCrossChecks:0,canonicalEliminationBanks:0,canonicalResidualElimination:0,rankThreeShiftControls:0,rankThreeActualPhysicalPoints:0,actualAffineRankEleven:0,trueSpherePowersBeforeAfter:0,compressedSpherePowers:0,positivePhysicalRadii:0,actualCanonicalBoundaryRanks:0,canonicalInteriorRanks:0,canonicalExceptionalRankRays:0};
function ck(ok,m){counter.assertions++;if(!ok)throw Error(m);}
function qck(a,b,m){ck(eq(a,b),m);}
const abs=a=>a[0]<0n?neg(a):a,le=(a,b)=>a[0]*b[1]<=b[0]*a[1],lt=(a,b)=>a[0]*b[1]<b[0]*a[1];
const tr=A=>A[0].map((_,i)=>A.map(r=>r[i])),mv=(A,x)=>A.map(r=>dot(r,x));
function rank(A,n){let R=A.map(r=>r.slice()),r=0;for(let j=0;j<n&&r<R.length;j++){let k=r;while(k<R.length&&!R[k][j][0])k++;if(k===R.length)continue;[R[r],R[k]]=[R[k],R[r]];let v=R[r][j];R[r]=R[r].map(x=>div(x,v));for(let i=r+1;i<R.length;i++)if(R[i][j][0])R[i]=minus(R[i],scale(R[r],R[i][j]));r++;}return r;}
const cmul=(a,b)=>[sub(mul(a[0],b[0]),mul(a[1],b[1])),add(mul(a[0],b[1]),mul(a[1],b[0]))];
const qmul=(a,b)=>{let [w,x,y,z]=a,[W,X,Y,Z]=b;return[
 sub(sub(sub(mul(w,W),mul(x,X)),mul(y,Y)),mul(z,Z)),
 add(add(mul(w,X),mul(x,W)),sub(mul(y,Z),mul(z,Y))),
 add(add(mul(w,Y),mul(y,W)),sub(mul(z,X),mul(x,Z))),
 add(add(mul(w,Z),mul(z,W)),sub(mul(x,Y),mul(y,X)))
];};
let seed=9817;function rn(){seed=(1664525*seed+1013904223)>>>0;return Number(seed%31)-15;}

function J(u){let v=[];for(let i=0;i<u.length;i+=2)v.push(neg(u[i+1]),u[i]);return v;}
const sgn=a=>a[0]===0n?0:(a[0]>0n?1:-1);
function assertV(a,b,m){ck(a.length===b.length,m+" length");for(let i=0;i<a.length;i++)qck(a[i],b[i],m);}
function key(a){return a.map(x=>x.join("/")).join(",");}
function quadratic(q,U,E,M,u,v){return add(add(add(mul(q.a,U),mul(q.c,E)),dot(q.b,M)),add(add(dot(q.D,u),mul(q.G,v)),q.H));}
const l=F(3,4);
function genericQ(s,j){return {a:F(j+3),c:F(j+4),b:Array.from({length:s},(_,i)=>F((i*3+j*7)%11-5,7)),D:Array.from({length:s},(_,i)=>F((i*7+j*3)%13-6,11)),G:F(j-3,9),H:F(-j-1)};}

const conj=u=>[u[0],...scale(u.slice(1),neg(O))],i=unit(4,1),j=unit(4,2),k=unit(4,3);
function formulaA(s,u){return [...u,...zeros(4-s)];}
function baseV(s,v){return s===1?v:s===2?[...v,Z]:[...v,Z,Z];}
function baseL(s,u){if(s===1)return zeros(4);if(s===2)return [Z,Z,Z,add(div(u[0],F(3)),div(u[1],F(4)))];return [Z,Z,add(div(u[0],F(3)),div(u[2],F(7))),div(u[1],T)];}
function projV(s,v){return v.map((x,h)=>h<5-s?x:Z);}
function projN(s,v){return minus(v,projV(s,v));}
function orthBasis(P){let p0=P[0],E=[];for(let p of P){let r=minus(p,p0);for(let e of E)r=minus(r,scale(e,div(dot(e,r),norm(e))));if(norm(r)[0])E.push(r);if(E.length===11)break;}return {p0,E};}
function project(b,x){let r=minus(x,b.p0),p=b.p0.slice();for(let e of b.E)p=plus(p,scale(e,div(dot(e,r),norm(e))));return p;}
function physical(first,z,a,Fp,swapped){
 let U=norm(a),E=norm(z),d=add(O,swapped?E:U),head=sub(swapped?E:U,O),tail=swapped?[...scale(z,T),...scale(a,T)]:[...scale(a,T),...scale(z,T)],X=scale([head,...tail,...scale(Fp,T)],div(O,d));return {d,X};
}
function sphere(q,swapped){
 let coeff=div(swapped?q.alpha:q.c,F(4)),radial=div(sub(swapped?q.c:q.alpha,q.H),T),
  lin=[radial,...scale(swapped?q.Wz:q.Wa,F(1,2)),...scale(swapped?q.Wa:q.Wz,F(1,2)),...scale(q.b,F(1,2))],
  constant=sub(div(add(swapped?q.c:q.alpha,q.H),T),coeff),center=scale(lin,neg(div(O,mul(T,coeff)))),r2=sub(norm(center),div(constant,coeff));
 ck(coeff[0]>0n&&r2[0]>0n,"actual true positive sphere coefficient + radius");counter.positivePhysicalRadii++;return {coeff,center,r2};
}

function JmatOf(cols,n,which){let frame=[...cols,n],mat=frame.map(v=>frame.map(w=>dot(v,which(w))));return mat;}
const Rquat=[F(3,5),Z,F(4,5),Z];
for(let n=0;n<4;n++){
 let r=n===0?[O,Z,Z,Z]:n===1?Rquat:n===2?[F(1,3),F(2,3),F(2,3),Z]:[F(1,2),F(1,2),F(1,2),F(1,2)],
   cols=Array.from({length:3},(_,h)=>qmul(unit(4,h),r)),normal=qmul(k,r),
   Jmat=JmatOf(cols,normal,x=>qmul(i,x)),Kmat=JmatOf(cols,normal,x=>qmul(j,x));
 for(let h=0;h<4;h++)for(let l=0;l<4;l++){
  qck(add(Jmat[h][l],Jmat[l][h]),Z,"square extension J skew");qck(add(Kmat[h][l],Kmat[l][h]),Z,"square extension K skew");
  qck(dot(Jmat.map(r=>r[h]),Jmat.map(r=>r[l])),h===l?O:Z,"square extension J orthogonal");
  qck(dot(Kmat.map(r=>r[h]),Kmat.map(r=>r[l])),h===l?O:Z,"square extension K orthogonal");
  qck(add(dot(Jmat[h],Kmat.map(r=>r[l])),dot(Kmat[h],Jmat.map(r=>r[l]))),Z,"actual full-square anticommutation before restricting 3D frame");counter.threeByThreeCrossChecks++;
 }
 for(let rep=0;rep<30;rep++){let u=Array.from({length:3},()=>F(rn(),11)),v=Array.from({length:3},()=>F(rn(),13)),a=[...u,Z],z=zeros(4);for(let h=0;h<3;h++)z=plus(z,scale(cols[h],v[h]));let B=qmul(a,z);qck(norm(B),mul(norm(u),norm(v)),"actual three-by-three norm compose");}
 counter.threeByThreeExtensionBanks++;
}
for(let s of [3,4])for(let variant=0;variant<3;variant++){
 let normal=variant===0?k:variant===1?qmul(k,Rquat):qmul(k,[F(1,2),F(1,2),F(1,2),F(1,2)]),
   R=variant===0?[O,Z,Z,Z]:variant===1?Rquat:[F(1,2),F(1,2),F(1,2),F(1,2)],
   cols=Array.from({length:3},(_,h)=>qmul(unit(4,h),R)),
   lambda=Array.from({length:s},(_,h)=>F(h*3-2,7)),y=zeros(4);
 for(let h=0;h<s;h++)y=minus(y,scale(qmul(unit(4,h),normal),lambda[h]));
 for(let rep=0;rep<40;rep++){
  let u=Array.from({length:s},()=>F(rn(),11)),v=Array.from({length:3},()=>F(rn(),13)),a=formulaA(s,u),z=scale(normal,dot(lambda,u));for(let h=0;h<3;h++)z=plus(z,scale(cols[h],v[h]));let Fp=qmul(a,z),zp=plus(z,qmul(conj(a),y)),Fpp=qmul(a,zp);
  qck(dot(zp,normal),Z,"exact single residual eliminated by quaternion shift");
  qck(norm(zp),add(add(norm(z),mul(T,dot(y,Fp))),mul(norm(y),norm(a))),"true residual elimination feature identity");
  assertV(Fpp,plus(Fp,scale(y,norm(a))),"true mixed shift identity");counter.canonicalResidualElimination++;
 }
 counter.canonicalEliminationBanks++;
}
// Nonzero two-normal residual s=4,t=2: cancel first exactly, leaving rank one, then swap.
let lambda1=[F(1,3),F(1,5),Z,Z],lambda2=[Z,Z,F(1,7),F(1,9)],y=zeros(4);
for(let h=0;h<4;h++)y=minus(y,scale(qmul(unit(4,h),j),lambda1[h]));
let zmap=[],rankRows=[[],[]];
for(let h=0;h<6;h++){let a=h<4?unit(4,h):zeros(4),v=h>=4?unit(2,h-4):zeros(2),z=[...v,dot(lambda1,a),dot(lambda2,a)],zp=plus(z,qmul(conj(a),y));zmap.push(zp);if(h<4){rankRows[0].push(zp[2]);rankRows[1].push(zp[3]);}}
ck(rank(zmap,4)===3,"exact shifted linear quaternion rank three");ck(rank(rankRows,4)===1,"one residual remains, one killed");counter.rankThreeShiftControls++;
let recs=[];
for(let n=0;n<36;n++){
 let a=n===0?zeros(4):Array.from({length:4},()=>F(rn(),11)),v=n===0?zeros(2):Array.from({length:2},()=>F(rn(),13)),z=[...v,dot(lambda1,a),dot(lambda2,a)],zp=plus(z,qmul(conj(a),y)),U=norm(a),E=norm(z),Ep=norm(zp),F0=qmul(a,z),Fp=qmul(a,zp);
 qck(zp[2],Z,"exact first residual canceled at every point");qck(norm(Fp),mul(U,Ep),"actual swapped norm composition");
 let P=physical(false,z,a,F0,false),Q=physical(false,zp,a,Fp,true);qck(norm(P.X),add(O,div(mul(F(4),E),P.d)),"actual original norm formula");qck(norm(Q.X),add(O,div(mul(F(4),U),Q.d)),"actual swapped norm formula");
 recs.push({a,z,zp,U,E,Ep,F0,Fp,P,Q});counter.rankThreeActualPhysicalPoints+=2;
}
let bp=orthBasis(recs.map(r=>r.P.X)),bq=orthBasis(recs.map(r=>r.Q.X));
for(let [basis,nm] of [[bp,"P"],[bq,"Q"]]){ck(basis.E.length===11,"actual affine dimension eleven");counter.actualAffineRankEleven++;ck(rank(recs.map(r=>[O,...r[nm].X,norm(r[nm].X)]),15)===13,"actual minimal full homogeneous rank13");for(let r of recs)assertV(project(basis,r[nm].X),r[nm].X,"actual physical source points lie on exact affine hull");}
for(let qid=0;qid<6;qid++){
 let q={alpha:F(qid+2),c:F(qid+3),b:Array.from({length:4},(_,h)=>F((qid*5+h*3)%11-5,9)),Wa:Array.from({length:4},(_,h)=>F((h*5+qid)%7-3,11)),Wz:Array.from({length:4},(_,h)=>F((h*7+qid*3)%13-6,13)),H:F(-qid-1)};
 ck(sub(q.alpha,div(norm(q.b),mul(F(4),q.c)))[0]>0n,"strict PD true source");
 let qo={...q,alpha:add(add(q.alpha,mul(q.c,norm(y))),dot(q.b,y)),b:plus(q.b,scale(y,mul(T,q.c))),Wa:plus(q.Wa,Array.from({length:4},(_,h)=>dot(q.Wz,qmul(conj(unit(4,h)),y))))};
 for(let [sp,basis,nm] of [[sphere(qo,false),bp,"P"],[sphere(q,true),bq,"Q"]]){
  let cp=project(basis,sp.center),rp=sub(sp.r2,norm(minus(sp.center,cp)));ck(sp.coeff[0]>0n&&sp.r2[0]>0n&&rp[0]>0n,"true ordinary and compressed sphere positive");counter.positivePhysicalRadii++;
  for(let r of recs){let src=add(add(mul(q.alpha,r.U),mul(q.c,r.Ep)),add(dot(q.b,r.Fp),add(dot(q.Wa,r.a),add(dot(q.Wz,r.zp),q.H)))),power=sub(norm(minus(r[nm].X,sp.center)),sp.r2),red=sub(norm(minus(r[nm].X,cp)),rp);qck(power,div(src,mul(sp.coeff,r[nm].d)),"actual ordinary sphere power exact");qck(red,power,"actual compressed Euclidean sphere power exact");counter.trueSpherePowersBeforeAfter++;counter.compressedSpherePowers++;}
 }
}
// Physical quadratic matrix ranks, independent from row-count proof.
function homogeneousQ(s,t,alpha,c,b,x){let a=formulaA(s,x.slice(0,s)),z=[...x.slice(s),...zeros(4-t)];return add(add(mul(alpha,norm(a)),mul(c,norm(z))),dot(b,qmul(a,z)));}
function matrixQ(s,t,alpha,c,b){let m=s+t,e=Array.from({length:m},(_,i)=>unit(m,i)),diag=e.map(x=>homogeneousQ(s,t,alpha,c,b,x));return e.map((u,h)=>e.map((v,l)=>h===l?diag[h]:div(sub(sub(homogeneousQ(s,t,alpha,c,b,plus(u,v)),diag[h]),diag[l]),T)));}
for(let [s,t] of [[2,4],[3,3],[3,4],[4,4]]){
 ck(rank(matrixQ(s,t,O,Z,zeros(4)),s+t)===s,"pure additional PSD ray exact rank");if(s<=3)counter.canonicalExceptionalRankRays++;
 for(let rep=0;rep<75;rep++){
  let y=rep<15&&t===3?scale(unit(4,2),F(rep-7,9)):Array.from({length:4},()=>F(rn(),7)),c=F(rep%4+1),b=scale(y,mul(T,c)),alpha=mul(c,norm(y)),expected;
  // for A=span(1,i,j), V=span(1,i,j), A*k=span(k,-j,i), normal 1.
  let normalZero=t===3?(!y[1][0]&&!y[2][0]&&!y[3][0]):false;
  if(t===3&&rep<15){y=scale(unit(4,0),F(rep-7,9));b=scale(y,mul(T,c));alpha=mul(c,norm(y));normalZero=true;}
  expected=t===4?4:normalZero?3:4;
  ck(rank(matrixQ(s,t,alpha,c,b),s+t)===expected,"exact actual canonical boundary PSD rank");counter.actualCanonicalBoundaryRanks++;if(expected<=3)counter.canonicalExceptionalRankRays++;
  ck(rank(matrixQ(s,t,add(alpha,O),c,b),s+t)===s+t,"strict interior PSD form full rank");counter.canonicalInteriorRanks++;
 }
}
console.log(JSON.stringify(counter,null,2));
"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let maxerrs=[Z,Z,Z,Z];function errRatio(i,e,t){let q=div(abs(e),sq(t)); if(lt(maxerrs[i],q))maxerrs[i]=q;}

let counter={assertions:0,rectangularExtensionBanks:0,rectangularExtensionChecks:0,residualLinearRecovery:0,splitBanks:0,actualRankFourDenominators:0,physicalPoints:0,blockShiftIdentity:0,actualAffineRankTen:0,orthogonalProjectionCenterChecks:0,actualTrueSphereBanks:0,exactSpherePowers:0,compressedSpherePowers:0,actualPositiveRadii:0};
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
// Exact square skew extension in both argument orders, including nontrivial rational orthogonal isometry of the R3 columns.
for(let left of [true,false])for(let variant=0;variant<3;variant++){
 let a=[F(3,5),F(4,5),Z,Z],cols=Array.from({length:3},(_,h)=>variant===0?unit(4,h):variant===1?qmul(a,unit(4,h)):qmul(unit(4,h),a)),
  normal=variant===0?k:variant===1?qmul(a,k):qmul(k,a),
  frame=[...cols,normal],Jc=x=>left?qmul(i,x):qmul(x,i),A2=cols.map(Jc),
  K=cols.map(v=>A2.map(w=>dot(v,w))),ww=A2.map(w=>dot(w,normal));
 for(let n=0;n<3;n++)for(let m=0;m<3;m++){qck(add(K[n][m],K[m][n]),Z,"rectangular cross block skew");qck(add(dot(K.map(r=>r[n]),K.map(r=>r[m])),mul(ww[n],ww[m])),n===m?O:Z,"rectangular orthogonal coefficient block");}
 qck(norm(ww),O,"last row unit");assertV(mv(K,ww),zeros(3),"odd skew block null row vector");
 let Jext=K.map((r,h)=>[...r,neg(ww[h])]);Jext.push([...ww,Z]);
 for(let x=0;x<4;x++)for(let y=0;y<4;y++){qck(add(Jext[x][y],Jext[y][x]),Z,"extended square skew");qck(dot(Jext.map(r=>r[x]),Jext.map(r=>r[y])),x===y?O:Z,"extended square orthogonal");counter.rectangularExtensionChecks++;}
 counter.rectangularExtensionBanks++;
}
function orthBasis(P){let p0=P[0],E=[];for(let p of P){let r=minus(p,p0);for(let e of E)r=minus(r,scale(e,div(dot(e,r),norm(e))));if(norm(r)[0])E.push(r);if(E.length===10)break;}return {p0,E};}
function project(b,x){let r=minus(x,b.p0),p=b.p0.slice();for(let e of b.E)p=plus(p,scale(e,div(dot(e,r),norm(e))));return p;}
function physical(first,z,a,Fp,swapped){
 let U=norm(a),E=norm(z),d=add(O,swapped?E:U),head=sub(swapped?E:U,O),tail=swapped?[...scale(z,T),...scale(a,T)]:[...scale(a,T),...scale(z,T)],X=scale([head,...tail,...scale(Fp,T)],div(O,d));return {d,X};
}
function sphere(q,swapped){
 let coeff=div(swapped?q.alpha:q.c,F(4)),radial=div(sub(swapped?q.c:q.alpha,q.H),T),
  lin=[radial,...scale(swapped?q.Wz:q.Wa,F(1,2)),...scale(swapped?q.Wa:q.Wz,F(1,2)),...scale(q.b,F(1,2))],
  constant=sub(div(add(swapped?q.c:q.alpha,q.H),T),coeff),center=scale(lin,neg(div(O,mul(T,coeff)))),r2=sub(norm(center),div(constant,coeff));
 ck(coeff[0]>0n&&r2[0]>0n,"actual true positive sphere coefficient + radius");counter.actualPositiveRadii++;return {coeff,center,r2};
}
for(let s of [1,2,3]){
 let t=5-s,y=s===1?zeros(4):s===2?scale(k,F(11)):scale(k,F(-11)),records=[],ids=[new Set(),new Set()];
 let zmap=[];
 for(let h=0;h<5;h++){let u=h<s?unit(s,h):zeros(s),v=h>=s?unit(t,h-s):zeros(t),a=formulaA(s,u),z=plus(baseV(s,v),baseL(s,u));zmap.push(plus(z,qmul(conj(a),y)));}
 ck(rank(zmap,4)===4,"true shifted linear map onto H");counter.actualRankFourDenominators++;
 for(let n=0;n<31;n++){
  let u=n===0?zeros(s):Array.from({length:s},()=>F(rn(),11)),v=n===0?zeros(t):Array.from({length:t},()=>F(rn(),13)),a=formulaA(s,u),zv=baseV(s,v),L=baseL(s,u),z=plus(zv,L),U=norm(a),E=norm(z),F0=qmul(a,z),w=qmul(a,L),dshift=qmul(conj(a),y),zp=plus(z,dshift),Ep=norm(zp),Fp=qmul(a,zp),vprime=plus(zv,projV(s,dshift)),Lp=plus(L,projN(s,dshift));
  qck(norm(F0),mul(U,E),"actual norm composition");qck(norm(Fp),mul(U,Ep),"actual shifted norm composition");
  qck(Ep,add(add(E,mul(T,dot(y,F0))),mul(norm(y),U)),"entire shifted norm coefficient identity");
  assertV(Fp,plus(F0,scale(y,U)),"entire shifted mixed coefficient identity");assertV(zp,plus(vprime,Lp),"source graph shear retains shifted z");counter.blockShiftIdentity++;
  if(U[0]){
   assertV(qmul(conj(a),w),scale(L,U),"rectangular residual recovered linear missing block");
   for(let h=0;h<t;h++)qck(dot(w,qmul(a,baseV(s,unit(t,h)))),Z,"residual orthogonal to entire mixed fiber");
   qck(norm(w),mul(U,norm(L)),"rectangular norm divisibility");
   if(s===3){for(let N of [j,k]){let p=dot(w,qmul(a,N));qck(p,mul(U,dot(L,N)),"three-variable scalar cubic divides by U");}}
   counter.residualLinearRecovery++;
  }
  let P=physical(false,z,a,F0,false),Q=physical(false,zp,a,Fp,true);
  qck(norm(P.X),add(O,div(mul(F(4),E),P.d)),"original actual norm formula");
  qck(norm(Q.X),add(O,div(mul(F(4),U),Q.d)),"swapped actual norm formula");
  ck(!ids[0].has(key(P.X))&&!ids[1].has(key(Q.X)),"both physical charts injective sampled points");ids[0].add(key(P.X));ids[1].add(key(Q.X));
  records.push({u,v,a,z,zp,U,E,Ep,F0,Fp,P,Q});counter.physicalPoints+=2;
 }
 let bp=orthBasis(records.map(r=>r.P.X)),bq=orthBasis(records.map(r=>r.Q.X));
 for(let [B,nm] of [[bp,"P"],[bq,"Q"]]){
  ck(B.E.length===10,"true physical affine hull exactly dimension ten");counter.actualAffineRankTen++;
  for(let r of records)assertV(project(B,r[nm].X),r[nm].X,"all actual physical stock lies in the affine hull");
  // rank of homogeneous features incl physical power gives 12.
  ck(rank(records.map(r=>[O,...r[nm].X,norm(r[nm].X)]),15)===12,"true homogeneous rank twelve after exact affine compression");
 }
 for(let qid=0;qid<5;qid++){
  let q={alpha:F(qid+2),c:F(qid+3),b:Array.from({length:4},(_,h)=>F((qid*5+h*3)%11-5,9)),Wa:Array.from({length:4},(_,h)=>F((h*5+qid)%7-3,11)),Wz:Array.from({length:4},(_,h)=>F((h*7+qid*3)%13-6,13)),H:F(-qid-1)};
  ck(sub(q.alpha,div(norm(q.b),mul(F(4),q.c)))[0]>0n,"strict PD source before swapping");
  let qo={...q,alpha:add(add(q.alpha,mul(q.c,norm(y))),dot(q.b,y)),b:plus(q.b,scale(y,mul(T,q.c))),Wa:plus(q.Wa,Array.from({length:4},(_,h)=>dot(q.Wz,qmul(conj(unit(4,h)),y))))},
   so=sphere(qo,false),sn=sphere(q,true);counter.actualTrueSphereBanks+=2;
  for(let [sp,basis,nm] of [[so,bp,"P"],[sn,bq,"Q"]]){
   let cp=project(basis,sp.center),rp=sub(sp.r2,norm(minus(sp.center,cp)));
   ck(rp[0]>0n,"restricted true sphere radius still positive");counter.actualPositiveRadii++;
   for(let e of basis.E){qck(dot(minus(sp.center,cp),e),Z,"true orthogonal center projection");counter.orthogonalProjectionCenterChecks++;}
   for(let r of records){
    let src=add(add(mul(q.alpha,r.U),mul(q.c,r.Ep)),add(dot(q.b,r.Fp),add(dot(q.Wa,r.a),add(dot(q.Wz,r.zp),q.H)))),
     power=sub(norm(minus(r[nm].X,sp.center)),sp.r2),red=sub(norm(minus(r[nm].X,cp)),rp);
    qck(power,div(src,mul(sp.coeff,r[nm].d)),"actual physical sphere power equals genuine source power");
    qck(red,power,"actual sphere power exactly preserved by orthogonal affine-hull compression");counter.exactSpherePowers++;counter.compressedSpherePowers++;
   }
  }
 }
 counter.splitBanks++;
}
console.log(JSON.stringify(counter,null,2));
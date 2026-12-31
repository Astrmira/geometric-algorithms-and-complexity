"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let maxerrs=[Z,Z,Z,Z];function errRatio(i,e,t){let q=div(abs(e),sq(t)); if(lt(maxerrs[i],q))maxerrs[i]=q;}

let counter={assertions:0,squareOutputCanonicalRecoveryBanks:0,projectionQuadraticChecks:0,mixedShearChecks:0,remainingAffineChecks:0,sosAfterRecoveryChecks:0,deformedOddSourceBanks:0,deformedHomogeneousRankChecks:0,deformedDenominatorRankChecks:0,deformedActualDistinctPoints:0,deformedSOSChecks:0,deformedPositiveMixedForms:0,deformedTrueOrdinarySphereChecks:0,deformedExactPowerChecks:0,deformedSourceSphereSigns:0,deformedNoRankOneFiniteControls:0};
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
for(let [s,B] of [[2,cmul],[4,qmul]]){
 // E=I kernel whitening; canonical numerator (radial,2u,v,B(u,v)).
 let t=s,d=1+s+t+t,split=1+s+t,C=Array.from({length:t},(_,i)=>Array.from({length:s},(_,j)=>F((i*3+j)%7-3,9))),
     w=Array.from({length:d},(_,i)=>i<split?F((i%5)-2,7):Z);
 function raw(u,v){let D=add(O,norm(u)),v0=plus(v,mv(C,u)),base=[sub(norm(u),O),...scale(u,T),...v0,...B(u,v0)],
   e=add(D,norm(v0)),l=plus(base,scale(w,D)),ee=add(add(e,mul(T,dot(w,base))),mul(norm(w),D));return{D,l,e:ee};}
 function hom2(u){let a=raw(u,zeros(t)).l,b=raw(scale(u,neg(O)),zeros(t)).l,z=raw(zeros(s),zeros(t)).l;return scale(minus(plus(a,b),scale(z,T)),F(1,2));}
 let bp=hom2(unit(s,0));bp=bp.map((x,i)=>i<split?x:Z);
 function recovered(u,v){let a=raw(u,minus(v,mv(C,u))),l=minus(a.l,scale(bp,a.D)),e=add(sub(a.e,mul(T,dot(bp,a.l))),mul(norm(bp),a.D));return{d:a.D,l,e};}
 for(let rep=0;rep<30;rep++){
  let u=Array.from({length:s},()=>F(rn(),11)),v=Array.from({length:t},()=>F(rn(),13)),b2=hom2(u),proj=b2.map((x,i)=>i<split?x:Z),expected=scale(bp,norm(u));
  for(let i=0;i<d;i++)qck(proj[i],expected[i],"quadratic S-perp projection purely denominator norm");counter.projectionQuadraticChecks++;
  let rem=minus(b2,proj).slice(split),mixed=B(u,mv(C,u));for(let j=0;j<t;j++)qck(rem[j],mixed[j],"square-output mixed quadratic removable by exact source shear");counter.mixedShearChecks++;
  let p=recovered(u,v),q=recovered(u,zeros(t)),l0=recovered(zeros(s),zeros(t)).l,aff=l0.slice();
  for(let j=0;j<s;j++){let ej=recovered(unit(s,j),zeros(t)).l;aff=plus(aff,scale(minus(ej,l0),u[j]));}
  for(let j=0;j<d;j++)qck(q.l[j],aff[j],"remaining b(u) exactly affine after square-output recovery");counter.remainingAffineChecks++;
  qck(norm(p.l),mul(p.d,p.e),"exact actual translated/sheared SOS identity");qck(q.e,recovered(zeros(s),zeros(t)).e,"e on kernel-zero slice is constant");counter.sosAfterRecoveryChecks++;
 }
 counter.squareOutputCanonicalRecoveryBanks++;
}
// Explicit deformed optimal opposite-rectangular W, rational J,L,R.
function J(u){let v=[];for(let i=0;i<u.length;i+=2)v.push(neg(u[i+1]),u[i]);return v;}
for(let s of [4,6]){
 let m=s+1,k=s+2,d=m+k-1,L=d+2,ell=u=>mul(F(3,4),u[0]),Ru=u=>u.map((x,i)=>i===0?mul(F(5,4),x):x),
     mixed=(u,v)=>plus(scale(u,v),scale(J(u),ell(u))),phi=(u,v)=>[O,...u,v,norm(u),add(sq(v),sq(ell(u))),...mixed(u,v)];
 let M=Array.from({length:L},()=>zeros(L));M[0][0]=O;M[0][m+1]=O; // d
 for(let j=0;j<s;j++)M[1+j][m+3+j]=O; // mixed
 M[1+s][m]=O; // v
 M[2+s][0]=O; // constant
 for(let j=0;j<s;j++)M[3+s+j][1+j]=j===0?F(5,4):O; // Ru
 M[L-1][0]=O;M[L-1][m+2]=O; // e
 ck(rank(M,L)===L,"deformed actual Lorentz feature basis full");counter.deformedHomogeneousRankChecks++;
 let den=Array.from({length:m},(_,i)=>i<s?unit(m,i):zeros(m));ck(rank(den,m)===s,"deformed prescribed denominator quadratic rank");counter.deformedDenominatorRankChecks++;
 let UV=[],Xs=[],ds=[];
 for(let rep=0;rep<50;rep++){
  let u=Array.from({length:s},()=>F(rn(),13)),v=F(rn(),9),D=add(O,norm(u)),l=[...mixed(u,v),v,O,...Ru(u)],e=add(O,add(sq(v),sq(ell(u)))),X=scale(l,div(O,D)),g=mv(M,phi(u,v));
  qck(norm(l),mul(D,e),"deformed exact SOS identity");qck(norm(X),div(e,D),"actual physical deformed norm square");
  for(let j=0;j<L;j++)qck(g[j],[D,...l,e][j],"actual full homogeneous deformed feature basis");
  UV.push([u,v]);Xs.push(X);ds.push(D);counter.deformedSOSChecks++;
 }
 ck(new Set(Xs.map(x=>x.map(r=>r.join("/")).join(","))).size===UV.length,"actual distinct rational deformed physical sites");counter.deformedActualDistinctPoints+=Xs.length;
 for(let bank=0;bank<5;bank++){
  let a=F(bank+2),c=F(bank+1),b=Array.from({length:s},(_,i)=>F((i%3)-1,10)),D=Array.from({length:s},(_,i)=>F(i-bank,11)),E=F(bank-2,7),F0=F(-bank-1,2),
    Lw=unit(s,0).map(x=>mul(F(3,4),x)),Jtb=scale(J(b),neg(O));
  let Q=Array.from({length:m},()=>zeros(m));
  for(let i=0;i<s;i++)for(let j=0;j<s;j++)Q[i][j]=add(add(i===j?a:Z,mul(c,mul(Lw[i],Lw[j]))),div(add(mul(Lw[i],Jtb[j]),mul(Lw[j],Jtb[i])),T));
  Q[s][s]=c;for(let i=0;i<s;i++)Q[i][s]=Q[s][i]=div(b[i],T);
  for(let i=0;i<m;i++){let off=Q[i].reduce((v,x,j)=>i===j?v:add(v,abs(x)),Z);ck(lt(off,Q[i][i]),"genuine deformed mixed source PD by diagonal dominance");}
  counter.deformedPositiveMixedForms++;
  let linear=[...b,E,sub(sub(F0,a),c),...D.map((x,i)=>div(x,i===0?F(5,4):O))],center=scale(linear,neg(div(O,mul(T,c)))),r2=sub(norm(center),div(a,c));
  ck(r2[0]>0n&&c[0]>0n,"actual deformed ordinary sphere positive radius/coefficient");counter.deformedTrueOrdinarySphereChecks++;
  for(let i=0;i<UV.length;i++){
   let [u,v]=UV[i],q=add(add(mul(a,norm(u)),mul(c,add(sq(v),sq(ell(u))))),add(add(dot(b,mixed(u,v)),dot(D,u)),add(mul(E,v),F0))),
     actual=sub(norm(minus(Xs[i],center)),r2);
   qck(actual,div(q,mul(c,ds[i])),"exact actual deformed ordinary sphere power");counter.deformedExactPowerChecks++;
   ck((actual[0]<0n)===(q[0]<0n),"actual exact deformed source-to-ball trace");counter.deformedSourceSphereSigns++;
  }
 }
 // Finite coefficient samples of W: exact rank check, analytic proof supplies universal exclusion.
 for(let rep=0;rep<100;rep++){
  let a=F(rn(),7),c=F(rn(),9),b=Array.from({length:s},()=>F(rn(),11));if(!a[0]&&!c[0]&&b.every(x=>!x[0]))continue;
  let Lw=scale(unit(s,0),F(3,4)),Jtb=scale(J(b),neg(O)),Q=Array.from({length:m},()=>zeros(m));
  for(let i=0;i<s;i++)for(let j=0;j<s;j++)Q[i][j]=add(add(i===j?a:Z,mul(c,mul(Lw[i],Lw[j]))),div(add(mul(Lw[i],Jtb[j]),mul(Lw[j],Jtb[i])),T));
  Q[s][s]=c;for(let i=0;i<s;i++)Q[i][s]=Q[s][i]=div(b[i],T);
  ck(rank(Q,m)>=2,"tested deformed W nonzero form has no rank1");counter.deformedNoRankOneFiniteControls++;
 }
 counter.deformedOddSourceBanks++;
}
console.log(JSON.stringify(counter,null,2));

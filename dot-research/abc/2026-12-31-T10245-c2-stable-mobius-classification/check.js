"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));



let counter={assertions:0,interpolationBanks:0,actualSourceLabels:0,normalizedResidualLabels:0,actualAdmissibleQuads:0,actualOrientationSignChecks:0,exactResidualDeterminants:0,sourceConePairs:0,trueOppositeEllipseSigns:0,bracketedActualResiduals:0,lorentzBanks:0,exactQuadraticIdentities:0,dehomogeneousPlanarPoints:0,exactPairwiseInversionDistances:0,trueInvertedBallBanks:0,actualInvertedBallTraceSigns:0,exactPhysicalPowerIdentities:0};
function ck(ok,m){counter.assertions++;if(!ok)throw Error(m);}
function qck(a,b,m){ck(eq(a,b),m);}
const abs=a=>a[0]<0n?neg(a):a,le=(a,b)=>a[0]*b[1]<=b[0]*a[1],lt=(a,b)=>a[0]*b[1]<b[0]*a[1],sgn=a=>a[0]===0n?0:a[0]>0n?1:-1;
const tr=A=>A[0].map((_,i)=>A.map(r=>r[i])),mv=(A,x)=>A.map(r=>dot(r,x)),mm=(A,B)=>A.map(r=>tr(B).map(s=>dot(r,s)));
function rref(A,n){A=A.map(r=>r.slice());let piv=[],r=0;for(let j=0;j<n&&r<A.length;j++){let k=r;while(k<A.length&&!A[k][j][0])k++;if(k===A.length)continue;[A[r],A[k]]=[A[k],A[r]];let t=A[r][j];A[r]=A[r].map(x=>div(x,t));for(let i=0;i<A.length;i++)if(i!==r&&A[i][j][0])A[i]=minus(A[i],scale(A[r],A[i][j]));piv.push(j);r++;}return {A,piv};}
function solve(A,b){let n=A.length,R=rref(A.map((r,i)=>cat(r,[b[i]])),n);ck(R.piv.length===n,"invertible actual evaluation");return R.A.map(r=>r[n]);}
function det(A){A=A.map(r=>r.slice());let d=O,n=A.length;for(let j=0;j<n;j++){let k=j;while(k<n&&!A[k][j][0])k++;if(k===n)return Z;if(k!==j){[A[j],A[k]]=[A[k],A[j]];d=neg(d);}let t=A[j][j];d=mul(d,t);for(let i=j+1;i<n;i++)if(A[i][j][0]){let s=div(A[i][j],t);for(let l=j;l<n;l++)A[i][l]=sub(A[i][l],mul(s,A[j][l]));}}return d;}
const phi=p=>[O,p[0],p[1],sq(p[1]),sq(p[0])],G=p=>cat([O],cat(p,[norm(p)])),L=p=>[O,p[0],p[1],norm(p)];
function qfit(P){return cat(solve(P.map(p=>phi(p).slice(0,4)),P.map(p=>neg(sq(p[0])))),[O]);}
function ellipseOK(q){let C=q[3];if(C[0]<=0n)return false;let h=neg(div(q[1],T)),k=neg(div(q[2],mul(T,C))),r=sub(add(sq(h),mul(C,sq(k))),q[0]);return r[0]>0n;}
function sfit(P){let lin=solve(P.map(p=>cat([O],p)),P.map(p=>neg(norm(p)))),c=scale(lin.slice(1),neg(F(1,2))),r2=sub(norm(c),lin[0]);ck(r2[0]>0n,"actual sphere has positive radius");return {c,r2};}
function epoint(k,e){let x=div(sub(T,mul(e,k)),add(O,mul(T,sq(k))));return [x,mul(k,x)];}
let seed=12783;function rn(){seed=(1664525*seed+1013904223)>>>0;return Number(seed%199)-99;}
for(let bank=0;bank<4;bank++){
 let P=[],anchors=[[],[]],eta=F(bank+1,16),eps=F(bank+1,10n**24n);
 for(let s of [-1,1])for(let k of [F(-1),F(-1,3),F(1)]){
  anchors[s===-1?0:1].push(P.length);P.push(epoint(k,mul(F(s),eta)));
 }
 let pairs=[];
 // Exact origin plus small actual directed cone offsets, each with its own p and q.
 for(let j=0;j<5;j++){
  let p=[F(rn(),10000000),F(rn(),10000000)],q=plus(p,[F(j-2,1000000),F(j+1,10000)]);
  pairs.push([P.length,P.length+1]);P.push(p,q);
 }
 let X=P.map(([x,y])=>[x,y,mul(eps,sq(y))]),Ls=X.map(L),I0=[pairs[0][0],...anchors[0]],ell=solve(I0.map(i=>Ls[i]),I0.map(i=>X[i][2])),
 residual=X.map((x,i)=>sub(x[2],dot(ell,Ls[i]))),tt=residual.reduce((m,x)=>lt(m,abs(x))?abs(x):m,Z);
 ck(tt[0]>0n,"actual normalized height scale survives");let H=residual.map(x=>div(x,tt)),Hprime=Ls.map((x,i)=>cat(x,[H[i]]));
 for(let i of I0)qck(H[i],Z,"four actual reference zeros");ck(H.some(x=>eq(abs(x),O)),"actual max normalized residual one");
 for(let i=0;i<P.length;i++){ck(le(abs(H[i]),O),"actual normalized height bounded");qck(X[i][2],add(dot(ell,Ls[i]),mul(tt,H[i])),"actual invertible residual change");counter.normalizedResidualLabels++;}
 counter.actualSourceLabels+=P.length;
 for(let [ip,iq] of pairs){
  let es=[],ms=[],pred=[],source=[];
  for(let side=0;side<2;side++){
   let I=[ip,...anchors[side]],q=qfit(I.map(i=>P[i])),ball=sfit(I.map(i=>X[i])),DI=det(I.map(i=>phi(P[i]).slice(0,4))),DL=det(I.map(i=>Ls[i])),DH=det(I.map(i=>cat([O],X[i])));
   ck(ellipseOK(q),"actual genuine fitted source ellipse");ck(DI[0]&&DL[0]&&DH[0],"independent source/physical/residual calibration");
   let e=sgn(div(DH,DI)),m=-e*sgn(div(DI,DL)),f=solve(I.map(i=>Ls[i]),I.map(i=>H[i]));es.push(e);ms.push(m);pred.push(dot(f,Ls[iq]));source.push(sgn(dot(q,phi(P[iq]))));
   for(let j=0;j<P.length;j++){
    let power=sub(norm(minus(X[j],ball.c)),ball.r2),val=dot(q,phi(P[j]));
    if(I.includes(j)){qck(power,Z,"actual sphere boundary");qck(val,Z,"actual ellipse boundary");}
    else{
     ck(sgn(power)===sgn(val)&&sgn(val)!==0,"strict actual off-boundary source/physical signs");
     let J=I.concat([j]),dNew=det(J.map(i=>Hprime[i])),dOld=det(J.map(i=>G(X[i]))),dSrc=det(J.map(i=>phi(P[i]))),rh=sub(H[j],dot(f,Ls[j]));
     qck(dNew,neg(div(dOld,tt)),"actual height scaling determinant");
     qck(dNew,mul(DL,rh),"linear interpolation residual determinant exactly");
     qck(dSrc,mul(DI,val),"source fitted determinant exactly");
     ck(sgn(rh)===m*sgn(val),"oriented residual multiplier (3)");
     counter.actualOrientationSignChecks++;counter.exactResidualDeterminants+=3;
    }
   }
   counter.actualAdmissibleQuads++;
  }
  ck(es[0]===es[1]&&ms[0]===ms[1],"same actual direction-bracketing multiplier");
  ck(source[0]===-source[1]&&source[0]!==0,"opposite actual source ellipse signs");counter.trueOppositeEllipseSigns++;
  let r0=sub(H[iq],pred[0]),r1=sub(H[iq],pred[1]);ck(le(mul(r0,r1),Z),"actual residual bracket");
  counter.bracketedActualResiduals++;counter.sourceConePairs++;
 }
 counter.interpolationBanks++;
}
// Exact rank-four Lorentz model and planar dehomogeneous metric maps.
const Q=z=>sub(mul(z[0],z[3]),add(sq(z[1]),sq(z[2]))),V=p=>cat([O],cat(p,[norm(p)])),Inv=p=>scale(p,div(O,norm(p)));
function translation(b){return [[O,Z,Z,Z],[b[0],O,Z,Z],[b[1],Z,O,Z],[norm(b),mul(T,b[0]),mul(T,b[1]),O]];}
const inversion=[[Z,Z,Z,O],[Z,O,Z,Z],[Z,Z,O,Z],[O,Z,Z,Z]];
function similarity(k,reflect){return [[div(O,k),Z,Z,Z],[Z,F(reflect?-1:1),Z,Z],[Z,Z,O,Z],[Z,Z,Z,k]];}
let samples=[];for(let x of [F(2),F(5,2),F(3)])for(let y of [F(-2,3),F(1,5),F(4,5)])samples.push([x,y]);
for(let alpha of [O,F(2),F(3,2)])for(let beta of [F(1,2),F(3)])for(let reflect of [false,true]){
 let lam=sq(alpha),mu=sq(beta),pole=[F(-1,3),F(2,7)],t=[F(11,7),F(-2,5)],k=F(5,3),
 A=mm(translation(t),mm(similarity(k,reflect),mm(inversion,translation(scale(pole,neg(O)))))),
 q0=A[0],a=q0[0],b=q0.slice(1,3),cc=q0[3];qck(mul(F(4),mul(a,cc)),norm(b),"null dual denominator row");
 for(let j=0;j<10;j++){
  let z=[F(j+1,7),F(2-j,3),F(3+j,5),F(1+j,11),F(6-j,9)],
      Cz=[z[0],mul(alpha,z[1]),mul(beta,z[2]),add(mul(lam,z[3]),mul(mu,z[4])),sub(mul(mu,z[3]),mul(lam,z[4]))];
  qck(Q(Cz),add(mul(lam,sub(mul(z[0],z[3]),sq(z[1]))),mul(mu,sub(mul(z[0],z[4]),sq(z[2])))),"rank-four source pencil pullback");
  qck(Q(mv(A,Cz.slice(0,4))),Q(Cz),"exact Lorentz isometry on arbitrary homogeneous vectors");counter.exactQuadraticIdentities+=2;
 }
 let U=samples.map(([x,y])=>[mul(alpha,x),mul(beta,y)]),Ys=[],dens=[];
 for(let p of U){
  let aV=mv(A,V(p)),d=aV[0];ck(d[0]!==0n,"actual denominator nonzero");let Y=scale(aV.slice(1,3),div(O,d));
  qck(Q(aV),Z,"actual homogeneous null point");qck(div(aV[3],d),norm(Y),"planar lift after dehomogenizing");
  let explicit=Inv(minus(p,pole));if(reflect)explicit=[neg(explicit[0]),explicit[1]];explicit=plus(scale(explicit,k),t);
  for(let j=0;j<2;j++)qck(Y[j],explicit[j],"explicit inversion similarity planar map");
  qck(d,mul(cc,norm(minus(p,pole))),"denominator perfect positive squared radius");
  Ys.push(Y);dens.push(d);counter.dehomogeneousPlanarPoints++;
 }
 for(let i=0;i<U.length;i++)for(let j=i+1;j<U.length;j++){
  qck(norm(minus(Ys[i],Ys[j])),div(norm(minus(U[i],U[j])),mul(dens[i],dens[j])),"exact Lorentz pairwise metric identity");counter.exactPairwiseInversionDistances++;
 }
 counter.lorentzBanks++;
}
// Independent physical 3D true spheres and ordinary inversion for compact ellipses away from pole.
let points=[];for(let x of [F(1),F(2),F(5,2),F(3),F(7,2),F(4),F(5)])for(let y of [F(-1),F(-1,3),Z,F(2,5),O])points.push([x,y]);
for(let C of [F(1,2),O,F(2),F(4)])for(let h of [F(3),F(7,2)])for(let e of [F(1,128),F(1,512),F(1,4096)]){
 let D=neg(mul(T,h)),E=F(1,7),F0=sub(sq(h),F(11,13)),c=scale([D,E,div(sub(C,O),e)],neg(F(1,2))),r2=sub(norm(c),F0),cNew=scale(c,div(O,F0)),rNew2=div(r2,sq(F0));ck(F0[0]>0n&&r2[0]>0n&&rNew2[0]>0n,"true ball excludes pole and inverted ball is genuine");
 for(let [u,v] of points){
  let source=add(add(sq(u),mul(C,sq(v))),add(add(mul(D,u),mul(E,v)),F0)),X=[u,v,mul(e,sq(v))],p=sub(norm(minus(X,c)),r2),newX=Inv(X),p2=sub(norm(minus(newX,cNew)),rNew2);
  qck(p,add(source,sq(mul(e,sq(v)))),"actual thin sphere signed power");
  qck(p2,div(p,mul(F0,norm(X))),"actual physical inversion normalized sphere identity");
  ck(sgn(source)!==0&&sgn(source)===sgn(p),"finite strict ellipse trace retained in true sphere");ck(sgn(p)===sgn(p2),"actual ball membership retained by inversion");counter.actualInvertedBallTraceSigns++;counter.exactPhysicalPowerIdentities+=2;
 }
 counter.trueInvertedBallBanks++;
}
console.log(JSON.stringify(counter,null,2));

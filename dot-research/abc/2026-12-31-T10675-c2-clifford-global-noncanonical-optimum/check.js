"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let maxerrs=[Z,Z,Z,Z];function errRatio(i,e,t){let q=div(abs(e),sq(t)); if(lt(maxerrs[i],q))maxerrs[i]=q;}

let counter={assertions:0,resplitBanks:0,resplitExactFeaturePoints:0,resplitTrueSphereBanks:0,resplitExactSphereSigns:0,quaternionActualPoints:0,cliffordOrthogonality:0,quaternionHomogeneousRank:0,quaternionTrueSphereBanks:0,quaternionExactSphereSigns:0,quaternionBoundaryRanks:0,quaternionNegativeDeltaCertificates:0,quaternionRankObstructionControls:0};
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
for(let s of [4,6,8]){
 let records=[],ids=new Set();
 for(let rep=0;rep<36;rep++){
  let u=Array.from({length:s},()=>F(rn(),11)),v=F(rn(),7),U=norm(u),ell=mul(l,u[0]),E=add(sq(v),sq(ell)),M=plus(scale(u,v),scale(J(u),ell)),
   w=[v,ell],z=[sub(u[1],div(v,l)),...u.slice(2)],Q=norm(w),Z2=norm(z),B=[neg(mul(w[1],z[0])),mul(w[0],z[0]),...plus(scale(z.slice(1),w[0]),scale(J(z.slice(1)),w[1]))],
   d=add(O,Q),Lambda=[sub(Q,O),...scale(w,T),...scale(z,T),...scale(B,T)],X=scale(Lambda,div(O,d));
  qck(Q,E,"alternate pure norm");
  qck(U,add(add(Z2,div(mul(T,B[1]),l)),div(Q,sq(l))),"alternate pure U recovered");
  assertV(M,B.map((b,i)=>i===1?add(b,div(Q,l)):b),"all alternate mixed components");
  qck(norm(B),mul(Q,Z2),"new real normed multiplication");
  qck(norm(Lambda),mul(d,add(d,mul(F(4),Z2))),"new actual homogeneous norm identity");
  ck(!ids.has(key(X)),"new actual physical coordinates distinct");ids.add(key(X));
  records.push({u,v,U,E,M,w,z,Q,Z2,B,d,X});counter.resplitExactFeaturePoints++;
 }
 for(let j=0;j<7;j++){
  let q=genericQ(s,j),qa=add(add(div(q.a,sq(l)),q.c),div(q.b[1],l)),qc=q.a,
   qb=q.b.slice();qb[1]=add(qb[1],div(mul(T,q.a),l));
  let dw=[add(q.G,div(q.D[1],l)),div(q.D[0],l)],dz=q.D.slice(1),delta=sub(q.a,div(norm(q.b),mul(F(4),q.c)));
  ck(delta[0]>0n&&q.c[0]>0n&&q.H[0]<0n&&qa[0]>0n,"strict genuine source ellipsoid and new norm coefficients");
  let coeff=div(qc,F(4)),lin=[div(sub(qa,q.H),T),...scale(dw,F(1,2)),...scale(dz,F(1,2)),...scale(qb,F(1,2))],
   constant=sub(div(add(qa,q.H),T),coeff),center=scale(lin,neg(div(O,mul(T,coeff)))),r2=sub(norm(center),div(constant,coeff));
  ck(r2[0]>0n,"genuine new real canonical ordinary sphere radius");counter.resplitTrueSphereBanks++;
  for(let p of records){let src=quadratic(q,p.U,p.E,p.M,p.u,p.v),trans=add(add(mul(qa,p.Q),mul(qc,p.Z2)),add(dot(qb,p.B),add(dot(dw,p.w),add(dot(dz,p.z),q.H)))),actual=sub(norm(minus(p.X,center)),r2);
   qck(src,trans,"source two exact quadratic bases");
   qck(actual,div(src,mul(coeff,p.d)),"alternate actual true sphere power exact");
   ck(sgn(actual)===sgn(src),"alternate actual ordinary ball sign");counter.resplitExactSphereSigns++;
  }
 }
 counter.resplitBanks++;
}
const A=F(3,4),L=[zeros(4),scale(unit(4,0),A),scale(unit(4,3),A)];
const Ji=(j,u)=>qmul(unit(4,j+1),u),JT=(j,u)=>scale(Ji(j,u),neg(O)),
 ell=u=>L.map(i=>dot(i,u)),qE=(u,v)=>add(sq(v),norm(ell(u))),
 qF=(u,v)=>{let z=scale(u,v),e=ell(u);for(let j=0;j<3;j++)z=plus(z,scale(Ji(j,u),e[j]));return z;},
 RR=[F(5,4),O,O,F(5,4)],Ru=u=>u.map((x,i)=>mul(x,RR[i]));
let m=5,space=12,M=Array.from({length:space},()=>zeros(space)); // phi=(1,u,v,U,E,F4)
M[0][0]=O;M[0][6]=O;
for(let i=0;i<4;i++)M[1+i][8+i]=O;M[5][5]=O;M[6][0]=O;
for(let i=0;i<4;i++)M[7+i][1+i]=RR[i];M[11][7]=O;M[11][0]=O;
ck(rank(M,space)===space,"full homogeneous basis of genuinely noncanonical W");counter.quaternionHomogeneousRank++;
let records=[],ids=new Set();
for(let j=0;j<96;j++){
 let u=Array.from({length:4},()=>F(rn(),13)),v=F(rn(),11),U=norm(u),E=qE(u,v),H=qF(u,v),D=add(O,U),Lambda=[...H,v,O,...Ru(u)],X=scale(Lambda,div(O,D)),rows=[u,...[0,1,2].map(i=>Ji(i,u))];
 for(let a=0;a<4;a++)for(let b=0;b<4;b++){qck(dot(rows[a],rows[b]),a===b?U:Z,"actual Clifford orthogonal frame");counter.cliffordOrthogonality++;}
 qck(norm(H),mul(U,E),"quaternion deformed actual mixed SOS");
 qck(norm(Lambda),mul(D,add(E,O)),"full physical numerator norm");
 assertV(mv(M,[O,...u,v,U,E,...H]),[D,...Lambda,add(E,O)],"actual full source homogeneous coordinates");
 ck(!ids.has(key(X)),"actual quaternion-deformed points distinct");ids.add(key(X));
 records.push({u,v,U,E,H,D,X});counter.quaternionActualPoints++;
}
for(let j=0;j<12;j++){
 let q=genericQ(4,j),delta=sub(q.a,div(norm(q.b),mul(F(4),q.c)));
 ck(delta[0]>0n&&q.c[0]>0n&&q.H[0]<0n,"real genuine PD source ellipsoid");
 let lin=[...q.b,q.G,sub(sub(q.H,q.a),q.c),...q.D.map((x,i)=>div(x,RR[i]))],
  center=scale(lin,neg(div(O,mul(T,q.c)))),r2=sub(norm(center),div(q.a,q.c));
 ck(r2[0]>0n,"real ordinary sphere positive radius");counter.quaternionTrueSphereBanks++;
 for(let p of records){
  let src=quadratic(q,p.U,p.E,p.H,p.u,p.v),power=sub(norm(minus(p.X,center)),r2);
  qck(power,div(src,mul(q.c,p.D)),"true quaternion-deformed physical sphere power");
  ck(sgn(power)===sgn(src),"exact genuine source/ordinary ball sign");counter.quaternionExactSphereSigns++;
 }
}
function residual(y){return L.map((r,j)=>plus(r,JT(j,y)));}
function nullVec(A,n){let R=A.map(r=>r.slice()),pivot=[],row=0;for(let j=0;j<n&&row<R.length;j++){let k=row;while(k<R.length&&!R[k][j][0])k++;if(k===R.length)continue;[R[row],R[k]]=[R[k],R[row]];R[row]=scale(R[row],div(O,R[row][j]));for(let i=0;i<R.length;i++)if(i!==row&&R[i][j][0])R[i]=minus(R[i],scale(R[row],R[i][j]));pivot.push(j);row++;}let f=Array.from({length:n},(_,i)=>i).find(i=>!pivot.includes(i));ck(f!==undefined,"nonzero exact common kernel");let v=unit(n,f);for(let i=0;i<pivot.length;i++)v[pivot[i]]=neg(R[i][f]);for(let a of A)qck(dot(a,v),Z,"true kernel");return v;}
for(let rep=0;rep<151;rep++){
 let y=rep===0?zeros(4):Array.from({length:4},()=>F(rn(),9)),C=F(rep%5+1),b=scale(y,mul(T,C)),a=div(norm(b),mul(F(4),C)),rows=residual(y),r=rank(rows,4);
 ck(r>=2&&r<=3,"every sampled true boundary residual rank at least 2");
 let R=[cat(y,[O]),...rows.map(r=>cat(r,[Z]))];
 ck(rank(R,5)===1+r,"exact boundary full quadratic row rank");counter.quaternionBoundaryRanks++;
 let u=nullVec(rows,4),v=neg(dot(y,u)),bad=sub(a,F(1,3)),
   boundary=add(add(mul(a,norm(u)),mul(C,qE(u,v))),dot(b,qF(u,v))),
   negative=add(add(mul(bad,norm(u)),mul(C,qE(u,v))),dot(b,qF(u,v)));
 qck(boundary,Z,"exact boundary null vector");
 qck(negative,neg(div(norm(u),F(3))),"strict negative Delta explicit physical source point");
 ck(negative[0]<0n,"non PSD outside Lorentz cone");counter.quaternionNegativeDeltaCertificates++;
}
for(let j=-24;j<=24;j++){
 let t=F(j,7),y=scale([Z,t,neg(O),Z],div(A,add(O,sq(t)))),rows=residual(y);
 assertV(rows[1],scale(rows[0],t),"forced first/second residual row collinearity");
 ck(rank(rows,4)>=2,"third row cannot join forced collinear first pair");
 for(let hh=-5;hh<=5;hh++){let h=F(hh,3),rhs=qmul([Z,neg(h),Z,O],y);qck(rhs[1],div(A,add(O,sq(t))),"nonzero unavoidable i component");counter.quaternionRankObstructionControls++;}
}
console.log(JSON.stringify(counter,null,2));
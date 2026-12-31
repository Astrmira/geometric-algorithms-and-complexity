"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let maxerrs=[Z,Z,Z,Z];function errRatio(i,e,t){let q=div(abs(e),sq(t)); if(lt(maxerrs[i],q))maxerrs[i]=q;}

let counter={assertions:0,leftFactorControls:0,rightFactorControls:0,complexRankOneRulingControls:0,complexDeterminantIdentities:0,nondivisibilityNegativeExamples:0,fullPhysicalChartBanks:0,physicalTranslationShearChecks:0,quadraticRecoveryChecks:0,recoveredFeatureRankChecks:0,actualOrdinaryBallChecks:0};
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

const A=F(3,4),L=[zeros(4),scale(unit(4,0),A),scale(unit(4,3),A)],RR=[F(5,4),O,O,F(5,4)],ell=u=>[Z,...L.map(v=>dot(v,u))],conj=u=>[u[0],...scale(u.slice(1),neg(O))],imag=u=>[Z,...u.slice(1)],Ru=u=>u.map((x,i)=>mul(x,RR[i]));
const w=(left,u)=>left?qmul(ell(u),u):qmul(u,ell(u));
function qnormCheck(left,u){let z=w(left,u),factor=left?qmul(z,conj(u)):qmul(conj(u),z);qck(dot(u,z),Z,"actual quaternion quadratic tangent");qck(norm(z),mul(norm(u),norm(ell(u))),"quartic norm divisibility");assertV(factor,scale(ell(u),norm(u)),"real homogeneous linear quaternion quotient");if(left)counter.leftFactorControls++;else counter.rightFactorControls++;}
for(let left of [true,false])for(let n=0;n<60;n++)qnormCheck(left,Array.from({length:4},()=>F(rn(),13)));
// Exact complex arithmetic for complexified quaternion matrix.
const CZ=[Z,Z],CO=[O,Z],CI=[Z,O],cadd=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])],cneg=a=>[neg(a[0]),neg(a[1])],csub=(a,b)=>cadd(a,cneg(b)),
 cmul2=(a,b)=>[sub(mul(a[0],b[0]),mul(a[1],b[1])),add(mul(a[0],b[1]),mul(a[1],b[0]))],cscale=(a,k)=>[mul(a[0],k),mul(a[1],k)],ciszero=a=>!a[0][0]&&!a[1][0];
function m2(A,B){return A.map((r,i)=>B[0].map((z,j)=>cadd(cmul2(r[0],B[0][j]),cmul2(r[1],B[1][j]))));}
const adj=M=>[[M[1][1],cneg(M[0][1])],[cneg(M[1][0]),M[0][0]]],det=M=>csub(cmul2(M[0][0],M[1][1]),cmul2(M[0][1],M[1][0])),mplus=(A,B)=>A.map((r,i)=>r.map((x,j)=>cadd(x,B[i][j]))),mzero=A=>A.every(r=>r.every(ciszero));
function QtoM(u){return [[cadd(u[0],cmul2(CI,u[1])),cadd(u[2],cmul2(CI,u[3]))],[cadd(cneg(u[2]),cmul2(CI,u[3])),csub(u[0],cmul2(CI,u[1]))]];}
function MtoQ(M){return [cscale(cadd(M[0][0],M[1][1]),F(1,2)),cmul2(cscale(cneg(CI),F(1,2)),csub(M[0][0],M[1][1])),cscale(csub(M[0][1],M[1][0]),F(1,2)),cmul2(cscale(cneg(CI),F(1,2)),cadd(M[0][1],M[1][0]))];}
function cmatrixCK(A,B,m){for(let i=0;i<2;i++)for(let j=0;j<2;j++)assertV(A[i][j],B[i][j],m);}
const cquad=u=>u.reduce((s,x)=>cadd(s,cmul2(x,x)),CZ),cqell=u=>[CZ,CZ,cscale(u[0],A),cscale(u[3],A)],qcomplex=()=>[F(rn(),7),F(rn(),11)];
for(let n=0;n<80;n++){
 let a=[qcomplex(),qcomplex()],b=[qcomplex(),qcomplex()],U=a.map(x=>b.map(y=>cmul2(x,y))),u=MtoQ(U),LQ=QtoM(cqell(u));
 cmatrixCK(U,QtoM(u),"complex quaternion matrix algebra invertible");
 ck(ciszero(det(U))&&ciszero(cquad(u)),"actual complex determinant rank-one quadric");
 for(let left of [true,false]){let W=left?m2(LQ,U):m2(U,LQ);ck(ciszero(det(W))&&ciszero(det(mplus(U,W))),"actual rank-one tangent and norm-null");
  ck(mzero(left?m2(W,adj(U)):m2(adj(U),W)),"complex correct globally fixed ruling");
  counter.complexRankOneRulingControls++; }
 let u2=Array.from({length:4},qcomplex),U2=QtoM(u2),W2=m2(QtoM(cqell(u2)),U2);
 assertV(det(U2),cquad(u2),"complex determinant equals real quadratic continued");
 assertV(det(W2),cmul2(cquad(u2),cquad(cqell(u2))),"complex quartic norm quotient exact");counter.complexDeterminantIdentities++;
}
// Tangent but generally not norm-divisible mixed left+right field w=u0*j*u+u1*u*j.
let q=[CO,cneg(CI),CZ,CZ],U=QtoM(q),Jmat=QtoM([CZ,CZ,CO,CZ]),W=mplus(m2(Jmat,U),m2(U,Jmat).map(r=>r.map(x=>cmul2(x,q[1]))));
ck(ciszero(det(U))&&!ciszero(det(W)),"complex rank-one negative witness for nondivisible tangential polynomial");counter.nondivisibilityNegativeExamples++;
for(let n=0;n<45;n++){let u=Array.from({length:4},()=>F(rn(),9)),j=unit(4,2),z=plus(scale(qmul(j,u),u[0]),scale(qmul(u,j),u[1]));qck(dot(u,z),Z,"negative example truly tangent in real space");}
// Transform a full exact actual left or right Clifford chart by physical translation and arbitrary source shear.
for(let left of [true,false]){
 let C=[F(1,5),F(-2,7),F(3,11),F(1,4)],g=F(3,8),t=[F(1,3),F(-2,5),F(1,7),F(1,9),F(-1,6),F(2,7),F(-1,8),F(3,5),F(1,4),F(-2,3)],ts=t.slice(0,4),tp=[...zeros(4),...t.slice(4)],
   Cp=plus(C,ts),orig=[];
 function raw(u,v){let v0=add(add(v,dot(C,u)),g),D=add(O,norm(u)),E=add(add(sq(v0),norm(ell(u))),O),P=[...plus(scale(u,v0),w(left,u)),v0,O,...Ru(u)],l=plus(P,scale(t,D)),e=add(add(E,mul(T,dot(t,P))),mul(norm(t),D));return{D,l,e,v0};}
 function rec(u,vp){let a=raw(u,sub(vp,dot(Cp,u))),l=minus(a.l,scale(tp,a.D)),e=add(sub(a.e,mul(T,dot(tp,a.l))),mul(norm(tp),a.D));return{D:a.D,l,e};}
 function coords(f,u,v){let p=f(u,v);return [p.D,...p.l,p.e];}
 function quad(f,u,v){return scale(minus(plus(coords(f,u,v),coords(f,scale(u,neg(O)),neg(v))),scale(coords(f,zeros(4),Z),T)),F(1,2));}
 let Ps=[],Q1=[],Q2=[];
 for(let n=0;n<56;n++){
  let u=Array.from({length:4},()=>F(rn(),13)),vp=F(rn(),11),r=rec(u,vp),r2=quad(rec,u,vp),w0=left?imag(qmul(ts,conj(u))):imag(qmul(conj(u),ts)),ep=plus(ell(u),w0),
   rem=left?qmul(ep,u):qmul(u,ep),m=plus(scale(u,vp),rem),E=add(sq(vp),norm(ep)),
   pred=[norm(u),...m,...zeros(6),E];
  qck(norm(r.l),mul(r.D,r.e),"physical recovered translation and shear preserve actual SOS");
  assertV(r2,pred,"entire recovered quadratic coordinate tuple");
  qck(dot(u,rem),Z,"recovered tangent residual");qck(norm(rem),mul(norm(u),norm(ep)),"recovered norm composition");
  Q1.push(r2);Q2.push([norm(u),E,...m]);counter.physicalTranslationShearChecks++;counter.quadraticRecoveryChecks++;
  // Actual original ordinary sphere in transformed physical coordinates, via original deformed homogeneous power.
  let q=genericQdummy(),v0=add(add(sub(vp,dot(Cp,u)),dot(C,u)),g),U=norm(u),Eold=add(sq(v0),norm(ell(u))),Fold=plus(scale(u,v0),w(left,u)),
   source=add(add(mul(q.a,U),mul(q.c,Eold)),add(dot(q.b,Fold),q.H)),D=r.D,baseCenter=scale([...q.b,Z,sub(sub(q.H,q.a),q.c),...zeros(4)],neg(div(O,mul(T,q.c)))),rphys=sub(norm(baseCenter),div(q.a,q.c)),
   center=plus(baseCenter,ts.concat(zeros(6))),X=scale(r.l,div(O,D)),power=sub(norm(minus(X,center)),rphys);
  ck(rphys[0]>0n,"source genuine positive radius");qck(power,div(source,mul(q.c,D)),"actual translated real sphere power after shear");counter.actualOrdinaryBallChecks++;
 }
 ck(rank(Q1,12)===6&&rank(Q2,6)===6,"full recovered quadratic space rank exactly six");counter.recoveredFeatureRankChecks++;
 counter.fullPhysicalChartBanks++;
}
function genericQdummy(){return {a:F(3),c:F(4),b:[F(1,3),F(2,5),F(-1,4),F(1,7)],H:neg(O)};}
console.log(JSON.stringify(counter,null,2));
"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let maxerrs=[Z,Z,Z,Z];function errRatio(i,e,t){let q=div(abs(e),sq(t)); if(lt(maxerrs[i],q))maxerrs[i]=q;}

let counter={assertions:0,topCharacteristicParityChecks:0,canonicalBanks:0,noncanonicalBanks:0,actualPSDInteriorRank:0,boundaryMatrices:0,nullityLowerBoundChecks:0,exactLorentzOrders:0,residualZeroRankChecks:0,residualPositiveRankChecks:0,endpointOrders:0,universalPolynomialDivisibilityChecks:0,residualDegreeChecks:0,actualResidualProductReplay:0};
function ck(ok,m){counter.assertions++;if(!ok)throw Error(m);}
function qck(a,b,m){ck(eq(a,b),m);}
const tr=A=>A[0].map((_,i)=>A.map(r=>r[i])),mv=(A,x)=>A.map(r=>dot(r,x)),mm=(A,B)=>A.map(r=>tr(B).map(s=>dot(r,s)));
function rank(A,n){let R=A.map(r=>r.slice()),r=0;for(let j=0;j<n&&r<R.length;j++){let k=r;while(k<R.length&&!R[k][j][0])k++;if(k===R.length)continue;[R[r],R[k]]=[R[k],R[r]];let v=R[r][j];R[r]=R[r].map(x=>div(x,v));for(let i=r+1;i<R.length;i++)if(R[i][j][0])R[i]=minus(R[i],scale(R[r],R[i][j]));r++;}return r;}
const qmul=(a,b)=>{
 let [w,x,y,z]=a,[W,X,Y,Z]=b;
 return [
  sub(sub(sub(mul(w,W),mul(x,X)),mul(y,Y)),mul(z,Z)),
  add(add(mul(w,X),mul(x,W)),sub(mul(y,Z),mul(z,Y))),
  add(add(mul(w,Y),mul(y,W)),sub(mul(z,X),mul(x,Z))),
  add(add(mul(w,Z),mul(z,W)),sub(mul(x,Y),mul(y,X)))
 ];
};
const conj=a=>[a[0],neg(a[1]),neg(a[2]),neg(a[3])];
const omul=(a,b)=>{let A=a.slice(0,4),B=a.slice(4),C=b.slice(0,4),D=b.slice(4);return cat(minus(qmul(A,C),qmul(conj(D),B)),plus(qmul(D,A),qmul(B,conj(C))));};
const cmul=(a,b)=>[sub(mul(a[0],b[0]),mul(a[1],b[1])),add(mul(a[0],b[1]),mul(a[1],b[0]))];
const pad=(a,n)=>a.concat(zeros(n-a.length)),phi=(u,v,B)=>[O,...u,...v,norm(u),norm(v),...B(u,v)],
      key=x=>x.map(r=>r.join("/")).join(",");

let seed=2173;function rn(){seed=(1664525*seed+1013904223)>>>0;return Number(seed%31)-15;}
function det(A){let M=A.map(r=>r.slice()),value=O,n=M.length;for(let j=0;j<n;j++){let k=j;while(k<n&&!M[k][j][0])k++;if(k===n)return Z;if(k!==j){[M[k],M[j]]=[M[j],M[k]];value=neg(value);}let z=M[j][j];value=mul(value,z);for(let i=j+1;i<n;i++)if(M[i][j][0]){let f=div(M[i][j],z);for(let h=j;h<n;h++)M[i][h]=sub(M[i][h],mul(f,M[j][h]));}}return value;}
const addP=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>add(a[i]||Z,b[i]||Z));
function mulP(a,b){let r=zeros(a.length+b.length-1);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]=add(r[i+j],mul(a[i],b[j]));return r;}
function trim(a){let r=a.slice();while(r.length>1&&!r[r.length-1][0])r.pop();return r;}
function powP(a,n){let r=[O];for(let j=0;j<n;j++)r=mulP(r,a);return r;}
function interp(values){let D=values.slice(),r=[Z],basis=[O],fac=O;for(let k=0;k<values.length;k++){r=addP(r,scale(basis,div(D[0],fac)));D=D.slice(1).map((x,i)=>sub(x,D[i]));basis=mulP(basis,[F(-k),O]);fac=mul(fac,F(k+1));}return trim(r);}
function evalP(P,t){let r=Z;for(let i=P.length-1;i>=0;i--)r=add(mul(r,t),P[i]);return r;}
function divP(P,D){P=trim(P);D=trim(D);let q=zeros(Math.max(1,P.length-D.length+1));while(P.length>=D.length&&P.some(x=>x[0])){let i=P.length-D.length,f=div(P[P.length-1],D[D.length-1]);q[i]=add(q[i],f);for(let j=0;j<D.length;j++)P[i+j]=sub(P[i+j],mul(f,D[j]));P=trim(P);}return {q:trim(q),r:trim(P)};}
function J1(u){let z=[];for(let j=0;j<u.length;j+=4)z.push(...qmul(unit(4,1),u.slice(j,j+4)));return z;}
function J2(u){let z=[];for(let j=0;j<u.length;j+=4)z.push(...qmul(unit(4,2),u.slice(j,j+4)));return z;}
for(let k=1;k<=9;k++){let p=2**k,bin=1n;for(let r=0;r<p;r++){ck(bin%2n===1n,"all top Stiefel Whitney binomial coefficients odd");counter.topCharacteristicParityChecks++;if(r<p-1)bin=bin*BigInt(p-1-r)/BigInt(r+1);}}
function fixture(s,t,p,mode){let m=s+t;function evals(x){let u=x.slice(0,s),v=x.slice(s),E=norm(v),U=norm(u),B;
 if(mode==="canon"){B=p===4?qmul(pad(u,4),pad(v,4)):omul(pad(u,8),pad(v,8));}
 else {let J1u=J1(u),J2u=J2(u),mu=F(3,4),l1=mul(mu,u[1]),l2=neg(mul(mu,u[2]));E=add(E,add(sq(l1),sq(l2)));B=plus(scale(u,v[0]),plus(scale(J1u,l1),scale(J2u,l2)));}
 return [U,E,...B];}
 let basis=Array.from({length:m},(_,i)=>unit(m,i)),diagonal=basis.map(evals);
 const rows=Array.from({length:p+2},()=>Array.from({length:m},()=>zeros(m)));
 for(let i=0;i<m;i++)for(let j=i;j<m;j++){
  let q=i===j?diagonal[i]:scale(minus(minus(evals(plus(basis[i],basis[j])),diagonal[i]),diagonal[j]),F(1,2));
  for(let h=0;h<p+2;h++)rows[h][i][j]=rows[h][j][i]=q[h];
 }
 return {m,s,t,p,mode,rows,Q:(a,c,b)=>{let w=[a,c,...b];return Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>dot(w,rows.map(R=>R[i][j]))));}};
}
let cases=[[1,4,4,"canon"],[2,3,4,"canon"],[2,4,4,"canon"],[3,3,4,"canon"],[3,4,4,"canon"],[4,4,4,"canon"],[1,8,8,"canon"],[4,8,8,"canon"],[8,8,8,"canon"],[4,1,4,"noncanon"],[8,1,8,"noncanon"],[16,1,16,"noncanon"]];
for(let [s,t,p,mode] of cases){
 let f=fixture(s,t,p,mode),m=f.m,bz=zeros(p),def=m-p,deg=2*p-m;
 if(mode==="canon")counter.canonicalBanks++;else counter.noncanonicalBanks++;
 ck(rank(f.Q(O,O,bz),m)===m&&det(f.Q(O,O,bz))[0]>0n,"actual positive definite interior matrix");counter.actualPSDInteriorRank++;
 let Ys=[zeros(p),scale(unit(p,0),F(3,4)),Array.from({length:p},(_,i)=>F((i*3+4)%9-4,7))];
 for(let [idx,y] of Ys.entries()){
  let c=F(idx+1),b=scale(y,mul(T,c)),a=mul(c,norm(y)),Q=f.Q(a,c,b),rk=rank(Q,m),nullity=m-rk;
  ck(rk<=p&&nullity>=def,"actual boundary nullity lower bound");counter.boundaryMatrices++;counter.nullityLowerBoundChecks++;
  let pol=interp(Array.from({length:m+1},(_,j)=>det(f.Q(add(a,F(j)),c,b)))),order=pol.findIndex(x=>x[0]);
  ck(order===nullity,"actual determinant normal vanishing order exactly nullity");counter.exactLorentzOrders++;
  let residualValue=pol[def]?div(pol[def],pow(mul(F(4),c),def)):Z;
  if(rk<p){qck(residualValue,Z,"actual lower-rank ray residual vanishes");counter.residualZeroRankChecks++;}
  else{ck(residualValue[0]>0n,"actual rank-p ray residual strictly positive");counter.residualPositiveRankChecks++;}
 }
 let end=interp(Array.from({length:m+1},(_,j)=>det(f.Q(O,F(j),bz)))),order=end.findIndex(x=>x[0]);ck(order===t,"pure U endpoint exact determinant order kernel t");
 if(s<p){qck(end[def]||Z,Z,"endpoint lower rank residual zero");counter.residualZeroRankChecks++;}else{ck(end[def][0]>0n,"endpoint rank-p residual positive");counter.residualPositiveRankChecks++;}
 counter.endpointOrders++;
 // Generic coefficient line along genuine PD direction; exact polynomial division by Delta^(m-p).
 let a=F(-2,3),c=F(4,5),b=Array.from({length:p},(_,i)=>F((i*5)%11-5,13)),
   P=interp(Array.from({length:m+1},(_,j)=>det(f.Q(add(a,F(j)),add(c,F(j)),b)))),
   delta=[sub(mul(F(4),mul(a,c)),norm(b)),mul(F(4),add(a,c)),F(4)],D=powP(delta,def),R=divP(P,D);
 ck(R.r.every(x=>!x[0]),"global line determinant exactly divisible by universal Lorentz factor power");counter.universalPolynomialDivisibilityChecks++;
 ck(R.q.length===deg+1,"actual residual polynomial correct homogeneous degree");counter.residualDegreeChecks++;
 for(let j=1;j<=4;j++){let x=F(j,3);qck(evalP(P,x),mul(evalP(D,x),evalP(R.q,x)),"exact factor replay at independent rational arguments");counter.actualResidualProductReplay++;}
}
console.log(JSON.stringify(counter,null,2));
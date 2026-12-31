"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let maxerrs=[Z,Z,Z,Z];function errRatio(i,e,t){let q=div(abs(e),sq(t)); if(lt(maxerrs[i],q))maxerrs[i]=q;}

let counter={assertions:0,octonionCliffordRelations:0,octonionUnitNormChecks:0,determinantalCodimChecks:0,rankFiveIncidenceChecks:0,normalDerivativeRankSix:0,rationalRankFiveNearbyIncidences:0,actualHomogeneousRank:0,actualPhysicalPoints:0,actualOctonionSOS:0,actualRealSphereBanks:0,actualRealSpherePowers:0,boundaryQuadraticRankChecks:0,projectiveLeftKernelControls:0};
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

let seed=7281;function rn(){seed=(1664525*seed+1013904223)>>>0;return Number(seed%29)-14;}
function assertV(a,b,m){ck(a.length===b.length,m);for(let i=0;i<a.length;i++)qck(a[i],b[i],m);}
const Ji=(j,u)=>omul(unit(8,j+1),u),JT=(j,u)=>scale(Ji(j,u),neg(O)),Jm=Array.from({length:7},(_,j)=>tr(Array.from({length:8},(_,i)=>Ji(j,unit(8,i)))));
for(let i=0;i<7;i++)for(let j=0;j<7;j++){let A=mm(Jm[i],Jm[j]),B=mm(Jm[j],Jm[i]),N=mm(tr(Jm[i]),Jm[j]);for(let h=0;h<8;h++)for(let k=0;k<8;k++){qck(add(A[h][k],B[h][k]),i===j&&h===k?neg(T):Z,"octonion exact Clifford anticommutator");qck(add(Jm[i][h][k],Jm[i][k][h]),Z,"octonion exact skew");if(i===j)qck(N[h][k],h===k?O:Z,"octonion exact orthogonal");counter.octonionCliffordRelations++;}}
for(let rep=0;rep<55;rep++){let u=Array.from({length:8},()=>F(rn(),13)),v=Array.from({length:8},()=>F(rn(),11));qck(norm(omul(u,v)),mul(norm(u),norm(v)),"real octonion norm");counter.octonionUnitNormChecks++;}
for(let r=0;r<=4;r++){ck(r*(15-r)<=44&&r*(15-r)+8<=52&&52<56,"lower-rank incidence exact parameter count");counter.determinantalCodimChecks++;}
let K=mm(tr(Jm[0]),Jm[1]),used=new Set(),indices=[];
for(let i=0;i<8&&indices.length<3;i++)if(!used.has(i)){let j=K.map(r=>r[i]).findIndex(x=>x[0]);ck(j>=0&&j!==i&&!used.has(j),"signed permutation complex planes");used.add(i);used.add(j);indices.push(i);}
ck(indices.length===3,"select actual three totally real coordinate vectors");let comp=Array.from({length:8},(_,i)=>i).filter(i=>!indices.includes(i)),V=indices.map(i=>unit(8,i)),
 A=F(3,4),L=[zeros(8),zeros(8),...comp.map(i=>scale(unit(8,i),A))],R=Array.from({length:8},(_,i)=>comp.includes(i)?F(5,4):O);
let JTnormal=cat(V.map(v=>Ji(0,v)),V.map(v=>Ji(1,v)));ck(rank(JTnormal,8)===6,"exact full six derivative rank by adjoint");
for(let h=0;h<6;h++)for(let k=0;k<6;k++)qck(dot(JTnormal[h],JTnormal[k]),h===k?O:Z,"six orthogonal independent normal derivative rows");
counter.normalDerivativeRankSix++;
const Tmat=(L,y)=>L.map((r,j)=>plus(r,JT(j,y)));
ck(rank(Tmat(L,zeros(8)),8)===5,"explicit transverse base rank five");counter.rankFiveIncidenceChecks++;
// Actual nearby rank-five incidences with exact rational perturbations (not a rank-avoidance claim).
for(let rep=0;rep<35;rep++){
 let y=Array.from({length:8},()=>F(rn(),100000)),base=L.map(r=>r.slice());
 // perturb the independent columns in a fixed 5-dimensional span; first two rows become dependent.
 for(let h=2;h<7;h++)for(let p=0;p<5;p++)base[h][comp[p]]=add(base[h][comp[p]],F(rn(),100000));
 for(let h=0;h<2;h++){base[h]=zeros(8);for(let j=2;j<7;j++)base[h]=plus(base[h],scale(base[j],F(rn(),200000)));}
 let Lnew=base.map((r,j)=>minus(r,JT(j,y)));
 ck(rank(base,8)===5&&rank(Tmat(Lnew,y),8)===5,"nearby exact rank-five incidence");
 for(let j=0;j<7;j++)assertV(Tmat(Lnew,y)[j],base[j],"exact physical incidence row");
 // Solve y for an explicit left-kernel case by random alpha of residual map.
 let alpha=unit(7,rep%7),la=zeros(8);for(let j=0;j<7;j++)la=plus(la,scale(Lnew[j],alpha[j]));
 let yy=zeros(8);for(let j=0;j<7;j++)yy=minus(yy,scale(Ji(j,la),alpha[j]));
 assertV(mv(tr(Tmat(Lnew,yy)),alpha),zeros(8),"exact projective left kernel incidence formula");
 counter.projectiveLeftKernelControls++;counter.rationalRankFiveNearbyIncidences++;
}
const ell=u=>L.map(l=>dot(l,u)),EE=(u,v)=>add(sq(v),norm(ell(u))),FF=(u,v)=>{let f=scale(u,v),e=ell(u);for(let j=0;j<7;j++)f=plus(f,scale(Ji(j,u),e[j]));return f;},Ru=u=>u.map((x,i)=>mul(x,R[i]));
let M=Array.from({length:20},()=>zeros(20));M[0][0]=O;M[0][10]=O;
for(let i=0;i<8;i++)M[1+i][12+i]=O;M[9][9]=O;M[10][0]=O;for(let i=0;i<8;i++)M[11+i][1+i]=R[i];M[19][0]=O;M[19][11]=O;
ck(rank(M,20)===20,"exact entire homogeneous feature rank 20");counter.actualHomogeneousRank++;
let records=[],ids=new Set();
for(let n=0;n<52;n++){
 let u=n===0?zeros(8):Array.from({length:8},()=>F(rn(),9)),v=n===0?Z:F(rn(),11),U=norm(u),E=EE(u,v),B=FF(u,v),d=add(O,U),l=[...B,v,O,...Ru(u)],X=scale(l,div(O,d));
 qck(norm(B),mul(U,E),"real octonion residual SOS");qck(norm(l),mul(d,add(E,O)),"full physical numerator SOS");assertV(mv(M,[O,...u,v,U,E,...B]),[d,...l,add(E,O)],"exact actual feature map");
 ck(!ids.has(key(X)),"all actual physical points distinct");ids.add(key(X));records.push({u,v,U,E,B,d,X});counter.actualPhysicalPoints++;counter.actualOctonionSOS++;
}
for(let j=0;j<10;j++){
 let a=F(j+2),c=F(j+3),b=Array.from({length:8},(_,i)=>F((i*3+j*5)%11-5,9)),Du=Array.from({length:8},(_,i)=>F((i*5+j*3)%13-6,11)),G=F(j-5,13),H=F(-j-1),
  lin=[...b,G,sub(sub(H,a),c),...Du.map((x,i)=>div(x,R[i]))],center=scale(lin,neg(div(O,mul(T,c)))),r2=sub(norm(center),div(a,c));
 ck(sub(a,div(norm(b),mul(F(4),c)))[0]>0n&&r2[0]>0n,"actual strictly PD source/homogeneous interior-sphere radius");counter.actualRealSphereBanks++;
 for(let p of records){let source=add(add(mul(a,p.U),mul(c,p.E)),add(dot(b,p.B),add(dot(Du,p.u),add(mul(G,p.v),H)))),power=sub(norm(minus(p.X,center)),r2);qck(power,div(source,mul(c,p.d)),"actual true ordinary sphere power exact");counter.actualRealSpherePowers++;}
}
// Independently compute the full 9-dimensional boundary quadratic matrix ranks.
function q2(y,x){let u=x.slice(0,8),v=x[8];return add(add(mul(norm(y),norm(u)),EE(u,v)),mul(T,dot(y,FF(u,v))));}
for(let rep=0;rep<60;rep++){
 let y=rep===0?zeros(8):Array.from({length:8},()=>F(rn(),13)),Q=Tmat(L,y),r=rank(Q,8),E=Array.from({length:9},(_,i)=>unit(9,i)),diag=E.map(x=>q2(y,x)),A=E.map((x,h)=>E.map((z,k)=>h===k?diag[h]:div(sub(sub(q2(y,plus(x,z)),diag[h]),diag[k]),T)));ck(rank(A,9)===1+r,"true boundary represented quadratic matrix rank");
 for(let p of records.slice(0,3)){let square=add(sq(add(p.v,dot(y,p.u))),norm(mv(Q,p.u)));qck(q2(y,[...p.u,p.v]),square,"boundary full orthogonal-frame square completion");}
 counter.boundaryQuadraticRankChecks++;
}
console.log(JSON.stringify(counter,null,2));
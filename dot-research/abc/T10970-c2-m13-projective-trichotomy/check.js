"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let maxerrs=[Z,Z,Z,Z];function errRatio(i,e,t){let q=div(abs(e),sq(t)); if(lt(maxerrs[i],q))maxerrs[i]=q;}

let counter={assertions:0,squareCompletionRelations:0,rankEightShiftBanks:0,linearResidualRecovery:0,actualPhysicalPoints:0,actualAffineRank22:0,actualTrueSpherePowers:0,compressedPhysicalPowers:0,classifierBanks:0,constantBranch:0,lineBranch:0,embeddedBranch:0,rankFiveVeroneseBranch:0,actualProjectiveKernelChecks:0,actualProjectiveFiberPairs:0,actualBoundarySourceRanks:0,sourceShearEquivalence:0};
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

let seed=5217;function rn(){seed=(1664525*seed+1013904223)>>>0;return Number(seed%29)-14;}
function assertV(a,b,m){ck(a.length===b.length,m);for(let i=0;i<a.length;i++)qck(a[i],b[i],m);}
function Ji(j,x){let a=x.slice(0,4),b=x.slice(4);if(j<3){let e=unit(4,j+1),v=qmul(e,a),w=qmul(e,b);if(j===2){v=scale(v,neg(O));w=scale(w,neg(O));}return cat(v,scale(w,neg(O)));}if(j===3)return cat(scale(b,neg(O)),a);let e=unit(4,j-3);return cat(qmul(b,e),qmul(a,e));}
const Jm=Array.from({length:7},(_,j)=>tr(Array.from({length:8},(_,i)=>Ji(j,unit(8,i))))),
 G=(a,z)=>{let y=scale(a,z[0]);for(let j=1;j<8;j++)y=plus(y,scale(Ji(j-1,a),z[j]));return y;},
 adjG=(a,y)=>Array.from({length:8},(_,j)=>dot(G(a,unit(8,j)),y));
function orthBasis(P){let p0=P[0],E=[];for(let p of P){let r=minus(p,p0);for(let e of E)r=minus(r,scale(e,div(dot(e,r),norm(e))));if(norm(r)[0])E.push(r);if(E.length===22)break;}return {p0,E};}
function project(b,x){let r=minus(x,b.p0),p=b.p0.slice();for(let e of b.E)p=plus(p,scale(e,div(dot(e,r),norm(e))));return p;}
function physical(z,a,Fp,swapped){let U=norm(a),E=norm(z),d=add(O,swapped?E:U),head=sub(swapped?E:U,O),tail=swapped?[...scale(z,T),...scale(a,T)]:[...scale(a,T),...scale(z,T)],X=scale([head,...tail,...scale(Fp,T)],div(O,d));return {d,X};}
function sphere(q,swapped){let coeff=div(swapped?q.alpha:q.c,F(4)),radial=div(sub(swapped?q.c:q.alpha,q.H),T),
 lin=[radial,...scale(swapped?q.Wz:q.Wa,F(1,2)),...scale(swapped?q.Wa:q.Wz,F(1,2)),...scale(q.b,F(1,2))],
 constant=sub(div(add(swapped?q.c:q.alpha,q.H),T),coeff),center=scale(lin,neg(div(O,mul(T,coeff)))),r2=sub(norm(center),div(constant,coeff));ck(coeff[0]>0n&&r2[0]>0n,"positive actual ordinary sphere");return {coeff,center,r2};}

for(let i=0;i<7;i++)for(let j=0;j<7;j++){let C=mm(Jm[i],Jm[j]),D=mm(Jm[j],Jm[i]);for(let h=0;h<8;h++)for(let k=0;k<8;k++){qck(add(C[h][k],D[h][k]),i===j&&h===k?neg(T):Z,"actual four-to-seven square completion");counter.squareCompletionRelations++;}}
for(let [s,t] of [[5,8],[6,7],[7,6]]){
 let m=s+t,r=8-t,LL=Array.from({length:r},(_,j)=>Array.from({length:s},(_,i)=>F((i*3+j*5)%11-5,7))),
   zf=(u,v)=>cat(v,mv(LL,u)),aa=u=>pad(u,8),y;
 if(t===8)y=zeros(8);
 else if(t===7)y=scale(G(unit(8,0),unit(8,7)),F(13));
 else y=scale(G(unit(8,7),unit(8,0)),F(13)); // hyperplane normal transforms to e0 in V
 let zm=[];for(let h=0;h<m;h++){let u=h<s?unit(s,h):zeros(s),v=h>=s?unit(t,h-s):zeros(t),a=aa(u),z=zf(u,v);zm.push(plus(z,adjG(a,y)));}
 ck(rank(zm,8)===8,"actual shifted denominator quadratic rank eight");counter.rankEightShiftBanks++;
 let recs=[];
 for(let n=0;n<28;n++){
  let u=n===0?zeros(s):Array.from({length:s},()=>F(rn(),11)),v=n===0?zeros(t):Array.from({length:t},()=>F(rn(),13)),a=aa(u),z=zf(u,v),zp=plus(z,adjG(a,y)),U=norm(a),E=norm(z),Ep=norm(zp),F0=G(a,z),Fp=G(a,zp),L=cat(zeros(t),mv(LL,u)),w=G(a,L);
  qck(norm(w),mul(U,norm(L)),"actual homogeneous residual norm");for(let j=0;j<r;j++){qck(dot(w,G(a,unit(8,t+j))),mul(U,L[t+j]),"actual cubic missing coefficient divisible U");counter.linearResidualRecovery++;}
  assertV(Fp,plus(F0,scale(y,U)),"actual mixed feature adjoint shift");qck(Ep,add(add(E,mul(T,dot(y,F0))),mul(norm(y),U)),"actual norm feature adjoint shift");
  let P=physical(z,a,F0,false),Q=physical(zp,a,Fp,true);qck(norm(P.X),add(O,div(mul(F(4),E),P.d)),"actual original norm");qck(norm(Q.X),add(O,div(mul(F(4),U),Q.d)),"actual swapped norm");recs.push({a,z,zp,U,E,Ep,F0,Fp,P,Q});counter.actualPhysicalPoints+=2;
 }
 let bp=orthBasis(recs.map(r=>r.P.X)),bq=orthBasis(recs.map(r=>r.Q.X));
 for(let [B,nm] of [[bp,"P"],[bq,"Q"]]){ck(B.E.length===22,"actual affine image span rank22");counter.actualAffineRank22++;ck(rank(recs.map(r=>[O,...r[nm].X,norm(r[nm].X)]),27)===24,"actual full homogeneous dimension24");for(let r of recs)assertV(project(B,r[nm].X),r[nm].X,"all real physical source points lie in exact hull");}
 for(let qid=0;qid<2;qid++){
  let q={alpha:F(qid+3),c:F(qid+4),b:Array.from({length:8},(_,i)=>F((i*3+qid)%11-5,11)),Wa:Array.from({length:8},(_,i)=>F((i*7+qid)%13-6,13)),Wz:Array.from({length:8},(_,i)=>F((i*5+qid*3)%17-8,17)),H:F(-qid-1)};
  ck(sub(q.alpha,div(norm(q.b),mul(F(4),q.c)))[0]>0n,"genuine source PD");
  let qo={...q,alpha:add(add(q.alpha,mul(q.c,norm(y))),dot(q.b,y)),b:plus(q.b,scale(y,mul(T,q.c))),Wa:plus(q.Wa,Array.from({length:8},(_,i)=>dot(q.Wz,adjG(unit(8,i),y))))};
  for(let [sp,basis,nm] of [[sphere(qo,false),bp,"P"],[sphere(q,true),bq,"Q"]]){
   let cp=project(basis,sp.center),rp=sub(sp.r2,norm(minus(sp.center,cp)));ck(rp[0]>0n,"true actual affine-restricted positive radius");
   for(let r of recs){let src=add(add(mul(q.alpha,r.U),mul(q.c,r.Ep)),add(dot(q.b,r.Fp),add(dot(q.Wa,r.a),add(dot(q.Wz,r.zp),q.H)))),power=sub(norm(minus(r[nm].X,sp.center)),sp.r2),red=sub(norm(minus(r[nm].X,cp)),rp);
    qck(power,div(src,mul(sp.coeff,r[nm].d)),"true real ordinary sphere exact power");qck(red,power,"true 22D affine compressed exact sphere power");counter.actualTrueSpherePowers++;counter.compressedPhysicalPowers++;}
  }
 }
}
// Three-row projective classifier in the normalized rank-eight denominator chart, missing A1,A2,A3.
let Hs=[];
for(let i=0;i<2;i++){let B=Array.from({length:3},()=>zeros(3));B[i][i]=O;B[2][2]=neg(O);Hs.push(B);}
for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let B=Array.from({length:3},()=>zeros(3));B[i][j]=B[j][i]=O;Hs.push(B);}
const Ymat=(L,H)=>{let z=zeros(8);for(let i=0;i<3;i++)for(let j=0;j<3;j++)z=minus(z,scale(Ji(i,L[j]),H[i][j]));return z;},
 Tmat=(L,y)=>L.map((l,j)=>minus(l,Ji(j,y))),
 Y=(L,alpha)=>{let v=zeros(8),z=zeros(8);for(let j=0;j<3;j++)v=plus(v,scale(L[j],alpha[j]));for(let i=0;i<3;i++)z=plus(z,scale(Ji(i,v),alpha[i]));return scale(z,neg(div(O,norm(alpha))));};
let e=unit(8,4),A=F(3,4),R0=[zeros(8),scale(e,A),scale(Ji(2,e),A)],R5;
ck(rank(tr(Hs.map(H=>Ymat(R0,H))),5)===4,"actual embedded quaternion plane via invariant four-dimensional subspace");
for(let rep=0;rep<60;rep++){let L=Array.from({length:3},()=>Array.from({length:8},()=>F(rn(),11)));if(rank(tr(Hs.map(H=>Ymat(L,H))),5)===5){R5=L;break;}}ck(!!R5,"actual rank5 trace-free map exists in dimension8");
const free=[0,4,5,6,7],zFrom=(v,L,u)=>{let z=zeros(8);for(let h=0;h<5;h++)z[free[h]]=v[h];for(let h=0;h<3;h++)z[1+h]=dot(L[h],u);return z;};
function QQ(L,y,x){let a=x.slice(0,8),v=x.slice(8),z=zFrom(v,L,a);return add(add(mul(norm(y),norm(a)),norm(z)),mul(T,dot(y,G(a,z))));}
function matQ(L,y){let E=Array.from({length:13},(_,i)=>unit(13,i)),diag=E.map(x=>QQ(L,y,x));return E.map((x,i)=>E.map((z,j)=>i===j?diag[i]:div(sub(sub(QQ(L,y,plus(x,z)),diag[i]),diag[j]),T)));}
for(let [Lbase,expect] of [[Array.from({length:3},()=>zeros(8)),0],[[scale(unit(8,0),A),zeros(8),zeros(8)],3],[R0,4],[R5,5]]){
 let y0=[F(1,3),F(1,5),Z,F(1,7),F(-1,9),Z,Z,F(2,5)],L=Lbase.map((v,j)=>plus(v,Ji(j,y0))),ar=rank(tr(Hs.map(H=>Ymat(L,H))),5);
 ck(ar===expect,"exact trace-free classifier rank in actual R8 output");
 if(ar===0)counter.constantBranch++;else if(ar===3)counter.lineBranch++;else{counter.embeddedBranch++;if(ar===5)counter.rankFiveVeroneseBranch++;}
 let alphas=[unit(3,0),unit(3,1),unit(3,2)];for(let j=0;j<7;j++)alphas.push([Z,O,F(j-3,3)]);for(let h=0;h<24;h++){let z=Array.from({length:3},()=>F(rn(),11));if(norm(z)[0])alphas.push(z);}
 let list=[];
 for(let alpha of alphas){
  let y=Y(L,alpha),ybase=Y(Lbase,alpha),Tr=Tmat(L,y),r=rank(Tr,8),expected=expect===0?0:(expect===3&&!alpha[0][0]?1:2);
  ck(r===expected,"actual branch residual rank");
  assertV(y,plus(y0,ybase),"exact projective graph translation");
  assertV(mv(tr(Tr),alpha),zeros(8),"literal projective left kernel relation");counter.actualProjectiveKernelChecks++;
  for(let q of list){let same=key(y)===key(q.y),want=expect===0||(expect===3&&!alpha[0][0]&&!q.alpha[0][0])||rank([alpha,q.alpha],3)===1;ck(same===want,"actual projective pair fiber incidence");counter.actualProjectiveFiberPairs++;}
  list.push({y,alpha});
  if(list.length<=8){ck(rank(matQ(L,y),13)===5+r,"true actual PSD source matrix boundary rank");counter.actualBoundarySourceRanks++;}
  let a=Array.from({length:8},()=>F(rn(),11)),v=Array.from({length:5},()=>F(rn(),13)),z=zFrom(v,L,a),zp=plus(z,adjG(a,y)),Lnew=Tr,vp=free.map(i=>zp[i]),zr=zFrom(vp,Lnew,a);
  assertV(zp,zr,"actual source shear produces new residual row map");
  qck(norm(zp),add(add(norm(z),mul(T,dot(y,G(a,z)))),mul(norm(y),norm(a))),"actual residual E feature shift");assertV(G(a,zp),plus(G(a,z),scale(y,norm(a))),"actual residual F feature shift");counter.sourceShearEquivalence++;
 }
 counter.classifierBanks++;
}
console.log(JSON.stringify(counter,null,2));
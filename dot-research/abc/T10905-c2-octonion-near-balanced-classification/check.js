"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let maxerrs=[Z,Z,Z,Z];function errRatio(i,e,t){let q=div(abs(e),sq(t)); if(lt(maxerrs[i],q))maxerrs[i]=q;}

let counter={assertions:0,fiveToSevenSkewCompletion:0,hyperplaneExtension:0,fullNormMultiplication:0,unitalIsotopeIdentities:0,residualShiftChecks:0,actualRankSevenDenom:0,actualPhysicalPoints:0,actualAffineRank23:0,actualTrueSpherePowers:0,compressedSpherePowers:0,canonicalBoundaryRanks:0,canonicalInteriorRanks:0};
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
for(let i=0;i<7;i++)for(let j=0;j<7;j++){let C=mm(Jm[i],Jm[j]),D=mm(Jm[j],Jm[i]);for(let h=0;h<8;h++)for(let k=0;k<8;k++){qck(add(C[h][k],D[h][k]),i===j&&h===k?neg(T):Z,"actual five-to-seven skew Clifford anticommutation");counter.fiveToSevenSkewCompletion++;}}
for(let v=0;v<3;v++){
 let rot=v===0?unit(8,0):v===1?[F(3,5),F(4,5),Z,Z,Z,Z,Z,Z]:[F(1,2),F(1,2),F(1,2),F(1,2),Z,Z,Z,Z],
  frame=Array.from({length:8},(_,i)=>omul(unit(8,i),rot));
 for(let j=0;j<6;j++){
  let ext=frame.map(a=>frame.map(b=>dot(a,Ji(j,b)))),K=ext.slice(0,7).map(r=>r.slice(0,7)),w=ext[7].slice(0,7);
  qck(norm(w),O,"odd 7 skew extension has unit last row");assertV(mv(K,w),zeros(7),"odd skew block kernel");
  let expected=K.map((r,i)=>[...r,neg(w[i])]);expected.push([...w,Z]);for(let i=0;i<8;i++)assertV(ext[i],expected[i],"actual 7-to-8 orthogonal block extension");counter.hyperplaneExtension++;
 }
}
for(let j=0;j<70;j++){let a=Array.from({length:8},()=>F(rn(),11)),z=Array.from({length:8},()=>F(rn(),13)),y=Array.from({length:8},()=>F(rn(),7)),U=norm(a);qck(norm(G(a,z)),mul(U,norm(z)),"full real norm multiplication");assertV(G(a,adjG(a,y)),scale(y,U),"full frame adjoint coherence without associativity");counter.fullNormMultiplication++;}
const oc=a=>[a[0],...scale(a.slice(1),neg(O))];
for(let rep=0;rep<40;rep++){
 let a=[F(3,5),F(4,5),...zeros(6)],b=[F(1,2),F(1,2),Z,Z,F(1,2),F(1,2),Z,Z],e=omul(a,b),
  star=(x,y)=>omul(omul(x,oc(b)),omul(oc(a),y)),x=Array.from({length:8},()=>F(rn(),11)),z=Array.from({length:8},()=>F(rn(),13));
 assertV(star(e,x),x,"unital isotope left identity");assertV(star(x,e),x,"unital isotope right identity");qck(norm(star(x,z)),mul(norm(x),norm(z)),"unital isotope norm multiplies");assertV(star(omul(x,b),omul(a,z)),omul(x,z),"isotope transports original bilinear multiplication");counter.unitalIsotopeIdentities++;
}
function orthBasis(P){let p0=P[0],E=[];for(let p of P){let r=minus(p,p0);for(let e of E)r=minus(r,scale(e,div(dot(e,r),norm(e))));if(norm(r)[0])E.push(r);if(E.length===23)break;}return {p0,E};}
function project(b,x){let r=minus(x,b.p0),p=b.p0.slice();for(let e of b.E)p=plus(p,scale(e,div(dot(e,r),norm(e))));return p;}
function physical(z,a,Fp,swapped){let U=norm(a),E=norm(z),d=add(O,swapped?E:U),head=sub(swapped?E:U,O),tail=swapped?[...scale(z,T),...scale(a,T)]:[...scale(a,T),...scale(z,T)],X=scale([head,...tail,...scale(Fp,T)],div(O,d));return {d,X};}
function sphere(q,swapped){let coeff=div(swapped?q.alpha:q.c,F(4)),radial=div(sub(swapped?q.c:q.alpha,q.H),T),
 lin=[radial,...scale(swapped?q.Wz:q.Wa,F(1,2)),...scale(swapped?q.Wa:q.Wz,F(1,2)),...scale(q.b,F(1,2))],
 constant=sub(div(add(swapped?q.c:q.alpha,q.H),T),coeff),center=scale(lin,neg(div(O,mul(T,coeff)))),r2=sub(norm(center),div(constant,coeff));ck(coeff[0]>0n&&r2[0]>0n,"positive actual ordinary sphere");return {coeff,center,r2};}
// s=8,t=6 exact cancel one missing direction, retain one nonzero and swap physical denominator.
let lambda1=[F(1,3),F(1,5),...zeros(6)],lambda2=[Z,Z,F(1,7),F(1,9),...zeros(4)],n1=unit(8,6),y=zeros(8);
for(let h=0;h<8;h++)y=minus(y,scale(G(unit(8,h),n1),lambda1[h]));
let zmap=[],rankRows=[[],[]];for(let h=0;h<14;h++){
 let a=h<8?unit(8,h):zeros(8),v=h>=8?unit(6,h-8):zeros(6),z=[...v,dot(lambda1,a),dot(lambda2,a)],zp=plus(z,adjG(a,y));zmap.push(zp);if(h<8){rankRows[0].push(zp[6]);rankRows[1].push(zp[7]);}}
if(rank(rankRows,8)===0){lambda2[0]=add(lambda2[0],O);zmap=[];rankRows=[[],[]];for(let h=0;h<14;h++){let a=h<8?unit(8,h):zeros(8),v=h>=8?unit(6,h-8):zeros(6),z=[...v,dot(lambda1,a),dot(lambda2,a)],zp=plus(z,adjG(a,y));zmap.push(zp);if(h<8){rankRows[0].push(zp[6]);rankRows[1].push(zp[7]);}}}
ck(rank(rankRows,8)===1&&rank(zmap,8)===7,"exact residual rank one -> shifted denominator rank seven");counter.actualRankSevenDenom++;
let recs=[];
for(let n=0;n<34;n++){
 let a=n===0?zeros(8):Array.from({length:8},()=>F(rn(),11)),v=n===0?zeros(6):Array.from({length:6},()=>F(rn(),13)),z=[...v,dot(lambda1,a),dot(lambda2,a)],zp=plus(z,adjG(a,y)),U=norm(a),E=norm(z),Ep=norm(zp),F0=G(a,z),Fp=G(a,zp);
 qck(zp[6],Z,"actual adjoint shift eliminates first residual");assertV(Fp,plus(F0,scale(y,U)),"actual adjoint shift mixed identity");qck(Ep,add(add(E,mul(T,dot(y,F0))),mul(norm(y),U)),"actual adjoint shift norm identity");counter.residualShiftChecks++;
 let P=physical(z,a,F0,false),Q=physical(zp,a,Fp,true);qck(norm(P.X),add(O,div(mul(F(4),E),P.d)),"actual original norm");qck(norm(Q.X),add(O,div(mul(F(4),U),Q.d)),"actual swapped norm");recs.push({a,z,zp,U,E,Ep,F0,Fp,P,Q});counter.actualPhysicalPoints+=2;
}
let bp=orthBasis(recs.map(r=>r.P.X)),bq=orthBasis(recs.map(r=>r.Q.X));
for(let [B,nm] of [[bp,"P"],[bq,"Q"]]){ck(B.E.length===23,"true actual affine physical span rank23");counter.actualAffineRank23++;ck(rank(recs.map(r=>[O,...r[nm].X,norm(r[nm].X)]),27)===25,"full homogeneous rank25 after real affine compression");for(let r of recs)assertV(project(B,r[nm].X),r[nm].X,"actual source lies in 23-dim image hull");}
for(let qid=0;qid<4;qid++){
 let q={alpha:F(qid+3),c:F(qid+4),b:Array.from({length:8},(_,i)=>F((i*3+qid)%11-5,11)),Wa:Array.from({length:8},(_,i)=>F((i*7+qid)%13-6,13)),Wz:Array.from({length:8},(_,i)=>F((i*5+qid*3)%17-8,17)),H:F(-qid-1)};
 ck(sub(q.alpha,div(norm(q.b),mul(F(4),q.c)))[0]>0n,"real genuine positive definite source");
 let qo={...q,alpha:add(add(q.alpha,mul(q.c,norm(y))),dot(q.b,y)),b:plus(q.b,scale(y,mul(T,q.c))),Wa:plus(q.Wa,Array.from({length:8},(_,i)=>dot(q.Wz,adjG(unit(8,i),y))))};
 for(let [sp,basis,nm] of [[sphere(qo,false),bp,"P"],[sphere(q,true),bq,"Q"]]){
  let cp=project(basis,sp.center),rp=sub(sp.r2,norm(minus(sp.center,cp)));ck(rp[0]>0n,"actual affine-restricted ordinary radius positive");
  for(let r of recs){let src=add(add(mul(q.alpha,r.U),mul(q.c,r.Ep)),add(dot(q.b,r.Fp),add(dot(q.Wa,r.a),add(dot(q.Wz,r.zp),q.H)))),power=sub(norm(minus(r[nm].X,sp.center)),sp.r2),red=sub(norm(minus(r[nm].X,cp)),rp);qck(power,div(src,mul(sp.coeff,r[nm].d)),"actual genuine sphere exact");qck(red,power,"true affine-compressed sphere exact");counter.actualTrueSpherePowers++;counter.compressedSpherePowers++;}
 }
}
// Direct actual source matrix rank (canonical normal forms).
function qmatrix(s,t,alpha,c,b){
 let m=s+t,M=Array.from({length:m},()=>zeros(m));for(let h=0;h<s;h++)M[h][h]=alpha;for(let j=0;j<t;j++)M[s+j][s+j]=c;
 for(let h=0;h<s;h++)for(let j=0;j<t;j++){let a=unit(8,h),z=unit(8,j),q=div(dot(b,G(a,z)),T);M[h][s+j]=M[s+j][h]=q;}return M;
}
for(let [s,t] of [[6,8],[7,7],[7,8],[8,8]]){
 ck(rank(qmatrix(s,t,O,Z,zeros(8)),s+t)===s,"actual source pure U endpoint rank");
 let normal=G(unit(8,7),unit(8,7));
 for(let rep=0;rep<36;rep++){
  let y=rep<8&&t===7?scale(normal,F(rep-4,7)):Array.from({length:8},()=>F(rn(),11)),
   a=norm(y),b=scale(y,T),expected=t===8?8:((Array.from({length:7},(_,h)=>dot(G(unit(8,h),unit(8,7)),y)).every(x=>!x[0]))?7:8);
  ck(rank(qmatrix(s,t,a,O,b),s+t)===expected,"actual canonical boundary represented quadratic rank");counter.canonicalBoundaryRanks++;
  ck(rank(qmatrix(s,t,add(a,O),O,b),s+t)===s+t,"actual PSD interior full rank");counter.canonicalInteriorRanks++;
 }
}
console.log(JSON.stringify(counter,null,2));
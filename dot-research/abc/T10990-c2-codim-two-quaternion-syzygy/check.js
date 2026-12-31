"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let maxerrs=[Z,Z,Z,Z];function errRatio(i,e,t){let q=div(abs(e),sq(t)); if(lt(maxerrs[i],q))maxerrs[i]=q;}

let counter={assertions:0,codimTwoExtensionBanks:0,codimTwoRationalRecovery:0,codimTwoZeroDeficiencyControls:0,codimTwoTrueSquareCompletion:0,syzygyModPrimeRank:0,syzygyIndependentRealFields:0,realProjectionResidualChecks:0,realCanonicalShearChecks:0,actualSameChiralityPoints:0,actualSameChiralitySpheres:0,actualSpherePowers:0};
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

let seed=1981;function rn(){seed=(1664525*seed+1013904223)>>>0;return Number(seed%29)-14;}
function assertV(a,b,m){ck(a.length===b.length,m);for(let i=0;i<a.length;i++)qck(a[i],b[i],m);}
const Ji=(j,u)=>omul(unit(8,j+1),u);
for(let bank=0;bank<3;bank++){
 let rot=bank===0?unit(8,0):bank===1?[F(3,5),F(4,5),...zeros(6)]:[F(1,2),F(1,2),F(1,2),F(1,2),...zeros(4)],frame=Array.from({length:8},(_,i)=>omul(unit(8,i),rot)),
  coeff=Array.from({length:5},(_,j)=>frame.map(x=>frame.map(y=>dot(x,Ji(j,y)))));
 for(let n=0;n<63;n++){
  let a=n<5?unit(5,n):Array.from({length:5},()=>F(rn(),11)),J=Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>dot(a,coeff.map(M=>M[i][j])))),
   K=J.slice(0,6).map(r=>r.slice(0,6)),W=J.slice(6).map(r=>r.slice(0,6)),w1=W[0],w2=W[1],mu=div(add(norm(w1),norm(w2)),T),lambda=J[6][7];
  qck(norm(w1),mu,"equal rank-two deficiency eigenvalue");qck(norm(w2),mu,"equal rank-two deficiency eigenvalue");qck(dot(w1,w2),Z,"actual orthogonal deficiency rows");
  if(mu[0]){
   qck(div(dot(mv(K,w1),w2),mu),lambda,"exact rational recovery of oriented linear square-extension coefficient");
   qck(sq(lambda),sub(norm(a),mu),"exact polynomial-square extension relation");assertV(mv(K,w1),scale(w2,lambda),"actual oriented K action");counter.codimTwoRationalRecovery++;
  }else{ck(W.every(r=>norm(r)[0]===0n),"zero deficiency case actual rank0");counter.codimTwoZeroDeficiencyControls++;}
  let recovered=K.map((r,i)=>[...r,neg(w1[i]),neg(w2[i])]);recovered.push([...w1,Z,lambda],[...w2,neg(lambda),Z]);
  for(let i=0;i<8;i++)assertV(recovered[i],J[i],"exact recovered full matrix extension");
  let gram=mm(tr(recovered),recovered);for(let i=0;i<8;i++)for(let j=0;j<8;j++)qck(gram[i][j],i===j?norm(a):Z,"actual square orthogonal frame");
  counter.codimTwoTrueSquareCompletion++;
 }
 counter.codimTwoExtensionBanks++;
}
// Independent exact degree-two quaternion-kernel coefficient matrix rank modulo a prime.
function tuples(n,k,min=0,pre=[]){if(k===0)return [pre];let out=[];for(let i=min;i<n;i++)out.push(...tuples(n,k-1,i,[...pre,i]));return out;}
let mon2=tuples(8,2),mon3=tuples(8,3),ids=new Map(mon3.map((e,i)=>[e.join(","),i])),N=mon2.length*8,
 S=Array.from({length:mon3.length*4},()=>new Int32Array(N)),prime=1009;
function mod(n){return ((n%prime)+prime)%prime;}
function inv(n){let i=n,j=prime,x=1,y=0;while(j){let q=Math.floor(i/j),t=i-q*j;i=j;j=t;t=x-q*y;x=y;y=t;}return mod(x);}
for(let h=0;h<8;h++)for(let mon=0;mon<mon2.length;mon++)for(let i=0;i<4;i++){
 let l=4*Math.floor(h/4)+i,z=qmul(conj(unit(4,i)),unit(4,h%4)),idx=z.findIndex(x=>x[0]),sgn=Number(z[idx][0]),k=ids.get([...mon2[mon],l].sort((a,b)=>a-b).join(","));
 S[k*4+idx][h*mon2.length+mon]=mod(S[k*4+idx][h*mon2.length+mon]+sgn);
}
let sr=0;for(let j=0;j<N&&sr<S.length;j++){let h=sr;while(h<S.length&&!S[h][j])h++;if(h===S.length)continue;[S[h],S[sr]]=[S[sr],S[h]];let f=inv(S[sr][j]);for(let k=j;k<N;k++)S[sr][k]=mod(S[sr][k]*f);for(let i=sr+1;i<S.length;i++)if(S[i][j]){let f=S[i][j];for(let k=j;k<N;k++)S[i][k]=mod(S[i][k]-f*S[sr][k]);}sr++;}
ck(mon2.length===36&&mon3.length===120&&N===288&&sr===280,"actual modular rank 280 of 288 real syzygy coefficients");counter.syzygyModPrimeRank=sr;
const qdot=(u,c)=>plus(qmul(conj(u.slice(0,4)),c.slice(0,4)),qmul(conj(u.slice(4)),c.slice(4))),
 prod=(u,v)=>cat(qmul(u.slice(0,4),v),qmul(u.slice(4),v)),
 wf=(u,c)=>minus(scale(c,norm(u)),prod(u,qdot(u,c)));
let fields=[];
for(let k=0;k<8;k++){let c=unit(8,k),v=[];for(let [i,j] of mon2){let f=i===j?wf(unit(8,i),c):minus(minus(wf(plus(unit(8,i),unit(8,j)),c),wf(unit(8,i),c)),wf(unit(8,j),c));v.push(...f);}fields.push(v);}
ck(rank(fields,N)===8,"eight independent real quaternionic projection fields");counter.syzygyIndependentRealFields=8;
let C=[F(3,4),...zeros(7)],R=[O,O,O,O,F(5,4),F(5,4),F(5,4),F(5,4)],Ru=u=>u.map((x,i)=>mul(x,R[i])),recs=[];
for(let n=0;n<55;n++){
 let u=n===0?zeros(8):Array.from({length:8},()=>F(rn(),11)),v=n===0?zeros(4):Array.from({length:4},()=>F(rn(),13)),c=n<20?Array.from({length:8},()=>F(rn(),7)):C,U=norm(u),lambda=qdot(u,c),w=wf(u,c),H=sub(mul(U,norm(c)),norm(lambda)),E=add(norm(v),H),F0=plus(prod(u,v),w),
  vp=minus(v,lambda),Fp=prod(u,vp),Ep=norm(vp);
 assertV(qdot(u,w),zeros(4),"actual full quaternionic orthogonality");qck(norm(w),mul(U,H),"actual real projection residual norm");counter.realProjectionResidualChecks++;
 assertV(F0,plus(Fp,scale(c,U)),"exact canonical source shear mixed coefficient");qck(E,add(add(Ep,mul(T,dot(c,Fp))),mul(U,norm(c))),"exact canonical source shear pure kernel norm");
 counter.realCanonicalShearChecks++;
 if(n>=20||n===0){if(n===0){c=C;lambda=qdot(u,c);w=wf(u,c);H=sub(mul(U,norm(c)),norm(lambda));E=add(norm(v),H);F0=plus(prod(u,v),w);}
  let d=add(O,U),l=[...F0,...v,O,...Ru(u)],X=scale(l,div(O,d));qck(norm(l),mul(d,add(E,O)),"actual same-chirality physical homogeneous norm");recs.push({u,v,U,E,F0,d,X});counter.actualSameChiralityPoints++;
 }
}
for(let n=0;n<6;n++){
 let a=F(n+2),c=F(n+3),b=Array.from({length:8},(_,i)=>F((n*3+i)%11-5,11)),Du=Array.from({length:8},(_,i)=>F((n*5+i*7)%13-6,13)),Gv=Array.from({length:4},(_,i)=>F((n*3+i*5)%7-3,7)),H=F(-n-1),
  lin=[...b,...Gv,sub(sub(H,a),c),...Du.map((x,i)=>div(x,R[i]))],center=scale(lin,neg(div(O,mul(T,c)))),r2=sub(norm(center),div(a,c));ck(sub(a,div(norm(b),mul(F(4),c)))[0]>0n&&r2[0]>0n,"actual strict PD source and positive ordinary sphere radius");counter.actualSameChiralitySpheres++;
 for(let p of recs){let q=add(add(mul(a,p.U),mul(c,p.E)),add(dot(b,p.F0),add(dot(Du,p.u),add(dot(Gv,p.v),H)))),power=sub(norm(minus(p.X,center)),r2);qck(power,div(q,mul(c,p.d)),"actual same-chirality real ordinary sphere exact power");counter.actualSpherePowers++;}
}
console.log(JSON.stringify(counter,null,2));
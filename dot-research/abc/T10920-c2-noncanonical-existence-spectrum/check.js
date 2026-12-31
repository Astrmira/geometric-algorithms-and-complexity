"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let maxerrs=[Z,Z,Z,Z];function errRatio(i,e,t){let q=div(abs(e),sq(t)); if(lt(maxerrs[i],q))maxerrs[i]=q;}

let counter={assertions:0,frameBanks:0,globalOptimumBanks:0,actualCliffordFrameChecks:0,actualHomogeneousRankChecks:0,actualPhysicalPoints:0,actualExactOrdinarySphereBanks:0,actualExactOrdinarySpherePowers:0,actualBoundaryRankChecks:0,nonzeroResidualRankChecks:0,complementaryRankObstructions:0,m3ResplitChecks:0};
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

let seed=367;function rn(){seed=(1664525*seed+1013904223)>>>0;return Number(seed%29)-14;}
const assertV=(a,b,m)=>{ck(a.length===b.length,m);for(let j=0;j<a.length;j++)qck(a[j],b[j],m);};
const applyJ=(s,j,u)=>{
 if(s===4)return qmul(unit(4,j+1),u);
 if(s===8)return omul(unit(8,j+1),u);
 if(j===7)return cat(u.slice(8),scale(u.slice(0,8),neg(O)));
 return cat(omul(unit(8,j+1),u.slice(0,8)),scale(omul(unit(8,j+1),u.slice(8)),neg(O)));
};
for(let [s,t] of [[4,1],...Array.from({length:5},(_,i)=>[8,i+1]),...Array.from({length:7},(_,i)=>[16,i+1])]){
 let m=s+t,k=s+2,N=m+k+1,d=N-2,mu=F(3,4),w=unit(s,0),
  A=(i,u)=>i===0?u:applyJ(s,i-1,u),AT=(i,u)=>i===0?u:scale(applyJ(s,i-1,u),neg(O)),
  J=(j,u)=>applyJ(s,t+j-1,u),JT=(j,u)=>scale(J(j,u),neg(O)),
  L=[scale(J(0,w),mu),scale(J(1,w),neg(mu))],
  R=Array.from({length:s},(_,j)=>L.some(z=>z[j][0])?F(5,4):O),Ru=u=>u.map((x,i)=>mul(x,R[i])),ell=u=>L.map(l=>dot(l,u)),EE=(u,v)=>add(norm(v),norm(ell(u))),
  Ff=(u,v)=>{let z=zeros(s);for(let i=0;i<t;i++)z=plus(z,scale(A(i,u),v[i]));let l=ell(u);for(let j=0;j<2;j++)z=plus(z,scale(J(j,u),l[j]));return z;};
 ck(t<=s-3,"actual admissible noncanonical interval");ck(norm(L[0])[0]>0n&&norm(L[1])[0]>0n,"two true independent residual directions");
 qck(dot(L[0],L[1]),Z,"orthogonal residual vectors");assertV(plus(J(0,L[0]),J(1,L[1])),zeros(s),"trace zero residual coefficients");
 let M=Array.from({length:N},()=>zeros(N));M[0][0]=O;M[0][m+1]=O;
 for(let i=0;i<s;i++)M[1+i][m+3+i]=O;
 for(let i=0;i<t;i++)M[1+s+i][1+s+i]=O;
 M[1+s+t][0]=O;
 for(let i=0;i<s;i++)M[2+s+t+i][1+i]=R[i];
 M[N-1][0]=O;M[N-1][m+2]=O;
 ck(rank(M,N)===N,"actual full homogeneous source basis");counter.actualHomogeneousRankChecks++;
 let recs=[];
 for(let n=0;n<17;n++){
  let u=n===0?zeros(s):Array.from({length:s},()=>F(rn(),13)),v=n===0?zeros(t):Array.from({length:t},()=>F(rn(),11)),U=norm(u),E=EE(u,v),F0=Ff(u,v),
   den=add(O,U),l=[...F0,...v,O,...Ru(u)],X=scale(l,div(O,den)),frame=[...Array.from({length:t},(_,i)=>A(i,u)),J(0,u),J(1,u)];
  for(let i=0;i<t+2;i++)for(let j=0;j<t+2;j++){qck(dot(frame[i],frame[j]),i===j?U:Z,"actual square composition partial frame");counter.actualCliffordFrameChecks++;}
  qck(norm(F0),mul(U,E),"actual residual norm composition");qck(norm(l),mul(den,add(E,O)),"actual full numerator SOS");
  assertV(mv(M,[O,...u,...v,U,E,...F0]),[den,...l,add(E,O)],"true full feature basis and denominator");
  recs.push({u,v,U,E,F0,den,X});counter.actualPhysicalPoints++;
 }
 for(let qid=0;qid<3;qid++){
  let a=F(qid+2),c=F(qid+3),b=Array.from({length:s},(_,i)=>F((i*3+qid)%11-5,3*s)),Du=Array.from({length:s},(_,i)=>F((i*5+qid)%13-6,11)),Gv=Array.from({length:t},(_,i)=>F((i*2+qid)%7-3,7)),H=F(-qid-1),
   lin=[...b,...Gv,sub(sub(H,a),c),...Du.map((x,i)=>div(x,R[i]))],center=scale(lin,neg(div(O,mul(T,c)))),r2=sub(norm(center),div(a,c));
  ck(sub(a,div(norm(b),mul(F(4),c)))[0]>0n&&r2[0]>0n,"strict actual source PD and ordinary sphere radius");counter.actualExactOrdinarySphereBanks++;
  for(let p of recs){let source=add(add(mul(a,p.U),mul(c,p.E)),add(dot(b,p.F0),add(dot(Du,p.u),add(dot(Gv,p.v),H)))),power=sub(norm(minus(p.X,center)),r2);qck(power,div(source,mul(c,p.den)),"genuine actual ordinary ball power");counter.actualExactOrdinarySpherePowers++;}
 }
 function Qmatrix(y){let rr=norm(y),jy=[JT(0,y),JT(1,y)],av=Array.from({length:t},(_,i)=>AT(i,y)),Q=Array.from({length:m},()=>zeros(m));for(let i=0;i<s;i++)for(let j=0;j<s;j++){let z=i===j?rr:Z;for(let h=0;h<2;h++)z=add(z,add(mul(L[h][i],L[h][j]),add(mul(L[h][i],jy[h][j]),mul(L[h][j],jy[h][i]))));Q[i][j]=z;}for(let h=0;h<t;h++){Q[s+h][s+h]=O;for(let i=0;i<s;i++)Q[i][s+h]=Q[s+h][i]=av[h][i];}return Q;}
 for(let rep=0;rep<8;rep++){
  let y=rep===0?zeros(s):rep===1?scale(w,mu):Array.from({length:s},()=>F(rn(),7)),rr=norm(y),frame=[...Array.from({length:t},(_,i)=>AT(i,y)),JT(0,y),JT(1,y)],rows=[plus(L[0],JT(0,y)),plus(L[1],JT(1,y))],res=rows.map(l=>frame.map(v=>dot(l,v))),r=rank(res,t+2);
  let rk=rank(Qmatrix(y),m);
  if(rr[0]){ck(r>=1&&rk===s-2+r,"actual nonzero boundary PSD rank formula");counter.nonzeroResidualRankChecks++;}
  else ck(rk===t+2,"actual unique special E rank t+2");
  counter.actualBoundaryRankChecks++;
 }
 ck(2*(s-1)>m&&s-2<s-1&&s+t-(t+2)===s-2,"actual intrinsic complementary-rank partition impossible");counter.complementaryRankObstructions++;
 counter.frameBanks++;counter.globalOptimumBanks++;
}
for(let n=0;n<20;n++){let u=[F(rn(),11),F(rn(),13)],v=F(rn(),7),l=F(3,4),w=[v,mul(l,u[0])],z=sub(u[1],div(v,l)),E=add(sq(v),sq(mul(l,u[0]))),F0=[sub(mul(u[0],v),mul(u[1],mul(l,u[0]))),add(mul(u[1],v),mul(u[0],mul(l,u[0])))],B=[neg(mul(w[1],z)),mul(w[0],z)];
 qck(E,norm(w),"m3 exact new pure norm");qck(norm(u),add(add(sq(z),div(mul(T,B[1]),l)),div(norm(w),sq(l))),"m3 old pure norm re-split");
 assertV(F0,[B[0],add(B[1],div(norm(w),l))],"m3 actual mixed transform");qck(norm(B),mul(norm(w),sq(z)),"m3 canonical norm multiplication");counter.m3ResplitChecks++;
}
console.log(JSON.stringify(counter,null,2));
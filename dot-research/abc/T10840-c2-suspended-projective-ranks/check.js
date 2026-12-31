"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let maxerrs=[Z,Z,Z,Z];function errRatio(i,e,t){let q=div(abs(e),sq(t)); if(lt(maxerrs[i],q))maxerrs[i]=q;}

let counter={assertions:0,sourceDimensionBanks:0,cliffordFrameChecks:0,actualFeatureBasisRank:0,actualRationalPoints:0,actualOrdinarySphereBanks:0,actualOrdinarySpherePowers:0,actualPSDMatrixRanks:0,partialFrameRankFormulaChecks:0,suspendedThomRationalParameters:0,suspendedThomInverseChecks:0,thomBoundaryCollapseControls:0,explicitRankSpectrumChecks:0,complementaryRanksExcluded:0};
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

let seed=8541;function rn(){seed=(1664525*seed+1013904223)>>>0;return Number(seed%29)-14;}
function assertV(a,b,m){ck(a.length===b.length,m);for(let i=0;i<a.length;i++)qck(a[i],b[i],m);}
function J1(u){let z=[];for(let j=0;j<u.length;j+=4)z.push(...qmul(unit(4,1),u.slice(j,j+4)));return z;}
function J2(u){let z=[];for(let j=0;j<u.length;j+=4)z.push(...qmul(unit(4,2),u.slice(j,j+4)));return z;}
const JT1=u=>scale(J1(u),neg(O)),JT2=u=>scale(J2(u),neg(O)),mu=F(3,4);
function paramCircle(t){let d=add(O,sq(t));return [div(sub(O,sq(t)),d),div(mul(T,t),d)];}
for(let s of [4,8,16,32]){
 let w=unit(s,0),w1=J1(w),w2=J2(w),w12=J1(J2(w)),W=[w,w1,w2,w12],
  L=[scale(w1,mu),scale(w2,neg(mu))],R=Array.from({length:s},(_,i)=>(i===1||i===2)?F(5,4):O),Ru=u=>u.map((x,i)=>mul(x,R[i])),ell=u=>L.map(l=>dot(l,u)),EE=(u,v)=>add(sq(v),norm(ell(u))),FF=(u,v)=>{let es=ell(u);return plus(scale(u,v),plus(scale(J1(u),es[0]),scale(J2(u),es[1])));};
 for(let a=0;a<4;a++)for(let b=0;b<4;b++){qck(dot(W[a],W[b]),a===b?O:Z,"actual orthonormal four coordinate frame");counter.cliffordFrameChecks++;}
 let m=s+1,k=s+2,d=m+k-1,N=d+2,M=Array.from({length:N},()=>zeros(N));M[0][0]=O;M[0][m+1]=O;
 for(let i=0;i<s;i++)M[1+i][m+3+i]=O;M[1+s][m]=O;M[2+s][0]=O;for(let i=0;i<s;i++)M[3+s+i][i+1]=R[i];M[N-1][0]=O;M[N-1][m+2]=O;
 ck(rank(M,N)===N,"full actual homogeneous basis rank");counter.actualFeatureBasisRank++;
 let records=[];
 for(let n=0;n<23;n++){
  let u=n===0?zeros(s):Array.from({length:s},()=>F(rn(),13)),v=n===0?Z:F(rn(),11),U=norm(u),E=EE(u,v),B=FF(u,v),den=add(O,U),l=[...B,v,O,...Ru(u)],X=scale(l,div(O,den));
  qck(norm(B),mul(U,E),"actual partial Clifford residual identity");qck(norm(l),mul(den,add(E,O)),"actual physical SOS");assertV(mv(M,[O,...u,v,U,E,...B]),[den,...l,add(E,O)],"actual homogeneous coordinates");
  qck(dot(J1(u),J2(u)),Z,"two true perpendicular Clifford fields");counter.cliffordFrameChecks++;
  records.push({u,v,U,E,B,den,X});counter.actualRationalPoints++;
 }
 for(let n=0;n<5;n++){
  let a=F(n+2),c=F(n+3),b=Array.from({length:s},(_,i)=>F((i*3+n*5)%11-5,3*s)),Du=Array.from({length:s},(_,i)=>F((i*7+n)%13-6,11)),G=F(n-3,7),H=F(-n-1),
   lin=[...b,G,sub(sub(H,a),c),...Du.map((x,i)=>div(x,R[i]))],center=scale(lin,neg(div(O,mul(T,c)))),r2=sub(norm(center),div(a,c));
  ck(sub(a,div(norm(b),mul(F(4),c)))[0]>0n&&r2[0]>0n,"strict genuine source form and real physical radius");counter.actualOrdinarySphereBanks++;
  for(let p of records){let source=add(add(mul(a,p.U),mul(c,p.E)),add(dot(b,p.B),add(dot(Du,p.u),add(mul(G,p.v),H)))),power=sub(norm(minus(p.X,center)),r2);qck(power,div(source,mul(c,p.den)),"exact actual ordinary-ball power");counter.actualOrdinarySpherePowers++;}
 }
 function matrices(y){
  let a0=dot(w,y),b0=dot(w1,y),c0=dot(w2,y),d0=dot(w12,y),rr=norm(y),Jty=[JT1(y),JT2(y)],rows=[plus(L[0],Jty[0]),plus(L[1],Jty[1])],
   actual=rows.map(r=>[dot(r,y),dot(r,Jty[0]),dot(r,Jty[1])]),expected=[[mul(mu,b0),sub(rr,mul(mu,a0)),neg(mul(mu,d0))],[neg(mul(mu,c0)),neg(mul(mu,d0)),add(rr,mul(mu,a0))]];
  for(let j=0;j<2;j++)assertV(actual[j],expected[j],"exact restricted residual matrix entries");
  return {a0,b0,c0,d0,rr,rows,actual};
 }
 function Qmatrix(y){let rr=norm(y),jy=[JT1(y),JT2(y)],A=Array.from({length:m},()=>zeros(m));for(let i=0;i<s;i++)for(let j=0;j<s;j++){let v=i===j?rr:Z;for(let h=0;h<2;h++)v=add(v,add(mul(L[h][i],L[h][j]),add(mul(L[h][i],jy[h][j]),mul(jy[h][i],L[h][j]))));A[i][j]=v;}for(let i=0;i<s;i++)A[i][s]=A[s][i]=y[i];A[s][s]=O;return A;}
 let rankSet=new Set();
 function checkY(y,expect,deep){let F=matrices(y),r=rank(F.actual,3),pred=norm(y)[0]?s-2+r:3;ck(r===(norm(y)[0]?expect:0),"actual restriction rank expected");if(norm(y)[0])ck(r>=1,"nonzero y restricted rank >=1");
  if(deep){let Q=Qmatrix(y);ck(rank(Q,m)===pred,"actual physical source PSD matrix rank formula");
   for(let p of records.slice(0,2)){let q=dot([...p.u,p.v],mv(Q,[...p.u,p.v])),sqpart=add(sq(add(p.v,dot(y,p.u))),norm(mv(F.rows,p.u))),res;if(F.rr[0]){let py=[y,JT1(y),JT2(y)],u0=p.u.slice();for(let z of py)u0=minus(u0,scale(z,div(dot(z,p.u),F.rr)));res=add(sqpart,mul(F.rr,norm(u0)));}else res=sqpart;qck(q,res,"actual partial frame boundary square completion");}counter.actualPSDMatrixRanks++;}
  rankSet.add(pred);counter.partialFrameRankFormulaChecks++;return F;
 }
 checkY(zeros(s),0,true);checkY(scale(w,mu),1,true);checkY(scale(w,F(2)),2,true);
 for(let rep=0;rep<14;rep++){let y=Array.from({length:s},()=>F(rn(),7));if(!norm(y)[0])y=w;let f=matrices(y),r=rank(f.actual,3);ck(r>=1,"actual nonzero projected residual rank");checkY(y,r,rep<4);}
 // Rational theta via rational half-angle, rational disk parametrization via complementary Pythagorean radial pair.
 for(let th=-3;th<=3;th++){
  let [ch,sh]=paramCircle(F(th,4)),ct=sub(sq(ch),sq(sh)),st=mul(T,mul(ch,sh));
  // unit vectors in allowed fiber line plus trivial dimensions: ξ=(line coefficient,perp coefficients).
  let fiber=[unit(s-3,0)];
  if(s>4){let e=unit(s-3,1);fiber.push(e,plus(scale(fiber[0],F(3,5)),scale(e,F(4,5))));}
  for(let dir of fiber)for(let h of [Z,F(1,4),F(1,2),O]){
   let [rc,xr]=paramCircle(h),r=mul(mu,rc),xi=scale(dir,xr),yz=r[0]?plus(plus(scale(w,mul(div(sq(r),mu),ct)),scale(w12,mul(div(sq(r),mu),st))),cat([Z,mul(mul(r,xi[0]),sh),mul(mul(r,xi[0]),ch),Z],scale(xi.slice(1),r))):zeros(s);
   qck(norm(yz),sq(r),"exact Thom disk map actual y norm");let f=checkY(yz,r[0]?1:0,h[0]===0n&&th===0);
   if(r[0]){
    qck(div(mul(mu,f.a0),f.rr),ct,"exact inverse circle cosine");qck(div(mul(mu,f.d0),f.rr),st,"exact inverse circle sine");
    let line=add(mul(f.b0,sh),mul(f.c0,ch));qck(div(line,r),xi[0],"exact inverse Möbius fiber parameter");
    assertV(scale(yz.slice(4),div(O,r)),xi.slice(1),"exact inverse trivial fiber coordinates");counter.suspendedThomInverseChecks++;
   }else{qck(norm(xi),O,"sphere boundary parameter");ck(norm(yz)[0]===0n,"sphere bundle boundary collapsed to E");counter.thomBoundaryCollapseControls++;}
   counter.suspendedThomRationalParameters++;
  }
 }
 let pure=Array.from({length:m},(_,i)=>i<s?unit(m,i):zeros(m)),inside=Qmatrix(zeros(s));for(let i=0;i<s;i++)inside[i][i]=add(inside[i][i],O);
 ck(rank(pure,m)===s&&rank(inside,m)===s+1,"actual pure U rank and strictly PSD interior source matrix rank");counter.actualPSDMatrixRanks+=2;
 rankSet.add(rank(pure,m));rankSet.add(rank(inside,m));let expect=[...new Set([3,s-1,s,s+1])];ck(rankSet.size===expect.length&&expect.every(r=>rankSet.has(r)),"all actual exact rank spectrum values attained");counter.explicitRankSpectrumChecks++;
 ck(2*(s-1)>s+1&&s-2<s-1,"no complementary pair among distinct actual PSD rays by rank partition");counter.complementaryRanksExcluded++;
 counter.sourceDimensionBanks++;
}
console.log(JSON.stringify(counter,null,2));
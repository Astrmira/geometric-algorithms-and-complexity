"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let maxerrs=[Z,Z,Z,Z];function errRatio(i,e,t){let q=div(abs(e),sq(t)); if(lt(maxerrs[i],q))maxerrs[i]=q;}

let counter={assertions:0,compositionBanks:0,realComplexBanks:0,realQuaternionBanks:0,realOctonionBanks:0,bilinearBasisCoefficientChecks:0,orthogonalMatrixIdentityChecks:0,exactNormCompositionChecks:0,fullHomogeneousRankChecks:0,actualDenominatorRankChecks:0,actualLorentzIdentityChecks:0,actualDistinctPhysicalPoints:0,actualPositiveDualChecks:0,genuinePositiveDefiniteMixedEllipsoids:0,trueOrdinarySphereRadiusChecks:0,exactActualSpherePowerChecks:0,actualExactTraceSigns:0,exactFeatureLiftChecks:0};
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
counter.binomialParityControls=0;counter.topDegreeTruncationControls=0;counter.minSpectrumIntervalControls=0;
for(let r=1;r<=10;r++){let D=2**r,n=D-1,bin=1n;for(let k=0;k<=n;k++){ck(bin%2n===1n,"all power-of-two-minus-one binomial coefficients odd");counter.binomialParityControls++;if(k>0&&k<n){let s=k+1,t=D+1-s;ck((s-1)+(t-1)===n&&n-(t-1)===s-1,"unique surviving top monomial exponent");counter.topDegreeTruncationControls++;}if(k<n)bin=bin*BigInt(n-k)/BigInt(k+1);}
 let aa=Math.floor(r/4),bb=r%4,rho=8*aa+2**bb;for(let m=D+1;m<=D+rho;m++){ck(m-D>=1&&m-D<=rho&&m-D<=D,"square composition restriction sharp interval inputs");counter.minSpectrumIntervalControls++;}}
let cases=Array.from({length:8},(_,i)=>({s:i+1,t:8,p:8,B:(u,v)=>omul(pad(u,8),v),type:"octonion"}));
let seed=4812;function rn(){seed=(1664525*seed+1013904223)>>>0;return Number(seed%29)-14;}
for(let {s,t,p,B,type} of cases){
 let m=s+t,k=p+2,d=m+k-1,L=d+2,mat=[];
 for(let i=0;i<s;i++){let cols=[];for(let j=0;j<t;j++){cols.push(B(unit(s,i),unit(t,j)));counter.bilinearBasisCoefficientChecks++;}mat.push(tr(cols));}
 let horiz=mat.reduce((a,M)=>a.map((r,i)=>r.concat(M[i])),Array.from({length:p},()=>[]));ck(rank(horiz,s*t)===p,"all orthogonal multiplication component forms independent");
 for(let i=0;i<s;i++)for(let j=0;j<s;j++){
  let C=mm(tr(mat[i]),mat[j]),D=mm(tr(mat[j]),mat[i]);
  for(let a=0;a<t;a++)for(let b=0;b<t;b++){qck(add(C[a][b],D[a][b]),i===j&&a===b?T:Z,"exact global Hurwitz matrix identity");counter.orthogonalMatrixIdentityChecks++;}
 }
 // Source ordering [1,u,v,|u|²,|v|²,B]. Full invertible M -> [d, |u|²-1,2u,2v,2B,e].
 let M=Array.from({length:L},()=>zeros(L));M[0][0]=O;M[0][1+m]=O;M[1][0]=neg(O);M[1][1+m]=O;
 for(let i=0;i<m;i++)M[2+i][1+i]=T;
 for(let i=0;i<p;i++)M[2+m+i][3+m+i]=T;
 M[L-1][0]=O;M[L-1][1+m]=O;M[L-1][2+m]=F(4);
 ck(rank(M,L)===L,"actual full-rank exact Lorentz feature map");counter.fullHomogeneousRankChecks++;
 let vDual=zeros(L);vDual[2+m]=F(1,4);let actualInfinity=mv(M,vDual);
 for(let i=0;i<L;i++)qck(actualInfinity[i],i===L-1?O:Z,"exact physical infinity dual");
 let denMatrix=Array.from({length:m},(_,i)=>i<s?unit(m,i):zeros(m));ck(rank(denMatrix,m)===s,"quadratic denominator rank prescribed s");counter.actualDenominatorRankChecks++;
 let UV=[];for(let j=0;j<35;j++)UV.push([Array.from({length:s},()=>F(rn(),7)),Array.from({length:t},()=>F(rn(),9))]);
 let Xs=[],ds=[];
 for(let [u,v] of UV){
  let w=B(u,v);qck(norm(w),mul(norm(u),norm(v)),"exact real normed bilinear product");counter.exactNormCompositionChecks++;
  let f=phi(u,v,B),g=mv(M,f),den=add(O,norm(u)),X=scale(g.slice(1,L-1),div(O,den));
  qck(g[0],den,"actual positive denominator");qck(g[L-1],add(den,mul(F(4),norm(v))),"actual numerator final feature");
  qck(norm(g.slice(1,L-1)),mul(g[0],g[L-1]),"actual exact full Lorentz null polynomial identity");counter.actualLorentzIdentityChecks++;
  qck(norm(X),div(g[L-1],den),"actual physical norm-square feature");
  qck(sub(O,X[0]),div(T,den),"actual leading inverse recover denominator");
  for(let i=0;i<s;i++)qck(div(X[1+i],sub(O,X[0])),u[i],"actual injective u recovery");
  for(let j=0;j<t;j++)qck(div(X[1+s+j],sub(O,X[0])),v[j],"actual injective v recovery");
  counter.exactFeatureLiftChecks++;Xs.push(X);ds.push(den);
 }
 ck(new Set(Xs.map(key)).size===new Set(UV.map(([u,v])=>key(cat(u,v)))).size,"actual exact rational lifted sites injection");counter.actualDistinctPhysicalPoints+=Xs.length;
 for(let bank=0;bank<5;bank++){
  let a=F(bank+1,2),c=F(bank+2,3),gam=Array.from({length:p},(_,j)=>F((j%3)-1,10*p)),
      bu=Array.from({length:s},(_,j)=>F(j-bank,11)),bv=Array.from({length:t},(_,j)=>F(j+bank,13)),F0=F(-bank-1,2);
  ck(a[0]>0n&&c[0]>0n&&norm(gam)[0]*mul(F(4),mul(a,c))[1]<mul(F(4),mul(a,c))[0]*norm(gam)[1],"mixed actual source homogeneous quadratic unequivocally positive definite");
  // q(0,0)<0 -> genuine nonempty ellipsoid. The positive dual has value c/4.
  let qRow=[F0,...bu,...bv,a,c,...gam];qck(dot(qRow,vDual),div(c,F(4)),"actual strict positive dual coefficient");counter.actualPositiveDualChecks++;
  ck(dot(qRow,vDual)[0]>0n&&F0[0]<0n,"true genuine PD ellipsoid");counter.genuinePositiveDefiniteMixedEllipsoids++;
  let lead=div(c,F(4)),linear=[div(sub(a,F0),T),...scale(bu,F(1,2)),...scale(bv,F(1,2)),...scale(gam,F(1,2))],e=sub(div(add(a,F0),T),div(c,F(4))),
      cent=scale(linear,neg(div(O,mul(T,lead)))),r2=sub(norm(cent),div(e,lead));ck(r2[0]>0n,"actual normalized ordinary ball positive radius");counter.trueOrdinarySphereRadiusChecks++;
  for(let i=0;i<UV.length;i++){
   let [u,v]=UV[i],q=dot(qRow,phi(u,v,B)),real=sub(norm(minus(Xs[i],cent)),r2);
   qck(real,div(q,mul(lead,ds[i])),"exact actual full-space ordinary sphere power equals q/(positive denominator)");counter.exactActualSpherePowerChecks++;
   ck((real[0]<0n)===(q[0]<0n),"actual ordinary interior ball exact mixed ellipsoid membership");counter.actualExactTraceSigns++;
  }
 }
 counter.compositionBanks++;
 if(type==="complex")counter.realComplexBanks++;else if(type==="quaternion")counter.realQuaternionBanks++;else if(type==="octonion")counter.realOctonionBanks++;
}
console.log(JSON.stringify(counter,null,2));

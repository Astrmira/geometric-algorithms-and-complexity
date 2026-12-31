// Exact real-ball local interfaces for reciprocal-anchor second-type grouping.
// No claim that these compact controls satisfy every row-wide L_p hypothesis.
"use strict";
function ck(x,s){if(!x)throw Error(s)}
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a}
function f(a,b=1n){if(b<0n){a=-a;b=-b}const d=gcd(a,b);return [a/d,b/d]}
const z=f(0n),o=f(1n),
 add=(a,b)=>f(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>f(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),
 mul=(a,b)=>f(a[0]*b[0],a[1]*b[1]),div=(a,b)=>f(a[0]*b[1],a[1]*b[0]),
 sq=a=>mul(a,a),absf=a=>[abs(a[0]),a[1]],
 cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,
 le=(a,b)=>cmp(a,b)<=0,lt=(a,b)=>cmp(a,b)<0,eq=(a,b)=>cmp(a,b)===0,
 minf=(a,b)=>le(a,b)?a:b,maxf=(a,b)=>le(a,b)?b:a;
function sum(A){return A.reduce(add,z)}
const norm2=u=>sum(u.map(sq));
function power(A,u){return sub(sub(sub(sub(u[2],mul(A.al,u[0])),mul(A.be,u[1])),mul(A.k,norm2(u))),A.t)}
function floorF(a){const [n,d]=a;return n>=0n?n/d:-((-n+d-1n)/d)}
function roundDown(a,step){return mul(f(floorF(div(a,step))),step)}
const R={actualSphereSignControls:0,commonPointMiddleChecks:0,actualComparisonInequalityChecks:0,
 actualBetaSpanChecks:0,actualEffectiveACodeChecks:0,actualCurvatureRowMarks:0,
 actualShallowPowerChecks:0,actualEffectiveIdentityChecks:0,actualProjectionBounds:0,
 actualThreePointBarycenterChecks:0,actualThreePointVarianceChecks:0,actualCurvatureDiscrepancyChecks:0,
 actualResidualErrorChecks:0,syntheticAnchorBoxes:0,syntheticAnchorMassChecks:0,
 syntheticAnchorLabels:0};
// (1) Actual balls with one genuinely shared middle label and distinct
// projected line slopes, nearly equal positive curvatures and nonzero beta differences.
{
 const kap=f(1n,1n<<200n),eps=f(1n,1n<<60n),sig=f(1n,1n<<40n),rho=f(1n,16n),
  ms=[f(-1n,8n),z,f(1n,8n)],w=f(1n,1n<<300n),rs=[f(1n,8n),f(1n,3n),f(2n,3n)];
 const A=ms.map((m,i)=>({al:z,be:mul(f(BigInt(i-1),1024n),mul(kap,eps)),k:mul(kap,add(o,mul(f(BigInt(3-i)),eps))),t:z,m,w,e:z}));
 const labels=[{u:[z,z,z],owner:-1}],lr=[],hr=[],byrow=[];
 for(let i=0;i<3;i++){
  const ids=[];
  for(const t of [-1n,1n])for(const q of [o,f(9n,8n)]){
   const x=mul(f(t),mul(rs[i],q)),y=add(mul(ms[i],x),mul(f(t),w)),
    q2=add(sq(x),sq(y));
   lr[i]=lr[i]===undefined?q2:minf(lr[i],q2);hr[i]=hr[i]===undefined?q2:maxf(hr[i],q2);
   ids.push(labels.length);labels.push({u:[x,y,z],owner:i,q2});
  }
  byrow.push(ids);
 }
 let e=mul(kap,eps);A[2].e=e;
 for(let i=1;i>=0;i--){
  ck(lt(hr[i],lr[i+1]),"separate actual radial mark bands");
  e=add(e,mul(mul(kap,eps),div(add(hr[i],lr[i+1]),f(2n))));A[i].e=e;
 }
 for(let i=0;i<3;i++)A[i].t=f(-A[i].e[0],A[i].e[1]);
 for(const P of labels)if(P.owner>=0){
  const [x,y]=P.u,L=A.map(a=>add(add(mul(a.al,x),mul(a.be,y)),add(mul(a.k,P.q2),a.t))),
     own=L[P.owner],other=L.filter((_,j)=>j!==P.owner).reduce(minf);
  ck(lt(own,other),"true intended projected lower envelope");
  P.u[2]=div(add(own,other),f(2n));
 }
 for(let i=0;i<3;i++)for(const P of labels){
  const h=power(A[i],P.u);
  ck((h[0]>0n)===(P.owner===i||P.owner<0),"actual same-side local ball sign");
  if(h[0]>0n)ck(le(h,mul(kap,sig)),"actual tiny positive score");
  R.actualSphereSignControls++;
 }
 const Lp=f(1n,4n),B=f(100n*16n);
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j){
  const p=labels[0].u,qi=byrow[i].map(k=>labels[k].u);
  ck(qi.some(q=>le(q[0],f(-1n,16n)))&&qi.some(q=>le(rho,q[0])),"actual robust local x sides");
  ck(qi.every(q=>le(power(A[j],q),z)),"all bracketing marks actual cross misses");R.commonPointMiddleChecks++;
  const da=sub(A[i].al,A[j].al),db=sub(A[i].be,A[j].be),
   lhs=absf(add(da,mul(ms[i],db))),
   rhs=div(add(mul(f(4n),kap),mul(mul(f(2n),w),absf(db))),rho);
  ck(le(lhs,rhs),"actual slope inequality");R.actualComparisonInequalityChecks++;
  ck(le(absf(db),div(mul(B,kap),Lp)),"actual reciprocal beta span");R.actualBetaSpanChecks++;
  const m0=z,b0=A[0].be;
  const eff=a=>add(a.al,sub(mul(a.m,a.be),mul(sub(a.m,m0),b0)));
  ck(le(absf(sub(eff(A[i]),eff(A[j]))),mul(f(10000n),kap)),"actual effective a shared-mark span");R.actualEffectiveACodeChecks++;
 }
}
// (2) Actual positive-score marked narrow curved patch with a substantial
// beta0 mismatch (2/3), exactly absorbed into a_eff. z is chosen by exact
// grid bisection, not an approximate paraboloid substituted for a sphere.
{
 const kap=f(1n,1n<<80n),sig=f(1n,1n<<40n),rho=f(1n,16n),
 D=kap,m=f(1n,1n<<100n),m0=f(-1n,1n<<100n),w=f(1n,1n<<180n),
 b=f(1n,16n),beta0=f(-1n,3n),
 A={al:f(1n,5n),be:f(1n,3n),k:kap,t:z},P=[],B=f(1600n);
 ck(le(absf(sub(A.be,beta0)),div(mul(B,kap),D)),"actual substantial beta mismatch allowed by reciprocal scale");
 ck(le(w,mul(sig,D)),"actual thin strip width");
 const ae=add(A.al,sub(mul(m,A.be),mul(sub(m,m0),beta0))),a0=roundDown(ae,mul(sig,kap));
 const target=div(mul(sig,kap),f(2n)),Zd=1n<<150n;
 for(let j=-8;j<=8;j++){
  const x=f(BigInt(j),16n),e=j%2===0?w:f(-w[0],w[1]),y=add(add(mul(m,x),b),e),
   C=add(add(mul(A.al,x),mul(A.be,y)),add(mul(kap,add(sq(x),sq(y))),target));
  // z-kappa*z² >= C, monotone on the physical cube; fixed rational grid.
  function good(Z){return (Z*Zd*A.k[1]-A.k[0]*Z*Z)*C[1]>=C[0]*Zd*Zd*A.k[1]}
  let lo=-Zd,hi=Zd;ck(!good(lo)&&good(hi),"actual sphere boundary root");
  while(hi-lo>1n){let md=(lo+hi)>>1n;if(good(md))hi=md;else lo=md}
  const zz=f(hi,Zd),u=[x,y,zz],score=power(A,u);
  ck(lt(z,score)&&le(score,mul(sig,kap)),"exact tiny actual ball hit");R.actualShallowPowerChecks++;
  const V=sub(sub(zz,mul(a0,x)),mul(beta0,sub(y,mul(m0,x)))),
   c=add(A.t,mul(sub(A.be,beta0),b)),
   E=add(add(mul(sub(ae,a0),x),mul(sub(A.be,beta0),e)),score);
  ck(eq(V,add(add(mul(kap,norm2(u)),c),E)),"exact beta-absorption identity");R.actualEffectiveIdentityChecks++;
  ck(le(absf(E),mul(mul(add(B,f(2n)),sig),kap)),"actual effective projection residual");R.actualResidualErrorChecks++;
  P.push({u,V,E});R.actualCurvatureRowMarks++;
 }
 const V0=roundDown(P[0].V,kap),Y=P.map(p=>div(sub(p.V,V0),mul(f(16n),kap)));
 for(const q of Y){ck(le(absf(q),o),"actual common normalized projection bounds");R.actualProjectionBounds++}
 for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++){
  const A1=P[i],M=P[j],B1=P[k],t=div(sub(M.u[0],A1.u[0]),sub(B1.u[0],A1.u[0])),
   wt=sub(o,t),avg=(a,b)=>add(mul(wt,a),mul(t,b)),bar=A1.u.map((v,c)=>avg(v,B1.u[c])),
   Q=sub(avg(norm2(A1.u),norm2(B1.u)),norm2(M.u));
  ck(eq(bar[0],M.u[0]),"exact x barycenter");R.actualThreePointBarycenterChecks++;
  ck(le(div(sq(rho),f(3n)),Q),"actual Euclidean curvature variance lower bound");R.actualThreePointVarianceChecks++;
  const dy=sub(avg(Y[i],Y[k]),Y[j]);
  ck(le(div(sq(rho),f(64n)),dy),"actual normalized three-point curvature discrepancy");
  R.actualCurvatureDiscrepancyChecks++;
 }
}
// (3) Exact arithmetic of reciprocal dual anchor rectangle containment only;
// synthetic parameter stock, not described as a ball incidence construction.
{
 const kap=f(1n,1n<<1000n),B=f(1600n);
 for(const power of [20,200,400,700,900]){
  const D=f(1n,1n<<BigInt(power)),mi=f(1n,13n),bi=f(1n,17n),anchors=[];
  for(let j=-4;j<=4;j++)for(let k=-4;k<=4;k++){
   anchors.push([add(mi,mul(f(BigInt(j),4n),D)),add(bi,mul(f(BigInt(k),4n),div(kap,D)))]);
  }
  R.syntheticAnchorBoxes++;R.syntheticAnchorLabels+=anchors.length;
  // Constant-bookkeeping for any subset chosen by the real rank-box lemma.
  for(let off=0;off<anchors.length;off+=9){
   const U=anchors.slice(off,off+9),mid=[0,1].map(ax=>div(add(U.map(p=>p[ax]).reduce(minf),U.map(p=>p[ax]).reduce(maxf)),f(2n)));
   ck(le(absf(sub(mid[0],mi)),D)&&le(absf(sub(mid[1],bi)),div(mul(B,kap),D)),"exact reciprocal canonical midpoint containment");
   R.syntheticAnchorMassChecks++;
  }
 }
}
console.log(JSON.stringify(R,null,2));

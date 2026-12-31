// True balls on a genuinely curved raw projection, exact shared quadratic
// projection barycenters, signed effective-curvature anchor flattening.
"use strict";
function ck(x,s){if(!x)throw Error(s)}
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a}
function f(a,b=1n){if(b<0n){a=-a;b=-b}let d=gcd(a,b);return [a/d,b/d]}
const z=f(0n),o=f(1n),
 add=(a,b)=>f(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>f(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),
 mul=(a,b)=>f(a[0]*b[0],a[1]*b[1]),div=(a,b)=>f(a[0]*b[1],a[1]*b[0]),
 sq=a=>mul(a,a),abf=a=>[abs(a[0]),a[1]],neg=a=>[-a[0],a[1]],
 cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,
 le=(a,b)=>cmp(a,b)<=0,lt=(a,b)=>cmp(a,b)<0,eq=(a,b)=>cmp(a,b)===0;
const sum=A=>A.reduce(add,z),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),norm2=p=>dot(p,p),
 subv=(a,b)=>a.map((x,i)=>sub(x,b[i])),mulv=(a,b)=>a.map(x=>mul(x,b)),addv=(a,b)=>a.map((x,i)=>add(x,b[i]));
const R={physicalBanks:0,physicalRows:0,actualLabels:0,actualSphereSigns:0,
 rawNonBarycentricControls:0,exactShearBarycenters:0,trueExclusiveMissChecks:0,
 actualEffectiveCurvatureMargins:0,reversedRawCurvatureBanks:0,negativeEffectiveBanks:0,
 exactCenteredFeatureIdentities:0,actualAffineScoreIdentities:0,
 actualSubsetChecks:0,actualStrictRetentionChecks:0,zeroGapStrictChecks:0,actualMissPreservation:0};
const t0=f(1n,64n),rho=f(1n,16n),kH=f(1n,2048n),kL=f(1n,1024n);
function rotate(x,y){return [add(mul(f(3n,5n),x),mul(f(-4n,5n),y)),add(mul(f(4n,5n),x),mul(f(3n,5n),y))]}
function score(row,p){return add(sub(sub(sub(p[2],mul(row.al,p[0])),mul(row.be,p[1])),mul(row.k,norm2(p))),row.e)}
function bank(negative,rotated){
 const beta=negative?[f(-1n,4n),f(-1n,2n)]:[f(1n,4n),z],raw=[kH,kL],
  K=raw.map((x,i)=>add(x,mul(beta[i],t0)));
 ck(lt(K[1],K[0])&&lt(raw[0],raw[1]),"actual effective curvature order reverses raw");
 R.reversedRawCurvatureBanks++;
 if(negative){ck(lt(K[0],z)&&lt(K[1],z),"both effective curvatures negative");R.negativeEffectiveBanks++}
 const eL=mul(kL,f(1n,1n<<100n)),eH=add(eL,mul(sub(K[0],K[1]),f(1n,16n))),e=[eH,eL],
       T=rotated?rotate(z,t0):[z,t0],rows=[];
 for(let i=0;i<2;i++){const ab=rotated?rotate(z,beta[i]):[z,beta[i]];
  rows.push({k:raw[i],al:ab[0],be:ab[1],e:e[i],K:K[i]});
  ck(eq(add(raw[i],dot(ab,T)),K[i]),"exact rotated effective curvature")}
 ck(le(add(abf(T[0]),abf(T[1])),f(1n,32n)),"actual fixed shear within bound");
 const P=[[z,z,z]],owner=[-1],pairs=[];
 for(let i=0;i<2;i++){
  const a=i===0?f(1n,512n):f(1n,128n),
       Q0=div(mul(f(4096n),sq(a)),add(o,sq(a))),bounds=K.map((k,j)=>sub(mul(k,Q0),e[j]));
  ck(lt(bounds[i],bounds[1-i]),"intended effective radial line order");
  const target=div(add(bounds[0],bounds[1]),f(2n)),b=div(mul(target,add(o,sq(a))),f(64n)),
       S=add(o,add(sq(a),sq(b))),x=div(mul(f(64n),a),S),y=div(mul(f(64n),add(sq(a),sq(b))),S),
       zz=div(mul(f(64n),b),S);
  pairs.push([]);
  for(const s of [-1n,1n]){
   const xx=mul(f(s),x),p=rotated?[...rotate(xx,y),zz]:[xx,y,zz];
   pairs[i].push(P.length);P.push(p);owner.push(i);
   // Original raw projection has nonzero y (or rotated normal displacement),
   // but the true fixed quadratic projected coordinate cancels it exactly.
   const X=[sub(p[0],mul(T[0],norm2(p))),sub(p[1],mul(T[1],norm2(p)))];
   ck(eq(dot(X,T),z),"actual shear circle parameter sits on exact sheared line");
  }
 }
 P.push([z,z,f(-1n,1024n)]);owner.push(-2);
 R.physicalBanks++;R.physicalRows+=2;R.actualLabels+=P.length;
 for(let i=0;i<2;i++)for(let p=0;p<P.length;p++){
  ck((score(rows[i],P[p])[0]>0n)===(owner[p]===i||owner[p]===-1),"actual true sphere score signs");R.actualSphereSigns++;
 }
 for(let i=0;i<2;i++){
  const [p,q]=pairs[i].map(j=>P[j]),U=mulv(addv(p,q),f(1n,2n)),V=div(add(norm2(p),norm2(q)),f(2n)),
        xx=P=>[sub(P[0],mul(T[0],norm2(P))),sub(P[1],mul(T[1],norm2(P)))],
        B=mulv(addv(xx(p),xx(q)),f(1n,2n));
  ck(!eq(U[0],z)||!eq(U[1],z),"actual non-barycentric raw projection");R.rawNonBarycentricControls++;
  ck(eq(B[0],z)&&eq(B[1],z)&&le(sq(rho),V),"exact shared quadratic projected barycenter");R.exactShearBarycenters++;
  for(const q1 of [p,q]){ck(lt(z,score(rows[i],q1))&&le(score(rows[1-i],q1),z),"actual competitor-exclusive bracket");R.trueExclusiveMissChecks++}
  if(i===0){ck(lt(mul(sub(K[0],K[1]),V),score(rows[0],P[0])),"strict actual effective-curvature margin");R.actualEffectiveCurvatureMargins++}
 }
 const TU=[T[0],T[1],K[1]],center=[f(1n,4096n),f(-1n,4096n),f(1n,4096n)],
       r2=mul(f(3n),sq(f(1n,256n))),D0=sub(o,mul(f(2n),dot(center,TU)));
 ck(lt(f(1n,4n),D0)&&le(D0,f(2n)),"literal centered invertibility");
 const Phi=p=>subv(p,mulv(TU,norm2(p))),Phi0=Phi(center),tcenter=TU.map(x=>div(x,D0));
 const applyM=w=>subv(w,mulv(TU,mul(f(2n),dot(center,w))));
 for(let i=0;i<2;i++)for(const p of [P[0],P.at(-1)]){
  const v=subv(p,center),Qc=norm2(v),W=subv(v,mulv(tcenter,Qc));
  ck(applyM(W).every((x,k)=>eq(x,subv(Phi(p),Phi0)[k])),"true centered common feature transform");
  ck(eq(norm2(p),add(add(div(Qc,D0),mul(f(2n),dot(center,W))),norm2(center))),"true centered quadratic identity");
  R.exactCenteredFeatureIdentities+=2;
  const gap=sub(K[i],K[1]),Hscore=add(score(rows[i],p),mul(div(gap,D0),sub(Qc,r2))),
   fullPhi=addv(Phi0,applyM(W)),
   affine=sub(add(sub(sub(fullPhi[2],mul(rows[i].al,fullPhi[0])),mul(rows[i].be,fullPhi[1])),rows[i].e),
              mul(gap,add(add(mul(f(2n),dot(center,W)),norm2(center)),div(r2,D0))));
  ck(eq(Hscore,affine),"actual affine witness identity");R.actualAffineScoreIdentities++;
  ck(le(Qc,r2)&&le(Hscore,score(rows[i],p)),"actual True subset");R.actualSubsetChecks++;
  if(p===P[0]){
   ck(lt(z,Hscore),"strict actual shared mark retained");R.actualStrictRetentionChecks++;
   if(i===1){ck(eq(Hscore,score(rows[i],p)),"zero gap strict true hit");R.zeroGapStrictChecks++}
  }else{ck(le(Hscore,z),"actual outside miss remains outside");R.actualMissPreservation++}
 }
}
bank(false,false);bank(false,true);bank(true,true);
console.log(JSON.stringify(R,null,2));

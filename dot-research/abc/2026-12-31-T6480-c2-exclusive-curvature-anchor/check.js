// Actual sphere curvature-anchor flattening: exact shared projection,
// 990-bit curvature ratio, centered strict affine witness, near-line counter.
"use strict";
function ck(x,s){if(!x)throw Error(s)}
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a}
function f(a,b=1n){if(b<0n){a=-a;b=-b}let d=gcd(a,b);return [a/d,b/d]}
const z=f(0n),o=f(1n),
 add=(a,b)=>f(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>f(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),
 mul=(a,b)=>f(a[0]*b[0],a[1]*b[1]),div=(a,b)=>f(a[0]*b[1],a[1]*b[0]),
 sq=a=>mul(a,a),abf=a=>[abs(a[0]),a[1]],
 cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,
 le=(a,b)=>cmp(a,b)<=0,lt=(a,b)=>cmp(a,b)<0,eq=(a,b)=>cmp(a,b)===0,minf=(a,b)=>le(a,b)?a:b;
const sum=A=>A.reduce(add,z),norm2=p=>sum(p.map(sq)),subv=(a,b)=>a.map((x,i)=>sub(x,b[i]));
const R={realSphereRows:0,realStockLabels:0,actualSphereSignChecks:0,actualCommonMarks:0,
 exactProjectedBarycenters:0,exclusiveTrueMissChecks:0,actualVarianceChecks:0,
 exactPowerIdentities:0,actualCurvatureMarginChecks:0,anchorPrefixControls:0,
 centeredCurvatureIdentityChecks:0,actualAffineFeatureIdentities:0,
 actualFlatteningSubsetChecks:0,actualRetainedPositiveChecks:0,zeroGapStrictChecks:0,
 outsideCanonicalBracketChecks:0,nearLineActualSignChecks:0,nearLineMarginFailure:0,
 nearLineFlatteningLoss:0,ratioBits:0};
const score=(row,p)=>add(sub(add(p[2],mul(row.s,p[1])),mul(row.k,norm2(p))),row.e);
const raw=(row,p)=>div(score(row,p),row.k);
const H=f(1n,1n<<10n),L=f(1n,1n<<1000n),eL=mul(L,f(1n,1n<<30n)),
 eH=add(eL,mul(sub(H,L),f(1n,16n))),
 rows=[{k:H,e:eH,s:z},{k:L,e:eL,s:z}],P=[],owner=[];
const rho=f(1n,16n);
function push(p,i){P.push(p);owner.push(i);return P.length-1}
const shared=[];
for(const x of [f(-1n,2048n),z,f(1n,2048n)])shared.push(push([x,z,mul(L,sq(x))],-1));
function between(x,y,i){
 const r2=add(sq(x),sq(y)),ell=rows.map(row=>sub(mul(row.k,r2),row.e));
 ck(lt(ell[i],ell[1-i]),"real intended projection threshold order");
 return [x,y,div(add(ell[i],ell[1-i]),f(2n))];
}
const hiIds=[];
for(const x of [f(-1n,8n),f(-1n,16n),f(1n,16n),f(1n,8n)])hiIds.push(push(between(x,z,0),0));
const loPairs=[];
for(const i of shared){const x=P[i][0];let a=[];
 for(const y of [f(-1n,2n),f(1n,2n)])a.push(push(between(x,y,1),1));
 loPairs.push(a);
}
// Nearby actual misses inside the subbox chosen for flattening.
const misses=[push([z,f(1n,4096n),f(-1n,1024n)],-2),
 push([f(1n,4096n),z,f(-1n,1024n)],-2)];
R.realSphereRows=2;R.realStockLabels=P.length;R.actualCommonMarks=shared.length;
for(let i=0;i<2;i++)for(let j=0;j<P.length;j++){
 const hit=score(rows[i],P[j])[0]>0n;
 ck(hit===(owner[j]===i||owner[j]===-1),"actual strict sphere hit/miss bank");R.actualSphereSignChecks++;
}
R.ratioBits=div(H,L)[0].toString(2).length;
function kAt(row,p){return div(row.k,sub(o,mul(mul(f(2n),row.k),p[2])))}
for(let a=0;a<shared.length;a++)for(let i=0;i<2;i++){
 const p=P[shared[a]],qq=i===0?[P[hiIds[0]],P[hiIds[3]]]:loPairs[a].map(j=>P[j]);
 let t=i===0?div(sub(p[0],qq[0][0]),sub(qq[1][0],qq[0][0])):f(1n,2n),a1=sub(o,t);
 const avg=(x,y)=>add(mul(a1,x),mul(t,y)),bar=qq[0].map((x,j)=>avg(x,qq[1][j])),
       V=avg(norm2(subv(qq[0],p)),norm2(subv(qq[1],p))),h=sub(bar[2],p[2]);
 ck(eq(bar[0],p[0])&&eq(bar[1],p[1]),"exact actual projected barycenter");R.exactProjectedBarycenters++;
 ck(le(sq(rho),V),"actual robust variance");R.actualVarianceChecks++;
 for(const q of qq){ck(lt(z,score(rows[i],q))&&le(score(rows[1-i],q),z),"actual exclusive miss endpoints");R.exclusiveTrueMissChecks++}
 for(let j=0;j<2;j++){
  const mix=avg(raw(rows[j],qq[0]),raw(rows[j],qq[1])),
   formula=sub(add(raw(rows[j],p),div(h,kAt(rows[j],p))),V);
  ck(eq(mix,formula),"true centered power identity");R.exactPowerIdentities++;
 }
 if(i===0){
  const rhs=mul(div(sub(H,L),sub(o,mul(mul(f(2n),L),p[2]))),V);
  ck(lt(rhs,score(rows[0],p)),"actual strict curvature anchor margin");
  ck(lt(mul(mul(f(1n,2n),sub(H,L)),sq(rho)),score(rows[0],p)),"actual uniform gap margin");
  R.actualCurvatureMarginChecks+=2;
  // Endpoints deliberately lie outside a tiny stock cube around common p.
  ck(qq.every(q=>lt(f(1n,64n),abf(q[0]))),"actual exclusive bracket outside canonical tiny cell");R.outsideCanonicalBracketChecks+=2;
 }
}
// Marked stock anchor prefix, tied low anchors all belong to <= L.
// A valid 1D rank library root has ordered consecutive child runs; here
// explicitly use a prefix block made entirely of the true low anchors.
const marks=P.map((_,i)=>i).filter(i=>owner[i]!==-2),
 anchor=i=>owner[i]===0?H:L;
marks.sort((a,b)=>cmp(anchor(a),anchor(b))||a-b);
const low=marks.filter(i=>le(anchor(i),L));
ck(low.every((i,j)=>marks[j]===i),"actual tied rank anchor prefix");
ck(shared.every(i=>low.includes(i)),"actual shared labels in lower anchor prefix");
R.anchorPrefixControls++;
// Use group curvature L and a non-origin real subbox center.
const u0=[z,f(1n,4096n),f(1n,4096n)],half=f(1n,256n),rQ2=mul(f(3n),sq(half));
ck(le(rQ2,div(sq(rho),f(32n))),"actual small subbox diameter");
function inQ(p){return subv(p,u0).every(x=>le(abf(x),half))}
function flatten(row,p,anchorK,center,R2){
 const den=sub(o,mul(mul(f(2n),row.k),center[2])),
       den2=sub(o,mul(mul(f(2n),anchorK),center[2])),
       kQ=div(row.k,den),uQ=div(anchorK,den2),gap=sub(kQ,uQ),F=div(score(row,p),den),v=subv(p,center),
       hh=sub(add(F,mul(gap,norm2(v))),mul(gap,R2));
 ck(eq(gap,div(sub(row.k,anchorK),mul(den,den2))),"exact centered curvature gap transform");R.centeredCurvatureIdentityChecks++;
 // Actual center coordinates c_y=s/(2k), c_z=1/(2k), c_x=0.
 const cx=f(-center[0][0],center[0][1]),cy=sub(div(row.s,mul(f(2n),row.k)),center[1]),
       X3=sub(v[2],mul(uQ,norm2(v))),
       affine=sub(add(add(X3,mul(mul(f(2n),kQ),mul(cx,v[0]))),
                      add(mul(mul(f(2n),kQ),mul(cy,v[1])),div(score(row,center),den))),mul(gap,R2));
 ck(eq(affine,hh),"actual affine score in common 3D feature coordinates");R.actualAffineFeatureIdentities++;
 return [hh,F,gap];
}
for(let i=0;i<2;i++)for(let j=0;j<P.length;j++)if(inQ(P[j])){
 const [hh,F,gap]=flatten(rows[i],P[j],L,u0,rQ2);
 ck(le(hh,F),"actual witness subset for every real label in subbox");R.actualFlatteningSubsetChecks++;
 if(owner[j]===-1){
  ck(lt(z,hh),"strict actual shared hit retained");R.actualRetainedPositiveChecks++;
  if(i===1){ck(eq(gap,z)&&eq(hh,F),"zero difference retains exact strict tiny hit");R.zeroGapStrictChecks++}
 }else if(owner[j]===-2)ck(le(hh,z),"actual nearby miss remains excluded");
}
// Actual near-line counter: all endpoints exclusive, both p powers tiny,
// but projected barycenter has nonzero y component comparable to width.
const A=[{k:H,e:mul(H,f(1n,1n<<30n)),s:f(1n,2n)},{k:L,e:mul(L,f(1n,1n<<30n)),s:f(-1n,2n)}],
 q=[ [z,z,z],[f(-1n,2n),f(1n,512n),z],[f(1n,2n),f(1n,512n),z],
     [f(-1n,2n),f(-1n,512n),z],[f(1n,2n),f(-1n,512n),z] ];
for(let i=0;i<2;i++)for(let j=0;j<q.length;j++){
 ck((score(A[i],q[j])[0]>0n)===(j===0||j===2*i+1||j===2*i+2),"actual near-line exclusive points and shared p");R.nearLineActualSignChecks++;
}
const vv=norm2(q[1]);
ck(lt(score(A[0],q[0]),mul(sub(H,L),vv)),"actual near-line counterexample to exact margin");R.nearLineMarginFailure++;
const [loss,positive]=flatten(A[0],q[0],L,[z,z,z],rQ2);
ck(lt(z,positive)&&le(loss,z),"actual strict hit lost by unsupported near-line flattening");R.nearLineFlatteningLoss++;
console.log(JSON.stringify(R,null,2));

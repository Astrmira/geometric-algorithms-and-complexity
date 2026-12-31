"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],Z=F(0),O=F(1),T=F(2);
const plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),cross=(a,b)=>[sub(mul(a[1],b[2]),mul(a[2],b[1])),sub(mul(a[2],b[0]),mul(a[0],b[2])),sub(mul(a[0],b[1]),mul(a[1],b[0]))];
const e1=[O,Z,Z],ez=[Z,Z,O],zero=[Z,Z,Z];

let counter={assertions:0,osculatingSliceChecks:0,osculatingCylinderSites:0,osculatingActualPowers:0,osculatingModelDiffersAway:0,normalizedNonflatChecks:0,transverseFlatAxisQueries:0,transverseCurvedAxisQueries:0,physicalBandPowerChecks:0,outsideBandChecks:0,allTraceHits:0,edgeClippedBands:0,localModelPowerChecks:0,localStrictInnerHits:0,fixedMapSlabMismatches:0};
function ck(ok,m){counter.assertions++;if(!ok)throw Error(m);}
function qck(a,b,m){ck(eq(a,b),m);}
function vck(a,b,m){for(let i=0;i<a.length;i++)qck(a[i],b[i],m+"["+i+"]");}
const abs=a=>a[0]<0n?neg(a):a,le=(a,b)=>a[0]*b[1]<=b[0]*a[1],lt=(a,b)=>a[0]*b[1]<b[0]*a[1],min=(a,b)=>le(a,b)?a:b,max=(a,b)=>le(a,b)?b:a,pw=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n)),ey=[Z,O,Z];
function circle(t){let t2=sq(t),d=add(O,t2),d2=sq(d),d3=mul(d2,d);
 return {v:[div(sub(O,t2),d),div(mul(T,t),d),Z],d1:[div(mul(F(-4),t),d2),div(mul(T,sub(O,t2)),d2),Z],
 d2:[div(mul(F(-4),sub(O,mul(F(3),t2))),d3),div(mul(F(-4),mul(t,sub(F(3),t2))),d3),Z]};}
function power(a,u,v,X){return add(sub(mul(a,norm(X)),mul(T,dot(u,X))),v);}
function grad(a,u,X){return scale(minus(scale(X,a),u),T);}
const para=(t,z)=>[t,sq(t),z],tube=(t,z)=>plus(circle(t).v,scale(ez,z));
function osc(t,z){let A=circle(t);return {v:[div(A.v[1],T),div(sub(O,A.v[0]),T),z],d1:[div(A.d1[1],T),neg(div(A.d1[0],T)),Z],d2:[div(A.d2[1],T),neg(div(A.d2[0],T)),Z]};}
const vals=[F(-1,2),F(-1,3),F(-1,8),Z,F(1,7),F(2,5),F(1,2)],zs=[F(-1),F(-3,5),Z,F(2,3),O];
for(let z of zs){
 let X=para(Z,z),W=osc(Z,z),a=T,u=[Z,O,mul(T,z)],v=mul(T,sq(z)),ap=Z,up=scale(ez,T),vp=mul(F(4),z),app=Z,upp=zero,vpp=F(4);
 vck(W.v,X,"central slice contact exact");vck(W.d1,e1,"central horizontal tangent");vck(W.d2,scale(ey,T),"central normal acceleration");
 qck(power(a,u,v,X),Z,"original actual osculating sphere boundary");qck(power(ap,up,vp,X),Z,"true envelope derivative");
 vck(grad(a,u,X),scale(ey,F(-2)),"actual central unit normal");
 vck(grad(ap,up,X),scale(ez,F(-4)),"actual transverse gradient");qck(power(app,upp,vpp,X),F(4),"nonzero S_ss");
 qck(sub(norm(u),mul(a,v)),O,"homogeneous discriminant");vck(scale(e1,F(-2)),scale(W.d1,neg(a)),"matched actual shape derivative");counter.osculatingSliceChecks++;
 for(let t of vals){
  let A=osc(t,z),n=minus(u,scale(A.v,a));
  qck(power(a,u,v,A.v),Z,"actual osculating sphere cylinder boundary");qck(power(ap,up,vp,A.v),Z,"actual derivative plane boundary");qck(norm(n),O,"unit actual cylinder normal");
  qck(dot(n,A.d1),Z,"tangent to actual model");qck(dot(n,A.d2),mul(a,norm(A.d1)),"actual channel curvature coefficient");
  if(t[0]){ck(norm(minus(A.v,para(t,z)))[0]>0n,"fixed osculating model not same away from slice");counter.osculatingModelDiffersAway++;}
  for(let c of [[F(1),F(2),Z],[Z,F(1,2),F(2,3)],[F(-1),F(-3),z]]){
   let rs=F(2),p0=sub(norm(minus(A.v,c)),rs),p1=sub(add(sub(norm(A.v),mul(T,dot(c,A.v))),norm(c)),rs);
   qck(p0,p1,"actual ordinary query sphere power on fixed model");counter.osculatingActualPowers++;
  }counter.osculatingCylinderSites++;
 }
}
for(let p of vals)for(let q of vals)for(let r of vals){
 let vv=[p,q,r],ss=norm(vv),den=add(O,ss),a=div(sub(O,ss),den),b=scale(vv,div(T,den));
 qck(add(sq(a),norm(b)),O,"normalized sphere power");
 for(let t of vals)for(let z of zs){
  let A=osc(t,z),X=A.v,g=grad(a,b,X),dx=dot(g,A.d1),dy=dot(g,ez),dxx=add(mul(T,mul(a,norm(A.d1))),dot(g,A.d2)),dyy=mul(T,a);
  let c=F(1,32);ck([dx,dy,dxx,dyy].some(w=>le(c,abs(w))),"fixed osculating model uniform nonflatness");counter.normalizedNonflatChecks++;
 }
}
// All-trace transverse localization with real sphere powers, original varying-curvature
// parabolic cylinder or circular cylinder. In the first case the positive direction is z;
// in the second it is the angular direction of a unit cylinder.
let fr=[F(-1),F(-3,5),F(-1,4),Z,F(1,7),F(4,5),O],Aconst=F(16);
for(let h of [F(1,16),F(1,64),F(1,128)])for(let h0 of [sq(h),div(sq(h),F(8))]){
 for(let t0 of [F(-1,3),Z,F(1,4)])for(let z0 of [F(-1),F(-3,4),Z,F(3,4),O]){
  for(let tt of [F(-2),F(1,3),F(2)])for(let dx of [-1,1])for(let dz of [-1,1]){
   let P=para(t0,z0),tan=[O,mul(T,t0),Z],normal=[neg(mul(T,t0)),O,Z],
    c=plus(plus(plus(P,scale(normal,tt)),scale(tan,mul(F(dx),h0))),scale(ez,mul(F(dz),h0))),
    r2=add(norm(minus(P,c)),mul(F(3),sq(h0)));
   let lo=max(F(-1),sub(z0,mul(Aconst,h))),hi=min(O,add(z0,mul(Aconst,h)));
   if(!eq(lo,sub(z0,mul(Aconst,h)))||!eq(hi,add(z0,mul(Aconst,h))))counter.edgeClippedBands++;
   qck(sub(norm(minus(P,c)),r2),mul(F(-3),sq(h0)),"actual p depth");
   for(let dt of fr){
    let t=add(t0,mul(div(h,T),dt)),P0=para(t,z0),f0=sub(norm(minus(P0,c)),r2),fy=mul(T,sub(z0,c[2]));
    ck(le(mul(F(-50),sq(h)),f0),"actual strip row power lower");
    ck(le(abs(fy),mul(F(2),h)),"actual strip transverse derivative");
    for(let k of [-32,-17,-16,-8,-1,0,1,8,16,17,32]){
     let z=min(O,max(F(-1),add(z0,mul(F(k),h)))),Q=para(t,z),f=sub(norm(minus(Q,c)),r2),dy=sub(z,z0);
     qck(f,add(add(f0,mul(fy,dy)),sq(dy)),"actual exact positive transverse Hessian Taylor");
     if(le(mul(Aconst,h),abs(dy))){ck(f[0]>0n,"actual outside local band strict exterior");counter.outsideBandChecks++;}
     if(f[0]<=0n){ck(le(lo,z)&&le(z,hi),"all true hits in one clipped band");counter.allTraceHits++;}
     counter.physicalBandPowerChecks++;
    }
   }counter.transverseFlatAxisQueries++;
  }
 }
 for(let z0 of [F(-1,3),Z,F(1,2)])for(let t0 of [F(-1,2),F(-1,3),Z,F(1,3),F(1,2)]){
  let D=circle(t0),P=tube(t0,z0);
  for(let w of [F(1,2),F(1),F(2)])for(let du of [-1,0,1]){
   let c=plus(plus(scale(D.v,add(O,w)),scale(D.d1,mul(F(du),h0))),scale(ez,add(z0,h0))),r2=add(norm(minus(P,c)),mul(F(2),sq(h0)));
   let lo=max(F(-1,2),sub(t0,mul(Aconst,h))),hi=min(F(1,2),add(t0,mul(Aconst,h)));
   if(!eq(lo,sub(t0,mul(Aconst,h)))||!eq(hi,add(t0,mul(Aconst,h))))counter.edgeClippedBands++;
   for(let dz of fr){
    let z=add(z0,mul(div(h,T),dz)),f0=sub(norm(minus(tube(t0,z),c)),r2);
    ck(le(mul(F(-20),sq(h)),f0),"actual reverse strip anchor row depth");
    for(let k of [-32,-17,-16,-8,-1,0,1,8,16,17,32]){
     let t=min(F(1,2),max(F(-1,2),add(t0,mul(F(k),h)))),Q=tube(t,z),f=sub(norm(minus(Q,c)),r2),dt=sub(t,t0),V=circle(t).v;
     qck(norm(minus(V,D.v)),div(mul(F(4),sq(dt)),mul(add(O,sq(t)),add(O,sq(t0)))),"actual circular chord exact");
     let tang=dot(D.d1,minus(D.v,V)),diff=add(mul(add(O,w),norm(minus(V,D.v))),mul(T,mul(mul(F(du),h0),tang)));qck(f,add(f0,diff),"reverse actual angular power");
     if(le(mul(Aconst,h),abs(dt))){ck(f[0]>0n,"actual curved transverse outside band");counter.outsideBandChecks++;}
     if(f[0]<=0n){ck(le(lo,t)&&le(t,hi),"reverse all hits one clipped band");counter.allTraceHits++;}
     counter.physicalBandPowerChecks++;
    }
   }counter.transverseCurvedAxisQueries++;
  }
 }
}
// A local reparametrized exact cylinder (angle shifted by a tiny constant),
// fixed reference cylinder, and original flat finite-jet radial cylinder.
// Test shifted reference original safety and mismatch charged to FIXED W, not the local chart.
for(let h of [F(1,8),F(1,32),F(1,128)])for(let m of [4,7,11]){
 let dmax=pw(h,m),delta=div(dmax,F(8)),eps=mul(F(100),dmax),pts=[];
 for(let t0 of fr)for(let z of zs){
  let t=mul(h,t0),A=circle(t),W=plus(A.v,scale(ez,z)),Y=tube(add(t,delta),z),X=plus(scale(A.v,add(O,pw(t,m))),scale(ez,z));
  pts.push({W,Y,X});
 }
 for(let c of [[F(2),F(-1),F(1,3)],[Z,Z,F(1,4)],[F(-2),F(2),Z]]){
  for(let j=0;j<pts.length;j+=6)for(let v of [F(-1,2),Z,F(1,4),F(2)]){
   let r2=add(norm(minus(pts[j].Y,c)),mul(v,eps));if(r2[0]<=0n)continue;
   for(let {W,Y,X} of pts){
    let f=sub(norm(minus(X,c)),r2),fy=sub(norm(minus(Y,c)),r2),fw=sub(norm(minus(W,c)),r2);
    ck(le(abs(sub(f,fy)),div(eps,F(4))),"original-versus-query-specific strict margin");
    ck(le(abs(sub(fw,fy)),div(eps,F(4))),"fixed-versus-query-specific small margin");
    if(add(fy,eps)[0]<0n){ck(f[0]<0n,"reference strict actual interior");counter.localStrictInnerHits++;}
    if(f[0]<=0n&&add(fy,eps)[0]>=0n){ck(le(abs(fw),mul(T,eps)),"original omitted charged to fixed physical power slab");counter.fixedMapSlabMismatches++;}
    counter.localModelPowerChecks++;
   }
  }
 }
}
console.log(JSON.stringify(counter,null,2));

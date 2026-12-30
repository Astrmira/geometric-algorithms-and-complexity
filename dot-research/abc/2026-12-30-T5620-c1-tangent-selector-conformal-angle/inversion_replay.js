
"use strict";
const ok=(x,m="assert")=>{if(!x)throw Error(m)};
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a||1n};
const Q=(n,d=1n)=>{if(d<0n){n=-n;d=-d}ok(d>0n);let g=gcd(n,d);return [n/g,d/g]};
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],sq=a=>mul(a,a),sgn=a=>a[0]>0n?1:a[0]<0n?-1:0,zero=Q(0n),one=Q(1n),two=Q(2n);
const addV=(a,b)=>a.map((x,i)=>add(x,b[i])),subV=(a,b)=>a.map((x,i)=>sub(x,b[i])),mulV=(a,c)=>a.map(x=>mul(x,c)),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),zero),d2=(a,b)=>dot(subV(a,b),subV(a,b)),cross=(a,b)=>[sub(mul(a[1],b[2]),mul(a[2],b[1])),sub(mul(a[2],b[0]),mul(a[0],b[2])),sub(mul(a[0],b[1]),mul(a[1],b[0]))],V=(...x)=>x.map(v=>Q(BigInt(v))),inv=x=>mulV(x,div(one,dot(x,x))),reflect=(e,p)=>subV(e,mulV(p,div(mul(two,dot(e,p)),dot(p,p))));
const N=V(0,0,1),U=[V(1,0,0),V(-1,0,0),V(0,1,0),V(0,-1,0)];
let cases=0,insideInversions=0,outsideInversions=0,circleRadiusIdentities=0,circleMassSigns=0,tangentChecks=0,commonShiftChecks=0,kappaInvariantChecks=0,etaChecks=0,actualSpherePowerOrientationChecks=0,translatedSphereChecks=0;
for(const b of [1n,3n,10n,40n,100n])for(const a0 of [1n,7n,10n]){
 const D=10n*(1n<<b),A=a0*(1n<<b),B=10n,W=D*D+A*A+B*B,s=Q(2n*B*D,W),a=Q(2n*A*D,W),j=Q(D*D-A*A-B*B,W),h=div(a,s),kappa=div(one,s);ok(eq(add(add(sq(s),sq(a)),sq(j)),one));
 for(const X of [0,1,2,5,-3])for(const H of [0,1,-1,3,-7]){
  const O=V(X,0,H),c=addV(O,mulV(N,h)),R2=add(one,sq(h)),den=sub(dot(c,c),R2);
  const points=U.map(u=>addV(O,u));if(sgn(den)===0||points.some(p=>sgn(dot(p,p))===0))continue;
  cases++;if(sgn(den)<0)insideInversions++;else outsideInversions++;
  const Y=points.map(inv),Oprime=mulV(addV(Y[0],Y[1]),Q(1n,2n)),r02=d2(Y[0],Oprime),nprime=cross(subV(Y[1],Y[0]),subV(Y[2],Y[0]));
  const Delta=add(sq(sub(dot(O,O),one)),mul(Q(4n),sq(dot(O,N))));
  ok(eq(r02,div(one,Delta)),"actual circle inverse radius");circleRadiusIdentities++;
  const cprime=mulV(c,div(one,den)),Rprime2=div(R2,sq(den)),ep=[];
  for(let i=0;i<4;i++){
   const u=U[i],J=[Q(-u[1][0],u[1][1]),u[0],zero],e=addV(addV(mulV(N,s),mulV(u,a)),mulV(J,j)),p=points[i];
   ok(eq(dot(e,e),one)&&eq(dot(subV(p,c),e),zero));
   const y=Y[i],ee=reflect(e,p);ep.push(ee);
   ok(eq(d2(y,Oprime),r02)&&eq(dot(subV(y,Oprime),nprime),zero),"actual co-circle");circleMassSigns++;
   ok(eq(d2(y,cprime),Rprime2)&&eq(dot(subV(y,cprime),ee),zero)&&eq(dot(ee,ee),one));tangentChecks++;
   const oldEta2=add(sq(s),sq(a)),nn=dot(nprime,nprime),ss=dot(ee,nprime);
   ok(eq(div(mul(sq(ss),Rprime2),mul(nn,r02)),oldEta2),"conformal angle invariant");etaChecks++;
  }
  const scalar=dot(ep[0],nprime),shift=mulV(nprime,div(one,scalar)),kap2=dot(shift,shift);
  ok(eq(kap2,div(mul(sq(kappa),Delta),sq(den))));kappaInvariantChecks++;
  for(let i=0;i<4;i++){ok(eq(dot(shift,ep[i]),one)&&eq(dot(shift,Y[i]),dot(shift,Oprime)));commonShiftChecks++}
  for(const z of [V(2,1,3),V(-2,3,4),V(10,0,1),V(1,2,0)]){
    const y=inv(z),g=sub(d2(z,c),R2),g2=sub(d2(y,cprime),Rprime2);
    ok(eq(g2,div(g,mul(den,dot(z,z)))));actualSpherePowerOrientationChecks++;
  }
 }
}
return {actualInversionConfigurations:cases,inversionPoleInsideSphere:insideInversions,inversionPoleOutsideSphere:outsideInversions,exactInvertedCircleRadii:circleRadiusIdentities,invertedCirclePlaneAndRadiusChecks:circleMassSigns,actualInvertedSphereTangencies:tangentChecks,commonShiftIdentities:commonShiftChecks,exactKappaTransform:kappaInvariantChecks,exactEtaInvariant:etaChecks,actualBallExteriorPowerSignOrientation:actualSpherePowerOrientationChecks};

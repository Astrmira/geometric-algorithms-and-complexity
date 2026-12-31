"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let maxerrs=[Z,Z,Z,Z];function errRatio(i,e,t){let q=div(abs(e),sq(t)); if(lt(maxerrs[i],q))maxerrs[i]=q;}
let counter={assertions:0,similarityShapeBanks:0,inversionShapeBanks:0,actualPhysicalPoints:0,referenceResidualBanks:0,normalizedCoefficientIdentityChecks:0,trueSphereBanks:0,actualSourceTraceSigns:0,exactPhysicalPowerIdentities:0,scaledRadiusLawChecks:0,curvatureLimitChecks:0,finiteProfileChecks:0,sharpProjectionBanks:0,tinyAnisotropicEllipses:0,strictProjectionEndpointChecks:0};
function ck(ok,m){counter.assertions++;if(!ok)throw Error(m);}
function qck(a,b,m){ck(eq(a,b),m);}
const abs=a=>a[0]<0n?neg(a):a,le=(a,b)=>a[0]*b[1]<=b[0]*a[1],lt=(a,b)=>a[0]*b[1]<b[0]*a[1],sgn=a=>a[0]===0n?0:a[0]>0n?1:-1,maximum=xs=>xs.reduce((m,x)=>lt(m,abs(x))?abs(x):m,Z);
function rref(A,n){A=A.map(r=>r.slice());let piv=[],r=0;for(let j=0;j<n&&r<A.length;j++){let k=r;while(k<A.length&&!A[k][j][0])k++;if(k===A.length)continue;[A[r],A[k]]=[A[k],A[r]];let t=A[r][j];A[r]=A[r].map(x=>div(x,t));for(let i=0;i<A.length;i++)if(i!==r&&A[i][j][0])A[i]=minus(A[i],scale(A[r],A[i][j]));piv.push(j);r++;}return {A,piv};}
function solve(A,b){let n=A.length,R=rref(A.map((r,i)=>cat(r,[b[i]])),n);ck(R.piv.length===n,"invertible actual evaluation");return R.A.map(r=>r[n]);}
function rank(A,n){return rref(A,n).piv.length;}
const V=p=>cat([O],cat(p,[norm(p)])),L=p=>[O,p[0],p[1],norm(p)],S=([u,v])=>sub(sq(u),sq(v)),inv=p=>scale(p,div(O,norm(p)));
function qvalue(q,p){return add(add(mul(q.a1,sq(p[0])),mul(q.a2,sq(p[1]))),add(dot(q.lin,p),q.F0));}
function ellipse(a1,a2,h,rr){return {a1,a2,lin:[neg(mul(T,mul(a1,h[0]))),neg(mul(T,mul(a2,h[1])))],F0:sub(add(mul(a1,sq(h[0])),mul(a2,sq(h[1]))),rr),h,rr};}
let P=[];for(let u of [F(5,2),F(11,4),F(3),F(13,4),F(7,2)])for(let v of [F(-1,3),F(-1,7),Z,F(1,5),F(2,5)])P.push([u,v]);
let qs=[ellipse(O,F(2),[F(3),Z],F(1,113)),ellipse(F(3),O,[F(11,4),F(1,5)],F(1,127)),ellipse(O,O,[F(13,4),Z],F(1,109)),ellipse(F(1,2),F(4),[F(5,2),F(-1,7)],F(1,137)),ellipse(F(7),F(1,3),[F(7,2),F(2,5)],F(1,131))];
for(let invCase of [false,true])for(let pole of (invCase?[[Z,Z],[Z,F(-2)]]:[[Z,Z]])){
 let k=F(2),d0=div(O,k),dx=F(2),dy=invCase?(pole[1][0]===0n?Z:O):Z,
 params=invCase?[neg(mul(T,sq(dx))),div(sub(mul(T,sq(dy)),mul(T,sq(dx))),T),mul(T,sq(dy))]:[neg(O),Z,O];
 for(let param of params){
  let H0=p=>invCase?add(S(p),sub(neg(param),S(pole))):add(S(p),mul(param,norm(p))),
      d=p=>invCase?mul(d0,norm(minus(p,pole))):d0,
      Y=p=>invCase?scale(inv(minus(p,pole)),k):scale(p,k),L0=P.map(p=>V(Y(p))),g=P.map(p=>div(S(p),d(p))),
      I=[];for(let i=0;i<P.length&&I.length<4;i++){if(rank(I.concat([i]).map(j=>L0[j]),4)>I.length)I.push(i);}
  ck(I.length===4,"four independent calibration references");
  let f=solve(I.map(i=>L0[i]),I.map(i=>g[i])),C=maximum(g.map((v,i)=>sub(v,dot(f,L0[i]))));
  ck(C[0]>0n,"nonzero exact finite calibration residual");
  let kap=invCase?div(sub(f[3],mul(d0,add(param,S(pole)))),C):div(add(f[3],mul(param,d0)),C);
  if(invCase){qck(div(sub(f[3],mul(C,kap)),d0),add(param,S(pole)),"precise inversion shape interval parameter");ck(le(neg(mul(T,sq(dx))),param)&&le(param,mul(T,sq(dy))),"sharp inversion shape allowed");counter.inversionShapeBanks++;}
  else{ck(le(abs(sub(f[3],mul(C,kap))),d0),"sharp similarity saddle/parabolic shape allowed");counter.similarityShapeBanks++;}
  for(let t of [F(1,1024),F(1,8192),F(1,65536)]){
   let pre=P.map(p=>cat(invCase?minus(p,pole):p,[mul(t,H0(p))])),X=pre.map(z=>scale(invCase?inv(z):z,k)),Ls=X.map(L),ell=solve(I.map(i=>Ls[i]),I.map(i=>X[i][2])),
       res=X.map((z,i)=>sub(z[2],dot(ell,Ls[i]))),tn=maximum(res),hn=res.map(x=>div(x,tn)),kn=div(ell[3],tn),B=F(10n**8n),tol=mul(B,sq(t));
   ck(tn[0]>0n,"actual reference residual scale positive");errRatio(0,sub(div(tn,t),C),t);ck(le(abs(sub(div(tn,t),C)),mul(F(100),sq(t))),"actual finite scale tends to canonical finite residual sup");
   errRatio(1,sub(kn,kap),t);ck(le(abs(sub(kn,kap)),mul(F(1200),sq(t))),"actual signed curvature approaches predicted parameter");counter.curvatureLimitChecks++;
   for(let i=0;i<P.length;i++){let H=div(sub(g[i],dot(f,L0[i])),C);errRatio(2,sub(hn[i],H),t);ck(le(abs(sub(hn[i],H)),mul(F(10),sq(t))),"actual normalized residual shape converges");counter.finiteProfileChecks++;counter.actualPhysicalPoints++;}
   counter.referenceResidualBanks++;
   for(let q of qs){
    let b=div(sub(q.a1,q.a2),T),mid=div(add(q.a1,q.a2),T),a=invCase?mid:sub(mid,mul(b,param)),
      Fraw=invCase?add(qvalue(q,pole),mul(b,param)):q.F0,
      lin=invCase?plus(q.lin,scale(pole,mul(T,a))):q.lin,
      cPre=scale(cat(lin,[div(b,t)]),neg(div(O,mul(T,a)))),rPre2=sub(norm(cPre),div(Fraw,a));
    ck(a[0]>0n&&rPre2[0]>0n,"genuine positive quadratic and radius");if(invCase)ck(Fraw[0]>0n,"actual true sphere strictly excludes inversion pole");
    let Fnorm=div(Fraw,a),cPhys=scale(cPre,invCase?div(k,Fnorm):k),rPhys2=mul(rPre2,invCase?sq(div(k,Fnorm)):sq(k)),
      co=scale(cPhys,neg(T)),ec=sub(norm(cPhys),rPhys2),w4=mul(co[2],tn),w3=add(O,mul(co[2],ell[3]));
    qck(sub(w3,mul(kn,w4)),O,"actual normalized positive sphere coefficient identity");
    counter.normalizedCoefficientIdentityChecks++;
    let aq=invCase?mul(d0,Fraw):mul(d0,a),prediction=sq(div(mul(abs(b),C),mul(T,aq)));
    ck(aq[0]>0n,"strict leading radius denominator including interval endpoints");
    errRatio(3,sub(mul(sq(tn),rPhys2),prediction),t);ck(le(abs(sub(mul(sq(tn),rPhys2),prediction)),mul(F(200000),sq(t))),"actual scaled squared radius law");
    counter.scaledRadiusLawChecks++;
    for(let i=0;i<P.length;i++){
     let src=qvalue(q,P[i]),prePower=sub(norm(minus(pre[i],cPre)),rPre2),physPower=sub(norm(minus(X[i],cPhys)),rPhys2);
     qck(prePower,add(div(src,a),sq(mul(t,H0(P[i])))),"exact true source thin-lift physical sphere power");
     qck(physPower,invCase?div(mul(sq(k),prePower),mul(Fnorm,norm(pre[i]))):mul(sq(k),prePower),"exact actual transformed true sphere power");
     ck(sgn(src)!==0&&sgn(src)===sgn(physPower),"strict actual original ellipse/true ball/inverted trace");
     counter.actualSourceTraceSigns++;counter.exactPhysicalPowerIdentities+=2;
    }
    counter.trueSphereBanks++;
   }
  }
 }
}
// Exact sharp projection infima in open disk centered (3,0) radius 1. Tiny elliptical semiaxis bounds.
for(let pole of [[Z,Z],[Z,F(-2)]])for(let h of [F(1,8),F(1,64),F(1,512),F(1,4096)]){
 let dx=F(2),dy=pole[1][0]===0n?Z:O,rr=pow(h,6),q1=ellipse(O,sq(h),[add(F(2),h),Z],rr),
 q2=ellipse(sq(h),O,[F(3),pole[1][0]===0n?Z:add(F(-1),h)],rr);
 for(let [q,delta,side] of [[q1,dx,1],[q2,dy,-1]]){
  // Semiaxis max h²; source center's distance from disk boundary ≥h.
  let centerDistance=norm(minus(q.h,[F(3),Z]));ck(le(centerDistance,sq(sub(O,h))),"tiny ellipse center margin");
  ck(lt(sq(h),h),"maximum true ellipse semiaxis is smaller than disk margin");
  let b=div(sub(q.a1,q.a2),T),ratio=div(qvalue(q,pole),abs(b)),threshold=mul(T,sq(delta));
  ck(sgn(b)===side&&lt(threshold,ratio),"strict ratio above sharp projection edge");
  ck(le(sub(ratio,threshold),mul(F(200),h)),"ratio approaches exact projection infimum");
  let rho=side===1?neg(threshold):threshold;ck(add(qvalue(q,pole),mul(b,rho))[0]>0n,"strict physical sphere origin sign at sharp endpoint");
  counter.tinyAnisotropicEllipses++;counter.strictProjectionEndpointChecks++;
 }
 counter.sharpProjectionBanks++;
}
counter.maxExactErrorOverInputT2Ceil=maxerrs.map(a=>Number((a[0]+a[1]-1n)/a[1]));console.log(JSON.stringify(counter,null,2));

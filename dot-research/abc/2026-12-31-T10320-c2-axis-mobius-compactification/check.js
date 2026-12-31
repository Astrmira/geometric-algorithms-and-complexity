"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let maxerrs=[Z,Z,Z,Z];function errRatio(i,e,t){let q=div(abs(e),sq(t)); if(lt(maxerrs[i],q))maxerrs[i]=q;}

let counter={assertions:0,xCollapseCircleBanks:0,yCollapseCircleBanks:0,lineCollapseBanks:0,constantCollapseBanks:0,actualDistinctPhysicalPoints:0,actualRepresentativeEllipses:0,trueSourceBallSigns:0,trueInvertedBallSigns:0,exactSpherePowerIdentities:0,actualCircleLimitPoints:0,exactInversionDistanceChecks:0,localUniformSquaredBounds:0};
function ck(ok,m){counter.assertions++;if(!ok)throw Error(m);}
function qck(a,b,m){ck(eq(a,b),m);}
const abs=a=>a[0]<0n?neg(a):a,le=(a,b)=>a[0]*b[1]<=b[0]*a[1],lt=(a,b)=>a[0]*b[1]<b[0]*a[1],sgn=a=>a[0]===0n?0:a[0]>0n?1:-1,inv=p=>scale(p,div(O,norm(p)));
function qval(q,u,v){return add(add(sq(u),mul(q.A,sq(v))),add(add(mul(q.D,u),mul(q.E,v)),q.F0));}
function ellipse(A,h,k,r2){return{A,D:neg(mul(T,h)),E:neg(mul(T,mul(A,k))),F0:sub(add(sq(h),mul(A,sq(k))),r2),h,k,r2};}
function key(p){return p.map(x=>x.join("/")).join(",");}
for(let n of [1,3,7,20,60]){
 let e=F(1,100*n*n),t=F(1,10n**16n*BigInt(n*n)),P=[];
 for(let u of [F(-n),F(-n,3),F(-1,5),Z,F(2,7),F(n,2),F(n)])for(let v of [F(-n),F(-n,2),Z,F(n,3),F(n)])P.push([u,v]);
 P=Array.from(new Map(P.map(p=>[key(p),p])).values());
 let qs=[ellipse(F(1,2),Z,Z,F(11*n*n,13)),ellipse(F(2),F(n,3),F(-n,5),F(3*n*n,7)),ellipse(F(1,n*n),F(-1,7),F(n,5),F(5*n*n,11)),ellipse(F(7,3),F(1,11),Z,F(2*n*n,17))];
 for(let axis of [0,1])for(let invCase of [true,false]){
  // axis indicates original surviving coordinate; P's u,v are ordered surviving/collapsed coords.
  let H=P.map(([u,v])=>[u,sub(mul(e,v),invCase?O:Z)]),Z3=H.map(([u,v])=>[u,v,mul(t,sq(v))]),X=Z3.map(z=>invCase?inv(z):z);
  ck(new Set(X.map(key)).size===P.length,"all actual thin/inverted sites distinct");counter.actualDistinctPhysicalPoints+=P.length;
  for(let q of qs){
   let C=div(q.A,sq(e)),E0=invCase?add(div(q.E,e),mul(T,C)):div(q.E,e),F0=invCase?add(add(C,div(q.E,e)),q.F0):q.F0;
   if(invCase){
    ck(F0[0]>0n,"finite representative strictly excludes escaped pole");
    // vertical semiaxis bound ensures entire true representative below pole.
    let vd=div(O,e),dist=sub(vd,q.k);ck(dist[0]>0n&&lt(q.r2,mul(q.A,sq(dist))),"actual scaled ellipse projection misses pole");
   }
   let c=scale([q.D,E0,div(sub(C,O),t)],neg(F(1,2))),r2=sub(norm(c),F0);ck(r2[0]>0n,"actual normalized sphere genuine");
   let ci=invCase?scale(c,div(O,F0)):c,ri2=invCase?div(r2,sq(F0)):r2;ck(ri2[0]>0n,"true transformed sphere radius positive");
   for(let i=0;i<P.length;i++){
    let src=qval(q,...P[i]),p0=sub(norm(minus(Z3[i],c)),r2),p1=sub(norm(minus(X[i],ci)),ri2);
    qck(p0,add(src,sq(Z3[i][2])),"actual scaled parabolic sphere power");
    ck((src[0]<0n)===(p0[0]<0n),"strict trace source vs actual thin ball (open)");counter.trueSourceBallSigns++;
    if(invCase){qck(p1,div(p0,mul(F0,norm(Z3[i]))),"exact physical inverted sphere power");ck((src[0]<0n)===(p1[0]<0n),"source vs actual inverted ordinary ball");counter.trueInvertedBallSigns++;counter.exactSpherePowerIdentities+=2;}
    else {qck(p1,p0,"actual uninverted true sphere");counter.exactSpherePowerIdentities+=2;}
   }
   counter.actualRepresentativeEllipses++;
  }
  for(let i=0;i<P.length;i++){
   let [u,v]=P[i],pLimit=invCase?[u,neg(O),Z]:[u,Z,Z],yLimit=invCase?inv(pLimit):pLimit,
       err=norm(minus(X[i],yLimit)),bound=mul(F(8),add(sq(mul(e,F(n))),sq(t)));
   if(invCase){qck(add(sq(yLimit[0]),sq(add(yLimit[1],F(1,2)))),F(1,4),"actual collapsed generalized circle limit");
    qck(err,div(norm(minus(Z3[i],pLimit)),mul(norm(Z3[i]),norm(pLimit))),"exact physical inversion distance identity");counter.actualCircleLimitPoints++;counter.exactInversionDistanceChecks++;
   }else qck(yLimit[1],Z,"line collapsed limit");
   ck(le(err,bound),"actual finite stock uniform squared deviation bound");counter.localUniformSquaredBounds++;
  }
  if(invCase){if(axis===0)counter.xCollapseCircleBanks++;else counter.yCollapseCircleBanks++;}
  else counter.lineCollapseBanks++;
 }
 // actual constant collapse: both axes shrink, same strict trace construction.
 let H=P.map(([x,y])=>[mul(e,x),mul(e,y)]),Z3=H.map(([x,y])=>[x,y,mul(t,sq(y))]);
 ck(new Set(Z3.map(key)).size===P.length,"both collapsed actual finite axes remain distinct");counter.actualDistinctPhysicalPoints+=P.length;
 for(let q of qs){
  let C=q.A,D=mul(e,q.D),E=mul(e,q.E),F0=mul(sq(e),q.F0),c=scale([D,E,div(sub(C,O),t)],neg(F(1,2))),r2=sub(norm(c),F0);
  ck(r2[0]>0n,"true constant-collapse sphere genuine");
  for(let i=0;i<P.length;i++){let src=qval(q,...P[i]),p0=sub(norm(minus(Z3[i],c)),r2);qck(p0,add(mul(sq(e),src),sq(Z3[i][2])),"true both-axis small sphere normalized power");
   ck((src[0]<0n)===(p0[0]<0n),"actual constant collapse retains source trace");counter.trueSourceBallSigns++;counter.exactSpherePowerIdentities++;}
  counter.actualRepresentativeEllipses++;
 }
 for(let z of Z3)ck(le(norm(z),F(1,10*n)),"actual constant collapse uniform finite label bound");
 counter.constantCollapseBanks++;
}
console.log(JSON.stringify(counter,null,2));

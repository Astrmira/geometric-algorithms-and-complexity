"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let maxerrs=[Z,Z,Z,Z];function errRatio(i,e,t){let q=div(abs(e),sq(t)); if(lt(maxerrs[i],q))maxerrs[i]=q;}

let counter={assertions:0,actualCircleCapBanks:0,actualDistinctPhysicalLabels:0,genuineRepresentativeSpheres:0,strictPhysicalPoleChecks:0,actualSourceMembershipChecks:0,actualInvertedMembershipChecks:0,exactPhysicalPowerIdentities:0,invertedCenterConvergenceChecks:0,invertedRadiusConvergenceChecks:0,exactCapRadiusChecks:0,actualCappedMembershipChecks:0,trueLimitCirclePoints:0,actualCircleConvergenceChecks:0};
function ck(ok,m){counter.assertions++;if(!ok)throw Error(m);}
function qck(a,b,m){ck(eq(a,b),m);}
const abs=a=>a[0]<0n?neg(a):a,le=(a,b)=>a[0]*b[1]<=b[0]*a[1],lt=(a,b)=>a[0]*b[1]<b[0]*a[1],inv=p=>scale(p,div(O,norm(p)));
function qval(q,u,v){return add(add(sq(u),mul(q.A,sq(v))),add(add(mul(q.D,u),mul(q.E,v)),q.F0));}
function ellipse(A,h,k,r2){return{A,D:neg(mul(T,h)),E:neg(mul(T,mul(A,k))),F0:sub(add(sq(h),mul(A,sq(k))),r2),h,k,r2};}
let P=[];for(let u of [F(-2),F(-1),F(-1,3),Z,F(2,5),O,F(2)])for(let y of [F(-1),F(-2,5),Z,F(1,3),O])P.push([u,y]);
let qs=[ellipse(F(1,2),Z,Z,F(3,7)),ellipse(F(2),F(1,3),F(-1,5),F(1,3)),ellipse(F(4),F(-1,7),F(1,4),F(2,11)),ellipse(F(1,3),F(2,7),Z,F(1,5)),ellipse(O,Z,F(1,5),F(5,13))];
for(let p of [O,F(-2,3),F(3,2)])for(let t of [F(2),F(8),F(32),F(128)]){
 let eps=div(O,mul(F(100000),pow(t,3))),rStar2=div(O,mul(F(4),sq(p))),pre=P.map(([u,y])=>{let v=sub(mul(eps,y),p);return[u,v,mul(t,sub(sq(v),sq(p)))];}),X=pre.map(inv),rs=[],balls=[];
 ck(new Set(X.map(x=>x.map(z=>z.join("/")).join(","))).size===X.length,"actual distinct ordinary inverted sites");counter.actualDistinctPhysicalLabels+=X.length;
 for(let q of qs){
  let C=div(q.A,sq(eps)),E0=add(mul(T,mul(C,p)),div(q.E,eps)),F0=add(add(mul(C,sq(p)),mul(div(q.E,eps),p)),q.F0),Fnew=add(F0,mul(sub(C,O),sq(p))),
       c=scale([q.D,E0,div(sub(C,O),t)],neg(F(1,2))),r2=sub(norm(c),Fnew),ci=scale(c,div(O,Fnew)),ri2=div(r2,sq(Fnew));
  ck(Fnew[0]>0n&&r2[0]>0n&&ri2[0]>0n,"actual genuine pre/inverted sphere excludes true inversion pole");counter.strictPhysicalPoleChecks++;counter.genuineRepresentativeSpheres++;
  let sourcePole=div(p,eps);qck(Fnew,add(qval(q,Z,sourcePole),mul(sub(C,O),sq(p))),"exact source pole and adjusted physical constant relation");
  ck(qval(q,Z,sourcePole)[0]>0n&&lt(q.r2,mul(q.A,sq(sub(sourcePole,q.k)))),"true source representative excludes escaped pole projection");
  let cLim=[Z,neg(div(O,mul(T,p))),neg(div(O,mul(F(4),mul(t,sq(p)))))],
      rLim2=add(rStar2,div(O,mul(F(16),mul(sq(t),pow(p,4)))));
  ck(le(norm(minus(ci,cLim)),mul(F(100),sq(eps))),"actual inverted sphere center convergence");counter.invertedCenterConvergenceChecks++;
  ck(le(abs(sub(ri2,rLim2)),mul(F(100),eps)),"actual inverted sphere squared radius convergence");counter.invertedRadiusConvergenceChecks++;
  for(let i=0;i<P.length;i++){
   let src=qval(q,...P[i]),v0=sub(norm(minus(pre[i],c)),r2),v1=sub(norm(minus(X[i],ci)),ri2);
   qck(v0,add(src,sq(pre[i][2])),"actual centered-thin physical sphere power q+H²");
   qck(v1,div(v0,mul(Fnew,norm(pre[i]))),"actual ordinary inversion sphere identity");
   ck((src[0]<0n)===(v0[0]<0n),"actual exact source membership before inversion");counter.actualSourceMembershipChecks++;
   ck((src[0]<0n)===(v1[0]<0n),"actual exact source membership after inversion");counter.actualInvertedMembershipChecks++;counter.exactPhysicalPowerIdentities+=2;
  }
  balls.push({q,ci,ri2});rs.push(ri2);
 }
 let max=rs.reduce((m,x)=>lt(m,x)?x:m,Z),capScale=lt(rStar2,max)?div(rStar2,max):O;
 // Rational safe scale; never enlarges, converges to identity, slightly conservative relative sqrt cap.
 let capped=X.map(x=>scale(x,capScale));
 for(let {q,ci,ri2} of balls){
  let c=scale(ci,capScale),r2=mul(ri2,sq(capScale));
  ck(le(r2,rStar2),"actual uniform cap at physical limiting circle radius");counter.exactCapRadiusChecks++;
  ck(le(sub(rStar2,r2),div(F(10),sq(t))),"actual capped radius converges to sharp circle radius");
  for(let i=0;i<P.length;i++){
   let v=sub(norm(minus(capped[i],c)),r2);ck((qval(q,...P[i])[0]<0n)===(v[0]<0n),"actual capped physical membership exact");
   counter.actualCappedMembershipChecks++;
  }
 }
 for(let i=0;i<P.length;i++){
  let Y=inv([P[i][0],neg(p),Z]),center=[Z,neg(div(O,mul(T,p))),Z];
  qck(norm(minus(Y,center)),rStar2,"true limiting physical circle radius");counter.trueLimitCirclePoints++;
  ck(le(norm(minus(capped[i],Y)),div(F(1000),pow(t,4))),"actual capped circle map convergence");counter.actualCircleConvergenceChecks++;
 }
 counter.actualCircleCapBanks++;
}
console.log(JSON.stringify(counter,null,2));

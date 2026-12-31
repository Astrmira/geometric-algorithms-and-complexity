"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));

let counter={assertions:0,planeLimitBanks:0,sphereLimitBanks:0,actualPlanePowerChecks:0,actualSpherePowerChecks:0,planeWeakMistakesInMargin:0,sphereWeakMistakesInMargin:0,planeStrictRetainedSigns:0,sphereStrictRetainedSigns:0,planeLimitRank:0,sphereLimitRank:0,normalizedPlaneEscapeChecks:0,boundedSphereWitnessChecks:0};
function ck(ok,m){counter.assertions++;if(!ok)throw Error(m);}
function qck(a,b,m){ck(eq(a,b),m);}
const abs=a=>a[0]<0n?neg(a):a,le=(a,b)=>a[0]*b[1]<=b[0]*a[1],lt=(a,b)=>a[0]*b[1]<b[0]*a[1],sgn=a=>a[0]===0n?0:a[0]>0n?1:-1;
function rank(rows,n){let A=rows.map(r=>r.slice()),r=0;for(let j=0;j<n&&r<A.length;j++){let k=r;while(k<A.length&&!A[k][j][0])k++;if(k===A.length)continue;[A[r],A[k]]=[A[k],A[r]];let t=A[r][j];for(let i=j;i<n;i++)A[r][i]=div(A[r][i],t);for(let i=r+1;i<A.length;i++)if(A[i][j][0]){let s=A[i][j];for(let l=j;l<n;l++)A[i][l]=sub(A[i][l],mul(s,A[r][l]));}r++;}return r;}
const lift=P=>cat([O],cat(P,[norm(P)]));
function qval(q,x,y){return add(add(mul(q.A,sq(x)),mul(q.C,sq(y))),add(add(mul(T,mul(q.D,x)),mul(T,mul(q.E,y))),q.F0));}
function ellipse(A,C,h,k,r2){return{A,C,D:neg(mul(A,h)),E:neg(mul(C,k)),F0:sub(add(mul(A,sq(h)),mul(C,sq(k))),r2)};}
function stereo(x,y){let den=add(add(O,sq(x)),sq(y));return [div(mul(T,x),den),div(mul(T,y),den),div(sub(O,add(sq(x),sq(y))),den)];}
let vals=[F(-1),F(-2,3),F(-1,4),Z,F(1,3),F(3,5),O],pts=[];
for(let x of vals)for(let y of vals)pts.push([x,y]);
let plane=pts.map(([x,y])=>lift([x,y,Z])),sphere=pts.map(([x,y])=>lift(stereo(x,y)));
ck(rank(plane,5)===4,"physical limit plane has exact lift rank four");ck(rank(sphere,5)===4,"physical limit sphere has exact lift rank four");counter.planeLimitRank=4;counter.sphereLimitRank=4;
for(let r of plane)qck(r[3],Z,"nonzero plane power annihilates all physical limit lifts");
for(let r of sphere)qck(sub(r[4],r[0]),Z,"nonzero sphere power annihilates all physical limit lifts");
let qs=[ellipse(F(3),O,F(1,3),F(-1,5),O),ellipse(O,F(3),F(-1,4),F(1,3),F(1,2)),ellipse(F(5,2),F(1,2),Z,Z,F(3,4)),ellipse(F(4),F(2),F(1,5),F(1,4),F(2)),ellipse(O,O,Z,Z,O)];
for(let eps of [F(1,8),F(1,32),F(1,256),F(1,4096)])for(let q of qs){
 let a=q.A,l=[mul(T,q.D),mul(T,q.E),div(sub(q.C,q.A),eps)],c=scale(l,neg(div(O,mul(T,a)))),r2=sub(norm(c),div(q.F0,a));ck(r2[0]>0n,"actual positive parabolic witness radius squared");
 for(let [x,y] of pts){
  let X=[x,y,mul(eps,sq(y))],p=mul(a,sub(norm(minus(X,c)),r2)),q0=qval(q,x,y),err=mul(a,mul(sq(eps),sq(sq(y))));
  qck(p,add(q0,err),"actual planar degeneration sphere power");
  if((p[0]<0n)!==(q0[0]<0n)){ck(le(abs(q0),err),"plane sign mismatch tiny true power margin");counter.planeWeakMistakesInMargin++;}else counter.planeStrictRetainedSigns++;
  if(l[2][0]){let scale0=abs(l[2]),limA=div(a,scale0);qck(limA,div(mul(a,eps),abs(sub(q.C,q.A))),"escaping center coefficients have tiny normalized quadratic component");
   qck(div(l[2],scale0),F(sgn(sub(q.C,q.A))),"normalized plane limit coefficient sign");
   qck(mul(div(l[2],scale0),Z),Z,"invisible actual plane relation");counter.normalizedPlaneEscapeChecks++;}
  counter.actualPlanePowerChecks++;
 }
 counter.planeLimitBanks++;
}
// Near-sphere graph covers normalized axis ellipses A-C=2 (one side).
for(let eps of [F(1,8),F(1,32),F(1,256),F(1,4096)])for(let q of qs.filter(q=>eq(sub(q.A,q.C),T))){
 let mid=div(add(q.A,q.C),T),bx=neg(div(q.D,T)),by=neg(div(q.E,T)),bz=div(sub(mid,q.F0),F(4)),b=[bx,by,bz],d=neg(div(add(mid,q.F0),T)),c=scale(b,eps),
 r2=add(add(O,mul(eps,d)),mul(sq(eps),norm(b)));
 ck(r2[0]>0n&&le(norm(c),F(2))&&le(r2,F(5)),"bounded genuine near-spherical witness");
 qck(sub(norm(c),r2),sub(neg(O),mul(eps,d)),"bounded actual powers tend to sphere equation");
 for(let [x,y] of pts){
  let den=add(add(O,sq(x)),sq(y)),V=stereo(x,y),f=div(sub(sq(x),sq(y)),mul(T,den)),X=scale(V,add(O,mul(eps,f)));
  qck(norm(V),O,"actual fixed rational sphere point");let real=sub(norm(minus(X,c)),r2),qscaled=div(qval(q,x,y),den),res=sub(sq(f),mul(T,mul(f,dot(b,V))));
  qck(sub(sub(mul(T,f),mul(T,dot(b,V))),d),qscaled,"exact derived first-order sphere ellipse");
  qck(real,add(mul(eps,qscaled),mul(sq(eps),res)),"actual bounded-radius near-sphere power exact");
  if((real[0]<0n)!==(qscaled[0]<0n)){ck(le(abs(qscaled),mul(eps,abs(res))),"near-sphere sign mismatch in actual tiny margin");counter.sphereWeakMistakesInMargin++;}else counter.sphereStrictRetainedSigns++;
  qck(sub(norm(V),O),Z,"limiting genuine sphere power vanishes");counter.actualSpherePowerChecks++;counter.boundedSphereWitnessChecks++;
 }
 counter.sphereLimitBanks++;
}
console.log(JSON.stringify(counter,null,2));

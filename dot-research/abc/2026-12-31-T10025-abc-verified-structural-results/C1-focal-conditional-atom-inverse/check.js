"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],Z=F(0),O=F(1),T=F(2);
const plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),cross=(a,b)=>[sub(mul(a[1],b[2]),mul(a[2],b[1])),sub(mul(a[2],b[0]),mul(a[0],b[2])),sub(mul(a[0],b[1]),mul(a[1],b[0]))];
const e1=[O,Z,Z],ez=[Z,Z,O],zero=[Z,Z,Z];
let counter={assertions:0,coneSites:0,torusSites:0,cylinderSites:0,transitionSites:0,physicalSphereEquationChecks:0,physicalPlaneEquationChecks:0,stationaryBallChecks:0,transitionPowerChecks:0,transitionSphereParameters:0,exactNonzeroParameterSecond:0};
function ck(ok,msg){counter.assertions++;if(!ok)throw Error(msg);}
function qck(a,b,m){ck(eq(a,b),m);}
function vck(a,b,m){ck(a.length===b.length,m+" dimension");for(let i=0;i<a.length;i++)qck(a[i],b[i],m+"["+i+"]");}
function circle(t){let t2=sq(t),d=add(O,t2),d2=sq(d),d3=mul(d2,d);
 return {v:[div(sub(O,t2),d),div(mul(T,t),d),Z],d1:[div(mul(F(-4),t),d2),div(mul(T,sub(O,t2)),d2),Z],
 d2:[div(mul(F(-4),sub(O,mul(F(3),t2))),d3),div(mul(F(-4),mul(t,sub(F(3),t2))),d3),Z]};}
function power(a,u,v,X){return add(sub(mul(a,norm(X)),mul(T,dot(u,X))),v);}
function grad(a,u,X){return scale(minus(scale(X,a),u),T);}
function verify(b,type){
 let {X,Xs,Xss,Xl,Xll,n,ns,nl,K,L,a,u,v,ap,up,vp,app,upp,vpp}=b;
 counter[type+"Sites"]++;
 qck(a,K,"leaf curvature coefficient");qck(sub(norm(u),mul(a,v)),O,"homogeneous discriminant");
 qck(norm(n),O,"unit normal");vck(minus(u,scale(X,a)),n,"actual model normal");
 qck(dot(n,Xs),Z,"transverse tangent");qck(dot(n,Xl),Z,"leaf tangent");qck(dot(Xl,Xs),Z,"principal orthogonal");
 ck(norm(Xs)[0]>0n&&norm(Xl)[0]>0n,"regular chart");ck(!eq(K,L),"nonumbilic");
 qck(power(a,u,v,X),Z,"actual envelope equation");qck(power(ap,up,vp,X),Z,"parameter derivative equation");
 vck(grad(a,u,X),scale(n,F(-2)),"actual sphere normal");
 vck(grad(ap,up,X),scale(Xs,mul(T,sub(L,K))),"second equation gradient");
 ck(norm(cross(grad(a,u,X),grad(ap,up,X)))[0]>0n,"independent ambient normals");
 let pss=power(app,upp,vpp,X);
 qck(pss,mul(F(-2),mul(sub(L,K),norm(Xs))),"strict nonzero second parameter derivative");
 ck(pss[0]!==0n,"regular implicit parameter");counter.exactNonzeroParameterSecond++;
 qck(neg(div(dot(grad(ap,up,X),Xs),pss)),O,"implicit ds actual transverse");
 qck(neg(div(dot(grad(ap,up,X),Xl),pss)),Z,"implicit ds actual leaf");
 vck(minus(minus(up,scale(X,ap)),scale(Xs,a)),ns,"envelope normal derivative transverse");
 vck(scale(Xl,neg(a)),nl,"envelope leaf normal derivative");
 vck(ns,scale(Xs,neg(L)),"matched transverse principal shape");vck(nl,scale(Xl,neg(K)),"matched leaf principal shape");
 qck(dot(n,Xss),mul(L,norm(Xs)),"actual transverse normal acceleration");
 qck(dot(n,Xll),mul(K,norm(Xl)),"actual leaf normal acceleration");
 if(a[0]!==0n){let center=scale(u,div(O,a)),r2=div(O,sq(a));qck(norm(minus(X,center)),r2,"genuine sphere boundary");counter.physicalSphereEquationChecks++;}
 else{qck(mul(T,dot(u,X)),v,"genuine plane equation");counter.physicalPlaneEquationChecks++;}
 for(let t of [F(-3,2),F(-1,4),F(1,3),F(2),F(5,2)]){
  let c=plus(X,scale(n,t)),r2=sq(t),dx=minus(X,c);
  qck(norm(dx),r2,"stationary true ball boundary");
  qck(mul(T,dot(dx,Xs)),Z,"stationary transverse derivative");qck(mul(T,dot(dx,Xl)),Z,"stationary leaf derivative");
  for(let [D,D2,k] of [[Xs,Xss,L],[Xl,Xll,K]]){
   let h=mul(T,add(norm(D),dot(dx,D2)));
   qck(h,mul(T,mul(norm(D),sub(O,mul(t,k)))),"true stationary ball Hessian");
  }counter.stationaryBallChecks++;
 }
}
let values=[F(-3,2),F(-4,5),F(-1,3),Z,F(1,7),F(3,5),F(7,4)];
for(let [q,p] of [[F(3,5),F(4,5)],[F(-5,13),F(12,13)],[F(8,17),F(15,17)],[Z,O]]){
 qck(add(sq(q),sq(p)),O,"rational cone pair");
 for(let s of values)for(let th of values){
  let R=add(F(5),mul(q,s)),a=div(O,R),ap=mul(neg(q),sq(a)),app=mul(T,mul(sq(q),mul(sq(a),a))),C=circle(th);
  let X=plus(scale(C.v,mul(R,p)),scale(ez,sub(s,mul(R,q)))),
      Xs=plus(scale(C.v,mul(q,p)),scale(ez,sq(p))),
      Xl=scale(C.d1,mul(R,p)),Xll=scale(C.d2,mul(R,p)),
      n=plus(scale(C.v,neg(p)),scale(ez,q)),ns=zero,nl=scale(C.d1,neg(p));
  let u=scale(ez,mul(s,a)),up=scale(ez,add(a,mul(s,ap))),upp=scale(ez,add(mul(T,ap),mul(s,app)));
  let v=sub(mul(sq(s),a),R),vp=sub(add(mul(T,mul(s,a)),mul(sq(s),ap)),q),vpp=add(add(mul(T,a),mul(F(4),mul(s,ap))),mul(sq(s),app));
  verify({X,Xs,Xss:zero,Xl,Xll,n,ns,nl,K:a,L:Z,a,u,v,ap,up,vp,app,upp,vpp},"cone");
 }
}
for(let [M,R] of [[F(5),F(2)],[F(7,3),F(1,4)],[F(3),F(5,2)]]){
 for(let s of values)for(let th of values){
  let A=circle(s),B=circle(th),co=B.v[0],si=B.v[1],rho=add(M,mul(R,co)),a=div(O,R);
  let X=plus(scale(A.v,rho),scale(ez,mul(R,si))),Xs=scale(A.d1,rho),Xss=scale(A.d2,rho),
    Xl=scale(plus(scale(A.v,B.d1[0]),scale(ez,B.d1[1])),R),Xll=scale(plus(scale(A.v,B.d2[0]),scale(ez,B.d2[1])),R),
    n=negVec(plus(scale(A.v,co),scale(ez,si))),ns=scale(A.d1,neg(co)),nl=negVec(plus(scale(A.v,B.d1[0]),scale(ez,B.d1[1])));
  let u=scale(A.v,mul(M,a)),up=scale(A.d1,mul(M,a)),upp=scale(A.d2,mul(M,a)),v=mul(sub(sq(M),sq(R)),a);
  verify({X,Xs,Xss,Xl,Xll,n,ns,nl,K:a,L:div(co,rho),a,u,v,ap:Z,up,vp:Z,app:Z,upp,vpp:Z},"torus");
 }
}
function negVec(x){return scale(x,F(-1));}
for(let R of [F(2),F(5,3),F(7,2)])for(let s of values)for(let z of values){
 let A=circle(s),X=plus(scale(A.v,R),scale(ez,z)),Xs=scale(A.d1,R),Xss=scale(A.d2,R);
 verify({X,Xs,Xss,Xl:ez,Xll:zero,n:A.v,ns:A.d1,nl:zero,K:Z,L:neg(div(O,R)),a:Z,u:A.v,v:mul(T,R),ap:Z,up:A.d1,vp:Z,app:Z,upp:A.d2,vpp:Z},"cylinder");
}
// Genuine smooth sphere family with a plane at s=0 and a'(0)=1.
// u_1=1-s²/2+s³, v=(u_1²-1)/s=-s+2s²+s³/4-s⁴+s⁵.
// At s=0 the regular envelope is the circle x=0,y²+z²=1;
// the second derivative identity gives Xs=-2X, Xss=-2e1-19X/4.
for(let th of values){
 let A=circle(th),X=[Z,A.v[0],A.v[1]],Xl=[Z,A.d1[0],A.d1[1]],Xll=[Z,A.d2[0],A.d2[1]];
 let Xs=scale(X,F(-2)),Xss=plus(scale(e1,F(-2)),scale(X,F(-19,4)));
 verify({X,Xs,Xss,Xl,Xll,n:e1,ns:negVec(X),nl:zero,K:Z,L:F(-1,2),a:Z,u:e1,v:Z,ap:O,up:zero,vp:F(-1),app:Z,upp:scale(e1,F(-1)),vpp:F(4)},"transition");
 // Differentiate the two actual original implicit equations twice at s=0 independently.
 qck(add(add(F(4),mul(T,dot(scale(X,T),Xs))),dot(scale(e1,F(-2)),Xss)),Z,"transition second derivative S");
 qck(add(add(F(3,2),mul(T,dot(scale(e1,T),Xs))),add(mul(T,norm(Xs)),dot(scale(X,T),Xss))),Z,"transition second derivative S_s");
}
for(let s of [F(-1,3),F(-1,8),F(-1,64),F(1,64),F(1,8),F(1,3)]){
 const s2=sq(s),s3=mul(s2,s),s4=sq(s2),s5=mul(s4,s),a=s;
 let u=scale(e1,add(sub(O,div(s2,T)),s3)),v=add(sub(add(add(neg(s),mul(T,s2)),div(s3,F(4))),s4),s5);
 qck(sub(norm(u),mul(a,v)),O,"transition true homogeneous sphere identity");counter.transitionSphereParameters++;
 let c=scale(u,div(O,a)),r2=div(O,s2);
 for(let x of values)for(let y of values){let P=[x,y,add(x,y)],p0=power(a,u,v,P),p1=mul(a,sub(norm(minus(P,c)),r2));
  qck(p0,p1,"transition ordinary sphere exact power (both signs of a)");counter.transitionPowerChecks++;
 }
}
console.log(JSON.stringify(counter,null,2));

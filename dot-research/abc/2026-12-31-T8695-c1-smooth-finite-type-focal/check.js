"use strict";
let seed=0xcd8bfe41;const rnd=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;};
const abs=a=>a<0n?-a:a;function gcd(a,b){a=abs(a);b=abs(b);while(b){let x=a%b;a=b;b=x;}return a;}
function R(a,b=1){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),cmp=(a,b)=>{let x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0;},eq=(a,b)=>cmp(a,b)===0,ab=a=>a[0]<0n?neg(a):a,z=R(0),one=R(1);
function ok(a,m){if(!a)throw Error(m);}
const cos=t=>div(sub(one,sq(t)),add(one,sq(t))),sin=t=>div(mul(R(2),t),add(one,sq(t)));
let inward=0,truePoints=0,certificates=0,roots=0,rootDerivative=0,checks=0;
for(let i=0;i<5000;i++){
 // actual nonumbilic unit cylinder (angular rational parameter t and axial coordinate z).
 // Center opposite point P0 on circular cross-section: true sphere through P0.
 const p0=R(rnd(101)-50,100),z0=R(rnd(301)-150,47),a=R(1+rnd(23),1+rnd(3)),h=R(1,256+rnd(513)),dir=rnd(2)?1:-1;
 const c=[neg(mul(a,cos(p0))),neg(mul(a,sin(p0))),z0],r2=sq(add(one,a));
 const P0=[cos(p0),sin(p0),z0],pow=p=>p.map((x,j)=>sq(sub(x,c[j]))).reduce(add,z);
 ok(eq(pow(P0),r2),"true tangent sphere");checks++;
 const q0=add(p0,mul(R(dir*12),h));
 // rectangle t between q0 and q0+h, z between z0 and z0+h.
 // |t-p0|>=11h, |t|<=1, |p0|<=1/2. Exact conservative denominator <= 5/2.
 ok(cmp(ab(q0),one)<0&&cmp(ab(add(q0,h)),one)<0,"local chart");checks++;
 const Dmin=mul(R(11),h);
 const bound=sub(sq(h),div(mul(mul(R(4),a),sq(Dmin)),R(5,2)));
 ok(cmp(bound,z)<0,"uniform true-box inward negative transverse");checks++;certificates++;
 for(let j=0;j<=4;j++)for(let k=0;k<=4;k++){
 const t=add(q0,mul(R(j,4),h)),zz=add(z0,mul(R(k,4),h)),P=[cos(t),sin(t),zz];
 const F=sub(pow(P),r2);
 const rhs=sub(sq(sub(zz,z0)),div(mul(mul(R(4),a),sq(sub(t,p0))),mul(add(one,sq(t)),add(one,sq(p0)))));
 ok(eq(F,rhs)&&cmp(F,z)<0,"exact real 3D ball inward");checks+=2;truePoints++;
 }
 inward++;
}
// Polynomial positive-radius profile (true revolution chart); for an actual sphere
// whose angular parameter v is prescribed exact root, verify root gradient equation
// and sqrt(depth) denominator control; no numerical square roots are needed.
for(let i=0;i<20000;i++){
 const A=R(4+rnd(5)),B=R(rnd(7)-3,2),C=R(rnd(5)-2,3),x=R(rnd(121)-60,64),
 v=R(1+rnd(65),128),s=R(1+rnd(15),1+rnd(4)),t=R(rnd(15)-7,3);
 const rho=add(A,add(mul(B,x),mul(C,sq(x)))),rp=add(B,mul(R(2),mul(C,x)));
 ok(cmp(rho,z)>0,"positive real profile");checks++;
 const root=[mul(rho,cos(v)),mul(rho,sin(v)),x],c=[s,z,t];
 const r2=root.map((w,j)=>sq(sub(w,c[j]))).reduce(add,z);
 const g=sub(add(sq(sub(rho,s)),sq(sub(x,t))),r2),d=neg(g),gp=mul(R(2),add(mul(sub(rho,s),rp),sub(x,t)));
 const expected=div(mul(mul(R(4),mul(s,rho)),sq(v)),add(one,sq(v)));
 ok(eq(d,expected)&&cmp(d,z)>0,"actual true root depth");
 const fx=add(gp,div(mul(mul(R(4),mul(s,rp)),sq(v)),add(one,sq(v))));
 const fy=div(mul(mul(R(8),mul(s,rho)),v),sq(add(one,sq(v))));
 ok(eq(fx,add(gp,mul(div(rp,rho),d))),"actual mixed-root integral identity");
 // F_y^2 / d = 16*s*rho/(1+v²)^3, uniform >1 in this bank.
 ok(cmp(sq(fy),d)>0,"root derivative sqrt-depth lower");
 // |F_x|<=|g'|+(|rho'|/rho)*d, exact rearrangement.
 ok(cmp(ab(fx),add(ab(gp),mul(ab(div(rp,rho)),d)))<=0,"actual root derivative integral bound");checks+=4;rootDerivative++;roots++;
}
console.log(JSON.stringify({trueNegativeTransverseCylinders:inward,strictInwardCellCertificates:certificates,actual3DSphereSubpoints:truePoints,positiveTransverseActualRoots:roots,exactRootIdentityChecks:rootDerivative,assertions:checks}));

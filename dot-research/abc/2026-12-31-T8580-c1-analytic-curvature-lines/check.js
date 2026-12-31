"use strict";
let seed=0x872e5b9d;
const rnd=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;};
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let x=a%b;a=b;b=x;}return a;}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b;}const z=gcd(a,b);return [a/z,b/z];}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],z=R(0),one=R(1),two=R(2);
const sum=(xs)=>xs.reduce(add,z),scale=(a,c)=>mul(a,R(c)),is0=a=>a[0]===0n;
// jets order value,x,y,xx,xy,yy, raw derivatives
const jc=a=>[a,z,z,z,z,z],ja=(a,b)=>a.map((v,i)=>add(v,b[i])),jn=a=>a.map(neg),js=(a,b)=>ja(a,jn(b));
function jm(a,b){return [
 mul(a[0],b[0]), add(mul(a[1],b[0]),mul(a[0],b[1])),add(mul(a[2],b[0]),mul(a[0],b[2])),
 sum([mul(a[3],b[0]),scale(mul(a[1],b[1]),2),mul(a[0],b[3])]),
 sum([mul(a[4],b[0]),mul(a[1],b[2]),mul(a[2],b[1]),mul(a[0],b[4])]),
 sum([mul(a[5],b[0]),scale(mul(a[2],b[2]),2),mul(a[0],b[5])])];}
function ji(a){const inv=div(one,a[0]),I2=mul(inv,inv),I3=mul(I2,inv);return [inv,
 neg(mul(a[1],I2)),neg(mul(a[2],I2)),
 sub(scale(mul(mul(a[1],a[1]),I3),2),mul(a[3],I2)),
 sub(scale(mul(mul(a[1],a[2]),I3),2),mul(a[4],I2)),
 sub(scale(mul(mul(a[2],a[2]),I3),2),mul(a[5],I2))];}
const jd=(a,b)=>jm(a,ji(b)),jsq=a=>jm(a,a),jsum=xs=>xs.reduce(ja,jc(z));
function circ(a){const a2=jsq(a),den=ja(jc(one),a2);return [jd(js(jc(one),a2),den),jd(jm(jc(two),a),den)];}
const dot=(a,b)=>sum(a.map((v,i)=>mul(v,b[i]))),
cross=(a,b)=>[sub(mul(a[1],b[2]),mul(a[2],b[1])),sub(mul(a[2],b[0]),mul(a[0],b[2])),sub(mul(a[0],b[1]),mul(a[1],b[0]))];
const va=(a,b)=>a.map((v,i)=>add(v,b[i])),vs=(a,b)=>a.map((v,i)=>sub(v,b[i])),vm=(a,c)=>a.map(v=>mul(v,c));
function ok(b,m){if(!b)throw Error(m);}
let cases=0,identities=0,assertions=0,stationary=0,pos=0,negc=0,focal=0,nonzeroGamma=0;
for(let i=0;i<900;i++){
 const u=[R(rnd(101)-50,97),one,z,z,z,z],v=[R(rnd(101)-50,89),z,one,z,z,z],U=circ(u),V=circ(v);
 const r=ja(jc(R(3)),V[0]),Y=[jm(r,U[0]),jm(r,U[1]),V[1]],o=[R(1),R(2),R(3)];
 const W=Y.map((a,j)=>js(a,jc(o[j]))),norm=jsum(W.map(jsq)),X=W.map((a,j)=>ja(jc(o[j]),jd(a,norm)));
 const P=X.map(a=>a[0]),Px=X.map(a=>a[1]),Py=X.map(a=>a[2]),Pxx=X.map(a=>a[3]),Pxy=X.map(a=>a[4]),Pyy=X.map(a=>a[5]);
 const gx=dot(Px,Px),gy=dot(Py,Py),N=cross(Px,Py),n2=dot(N,N);
 ok(gx[0]>0n&&gy[0]>0n&&n2[0]>0n,"regular");ok(is0(dot(Px,Py)),"orthogonal");ok(is0(dot(N,Pxy)),"principal mixed tangent");assertions+=3;
 const Gx=div(dot(Pxy,Px),gx),Gy=div(dot(Pxy,Py),gy);
 ok(Pxy.every((w,j)=>eq(w,add(mul(Gx,Px[j]),mul(Gy,Py[j])))),"tangent decomposition");assertions++;
 if(!is0(Gx)&&!is0(Gy))nonzeroGamma++;
 function power(c){return jsum(X.map((a,j)=>jsq(js(a,jc(c[j])))));}
 const c=[R(rnd(13)-6,7),R(rnd(13)-6,5),R(rnd(13)-6,3)],F=power(c);
 ok(eq(F[4],add(mul(Gx,F[1]),mul(Gy,F[2]))),"exact actual mixed derivative");assertions++;identities++;
 // Actual centers in the normal plane of the y-curve: c=P+alpha Px+beta N.
 const alpha=R(rnd(9)-4,3);
 const ny=dot(N,Pyy),nx=dot(N,Pxx);
 if(!is0(ny)){
 for(let sign of [-1,1]){
 // prescribe unnormalized F_yy=2*sign
 const beta=div(sub(sub(gy,mul(alpha,dot(Px,Pyy))),R(sign)),ny),cs=va(va(P,vm(Px,alpha)),vm(N,beta)),Fs=power(cs);
 ok(is0(Fs[2]),"stationary y");ok(eq(Fs[5],R(2*sign)),"prescribed actual signed transverse");ok(eq(div(neg(Fs[4]),Fs[5]),div(neg(mul(Gx,Fs[1])),Fs[5])),"valley derivative identity");assertions+=3;stationary++;if(sign>0)pos++;else negc++;
 }
 // exact focal center along actual surface normal makes y Hessian zero but x nonzero
 const b=div(gy,ny),cf=va(P,vm(N,b)),Ff=power(cf);
 ok(is0(Ff[1])&&is0(Ff[2])&&is0(Ff[5])&&is0(Ff[4]),"true focal contact");ok(!is0(Ff[3]),"other Hessian nonzero");assertions+=2;focal++;
 }
 cases++;
}
let widthChecks=0;
for(let i=0;i<20000;i++){
 // exact quadratic clipped/first-root width scaling, squared inequalities
 const p=BigInt(1+rnd(50)),w=BigInt(1+rnd(10)),H=BigInt(1+rnd(4));
 // Convex F=-d+pu+H*u²; exact root w.
 const d=p*w+H*w*w;
 // w/3 <= d/(p+sqrt(d)) <= 3w, eliminate sqrt with signs.
 // lower: sqrt(d) <= 3d/w-p = 2p+3H w
 ok(d<=(2n*p+3n*H*w)**2n,"convex quotient lower");
 // upper vacuous if d<=3 p w; else sqrt(d) >= d/(3w)-p
 const v=d-3n*p*w;if(v>0n)ok((3n*w)**2n*d>=v*v,"convex quotient upper");
 // Concave actual first-root d=p*w-H*w², before maximum if 2Hw<=p
 const P=2n*H*w+p,dd=P*w-H*w*w;
 ok(dd<=P*w&&2n*dd>=P*w&&P*P>=4n*H*dd,"concave first-root draw");widthChecks++;
}
console.log(JSON.stringify({physicalInversionChartCases:cases,exactMixedPowerIdentities:identities,nonzeroMixedCoefficients:nonzeroGamma,stationaryCenters:stationary,positiveTransverse:pos,negativeTransverse:negc,exactRankOneFocalCenters:focal,exactGeometricAssertions:assertions,quadraticWidthCases:widthChecks}));

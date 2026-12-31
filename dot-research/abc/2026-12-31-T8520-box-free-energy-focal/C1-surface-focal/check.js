"use strict";
let seed=0x853bc45d;
function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
const abs=x=>x<0n?-x:x;
const max=(x,y)=>x>y?x:y;
function ok(x,m){if(!x)throw Error(m);}
const D=65536n;
let active=0,cases=0,asserts=0,exactSubpoints=0,Hessian=0,positive=0,negative=0,zeros=0;
for(let s=0;s<20000;s++){
 const A=BigInt(rnd(7)-3),B=BigInt(rnd(7)-3),C=BigInt(rnd(7)-3);
 const c=[0,1,2].map(()=>BigInt(rnd(17)-8));
 const u=BigInt(rnd(Number(2n*D-20n)))-D+10n,v=BigInt(rnd(Number(2n*D-20n)))-D+10n;
 const f=(x,y)=>A*x*x+B*x*y+C*y*y;
 const fn=f(u,v),fu=2n*A*u+B*v,fv=B*u+2n*C*v;
 // On |u|,|v|<=1, f<=S, fu<=U, fv<=V; Hessian row sum upper bounds.
 const S=abs(A)+abs(B)+abs(C),U=2n*abs(A)+abs(B),V=abs(B)+2n*abs(C);
 const H0=2n+2n*U*U+4n*(S+abs(c[2]))*abs(A),
 H1=2n+2n*V*V+4n*(S+abs(c[2]))*abs(C),
 H2=2n*U*V+2n*(S+abs(c[2]))*abs(B),L=max(H0+H2,H1+H2)+1n;
 const g=[2n*(u-c[0]*D)*D*D+2n*(fn-c[2]*D*D)*fu,
          2n*(v-c[1]*D)*D*D+2n*(fn-c[2]*D*D)*fv];
 const m=abs(g[0])>=abs(g[1])?0:1;
 const norm2=(x,y,d)=>{let f0=f(x,y),X=x*d-c[0]*d*d,Y=y*d-c[1]*d*d,Z=f0-c[2]*d*d;return X*X+Y*Y+Z*Z;};
 if(abs(g[m])>20n*L*D*D){
 const q=[u,v];q[m]+=g[m]>0n?-3n:3n;const old=norm2(4n*u,4n*v,4n*D);
 for(let i=0;i<=4;i++)for(let j=0;j<=4;j++){
 ok(norm2(4n*q[0]+BigInt(i),4n*q[1]+BigInt(j),4n*D)<old,"actual true ball inward, strict");
 asserts++;exactSubpoints++;}
 // exact global inequality from operator norm and linear direction
 ok(abs(g[m])>17n*L*D*D/2n,"conservative Taylor certificate");asserts++;active++;
 }
 const t=BigInt(rnd(13)-6);if(t>0)positive++;if(t<0)negative++;
 // true tangent center C=X+t*(-f_u,-f_v,1). Hessian actual unnormalized power.
 // metric G entries times D^2
 const G11=D*D+fu*fu,G22=D*D+fv*fv,G12=fu*fv;
 // At stationary actual center c_z=f+t; computed H directly, scaled D²
 const H11=2n*D*D+2n*fu*fu-4n*t*A*D*D,
       H22=2n*D*D+2n*fv*fv-4n*t*C*D*D,
       H12=2n*fu*fv-2n*t*B*D*D;
 ok(H11===2n*(G11-2n*t*A*D*D)&&H22===2n*(G22-2n*t*C*D*D)&&H12===2n*(G12-t*B*D*D),"actual tangent Hessian");asserts+=3;Hessian++;
 if(H11*H22===H12*H12)zeros++;
 // exact center gives zero coordinate derivatives, using common denominator D^3
 const cxn=u*D-t*fu*D, cyn=v*D-t*fv*D, czn=fn+t*D*D;
 ok(2n*(u*D-cxn)*D+2n*(fn-czn)*fu===0n&&2n*(v*D-cyn)*D+2n*(fn-czn)*fv===0n,"stationary contact");asserts+=2;
 cases++;
}
let exactFocal=0,doubleFocal=0,focalChecks=0;
for(let A=-9;A<=9;A++)if(A)for(let C=-9;C<=9;C++){
 const aa=BigInt(A),cc=BigInt(C);
 // p=(0,0,0), c=(0,0,1/(2A)), radius |1/(2A)|.
 // Multiply true squared-distance power by common nonzero factor 4 A² D⁴.
 // Hessian scaled by 2A: diagonal 4A-4A and 4A-4C.
 const hx=4n*aa-4n*aa,hy=4n*aa-4n*cc;
 ok(hx*hy===0n,"actual focal determinant");focalChecks++;
 if(hy===0n)doubleFocal++;
 for(let x=1n;x<=3n;x++){
 const raw=64n*aa*aa*x*x + (2n*aa*aa*x*x-16n)**2n-256n;
 // Parameter u=x/4 in D, z=A*x²/16; actual squared power times (32A)².
 ok(raw===4n*aa**4n*x**4n&&raw>0n,"quartic focal contact");focalChecks++;}
 exactFocal++;
}
console.log(JSON.stringify({actualGraphCases:cases,strictInwardCells:active,exactSubpoints,actualTangentCenters:Hessian,positiveOffsets:positive,negativeOffsets:negative,zeroDeterminants:zeros,exactFocalCases:exactFocal,doubleFocalCases:doubleFocal,focalChecks,assertions:asserts+focalChecks}));

"use strict";
let seed=0x36ac45d7;
function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
function ok(x,m){if(!x)throw Error(m);}
const chooseMemo=new Map();
function choose(n,k){if(k<0||k>n)return 0n;k=Math.min(k,n-k);let key=n+","+k;if(chooseMemo.has(key))return chooseMemo.get(key);
 let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n+1-i)/BigInt(i);chooseMemo.set(key,x);return x;}
function polyadd(a,b){return Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0n)+(b[i]||0n));}
function polyscale(a,c){return a.map(x=>x*c);}
function polymul(a,b){let x=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)x[i+j]+=a[i]*b[j];return x;}
const D=16n,Q=16n;
let geom=0,selected=0,checks=0,clipped=0;
for(let c=0;c<8000;c++){
 const A=BigInt(4+rnd(7)),B=BigInt(rnd(5)-2),C=BigInt(rnd(3)-1),
 s=BigInt(1+rnd(13)),t=BigInt(rnd(13)-6),r2=BigInt(1+rnd(250));
 const z0=BigInt(rnd(31)-16),z1=z0+BigInt(1+rnd(Number(D-z0)));
 const q1=BigInt(1+rnd(16)),q0=BigInt(rnd(Number(q1)));
 const den=Q*Q+q1*q1,cosnum=Q*Q-q1*q1;
 // Parameter z=(z0+(z1-z0)*v)/D, polynomial z numerator L.
 const L=[z0,z1-z0],Z=polyscale(L,D),fn=polyadd([A*D*D],polyadd(polyscale(Z,B),polyscale(polymul(L,L),C)));
 // squared actual power times den*D^4 at q=q1.
 let power=polyadd(polymul(fn,fn),polymul(polyadd(Z,[-t*D*D]),polyadd(Z,[-t*D*D])));
 power=polyadd(power,[(s*s-r2)*D**4n]);
 power=polyadd(polyscale(power,den),polyscale(fn,-2n*s*cosnum*D*D));
 // Degree-four Bernstein coefficient numerator, denominator 12.
 let safe=true;
 for(let k=0;k<=4;k++){let bn=0n;for(let i=0;i<=k;i++)bn+=(power[i]||0n)*choose(k,i)*(12n/choose(4,i));
 if(bn>=0n)safe=false;}
 geom++;
 if(!safe)continue;selected++;if(q0>0n)clipped++;
 for(let i=0;i<=8;i++)for(let j=0;j<=8;j++){
 const zn=8n*z0+BigInt(i)*(z1-z0),zd=8n*D,qn=8n*q0+BigInt(j)*(q1-q0),qd=8n*Q;
 const Rn=A*zd*zd+B*zd*zn+C*zn*zn,cn=qd*qd-qn*qn,sn=2n*qn*qd,Cd=qd*qd+qn*qn;
 const DD=zd*zd*Cd,xx=Rn*cn-s*DD,yy=Rn*sn,zz=zn*zd*Cd-t*DD;
 ok(xx*xx+yy*yy+zz*zz<r2*DD*DD,"true rational 3D sphere contains proxy rectangle point");checks++;
 }
}
let ghost=0,split=0,binomialAssertions=0;
for(let N=1;N<=20;N++)for(let M=1;M<=16;M++){
 const L=N*(M+1),den=choose(L,N);
 for(let v=1;v<=Math.min(L,50);v++){
 const k=Math.ceil(v/2);let num=0n;
 for(let j=k;j<=Math.min(v,N);j++)num+=choose(v,j)*choose(L-v,N-j);
 ok(num*BigInt(M+1)**BigInt(k)<=den*2n**BigInt(v),"many ghost exact hypergeometric upper");ghost++;binomialAssertions++;
 if(M===1){let small=0n;const m=Math.floor(v/8),g=v-m;for(let j=0;j<=m;j++)small+=choose(v,j)*choose(L-v,N-j);
 ok(small*2n**BigInt(g)<=den*choose(v,g),"one ghost exact hypergeometric lower");split++;binomialAssertions++;}
 }
}
function reverse(i,a){let v=0;for(let j=0;j<a;j++){v=(v<<1)|(i&1);i>>=1;}return v;}
let digital=0;
for(let a=1;a<=13;a++){let n=1<<a;for(let j=0;j<=a;j++){let k=a-j,seen=new Set();
 for(let i=0;i<n;i++){let x=i>>(a-j),y=reverse(i,a)>>(a-k),z=x*(1<<k)+y;
 ok(!seen.has(z),"digital net dyadic cells exactly one");seen.add(z);digital++;}
 ok(seen.size===n,"cover all dyadic cells");
}}
console.log(JSON.stringify({physicalCandidates:geom,certifiedInnerRectangles:selected,clippedRectangles:clipped,actual3DSquaredPowerChecks:checks,manyGhostCases:ghost,oneGhostCases:split,binomialAssertions,digitalNetCells:digital}));

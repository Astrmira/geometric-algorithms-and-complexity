"use strict";
const abs=x=>x<0n?-x:x,sq=x=>x*x,shift=(x,j)=>j>=0?x<<BigInt(j):x>>BigInt(-j);
const floorDiv=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b);
function sqrtFloor(x){if(x<2n)return x;let g=1n<<BigInt((x.toString(2).length+1)>>1);while(true){let h=(g+x/g)>>1n;if(h>=g)return g;g=h;}}
let assertions=0;
function ok(x){if(!x)throw Error("failed "+assertions);assertions++;}
function address(s,L,B){let x=0n;for(let j=L-1;j>=0;j--)x=B*x+BigInt((s>>j)&1);return x;}
const report=[];
for(let L=1;L<=6;L++){
 const start=assertions,Q=1<<L,D=8n**BigInt(L),P=16n*D,M=128n*D**4n,R=4096n*D,Cden=65536n*D,E=P*P*Cden;
 const tScale=1n<<BigInt(4*L+2),uScale=1n<<BigInt(8*L+8);
 const ax=Array.from({length:Q},(_,s)=>14n*address(s,L,8n)),bx=Array.from({length:Q},(_,s)=>address(s,L,16n));
 const rows=[];
 const uniqueS=new Set,uniqueH=new Set;
 for(let i=0;i<=L;i++){
  let wi=1<<i,hi=1<<(L-i),U=8n**BigInt(i),V=D/U,S=1n<<BigInt(4*i),lambdaScaled=shift(tScale,8*i-4*L+2),exp=4*i-2*L+1;
  for(let a=0;a<Q/wi;a+=2)for(let b=0;b<Q/hi;b+=2){
   let X=ax[a*wi]+U,Y=ax[b*hi]+V,p=[X,Y,X*Y],p2=p.reduce((s,v)=>s+sq(v),0n);
   let x0=bx[a*wi],y0=bx[b*hi],zScaled=tScale*x0+lambdaScaled*y0;
   let u1=shift(uScale,-exp),u2=shift(uScale,exp),u3=shift((uScale/tScale)*zScaled,-exp);
   ok(u1*u2===uScale*uScale);
   ok(u3*tScale===zScaled*u1);
   let ks=p.join(","),kh=[u1,u2,u3].join(",");ok(!uniqueS.has(ks));ok(!uniqueH.has(kh));uniqueS.add(ks);uniqueH.add(kh);
   rows.push({i,a,b,wi,hi,U,V,S,lambdaScaled,zScaled,X,Y,p,p2,u1,u2,u3,pE:[X*P*Cden,Y*P*Cden,X*Y*Cden]});
  }
 }
 ok(rows.length===(L+3)*Q/4);
 let covered=0;
 for(let s=0;s<Q;s++)for(let t=0;t<Q;t++){
  const x=ax[s],y=ax[t],xb=bx[s],yb=bx[t],n=[-y,-x,1n],nd=[-y,-x,P],K=nd.reduce((r,z)=>r+z*z,0n);
  const c=n.map(z=>M*z),H=M*M*n.reduce((r,z)=>r+z*z,0n)+2n*M*x*y;
  const chi=64+10*L,rootLo=sqrtFloor(K<<BigInt(2*chi)),rScale=1n<<BigInt(chi);
  ok(rootLo*rootLo<=K*rScale*rScale&&(rootLo+1n)**2n>K*rScale*rScale);
  const cnum=nd.map(z=>{
    ok(abs(R*z)*rScale*Cden<rootLo*(rootLo+1n));
    const num=(R*z*rScale*Cden)*(P*K)-x*y*z*Cden*rootLo,den=rootLo*P*K;
    return floorDiv(num,den);
  });
  ok(6n*2048n*D<Cden); // each coord error <2/Cden, Euclidean <6/Cden < w/8.
  const cE=cnum.map(z=>z*P*P);
  const rIn=(R*E-E/(128n*D)),rOut=(R*E+E/(128n*D));
  const rin2=sq(rIn),rout2=sq(rOut);
  ok(H-4n*M*D>0n);
  for(const z of rows){
   const inh=Math.floor(s/z.wi)===z.a,inv=Math.floor(t/z.hi)===z.b,target=inh&&inv;
   if(target)covered++;
   const dx=abs(z.X-x),dy=abs(z.Y-y);
   ok(inh?(4n*dx>=3n*z.U&&dx<=z.U):dx>=11n*z.U);
   ok(inv?(4n*dy>=3n*z.V&&dy<=z.V):dy>=11n*z.V);
   const power=(z.X-x)*(z.Y-y);
   ok(power===n.reduce((r,a,j)=>r+a*z.p[j],0n)+x*y);
   ok((abs(power)<2n*D)===target);
   const norm2=z.p.reduce((r,a,j)=>r+sq(a-c[j]),0n);
   ok(norm2-H===-2n*M*power+z.p2);
   ok((norm2>H-4n*M*D&&norm2<H+4n*M*D)===target);
   const de=xb*tScale+yb*z.lambdaScaled-z.zScaled;
   ok((2n*abs(de)<z.S*tScale)===target);
   const hd=xb*z.u1+yb*z.u2-z.u3;
   ok(hd*tScale===de*z.u1);
   ok((abs(hd)<shift(uScale,2*L-2))===target);
   const normE=z.pE.reduce((r,a,j)=>r+sq(a-cE[j]),0n);
   ok((normE>rin2&&normE<rout2)===target);
  }
 }
 ok(covered===rows.length*Q);
 report.push({L,labels:rows.length,queries:Q*Q,pairs:rows.length*Q*Q,covered,assertions:assertions-start});
}
console.log(JSON.stringify({report,assertions}));

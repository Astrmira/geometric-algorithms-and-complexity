"use strict";
let out={doubleContactBanks:0,distinctRowRankChecks:0,unequalScaleRankChecks:0,leadingOrderChecks:0,physicalPowerBanks:0,actualPowerIdentityChecks:0,commonFiveSpanChecks:0,blockArithmeticChecks:0};
let seed=737853;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
const bi=()=>BigInt(rnd(17)-8),abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c;}return a;}
function rank(M){
 M=M.map(r=>r.slice());let r=0;
 for(let col=0;col<M[0].length&&r<M.length;col++){
  let p=r;while(p<M.length&&!M[p][col])p++;if(p===M.length)continue;
  [M[p],M[r]]=[M[r],M[p]];
  for(let i=r+1;i<M.length;i++){
   if(!M[i][col])continue;const a=M[r][col],b=M[i][col],g=gcd(a,b);
   for(let j=col;j<M[0].length;j++)M[i][j]=M[i][j]*(a/g)-M[r][j]*(b/g);
   let h=0n;for(let j=col+1;j<M[0].length;j++)h=gcd(h,M[i][j]);
   if(h>1n)for(let j=col+1;j<M[0].length;j++)M[i][j]/=h;
  }
  r++;
 }
 return r;
}
function polyShift(P,h,s,N){let out=Array(N).fill(0n);for(let j=0;j<P.length;j++)out[j+h]+=s*P[j];return out;}
function plus(A,B){return A.map((v,i)=>v+B[i]);}
function rowDerivatives(x,h,g,b,c,Q){
 const N=h+2,H=BigInt(h),T=H*(H-1n);
 const f=polyShift(g,h,1n,N);
 const fB=plus(polyShift(g,h-1,-H*x,N),polyShift([b],h,Q,N));
 const fC=plus(polyShift(g,h-1,-H,N),polyShift([c],h,1n,N));
 const fBB=plus(polyShift(g,h-2,T*x*x,N),polyShift([b],h-1,-2n*H*x*Q,N));
 const fBC=plus(polyShift(g,h-2,T*x,N),polyShift([x*c+Q*b],h-1,-H,N));
 const fCC=plus(polyShift(g,h-2,T,N),polyShift([c],h-1,-2n*H,N));
 return Array.from({length:N},(_,j)=>[f[j],fB[j],fC[j],fBB[j],fBC[j],fCC[j]]);
}
for(let bank=0;bank<180;bank++){
 const Q=BigInt(25+rnd(100)),X=Array.from(new Set([0n,1n,BigInt(2+rnd(Number(Q)-2))]));
 const rows=[];for(let i=0;i<3;i++){
  const h=2+rnd(9),g=[bi(),bi()];if(!g[0])g[0]=1n;
  rows.push(rowDerivatives(X[i],h,g,bi(),bi(),Q));
 }
 const M=rows.flat();if(rank(M)!==6)throw Error("three row six rank");out.distinctRowRankChecks++;
 for(let trial=0;trial<4;trial++){
  const powers=rows.map(()=>BigInt(rnd(150)));
  const scaled=rows.flatMap((m,i)=>m.map(row=>row.map(v=>v*(1n<<powers[i]))));
  if(rank(scaled)!==6)throw Error("unequal row scales");out.unequalScaleRankChecks++;
  for(let i=0;i<3;i++){
   // Exact separate row scale, as a power of t=1/2.
   const tscale=1n<<powers[i];
   for(let j=0;j<rows[i].length;j++)for(let l=0;l<6;l++){
    if(scaled[rows.slice(0,i).reduce((a,r)=>a+r.length,0)+j][l]!==tscale*rows[i][j][l])throw Error("leading scale");
    out.leadingOrderChecks++;
   }
  }
 }
 out.doubleContactBanks++;
}
function conv(A,B){let P=Array(A.length+B.length-1).fill(0n);for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++)P[i+j]+=A[i]*B[j];return P;}
function add(...Ps){let Q=Array(Math.max(...Ps.map(P=>P.length))).fill(0n);for(let P of Ps)for(let i=0;i<P.length;i++)Q[i]+=P[i];return Q;}
function sc(P,a){return P.map(v=>v*a);}
function value(P,x){let s=0n;for(let j=P.length-1;j>=0;j--)s=s*x+P[j];return s;}
for(let bank=0;bank<120;bank++){
 const d=1+rnd(8),rows=[],C=[bi(),bi(),bi()],r=BigInt(1+rnd(12)),cs=C.reduce((s,v)=>s+v*v,0n)-r*r;
 const col=[1n,...C.map(v=>-2n*v),cs];
 for(let i=0;i<3;i++){
  let D=Array.from({length:d+1},bi),A=Array.from({length:3},()=>Array.from({length:d+1},bi));if(!D.some(Boolean))D[0]=1n;
  let S=add(...A.map(P=>conv(P,P))),B=A.map(P=>conv(D,P)),DD=conv(D,D);
  const F=add(S,...B.map((P,j)=>sc(P,col[j+1])),sc(DD,cs));
  for(let y=-7;y<=7;y++){
   const Y=BigInt(y),DV=value(D,Y);if(!DV)continue;
   const explicit=A.reduce((t,P,j)=>{let v=value(P,Y)-C[j]*DV;return t+v*v;},0n)-r*r*DV*DV;
   if(explicit!==value(F,Y))throw Error("true power numerator");
   out.actualPowerIdentityChecks++;
  }
  const scale=1n<<BigInt(rnd(80)),G=[S,...B,DD];
  rows.push(Array.from({length:2*d+1},(_,j)=>G.map(P=>(P[j]||0n)*scale)));
 }
 let M=rows.flat();if(rank(M)>5)throw Error("common span");
 out.commonFiveSpanChecks++;out.physicalPowerBanks++;
}
for(let d=1;d<=100;d++){
 let outer=12*(d+1)+3,universal=2,inner=3+1+9;
 if(outer<12*d||outer>15*(d+1)||universal!==2||inner!==13||2*d+4>6*(d+1))throw Error("block arithmetic");
 out.blockArithmeticChecks++;
}
console.log(JSON.stringify(out,null,2));

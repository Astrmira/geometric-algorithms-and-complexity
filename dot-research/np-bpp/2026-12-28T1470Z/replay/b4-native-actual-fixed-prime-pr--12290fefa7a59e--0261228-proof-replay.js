"use strict";
const mod=(a,p)=>((a%p)+p)%p;
function rank(A,p){
 A=A.map(a=>a.slice());let r=0;
 for(let c=0;c<(A[0]?.length||0);c++){
  let j=r;while(j<A.length&&!A[j][c])j++;if(j===A.length)continue;
  [A[r],A[j]]=[A[j],A[r]];let inv=1;while(mod(inv*A[r][c],p)!==1)inv++;
  for(let k=c;k<A[r].length;k++)A[r][k]=mod(A[r][k]*inv,p);
  for(let i=r+1;i<A.length;i++){let a=A[i][c];for(let k=c;k<A[i].length;k++)A[i][k]=mod(A[i][k]-a*A[r][k],p)}
  r++;
 }return r
}
const T=[];for(let i=1;i<=3;i++){let a=[0,0,0,0],b=[1,0,0,0];a[i]=1;b[i]=2;T.push(a,b)}
let circuits=[];
for(let s=1;s<64;s++){
 let idx=T.flatMap((_,i)=>(s>>i)&1?[i]:[]);
 if(rank(idx.map(i=>T[i]),3)===idx.length)continue;
 if(circuits.some(c=>(c&s)===c))continue;circuits.push(s);
}
function rotate(a,s){return a.map((_,i)=>a[mod(i-s,3)])}
const sums=[0,1,2].map(s=>Array.from({length:6},(_,t)=>rotate([2+t,10-2*t,t],s)));
const ps=[];for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
 let X=sums[i].filter(a=>sums[j].some(b=>a.join()===b.join()));
 if(!X.length)throw Error("pair empty");ps.push({pair:[i,j],sumMarginCounts:X});
}
if(sums[0].some(a=>sums[1].some(b=>a.join()===b.join())&&sums[2].some(b=>a.join()===b.join())))throw Error("triple");
let privateProjectionChecks=0;
for(let s=0;s<3;s++){
 let A=rotate([7,5,0],s),B=[7,5,0];
 for(let a=0;a<=12;a++)for(let b=0;b<=12-a;b++){
  let g=[a,b,12-a-b];
  let low=[];
  for(let r=0;r<3;r++){let l=0;for(let x=0;x<3;x++){
   let u=mod(2*(x+r),3),v=mod(2*(x-r),3);
   l=Math.max(l,12-A[u]-B[v]-g[x]);
  }low.push(l)}
  let ok=low.reduce((x,y)=>x+y,0)<=12;
  if(ok!==sums[s].some(h=>h.join()===g.join()))throw Error("projection formula");
  privateProjectionChecks++;
 }
}
let certChecks=0,binaryValid=0,PTable=Array.from({length:3},()=>Array(3));
function P(x,y){return (mod(x+y,3)===0?1:0)-(mod(x+y,3)===2?1:0)-1+(x===1?1:0)+(y===1?1:0)+2*(x===2?1:0)+2*(y===2?1:0)}
for(let x=0;x<3;x++)for(let y=0;y<3;y++){PTable[x][y]=P(x,y);if(P(x,y)<0)throw Error("negative")}
for(let g=0;g<3;g++)for(let A0=0;A0<3;A0++)for(let A1=0;A1<3;A1++)for(let A2=0;A2<3;A2++){
 let A=[A0,A1,A2],lhs=-3,rhs=0,ok=true;
 for(let i=0;i<3;i++){let x=mod(A[i]-i,3),y=mod(g-A[i],3);lhs+=x+y;rhs+=P(x,y);ok&&=x<=1&&y<=1;}
 if(lhs!==rhs||lhs<0)throw Error("certificate");certChecks++;if(ok)binaryValid++;
}
function star(p){
 const den=p*(p-1)*(2*p-1),low=(p-1)*(2*p-3),high=(p-1)*(2*p-1)+2,c=2*p*(p-1);
 let lbs=[];
 for(let s=0;s<p;s++){
  let L=Array(p).fill(0);
  for(let a=0;a<p;a++)for(let b=0;b<p;b++){
   let B=0;for(let lam=0;lam<p;lam++)B+=mod(lam*a+b,p)===mod(lam*s,p)?low:high;
   L[a]=Math.max(L[a],den-B);
  }
  if(L.some((v,a)=>v!==(a===s?c:0)))throw Error("lower");
  lbs.push(L);
 }
 let checks=0;
 for(let omit=0;omit<p;omit++){
  let g=Array(p).fill(c);g[omit]=den-(p-1)*c;
  for(let s=0;s<p;s++)if(s!==omit)for(let a=0;a<p;a++)for(let b=0;b<p;b++){
   let z=g[a];for(let lam=0;lam<p;lam++)z+=mod(lam*a+b,p)===mod(lam*s,p)?low:high;
   if(z<den)throw Error("star failure");checks++;
  }
 }
 if(p*c<=den)throw Error("full feasible");
 let weights=Array.from({length:p*p},(_,i)=>i+1),tot=weights.reduce((x,y)=>x+y,0),marg=Array.from({length:p+1},()=>Array(p).fill(0));
 for(let a=0;a<p;a++)for(let b=0;b<p;b++){
  let w=weights[a*p+b];marg[0][a]+=w;for(let lam=0;lam<p;lam++)marg[lam+1][mod(lam*a+b,p)]+=w;
 }
 for(let a=0;a<p;a++)for(let b=0;b<p;b++){
  let z=marg[0][a];for(let lam=0;lam<p;lam++)z+=marg[lam+1][mod(lam*a+b,p)];
  if(z-tot!==p*weights[a*p+b])throw Error("line law");
 }
 return {p,den,actualMatchNumerator:low,otherNumerator:high,forcedMissingNumerator:c,lowerBounds:lbs,properSubstars:p,localMassChecks:checks,fullLowerSum:p*c,actualCertificateSlackNumerator:p*p*low-(p-1)*den,lawReconstructionChecks:p*p};
}
let result={gf3Circuit:{normalVectors:T,circuits:circuits.map(s=>T.flatMap((_,i)=>(s>>i)&1?[i]:[])),sumMargins:sums,pairIntersections:ps,privateProjectionChecks,positiveAtomTable:PTable,certificatePhaseChecks:certChecks,binaryValidPhases:binaryValid,pseudoSlack:[-1,2]},sharpStars:[star(2),star(3),star(5)],status:"PASS"};
console.log(JSON.stringify(result,null,2));

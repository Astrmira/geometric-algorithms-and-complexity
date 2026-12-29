"use strict";
function ck(v,m){if(!v)throw Error(m)}
const D=1n<<32n,G=1n<<8n, // physical gamma = 2^-24
 Q=D*1024n, gd=512n,N=24;
function ab(x){return x<0n?-x:x}
function floorDiv(a,b){let q=a/b,r=a%b;return r<0n?q-1n:q}
function ceilLogRatio(A,B){let j=0;while(B*(1n<<BigInt(j))<A)j++;return j}
let P=[];
for(let i=0;i<N;i++){let t=BigInt(i-12)*(D>>10n),fiber=i===23?1:0,beta=fiber?D>>10n:0n,U=[0,1,-2,0,3,-1,0,10,-4,0,2,-12][i%12],Z=[0,1,-1,3,-2,0,4,-5,0,2,0,-2][(i*5)%12];
 let y=t/gd+beta+BigInt(U)*G,z=BigInt(Z)*G,L=y*y+z*z,l1=(ab(BigInt(U)*G)+ab(z))*D+L,j=ceilLogRatio(l1,G*D),key=[fiber,floorDiv(BigInt(U)*16n,1n).toString(),floorDiv(z*16n,G).toString(),floorDiv(L*16n,G*D).toString()].join('/');
 P.push({i,t,y,z,L,fiber,beta,U,Z,j,key})
}
let meanNum=P.reduce((s,p)=>s+(ab(BigInt(p.U)*G)+ab(p.z))*D+p.L,0n),meanDen=BigInt(N)*G*D,maxL=P.reduce((a,p)=>p.L>a?p.L:a,0n);ck(meanNum<=8n*meanDen&&maxL>=12n*G*D,'first moment small and genuine nonuniform square residual');
let C={directions:0,marginalGaps:0,trueWitnesses:0,physicalSigns:0,normalChecks:0,binOrderChecks:0,shallowTraces:0,shallowPairs:0,eligibilityChecks:0,markShareChecks:0,outlierHit:0,outlierMiss:0,equalBinCrossOffsets:0};
function classes(P){let m=new Map();for(let p of P){let k=p.j+'|'+p.key;if(!m.has(k))m.set(k,[]);m.get(k).push(p)}return [...m.values()]}
let cl=classes(P),pairs=new Set(),eligible=new Set(),L0=3,Q0=[];
for(let A of cl)for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)Q0.push(A[i].t+A[j].t);
Q0=[...new Set(Q0.map(String))].map(BigInt).sort((a,b)=>a<b?-1:a>b?1:0);let X=Q0.length?[Q0[0]-D,Q0.at(-1)+D,...Q0]:[0n];for(let i=1;i<Q0.length;i++)X.push((Q0[i]+Q0[i-1])/2n);
function add(A){for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)eligible.add(Math.min(A[i].i,A[j].i)+'/'+Math.max(A[i].i,A[j].i))}
for(let x of X)add(cl.flatMap(A=>[...A].sort((a,b)=>{let x1=ab(2n*a.t-x),x2=ab(2n*b.t-x);return x1<x2?-1:x1>x2?1:a.i-b.i}).slice(0,L0)));
add(cl.flatMap(A=>[...new Map([...A].sort((a,b)=>a.t<b.t?-1:a.t>b.t?1:a.i-b.i).slice(0,L0).concat([...A].sort((a,b)=>a.t>b.t?-1:a.t<b.t?1:a.i-b.i).slice(0,L0)).map(p=>[p.i,p])).values()]));
let masks=new Map();
for(let cc of [-4,-2,0,2,4])for(let dd of [-3,0,3])for(let ee of [-3,0,3])for(let t0 of P.filter((p,i)=>i%3===0)){
 let c=BigInt(cc)*Q/16n,d=BigInt(dd)*Q/16n,e=BigInt(ee)*Q/16n,b=-2n*c*t0.t/D-d/gd;C.directions++;
 let raw=P.map(p=>b*p.t*D+c*(p.t*p.t+p.L)+d*p.y*D+e*p.z*D),vals=[...raw].sort((a,b)=>a<b?-1:a>b?1:0),seen=new Set();
 for(let i=0;i<N-1;i++)if(vals[i]<vals[i+1]){
  let rawSum=vals[i]+vals[i+1],score=raw.map(v=>2n*v-rawSum);C.marginalGaps++;if(score.some((v,j)=>ab(v)*D<2n*Q*G*(D*D+P[j].t*P[j].t+P[j].L)))continue;
  let mask=score.reduce((a,v,j)=>v<0n?a|(1<<j):a,0);if(seen.has(mask))continue;seen.add(mask);
  // Actual affine sphere normal for numerator a+b t+c |p|²+d y+e z.
  let Ad=2n*Q*D*D,a=-rawSum,bA=b*2n*D*D,cA=c*2n*D*D,dA=d*2n*D*D,eA=e*2n*D*D,normal=[bA,dA,eA,cA-a],offset=cA+a;
  ck(normal.reduce((s,v)=>s+v*v,0n)<=4n*Ad*Ad,'bounded actual spatial normal');C.normalChecks++;
  for(let j=0;j<N;j++){let p=P[j],Ls=p.t*p.t+p.L,actual=normal[0]*2n*p.t*D+normal[1]*2n*p.y*D+normal[2]*2n*p.z*D+normal[3]*(Ls-D*D)+offset*(D*D+Ls);
   ck(actual===2n*score[j]*D*D,'literal actual spherical numerator');ck(ab(actual)*D>=2n*Ad*(Ls+D*D)*G,'physical margin');C.physicalSigns++}
  C.trueWitnesses++;if(mask>>(N-1)&1)C.outlierHit++;else C.outlierMiss++;
  let phi=P.map(p=>(b+d/gd)*p.t*D+c*p.t*p.t),k=score.filter(v=>v<0n).length;
  if(k<=L0){C.shallowTraces++;for(let A of cl)for(let p of A)if(score[p.i]<0n)for(let q of A)if(score[q.i]>0n){ck(phi[p.i]<phi[q.i],'common quadratic order for multi-offset bin');C.binOrderChecks++;if(p.U!==q.U||p.Z!==q.Z||p.L!==q.L)C.equalBinCrossOffsets++}
   for(let i=0;i<N;i++)if(score[i]<0n)for(let j=i+1;j<N;j++)if(score[j]<0n){let key=i+'/'+j;ck(eligible.has(key),'actual spherical shallow pair eligible');C.eligibilityChecks++;pairs.add(key)}
  }
  if(!masks.has(mask))masks.set(mask,k);
 }
}
for(let [mask,k] of masks)for(let r=1;r<=k;r++){let by=new Map();for(let p of P)if(mask>>p.i&1)by.set(p.j,(by.get(p.j)||0)+1);ck([...by].some(([j,c])=>64*c*c*2**j>=r*r),'mark threshold share actual physical trace');C.markShareChecks++}
C.shallowPairs=pairs.size;ck(C.trueWitnesses>0&&C.outlierHit>0&&C.outlierMiss>0&&C.binOrderChecks>0&&C.eligibilityChecks>0,'nonvacuous multi-offset physical controls');
let result={checks:C,stock:{labels:N,uniqueMasks:masks.size,classes:cl.length,firstMomentRatio:Number(meanNum)/Number(meanDen),maxSquareResidualRatio:Number(maxL)/Number(G*D),uniformConditionFails:maxL>G*D}};
if(typeof console!=='undefined')console.log(JSON.stringify(result,null,2));result;
"use strict";
const out={gridQueries:0,frameBanks:0,frameRankChecks:0,positiveFrameCertificates:0,fullDictionaryRanks:0,doubleLineKernelChecks:0,commonDenominatorChecks:0,shiftDisjointLabels:0,shiftScales:0};
function abs(x){return x<0n?-x:x;}
function gcd(a,b){a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r;}return a;}
function rank(M){
 M=M.map(row=>row.slice());let r=0;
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
function mons(K){const a=[];for(let d=0;d<=K;d++)for(let x=d;x>=0;x--)a.push([x,d-x]);return a;}
function evalMatrix(K,k,b,c){
 const J=BigInt(80*K),S=J*BigInt(k-1),T=S**BigInt(K),mon=mons(K),E=[];
 for(let i=0;i<=K;i++){
  const xx=J*BigInt(i), yy=BigInt(b*i+c*(k-1));
  E.push(mon.map(([a,d])=>xx**BigInt(a)*yy**BigInt(d)*S**BigInt(K-a-d)));
  E.push(mon.map(([a,d])=>d===0?0n:BigInt(d)*xx**BigInt(a)*yy**BigInt(d-1)*S**BigInt(K-a-d+1)));
  if(E[2*i][0]!==T||E[2*i+1][0]!==0n||E[2*i+1][2]!==T)throw Error("common denominator");
  if(E[2*i][1]*S!==T*xx||E[2*i][2]*S!==T*yy)throw Error("coordinate numerator");
  out.commonDenominatorChecks+=5;
 }
 return E;
}
function sqLineTimes(mon,b,c,J,p,q){
 const coeff=Array(mon.length).fill(0n), entries=[[0,1,J],[1,0,-BigInt(b)],[0,0,-BigInt(c)]];
 for(const [a,d,z] of entries)for(const [aa,dd,zz]of entries){
  const idx=mon.findIndex(([x,y])=>x===a+aa+p&&y===d+dd+q);
  if(idx<0)throw Error("degree");coeff[idx]+=z*zz;
 }
 return coeff;
}
function mul(E,A){return E.map(row=>A[0].map((_,j)=>row.reduce((s,v,i)=>s+v*A[i][j],0n)));}
function house(v){
 let s=v.reduce((a,b)=>a+b*b,0n);
 let A=v.map((x,i)=>Array.from({length:5},(_,j)=>(i===j?s:0n)-2n*x*v[j]));
 for(let a=0;a<5;a++)for(let b=0;b<5;b++){
  let dot=A.reduce((z,row)=>z+row[a]*row[b],0n);
  if(dot!==(a===b?s*s:0n))throw Error("orthogonal frame");
 }
 return A;
}
let state=1792341;
function rnd(n){state=(Math.imul(state,1664525)+1013904223)>>>0;return state%n;}
for(let K=2;K<=5;K++){
 const k=16, J=BigInt(80*K), mon=mons(K), Ebank=[];
 for(let bi=0;bi<=5*K;bi++)for(let ci=0;ci<=5*K;ci++){
  const b=5*K+bi,c=20*K+2*ci;const E=evalMatrix(K,k,b,c);out.gridQueries++;
  if(rank(E)!==2*K+1)throw Error("full dictionary rank");
  out.fullDictionaryRanks++;
  for(const [p,q]of mons(K-2)){
   const coeff=sqLineTimes(mon,b,c,J,p,q);
   for(const row of E){
    if(row.reduce((s,x,i)=>s+x*coeff[i],0n)!==0n)throw Error("double line kernel");
    out.doubleLineKernelChecks++;
   }
  }
  Ebank.push(E);
 }
 const frames=[];
 if(K===2)for(let omit=0;omit<mon.length;omit++){
  frames.push(mon.map((v,i)=>Array.from({length:5},(_,j)=>(i===(j<omit?j:j+1)?1n:0n))));
 }
 for(let b=0;b<20;b++){
  let v=mon.map(()=>BigInt(rnd(13)-6));if(v.every(x=>!x))v[0]=1n;
  frames.push(house(v));
 }
 for(const A of frames){
  out.frameBanks++;let found=false;
  for(const E of Ebank){
   const r=rank(mul(E,A));out.frameRankChecks++;
   if(r>5)throw Error("rank");
   if(r===5){found=true;break;}
  }
  if(!found)throw Error("no five-minor positive certificate");
  out.positiveFrameCertificates++;
 }
}
for(const k of [2,4,8,16,32,64,128,256,512,1024]){
 const M=1n<<BigInt(4*k),H=1n<<BigInt(7*k/2),sh=H/3n;
 if(H*(1n<<BigInt(k/2))!==M||sh*4n<H)throw Error("shift scale");
 if(sh<(1n<<BigInt(3*k+k/2-2)))throw Error("success exponent");
 out.shiftScales++;
 const b=3n,c=41n,seen=new Set();
 let trials=Number(sh>100n?100n:sh);
 for(let t=0;t<trials;t++)for(let i=0;i<k;i++)for(let e=-1;e<=1;e++){
  const j=b*BigInt(i)+c+3n*BigInt(t)+BigInt(e), key=i+","+j;
  if(seen.has(key))throw Error("overlap");seen.add(key);out.shiftDisjointLabels++;
 }
}
console.log(JSON.stringify(out,null,2));

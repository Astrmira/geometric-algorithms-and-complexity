"use strict";
let seed=2310321;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
let out={marginBanks:0,maximumChecks:0,tailChecks:0,momentIdentityChecks:0,signZeroLabels:0};
for(let b=0;b<500;b++){
 let Q=32+rnd(225),L=10+rnd(300),a=Array.from({length:L},()=>rnd(Q+1));
 if(b%7===0)a.fill(0);
 let hist=Array(Q+1).fill(0);for(let x of a)hist[x]++;
 out.signZeroLabels+=hist[0];
 let tail=Array(Q+2).fill(0);for(let j=Q;j>=0;j--)tail[j]=tail[j+1]+hist[j];
 let max=0n,maxAt=0n;
 for(let j=1;j<=Q;j++){let v=BigInt(j*j*tail[j]);if(v>max)max=v;if(hist[j]&&v>maxAt)maxAt=v;}
 if(max!==maxAt)throw Error("finite envelope maximum");
 out.maximumChecks++;
 let h=max+1n;
 for(let j=1;j<=Q;j++){
  if(BigInt(j*j*tail[j])>=h)throw Error("envelope tail");
  out.tailChecks++;
 }
 for(let beta=1;beta<=6;beta++){
  let direct=a.reduce((s,x)=>s+BigInt(x)**BigInt(beta),0n),integral=0n;
  for(let j=1;j<=Q;j++)integral+=BigInt(tail[j])*(BigInt(j)**BigInt(beta)-BigInt(j-1)**BigInt(beta));
  if(direct!==integral)throw Error("tail integral moment identity");
  out.momentIdentityChecks++;
 }
 out.marginBanks++;
}
console.log(JSON.stringify(out,null,2));

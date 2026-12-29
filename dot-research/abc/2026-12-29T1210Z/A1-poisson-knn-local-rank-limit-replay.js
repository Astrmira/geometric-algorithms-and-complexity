"use strict";
const assert=(b,m)=>{if(!b)throw Error(m)};
let out={rankInversionChecks:0,farLocalizationChecks:0,thresholdBracketChecks:0,simulatedLimit:[]};
function perm(a,f){if(a.length===0){f([]);return}for(let i=0;i<a.length;i++)perm(a.slice(0,i).concat(a.slice(i+1)),b=>f([a[i],...b]))}
for(let n=2;n<=7;n++){let orig=Array.from({length:n},(_,i)=>i);perm(orig,order=>{
 let pos=Array(n);order.forEach((j,i)=>pos[j]=i);
 for(let k=1;k<n;k++){
 let D=order.slice(0,k).filter(j=>j>=k).length,inside=order.filter(i=>i<k).reverse(),outside=order.filter(i=>i>=k),count=0;
 for(let m=0;m<Math.min(inside.length,outside.length);m++){if(pos[outside[m]]<pos[inside[m]])count++;else break}assert(D===count,"rank crossing characterization");out.rankInversionChecks++;
 for(let t=0;t<=n;t++){let A=order.slice(t).filter(i=>i<k).length,B=order.slice(0,t).filter(i=>i>=k).length;assert(D>=Math.min(A,B)&&D<=Math.max(A,B),"general threshold bracket");out.thresholdBracketChecks++}
 for(let lo=0;lo<k;lo++)for(let hi=k;hi<=n;hi++){
 let local=order.filter(i=>i>=lo&&i<hi),Dloc=local.slice(0,k-lo).filter(i=>i>=k).length,far=0;
 for(let i=0;i<k;i++)for(let j=k;j<n;j++)if((i<lo||j>=hi)&&pos[j]<pos[i])far++;
 assert(Dloc<=D&&D-Dloc<=2*far,"far inversion bound");if(far===0)assert(Dloc===D,"no far inversion exact");out.farLocalizationChecks++
 }
 }
})}
// Seeded floating checks of the limiting marked PPP model, separate from proofs.
// Old negative/positive points are independent exponential gaps, plus anchor 0.
// Noise variance 2a^2 for moving source; variance a^2 for fixed source.
let seed=24964167;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed+.5)/4294967296}function gauss(){return Math.sqrt(-2*Math.log(rnd()))*Math.cos(2*Math.PI*rnd())}
function Phi(x){let s=x<0?-1:1,z=Math.abs(x)/Math.sqrt(2),t=1/(1+.3275911*z);let erf=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-z*z);return .5*(1+s*erf)}
const phi=z=>Math.exp(-z*z/2)/Math.sqrt(2*Math.PI);
function pzero(sigma){let n=4800,lo=-12,hi=12,h=(hi-lo)/n,sum=0;for(let i=0;i<=n;i++){let z=lo+i*h,F=Phi(z),M=2*phi(z)+z*(2*F-1),v=Math.exp(-sigma*M)*(phi(z)+sigma*F*(1-F));sum+=v*(i===0||i===n?1:i%2?4:2)}return sum*h/3}
for(let source of [0,1])for(let a of [.03,.1,.3,1,2,4,8]){let sigma=a*Math.sqrt(1+source),L=16*sigma+30,N=5000,zero=0,sum=0,sq=0,totalPts=0;
for(let i=0;i<N;i++){let neg=[sigma*gauss()],pos=[];let x=0;while(true){x+=-Math.log(rnd());if(x>L)break;neg.push(-x+sigma*gauss())}x=0;while(true){x+=-Math.log(rnd());if(x>L)break;pos.push(x+sigma*gauss())}
neg.sort((a,b)=>b-a);pos.sort((a,b)=>a-b);let D=0;while(D<Math.min(neg.length,pos.length)&&pos[D]<neg[D])D++;
let A=neg.filter(y=>y>0).length,B=pos.filter(y=>y<=0).length;assert(D>=Math.min(A,B)&&D<=Math.max(A,B),"limit threshold check");if(D===0)zero++;sum+=D;sq+=D*D;totalPts+=neg.length+pos.length;
}
let mean=sum/N,zeroMean=zero/N,tail=(4*sigma*sigma+2*sigma*sigma/L)*Math.exp(-L*L/(4*sigma*sigma));
out.simulatedLimit.push({sourceMoves:!!source,a,sigma,L,trials:N,points:totalPts,zeroMean,zeroIntegral:pzero(sigma),zeroSE:Math.sqrt(zeroMean*(1-zeroMean)/N),meanD:mean,meanSE:Math.sqrt(Math.max(0,sq/N-mean*mean)/N),logTruncationExpectedFarInversionsUpper:Math.log(4*sigma*sigma+2*sigma*sigma/L)-L*L/(4*sigma*sigma),meanPerA:mean/a,largeALimit:Math.sqrt(1+source)/Math.sqrt(2*Math.PI)})
}
console.log(JSON.stringify(out,null,2));

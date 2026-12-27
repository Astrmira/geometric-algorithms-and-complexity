'use strict';
const k=6,M=1<<k,par=x=>{let p=0;for(;x;x&=x-1)p^=1;return p};
const law=Array.from({length:M},(_,x)=>x).filter(x=>par(x&15)===(((x>>4)&1)&((x>>5)&1)));
const moments=Array.from({length:M},(_,a)=>law.reduce((s,x)=>s+(par(a&x)?-1:1),0)),nonzero=moments.flatMap((v,a)=>a&&v?[{support:a,numerator:v}]:[]);
let good=0,bad=0,projectionChecks=0;const yNum=[];for(let T=0;T<M;T++){let sum=0;for(let A=T;A;A=(A-1)&T)sum+=Math.abs(moments[A]);yNum[T]=sum;if(sum<law.length){good++;for(let z=T;;z=(z-1)&T){if(!law.some(x=>(x&T)===z))throw Error("surjectivity");projectionChecks++;if(z===0)break}}else bad++}
let totalMass=0,badEvents=0;for(let c=0;c<3**k;c++){let v=c,T=0;for(let i=0;i<k;i++){if(v%3===0)T|=1<<i;v=Math.floor(v/3)}totalMass+=yNum[T];if(yNum[T]>=law.length)badEvents++}
if(totalMass!==8*law.length||badEvents!==5)throw Error("provider exact mass");const out={k,menu:law.length,nonzeroMoments:nonzero,goodSubsets:good,badSubsets:bad,projectionChecks,providerChoices:3**k,weightedMass:[totalMass,law.length*3**k],badEvents,allPass:true};if(typeof console!=="undefined")console.log(JSON.stringify(out,null,2));out;

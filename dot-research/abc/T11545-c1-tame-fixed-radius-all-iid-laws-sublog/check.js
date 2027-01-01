"use strict";
let assertions=0,split=0,ballTraces=0,runHits=0;
const assert=p=>{++assertions;if(!p)throw Error("failed")};
for(let k=1n;k<=400n;k++)for(let d=3n;d<=19n;d++)for(let u=1n;2n*u<d;u++){
const ke=(u*k+d-1n)/d,kf=ke,kb=((d-2n*u)*k+d-1n)/d;
assert(ke>0n&&kf>0n&&kb>0n);
assert(ke+kf+kb<=k+2n);assert((ke-1n)+(kf-1n)+(kb-1n)<k);split++;
}
// Two real rational line cells; repeated physical labels (at distinct-order ties).
const P=[];for(let x=-6;x<=6;x++){P.push([BigInt(x),0n,0n]);if(x%3===0)P.push(P.at(-1))}
for(let y=-5;y<=5;y++){P.push([8n,BigInt(y),1n]);if(y%2===0)P.push(P.at(-1))}
for(let x=-8n;x<=10n;x++)for(let y=-6n;y<=6n;y++)for(let z=-1n;z<=2n;z++)for(let rs=1n;rs<=70n;rs+=3n){
const flags=P.map(p=>(p[0]-x)**2n+(p[1]-y)**2n+(p[2]-z)**2n<rs);
const n=flags.filter(Boolean).length;let runs=0;for(let i=0;i<flags.length;i++)if(flags[i]&&(!i||!flags[i-1]))runs++;
assert(runs<=2);ballTraces++;
for(let k=1;k<=n;k++){
const stride=Math.ceil(k/2);assert(flags.some((f,i)=>f&&(i+1)%stride===0));assert(Math.floor(P.length/stride)<=2*P.length/k);runHits++;
}
}
process.stdout.write(JSON.stringify({assertions,split,ballTraces,runHits})+"\n");
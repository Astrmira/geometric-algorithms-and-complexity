"use strict";
let assertions=0,roundings=0,focals=0;
const assert=p=>{++assertions;if(!p)throw Error("failed")};
for(let k=1n;k<=500n;k++)for(let d=2n;d<=20n;d++)for(let u=1n;u<d;u++){
const kg=(u*k+d-1n)/d,kb=((d-u)*k+d-1n)/d;
assert(kg>0n&&kb>0n);assert(kg+kb<=k+1n);
assert((kg-1n)+(kb-1n)<k);roundings++;
}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
for(let q=2n;q<=40n;q++)for(let p=1n;p<q;p++){
const D=q*q+p*p,V=[q*q-p*p,2n*q*p];
assert(dot(V,V)===D*D);
for(let x=-3n;x<=3n;x++){
// Sphere center r*V (r=1) and inward normal -V, cylinder x along axis.
const C=[x*D,...V],normal=[0n,-V[0],-V[1]];
const F=C.map((v,i)=>v+normal[i]);assert(F[0]===x*D&&F[1]===0n&&F[2]===0n);
const diff=C.map((v,i)=>v-F[i]);assert(dot(diff,diff)===D*D);
const spheres=[0n,...V],S=spheres.map((v,i)=>v+normal[i]);assert(S.every(v=>v===0n));focals++;
}
}
process.stdout.write(JSON.stringify({assertions,roundings,focals})+"\n");
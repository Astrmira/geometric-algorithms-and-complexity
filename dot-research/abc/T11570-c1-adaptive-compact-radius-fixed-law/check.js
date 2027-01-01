"use strict";
let assertions=0,fibers=0,queries=0,spheres=0;
const assert=p=>{++assertions;if(!p)throw Error("failed")};
// Exact closed interval endpoint identities, including singletons and empty sentinels.
const banks=[[],[[0,0]],[[0,2]],[[1,2],[4,4]],[[0,0],[2,3],[5,6]],[[1,1],[3,3],[5,5]]];
for(let a=0;a<=4;a++)for(let d=1;d<=5;d++)for(const raw of banks){
const I=raw.map(([l,u])=>[a+d*l,a+d*u]),C=3,B=a+6*d;
const F=I.concat(Array.from({length:C-I.length},()=>[B+1,B+1]));
for(let r=a;r<=B;r++){
const actual=I.some(([l,u])=>l<=r&&r<=u)?1:0;
const by=F.reduce((s,[l,u])=>s+Number(l<=r)-Number(u<r),0);
assert(actual===by);queries++;
}
fibers++;
}
// On actual sphere center radius A, positive focal image nonempty exactly when r=A,
// with inward normal placing focal site at O. Check exact rational center vectors.
for(let a=1n;a<=8n;a++)for(let d=2n;d<=18n;d++)for(let u=1n;u<d;u++){
const Q=d*d+u*u,V=[d*d-u*u,2n*d*u,0n];
for(let r=1n;r<=10n;r++){
const C=V.map(x=>a*x),F=C.map((x,i)=>x-r*V[i]);
assert((F.every(x=>x===0n))===(a===r));
const p=F.map((x,i)=>x-C[i]);assert(p.reduce((s,x)=>s+x*x,0n)===r*r*Q*Q);spheres++;
}
}
process.stdout.write(JSON.stringify({assertions,fibers,queries,spheres})+"\n");
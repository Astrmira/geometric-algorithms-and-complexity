"use strict";
let assertions=0,banks=0,memberships=0,crossings=0;
const assert=p=>{++assertions;if(!p)throw Error("failed")};
const sq=(a,b)=>a.reduce((s,v,i)=>s+(v-b[i])**2n,0n);
// Rational grid anchors in ambient R3 represented with common integer scale.
// h=1/4, r variable, anchor gap h*r. Local data radius (1+2h)r=6 units.
for(let r of [1n,3n,9n,27n])for(let shape of [0,1]){
let C=[];for(let x=-4n;x<=4n;x++)for(let y=-4n;y<=4n;y++)for(let z=0n;z<=(shape?2n:0n);z++)C.push([x*r,y*r,z*r]);
for(let i=0;i<C.length;i++)for(let j=0;j<i;j++)assert(sq(C[i],C[j])>=r*r);
let P=[];for(let x=-8n;x<=8n;x++)for(let y=-8n;y<=8n;y+=2n)for(let z=-4n;z<=4n;z+=2n)P.push([x*r,y*r,z*r]);
let sum=0,dup=0;
for(const p of P){
let count=0;for(const c of C){const inside=sq(c,p)<=36n*r*r;if(inside)count++;
// test actual centers displaced by <=2 units, radius four units.
for(let u of [-2n,0n,2n]){const q=[c[0]+u*r,c[1],c[2]];if(sq(q,p)<16n*r*r){assert(inside);crossings++}}
}assert(count<=13**3);dup+=count;memberships+=count;
}
for(const c of C)sum+=P.filter(p=>sq(c,p)<=36n*r*r).length;
assert(sum===dup);assert(sum<=P.length*13**3);banks++;
}
process.stdout.write(JSON.stringify({assertions,banks,memberships,crossings})+"\n");
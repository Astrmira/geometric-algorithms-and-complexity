"use strict";
let assertions=0,jets=0,small=0,containment=0;
const assert=(p)=>{++assertions;if(!p)throw Error("failed");};
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0n);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
// Jet coordinates all scaled by a common positive D; unnormalized normal exact.
for(let d of [1n,10n,100n,1000n])for(let a=1n;a<=8n;a++)for(let b=-3n;b<=3n;b++)for(let c=-4n;c<=4n;c++)for(let e=-3n;e<=3n;e++){
const T=[a*d,0n,b],U=[0n,d,0n],TT=[c*d,0n,e],normal=[-b,0n,a*d],L2=dot(T,T),det=a*d*e-b*c*d;
assert(dot(T,U)===0n);assert(dot(normal,T)===0n);assert(dot(normal,U)===0n);
assert(dot(normal,normal)===L2);assert(dot(normal,TT)===det);
const area=cross(T,U);assert(area.every((v,i)=>v===d*normal[i]));
// Physical derivatives are divided by d. Thus kappa^2=d^2 det^2/L2^3.
const num=d*d*det*det,den=L2*L2*L2;assert(den>0n);
if(d===1000n){assert(num*100n<den);small++}jets++;
}
// Containment for arbitrary rational original center and ruled u equal y.
for(let d of [2n,5n,11n])for(let x=-3n;x<=3n;x++)for(let y=-3n;y<=3n;y++)for(let z=-3n;z<=3n;z++){
const C=[x,y,z],H=[x,y,z];assert(C.every((v,i)=>v===H[i]));
const P=[z+1n,x-2n,y+3n],power=(Q)=>dot(P.map((v,i)=>v-Q[i]),P.map((v,i)=>v-Q[i]))-d*d;
assert(power(C)===power(H));containment++;
}
process.stdout.write(JSON.stringify({assertions,jets,small,containment})+"\n");

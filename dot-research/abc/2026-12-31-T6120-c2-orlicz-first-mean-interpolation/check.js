"use strict";
const assert=(x,m="assertion")=>{if(!x)throw Error(m)},abs=a=>a<0n?-a:a;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function Q(n,d=1n){n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),cmp=(a,b)=>{let v=a[0]*b[1]-b[0]*a[1];return v<0n?-1:v>0n?1:0},sum=a=>a.reduce(add,Q(0)),str=a=>a[0]+"/"+a[1];
let out={banks:[],checks:0};
for(let a of [0,1,2,3])for(let J of [2,5,9,17,32]){
let w=Array.from({length:J},(_,j)=>BigInt(j+2)**BigInt(a)),E=Array.from({length:J},(_,j)=>1n<<BigInt(4*(j+1)+2)),T=sum(w.map(x=>Q(1,x))),p=w.map((v,j)=>div(Q(1,E[j]*v*v),T)),p0=sub(Q(1),sum(p));
assert(p0[0]>0n);let weighted=sum(p.map((x,j)=>mul(x,Q(E[j]*w[j]))));assert(cmp(weighted,Q(1))===0);
let beta=w.map(x=>div(Q(1,x),T));assert(cmp(sum(beta),Q(1))===0);let Pay=sum(p.map((x,j)=>div(mul(x,Q(E[j])),beta[j])));assert(cmp(Pay,T)===0);
for(let j=0;j<J;j++){assert(cmp(sq(beta[j]),div(mul(p[j],Q(E[j])),T))===0);out.checks++}
out.banks.push({a,J,T:str(T),approxT:Number(T[0])/Number(T[1]),baselineMass:str(p0),weightedNonbaselineMoment:str(weighted),optNonbaselinePayment:str(Pay)})}
let result=JSON.stringify(out,null,2);if(typeof console!=="undefined")console.log(result);return result;
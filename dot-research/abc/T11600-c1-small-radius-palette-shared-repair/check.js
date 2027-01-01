"use strict";
let assertions=0,cases=0,activation=0,overlap=0;
const assert=p=>{++assertions;if(!p)throw Error("failed")};
// Exact activation event with repeated pieces and same original labels.
for(let n=1;n<=5;n++){
const all=1<<n;
for(let D=0;D<all;D++)for(let C=0;C<all;C++){
let count=0,weighted=0n;for(let S=0;S<all;S++){
const have=(D&S)===D,none=(C&S)===0,actual=have&&none;
let pieceHave=true,pieceNone=true;
for(let i=0;i<n;i++){if(D>>i&1){for(let j=0;j<3;j++)if(!(S>>i&1))pieceHave=false}
if(C>>i&1){for(let j=0;j<2;j++)if(S>>i&1)pieceNone=false}}
assert(actual===(pieceHave&&pieceNone));activation++;
if(actual){count++;let z=0;for(let i=0;i<n;i++)if(S>>i&1)z++;weighted+=2n**BigInt(z)}
}
const pop=x=>x.toString(2).split("1").length-1;
if(D&C){assert(count===0&&weighted===0n);overlap++}
else{assert(count===2**(n-pop(D)-pop(C)));assert(weighted===2n**BigInt(pop(D))*3n**BigInt(n-pop(D)-pop(C)))}
cases++;
}
}
process.stdout.write(JSON.stringify({assertions,cases,activation,overlap})+"\n");
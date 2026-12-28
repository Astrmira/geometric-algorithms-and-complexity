"use strict";
// Independent direct factor-side labeling enumeration for the two-target mismatch interface.
let seed=20261228;function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0;}
const bit=(x,i)=>(x>>i)&1,par=x=>bit(x,0)^bit(x,1),xor=(a,b)=>a^b;
function evaluate(menus,signs){
 const n=menus.length;let J=[Infinity,Infinity],B=Infinity,checks=0,profiles=0;
 function local(i,y){if(i<n){for(const q of menus[i])local(i+1,[...y,q]);return;}profiles++;
 const mm=signs.reduce((s,b,j)=>s+Number((bit(y[j],1)^bit(y[(j+1)%n],0))!==b),0);B=Math.min(B,mm);
 // Enumerate independent real consistency-factor values, not inferred mismatch count.
 const ec=[];for(let f=0;f<1<<n;f++){let c=0;for(let j=0;j<n;j++){let u=bit(f,j),v=u^signs[j];c+=Number(u!==bit(y[j],1))+Number(v!==bit(y[(j+1)%n],0));}ec.push(c);}
 // Enumerate every ternary even chain factor by its two independent bits (left carry and d incidence).
 for(let z=0;z<1<<(2*n);z++){let c=0;for(let j=0;j<n;j++){const a=bit(z,2*j),d=bit(z,2*j+1),b=a^d;if(j===0)c+=a;else c+=Number((bit(z,2*j-2)^bit(z,2*j-1))!==a);c+=Number(d!==par(y[j]));if(j===n-1){for(let t=0;t<2;t++)for(const realCost of ec){const k=c+Number(b!==t)+realCost;J[t]=Math.min(J[t],k);checks++;}}}}
 }
 local(0,[]);if(Math.min(...J)!==B)throw Error("two-target identity");
 return {menus,signs,J,B,profiles,checks};
}
const out=[];for(let i=0;i<64;i++){const masks=Array.from({length:3},()=>1+rand()%15),menus=masks.map(k=>[0,1,2,3].filter(x=>bit(k,x))),signs=Array.from({length:3},()=>rand()%2);out.push(evaluate(menus,signs));}
for(let n of [3,5])out.push(evaluate(Array.from({length:n},()=>[1,2]),Array(n).fill(0)));
console.log(JSON.stringify(out));
'use strict';
// Exhaustive affine envelope classification inside exact 17 C6 patterns.
const K=new Set([0,3,6,9,12,15,18,24,30,33,36,39,48,51,57,60,63]),ev=Array.from({length:64},(_,i)=>i).filter(i=>i.toString(2).replace(/0/g,"").length%2===0);
function span(gs){let S=[0];for(const g of gs)S=S.concat(S.map(x=>x^g));return [...new Set(S)].sort((a,b)=>a-b)}
let spaces=[new Map([["0",[0]]])];for(let d=1;d<=5;d++){let nxt=new Map();for(const S of spaces[d-1].values())for(const x of ev)if(!S.includes(x)){let A=[...S,...S.map(y=>y^x)].sort((a,b)=>a-b);nxt.set(A.join(","),A)}spaces.push(nxt)}
const results=[];for(let d=0;d<=5;d++){const good=new Map();for(const S of spaces[d].values())for(const x of ev){const A=S.map(y=>y^x).sort((a,b)=>a-b);if(A.every(v=>K.has(v)))good.set(A.join(","),A)}results.push({dimension:d,linearSpaces:spaces[d].size,affineSubspacesInK:good.size,subspaces:d>=3?[...good.values()]:undefined})}
if(results[3].affineSubspacesInK!==2||results[4].affineSubspacesInK!==0||results[5].affineSubspacesInK!==0)throw Error("classification");const o={results,allPass:true};if(typeof console!=="undefined")console.log(JSON.stringify(o,null,2));o;

'use strict';
const rows=[[[0,1],[1,1],[2,1]],[[0,0],[1,0],[2,0]],[[3,0],[1,1],[2,1]],[[3,1],[1,0],[2,1]],[[0,1],[1,1],[2,0]],[[3,0],[4,0],[5,1]],[[0,0],[4,1],[5,1]],[[3,1],[4,0],[5,1]],[[3,1],[4,1],[5,0]],[[0,1],[4,1],[5,0]]];
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
function unsat(x){return rows.reduce((s,row)=>s+Number(!row.some(([v,b])=>((x>>v)&1)===b)),0)}
const old=unsat(0),hist=Array.from({length:7},()=>({n:0,gain:0}));let num=0n,exact=[];
for(let x=0;x<64;x++){const k=pop(x),g=old-unsat(x);hist[k].n++;hist[k].gain+=g;num+=BigInt(g)*5n**BigInt(k);if(unsat(x)===0)exact.push(x)}
const den=6n**6n;if(num*36n!==den*5n)throw Error("expectation");
const singles=Array.from({length:6},(_,i)=>old-unsat(1<<i));if(singles.some(g=>g>0)||old-unsat(63)!==0)throw Error("not strict");
const out={rows,oldDefect:old,singletonGains:singles,fullComplementGain:old-unsat(63),all64Subsets:hist,exactWords:exact,expectedNumerator:String(num),denominator:String(den),equalsFiveThirtySixth:true,allPass:true};if(typeof console!=="undefined")console.log(JSON.stringify(out,null,2));out;

'use strict';
// Actual N45 full odd-chart restriction ranks (not synchronized-only simplification).
const rows=[];for(let c=0;c<3;c++){for(let i=0;i<3;i++)rows.push([9*c+3*i,9*c+3*i+1,9*c+3*i+2]);for(let j=0;j<3;j++)rows.push([9*c+j,9*c+j+3,9*c+j+6])}for(let j=0;j<9;j++)for(let c=0;c<3;c++)rows.push([9*c+j,27+2*j,28+2*j]);
const masks=Array(45).fill(0n);for(let s=0;s<16;s++){const u=s&1,v=(s>>1)&1,w=(s>>2)&1,z=(s>>3)&1,g=[u,v,1^u^v,w,z,1^w^z,1^u^w,1^v^z,1^u^v^w^z];for(let f=0;f<512;f++){const x=g.concat(g,g);for(let j=0;j<9;j++){const y=(f>>j)&1;x.push(y,1^g[j]^y)}const b=1n<<BigInt(512*s+f);for(let r=0;r<45;r++){const a=rows[r].reduce((s,v)=>s+x[v],0);if(a%2!==1)throw Error("odd");if(a===3)masks[r]|=b}}}
function rank(xs){const B=new Map();for(let x of xs)while(x){const k=x.toString(2).length-1;if(!B.has(k)){B.set(k,x);break}x^=B.get(k)}return B.size}
const ranks=masks.map(a=>rank(masks.map(b=>a&b))),minimum=Math.min(...ranks);if(minimum<7)throw Error("full rank bound");
const o={physicalN:45,oddChartDimension:13,all8192Points:true,fullDefectSpanRank:rank(masks),restrictionRanks:ranks,minimum,maximum:Math.max(...ranks),lowerBound:7,allPass:true};if(typeof console!=="undefined")console.log(JSON.stringify(o,null,2));o;

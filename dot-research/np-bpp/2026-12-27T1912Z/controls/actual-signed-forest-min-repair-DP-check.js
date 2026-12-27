'use strict';
// True regional min-repair cost on complete binary implication tree; 5 signed provider demands.
const n=7,clauses=[[0,1,2],[1,3,4],[2,5,6]],pins=[[0,1],[3,0],[4,0],[5,0],[6,0]];
function brute(mask){let best=99;for(let x=0;x<1<<n;x++){const bit=v=>(x>>v)&1;let c=clauses.reduce((s,[a,b,d])=>s+Number(bit(a)&&!bit(b)&&!bit(d)),0);pins.forEach(([v,b],i)=>{if((mask>>i)&1)c+=Number(bit(v)!==b)});best=Math.min(best,c)}return best}
function dp(mask){const unary=Array.from({length:n},()=>[0,0]);pins.forEach(([v,b],i)=>{if((mask>>i)&1)unary[v][1-b]++});function visit(v){let A=unary[v].slice();if(v<3){const b=visit(2*v+1),c=visit(2*v+2);for(let p=0;p<2;p++){let z=99;for(let i=0;i<2;i++)for(let j=0;j<2;j++)z=Math.min(z,b[i]+c[j]+Number(p&&!i&&!j));A[p]+=z}}return A}return Math.min(...visit(0))}
let mass={},sum=0n;
for(let a=0;a<32;a++){const v=dp(a);if(v!==brute(a))throw Error("DP mismatch");let k=0;for(let x=a;x;x&=x-1)k++;const w=2n**BigInt(k)*3n**BigInt(5-k);mass[v]=(mass[v]??0n)+w;sum+=BigInt(v)*w}if(sum!==32n)throw Error("unexpected mass");
const o={all32PinSubsets:true,truthWordsPerSubset:128,costDistributionNumerators:Object.fromEntries(Object.entries(mass).map(([k,v])=>[k,String(v)])),denominator:String(5n**5n),expectedCostNumerator:String(sum),allPass:true};if(typeof console!=="undefined")console.log(JSON.stringify(o,null,2));o;

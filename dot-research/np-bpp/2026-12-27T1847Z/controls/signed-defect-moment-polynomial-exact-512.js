'use strict';
// Fixed balanced exact5 n9, m15, singleton activation p=1/2.
const rows=[[[0,1],[1,1],[2,1]],[[3,0],[4,0],[5,0]],[[6,0],[7,0],[8,0]],[[0,0],[3,1],[6,1]],[[1,0],[4,1],[7,1]],[[2,0],[5,1],[8,1]],[[0,0],[4,1],[8,1]],[[1,0],[5,1],[6,1]],[[2,0],[3,1],[7,1]],[[3,0],[0,1],[6,1]],[[4,0],[1,1],[7,1]],[[5,0],[2,1],[8,1]],[[6,0],[0,1],[3,1]],[[7,0],[1,1],[4,1]],[[8,0],[2,1],[5,1]]];
function D(x){return rows.reduce((s,row)=>s+Number(!row.some(([v,b])=>((x>>v)&1)===b)),0)}
const hist=Array(16).fill(0),mom=Array(6).fill(0n);let E=0n;for(let x=0;x<512;x++){const d=D(x);hist[d]++;for(let j=0;j<6;j++)mom[j]+=BigInt(d)**BigInt(j);let P=1n;for(let j=1;j<=5;j++)P*=BigInt(j-d);if(d>0&&P>0n)throw Error("bad sign");E+=P}
if(E<=0n||D(0)!==1)throw Error("wrong expectation");
const P=d=>{let z=1n;for(let j=1;j<=5;j++)z*=BigInt(j-d);return z};let prefix=0,branches=[];for(let i=0;i<9;i++){const mask=(1<<(i+1))-1,pair=[0n,0n];for(let x=0;x<512;x++)if((x&((1<<i)-1))===prefix)pair[(x>>i)&1]+=P(D(x));const b=pair[1]>pair[0]?1:0;prefix|=b<<i;branches.push({bit:i,branchSums:pair.map(String),denominator:1<<(8-i),chosen:b})}if(D(prefix)!==0)throw Error("CE failed");
const o={CE:{word:prefix,bits:Array.from({length:9},(_,i)=>(prefix>>i)&1),defect:D(prefix),branches},histogram:hist,meanNumerator:String(mom[1]),meanDenominator:512,momentNumerators:mom.map(String),polynomialExpectationNumerator:String(E),polynomialExpectationDenominator:512,all512Words:true,allBadIntegerSigns:true,allPass:true};if(typeof console!=="undefined")console.log(JSON.stringify(o,null,2));o;

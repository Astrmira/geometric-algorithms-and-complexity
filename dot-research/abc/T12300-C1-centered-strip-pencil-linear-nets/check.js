"use strict";
let counts={banks:0,queries:0,labelChecks:0,heavySplits:0,zeroTies:0};
const sgn=x=>x<0?-1:x>0?1:0;
function run(raw){
 counts.banks++;
 const rows=raw.map(([a,b],i)=>a<0?{a:-a,b:-b,i}:{a,b,i});
 const nc=rows.filter(x=>x.a>0).sort((x,y)=>sgn(y.b*x.a-x.b*y.a)||x.i-y.i);
 const con=rows.filter(x=>x.a===0);
 for(let d=1;d<=5;d++)for(let num=-12;num<=12;num++){
  let left=nc.filter(x=>x.a*num+x.b*d>=0);let right=nc.filter(x=>x.a*num+x.b*d<0);
  if(left.length!==nc.slice(0,left.length).length||left.some((x,j)=>x!==nc[j]))throw Error("prefix");
  if(right.some((x,j)=>x!==nc[left.length+j]))throw Error("suffix");
  counts.zeroTies+=nc.filter(x=>x.a*num+x.b*d===0).length;
  for(let w=-1;w<=40;w++)for(let close of [false,true]){
   counts.queries++;
   let cmp=v=>close?v<=w:v<w;
   let L=left.filter(x=>cmp(x.a*num+x.b*d)).map(x=>x.i);
   let R=right.filter(x=>cmp(-x.a*num-x.b*d)).map(x=>x.i);
   let C=con.filter(x=>cmp(Math.abs(x.b*d))).map(x=>x.i);
   let got=[...L,...R,...C];
   if(new Set(got).size!==got.length)throw Error("non-disjoint");
   let phys=raw.map(([a,b],i)=>({v:Math.abs(a*num+b*d),i})).filter(x=>cmp(x.v)).map(x=>x.i);
   if(got.sort((a,b)=>a-b).join()!==phys.join())throw Error("trace");
   counts.labelChecks+=raw.length;
   for(let k=1;k<=phys.length;k++){
    if(Math.max(L.length,R.length,C.length)<Math.ceil(k/3))throw Error("threshold");
    counts.heavySplits++;
   }
  }
 }
}
run([[1,0],[-2,0],[0,0],[0,-1],[0,1],[3,-3],[-4,4],[1,3],[0,5]]);
run([[0,0],[0,0],[0,0],[0,0]]);
run([[1,1],[-1,-1],[2,2],[3,3],[4,4]]);
let seed=78641;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
for(let i=0;i<35;i++)run(Array.from({length:4+rnd(11)},()=>[rnd(13)-6,rnd(19)-9]));
console.log(JSON.stringify(counts,null,2));

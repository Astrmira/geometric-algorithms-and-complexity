'use strict';
// Actual masked Fano NAE: 7 base bits, 7 phase bits, 21 private p=x xor t, 98 proper OR3 rows.
const lines=[];for(let a=1;a<=7;a++)for(let b=a+1;b<=7;b++){const r=[a-1,b-1,(a^b)-1].sort((x,y)=>x-y);if(!lines.some(z=>z.join(",")===r.join(",")))lines.push(r)}
function rank(xs){let B=new Map;for(let x of xs)while(x){const k=31-Math.clz32(x);if(!B.has(k)){B.set(k,x);break}x^=B.get(k)}return B.size}
function test(flip){let rows=[],ports=[],normals=[],next=14;for(let j=0;j<7;j++){const P=[];for(const u of lines[j]){const v=next++;P.push(v);for(let z=0;z<8;z++)if(((z&1)^((z>>1)&1)^((z>>2)&1))===1)rows.push([[u,1-(z&1)],[7+j,1-((z>>1)&1)],[v,1-((z>>2)&1)]])}
 ports.push(P);const signs=[flip&&j===0?0:1,1,1];rows.push(P.map((v,i)=>[v,signs[i]]),P.map((v,i)=>[v,1-signs[i]]));for(let a=0;a<3;a++)for(let b=a+1;b<3;b++)normals.push((1<<lines[j][a])^(1<<lines[j][b]))
 }
 if(next!==35||rows.length!==98||new Set(normals).size!==21||rank(normals)!==6)throw Error("graphic normal recovery");const all=[];for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)all.push((1<<i)^(1<<j));if(all.some(a=>!normals.includes(a)))throw Error("not K7");
 let best=99,bestX=null,hist={};for(let x=0;x<128;x++){let d=0;for(let j=0;j<7;j++){const bits=lines[j].map((u,k)=>((x>>u)&1)^(flip&&j===0&&k===0?1:0));d+=Number(bits.every(a=>a===bits[0]))}hist[d]=(hist[d]||0)+1;if(d<best){best=d;bestX=x}}
 const x=Array.from({length:14},(_,i)=>i<7?(bestX>>i)&1:(i%2));for(let j=0;j<7;j++)for(const u of lines[j])x.push(x[u]^x[7+j]);const bad=rows.flatMap((r,i)=>r.some(([v,b])=>x[v]===b)?[]:[i]);if(bad.length!==best||best!==Number(!flip))throw Error("physical upper");
 return {signedYES:flip,actualVariables:next,actualOR3Rows:rows.length,XORBlocks:21,NAEPairs:7,distinctProjectedEdgeNormals:21,projectedRank:6,recoveredGraph:"K7",semanticWords:128,optimumLowerFromXORProjection:best,physicalBackfillBad:bad.length,allPass:true}
}
const o=[test(false),test(true)];if(typeof console!=="undefined")console.log(JSON.stringify(o,null,2));o;

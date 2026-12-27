'use strict';
// True connected two masked Fano modules with two disjoint XOR supports for shared s=0.
const lines=[];for(let a=1;a<=7;a++)for(let b=a+1;b<=7;b++){const r=[a-1,b-1,(a^b)-1].sort((u,v)=>u-v);if(!lines.some(z=>z.join(",")===r.join(",")))lines.push(r)}
let n=1,rows=[],blocks=[],moduleRows=[],moduleBlocks=[],shared=[];function xor(vs){const first=rows.length;for(let z=0;z<8;z++)if(((z&1)^((z>>1)&1)^((z>>2)&1)))rows.push(vs.map((v,i)=>[v,1-((z>>i)&1)]));blocks.push({vs,ids:[first,first+1,first+2,first+3]});return blocks.length-1}
for(let p=0;p<2;p++){const[a,b,c,d]=[n++,n++,n++,n++];shared.push([xor([0,a,b]),xor([a,c,d]),xor([b,c,d])])}
const x0=Array(n).fill(0),x1=Array(n).fill(0);x1[0]=1;
const red=lines[0];for(let m=0;m<2;m++){const start=rows.length,startB=blocks.length,xb=Array.from({length:7},()=>n++),t=Array.from({length:7},()=>n++);for(const v of xb){x0[v]=+red.includes(xb.indexOf(v));x1[v]=x0[v]}for(const v of t){x0[v]=0;x1[v]=0}
 for(let j=0;j<7;j++){const p=[];for(let k=0;k<3;k++){const u=xb[lines[j][k]],v=n++;if(j===0&&k===0){const h=n++;xor([u,t[j],h]);xor([h,0,v]);x0[h]=x0[u];x1[h]=x1[u];x0[v]=x0[h];x1[v]=x1[h]^1}else{xor([u,t[j],v]);x0[v]=x0[u];x1[v]=x1[u]}p.push(v)}rows.push(p.map(v=>[v,1]),p.map(v=>[v,0]))}
 moduleRows.push(Array.from({length:rows.length-start},(_,i)=>start+i));moduleBlocks.push(Array.from({length:blocks.length-startB},(_,i)=>startB+i))
}
if(n!==81||rows.length!==228||blocks.length!==50)throw Error("counts");const rank=(xs)=>{const B=new Map();for(let x of xs)while(x){const k=x.toString(2).length-1;if(!B.has(k)){B.set(k,x);break}x^=B.get(k)}return B.size};const eq=blocks.map(b=>b.vs.reduce((s,v)=>s^(1n<<BigInt(v)),0n));if(rank(eq)!==49||shared.some(a=>a.reduce((s,j)=>s^eq[j],0n)!==1n))throw Error("shared basis");
const cost=x=>rows.reduce((s,r)=>s+Number(!r.some(([v,b])=>x[v]===b)),0),upper=[cost(x0),cost(x1)];if(upper.some(x=>x!==2))throw Error("upper");
const coreMin=[];for(let s=0;s<2;s++){let opt=99;for(let w=0;w<128;w++){let d=0;for(let j=0;j<7;j++){const a=lines[j].map((v,k)=>((w>>v)&1)^(s&&j===0&&k===0?1:0));d+=Number(a.every(x=>x===a[0]))}opt=Math.min(opt,d)}coreMin.push(opt)}
const pathMin=[];for(let s=0;s<2;s++){let opt=99;for(let w=0;w<16;w++){const a=w&1,b=(w>>1)&1,c=(w>>2)&1,d=(w>>3)&1;opt=Math.min(opt,(s^a^b)+(a^c^d)+(b^c^d))}pathMin.push(opt)}if(coreMin[0]!==1||coreMin[1]!==0||pathMin[0]!==0||pathMin[1]!==1)throw Error("lower");
const supports=moduleRows.map((r,i)=>r.concat(shared[i].flatMap(j=>blocks[j].ids))),overlap=supports[0].filter(j=>supports[1].includes(j));if(overlap.length)throw Error("not disjoint");const fixedSupports=moduleRows.map(r=>r.concat(shared[0].flatMap(j=>blocks[j].ids)));const fixedOverlap=fixedSupports[0].filter(j=>fixedSupports[1].includes(j)).length;
const o={actualVariables:n,actualRows:rows.length,actualXORBlocks:blocks.length,hardRank:rank(eq),sharedPathMinByS:pathMin,semanticModuleMinByS:coreMin,truePhysicalUpperByS:upper,disjointSupports:supports.map(x=>x.length),disjointOverlap:overlap.length,fixedSharedSupportOverlap:fixedOverlap,exactPhysicalOptimum:2,allPass:true};if(typeof console!=="undefined")console.log(JSON.stringify(o,null,2));o;

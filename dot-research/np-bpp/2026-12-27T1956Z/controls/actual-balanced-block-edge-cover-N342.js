'use strict';
// Actual block reserve/edge-cover carrier on K3,3 with L=3.
const h=6,L=3,E=[];for(let u=0;u<3;u++)for(let v=3;v<6;v++)E.push([u,v]);const M=E.length,ML=M*L;
let n=0,blocks=E.map(()=>Array.from({length:L},()=>n++)),p=E.map(()=>Array.from({length:L},()=>n++)),rows=[],badIDs=[],old1IDs=[],couplingIDs=[];
for(let e=0;e<M;e++){const x=blocks[e];for(let i=0;i<L;i++){old1IDs.push(rows.length);rows.push([[x[i],0],[x[(i+1)%L],1],[p[e][i],1]])}for(let i=0;i<L;i+=3){badIDs.push(rows.length);rows.push(x.slice(i,i+3).map(v=>[v,1]))}}
for(let v=0;v<h;v++){const r=E.flatMap(([a,b],e)=>v===a?[[blocks[e][0],0]]:v===b?[[blocks[e][1],0]]:[]);if(r.length!==3)throw Error("degree");couplingIDs.push(rows.length);rows.push(r)}
const deg=Array.from({length:n},()=>[0,0]);for(const r of rows)for(const[v,b]of r)deg[v][b]++;const fresh=[];for(let v=0;v<deg.length;v++){const[a,b]=deg[v];if(a>3||b>2)throw Error("sign");for(let s=0;s<2;s++){const cap=s?2:3;for(let i=deg[v][s];i<cap;i++){const g=n++,h=n++;fresh.push(g,h);rows.push([[v,s],[g,0],[h,0]])}}}
if(fresh.length!==2*(6*ML-3*h))throw Error("pad");for(let j=0;j<fresh.length;j+=3){const[a,b,c]=fresh.slice(j,j+3);rows.push([[a,1],[b,1],[c,0]],[[a,0],[b,1],[c,1]],[[a,1],[b,0],[c,0]],[[a,0],[b,0],[c,1]])}
const fd=Array.from({length:n},()=>[0,0]);for(const r of rows)for(const[v,b]of r)fd[v][b]++;if(n!==14*ML-6*h||rows.length!==70*ML/3-10*h||fd.some(([a,b])=>a!==3||b!==2))throw Error("not balanced");
const D=x=>rows.reduce((s,r)=>s+Number(!r.some(([v,b])=>x[v]===b)),0),old=Array(n).fill(0);if(D(old)!==badIDs.length)throw Error("incumbent");
for(const block of blocks)for(const v of block){const x=old.slice();x[v]=1;if(!old1IDs.some(j=>!rows[j].some(([u,b])=>x[u]===b)))throw Error("singleton safe")}
let min=99,cover=null;for(let s=0;s<1<<M;s++){if(Array.from({length:h},(_,v)=>E.some((e,i)=>e.includes(v)&&(s&(1<<i)))).every(Boolean)){let k=0;for(let t=s;t;t&=t-1)k++;if(k<min){min=k;cover=s}}}
const x=old.slice();for(let e=0;e<M;e++)if(!(cover&(1<<e)))for(const v of blocks[e])x[v]=1;
const badIds=rows.flatMap((r,j)=>r.some(([v,b])=>x[v]===b)?[]:[j]);if(min!==3||badIds.length!==3||badIds.some(j=>!badIDs.includes(j)))throw Error("not actual protected gain");
const o={h,M,L,actualVariables:n,actualRows:rows.length,balancedExact5:true,initialBad:badIDs.length,singletonSafeRootsExhausted:true,edgeCoverSize:min,markedBlocks:M-min,actualBadAfter:badIds.length,allPreviouslyGoodPreserved:true,allPass:true};if(typeof console!=="undefined")console.log(JSON.stringify(o,null,2));o;

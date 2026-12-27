'use strict';
// Strict fixed graphic-chart Whitney twist: preserve all labeled cut vectors and NAE truth, gain full SDR.
const F=[];for(const[a,b,c]of[[2,3,4],[5,6,7]]){for(const s of [[1,1,1],[1,1,0],[1,0,1]])F.push({v:[0,a,b],s});F.push({v:[b,1,c],s:[1,1,1]})}
const twist=v=>v===0?1:v===1?0:v,G=F.map((f,i)=>({v:i<4?f.v:f.v.map(twist),s:f.s}));function matching(F){const own=Array(8).fill(-1);function aug(f,seen){for(const v of F[f].v)if(!seen[v]){seen[v]=1;if(own[v]<0||aug(own[v],seen)){own[v]=f;return true}}return false}let n=0;for(let f=0;f<F.length;f++)if(aug(f,Array(8).fill(0)))n++;return n}
const edges=[];for(const[a,b,c]of[[2,3,4],[5,6,7]])for(const e of [[0,a],[0,b],[a,b],[b,1],[b,c],[1,c]])edges.push(e);
const ne=edges.map((e,i)=>i<6?e:e.map(twist)),truth=(F,x)=>F.every(f=>{const b=f.v.map((v,i)=>+(x[v]===f.s[i]));return b.some(a=>a!==b[0])}),cut=(E,x)=>E.reduce((s,[u,v],i)=>s|((x[u]^x[v])<<i),0);let oldSat=0,newSat=0;const S=new Set(),T=new Set();
for(let w=0;w<256;w++){const x=Array.from({length:8},(_,i)=>(w>>i)&1),y=x.slice(),delta=x[0]^x[1];for(const v of[5,6,7])y[v]^=delta;if(cut(edges,x)!==cut(ne,y)||truth(F,x)!==truth(G,y))throw Error("not same labeled chart");S.add(cut(edges,x));T.add(cut(ne,y));oldSat+=+truth(F,x);newSat+=+truth(G,y)}
const a=matching(F),b=matching(G);if(a!==7||b!==8||oldSat!==newSat||S.size!==128||T.size!==128)throw Error("strict SDR");
const o={actualLatentVertices:8,actualNAEFactors:8,physicalComplementaryRows:16,all256Assignments:true,labeledCutWords:S.size,originalSDR:a,twistedSDR:b,originalSatisfyingWords:oldSat,twistedSatisfyingWords:newSat,allPass:true};if(typeof console!=="undefined")console.log(JSON.stringify(o,null,2));o;

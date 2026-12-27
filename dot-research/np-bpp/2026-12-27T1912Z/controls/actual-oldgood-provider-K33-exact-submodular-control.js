'use strict';
// Strict actual balanced exact5 small H=K3,3 carrier for oldgood fixed-provider true min cost.
const n=6,U=[0,1,2],edges=[];for(let i=0;i<3;i++)for(let j=3;j<6;j++)edges.push([i,j]);const m=edges.length,N=n+m;
const bad=edges.map(([u,v],e)=>[[u,1],[v,1],[n+e,1]]);
const stubs=[];for(let v=0;v<n;v++)for(let j=0;j<2;j++)stubs.push({v,b:0,provider:j===0});
for(let e=0;e<m;e++)for(let j=0;j<4;j++)stubs.push({v:n+e,b:j===3?1:0,provider:j===0||(e===0&&j===1)});
const prov=stubs.filter(s=>s.provider),remain=stubs.filter(s=>!s.provider),R=prov.map(s=>[[s.v,s.b]]);
// Deterministic fill, reserve at least one true nonprovider when U root is flipped.
const target=Array(N).fill(0);for(const u of U)target[u]=1;
function fill(j){if(j===R.length)return true;for(let a=0;a<remain.length;a++)if(remain[a]&&remain[a].v!==R[j][0][0]){let A=remain[a];remain[a]=null;for(let b=0;b<remain.length;b++)if(remain[b]&&remain[b].v!==R[j][0][0]&&remain[b].v!==A.v){let B=remain[b],row=[R[j][0],[A.v,A.b],[B.v,B.b]];if(!row.some(([v,s])=>target[v]===s))continue;remain[b]=null;R[j]=row;if(fill(j+1))return true;R[j]=[row[0]];remain[b]=B}remain[a]=A}return false}
if(!fill(0))throw Error("fill failed");const rows=bad.concat(R),deg=Array.from({length:N},()=>[0,0]);for(const r of rows)for(const[v,b]of r)deg[v][b]++;
if(N!==15||rows.length!==25||deg.some(([a,b])=>a+b!==5||Math.min(a,b)!==2)||rows.some(r=>!r.some(([v,b])=>target[v]===b)))throw Error("not balanced/exact");
let best=99,bestChoice=null,hist={},costTable=[];for(let k=0;k<3**m;k++){let t=k,c=Array(N).fill(0),choice=[];for(let e=0;e<m;e++){const opt=t%3;t=Math.floor(t/3);const v=opt===0?edges[e][0]:opt===1?n+e:edges[e][1];choice.push(v);c[v]++}
 let cost=0;for(let v=0;v<N;v++){const neg=prov.filter(s=>s.v===v).length;cost+=Math.min(c[v],neg)}
 costTable.push(cost);hist[cost]=(hist[cost]||0)+1;if(cost<best){best=cost;bestChoice=choice}}
if(best!==3)throw Error("wrong minimum");let submodChecks=0,strict=0;for(let i=0;i<m;i++)for(let j=i+1;j<m;j++){const a=3**i,b=3**j;for(let k=0;k<3**m;k++)if(Math.floor(k/a)%3<2&&Math.floor(k/b)%3<2){const lhs=costTable[k]+costTable[k+a+b],rhs=costTable[k+a]+costTable[k+b];if(lhs>rhs)throw Error("not submodular");submodChecks++;if(lhs<rhs)strict++}}
const out={submodChecks,strictSubmodChecks:strict,N,rows:rows.length,goodRows:R.length,badRows:m,providerChoices:3**m,exactFixedProviderCost:best,trueTargetD0:true,bestChoice,hist,allPass:true};if(typeof console!=="undefined")console.log(JSON.stringify(out,null,2));out;

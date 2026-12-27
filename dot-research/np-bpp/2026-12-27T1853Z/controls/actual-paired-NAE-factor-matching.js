'use strict';
// Actual complementary NAE pairs plus one external OR3 occurrence per edge variable.
function control(name,h,E,groups,exhaustive){
 const n=E.length,actual=Array.from({length:h},()=>[]);for(let e=0;e<n;e++)for(const v of E[e])actual[v].push(e);
 if(actual.some(r=>r.length!==3)||groups.flat().length!==n||new Set(groups.flat()).size!==n)throw Error("not cubic/partition");
 const factors=actual.concat(groups),edgeOwner=Array(n).fill(-1);function augment(v,seen){for(const e of factors[v])if(!seen[e]){seen[e]=1;if(edgeOwner[e]<0||augment(edgeOwner[e],seen)){edgeOwner[e]=v;return true}}return false}
 for(let v=0;v<n;v++)if(!augment(v,Array(n).fill(0)))throw Error("Hall fail");
 const owned=Array(n);for(let e=0;e<n;e++)owned[edgeOwner[e]]=e;if(owned.some(x=>x===undefined))throw Error("not PM");
 const to=Array.from({length:h},(_,v)=>E[owned[v]].find(w=>w!==v));const indeg=Array(h).fill(0);for(const w of to)indeg[w]++;
 const leaves=[];for(let v=0;v<h;v++)if(!indeg[v])leaves.push(v);for(let i=0;i<leaves.length;i++)if(!--indeg[to[leaves[i]]])leaves.push(to[leaves[i]]);
 const cycle=Array.from({length:h},(_,v)=>v).filter(v=>indeg[v]>0);
 function solve(sign){const x=Array(n).fill(-1);for(let j=0;j<groups.length;j++){const e=owned[h+j];x[e]=sign[h+j][groups[j].indexOf(e)]}
 const lit=(v,e)=>Number(x[e]===sign[v][actual[v].indexOf(e)]);
 for(const v of leaves){const e=owned[v],other=actual[v].filter(y=>y!==e);if(other.some(y=>x[y]<0))throw Error("unassigned leaf");const a=lit(v,other[0]),b=lit(v,other[1]),p=sign[v][actual[v].indexOf(e)];x[e]=a===b?(a?1-p:p):p}
 for(const v of cycle){const e=owned[v],other=actual[v].find(y=>y!==e&&x[y]>=0);if(other===undefined)throw Error("cycle has no fixed edge");const a=lit(v,other),p=sign[v][actual[v].indexOf(e)];x[e]=a?1-p:p}
 // After cycle order assignment, a chosen fixed edge can be an already assigned cycle edge; still enough to avoid monochrome.
 if(x.some(u=>u<0))throw Error("unfilled");for(let v=0;v<h;v++){const a=actual[v].map(e=>lit(v,e));if(a.every(y=>y===a[0]))throw Error("NAE fail")}
 for(let j=0;j<groups.length;j++)if(!groups[j].some((e,k)=>x[e]===sign[h+j][k]))throw Error("external fail");return x}
 let cases=0;const count=exhaustive?(1<<(3*n)):256;let last=null;for(let w=0;w<count;w++){const sign=factors.map((r,v)=>r.map((_,j)=>exhaustive?((w>>(3*v+j))&1):(((Math.imul(w+1,1103515245)^Math.imul(3*v+j+1,2654435761))>>((v+j)%17))&1)));last=solve(sign);cases++}
 // Exact H perfect-matching feasibility by recursion, independent of factor incidence match.
 function pm(mask){if(!mask)return true;let u=0;while(!(mask&(1<<u)))u++;return actual[u].some(e=>{const v=E[e].find(w=>w!==u);return (mask&(1<<v))&&pm(mask^(1<<u)^(1<<v))})}
 return {name,h,variables:n,actualOR3Rows:2*h+groups.length,factorMatching:true,HHasPerfectMatching:pm((1<<h)-1),leafNodes:leaves.length,cycleNodes:cycle.length,signCases:cases,lastWitness:last,allPass:true};
}
const E4=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)E4.push([i,j]);const E10=[];for(let i=0;i<3;i++){const a=1+3*i,b=a+1,c=a+2;E10.push([0,a],[a,b],[a,c],[b,c],[b,c])}const G=Array.from({length:5},(_,i)=>[i,5+i,10+i]);
const out=[control("K4",4,E4,[[0,1,2],[3,4,5]],true),control("cubic no-perfect-matching multigraph",10,E10,G,false)];if(typeof console!=="undefined")console.log(JSON.stringify(out,null,2));out;

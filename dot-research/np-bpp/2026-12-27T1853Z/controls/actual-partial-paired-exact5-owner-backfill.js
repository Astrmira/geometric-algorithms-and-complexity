'use strict';
// Fixed proper balanced exact-five n6 source, mechanically extract all complementary pairs.
const rows=[[[0,1],[1,1],[2,1]],[[0,0],[1,0],[2,0]],[[3,0],[1,1],[2,1]],[[3,1],[1,0],[2,1]],[[0,1],[1,1],[2,0]],[[3,0],[4,0],[5,1]],[[0,0],[4,1],[5,1]],[[3,1],[4,0],[5,1]],[[3,1],[4,1],[5,0]],[[0,1],[4,1],[5,0]]];
const n=6,m=rows.length,canonical=r=>r.slice().sort((a,b)=>a[0]-b[0]).map(([v,b])=>v+":"+b).join(","),lookup=new Map(rows.map((r,i)=>[canonical(r),i])),used=new Set(),pairs=[],unpaired=[];
for(let i=0;i<m;i++)if(!used.has(i)){const j=lookup.get(canonical(rows[i].map(([v,b])=>[v,1-b])));if(j!==undefined&&!used.has(j)&&j!==i){pairs.push([i,j]);used.add(i);used.add(j)}else{unpaired.push(i);used.add(i)}}
const p=pairs.length,F=pairs.map(a=>rows[a[0]]).concat(unpaired.map(i=>rows[i])),owner=Array(n).fill(-1);function aug(f,seen){for(const [v]of F[f])if(!seen[v]){seen[v]=1;if(owner[v]<0||aug(owner[v],seen)){owner[v]=f;return true}}return false}
for(let f=0;f<F.length;f++){const yes=aug(f,Array(n).fill(0));if(f<p&&!yes)throw Error("NAE not matched")}
const varFor=Array(F.length).fill(-1);owner.forEach((f,v)=>{if(f<0)throw Error("unmatched variable");varFor[f]=v});if(varFor.slice(0,p).some(v=>v<0))throw Error("NAE lost");
const x=Array(n).fill(-1);for(let f=p;f<F.length;f++)if(varFor[f]>=0){const v=varFor[f];x[v]=F[f].find(a=>a[0]===v)[1]}
const to=Array.from({length:p},(_,f)=>{const v=varFor[f];return F.findIndex((row,j)=>j<p&&j!==f&&row.some(a=>a[0]===v))});const indeg=Array(p).fill(0);for(const t of to)if(t>=0)indeg[t]++;let leaves=[];for(let f=0;f<p;f++)if(!indeg[f])leaves.push(f);for(let i=0;i<leaves.length;i++){const t=to[leaves[i]];if(t>=0&&!--indeg[t])leaves.push(t)}
const lit=(v,b)=>Number(x[v]===b);
function fill(f,cycle){const v=varFor[f],b=F[f].find(a=>a[0]===v)[1],rest=F[f].filter(a=>a[0]!==v),fixed=rest.filter(([v])=>x[v]>=0);if(!cycle&&fixed.length!==2||cycle&&fixed.length<1)throw Error("dependency");const a=fixed.map(([v,b])=>lit(v,b));x[v]=a.every(t=>t===a[0])?(a[0]?1-b:b):b}
for(const f of leaves)fill(f,false);for(let f=0;f<p;f++)if(indeg[f]>0)fill(f,true);
const bad=rows.flatMap((row,i)=>row.some(([v,b])=>x[v]===b)?[]:[i]);if(bad.length>m-p-n||pairs.some(pair=>pair.some(i=>bad.includes(i)))||unpaired.some((r,i)=>varFor[p+i]>=0&&bad.includes(r)))throw Error("bound");
const o={n,m,pairs,externalUncovered:F.length-n,theoreticalDefectBound:m-p-n,physicalBadRows:bad,word:x,factorOwners:varFor,allPass:true};if(typeof console!=="undefined")console.log(JSON.stringify(o,null,2));o;

'use strict';
// Singular rank4 endpoint nonzero factors on actual six-regular circulant graph.
function test(r){const E=[];for(let u=0;u<r;u++)for(let d=1;d<=3;d++)E.push({u,v:(u+d)%r,a:(u+2*d)%4,b:(u*3+d)%4});if(new Set(E.map(e=>[e.u,e.v].sort((a,b)=>a-b).join(","))).size!==3*r)throw Error("not simple");
 const deg=Array(r).fill(0),own=Array.from({length:r},()=>[]);for(const e of E){deg[e.u]++;deg[e.v]++;own[e.u].push(e)}
 const colors=own.map(L=>[0,1,2,3].find(x=>L.every(e=>x!==e.a)));if(colors.some(x=>x===undefined)||E.some(e=>colors[e.u]===e.a&&colors[e.v]===e.b))throw Error("nonzero failed");
 const x=colors.flatMap(v=>[v&1,v>>1]),rows=[];for(const e of E){const l=[[2*e.u,1-(e.a&1)],[2*e.u+1,1-(e.a>>1)],[2*e.v,1-(e.b&1)],[2*e.v+1,1-(e.b>>1)]],t=x.length;x.push(l.slice(0,2).some(([v,b])=>x[v]===b)?0:1);rows.push([l[0],l[1],[t,1]],[[t,0],l[2],l[3]])}
 if(rows.some(row=>!row.some(([v,b])=>x[v]===b)))throw Error("raw source");
 return {r,normalRank:2*r,rank4Factors:E.length,distinctRank4Planes:E.length,wholeRank4Divisibility:false,minFixedLastOnlyDegree:Math.min(...deg),perBlockCapacity:3,assignedPerBlock:own.map(L=>L.length),actualVariables:x.length,actualOR3Rows:rows.length,rawD0:true,allPass:true}
}
const o=[9,11,13].map(test);if(typeof console!=="undefined")console.log(JSON.stringify(o,null,2));o;

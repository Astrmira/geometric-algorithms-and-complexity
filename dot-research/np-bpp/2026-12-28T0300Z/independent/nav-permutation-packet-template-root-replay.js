"use strict";
// Independent explicit finite 27-row positive permutation template replay.
const ps=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
function run(pi){
 let rows=[["p","q","z"],["p","q","w"],["z","w","t"],["u","bu","z"],["W0","W1","bu"],["u","W2","z"]];
 for(let i=0;i<3;i++)for(const v of ["A"+i,"B"+pi[i]])rows.push(["W"+i,"b"+v,"z"],[v,"b"+v,"z"]);
 for(let i=0;i<3;i++)rows.push(["W"+i,"h"+i,"z"]);
 for(let j=0;j<3;j++)for(let h=1;h<=2;h++)rows.push(["bB"+j,"d"+j+"_"+h,"z"]);
 const labels=[...new Set(rows.flat())],boundary=Array.from({length:3},(_,i)=>["A"+i,"B"+i]).flat(),priv=labels.filter(x=>!boundary.includes(x)),deg=Object.fromEntries(labels.map(x=>[x,rows.filter(r=>r.includes(x)).length]));
 if(rows.length!==27||labels.length!==31||priv.length!==25||rows.some(r=>new Set(r).size!==3)||new Set(rows.map(r=>[...r].sort().join())).size!==27||deg.z!==25||priv.some(x=>![1,2,4,25].includes(deg[x]))||boundary.some(x=>deg[x]!==1))throw Error("template shape");
 const q=["z"],seen=new Set(q);for(let i=0;i<q.length;i++)for(const j of rows)if(j.includes(q[i]))for(const x of j)if(!boundary.includes(x)&&!seen.has(x)){q.push(x);seen.add(x);}
 if(seen.size!==25)throw Error("private connectivity");
 let checks=0,profiles=[];for(let k=0;k<3;k++)for(let p=0;p<2;p++){const v={p,q:1-p,z:0,w:0,t:1,u:+(k!==2),bu:+(k===2)};
 for(let i=0;i<3;i++){v["W"+i]=+(i===k);v["A"+i]=v["B"+pi[i]]=v["W"+i];v["bA"+i]=v["bB"+pi[i]]=1-v["W"+i];v["h"+i]=1-v["W"+i];}
 for(let j=0;j<3;j++)for(let h=1;h<=2;h++)v["d"+j+"_"+h]=1-v["bB"+j];
 for(const r of rows){if(r.reduce((s,x)=>s+v[x],0)!==1)throw Error("physical row");checks++;}
 const a=[0,1,2].find(i=>v["A"+i]),b=[0,1,2].find(i=>v["B"+i]);if(b!==pi[a])throw Error("permutation");profiles.push([a,b]);}
 return {pi,rows:rows.length,labels:labels.length,privateConnected:seen.size,wordChecks:checks,patterns:[...new Set(profiles.map(p=>p.join(",")))],markerDegrees:[deg.z,deg.W0,deg.bA0,deg.bB0]};
}
console.log(JSON.stringify(ps.map(run)));
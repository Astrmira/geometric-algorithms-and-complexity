'use strict';
// True three-copy repeated grid carrier on K3,3, actual N405 inventory and blind support counts.
const m=6,edges=[];for(let i=0;i<3;i++)for(let j=3;j<6;j++)edges.push([i,j]);const a=edges.length,coreN=27*a,rows=[],groups=new Map(),group=(key,v)=>{if(!groups.has(key))groups.set(key,[]);groups.get(key).push(v)},id=(c,e,i,j)=>(c*a+e)*9+3*i+j;
for(let c=0;c<3;c++)for(let e=0;e<a;e++){const [i,j]=edges[e];for(let p=0;p<3;p++)rows.push([id(c,e,p,0),id(c,e,p,1),id(c,e,p,2)]);for(let q=0;q<3;q++)rows.push([id(c,e,0,q),id(c,e,1,q),id(c,e,2,q)]);
 group("free_"+c+"_"+i+"_X",id(c,e,0,0));group("free_"+c+"_"+j+"_Y",id(c,e,0,1));group("free_"+c+"_"+j+"_X",id(c,e,1,0));group("free_"+c+"_"+i+"_Y",id(c,e,1,1));
 for(const[p,q]of[[0,2],[1,2],[2,0],[2,1],[2,2]])group("derived_"+e+"_"+p+"_"+q,id(c,e,p,q))
}
let next=coreN;const pairRecords=[];for(const [k,vs]of groups){if(vs.length!==3)throw Error("group");const y=next++,z=next++;for(const v of vs)rows.push([v,y,z]);pairRecords.push({y,z,vs})}
const N=next,inc=Array.from({length:N},()=>[]);rows.forEach((r,j)=>r.forEach(v=>inc[v].push(j)));if(N!==45*a||rows.length!==N||inc.some(a=>a.length!==3))throw Error("not cubic");
let M=rows.map(r=>r.reduce((s,v)=>s^(1n<<BigInt(v)),0n)),rank=0;for(let j=0;j<N;j++){const b=1n<<BigInt(j);let i=rank;while(i<N&&!(M[i]&b))i++;if(i===N)continue;[M[rank],M[i]]=[M[i],M[rank]];for(let k=rank+1;k<N;k++)if(M[k]&b)M[k]^=M[rank];rank++}if(N-rank!==2*m+2+9*a)throw Error("nullity");
// Blind twin support classes, strip those rows and find grid components.
const classes=new Map();inc.forEach((r,v)=>{const k=r.join(",");if(!classes.has(k))classes.set(k,[]);classes.get(k).push(v)});const twins=[...classes.values()].filter(v=>v.length===2);if(twins.length!==9*a)throw Error("twin count");const removed=new Set(twins.flatMap(([v])=>inc[v]));const remain=Array.from({length:N},(_,j)=>j).filter(j=>!removed.has(j)),seen=new Map();let comps=[];
for(const j of remain)if(!seen.has(j)){const list=[j];seen.set(j,comps.length);for(let i=0;i<list.length;i++)for(const v of rows[list[i]])for(const k of inc[v])if(!removed.has(k)&&!seen.has(k)){seen.set(k,comps.length);list.push(k)}if(list.length!==6)throw Error("not grid");for(const k of list){const neigh=new Set(rows[k].flatMap(v=>inc[v]).filter(x=>x!==k&&!removed.has(x)));if(neigh.size!==3)throw Error("not K3,3")};comps.push(list)}
const supports=new Map();for(const [y,z]of twins){const vs=inc[y].map(j=>rows[j].find(v=>v!==y&&v!==z));const cs=vs.map(v=>seen.get(inc[v].find(k=>!removed.has(k)))).sort((a,b)=>a-b);const k=cs.join(",");supports.set(k,(supports.get(k)||0)+1)}const mult={};for(const w of supports.values())mult[w]=(mult[w]||0)+1;if(mult[2]!==3*m||mult[5]!==a)throw Error("support multiplicity");
const dsu=Array.from({length:comps.length},(_,i)=>i),find=x=>dsu[x]===x?x:find(dsu[x]);for(const[k,w]of supports)if(w===2){const x=k.split(",").map(Number);for(const v of x.slice(1))dsu[find(v)]=find(x[0])}const copyCounts={};for(let c=0;c<comps.length;c++){const x=find(c);copyCounts[x]=(copyCounts[x]||0)+1}if(Object.values(copyCounts).length!==3||Object.values(copyCounts).some(n=>n!==a))throw Error("copy decomposition");
let coreExact=0,repeat=0;const hcounts=[0,0,0,0];
for(let w=0;w<(1<<(2*m+2));w++){const X=i=>(w>>(2*i))&1,Y=i=>(w>>(2*i+1))&1,hs=[0,(w>>(2*m))&1,(w>>(2*m+1))&1];let good=true;for(let c=0;c<3;c++)for(const[i,j]of edges){const h=hs[c],u=1^X(i)^h,v=1^Y(j)^h,w=1^X(j)^h,z=1^Y(i)^h;const grid=[u,v,1^u^v,w,z,1^w^z,1^u^w,1^v^z,1^u^v^w^z];for(let k=0;k<3;k++)if(grid[3*k]+grid[3*k+1]+grid[3*k+2]!==1||grid[k]+grid[k+3]+grid[k+6]!==1)good=false}
 if(good){coreExact++;hcounts[hs[1]+2*hs[2]]++;if(!hs[1]&&!hs[2])repeat++}}
if(coreExact!==60||repeat!==54)throw Error("core count");
const out={m,a,N,rank,nullity:N-rank,blindTwinPairs:twins.length,blindGridComponents:comps.length,supportMultiplicity:mult,copyComponentSizes:Object.values(copyCounts),reducedCoreProfiles:1<<(2*m+2),exactCoreProfiles:coreExact,repeatBranchExact:repeat,hcounts,fillerExponent:6*a,fullExactWords:(BigInt(coreExact)*(1n<<BigInt(6*a))).toString(),allPass:true};
if(typeof console!=="undefined")console.log(JSON.stringify(out,null,2));out;

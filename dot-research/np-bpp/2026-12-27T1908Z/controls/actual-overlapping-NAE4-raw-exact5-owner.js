'use strict';
// Actual overlapping NAE4 owner carrier on a 3x3 torus, padded to balanced exact5.
const t=3,h=t*t,vid=(p,q)=>((p+t)%t)*t+((q+t)%t),E=[];
for(let p=0;p<t;p++)for(let q=0;q<t;q++){const i=vid(p,q);E.push([i,vid(p+1,q)],[i,vid(p,q+1)])}
const nPort=E.length,regions=Array.from({length:h},()=>[]);E.forEach(([a,b],e)=>{regions[a].push([e,(e+a)%2]);regions[b].push([e,(e+b)%2])});if(regions.some(r=>r.length!==4))throw Error("region arity");
const ext=Array.from({length:nPort/3},(_,i)=>[[3*i,0],[3*i+1,0],[3*i+2,0]]),factors=regions.concat(ext),edgeOwner=Array(nPort).fill(-1);
function aug(f,seen){for(const[v]of factors[f])if(!seen[v]){seen[v]=1;if(edgeOwner[v]<0||aug(edgeOwner[v],seen)){edgeOwner[v]=f;return true}}return false}
for(let f=0;f<factors.length;f++)if(!aug(f,Array(nPort).fill(0)))throw Error("Hall");
const owned=Array(factors.length).fill(-1);edgeOwner.forEach((f,v)=>{if(f>=0)owned[f]=v});const x=Array(nPort).fill(-1);for(let e=0;e<nPort;e++)if(edgeOwner[e]<0)x[e]=0;for(let f=h;f<factors.length;f++){const v=owned[f];x[v]=factors[f].find(a=>a[0]===v)[1]}
const to=Array.from({length:h},(_,v)=>E[owned[v]].find(w=>w!==v)),indeg=Array(h).fill(0);for(const w of to)indeg[w]++;const leaves=[];for(let v=0;v<h;v++)if(!indeg[v])leaves.push(v);for(let i=0;i<leaves.length;i++)if(!--indeg[to[leaves[i]]])leaves.push(to[leaves[i]]);
function fill(f,cycle){const v=owned[f],b=regions[f].find(a=>a[0]===v)[1],other=regions[f].filter(a=>a[0]!==v&&x[a[0]]>=0).map(([u,s])=>+(x[u]===s));if(other.length<(cycle?2:3))throw Error("dependency");x[v]=other.every(a=>a===other[0])?(other[0]?1-b:b):b}
for(const v of leaves)fill(v,false);for(let v=0;v<h;v++)if(indeg[v]>0)fill(v,true);
if(regions.some(r=>r.every(([v,b])=>x[v]===b)||r.every(([v,b])=>x[v]!==b)))throw Error("NAE4");
const rows=[],aux=[];function orchain(r){const a=r.slice(0,2),b=r.slice(2,4),y=x.length;x.push(a.some(([v,s])=>x[v]===s)?0:1);rows.push([...a,[y,1]],[[y,0],...b]);aux.push(y)}
for(const r of regions){orchain(r);orchain(r.map(([v,b])=>[v,1-b]))}rows.push(...ext);
for(const y of aux){const g=[];for(const s of [1,0,0]){const a=x.length,b=a+1;x.push(0,0);g.push(a,b);rows.push([[y,s],[a,0],[b,0]])}for(const vs of [g.slice(0,3),g.slice(3,6)])for(let z=0;z<8;z++){let p=0;for(let i=0;i<3;i++)p^=(z>>i)&1;if(p)rows.push(vs.map((v,i)=>[v,1-((z>>i)&1)]))}}
const n=x.length,deg=Array.from({length:n},()=>[0,0]);for(const r of rows)for(const[v,b]of r)deg[v][b]++;if(n!==16*h||rows.length!==80*h/3||deg.some(([a,b])=>a!==3||b!==2))throw Error("not balanced");if(rows.some(r=>!r.some(([v,b])=>x[v]===b)))throw Error("raw bad");
// Blind identify4-clause filler supports, remove their vars and pad rows, test auxiliary chain resolvents.
const scopes=new Map();rows.forEach((r,j)=>{const k=r.map(([v])=>v).sort((a,b)=>a-b).join(",");if(!scopes.has(k))scopes.set(k,[]);scopes.get(k).push(j)});const fillers=[...scopes.entries()].filter(([k,js])=>js.length===4),fv=new Set(fillers.flatMap(([k])=>k.split(",").map(Number))),res=rows.filter(r=>!r.some(([v])=>fv.has(v))),occ=Array.from({length:n},()=>[]);res.forEach((r,j)=>r.forEach(([v,b])=>occ[v].push([j,b])));
const auxSeen=occ.flatMap((a,v)=>a.length===2&&a[0][1]!==a[1][1]?[v]:[]);if(auxSeen.length!==2*h)throw Error("aux parser");
const resolvents=new Map();for(const v of auxSeen){const r=occ[v].flatMap(([j])=>res[j].filter(([u])=>u!==v)),ids=r.map(([u])=>u).sort((a,b)=>a-b).join(",");if(!resolvents.has(ids))resolvents.set(ids,[]);resolvents.get(ids).push(r)}if(resolvents.size!==h||[...resolvents.values()].some(a=>a.length!==2))throw Error("region parser");
const out={t,h,portRoots:nPort,actualVariables:n,actualRows:rows.length,balancedExact5:true,matchedFactors:factors.length,unusedPorts:edgeOwner.filter(a=>a<0).length,rawBad:0,blindFillerTriples:fillers.length,blindAuxiliaries:auxSeen.length,blindPairedNAE4Regions:resolvents.size,allPass:true};if(typeof console!=="undefined")console.log(JSON.stringify(out,null,2));out;

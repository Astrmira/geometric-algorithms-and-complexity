function constantBadOwnerSearch(input,ownerIds,cap=200000){
 const {n,rows,seed}=input,counts=Array.from({length:n},()=>[0,0]);for(const row of rows)for(const[v,s]of row)counts[v][s]++;const gauge=counts.map(x=>x[0]<x[1]?0:1),R=[],C=[],H=[],F=[],triggers=Array.from({length:n},()=>[]);
 for(let ri=0;ri<rows.length;ri++){let P=[],M=[];for(const[v,s]of rows[ri])(s===gauge[v]?P:M).push(v);if(P.length===3)R.push(P);else if(P.length===2)C.push({p:P,h:M[0]});else if(P.length===1)H.push({head:P[0],tails:M});else F.push({r:M,ri})}
 const sizes=R.map(()=>3).concat(C.map(()=>2));R.forEach((r,g)=>r.forEach((v,o)=>triggers[v].push({g,o,parents:[]})));C.forEach((r,g)=>r.p.forEach((v,o)=>triggers[v].push({g:g+R.length,o,parents:[r.h]})));H.forEach(({head,tails})=>triggers[head].push({parents:tails}));
 let rules=[];for(let v=0;v<n;v++)for(let t of triggers[v])rules.push({...t,v});
 function upper(mask){let x=new Uint8Array(n),back=Array(n).fill(null),more=true;while(more){more=false;for(let t of rules)if(!x[t.v]&&(t.g===undefined||(mask[t.g]&(1<<t.o)))&&t.parents.every(w=>x[w])){x[t.v]=1;back[t.v]=t;more=true}}return {x,back}}
 function proof(target,back){let vis=new Set(),demand=new Map();function walk(v){if(vis.has(v))return;vis.add(v);let t=back[v];if(!t)throw Error("missing proof");if(t.g!==undefined)demand.set(t.g,(demand.get(t.g)??0)|(1<<t.o));for(let p of t.parents)walk(p)}target.forEach(walk);return {demand,proofSize:vis.size}}
 function actual(p){let a=upper(p.map(v=>1<<v)).x,z=[];for(let ri=0;ri<rows.length;ri++)if(rows[ri].every(([v,s])=>a[v]!==Number(s===gauge[v])))z.push(ri);return z}
 let out=[];for(let oi of ownerIds){let owner=F.find(x=>x.ri===oi);if(!owner)throw Error("bad owner");let nodes=0,safe=0,branches=0,maxDepth=0,totalProof=0,open=0,visited=new Set(),witness=null;let stack=[{mask:sizes.map(k=>(1<<k)-1),depth:0}];
 while(stack.length&&nodes<cap){let {mask,depth}=stack.pop(),key=mask.join("");if(visited.has(key))continue;visited.add(key);nodes++;maxDepth=Math.max(maxDepth,depth);let {x,back}=upper(mask);if(!owner.r.every(v=>x[v])){safe++;continue}
 let {demand,proofSize}=proof(owner.r,back);totalProof+=proofSize;let conflicts=[...demand].filter(([g,m])=>(m&(m-1))!==0);
 if(!conflicts.length){let p=mask.map(m=>Math.clz32(m&-m)^31);for(let[g,m]of demand)p[g]=Math.clz32(m)^31;let violated=actual(p);if(!violated.includes(oi))throw Error("proof false");witness={p,violated,proofSize};break}
 conflicts.sort((a,b)=>{let ca=Number((a[1]&1)!==0)+Number((a[1]&2)!==0)+Number((a[1]&4)!==0),cb=Number((b[1]&1)!==0)+Number((b[1]&2)!==0)+Number((b[1]&4)!==0);return cb-ca||a[0]-b[0]});let g=conflicts[0][0];branches++;for(let a=sizes[g]-1;a>=0;a--)if(mask[g]&(1<<a)){let b=mask.slice();b[g]=1<<a;stack.push({mask:b,depth:depth+1})}}
 open=stack.length;out.push({owner:oi,variables:owner.r,status:witness?"BAD_WITNESS":open?"UNKNOWN":"PROVED_ALWAYS_ZERO",nodes,safe,branches,maxDepth,totalProof,open,witness})}
 return {seed,cap,ownerSearch:out};
}
if(typeof require!=="undefined"){const s=JSON.parse(require("fs").readFileSync(process.argv[2],"utf8")).sources;console.log(JSON.stringify(constantBadOwnerSearch(s[0],[97,137,149]),null,2))}

'use strict';
function build(raw){
 const rows=raw.rows,n=raw.n,q=rows.length,occ=[],owned=Array.from({length:n},()=>[]),clauses=[];
 for(let j=0;j<q;j++){const ids=[];for(const[v,b]of rows[j]){const k=occ.length;occ.push([v,b,j]);owned[v].push(k);ids.push(k)}clauses.push(ids)}
 const o=occ.length,N=3*o+q,V=2*N,next=[],prev=[],edges=[],za=Array(2*o).fill(0),adj=Array.from({length:N},()=>[]);
 for(const a of owned)for(let i=0;i<a.length;i++){next[a[i]]=a[(i+1)%a.length];prev[a[i]]=a[(i+a.length-1)%a.length]}
 function add(a,b,t,k,p,h){adj[a].push(edges.length);edges.push([a,b,t,k,p,h])}
 for(let k=0;k<o;k++)for(let p=0;p<2;p++){const y=p?next[k]:k,z=2*k+1-p;add(z,2*o+k,"WV",k,p,2);add(2*o+y,z,"YV",y,p,2);za[z]+=2}
 for(let j=0;j<q;j++)for(let l=0;l<3;l++){const k=clauses[j][l],z=2*k+occ[k][1],h=l?1:2;add(z,3*o+j,"WT",j,k,h);add(3*o+j,z,"YT",j,k,h);za[z]+=h}
 for(let z=0;z<2*o;z++)add(z,z,"G",z,0,4-za[z]);
 const supply=edges.map(e=>e[5]),bank=[];
 function pm(){const ma=Array(N).fill(-1),mb=Array(N).fill(-1);while(true){const dist=Array(N).fill(-1),queue=[];for(let a=0;a<N;a++)if(ma[a]<0){dist[a]=0;queue.push(a)}if(!queue.length)break;let found=false;
  for(let h=0;h<queue.length;h++){const a=queue[h];for(const e of adj[a])if(supply[e]>0){const b=edges[e][1];if(mb[b]<0)found=true;else{const aa=edges[mb[b]][0];if(dist[aa]<0){dist[aa]=dist[a]+1;queue.push(aa)}}}}
  if(!found)throw Error("no matching");function dfs(a){for(const e of adj[a])if(supply[e]>0){const b=edges[e][1],old=mb[b];if(old<0||(dist[edges[old][0]]===dist[a]+1&&dfs(edges[old][0]))){ma[a]=e;mb[b]=e;return true}}dist[a]=-1;return false}
  let progress=0;for(let a=0;a<N;a++)if(ma[a]<0&&dfs(a))progress++;if(!progress)throw Error("no progress");
 }return new Set(ma)}
 for(let i=0;i<4;i++){const s=pm();for(const e of s)supply[e]--;bank.push(s)}if(supply.some(x=>x!==0))throw Error("partition");
 const sets=edges.map((_,e)=>[0,1,2,3].filter(i=>bank[i].has(e)));
 const pbank=bank.map(M=>{const p=[];for(const e of M){const [a,b,t,i,j]=edges[e];if(t==="WV")p[i]=j}return p});

 return {rows,n,q,occ,owned,o,N,V,edges,sets,pbank};
}
function verifyW(raw,expected){
 const {rows,n,q,pbank}=build(raw),par=x=>{let p=0;for(;x;x&=x-1)p^=1;return p},options=[],eqs=[],hist={},masks={},amb=[];
 for(let j=0;j<q;j++){const P=[...new Set(pbank.map(p=>rows[j].reduce((a,[v,b],k)=>a|(p[3*j+k]===b?1<<k:0),0)))];if(P.includes(0))throw Error("zero profile");const opt=[3,5,6,7].filter(m=>P.every(t=>par(m&t)));if(opt.length!==(P.length===2?2:1))throw Error("option count");options.push(opt);hist[P.length]=(hist[P.length]??0)+1;if(opt.length>1)amb.push(j);const m=opt[0];masks[m]=(masks[m]??0)+1;let r=0n,b=1;for(let k=0;k<3;k++)if((m>>k)&1){const[v,a]=rows[j][k];r^=1n<<BigInt(v);b^=1-a}eqs.push([r,b])}
 const B=new Map();let core=null;const highest=x=>x.toString(2).length-1;
 for(let j=0;j<q;j++){let[r,b]=eqs[j],p=1n<<BigInt(j);while(r){const k=highest(r);if(!B.has(k)){B.set(k,[r,b,p]);break}const [a,c,h]=B.get(k);r^=a;b^=c;p^=h}if(!r&&b&&!core)core=Array.from({length:q},(_,i)=>i).filter(i=>p&(1n<<BigInt(i)))}
 let r=0n,b=0;for(const j of core){r^=eqs[j][0];b^=eqs[j][1]}if(r!==0n||b!==1||JSON.stringify(core)!==JSON.stringify(expected.first_core)||JSON.stringify(hist)!==JSON.stringify(expected.phase_image_sizes)||B.size!==expected.coefficient_rank)throw Error("core or rank mismatch");
 return {n,q,phaseSizes:hist,canonicalMasks:masks,ambiguous:amb.length,rank:B.size,augmentedRank:B.size+1,core,coreRHS:b,coreCoefficient:String(r),ambiguousCore:core.filter(i=>amb.includes(i)),allPass:true}
}
if(typeof require!=="undefined"){const fs=require("fs"),path=require("path");console.log(JSON.stringify(verifyW(JSON.parse(fs.readFileSync(process.argv[2]||path.join(__dirname,"graph_petrank_ID0_source_rows.json"),"utf8")),JSON.parse(fs.readFileSync(process.argv[3]||path.join(__dirname,"graph_petrank_ID0_W_only_parity_result.json"),"utf8"))),null,2))}

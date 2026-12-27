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
function verifyEnvelope(raw,witness){
 const {rows,n,q,occ,o,N,V,edges,sets,pbank}=build(raw),bit=i=>1n<<BigInt(i),mask=(v,h)=>((h&1)?bit(2*v):0n)^((h&2)?bit(2*v+1):0n),par=x=>{let p=0;for(;x;x&=x-1)p^=1;return p},norm=S=>[1,2,3].find(h=>!par(h&(S[0]^S[1])));
 const E=[],names=[],sing=Array.from({length:q},()=>[]),doubles=Array.from({length:V},()=>[]);function eq(r,b,name){E.push([r,b]);names.push(name)}
 for(let e=0;e<edges.length;e++){const [a,b,t,k]=edges[e],B=N+b,S=sets[e];if(S.length===2){const h=norm(S);eq(mask(a,h)^mask(B,h),0,["double",e,h]);doubles[a].push(e);doubles[B].push(e)}else if(S.length===1){const j=t==="G"?occ[k>>1][2]:k;sing[j].push([a,B,e])}}
 for(let k=0;k<o;k++){const v=occ[k][0],b=pbank[0][k],h=(pbank[1][k]^b)|((pbank[2][k]^b)<<1);eq(mask(N+2*o+k,h)^bit(2*V+v),b,["coherence",k,v])}
 const hard=E.length,types={},expanded=[];const same=(z,i,j)=>((z>>i)&1)===((z>>j)&1),isE=z=>[0,2,4].every(i=>same(z,i,i+1)),isO=z=>[1,3,5].every(i=>same(z,i,(i+1)%6));
 for(let j=0;j<q;j++){
  const adj=new Map();for(const[a,b,e]of sing[j]){if(!adj.has(a))adj.set(a,[]);if(!adj.has(b))adj.set(b,[]);adj.get(a).push([b,e]);adj.get(b).push([a,e])}
  const cyc=[Math.min(...adj.keys())];let prev=-1;while(true){const cur=cyc[cyc.length-1],[ne,e]=adj.get(cur).slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]).find(x=>x[0]!==prev);if(ne===cyc[0])break;cyc.push(ne);prev=cur;if(cyc.length>6)throw Error("cycle")}if(cyc.length!==6)throw Error("not C6");
  const ports=cyc.map(v=>{if(doubles[v].length!==1)throw Error("double port");return doubles[v][0]}),forms=cyc.map((v,i)=>[mask(v,norm(sets[ports[i]])),Number(sets[ports[i]].includes(0))]);
  const P=[...new Set([0,1,2,3].map(a=>ports.reduce((s,e,i)=>s|(sets[e].includes(a)?1<<i:0),0)))],pe=P.every(isE),po=P.every(isO),type=pe&&po?"ambiguous":pe?"unique_E":po?"unique_O":"maximal_plane";types[type]=(types[type]??0)+1;
  const Q=pe?Array.from({length:64},(_,z)=>z).filter(isE):po?Array.from({length:64},(_,z)=>z).filter(isO):P;if(Q.length>P.length)expanded.push(j);
  const anchor=Math.min(...Q),basis=new Map();function insert(x){while(x){const p=31-Math.clz32(x);if(!basis.has(p)){basis.set(p,x);return true}x^=basis.get(p)}return false}
  for(let a=1;a<64;a++)if(Q.every(z=>!par(a&(z^anchor)))&&insert(a)){let r=0n,b=par(a&anchor);for(let i=0;i<6;i++)if((a>>i)&1){r^=forms[i][0];b^=forms[i][1]}eq(r,b,["clause_plane",j,a,type])}
 }
 let x=0n,y=0;for(const i of witness.first_core_equation_ids){x^=E[i][0];y^=E[i][1]}const core=witness.first_core_equation_ids.map(i=>names[i]);if(x!==0n||y!==1||JSON.stringify(core)!==JSON.stringify(witness.first_core_names)||JSON.stringify(expanded)!==JSON.stringify(witness.expanded_clause_ids)||core.some(a=>a[0]==="clause_plane"&&a[3]==="ambiguous"))throw Error("core mismatch");
 return {physicalVertices:V,edges:edges.length,hardEquations:hard,totalEquations:E.length,types,expanded:expanded.length,coreEquations:core.length,coreCoefficient:String(x),coreRHS:y,noAmbiguousClauseInCore:true,allPass:true}
}
if(typeof require!=="undefined"){const fs=require("fs"),path=require("path");console.log(JSON.stringify(verifyEnvelope(JSON.parse(fs.readFileSync(process.argv[2]||path.join(__dirname,"graph_petrank_ID0_source_rows.json"),"utf8")),JSON.parse(fs.readFileSync(process.argv[3]||path.join(__dirname,"graph_petrank_ID0_singleton_C6_affine_envelope_witness.json"),"utf8"))),null,2))}

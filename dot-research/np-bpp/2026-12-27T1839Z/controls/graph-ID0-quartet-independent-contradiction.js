'use strict';
function verify(raw,witness){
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
 const bit=(i)=>1n<<BigInt(i),mask=(v,h)=>((h&1)?bit(2*v):0n)^((h&2)?bit(2*v+1):0n),par=x=>((x&1)^((x>>1)&1));
 const EQ=[],names=[],aff=[];
 for(let e=0;e<edges.length;e++){const [a,b]=edges[e],B=N+b,S=sets[e];if(S.length===1){for(let j=0;j<2;j++){EQ.push([mask(a,1<<j)^mask(B,1<<j),0]);names.push(["singleton",e,j])}}
 else if(S.length===2){const h=[1,2,3].find(h=>!par(h&(S[0]^S[1])));EQ.push([mask(a,h)^mask(B,h),0]);names.push(["double",e,h])}}
 const hard=EQ.length;for(let k=0;k<o;k++){const v=occ[k][0],b=pbank[0][k],h=(pbank[1][k]^b)|((pbank[2][k]^b)<<1);if(!h||pbank.some((p,a)=>p[k]!== (b^par(h&a))))throw Error("not affine");aff.push([h,b]);EQ.push([mask(N+2*o+k,h)^bit(2*V+v),b]);names.push(["coherence",k,v,h,b])}
 let x=0n,y=0;for(const i of witness.first_core_equation_ids){x^=EQ[i][0];y^=EQ[i][1]}if(x!==0n||y!==1)throw Error("not contradiction");
 const expectedNames=witness.first_core_equation_ids.map(i=>names[i]);if(JSON.stringify(expectedNames)!==JSON.stringify(witness.first_core_names))throw Error("core labels mismatch");
 const trans=witness.translations,vm=Array(V).fill(0),state0=[];
 for(let e=0;e<edges.length;e++){const[a,b]=edges[e],S=sets[e],sa=S.reduce((u,s)=>u|(1<<(s^trans[a])),0),sb=S.reduce((u,s)=>u|(1<<(s^trans[N+b])),0);if(sa!==sb)throw Error("edge translation mismatch");for(const v of[a,N+b]){if(vm[v]&sa)throw Error("partition overlap");vm[v]|=sa}if(sa&1)state0.push(e)}
 if(vm.some(x=>x!==15)||JSON.stringify(state0)!==JSON.stringify(witness.state0_matching))throw Error("translated bank mismatch");
 const p=[],wt=[];for(const e of state0){const[a,b,t,k,j]=edges[e];if(t==="WV")p[k]=j;if(t==="WT")wt[k]=j}if(JSON.stringify(wt)!==JSON.stringify(witness.Wtest))throw Error("witness Wtest mismatch");
 const fitted=witness.fitted_truth,major=owned.map(a=>+(2*a.reduce((s,i)=>s+p[i],0)>a.length)),u=z=>rows.reduce((s,r)=>s+Number(!r.some(([v,b])=>z[v]===b)),0),f=z=>wt.reduce((s,i)=>s+Number(z[occ[i][0]]!==occ[i][1]),0);
 const dropped=occ.flatMap(([v,b,j],k)=>fitted[v]===p[k]?[]:[k]);if(JSON.stringify(dropped)!==JSON.stringify(witness.dropped_soft_occurrences))throw Error("paid occurrence mismatch");
 return {physicalVertices:V,edges:edges.length,hardEquations:hard,softEquations:o,coreEquations:witness.first_core_equation_ids.length,coreXorCoefficient:String(x),coreXorRHS:y,translatedAllPartitionsValid:true,state0MatchingExact:true,droppedSoft:dropped.length,fittedBad:u(fitted),fittedFalseDesignated:f(fitted),majorityBad:u(major),majorityFalseDesignated:f(major),allPass:true}
}
if(typeof require!=="undefined"){const fs=require("fs"),path=require("path");const raw=JSON.parse(fs.readFileSync(process.argv[2]||path.join(__dirname,"graph_petrank_ID0_source_rows.json"),"utf8"));const w=JSON.parse(fs.readFileSync(process.argv[3]||path.join(__dirname,"graph_petrank_ID0_quartet_translation_gauge_witness.json"),"utf8"));console.log(JSON.stringify(verify(raw,w),null,2))}

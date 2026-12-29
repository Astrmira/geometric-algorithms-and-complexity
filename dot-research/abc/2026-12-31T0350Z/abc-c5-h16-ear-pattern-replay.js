// node replay.js
const n=9,L=Array.from({length:n},(_,i)=>i),H=Array.from({length:n},()=>new Set),edge=(a,b)=>{H[a].add(b);H[b].add(a)};edge(0,1);edge(4,5);for(let x of [6,7])for(let y of [0,1,2,3,4])edge(x,y);edge(6,5);for(let y of [2,3,4,5])edge(8,y);
function* C(A,k,p=[],s=0){if(k==0){yield p;return;}for(let i=s;i<=A.length-k;i++)yield* C(A,k-1,[...p,A[i]],i+1);}
const assert=(b,s)=>{if(!b)throw Error(s)},mask=x=>x.reduce((m,i)=>m|(1<<i),0),unmask=m=>L.filter(i=>(m>>i)&1),tri=[...C(L,3)],five=[...C(L,5)],candidates=tri.filter(T=>[...C(T,2)].filter(([a,b])=>H[a].has(b)).length<=1).map(mask),CM=new Set(candidates);
let mandatory=new Set(tri.filter(T=>L.filter(i=>T.every(x=>H[i].has(x))).length>=2).map(mask)),commonTests=0;
for(const [a,b] of C(L,2)){const N=L.filter(i=>H[a].has(i)&&H[b].has(i));assert(N.length<=5,"common limit");let E=[...C(N,2)].filter(([u,v])=>H[u].has(v));assert(N.every(i=>E.filter(x=>x.includes(i)).length<=1),"common matching");if(N.length===5)assert(E.length<=1,"common five");commonTests++;}
function expand(M){
 const traces=new Set(M);let done=false;
 while(!done){const k0=traces.size;for(const [a,b] of C(L,2))if(H[a].has(b)){
  const Cc=L.filter(c=>c!=a&&c!=b&&traces.has(mask([a,b,c])));if(Cc.length>3)return null;
  // All four triples of a two-completion four-set, by old pair-glue.
  for(const pair of C(Cc,2)){const U=[a,b,...pair];traces.add(mask(U));for(const T of C(U,3)){const t=mask(T);if(!CM.has(t))return null;traces.add(t);}}
  if(Cc.length==3)traces.add(mask([a,b,...Cc])); // optional stronger true 5-set in GP
 }done=traces.size===k0;}
 const used=new Set;
 for(const [a,b] of C(L,2))if(H[a].has(b)){
  const Cc=L.filter(c=>c!=a&&c!=b&&traces.has(mask([a,b,c])));
  if(Cc.length>3)return null;
  if(Cc.length==3){const t=mask(Cc);if(used.has(t)||[...C(Cc,2)].some(([u,v])=>H[u].has(v)))return null;used.add(t);}
  for(const [x,y] of C(Cc,2))if(H[x].has(y)){
    const recip=L.filter(z=>z!=x&&z!=y&&traces.has(mask([x,y,z])));
    if(Cc.length!=2||recip.length!=2||!recip.includes(a)||!recip.includes(b))return null;
  }
 }
 return traces;
}
function link(U){U=[...U].map(unmask);const vars=new Map,piv=new Map;let eq=0,rank=0,triangles=0,unsat=false;
 function varbit(k){if(!vars.has(k))vars.set(k,vars.size+1);return 1n<<BigInt(vars.get(k))}
 function elim(row){eq++;while(row>>1n){let z=row&(-row);if(z===1n)z=(row^1n)&(-(row^1n));if(piv.has(z))row^=piv.get(z);else{piv.set(z,row);rank++;return;}}if(row)unsat=true;}
 for(let u=0;u<U.length;u++){const A=U[u],O=L.filter(i=>!A.includes(i)),B=[...C(O,2)].filter(([i,j])=>!H[i].has(j)||U.some(s=>s.every(x=>!A.includes(x))&&s.includes(i)&&s.includes(j)));
  for(const pair of C(A.slice(1),2)){const T=[A[0],...pair];triangles++;for(const [i,j] of B){let row=varbit("p:"+u+":"+T.join(",")+":"+i)^varbit("p:"+u+":"+T.join(",")+":"+j);
    for(const [r,s] of C(T,2)){row^=varbit("x:"+[[i,j].join(","),[r,s].join(",")].sort().join("|"));if(i<r&&r<j&&j<s)row^=1n;}
    elim(row);
  }}
 }
 return {variables:vars.size,equations:eq,rank,triangles,unsat};
}
const originalMandatory=[...mandatory].map(unmask),basicLink=link(mandatory),expanded=expand(mandatory);assert(expanded,"old glue closure");let fullLink=link(expanded);assert(!basicLink.unsat&&!fullLink.unsat,"old parity passes");
let opts=candidates.filter(t=>{const U=expand(new Set([...expanded,t]));return U&&!link(U).unsat;});let fiveCounts={already:0,uncovered:0,minChoices:Infinity,unique:0,zero:0};
for(const F of five){const m=mask(F);if([...expanded].some(t=>unmask(t).length===3&&(t&m)===t)){fiveCounts.already++;continue;}let A=opts.filter(t=>(t&m)===t);fiveCounts.uncovered++;fiveCounts.minChoices=Math.min(fiveCounts.minChoices,A.length);if(A.length===1)fiveCounts.unique++;if(!A.length)fiveCounts.zero++;}
assert(!fiveCounts.zero&&!fiveCounts.unique,"old joint trial/closure stable");
const complete=(a,b)=>L.filter(c=>c!=a&&c!=b&&expanded.has(mask([a,b,c]))),c01=complete(0,1),c45=complete(4,5);
assert(c01.join(",")==="2,3,4"&&c45.includes(2)&&c45.includes(3),"NEW ear isolation contradiction");
console.log(JSON.stringify({H:[...C(L,2)].filter(([a,b])=>H[a].has(b)),commonTests,originalMandatory,basicLink,expanded:[...expanded].map(unmask),fullLink,candidates:candidates.length,allowed:opts.length,fiveCounts,newEarConflict:{strong:[0,1],blockers:c01,missing:[4,5],completions:c45}},null,2));
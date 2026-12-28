// Pure reused-value branch affine-port controls; no physical stock or matroid parity optimizer.
const parity=x=>{let p=0;while(x){x&=x-1;p^=1}return p};
function basis(V){let P=[];for(let x of V)for(let j=31-Math.clz32(x);j>=0;j--)if((x>>j)&1){if(P[j])x^=P[j];else{P[j]=x;break}}return P}
function rank(V){return basis(V).filter(Boolean).length}
function red(x,P){for(let j=P.length-1;j>=0;j--)if(P[j]&&((x>>j)&1))x^=P[j];return x}
const cases=[
 {s:2,m:3,rows:[[0,1,1,1,0,0,4],[0,1,1,1,1,0,2],[0,1,2,2,0,0,3],[0,2,1,1,0,1,5],[1,2,3,2,0,0,4],[2,0,3,3,1,0,2]]},
 {s:2,m:4,rows:[[0,1,1,1,0,0,8],[0,2,1,1,1,0,2],[0,3,2,1,0,0,5],[0,3,3,2,0,0,3],[1,2,2,2,0,1,3],[2,3,3,3,0,0,2]]},
 {s:3,m:2,rows:[[0,1,1,1,0,0,3],[0,1,1,2,0,1,5],[0,1,2,2,0,0,2],[0,1,3,3,1,0,4],[0,1,4,4,0,0,8],[0,1,5,5,0,0,2],[0,1,6,6,0,1,1],[0,1,7,7,1,0,1]]}
];
let out={stocks:cases.length,originalMasks:0,valueBranches:0,residualMasks:0,trueCompatibleBranchChecks:0,retainedWitnessChecks:0,rows:0,cases:[]};
for(const C of cases){const q=1<<C.s,ports=[],map=new Map,W=[];
 function id(i,a){const k=i+":"+a;if(!map.has(k)){map.set(k,ports.length);ports.push({i,a});W.push(0)}return map.get(k)}
 const rows=C.rows.map(([i,j,a,b,u,v,w])=>{const p=id(i,a),r=id(j,b);W[p]+=w;W[r]+=w;return {p,r,u,v,w}}),n=ports.length,neighbors=ports.map(()=>new Set());
 for(const row of rows){neighbors[row.p].add(row.r);neighbors[row.r].add(row.p)}
 const reused=ports.map((_,i)=>i).filter(i=>neighbors[i].size>1),U=new Set(reused),unique=ports.map((_,i)=>i).filter(i=>!U.has(i));
 const by=Array.from({length:C.m},(_,v)=>ports.map((p,i)=>p.i===v?i:-1).filter(i=>i>=0));
 function independent(ids,P=null){return by.every((L,i)=>{const V=L.filter(x=>ids.has(x)).map(x=>P?red(ports[x].a,P[i]):ports[x].a);return rank(V)===V.length})}
 let opt=Infinity;
 for(let m=0;m<1<<n;m++){const B=new Set(ports.map((_,i)=>i).filter(i=>(m>>i)&1));out.originalMasks++;if(independent(B))opt=Math.min(opt,rows.reduce((z,r)=>z+((B.has(r.p)&&B.has(r.r))?0:r.w),0))}
 const Ru=by.map(L=>L.filter(i=>U.has(i))),P=Ru.map(L=>basis(L.map(i=>ports[i].a))),codim=P.map(p=>p.filter(Boolean).length);
 const loss=by.reduce((z,L,i)=>z+L.filter(x=>!U.has(x)).map(x=>W[x]).sort((a,b)=>b-a).slice(0,codim[i]).reduce((a,b)=>a+b,0),0);
 const profiles=new Map();
 for(let t=0;t<q**C.m;t++){const mode=Array.from({length:C.m},(_,i)=>Math.floor(t/q**i)%q),k=reused.map(i=>parity(ports[i].a&mode[ports[i].i])).join();if(!profiles.has(k))profiles.set(k,[]);profiles.get(k).push(mode)}
 if(profiles.size!==2**codim.reduce((a,b)=>a+b,0))throw Error("branch rank");
 let bestPay=Infinity,targetPay=null;
 for(const [key,modes] of profiles){const F=new Map(reused.map((x,i)=>[x,Number(key.split(",")[i])]));out.valueBranches++;let best=Infinity,bestSet=null;
 function paid(r,B){const a=F.has(r.p)?F.get(r.p)^r.u:null,b=F.has(r.r)?F.get(r.r)^r.v:null;if(a===0||b===0)return 0;if(a!==null&&b!==null)return r.w;
 return ((a!==null||B.has(r.p))&&(b!==null||B.has(r.r)))?0:r.w}
 for(let z=0;z<1<<unique.length;z++){const B=new Set(unique.filter((_,j)=>(z>>j)&1));out.residualMasks++;if(!independent(B,P))continue;let pay=rows.reduce((a,r)=>a+paid(r,B),0);if(pay<best){best=pay;bestSet=B}}
 if(modes.some(t=>t.every(x=>x===0))){targetPay=best;out.trueCompatibleBranchChecks++;if(best>opt+loss)throw Error("loss bound")}
 for(const t of modes){let Q=0,ok=true;for(const r of rows){const a=parity(ports[r.p].a&t[ports[r.p].i])^r.u,b=parity(ports[r.r].a&t[ports[r.r].i])^r.v;if(a&&b){Q+=r.w;if(!paid(r,bestSet))ok=false}}
 if(ok){if(Q>best)throw Error("actual paid bound");bestPay=Math.min(bestPay,best);out.retainedWitnessChecks++;break}}
 }
 if(targetPay===null||bestPay>targetPay)throw Error("true branch lost");
 out.rows+=rows.length;out.cases.push({q,m:C.m,ports:n,reused:reused.length,rank:codim.reduce((a,b)=>a+b,0),opt,loss,targetPay,bestPay});
}
console.log(JSON.stringify(out));
// Verified output:
// {"stocks":3,"originalMasks":18944,"valueBranches":8,"residualMasks":18944,"trueCompatibleBranchChecks":3,"retainedWitnessChecks":8,"rows":20,"cases":[{"q":4,"m":3,"ports":9,"reused":1,"rank":1,"opt":5,"loss":3,"targetPay":3,"bestPay":3},{"q":4,"m":4,"ports":11,"reused":1,"rank":1,"opt":5,"loss":5,"targetPay":5,"bestPay":3},{"q":8,"m":2,"ports":14,"reused":2,"rank":2,"opt":8,"loss":16,"targetPay":4,"bestPay":4}]}

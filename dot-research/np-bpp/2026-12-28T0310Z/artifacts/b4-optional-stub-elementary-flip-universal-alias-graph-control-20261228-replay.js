// Exhaustive/small deterministic abstract matching graph support test.
const result = (()=>{
let counts={graphs:0,feasibleGraphs:0,infeasibleGraphs:0,matchings:0,supportWords:0,portForcedChecks:0,aliasPairChecks:0,componentChecks:0,elementaryFlipChecks:0,unforcedPairClasses:0,largestUnforcedAlias:0};
function run(edges,req,p,tag){counts.graphs++;const n=1+Math.max(...edges.flat()),required=req,found=new Map;let base=tag%(1<<p),S=[];
function bitWord(mask){let z=0;for(let i=0;i<p;i++)if(!(mask>>i&1))z|=1<<i;return z^base}
function valid(mask){let u=0;for(let e=0;e<edges.length;e++)if(mask>>e&1){let[a,b]=edges[e],ab=(1<<a)|(1<<b);if(u&ab)return false;u|=ab}return(u&required)===required}
function rec(i,used,m){if(i===edges.length){if((used&required)!==required)return;counts.matchings++;const x=bitWord(m);if(!found.has(x))found.set(x,m);return}rec(i+1,used,m);let[a,b]=edges[i],ab=(1<<a)|(1<<b);if(!(used&ab))rec(i+1,used|ab,m|(1<<i))}
rec(0,0,0);if(!found.size){counts.infeasibleGraphs++;return}counts.feasibleGraphs++;S=[...found.keys()];counts.supportWords+=S.length;const r=S[0],rm=found.get(r),D=new Set(S.map(x=>x^r)),marks=[],adj=Array.from({length:p},()=>[]);
for(let i=0;i<p;i++){marks[i]=D.has(1<<i);counts.elementaryFlipChecks++;for(let j=i+1;j<p;j++){if(D.has((1<<i)|(1<<j))){adj[i].push(j);adj[j].push(i)}counts.elementaryFlipChecks++}}
const forced=marks.map((m,i)=>!m&&!adj[i].length);
for(let i=0;i<p;i++){const f=S.every(x=>!((x^r)>>i&1));if(f!==forced[i])throw Error("forced mismatch");counts.portForcedChecks++}
for(let i=0;i<p;i++)for(let j=i+1;j<p;j++){const truth=S.every(x=>!(((x^r)>>i^(x^r)>>j)&1));const pred=(forced[i]&&forced[j])||(!marks[i]&&!marks[j]&&adj[i].length===1&&adj[j].length===1&&adj[i][0]===j&&adj[j][0]===i);if(truth!==pred)throw Error("alias mismatch");counts.aliasPairChecks++;if(truth&&!forced[i])counts.unforcedPairClasses++}
for(let i=0;i<p;i++)if(!forced[i]){let a=0;for(let j=0;j<p;j++)if(S.every(x=>!(((x^r)>>i^(x^r)>>j)&1)))a++;counts.largestUnforcedAlias=Math.max(counts.largestUnforcedAlias,a);if(a>2)throw Error("large alias")}
for(const [x,m]of found){let z=rm^m,A=Array.from({length:n},()=>[]);for(let k=0;k<edges.length;k++)if(z>>k&1){const[a,b]=edges[k];A[a].push([b,k]);A[b].push([a,k])}if(A.some(a=>a.length>2))throw Error("not alternating");let se=new Set,cover=0;
for(let v=0;v<n;v++)if(A[v].length&&!se.has(v)){const q=[v];se.add(v);let em=0;for(let j=0;j<q.length;j++)for(const[w,e]of A[q[j]]){em|=1<<e;if(!se.has(w)){se.add(w);q.push(w)}}const t=rm^em;if(!valid(t))throw Error("toggle invalid");const d=bitWord(t)^r;if(d&cover)throw Error("not disjoint");cover|=d;let pop=0;for(let k=d;k;k&=k-1)pop++;if(pop>2||!D.has(d))throw Error("bad flip");counts.componentChecks++}if(cover!==(x^r))throw Error("decomposition mismatch")}
}
const p=4,stub=Array.from({length:p},(_,i)=>[i,p+i]),candidate=[];for(let i=0;i<p;i++){for(let j=i+1;j<p;j++)candidate.push([i,j]);candidate.push([i,2*p])}
for(let t=0;t<(1<<candidate.length);t++)run(stub.concat(candidate.filter((_,i)=>t>>i&1)),(1<<p)-1,p,t);
for(let t=0;t<128;t++){let C=[],z=(t+1)*7919;for(const e of candidate){z=(z*48271)%2147483647;if(z%3!==0)C.push(e)}for(let i=0;i<p;i++){z=(z*48271)%2147483647;if(z%4!==0)C.push([i,2*p+1])}if(t%2===0)C.push([2*p,2*p+1]);if(t%16===0)C=C.filter(e=>!e.includes(2*p+1));run(stub.concat(C),(1<<p)-1|(1<<(2*p+1)),p,t+1024)}
return counts
})();
if(typeof module!=="undefined")module.exports=result;
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));

// Standalone pure function, uses already independently checksum-verified decoded giant dictionary.
// Invoke as scan(decoded.giant). No optimizer, no new stock generation.
const scan = ((giant)=>{
const ns=giant.root_normals.map(BigInt),n=ns.length;
const idx=new Map(ns.map((v,i)=>[v,i]));
let planesMap=new Map, cl=0;
for(const [ls,...p] of giant.clauses_with_actual_provenance){
 const a=ls.map(x=>Math.abs(x)-1).sort((a,b)=>a-b);
 if(a.length!==3||new Set(a).size!==3||a.some(i=>i<0||i>=n)||(ns[a[0]]^ns[a[1]]^ns[a[2]])!==0n) throw Error("invalid actual plane");
 const k=a.join(","); if(!planesMap.has(k)) planesMap.set(k,{a,c:0});planesMap.get(k).c++;cl++;
}
const P=[...planesMap.values()].sort((a,b)=>a.a.join(",").localeCompare(b.a.join(","))).map(x=>x.a), m=P.length;
const V=n+m, adj=Array.from({length:V},()=>[]),edges=[];
for(let i=0;i<m;i++) for(const x of P[i]){const k=edges.length;edges.push([x,n+i]);adj[x].push([n+i,k]);adj[n+i].push([x,k])}
function rank(es){const b=new Map; for(let x0 of es){let x=x0;while(x){const h=x.toString(2).length-1;if(b.has(h)) x^=b.get(h);else{b.set(h,x);break}}}return b.size}
function hist(a){const h={};for(const x of a)h[x]=(h[x]??0)+1;return h}
const rr=P.map(a=>a.reduce((v,i)=>v^(1n<<BigInt(i)),0n));
let incidComp=[],seen=new Set;
for(let v=0;v<V;v++)if(!seen.has(v)){const st=[v],vs=[];seen.add(v);while(st.length){const w=st.pop();vs.push(w);for(const [u]of adj[w])if(!seen.has(u)){seen.add(u);st.push(u)}}const lines=vs.filter(x=>x<n);incidComp.push({lines:lines.length,planes:vs.length-lines.length,rank:rank(lines.map(i=>ns[i]))})}
let t=0,dfn=Array(V).fill(-1),low=Array(V),art=new Set,bridge=[],st=[],blocks=[];
function dfs(v,pa=-1){dfn[v]=low[v]=t++;let child=0;for(const [u,e]of adj[v]){if(e===pa)continue;
if(dfn[u]<0){child++;st.push(e);dfs(u,e);low[v]=Math.min(low[v],low[u]);if(low[u]>=dfn[v]){if(pa>=0||child>=2)art.add(v);const a=[];while(st.length){const a0=st.pop();a.push(a0);if(a0===e)break}blocks.push(a)}
if(low[u]>dfn[v])bridge.push(e)}
else if(dfn[u]<dfn[v]){st.push(e);low[v]=Math.min(low[v],dfn[u])}}}
for(let i=0;i<V;i++)if(dfn[i]<0)dfs(i);
const allRank=rank(ns);
const bd=blocks.map(es=>{const vs=[...new Set(es.flatMap(i=>edges[i]))],L=vs.filter(i=>i<n);const out=ns.filter((_,i)=>!L.includes(i));const r=rank(L.map(i=>ns[i])),s=rank(out);return{lines:L.length,planes:vs.length-L.length,edges:es.length,cycleRank:es.length-vs.length+1,lineRank:r,complementRank:s,lambda:r+s-allRank}});
const alive=Array(V).fill(true),deg=adj.map(a=>a.length),q=[];
for(let i=0;i<V;i++)if(deg[i]<=1)q.push(i);
for(let k=0;k<q.length;k++){const v=q[k];if(!alive[v]||deg[v]>1)continue;alive[v]=false;for(const [u]of adj[v])if(alive[u]){deg[u]--;if(deg[u]<=1)q.push(u)}}
let corecomp=[],coreSeen=new Set;
for(let v=0;v<V;v++)if(alive[v]&&!coreSeen.has(v)){const st=[v],vs=[];coreSeen.add(v);while(st.length){const w=st.pop();vs.push(w);for(const [u]of adj[w])if(alive[u]&&!coreSeen.has(u)){coreSeen.add(u);st.push(u)}}const L=vs.filter(x=>x<n),e=vs.reduce((a,i)=>a+deg[i],0)/2;corecomp.push({lines:L.length,planes:vs.length-L.length,edges:e,cycleRank:e-vs.length+1,lineRank:rank(L.map(i=>ns[i])),lineDegree:hist(L.map(i=>deg[i])),planeDegree:hist(vs.filter(i=>i>=n).map(i=>deg[i]))})}
const coreEdges=edges.map(([u,v],i)=>alive[u]&&alive[v]?i:null).filter(x=>x!==null), coreEVisited=new Set,paths=[],branch=[...Array(V).keys()].filter(i=>alive[i]&&deg[i]>2);
for(const b of branch)for(const [z,e0]of adj[b])if(alive[z]&&!coreEVisited.has(e0)){let v=b,w=z,e=e0,len=0,ints=0;const es=[];while(true){if(coreEVisited.has(e))throw Error("path reused");coreEVisited.add(e);es.push(e);len++;if(deg[w]!==2)break;let a=adj[w].filter(([u,f])=>alive[u]&&f!==e);if(a.length!==1)throw Error("bad chain");[v,w,e]=[w,a[0][0],a[0][1]];ints++}paths.push({u:b,v:w,len,ints})}
let cycleOnly=[];
for(const i of coreEdges)if(!coreEVisited.has(i)){let [u,v]=edges[i],e=i,len=0;do{coreEVisited.add(e);len++;const a=adj[v].filter(([w,f])=>alive[w]&&f!==e);if(a.length!==1)throw Error("bad residual cycle");[u,v,e]=[v,a[0][0],a[0][1]]}while(e!==i&&!coreEVisited.has(e));if(e!==i)throw Error("cycle collision");cycleOnly.push(len)}
if(coreEVisited.size!==coreEdges.length)throw Error("lost edge");
const pairKinds=hist(paths.map(x=>(x.u<n?"line":"plane")+"-"+(x.v<n?"line":"plane")).map(x=>x==="plane-line"?"line-plane":x));
const parallel=new Map;
for(const p of paths){let k=[p.u,p.v].sort((a,b)=>a-b).join(",");parallel.set(k,(parallel.get(k)??0)+1)}
// Separate pure-linear peeling: remove a triangle relation containing a line in no other remaining triangle.
// Do not interpret this as deleting the nonlinear factor.
const rAlive=Array(m).fill(true), ld=adj.slice(0,n).map(a=>a.length),events=[];
for(;;){let found=-1,priv=[];for(let r=0;r<m;r++)if(rAlive[r]){let a=P[r].filter(v=>ld[v]===1);if(a.length){found=r;priv=a;break}} if(found<0)break;rAlive[found]=false;events.push({r:found,private:priv.length,pivot:priv[0]});for(const v of P[found])ld[v]--}
const kept=P.filter((_,r)=>rAlive[r]), pivots=new Set(events.map(x=>x.pivot)), free=ns.filter((_,i)=>!pivots.has(i));
const pRank=rank(free);
// Exact linear matroid fundamental-circuit connected components (independent from hypergraph connectivity)
const bas=[],bt=new Map;const root=Array.from({length:n},(_,i)=>i);function f(x){while(x!==root[x]){root[x]=root[root[x]];x=root[x]}return x}function join(a,b){a=f(a);b=f(b);if(a!==b)root[b]=a}
let fundamentalSize=[];
for(let i=0;i<n;i++){let v=ns[i],mask=0n;while(v){const h=v.toString(2).length-1,a=bt.get(h);if(a){v^=a.v;mask^=a.mask}else{const k=bas.length;bas.push(i);bt.set(h,{v,mask:mask^(1n<<BigInt(k))});break}}if(!v){const circuit=[i];for(let k=0;k<bas.length;k++)if(mask&(1n<<BigInt(k)))circuit.push(bas[k]);for(const j of circuit)join(i,j);fundamentalSize.push(circuit.length)}}
const mat=new Map;
for(let i=0;i<n;i++){let r=f(i);if(!mat.has(r))mat.set(r,[]);mat.get(r).push(i)}
const matcomps=[...mat.values()].map(a=>({size:a.length,rank:rank(a.map(i=>ns[i]))}));
return{n,m,cl,clauseTypesEachPlane:hist([...planesMap.values()].map(x=>x.c)),rank:allRank,triangleRelationRank:rank(rr),relationComplete:rank(rr)===n-allRank,incidComp,lineDegree:hist(adj.slice(0,n).map(a=>a.length)),planePrivateCount:hist(P.map(a=>a.filter(v=>adj[v].length===1).length)),planeNeighborDegree:hist(P.map(a=>a.map(v=>adj[v].length).sort((a,b)=>a-b).join(","))),blockCut:{artLines:[...art].filter(i=>i<n).length,artPlanes:[...art].filter(i=>i>=n).length,bridges:bridge.length,blockSizeHistogram:hist(bd.map(b=>b.edges)),blocks:bd.sort((a,b)=>b.edges-a.edges)},core:{lineCount:alive.slice(0,n).filter(Boolean).length,planeCount:alive.slice(n).filter(Boolean).length,edges:coreEdges.length,components:corecomp,branchLineCount:branch.filter(i=>i<n).length,branchPlaneCount:branch.filter(i=>i>=n).length,paths:paths.length,pathLengthHistogram:hist(paths.map(x=>x.len)),pathEndpoints:pairKinds,pathLoops:paths.filter(x=>x.u===x.v).length,parallelMultiplicity:hist([...parallel.values()]),cycleOnly},linearPeel:{events:events.length,privateOptionHist:hist(events.map(x=>x.private)),leftRelations:kept.length,remainingActiveLines:ld.filter(x=>x>0).length,remainingDegree:hist(ld.filter(x=>x>0)),remainingRelationRank:rank(kept.map(a=>a.reduce((v,i)=>v^(1n<<BigInt(i)),0n))),nonpivotCount:free.length,nonpivotRank:pRank},matroidComponents:matcomps,fundamentalCircuitSize:hist(fundamentalSize)};
});

if (typeof module !== "undefined") {
  module.exports = scan;
  if (require.main === module) {
    // Use the exact decoded JSON from the already archived checked chunks.
    const bytes = require("node:fs").readFileSync(process.argv[2]);
    const sha = require("node:crypto").createHash("sha256").update(bytes).digest("hex");
    if (sha !== "6df0298459654b98593094cddc8931561bdf34696095eedf288952b0f665b408") throw Error("unexpected original dictionary SHA-256");
    const result = scan(JSON.parse(bytes.toString("utf8")).giant);
    const bridgeHist = {};
    for (const b of result.blockCut.blocks.filter(b=>b.edges===1)) {
      const key = [b.lineRank,b.complementRank,b.lambda].join(",");
      bridgeHist[key] = (bridgeHist[key]??0)+1;
    }
    result.blockCut.blocks = result.blockCut.blocks.filter(b=>b.edges>1);
    result.blockCut.bridgeBlockRankHist = bridgeHist;
    console.log(JSON.stringify({sourceJSONSHA256:sha,sourceZlibSHA256Prefix:"ede74a87",...result},null,2));
  }
}

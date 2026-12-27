// Standalone replay on the prior public GQ raw.json and result.json.
// Usage: node replay.js <raw.json> <previous-result.json>
// L fixed at 2; no target, no tuning.
/* Fixed re-pair control on an actual source input {raw,word}, L=2. */
function rep(raw,w,L=2){
  const check=(x,m)=>{if(!x)throw Error(m)}, {n,m,rows}=raw,N=2*n;
  const oldBad=new Set(),T=[],F=[],occ=Array.from({length:n},()=>[]);
  for(let r=0;r<m;r++){let a=[],b=[];for(const [v,s] of rows[r]){occ[v].push(r);(w[v]===s?a:b).push(2*v+s)}T.push(a);F.push(b);if(!a.length)oldBad.add(r)}
  const q1=T.filter(a=>a.length===1).length,ct=Array(n).fill(0),ft=Array(n).fill(0);
  for(let r=0;r<m;r++){if(T[r].length===1)ct[Math.floor(T[r][0]/2)]++;for(const a of F[r])ft[Math.floor(a/2)]++}
  const h=ct.filter(x=>x>0).length,E=ft.reduce((s,x)=>s+Math.max(0,x-2),0);
  // Cross-token bipartite matching, optional unmatched via one private dummy per true token.
  // Primary maximize #old1 owner rows, secondary total actual pair count.
  const owner=new Map(),K=n+1, SHIFT=K+1;
  for(let r=0;r<m;r++)for(const a of T[r])for(const b of F[r]){
    let u=Math.floor(a/2),v=Math.floor(b/2),key=u+","+v;
    let cand={u,v,r,a,b,profit:1+K*(T[r].length===1?1:0)};
    let old=owner.get(key);if(!old||cand.profit>old.profit||(cand.profit===old.profit&&r<old.r))owner.set(key,cand);
  }
  const S=3*n,TN=S+1,V=TN+1,adj=Array.from({length:V},()=>[]);
  function add(a,b,c){adj[a].push({v:b,rev:adj[b].length,cap:1,c});adj[b].push({v:a,rev:adj[a].length-1,cap:0,c:-c})}
  for(let v=0;v<n;v++){add(S,v,0);add(n+v,TN,0);add(v,2*n+v,SHIFT);add(2*n+v,TN,0)}
  const refs=[];
  for(const o of [...owner.values()].sort((a,b)=>a.u-b.u||a.v-b.v||a.r-b.r)){refs.push([o,adj[o.u].length]);add(o.u,n+o.v,SHIFT-o.profit)}
  // Exact integer shortest residual augment path by Bellman-Ford (tiny fixed graph).
  let flow=0,cost=0;
  while(true){
    const dist=Array(V).fill(Infinity),pr=Array(V).fill(null);dist[S]=0;
    for(let k=0;k<V-1;k++){
      let flag=false;for(let u=0;u<V;u++)if(Number.isFinite(dist[u]))for(let j=0;j<adj[u].length;j++){
        const e=adj[u][j];if(e.cap&&dist[u]+e.c<dist[e.v]){dist[e.v]=dist[u]+e.c;pr[e.v]=[u,j];flag=true}
      }if(!flag)break;
    }
    if(!Number.isFinite(dist[TN]))break;
    let v=TN;while(v!==S){let [u,j]=pr[v],e=adj[u][j];e.cap--;adj[v][e.rev].cap++;v=u}
    flow++;cost+=dist[TN];
  }
  check(flow===n,"dummy full saturation");
  const pairs=refs.filter(([o,j])=>adj[o.u][j].cap===0).map(([o])=>o);
  check(new Set(pairs.map(o=>o.r)).size===pairs.length,"row-owner unique");
  check(cost===n*SHIFT-pairs.reduce((s,o)=>s+o.profit,0),"matching cost");
  const p1=pairs.filter(o=>T[o.r].length===1).length, U1=q1-p1;
  check(p1>=h-Math.floor(E/2),"Hall deficiency bound");
  const paired=new Set(pairs.map(o=>o.r)),g=Array.from({length:n},()=>[]);
  for(const o of pairs){g[o.u].push([o.v,o.r]);g[o.v].push([o.u,o.r]);}
  check(g.every(x=>x.length<=2),"pair support deg2");
  const seen=new Set(),group=Array(n).fill(-1),segments=[];
  function comp(start){
    let ids=[],rprev=-1,v=start;
    while(!seen.has(v)){seen.add(v);ids.push(v);const z=g[v].filter(([,r])=>r!==rprev);if(!z.length)break;let [u,r]=z[0];v=u;rprev=r}
    for(let i=0;i<ids.length;i+=L){const a=ids.slice(i,i+L),j=segments.length;segments.push(a);for(let u of a)group[u]=j}
  }
  for(let v=0;v<n;v++)if(g[v].length<2&&!seen.has(v))comp(v);
  for(let v=0;v<n;v++)if(!seen.has(v))comp(v);
  const boundary=pairs.filter(o=>group[o.u]!==group[o.v]).length;
  check(boundary<=2*n/L,"boundary");
  const trials=segments.map((vs,j)=>{
    let y=w.slice();for(const v of vs)y[v]^=1;
    const bad=[];for(let r=0;r<m;r++)if(!rows[r].some(([v,b])=>y[v]===b))bad.push(r);
    return {j,vars:vs,gain:oldBad.size-bad.length,bad,rows:[...new Set(vs.flatMap(v=>occ[v]))]};
  });
  const sum=trials.reduce((s,a)=>s+a.gain,0), lower=3*oldBad.size-U1-boundary, coarse=3*oldBad.size-U1-2*n/L;
  for(let r=0;r<m;r++)if(!paired.has(r))check(new Set(rows[r].map(([v])=>group[v])).size===3,"short-girth unpaired distinct");
  check(sum>=lower,"actual gain lower bound");
  const positive=trials.filter(a=>a.gain>0).sort((a,b)=>b.gain-a.gain||a.j-b.j),accepted=[],usedRows=new Set();
  for(const q of positive)if(!q.rows.some(r=>usedRows.has(r))){accepted.push(q);for(const r of q.rows)usedRows.add(r)}
  const y=w.slice();for(const q of accepted)for(const v of q.vars)y[v]^=1;
  const bad=[];for(let r=0;r<m;r++)if(!rows[r].some(([v,b])=>y[v]===b))bad.push(r);
  check(oldBad.size-bad.length===accepted.reduce((s,a)=>s+a.gain,0),"batch additive actual truth");
  return {n,m,L,P:oldBad.size,q1,h,E,pairedRows:pairs.length,pairedOld1:p1,U1,boundary,coarseMargin:coarse,actualBoundaryMargin:lower,trialSum:sum,trials,positive:positive.map(x=>[x.j,x.gain]),accepted:accepted.map(x=>[x.j,x.gain,x.vars]),word:y,bad};
}
if(typeof module!=="undefined"&&require.main===module){const fs=require("fs");const raw=JSON.parse(fs.readFileSync(process.argv[2],"utf8"));const prev=JSON.parse(fs.readFileSync(process.argv[3],"utf8"));console.log(JSON.stringify(rep(raw,prev.word,2)));}

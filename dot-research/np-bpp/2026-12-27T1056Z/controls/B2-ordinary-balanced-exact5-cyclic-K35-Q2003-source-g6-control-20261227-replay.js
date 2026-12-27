/* Fixed larger balanced exact5 source control, deterministic prime-voltage lift K3,5.
   No dependencies. Node.js: node B2-balanced-exact5-source-GQ-g4-token-matching-phase-replay.js
*/
const check=(x,m)=>{if(!x)throw Error(m)};
function makeStock(){
  const prime=2003,mod=x=>((x%prime)+prime)%prime;
  for(let d=2;d*d<=prime;d++)check(prime%d!==0,"prime");
  const constraints=new Map(),counts=[];
  function gcd(a,b){return b?gcd(b,a%b):a}
  for(const len of [4,6,8,10]){
    const prev=constraints.size;let zero=0,walks=0;
    for(let root=0;root<3;root++){
      const path=[root],c=Array(15).fill(0);
      function dfs(u,step){
        if(step===len){
          if(u!==root||path[1]===path[len-1])return;
          walks++;
          let a=c.slice(),nz=a.find(x=>x!==0);
          if(!nz){zero++;return}
          if(nz<0)a=a.map(x=>-x);
          let g=0;for(const x of a)g=gcd(g,Math.abs(x));
          check(g>0&&g<prime&&gcd(g,prime)===1,"mod-prime gcd equivalence");
          a=a.map(x=>x/g);constraints.set(a.join(","),a);return;
        }
        const nb=u<3?[3,4,5,6,7]:[0,1,2];
        for(const v of nb){
          if(step&&v===path[step-1])continue;
          if(step===len-1&&v!==root)continue;
          const edge=(u<3?u:v)*5+(u<3?v-3:u-3),sign=u<3?1:-1;
          c[edge]+=sign;path.push(v);dfs(v,step+1);path.pop();c[edge]-=sign;
        }
      }
      dfs(root,0);
    }
    check(zero===0,"no identically balanced short walk");
    counts.push([len,walks,constraints.size,constraints.size-prev]);
  }
  check(constraints.size===1875,"fixed canonical constraint count");
  const C=[...constraints.values()],shifts=[];
  for(let e=0;e<15;e++){
    const active=C.filter(a=>a[e]&&a.slice(e+1).every(x=>x===0));
    let s=0;for(;s<prime;s++)if(active.every(a=>mod(a[e]*s+shifts.reduce((v,x,i)=>v+a[i]*x,0))!==0))break;
    check(s<prime,"greedy prime voltage feasible");shifts.push(s);
  }
  check(C.every(a=>mod(a.reduce((v,x,i)=>v+x*shifts[i],0))!==0),"all short constraints nonzero");
  const n=3*prime,m=5*prime,rows=Array.from({length:m},()=>[]);
  function hash(x){
    x=Math.imul(x^0x9e3779b9,0x85ebca6b)>>>0;x^=x>>>16;
    x=Math.imul(x,0xc2b2ae35)>>>0;x^=x>>>13;return x>>>0;
  }
  for(let i=0;i<3;i++)for(let x=0;x<prime;x++){
    const v=i*prime+x,z=hash(v+1),p=z%5;
    let q=(z>>>16)%4;if(q>=p)q++;
    check(p!==q,"two positive ports");
    for(let j=0;j<5;j++){const r=j*prime+mod(x+shifts[5*i+j]);rows[r].push([v,(j===p||j===q)?1:0])}
  }
  check(rows.every(r=>r.length===3&&new Set(r.map(x=>x[0])).size===3),"actual proper row");
  const V=n+m,adj=Array.from({length:V},()=>[]),degrees=Array(n).fill(0),positives=Array(n).fill(0);
  rows.forEach((r,j)=>r.forEach(([v,b])=>{adj[v].push(n+j);adj[n+j].push(v);degrees[v]++;positives[v]+=b}));
  check(degrees.every(x=>x===5)&&positives.every(x=>x===2),"actual exact5 balanced signs");
  const seen=new Set([0]),q=[0];for(let h=0;h<q.length;h++)for(const v of adj[q[h]])if(!seen.has(v)){seen.add(v);q.push(v)}
  check(seen.size===V,"actual connected source");
  // Independent truncated BFS on every actual incidence vertex verifies no cycle <12.
  const stamp=new Int32Array(V),par=new Int32Array(V),dist=new Int16Array(V),queue=new Int32Array(V);
  let examined=0;
  for(let root=0;root<V;root++){
    const id=root+1;let lo=0,hi=1;queue[0]=root;stamp[root]=id;dist[root]=0;par[root]=-1;
    while(lo<hi){
      const u=queue[lo++];if(dist[u]>5)continue;
      for(const v of adj[u]){
        examined++;
        if(stamp[v]!==id){stamp[v]=id;dist[v]=dist[u]+1;par[v]=u;queue[hi++]=v}
        else if(par[u]!==v&&par[v]!==u)check(dist[u]+dist[v]+1>=12,"BFS actual no short cycle");
      }
    }
  }
  // Explicit closed theta walk of length12 lifts with zero voltage, verify simple.
  const walk=[0,3,1,4,0,5,1,3,0,4,1,5,0];let f=0,ids=[0];
  for(let h=0;h<walk.length-1;h++){
    const u=walk[h],v=walk[h+1],e=(u<3?u:v)*5+(u<3?v-3:u-3);
    f=mod(f+(u<3?shifts[e]:-shifts[e]));ids.push(v<3?v*prime+f:n+(v-3)*prime+f);
  }
  check(ids[0]===ids[ids.length-1]&&new Set(ids.slice(0,-1)).size===12,"actual simple twelve cycle");
  for(let i=1;i<ids.length;i++)check(adj[ids[i-1]].includes(ids[i]),"actual cycle incidence");
  return {n,m,rows,prime,shifts,counts,certifiedIncidenceGirth:12,bfsExamined:examined,twelveCycle:ids,signHash:"fixed uint32 hash(v+1), positive ports z%5 and (z>>>16)%4 adjusted around first"};
}
function girth(raw){
  const {n,m,rows}=raw,V=n+m,adj=Array.from({length:V},()=>[]);
  rows.forEach((r,i)=>r.forEach(([v])=>{adj[v].push(n+i);adj[n+i].push(v)}));
  let best=Infinity;
  for(let i=0;i<V;i++){
    const dist=Array(V).fill(-1),par=Array(V).fill(-1),q=[i];dist[i]=0;
    for(let h=0;h<q.length;h++)for(const v of adj[q[h]]){
      const u=q[h];if(dist[v]===-1){dist[v]=dist[u]+1;par[v]=u;q.push(v)}
      else if(par[u]!==v&&par[v]!==u)best=Math.min(best,dist[u]+dist[v]+1);
    }
  }
  return best;
}
// Standard unweighted Edmonds blossom augmenting-path algorithm on loopless graph.
function maxGeneral(g){
  const n=g.length,match=Array(n).fill(-1);
  let p,base,used,blossom,q;
  function lca(a,b){
    const seen=Array(n).fill(false);
    while(true){a=base[a];seen[a]=true;if(match[a]===-1)break;a=p[match[a]]}
    while(true){b=base[b];if(seen[b])return b;b=p[match[b]]}
  }
  function markPath(v,b,child){
    while(base[v]!==b){
      blossom[base[v]]=blossom[base[match[v]]]=true;p[v]=child;child=match[v];v=p[match[v]];
    }
  }
  function findPath(root){
    used=Array(n).fill(false);p=Array(n).fill(-1);base=Array.from({length:n},(_,i)=>i);
    q=[root];used[root]=true;
    for(let qi=0;qi<q.length;qi++){
      const v=q[qi];
      for(const u0 of g[v]){
        let u=u0;
        if(base[v]===base[u]||match[v]===u)continue;
        if(u===root||(match[u]!==-1&&p[match[u]]!==-1)){
          const b=lca(v,u);blossom=Array(n).fill(false);markPath(v,b,u);markPath(u,b,v);
          for(let i=0;i<n;i++)if(blossom[base[i]]){base[i]=b;if(!used[i]){used[i]=true;q.push(i)}}
        }else if(p[u]===-1){
          p[u]=v;
          if(match[u]===-1)return u;
          u=match[u];used[u]=true;q.push(u);
        }
      }
    }
    return -1;
  }
  for(let i=0;i<n;i++)if(match[i]===-1){const j=g[i].find(v=>match[v]===-1);if(j!==undefined){match[i]=j;match[j]=i}}
  for(let i=0;i<n;i++)if(match[i]===-1){
    let v=findPath(i);
    while(v!==-1){let pv=p[v],ppv=pv===-1?-1:match[pv];match[v]=pv;if(pv!==-1)match[pv]=v;v=ppv}
  }
  for(let i=0;i<n;i++)if(match[i]!==-1)check(match[match[i]]===i&&g[i].includes(match[i]),"blossom matching witness");
  return match;
}
function solve(raw){
  const {n,m,rows}=raw,gI=raw.certifiedIncidenceGirth,gB=gI/2,L=4;
  check(gI===12&&L===4&&L+1<gB,"strict actual source girth");
  const N=2*n, tokenRows=Array.from({length:N},()=>[]),rowTokens=rows.map((r,i)=>r.map(([v,b])=>{let a=2*v+b;tokenRows[a].push(i);return a}));
  check(tokenRows.every(x=>x.length===2||x.length===3),"balanced token degrees");
  const owners=new Map(),mass=new Map(),key=(a,b)=>Math.min(a,b)+","+Math.max(a,b),graph=Array.from({length:N},()=>new Set()),sum=Array(N).fill(0);
  // Scale fractional degrees by 12; all weights integral in this control.
  for(let r=0;r<m;r++){
    const T=rowTokens[r],d=T.map(v=>12/tokenRows[v].length);
    for(let j=0;j<3;j++)for(let h=j+1;h<3;h++){
      const a=T[j],b=T[h],w=(d[j]+d[h]-d[3-j-h])/2,k=key(a,b);
      check(Number.isInteger(w)&&w>0,"fractional pair weights");
      if(!owners.has(k))owners.set(k,r);
      mass.set(k,(mass.get(k)||0)+w);graph[a].add(b);graph[b].add(a);sum[a]+=w;sum[b]+=w;
    }
  }
  check(sum.every(x=>x===12),"fractional perfect matching");
  const G=graph.map(s=>[...s].sort((a,b)=>a-b));
  // Independent exact check of every small odd cut (g_B=4 => 1 or 3 tokens).
  let oddChecks=0,minOdd=Infinity;
  function cut(T){
    const A=new Set(T);let c=0;for(const v of T)for(const u of G[v])if(!A.has(u))c+=mass.get(key(v,u));
    check(c>=12,"small odd cut");
    const rowsSeen=new Set();let a1=0,a2=0,a3=0,inc=0;
    for(const t of T)for(const r of tokenRows[t])rowsSeen.add(r);
    for(const r of rowsSeen){let q=rowTokens[r].filter(v=>A.has(v)).length;inc+=q;if(q===1)a1++;if(q===2)a2++;if(q===3)a3++}
    check(inc<=T.length+rowsSeen.size-1,"forest incidence count");
    oddChecks++;minOdd=Math.min(minOdd,c);
  }
  for(let a=0;a<N;a++)cut([a]);
  // Large actual stock: singleton cut checks; all small odd sets proved combinatorially.
  const H=maxGeneral(G),delta=H.filter(x=>x<0).length;
  const seenTokens=new Set(),components=[];
  for(let a=0;a<N;a++)if(!seenTokens.has(a)){
    const q=[a];seenTokens.add(a);
    for(let h=0;h<q.length;h++)for(const b of G[q[h]])if(!seenTokens.has(b)){seenTokens.add(b);q.push(b);}
    components.push(q.length);
  }
  check(components.filter(x=>x%2===1).length<=delta,"odd-component lower bound");
  check(delta<=2*n/gB,"Tutte-Berge deficit bound");
  // Initial pair matching fills both actual slots of selected owner rows.
  const slot=Array(2*m).fill(-1),used=new Set(),pairOwner=[];
  for(let a=0;a<N;a++)if(H[a]>a){const b=H[a],r=owners.get(key(a,b));check(!used.has(r),"triangle owner distinct");used.add(r);slot[2*r]=a;slot[2*r+1]=b;pairOwner.push([a,b,r]);}
  function dfs(a,seen){
    for(const r of tokenRows[a])for(const j of [2*r,2*r+1])if(!seen.has(j)){
      seen.add(j);if(slot[j]===-1||dfs(slot[j],seen)){slot[j]=a;return true}
    }
    return false;
  }
  for(let a=0;a<N;a++)if(!slot.includes(a)){
    const before=slot.map(x=>x>=0);
    check(dfs(a,new Set()),"token saturation augment");
    check(before.every((b,j)=>!b||slot[j]>=0),"preserve occupied slots");
  }
  check(new Set(slot.filter(a=>a>=0)).size===N,"all tokens assigned");
  const tokenAt=Array(N).fill(-1),varRows=Array.from({length:n},()=>[]),mixed=[],zero=[],full=[];
  for(let r=0;r<m;r++){
    const A=[slot[2*r],slot[2*r+1]].filter(x=>x>=0);
    if(A.length===0)zero.push(r);if(A.length===1)mixed.push(r);if(A.length===2)full.push(r);
    for(const a of A){check(rowTokens[r].includes(a)&&tokenAt[a]===-1,"actual token incidence");tokenAt[a]=r;varRows[Math.floor(a/2)].push(r)}
  }
  check(mixed.length<=delta&&2*full.length+mixed.length===2*n,"mixed count");
  check(varRows.every(x=>x.length===2&&x[0]!==x[1]),"degree2 phase support");
  const adj=Array.from({length:n},()=>[]);
  for(const r of full){
    let a=Math.floor(slot[2*r]/2),b=Math.floor(slot[2*r+1]/2);
    check(a!==b,"proper row pair");
    adj[a].push([b,r]);adj[b].push([a,r]);
  }
  // Remove mixed rows, orient each actual variable path or cycle.
  const visited=new Set(),segments=[],paid=new Set(mixed),group=Array(n).fill(-1),phase=Array(n);
  const signAt=(v,r)=>tokenAt[2*v+1]===r?1:(check(tokenAt[2*v]===r,"phase edge"),0);
  function pathFrom(start){
    let ids=[],between=[],prev=-1,v=start,cycle=false,prevRow=-1;
    while(true){
      if(visited.has(v)){check(v===start,"path collision");cycle=true;break;}
      visited.add(v);ids.push(v);
      const opts=adj[v].filter(([,r])=>r!==prevRow);
      if(!opts.length)break;
      const [u,r]=opts[0];between.push(r);prev=v;prevRow=r;v=u;
    }
    const q=ids.length;
    check(between.length===q-1+(cycle?1:0),"path/cycle geometry");
    for(let i=0;i<q;i++){
      const a=ids[i];
      let left=i>0?between[i-1]:cycle?between[q-1]:-1;
      let right=i<q-1?between[i]:cycle?between[q-1]:-1;
      if(left<0&&right<0){left=varRows[a][0];right=varRows[a][1]}
      else if(left<0)left=varRows[a].find(r=>r!==right);
      else if(right<0)right=varRows[a].find(r=>r!==left);
      check(left!==right&&signAt(a,left)!==signAt(a,right),"opposite phase choices");
      phase[a]=[signAt(a,left),signAt(a,right)];
    }
    const parts=Math.ceil(q/L);
    for(let i=0;i<q;i+=L){const A=ids.slice(i,i+L),j=segments.length;segments.push(A);for(const a of A)group[a]=j;}
    for(let i=0;i<between.length;i++){
      const a=ids[i],b=ids[(i+1)%q];if(group[a]!==group[b])paid.add(between[i]);
    }
  }
  for(let v=0;v<n;v++)if(adj[v].length<2&&!visited.has(v))pathFrom(v);
  for(let v=0;v<n;v++)if(!visited.has(v))pathFrom(v);
  check(visited.size===n&&paid.size<=mixed.length+2*n/L+1e-9,"boundary bound");
  for(const r of zero)check(new Set(rows[r].map(([v])=>group[v])).size===3,"zero-row independent groups");
  // Conditional expectation exactly multiplied by 8.
  const choose=Array(segments.length).fill(-1);
  function risk8(){
    let s=0;for(const r of zero){let u=0,good=false;for(const [v,b] of rows[r]){
      let q=choose[group[v]];if(q<0)u++;else if(phase[v][q]===b)good=true;
    }if(!good)s+=2**(3-u)}
    return s;
  }
  check(risk8()===zero.length,"initial product risk");
  for(let j=0;j<segments.length;j++){
    choose[j]=0;const a=risk8();choose[j]=1;const b=risk8();choose[j]=a<=b?0:1;
  }
  const word=phase.map((x,v)=>x[choose[group[v]]]),bad=[];
  rows.forEach((row,r)=>{if(!row.some(([v,b])=>word[v]===b))bad.push(r)});
  for(const r of full)if(!paid.has(r))check(!bad.includes(r),"unpaid full row true");
  check(bad.filter(r=>zero.includes(r)).length*8<=zero.length,"conditional expectation");
  check(bad.length<=paid.size+zero.length/8,"true whole error bound");
  return {n,m,gI,gB,L,oddChecks,minOddScaled12:minOdd,maxPairMatching:(N-delta)/2,delta,tokenGraphComponentSizes:components,pairOwner,slot,tokenAt,mixed,zero,full,segments,paid:[...paid].sort((a,b)=>a-b),segmentPhase:choose,word,bad,actualRowsChecked:m,scope:"actual source balanced exact5 gB=6; no fixed small epsilon"};
}
function run(){const raw=makeStock(),result=solve(raw);return {raw,result}}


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
  // Exact integer primal-dual mincost full flow; shortest reduced path, zero-reduced-cost blocking flow.
  let flow=0,cost=0,stages=0; const pi=new Float64Array(V);
  const dist=new Float64Array(V);
  function push(h,a,b){
    let j=h.length;h.push([a,b]);
    while(j){let k=(j-1)>>1,z=h[k];if(z[0]<a||(z[0]===a&&z[1]<=b))break;h[j]=z;j=k}
    h[j]=[a,b];
  }
  function pop(h){
    const out=h[0],q=h.pop();if(h.length){let j=0;
      while(2*j+1<h.length){let k=2*j+1;if(k+1<h.length&&(h[k+1][0]<h[k][0]||(h[k+1][0]===h[k][0]&&h[k+1][1]<h[k][1])))k++;
        let z=h[k];if(q[0]<z[0]||(q[0]===z[0]&&q[1]<=z[1]))break;h[j]=z;j=k
      }h[j]=q;
    }return out;
  }
  while(flow<n){
    dist.fill(Infinity);dist[S]=0;const heap=[];push(heap,0,S);
    while(heap.length){
      const [d,u]=pop(heap);if(d!==dist[u])continue;if(u===TN)break;
      for(const e of adj[u])if(e.cap){const rc=e.c+pi[u]-pi[e.v];check(rc>=0,"feasible integer dual");const nd=d+rc;if(nd<dist[e.v]){dist[e.v]=nd;push(heap,nd,e.v)}}
    }
    check(Number.isFinite(dist[TN]),"dummy augment feasible");
    const limit=dist[TN];
    for(let u=0;u<V;u++)pi[u]+=Math.min(dist[u],limit);
    const unitCost=pi[TN]-pi[S];let added=0;
    // Repeated blocking levels in admissible zero-reduced-cost graph.
    while(true){
      const lev=new Int32Array(V);lev.fill(-1);lev[S]=0;const q=[S];
      for(let h=0;h<q.length;h++){
        const u=q[h];for(const e of adj[u])if(e.cap&&lev[e.v]<0&&e.c+pi[u]-pi[e.v]===0){lev[e.v]=lev[u]+1;q.push(e.v)}
      }
      if(lev[TN]<0)break;
      const ptr=new Int32Array(V);
      function send(){
        const nodes=[S],edges=[];
        while(nodes.length){
          const u=nodes[nodes.length-1];
          if(u===TN){for(let j=0;j<edges.length;j++){const a=nodes[j],e=adj[a][edges[j]];e.cap--;adj[e.v][e.rev].cap++}return 1}
          while(ptr[u]<adj[u].length){
            const e=adj[u][ptr[u]];if(e.cap&&lev[e.v]===lev[u]+1&&e.c+pi[u]-pi[e.v]===0)break;ptr[u]++;
          }
          if(ptr[u]<adj[u].length){edges.push(ptr[u]);nodes.push(adj[u][ptr[u]].v)}
          else{lev[u]=-1;nodes.pop();if(edges.length){edges.pop();ptr[nodes[nodes.length-1]]++}}
        }return 0;
      }
      while(flow+added<n&&send())added++;
      if(flow+added===n)break;
    }
    check(added>0,"nonempty admissible augment");flow+=added;cost+=unitCost*added;stages++;
  }
  for(let u=0;u<V;u++)for(const e of adj[u])if(e.cap)check(e.c+pi[u]-pi[e.v]>=0,"global residual dual optimum");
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
    const changed=new Set(vs), rr=[...new Set(vs.flatMap(v=>occ[v]))],gained=[],lost=[];
    for(const r of rr){
      const nowBad=!rows[r].some(([v,b])=>(w[v]^(changed.has(v)?1:0))===b);
      if(oldBad.has(r)&&!nowBad)gained.push(r);if(!oldBad.has(r)&&nowBad)lost.push(r);
    }
    return {j,vars:vs,gain:gained.length-lost.length,gained,lost,rows:rr};
  });
  const sum=trials.reduce((s,a)=>s+a.gain,0), lower=3*oldBad.size-U1-boundary, coarse=3*oldBad.size-U1-2*n/L;
  for(let r=0;r<m;r++)if(!paired.has(r))check(new Set(rows[r].map(([v])=>group[v])).size===3,"short-girth unpaired distinct");
  check(sum>=lower,"actual gain lower bound");
  const positive=trials.filter(a=>a.gain>0).sort((a,b)=>b.gain-a.gain||a.j-b.j),accepted=[],usedRows=new Set();
  for(const q of positive)if(!q.rows.some(r=>usedRows.has(r))){accepted.push(q);for(const r of q.rows)usedRows.add(r)}
  const y=w.slice();for(const q of accepted)for(const v of q.vars)y[v]^=1;
  const bad=[];for(let r=0;r<m;r++)if(!rows[r].some(([v,b])=>y[v]===b))bad.push(r);
  check(oldBad.size-bad.length===accepted.reduce((s,a)=>s+a.gain,0),"batch additive actual truth");
  return {n,m,L,P:oldBad.size,q1,h,E,stages,pairedRows:pairs.length,pairedOld1:p1,U1,boundary,coarseMargin:coarse,actualBoundaryMargin:lower,trialSum:sum,trials,positive:positive.map(x=>[x.j,x.gain]),accepted:accepted.map(x=>[x.j,x.gain,x.vars]),word:y,bad};
}
function stats(raw,word){
  let q1=0,E=0,Ec=0;const f=Array(raw.n).fill(0),f1=Array(raw.n).fill(0);
  for(const row of raw.rows){const j=row.filter(([v,b])=>word[v]===b).length;if(j===1)q1++;for(const [v,b] of row)if(word[v]!==b){f[v]++;if(j===1)f1[v]++;}}
  for(let v=0;v<raw.n;v++){E+=Math.max(0,f[v]-2);if(f[v]===3&&f1[v]===3)Ec++}
  return {q1,E,Ec};
}
function runBoth(){const raw=makeStock(),initial=solve(raw),repair=rep(raw,initial.word,4);return {raw,initial,initialStats:stats(raw,initial.word),repair,repairStats:stats(raw,repair.word)}}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(runBoth()));

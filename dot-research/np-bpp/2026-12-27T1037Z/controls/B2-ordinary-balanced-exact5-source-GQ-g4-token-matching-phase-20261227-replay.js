/* Fixed actual balanced exact5 source control from explicit 27 singular GF(2)^6 vectors.
   No dependencies. Node.js: node B2-balanced-exact5-source-GQ-g4-token-matching-phase-replay.js
*/
const check=(x,m)=>{if(!x)throw Error(m)};
function makeStock(){
  const bit=(x,i)=>(x>>i)&1;
  const Q=x=>(bit(x,0)&bit(x,1))^(bit(x,2)&bit(x,3))^bit(x,4)^bit(x,5)^(bit(x,4)&bit(x,5));
  const points=[];for(let x=1;x<64;x++)if(Q(x)===0)points.push(x);
  const id=new Map(points.map((x,i)=>[x,i])),triples=new Map();
  for(let i=0;i<points.length;i++)for(let j=i+1;j<points.length;j++){
    let w=points[i]^points[j];if(id.has(w)){let a=[i,j,id.get(w)].sort((x,y)=>x-y);triples.set(a.join(","),a)}
  }
  const r=[...triples.values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2]);
  const cnt=Array(points.length).fill(0);
  for(const row of r)for(const v of row)cnt[v]++;
  check(points.length===27&&r.length===45&&cnt.every(x=>x===5),"quadratic stock degree");
  const seen=Array(points.length).fill(0);
  const rows=r.map(row=>row.map(v=>[v,seen[v]++<2?1:0]));
  return {n:points.length,m:rows.length,points,rows,Q:"x0*x1+x2*x3+x4+x5+x4*x5 over GF(2)"};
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
  for(let i=0;i<n;i++)if(match[i]===-1){
    let v=findPath(i);
    while(v!==-1){let pv=p[v],ppv=pv===-1?-1:match[pv];match[v]=pv;if(pv!==-1)match[pv]=v;v=ppv}
  }
  for(let i=0;i<n;i++)if(match[i]!==-1)check(match[match[i]]===i&&g[i].includes(match[i]),"blossom matching witness");
  return match;
}
function solve(raw){
  const {n,m,rows}=raw,gI=girth(raw),gB=gI/2,L=gB-2;
  check(gI===8&&L>=1&&L+1<gB,"strict actual source girth");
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
  for(let a=0;a<N;a++)for(let b=a+1;b<N;b++)for(let c=b+1;c<N;c++)cut([a,b,c]);
  const H=maxGeneral(G),delta=H.filter(x=>x<0).length;
  const seenTokens=new Set(),components=[];
  for(let a=0;a<N;a++)if(!seenTokens.has(a)){
    const q=[a];seenTokens.add(a);
    for(let h=0;h<q.length;h++)for(const b of G[q[h]])if(!seenTokens.has(b)){seenTokens.add(b);q.push(b);}
    components.push(q.length);
  }
  check(components.filter(x=>x%2===1).length===delta,"independent odd-component max matching lower bound");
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
  return {n,m,gI,gB,L,oddChecks,minOddScaled12:minOdd,maxPairMatching:(N-delta)/2,delta,tokenGraphComponentSizes:components,pairOwner,slot,tokenAt,mixed,zero,full,segments,paid:[...paid].sort((a,b)=>a-b),segmentPhase:choose,word,bad,actualRowsChecked:m,scope:"actual source balanced exact5 gB=4; no fixed small epsilon"};
}
function run(){const raw=makeStock(),result=solve(raw);return {raw,result}}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(run()));


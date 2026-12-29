
"use strict";
const assert=(x,msg)=>{if(!x)throw Error(msg||"assert")};
const sum=a=>a.reduce((s,x)=>s+x,0);
const product=a=>a.reduce((s,x)=>s*x,1);
const key=a=>a.join(",");
function words(m){let n=product(m);return Array.from({length:n},(_,h)=>m.map(s=>{let z=h%s;h=(h-z)/s;return z}));}
function RNG(seed){let x=seed>>>0;return m=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return (x>>>8)%m};}
function switchAt(h,v,i,m,seed,id){
  if(id)return -1;
  let hash=(seed+Math.imul(31337,i+1))>>>0;
  for(const z of h.slice(i+1))hash=Math.imul(hash^z,16777619)>>>0;
  for(const z of v.slice(0,i))hash=Math.imul(hash^z,16777619)>>>0;
  return hash%(m[i]+1)-1;
}
function outputs(w,m,seed,identity){
  return w.map(h=>{
    let v=[];
    for(let i=0;i<m.length;i++){
      let z=h[i],j=switchAt(h,v,i,m,seed,identity);
      v.push(j<0||z<j?z:z===j?m[i]-1:z-1);
    }return v;
  });
}
function tupleCompare(a,b){for(let i=0;i<a.length;i++)if(a[i]!==b[i])return a[i]-b[i];return 0}
function pair(h,g){assert(h!==g);return h<g?h+","+g:g+","+h}
function queryHits(t,a,y){
  const {w,v,m,d,n}=t;
  const H=Array.from({length:d},()=>[]);
  for(let h=0;h<n;h++){
    let i=d-1;while(i>=0&&w[h][i]===a[i])i--;
    if(i<0||w[h][i]<a[i])continue;
    let j=0;while(j<d&&v[h][j]===y[j])j++;
    if(j>i||(j===i&&Math.min(v[h][i],y[i])>=w[h][i]))H[i].push(h);
  }
  const adjacent=[];
  const byLine=[];
  for(let i=0;i<d;i++){
    const line=t.lines[i].get(key([...a.slice(i+1),"|",...y.slice(0,i)]))||[];
    const actual=line.filter(h=>w[h][i]>a[i]&&(v[h][i]===y[i]||Math.min(v[h][i],y[i])>=w[h][i]));
    assert(key(actual.slice().sort((a,b)=>a-b))===key(H[i].slice().sort((a,b)=>a-b)),"local true line versus global first difference");
    const S=new Set(actual);let A=[];
    for(let j=1;j<line.length;j++)if(S.has(line[j-1])&&S.has(line[j]))A.push(pair(line[j-1],line[j]));
    assert(A.length+2>=actual.length,"survivor interval runs");
    adjacent.push(A);byLine.push(actual);
  }
  return {H:byLine,adjacent,k:sum(H.map(x=>x.length)),A:sum(adjacent.map(x=>x.length))};
}
function trie(w,d){
  let nodes=[],leaf=[];
  const mk=(parent,depth,digit)=>{let o={id:nodes.length,parent,depth,digit,ch:new Map(),labels:[]};nodes.push(o);return o};
  const root=mk(null,0,null);
  for(let h=0;h<w.length;h++){
    let u=root;u.labels.push(h);
    for(let i=d-1;i>=0;i--){
      let z=w[h][i];if(!u.ch.has(z))u.ch.set(z,mk(u,u.depth+1,z));
      u=u.ch.get(z);u.labels.push(h);
    }leaf[h]=u;
  }
  let light=0,maxLight=0;
  for(const u of nodes){
    u.heavy=[...u.ch.values()].sort((x,y)=>y.labels.length-x.labels.length||x.digit-y.digit)[0]||null;
    u.mass=u.labels.length;
  }
  for(const h of leaf){let x=h,count=0;while(x.parent){if(x.parent.heavy!==x){assert(x.mass*2<=x.parent.mass);count++}x=x.parent;}
    assert(count<=Math.floor(Math.log2(w.length)+1e-8));light+=count;maxLight=Math.max(maxLight,count);}
  return {root,nodes,leaf,light,maxLight};
}
function prepare(m,w,seed,identity){
  const d=m.length,n=w.length,v=outputs(w,m,seed,identity),T=trie(w,d);
  for(let i=0;i<=d;i++)assert(new Set(w.map((h,j)=>key([...h.slice(i),"|",...v[j].slice(0,i)]))).size===n,"restricted mixed injectivity");
  const lines=[],adjInv=Array.from({length:d},()=>new Set()),lightCharges=new Map();
  for(let i=0;i<d;i++){
    const map=new Map();
    for(let h=0;h<n;h++){
      const ky=key([...w[h].slice(i+1),"|",...v[h].slice(0,i)]);
      if(!map.has(ky))map.set(ky,[]);
      map.get(ky).push(h);
    }
    for(const ary of map.values()){
      ary.sort((a,b)=>w[a][i]-w[b][i]);assert(new Set(ary.map(h=>w[h][i])).size===ary.length,"one survivor per entrance");
      for(let j=1;j<ary.length;j++){
        let [h,g]=[ary[j-1],ary[j]];adjInv[i].add(pair(h,g));
        let u=T.root;for(let k=d-1;k>i;k--)u=u.ch.get(w[h][k]);
        assert(u.ch.has(w[g][i])&&u.ch.has(w[h][i]),"actual trie prefix");
        let l=u.heavy.digit!==w[h][i]?h:g;
        assert(u.heavy.digit!==w[l][i],"light adjacent endpoint");
        let ck=l+":"+u.id;lightCharges.set(ck,(lightCharges.get(ck)||0)+1);
      }
    }lines.push(map);
  }
  assert([...lightCharges.values()].every(x=>x<=2),"each label light ancestor adjacent at most twice");
  assert(sum(adjInv.map(s=>s.size))<=2*T.light,"global light charge");
  return {m,w,v,d,n,T,lines,adjInv,adjInventory:sum(adjInv.map(s=>s.size)),mixedChecks:n*(d+1),chargedLightAncestors:lightCharges.size};
}
function tRange(t,h,i){
  const {m,v,w,d}=t,z=w[h][i],pi=v[h][i],a=Array(d).fill(0),b=m.map(x=>x-1);
  for(let j=0;j<i;j++){a[j]=v[h][j];b[j]=v[h][j];}
  if(pi>=z)a[i]=z;else a[i]=b[i]=pi;
  return {h,i,a,b};
}
function pathInventory(t,nodes){
  // A fixed path's every off-path label is represented at most once.
  let R=[];
  for(let j=0;j+1<nodes.length;j++){
    const u=nodes[j],child=nodes[j+1],i=t.d-1-u.depth;
    for(const [z,other] of u.ch){
      if(z<=child.digit)continue;
      for(const h of other.labels)R.push(tRange(t,h,i));
    }
  }
  assert(new Set(R.map(r=>r.h)).size===R.length,"off-path label uniqueness");
  // Sort by divergence depth (i decreasing) and stable label order.
  R.sort((u,v)=>v.i-u.i||u.h-v.h);
  const rank=new Map(R.map((r,j)=>[r.h,j]));
  const events=[];
  function succ(x){let y=x.slice();for(let i=y.length-1;i>=0;i--){if(y[i]+1<t.m[i]){y[i]++;return y}y[i]=0}return null}
  for(const r of R){
    events.push({x:r.a,h:r.h,kind:1});
    const next=succ(r.b);if(next)events.push({x:next,h:r.h,kind:-1});
  }
  events.sort((a,b)=>tupleCompare(a.x,b.x)||a.kind-b.kind||a.h-b.h);
  const active=[],pairs=new Set();
  for(const e of events){
    if(e.kind===1){
      let k=0;while(k<active.length&&rank.get(active[k])<rank.get(e.h))k++;
      if(k>0)pairs.add(pair(active[k-1],e.h));
      if(k<active.length)pairs.add(pair(active[k],e.h));
      active.splice(k,0,e.h);
    }else{
      let k=active.indexOf(e.h);assert(k>=0,"interval event sanity");
      if(k>0&&k+1<active.length)pairs.add(pair(active[k-1],active[k+1]));
      active.splice(k,1);
    }
  }
  assert(pairs.size<=3*R.length,"sweep inventory");
  return {nodes,R,pairs,events:events.length};
}
function buildBands(t,K){
  let bands=[],byRoot=new Map(),massByDepth=new Map();
  function recur(root,dep){
    const id=bands.length,skel=new Set(),paths=[],children=[];
    const b={id,root,dep,skel,paths,children};bands.push(b);byRoot.set(root.id,b);
    massByDepth.set(dep,(massByDepth.get(dep)||0)+root.mass);
    function dfs(u,path){
      assert(u.mass*K>root.mass,"skeleton strict mass");
      skel.add(u.id);const nn=[...path,u];
      const inside=[...u.ch.values()].filter(c=>c.mass*K>root.mass);
      if(!inside.length)paths.push(pathInventory(t,nn));
      for(const c of u.ch.values()){
        if(c.mass*K>root.mass)dfs(c,nn);else children.push(c);
      }
    }dfs(root,[]);
    assert(paths.length<=K&&paths.length>0,"skeleton leaves mass");
    assert(sum(paths.map(p=>p.R.length))<=K*root.mass,"total paths label slots");
    for(const c of children)recur(c,dep+1);
  }recur(t.T.root,0);
  assert([...massByDepth.values()].every(s=>s<=t.n),"disjoint band root masses per depth");
  assert(Math.max(...massByDepth.keys())<=Math.floor(Math.log(t.n)/Math.log(K)+1e-8),"band depth bound");
  let paths=bands.flatMap(b=>b.paths),pairs=sum(paths.map(p=>p.pairs.size)),slots=sum(paths.map(p=>p.R.length));
  return {K,bands,byRoot,massByDepth,paths,pairs,slots};
}
function checkBandQuery(t,B,a,y,Q){
  let b=B.bands[0],used=0,exitHits=0,pathHits=0,pathPairs=0,checks=0,charges=[];
  const seen=[];
  while(b){
    used++;
    let u=b.root,after=null,exitI=-1;
    while(u.depth<t.d){
      const i=t.d-1-u.depth,c=u.ch.get(a[i]);
      if(!c||!b.skel.has(c.id)){after=c||null;exitI=i;break;}
      u=c;
    }
    const p=b.paths.find(p=>p.nodes.includes(u));assert(p,"path extension");
    // All nodes earlier than the last matching skeleton node are followed.
    const hh=p.R.filter(r=>r.i>exitI&&tupleCompare(r.a,y)<=0&&tupleCompare(y,r.b)<=0);
    // r.i>exitI suffices since p starts at this band root and divergence is
    // at a skeleton node. At a terminal physical leaf, exitI=-1.
    const expected=[];
    for(let i=t.d-1-b.root.depth;i>exitI;i--)expected.push(...Q.H[i]);
    assert(key(hh.map(r=>r.h).sort((a,b)=>a-b))===key(expected.slice().sort((a,b)=>a-b)),"sweep prefixes equal actual true hits");
    pathHits+=hh.length;seen.push(...hh.map(r=>r.h));checks+=hh.length;
    for(let j=1;j<hh.length;j++){
      const ky=pair(hh[j-1].h,hh[j].h);
      assert(p.pairs.has(ky),"global adjacent sweep pair");
      pathPairs++;charges.push({band:b.id,path:b.paths.indexOf(p),pair:ky});
    }
    if(exitI>=0){
      exitHits+=Q.H[exitI].length;seen.push(...Q.H[exitI]);
      assert(Q.H[exitI].length<=Q.adjacent[exitI].length+2,"exit adjacency");
    }
    b=after?B.byRoot.get(after.id):null;
  }
  assert(new Set(seen).size===seen.length&&seen.length===Q.k,"partition all actual hits");
  assert(exitHits<=Q.A+2*used&&pathPairs>=pathHits-used,"combined charges");
  return {used,exitHits,pathHits,pathPairs,checks,charges};
}
function testBank(m,w,seed,identity,queries,thresholds){
  const t=prepare(m,w,seed,identity),B=thresholds.map(K=>buildBands(t,K));
  let queriesDone=0,hits=0,markChecks=0,adjChecks=0,maxK=0,lightQueries=0,fixtureStats=B.map(b=>({K:b.K,bands:b.bands.length,paths:b.paths.length,pairInventory:b.pairs,intervalSlots:b.slots,events:sum(b.paths.map(p=>p.events)),maxBandDepth:Math.max(...b.massByDepth.keys()),hits:0,pairs:0,exitHits:0,weakLight:0,strictLight:0,strictPairCharge:0,maxUsed:0}));
  const qs=[];
  for(const [a,y] of queries){
    const Q=queryHits(t,a,y);queriesDone++;hits+=Q.k;markChecks+=t.n;adjChecks+=t.d;maxK=Math.max(maxK,Q.k);
    const Qs=B.map((b,j)=>{
      const Z=checkBandQuery(t,b,a,y,Q),F=fixtureStats[j];
      F.hits+=Z.pathHits;F.pairs+=Z.pathPairs;F.exitHits+=Z.exitHits;F.maxUsed=Math.max(F.maxUsed,Z.used);
      if(Q.k>=2&&Q.A*4<Q.k){F.weakLight++;if(8*Z.exitHits<=3*Q.k&&4*Z.used<=Q.k){assert(4*Z.pathPairs>=Q.k,"sufficient light pair charge");F.strictLight++;F.strictPairCharge+=Z.pathPairs}}
      return Z;
    });
    qs.push({Q,Qs});
  }
  const packs=[];
  for(const cap of [1,2]){
    const P=new Map(),chosen=[];
    for(const item of qs.filter(x=>x.Q.k>=2).sort((x,y)=>y.Q.k-x.Q.k)){
      const lbl=item.Q.H.flat(),ps=[];
      for(let i=0;i<lbl.length;i++)for(let j=i+1;j<lbl.length;j++)ps.push(pair(lbl[i],lbl[j]));
      if(ps.some(p=>(P.get(p)||0)>=cap))continue;
      ps.forEach(p=>P.set(p,(P.get(p)||0)+1));chosen.push(item);
    }
    assert([...P.values()].every(x=>x<=cap));
    const adj=sum(chosen.map(x=>x.Q.A));assert(adj<=cap*t.adjInventory,"global adjacency capacity");
    for(let j=0;j<B.length;j++){
      const C=new Map();
      for(const q of chosen)for(const p of q.Qs[j].charges){const ky=p.band+":"+p.path+":"+p.pair;C.set(ky,(C.get(ky)||0)+1);}
      assert([...C.values()].every(x=>x<=cap)&&sum([...C.values()])<=cap*B[j].pairs,"literal sweep codegree capacity");
    }
    packs.push({cap,queries:chosen.length,pairIncidences:sum([...P.values()]),maxCodegree:Math.max(0,...P.values())});
  }
  return {d:m.length,n:w.length,ambientLog2:sum(m.map(x=>Math.log2(x))),identity,queriesDone,hits,maxK,markChecks,adjChecks,mixedChecks:t.mixedChecks,trieNodes:t.T.nodes.length,lightAncestorCharges:t.T.light,adjInventory:t.adjInventory,chargedLightAncestors:t.chargedLightAncestors,plans:fixtureStats,packs};
}
function completeQueries(m){const W=words(m),Q=[];for(const a of W)for(const t of W)Q.push([a,t]);return Q}
function sparseWords(m,N,seed,comb){
  const rng=RNG(seed),W=[],S=new Set();
  function add(h){const k=key(h);if(!S.has(k)){W.push(h);S.add(k)}}
  if(comb)for(let i=0;i<m.length&&W.length<N;i++)add(m.map((rad,j)=>j<=i?Math.min(1,rad-1):0));
  while(W.length<N)add(m.map(z=>rng(z)));
  return W;
}
function sparseQueries(m,w,seed,identity,comb){
  const rng=RNG(seed+2),d=m.length,v=outputs(w,m,seed,identity),Q=[],S=new Set();
  const add=(a,t)=>{let k=key(a)+"|"+key(t);if(!S.has(k)){Q.push([a,t]);S.add(k)}};
  if(comb){for(let i=0;i<d;i++)for(let j=i;j<d;j++){add(m.map((z,k)=>k<i?Math.min(1,z-1):0),m.map((z,k)=>k<=j?Math.min(1,z-1):0));}}
  for(let b=0;b<250;b++)add(m.map(z=>rng(z)),m.map(z=>rng(z)));
  for(let h=0;h<w.length;h++){
    const candidates=w[h].map((z,i)=>z>0?i:-1).filter(i=>i>=0);
    for(let r=0;r<Math.min(8,candidates.length);r++){
      const i=candidates[(r+7*h)%candidates.length],a=w[h].slice(),t=v[h].slice();
      a[i]=w[h][i]-1;
      for(let j=0;j<i;j++)a[j]=rng(m[j]);
      for(let j=i+1;j<d;j++)t[j]=rng(m[j]);
      add(a,t);
    }
  }
  return Q;
}
const reports=[];
for(const m of [[2,3,4],[2,2,3,2],[3,2,3,2]]){
  const W=words(m),Q=completeQueries(m);
  reports.push(testBank(m,W.filter((_,i)=>i%3!==1),7,false,Q,[2,3,8]));
}
for(const cases of [
  {m:Array(24).fill(2),N:48,seed:4,identity:true,comb:true},
  {m:Array(80).fill(2),N:100,seed:7,identity:true,comb:true},
  {m:Array.from({length:35},(_,i)=>2+(i*7)%6),N:70,seed:3,identity:false,comb:false}
]){
  const {m,N,seed,identity,comb}=cases,W=sparseWords(m,N,seed,comb);
  const Q=sparseQueries(m,W,seed,identity,comb);
  reports.push(testBank(m,W,seed,identity,Q,[2,4,16]));
}
const result={banks:reports,totals:{banks:reports.length,queries:sum(reports.map(r=>r.queriesDone)),hits:sum(reports.map(r=>r.hits)),firstDifferenceChecks:sum(reports.map(r=>r.markChecks)),survivorLineChecks:sum(reports.map(r=>r.adjChecks)),mixedChecks:sum(reports.map(r=>r.mixedChecks)),trieNodes:sum(reports.map(r=>r.trieNodes)),adjacencyInventory:sum(reports.map(r=>r.adjInventory)),paths:sum(reports.flatMap(r=>r.plans.map(p=>p.paths))),intervalSlots:sum(reports.flatMap(r=>r.plans.map(p=>p.intervalSlots))),sweepPairInventory:sum(reports.flatMap(r=>r.plans.map(p=>p.pairInventory))),testedSweepPairs:sum(reports.flatMap(r=>r.plans.map(p=>p.pairs))),strictLightQueries:sum(reports.flatMap(r=>r.plans.map(p=>p.strictLight))),strictPairCharges:sum(reports.flatMap(r=>r.plans.map(p=>p.strictPairCharge))),lowCodegreePacks:sum(reports.map(r=>r.packs.length)),packedPairIncidences:sum(reports.flatMap(r=>r.packs.map(p=>p.pairIncidences)))}};
console.log(JSON.stringify(result,null,2));

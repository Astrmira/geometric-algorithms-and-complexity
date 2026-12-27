/* Standalone deterministic exact5 restricted matching-face Monge control, k=6.
   Node.js (no dependencies): node B2-ordinary-source-local-matching-rank-Monge-grid-k6-replay.js
   Generates actual source; compiler/parser derives support from literal rules, no target.
*/
function generate(k=6) {
  if(k%6!==0) throw Error("k must be multiple of 6");
  const t=k*k, rows=[], pads=[];
  let n=2*t;
  const pad=()=>{let z=n,u=n+1,v=n+2;n+=3;pads.push([z,u,v]);return z};
  for(let i=0;i<t;i++) {
    rows.push([[2*i,1],[2*i+1,1],[pad(),1]]);
    rows.push([[2*i,0],[2*i+1,0],[pad(),1]]);
  }
  for(let a=0;a<k;a++)for(let b=0;b<k;b++){
    const i=a*k+b,j=a*k+(b+1)%k,h=((a+1)%k)*k+b;
    rows.push([[2*i,0],[2*j,1],[pad(),1]]);
    rows.push([[2*i+1,1],[2*h+1,0],[pad(),1]]);
  }
  for(let a=0;a<k;a++)for(let b=0;b<k;b++){
    let i=a*k+b, pref=(a+b)%2===0?1:0;
    rows.push([[2*i,pref],[pad(),1],[pad(),1]]);
  }
  for(const [z,u,v] of pads)for(let a=0;a<=1;a++)for(let b=0;b<=1;b++)
    rows.push([[z,0],[u,a],[v,b]]);
  const deg=Array(n).fill(0);for(const row of rows)for(const [v] of row)deg[v]++;
  const old=n, filler=[];
  for(let v=0;v<old;v++)for(let j=deg[v];j<5;j++){
    let a=n++,b=n++;filler.push(a,b);rows.push([[v,0],[a,0],[b,0]]);
  }
  if(filler.length%3) throw Error("partition");
  const q=filler.length/3,A=filler.slice(0,q),B=filler.slice(q,2*q),C=filler.slice(2*q);
  for(let j=0;j<4;j++)for(let i=0;i<q;i++)rows.push([[A[i],0],[B[(i+j)%q],0],[C[(i+2*j)%q],0]]);
  return {k,n,m:rows.length,rows};
}
const ensure=(x,msg)=>{if(!x)throw Error(msg)};
function solve(raw) {
  const {k,n,m,rows}=raw, t=k*k;
  const occ=Array.from({length:n},()=>[]);
  const lit=(r,v)=>rows[r].find(x=>x[0]===v)[1];
  const supportKey=row=>row.map(x=>x[0]).sort((a,b)=>a-b).join(",");
  let groups=new Map(),distinct=new Set();
  rows.forEach((row,r)=>{
    ensure(row.length===3&&new Set(row.map(x=>x[0])).size===3,"proper");
    const key=row.slice().sort((a,b)=>a[0]-b[0]).map(x=>x.join(":")).join(",");
    ensure(!distinct.has(key),"duplicate signed row");distinct.add(key);
    for(const [v,b] of row){ensure(v>=0&&v<n&&(b===0||b===1),"literal");occ[v].push(r)}
    const s=supportKey(row);if(!groups.has(s))groups.set(s,[]);groups.get(s).push(r);
  });
  ensure(occ.every(x=>x.length===5),"exact5");
  // Verify connected ACTUAL incidence.
  let seenV=new Set([0]),seenR=new Set(),queue=[0];
  for(let h=0;h<queue.length;h++){
    let v=queue[h];for(let r of occ[v])if(!seenR.has(r)){seenR.add(r);for(const [u] of rows[r])if(!seenV.has(u)){seenV.add(u);queue.push(u)}}
  }
  ensure(seenV.size===n&&seenR.size===m,"connected");
  // Find actual force-four z=0 gadgets by signed support hash.
  const gadgets=[],fixed=new Map(),aux=new Set(),gadgetVars=new Set();
  for(const [key,rr] of groups){
    if(rr.length<4)continue;
    const vv=key.split(",").map(Number);
    for(const z of vv){
      let [u,v]=vv.filter(x=>x!==z), pat=new Map();
      for(const r of rr)if(lit(r,z)===0)pat.set(2*lit(r,u)+lit(r,v),r);
      if(pat.size===4){
        ensure(!gadgetVars.has(z)&&!gadgetVars.has(u)&&!gadgetVars.has(v),"disjoint force gadgets");
        gadgetVars.add(z);gadgetVars.add(u);gadgetVars.add(v);
        gadgets.push({z,u,v,rr:[0,1,2,3].map(j=>pat.get(j))});
        fixed.set(z,0);aux.add(u);aux.add(v);
      }
    }
  }
  // Actual pure-negative variables may be set0 without harm.
  const pure=[];
  for(let v=0;v<n;v++)if(occ[v].every(r=>lit(r,v)===0)){
    ensure(!fixed.has(v)&&!aux.has(v),"disjoint pure/gadget");pure.push(v);fixed.set(v,0);
  }
  const fixedTrue=(r)=>rows[r].some(([v,b])=>fixed.has(v)&&fixed.get(v)===b);
  for(const v of aux)for(const r of occ[v])ensure(fixedTrue(r),"aux removable only after real fixed witnesses");
  for(const v of aux)fixed.set(v,0);
  // Complementary phase blocks found from actual ++/-- rows with fixed-false third literal.
  const pairs=new Map();
  for(let r=0;r<m;r++){
    const free=rows[r].filter(([v])=>!fixed.has(v)).sort((a,b)=>a[0]-b[0]);
    if(free.length!==2||fixedTrue(r)||free[0][1]!==free[1][1])continue;
    const [a,b]=free.map(x=>x[0]),key=a+","+b;
    if(!pairs.has(key))pairs.set(key,{a,b,rr:{}});
    const p=pairs.get(key);ensure(p.rr[free[0][1]]===undefined,"unique comp row");
    p.rr[free[0][1]]=r;
  }
  const blocks=[...pairs.values()].filter(p=>p.rr[0]!==undefined&&p.rr[1]!==undefined).sort((a,b)=>a.a-b.a);
  const supp=Array.from({length:n},()=>[]),usedRows=new Set(),blockVars=new Set();
  function reserve(v,r){ensure(!usedRows.has(r)&&supp[v].length===0,"reserved incidence collision");ensure(rows[r].some(x=>x[0]===v),"real incidence");supp[v]=[r];usedRows.add(r)}
  for(const p of blocks){
    ensure(!blockVars.has(p.a)&&!blockVars.has(p.b),"disjoint comp variables");
    blockVars.add(p.a);blockVars.add(p.b);
    for(const r of [p.rr[0],p.rr[1]]){ensure(!usedRows.has(r),"unique block row");usedRows.add(r)}
    supp[p.a]=[p.rr[0],p.rr[1]].sort((a,b)=>a-b);
    supp[p.b]=supp[p.a].slice();
  }
  ensure(fixed.size+blockVars.size===n&&blocks.length===t,"all actual variables classified");
  function match(vars,neighbors){
    const owner=new Map();
    function dfs(v,seen){
      for(const r of neighbors(v))if(!seen.has(r)){
        seen.add(r);
        if(!owner.has(r)||dfs(owner.get(r),seen)){owner.set(r,v);return true}
      }
      return false;
    }
    for(const v of vars.slice().sort((a,b)=>a-b))ensure(dfs(v,new Set()),"matching saturation");
    const out=new Map();for(const [r,v] of owner)out.set(v,r);return out;
  }
  for(const g of gadgets){
    const sub=match([g.z,g.u,g.v],v=>g.rr.filter(r=>lit(r,v)===fixed.get(v)).sort((a,b)=>a-b));
    for(const [v,r] of sub)reserve(v,r);
  }
  const pureM=match(pure,v=>occ[v].filter(r=>!usedRows.has(r)&&lit(r,v)===0).sort((a,b)=>a-b));
  for(const [v,r] of pureM)reserve(v,r);
  ensure(supp.every(x=>x.length>=1)&&usedRows.size===n,"full matching face");
  // Actual support components, enumerate local perfect matching profile menus.
  const rAdj=Array.from({length:m},()=>[]);
  for(let v=0;v<n;v++)for(let r of supp[v])rAdj[r].push(v);
  const comps=[],compOf=Array(n).fill(-1),posOf=Array(n).fill(-1);
  let faceDim=0;
  for(let v=0;v<n;v++)if(compOf[v]<0){
    const ids=[],rr=new Set(),ci=comps.length,q=[v];compOf[v]=ci;
    for(let i=0;i<q.length;i++){let a=q[i];ids.push(a);for(let r of supp[a])if(!rr.has(r)){rr.add(r);for(let b of rAdj[r])if(compOf[b]<0){compOf[b]=ci;q.push(b)}}}
    ids.sort((a,b)=>a-b);ids.forEach((v,i)=>posOf[v]=i);
    ensure(ids.length===rr.size,"balanced support component");
    faceDim+=ids.reduce((s,v)=>s+supp[v].length,0)-ids.length-rr.size+1;
    const menus=[],seen=new Set();
    function local(i,used,word,M){
      if(i===ids.length){
        const key=word.join("");if(!seen.has(key)){seen.add(key);menus.push({word:word.slice(),matching:M.slice()})}return;
      }
      const a=ids[i];
      for(const r of supp[a])if(!used.has(r)){used.add(r);word.push(lit(r,a));M.push([a,r,lit(r,a)]);local(i+1,used,word,M);M.pop();word.pop();used.delete(r)}
    }
    local(0,new Set(),[],[]);menus.sort((a,b)=>a.word.join("").localeCompare(b.word.join("")));
    ensure(menus.length===1||menus.length===2,"control local profile rank<=1");
    comps.push({ids,menus});
  }
  const active=comps.map((c,i)=>c.menus.length===2?i:-1).filter(i=>i>=0),aIndex=new Map(active.map((c,i)=>[c,i]));
  ensure(active.length===t&&faceDim===t,"rank control");
  const getbit=(v,states)=>{
    const c=compOf[v],j=aIndex.has(c)?(states.get(aIndex.get(c))??0):0;
    return comps[c].menus[j].word[posOf[v]];
  };
  let constant=0,unaries=Array.from({length:t},()=>[0,0]),pairsCost=new Map(),three=0;
  function evalrow(r,states){return rows[r].some(([v,b])=>getbit(v,states)===b)?0:1}
  for(let r=0;r<m;r++)if(!usedRows.has(r)){
    if(rows[r].some(([v,b])=>{
      const c=comps[compOf[v]],p=posOf[v];
      return c.menus.every(q=>q.word[p]===b);
    }))continue;
    const ids=[...new Set(rows[r].flatMap(([v])=>{
      const c=compOf[v],p=posOf[v],M=comps[c].menus;
      return M.some(a=>a.word[p]!==M[0].word[p])?[aIndex.get(c)]:[]
    }))].sort((a,b)=>a-b);
    if(!ids.length){constant+=evalrow(r,new Map());continue;}
    if(ids.length===1){for(let a=0;a<2;a++)unaries[ids[0]][a]+=evalrow(r,new Map([[ids[0],a]]));continue;}
    if(ids.length===2){
      const [i,j]=ids,key=i+","+j;
      if(!pairsCost.has(key))pairsCost.set(key,{i,j,W:[[0,0],[0,0]]});
      const W=pairsCost.get(key).W;
      for(let a=0;a<2;a++)for(let b=0;b<2;b++)W[a][b]+=evalrow(r,new Map([[i,a],[j,b]]));
    }else three++;
  }
  ensure(three===0&&pairsCost.size===2*t,"pair interaction control");
  // Exact binary Monge mincut construction.
  const coef=Array(t).fill(0),S=t,T=t+1,cap=Array.from({length:t+2},()=>Array(t+2).fill(0));
  for(let i=0;i<t;i++){constant+=unaries[i][0];coef[i]+=unaries[i][1]-unaries[i][0]}
  for(const {i,j,W} of pairsCost.values()){
    const d=W[1][1]-W[1][0]-W[0][1]+W[0][0];
    ensure(d<=0,"Monge");
    constant+=W[0][0];coef[i]+=W[1][0]-W[0][0]+d;coef[j]+=W[0][1]-W[0][0];
    cap[i][j]+=-d;
  }
  for(let i=0;i<t;i++)if(coef[i]>=0)cap[i][T]+=coef[i];else{constant+=coef[i];cap[S][i]+=-coef[i]}
  const orig=cap.map(x=>x.slice());let flow=0,prev;
  while(true){
    prev=Array(t+2).fill(-1);prev[S]=S;const qq=[S];
    for(let h=0;h<qq.length&&prev[T]<0;h++)for(let v=0;v<t+2;v++)if(prev[v]<0&&cap[qq[h]][v]>0){prev[v]=qq[h];qq.push(v)}
    if(prev[T]<0)break;
    let a=Infinity;for(let v=T;v!==S;v=prev[v])a=Math.min(a,cap[prev[v]][v]);
    for(let v=T;v!==S;v=prev[v]){cap[prev[v]][v]-=a;cap[v][prev[v]]+=a}flow+=a;
  }
  let cut=0;for(let u=0;u<t+2;u++)if(prev[u]>=0)for(let v=0;v<t+2;v++)if(prev[v]<0)cut+=orig[u][v];
  ensure(cut===flow,"flow cut equality");
  const select=Array.from({length:t},(_,i)=>prev[i]>=0?1:0);
  const word=Array(n),matching=[];
  for(let c=0;c<comps.length;c++){
    const menu=comps[c].menus[aIndex.has(c)?select[aIndex.get(c)]:0];
    comps[c].ids.forEach((v,i)=>word[v]=menu.word[i]);matching.push(...menu.matching);
  }
  ensure(matching.length===n&&new Set(matching.map(x=>x[0])).size===n&&new Set(matching.map(x=>x[1])).size===n,"matching");
  for(const [v,r,b] of matching)ensure(word[v]===b&&lit(r,v)===b,"actual true match");
  const bad=[];rows.forEach((row,r)=>{if(!row.some(([v,b])=>word[v]===b))bad.push(r)});
  ensure(bad.length===constant+flow&&bad.length===t/2,"actual optimum and analytic bound");
  const interactionDegree=Array(t).fill(0);for(const {i,j} of pairsCost.values()){interactionDegree[i]++;interactionDegree[j]++}
  ensure(interactionDegree.every(x=>x===4),"grid degree");
  const summary={k,t,n,m,actual_exact5:true,force_gadgets:gadgets.length,pure_fillers:pure.length,complement_blocks:blocks.length,support_components:comps.length,support_edges:supp.reduce((a,x)=>a+x.length,0),covered_rows:usedRows.size,global_face_dim:faceDim,global_phase_rank:t,max_local_phase_rank:1,active_pair_interactions:pairsCost.size,monge:true,objective_constant:constant,mincut:flow,actual_B:bad.length,actual_rows_checked:m,boundary_rows_paid:0,scope:"restricted face exact optimum; source exact NO by force/complement/strong implications/opposing unary, not unrestricted MaxSAT or fixed gap"};
  return {summary,word,matching,bad,covered:[...usedRows].sort((a,b)=>a-b),support:supp,pair_graph:[...pairsCost.values()]};
}
function run(){const raw=generate(6),result=solve(raw);return {raw,result}}
if(typeof module!=="undefined"&&require.main===module) console.log(JSON.stringify(run()));


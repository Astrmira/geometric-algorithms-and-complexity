const result=(function replay() {
  const QF=1000003, SEED=2026122701, K=2, mod=x=>{let y=x%QF;return y<0?y+QF:y;};
  const mulmod=(a,b)=>mod(a*b);
  const pow=(a,b)=>{let z=1; while(b){if(b%2)z=mulmod(z,a);a=mulmod(a,a);b=Math.floor(b/2);}return z;};
  const inv=a=>{if(!a)throw Error("zero inverse");return pow(a,QF-2);};
  let rng=SEED>>>0;
  function rnd(){while(true){rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;rng>>>=0; const lim=Math.floor(4294967296/QF)*QF;if(rng<lim)return rng%QF;}}
  const assert=(b,m)=>{if(!b)throw Error(m);};
  const names=[], ids={}; const id=n=>{if(ids[n]===undefined){ids[n]=names.length;names.push(n);}return ids[n];};
  ["v0","v1","v2","v3","a","b","c","d","e","f","g","h","z","j","jp","u","x","y"].forEach(id);
  const rows=[],priceOwner=[]; const row=(l,po=null)=>{rows.push(l.map(([n,b])=>[id(n),b]));priceOwner.push(po===null?null:id(po));};
  const old1=(v,a,b)=>row([[v,0],[a,1],[b,1]]);
  const old0=(v,tag)=>row([[v,1],[`reward_${tag}_p`,1],[`reward_${tag}_q`,1]],v);
  [["v0","a","u"],["v0","c","d"],["v1","b","e"],["v1","d","f"],["v2","a","g"],["v2","c","h"],["v3","e","g"],["v3","f","h"],["u","b","z"],["x","y","j"],["y","x","jp"]].forEach(a=>old1(...a));
  [["v0","v0a"],["v0","v0b"],["v1","v1"],["v2","v2"],["v3","v3a"],["v3","v3b"],["u","u"],["x","x"]].forEach(a=>old0(...a));
  assert(names.length===34&&rows.length===19,"predeclared old counts"); id("dummy0");id("dummy1");
  const oldN=names.length,deg0=Array(oldN).fill(0);
  for(const r of rows)for(const[v,b]of r)deg0[v]++;
  const priced=new Set(["a","c","e","h","z","j","jp"]), fill=[],fillBy={};let pad=0;
  for(let v=0;v<oldN;v++) {
    const nm=names[v];fillBy[nm]=[];
    for(let q=0;q<5-deg0[v];q++){
      const A=`padding_${pad}_A`,B=`padding_${pad}_B`;pad++;
      row([[nm,0],[A,0],[B,0]],priced.has(nm)&&q===0?nm:A);
      fill.push(A,B);fillBy[nm].push(A,B);
    }
  }
  assert(pad===123&&fill.length===246,"predeclared padding count");
  const triples=[[fillBy.v0[0],fillBy.x[0],fillBy.dummy0[0]],[fillBy.v0[1],fillBy.a[0],fillBy.dummy1[0]]];
  const used=new Set(triples.flat()), rem=fill.filter(x=>!used.has(x));assert(rem.length%3===0&&used.size===6,"filler connectivity triples");
  for(let i=0;i<rem.length;i+=3)triples.push(rem.slice(i,i+3));
  for(const [a,b,c] of triples){row([[a,0],[b,0],[c,0]],a);row([[a,1],[b,0],[c,0]],b);row([[a,0],[b,1],[c,0]],a);row([[a,0],[b,0],[c,1]],a);}
  const N=names.length;assert(N===282&&rows.length===470,"raw exact5 counts");
  // Source-only parse uses physical IDs, raw signed rows, and explicit actual unary owner prices only.
  const deg=Array(N).fill(0),pos=Array(N).fill(0),uprice=Array(N).fill(0),owned=Array.from({length:N},()=>[]),incoming=Array(N).fill(0), oldone=[], rawAdj=Array.from({length:N},()=>[]), sig=new Set();
  let oldbad=0,old2=0,old3=0;
  for(let r=0;r<rows.length;r++){const R=rows[r],vs=R.map(x=>x[0]),sigR=R.map(([v,b])=>2*v+b).sort((a,b)=>a-b).join(",");
    assert(new Set(vs).size===3&&!sig.has(sigR),"proper distinct");sig.add(sigR);
    for(const[v,b]of R){deg[v]++;pos[v]+=b;}for(let i=1;i<3;i++){rawAdj[vs[0]].push(vs[i]);rawAdj[vs[i]].push(vs[0]);}
    const tru=R.filter(x=>x[1]===0),fal=R.filter(x=>x[1]===1);
    if(tru.length===0){oldbad++;assert(fal.some(x=>x[0]===priceOwner[r]),"reward owner");uprice[priceOwner[r]]--;}
    else if(tru.length===1){assert(priceOwner[r]===null,"oldone unpriced");let v=tru[0][0],hs=fal.map(x=>x[0]);owned[v].push(r);for(const h of hs)incoming[h]++;oldone.push({r,v,hs});}
    else {if(tru.length===2)old2++;else old3++;assert(tru.some(x=>x[0]===priceOwner[r]),"actual charge owner");uprice[priceOwner[r]]++;}
  }
  assert(deg.every(x=>x===5)&&pos.every(x=>x<=2),"exact5 strict majority");
  const seen=new Set([0]),qq=[0];for(let i=0;i<qq.length;i++)for(const v of rawAdj[qq[i]])if(!seen.has(v)){seen.add(v);qq.push(v);}
  assert(seen.size===N,"actual connected");
  const special=Array.from({length:N},(_,v)=>v).filter(v=>owned[v].length>=2), spSet=new Set(special);
  assert(special.length===4&&special.every(v=>owned[v].length===2&&incoming[v]===0),"source-only marks");
  const ordinary=Array.from({length:N},(_,v)=>v).filter(v=>!spSet.has(v)&&!(owned[v].length===0&&incoming[v]===0&&uprice[v]>=0));
  const oi=new Map(ordinary.map((v,i)=>[v,i]));assert(ordinary.length===14,"retained ordinary count");
  const recByRow=new Map(oldone.map(r=>[r.r,r])), tokenRows=oldone.filter(r=>spSet.has(r.v)), ti=new Map();
  const nodeLabels=ordinary.map(v=>`ordinary:${v}`);
  for(const r of tokenRows){ti.set(r.r,nodeLabels.length);nodeLabels.push(`actual_token:${r.r}`);}
  const mi=new Map();for(const r of oldone){mi.set(r.r,nodeLabels.length);nodeLabels.push(`miss:${r.r}`);}
  const L=nodeLabels.length;assert(L===33&&tokenRows.length===8,"graph dimension");
  const terminals=ordinary.filter(v=>owned[v].length===0).map(v=>oi.get(v)).concat(oldone.map(r=>mi.get(r.r)));
  const arcs=[];const arc=(src,dst,c,tag)=>arcs.push({src,dst,c,tag,z:rnd()});
  for(const r of oldone){const from=spSet.has(r.v)?ti.get(r.r):oi.get(r.v);for(const h of r.hs){assert(oi.has(h),"physical head retained");arc(from,oi.get(h),uprice[h],`actual:${r.r}:${h}`);}arc(from,mi.get(r.r),1,`miss:${r.r}`);}
  for(const z of terminals)for(const v of ordinary)arc(z,oi.get(v),uprice[v],`reset:${z}:${v}`);
  const RK=Math.min(4,terminals.length),U=Array.from({length:RK},()=>terminals.map(()=>rnd())),W=Math.max(...arcs.map(a=>Math.abs(a.c))),SHIFT=L*W,PC=2*SHIFT+1;
  // Exact evaluation/interpolation of projected adjugate; skip only actual singular evaluation points.
  function determinantInverse(t) {
    const M=Array.from({length:L},(_,i)=>Array.from({length:2*L},(_,j)=>(j===i||j===L+i)?1:0)),tp={0:1};for(let w=-W;w<=W;w++)if(w)tp[w]=pow(t, w<0?QF-1+w:w);
    for(const a of arcs)M[a.src][a.dst]=mod(M[a.src][a.dst]-mulmod(a.z,tp[a.c]));
    let det=1;
    for(let j=0;j<L;j++){let p=j;while(p<L&&M[p][j]===0)p++;if(p===L)return null;if(p!==j){[M[p],M[j]]=[M[j],M[p]];det=mod(-det);}
      let piv=M[j][j];det=mulmod(det,piv);let ip=inv(piv);for(let k=j;k<2*L;k++)M[j][k]=mulmod(M[j][k],ip);
      for(let i=0;i<L;i++)if(i!==j&&M[i][j]){let a=M[i][j];for(let k=j;k<2*L;k++)M[i][k]=mod(M[i][k]-mulmod(a,M[j][k]));}
    }
    let shift=pow(t,SHIFT),out=[mulmod(det,shift)];
    for(let a=0;a<RK;a++)for(const tok of tokenRows){let sum=0;for(let i=0;i<terminals.length;i++)sum=mod(sum+mulmod(U[a][i],M[ti.get(tok.r)][L+terminals[i]]));out.push(mulmod(mulmod(det,sum),shift));}
    return out;
  }
  const xs=[],evals=[];let skipped=[],testT=1;
  for(;xs.length<PC&&testT<=4*SHIFT+2;testT++){let vals=determinantInverse(testT);if(vals===null){skipped.push(testT);continue;}xs.push(testT);evals.push(vals);}
  assert(xs.length===PC,"not enough nonsingular interpolation points");
  const trim=a=>{while(a.length&&a[a.length-1]===0)a.pop();return a;};
  const peval=(p,x)=>{let s=0;for(let i=p.length-1;i>=0;i--)s=mod(mulmod(s,x)+p[i]);return s;};
  function interp(ys){let p=[],basis=[1];for(let i=0;i<xs.length;i++){let x=xs[i],del=mulmod(mod(ys[i]-peval(p,x)),inv(peval(basis,x)));for(let j=0;j<basis.length;j++)p[j]=mod((p[j]||0)+mulmod(del,basis[j]));let nb=Array(basis.length+1).fill(0);for(let j=0;j<basis.length;j++){nb[j]=mod(nb[j]-mulmod(x,basis[j]));nb[j+1]=mod(nb[j+1]+basis[j]);}basis=nb;}return trim(p);}
  const polys=Array.from({length:1+RK*tokenRows.length},(_,j)=>interp(evals.map(v=>v[j])));
  let hv=null,ht=testT;for(;ht<QF;ht++){hv=determinantInverse(ht);if(hv)break;}
  assert(hv&&hv.every((v,j)=>v===peval(polys[j],ht)),"holdout interpolation exact");
  function norm(lo,a){let i=0,j=a.length;while(i<j&&!a[i])i++;while(j>i&&!a[j-1])j--;return i===j?{lo:0,a:[]}:{lo:lo+i,a:a.slice(i,j)};}
  const zero={lo:0,a:[]},one={lo:0,a:[1]},val=p=>p.a.length?p.lo:Infinity;
  const neg=p=>p.a.length?{lo:p.lo,a:p.a.map(x=>mod(-x))}:zero;
  function add(p,q){if(!p.a.length)return q;if(!q.a.length)return p;const lo=Math.min(p.lo,q.lo),hi=Math.max(p.lo+p.a.length,q.lo+q.a.length),a=Array(hi-lo).fill(0);for(let i=0;i<p.a.length;i++)a[p.lo-lo+i]=p.a[i];for(let i=0;i<q.a.length;i++)a[q.lo-lo+i]=mod(a[q.lo-lo+i]+q.a[i]);return norm(lo,a);}
  function mul(p,q){if(!p.a.length||!q.a.length)return zero;let a=Array(p.a.length+q.a.length-1).fill(0);for(let i=0;i<p.a.length;i++)if(p.a[i])for(let j=0;j<q.a.length;j++)if(q.a[j])a[i+j]=mod(a[i+j]+mulmod(p.a[i],q.a[j]));return norm(p.lo+q.lo,a);}
  const shiftP=(p,s)=>p.a.length?{lo:p.lo+s,a:p.a}:zero;
  const D0=val(norm(-SHIFT,polys[0]));assert(Number.isFinite(D0),"det Laurent nonzero");
  const dim=1<<RK;const empty=()=>Array(dim).fill(zero);
  function pc(x){let c=0;while(x){x&=x-1;c++;}return c;}
  function wedge(a,b){let out=empty();for(let i=0;i<dim;i++)if(a[i].a.length)for(let j=0;j<dim;j++)if(b[j].a.length&&!(i&j)){let s=0;for(let k=0;k<RK;k++)if(i&(1<<k))s+=pc(j&((1<<k)-1));let p=mul(a[i],b[j]);if(s%2)p=neg(p);out[i|j]=add(out[i|j],p);}return out;}
  const unit=empty();unit[0]=one;
  const tokCols=tokenRows.map((tok,j)=>{let v=empty();for(let a=0;a<RK;a++)v[1<<a]=norm(-SHIFT,polys[1+a*tokenRows.length+j]);return v;});
  const groupVec=special.map(v=>{let g=unit;for(let j=0;j<tokenRows.length;j++)if(tokenRows[j].v===v)g=wedge(g,tokCols[j]);return g.map(p=>shiftP(p,uprice[v]));});
  const vval=v=>Math.min(...v.map(val)), getval=(gs)=>vval(gs.reduce((v,g)=>wedge(v,groupVec[g]),unit)), finite=x=>Number.isFinite(x)?x:null;
  // Cross-multiply each residual by one common pivot per stage: identical min-val pivot order
  // to rational elimination, because common nonzero scaling shifts all coordinate valuations.
  let pivots=0,discarded=0,compressionCalls=0,maxResidualDegree=0;
  function compress(list){compressionCalls++;let work=list.map(x=>({orig:x,r:x.vec})),chosen=[];
    while(work.length){let a=-1,b=-1,m=Infinity;for(let i=0;i<work.length;i++)for(let j=0;j<dim;j++){let v=val(work[i].r[j]);if(v<m){m=v;a=i;b=j;}}
      if(a<0)break;let p=work[a],v=p.r[b];chosen.push(p.orig);pivots++;
      work=work.filter((_,i)=>i!==a).map(z=>{let s=z.r[b],r=z.r.map((q,i)=>add(mul(v,q),neg(mul(s,p.r[i]))));for(const f of r)maxResidualDegree=Math.max(maxResidualDegree,f.a.length);return {orig:z.orig,r};});
    }
    discarded+=list.length-chosen.length;return chosen;
  }
  const subs=(list,max)=>{let out=[];for(let m=0;m<(1<<list.length);m++)if(pc(m)<=max)out.push(list.filter((_,i)=>m&(1<<i)));return out;};
  let dp=Array.from({length:K+1},()=>[]);dp[0]=[{gs:[],vec:unit}];const dpTrace=[];let moduleChecks=0;
  for(let i=0;i<special.length;i++){let nd=Array.from({length:K+1},()=>[]);for(let j=0;j<=K;j++){let cand=dp[j].slice();if(j)for(const w of dp[j-1])cand.push({gs:w.gs.concat(i),vec:wedge(w.vec,groupVec[i])});nd[j]=compress(cand);}dp=nd;
    // Independent finite verification of all future wedge extensions of each state.
    let pre=Array.from({length:i+1},(_,j)=>j),post=Array.from({length:special.length-i-1},(_,j)=>i+1+j);
    for(let j=0;j<=K;j++)for(const ext of subs(post,K-j)){
      let exact=Math.min(...subs(pre,j).filter(a=>a.length===j).map(a=>getval(a.concat(ext))));
      let kept=Math.min(...dp[j].map(w=>getval(w.gs.concat(ext))));assert(exact===kept,"valuation module extension");moduleChecks++;
    }dpTrace.push(dp.map(L=>L.map(x=>x.gs)));
  }
  let estBest={q:Infinity,gs:null};for(let j=0;j<=K;j++)for(const w of dp[j]){let q=vval(w.vec)+(1-2*j)*D0;if(q<estBest.q)estBest={q,gs:w.gs};}
  // Exhaustive actual support + independent augmenting matching for every group set.
  const unix=Array(1<<ordinary.length).fill(0);for(let mask=1;mask<unix.length;mask++){let b=mask&-mask,i=31-Math.clz32(b);unix[mask]=unix[mask^b]+uprice[ordinary[i]];}
  const rowMasks=oldone.map(r=>({sp:spSet.has(r.v)?special.indexOf(r.v):-1,own:spSet.has(r.v)?-1:oi.get(r.v),heads:r.hs.reduce((m,h)=>m|(1<<oi.get(h)),0)}));
  function bestTrue(gs){let sm=gs.reduce((m,i)=>m|(1<<i),0),gc=gs.reduce((s,i)=>s+uprice[special[i]],0),best=Infinity,bmask=0;
    for(let mask=0;mask<unix.length;mask++){
      let active=rowMasks.filter(r=>r.sp>=0?(sm&(1<<r.sp)):(mask&(1<<r.own))),match=Array(ordinary.length).fill(-1);
      function dfs(j,seen){let avail=active[j].heads&mask;while(avail){let lb=avail&-avail;avail^=lb;let h=31-Math.clz32(lb);if(seen[h])continue;seen[h]=true;if(match[h]<0||dfs(match[h],seen)){match[h]=j;return true;}}return false;}
      let m=0;for(let j=0;j<active.length;j++)if(dfs(j,Array(ordinary.length).fill(false)))m++;
      let z=gc+unix[mask]+active.length-m;if(z<best){best=z;bmask=mask;}
    }
    return {q:best,mask:bmask};
  }
  let trueBest=Infinity,truth=[];for(const gs of subs([0,1,2,3],K)){let tr=bestTrue(gs),ev=getval(gs)+(1-2*gs.length)*D0;assert(!Number.isFinite(ev)||ev>=tr.q,"estimator not conservative");trueBest=Math.min(trueBest,tr.q);let supp=gs.map(i=>special[i]).concat(ordinary.filter((_,i)=>tr.mask&(1<<i)));let set=new Set(supp),bad=rows.filter(R=>!R.some(([v,b])=>Number(set.has(v))===b)).length;assert(bad-oldbad<=tr.q,"actual cost majorizer");truth.push({groups:gs,q:tr.q,estimate:finite(ev),support:supp,actual_bad:bad});}
  let winner=truth.find(x=>x.groups.join(",")===estBest.gs.join(","));assert(winner&&winner.q===trueBest&&estBest.q===trueBest,"fixed one-trial optimum");
  return {raw:{N,rows,priceOwner},result:{seed:SEED,prime:QF,raw:{N,clauses:rows.length,oldbad,oldone:oldone.length,old2,old3,connected:seen.size,all_degree5:true,strict_majority:true},prune:{special,ordinary,removed:N-special.length-ordinary.length},graph:{L,arcs:arcs.length,terminals:terminals.length,RK,W,tokenRows:tokenRows.map(x=>x.r)},interpolation:{shift:SHIFT,points:xs.length,singular_points:skipped,holdout:ht,holdout_exact:true,D0,det_poly:norm(-SHIFT,polys[0]),projection:U},dp:{trace:dpTrace,pivots,discarded,compressionCalls,maxResidualDegree,moduleChecks},exhaustive:{group_sets:truth.length,supports_each:1<<ordinary.length,supports_total:truth.length*(1<<ordinary.length),truth},estBest,winner,trueBest}};
})();
const backfillCheck=function backfillCheck(raw,result){
  const {N,rows,priceOwner}=raw,c=Array(N).fill(0),d=Array(N).fill(0),old=[];
  for(let r=0;r<rows.length;r++){let T=rows[r].filter(x=>x[1]===0),F=rows[r].filter(x=>x[1]===1);if(T.length===0)c[priceOwner[r]]--;else if(T.length===1){let owner=T[0][0];d[owner]++;old.push({id:r,owner,heads:F.map(x=>x[0])});}else c[priceOwner[r]]++;}
  const marked=result.prune.special,ordinary=result.prune.ordinary,A=new Set(result.estBest.gs.map(i=>marked[i])),OM=new Map();let n=1;
  for(const v of ordinary){OM.set(v,[n,n+1]);n+=2;}
  const tokens=new Map();for(const r of old)if(A.has(r.owner))tokens.set(r.id,n++);
  const E=[],split=new Map(),rowEdges=new Map();
  function edge(u,v,l,h,w,f=0,tag=""){E.push({u,v,l,h,w,f,tag});return E.length-1;}
  for(const v of ordinary){let [p,q]=OM.get(v);edge(0,p,0,1,0,0,`start:${v}`);split.set(v,edge(p,q,0,1,c[v],0,`split:${v}`));if(d[v]===0)edge(q,0,0,1,0,0,`sink:${v}`);}
  for(const r of old){let from;if(A.has(r.owner)){from=tokens.get(r.id);edge(0,from,1,1,0,1,`mandatory:${r.id}`);}else if(OM.has(r.owner))from=OM.get(r.owner)[1];else continue;
    const ids=[];for(const h of r.heads){if(!OM.has(h))throw Error("invalid source-only head");ids.push({e:edge(from,OM.get(h)[0],0,1,0,0,`head:${r.id}:${h}`),head:h});}
    ids.push({e:edge(from,0,0,1,1,A.has(r.owner)?1:0,`miss:${r.id}`),head:null});rowEdges.set(r.id,ids);
  }
  function feasible(){let b=Array(n).fill(0);for(const e of E){if(e.f<e.l||e.f>e.h)throw Error("bound");b[e.u]-=e.f;b[e.v]+=e.f;}if(b.some(v=>v))throw Error("balance");}
  const objective=()=>E.reduce((s,e)=>s+e.f*e.w,0)+Array.from(A).reduce((s,v)=>s+c[v],0);
  feasible();let initial=objective(),cycleCosts=[],negPaths=[];
  while(true){const R=[];for(let i=0;i<E.length;i++){let e=E[i];if(e.f<e.h)R.push({u:e.u,v:e.v,c:e.w,cap:e.h-e.f,ei:i,sign:1});if(e.f>e.l)R.push({u:e.v,v:e.u,c:-e.w,cap:e.f-e.l,ei:i,sign:-1});}
    let dist=Array(n).fill(0),pred=Array(n).fill(-1),last=-1;for(let it=0;it<n;it++){last=-1;for(let j=0;j<R.length;j++){let e=R[j];if(dist[e.v]>dist[e.u]+e.c){dist[e.v]=dist[e.u]+e.c;pred[e.v]=j;last=e.v;}}if(last<0)break;}
    if(last<0){ // no negative residual cycle; dist is a feasible residual potential
      if(R.some(e=>dist[e.v]>dist[e.u]+e.c))throw Error("bad mincost cert");
      const support=[...A,...ordinary.filter(v=>E[split.get(v)].f===1)].sort((a,b)=>a-b),supp=new Set(support),incoming=Array(N).fill(0),service=[];let paid=0;
      for(const r of old){let opts=rowEdges.get(r.id)||[],chosen=opts.filter(o=>E[o.e].f===1);if(chosen.length!==Number(supp.has(r.owner)))throw Error("owner choice");if(chosen.length){let h=chosen[0].head;if(h===null)paid++;else{if(!supp.has(h)||!r.heads.includes(h))throw Error("head validity");incoming[h]++;}service.push([r.id,h]);}}
      if(incoming.some(x=>x>1))throw Error("repeat");
      let q=support.reduce((s,v)=>s+c[v],0)+paid,bad=rows.filter(R=>!R.some(([v,b])=>Number(supp.has(v))===b)).length;
      if(q!==objective()||q!==result.trueBest||bad-result.raw.oldbad>q)throw Error("backfill objective");
      return {nodes:n,edges:E.length,initial_cost:initial,cycleCosts,cycle_count:cycleCosts.length,negative_cycle_receipt:negPaths,potential:dist,residual_inequalities:R.length,support,service,paid,cost:q,actual_bad:bad,exact_match_to_exhaustive:q===result.trueBest};
    }
    let v=last;for(let i=0;i<n;i++){if(pred[v]<0)throw Error("no predecessor");v=R[pred[v]].u;}
    const start=v,cycle=[];do{let j=pred[v];if(j<0)throw Error("cycle predecessor");cycle.push(R[j]);v=R[j].u;if(cycle.length>n)throw Error("cycle len");}while(v!==start);
    let cost=cycle.reduce((s,e)=>s+e.c,0),cap=Math.min(...cycle.map(e=>e.cap));if(cost>=0||cap<=0)throw Error("nonnegative cycle");
    for(const e of cycle)E[e.ei].f+=e.sign*cap;
    cycleCosts.push(cost*cap);negPaths.push(cycle.map(e=>[E[e.ei].tag,e.sign]));feasible();
  }
};
result.result.backfill=backfillCheck(result.raw,result.result);
console.log(JSON.stringify(result));

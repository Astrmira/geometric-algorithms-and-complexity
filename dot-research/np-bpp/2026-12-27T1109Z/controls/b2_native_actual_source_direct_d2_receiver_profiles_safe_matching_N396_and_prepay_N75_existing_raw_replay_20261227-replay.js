const fs=require('fs');
const a=JSON.parse(fs.readFileSync(process.argv[2],'utf8')),b=JSON.parse(fs.readFileSync(process.argv[3],'utf8'));
const result=(function replayDirect(raw396,raw75) {
 const assert=(b,m)=>{if(!b)throw Error(m);};
 function parse(raw){const {N,rows,priceOwner}=raw,c=Array(N).fill(0),old=[],deg=Array(N).fill(0),sig=new Set();let bad0=0;
  for(let r=0;r<rows.length;r++){let R=rows[r],T=R.filter(x=>x[1]===0),F=R.filter(x=>x[1]===1),key=R.map(([v,b])=>2*v+b).sort((a,b)=>a-b).join(",");assert(new Set(R.map(x=>x[0])).size===3&&!sig.has(key),"proper raw");sig.add(key);for(const[v,b]of R)deg[v]++;
   if(!T.length){bad0++;assert(F.some(x=>x[0]===priceOwner[r]),"reward owner");c[priceOwner[r]]--;}else if(T.length===1)old.push({r,v:T[0][0],hs:F.map(x=>x[0])});else{assert(T.some(x=>x[0]===priceOwner[r]),"loss owner");c[priceOwner[r]]++;}
  }assert(deg.every(x=>x===5),"exact5");return {N,rows,c,old,bad0};
 }
 function model(base,prepay=false,miss=true){let c=base.c.slice(),old=[],omit=[],group=Array.from({length:base.N},()=>[]);for(const r of base.old)group[r.v].push(r);
   for(let v=0;v<base.N;v++){for(let j=0;j<group[v].length;j++){let r=group[v][j];if(prepay&&j>=2){omit.push(r);c[v]++;}else old.push(r);}}old.sort((a,b)=>a.r-b.r);
   let d=Array(base.N).fill(0),inc=Array(base.N).fill(0);for(const r of old){d[r.v]++;r.hs.forEach(h=>inc[h]++);}
   let retain=Array.from({length:base.N},(_,v)=>v).filter(v=>!(d[v]===0&&inc[v]===0&&c[v]>=0));return {...base,c0:base.c,c,allold:base.old,old,omit,d,inc,retain,miss};
 }
 function solve(M,opt){const {N,c,old,d,retain,miss}=M,adaptive=opt.adaptive,B=new Set(opt.B||[]),HA=new Set(opt.high||[]),ref=new Set(opt.ref||[]);
   let labels=[],req=[],E=[],recv=new Map(),ownerRows=new Map(),off=new Map(),fixed=new Set(),activeZero=[],constant=0,unary=new Map(),ret=new Set(retain);
   const node=(s,b=false)=>{let j=labels.length;labels.push(s);req.push(b);return j;},edge=(u,v,cost,tag,meta={})=>{E.push({...meta,u,v,cost,tag});return E.length-1;};
   const rg=Array.from({length:N},()=>[]);for(const r of old)rg[r.v].push(r);
   for(const v of retain){
    if(d[v]===0){let R=node(`recv:${v}`),p=node(`stand:${v}`);recv.set(v,[R]);edge(R,p,c[v],`standalone:${v}`,{kind:"stand",physical:v});}
    else if(d[v]===1){let L=node(`owner:${rg[v][0].r}`,true),R=node(`recv:${v}`);recv.set(v,[R]);ownerRows.set(rg[v][0].r,L);unary.set(rg[v][0].r,c[v]);off.set(v,edge(L,R,0,`off:${v}`,{kind:"off",physical:v}));}
    else if((!adaptive&&B.has(v))||(!adaptive&&d[v]>=3&&HA.has(v))){fixed.add(v);constant+=c[v];
      for(const r of rg[v]){ownerRows.set(r.r,node(`fixed:${r.r}`,true));unary.set(r.r,0);}if(B.has(v))recv.set(v,[node(`mandatory-slot:${v}`,true)]);
    }
    else if(d[v]===2){let L=rg[v].map(r=>node(`pair:${r.r}`,true));for(let j=0;j<2;j++){ownerRows.set(rg[v][j].r,L[j]);unary.set(rg[v][j].r,j===0?c[v]:0);}
      let offcost=adaptive&&opt.upper&&ref.has(v)&&M.inc[v]>0?1:0;off.set(v,edge(L[0],L[1],offcost,`off-pair:${v}`,{kind:"off2",physical:v}));
      if(adaptive)recv.set(v,[node(`independent-recv:${v}`)]);
    }
    else {assert(!adaptive,"effective d>=3 adaptive");/* inactive higher flags */}
   }
   for(const r of old)if(ownerRows.has(r.r)){
    let L=ownerRows.get(r.r),w=unary.get(r.r);
    for(const h of r.hs)if(recv.has(h))for(const R of recv.get(h)){
      let penalty=adaptive&&opt.upper&&d[h]===2&&!ref.has(h)?1:0;
      edge(L,R,w+(d[h]===0?c[h]:0)+penalty,`head:${r.r}:${h}`,{kind:"head",r:r.r,owner:r.v,head:h,penalty});
    }
    if(miss)edge(L,node(`miss-leaf:${r.r}`),w+1,`miss:${r.r}`,{kind:"miss",r:r.r,owner:r.v,head:null});
   }
   const bonus=2*E.reduce((s,e)=>s+Math.abs(e.cost),0)+1,n=labels.length,adj=Array.from({length:n},()=>[]);
   for(let j=0;j<E.length;j++){let e=E[j];adj[e.u].push(j);adj[e.v].push(j);e.weight=bonus*(Number(req[e.u])+Number(req[e.v]))-e.cost;}
   const seen=new Set(),comps=[];for(let i=0;i<n;i++)if(!seen.has(i)){let q=[i];seen.add(i);for(let k=0;k<q.length;k++)for(const j of adj[q[k]]){let a=E[j],v=a.u===q[k]?a.v:a.u;if(!seen.has(v)){seen.add(v);q.push(v);}}comps.push(q);}
   let picked=[],normcost=0,totalLeaves=0,totalCoverage=0,receipt=[];
   for(const V of comps){let required=V.filter(v=>req[v]),optional=E.map((e,j)=>({e,j})).filter(o=>V.includes(o.e.u)&&!req[o.e.u]&&!req[o.e.v]),ss=new Set();for(const {e}of optional){assert(!ss.has(e.u)&&!ss.has(e.v),"optional-only private standalones");ss.add(e.u);ss.add(e.v);}
     let st=Array(n).fill(0),sel=[],best=-Infinity,bCost=null,bCov=null,bIds=null,leaves=0,cover=0;
     function dfs(cost,cov){let v=required.find(v=>st[v]===0);if(v===undefined){let k=cost,extra=[];for(const {e,j}of optional)if(st[e.u]===0&&st[e.v]===0&&e.cost<0){k+=e.cost;extra.push(j);}let score=bonus*cov-k;leaves++;if(cov===required.length)cover++;if(score>best){best=score;bCost=k;bCov=cov;bIds=sel.concat(extra);}return;}
       st[v]=2;dfs(cost,cov);st[v]=0;for(const j of adj[v]){let a=E[j],u=a.u===v?a.v:a.u;if(st[u])continue;st[v]=st[u]=1;sel.push(j);dfs(cost+a.cost,cov+1+Number(req[u]));sel.pop();st[v]=st[u]=0;}}
     dfs(0,0);if(bCov!==required.length)return {feasible:false,receipt:{nodes:n,edges:E.length,reason:"required saturation impossible"}};
     picked.push(...bIds);normcost+=bCost;totalLeaves+=leaves;totalCoverage+=bCov;receipt.push({nodes:V.length,required:required.length,leaves,cover,cost:bCost});
   }
   const mat=new Map();for(const j of picked){let a=E[j];assert(!mat.has(a.u)&&!mat.has(a.v),"matching disjoint");mat.set(a.u,j);mat.set(a.v,j);}
   const pickedSet=new Set(picked),S=new Set(fixed),chosenRows=new Map();
   for(const v of retain){
    if(d[v]===0){if(recv.get(v)?.some(R=>mat.has(R)))S.add(v);}
    else if(off.has(v)){if(!pickedSet.has(off.get(v)))S.add(v);}
   }
   for(const j of picked){let a=E[j];if(a.kind==="head"||a.kind==="miss"){assert(!chosenRows.has(a.r),"duplicate row");chosenRows.set(a.r,a.head);}}
   let fake=[],paid=0,ing=Array(N).fill(0),service=new Map();
   for(const r of old){assert(chosenRows.has(r.r)===S.has(r.v),"true active iff service");if(!S.has(r.v))continue;let h=chosenRows.get(r.r);if(h!==null&&!S.has(h)){assert(adaptive&&d[h]===2&&miss,"fake only permitted marked");fake.push([r.r,h]);h=null;}if(h===null)paid++;else{assert(r.hs.includes(h),"physical allowed head");ing[h]++;}service.set(r.r,h);}
   for(const r of M.omit)if(S.has(r.v))service.set(r.r,null);
   assert(ing.every(x=>x<=1),"physical ingress cap");
   if(!adaptive){for(const v of retain)if(d[v]>=2)assert(ing[v]===Number(B.has(v)),"exact physical receiver profile");}
   let Q=[...S].reduce((s,v)=>s+c[v],0)+paid,allPaid=[...service.values()].filter(h=>h===null).length;
   assert(Q===[...S].reduce((s,v)=>s+M.c0[v],0)+allPaid,"prepay no double charge");
   let bad=M.rows.filter(R=>!R.some(([v,b])=>Number(S.has(v))===b)).length,matchingCost=normcost+constant;
   assert(bad-M.bad0<=Q,"physical majorizer");
   if(adaptive&&opt.upper)assert(Q<=matchingCost,"safe upper");if(!adaptive)assert(Q===matchingCost,"exact matching decode");
   return {feasible:true,matchingCost,Q,physicalBad:bad,support:[...S].sort((a,b)=>a-b),service:[...service].sort((a,b)=>a[0]-b[0]),paid,allPaid,fake,ingress:ing.map((x,v)=>x?[v,x]:null).filter(Boolean),graph:{nodes:n,edges:E.length,required:totalCoverage,leaves:totalLeaves,receipt},selectedTags:picked.map(j=>E[j].tag),allRequired:true};
 }
 function flowCert(M,sol,B){
   const S=new Set(sol.support),BS=new Set(B),service=new Map(sol.service),ordinary=M.retain.filter(v=>M.d[v]<=1),marked=M.retain.filter(v=>M.d[v]>=2&&S.has(v)),OM=new Map(),tokens=new Map(),MR=new Map();let n=1;
   for(const v of ordinary){OM.set(v,[n,n+1]);n+=2;}
   for(const r of M.old)if(marked.includes(r.v))tokens.set(r.r,n++);
   for(const v of B)MR.set(v,n++);
   const ing=new Map(sol.ingress),E=[];
   const edge=(u,v,l,h,w,f,tag)=>E.push({u,v,l,h,w,f,tag});
   for(const v of ordinary){let[p,q]=OM.get(v),sel=Number(S.has(v));edge(0,p,0,1,0,sel-Number(ing.has(v)),`start:${v}`);edge(p,q,0,1,M.c[v],sel,`split:${v}`);if(M.d[v]===0)edge(q,0,0,1,0,sel,`sink:${v}`);}
   for(const v of B)edge(MR.get(v),0,1,1,0,1,`fixed-recv:${v}`);
   for(const r of M.old){let from;if(tokens.has(r.r)){from=tokens.get(r.r);edge(0,from,1,1,0,1,`required:${r.r}`);}else if(OM.has(r.v))from=OM.get(r.v)[1];else continue;
     for(const h of r.hs){let to=OM.has(h)?OM.get(h)[0]:MR.get(h);if(to!==undefined)edge(from,to,0,1,0,Number(service.get(r.r)===h),`head:${r.r}:${h}`);}
     if(M.miss)edge(from,0,0,1,1,Number(service.has(r.r)&&service.get(r.r)===null),`miss:${r.r}`);
   }
   let bal=Array(n).fill(0),R=[];for(const e of E){assert(e.f>=e.l&&e.f<=e.h,"flow bound");bal[e.u]-=e.f;bal[e.v]+=e.f;if(e.f<e.h)R.push({u:e.u,v:e.v,c:e.w});if(e.f>e.l)R.push({u:e.v,v:e.u,c:-e.w});}assert(bal.every(x=>!x),"independent flow balance");
   let dist=Array(n).fill(0),last=false;for(let i=0;i<n;i++){last=false;for(const a of R)if(dist[a.v]>dist[a.u]+a.c){dist[a.v]=dist[a.u]+a.c;last=true;}if(!last)break;}
   assert(!last&&R.every(a=>dist[a.v]<=dist[a.u]+a.c),"fixed-active mincost residual certificate");
   let q=E.reduce((s,e)=>s+e.w*e.f,0)+marked.reduce((s,v)=>s+M.c[v],0);assert(q===sol.Q,"fixed-active exact cost");return {nodes:n,edges:E.length,requiredReceiverIds:B,residualIneq:R.length,potential:dist,cost:q};
 }
 const a=parse(raw396),b=parse(raw75);assert(a.N===396&&a.rows.length===660&&b.N===75,"fixed existing raw");
 const A=model(a,false,false),marked=A.retain.filter(v=>A.d[v]>=2),cands=marked.filter(v=>A.inc[v]>0);assert(marked.length===2&&cands.length===1&&A.inc[cands[0]]===1,"two actual possible B");
 const exact=[];for(const B of [[],cands]){let z=solve(A,{B,high:[],adaptive:false});assert(z.feasible,"profile feasible");z.backfill=flowCert(A,z,B);exact.push({B,...z});}
 const AP=model(a,false,true);
 function safeRun(M){let ref=[],Qref=0,best={physicalBad:M.bad0,support:[]},steps=[],low=solve(M,{adaptive:true,upper:false,ref:[]});assert(low.feasible,"lower");
   let Bminus=M.c.reduce((s,v)=>s+Math.max(0,-v),0),stop=false;for(let i=0;i<=Bminus;i++){
     let z=solve(M,{adaptive:true,upper:true,ref});assert(z.feasible&&z.Q<=z.matchingCost&&z.matchingCost<=Qref&&z.Q>=low.matchingCost,"reference safe chain");
     let before=Qref,strict=z.Q<Qref;if(z.physicalBad<best.physicalBad)best={physicalBad:z.physicalBad,support:z.support};
     steps.push({refQ:before,strict,...z});if(!strict){stop=true;break;}Qref=z.Q;ref=z.support;
   }assert(stop,"strict steps termination");return{lower:low,steps,best,finalQ:Qref,Bminus};}
 const ap=safeRun(AP),Bfull=model(b,false,true),hi=Bfull.retain.filter(v=>Bfull.d[v]>=3);assert(hi.length===1&&Bfull.c[hi[0]]<0&&Bfull.inc[hi[0]]===0,"d3 actual flags");
 const exact75=[];for(const high of [[],hi]){let z=solve(Bfull,{adaptive:false,B:[],high});assert(z.feasible,"d3 feasible");z.backfill=flowCert(Bfull,z,[]);exact75.push({high,...z});}
 const BP=model(b,true,true),bp=safeRun(BP);
 return {exact396:exact,adaptive396:ap,exact75,prepay75:{omittedRows:BP.omit.map(r=>r.r),modifiedC:BP.c[hi[0]],...bp}};
})(a,b);
console.log(JSON.stringify(result));

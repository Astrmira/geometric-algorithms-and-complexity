const result=(function replayPrism(){
 const assert=(b,s)=>{if(!b)throw Error(s)},m=3,s=3*m,names=[],ids={};
 const id=n=>{if(ids[n]===undefined){ids[n]=names.length;names.push(n);}return ids[n];},rows=[],priceOwner=[];
 const row=(R,p=null)=>{rows.push(R.map(([v,b])=>[id(v),b]));priceOwner.push(p===null?null:id(p));};
 const old1=(v,a,b)=>row([[v,0],[a,1],[b,1]]),old0=(v,p,q)=>row([[v,1],[p,1],[q,1]],v);
 for(let i=0;i<s;i++){old1(`T${i}`,`T${(i+1)%s}`,`B${i}`);old1(`B${i}`,`B${(i+1)%s}`,`D${i}`);}
 for(let i=0;i<m;i++){old1(`v${i}`,`T${3*i}`,`T${3*i+1}`);old1(`v${i}`,`T${3*i+2}`,`S${i}`);old0(`v${i}`,`P${i}`,`Q${i}`);}
 const oldN=names.length;assert(oldN===39&&rows.length===27,"predeclared old counts");
 const deg0=Array(oldN).fill(0),fillers=[];for(const r of rows)for(const[v,b]of r)deg0[v]++;
 let pad=0;for(let v=0;v<oldN;v++)for(let j=0;j<5-deg0[v];j++){let a=`pad${pad}a`,b=`pad${pad}b`;pad++;row([[names[v],0],[a,0],[b,0]],/^S[0-2]$/.test(names[v])&&j===0?names[v]:a);fillers.push(a,b);}
 assert(pad===114,"actual padding");for(let i=0;i<fillers.length;i+=3){let[a,b,c]=fillers.slice(i,i+3);row([[a,0],[b,0],[c,0]],a);row([[a,1],[b,0],[c,0]],b);row([[a,0],[b,1],[c,0]],a);row([[a,0],[b,0],[c,1]],a);}
 const N=names.length;assert(N===267&&rows.length===445,"raw N267");
 const c=Array(N).fill(0),d=Array(N).fill(0),inc=Array(N).fill(0),deg=Array(N).fill(0),pos=Array(N).fill(0),old=[],adj=Array.from({length:N},()=>[]),sig=new Set();let bad0=0,old2=0,old3=0;
 for(let r=0;r<rows.length;r++){let R=rows[r],vs=R.map(x=>x[0]),key=R.map(([v,b])=>2*v+b).sort((a,b)=>a-b).join(",");assert(new Set(vs).size===3&&!sig.has(key),"proper signed distinct");sig.add(key);
   for(const[v,b]of R){deg[v]++;pos[v]+=b;}for(let j=1;j<3;j++){adj[vs[0]].push(vs[j]);adj[vs[j]].push(vs[0]);}
   let T=R.filter(x=>x[1]===0),F=R.filter(x=>x[1]===1);if(T.length===0){bad0++;assert(F.some(x=>x[0]===priceOwner[r]),"reward owner");c[priceOwner[r]]--;}
   else if(T.length===1){let v=T[0][0],hs=F.map(x=>x[0]);d[v]++;hs.forEach(h=>inc[h]++);old.push({r,v,hs});}
   else {if(T.length===2)old2++;else old3++;assert(T.some(x=>x[0]===priceOwner[r]),"actual charge");c[priceOwner[r]]++;}
 }
 assert(deg.every(x=>x===5)&&pos.every(x=>x<=2)&&bad0===3,"exact5 majority");
 let vis=new Set([0]),qq=[0];for(let i=0;i<qq.length;i++)for(const v of adj[qq[i]])if(!vis.has(v)){vis.add(v);qq.push(v);}assert(vis.size===N,"raw connected");
 const retained=Array.from({length:N},(_,v)=>v).filter(v=>!(d[v]===0&&inc[v]===0&&c[v]>=0)), marks=retained.filter(v=>d[v]>=2),ms=new Set(marks),Ridx=new Map(retained.map((v,i)=>[v,i]));
 assert(retained.length===33&&marks.length===3&&marks.every(v=>c[v]===-1&&inc[v]===0),"candidate main raw roots");
 const arcs=[];for(const r of old)for(const h of r.hs)arcs.push({r:r.r,v:r.v,h,ui:Ridx.get(r.v),vi:Ridx.get(h)});
 const E=arcs.length;assert(E===48,"actual candidate arcs");
 const gadj=Array.from({length:retained.length},()=>[]);for(let j=0;j<E;j++){let a=arcs[j];gadj[a.ui].push([a.vi,j]);gadj[a.vi].push([a.ui,j]);}
 function comps(skip,allowed=null){let seen=new Set(),out=[];for(let i=0;i<retained.length;i++)if((!allowed||allowed.has(i))&&!seen.has(i)){let L=[i];seen.add(i);for(let j=0;j<L.length;j++)for(const[v,e]of gadj[L[j]])if(!skip.has(e)&&(!allowed||allowed.has(v))&&!seen.has(v)){seen.add(v);L.push(v);}out.push(L.map(x=>retained[x]).sort((a,b)=>a-b));}return out;}
 assert(comps(new Set()).length===1,"main connected");
 let bridges=[];for(let e=0;e<E;e++)if(comps(new Set([e])).length>1)bridges.push(e);
 const blocks=comps(new Set(bridges)).sort((a,b)=>b.length-a.length),K=blocks[0],ks=new Set(K),ki=new Set(K.map(v=>Ridx.get(v)));
 assert(bridges.length===12&&K.length===21&&marks.every(v=>ks.has(v))&&blocks.slice(1).every(a=>a.length===1),"raw bridge kernel");
 const ke=arcs.map((a,j)=>j).filter(j=>ks.has(arcs[j].v)&&ks.has(arcs[j].h));assert(ke.length===36,"kernel edge count");
 let kernelChecks=0;for(let i=-1;i<ke.length;i++)for(let j=-1;j<ke.length;j++){if(i>=0&&j>=0&&j<=i)continue;let skip=new Set();if(i>=0)skip.add(ke[i]);if(j>=0)skip.add(ke[j]);assert(comps(skip,ki).length===1,"kernel 3edge");kernelChecks++;}
 const markCounts=R=>R.reduce((a,v)=>a+Number(ms.has(v)),0),negCount=R=>R.filter(v=>c[v]<0).length,regions=new Map();let deletionChecks=[0,0,0,0];
 function addRegion(skip,n){deletionChecks[n]++;for(const R of comps(new Set(skip)))if(markCounts(R)){let k=R.join(","),S=new Set(R),ports=[];for(const a of arcs)if(S.has(a.v)!==S.has(a.h))ports.push({r:a.r,v:a.v,h:a.h,in:S.has(a.h)});
      assert(ports.length<=n,"actual region boundary");if(!regions.has(k))regions.set(k,{R,ports,neg:negCount(R)});}}
 addRegion([],0);for(let i=0;i<E;i++)addRegion([i],1);for(let i=0;i<E;i++)for(let j=i+1;j<E;j++)addRegion([i,j],2);for(let i=0;i<E;i++)for(let j=i+1;j<E;j++)for(let k=j+1;k<E;k++)addRegion([i,j,k],3);
 const all=Array.from(regions.values()),two=all.filter(a=>a.ports.length<=2),minTwo=Math.min(...two.map(a=>a.neg));assert(minTwo===3&&two.every(a=>K.every(v=>a.R.includes(v))),"strict 2port rank barrier");
 const anchor=K[0],sideMap=new Map();for(const a of all){let A=K.filter(v=>a.R.includes(v));if(A.length===K.length)continue;assert(a.ports.length===3,"proper kernel cut");
   const side=A.includes(anchor)?K.filter(v=>!a.R.includes(v)):A;sideMap.set(side.join(","),side);
 }
 const sides=[...sideMap.values()];let laminarChecks=0;for(let i=0;i<sides.length;i++)for(let j=i+1;j<sides.length;j++){let A=new Set(sides[i]),B=new Set(sides[j]),over=sides[i].some(x=>B.has(x));assert(!over||sides[i].every(x=>B.has(x))||sides[j].every(x=>A.has(x)),"kernel laminar");laminarChecks++;}
 const eligible=all.filter(a=>a.neg<=1);assert(eligible.length===3&&eligible.every(a=>a.R.length===2&&a.ports.length===3),"local cap candidates");
 function tableFor(a){const R=a.R,set=new Set(R),idx=new Map(R.map((v,j)=>[v,j])),P=a.ports,out=[];for(let mask=0;mask<8;mask++){
  let forced=new Map(),ing=new Map(),best=Infinity,wit=null;
  for(let j=0;j<3;j++)if(mask&(1<<j)){let p=P[j];if(p.in)ing.set(p.h,(ing.get(p.h)||0)+1);else{if(!forced.has(p.r))forced.set(p.r,[]);forced.get(p.r).push(p.h);}}
  if([...forced.values()].some(x=>x.length>1)||[...ing.values()].some(n=>n>1)){out.push({cost:null,witness:null});continue;}
  for(let st=0;st<(1<<R.length);st++){let sel=v=>Boolean(st&(1<<idx.get(v)));if([...ing.keys()].some(v=>!sel(v))||P.some((p,j)=>!p.in&&(mask&(1<<j))&&!sel(p.v)))continue;
    let rows=old.filter(r=>set.has(r.v)&&sel(r.v)),cnt=new Map(ing),serv=[];
    function dfs(k,paid){if(k===rows.length){let z=paid+R.reduce((a,v)=>a+(sel(v)?c[v]:0),0);if(z<best){best=z;wit={support:R.filter(sel),service:serv.map(a=>a.slice())};}return;}
      let r=rows[k];for(const h of r.hs){if(forced.has(r.r)&&h!==forced.get(r.r)[0])continue;if(set.has(h)){if(!sel(h)||cnt.get(h))continue;cnt.set(h,1);serv.push([r.r,h]);dfs(k+1,paid);serv.pop();cnt.set(h,0);}
        else {let j=P.findIndex(p=>p.r===r.r&&p.h===h&&!p.in);if(j<0||!(mask&(1<<j)))continue;serv.push([r.r,h]);dfs(k+1,paid);serv.pop();}}
      if(!forced.has(r.r)){serv.push([r.r,null]);dfs(k+1,paid+1);serv.pop();}
    }dfs(0,0);
  }out.push({cost:Number.isFinite(best)?best:null,witness:wit});
 }return out;}
 const tableGroups=eligible.map(a=>({...a,table:tableFor(a)}));
 for(const a of tableGroups)assert(JSON.stringify(a.table.map(t=>t.cost))===JSON.stringify([0,0,0,null,0,-1,-1,null]),"actual prism table");
 // Raw-laminar cover acquisition. Here all three accepted sides avoid anchor, verify forest maximum.
 assert(tableGroups.every(a=>!a.R.includes(anchor)),"fixed anchor side");
 const parent=tableGroups.map((a,i)=>{let pp=-1;for(let j=0;j<tableGroups.length;j++)if(i!==j&&tableGroups[j].R.length>a.R.length&&a.R.every(v=>tableGroups[j].R.includes(v))&&(pp<0||tableGroups[j].R.length<tableGroups[pp].R.length))pp=j;return pp;});
 let chosenRegs=[];function ldp(i){let kids=parent.map((p,j)=>p===i?j:-1).filter(x=>x>=0),sol=kids.map(ldp),sum=sol.reduce((s,x)=>s+x.w,0),w=markCounts(tableGroups[i].R);return w>=sum?{w,ids:[i]}:{w:sum,ids:sol.flatMap(a=>a.ids)};}
 for(let i=0;i<parent.length;i++)if(parent[i]<0)chosenRegs.push(...ldp(i).ids);
 assert(chosenRegs.reduce((a,i)=>a+markCounts(tableGroups[i].R),0)===m&&new Set(chosenRegs.flatMap(i=>tableGroups[i].R)).size===2*m,"mechanical cover");
 const Btot=c.reduce((a,x)=>a+Math.abs(x),0)+old.length,H=4*Btot+1;
 // Actual 3-port table->matching gadget with required bit inverters, enumerate all internal statuses.
 function buildGadget(C){
   let pairs=[];for(let z=0;z<4;z++)pairs.push(C[z]===null||C[7^z]===null?Infinity:C[z]+C[7^z]);
   let min=Math.min(...pairs),count=pairs.filter(x=>x===min).length;assert(Number.isFinite(min)&&count>=2,"tropical tie");
   let flip=pairs.findIndex(x=>x===min),T=C.map(v=>v===null?H:v),F=a=>T[(7^a)^flip],base=F(0);
   let req=[true,true,true,false],edges=[],ext=[0,1,2];const add=(u,v,w)=>{edges.push({u,v,w});return edges.length-1};
   for(let i=0;i<3;i++)add(i,3,F(1<<i)-base);for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)add(i,j,F((1<<i)|(1<<j))-base);
   for(let i=0;i<3;i++)if(flip&(1<<i)){ext[i]=req.length;req.push(true);add(ext[i],i,0);}
   let receipts=[];for(let z=0;z<8;z++){let st=Array(req.length).fill(0);for(let i=0;i<3;i++)if(z&(1<<i))st[ext[i]]=1;let best=Infinity,bi=null,selected=[];
     function rec(cost){let v=req.findIndex((b,j)=>b&&st[j]===0);if(v<0){if(cost<best){best=cost;bi=selected.slice();}return;}for(let i=0;i<edges.length;i++){let E=edges[i],u=E.u===v?E.v:E.v===v?E.u:-1;if(u<0||st[u])continue;st[v]=st[u]=1;selected.push(i);rec(cost+E.w);selected.pop();st[v]=st[u]=0;}}
     rec(base);assert(best===T[z],"all threeport statuses exact");receipts.push({cost:best,edges:bi});
   }return {pairs:pairs.map(v=>Number.isFinite(v)?v:null),flip,base,req,edges,ext,T,receipts};
 }
 const gad=chosenRegs.map(i=>buildGadget(tableGroups[i].table.map(t=>t.cost)));
 // Raw-only fixed all negative marked owner flow obtains a primal optimal physical service. No known target from names.
 const ordinary=retained.filter(v=>!ms.has(v)),OM=new Map();let nv=1;for(const v of ordinary){OM.set(v,[nv,nv+1]);nv+=2;}
 const tokens=new Map();for(const r of old)if(ms.has(r.v))tokens.set(r.r,nv++);
 const FE=[],split=new Map(),ropts=new Map();function fe(u,v,l,h,w,f=0,tag=""){FE.push({u,v,l,h,w,f,tag});return FE.length-1;}
 for(const v of ordinary){let[p,q]=OM.get(v);fe(0,p,0,1,0,0,`start:${v}`);split.set(v,fe(p,q,0,1,c[v],0,`split:${v}`));if(d[v]===0)fe(q,0,0,1,0,0,`sink:${v}`);}
 for(const r of old){let marked=ms.has(r.v),from=marked?tokens.get(r.r):OM.get(r.v)[1];if(marked)fe(0,from,1,1,0,1,`required:${r.r}`);let opts=[];for(const h of r.hs)opts.push({j:fe(from,OM.get(h)[0],0,1,0,0,`head:${r.r}:${h}`),h});
   opts.push({j:fe(from,0,0,1,1,marked?1:0,`miss:${r.r}`),h:null});ropts.set(r.r,opts);}
 const checkFlow=()=>{let b=Array(nv).fill(0);for(const e of FE){assert(e.f>=e.l&&e.f<=e.h,"flow cap");b[e.u]-=e.f;b[e.v]+=e.f;}assert(b.every(x=>x===0),"flow balance");};
 const obj=()=>marks.reduce((s,v)=>s+c[v],0)+FE.reduce((s,e)=>s+e.f*e.w,0);let initial=obj(),cycles=[],pot=null;
 while(true){let R=[];for(let j=0;j<FE.length;j++){let a=FE[j];if(a.f<a.h)R.push({u:a.u,v:a.v,c:a.w,j,sg:1,cap:a.h-a.f});if(a.f>a.l)R.push({u:a.v,v:a.u,c:-a.w,j,sg:-1,cap:a.f-a.l});}
   let dist=Array(nv).fill(0),pred=Array(nv).fill(-1),last=-1;for(let i=0;i<nv;i++){last=-1;for(let j=0;j<R.length;j++){let a=R[j];if(dist[a.v]>dist[a.u]+a.c){dist[a.v]=dist[a.u]+a.c;pred[a.v]=j;last=a.v;}}if(last<0)break;}
   if(last<0){assert(R.every(a=>dist[a.v]<=dist[a.u]+a.c),"mincost certificate");pot=dist;break;}
   let v=last;for(let i=0;i<nv;i++)v=R[pred[v]].u;let st=v,C=[];do{let a=R[pred[v]];C.push(a);v=a.u;}while(v!==st);let cost=C.reduce((s,a)=>s+a.c,0),q=Math.min(...C.map(a=>a.cap));assert(cost<0,"negative flow cycle");for(const a of C)FE[a.j].f+=a.sg*q;cycles.push(cost*q);checkFlow();
 }
 let support=new Set([...marks,...ordinary.filter(v=>FE[split.get(v)].f===1)]),service=new Map(),ing=Array(N).fill(0),paid=0;
 for(const r of old){let sel=ropts.get(r.r).filter(a=>FE[a.j].f===1);assert(sel.length===Number(support.has(r.v)),"owner flow");if(sel.length){let h=sel[0].h;service.set(r.r,h);if(h===null)paid++;else{assert(support.has(h)&&r.hs.includes(h),"actual flow head");ing[h]++;}}}
 assert(ing.every(x=>x<=1)&&paid===0&&obj()===-m,"physical optimum reward lower");
 const physicalBad=rows.filter(R=>!R.some(([v,b])=>Number(support.has(v))===b)).length;assert(physicalBad===0,"actual exact");
 // Construct full required matching certificate of physical solution using raw-discovered 3port gadgets.
 const where=new Map();for(let i=0;i<chosenRegs.length;i++)for(const v of tableGroups[chosenRegs[i]].R)where.set(v,i);
 const core=retained.filter(v=>!where.has(v)),MN=[],req=[],ME=[],Lm=new Map(),Rm=new Map(),offm=new Map(),stand=new Map(),portm=[],gadgetEdgeIds=[];let constants=0;
 const node=(name,b=false)=>{let j=MN.length;MN.push(name);req.push(b);return j;},edge=(u,v,w,tag)=>{ME.push({u,v,w,tag});return ME.length-1;};
 for(const v of core){Rm.set(v,node(`recv:${v}`));if(d[v]===1){Lm.set(v,node(`owner:${v}`,true));offm.set(v,edge(Lm.get(v),Rm.get(v),0,`off:${v}`));}
   else stand.set(v,edge(Rm.get(v),node(`stand:${v}`),c[v],`stand:${v}`));}
 for(let i=0;i<gad.length;i++){let G=gad[i],nodes=G.req.map((b,j)=>node(`g:${i}:${j}`,b));portm.push(G.ext.map(j=>nodes[j]));gadgetEdgeIds.push(G.edges.map((a,j)=>edge(nodes[a.u],nodes[a.v],a.w,`gadget:${i}:${j}`)));constants+=G.base;}
 let arcMatch=new Map();
 for(const r of old)for(const h of r.hs){let a=where.get(r.v),b=where.get(h);if(a!==undefined&&a===b)continue;let tag=`${r.r}:${h}`,ui=a===undefined?Lm.get(r.v):portm[a][tableGroups[chosenRegs[a]].ports.findIndex(p=>p.r===r.r&&p.h===h&&!p.in)],vi=b===undefined?Rm.get(h):portm[b][tableGroups[chosenRegs[b]].ports.findIndex(p=>p.r===r.r&&p.h===h&&p.in)];
   assert(ui!==undefined&&vi!==undefined,"match actual tags");arcMatch.set(tag,edge(ui,vi,(a===undefined?c[r.v]:0)+(b===undefined&&d[h]===0?c[h]:0),`actual:${tag}`));}
 let selectedEdges=[],profiles=[];
 for(const v of core){if(d[v]===1&&!support.has(v))selectedEdges.push(offm.get(v));else if(d[v]===0&&support.has(v)&&!ing[v])selectedEdges.push(stand.get(v));}
 for(const [r,h]of service){let tag=`${r}:${h}`;if(arcMatch.has(tag))selectedEdges.push(arcMatch.get(tag));}
 for(let i=0;i<gad.length;i++){let A=tableGroups[chosenRegs[i]],profile=0;for(let j=0;j<3;j++)if(service.get(A.ports[j].r)===A.ports[j].h)profile|=1<<j;
   assert(A.table[profile].cost!==null,"no sentinel");profiles.push(profile);for(const j of gad[i].receipts[profile].edges)selectedEdges.push(gadgetEdgeIds[i][j]);}
 let covered=new Set(),matchingCost=constants;for(const j of selectedEdges){let a=ME[j];assert(a&&!covered.has(a.u)&&!covered.has(a.v),"matching disjoint");covered.add(a.u);covered.add(a.v);matchingCost+=a.w;}
 assert(req.every((v,i)=>!v||covered.has(i))&&matchingCost===-m,"global required matching primal/reward dual");
 return {raw:{N,rows,priceOwner},result:{N,clauses:rows.length,oldbad:bad0,oldone:old.length,old2,old3,connected:vis.size,exact5:true,majority:true,kernel:{nodes:K,edges:ke.length,bridges:bridges.length,connectivityChecks:kernelChecks,anchor,sides:sides.length,laminarChecks},regions:{deletionChecks,actualMarkedRegions:all.length,twoPort:two.length,minTwoNeg:minTwoNegSafe(),eligible:tableGroups.map(a=>({R:a.R,ports:a.ports,table:a.table.map(x=>x.cost)})),chosenRegs},gadgets:gad.map(a=>({pairs:a.pairs,flip:a.flip,base:a.base,filled:a.T,checkedProfiles:a.receipts.length})),flow:{nodes:nv,edges:FE.length,initial,cycles,cost:obj(),paid,support:[...support],service:[...service],verifiedPot:pot},matching:{nodes:MN.length,edges:ME.length,required:req.filter(Boolean).length,profiles,primalCost:matchingCost,lowerBound:-m,allRequired:true,selectedEdgeTags:selectedEdges.map(j=>ME[j].tag)},physicalBad}};
 function minTwoNegSafe(){return minTwo;}
})();
console.log(JSON.stringify(result));

const result=(function replayRequiredMatching(){
 const assert=(b,s)=>{if(!b)throw Error(s)},names=[],ids={};
 const id=n=>{if(ids[n]===undefined){ids[n]=names.length;names.push(n);}return ids[n];},rows=[],priceOwner=[];
 const row=(R,p=null)=>{rows.push(R.map(([v,b])=>[id(v),b]));priceOwner.push(p===null?null:id(p));};
 const old1=(v,a,b)=>row([[v,0],[a,1],[b,1]]),old0=(v,p,q)=>row([[v,1],[p,1],[q,1]],v);
 old1("v","u","s1");old1("v","h","s2");old0("v","p","q");
 old1("u","v2","z");old0("u","pu","qu");
 old1("v2","a","b");old1("v2","w","c");old0("v2","p2","q2");
 old1("w","j","k");old1("x","y","z");old0("x","px","qx");old0("t","pt","qt");
 old1("A","S","P");old1("B","S","Q");old1("f1","A","g1");old1("f2","B","g2");
 old0("f1","f1p1","f1q1");old0("f1","f1p2","f1q2");old0("f2","f2p1","f2q1");old0("f2","f2p2","f2q2");
 old1("s","H1","H2");old0("s","ps","qs");
 const oldN=names.length;assert(oldN===48&&rows.length===22,"predeclared partial counts");
 const chargeCount={s1:1,s2:1,c:1,z:1,P:1,Q:1,g1:2,g2:2},deg0=Array(oldN).fill(0);
 for(const r of rows)for(const[v,b]of r)deg0[v]++;
 const fillers=[],fillBy={};let pad=0;
 for(let v=0;v<oldN;v++){let nm=names[v];fillBy[nm]=[];for(let q=0;q<5-deg0[v];q++){let A=`pad${pad}a`,B=`pad${pad}b`;pad++;row([[nm,0],[A,0],[B,0]],q<(chargeCount[nm]||0)?nm:A);fillBy[nm].push(A,B);fillers.push(A,B);}}
 assert(pad===174&&fillers.length===348,"padding");
 let triples=[[fillBy.v[0],fillBy.t[0],fillBy.A[0]],[fillBy.u[0],fillBy.s[0],fillBy.v[1]]],used=new Set(triples.flat()),rem=fillers.filter(x=>!used.has(x));assert(used.size===6&&rem.length%3===0,"connect filler triples");
 for(let i=0;i<rem.length;i+=3)triples.push(rem.slice(i,i+3));
 for(const [a,b,c] of triples){row([[a,0],[b,0],[c,0]],a);row([[a,1],[b,0],[c,0]],b);row([[a,0],[b,1],[c,0]],a);row([[a,0],[b,0],[c,1]],a);}
 const N=names.length;assert(N===396&&rows.length===660,"actual counts");
 const c=Array(N).fill(0),d=Array(N).fill(0),inc=Array(N).fill(0),deg=Array(N).fill(0),pos=Array(N).fill(0),old=[],adj=Array.from({length:N},()=>[]),sig=new Set();let bad0=0,old2=0,old3=0;
 for(let r=0;r<rows.length;r++){let R=rows[r],vs=R.map(x=>x[0]),key=R.map(([v,b])=>2*v+b).sort((a,b)=>a-b).join(",");assert(new Set(vs).size===3&&!sig.has(key),"proper signed distinct");sig.add(key);
   for(const[v,b]of R){deg[v]++;pos[v]+=b;}for(let j=1;j<3;j++){adj[vs[0]].push(vs[j]);adj[vs[j]].push(vs[0]);}
   let T=R.filter(x=>x[1]===0),F=R.filter(x=>x[1]===1);
   if(T.length===0){bad0++;assert(F.some(x=>x[0]===priceOwner[r]),"reward owner");c[priceOwner[r]]--;}
   else if(T.length===1){let v=T[0][0],hs=F.map(x=>x[0]);d[v]++;hs.forEach(h=>inc[h]++);old.push({r,v,hs});}
   else {if(T.length===2)old2++;else old3++;assert(T.some(x=>x[0]===priceOwner[r]),"actual charge");c[priceOwner[r]]++;}
 }
 assert(deg.every(x=>x===5)&&pos.every(x=>x<=2)&&bad0===10,"degree majority reward");
 let visited=new Set([0]),Q=[0];for(let i=0;i<Q.length;i++)for(const v of adj[Q[i]])if(!visited.has(v)){visited.add(v);Q.push(v);}
 assert(visited.size===N,"source connected");
 const retained=Array.from({length:N},(_,v)=>v).filter(v=>!(d[v]===0&&inc[v]===0&&c[v]>=0));
 const activeIds=new Set(retained);
 const regionNames=[["v","s1","s2"],["v2","a","b","c"],["A","B","S","P","Q"],["s"]],regions=regionNames.map(L=>L.map(n=>ids[n])),where=new Map();
 for(let i=0;i<regions.length;i++)for(const v of regions[i]){assert(!where.has(v)&&activeIds.has(v),"disjoint retained region");where.set(v,i);}
 assert(Array.from({length:N},(_,v)=>v).filter(v=>d[v]>=2).every(v=>where.has(v)),"marks cover");
 const core=retained.filter(v=>!where.has(v));assert(core.every(v=>d[v]<=1),"ordinary core");
 const arcKey=(r,h)=>`${r}:${h}`;
 const ports=regions.map(R=>{let S=new Set(R),p=[];for(const row of old)for(const h of row.hs)if(S.has(row.v)!==S.has(h))p.push({r:row.r,v:row.v,h,in:S.has(h),key:arcKey(row.r,h)});assert(p.length===2,"two actual ports");return p;});
 function regionOracle(i,mask){
   let R=regions[i],set=new Set(R),idx=new Map(R.map((v,j)=>[v,j])),P=ports[i],forcedOut=new Map(),ing0=new Map(),best=Infinity,witness=null,feasible=0;
   for(let j=0;j<2;j++)if(mask&(1<<j)){let p=P[j];if(p.in)ing0.set(p.h,(ing0.get(p.h)||0)+1);else {if(!forcedOut.has(p.r))forcedOut.set(p.r,[]);forcedOut.get(p.r).push(p.h);}}
   if([...ing0.values()].some(x=>x>1)||[...forcedOut.values()].some(x=>x.length>1))return {cost:null,witness:null,feasible};
   for(let s=0;s<(1<<R.length);s++){
     let sel=v=>Boolean(s&(1<<idx.get(v))),bad=false;
     for(const[v,n]of ing0)if(!sel(v))bad=true;
     for(let j=0;j<2;j++)if((mask&(1<<j))&&!P[j].in&&!sel(P[j].v))bad=true;
     if(bad)continue;
     const rr=old.filter(r=>set.has(r.v)&&sel(r.v)),cnt=new Map(ing0),service=[];let has=false;
     function dfs(k){if(k===rr.length){has=true;let z=R.reduce((a,v)=>a+(sel(v)?c[v]:0),0);if(z<best){best=z;witness={support:R.filter(sel),service:service.map(x=>x.slice())};}return;}
       let r=rr[k];for(const h of r.hs){if(forcedOut.has(r.r)&&forcedOut.get(r.r)[0]!==h)continue;
         if(!set.has(h)){let j=P.findIndex(p=>!p.in&&p.r===r.r&&p.h===h);if(j<0||!(mask&(1<<j)))continue;service.push([r.r,h]);dfs(k+1);service.pop();}
         else if(sel(h)&&!(cnt.get(h)||0)){cnt.set(h,1);service.push([r.r,h]);dfs(k+1);service.pop();cnt.set(h,0);}
       }
     }dfs(0);if(has)feasible++;
   }return {cost:Number.isFinite(best)?best:null,witness,feasible};
 }
 const tables=regions.map((_,i)=>[0,1,2,3].map(s=>regionOracle(i,s)));
 const expected=[[0,0,0,-1],[0,0,-1,-1],[0,0,0,1],[0,-1,-1,null]];
 for(let i=0;i<tables.length;i++)assert(JSON.stringify(tables[i].map(t=>t.cost))===JSON.stringify(expected[i]),"predeclared table "+i);
 const B=c.reduce((s,x)=>s+Math.abs(x),0),H=2*B+1;
 let nodes=[],required=[],edges=[],L=new Map(),R=new Map(),standalone=new Map(),off=new Map(),portNodes=[],constants=0,gadgetReceipt=[];
 const node=(label,req=false)=>{let z=nodes.length;nodes.push(label);required.push(req);return z;};
 const edge=(u,v,cost,tag,meta={})=>{edges.push({...meta,u,v,cost,tag});return edges.length-1;}; // FIX: physical metadata cannot overwrite graph endpoints.
 for(const v of core){R.set(v,node(`recv:${v}`));if(d[v]===1){L.set(v,node(`owner:${v}`,true));off.set(v,edge(L.get(v),R.get(v),0,`off:${v}`,{kind:"off",physical:v}));}
   else {let p=node(`standalone-leaf:${v}`);standalone.set(v,edge(R.get(v),p,c[v],`standalone:${v}`,{kind:"standalone",physical:v}));}}
 for(let i=0;i<regions.length;i++){
   let [p,q]=[node(`port:${i}:0`,true),node(`port:${i}:1`,true)];portNodes.push([p,q]);
   let T=tables[i].map(t=>t.cost===null?H:t.cost),A=T[2]-T[3],B=T[1]-T[3],D=T[0]-T[3];constants+=T[3];
   edge(p,q,D,`gadget:${i}:pair`,{kind:"gadget",reg:i});
   let dummyP=node(`gadget:${i}:dummyP`),dummyQ=A+B>=D?node(`gadget:${i}:dummyQ`):dummyP;
   edge(p,dummyP,A,`gadget:${i}:p`,{kind:"gadget",reg:i});edge(q,dummyQ,B,`gadget:${i}:q`,{kind:"gadget",reg:i});
   gadgetReceipt.push({table:T,constant:T[3],A,B,D,shared:dummyP===dummyQ});
 }
 const physicalArcEdge=new Map();
 for(const r of old)for(const h of r.hs){
   assert(activeIds.has(r.v)&&activeIds.has(h),"all owner/head retained");
   let a=where.get(r.v),b=where.get(h);if(a!==undefined&&a===b)continue;
   let key=arcKey(r.r,h),u=a===undefined?L.get(r.v):portNodes[a][ports[a].findIndex(p=>!p.in&&p.key===key)],v=b===undefined?R.get(h):portNodes[b][ports[b].findIndex(p=>p.in&&p.key===key)];
   assert(u!==undefined&&v!==undefined,"actual edge port attachment");
   let cost=(a===undefined?c[r.v]:0)+(b===undefined&&d[h]===0?c[h]:0);
   physicalArcEdge.set(key,edge(u,v,cost,`actual:${key}`,{kind:"actual",r:r.r,owner:r.v,head:h}));
 }
 const bonus=2*edges.reduce((s,e)=>s+Math.abs(e.cost),0)+1;
 const nadj=Array.from({length:nodes.length},()=>[]);for(let e=0;e<edges.length;e++){let a=edges[e];assert(a.u>=0&&a.u<nodes.length&&a.v>=0&&a.v<nodes.length,"matching endpoint");nadj[a.u].push(e);nadj[a.v].push(e);a.weight=bonus*(Number(required[a.u])+Number(required[a.v]))-a.cost;}
 const nodeSeen=new Set(),comps=[];for(let s=0;s<nodes.length;s++)if(!nodeSeen.has(s)){let q=[s];nodeSeen.add(s);for(let j=0;j<q.length;j++)for(const e of nadj[q[j]]){let a=edges[e],v=a.u===q[j]?a.v:a.u;if(!nodeSeen.has(v)){q.push(v);nodeSeen.add(v);}}comps.push(q);}
 let chosen=[],totalCost=0,totalCover=0,totalScore=0,componentReceipt=[];
 for(const V of comps){const req=V.filter(v=>required[v]),st=Array(nodes.length).fill(0),chosen0=[],optEdges=edges.map((e,j)=>({e,j})).filter(({e})=>V.includes(e.u)&&!required[e.u]&&!required[e.v]);
   let optV=new Set();for(const {e}of optEdges){assert(!optV.has(e.u)&&!optV.has(e.v),"optional-only edges disjoint in this control");optV.add(e.u);optV.add(e.v);}
   let best=-Infinity,bestC=null,bestCov=0,bestIDs=null,direct=Infinity,leaves=0,coverLeaves=0;
   function dfs(cost,cov){
     let v=req.find(v=>st[v]===0);
     if(v===undefined){let k=cost,extra=[];for(const {e,j}of optEdges)if(st[e.u]===0&&st[e.v]===0&&e.cost<0){k+=e.cost;extra.push(j);}let score=bonus*cov-k;leaves++;
       if(cov===req.length){coverLeaves++;direct=Math.min(direct,k);}
       if(score>best){best=score;bestC=k;bestCov=cov;bestIDs=chosen0.concat(extra);}return;}
     st[v]=2;dfs(cost,cov);st[v]=0;
     for(const j of nadj[v]){let e=edges[j],u=e.u===v?e.v:e.u;if(st[u])continue;st[u]=st[v]=1;chosen0.push(j);dfs(cost+e.cost,cov+1+Number(required[u]));chosen0.pop();st[u]=st[v]=0;}
   }dfs(0,0);
   assert(bestCov===req.length&&bestC===direct,"required bonus vs constrained optimum");chosen.push(...bestIDs);totalCost+=bestC;totalCover+=bestCov;totalScore+=best;componentReceipt.push({nodes:V.length,required:req.length,leaves,coverLeaves,cost:bestC,bonusScore:best});
 }
 const match=new Map();for(const j of chosen){let e=edges[j];assert(!match.has(e.u)&&!match.has(e.v),"matching disjoint");match.set(e.u,j);match.set(e.v,j);}
 assert(totalCover===required.filter(x=>x).length,"all required saturated");
 const chosenSet=new Set(chosen),support=new Set(),service=new Map(),selectedProfiles=[];
 for(let i=0;i<regions.length;i++){let m=0;for(let p=0;p<2;p++)if(chosenSet.has(physicalArcEdge.get(ports[i][p].key)))m|=1<<p;
   const tab=tables[i][m];assert(tab.cost!==null,"sentinel used");for(const v of tab.witness.support)support.add(v);for(const [r,h]of tab.witness.service){assert(!service.has(r),"region owner duplicate");service.set(r,h);}
   selectedProfiles.push(m);}
 for(const v of core){if(d[v]===1){let e=edges[match.get(L.get(v))];if(e.kind==="off"){assert(e.v===R.get(v)||e.u===R.get(v),"off role");continue;}
     assert(e.kind==="actual"&&e.owner===v,"actual core active owner");support.add(v);service.set(e.r,e.head);}
   else if(match.has(R.get(v)))support.add(v);
 }
 const ingress=Array(N).fill(0);for(const r of old){let h=service.get(r.r);assert((h!==undefined)===support.has(r.v),"active iff service");if(h!==undefined){assert(r.hs.includes(h)&&support.has(h),"real selected head");ingress[h]++;}}
 assert(ingress.every(x=>x<=1),"actual injectivity");
 let modelCost=[...support].reduce((s,v)=>s+c[v],0),physicalBad=rows.filter(R=>!R.some(([v,b])=>Number(support.has(v))===b)).length;
 assert(modelCost===totalCost+constants&&modelCost===-9&&physicalBad===0,"matching exact physical cost");
 const chosenCoreX=edges[match.get(L.get(ids.x))],chosenCoreT=edges[match.get(R.get(ids.t))],chosenCoreU=edges[match.get(L.get(ids.u))];
 assert(chosenCoreX.kind==="actual"&&!match.has(R.get(ids.x))&&chosenCoreT.kind==="standalone"&&chosenCoreU.kind==="actual"&&edges[match.get(R.get(ids.u))].kind==="actual","independent start/d0/off linkage");
 const groups=[
  ["v","s1","s2","v2","a","b","c","u","h","z","w","j","k","x","y","t"],
  ["A","B","S","P","Q","f1","f2","g1","g2"],
  ["s","H1","H2"]
 ].map(X=>X.map(x=>ids[x]));
 const grWhere=new Map();for(let i=0;i<groups.length;i++)for(const v of groups[i])grWhere.set(v,i);
 assert(new Set(groups.flat()).size===retained.length&&retained.every(v=>grWhere.has(v)),"exhaustive groups cover");
 for(const r of old)for(const h of r.hs)assert(grWhere.get(r.v)===grWhere.get(h),"actual component independence");
 let bruteTotal=0,brute=[];
 for(const V of groups){let index=new Map(V.map((v,i)=>[v,i])),rr=old.filter(r=>index.has(r.v)).map(r=>({r:r.r,owner:index.get(r.v),heads:r.hs.reduce((s,h)=>s|(1<<index.get(h)),0)}));
   let best=Infinity,winner=null,valid=0;
   for(let mask=0;mask<(1<<V.length);mask++){let active=rr.filter(r=>mask&(1<<r.owner)),match=Array(V.length).fill(-1);
     function dfs(i,seen){let avail=active[i].heads&mask;while(avail){let b=avail&-avail;avail^=b;let h=31-Math.clz32(b);if(seen[h])continue;seen[h]=true;if(match[h]<0||dfs(match[h],seen)){match[h]=i;return true;}}return false;}
     let ok=true;for(let i=0;i<active.length;i++)if(!dfs(i,Array(V.length).fill(false))){ok=false;break;}if(!ok)continue;valid++;
     let z=V.reduce((s,v,j)=>s+((mask&(1<<j))?c[v]:0),0);if(z<best){best=z;winner=V.filter((_,j)=>mask&(1<<j));}
   }bruteTotal+=best;brute.push({variables:V,supportChecks:1<<V.length,valid,cost:best,winner});
 }
 assert(bruteTotal===modelCost&&brute.map(x=>x.cost).join()==="-5,-3,-1","independent exhaustive optimum");
 return {raw:{N,rows,priceOwner},result:{N,clauses:rows.length,oldbad:bad0,oldone:old.length,old2,old3,connected:visited.size,exact5:true,strict_majority:true,regionNames,regions,ports,tables,gadgetReceipt,B,H,bonus,retained,core,matching:{nodes:nodes.length,edges:edges.length,required:totalCover,componentReceipt,normalizedCost:totalCost,constants,score:totalScore,chosen:chosen.map(j=>({tag:edges[j].tag,cost:edges[j].cost,endpoints:[nodes[edges[j].u],nodes[edges[j].v]]})),profiles:selectedProfiles,support:[...support].sort((a,b)=>a-b),service:[...service].sort((a,b)=>a[0]-b[0]),cost:modelCost,physicalBad,allRequiredCovered:true,noSentinel:true},brute,totalBruteChecks:brute.reduce((s,b)=>s+b.supportChecks,0),agree:true}};
})();
console.log(JSON.stringify(result));

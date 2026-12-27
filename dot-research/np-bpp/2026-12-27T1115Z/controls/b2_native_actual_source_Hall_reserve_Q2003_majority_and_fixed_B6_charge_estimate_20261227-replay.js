const fs=require('fs');
const result=(function estimateHall(recipe,b6) {
 const assert=(b,m)=>{if(!b)throw Error(m);},n=recipe.n,m=recipe.m,Q=recipe.Q,sh=recipe.shifts,rows=Array.from({length:m},()=>[]);
 for(let v=0;v<n;v++){let i=Math.floor(v/Q),x=v%Q,z=Math.imul((v+1)^0x9e3779b9,0x85ebca6b)>>>0;z=(z^(z>>>16))>>>0;z=Math.imul(z,0xc2b2ae35)>>>0;z=(z^(z>>>13))>>>0;let p=z%5,q=(z>>>16)%4;if(q>=p)q++;
   for(let j=0;j<5;j++){let r=j*Q+((x+sh[5*i+j])%Q),b=(j===p||j===q)?1:0;rows[r].push([v,b]);}}
 let deg=Array(n).fill(0),pos=Array(n).fill(0),sig=new Set();for(const R of rows){assert(R.length===3&&new Set(R.map(x=>x[0])).size===3,"actual proper");let key=R.map(([v,b])=>2*v+b).sort((a,b)=>a-b).join(",");assert(!sig.has(key),"distinct rows");sig.add(key);for(const[v,b]of R){deg[v]++;pos[v]+=b;}}
 assert(deg.every(x=>x===5)&&pos.every(x=>x===2),"true balanced exact5");
 const majority=pos.map(x=>Number(x>5-x));assert(majority.every(x=>x===0),"actual majority bits");
 function center(name,w){
   assert(w.length===n&&w.every(b=>b===0||b===1),"center word");
   let counts=[0,0,0,0],trueOcc=Array(n).fill(0),falseOcc=Array(n).fill(0),c=Array(n).fill(0),old=[],badRows=[];
   for(let r=0;r<m;r++){let T=[],F=[];for(const [v,b]of rows[r]){if(w[v]===b){T.push(v);trueOcc[v]++;}else{F.push(v);falseOcc[v]++;}}T.sort((a,b)=>a-b);F.sort((a,b)=>a-b);counts[T.length]++;
     if(T.length===0){c[F[0]]--;badRows.push(r);}else if(T.length===1)old.push({r,v:T[0],hs:F});else c[T[0]]++;
   }
   const U=counts[0],origNeg=c.map((x,i)=>x<0?i:-1).filter(i=>i>=0),origD=Array(n).fill(0);for(const r of old)origD[r.v]++;
   // Deterministic maximum matching of old-one row IDs to actual false heads.
   const nr=old.length,rm=Array(nr).fill(-1),vm=Array(n).fill(-1),seenR=new Int32Array(nr),seenV=new Int32Array(n),pred=new Int32Array(n);let size=0,scans=0;
   for(let root=0;root<nr;root++){let stamp=root+1,queue=[root],last=-1;seenR[root]=stamp;for(let qi=0;qi<queue.length&&last<0;qi++){let j=queue[qi];for(const h of old[j].hs){scans++;if(seenV[h]===stamp)continue;seenV[h]=stamp;pred[h]=j;if(vm[h]<0){last=h;break;}let r=vm[h];if(seenR[r]!==stamp){seenR[r]=stamp;queue.push(r);}}}
     if(last>=0){size++;while(last>=0){let r=pred[last],prev=rm[r];rm[r]=last;vm[last]=r;last=prev;}}
   }
   // Independent max matching certificate: no augmenting paths from ALL unmatched rows.
   let reachR=new Set(),reachV=new Set(),q=[];for(let i=0;i<nr;i++)if(rm[i]<0){reachR.add(i);q.push(i);}
   for(let j=0;j<q.length;j++){let i=q[j];for(const h of old[i].hs)if(h!==rm[i]&&!reachV.has(h)){reachV.add(h);assert(vm[h]>=0,"augmenting path remains");let r=vm[h];if(!reachR.has(r)){reachR.add(r);q.push(r);}}}
   let coverR=nr-reachR.size,coverV=reachV.size;assert(coverR+coverV===size,"Konig actual cert");
   const matched=[],unmatched=[];for(let i=0;i<nr;i++)if(rm[i]>=0)matched.push({...old[i],h:rm[i]});else unmatched.push(old[i]);
   const cEff=c.slice(),d=Array(n).fill(0);for(const r of unmatched)cEff[r.v]++;for(const r of matched)d[r.v]++;
   const Z=cEff.map((x,i)=>x<0?i:-1).filter(i=>i>=0),Zset=new Set(Z),L3=Z.filter(v=>d[v]===3),LHigh=Z.filter(v=>d[v]>=3);
   const F=Array.from({length:n},()=>[]),parent=Array(n).fill(-1),headRows=Array.from({length:n},()=>[]);
   for(const r of matched){assert(parent[r.h]===-1,"SDR unique head");parent[r.h]=r.v;F[r.v].push(r);for(const h of r.hs)headRows[h].push(r);}
   const col=new Uint8Array(n),onCycle=new Uint8Array(n);let cycleCount=0;
   for(let v=0;v<n;v++)if(col[v]===0){let path=[],z=v;while(z>=0&&col[z]===0){col[z]=1;path.push(z);z=parent[z];}if(z>=0&&col[z]===1){let t=path.lastIndexOf(z);assert(t>=0,"cycle stack");cycleCount++;for(let j=t;j<path.length;j++)onCycle[path[j]]=1;}for(const u of path)col[u]=2;}
   const records=[],good=[],blocked=[],chargedNegative=new Set();
   for(const v of L3){let branches=[];for(const e of F[v]){if(onCycle[v]&&onCycle[e.h])continue;let tree=[e.h],depth=[1],negative=[],nearest=null,sum=0,positive=0;
     for(let i=0;i<tree.length;i++){let u=tree[i];sum+=cEff[u];positive+=Math.max(0,cEff[u]);if(Zset.has(u)){negative.push(u);if(nearest===null||depth[i]<nearest.depth||(depth[i]===nearest.depth&&u<nearest.u))nearest={u,depth:depth[i]};}for(const r of F[u]){tree.push(r.h);depth.push(depth[i]+1);}}
     let T=new Set(tree);assert(T.size===tree.length&&!T.has(v),"off-cycle tree");
     if(!negative.length){let compRows=new Set();for(const u of tree)for(const r of headRows[u])if(!T.has(r.v)&&r.r!==e.r)compRows.add(r.r);
       branches.push({first:e.h,row:e.r,size:tree.length,negative:[],positive,competing:compRows.size,delta:positive+compRows.size,vertices:tree,competingRows:[...compRows].sort((a,b)=>a-b)});
     }else branches.push({first:e.h,row:e.r,size:tree.length,negativeCount:negative.length,nearest,positive,delta:null});
   }
    assert(branches.length>=2,"d3 >=2 off-cycle");
    let elig=branches.filter(b=>b.delta!==null).sort((a,b)=>a.delta-b.delta||a.row-b.row);
    if(!elig.length){for(const b of branches){assert(b.nearest&&!chargedNegative.has(b.nearest.u),"blocked unique nearest root");chargedNegative.add(b.nearest.u);let z=parent[b.nearest.u];while(z>=0&&!Zset.has(z))z=parent[z];assert(z===v,"actual nearest negative ancestor");}blocked.push(v);}
    else good.push({root:v,...elig[0]});
    records.push({root:v,c:cEff[v],blocked:!elig.length,branches:branches.map(b=>({first:b.first,row:b.row,size:b.size,negativeCount:b.negative?.length??b.negativeCount,nearest:b.nearest??null,positive:b.positive,competing:b.competing??null,delta:b.delta}))});
   }
   assert(2*blocked.length<=Z.length,"blocked charge count");
   let absorbed=new Set();for(const g of good)for(const u of g.vertices){assert(!absorbed.has(u)&&!Zset.has(u),"root-free disjoint");absorbed.add(u);}
   good.sort((a,b)=>a.delta-b.delta||a.root-b.root);let budget=Math.max(0,U-1-unmatched.length),sum=0,chosen=[];for(const g of good){if(sum+g.delta>budget)break;sum+=g.delta;chosen.push(g);}
   let union=new Set(chosen.flatMap(g=>g.vertices)),resrows=new Set(chosen.map(g=>g.row)),competingGlobal=new Set();for(const u of union)for(const r of headRows[u])if(!union.has(r.v)&&!resrows.has(r.r))competingGlobal.add(r.r);
   const posUnion=[...union].reduce((s,u)=>s+cEff[u],0),exactDelta=posUnion+competingGlobal.size;assert(exactDelta<=sum,"delta dedup");
   function hist(A){let H={};for(const x of A)H[x]=(H[x]||0)+1;return H;}
   return {name,U,counts,trueOccHist:hist(trueOcc),falseOccHist:hist(falseOcc),majority:w.every((x,v)=>x===majority[v]),origNeg:origNeg.map(v=>[v,c[v],origD[v]]),origNegD3:origNeg.filter(v=>origD[v]===3).length,origNegHigher:origNeg.filter(v=>origD[v]>=3).length,rawD:hist(origD),fullSDR:size===nr,matching:{rows:nr,size,unmatched:unmatched.map(r=>[r.r,r.v]),deficit:unmatched.length,scans,coverR,coverV},paidFallback:unmatched.length>0,paidGlobalCharge:unmatched.length,effectiveNeg:Z.map(v=>[v,cEff[v],d[v]]),effectiveD:hist(d),L3:L3.length,LHigh:LHigh.length,cycleCount,cycleVertices:onCycle.reduce((s,x)=>s+x,0),blocked,chargedNegative:[...chargedNegative],good:good.map(g=>({root:g.root,first:g.first,row:g.row,size:g.size,positive:g.positive,competing:g.competing,delta:g.delta})),records,allGoodAbsorbed:absorbed.size,allGoodPrice:good.reduce((s,x)=>s+x.delta,0),budgetDiagnostic:{Ustrict:Math.max(0,U-1),prepay:unmatched.length,remaining:budget,chosen:chosen.map(g=>g.root),sum,actualDedupBound:exactDelta,combined:unmatched.length+exactDelta,residualNegD3:L3.length-chosen.length},matchedRows:matched.map(r=>[r.r,r.h])};
 }
 const out=[center("mechanical sign-majority",majority),center("fixed B6 plateau",b6.word)];assert(out[1].U===b6.bad,"B6 exact bad");
 return {raw:{N:n,clauses:m,balancedTrueFalse:true},centers:out};
})(JSON.parse(fs.readFileSync(process.argv[2],'utf8')),JSON.parse(fs.readFileSync(process.argv[3],'utf8')));
console.log(JSON.stringify(result));

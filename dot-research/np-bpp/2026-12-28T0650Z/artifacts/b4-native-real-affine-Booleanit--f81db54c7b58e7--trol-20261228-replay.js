
function control(u,m,negative){
 let d=u*m,labels=[],rows=[],val=[],drop=new Set(),core=[],normalSupports=[];
 function add(name,v,S=[]){let i=labels.length;labels.push(name);val.push(v);normalSupports.push(S);return i}
 // all-connector choice in positive control; only forced adjacent connectors in negative
 for(let i=0;i<d;i++)core.push(add('x'+i,i%m===0&&(!negative||Math.floor(i/m)<2)?1:0,[i]));
 let localRows=[];
 for(let a=0;a<u;a++)for(let i=a*m;i<(a+1)*m;i++)for(let j=i+1;j<(a+1)*m;j++){let z=add('w'+i+'_'+j,1-val[i]-val[j],[i,j]);rows.push([i,j,z]);localRows.push(rows.length-1)}
 let connectorRows=[];
 for(let a=0;a<u-1;a++){let i=a*m,j=(a+1)*m,z=add('z'+i+'_'+j,1-val[i]-val[j],[i,j]);rows.push([i,j,z]);connectorRows.push(rows.length-1);drop.add(z)}
 if(negative){let p=add('P',1),f=add('F',0),g=add('G',0),h=add('H',0);rows.push([p,f,g],[p,g,h],[p,h,f],[0,f,g],[m,f,g])}
 let M=rows.length,V=labels.length,allLogicalRealOK=rows.every(r=>r.reduce((s,i)=>s+val[i],0)===1);
 if(!allLogicalRealOK)throw Error('real equations');
 if(val.some((v,i)=>!drop.has(i)&&v!==0&&v!==1))throw Error('retained nonbinary');
 // Blind graph triangle test on pair rows (force rows excluded by verified pattern in negative).
 let pairEdges=[...localRows,...connectorRows].map(id=>rows[id].slice(0,2)),neighbors=Array.from({length:d},()=>new Set());
 for(let [i,j] of pairEdges){neighbors[i].add(j);neighbors[j].add(i)}
 let detected=[];
 for(let ri of [...localRows,...connectorRows]){let [i,j]=rows[ri];if(![...neighbors[i]].some(k=>neighbors[j].has(k)))detected.push(ri)}
 if(detected.join(',')!==connectorRows.join(','))throw Error('triangle detector');
 // full actual proper degree3 occurrence cloud, no lift
 let physVals=[],pDrop=new Set(),pRows=[],occ=Array.from({length:V},()=>[]);
 for(let r of rows)for(let rep=0;rep<3;rep++){
  let row=r.map(i=>{let v=physVals.length;physVals.push(val[i]);occ[i].push(v);if(drop.has(i))pDrop.add(v);return v});pRows.push(row);
 }
 for(let j=0;j<V;j++){
  let a=occ[j],L=a.length;if(!L||L%3)throw Error('occ');
  for(let shift of [0,1])for(let k=0;k<L;k+=3){
   let heads=[a[(k+shift)%L],a[(k+shift+1)%L],a[(k+shift+2)%L]],pa=physVals.length,pb=pa+1;physVals.push(0,1-val[j]);if(drop.has(j)){pDrop.add(pa);pDrop.add(pb)}
   for(let x of heads)pRows.push([x,pa,pb])
  }
 }
 let N=physVals.length,deg=Array(N).fill(0),rs=new Set();for(let r of pRows){if(new Set(r).size!==3)throw Error('improper');let s=r.slice().sort((a,b)=>a-b).join(',');if(rs.has(s))throw Error('repeat');rs.add(s);r.forEach(v=>deg[v]++);if(r.reduce((t,j)=>t+physVals[j],0)!==1)throw Error('not real physical')}
 if(pRows.length!==N||N!==21*M||deg.some(x=>x!==3))throw Error('counts');
 let touch=pRows.filter(r=>r.some(i=>pDrop.has(i))).length;if(touch!==9*connectorRows.length)throw Error('touch union');
 let nonbinary=physVals.map((v,i)=>v!==0&&v!==1?i:-1).filter(i=>i>=0);if(nonbinary.some(i=>!pDrop.has(i)))throw Error('nonbinary');
 // Clamp only omitted materials, threshold to nearest endpoint (anything valid)
 let x=physVals.map(v=>v>=.5?1:0),weight=x.reduce((s,v)=>s+v,0),counts=()=>{let q=[0,0,0,0];for(let r of pRows)q[r.reduce((s,i)=>s+x[i],0)]++;return q};
 let pre=counts(),target=N/3,removed=[];
 // deterministic greedy choose smallest predicted D after deletion each step
 let incident=Array.from({length:N},()=>[]);pRows.forEach((r,j)=>r.forEach(i=>incident[i].push(j)));let qcounts=pRows.map(r=>r.reduce((s,i)=>s+x[i],0));
 while(weight>target){let best=-1,bg=Infinity;for(let i=0;i<N;i++)if(x[i]){let delta=incident[i].reduce((s,j)=>s+(qcounts[j]%2===0?-1:1),0);if(delta<bg){bg=delta;best=i}}x[best]=0;weight--;removed.push(best);for(let j of incident[best])qcounts[j]--}
 let post=counts(),D=post[0]+post[2],Q=post[0]+post[2]+post[3];if(D>2*touch)throw Error('bound');
 return{u,m,negative,M,logicalLabels:V,c:connectorRows.length,N,properRows:pRows.length,dropLogical:drop.size,dropPhysical:pDrop.size,R_touch:touch,nonbinary:nonbinary.length,preWeights:pre.map((v,i)=>v*i).reduce((s,v)=>s+v,0)/3,pre,trimCount:removed.length,finalW:weight,post,D,Q,bound:2*touch,detectedCrossRows:detected.length};
}
return [control(4,4,false),control(6,6,true),control(6,6,false)];

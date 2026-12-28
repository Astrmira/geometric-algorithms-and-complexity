// Pure logical onehot density expansion, collision histogram and recovery. No actual physical compiler/lift.
'use strict';const assert=require('node:assert/strict');
const parity=x=>{let p=0;while(x){x&=x-1;p^=1}return p};
const rank=vs=>{let B=[];for(let x of vs)while(x){let j=x.toString(2).length-1;if(B[j])x^=B[j];else{B[j]=x;break}}return B.filter(Boolean).length};
function build(q,m,edges){
 let labels=[],rows=[],norm=[],evals=[],ends=Array.from({length:m},()=>[]),modeSel=[],modePair=[],modeF=[],blocks=Array.from({length:m},(_,i)=>((1n<<BigInt(q-1))-1n)<<BigInt(i*(q-1)));
 function V(name,n,fn){let i=labels.length;labels.push(name);norm.push(n);evals.push(fn);return i}
 function R(a,b,c){assert(new Set([a,b,c]).size===3);assert.equal(norm[a]^norm[b]^norm[c],0n);rows.push([a,b,c])}
 function support(v){return blocks.map((b,i)=>v&b?i:-1).filter(i=>i>=0)}
 for(let i=0;i<m;i++){
  let P=V('P'+i,0n,()=>1),F=V('F'+i,0n,()=>0),G=V('G'+i,0n,()=>0),J=V('J'+i,0n,()=>0);R(P,F,G);R(P,G,J);R(P,J,F);
  modeF[i]=F;let sel=Array.from({length:q},(_,t)=>V('x'+i+'_'+t,t===0?blocks[i]:1n<<BigInt(i*(q-1)+t-1),mode=>Number(mode[i]===t)));
  modeSel[i]=sel;function combine(a,b,name){let u=V(name,norm[a]^norm[b],mode=>evals[a](mode)+evals[b](mode)),bar=V('bar'+name,norm[u],mode=>1-evals[u](mode));R(a,b,bar);R(bar,u,F);return u}
  function chain(ts,name){let a=sel[ts[0]];for(let k=1;k<ts.length;k++)a=combine(a,sel[ts[k]],name+'_'+k);return a}
  for(let a=1;a<q;a++){let ts=Array.from({length:q},(_,t)=>t).filter(t=>parity(a&t));ends[i].push(chain(ts,'H'+i+'_'+a))}
  let others=Array.from({length:q},(_,t)=>t).filter(t=>!parity(t&1)),comp=chain(others,'Comp'+i);R(ends[i][0],comp,F);
  let pair=new Map();modePair[i]=pair;
  for(let a=0;a<q;a++)for(let b=a+1;b<q;b++)pair.set(a+','+b,combine(sel[a],sel[b],'Pair'+i+'_'+a+'_'+b));
  for(let a=0;a<q;a++)for(let b=a+1;b<q;b++)for(let c=b+1;c<q;c++){let u=combine(pair.get(a+','+b),sel[c],'Triple'+i+'_'+a+'_'+b+'_'+c);R(pair.get(a+','+c),sel[b],u+1);R(pair.get(b+','+c),sel[a],u+1);}
 }
 for(let [i,j] of edges)for(let a=0;a<q-1;a++){let v=ends[i][a],w=ends[j][a],z=V('z'+i+'_'+j+'_'+a,norm[v]^norm[w],mode=>1-evals[v](mode)-evals[w](mode));R(v,w,z);
 const ts=Array.from({length:q},(_,t)=>t).filter(t=>parity((a+1)&t)),t1=ts[0],t2=ts[1],x1=modeSel[i][t1],x2=modeSel[i][t2],u12=modePair[i].get(t1+','+t2),F=modeF[i];
 const w1=V('w1_'+i+'_'+j+'_'+a,norm[z]^norm[x1],mode=>evals[z](mode)+evals[x1](mode)),bar1=V('bar1_'+i+'_'+j+'_'+a,norm[w1],mode=>1-evals[w1](mode));
 const w2=V('w2_'+i+'_'+j+'_'+a,norm[w1]^norm[x2],mode=>evals[w1](mode)+evals[x2](mode)),bar2=V('bar2_'+i+'_'+j+'_'+a,norm[w2],mode=>1-evals[w2](mode));
 R(z,x1,bar1);R(bar1,w1,F);R(w1,x2,bar2);R(bar2,w2,F);R(z,u12,bar2);
 }
 const rowkeys=rows.map(r=>r.slice().sort((a,b)=>a-b).join(','));assert.equal(new Set(rowkeys).size,rows.length);
 let modes=[Array(m).fill(0)];for(let i=0;i<m;i++)for(let t=1;t<q;t++){let x=Array(m).fill(0);x[i]=t;modes.push(x)}let rowChecks=0;for(let mode of modes){let val=evals.map(f=>f(mode));assert(val.every(x=>x===0||x===1));for(let r of rows){assert.equal(r.reduce((s,i)=>s+val[i],0),1);rowChecks++}}
 let H=[...new Set([0n,...norm])],hist=new Map(),pairChecks=0;for(let i=0;i<H.length;i++)for(let j=i+1;j<H.length;j++){let v=H[i]^H[j];hist.set(v,(hist.get(v)||0)+1);pairChecks++}
 let degree=Array(m).fill(0);for(let [a,b] of edges){degree[a]++;degree[b]++}let D=Math.max(...degree),L=3*(q-1),bound=(D+3)*L+3,high=[],maxMixed=0,ff=0;
 for(let [h,p] of hist){let S=support(h);if(S.length>1){maxMixed=Math.max(maxMixed,p);assert(p<=bound)}if(S.length===1){}}
 let lower=(q-2)*(q-3)/2+(q-2)+1;const threshold=lower-1;assert(maxMixed<threshold);for(let [h,p] of hist)if(p>threshold){assert.equal(support(h).length,1);high.push(h)};
 for(let i=0;i<m;i++){let select=Array.from({length:q},(_,t)=>t===0?blocks[i]:1n<<BigInt(i*(q-1)+t-1));for(let a=0;a<q;a++){assert((hist.get(select[a])||0)>=lower);for(let b=a+1;b<q;b++){assert((hist.get(select[a]^select[b])||0)>=lower);ff++}}}
 // Intrinsic high-direction cheap matroid components by fundamental circuits.
 let B=[],tag=[],basis=[],parent=[];function root(i){while(parent[i]!==i)i=parent[i];return i}function merge(a,b){a=root(a);b=root(b);parent[a]=b}
 for(let x0 of high){let x=x0,c=0n;while(x){let j=x.toString(2).length-1;if(B[j]){x^=B[j];c^=tag[j]}else{let bi=basis.length;basis.push(x0);parent.push(bi);B[j]=x;tag[j]=c^(1n<<BigInt(bi));break}}if(!x){let inds=[];for(let i=0;i<basis.length;i++)if((c>>BigInt(i))&1n)inds.push(i);if(inds.length)for(let i of inds)merge(inds[0],i)}}
 let comps=new Map();basis.forEach((v,i)=>{let a=root(i);if(!comps.has(a))comps.set(a,[]);comps.get(a).push(v)});assert.equal(comps.size,m);assert.equal(basis.length,m*(q-1));for(let a of comps.values()){assert.equal(rank(a),q-1);assert.equal(new Set(a.flatMap(support)).size,1)}
 // Logical mixed-row endpoint banks using recovered block direct-sum supports.
 let rootToMode=new Map;basis.forEach((v,i)=>{let z=support(v);assert.equal(z.length,1);if(rootToMode.has(root(i)))assert.equal(rootToMode.get(root(i)),z[0]);else rootToMode.set(root(i),z[0]);});
 function recoveredSupport(v){let tagSum=0n;while(v){let j=v.toString(2).length-1;assert(B[j]);v^=B[j];tagSum^=tag[j];}let ans=new Set;for(let i=0;i<basis.length;i++)if(tagSum>>BigInt(i)&1n)ans.add(rootToMode.get(root(i)));return [...ans].sort((a,b)=>a-b);}
 for(let v of H)assert(JSON.stringify(recoveredSupport(v))===JSON.stringify(support(v)));
 const planeSet=new Map;for(let r of rows){let p=[...new Set(r.map(i=>norm[i]).filter(v=>v))].sort((a,b)=>a<b?-1:1);if(p.length!==3)continue;let key=p.map(x=>x.toString()).join(',');planeSet.set(key,p)}
 const incident=new Map;for(let p of planeSet.values())for(let v of p)incident.set(v,(incident.get(v)||0)+1);
 let mixedNorms=H.filter(n=>support(n).length===2);let minMixedDegree=Math.min(...mixedNorms.map(v=>incident.get(v)||0));assert(minMixedDegree>=2);
 const pp=[...planeSet.values()],incidentList=new Map,deg=new Map;pp.forEach((p,i)=>p.forEach(v=>{if(!incidentList.has(v))incidentList.set(v,[]);incidentList.get(v).push(i);deg.set(v,(deg.get(v)||0)+1)}));let live=pp.map(()=>true),Q=[...deg].filter(([v,d])=>d<=1).map(([v])=>v);for(let k=0;k<Q.length;k++){let v=Q[k];if(deg.get(v)>1)continue;for(let i of incidentList.get(v))if(live[i]){live[i]=false;for(let u of pp[i]){deg.set(u,deg.get(u)-1);if(deg.get(u)===1)Q.push(u)}}}
 assert(mixedNorms.every(v=>(deg.get(v)||0)>=2));
 let cp=new Map;function cf(v){if(!cp.has(v))cp.set(v,v);let x=cp.get(v);while(x!==cp.get(x))x=cp.get(x);return x}function cu(a,b){cp.set(cf(a),cf(b))}pp.forEach((p,i)=>{if(live[i]){p.forEach(v=>cu(p[0],v));}});
 const axisRoots=new Set(modeSel.flat().map(i=>cf(norm[i])));assert.equal(axisRoots.size,1);let corePlanes=live.filter(Boolean).length;
 let banks=Array.from({length:m},()=>new Set),mixed=0;for(let r of rows){let s=r.map(i=>recoveredSupport(norm[i]));if(s.filter(x=>x.length===2).length===1&&s.filter(x=>x.length===1).length===2){mixed++;for(let k=0;k<3;k++)if(s[k].length===1)banks[s[k][0]].add(norm[r[k]])}}
 let br=banks.map(x=>rank([...x]));assert(br.every(x=>x===Math.log2(q)));assert(banks.every(x=>x.size===q-1));
 return {q,m,edges:edges.length,labels:labels.length,rows:rows.length,rowChecks,H:H.length,hist:hist.size,pairChecks,bound,maxMixed,lower,high:high.length,components:comps.size,rank:basis.length,criticalPairChecks:ff,minMixedDegree,mixedNormCount:mixedNorms.length,distinctPlanes:planeSet.size,corePlanes,axisCoreComponents:axisRoots.size,mixed,mixedBankRanks:br};
}
console.log(JSON.stringify([build(16,2,[[0,1]]),build(16,3,[[0,1],[1,2]]),build(16,4,[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]])]));

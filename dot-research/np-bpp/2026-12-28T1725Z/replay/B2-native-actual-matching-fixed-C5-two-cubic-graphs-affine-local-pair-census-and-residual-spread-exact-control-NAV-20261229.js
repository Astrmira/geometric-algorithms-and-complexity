(()=>{
// Fixed finite abstract/actual simple cubic K4,4-minus-diagonal color partitions, exhaustive up to color permutation.
const C=5,E=[];for(let i=0;i<C;i++)for(let j=0;j<C;j++)if([0,1,C-1].includes((j-i+C)%C))E.push([i,j]);
const perm=a=>a.length<=1?[a]:a.flatMap((x,i)=>perm(a.filter((_,j)=>i!==j)).map(p=>[x,...p]));
const P=perm(Array.from({length:C},(_,i)=>i)).filter(p=>p.every((j,i)=>E.some(([a,b])=>a===i&&b===j))),M=P.map(p=>p.map((j,i)=>E.findIndex(([a,b])=>a===i&&b===j)));
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t;}return a;},
rat=(a,b=1n)=>{if(!b)throw Error('zero');if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];},
add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>rat(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]),zero=a=>!a[0];
function fit(es,values){
  const d=1+es.length,rows=M.map((m,i)=>[1,...es.map(e=>m.includes(e)?1:0),values[i]]),B=rows.map(r=>r.map(x=>rat(BigInt(x)))),p=[];let k=0;
  for(let j=0;j<d;j++){let i=k;while(i<B.length&&zero(B[i][j]))i++;if(i===B.length)continue;[B[i],B[k]]=[B[k],B[i]];const v=B[k][j];B[k]=B[k].map(a=>div(a,v));for(let t=0;t<B.length;t++)if(t!==k&&!zero(B[t][j])){let v=B[t][j];B[t]=B[t].map((a,i)=>sub(a,mul(v,B[k][i])));}p.push(j);k++;}
  for(let row of B)if(row.slice(0,d).every(zero)&&!zero(row[d]))return null;
  const x=Array.from({length:d},()=>rat(0n));for(let i=0;i<p.length;i++)x[p[i]]=B[i][d];
  return x.map(a=>a.join('/'));
}
let count=0,yes=0,aff=0,strict=0,first=null,yesNoAff=null,globalNoPairNoTarget=0,strictNoTarget=null;
function examine(colors){
  count++;
  const val=colors.map(es=>M.map(m=>es.filter(e=>m.includes(e)).length%2)),q=M.map((_,i)=>val.reduce((a,b)=>a+b[i],0)),target=q.includes(C),g=fit(E.map((_,i)=>i),q);
  if(target)yes++;
  if(!g){if(target&&!yesNoAff)yesNoAff={colors:colors.map(es=>es.map(e=>E[e])),q};return;}
  aff++;
  const single=colors.map((es,i)=>fit(es,val[i])!==null),pair=Array.from({length:C},()=>Array(C).fill(false));
  for(let i=0;i<C;i++)for(let j=i+1;j<C;j++)pair[i][j]=pair[j][i]=fit([...colors[i],...colors[j]],val[i].map((x,k)=>x+val[j][k]))!==null;
  const cover=ids=>!ids.length||(single[ids[0]]&&cover(ids.slice(1)))||ids.slice(1).some(j=>pair[ids[0]][j]&&cover(ids.filter((x,i)=>i&&x!==j)));
  if(!cover(Array.from({length:C},(_,i)=>i))){
    if(!target){globalNoPairNoTarget++;if(!strictNoTarget)strictNoTarget={colors:colors.map(es=>es.map(e=>E[e])),colorIDs:colors,val,q,single,pair,global:g,permutations:P};return;}
    strict++;if(!first)first={colors:colors.map(es=>es.map(e=>E[e])),colorIDs:colors,val,q,single,pair,global:g,permutations:P};
  }
}
function rec(left,blocks){
  if(!left.length){examine(blocks);return;}
  let e=left[0];for(let i=1;i<left.length;i++)for(let j=i+1;j<left.length;j++){
    let a=[e,left[i],left[j]],x=a.map(e=>E[e]);if(new Set(x.map(e=>e[0])).size!==3||new Set(x.map(e=>e[1])).size!==3)continue;
    rec(left.filter(e=>!a.includes(e)),[...blocks,a]);
  }
}
rec(E.map((_,i)=>i),[]);
function rankRows(rows){let B=rows.map(r=>r.map(x=>rat(BigInt(x)))),n=B.length,d=B[0].length,k=0;for(let j=0;j<d;j++){let i=k;while(i<n&&zero(B[i][j]))i++;if(i===n)continue;[B[i],B[k]]=[B[k],B[i]];let v=B[k][j];B[k]=B[k].map(a=>div(a,v));for(let t=k+1;t<n;t++)if(!zero(B[t][j])){let v=B[t][j];B[t]=B[t].map((a,i)=>sub(a,mul(v,B[k][i])));}k++;}return k;}
const strictRanks=[];
if(strictNoTarget){
  const Cx=strictNoTarget.colorIDs,V=strictNoTarget.val;
  for(let i=0;i<C;i++)for(let j=i;j<C;j++){
    const es=i===j?Cx[i]:[...Cx[i],...Cx[j]],ys=i===j?V[i]:V[i].map((x,k)=>x+V[j][k]),B=M.map(m=>[1,...es.map(e=>m.includes(e)?1:0)]);
    strictRanks.push({i,j,rank:rankRows(B),aug:rankRows(B.map((r,k)=>[...r,ys[k]]))});
  }
}
text({strictRanks});
text({graph:'C5 shifts 0,±1',PM:M.length,count,yes,aff,strict,globalNoPairNoTarget,first,strictNoTarget,yesNoAff});

})();
(()=>{
// Fixed finite abstract/actual simple cubic K4,4-minus-diagonal color partitions, exhaustive up to color permutation.
const C=5,E=[];for(let i=0;i<C;i++)for(let j=0;j<C;j++)if(!((i<2&&j<2)||(i>=2&&j>=2&&i!==j)))E.push([i,j]);
const perm=a=>a.length<=1?[a]:a.flatMap((x,i)=>perm(a.filter((_,j)=>i!==j)).map(p=>[x,...p]));
const P=perm(Array.from({length:C},(_,i)=>i)).filter(p=>p.every((j,i)=>E.some(([a,b])=>a===i&&b===j))),M=P.map(p=>p.map((j,i)=>E.findIndex(([a,b])=>a===i&&b===j)));
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t;}return a;},
rat=(a,b=1n)=>{if(!b)throw Error('zero');if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];},
add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>rat(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]),zero=a=>!a[0];
function fit(es,values){
  const d=1+es.length,rows=M.map((m,i)=>[1,...es.map(e=>m.includes(e)?1:0),values[i]]),B=rows.map(r=>r.map(x=>rat(BigInt(x)))),p=[];let k=0;
  for(let j=0;j<d;j++){let i=k;while(i<B.length&&zero(B[i][j]))i++;if(i===B.length)continue;[B[i],B[k]]=[B[k],B[i]];const v=B[k][j];B[k]=B[k].map(a=>div(a,v));for(let t=0;t<B.length;t++)if(t!==k&&!zero(B[t][j])){let v=B[t][j];B[t]=B[t].map((a,i)=>sub(a,mul(v,B[k][i])));}p.push(j);k++;}
  for(let row of B)if(row.slice(0,d).every(zero)&&!zero(row[d]))return null;
  const x=Array.from({length:d},()=>rat(0n));for(let i=0;i<p.length;i++)x[p[i]]=B[i][d];
  return x.map(a=>a.join('/'));
}
let count=0,yes=0,aff=0,strict=0,first=null,yesNoAff=null,globalNoPairNoTarget=0,strictNoTarget=null;
function examine(colors){
  count++;
  const val=colors.map(es=>M.map(m=>es.filter(e=>m.includes(e)).length%2)),q=M.map((_,i)=>val.reduce((a,b)=>a+b[i],0)),target=q.includes(C),g=fit(E.map((_,i)=>i),q);
  if(target)yes++;
  if(!g){if(target&&!yesNoAff)yesNoAff={colors:colors.map(es=>es.map(e=>E[e])),q};return;}
  aff++;
  const single=colors.map((es,i)=>fit(es,val[i])!==null),pair=Array.from({length:C},()=>Array(C).fill(false));
  for(let i=0;i<C;i++)for(let j=i+1;j<C;j++)pair[i][j]=pair[j][i]=fit([...colors[i],...colors[j]],val[i].map((x,k)=>x+val[j][k]))!==null;
  const cover=ids=>!ids.length||(single[ids[0]]&&cover(ids.slice(1)))||ids.slice(1).some(j=>pair[ids[0]][j]&&cover(ids.filter((x,i)=>i&&x!==j)));
  if(!cover(Array.from({length:C},(_,i)=>i))){
    if(!target){globalNoPairNoTarget++;if(!strictNoTarget)strictNoTarget={colors:colors.map(es=>es.map(e=>E[e])),colorIDs:colors,val,q,single,pair,global:g,permutations:P};return;}
    strict++;if(!first)first={colors:colors.map(es=>es.map(e=>E[e])),colorIDs:colors,val,q,single,pair,global:g,permutations:P};
  }
}
function rec(left,blocks){
  if(!left.length){examine(blocks);return;}
  let e=left[0];for(let i=1;i<left.length;i++)for(let j=i+1;j<left.length;j++){
    let a=[e,left[i],left[j]],x=a.map(e=>E[e]);if(new Set(x.map(e=>e[0])).size!==3||new Set(x.map(e=>e[1])).size!==3)continue;
    rec(left.filter(e=>!a.includes(e)),[...blocks,a]);
  }
}
rec(E.map((_,i)=>i),[]);
function rankRows(rows){let B=rows.map(r=>r.map(x=>rat(BigInt(x)))),n=B.length,d=B[0].length,k=0;for(let j=0;j<d;j++){let i=k;while(i<n&&zero(B[i][j]))i++;if(i===n)continue;[B[i],B[k]]=[B[k],B[i]];let v=B[k][j];B[k]=B[k].map(a=>div(a,v));for(let t=k+1;t<n;t++)if(!zero(B[t][j])){let v=B[t][j];B[t]=B[t].map((a,i)=>sub(a,mul(v,B[k][i])));}k++;}return k;}
const strictRanks=[];
if(strictNoTarget){
  const Cx=strictNoTarget.colorIDs,V=strictNoTarget.val;
  for(let i=0;i<C;i++)for(let j=i;j<C;j++){
    const es=i===j?Cx[i]:[...Cx[i],...Cx[j]],ys=i===j?V[i]:V[i].map((x,k)=>x+V[j][k]),B=M.map(m=>[1,...es.map(e=>m.includes(e)?1:0)]);
    strictRanks.push({i,j,rank:rankRows(B),aug:rankRows(B.map((r,k)=>[...r,ys[k]]))});
  }
}
text({strictRanks});
text({graph:'K5,5 minus C4+C6',PM:M.length,count,yes,aff,strict,globalNoPairNoTarget,first,strictNoTarget,yesNoAff});

})();
(()=>{
// Fixed finite abstract/actual simple cubic K4,4-minus-diagonal color partitions, exhaustive up to color permutation.
const C=5,E=[];for(let i=0;i<C;i++)for(let j=0;j<C;j++)if([0,1,C-1].includes((j-i+C)%C))E.push([i,j]);
const perm=a=>a.length<=1?[a]:a.flatMap((x,i)=>perm(a.filter((_,j)=>i!==j)).map(p=>[x,...p]));
const P=perm(Array.from({length:C},(_,i)=>i)).filter(p=>p.every((j,i)=>E.some(([a,b])=>a===i&&b===j))),M=P.map(p=>p.map((j,i)=>E.findIndex(([a,b])=>a===i&&b===j)));
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t;}return a;},
rat=(a,b=1n)=>{if(!b)throw Error('zero');if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];},
add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>rat(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]),zero=a=>!a[0];
function fit(es,values){
  const d=1+es.length,rows=M.map((m,i)=>[1,...es.map(e=>m.includes(e)?1:0),values[i]]),B=rows.map(r=>r.map(x=>rat(BigInt(x)))),p=[];let k=0;
  for(let j=0;j<d;j++){let i=k;while(i<B.length&&zero(B[i][j]))i++;if(i===B.length)continue;[B[i],B[k]]=[B[k],B[i]];const v=B[k][j];B[k]=B[k].map(a=>div(a,v));for(let t=0;t<B.length;t++)if(t!==k&&!zero(B[t][j])){let v=B[t][j];B[t]=B[t].map((a,i)=>sub(a,mul(v,B[k][i])));}p.push(j);k++;}
  for(let row of B)if(row.slice(0,d).every(zero)&&!zero(row[d]))return null;
  const x=Array.from({length:d},()=>rat(0n));for(let i=0;i<p.length;i++)x[p[i]]=B[i][d];
  return x.map(a=>a.join('/'));
}
function affineControl(raw,name){
  const {C,N,keep,triples}=raw;
  const A=Array.from({length:C},()=>[]);
  for(let e=0;e<keep;e++)A[triples[e][0]].push(e);
  const mR=new Int32Array(C).fill(-1),mL=new Int32Array(C).fill(-1);
  function aug(u,seen){for(let e of A[u]){let v=triples[e][1];if(seen[v])continue;seen[v]=1;let old=mR[v];if(old<0||aug(triples[old][0],seen)){mL[u]=e;mR[v]=e;return true;}}return false;}
  for(let u=0;u<C;u++)if(!aug(u,new Uint8Array(C)))throw Error('no PM');
  const ref=[...mL],refSet=new Set(ref),refRight=new Int32Array(C);
  for(let u=0;u<C;u++)refRight[triples[ref[u]][1]]=u;
  const score=es=>{let q=new Uint8Array(C);for(let e of es)q[triples[e][2]]^=1;return Array.from(q).reduce((a,b)=>a+b,0);},Q0=score(ref);
  function actualPM(es){let L=new Set(),R=new Set();for(let e of es){if(e<0||e>=keep)return false;L.add(triples[e][0]);R.add(triples[e][1]);}return es.length===C&&L.size===C&&R.size===C;}
  if(!actualPM(ref))throw Error('bad ref');
  const arcs=[];for(let e=0;e<keep;e++)if(!refSet.has(e))arcs.push({e,u:triples[e][0],v:refRight[triples[e][1]]});
  const DA=Array.from({length:C},()=>[]);for(let i=0;i<arcs.length;i++)DA[arcs[i].u].push(i);
  function path(u,v,allowed=null){
    const Q=[u],prev=new Int32Array(C).fill(-2);prev[u]=-1;
    for(let i=0;i<Q.length;i++){if(Q[i]===v)break;for(let e of DA[Q[i]])if(!allowed||allowed.has(e)){let w=arcs[e].v;if(prev[w]===-2){prev[w]=e;Q.push(w);}}}
    if(prev[v]===-2)return null;const out=[];for(let w=v;w!==u;){let e=prev[w];out.push(e);w=arcs[e].u;}return out.reverse();
  }
  const allowedA=new Set();for(let i=0;i<arcs.length;i++)if(path(arcs[i].v,arcs[i].u)!==null)allowedA.add(i);
  const allowedE=new Set(ref);for(let i of allowedA)allowedE.add(arcs[i].e);
  const comp=new Int32Array(C).fill(-1),roots=[];
  for(let i=0;i<C;i++)if(comp[i]<0){
    let k=roots.length;roots.push(i);
    for(let j=0;j<C;j++)if(path(i,j,allowedA)!==null&&path(j,i,allowedA)!==null)comp[j]=k;
  }
  const fw=Array.from({length:C},(_,v)=>path(roots[comp[v]],v,allowedA)),bw=Array.from({length:C},(_,v)=>path(v,roots[comp[v]],allowedA));
  const cache=new Map(),cycles=[],coef=new Map(),w=new Int32Array(keep);
  function decompose(W){
    if(!W.length)return [];
    let vs=[arcs[W[0]].u],es=[],out=[];
    for(let e of W){
      const a=arcs[e];if(vs.at(-1)!==a.u)throw Error('walk');
      let j=vs.indexOf(a.v);
      if(j<0){es.push(e);vs.push(a.v);}else{out.push([...es.slice(j),e]);es=es.slice(0,j);vs=vs.slice(0,j+1);}
    }
    if(es.length)throw Error('walk not closed');
    return out;
  }
  function cycleID(es){
    const key=[...es].sort((a,b)=>a-b).join(',');if(cache.has(key))return cache.get(key);
    let M=[...ref];for(let i of es){let a=arcs[i];M[a.u]=a.e;}
    if(!actualPM(M))throw Error('actual cycle switch');
    const id=cycles.length;cycles.push({M,delta:score(M)-Q0,es});cache.set(key,id);return id;
  }
  let maxWeight=0;
  for(let i of allowedA){
    const a=arcs[i],W1=[...fw[a.u],i,...bw[a.v]],W2=[...fw[a.v],...bw[a.v]],map=new Map();
    for(let C of decompose(W1)){let j=cycleID(C);map.set(j,(map.get(j)||0)+1);}
    for(let C of decompose(W2)){let j=cycleID(C);map.set(j,(map.get(j)||0)-1);}
    let z=0;for(let [j,m] of map)z+=m*cycles[j].delta;
    w[a.e]=z;coef.set(a.e,map);maxWeight=Math.max(maxWeight,Math.abs(z));
  }
  if(maxWeight>4*C*C)throw Error('bounded integer potential');
  const predicted=M=>Q0+M.reduce((a,e)=>a+w[e],0);
 return {Q0,w:[...w],ref,cycles,coef,predicted};
}
const raw={C,N:3*C,keep:3*C,triples:E.map(([u,v])=>[u,v,0])};
let cand=affineControl(raw,'topology'),rangeHist={},best=null;
const mIndex=new Map(M.map((a,i)=>[[...a].sort((x,y)=>x-y).join(','),i]));
const idx=a=>mIndex.get([...a].sort((x,y)=>x-y).join(','));
const refID=idx(cand.ref),cycIDs=cand.cycles.map(c=>idx(c.M));
if(refID===undefined||cycIDs.some(x=>x===undefined))throw Error('PM IDs');
function examine(colors){
  const vals=colors.map(es=>M.map(m=>es.filter(e=>m.includes(e)).length%2)),q=M.map((_,i)=>vals.reduce((a,b)=>a+b[i],0));
  if(!q.includes(C))return;
  const q0=q[refID],w=Array(E.length).fill(0);
  for(let [e,mp] of cand.coef)for(let [i,a] of mp)w[e]+=a*(q[cycIDs[i]]-q0);
  const g=M.map(m=>q0+m.reduce((a,e)=>a+w[e],0)),f=q.map((a,i)=>a-g[i]),lo=Math.min(...f),hi=Math.max(...f),spread=hi-lo;
  rangeHist[spread]=(rangeHist[spread]||0)+1;
  if(best&&best.spread<=spread)return;
  const single=colors.map((es,i)=>fit(es,vals[i])!==null),pair=Array.from({length:C},()=>Array(C).fill(false));
  for(let i=0;i<C;i++)for(let j=i+1;j<C;j++)pair[i][j]=pair[j][i]=fit([...colors[i],...colors[j]],vals[i].map((x,k)=>x+vals[j][k]))!==null;
  best={colors:colors.map(es=>es.map(e=>E[e])),q,g,f,lo,hi,spread,single,pair,ref:cand.ref,w,permutations:P,minQAtGmax:Math.min(...q.filter((_,i)=>g[i]===Math.max(...g)))};
}
function rec(left,blocks){
  if(!left.length){examine(blocks);return;}
  let e=left[0];for(let i=1;i<left.length;i++)for(let j=i+1;j<left.length;j++){
    let a=[e,left[i],left[j]],x=a.map(e=>E[e]);if(new Set(x.map(e=>e[0])).size!==3||new Set(x.map(e=>e[1])).size!==3)continue;
    rec(left.filter(e=>!a.includes(e)),[...blocks,a]);
  }
}
rec(E.map((_,i)=>i),[]);text({rangeHist,best});
})();
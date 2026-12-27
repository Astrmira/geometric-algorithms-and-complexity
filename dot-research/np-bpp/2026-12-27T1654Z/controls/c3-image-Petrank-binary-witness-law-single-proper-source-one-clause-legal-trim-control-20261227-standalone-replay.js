"use strict";
// Fixed predeclared source x0 OR x1 OR x2, physical truth 100.
// Replay one designated false witness (x1), one true witness (x0).
const replay = (()=>{
function run(witness){
  // Fixed one-clause source: (x0 OR x1 OR x2), assignment [1,0,0].
  const truth=[1,0,0], f=truth[witness]?0:1;
  const E=[], Tr=[], selected=new Set(), tests=[];
  const emap=new Map();
  function elem(id,part){if(!emap.has(id)){emap.set(id,E.length);E.push({id,part});}return emap.get(id)}
  function tid(id,elist,sel,kind){const idx=Tr.length;Tr.push({id,elist,kind});if(sel)selected.add(idx);return idx}
  for(let outer=0;outer<3;outer++){
    let extCopies=Array.from({length:6},()=>[]);
    for(let c=0;c<3;c++){
      const prefix=outer+":"+c+":";
      const rotate=(p)=>(p+c)%3;
      const ext=[];
      for(let i=0;i<3;i++){
        const a=elem(prefix+"a"+i,rotate(0)), b=elem(prefix+"b"+i,rotate(1));
        const pos=elem(prefix+"pos"+i,rotate(2)), neg=elem(prefix+"neg"+i,rotate(2));
        ext.push([pos,neg]); extCopies[2*i].push(pos);extCopies[2*i+1].push(neg);
        tid(prefix+"T"+i,[a,b,neg],truth[i]===1,"truth");
        tid(prefix+"F"+i,[a,b,pos],truth[i]===0,"truth");
      }
      const c1=elem(prefix+"cl-a",rotate(0)),c2=elem(prefix+"cl-b",rotate(1));
      for(let i=0;i<3;i++){
        let j=tid(prefix+"test"+i,[c1,c2,ext[i][0]],i===witness,"testing");
        if(i===witness&&!truth[i])tests.push(j);
      }
    }
    for(let s=0;s<6;s++){
      const variable=s>>1, pos=s%2===0;
      const truthCovered=pos?!truth[variable]:!!truth[variable];
      const witnessCovered=pos&&variable===witness;
      tid(outer+":garbage:"+s,extCopies[s],!truthCovered&&!witnessCovered,"garbage");
    }
  }
  const elemCounts=(S)=>{
    const z=new Int32Array(E.length);
    for(const j of S)for(const e of Tr[j].elist)z[e]++;
    return [...z];
  }
  const distribution=(arr)=>{const h={};for(const v of arr)h[v]=(h[v]||0)+1;return h};
  const before=elemCounts(selected),s0=selected.size;
  if(tests.length!==9*f||s0!==E.length/3+3*f)throw Error("source count");
  const removed=tests.slice(0,3*f);for(const t of removed)selected.delete(t);
  const after=elemCounts(selected);
  if(selected.size!==E.length/3)throw Error("trim");
  // Exact native base.
  const matNames=[], rows=[], erows=Array.from({length:E.length},()=>[]), eqPad=[];
  function mat(id){let j=matNames.length;matNames.push(id);return j}
  for(let j=0;j<Tr.length;j++){
    const xx=[0,1,2].map(k=>mat("x"+j+":"+k)),a=mat("a"+j),b=mat("b"+j);
    Tr[j].elist.forEach((e,k)=>erows[e].push(xx[k]));
    let pads=[];
    for(let k=0;k<3;k++)for(const u of [a,b]){
      const p=mat("pad-eq:"+j+":"+k+":"+u);
      rows.push({type:"eq",list:[xx[k],u,p]});pads.push(p);
    }
    eqPad.push(pads);
  }
  const allPads=eqPad.flat();
  for(let i=0;i<erows.length;i++){
    const list=erows[i].slice();
    while(list.length<3){let p=mat("pad-element:"+i+":"+list.length);list.push(p);allPads.push(p)}
    rows.push({type:"element",list});
  }
  const used=new Set(), groups=[];
  for(let j=0;j<Tr.length;j++){
    const g=[eqPad[j][0],eqPad[j][1],eqPad[(j+1)%Tr.length][2]];
    g.forEach(p=>{if(used.has(p))throw Error("pad repetition");used.add(p)});groups.push(g);
  }
  const remain=allPads.filter(p=>!used.has(p));if(remain.length%3)throw Error("pad groups");
  for(let j=0;j<remain.length;j+=3)groups.push(remain.slice(j,j+3));
  let ps=[];
  for(let j=0;j<groups.length;j++){
    const [u,v,w]=groups[j],p=mat("guard-p:"+j);ps.push(p);
    rows.push({type:"guard",list:[p,u,v]},{type:"guard",list:[p,v,w]},{type:"guard",list:[p,w,u]});
  }
  const y=new Uint8Array(matNames.length);
  // Assign actual IDs by their material-role names (interleaved pads are explicit).
  for(let j=0;j<matNames.length;j++){
    const name=matNames[j];
    if(name.startsWith("x")){const z=Number(name.slice(1).split(":")[0]);if(selected.has(z))y[j]=1}
    else if(name.startsWith("a")||name.startsWith("b")){const z=Number(name.slice(1));if(!selected.has(z))y[j]=1}
    else if(name.startsWith("guard-p:"))y[j]=1;
  }
  const deg=new Int32Array(matNames.length), adj=Array.from({length:matNames.length+rows.length},()=>[]);
  let rc=[],by={};
  rows.forEach((r,i)=>{
    if(r.list.length!==3||new Set(r.list).size!==3)throw Error("nonproper");
    let cnt=0;
    for(const j of r.list){deg[j]++;cnt+=y[j];adj[j].push(matNames.length+i);adj[matNames.length+i].push(j);}
    rc.push(cnt);if(!by[r.type])by[r.type]=[];by[r.type].push(cnt);
  });
  const seen=new Set([0]),queue=[0];for(let h=0;h<queue.length;h++){for(const z of adj[queue[h]])if(!seen.has(z)){seen.add(z);queue.push(z)}}
  const W=[...y].reduce((a,b)=>a+b,0),D=rc.filter(c=>(3-c)%2===1).length;
  if(E.length!==126||Tr.length!==99||rows.length!==1395||matNames.length!==1395||deg.some(d=>d!==3)||W!==465||D!==12*f||seen.size!==adj.length)throw Error("native check");
  return {witness,truth,f,sourceElements:E.length,sourceTriplets:Tr.length,selectedBefore:s0,selectedAfter:selected.size,elementHistogramBefore:distribution(before),elementHistogramAfter:distribution(after),removedFalseWitnessTests:removed.map(j=>Tr[j].id),baseRows:rows.length,baseMaterials:matNames.length,allCubic:deg.every(d=>d===3),connected:seen.size===adj.length,chosenComplementWeight:W,actualD:D,rowHistogram:distribution(rc),rowHistogramByType:Object.fromEntries(Object.entries(by).map(([k,v])=>[k,distribution(v)]))};
}
return [run(1),run(0)];})();
console.log(JSON.stringify(replay,null,2));

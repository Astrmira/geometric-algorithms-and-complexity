"use strict";
const ck=(x,m)=>{if(!x)throw Error(m);},ek=(a,b)=>a<b?a+","+b:b+","+a;
let stats={randomForestBanks:0,conflictTreeComponents:0,markedPoles:0,contourDarts:0,markerOccurrences:0,greedyBlocks:0,resetPairs:0,endpointMatchingDartChecks:0,resetIntervalDartChecks:0,maxBlocksOverPoles:0,positiveCounterexampleFaceDarts:0,counterexampleVertexLinks:0,counterexampleTraces:0,counterexampleRepresentativeAssignments:0,counterexampleRepresentativeSurvivors:0};
let seed=93847563;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}function sh(a){for(let i=a.length-1;i>0;i--){let j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
for(let t=2;t<=24;t++)for(let it=0;it<300;it++){
 let V=2*t,G=Array.from({length:V},()=>[]),D=Array.from({length:V},()=>[]);
 const edge=(a,b)=>{G[a].push(b);G[b].push(a);};
 for(let i=0;i<t;i++)edge(2*i,2*i+1);
 for(let i=1;i<t;i++)if(rnd(5)!==0){let j=rnd(i),a=2*i+rnd(2),b=2*j+rnd(2);edge(a,b);D[a].push(b^1);D[b].push(a^1);}
 let marked=Array.from({length:V},(_,i)=>i).filter(()=>rnd(3)!==0),M=new Set(marked),F=Array.from({length:V},()=>new Set()),paths=[];
 for(let p of marked){
  let par=new Map([[p^1,-1]]),q=[p^1];for(let i=0;i<q.length;i++)for(let b of D[q[i]])if(!par.has(b)){par.set(b,q[i]);q.push(b);}
  ck(!par.has(p),"forest force sign");
  for(let r of marked)if(p<r&&par.has(r)){
   F[p].add(r);F[r].add(p);let signs=[];for(let v=r;v!==-1;v=par.get(v))signs.push(v);signs.reverse();
   let path=[p,p^1];for(let i=1;i<signs.length;i++)path.push(signs[i]^1,signs[i]);
   ck(new Set(path).size===path.length,"physical path repeat");for(let j=0;j+1<path.length;j++)ck(G[path[j]].includes(path[j+1]),"non-edge path");
   paths.push({p,r,path});
  }
 }
 stats.randomForestBanks++;
 let left=new Set(marked);
 while(left.size){
  let q=[left.values().next().value];left.delete(q[0]);for(let i=0;i<q.length;i++)for(let r of F[q[i]])if(left.delete(r))q.push(r);if(q.length<=1)continue;
  let Q=new Set(q),A=Array.from({length:V},()=>new Set()),emap=new Map();
  for(let {p,r,path}of paths)if(Q.has(p)&&Q.has(r)){emap.set(ek(p,r),path);for(let i=1;i<path.length;i++){A[path[i-1]].add(path[i]);A[path[i]].add(path[i-1]);}}
  let T=Array.from({length:V},(_,i)=>i).filter(x=>A[x].size),edges=T.reduce((s,x)=>s+A[x].size,0)/2;
  ck(edges===T.length-1,"conflict union not tree");
  let root=T.find(x=>A[x].size===1);ck(Q.has(root),"unmarked conflict tree leaf");
  let rot=A.map(s=>sh([...s])),v=root,w=rot[root][0],start=v+">"+w,darts=[],spokes=[];
  do{
   if(Q.has(v))spokes.push({p:v,pos:darts.length});
   darts.push([v,w]);let z=rot[w][(rot[w].indexOf(v)+1)%rot[w].length];v=w;w=z;
   ck(darts.length<=2*edges,"contour overshoot");
  }while(v+">"+w!==start);
  ck(darts.length===2*edges,"contour coverage");
  let block=[],blocks=1,counts=new Map(),used=new Set(),resets=0;
  for(let x of spokes){let u=block.find(y=>F[x.p].has(y.p));
   if(u){let path=emap.get(ek(u.p,x.p));ck(path,"missing pair path");let range=darts.slice(u.pos,x.pos),es=new Set(range.map(e=>ek(...e)));
    for(let j=u.pos;j<x.pos;j++){ck(!used.has(j),"interval overlap");used.add(j);stats.resetIntervalDartChecks++;}
    for(let j=0;j+1<path.length;j++)ck(es.has(ek(path[j],path[j+1])),"no dart of conflict edge in interval");
    for(let p of [u.p,x.p]){ck(es.has(ek(p,p^1)),"no endpoint M dart");counts.set(p,(counts.get(p)||0)+1);stats.endpointMatchingDartChecks++;}
    block=[];blocks++;resets++;
   }block.push(x);
  }
  ck([...counts.values()].every(n=>n<=2)&&(counts.get(root)||0)<=1,"endpoint dart budget");
  ck(blocks<=q.length,"greedy block bound");
  stats.conflictTreeComponents++;stats.markedPoles+=q.length;stats.contourDarts+=darts.length;stats.markerOccurrences+=spokes.length;stats.greedyBlocks+=blocks;stats.resetPairs+=resets;stats.maxBlocksOverPoles=Math.max(stats.maxBlocksOverPoles,blocks/q.length);
 }
}
// True two-variable counterexample to representing every old by a single greedy color.
// Physical poles 0=x1-,1=x1+,2=x2-,3=x2+; old 4=C,5=B,6=A.
let E=[[0,1],[1,2],[2,3],[4,0],[5,1],[5,2],[6,3]],faces=[[1,2,5,1,0,4,0],[2,1,5,2,3,6,3]];
let ed=new Set(E.map(e=>ek(...e))),seen=new Set(),links=Array.from({length:7},()=>new Map());
for(let f of faces)for(let i=0;i<f.length;i++){let a=f[i],b=f[(i+1)%f.length],p=f[(i+f.length-1)%f.length];ck(ed.has(ek(a,b))&&!seen.has(a+">"+b),"counterexample dart");seen.add(a+">"+b);ck(!links[a].has(p),"dup rotation");links[a].set(p,b);}
ck(seen.size===14&&7-7+2===2,"counterexample Euler");stats.positiveCounterexampleFaceDarts=seen.size;
for(let l of links){let a=l.keys().next().value,was=new Set();while(!was.has(a)){was.add(a);ck(l.has(a),"rotation");a=l.get(a);}ck(was.size===l.size,"counterexample link");stats.counterexampleVertexLinks++;}
let W=[[0,0],[0,1],[1,1]],words=[[0],[1,2],[3]];
let tr=words.map(w=>W.filter(x=>w.every(p=>x[p>>1]!==(p&1))));
for(let i=0;i<3;i++)for(let j=0;j<3;j++){ck(tr[i].some(x=>tr[j].includes(x))===(i===j),"counterexample actual clique");stats.counterexampleTraces++;}
let contour=[],v=0,incoming=1;
do{let w=links[v].get(incoming);while(w>=4){contour.push(v);w=links[v].get(w);}incoming=v;v=w;}while(v!==0||incoming!==1);
ck(contour.join(",")==="0,2,3,1","counterexample contour");
let F=(p,r)=>!W.some(x=>x[p>>1]!==(p&1)&&x[r>>1]!==(r&1)),B=[[]];
for(let p of contour){if(B.at(-1).some(r=>F(p,r)))B.push([]);B.at(-1).push(p);}
ck(JSON.stringify(B)==="[[0,2],[3,1]]","greedy 2-block");
let choices=words.map(w=>[...new Set(w.map(p=>B.findIndex(s=>s.includes(p))))]);
for(let a of choices[0])for(let b of choices[1])for(let c of choices[2]){stats.counterexampleRepresentativeAssignments++;if(new Set([a,b,c]).size===3)stats.counterexampleRepresentativeSurvivors++;}
ck(stats.counterexampleRepresentativeSurvivors===0,"rep selection unexpectedly possible");
console.log(JSON.stringify(stats,null,2));
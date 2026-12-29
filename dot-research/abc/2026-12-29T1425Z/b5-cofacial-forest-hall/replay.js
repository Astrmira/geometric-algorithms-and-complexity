"use strict";
const ck=(x,m)=>{if(!x)throw Error(m);},ek=(a,b)=>a<b?a+","+b:b+","+a;
let seed=1199283;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}function sh(a){for(let i=a.length-1;i>0;i--){let j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
const stats={randomForests:0,components:0,atomTrials:0,atoms:0,selectedAdjacentGaps:0,intervalDartChecks:0,endpointDartChecks:0,polePairwiseDartDisjointnessChecks:0,overlappingIntervals:0,samePoleOverlappingChecks:0,maxGapToPoleRatio:0};
for(let t=2;t<=24;t++)for(let it=0;it<250;it++){
 let V=2*t,G=Array.from({length:V},()=>[]),D=Array.from({length:V},()=>[]);
 const edge=(a,b)=>{G[a].push(b);G[b].push(a);};
 for(let i=0;i<t;i++)edge(2*i,2*i+1);
 for(let i=1;i<t;i++)if(rnd(5)!==0){let j=rnd(i),a=2*i+rnd(2),b=2*j+rnd(2);edge(a,b);D[a].push(b^1);D[b].push(a^1);}
 let marked=[...Array(V).keys()].filter(()=>rnd(3)!==0),F=Array.from({length:V},()=>new Set()),paths=[];
 for(let p of marked){let q=[p^1],par=new Map([[p^1,-1]]);for(let i=0;i<q.length;i++)for(let v of D[q[i]])if(!par.has(v)){par.set(v,q[i]);q.push(v);}
  ck(!par.has(p),"forced forest sign");
  for(let r of marked)if(p<r&&par.has(r)){F[p].add(r);F[r].add(p);let s=[];for(let x=r;x!==-1;x=par.get(x))s.push(x);s.reverse();let pp=[p,p^1];for(let j=1;j<s.length;j++)pp.push(s[j]^1,s[j]);ck(new Set(pp).size===pp.length,"repeated route vertex");paths.push({p,r,pp});}
 }
 stats.randomForests++;let left=new Set(marked);
 while(left.size){
  let Q=[left.values().next().value];left.delete(Q[0]);for(let j=0;j<Q.length;j++)for(let x of F[Q[j]])if(left.delete(x))Q.push(x);if(Q.length<=1)continue;let QS=new Set(Q),A=Array.from({length:V},()=>new Set()),PP=new Map();
  for(let {p,r,pp}of paths)if(QS.has(p)&&QS.has(r)){PP.set(ek(p,r),pp);for(let i=0;i+1<pp.length;i++){A[pp[i]].add(pp[i+1]);A[pp[i+1]].add(pp[i]);}}
  let T=[...Array(V).keys()].filter(x=>A[x].size),e=T.reduce((s,x)=>s+A[x].size,0)/2;ck(e===T.length-1,"not tree");
  let rt=A.map(x=>sh([...x])),u=T[0],v=rt[u][0],start=u+">"+v,darts=[],spokes=[];
  do{if(QS.has(u))spokes.push({p:u,d:darts.length});darts.push([u,v]);let w=rt[v][(rt[v].indexOf(u)+1)%rt[v].length];u=v;v=w;ck(darts.length<=2*e,"contour");}while(u+">"+v!==start);
  ck(darts.length===2*e,"dart count");stats.components++;
  if(spokes.length<3)continue;
  for(let z=0;z<4;z++){
   let off=rnd(spokes.length),S=spokes.slice(off).concat(spokes.slice(0,off)),atoms=[[]],last=atoms[0];
   for(let x of S){if(last.length&&(last.some(y=>y.p===x.p||F[y.p].has(x.p))||rnd(4)===0)){last=[];atoms.push(last);}last.push(x);}
   if(atoms.length<3)continue;
   stats.atomTrials++;stats.atoms+=atoms.length;
   let choices=[];
   for(let i=0;i<atoms.length;i++){let A=atoms[i],B=atoms[(i+1)%atoms.length],P=[];for(let x of A)for(let y of B)if(F[x.p].has(y.p))P.push([x,y]);if(P.length){let [a,b]=P[rnd(P.length)];choices.push({i,a,b});}}
   let used=new Map(),intervals=[];for(let {i,a,b}of choices){
    let ids=new Set();for(let j=a.d;j!==b.d;j=(j+1)%darts.length)ids.add(j);
    let edges=new Set([...ids].map(j=>ek(...darts[j]))),pp=PP.get(ek(a.p,b.p));ck(pp,"path missing");
    for(let k=0;k+1<pp.length;k++)ck(edges.has(ek(pp[k],pp[k+1])),"interval missing route dart");
    stats.intervalDartChecks+=ids.size;stats.selectedAdjacentGaps++;
    for(let p of [a.p,b.p]){
     let m=new Set([...ids].filter(j=>ek(...darts[j])===ek(p,p^1)));ck(m.size,"endpoint no M dart");stats.endpointDartChecks++;
     if(!used.has(p))used.set(p,[]);
     for(let prev of used.get(p)){stats.polePairwiseDartDisjointnessChecks++;ck(![...m].some(j=>prev.m.has(j)),"shared M dart across endpoint gaps");if([...ids].some(j=>prev.ids.has(j)))stats.samePoleOverlappingChecks++;}
     used.get(p).push({m,ids});
    }
    for(let J of intervals)if([...ids].some(j=>J.has(j)))stats.overlappingIntervals++;
    intervals.push(ids);
   }
   ck(choices.length<=Q.length,"cofacial gap count");stats.maxGapToPoleRatio=Math.max(stats.maxGapToPoleRatio,choices.length/Q.length);
  }
 }
}
console.log(JSON.stringify(stats,null,2));
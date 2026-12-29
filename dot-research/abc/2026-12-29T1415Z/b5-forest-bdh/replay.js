"use strict";
const ck=(x,m)=>{if(!x)throw Error(m);};
const stats={randomForests:0,randomConflictComponents:0,randomPeelSteps:0,randomPendantSteps:0,randomTwinSteps:0,randomIsolatedSteps:0,bipartiteGraphs:0,reducibleGraphs:0,nonreducibleGreedyGraphs:0,converseConstructedForests:0,converseTerminalReachChecks:0,converseAuxNodes:0,conversePeelSteps:0,converseRows:[]};
function peel(G,L,side){let live=new Set(L),adj=G.map(x=>new Set([...x].filter(y=>live.has(y)))),ops=[];while(live.size){
 let found;
 for(let x of live)if(adj[x].size<=1){found={v:x,kind:adj[x].size?"p":"i",u:[...adj[x]][0]};break;}
 if(!found){let a=[...live];for(let i=0;i<a.length&&!found;i++)for(let j=i+1;j<a.length;j++)if(side[a[i]]===side[a[j]]&&adj[a[i]].size===adj[a[j]].size&&[...adj[a[i]]].every(v=>adj[a[j]].has(v))){found={v:a[i],kind:"t",u:a[j]};break;}}
 if(!found)return null;
 let x=found.v;ops.push(found);live.delete(x);for(let w of adj[x])adj[w].delete(x);
 }return ops;}
let seed=3819941;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
for(let t=2;t<=24;t++)for(let it=0;it<250;it++){
 let D=Array.from({length:t},()=>[]);for(let i=1;i<t;i++)if(rnd(5)!==0){let j=rnd(i);if(rnd(2))D[j].push(i);else D[i].push(j);}
 let poles=[...Array(2*t).keys()].filter(()=>rnd(3)!==0),Q=new Set(poles),F=Array.from({length:2*t},()=>new Set()),side=Array.from({length:2*t},(_,i)=>i%2);
 for(let p of poles)if(p%2===0){let reached=new Set([p>>1]),q=[p>>1];for(let i=0;i<q.length;i++)for(let u of D[q[i]])if(!reached.has(u)){reached.add(u);q.push(u);}for(let v of reached)if(Q.has(2*v+1)){F[p].add(2*v+1);F[2*v+1].add(p);}}
 let left=new Set(poles);while(left.size){let a=[left.values().next().value];left.delete(a[0]);for(let j=0;j<a.length;j++)for(let b of F[a[j]])if(left.delete(b))a.push(b);let ops=peel(F,a,side);ck(ops,"tree literal graph failed pendant/twin peel");stats.randomConflictComponents++;stats.randomPeelSteps+=ops.length;for(let z of ops){if(z.kind==="p")stats.randomPendantSteps++;else if(z.kind==="t")stats.randomTwinSteps++;else stats.randomIsolatedSteps++;}}
 stats.randomForests++;
}
function build(a,b,ops){
 let N=a+b,next=N,live=new Set(),O=Array.from({length:N},()=>new Set()),I=Array.from({length:N},()=>new Set());
 const aux=()=>{let x=next++;O.push(new Set());I.push(new Set());live.add(x);return x;};
 const add=(x,y)=>{ck(!O[x].has(y),"duplicate arc");O[x].add(y);I[y].add(x);};
 const del=(x,y)=>{ck(O[x].delete(y)&&I[y].delete(x),"missing arc");};
 const src=x=>x<a;
 for(let t=ops.length-1;t>=0;t--){let {v,kind,u}=ops[t];ck(!live.has(v),"repeated term");live.add(v);
  if(kind==="i")continue;
  if(kind==="p"){
   if(src(v)){ck(!src(u),"pendant side");if(!I[u].size){ck(!O[u].size,"nonisol sink");add(v,u);}else{ck(I[u].size===1,"sink degree");let z=[...I[u]][0],m=aux();del(z,u);add(z,m);add(v,m);add(m,u);}}
   else{ck(src(u),"pendant side");if(!O[u].size){ck(!I[u].size,"nonisol source");add(u,v);}else{ck(O[u].size===1,"source degree");let z=[...O[u]][0],m=aux();del(u,z);add(u,m);add(m,z);add(m,v);}}
  }else if(src(v)){ck(src(u),"twin side");if(O[u].size){ck(O[u].size===1,"source twin degree");let z=[...O[u]][0],m=aux();del(u,z);add(u,m);add(v,m);add(m,z);}}
  else {ck(!src(u),"twin side");if(I[u].size){ck(I[u].size===1,"sink twin degree");let z=[...I[u]][0],m=aux();del(z,u);add(z,m);add(m,u);add(m,v);}}
 }
 let left=new Set(live),c=0,E=O.reduce((s,a)=>s+a.size,0);
 while(left.size){c++;let q=[left.values().next().value];left.delete(q[0]);for(let i=0;i<q.length;i++)for(let v of [...O[q[i]],...I[q[i]]])if(left.delete(v))q.push(v);}
 ck(E===live.size-c,"constructed graph not forest");
 for(let i=0;i<N;i++){ck(O[i].size+I[i].size<=1&&(src(i)?!I[i].size:!O[i].size),"terminal leaf type");}
 for(let i=N;i<next;i++)ck(O[i].size+I[i].size===3&&(O[i].size===1||I[i].size===1),"aux not merge/split");
 stats.converseAuxNodes+=next-N;return O;
}
for(let a=1;a<=4;a++)for(let b=1;b<=4;b++){
 let n=a+b,row={a,b,reducible:0,nonreducible:0};
 for(let mask=0;mask<1<<(a*b);mask++){
  stats.bipartiteGraphs++;let G=Array.from({length:n},()=>new Set());for(let i=0;i<a;i++)for(let j=0;j<b;j++)if(mask>>(i*b+j)&1){G[i].add(a+j);G[a+j].add(i);}
  let ops=peel(G,[...Array(n).keys()],Array.from({length:n},(_,i)=>+(i>=a)));
  if(!ops){stats.nonreducibleGreedyGraphs++;row.nonreducible++;continue;}
  stats.reducibleGraphs++;row.reducible++;stats.conversePeelSteps+=ops.length;
  let O=build(a,b,ops);stats.converseConstructedForests++;
  for(let i=0;i<a;i++){let q=[i],seen=new Set(q);for(let j=0;j<q.length;j++)for(let x of O[q[j]])if(!seen.has(x)){seen.add(x);q.push(x);}for(let j=0;j<b;j++){ck(seen.has(a+j)===G[i].has(a+j),"converse reach");stats.converseTerminalReachChecks++;}}
 }
 stats.converseRows.push(row);
}
console.log(JSON.stringify(stats,null,2));
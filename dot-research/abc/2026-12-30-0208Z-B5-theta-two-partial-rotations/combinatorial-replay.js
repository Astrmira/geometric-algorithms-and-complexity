
'use strict';
const assert=require('node:assert/strict');
const eq=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
const canon=A=>{if(!A.length)return[];let i=A.indexOf(Math.min(...A));return A.slice(i).concat(A.slice(0,i));};
const same=(A,B)=>eq(canon(A),canon(B));
function perms(L,cb){let A=L.slice();function rec(i){if(i===A.length){cb(A.slice());return;}for(let j=i;j<A.length;j++){[A[i],A[j]]=[A[j],A[i]];rec(i+1);[A[i],A[j]]=[A[j],A[i]];}}rec(0);}
function orders(L){if(!L.length)return[[]];let a=Math.min(...L),R=[];perms(L.filter(x=>x!==a),Q=>R.push([a,...Q]));return R;}
function restrict(O,P){let S=new Set(P);return O.filter(x=>S.has(x));}
function model(r){
 const E=[],idx=Array.from({length:r},()=>[]);for(let i=0;i<r;i++)for(let j=i+1;j<r;j++){idx[i][j]=idx[j][i]=E.length;E.push([i,j]);}
 const cycles=orders(Array.from({length:r},(_,i)=>i)),bank=new Map;
 for(let a=0;a<cycles.length;a++){let O=cycles[a],e=O.map((v,i)=>idx[v][O[(i+1)%r]]);for(let z=0;z<1<<r;z++){let M=0;for(let i=0;i<r;i++)if(z>>i&1)M|=1<<e[i];if(!bank.has(M))bank.set(M,[]);bank.get(M).push(a);}}
 return{r,E,idx,cycles,bank};
}
function structure(C,M){
 const G=Array.from({length:C.r},()=>[]);for(let i=0;i<C.E.length;i++)if(M>>i&1){let[a,b]=C.E[i];G[a].push(b);G[b].push(a);}if(G.some(L=>L.length>2))return null;
 let seen=new Set,paths=[],id=Array(C.r).fill(-1),idx=id.slice();
 for(let a=0;a<C.r;a++)if(!seen.has(a)){
  let Q=[a];seen.add(a);for(let u of Q)for(let v of G[u])if(!seen.has(v)){seen.add(v);Q.push(v);}
  let start=Q.find(u=>G[u].length<=1);if(start===undefined){
   if(Q.length!==C.r)return null;let O=[a],u=a,v=G[a][0];while(v!==a){O.push(v);let w=G[v].find(x=>x!==u);u=v;v=w;}assert.equal(O.length,C.r);return{cycle:O};
  }
  let P=[],u=start,prev=-1;while(u!==undefined){P.push(u);let v=G[u].find(x=>x!==prev);prev=u;u=v;}assert.equal(P.length,Q.length);
  let d=paths.length;P.forEach((v,i)=>{id[v]=d;idx[v]=i;});paths.push(P);
 }
 return{paths,id,idx};
}
function criterion(C,M,P,Q){
 let X=structure(C,M);if(!X)return false;
 if(X.cycle)return [X.cycle,X.cycle.slice().reverse()].some(O=>same(restrict(O,P),P)&&same(restrict(O,Q),Q));
 function read(L){
  const dirs=Array(X.paths.length).fill(3);if(!L.length)return{dirs,blocks:[]};
  let blocks=[];for(let a of L){let i=X.id[a];if(blocks.at(-1)!==i)blocks.push(i);}if(blocks.length>1&&blocks[0]===blocks.at(-1))blocks.pop();if(new Set(blocks).size!==blocks.length)return null;
  if(blocks.length===1){let j=blocks[0],A=restrict(X.paths[j],L),d=+(same(A,L))+2*+(same(A.slice().reverse(),L));if(!d)return null;dirs[j]=d;return{dirs,blocks};}
  let i=L.findIndex((a,j)=>X.id[a]!==X.id[L[(j+L.length-1)%L.length]]),R=L.slice(i).concat(L.slice(0,i)),groups=[];
  for(let a of R){let j=X.id[a];if(!groups.length||groups.at(-1).id!==j)groups.push({id:j,items:[]});groups.at(-1).items.push(X.idx[a]);}
  for(let {id,items}of groups){const inc=items.every((v,j)=>j===0||v>items[j-1]),dec=items.every((v,j)=>j===0||v<items[j-1]);dirs[id]=+inc+2*+dec;if(!dirs[id])return null;}
  return{dirs,blocks:groups.map(G=>G.id)};
 }
 let A=read(P),B=read(Q);if(!A||!B||A.dirs.some((x,i)=>!(x&B.dirs[i])))return false;
 return same(restrict(A.blocks,B.blocks),restrict(B.blocks,A.blocks));
}
function run(r){
 const C=model(r),stats={r,cycles:C.cycles.length,feasibleGraphs:C.bank.size,degreeTwoStocks:0,allStocks:0,criterionGraphChecks:0,partialChecks:0,sampleQs:0};
 const deg=Array(r).fill(0);function rec(i,M){if(i===C.E.length){stats.degreeTwoStocks++;assert.equal(!!structure(C,M),C.bank.has(M));stats.criterionGraphChecks++;return;}rec(i+1,M);let[a,b]=C.E[i];if(deg[a]<2&&deg[b]<2){deg[a]++;deg[b]++;rec(i+1,M|1<<i);deg[a]--;deg[b]--;}}
 rec(0,0);
 if(r<=6)for(let M=0;M<1<<C.E.length;M++){assert.equal(!!structure(C,M),C.bank.has(M));stats.allStocks++;}
 const P=[];for(let a=0;a<1<<r;a++)P.push(...orders(Array.from({length:r},(_,i)=>i).filter(i=>a>>i&1)));
 let seed=0x987ffe+r,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;};
 function test(M,P,Q){let actual=(C.bank.get(M)||[]).some(i=>{let O=C.cycles[i];return same(restrict(O,P),P)&&same(restrict(O,Q),Q);});assert.equal(criterion(C,M,P,Q),actual,JSON.stringify({M,P,Q,r}));stats.partialChecks++;}
 if(r<=5){for(let M of C.bank.keys()){let ids=C.bank.get(M),valid=P.map(p=>ids.reduce((x,i,j)=>x|(same(restrict(C.cycles[i],p),p)?1n<<BigInt(j):0n),0n));for(let i=0;i<P.length;i++)for(let j=0;j<P.length;j++){assert.equal(criterion(C,M,P[i],P[j]),!!(valid[i]&valid[j]));stats.partialChecks++;}}}
 else{
  const L=[...C.bank.keys()];for(let t=0;t<800;t++){let M=L[rand(L.length)];stats.sampleQs++;for(let k=0;k<100;k++)test(M,P[rand(P.length)],P[rand(P.length)]);}
 }
 return stats;
}
console.log(JSON.stringify([3,4,5,6,7,8].map(run)));

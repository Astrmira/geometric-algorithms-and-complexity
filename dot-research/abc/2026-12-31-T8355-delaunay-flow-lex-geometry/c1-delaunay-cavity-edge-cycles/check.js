"use strict";
const ok=(x,m)=>{if(!x)throw Error(m)},abs=x=>x<0n?-x:x,dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),norm=a=>dot(a,a),dif=(a,b)=>a.map((x,i)=>x-b[i]);
const d3=A=>A[0][0]*(A[1][1]*A[2][2]-A[1][2]*A[2][1])-A[0][1]*(A[1][0]*A[2][2]-A[1][2]*A[2][0])+A[0][2]*(A[1][0]*A[2][1]-A[1][1]*A[2][0]);
function det(A){if(A.length===1)return A[0][0];if(A.length===3)return d3(A);let s=0n;for(let i=0;i<A.length;i++){let B=A.slice(1).map(r=>r.filter((x,j)=>j!==i));s+=(i%2?-1n:1n)*A[0][i]*det(B)}return s}
function combos(n,k,cb,a=[]){if(!k){cb(a);return}for(let i=a.length?a[a.length-1]+1:0;i<=n-k;i++)combos(n,k-1,cb,[...a,i])}
function sphere(P,ids){let o=P[ids[0]],M=ids.slice(1).map(i=>dif(P[i],o).map(x=>2n*x)),b=ids.slice(1).map(i=>norm(P[i])-norm(o)),D=d3(M);if(D===0n)return null;
 let v=[0,1,2].map(j=>d3(M.map((r,i)=>r.map((x,k)=>k===j?b[i]:x))));
 if(D<0n){D=-D;v=v.map(x=>-x)}let r=norm(o.map((x,i)=>D*x-v[i]));return {v,D,r,ids,power(p){return norm(p.map((x,i)=>D*x-v[i]))-r}}}
function tets(P){let all=[],gp=true;combos(P.length,4,ids=>{let B=sphere(P,ids);if(!B){gp=false;return}B.inc=0;B.support=ids.reduce((mask,i)=>mask|(1<<i),0);
 for(let i=0;i<P.length;i++){let s=B.power(P[i]);if(ids.includes(i)){ok(s===0n,"true circumsphere");}else if(s===0n)gp=false;else if(s<0n)B.inc|=1<<i}all.push(B)});return gp?all:null}
function bits(x){let j=0;while(x){x&=x-1;j++}return j}
function edges(T){let S=new Set();for(let B of T)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)S.add(B.ids[i]*32+B.ids[j]);return S}

const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const det2=(a,b)=>a[0]*b[1]-a[1]*b[0];
const pair=(a,b)=>Math.min(a,b)*32+Math.max(a,b);
let state=2873213;function rng(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state}
const out={stocks:0,physicalCandidateTetra:0,insertions:0,actualRemovedTets:0,actualCreatedTets:0,actualRemovedEdges:0,actualNewNeighborEdges:0,cavitySphereEuler:0,cavityBoundaryEdges:0,cavityAllVerticesBoundary:0,cavityRemovedEdgeIdentities:0,cavityCycleRankIdentities:0,cavityDualConnectivity:0,cavityTreeCases:0,gpPairBlockerChecks:0,exactHellyTripleWitnesses:0,deletedEdgesTripleIncludesInsertion:0,deletedEdgesWithWitness:0};
function active(T,mask){return T.filter(x=>(x.support&mask)===x.support&&!(x.inc&mask))}
function hellyTriples(P,ids,i,j){let d=dif(P[j],P[i]),axis=[[1n,0n,0n],[0n,1n,0n],[0n,0n,1n]].find(v=>norm(cross(d,v))>0n),f=cross(d,axis),g=cross(d,f),B=ids.filter(k=>k!==i&&k!==j).map(k=>{let w=dif(P[k],P[i]);return {k,a:[2n*dot(f,w),2n*dot(g,w)],b:dot(w,dif(P[k],P[j]))}});
 for(let x of B)ok(x.a[0]!==0n||x.a[1]!==0n,"true GP blocker projection nonzero");
 for(let u=0;u<B.length;u++)for(let v=u+1;v<B.length;v++)ok(det2(B[u].a,B[v].a)!==0n,"true GP blocker projections nonparallel");
 let hits=[];combos(B.length,3,ind=>{let V=ind.map(k=>B[k]),a=V.map(v=>v.a),l=[det2(a[1],a[2]),det2(a[2],a[0]),det2(a[0],a[1])];if(l.every(x=>x<0n))l=l.map(x=>-x);if(!l.every(x=>x>0n))return;
 ok(l.reduce((s,x,k)=>s+x*a[k][0],0n)===0n&&l.reduce((s,x,k)=>s+x*a[k][1],0n)===0n,"exact positive transverse Farkas balance");
 if(l.reduce((s,x,k)=>s+x*V[k].b,0n)<0n)hits.push(V.map(q=>q.k))});
 return hits;
}
for(let bank=0;bank<5;bank++){let n=7+bank%3,P=null,T=null;
 for(let tries=0;tries<100;tries++){P=Array.from({length:n},()=>Array.from({length:3},()=>BigInt(rng()%121)-60n));P=P.concat([[900n,900n,900n],[-900n,-900n,900n],[-900n,900n,-900n],[900n,-900n,-900n]].map(v=>v.map(x=>x+BigInt(rng()%11)-5n)));T=tets(P);if(T)break}
 ok(T,"GP actual stock/scaffold");out.stocks++;out.physicalCandidateTetra+=T.length;
 let order=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){let j=rng()%(i+1);[order[i],order[j]]=[order[j],order[i]]}
 let mask=((1<<4)-1)<<n;
 for(let x of order){
  let before=active(T,mask),afterMask=mask|(1<<x),after=active(T,afterMask),beforeE=edges(before),afterE=edges(after);
  let obsolete=before.filter(V=>V.inc&(1<<x)),unaffected=before.filter(V=>!(V.inc&(1<<x)));
  let changed=after.filter(V=>V.support&(1<<x));
  ok(after.length===unaffected.length+changed.length&&unaffected.every(V=>after.includes(V)),"true old tetra removal iff circumsphere conflict");
  let F=new Map(),CV=new Set(),CE=new Set();
  for(let i=0;i<obsolete.length;i++){let B=obsolete[i];for(let y of B.ids)CV.add(y);for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)CE.add(pair(B.ids[a],B.ids[b]));
   for(let q=0;q<4;q++){let tri=B.ids.filter((_,j)=>j!==q),key=tri.join(","),L=F.get(key)||{tri,tets:[]};L.tets.push(i);F.set(key,L)}}
  let bd=[...F.values()].filter(V=>V.tets.length===1),int=[...F.values()].filter(V=>V.tets.length===2),BV=new Set(bd.flatMap(V=>V.tri)),BE=new Map;
  ok(bd.length+int.length===F.size,"true manifold face multiplicity");
  for(let V of bd)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let e=pair(V.tri[i],V.tri[j]);BE.set(e,(BE.get(e)||0)+1)}
  for(let c of BE.values()){ok(c===2,"closed true cavity boundary each edge twice");out.cavityBoundaryEdges++}
  ok(CV.size===BV.size&&[...CV].every(i=>BV.has(i)),"every true old cavity vertex is on boundary");out.cavityAllVerticesBoundary++;
  ok(BV.size-BE.size+bd.length===2,"true boundary Euler sphere");out.cavitySphereEuler++;
  ok(changed.length===bd.length&&bd.every(V=>changed.some(q=>V.tri.every(i=>q.ids.includes(i)))),"actual new tets cone to all boundary triangles");
  let rem=[...beforeE].filter(e=>!afterE.has(e)),internal=[...CE].filter(e=>!BE.has(e)),nei=[...afterE].filter(e=>Math.floor(e/32)===x||e%32===x);
  ok(rem.length===internal.length&&rem.every(e=>internal.includes(e)),"actual removed old edges exactly cavity internal edges");out.cavityRemovedEdgeIdentities++;
  ok(nei.length===BV.size&&nei.every(e=>BV.has(Math.floor(e/32)===x?e%32:Math.floor(e/32))),"actual new neighbors boundary vertices");
  ok(obsolete.length===nei.length+rem.length-3,"true cavity T=v+i-3");ok(int.length-obsolete.length+1===rem.length,"true dual cycle rank exactly removed edges");out.cavityCycleRankIdentities++;
  let adj=Array.from({length:obsolete.length},()=>[]);for(let q of int){let [a,b]=q.tets;adj[a].push(b);adj[b].push(a)}
  let vis=new Set([0]),queue=[0];for(let a of queue)for(let b of adj[a])if(!vis.has(b)){vis.add(b);queue.push(b)}ok(vis.size===obsolete.length,"actual dual cavity graph connected");out.cavityDualConnectivity++;
  if(!rem.length){ok(int.length===obsolete.length-1,"persistent cavity dual tree");out.cavityTreeCases++}
  let ids=Array.from({length:P.length},(_,i)=>i).filter(i=>afterMask&(1<<i)),removed=new Set(rem);
  combos(ids.length,2,ab=>{let i=ids[ab[0]],j=ids[ab[1]],e=pair(i,j),W=hellyTriples(P,ids,i,j);
   ok(afterE.has(e)===(W.length===0),"actual Delaunay edge iff no physical Helly triple cert");out.gpPairBlockerChecks++;out.exactHellyTripleWitnesses+=W.length;
   if(removed.has(e)){ok(W.length>0,"actual disappearing Delaunay edge has blocker cert");out.deletedEdgesWithWitness++;for(let w of W){ok(w.includes(x),"new inserted site in EVERY obstruction triple for previously existing edge");out.deletedEdgesTripleIncludesInsertion++}}
  });
  out.insertions++;out.actualRemovedTets+=obsolete.length;out.actualCreatedTets+=changed.length;out.actualRemovedEdges+=rem.length;out.actualNewNeighborEdges+=nei.length;mask=afterMask;
 }
}
console.log({complete:true,...out});
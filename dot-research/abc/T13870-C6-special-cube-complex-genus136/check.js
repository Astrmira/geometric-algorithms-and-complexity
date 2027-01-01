
"use strict";
function ck(x,s=""){if(!x)throw Error(s)}
function pc(x){let a=0;for(;x;x&=x-1)a++;return a}
function ids(x){let a=[];for(let i=0;x;x>>>=1,i++)if(x&1)a.push(i);return a}
function run(n){let m=(n-1)/2,N=(1<<n)-1;
 function can(p){let i=p.indexOf(0),q=p.slice(i).concat(p.slice(0,i)),r=[0].concat(q.slice(1).reverse()),a=q.join(""),b=r.join("");return a<b?a:b}
 function swap(key,a,b){let p=[...key].map(Number),i=p.indexOf(a),j=p.indexOf(b);ck([1,n-1].includes(Math.abs(i-j)),"adjacent actual leaves");[p[i],p[j]]=[p[j],p[i]];return can(p)}
 function edgeSign(key,U){let p=[...key].map(Number),pos=Array(n);p.forEach((x,i)=>pos[x]=i);let t=ids(U),outside=ids(N^U)[0],sig=(i,j)=>((pos[j]-pos[i]+n)%n)<=m?1:-1;let z=outside<t[0]?sig(outside,t[0]):sig(t[0],outside);return sig(t[0],t[1])*z}
 let root=Array.from({length:n},(_,i)=>i).join(""),Q=[root],seen=new Set(Q),corners=Array(n+1).fill(0),intersections=0,orientTests=0,linkDegrees={},surfaceSquares=new Map,edges=new Set;
 for(let idx=0;idx<Q.length;idx++){let key=Q[idx],p=[...key].map(Number),T=p.map((a,i)=>({a,b:p[(i+1)%n],U:(1<<a)|(1<<p[(i+1)%n])|(1<<p[(i+m+1)%n])}));
  let degree=T.map(t=>T.filter(s=>!(s.U&t.U)).length);ck(degree.every(d=>d===n-5),"link");linkDegrees[degree[0]]=(linkDegrees[degree[0]]||0)+1;
  for(let t of T){let v=swap(key,t.a,t.b);edges.add([key,v].sort().join("/"));if(!seen.has(v)){seen.add(v);Q.push(v)}}
  let cliques=[];function rec(i,arr,used){if(i===n){cliques.push(arr.slice());return}rec(i+1,arr,used);if(!(used&T[i].U)){arr.push(i);rec(i+1,arr,used|T[i].U);arr.pop()}}rec(0,[],0);
  let cubes=[];
  for(let C of cliques){let V=[key],dims=[];for(let i of C){let t=T[i];dims.push(t.U);let old=V.slice();for(let s of old)V.push(swap(s,t.a,t.b))}
   ck(new Set(V).size===V.length,"cube injective");corners[C.length]++;
   let base=C.map(i=>edgeSign(key,T[i].U));
   for(let bits=0;bits<V.length;bits++)for(let j=0;j<C.length;j++){let z=edgeSign(V[bits],T[C[j]].U);ck(z===base[j]*((bits&(1<<j))?-1:1),"parallel and reverse edge orientation");orientTests++}
   cubes.push({C,dims,V:new Set(V)});
   if(n===7&&C.length===2){let [a,x,y,z]=V,K=V.slice().sort().join("/");if(!surfaceSquares.has(K))surfaceSquares.set(K,[a,x,z,y])}
  }
  for(let i=0;i<cubes.length;i++)for(let j=i+1;j<cubes.length;j++){let a=cubes[i],b=cubes[j],common=a.C.filter(x=>b.C.includes(x)),actual=[...a.V].filter(x=>b.V.has(x)),expected=[key];for(let k of common){let t=T[k],old=expected.slice();for(let s of old)expected.push(swap(s,t.a,t.b))}ck(actual.length===expected.length&&actual.every(x=>expected.includes(x)),"cube intersection exactly common face");intersections++}
 }
 let counts=corners.map((x,i)=>x/2**i).filter(x=>x>0);ck(counts.every(Number.isInteger));let euler=counts.reduce((s,x,i)=>s+((i%2)?-x:x),0),surface=null;
 if(n===7){let F=[...surfaceSquares.values()],inc=new Map;for(let i=0;i<F.length;i++)for(let j=0;j<4;j++){let a=F[i][j],b=F[i][(j+1)%4],k=[a,b].sort().join("/"),d=a<b?1:-1;if(!inc.has(k))inc.set(k,[]);inc.get(k).push({i,d})}
  let adj=F.map(()=>[]);for(let a of inc.values()){ck(a.length===2,"each surface edge two squares");let [x,y]=a;adj[x.i].push([y.i,-x.d*y.d]);adj[y.i].push([x.i,-x.d*y.d])}
  let orient=new Map([[0,1]]),Q=[0],checks=0;for(let h=0;h<Q.length;h++)for(let [j,s] of adj[Q[h]]){let q=s*orient.get(Q[h]);if(!orient.has(j)){orient.set(j,q);Q.push(j)}else ck(q===orient.get(j),"orientable surface");checks++}ck(Q.length===F.length&&F.length===630&&counts.length===3);
  surface={orientable:true,faceChecks:checks,connectedFaces:Q.length,V:counts[0],E:counts[1],F:counts[2],chi:euler,genus:(2-euler)/2,hyperbolicAreaInPi:4*((2-euler)/2-1)}
 }
 return {n,counts,euler,graphEdges:edges.size,linkDegrees,intersections,orientTests,surface}
}
console.log(JSON.stringify([7,9].map(run),null,2));
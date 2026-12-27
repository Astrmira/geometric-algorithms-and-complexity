'use strict';
// K4 cut code × GF2², hidden independent GL2 normal-plane gauges.
const E=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)E.push([i,j]);const g=E.map(([a,b])=>(a?1<<(a-1):0)^(b?1<<(b-1):0)),pairs=[[1,2],[1,3],[2,1],[2,3],[3,1],[3,2]];
const P=g.map((x,i)=>pairs[i].map(t=>((t&1)?x:0)^((t&2)?x<<3:0)));
function rank(xs,n=6){let a=xs.slice(),r=0;for(let j=0;j<n;j++){let i=r;while(i<a.length&&!(a[i]&(1<<j)))i++;if(i===a.length)continue;[a[i],a[r]]=[a[r],a[i]];for(let k=r+1;k<a.length;k++)if(a[k]&(1<<j))a[k]^=a[r];r++}return r}
const B=[],bi=[];for(let i=0;i<P.length;i++){const r=rank(B.concat(P[i]));if(r-B.length===2){bi.push(i);B.push(...P[i])}else if(r!==B.length)throw Error("partial overlap")}
if(B.length!==6)throw Error("basis");
const coord=new Map();for(let k=0;k<64;k++)coord.set(B.reduce((s,x,i)=>s^((k&(1<<i))?x:0),0),k);
const tr=[],I=[1,2],apply=(A,x)=>((x&1)?A[0]:0)^((x&2)?A[1]:0),mul=(A,B)=>B.map(x=>apply(A,x)),inv=A=>pairs.find(B=>JSON.stringify(mul(A,B))===JSON.stringify(I));
for(let i=0;i<P.length;i++)for(let j=0;j<bi.length;j++){const A=P[i].map(x=>(coord.get(x)>>(2*j))&3);const r=rank(A,2);if(r===1)throw Error("bad projection");if(r===2)tr.push({i,j,A})}
const adj=Array.from({length:P.length+bi.length},()=>[]);for(const e of tr){adj[e.i].push([P.length+e.j,e.A]);adj[P.length+e.j].push([e.i,inv(e.A)])}
const gauge=[];for(let v=0;v<adj.length;v++)if(!gauge[v]){gauge[v]=I;const Q=[v];for(let k=0;k<Q.length;k++)for(const[w,T]of adj[Q[k]]){const G=mul(T,gauge[Q[k]]);if(!gauge[w]){gauge[w]=G;Q.push(w)}else if(JSON.stringify(gauge[w])!==JSON.stringify(G))throw Error("holonomy")}}
for(const e of tr)if(JSON.stringify(mul(e.A,gauge[e.i]))!==JSON.stringify(gauge[P.length+e.j]))throw Error("gauge");
const support=Array.from({length:P.length},(_,i)=>tr.filter(e=>e.i===i).reduce((s,e)=>s|(1<<e.j),0));
const color=[0,1,2,3],edgeNonzero=E.every(([a,b])=>(color[a]^color[b])!==0);if(!edgeNonzero)throw Error("not coloring");
const o={edges:E,localGL2:pairs,actualJointRank:rank(P.flat()),separateRanks:[rank(P.map(x=>x[0])),rank(P.map(x=>x[1]))],basisPlanes:bi,rank2Transports:tr.length,commonSupports:support,commonCodeRank:rank(support,3),flatTransport:true,properK4Coloring:color,allPass:true};if(typeof console!=="undefined")console.log(JSON.stringify(o,null,2));o;

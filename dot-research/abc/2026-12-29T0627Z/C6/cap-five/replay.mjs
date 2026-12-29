
// Node 18+; no packages required. Run: node replay.mjs seeds.json
import { readFileSync } from 'node:fs';
const seeds=JSON.parse(readFileSync(process.argv[2],"utf8"));

const check=(x,s)=>{if(!x)throw Error(s)};
const key=(a,b)=>a<b?a+","+b:b+","+a;
function graph(F) {
 const V=[...new Set(F.flat())].sort((a,b)=>a-b); const adj=Object.fromEntries(V.map(v=>[v,new Set()])), edges=new Map();
 const rot=Object.fromEntries(V.map(v=>[v,new Map()]));
 F.forEach((f,j)=>{check(f.length>=3&&new Set(f).size===f.length,"bad face"); f.forEach((b,i)=>{const a=f[(i+f.length-1)%f.length],c=f[(i+1)%f.length];check(!rot[b].has(a),"rotation");rot[b].set(a,c);adj[a].add(b);adj[b].add(a);const e=key(a,b);if(!edges.has(e))edges.set(e,[]);edges.get(e).push([j,a,b]);});});
 for(const [e,l] of edges)check(l.length===2&&l[0][1]===l[1][2]&&l[0][2]===l[1][1],"not sphere edge "+e);
 const around={};for(const v of V){const u=[...adj[v]][0],row=[u];for(let w=rot[v].get(u);w!==u;w=rot[v].get(w)){check(!row.includes(w)&&w!==undefined,"bad link");row.push(w);}check(row.length===adj[v].size,"split link");around[v]=row;}
 check(V.length-edges.size+F.length===2,"Euler");return {V,adj,edges,around};
}
function conn(F,k) { const {V,adj}=graph(F);let cases=0;
 function rec(i,R){if(R.size===k-1){const s=V.find(x=>!R.has(x)),seen=new Set([s]),q=[s];for(let j=0;j<q.length;j++)for(const v of adj[q[j]])if(!R.has(v)&&!seen.has(v)){seen.add(v);q.push(v);}check(seen.size+R.size===V.length,"cut");cases++;return;}
 for(let j=i;j<V.length;j++){R.add(V[j]);rec(j+1,R);R.delete(V[j]);}}
 rec(0,new Set());return cases;
}
function walk(f,a,b){let i=f.indexOf(a);check(i>=0&&f.includes(b),"chord");let r=[a];while(r.at(-1)!==b){i=(i+1)%f.length;r.push(f[i]);}return r}
function removeEdge(F,a,b){const g=graph(F),e=g.edges.get(key(a,b));check(e?.length===2,"absent");const [j,u,v]=e[0],i=e[1][0];return F.filter((f,t)=>t!==i&&t!==j).concat([walk(F[j],v,u).slice(0,-1).concat(walk(F[i],u,v).slice(0,-1))]);}
function chord(F,j,a,b){const g=graph(F);check(!g.edges.has(key(a,b)),"chord exists");return F.filter((f,i)=>i!==j).concat([walk(F[j],a,b),walk(F[j],b,a)]);}
function eraseStar(F,a){const incident=F.filter(f=>f.includes(a)),bnd=new Map();for(const f of incident)f.forEach((x,i)=>{const y=f[(i+1)%f.length];if(x!==a&&y!==a){check(!bnd.has(x),"repeated star");bnd.set(x,y);}});let first=bnd.keys().next().value,last=first,h=[];do{h.push(last);last=bnd.get(last)}while(last!==first&&h.length<=bnd.size);check(h.length===bnd.size&&last===first,"bad star hole");return F.filter(f=>!f.includes(a)).concat([h]);}
function primal(F){const {V,around,edges}=graph(F);
 return V.map(v=>around[v].map(u=>edges.get(key(u,v)).find(e=>e[1]===u)[0]));}
function cofaces(P){const cnt=new Set();for(const f of P)for(let i=0;i<f.length;i++)for(let j=i+1;j<f.length;j++)cnt.add(key(f[i],f[j]));return cnt.size;}
function glue(P,Q) {const i=P.findIndex(f=>f.length===5),j=Q.findIndex(f=>f.length===5);const map=new Map(Q[j].map((v,k)=>[v,P[i][(5-k)%5]]));let z=1+Math.max(...P.flat());for(const v of new Set(Q.flat()))if(!map.has(v))map.set(v,z++);const G=P.filter((_,t)=>t!==i).concat(Q.filter((_,t)=>t!==j).map(f=>f.map(v=>map.get(v))));graph(G);return G;}
const dodDual=[];for(let i=0;i<5;i++){const j=(i+1)%5;dodDual.push([10,i,j],[j,i,5+i],[j,5+i,5+j],[11,5+j,5+i]);}const dod=primal(dodDual);check(graph(dod).V.length===20,"dodecahedron");
const rows=[];for(const seed of seeds){
 let F=seed.faces;for(const [a,b] of seed.cut)F=removeEdge(F,a,b);const g=graph(F);for(const u of g.V)check(g.adj[u].size===5,"not regular");
 const c5=conn(F,5);const j=F.findIndex(f=>f.length>3),f=F[j],a=f[0],b=f[1],c=f.at(-1);
 const T=removeEdge(removeEdge(chord(F,j,b,c),a,b),a,c);
 const N=g.around[a];const ib=N.indexOf(b);let dir=N[(ib+1)%5]===c?1:-1;check(N[(ib+dir+5)%5]===c,"neighbor order");let leftover=[2,3,4].map(t=>N[(ib+t*dir+10)%5]);
 let H=eraseStar(F,a);H=chord(H,H.length-1,b,c);const z=H.findIndex(f=>f.includes(leftover[0])&&f.includes(leftover[2])&&f.length>=4);check(z>=0,"second chord");H=chord(H,z,leftover[0],leftover[2]);
 for(const [G,name] of [[F,"all pentagons"],[T,"one triangle"],[H,"one quadrilateral"]]){
 const d=graph(G);const degrees=d.V.map(v=>d.adj[v].size).sort((a,b)=>a-b);check(degrees.filter(z=>z!==5).length===(G===F?0:1)&&degrees[0]===(G===T?3:G===H?4:5),"wrong defect");
 const c3=conn(G,3);const P=primal(G);const c3p=conn(P,3),k=graph(P).V.length;const w=cofaces(P),target=5*k-10-(k%3!==2);check(w===target,"primal direct pair counting");const P2=glue(P,dod),c3g=conn(P2,3),k2=graph(P2).V.length;check(k2===k+15&&cofaces(P2)===target+75,"glued witness");
 rows.push({n:seed.n,type:name,k,k2,W:w,dualFourDeletionChecks:c5,dualTwoDeletionChecks:c3,primalTwoDeletionChecks:c3p,gluedTwoDeletionChecks:c3g});}}
check(rows.map(r=>r.k).sort((a,b)=>a-b).every((v,i)=>v===24+i),"bad periods");console.log(JSON.stringify(rows,null,2));

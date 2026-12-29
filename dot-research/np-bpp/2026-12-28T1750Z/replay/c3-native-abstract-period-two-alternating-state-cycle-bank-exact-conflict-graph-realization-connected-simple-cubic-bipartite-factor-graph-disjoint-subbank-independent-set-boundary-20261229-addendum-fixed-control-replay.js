// Fixed all simple connected min-degree2 graphs n=3,4,5. Abstract L/R factor graph only.
const result=(function(){
const ok=(x,m)=>{if(!x)throw Error(m)};let stats={graphs:0,stateVertices:0,cycles:0,conflictPairs:0,independentSubsets:0};
function connected(H){let seen=new Set([0]),Q=[0];for(let u of Q)for(let v of H[u])if(!seen.has(v)){seen.add(v);Q.push(v)}return seen.size===H.length}
function check(H){let n=H.length,arcs=[],ids=new Map;for(let u=0;u<n;u++)for(let v of H[u]){ids.set(u+','+v,arcs.length);arcs.push([u,v])}let W=arcs.length,pi=[Array(W),Array(W)];
 for(let u=0;u<n;u++){let adj=H[u];for(let j=0;j<adj.length;j++){let x=ids.get(u+','+adj[j]),y=ids.get(adj[(j+1)%adj.length]+','+u);pi[0][x]=y;pi[1][y]=ids.get(u+','+adj[(j+1)%adj.length]);}}
 ok(pi.every(p=>new Set(p).size===W)&&pi.every(p=>p.every((v,i)=>v!==i))&&pi[0].every((v,i)=>v!==pi[1][i]),'simple cubic permutations');
 let state=new Uint8Array(2*W),C=[];for(let i=0;i<state.length;i++)if(!state[i]){let z=i,P=[],node=null;do{ok(!state[z],'permutation');state[z]=1;let v=z>>1,t=z&1,u=t?arcs[v][1]:arcs[v][0];if(node===null)node=u;ok(node===u,'state assigned to graph node');P.push(v);z=2*pi[t][v]+(t^1)}while(z!==i);ok(new Set(P).size===P.length&&P.length===2*H[node].length,'simple alternating projection');C.push({node,P:new Set(P)})}
 ok(C.length===n&&new Set(C.map(c=>c.node)).size===n,'exact n candidates');C.sort((a,b)=>a.node-b.node);
 for(let u=0;u<n;u++)for(let v=u+1;v<n;v++){let share=[...C[u].P].filter(x=>C[v].P.has(x)).length;ok(share===(H[u].includes(v)?2:0),'exact conflict');stats.conflictPairs++}
 let alpha=0;for(let m=0;m<2**n;m++){let valid=true,cc=new Set;for(let u=0;u<n;u++)if(m>>u&1){for(let v of C[u].P){if(cc.has(v))valid=false;cc.add(v)}}let orig=H.every((es,u)=>!(m>>u&1)||es.every(v=>!(m>>v&1)));ok(orig===valid,'independent subset exact');if(valid)alpha=Math.max(alpha,m.toString(2).replace(/0/g,'').length);stats.independentSubsets++}
 stats.graphs++;stats.stateVertices+=2*W;stats.cycles+=C.length;return alpha
}
let census=[];for(let n=3;n<=5;n++){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);let total=0,alphas={};for(let m=0;m<2**E.length;m++){let H=Array.from({length:n},()=>[]);for(let [k,[u,v]]of E.entries())if(m>>k&1){H[u].push(v);H[v].push(u)}if(H.some(a=>a.length<2)||!connected(H))continue;let a=check(H);total++;alphas[a]=(alphas[a]||0)+1}census.push({n,total,alphas})}
return {stats,census};})();text(result);store("periodic_conflict_result",result);

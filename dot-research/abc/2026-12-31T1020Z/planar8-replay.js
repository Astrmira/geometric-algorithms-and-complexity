
function* comb(n,k,a=[],l=0){if(!k){yield a;return;}for(let i=l;i<=n-k;i++)yield*comb(n,k-1,[...a,i],i+1)}
const key=(a)=>a.slice().sort((x,y)=>x-y).join(",");
const G=(F,n)=>{let adj=Array(n).fill(0);for(let T of F)for(let [i,j] of comb(3,2)){let a=T[i],b=T[j];adj[a]|=1<<b;adj[b]|=1<<a;}return adj}
const pc=x=>x?1+pc(x&(x-1)):0;
function* perm(a){if(!a.length){yield [];return;}for(let i=0;i<a.length;i++)for(let q of perm(a.filter((_,k)=>k!==i)))yield[a[i],...q]}
function canon(F,n){let g=G(F,n),D=new Map(),tri=[...comb(n,3)],Fset=new Set(F.map(key));
 for(let v=0;v<n;v++){let d=pc(g[v]);if(!D.has(d))D.set(d,[]);D.get(d).push(v)}
 let groups=[...D].sort((a,b)=>a[0]-b[0]).map(x=>x[1]),best=null;
 function go(i,P){if(i===groups.length){let code=0n;for(let T of tri)code=2n*code+BigInt(Fset.has(key(T.map(t=>P[t]))));if(best===null||code<best)best=code;return}for(let p of perm(groups[i]))go(i+1,[...P,...p])}go(0,[]);return String(best)}
function grow(F,n){let result=[];for(let k=1;k<=3;k++)for(let z of comb(F.length,k)){let fs=z.map(i=>F[i]),es=new Map();for(let T of fs)for(let ij of comb(3,2)){let e=key(ij.map(i=>T[i]));es.set(e,(es.get(e)||0)+1)}
 let border=[...es].filter(x=>x[1]===1).map(x=>x[0].split(",").map(Number)),vs=new Set(border.flat());if(border.length!==k+2||vs.size!==k+2||[...vs].some(v=>border.filter(e=>e.includes(v)).length!==2))continue;
 if(new Set(fs.flat()).size!==vs.size)continue;
 let visited=new Set([0]);for(let repeat=0;repeat<k;repeat++)for(let i=0;i<k;i++)for(let j=0;j<k;j++)if(visited.has(i)&&fs[i].filter(v=>fs[j].includes(v)).length===2)visited.add(j);if(visited.size!==k)continue;
 let newF=[...F.filter((_,i)=>!z.includes(i)),...border.map(e=>[...e,n])];
 // Verify all edges two triangles and every vertex link one simple cycle.
 let allE=new Map();for(let T of newF)for(let c of comb(3,2)){let e=key(c.map(i=>T[i]));allE.set(e,(allE.get(e)||0)+1)}if([...allE.values()].some(d=>d!==2)||allE.size!==3*(n+1)-6||newF.length!==2*(n+1)-4)throw Error('triangulation');
 for(let v=0;v<=n;v++){let links=newF.filter(T=>T.includes(v)).map(T=>T.filter(x=>x!==v)),W=new Set(links.flat());if([...W].some(w=>links.filter(e=>e.includes(w)).length!==2))throw Error('link degree');let seen=new Set([[...W][0]]);for(let x=0;x<W.size;x++)for(let e of links)if(e.some(w=>seen.has(w)))e.forEach(w=>seen.add(w));if(seen.size!==W.size)throw Error('link disconnected')}
 result.push(newF)
}return result}
let current=[[[0,1,2],[0,1,3],[0,2,3],[1,2,3]]],rows=[];for(let n=5;n<=8;n++){let seen=new Map(),generated=0;for(let F of current)for(let T of grow(F,n-1)){generated++;let c=canon(T,n);if(!seen.has(c))seen.set(c,T)}current=[...seen.values()];rows.push({n,classes:current.length,generated});}
let out=[];for(let F of current){let g=G(F,8),ind3=[...comb(8,3)].filter(T=>[...comb(3,2)].every(([i,j])=>!(g[T[i]]>>T[j]&1)));if(ind3.length)continue;let k4=[...comb(8,4)].filter(T=>[...comb(4,2)].every(([i,j])=>(g[T[i]]>>T[j])&1));let disjoint=k4.some(A=>k4.some(B=>!A.some(v=>B.includes(v))));let crit=[...comb(8,2)].filter(([u,v])=>(g[u]>>v&1)&&Array.from({length:8},(_,z)=>z).some(z=>u!==z&&v!==z&&!(g[u]>>z&1)&&!(g[v]>>z&1)));
out.push({canonical:canon(F,8),faces:F,g,deg:g.map(pc).sort((a,b)=>a-b),k4,disjoint,critical:crit})}
console.log(JSON.stringify({rows,alpha2:out},null,2));
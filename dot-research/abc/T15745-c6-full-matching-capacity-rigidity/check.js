function factorial(k){let r=1;for(let i=2;i<=k;i++)r*=i;return r}
function perms(S){let R=[];function go(Q,m){if(Q.length===S.length){R.push(Q);return}for(let i=0;i<S.length;i++)if(!(m>>i&1))go([...Q,S[i]],m|1<<i)}go([],0);return R}
const A=(x,m)=>{if(!x)throw Error(m)},key=E=>E.slice().sort((a,b)=>a-b).join(",");
function check(M,O,expect){let d=O.length,k=d/2,h=M.length,rank=O.map(Q=>{A(Q.length===h&&new Set(Q).size===h,"order");let R=Array(h);Q.forEach((i,j)=>R[i]=j);return R}),E=new Map(),N=Array.from({length:d},()=>new Map()),orderChecks=0,extremeChecks=0,residualChecks=0;
 for(let i=0;i<h;i++){A(M[i].flat().length===d&&new Set(M[i].flat()).size===d,"matching");for(let[a,b]of M[i]){let e=key([a,b]);if(!E.has(e))E.set(e,[]);E.get(e).push(i);if(!N[a].has(b))N[a].set(b,i);if(!N[b].has(a))N[b].set(a,i);
  for(let j=0;j<h;j++)if(j!==i){A((rank[a][i]<rank[a][j])!==(rank[b][i]<rank[b][j]),"inverse comparisons");orderChecks++}}}
 let partnerDegrees=N.map(row=>row.size);for(let a=0;a<d;a++){let S=[...N[a]].sort((x,y)=>rank[a][x[1]]-rank[a][y[1]]);A(S.length<=k,"partner degree");if(S.length>1){let i=S[0][1],j=S.at(-1)[1];let opp=0;for(let b=0;b<d;b++)if(rank[b][i]>rank[b][j])opp++;A(opp===k,"balanced extreme pair");for(let[b,arm]of S){A(rank[b][i]>rank[b][j],"every partner reverses the extremes");extremeChecks++}}}
 if(expect){A(h===factorial(k)&&E.size===k*k&&partnerDegrees.every(t=>t===k),"extremal count");for(let [e,S]of E){A(S.length===factorial(k-1),"per-pair block cardinality");let R=new Set();for(let i of S)for(let f of M[i])if(key(f)!==e)R.add(key(f));A(R.size===(k-1)**2,"residual complete bipartite count");for(let f of E.keys())if(f.split(",").every(x=>!e.split(",").includes(x)))A(R.has(f),"residual edge equality");residualChecks++;}}
 return{d,k,h,partnerDegrees,edges:E.size,orderChecks,extremeChecks,residualChecks};
}
let reports=[];
for(let k=1;k<=6;k++){let M=perms(Array.from({length:k},(_,i)=>k+i)).map(P=>P.map((b,a)=>[a,b])),h=M.length,O=Array.from({length:2*k},(_,a)=>Array.from({length:h},(_,i)=>a<k?i:h-1-i));reports.push(check(M,O,true))}
let M2=[[[0,1],[3,4],[2,5]],[[1,2],[4,5],[0,3]],[[0,2],[3,5],[1,4]]],O2=[[2,1,0],[0,2,1],[1,0,2],[0,1,2],[1,2,0],[2,0,1]];
console.log(JSON.stringify({extremal:reports,nonBipartite:check(M2,O2,false)},null,2));
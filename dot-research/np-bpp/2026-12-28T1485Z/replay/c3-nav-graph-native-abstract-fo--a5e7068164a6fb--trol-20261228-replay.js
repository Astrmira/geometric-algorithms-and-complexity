
function run(){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 const groups=[[0,1,2],[3,4,5],[0,1,3],[2,4,5],[6,7,8],[6,7,8]];
 let rows=[];for(let t=0;t<3;t++)rows.push([t,3+t,6+t]);for(let g=0;g<6;g++)for(let e of groups[g])rows.push([e,9+2*g,10+2*g]);
 function owners(rows,N){let own=Array.from({length:N},()=>[]);let seen=new Set;rows.forEach((row,r)=>{assert(row.length===3&&new Set(row).size===3,"proper");let key=row.slice().sort((a,b)=>a-b).join(",");assert(!seen.has(key),"distinct scopes");seen.add(key);row.forEach(v=>own[v].push(r))});assert(rows.length===N&&own.every(a=>a.length===3),"cubic");return own}
 function connected(rows,N){let o=owners(rows,N),seen=new Set([0]),q=[0];for(let i=0;i<q.length;i++)for(let r of o[q[i]])for(let v of rows[r])if(!seen.has(v)){seen.add(v);q.push(v)}return seen.size===N}
 assert(connected(rows,21),"base connected");
 let words=[],cloneProfiles=0;
 for(let mask=0;mask<512;mask++){let x=Array.from({length:9},(_,i)=>(mask>>i)&1);if(rows.slice(0,3).some(row=>row.reduce((s,v)=>s+x[v],0)!==1))continue;if(groups.some(G=>G.some(v=>x[v]!==x[G[0]])))continue;cloneProfiles++;
 let completions=[x.slice()];for(let G of groups){let pairs=x[G[0]]?[[0,0]]:[[0,1],[1,0]];completions=completions.flatMap(w=>pairs.map(p=>[...w,...p]))}
 for(let w of completions){assert(w.length===21&&rows.every(row=>row.reduce((s,v)=>s+w[v],0)===1),"exact completion");words.push(w)}
 }
 assert(cloneProfiles===1&&words.length===16&&words.every(w=>[6,7,8].every(i=>w[i]===1)),"forced b");
 let minOverlap=21;for(let i=0;i<words.length;i++)for(let j=i+1;j<words.length;j++)minOverlap=Math.min(minOverlap,words[i].reduce((s,x,v)=>s+x*words[j][v],0));
 assert(minOverlap===3,"no disjoint exact pair");
 let joined=[...rows.map(row=>row.slice()),...rows.map(row=>row.map(v=>v+21))];[joined[0][2],joined[21][2]]=[joined[21][2],joined[0][2]];
 assert(connected(joined,42),"cross connected");
 let x=[...words[0],...words[0]];assert(joined.every(row=>row.reduce((s,v)=>s+x[v],0)===1),"swap preserves target");
 let O=owners(joined,42),E4=0,totT=[0,0];
 function a2(r,v){return (r<21?1:-1)*(3*x[v]-1)}
 for(let v=0;v<42;v++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)E4+=(a2(O[v][i],v)-a2(O[v][j],v))**2;
 for(let r=0;r<42;r++){let a=joined[r].map(v=>a2(r,v));assert(a.reduce((s,x)=>s+x,0)===0&&a.reduce((s,x)=>s+x*x,0)===6,"scaled circle");let T=(a[0]**3-3*a[0])/2;assert(a.every(x=>(x**3-3*x)/2===T),"Chebyshev");totT[Math.floor(r/21)]+=T}
 assert(E4===64&&totT[0]===21&&totT[1]===-21,"opposite phase energy");
 return {status:"PASS",scope:"fixed abstract base and two-copy cross-switch, no random lift or raw inventory constructed",base:{N:21,cloneAssignments:512,exactCloneProfiles:cloneProfiles,exactWords:words.length,minOverlap},joined:{N:42,exactWeight:x.reduce((s,v)=>s+v,0),E2:E4/4,meanT:[totT[0]/21,totT[1]/21]}}
}

console.log(JSON.stringify(run(), null, 2));

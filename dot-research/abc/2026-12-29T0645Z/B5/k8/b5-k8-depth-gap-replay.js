// Standalone Node.js; direct code and oriented sphere certification, no dependencies.
const data={"stars":["000***","100***","01*0**","11*0**","*01*0*","*1*1*0","*01*1*","*1*1*1"],"E":[[8,9],[10,11],[12,13],[14,15],[16,17],[18,19],[0,8],[0,10],[0,12],[1,9],[1,10],[1,12],[2,8],[2,11],[2,14],[3,9],[3,11],[3,14],[4,10],[4,13],[4,16],[5,11],[5,15],[5,18],[6,10],[6,13],[6,17],[7,11],[7,15],[7,19]],"ok":true,"faces":[[8,2,11,10,0],[8,0,12,1,9],[10,4,13,12,0],[9,1,10,11,3],[2,8,9,3,14],[11,5,15,14,3],[10,1,12,13,6],[4,10,6,17,16],[4,16,17,6,13],[11,2,14,15,7],[5,11,7,19,18],[5,18,19,7,15]]};
const ok=(x,s)=>{if(!x)throw Error(s)};
const {stars,E,faces}=data,n=8,t=6;
let assignmentSum=0;
for(let s of stars){let d=[...s].filter(x=>x!=="*").length;ok(d===3,"fixed bit count");assignmentSum+=1<<(t-d)}
ok(assignmentSum===(1<<t),"cube volume");
let disjointChecks=0;for(let i=0;i<n;i++)for(let j=0;j<i;j++){ok([...stars[i]].some((b,k)=>b!=="*"&&stars[j][k]!=="*"&&b!==stars[j][k]),"pairwise disjoint cubes");disjointChecks++}
let hits=Array.from({length:1<<t},(_,v)=>stars.filter(s=>[...s].every((b,k)=>b==="*"||Number(b)===((v>>k)&1))).length);ok(hits.every(z=>z===1),"not a partition");
let graph=new Set(E.map(([a,b])=>Math.min(a,b)+","+Math.max(a,b)));for(let i=0;i<n;i++)for(let k=0;k<t;k++)for(let s=0;s<2;s++)ok(graph.has(i+","+(n+2*k+s))===(stars[i][k]===String(s)),"physical incidence mismatch");
let darts=new Set(),links=new Map();for(let f of faces)for(let j=0;j<f.length;j++){let x=f[(j+f.length-1)%f.length],y=f[j],z=f[(j+1)%f.length],key=y+","+z;ok(!darts.has(key),"dart repeated");darts.add(key);links.set(y+","+x,z)}
let adj=Array.from({length:20},()=>[]);for(let [a,b] of E){ok(darts.has(a+","+b)&&darts.has(b+","+a),"edge boundary mismatch");adj[a].push(b);adj[b].push(a)}ok(darts.size===2*E.length&&20-E.length+faces.length===2,"Euler/dart total");for(let i=0;i<20;i++){let first=adj[i][0],c=first,used=new Set();do{ok(adj[i].includes(c)&&!used.has(c),"link");used.add(c);c=links.get(i+","+c)}while(c!==first);ok(used.size===adj[i].length,"multiple links")}
const result={old:8,paid:6,hiddenComparisonWires:0,totalPhysicalEdges:E.length,contactEntries:24,faces:faces.length,sphericalDarts:darts.size,disjointChecks,fullBinaryCorners:hits.length,stars,edges:E,facesByVertex:faces};console.log(JSON.stringify(result,null,2));

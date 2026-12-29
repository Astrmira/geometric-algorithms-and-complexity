// Standalone Node.js; no dependencies.
const run=function(Cap=32){
const ck=(v,m)=>{if(!v)throw Error(m)},pc=u=>{let q=0;for(;u;u&=u-1)q++;return q},bit=(u,j)=>(u>>j)&1;
let groups=[[],[[0,1]],[[0,1],[0,2]],[[0,1],[2,3]],[[0,1],[0,2],[0,3]]],table=[];let allGoodGraphs=0;
for(let mask=0;mask<64;mask++){let edges=[],k=0;for(let a=0;a<4;a++)for(let b=a+1;b<4;b++,k++)if(bit(mask,k))edges.push([a,b]);let W=0;for(let x=0;x<16;x++)if(edges.every(([a,b])=>bit(x,a)||bit(x,b)))W|=1<<x;if(pc(W)>=9){allGoodGraphs++;let deg=Array(4).fill(0);for(let [a,b] of edges)deg[a]++,deg[b]++;let k=edges.length,mx=Math.max(...deg);ck(k<=1||k===2||k===3&&mx===3,"classification")}}
for(let edges of groups){
 let W=0;for(let x=0;x<16;x++)if(edges.every(([a,b])=>bit(x,a)||bit(x,b)))W|=1<<x;let cubes=[];for(let i=0;i<81;i++){let u=i,signs=[],d=0,S=0;for(let j=0;j<4;j++){let z=u%3;u=Math.floor(u/3);signs.push(z);if(z)d++}
 for(let x=0;x<16;x++)if(bit(W,x)&&signs.every((p,j)=>!p||(p-1===bit(x,j))))S|=1<<x;if(S)cubes.push([S,d])}
 let layers=[new Map([[0,0]])],minima=[];for(let k=1;k<=9;k++){let newD=new Map();for(let [mask,c] of layers[k-1])for(let [s,d] of cubes)if(!(s&mask)){let v=mask|s,b=c+d;if(b<(newD.get(v)??Infinity))newD.set(v,b)}let y=Infinity;for(let v of newD.values())y=Math.min(v,y);minima.push(y);layers.push(newD)}
 ck(minima[8]>22,"incidence lower");table.push({forbiddenCoordinateEdges:edges,allowedSignVectors:pc(W),minimumTotalFixedContactsForNine:minima[8],layerSizes:layers.map(m=>m.size),minima})
}
let stats={budgetCount:0,physicalEdges:0,unitTruths:0,projectedComparisons:0};
function family(t){let n=2*t,points=[],cmp=[],EQ=[],bar=Array(2*t),up=[],dn=[];
function add(a,b,match=false){(match?EQ:cmp).push([a,b]);if(match){bar[a]=b;bar[b]=a}}
for(let i=0;i<t-1;i++){let q=2*i,p=q+1;points[q]=[3*i,0];points[p]=[3*i+1,0];add(q,p,true);if(i+1<t-1)add(p,q+2)}let U=2*t-2,D=2*t-1;bar[U]=D;bar[D]=U;
for(let i=0;i<t;i++){let a=2*t+2*i,b=a+1,xx=3*i-1;points[a]=[xx,1];points[b]=[xx,-1];up.push(a);dn.push(b);if(i>0)add(a,2*i-1),add(b,2*i-1);if(i<t-1)add(a,2*i),add(b,2*i);add(a,U);add(b,D)}
points[U]=[Math.max(t,1),3];points[D]=[Math.max(t,1),-3];EQ.push([U,D]);
let adj=Array.from({length:2*t+2*n},()=>[]);for(let [a,b] of cmp){let la=a<2*t?a:2*t+2*(a-2*t),lb=b<2*t?b:2*t+2*(b-2*t),na=a<2*t?bar[a]:la+1,nb=b<2*t?bar[b]:lb+1;adj[la].push(nb);adj[lb].push(na)}
for(let i=0;i<n;i++){let s=2*t+2*i,q=[s],seen=new Set([s]);for(let j=0;j<q.length;j++)for(let v of adj[q[j]])if(!seen.has(v))q.push(v),seen.add(v);for(let j=0;j<n;j++){ck(seen.has(2*t+2*j+1)===(i!==j),"clique projection");stats.projectedComparisons++}
 let pos=Math.floor(i/2),lane=i%2,vals=Array(2*t+n).fill(-1);for(let j=0;j<t-1;j++){let z=j<pos?-1:1;vals[2*j]=-z;vals[2*j+1]=z}vals[U]=lane===0?-1:1;vals[D]=-vals[U];vals[2*t+i]=1;ck(cmp.every(([a,b])=>vals[a]+vals[b]<=0)&&EQ.every(([a,b])=>vals[a]+vals[b]===0),"single old truth infeasible");stats.unitTruths++}
let foot=-8;let mids=[[foot,3],[foot,-3]]; // outer matching polyline U -> (foot,3) -> (foot,-3) -> D
let lines=cmp.concat(EQ.filter(([a,b])=>a!==U||b!==D)).map(([a,b])=>[points[a],points[b]]);lines.push([points[U],mids[0]],[mids[0],mids[1]],[mids[1],points[D]]);
const det=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]),same=(a,b)=>a[0]===b[0]&&a[1]===b[1],between=(p,q,r)=>Math.min(p[0],q[0])<=r[0]&&r[0]<=Math.max(p[0],q[0])&&Math.min(p[1],q[1])<=r[1]&&r[1]<=Math.max(p[1],q[1]);for(let j=0;j<lines.length;j++)for(let k=0;k<j;k++){let [a,b]=lines[j],[c,d]=lines[k],u=det(a,b,c),v=det(a,b,d),s=det(c,d,a),w=det(c,d,b);ck(!(u*v<0&&s*w<0),"proper crossing");for(let [p,q,r] of [[a,b,c],[a,b,d],[c,d,a],[c,d,b]])if(det(p,q,r)===0&&between(p,q,r))ck(same(p,r)||same(q,r),"contact or overlap")}
stats.budgetCount++;stats.physicalEdges+=cmp.length+EQ.length
}
for(let t=1;t<=Cap;t++)family(t);
return {fourPairPureSignDP:table,unlabeledClasses:5,labeledNormalizedBanksWithNineAllowedCorners:allGoodGraphs,planarCliqueFamily:{budgets:[1,Cap],...stats}}
};
console.log(JSON.stringify(run(), null, 2));

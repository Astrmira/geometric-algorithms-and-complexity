// Exact lifted proxies from overlapping auxiliary physical subsets;
// verify complete pair => proxy hit => some physical endpoint hit, and
// an actual finite weighted sectional cover with split-pair queries.
function assert(x,m){if(!x)throw Error(m)}
const B=x=>BigInt(x),norm2=v=>v.reduce((s,x)=>s+x*x,0n),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
const P=[],seen=new Map();
function add(a){a=a.map(B);const k=a.join(",");if(!seen.has(k)){seen.set(k,P.length);P.push(a)}return seen.get(k)}
const pairs=[];
for(let x=-3;x<=3;x++)for(let y=-3;y<=3;y++)pairs.push([add([10*x,10*y,1]),add([10*x,10*y,-1])]);
const E=[];for(let i=0;i<pairs.length;i++){E.push({S:pairs[i],g:0,w:B(1+i%5)});if(i+1<pairs.length){E.push({S:[pairs[i][0],pairs[i+1][1]],g:0,w:B(1+i%3)});E.push({S:[pairs[i][0],pairs[i][1],pairs[i+1][0]],g:0,w:1n})}}
const dup=[[add([3,4,20]),add([-3,-4,20])],[add([4,3,20]),add([-4,-3,20])],[add([3,0,24]),add([-3,0,16])]];
for(let i=0;i<dup.length;i++)E.push({S:dup[i],g:1,w:i===2?100n:2n});
for(const e of E){
 const a=P[e.S[0]],b=P[e.S[1]],coord=e.g===0?2:0;
 assert(a[coord]===-b[coord],"exact section midpoint");
 e.q=[...a.map((x,j)=>x+b[j]),norm2(a)+norm2(b)];e.d=2n;assert(e.q[coord]===0n,"proxy in real affine section")
}
const ds=E.filter(e=>e.g===1);assert(ds.every(e=>e.q.every((v,j)=>v===ds[0].q[j])),"coinciding proxies from distinct endpoints");
function F(p,c,r2){return r2-norm2(p.map((x,i)=>x-c[i]))}
function QF(e,c,r2){return (r2-norm2(c))*e.d+2n*dot(c,e.q.slice(0,3))-e.q[3]}
const W=E.reduce((s,e)=>s+e.w,0n),WG=[0n,0n];E.forEach(e=>WG[e.g]+=e.w);
const target=[],u=40n;let truePowers=0,proxyChecks=0,completeHits=0,partialProxyHits=0,splitRows=0,branchChecks=0;
for(let x=-25;x<=25;x+=10)for(let y=-25;y<=25;y+=10)for(let z of [-4,-1,0,1,4,20])for(let r2 of [50,101,220,500,1000,1800]){
 const c=[B(x),B(y),B(z)],r=B(r2),I=P.map(p=>F(p,c,r)>0n);truePowers+=P.length;
 let full=0n,hitW=[0n,0n],hasSplit=false;const T=[];
 for(let i=0;i<E.length;i++){
   const e=E[i],inside=e.S.map(p=>I[p]),all=inside.every(Boolean),any=inside.some(Boolean),q=QF(e,c,r)>0n;
   if(all){assert(q,"true entire proxy subset implies positive proxy");full+=e.w;completeHits++}
   if(q){assert(any,"positive proxy implies genuine endpoint");T.push(i);hitW[e.g]+=e.w;if(!all)partialProxyHits++}
   if(any&&!all)hasSplit=true;proxyChecks++;
 }
 if(full>=u){assert(hitW.some((v,g)=>v*W>=u*WG[g]),"true complete weight yields sectional threshold");branchChecks++;target.push({I,T,hitW});if(hasSplit)splitRows++}
}
// Finite greedy net of required proxy traces on each section; this
// deliberately need not optimize the asymptotic theorem's cost.
let proxyNet=new Set(),physicalNet=new Set(),groupCosts=[];
for(let g=0;g<2;g++){
 let need=target.filter(r=>r.hitW[g]*W>=u*WG[g]).map(r=>new Set(r.T.filter(i=>E[i].g===g))),count=0;
 // Collapse equal proxies by choosing a single index whenever it is selected;
 // every target has identical signs at the duplicate proxy locations.
 const candidates=E.map((e,i)=>e.g===g?i:-1).filter(i=>i>=0).filter((i,j,A)=>A.findIndex(q=>E[q].q.every((v,k)=>v===E[i].q[k]))===j);
 while(need.length){let win=-1,max=-1;for(const i of candidates){const c=need.filter(T=>T.has(i)).length;if(c>max){max=c;win=i}}
    assert(max>0,"finite sectional proxy repair");proxyNet.add(win);count++;for(const p of E[win].S)physicalNet.add(p);need=need.filter(T=>!T.has(win))
 }groupCosts.push(count)
}
for(const r of target)assert([...physicalNet].some(i=>r.I[i]),"actual target hit by all selected endpoints");
assert(splitRows>0&&partialProxyHits>0,"partial not whole-cloud controls");
const ans={stock:P.length,auxiliary:E.length,totalWeight:String(W),groupWeights:WG.map(String),truePowers,proxyChecks,completeHits,partialProxyHits,targetRows:target.length,splitRows,branchChecks,groupCosts,proxyNet:proxyNet.size,physicalNet:physicalNet.size,duplicateCount:ds.length};
if(typeof module!=="undefined")module.exports=ans;if(typeof console!=="undefined")console.log(JSON.stringify(ans,null,2));

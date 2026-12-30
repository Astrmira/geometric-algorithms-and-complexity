/* Fixed connected purchased interior core: exact spoke-order DP vs direct graph enumeration.
   Coordinates are small integers; every sign and cost comparison is exact integer arithmetic. */
const assert=(x,s)=>{if(!x)throw Error(s||"assert")},INF=1e15,sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],cross=(a,b)=>a[0]*b[1]-a[1]*b[0],dot=(a,b)=>a[0]*b[0]+a[1]*b[1],orient=(a,b,c)=>cross(sub(b,a),sub(c,a)),dist=(a,b)=>dot(sub(a,b),sub(a,b)),mod=(a,n)=>(a%n+n)%n;
function proper(P,e,f){let [a,b]=e,[c,d]=f;if(a===c||a===d||b===c||b===d)return false;return orient(P[a],P[b],P[c])*orient(P[a],P[b],P[d])<0&&orient(P[c],P[d],P[a])*orient(P[c],P[d],P[b])<0}
function setupMetric(P,m,H,W,forbid,metric){let n=P.length,k=n-m,N=n-1,E=[],idx=Array.from({length:n},()=>Array(n).fill(-1));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){idx[i][j]=idx[j][i]=E.length;E.push([i,j])}let core=new Set(H.map(([a,b])=>idx[a][b]));
function key(u,t){let a=P[u],b=P[t],dx=BigInt(a[0])-BigInt(b[0]),dy=BigInt(a[1])-BigInt(b[1]),ab=x=>x<0n?-x:x,z=dx+dy;
if(metric.type==="euclid")return [dx*dx+dy*dy,1n];
if(metric.type==="l1")return [ab(dx)+ab(dy),1n];
if(metric.type==="linf")return [ab(dx)>ab(dy)?ab(dx):ab(dy),1n];
if(metric.type==="l3")return [ab(dx)**3n+ab(dy)**3n,1n];
if(metric.type==="hex")return [[ab(dx),ab(dy),ab(z)].reduce((x,y)=>x>y?x:y),1n];
let R=BigInt(metric.R),rr=R*R,dd=BigInt(a[0])*BigInt(b[0])+BigInt(a[1])*BigInt(b[1]),aa=BigInt(a[0])**2n+BigInt(a[1])**2n;
if(metric.type==="klein"){assert(rr>aa&&rr>dd);return [(rr-dd)**2n,rr-aa]}
if(metric.type==="sphere"){assert(rr+dd>=0n,"nonacute sphere");return [-((rr+dd)**2n),rr+aa]}throw Error("metric")}
const cmp=(a,b)=>{let x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0};
let D=Array.from({length:n},()=>Array(n).fill(0)),ties=0,boundaryPairs=0;for(let t=0;t<n;t++){let K=P.map((_,u)=>key(u,t)),I=P.map((_,u)=>u).sort((a,b)=>cmp(K[a],K[b])),r=0;for(let j=0;j<n;j++){if(j&&cmp(K[I[j-1]],K[I[j]])!==0)r++;else if(j)ties++;D[I[j]][t]=r}assert(I[0]===t);if(metric.type==="sphere")boundaryPairs+=K.filter(q=>q[0]===0n).length}
let circ=[],rank=[],hrank=[],R=[],RL=[],dotViolations=0,falseAngular=0;
let half=v=>v[1]>0||v[1]===0&&v[0]>=0?0:1;
for(let s=0;s<n;s++){let rays=P.map((_,i)=>i).filter(i=>i!==s).sort((i,j)=>{let u=sub(P[i],P[s]),v=sub(P[j],P[s]);return half(u)-half(v)||-Math.sign(cross(u,v))});circ.push(rays);let r=Array(n).fill(-1);rays.forEach((i,k)=>r[i]=k);rank.push(r);
let rows=[];for(let t=0;t<n;t++)if(t!==s){let V=rays.filter(u=>D[u][t]<D[s][t]);assert(V.includes(t));for(let u of V)if(dot(sub(P[u],P[s]),sub(P[t],P[s]))<=0)dotViolations++;
let a,span;if(V.length===1){a=r[V[0]];span=0}else{let gaps=[];for(let i=0;i<V.length;i++){let u=V[i],v=V[(i+1)%V.length];if(cross(sub(P[u],P[s]),sub(P[v],P[s]))<0)gaps.push([u,v])}
assert(gaps.length===1,"responses not in semicircle");let [u,v]=gaps[0];a=r[v];span=mod(r[u]-a,N);assert(V.every(q=>mod(r[q]-a,N)<=span))}
rows.push([a,span]);for(let u of rays)if(mod(r[u]-a,N)<=span&&D[u][t]>=D[s][t])falseAngular++}R.push(rows);
if(s<m){let start=r[(s+1)%m],rr=r.map(x=>x<0?-1:mod(x-start,N));assert(rr[(s+m-1)%m]===N-1);hrank.push(rr);RL.push(rows.map(([a,l])=>{let x=mod(a-start,N);assert(x+l<N);return [x,x+l]}))}}
function hg(s,l,r){if(!(l<r))return false;return !RL[s].some(([a,b])=>l<a&&b<r)}
function cg(s,a,b,full=false){let l=rank[s][a],r=rank[s][b],span=mod(r-l,N);if(full){assert(a===b);span=N}else if(a===b)throw Error("zero gap");return !R[s].some(([x,k])=>{let d=mod(x-l,N);return d>0&&d+k<span})}
let attachmentChecks=0;for(let p=m;p<n;p++)for(let a=0;a<n;a++)if(a!==p){assert(P.slice(0,m).some((_,t)=>D[a][t]>=D[p][t]),"dominated interior");attachmentChecks++}
return {P,m,k,n,N,E,idx,core,H,W,forbid,D,rank,hrank,cg,hg,R,metric,metricStats:{ties,boundaryPairs,dotViolations,falseAngular,attachmentChecks}}}
function solveTreeRegional(G,cBound){let {P,m,k,n,N,E,idx,W,forbid,rank,hrank,cg,hg}=G,bit=i=>1n<<BigInt(i),pbit=i=>1<<(i-m),fullI=(1<<k)-1,capReal=Array.from({length:m},()=>Array(m).fill(null)),capMask=Array.from({length:m},()=>Array(m).fill(0)),stats={regions:0,coreGuesses:0,treeTables:0,anchorDAGs:0,sectorPairs:0,orderChecks:0,scanStates:0};
for(let i=0;i<m;i++)for(let len=2;len<m;len++){let j=(i+len)%m;for(let v=m;v<n;v++)if(orient(P[i],P[j],P[v])<0)capMask[i][len]|=pbit(v)}
function merge(a,b){assert(!(a.edges&b.edges),"duplicate purchased edge");return {cost:a.cost+b.cost,edges:a.edges|b.edges}}
function update(M,key,val){let old=M.get(key);if(!old||val.cost<old.cost)M.set(key,val)}
function components(S,H){let ids=[];for(let i=m;i<n;i++)if(S&pbit(i))ids.push(i);let sets=ids.map(x=>new Set([x]));for(let [u,v] of H){let a=sets.findIndex(z=>z.has(u)),b=sets.findIndex(z=>z.has(v));assert(a>=0&&b>=0);if(a!==b){for(let z of sets[b])sets[a].add(z);sets.splice(b,1)}}return sets.length}
function plane(H){return H.every((e,i)=>H.slice(0,i).every(f=>!proper(P,e,f)))}
function evaluateCap(start,len,baseReal){stats.regions++;let B=Array.from({length:len+1},(_,i)=>(start+i)%m),l=B.length,last=B.at(-1),I=capMask[start][len],baseId=idx[start][last];if(baseReal&&forbid.has(baseId))return null;assert(baseReal||len===m-1);
let best=null;function keep(z){if(z&&(!best||z.cost<best.cost))best=z}
function makeChain(S){function opts(pi,qj,delta){let p=B[pi],q=B[qj],id=idx[p][q];if(delta===1){let isBase=pi===l-1&&qj===0;let R=[];if(isBase){if(baseReal)R.push({cost:W[id],edges:bit(id),mask:0,out:hrank[p][q],inc:hrank[q][p]});else R.push({cost:0,edges:0n,mask:0,out:-1,inc:N})}else{R.push({cost:0,edges:0n,mask:0,out:-1,inc:N});if(!forbid.has(id))R.push({cost:W[id],edges:bit(id),mask:0,out:hrank[p][q],inc:hrank[q][p]})}return R}
if(qj<=pi)return [];let z=capReal[p][delta],mask=capMask[p][delta];if(!z||(mask&S))return [];assert((mask&~I)===0);return [{...z,mask,out:hrank[p][q],inc:hrank[q][p]}]}
return function chain(a,L,upper,lower,excludeFull){let state=Array.from({length:L+1},()=>new Map());state[0].set(upper+"|0",{ir:upper,mask:0,cost:0,edges:0n});for(let u=0;u<L;u++)for(let prev of state[u].values())for(let v=u+1;v<=L;v++){if(excludeFull&&u===0&&v===L)continue;let pi=(a+u)%l,qj=(a+v)%l;for(let opt of opts(pi,qj,v-u)){if((prev.mask&opt.mask)||!hg(B[pi],opt.out,prev.ir))continue;let mask=prev.mask|opt.mask;update(state[v],opt.inc+"|"+mask,{...merge(prev,opt),ir:opt.inc,mask})}}
let R=new Map;for(let q of state[L].values())if(hg(B[(a+L)%l],lower,q.ir))update(R,q.mask,q);return R}}
let empty=makeChain(0)(0,len,baseReal?hrank[start][last]:N,baseReal?hrank[last][start]:-1,true).get(I);if(empty)keep(merge(empty,baseReal?{cost:W[baseId],edges:bit(baseId)}:{cost:0,edges:0n}));
for(let S=I;S;S=(S-1)&I){let ids=[];for(let v=m;v<n;v++)if(S&pbit(v))ids.push(v);let ie=[];for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++)ie.push([ids[i],ids[j]]);let chain=makeChain(S),target=I^S;
for(let pm=0;pm<(1<<ie.length);pm++){let paid=ie.filter((_,i)=>pm>>i&1);if(paid.some(([a,b])=>forbid.has(idx[a][b]))||!plane(paid))continue;let c=components(S,paid);if(c>cBound)continue;for(let vm=0;vm<(1<<ie.length);vm++){if(pm&vm)continue;let virtual=ie.filter((_,i)=>vm>>i&1);if(virtual.length!==c-1)continue;let H=paid.concat(virtual);if(components(S,H)!==1||!plane(H))continue;stats.coreGuesses++;
let paidMask=paid.reduce((z,[a,b])=>z|bit(idx[a][b]),0n),paidCost=paid.reduce((z,[a,b])=>z+W[idx[a][b]],0),isTrue=(s,v)=>v<m||!!(paidMask&bit(idx[s][v]));
// Paid connected components and outer-corner walks.
function compSets(V,edges){let sets=V.map(v=>new Set([v]));for(let [u,v] of edges){let a=sets.findIndex(z=>z.has(u)),b=sets.findIndex(z=>z.has(v));if(a!==b){for(let x of sets[b])sets[a].add(x);sets.splice(b,1)}}return sets.map(x=>[...x])}
function facesOf(V,edges){if(V.length===1)return [{area:0,corners:[{v:V[0],lo:-1,hi:-1,full:true,events:[]}]}];let next=new Map,neighbors=Array.from({length:n},()=>[]);for(let [a,b] of edges){neighbors[a].push(b);neighbors[b].push(a)}for(let v of V){assert(neighbors[v].length);neighbors[v].sort((a,b)=>rank[v][a]-rank[v][b]);for(let i=0;i<neighbors[v].length;i++)next.set(neighbors[v][i]+","+v,neighbors[v][(i+1)%neighbors[v].length])}
let seen=new Set,faces=[];for(let [a,b] of edges)for(let [x,y] of [[a,b],[b,a]])if(!seen.has(x+","+y)){let corners=[],area=0,u=x,v=y;do{assert(!seen.has(u+","+v));seen.add(u+","+v);let w=next.get(u+","+v);corners.push({v,lo:u,hi:w,full:u===w,events:[]});area+=cross(P[u],P[v]);u=v;v=w}while(u!==x||v!==y);faces.push({corners,area})}faces.sort((a,b)=>b.area-a.area);return faces}
let comps=compSets(ids,paid),which=new Map,compsData=[];comps.forEach((V,i)=>V.forEach(v=>which.set(v,i)));let bad=false;
for(let V of comps){let f=facesOf(V,paid.filter(([a,b])=>V.includes(a)&&V.includes(b)));if(f.slice(1).some(z=>z.corners.some(q=>!cg(q.v,q.lo,q.hi,q.full)))){bad=true;break}compsData.push({V,corners:f[0].corners})}if(bad)continue;
function place(v,ray,event){let ci=which.get(v),corners=compsData[ci].corners;
if(compsData[ci].V.length===1){corners[0].events.push({...event,v,ray,off:rank[v][ray],ci,corner:0});return true}
let found=-1,off0=-1;for(let i=0;i<corners.length;i++){let z=corners[i];if(z.v!==v)continue;let off=mod(rank[v][ray]-rank[v][z.lo],N),span=z.full?N:mod(rank[v][z.hi]-rank[v][z.lo],N);if(off>0&&off<span){assert(found<0);found=i;off0=off}}
if(found<0)return false;corners[found].events.push({...event,v,ray,off:off0,ci,corner:found});return true}
let bridgeInc=new Map;
for(let [u,v] of virtual)for(let [a,b] of [[u,v],[v,u]]){let ci=which.get(a),other=which.get(b),id=idx[a][b];assert(ci!==other);if(!place(a,b,{kind:"bridge",id,other})){bad=true;break}bridgeInc.set(ci+","+id,compsData[ci].corners.flatMap(z=>z.events).find(e=>e.kind==="bridge"&&e.id===id))}if(bad)continue;
let spokes=[];for(let v of ids)for(let h of B){let id=idx[v][h];if(forbid.has(id)||H.some(e=>proper(P,e,[v,h])))continue;assert(place(v,h,{kind:"spoke",id,h,hi:B.indexOf(h),hr:hrank[h][v]}),"visible but not exterior");let e=compsData[which.get(v)].corners.flatMap(z=>z.events).find(x=>x.kind==="spoke"&&x.id===id);spokes.push(e)}
for(let comp of compsData)for(let z of comp.corners)z.events.sort((a,b)=>a.off-b.off);
let sectorMemo=new Map,spokeById=new Map(spokes.map(e=>[e.id,e]));
function hullSector(e,f){let key=e.id+","+f.id;if(sectorMemo.has(key))return sectorMemo.get(key);stats.sectorPairs++;let R=new Map;if(e.id!==f.id){let d=mod(f.hi-e.hi,l);if(d===0){if(f.hr<e.hr&&hg(e.h,f.hr,e.hr))R.set(0,{cost:0,edges:0n,mask:0})}else R=chain(e.hi,d,e.hr,f.hr,false)}sectorMemo.set(key,R);return R}
let outerCmp=(a,b)=>a.hi-b.hi||b.hr-a.hr;
function rotate(a,anchor,cmp){a=[...a].sort(cmp);let j=a.findIndex(z=>z.id===anchor.id);return [...a.slice(j),...a.slice(0,j)]}
for(let anchor of spokes){stats.anchorDAGs++;let V=spokes.filter(e=>!proper(P,[anchor.h,anchor.v],[e.h,e.v])),A=rotate(V,anchor,outerCmp),orank=new Map(A.map((x,i)=>[x.id,i])),allowed=new Set(V.map(e=>e.id)),tableMemo=new Map;
function segments(ci,cut,root){let C=compsData[ci],cs=C.corners,z=cs[cut.corner],after=z.events.filter(e=>e.off>cut.off),before=z.events.filter(e=>e.off<cut.off);if(C.V.length===1)return [{v:z.v,events:after.concat(before),start:root?cut.ray:-1,end:root?cut.ray:-1,close:!root}];
let R=[{v:z.v,events:after,start:root?cut.ray:-1,end:z.hi,close:false}],i=(cut.corner+1)%cs.length;while(i!==cut.corner){let a=cs[i];R.push({v:a.v,events:a.events,start:a.lo,end:a.hi,close:false});i=(i+1)%cs.length}R.push({v:z.v,events:before,start:z.lo,end:root?cut.ray:-1,close:!root});return R}
function eachOrder(ci,cut,root){let R=[];for(let g of segments(ci,cut,root))for(let e of g.events)if(e.kind==="spoke"){if(allowed.has(e.id))R.push(e)}else R.push(...eachOrder(e.other,bridgeInc.get(e.other+","+e.id),false));return R}
let order=[anchor,...eachOrder(anchor.ci,anchor,true)];assert(order.length===A.length&&new Set(order.map(x=>x.id)).size===A.length);for(let i=0;i<order.length;i++)for(let j=i+1;j<order.length;j++){let a=order[i],b=order[j];assert((orank.get(a.id)<orank.get(b.id))===!proper(P,[a.h,a.v],[b.h,b.v]),"recursive order mismatch");stats.orderChecks++}
let frag0={first:-1,last:-1,mask:0,cost:0,edges:0n},one=e=>({first:e.id,last:e.id,mask:0,cost:W[e.id],edges:bit(e.id)}),fkey=x=>x.first+"|"+x.last+"|"+x.mask,skey=x=>fkey(x)+"|"+x.att+"|"+Number(x.diff)+"|"+x.prev+"|"+x.cutFirst;
function concat(p,q){if(p.first<0)return [{...q}];if(q.first<0)return [{first:p.first,last:p.last,mask:p.mask,cost:p.cost,edges:p.edges}];if(orank.get(p.last)>=orank.get(q.first)||(p.mask&q.mask))return [];let R=[];for(let z of hullSector(spokeById.get(p.last),spokeById.get(q.first)).values()){if(z.mask&(p.mask|q.mask))continue;R.push({...merge(merge(p,q),z),first:p.first,last:q.last,mask:p.mask|q.mask|z.mask})}return R}
function componentTable(ci,cut,root){if(tableMemo.has(ci))return tableMemo.get(ci);stats.treeTables++;let it=root?one(anchor):frag0,init={...it,att:root?anchor.h:-1,diff:false,prev:-1,cutFirst:-1},T=new Map([[skey(init),init]]);
for(let seg of segments(ci,cut,root)){let U=new Map;for(let p of T.values()){let z={...p,prev:seg.start};update(U,skey(z),z)}T=U;
for(let e of seg.events){let U=new Map;if(e.kind==="bridge"){let C=componentTable(e.other,bridgeInc.get(e.other+","+e.id),false);for(let p of T.values())for(let q of C.values())for(let f of concat(p,q)){let z={...p,...f};update(U,skey(z),z)}}
else{for(let p of T.values()){update(U,skey(p),p);if(!allowed.has(e.id))continue;if(p.prev>=0&&!cg(seg.v,p.prev,e.h))continue;for(let f of concat(p,one(e))){let z={...p,...f,prev:e.h,cutFirst:p.prev<0?e.h:p.cutFirst,att:p.att<0?e.h:p.att,diff:p.diff||(p.att>=0&&p.att!==e.h)};update(U,skey(z),z)}}}
T=U;stats.scanStates+=T.size}
U=new Map;for(let p of T.values()){let z={...p};if(seg.end>=0){if(p.prev<0){z.cutFirst=seg.end}else if(!cg(seg.v,p.prev,seg.end,p.prev===seg.end))continue}else{if(!seg.close||p.prev<0||p.cutFirst<0||!cg(seg.v,p.prev,p.cutFirst,p.prev===p.cutFirst))continue}update(U,skey(z),z)}T=U}
let R=new Map;for(let p of T.values())if(p.diff){let q={first:p.first,last:p.last,mask:p.mask,cost:p.cost,edges:p.edges};update(R,fkey(q),q)}tableMemo.set(ci,R);return R}
let R=componentTable(anchor.ci,anchor,true);
for(let p of R.values()){assert(p.first===anchor.id);for(let z of hullSector(spokeById.get(p.last),anchor).values())if(!(p.mask&z.mask)&&(p.mask|z.mask)===target)keep(merge(merge(p,z),{cost:paidCost,edges:paidMask}))}
}
}}}
return best}
for(let len=2;len<m;len++)for(let a=0;a<m;a++)capReal[a][len]=evaluateCap(a,len,true);
let x0=capReal[0][m-1],x1=evaluateCap(0,m-1,false),ans=x0&&(!x1||x0.cost<x1.cost)?x0:x1;
return {cost:ans?.cost??INF,mask:ans?String(ans.edges):null,...stats}}
function hull(P){let I=P.map((_,i)=>i).sort((i,j)=>P[i][0]-P[j][0]||P[i][1]-P[j][1]),lo=[],hi=[];for(let i of I){while(lo.length>=2&&orient(P[lo.at(-2)],P[lo.at(-1)],P[i])<=0)lo.pop();lo.push(i)}for(let i of [...I].reverse()){while(hi.length>=2&&orient(P[hi.at(-2)],P[hi.at(-1)],P[i])<=0)hi.pop();hi.push(i)}return lo.slice(0,-1).concat(hi.slice(0,-1))}
let seed=6723451;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function gen(n){for(let trial=0;trial<5000;trial++){let P=[];while(P.length<n){let p=[rand(101)-50,rand(103)-51];if(!P.some(q=>p[0]===q[0]&&p[1]===q[1]))P.push(p)}let bad=false;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(!orient(P[i],P[j],P[k]))bad=true;if(bad)continue;let I=hull(P),m=I.length;if(m<3||n-m<2||n-m>4)continue;return {P:I.concat(P.map((_,i)=>i).filter(i=>!I.includes(i))).map(i=>P[i]),m}}
throw Error("gen")}

function maxComponents(G,mask){let {P,m,n,E}=G,bit=i=>1n<<BigInt(i),chosen=E.map((e,i)=>i).filter(i=>mask&bit(i)),chords=chosen.map(i=>E[i]).filter(([a,b])=>b<m&&b-a!==1&&!(a===0&&b===m-1)),groups=new Map;
for(let v=m;v<n;v++){let key=chords.map(([a,b])=>orient(P[a],P[b],P[v])>0?"1":"0").join("");if(!groups.has(key))groups.set(key,[]);groups.get(key).push(v)}
let max=0;for(let ids of groups.values()){let sets=ids.map(x=>new Set([x]));for(let i of chosen){let [u,v]=E[i];if(!ids.includes(u)||!ids.includes(v))continue;let a=sets.findIndex(s=>s.has(u)),b=sets.findIndex(s=>s.has(v));if(a!==b){for(let x of sets[b])sets[a].add(x);sets.splice(b,1)}}max=Math.max(max,sets.length)}return max}
function verify(G,A,c){if(A.cost===INF)return;let {P,n,E,W,forbid,D}=G,M=BigInt(A.mask),chosen=E.map((e,i)=>i).filter(i=>M&(1n<<BigInt(i)));assert(chosen.reduce((s,i)=>s+W[i],0)===A.cost);assert(maxComponents(G,M)<=c);for(let i of chosen)assert(!forbid.has(i));for(let i=0;i<chosen.length;i++)for(let j=i+1;j<chosen.length;j++)assert(!proper(P,E[chosen[i]],E[chosen[j]]));for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t)assert(chosen.some(i=>{let [a,b]=E[i];return a===s&&D[b][t]<D[s][t]||b===s&&D[a][t]<D[s][t]}),"actual rows")}
function bruteMetric(G){let {P,m,n,N,E,idx,W,forbid,D,R,rank}=G,bit=i=>1n<<BigInt(i),ids=E.map((e,i)=>i).filter(i=>!forbid.has(i)),row=Array.from({length:n},()=>Array(n).fill(-1)),rc=0;for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t)row[s][t]=rc++;
let full=(1n<<BigInt(rc))-1n;function trueEdge(a,b){let z=0n;for(let t=0;t<n;t++){if(a!==t&&D[b][t]<D[a][t])z|=bit(row[a][t]);if(b!==t&&D[a][t]<D[b][t])z|=bit(row[b][t])}return z}
function angleEdge(a,b){let z=0n;for(let [s,u] of [[a,b],[b,a]])for(let t=0;t<n;t++)if(s!==t){let [lo,span]=R[s][t<s?t:t-1];if(mod(rank[s][u]-lo,N)<=span)z|=bit(row[s][t])}return z}
let C=E.map(([a,b])=>trueEdge(a,b)),A=E.map(([a,b])=>angleEdge(a,b)),conf=ids.map((i,k)=>ids.reduce((z,j,l)=>proper(P,E[i],E[j])?z|bit(l):z,0n)),best=INF,bmask=null,leaves=0,feasible=0;
function go(j,blocked,mask,trows,arows,cost){if(j===ids.length){leaves++;assert((trows===full)===(arows===full),"angular equivalence fail");if(trows===full){feasible++;if(cost<best){best=cost;bmask=String(mask)}}return}go(j+1,blocked,mask,trows,arows,cost);if(!(blocked&bit(j)))go(j+1,blocked|conf[j],mask|bit(ids[j]),trows|C[ids[j]],arows|A[ids[j]],cost+W[ids[j]])}
go(0,0n,0n,0n,0n,0);return {cost:best,mask:bmask,leaves,feasible}}
let metrics=[{type:"euclid"},{type:"l1"},{type:"linf"},{type:"l3"},{type:"hex"},{type:"klein",R:80},{type:"sphere",R:80}],banks=[];for(let b=0;b<56;b++){let n=5+rand(3),{P,m}=gen(n);banks.push({P,m,metric:metrics[b%metrics.length]})}
banks.push({P:[[10,0],[0,5],[-10,0],[0,-5],[1,1]],m:4,metric:{type:"sphere",R:10},name:"nonobtuse boundary"});
banks.push({P:[[99,0],[0,90],[-98,0],[0,-95],[1,1],[3,-2]],m:4,metric:{type:"klein",R:100},name:"near Klein boundary"});
let Q=[[20,2],[0,20],[-20,0],[1,-16],[0,0]],I=hull(Q);assert(I.length===4);banks.push({P:I.concat(Q.map((_,i)=>i).filter(i=>!I.includes(i))).map(i=>Q[i]),m:I.length,metric:{type:"linf"},name:"target-dot counterexample"});
let R=[];for(let b=0;b<banks.length;b++){let {P,m,metric,name}=banks[b],n=P.length,W=Array.from({length:n*(n-1)/2},()=>rand(23)-7),F=new Set;if(!name&&b%4===0)for(let i=0;i<W.length;i++)if(rand(7)===0)F.add(i);let G=setupMetric(P,m,[],W,F,metric),A=solveTreeRegional(G,n-m),Z=bruteMetric(G);assert(A.cost===Z.cost,"metric mismatch "+JSON.stringify({P,m,metric,A,Z}));verify(G,A,n-m);R.push({P,m,metric,name,W,forbid:[...F],metricStats:G.metricStats,A,Z});if(typeof notify==="function"&&b%7===0)notify({b,metric,n,m,A,Z,metricStats:G.metricStats})}
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(R,null,2));else{store("A3MetricTransportResult",R);text({banks:R.length,feasible:R.filter(r=>r.A.cost<INF).length,leaves:R.reduce((s,r)=>s+r.Z.leaves,0),stats:Object.fromEntries(["ties","boundaryPairs","dotViolations","falseAngular","attachmentChecks"].map(k=>[k,R.reduce((a,r)=>a+r.metricStats[k],0)]))})}

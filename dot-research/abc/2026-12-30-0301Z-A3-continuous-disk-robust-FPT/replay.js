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


function orderType(P,Q){if(P.length!==Q.length)return false;let n=P.length;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(Math.sign(orient(P[i],P[j],P[k]))!==Math.sign(orient(Q[i],Q[j],Q[k])))return false;return true}
function robustSetup(Ps,m,W,F){let P=Ps[0],n=P.length,N=n-1,Gs=Ps.map(Q=>{assert(orderType(P,Q));return setupMetric(Q,m,[],W,F,{type:"euclid"})}),G=Gs[0],{rank,hrank}=G,witness=new Set,rows=[],linear=[],changes=0,allIntervals=0;
for(let s=0;s<n;s++){let A=new Map;for(let k=0;k<Gs.length;k++){let v=Gs[k];let anchor=s===0?1:0;for(let u=0;u<n;u++)if(u!==s)assert(mod(v.rank[s][u]-v.rank[s][anchor],N)===mod(rank[s][u]-rank[s][anchor],N),"cyclic rank change");for(let i=0;i<v.R[s].length;i++){let [raw,l]=v.R[s][i],label=v.rank[s].indexOf(raw),a=rank[s][label];assert(label>=0&&label!==s);allIntervals++;let prev=A.get(a);if(!prev||l<prev.span)A.set(a,{start:a,span:l,k,t:i<s?i:i+1})}if(k)for(let t=0;t<n;t++)if(t!==s)for(let u=0;u<n;u++)if(u!==s&&(v.D[u][t]<v.D[s][t])!==(G.D[u][t]<G.D[s][t]))changes++}
let r=[...A.values()].sort((a,b)=>a.start-b.start);for(let a of r)witness.add(a.k);rows.push(r);
if(s<m){let start=rank[s][(s+1)%m];linear.push(r.map(({start:a,span})=>{let p=mod(a-start,N);assert(p+span<N);return [p,p+span]}))}}
function hg(s,l,r){return l<r&&!linear[s].some(([a,b])=>l<a&&b<r)}
function cg(s,a,b,full=false){let l=rank[s][a],r=rank[s][b],span=mod(r-l,N);if(full){assert(a===b);span=N}else assert(a!==b);return !rows[s].some(({start:x,span:k})=>{let d=mod(x-l,N);return d>0&&d+k<span})}
return {...G,hg,cg,scenarios:Gs,rows,witness:[...witness].sort((a,b)=>a-b),changes,allIntervals,retained:rows.reduce((z,r)=>z+r.length,0)}}
function bruteRobust(G,individual=true){let {P,m,n,N,E,W,forbid,rows,rank,scenarios,witness}=G,bit=i=>1n<<BigInt(i),ids=E.map((e,i)=>i).filter(i=>!forbid.has(i)),rr=Array.from({length:n},()=>Array(n).fill(-1)),rc=0;for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t)rr[s][t]=rc++;
let full=(1n<<BigInt(rc*scenarios.length))-1n,per=(1n<<BigInt(rc))-1n,Wfull=witness.reduce((z,k)=>z|(per<<BigInt(k*rc)),0n),Arows=[],ac=0;for(let s=0;s<n;s++)Arows.push(rows[s].map(r=>({...r,id:ac++})));let Afull=(1n<<BigInt(ac))-1n;
let TC=E.map(([a,b])=>{let z=0n;for(let k=0;k<scenarios.length;k++){let D=scenarios[k].D;for(let t=0;t<n;t++){if(a!==t&&D[b][t]<D[a][t])z|=bit(k*rc+rr[a][t]);if(b!==t&&D[a][t]<D[b][t])z|=bit(k*rc+rr[b][t])}}return z}),AC=E.map(([a,b])=>{let z=0n;for(let [s,u] of [[a,b],[b,a]])for(let r of Arows[s])if(mod(rank[s][u]-r.start,N)<=r.span)z|=bit(r.id);return z}),conf=ids.map((i,k)=>ids.reduce((z,j,l)=>proper(P,E[i],E[j])?z|bit(l):z,0n)),best=INF,bmask=null,leaves=0,feasible=0,singles=Array(scenarios.length).fill(INF),singleMasks=scenarios.map((_,k)=>per<<BigInt(k*rc));
function go(j,blocked,mask,tr,ar,cost){if(j===ids.length){leaves++;let ok=tr===full;assert(ok===(ar===Afull)&&ok===((tr&Wfull)===Wfull),"robust equivalence");if(ok){feasible++;if(cost<best){best=cost;bmask=String(mask)}}if(individual)for(let k=0;k<singles.length;k++)if(cost<singles[k]&&(tr&singleMasks[k])===singleMasks[k])singles[k]=cost;return}go(j+1,blocked,mask,tr,ar,cost);if(!(blocked&bit(j)))go(j+1,blocked|conf[j],mask|bit(ids[j]),tr|TC[ids[j]],ar|AC[ids[j]],cost+W[ids[j]])}
go(0,0n,0n,0n,0n,0);return {cost:best,mask:bmask,leaves,feasible,singles,individualMax:individual?Math.max(...singles):null}}
function verifyRobust(G,A){if(A.cost===INF)return;let {scenarios,P,n,E,W,forbid}=G,M=BigInt(A.mask),I=E.map((_,i)=>i).filter(i=>M&(1n<<BigInt(i)));assert(I.reduce((s,i)=>s+W[i],0)===A.cost);for(let i of I)assert(!forbid.has(i));for(let G0 of scenarios){for(let i=0;i<I.length;i++)for(let j=i+1;j<I.length;j++)assert(!proper(G0.P,E[I[i]],E[I[j]]));for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t)assert(I.some(i=>{let [a,b]=E[i],D=G0.D;return a===s&&D[b][t]<D[s][t]||b===s&&D[a][t]<D[s][t]}))}}
const P=[[-3000,3999],[4000,-2000],[4000,4001],[-2000,4999],[1001,1999]],m=4,n=P.length,r=10n,ref=setupMetric(P,m,[],Array(10).fill(1),new Set,{type:"euclid"}),cheap=[[0,3],[1,4],[2,4],[3,4]],D0=P.map(a=>P.map(b=>BigInt(dist(a,b))));
const le=(A,B,c)=>{let L=A-B-c*c;return L<=0n||L*L<=4n*c*c*B},lt=(A,B,c)=>{let L=A-B-c*c;return L<0n||L*L<4n*c*c*B};
let rho=null;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let a=[[i,j,k],[i,k,j],[j,k,i]].sort(([a,b],[u,v])=>dist(P[u],P[v])-dist(P[a],P[b]))[0],cr=BigInt(orient(P[a[0]],P[a[1]],P[a[2]])),num=cr*cr,den=4n*BigInt(dist(P[a[0]],P[a[1]]));if(!rho||num*rho.den<rho.num*den)rho={num,den,a,cr}}
assert(r*r*rho.den<rho.num);
let [a,b,c]=rho.a,p=P[a],v=sub(P[b],p),normal=[BigInt(-v[1]),BigInt(v[0])],nn=normal[0]**2n+normal[1]**2n,den=2n*nn;
let proj=[a,b,c].map(i=>{let x=P[i].map(BigInt),d=(x[0]-BigInt(p[0]))*normal[0]+(x[1]-BigInt(p[1]))*normal[1],y=x.map((z,j)=>z*den+(rho.cr-2n*d)*normal[j]);assert((y[0]-x[0]*den)**2n+(y[1]-x[1]*den)**2n===rho.num*nn);return y});
assert((proj[1][0]-proj[0][0])*(proj[2][1]-proj[0][1])===(proj[1][1]-proj[0][1])*(proj[2][0]-proj[0][0]));
function interval(s,V){let N=n-1,R=ref.rank[s],rays=V.slice().sort((a,b)=>R[a]-R[b]);if(rays.length===1)return {start:R[rays[0]],span:0};let gaps=[];for(let i=0;i<rays.length;i++){let a=rays[i],b=rays[(i+1)%rays.length];if(cross(sub(P[a],P[s]),sub(P[b],P[s]))<0)gaps.push([a,b])}assert(gaps.length===1);let [a,b]=gaps[0];return {start:R[b],span:mod(R[a]-R[b],N)}}
function inside(s,u,J){return mod(ref.rank[s][u]-J.start,n-1)<=J.span}
function formula(s,t,J,x,scale){let X=x.map(BigInt),ds=P.map(p=>p.map((q,j)=>BigInt(q)*scale-X[j]).reduce((z,u)=>z+u*u,0n)),cc=2n*r*scale;if(ds[t]>(r*scale)**2n||!inside(s,t,J))return false;
let outside=P.map((_,i)=>i).filter(i=>i!==s&&!inside(s,i,J)),Q=[s,...outside],ends=P.map((_,i)=>i).filter(i=>i!==s&&i!==t&&(ref.rank[s][i]===J.start||ref.rank[s][i]===mod(J.start+J.span,n-1)));
let pair=outside.every(v=>le(ds[s],ds[v],cc))&&ends.every(u=>Q.every(v=>lt(ds[u],ds[v],cc))),v=Q.reduce((a,b)=>ds[a]<=ds[b]?a:b),alt=le(ds[s],ds[v],cc)&&ends.every(u=>lt(ds[u],ds[v],cc));assert(pair===alt);return pair}
let Ps=[P],cases=[],ambiguous=0,formulaChecks=0;
for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t){let yes=[],amb=[];for(let u=0;u<n;u++)if(u!==s){if(!le(D0[s][t],D0[u][t],4n*r))yes.push(u);else if(!le(D0[u][t],D0[s][t],4n*r))continue;else{assert(lt(D0[s][t],D0[u][t],r)&&lt(D0[u][t],D0[s][t],r));amb.push(u);ambiguous++}}assert(yes.includes(t));
for(let mask=0;mask<(1<<amb.length);mask++){let V=yes.concat(amb.filter((_,i)=>mask>>i&1)),J=interval(s,V),moves=new Map,scale=1n;assert(formula(s,t,J,P[t],1n));formulaChecks++;
for(let u of amb){let want=V.includes(u),now=D0[u][t]<D0[s][t];if(want===now)continue;let done=false;for(let h=1;h<=30;h++){let den=1n<<BigInt(h),lo=0n,hi=den-1n,A=D0[u][t],B=D0[s][t];function ok(a){let L=want?den-a:den+a;return want?A*L*L<B*den*den:A*L*L>=B*den*den}
if(!ok(hi))continue;while(lo<hi){let mid=(lo+hi)>>1n;if(ok(mid))hi=mid;else lo=mid+1n}if(A*lo*lo<r*r*den*den){moves.set(u,{num:want?-lo:lo,den});if(den>scale)scale=den;done=true;break}}assert(done)}
let Q=P.map((p,u)=>p.map((a,j)=>{let z=BigInt(a)*scale,m=moves.get(u);if(m)z+=BigInt(a-P[t][j])*m.num*(scale/m.den);assert(z>=-50000000n&&z<=50000000n);return Number(z)}));
assert(orderType(P,Q));let trueV=P.map((_,i)=>i).filter(i=>i!==s&&dist(Q[i],Q[t])<dist(Q[s],Q[t]));assert(trueV.length===V.length&&V.every(u=>trueV.includes(u)));for(let u=0;u<n;u++)assert(dist(Q[u],P[u].map(x=>Number(scale)*x))<=Number(r*scale)**2);
Ps.push(Q);cases.push({s,t,V,J,scale:String(scale),Q})}}
let sampledFormula=0;for(let j=0;j<100;j++){let Q=P.map(p=>{let dx=0,dy=0;do{dx=rand(21)-10;dy=rand(21)-10}while(dx*dx+dy*dy>100);return [p[0]+dx,p[1]+dy]});assert(orderType(P,Q));for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t){let V=P.map((_,i)=>i).filter(i=>i!==s&&dist(Q[i],Q[t])<dist(Q[s],Q[t]));let J=interval(s,V);assert(formula(s,t,J,Q[t],1n));sampledFormula++}}
let W=ref.E.map(([a,b])=>cheap.some(([i,j])=>a===i&&b===j)?1:10),G=robustSetup(Ps,m,W,new Set),A=solveTreeRegional(G,n-m),Z=bruteRobust(G),G0=robustSetup([P],m,W,new Set),A0=solveTreeRegional(G0,n-m),Z0=bruteRobust(G0);assert(A.cost===Z.cost&&A0.cost===Z0.cost&&A.cost>A0.cost);verifyRobust(G,A);verifyRobust(G0,A0);
assert(le(10000n,9604n,2n)&&!lt(10000n,9604n,2n));
let result={P,m,r:String(r),rho2:[String(rho.num),String(rho.den)],rhoTriple:rho.a,criticalProjection:{den:String(den),points:proj.map(p=>p.map(String))},ambiguous,formulaChecks,sampledFormula,cases,scenarios:Ps.length,witness:G.witness,retained:G.retained,W,A,Z,A0,Z0,weakStrictEquality:true};
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(result,null,2));else{store("A3ContinuousDiskResult",result);text(Object.fromEntries(Object.entries(result).filter(([k])=>k!=="cases")))}

/* Fixed connected purchased interior core: exact spoke-order DP vs direct graph enumeration.
   Coordinates are small integers; every sign and cost comparison is exact integer arithmetic. */
const assert=(x,s)=>{if(!x)throw Error(s||"assert")},INF=1e15,sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],cross=(a,b)=>a[0]*b[1]-a[1]*b[0],dot=(a,b)=>a[0]*b[0]+a[1]*b[1],orient=(a,b,c)=>cross(sub(b,a),sub(c,a)),dist=(a,b)=>dot(sub(a,b),sub(a,b)),mod=(a,n)=>(a%n+n)%n;
function proper(P,e,f){let [a,b]=e,[c,d]=f;if(a===c||a===d||b===c||b===d)return false;return orient(P[a],P[b],P[c])*orient(P[a],P[b],P[d])<0&&orient(P[c],P[d],P[a])*orient(P[c],P[d],P[b])<0}
function setup(P,m,H,W,forbid){let n=P.length,k=n-m,N=n-1,E=[],idx=Array.from({length:n},()=>Array(n).fill(-1));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){idx[i][j]=idx[j][i]=E.length;E.push([i,j])}let core=new Set(H.map(([a,b])=>idx[a][b]));
let circular=[],rank=[],hrank=[],R=[],RL=[],D=P.map(p=>P.map(q=>dist(p,q)));
let half=v=>v[1]>0||v[1]===0&&v[0]>=0?0:1;
for(let s=0;s<n;s++){let rays=P.map((_,i)=>i).filter(i=>i!==s).sort((i,j)=>{let u=sub(P[i],P[s]),v=sub(P[j],P[s]);return half(u)-half(v)||-Math.sign(cross(u,v))});circular.push(rays);let r=Array(n).fill(-1);rays.forEach((i,k)=>r[i]=k);rank.push(r);
let rows=[];for(let t=0;t<n;t++)if(t!==s){let lo=0,hi=0,v=sub(P[t],P[s]);for(let u=0;u<n;u++)if(u!==s&&D[u][t]<D[s][t]){let w=sub(P[u],P[s]);assert(dot(v,w)>0);let d=cross(v,w)>0?mod(r[u]-r[t],N):-mod(r[t]-r[u],N);lo=Math.min(lo,d);hi=Math.max(hi,d)}rows.push([mod(r[t]+lo,N),hi-lo])}R.push(rows);
if(s<m){let start=r[(s+1)%m],rr=r.map(x=>x<0?-1:mod(x-start,N));assert(rr[(s+m-1)%m]===N-1);hrank.push(rr);RL.push(rows.map(([a,l])=>{let x=mod(a-start,N);assert(x+l<N);return [x,x+l]}))}}
function hg(s,l,r){if(!(l<r))return false;return !RL[s].some(([a,b])=>l<a&&b<r)}
function cg(s,a,b,full=false){let l=rank[s][a],r=rank[s][b],span=mod(r-l,N);if(full){assert(a===b);span=N}else if(a===b)throw Error("zero gap");return !R[s].some(([x,k])=>{let d=mod(x-l,N);return d>0&&d+k<span})}
return {P,m,k,n,N,E,idx,core,H,W,forbid,D,rank,hrank,cg,hg}}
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
function augmentCheck(G,mask){let {P,m,n,E}=G,bit=i=>1n<<BigInt(i),chosen=E.map((e,i)=>i).filter(i=>mask&bit(i)),actual=chosen.map(i=>E[i]),chords=actual.filter(([a,b])=>b<m&&b-a!==1&&!(a===0&&b===m-1)),groups=new Map;
for(let v=m;v<n;v++){let key=chords.map(([a,b])=>orient(P[a],P[b],P[v])>0?"1":"0").join("");if(!groups.has(key))groups.set(key,[]);groups.get(key).push(v)}
function comps(ids,H){let sets=ids.map(x=>new Set([x]));for(let [u,v] of H){let a=sets.findIndex(s=>s.has(u)),b=sets.findIndex(s=>s.has(v));if(a!==b){for(let x of sets[b])sets[a].add(x);sets.splice(b,1)}}return sets.length}
let count=0;for(let ids of groups.values()){let H=actual.filter(([a,b])=>ids.includes(a)&&ids.includes(b)),c=comps(ids,H);if(c<=1)continue;let V=[];for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++){let a=ids[i],b=ids[j];if(actual.some(([u,v])=>u===a&&v===b)||actual.some(e=>proper(P,e,[a,b])))continue;V.push([a,b])}
let found=false;for(let t=1;t<(1<<V.length);t++){let F=V.filter((_,i)=>t>>i&1);if(F.length!==c-1||F.some((e,i)=>F.slice(0,i).some(f=>proper(P,e,f))))continue;if(comps(ids,H.concat(F))===1){found=true;break}}assert(found,"virtual connector obstruction");count++}
return count}

function bruteRegional(G,c){let {P,m,n,E,idx,W,forbid,D}=G,bit=i=>1n<<BigInt(i),ids=E.map((e,i)=>i).filter(i=>!forbid.has(i)),r=Array.from({length:n},()=>Array(n).fill(-1)),rc=0;for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t)r[s][t]=rc++;
let full=(1n<<BigInt(rc))-1n,C=E.map(([a,b])=>{let z=0n;for(let t=0;t<n;t++){if(a!==t&&D[b][t]<D[a][t])z|=bit(r[a][t]);if(b!==t&&D[a][t]<D[b][t])z|=bit(r[b][t])}return z}),conf=ids.map((i,k)=>ids.reduce((s,j,l)=>proper(P,E[i],E[j])?s|bit(l):s,0n)),leaves=0,feasible=0,best=INF,maskBest=null,augmentChecks=0,disconnectedRegions=0;
function go(k,blocked,mask,rows,cost){if(k===ids.length){leaves++;if(rows===full){augmentChecks++;disconnectedRegions+=augmentCheck(G,mask)}if(rows===full&&maxComponents(G,mask)<=c){feasible++;if(cost<best){best=cost;maskBest=String(mask)}}return}go(k+1,blocked,mask,rows,cost);if(!(blocked&bit(k)))go(k+1,blocked|conf[k],mask|bit(ids[k]),rows|C[ids[k]],cost+W[ids[k]])}
go(0,0n,0n,0n,0);return {cost:best,mask:maskBest,leaves,feasible,augmentChecks,disconnectedRegions}}
function verify(G,A,c){if(A.cost===INF)return;let {P,n,E,W,forbid,D}=G,M=BigInt(A.mask),chosen=E.map((e,i)=>i).filter(i=>M&(1n<<BigInt(i)));assert(chosen.reduce((s,i)=>s+W[i],0)===A.cost);assert(maxComponents(G,M)<=c);for(let i of chosen)assert(!forbid.has(i));for(let i=0;i<chosen.length;i++)for(let j=i+1;j<chosen.length;j++)assert(!proper(P,E[chosen[i]],E[chosen[j]]));for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t)assert(chosen.some(i=>{let [a,b]=E[i];return a===s&&D[b][t]<D[s][t]||b===s&&D[a][t]<D[s][t]}),"actual rows")}
function targeted(c0){let m=2*c0,n=m+c0,base=({4:[[1000,0],[0,1000],[-1000,0],[0,-1000]],6:[[1000,0],[500,866],[-500,866],[-1000,0],[-500,-866],[500,-866]],8:[[1000,0],[707,707],[0,1000],[-707,707],[-1000,0],[-707,-707],[0,-1000],[707,-707]]})[m],B=base.map(p=>p.map(x=>100*x)),P=null;for(let tries=0;tries<1000;tries++){let Q=B.concat(Array.from({length:c0},(_,i)=>base[2*i].map(x=>99*x+rand(11)-5)));let ok=true;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(!orient(Q[i],Q[j],Q[k]))ok=false;if(ok){P=Q;break}}assert(P);let T=setup(P,m,[],Array(n*(n-1)/2).fill(1),new Set),idx=T.idx,bit=i=>1n<<BigInt(i),G0=new Set,G1;
for(let i=0;i<m;i++)G0.add(idx[i][(i+1)%m]);for(let i=0;i<c0;i++)for(let j of [2*i,mod(2*i-1,m),mod(2*i+1,m)])G0.add(idx[m+i][j]);G1=new Set(G0);for(let i=0;i<c0;i++)G1.add(idx[mod(2*i-1,m)][mod(2*i+1,m)]);
let R=[];for(let [E,c,ok,name] of [[G0,c0,true,"same region disconnected"],[G0,c0-1,false,"component bound active"],[G1,1,true,"many regions each connected"]]){let W=T.E.map((_,i)=>E.has(i)?-1:1),F=new Set(T.E.map((_,i)=>i).filter(i=>!E.has(i))),G=setup(P,m,[],W,F),mask=[...E].reduce((z,i)=>z|bit(i),0n);if(ok)verify(G,{cost:-E.size,mask:String(mask)},c);else assert(maxComponents(G,mask)>c);
let A=solveTreeRegional(G,c);assert(A.cost===(ok?-E.size:INF),"targeted "+JSON.stringify({c0,c,name,A}));if(ok){assert(BigInt(A.mask)===mask);verify(G,A,c);assert(augmentCheck(G,mask)===(name==="same region disconnected"?1:0))}
R.push({P,m,c,name,W,forbid:[...F],A,knownOptimum:ok?-E.size:"infeasible",knownMask:ok?String(mask):null});if(typeof notify==="function")notify({c0,c,name,A})}
return R}
let R=[2,3,4].flatMap(targeted);
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(R,null,2));else{store("A3TreeRegionalTargetedResult",R);text({cases:R.length,treeTables:R.reduce((s,r)=>s+r.A.treeTables,0),sectorPairs:R.reduce((s,r)=>s+r.A.sectorPairs,0)})}

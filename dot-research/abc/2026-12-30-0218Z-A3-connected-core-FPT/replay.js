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
function solve(G){let {P,m,k,n,N,E,idx,H,W,forbid,rank,hrank,cg,hg}=G;
let next=new Map,neighbors=Array.from({length:n},()=>[]);for(let [a,b] of H){neighbors[a].push(b);neighbors[b].push(a)}for(let v=m;v<n;v++){if(!neighbors[v].length)return null;neighbors[v].sort((a,b)=>rank[v][a]-rank[v][b]);for(let i=0;i<neighbors[v].length;i++)next.set(neighbors[v][i]+","+v,neighbors[v][(i+1)%neighbors[v].length])}
let seen=new Set,faces=[];for(let [a,b] of H)for(let [x,y] of [[a,b],[b,a]])if(!seen.has(x+","+y)){let corners=[],area=0,u=x,v=y;do{assert(!seen.has(u+","+v));seen.add(u+","+v);let w=next.get(u+","+v);corners.push({v,lo:u,hi:w,full:u===w});area+=cross(P[u],P[v]);u=v;v=w}while(u!==x||v!==y);faces.push({corners,area})}
faces.sort((a,b)=>b.area-a.area);let outer=faces[0].corners,cornerN=outer.length;
for(let f of faces.slice(1))for(let c of f.corners)if(!cg(c.v,c.lo,c.hi,c.full))return {cost:INF,mask:null,pairChecks:0,sectors:0};
let spokes=[];for(let v=m;v<n;v++)for(let h=0;h<m;h++){let id=idx[v][h];if(forbid.has(id)||H.some(e=>proper(P,e,[v,h])))continue;let cs=[];for(let i=0;i<cornerN;i++){let c=outer[i];if(c.v!==v)continue;let off=mod(rank[v][h]-rank[v][c.lo],N),span=c.full?N:mod(rank[v][c.hi]-rank[v][c.lo],N);if(off>0&&off<span)cs.push({i,off})}assert(cs.length===1,"visible spoke exterior corner");spokes.push({v,h,id,corner:cs[0].i,off:cs[0].off,hr:hrank[h][v]})}
// Convex cap costs, all interior vertices strictly outside cap.
let bit=id=>1n<<BigInt(id),caps=Array.from({length:m},()=>Array(m).fill(null));
function opts(p,q,len){let id=idx[p][q];if(len===1){let a=[{cost:0,mask:0n,out:-1,inc:N}];if(!forbid.has(id))a.push({cost:W[id],mask:bit(id),out:hrank[p][q],inc:hrank[q][p]});return a}
if(caps[p][len]===null)return [];return [{...caps[p][len],out:hrank[p][q],inc:hrank[q][p]}]}
function chain(a,len,upper,lower,excludeFull){let state=Array.from({length:len+1},()=>new Map());state[0].set(upper,{cost:0,mask:0n});for(let p=0;p<len;p++)for(let [ir,prev] of state[p])for(let q=p+1;q<=len;q++){if(excludeFull&&p===0&&q===len)continue;let i=(a+p)%m,j=(a+q)%m;for(let o of opts(i,j,q-p))if(hg(i,o.out,ir)){let z=prev.cost+o.cost;assert(!(prev.mask&o.mask));if(z<(state[q].get(o.inc)?.cost??INF))state[q].set(o.inc,{cost:z,mask:prev.mask|o.mask})}}let best=null,b=(a+len)%m;for(let [ir,cur] of state[len])if(hg(b,lower,ir)&&cur.cost<(best?.cost??INF))best=cur;return best}
for(let len=2;len<m;len++)for(let a=0;a<m;a++){let b=(a+len)%m,id=idx[a][b];if(forbid.has(id)||P.slice(m).some(q=>orient(P[a],P[b],q)<=0))continue;let z=chain(a,len,hrank[a][b],hrank[b][a],true);if(z){assert(!(z.mask&bit(id)));caps[a][len]={cost:W[id]+z.cost,mask:z.mask|bit(id)}}}
let memo=new Map,sectors=0;
function sector(e,f){if(e.id===f.id)return null;let key=e.id+","+f.id;if(memo.has(key))return memo.get(key);sectors++;let val=null;
function coreGap(){if(e.corner===f.corner&&e.off<f.off)return cg(e.v,e.h,f.h);
let c=outer[e.corner],d=outer[f.corner];if(!cg(e.v,e.h,c.hi)||!cg(f.v,d.lo,f.h))return false;let i=(e.corner+1)%cornerN;while(i!==f.corner){let t=outer[i];if(!cg(t.v,t.lo,t.hi,t.full))return false;i=(i+1)%cornerN}return true}
if(coreGap()){let len=mod(f.h-e.h,m);if(len===0){if(f.hr<e.hr&&hg(e.h,f.hr,e.hr))val={cost:0,mask:0n}}else val=chain(e.h,len,e.hr,f.hr,false)}
memo.set(key,val);return val}
let best=null,pairChecks=0,pathCount=0;
let outerCmp=(a,b)=>a.h-b.h||b.hr-a.hr,innerCmp=(a,b)=>a.corner-b.corner||a.off-b.off;
function rotate(a,anchor,cmp){a=[...a].sort(cmp);let j=a.findIndex(z=>z.id===anchor.id);return [...a.slice(j),...a.slice(0,j)]}
for(let anchor of spokes){let V=spokes.filter(e=>!proper(P,[anchor.h,anchor.v],[e.h,e.v])),A=rotate(V,anchor,outerCmp),B=rotate(V,anchor,innerCmp),ir=new Map(B.map((x,i)=>[x.id,i]));
for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){let same=ir.get(A[i].id)<ir.get(A[j].id),cr=proper(P,[A[i].h,A[i].v],[A[j].h,A[j].v]);assert(same===!cr,"order/cross mismatch");pairChecks++}
let dp=Array(A.length+1).fill(null);dp[0]={cost:W[anchor.id],mask:bit(anchor.id)};let list=[...A,anchor];for(let j=1;j<=A.length;j++)for(let i=0;i<j;i++){if(!dp[i])continue;let e=list[i],f=list[j],rj=j===A.length?A.length:ir.get(f.id);if(ir.get(e.id)>=rj)continue;let c=sector(e,f);if(c){let nextMask=j===A.length?0n:bit(f.id);assert(!(dp[i].mask&c.mask)&&!(nextMask&(dp[i].mask|c.mask)));let cost=dp[i].cost+c.cost+(j===A.length?0:W[f.id]);if(cost<(dp[j]?.cost??INF))dp[j]={cost,mask:dp[i].mask|c.mask|nextMask};pathCount++}}if(dp[A.length]&&dp[A.length].cost<(best?.cost??INF))best=dp[A.length]}
if(best)for(let [a,b] of H){let id=idx[a][b];assert(!(best.mask&bit(id)));best.mask|=bit(id);best.cost+=W[id]}
return {cost:best?.cost??INF,mask:best?String(best.mask):null,pairChecks,sectors,pathCount,spokes:spokes.length,outerCorners:cornerN}}
function brute(G){let {P,m,n,E,idx,H,W,forbid,D,core}=G,ids=[],bit=i=>1n<<BigInt(i),rows=Array.from({length:n},()=>Array(n).fill(-1)),rc=0;for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t)rows[s][t]=rc++;
let full=(1n<<BigInt(rc))-1n,C=E.map(([a,b])=>{let z=0n;for(let t=0;t<n;t++){if(a!==t&&D[b][t]<D[a][t])z|=bit(rows[a][t]);if(b!==t&&D[a][t]<D[b][t])z|=bit(rows[b][t])}return z});
for(let i=0;i<E.length;i++)if(!core.has(i)&&!forbid.has(i)&&!(E[i][0]>=m&&E[i][1]>=m)&&H.every(e=>!proper(P,e,E[i])))ids.push(i);
let conflict=ids.map((i,k)=>ids.reduce((s,j,l)=>proper(P,E[i],E[j])?s|bit(l):s,0n)),initMask=0n,initCost=0,best=INF,leaves=0,feasible=0;
for(let i of core){initMask|=C[i];initCost+=W[i]}
function go(k,blocked,mask,cost){if(k===ids.length){leaves++;if(mask===full){feasible++;best=Math.min(best,cost)}return}go(k+1,blocked,mask,cost);if(!(blocked&bit(k)))go(k+1,blocked|conflict[k],mask|C[ids[k]],cost+W[ids[k]])}
go(0,0n,initMask,initCost);return {cost:best,leaves,feasible}}
function hull(P){let I=P.map((_,i)=>i).sort((i,j)=>P[i][0]-P[j][0]||P[i][1]-P[j][1]),lo=[],hi=[];for(let i of I){while(lo.length>=2&&orient(P[lo.at(-2)],P[lo.at(-1)],P[i])<=0)lo.pop();lo.push(i)}for(let i of [...I].reverse()){while(hi.length>=2&&orient(P[hi.at(-2)],P[hi.at(-1)],P[i])<=0)hi.pop();hi.push(i)}return lo.slice(0,-1).concat(hi.slice(0,-1))}
let seed=6723451;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function gen(n){for(let trial=0;trial<5000;trial++){let P=[];while(P.length<n){let p=[rand(101)-50,rand(103)-51];if(!P.some(q=>p[0]===q[0]&&p[1]===q[1]))P.push(p)}let bad=false;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(!orient(P[i],P[j],P[k]))bad=true;if(bad)continue;let I=hull(P),m=I.length;if(m<3||n-m<2||n-m>4)continue;return {P:I.concat(P.map((_,i)=>i).filter(i=>!I.includes(i))).map(i=>P[i]),m}}
throw Error("gen")}
function cores(P,m){let n=P.length,e=[];for(let i=m;i<n;i++)for(let j=i+1;j<n;j++)e.push([i,j]);let R=[];for(let mask=1;mask<(1<<e.length);mask++){let H=e.filter((_,i)=>mask>>i&1),ok=true;for(let i=0;i<H.length;i++)for(let j=i+1;j<H.length;j++)if(proper(P,H[i],H[j]))ok=false;if(!ok)continue;let S=new Set([m]);for(let j=0;j<n;j++)for(let [u,v] of H){if(S.has(u))S.add(v);if(S.has(v))S.add(u)}if(S.size===n-m)R.push(H)}return R}
function verify(G,a){if(a.cost===INF)return;let {P,m,n,E,H,W,forbid,D,core}=G,M=BigInt(a.mask),chosen=E.map((e,i)=>i).filter(i=>M&(1n<<BigInt(i)));assert(chosen.reduce((s,i)=>s+W[i],0)===a.cost);for(let i of core)assert(chosen.includes(i));for(let i of chosen){assert(!forbid.has(i));if(E[i][0]>=m&&E[i][1]>=m)assert(core.has(i))}for(let x=0;x<chosen.length;x++)for(let y=x+1;y<chosen.length;y++)assert(!proper(P,E[chosen[x]],E[chosen[y]]));for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t)assert(chosen.some(i=>{let [u,v]=E[i];return u===s&&D[v][t]<D[s][t]||v===s&&D[u][t]<D[s][t]}),"witness invalid");}
let result=[];
for(let b=0;b<65;b++){let n=5+rand(4),{P,m}=gen(n),cs=cores(P,m),H=cs[rand(cs.length)],eCount=n*(n-1)/2,W=Array.from({length:eCount},()=>rand(21)-7),forbid=new Set;let at=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,at++)if(!H.some(([a,b])=>a===i&&b===j)&&rand(7)===0)forbid.add(at);let G=setup(P,m,H,W,forbid),a=solve(G),z=brute(G);verify(G,a);assert(a.cost===z.cost,"mismatch "+JSON.stringify({P,m,H,W,forbid:[...forbid],a,z}));result.push({P,m,H,W,forbid:[...forbid],a,z});if(typeof notify==="function"&&b%10===0)notify({b,n,m,k:n-m,a,z})}

// Delaunay-derived connected cores, no forbidden edges of a known feasible completion.
function delaunay(P){let n=P.length,R=new Set;function inc(a,b,c,t){let u=sub(a,t),v=sub(b,t),w=sub(c,t);return dot(u,u)*cross(v,w)-dot(v,v)*cross(u,w)+dot(w,w)*cross(u,v)}for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++){let o=orient(P[a],P[b],P[c]);if(P.some((t,d)=>d!==a&&d!==b&&d!==c&&inc(P[a],P[b],P[c],t)===0))return null;if(P.some((t,d)=>d!==a&&d!==b&&d!==c&&inc(P[a],P[b],P[c],t)*o>0))continue;for(let [u,v] of [[a,b],[a,c],[b,c]])R.add(u+","+v)}return R}
let positive=0,trials=0;while(positive<100){assert(++trials<5000);let n=5+rand(4),{P,m}=gen(n),T=delaunay(P);if(!T)continue;let H=[...T].map(x=>x.split(",").map(Number)).filter(([a,b])=>a>=m&&b>=m);if(!H.length)continue;let S=new Set([m]);for(let j=0;j<n;j++)for(let [u,v] of H){if(S.has(u))S.add(v);if(S.has(v))S.add(u)}if(S.size!==n-m)continue;
let W=Array.from({length:n*(n-1)/2},()=>rand(29)-10),forbid=new Set,required=new Set,at=0,sum=W.reduce((s,x)=>s+Math.abs(x),0),bonus=2*sum+1;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,at++){let actual=T.has(i+","+j);if(!actual&&rand(3)===0)forbid.add(at);if(actual&&i<m&&rand(5)===0){required.add(at);W[at]-=bonus}}
let G=setup(P,m,H,W,forbid),a=solve(G),z=brute(G);verify(G,a);assert(a.cost===z.cost&&a.cost<INF,"positive mismatch");let mask=BigInt(a.mask);for(let i of required)assert(mask&(1n<<BigInt(i)),"required edge absent");result.push({P,m,H,W,forbid:[...forbid],required:[...required],bonus,a,z,knownFeasible:true});positive++;if(typeof notify==="function"&&positive%20===0)notify({positive,n,m,k:n-m,a,z})}

if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(result,null,2));else{store("A3ConnectedCoreResult",result);text({cases:result.length,feasible:result.filter(r=>r.z.cost<INF).length,pairChecks:result.reduce((s,r)=>s+r.a.pairChecks,0),sectors:result.reduce((s,r)=>s+r.a.sectors,0),leaves:result.reduce((s,r)=>s+r.z.leaves,0)})}

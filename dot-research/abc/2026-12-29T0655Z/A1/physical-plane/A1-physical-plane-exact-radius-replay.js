// Node >=18: exact rational arrangement of local Voronoi edges versus all realizable weak orders.
"use strict";
const chk=(b,s)=>{if(!b)throw Error(s)}, gcd=(a,b)=>{while(b){let c=a%b;a=b;b=c}return a<0n?-a:a},R=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);chk(d!==0n,"zero denom");if(d<0n){n=-n;d=-d}let k=gcd(n,d);return[n/k,d/k]},C=(a,b)=>{let x=a[0]*b[1]-a[1]*b[0];return x>0n?1:x<0n?-1:0},plus=(a,b)=>R(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),minus=(a,b)=>R(a[0]*b[1]-a[1]*b[0],a[1]*b[1]),times=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),Z=R(0),ONE=R(1);
const P=(x,y)=>[R(x),R(y)],pa=(a,b)=>a.map((x,i)=>plus(x,b[i])),ps=(a,b)=>a.map((x,i)=>minus(x,b[i])),pm=(a,r)=>a.map(x=>times(x,r)),dot=(a,b)=>plus(times(a[0],b[0]),times(a[1],b[1])),det=(a,b)=>minus(times(a[0],b[1]),times(a[1],b[0])),sq=a=>dot(a,a),DS=(a,b)=>sq(ps(a,b)),sc=(a,b)=>C(a[0],b[0])||C(a[1],b[1]),mid=(a,b)=>pm(pa(a,b),R(1,2)),key=a=>a.map(v=>v.join("/")).join(","),dedup=a=>[...new Map(a.map(v=>[key(v),v])).values()],avg=a=>pm(a.reduce(pa,P(0,0)),R(1,a.length)),sg=a=>C(a,Z);
const edgeKey=(a,b)=>[key(a),key(b)].sort().join("|"),onseg=(p,a,b)=>!sg(det(ps(p,a),ps(b,a)))&&sg(dot(ps(p,a),ps(p,b)))<=0;
function hp(a,b){return [pm(ps(b,a),R(2)),minus(sq(a),sq(b))]} // residual <=0 exactly where a no farther than b
const val=(h,x)=>plus(dot(h[0],x),h[1]),neg=h=>[pm(h[0],R(-1)),times(h[1],R(-1))];
function clip(poly,h){if(!poly.length)return[];let out=[];for(let i=0;i<poly.length;i++){let a=poly[i],b=poly[(i+1)%poly.length],u=val(h,a),v=val(h,b);if(sg(u)<=0)out.push(a);if(sg(u)*sg(v)<0)out.push(pa(a,pm(ps(b,a),div(u,minus(u,v)))))}return dedup(out)}
function segIntersect(a,b,c,d){let u=ps(b,a),v=ps(d,c),w=ps(c,a),f=det(u,v);if(!sg(f)){return sg(det(u,w))?[]:dedup([a,b,c,d].filter(x=>onseg(x,a,b)&&onseg(x,c,d)))}let t=div(det(w,v),f),s=div(det(w,u),f);return sg(t)>=0&&C(t,ONE)<=0&&sg(s)>=0&&C(s,ONE)<=0?[pa(a,pm(u,t))]:[]}
function nearestSeg(o,a,b){let u=ps(b,a),n=sq(u);if(!sg(n))return a;let t=div(dot(ps(o,a),u),n);return sg(t)<=0?a:C(t,ONE)>=0?b:pa(a,pm(u,t))}
function nearestPoly(o,poly,inside){if(inside)return o;let best;for(let i=0;i<poly.length;i++){let q=nearestSeg(o,poly[i],poly[(i+1)%poly.length]);if(!best||C(DS(o,q),DS(o,best))<0)best=q}return best}
function box(b){return [P(-b,-b),P(b,-b),P(b,b),P(-b,b)]}
const scoreWins=(d,adj,s,prio,strict)=>{let b=s;for(let v of adj[s])if(C(d[v],d[b])<0||!C(d[v],d[b])&&prio[v]<prio[b])b=v;return strict&&!C(d[b],d[s])?s:b};
function path(A,s=0){let q=[s];while(A[s]!==s){s=A[s];chk(!q.includes(s),"cycle");q.push(s)}return q}
function event(path,P,X,t){return path.at(-1)===t&&P.every((v,j)=>path[j]===v)&&!path.slice(P.length-1).some(v=>X.has(v))}
let data={banks:0,weakMaps:0,weakFeasible:0,cases:0,infinity:0,positiveAttained:0,positiveUnattained:0,zero:0,originalEdges:0,atomicEdges:0,vertices:0,faces:0,transitionChecks:0,updatedSuccessors:0,};
// Small integer-site controls: B=100000 contains all pairwise bisector intersections and all feet from o
// (coefficients <=24, constant <=72, nonzero integer determinant >=1).
function trial(site,adj,prio,o,strict,B){
 const n=site.length,H=site.map(a=>site.map(b=>hp(a,b))),Q=box(B),out=[],suc=x=>{let d=site.map(a=>DS(x,a));return adj.map((_,s)=>scoreWins(d,adj,s,prio,strict))};
 const specs=[],prefixes=[[0],...adj[0].map(i=>[0,i])];for(let i of adj[0])for(let j of adj[i])if(j!==0)prefixes.push([0,i,j]);for(let p of prefixes)for(let X of [new Set(),new Set([n-1])])for(let t=0;t<n;t++)specs.push({p,X,t,r:null,eq:false,R:null,EQ:false});
 function update(p,x,eq,truth){let r=DS(o,x),rkey=truth?"R":"r",ekey=truth?"EQ":"eq";for(let e of specs)if(event(p,e.p,e.X,e.t)){if(e[rkey]===null||C(r,e[rkey])<0){e[rkey]=r;e[ekey]=eq}else if(!C(r,e[rkey]))e[ekey]||=eq}}
 // Build each local Voronoi edge by clipping its participating cell, deduplicating same local edge.
 let map=new Map(),record=(a,b,s)=>{if(!sc(a,b))return;let k=edgeKey(a,b);if(!map.has(k))map.set(k,{a,b,S:new Set()});if(s>=0)map.get(k).S.add(s)};
 for(let s=0;s<n;s++){let N=[s,...adj[s]];for(let a of N){let p=Q.slice();for(let b of N)if(a!==b)p=clip(p,H[a][b]);for(let i=0;i<p.length;i++){let x=p[i],y=p[(i+1)%p.length],z=mid(x,y);if(N.some(b=>a!==b&&!sg(val(H[a][b],z))))record(x,y,s)}}}
 for(let i=0;i<4;i++)record(Q[i],Q[(i+1)%4],-1);
 let orig=[...map.values()];data.originalEdges+=orig.length;orig.forEach(e=>e.C=[e.a,e.b]);for(let i=0;i<orig.length;i++)for(let j=0;j<i;j++){let x=orig[i],y=orig[j],p=segIntersect(x.a,x.b,y.a,y.b);x.C.push(...p);y.C.push(...p)}
 map=new Map();for(let e of orig){let cuts=dedup(e.C).sort(sc);for(let i=1;i<cuts.length;i++){let a=cuts[i-1],b=cuts[i];if(!e.S.size)record(a,b,-1);else for(let s of e.S)record(a,b,s)}}
 let edge=[...map.values()],V=[],vmap=new Map(),id=p=>{let k=key(p);if(!vmap.has(k)){vmap.set(k,V.length);V.push({p,E:[],S:new Set()})}return vmap.get(k)},D=Array.from({length:2*edge.length},()=>[]);
 edge.forEach((e,i)=>{let a=id(e.a),b=id(e.b);D[2*i]=[a,b];D[2*i+1]=[b,a];V[a].E.push(2*i);V[b].E.push(2*i+1);for(let s of e.S){V[a].S.add(s);V[b].S.add(s)}e.id=i;e.F=[]});
 let angle=v=>sg(v[1])>0||!sg(v[1])&&sg(v[0])>=0?0:1;
 for(let v of V)v.E.sort((i,j)=>{let a=ps(V[D[i][1]].p,v.p),b=ps(V[D[j][1]].p,v.p);return angle(a)-angle(b)||-sg(det(a,b))});
 let used=new Set(),F=[];for(let dart=0;dart<D.length;dart++)if(!used.has(dart)){let list=[],p=[],k=dart;do{chk(!used.has(k),"bad dart");used.add(k);list.push(k>>1);p.push(V[D[k][0]].p);let adj=V[D[k][1]].E,j=adj.indexOf(k^1);k=adj[(j+adj.length-1)%adj.length]}while(k!==dart);
 let area=p.reduce((a,x,i)=>plus(a,det(x,p[(i+1)%p.length])),Z);if(sg(area)>0){let f={p,list,q:avg(p),seen:false};chk(p.every((x,i)=>sg(det(ps(p[(i+1)%p.length],x),ps(f.q,x)))>=0),"nonconvex face");for(let i of list)edge[i].F.push(F.length);F.push(f)}
 }
 data.atomicEdges+=edge.length;data.vertices+=V.length;data.faces+=F.length;
 function stratum(p,x,hasEq){update(path(suc(p)),x,hasEq,false)}
 // Evaluate every cell, open edge, vertex. For incidences, compare direct winner changes against local ownership.
 for(let f of F){let inside=f.p.every((a,i)=>sg(det(ps(f.p[(i+1)%f.p.length],a),ps(o,a)))>=0),x=nearestPoly(o,f.p,inside),eq=inside&&f.p.every((a,i)=>sg(det(ps(f.p[(i+1)%f.p.length],a),ps(o,a)))>0);stratum(f.q,x,eq)}
 for(let e of edge){let p=mid(e.a,e.b),x=nearestSeg(o,e.a,e.b);stratum(p,x,!!sc(x,e.a)&&!!sc(x,e.b));
  for(let f of e.F){let a=suc(F[f].q),b=suc(p);for(let s=0;s<n;s++)if(a[s]!==b[s]){chk(e.S.has(s),"unowned face-edge");data.updatedSuccessors++}data.transitionChecks++}
 }
 for(let v of V){stratum(v.p,v.p,true);for(let k of v.E){let e=edge[k>>1],a=suc(mid(e.a,e.b)),b=suc(v.p);for(let s=0;s<n;s++)if(a[s]!==b[s]){chk(v.S.has(s),"unowned vertex");data.updatedSuccessors++}data.transitionChecks++}}
 // Independent ground truth: enumerate every weak ordering and clip its global scalar comparison polyhedron.
 for(let code=0;code<n**n;code++){let c=code,order=Array.from({length:n},()=>{let a=c%n;c=(c-a)/n;return a});data.weakMaps++;if(Math.max(...order)+1!==new Set(order).size)continue;
  let poly=Q.slice(),all=[],open=[];for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(a!==b&&order[a]<=order[b]){let h=H[a][b];all.push(h);if(order[a]<order[b])open.push(h);poly=clip(poly,h);if(!poly.length)break}
  if(!poly.length)continue;let q=avg(poly);if(!open.every(h=>sg(val(h,q))<0))continue;data.weakFeasible++;
  let A=order.map(x=>R(x)),p=path(adj.map((_,s)=>scoreWins(A,adj,s,prio,strict))),x=nearestPoly(o,poly,all.every(h=>sg(val(h,o))<=0)),eq=open.every(h=>sg(val(h,x))<0);
  update(p,x,eq,true)
 }
 for(let e of specs){chk((e.r===null)===(e.R===null)&&(!e.r||!C(e.r,e.R))&&e.eq===e.EQ,"event radius mismatch");
 data.cases++;if(!e.r)data.infinity++;else if(!sg(e.r))data.zero++;else if(e.eq)data.positiveAttained++;else data.positiveUnattained++}
}
let seed=9401;function rng(m){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%m}
for(let i=0;i<64;i++){let n=3+i%3,S=[];while(S.length<n){let p=P(rng(13)-6,rng(13)-6);if(!S.some(q=>!sc(p,q)))S.push(p)}if(i===0)S=[P(-2,0),P(0,0),P(2,0)];if(i===1)S=[P(-2,-2),P(2,-2),P(2,2),P(-2,2)];let adj=Array.from({length:n},(_,j)=>Array.from({length:n},(_,k)=>k).filter(k=>k!==j&&rng(4)<3)),z=S.map((_,i)=>i);for(let j=n-1;j>0;j--){let k=rng(j+1);[z[j],z[k]]=[z[k],z[j]]}
 trial(S,adj,z,P(rng(9)-4,rng(9)-4),i%2===1,100000);data.banks++}
console.log(JSON.stringify(data,null,2));
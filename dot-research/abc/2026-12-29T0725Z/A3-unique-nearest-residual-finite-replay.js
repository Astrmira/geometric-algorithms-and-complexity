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

const eq=(a,b)=>!sc(a,b),ori=(a,b,c)=>sg(det(ps(b,a),ps(c,a))),proper=(a,b,c,d)=>ori(a,b,c)*ori(a,b,d)<0&&ori(c,d,a)*ori(c,d,b)<0,EK=(i,j)=>i<j?i+","+j:j+","+i;
function hull(X){let Y=X.map((_,i)=>i).sort((a,b)=>sc(X[a],X[b]));function half(Y){let H=[];for(let i of Y){while(H.length>=2&&ori(X[H.at(-2)],X[H.at(-1)],X[i])<=0)H.pop();H.push(i)}return H.slice(0,-1)}return half(Y).concat(half(Y.slice().reverse()))}
function ceilLen(n){let a=0n,b=n+1n;for(;a+1n<b;){let c=(a+b)/2n;if(c*c<n)a=c;else b=c}return n?b:0n}
function area2(X,i,j,k){let d=det(ps(X[j],X[i]),ps(X[k],X[i]));return sg(d)>0?d:times(d,R(-1))}
function interp(X,H,[i,j,k],v){let f=det(ps(X[j],X[i]),ps(X[k],X[i])),u=div(det(ps(X[v],X[i]),ps(X[k],X[i])),f),w=div(det(ps(X[j],X[i]),ps(X[v],X[i])),f);return plus(H[i],plus(times(u,minus(H[j],H[i])),times(w,minus(H[k],H[i]))))}
const insideTriangle=(X,p,i,j,k)=>ori(X[i],X[j],X[p])===ori(X[j],X[k],X[p])&&ori(X[j],X[k],X[p])===ori(X[k],X[i],X[p])&&ori(X[i],X[j],X[p])!==0;
function triang(X,H,Q,required,ray){let n=X.length,E=[],base=[...required].map(x=>x.split(",").map(Number)),target=3*n-3-Q.length;
 function cross(e,f){return proper(X[e[0]],X[e[1]],X[f[0]],X[f[1]])}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(required.has(EK(i,j)))continue;if(X.some((p,k)=>k!==i&&k!==j&&onseg(p,X[i],X[j])))continue;if(base.some(f=>cross([i,j],f)))continue;E.push([i,j])}
 let best=null,ans,triCount=0,bT;let sel=base.slice();
 function finish(){let K=new Set(sel.map(([i,j])=>EK(i,j))),T=[],cost=Z;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(K.has(EK(i,j))&&K.has(EK(j,k))&&K.has(EK(k,i))&&ori(X[i],X[j],X[k])&&!X.some((_,p)=>p!==i&&p!==j&&p!==k&&insideTriangle(X,p,i,j,k))){T.push([i,j,k]);cost=plus(cost,times(area2(X,i,j,k),plus(H[i],plus(H[j],H[k]))))}
 chk(T.length===2*n-2-Q.length,"triangle count");
 triCount++;if(best===null||C(cost,best)<0){best=cost;ans=sel.map(v=>v.slice());bT=T}}
 function rec(i){if(sel.length===target)return finish();if(sel.length+E.length-i<target)return;for(let j=i;j<E.length;j++){let e=E[j];if(sel.some(f=>cross(e,f)))continue;sel.push(e);rec(j+1);sel.pop()}}
 rec(0);chk(ans,"no triangulation");let folds=0,unflippable=0,rayEdges=0;for(let e of ans){let A=bT.filter(t=>t.includes(e[0])&&t.includes(e[1]));if(A.length!==2)continue;if(ray.has(EK(...e))){rayEdges++;continue}let u=A[0].find(i=>!e.includes(i)),v=A[1].find(i=>!e.includes(i));chk(C(H[v],interp(X,H,A[0],v))>=0,"nonconvex fold");folds++;if(!cross(e,[u,v]))unflippable++}return{ans,triCount,folds,unflippable,rayEdges}}
let data={banks:0,discardedDegenerate:0,discardedNonNavigation:0,triangulations:0,artificial:0,coreHullAttach:0,coreInteriorAttach:0,nonRayFolds:0,unflippableFolds:0,originalRows:0,helperRepairs:0,checkedVisibleRows:0,largerCases:0};
function bank(pts,kk){let n=pts.length,S=pts.map(([x,y])=>P(x,y)),D=pts.map(([x,y])=>pts.map(([a,b])=>BigInt(x-a)**2n+BigInt(y-b)**2n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(!ori(S[i],S[j],S[k])){data.discardedDegenerate++;return}
 let F=new Set(),pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);for(let i=0;i<n;i++){let near=Array.from({length:n},(_,j)=>j).filter(j=>j!==i).sort((a,b)=>D[i][a]<D[i][b]?-1:D[i][a]>D[i][b]?1:0);if(D[i][near[0]]===D[i][near[1]]){data.discardedDegenerate++;return}F.add(EK(i,near[0]))}
 let G=new Set(F);for(let[a,b] of pairs)if(a<kk&&b<kk)G.add(EK(a,b));function valid(G){return S.every((_,s)=>S.every((_,t)=>s===t||S.some((_,u)=>u!==s&&G.has(EK(s,u))&&D[t][u]<D[t][s])))}
 if(!valid(G)){data.discardedNonNavigation++;return}
 let B=0n;for(let [a,b] of pairs)if(G.has(EK(a,b))&&!F.has(EK(a,b)))B+=ceilLen(D[a][b]);if(!B)return;let M=B,short=new Set();let ch=true;while(ch){ch=false;for(let [a,b] of pairs)if(F.has(EK(a,b))&&!short.has(EK(a,b))&&D[a][b]<=4n*M*M){short.add(EK(a,b));M+=ceilLen(D[a][b]);ch=true}}
 // All these scale-separated controls retain the intended core; verify gap and isolated outsiders.
 for(let [a,b] of pairs){if(a>=kk||b>=kk)chk(D[a][b]>4n*M*M,"gap with outside");else if(F.has(EK(a,b)))chk(short.has(EK(a,b)),"short core forced")}
 let core=S.slice(0,kk),Q0=hull(core),Q=[],W=core.slice(),req=new Set(),ray=new Set(),rayOrig=[],onSide=Q0.map(()=>[]);
 for(let e of F){let [a,b]=e.split(",").map(Number);if(a>=kk&&b>=kk){for(let i=0;i<Q0.length;i++)chk(!proper(S[a],S[b],S[Q0[i]],S[Q0[(i+1)%Q0.length]]),"external-external edge");continue}
 if(a<kk&&b<kk){req.add(e);continue}
 if(a>=kk)[a,b]=[b,a];let found=[];for(let i=0;i<Q0.length;i++){let u=Q0[i],v=Q0[(i+1)%Q0.length];for(let p of segIntersect(S[a],S[b],S[u],S[v]))if(!eq(p,S[a]))found.push({p,i})}
 if(!found.length)continue;chk(found.length===1,"unique ray exit");let w=found[0],j=W.length;W.push(w.p);onSide[w.i].push(j);req.add(EK(a,j));ray.add(EK(a,j));rayOrig.push([a,b]);if(Q0.includes(a))data.coreHullAttach++;else data.coreInteriorAttach++
 }
 for(let i=0;i<Q0.length;i++){Q.push(Q0[i]);let a=W[Q0[i]],b=W[Q0[(i+1)%Q0.length]];onSide[i].sort((u,v)=>C(DS(W[u],a),DS(W[v],a)));Q.push(...onSide[i])}
 for(let i=0;i<Q.length;i++)req.add(EK(Q[i],Q[(i+1)%Q.length]));let H=W.map((p,i)=>i<kk?sq(p):plus(sq(p),R(10n**25n)));if(W.length>8){data.largerCases++;return}
 let result=triang(W,H,Q,req,ray);data.triangulations+=result.triCount;data.artificial+=W.length-kk;data.nonRayFolds+=result.folds;data.unflippableFolds+=result.unflippable;
 let final=new Set(F);for(let [a,b] of result.ans)if(a<kk&&b<kk)final.add(EK(a,b));chk(valid(final),"all actual ordered rows");let ed=[...final].map(e=>e.split(",").map(Number));for(let i=0;i<ed.length;i++)for(let j=0;j<i;j++)chk(!proper(S[ed[i][0]],S[ed[i][1]],S[ed[j][0]],S[ed[j][1]]),"final plane");
 for(let s=0;s<kk;s++)for(let t=0;t<n;t++)if(t!==s){data.originalRows++;for(let u=0;u<kk;u++)if(D[t][u]<D[t][s]){let v=u,steps=0;for(;;){let cut=rayOrig.find(([a,b])=>proper(S[s],S[v],S[a],S[b]));if(!cut)break;let a=cut[0];chk(D[t][a]<D[t][s]&&D[s][a]<D[s][v],"shorter dominating ray witness");v=a;steps++;data.helperRepairs++;chk(steps<kk,"strict shrink")}
 chk([...final].some(e=>{let [a,b]=e.split(",").map(Number);if(a===s&&b<kk)return D[t][b]<D[t][s];if(b===s&&a<kk)return D[t][a]<D[t][s];return false}),"visible improving short neighbor");data.checkedVisibleRows++}}
 data.banks++;
}
let rngSeed=50391;function rnd(M){rngSeed=(Math.imul(rngSeed,1664525)+1013904223)>>>0;return(rngSeed>>>8)%M}
for(let i=0;i<60;i++){let p=[[0,0],[-100000-rnd(10000),1+rnd(6)],[100000+rnd(10000),1+rnd(6)]];if(i%2)p.push([-3000-rnd(1000),-1-rnd(7)]);if(i%3===0)p.push([50000+rnd(5000),-5-rnd(10)]);let k=p.length;p.push([0,100000000]);if(i%4>0)p.push([100000000,3000+rnd(800)]);if(i%7===0)p.push([-100000000,10000+rnd(900)]);bank(p,k)}
console.log(JSON.stringify(data,null,2));
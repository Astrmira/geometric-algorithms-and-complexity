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

const dat={banks:0,skippedDegenerate:0,skippedNotOneInterior:0,zeroResidual:0,convexCoreBanks:0,interiorCoreBanks:0,withExterior:0,originalResidualCrossPairs:0,clusters:0,clusterMerges:0,helperEdges:0,firstContactRows:0,shortContacts:0,longContacts:0,groups:0,deferredRows:0,pSpokes:0,removedHullEdges:0,longRayRemovedEdges:0,localActualVertices:0,localRaySteiner:0,actualLongReplacements:0,allTriangulations:0,actualRows:0,newEdges:0,maxCoreSites:0,saturatedGroupSize:0,localTriangulations:0,maxNewSquaredRatioUpper:"0/1",bothArtificialRaySegments:0,unitBothArtificialSegments:0,unitVisibleChecks:0,unitHighHighTriangulations:0,unitNonflippableFolds:0,preclusterShortenings:0,maxInterior:0,multiCoreBanks:0,initialLocalClusters:0,localIntersectionMerges:0,localRayMerges:0,rayMergeDominationChecks:0,finalLocalClusters:0,faceSideChecks:0,forcedClusterChecks:0,unitRayMerges:0};
function ESET(G){return [...G].map(e=>e.split(",").map(Number))}
function stockTri(ids,S,extra=null){ // returns actual global edges, exact min lifted triangulation with no constraints
 if(ids.length<2)return new Set();if(ids.length===2)return new Set([EK(...ids)]);let X=ids.map(i=>S[i]),Q=hull(X),R=new Set();for(let i=0;i<Q.length;i++)R.add(EK(Q[i],Q[(i+1)%Q.length]));let H=X.map(sq),z=triang(X,H,Q,R,new Set());dat.allTriangulations+=z.triCount;return new Set(z.ans.map(([a,b])=>EK(ids[a],ids[b])))
}
function convexContain(X,h,p){if(h.length===1)return !sc(p,X[h[0]]);if(h.length===2)return onseg(p,X[h[0]],X[h[1]]);return h.every((a,i)=>ori(X[a],X[h[(i+1)%h.length]],p)>=0)}
function intersects(S,a,b){let A=a.map(i=>S[i]),B=b.map(i=>S[i]),hA=A.length===1?[0]:hull(A),hB=B.length===1?[0]:hull(B);if(A.some(p=>convexContain(B,hB,p))||B.some(p=>convexContain(A,hA,p)))return true;return hA.some((i,j)=>hB.some((u,v)=>segIntersect(A[i],A[hA[(j+1)%hA.length]],B[u],B[hB[(v+1)%hB.length]]).length))}
const mergeSet=(x,y)=>[...new Set([...x,...y])];
function runBank(raw,Gin=null){
 let S=raw.map(p=>P(...p)),n=S.length,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(!sc(S[i],S[j])){dat.skippedDegenerate++;return}for(let k=j+1;k<n;k++)if(!ori(S[i],S[j],S[k])){dat.skippedDegenerate++;return}E.push([i,j])}
 let hullAll=hull(S);if(hullAll.length<n-3){dat.skippedNotOneInterior++;return}
 let D=raw.map(([x,y])=>raw.map(([u,v])=>BigInt(x-u)**2n+BigInt(y-v)**2n)),Near=[],F=new Set();for(let i=0;i<n;i++){let t=S.map((_,j)=>j).filter(j=>j!==i).sort((a,b)=>D[i][a]<D[i][b]?-1:D[i][a]>D[i][b]?1:0);if(D[i][t[0]]===D[i][t[1]]){dat.skippedDegenerate++;return}Near[i]=t[0];F.add(EK(i,t[0]))}
 function winner(s,t,G){return S.map((_,u)=>u).find(u=>u!==s&&G.has(EK(s,u))&&D[t][u]<D[t][s])}
 function valid(G){return S.every((_,i)=>S.every((_,t)=>i===t||winner(i,t,G)!==undefined))}
 let G=Gin?new Set([...Gin,...F]):new Set(E.map(e=>EK(...e)));if(!valid(G))G=new Set(E.map(e=>EK(...e)));if(!Gin){let ed=E.slice();for(let i=ed.length-1;i>0;i--){let j=rnd(i+1);[ed[i],ed[j]]=[ed[j],ed[i]]}
 for(let e of ed){let k=EK(...e);if(F.has(k)||!G.has(k))continue;G.delete(k);if(!valid(G))G.add(k)}}
 let residual=ESET(new Set([...G].filter(e=>!F.has(e)))),B=residual.reduce((s,[a,b])=>s+ceilLen(D[a][b]),0n);if(!B){dat.zeroResidual++;return}
 let sqB=B*B,A=[residual[0][0]],core=new Set(A),adj=S.map(()=>[]);for(let [a,b] of ESET(G))if(D[a][b]<=sqB){adj[a].push(b);adj[b].push(a)}
 for(let a of A)for(let b of adj[a])if(!core.has(b)){core.add(b);A.push(b)}
 for(let [a,b] of residual)chk(core.has(a)&&core.has(b),"core stock");let Kidx=hull(A.map(i=>S[i])).map(j=>A[j]);let interior=A.filter(i=>!Kidx.includes(i));let inner=new Set(interior),k=interior.length;dat[k===0?"convexCoreBanks":"interiorCoreBanks"]++;dat.maxInterior=Math.max(dat.maxInterior,k);if(k>1)dat.multiCoreBanks++;if(A.length<n)dat.withExterior++;
 dat.maxCoreSites=Math.max(dat.maxCoreSites,A.length);
 for(let [a,b] of residual)for(let [u,v] of residual)if(a<u&&proper(S[a],S[b],S[u],S[v]))dat.originalResidualCrossPairs++;
 // Merge all intersecting residual convex hulls; exact Delaunay helper triangulations.
 let cl=residual.map(([a,b])=>[a,b]);for(;;){let found=false;for(let i=0;i<cl.length&&!found;i++)for(let j=0;j<i;j++)if(intersects(S,cl[i],cl[j])){cl[j]=mergeSet(cl[j],cl[i]);cl.splice(i,1);found=true;dat.clusterMerges++;break}if(!found)break}
 dat.clusters+=cl.length;let H=new Set();for(let c of cl){for(let i of c)for(let j of c)chk(D[i][j]<=sqB,"diameter <= B");for(let e of stockTri(c,S))H.add(e)}
 let hE=ESET(H);for(let i=0;i<hE.length;i++)for(let j=0;j<i;j++)chk(!proper(S[hE[i][0]],S[hE[i][1]],S[hE[j][0]],S[hE[j][1]]),"helper graph plane");dat.helperEdges+=H.size;
 // H0 cuts are physical F segments not incident to p and meeting the core with positive interior segment.
 let cuts=[];for(let [a0,b0] of ESET(F)){if(inner.has(a0)||inner.has(b0)||!core.has(a0)&&!core.has(b0))continue;
 let a=a0,b=b0;if(!core.has(a))[a,b]=[b,a];let ray=!core.has(b),end=S[b];
 if(ray){let pts=[];for(let i=0;i<Kidx.length;i++)for(let q of segIntersect(S[a],S[b],S[Kidx[i]],S[Kidx[(i+1)%Kidx.length]]))if(sc(q,S[a]))pts.push(q);
 if(!pts.length)continue;chk(pts.length===1,"unique H0 ray exit");end=pts[0]}
 else if(Kidx.some((v,i)=>v===a&&Kidx[(i+1)%Kidx.length]===b||v===b&&Kidx[(i+1)%Kidx.length]===a))continue;
 cuts.push({a,b,ray,end});
 }
 // Assign actual unpaid demands to H, group by precise face and first contacted F side.
 let groups=new Map(),deferred=[],assigned=[],Hh=new Set();for(let [a,b] of ESET(F))if(!inner.has(a)&&!inner.has(b)&&core.has(a)&&core.has(b))Hh.add(EK(a,b));
 let pS=new Set();
 for(let x=0;x<n;x++)for(let t=0;t<n;t++)if(x!==t&&winner(x,t,F)===undefined){chk(core.has(x),"source in core");let responders=S.map((_,u)=>u).filter(u=>u!==x&&H.has(EK(x,u))&&D[t][u]<D[t][x]);responders.sort((a,b)=>ESET(F).filter(e=>proper(S[x],S[b],S[e[0]],S[e[1]])).length-ESET(F).filter(e=>proper(S[x],S[a],S[e[0]],S[e[1]])).length);let y=responders[0];chk(y!==undefined,"plane helper covers");let hits=[];for(let q of cuts)if(proper(S[x],S[y],S[q.a],S[q.b])){let v=segIntersect(S[x],S[y],S[q.a],S[q.b]);chk(v.length===1,"first hit");hits.push({q,v:v[0]})}
 hits.sort((a,b)=>C(DS(S[x],a.v),DS(S[x],b.v)));if(!hits.length){if(inner.has(x)||inner.has(y)){deferred.push({x,t,y});pS.add(EK(x,y));dat.deferredRows++}else{Hh.add(EK(x,y));assigned.push({x,t,y})}continue}
 dat.firstContactRows++;let {q,v}=hits[0];dat[q.ray?"longContacts":"shortContacts"]++;let options=q.ray?[q.a]:[q.a,q.b],z=options.find(j=>D[t][j]<D[t][x]);chk(z!==undefined,"forced side endpoint improves");
 if(inner.has(x)){deferred.push({x,t,y:z});pS.add(EK(x,z));chk(D[x][z]<=4n*sqB,"deferred length");dat.deferredRows++;continue}
 let w=mid(S[x],v),sig=cuts.map(c=>ori(S[c.a],S[c.b],w)).join(","),key0=sig+"|"+q.a+","+q.b,g=groups.get(key0)||{sites:new Set(options),rows:[]};g.sites.add(x);g.rows.push({x,t});groups.set(key0,g)
 }
 dat.groups+=groups.size;for(let g of groups.values()){let V=[...g.sites];dat.saturatedGroupSize=Math.max(dat.saturatedGroupSize,V.length);for(let a of V)for(let b of V)chk(D[a][b]<=9n*sqB,"group diameter ≤3B");let X=stockTri(V,S);for(let e of X)Hh.add(e);for(let {x,t} of g.rows){let y=winner(x,t,X);chk(y!==undefined,"local group progress");assigned.push({x,t,y})}}
 let hh=[...Hh].map(e=>e.split(",").map(Number));for(let i=0;i<hh.length;i++){let [a,b]=hh[i];if(!F.has(EK(a,b)))chk(D[a][b]<=9n*sqB,"hull added length");for(let j=0;j<i;j++)chk(!proper(S[a],S[b],S[hh[j][0]],S[hh[j][1]]),"first-contact Hh plane");for(let[u,v] of ESET(F))if(!inner.has(u)&&!inner.has(v))chk(!proper(S[a],S[b],S[u],S[v]),"Hh respects F");}
 if(!k){chk(valid(new Set([...F,...Hh])),"convex core final");dat.newEdges+= [...Hh].filter(e=>!F.has(e)).length;dat.actualRows+=n*(n-1);dat.banks++;return}


 // Shorten every lost/deferred helper, then merge only intersecting real convex hulls.
 let pForced=ESET(F).filter(e=>e.some(v=>inner.has(v))),pAll=ESET(pS).concat(pForced),del=new Set(),Vmap=new Map(interior.map(p=>[p,new Set([p])])),centers=new Map();
 dat.pSpokes+=pS.size;
 for(let e of ESET(pS).concat(pForced.filter(e=>e.every(z=>core.has(z)))))for(let p of e)if(inner.has(p))for(let q of e)Vmap.get(p).add(q);
 for(let [x,y] of hh){let hits=pAll.filter(([a,b])=>proper(S[x],S[y],S[a],S[b]));if(!hits.length)continue;chk(!F.has(EK(x,y)),"no F deleted");del.add(EK(x,y));
 let center=hits[0].find(z=>inner.has(z));chk(center!==undefined,"interior anchor");chk(D[center][x]<=25n*sqB&&D[center][y]<=25n*sqB,"near-center cavity");Vmap.get(center).add(x);Vmap.get(center).add(y);centers.set(EK(x,y),center);
 if(hits.some(e=>F.has(EK(...e))&&e.some(z=>!core.has(z))))dat.longRayRemovedEdges++}
 dat.removedHullEdges+=del.size;let remaining=new Set([...Hh].filter(e=>!del.has(e))),faceCuts=cuts.map(c=>[c.a,c.b]).concat(ESET(remaining));
 let long=pForced.filter(e=>e.some(z=>!core.has(z))).map(([a,b])=>inner.has(a)?[a,b]:[b,a]);for(let [a,b] of long)chk(Near[b]===a,"ray parent");
 let lost=assigned.filter(e=>del.has(EK(e.x,e.y))).map(e=>({...e,p:centers.get(EK(e.x,e.y))})).concat(deferred.map(e=>({...e,p:inner.has(e.x)?e.x:e.y})));
 for(let e of lost){let{x,t,p}=e,steps=0;for(;;){let ray=long.find(([a,b])=>proper(S[x],S[e.y],S[a],S[b]));if(!ray)break;let a=ray[0];chk(D[t][a]<D[t][x]&&D[x][a]<D[x][e.y],"precluster shorter helper");e.y=a;dat.preclusterShortenings++;chk(++steps<n,"finite shorten")}
 Vmap.get(p).add(x);Vmap.get(p).add(e.y);chk(D[p][e.y]<=64n*sqB,"radius after pre-shortening");}
 let cc=interior.map(p=>({V:[...Vmap.get(p)],f:faceCuts.map(([a,b])=>ori(S[a],S[b],S[p]))}));
 for(let C0 of cc){chk(C0.f.every(v=>v!==0),"interior not on retained hull line");for(let x of C0.V)for(let i=0;i<faceCuts.length;i++){let[a,b]=faceCuts[i],z=ori(S[a],S[b],S[x]);chk(!z||z===C0.f[i],"local cluster in correct closed face");dat.faceSideChecks++}}
 dat.initialLocalClusters+=cc.length;let diam=C0=>C0.V.reduce((r,a)=>C0.V.reduce((s,b)=>{let d=ceilLen(D[a][b]);return d>s?d:s},r),0n),total=()=>cc.reduce((r,C0)=>r+diam(C0),0n);
 let limit=16n*BigInt(k)*B;chk(total()<=limit,"initial local sum");
 for(;;){let m=null;for(let i=0;i<cc.length&&!m;i++)for(let j=0;j<i;j++)if(cc[i].f.join(",")===cc[j].f.join(",")&&intersects(S,cc[i].V,cc[j].V)){m=[i,j];break}if(!m)break;
 let[i,j]=m,before=total();cc[j].V=mergeSet(cc[j].V,cc[i].V);cc.splice(i,1);chk(total()<=before,"intersection diameters sum");dat.localIntersectionMerges++}
 chk(total()<=limit,"final total local diameter");dat.finalLocalClusters+=cc.length;
 let local=new Set(),locGraphs=[];
 for(let C0 of cc){let ids=C0.V,V=ids.map(i=>S[i]),localC=new Set();dat.localActualVertices+=ids.length;
 let hull0=V.length===1?[0]:hull(V);for(let p of interior)if(!ids.includes(p))chk(!convexContain(V,hull0,S[p]),"no omitted actual interior inside local hull");
 for(let [a,b] of pForced){if(core.has(a)&&core.has(b)&&(ids.includes(a)&&inner.has(a)||ids.includes(b)&&inner.has(b))){chk(ids.includes(a)&&ids.includes(b),"core forced edge within cluster");dat.forcedClusterChecks++}}
 if(ids.length===1)localC=new Set();else if(ids.length===2){let[a,b]=ids;if(!long.some(([p,q])=>proper(S[a],S[b],S[p],S[q])))localC=new Set([EK(a,b)])}
 else {
 let req=new Set(),rays=new Set(),side=hull0.map(()=>[]),boundary=[];
 for(let [a,b] of pForced)if(core.has(a)&&core.has(b)&&ids.includes(a)&&ids.includes(b))req.add(EK(ids.indexOf(a),ids.indexOf(b)));
 for(let [a,b] of long){
  let inside=ids.includes(a),found=[];for(let i=0;i<hull0.length;i++)for(let w of segIntersect(S[a],S[b],V[hull0[i]],V[hull0[(i+1)%hull0.length]]))if(sc(w,S[a]))found.push({w,i});
  if(!found.length)continue;chk(found.length===(inside?1:2),"ray clip with one or two artificial ends "+found.length);
  let pair=[];if(inside)pair.push(ids.indexOf(a));else dat.bothArtificialRaySegments++;
  for(let h of found){let j=V.length;V.push(h.w);side[h.i].push(j);pair.push(j);dat.localRaySteiner++}let key=EK(...pair);req.add(key);rays.add(key);
 }
 for(let i=0;i<hull0.length;i++){let u=hull0[i];boundary.push(u);side[i].sort((a,b)=>C(DS(V[a],V[u]),DS(V[b],V[u])));boundary.push(...side[i])}
 for(let i=0;i<boundary.length;i++)req.add(EK(boundary[i],boundary[(i+1)%boundary.length]));let h=V.map((v,i)=>i<ids.length?sq(v):plus(sq(v),R(10n**60n))),t=triang(V,h,boundary,req,rays);dat.localTriangulations+=t.triCount;
 localC=new Set(t.ans.filter(([a,b])=>a<ids.length&&b<ids.length).map(([a,b])=>EK(ids[a],ids[b])))
 }
 for(let e of localC)local.add(e);locGraphs.push({ids,G:localC})
 }
 for(let {x,t,y} of lost){let C0=locGraphs.find(q=>q.ids.includes(x)&&q.ids.includes(y));chk(C0,"final helper in local cluster");chk(winner(x,t,C0.G)!==undefined,"visible row actually covered")}
 let final=new Set([...F,...remaining,...local]);chk(valid(final),"whole final graph strict-navigation");let ed=ESET(final);for(let i=0;i<ed.length;i++){let [a,b]=ed[i];if(!F.has(EK(a,b))){chk(D[a][b]<=limit*limit,"final max residual length");let q=R(D[a][b],sqB),r=dat.maxNewSquaredRatioUpper.split("/").map(BigInt);if(C(q,r)>0)dat.maxNewSquaredRatioUpper=q.join("/");dat.newEdges++}
 for(let j=0;j<i;j++)chk(!proper(S[a],S[b],S[ed[j][0]],S[ed[j][1]]),"final plane")}
 dat.actualRows+=n*(n-1);dat.banks++
}
let seed=74819;function rnd(m){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%m}
for(let i=0;i<28;i++){let k=2+i%2,n=7+i%2,raw=[];for(let j=0;j<n-k;j++){let a=2*Math.PI*j/(n-k)+.013*rnd(4),r=9500+rnd(500);raw.push([Math.round(r*Math.cos(a)),Math.round(r*Math.sin(a))])}for(let j=0;j<k;j++)raw.push([rnd(6000)-3000,rnd(6000)-3000]);runBank(raw)}
for(let k=0;k<8;k++){let raw=[[-101000-rnd(100),7],[-100000,4],[100,-5-rnd(3)],[90000,4],[91000+rnd(100),8],[0,10000000],[0,0],[1700+rnd(100),1]],G=new Set();for(let i=0;i<raw.length;i++)for(let j=i+1;j<raw.length;j++)if(i!==5&&j!==5)G.add(EK(i,j));runBank(raw,G)}
// Existing long p-ray crossings (unit geometry in a one-interior actual full stock).
for(let k=0;k<5;k++){let raw=[[-101000-rnd(100),3],[-100000,2],[100,-2-rnd(3)],[90000,2],[91000+rnd(100),3],[0,10000000],[0,0]],G=new Set([EK(1,3),EK(6,1),EK(6,3),EK(2,3),EK(2,1)]);runBank(raw,G)}
// Exact high-high ray-clip geometric unit controls, not asserted to be whole navigation stocks.
for(let k=0;k<8;k++){let V=[P(-500-k,4),P(-600-k,10),P(500+k,5),P(600+k,11),P(-400,7),P(400,6)],real=V.length,p=P(0,0),b=P(0,10000);
 chk(V.every(x=>C(DS(x,b),DS(p,b))>0),"external unique nearest parent");
 let hull0=hull(V),side=hull0.map(()=>[]),Q=[],req=new Set(),ray=new Set(),pair=[];
 for(let i=0;i<hull0.length;i++)for(let q of segIntersect(p,b,V[hull0[i]],V[hull0[(i+1)%hull0.length]])){let j=V.length;V.push(q);side[i].push(j);pair.push(j)}
 chk(pair.length===2,"two artificial endpoints");req.add(EK(...pair));ray.add(EK(...pair));for(let i=0;i<hull0.length;i++){Q.push(hull0[i],...side[i])}for(let i=0;i<Q.length;i++)req.add(EK(Q[i],Q[(i+1)%Q.length]));let H=V.map((x,i)=>i<real?sq(x):plus(sq(x),R(10n**30n))),tr=triang(V,H,Q,req,ray),actual=tr.ans.filter(e=>e.every(i=>i<real));dat.unitBothArtificialSegments++;dat.unitHighHighTriangulations+=tr.triCount;dat.unitNonflippableFolds+=tr.unflippable;
 for(let x=0;x<real;x++)for(let y=0;y<real;y++)if(x!==y&&!proper(V[x],V[y],p,b))for(let t of V.slice(0,real).concat([p,b,P(85,40),P(-17,-130)]))if(C(DS(V[y],t),DS(V[x],t))<0){
  chk(actual.some(([a,b])=>a===x&&C(DS(V[b],t),DS(V[x],t))<0||b===x&&C(DS(V[a],t),DS(V[x],t))<0),"visible chord has actual improving neighbor with double artificial ray");dat.unitVisibleChecks++}
}
console.log(JSON.stringify(dat,null,2));
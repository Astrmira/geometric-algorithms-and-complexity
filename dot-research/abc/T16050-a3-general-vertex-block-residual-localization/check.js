// Node >=18. MST-subtracted budget extension of T11180-a3-cycle-tax-constant64/check.js. Prior angular/high-lift exact control code credited; modifications: tie-safe F, global MST block partition/accounting, globally strong-D base, revised local caps.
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


function triangFast(X,H,Q,req,realCount=X.length){
 const n=X.length,base=[...req].map(s=>s.split(",").map(Number)),target=3*n-3-Q.length,cross=(e,f)=>proper(X[e[0]],X[e[1]],X[f[0]],X[f[1]]);
 let E=base.slice();
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(!req.has(EK(i,j))&&!X.some((p,t)=>t!==i&&t!==j&&onseg(p,X[i],X[j]))&&!E.some(f=>cross([i,j],f)))E.push([i,j]);
 chk(E.length===target,"maximal edge count "+E.length+"/"+target);
 function faces(){let K=new Set(E.map(e=>EK(...e))),T=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(K.has(EK(i,j))&&K.has(EK(j,k))&&K.has(EK(k,i))&&ori(X[i],X[j],X[k])&&!X.some((_,p)=>p!==i&&p!==j&&p!==k&&insideTriangle(X,p,i,j,k)))T.push([i,j,k]);chk(T.length===2*n-2-Q.length,"face count");return T}
 function cost(T){return T.reduce((c,t)=>plus(c,times(area2(X,...t),t.reduce((a,i)=>plus(a,H[i]),Z))),Z)}
 let T=faces(),flips=0,folds=0,unflippable=0,skip=0,apexChecks=0; const inClosed=(p,a,b,c)=>{let s=ori(X[a],X[b],X[c]);if(!s)return false;return [ori(X[a],X[b],X[p]),ori(X[b],X[c],X[p]),ori(X[c],X[a],X[p])].every(t=>!t||t===s)};
 for(;;){let change=false;folds=0;unflippable=0;skip=0;
  for(let i=0;i<E.length;i++){let e=E[i],A=T.filter(t=>t.includes(e[0])&&t.includes(e[1]));if(A.length!==2)continue;if(req.has(EK(...e))){skip++;continue;}
   let u=A[0].find(i=>!e.includes(i)),v=A[1].find(i=>!e.includes(i)),flip=cross(e,[u,v]); if(!flip){let [p,q]=e,ap=inClosed(p,q,u,v),aq=inClosed(q,p,u,v);chk(ap||aq,'nonflippable no closed triangle apex');if(ap){chk(p<realCount,'artificial unconstrained closed triangle apex');apexChecks++}if(aq){chk(q<realCount,'artificial unconstrained closed triangle apex');apexChecks++}}
   if(C(H[v],interp(X,H,A[0],v))<0){chk(flip,"unflippable unconstrained concave fold");let before=cost(T);E[i]=[u,v];T=faces();chk(C(cost(T),before)<0,"strict decrease");change=true;flips++;break;}
   folds++;if(!flip)unflippable++;
  }if(!change)break;chk(flips<5000,"flip loop");
 }
 let exhaustive=0;if(n<=6){let o=triang(X,H,Q,req,req);exhaustive=o.triCount;let save=E;E=o.ans;let c=cost(faces());E=save;chk(C(cost(T),c)===0,"exhaustive versus flips");}
 return{ans:E,faces:T,flips,folds,unflippable,skip,exhaustive,apexChecks};
}
const dat={allGraphs:0,beta:0,bridgeCount:0,badEdges:0,baseStrongD:0,baseAdmissibility:0,helperEdges:0,directedRecords:0,recordAssignments:0,selectedWedges:0,selectedWedgeEdges:0,originChecks:0,bridgeHits:0,ordinaryBaseHits:0,graphZeroBad:0,capChecks:0,bridgeCutChecks:0,syntheticGroups:0,localBudgetChecks:0,localGroupChecks:0,localAddedChecks:0,localCountChecks:0,guideWedges:0,chosenGuides:0,inheritedRowChecks:0,mstExcessBaseChecks:0,mstBridgeCuts:0,mstFundamentalWitnesses:0,mstTailChecks:0,tiedNearestRuns:0,globalDDecisions:0,localNonRNGWitnesses:0,refinedClusterGroupChecks:0,refinedClusterAddedChecks:0,clusterDiameterSumChecks:0,banks:0,skipped:0,zero:0,rows:0,interiorBanks:0,maxInterior:0,withExterior:0,clusters:0,clusterMerges:0,stockTri:0,firstContacts:0,longContacts:0,candidates:0,candidateCrossings:0,nontrivial:0,localTri:0,localReal:0,artI:0,artB:0,concurrency:0,folds:0,unflippable:0,skip:0,flips:0,exhaustive:0,newEdges:0,maxAddedSquaredRatio:"0/1",maxLocalVertices:0,apexChecks:0,synthetic:[]};
let rng=66778899;function rnd(m){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return(rng>>>8)%m;}
const ESET=G=>[...G].map(s=>s.split(",").map(Number));
function contains(X,h,p){if(h.length===1)return eq(p,X[h[0]]);if(h.length===2)return onseg(p,X[h[0]],X[h[1]]);return h.every((i,j)=>ori(X[i],X[h[(j+1)%h.length]],p)>=0)}
function intersect(S,a,b){let A=a.map(i=>S[i]),B=b.map(i=>S[i]),ha=A.length===1?[0]:hull(A),hb=B.length===1?[0]:hull(B);return A.some(x=>contains(B,hb,x))||B.some(x=>contains(A,ha,x))||ha.some((i,j)=>hb.some((u,v)=>segIntersect(A[i],A[ha[(j+1)%ha.length]],B[u],B[hb[(v+1)%hb.length]]).length))}
function stock(ids,S){if(ids.length===2)return {E:new Set([EK(...ids)]),faces:[]};let X=ids.map(i=>S[i]),Q=hull(X),r=new Set();for(let i=0;i<Q.length;i++)r.add(EK(Q[i],Q[(i+1)%Q.length]));let t=triangFast(X,X.map(sq),Q,r);dat.stockTri++;dat.flips+=t.flips;dat.exhaustive+=t.exhaustive;return {E:new Set(t.ans.map(([a,b])=>EK(ids[a],ids[b]))),faces:t.faces.map(f=>f.map(i=>ids[i]))}}
function local(S,ends,C0){
 let X=ends.map(i=>S[i]),Q0=hull(X).map(i=>X[i]),qs=Q0.map((_,i)=>i);
 chk(Q0.length>=3,"2D component");let ids=S.map((_,i)=>i).filter(i=>contains(Q0,qs,S[i])),V=ids.map(i=>S[i]),real=V.length;
 const put=x=>{let i=V.findIndex(y=>eq(x,y));if(i<0){i=V.length;V.push(x)}return i;};
 let segs=[];
 for(let[a,b]of ESET(C0)){let x=S[a],y=S[b],p=[];if(contains(Q0,qs,x))p.push(x);if(contains(Q0,qs,y))p.push(y);for(let i=0;i<Q0.length;i++)p.push(...segIntersect(x,y,Q0[i],Q0[(i+1)%Q0.length]));p=dedup(p).sort((u,v)=>C(DS(x,u),DS(x,v)));if(p.length<2)continue;let e=[p[0],p.at(-1)];put(e[0]);put(e[1]);segs.push(e);}
 for(let i=0;i<segs.length;i++)for(let j=0;j<i;j++)for(let p of segIntersect(...segs[i],...segs[j]))put(p);
 let req=new Set(),Q=[];
 for(let[a,b]of segs){let u=V.map((_,i)=>i).filter(i=>onseg(V[i],a,b)).sort((i,j)=>C(DS(a,V[i]),DS(a,V[j])));for(let i=1;i<u.length;i++)req.add(EK(u[i-1],u[i]));}
 for(let i=0;i<Q0.length;i++){let a=Q0[i],b=Q0[(i+1)%Q0.length],u=V.map((_,j)=>j).filter(j=>onseg(V[j],a,b)).sort((j,k)=>C(DS(a,V[j]),DS(a,V[k])));for(let j=0;j<u.length-1;j++){Q.push(u[j]);req.add(EK(u[j],u[j+1]));}}
 chk(new Set(Q).size===Q.length,"boundary duplicated");
 let qb=new Set(Q),artI=0,artB=0,con=0;
 for(let p=real;p<V.length;p++)if(qb.has(p)){
   artB++;let j=Q.indexOf(p),a=Q[(j+Q.length-1)%Q.length],b=Q[(j+1)%Q.length];
   chk(ESET(req).some(([u,v])=>u===p&&v!==a&&v!==b||v===p&&u!==a&&u!==b),"artificial boundary no inward constraint");
 }else{
   artI++;let through=segs.filter(([a,b])=>onseg(V[p],a,b)&&!eq(V[p],a)&&!eq(V[p],b));
   chk(through.some((e,i)=>through.slice(i+1).some(f=>sg(det(ps(e[1],e[0]),ps(f[1],f[0]))))),"interior artificial no two full lines");if(through.length>2)con++;
 }
 for(let e of ESET(req))for(let f of ESET(req))chk(!proper(...e.map(i=>V[i]),...f.map(i=>V[i])),"PSLG crossed");
 let M=ONE;for(let x of S)for(let y of S)if(C(DS(x,y),M)>=0)M=plus(DS(x,y),ONE);
 let H=V.map((x,i)=>i<real?sq(x):plus(sq(x),M)),z=triangFast(V,H,Q,req,real);
 let G=new Set(z.ans.filter(([a,b])=>a<real&&b<real).map(([a,b])=>EK(ids[a],ids[b])));
 let info={n:V.length,real,artI,artB,con,folds:z.folds,unflippable:z.unflippable,flips:z.flips,exhaustive:z.exhaustive,skip:z.skip};
 dat.localTri++;dat.apexChecks+=z.apexChecks;dat.localReal+=real;dat.artI+=artI;dat.artB+=artB;dat.concurrency+=con;dat.folds+=z.folds;dat.unflippable+=z.unflippable;dat.skip+=z.skip;dat.flips+=z.flips;dat.exhaustive+=z.exhaustive;dat.maxLocalVertices=Math.max(dat.maxLocalVertices,V.length);
 return{G,info,V,ids,real,faces:z.faces};
}

function component(n,E){let p=Array.from({length:n},(_,i)=>i);function rt(i){while(p[i]!==i)i=p[i];return i;}for(let[a,b]of E)p[rt(a)]=rt(b);return p.map(rt);}
function firstBase(S,P0,x,y){let best;for(let[a,b]of ESET(P0))if(proper(S[x],S[y],S[a],S[b])){let p=segIntersect(S[x],S[y],S[a],S[b])[0],d=DS(S[x],p);if(!best||C(d,best.d)<0)best={a,b,p,d,key:EK(a,b)}}return best;}
function sweepBase(S,F,x,c,w){let X=S[x],p=c.p,W=S[w],sgn=ori(X,p,W),v=-1;chk(sgn,"sweep degenerate");for(let i=0;i<S.length;i++)if(i!==x&&[ori(X,p,S[i]),ori(p,W,S[i]),ori(W,X,S[i])].every(z=>z===0||z===sgn)){if(v<0||sgn*ori(X,S[i],S[v])>0||!ori(X,S[i],S[v])&&C(DS(X,S[i]),DS(X,S[v]))<0)v=i;}chk(v>=0,"sweep empty");for(let e of ESET(F))chk(!proper(X,S[v],S[e[0]],S[e[1]]),"sweep crossing");return v}
function initialWedge(S,L,x,y,targets,D){
 let X=L.V,i=L.ids.indexOf(x);chk(i>=0,"source absent");let g;
 if(L.G.has(EK(x,y)))g=[y];else{
  let p=S[y],T=L.faces.find(f=>{if(!f.includes(i))return false;let[a,b]=f.filter(j=>j!==i);if(ori(X[i],X[a],X[b])<0)[a,b]=[b,a];return ori(X[i],X[a],p)>0&&ori(X[i],p,X[b])>0;});
  chk(T,"no initial wedge");g=T.filter(j=>j!==i&&j<L.real).map(j=>L.ids[j]);
 }
 chk(g.length>=1&&g.length<=2,"real wedge");
 for(let t of targets)chk(g.some(v=>C(D[v][t],D[x][t])<0),"fixed wedge lost target");
 dat.selectedWedges++;dat.selectedWedgeEdges+=g.length;return g.map(y=>EK(x,y));
}
function finishNew(S,P0,EMap,rows,D,B=null,Qbad=null,brInfo=null,orig=null,localBudget=null,localPart=null,localQ=null,guideCluster=null,clusterDiameter=null){
 let E=[...EMap.keys()].map(s=>s.split(",").map(Number)),cross=E.map(()=>[]);dat.candidates+=E.length;
 for(let i=0;i<E.length;i++)for(let j=0;j<i;j++)if(proper(...E[i].map(k=>S[k]),...E[j].map(k=>S[k]))){
  cross[i].push(j);cross[j].push(i);dat.candidateCrossings++;
  if(B!==null)for(let r of EMap.get(EK(...E[i])))for(let q of EMap.get(EK(...E[j]))) {chk(r.base!==null&&q.base!==null&&r.base===q.base,"crossing canonical origin not common base");dat.originChecks++;}
 }
 let P=new Set(P0),seen=new Set(),groups=[];for(let i=0;i<E.length;i++)if(!seen.has(i)){let q=[i];seen.add(i);for(let a of q)for(let b of cross[a])if(!seen.has(b)){q.push(b);seen.add(b)}if(q.length===1)P.add(EK(...E[i]));else groups.push(q)}
 groups.sort((a,b)=>{let extent=g=>g.flatMap(j=>E[j]).reduce((s,i)=>plus(s,sq(S[i])),Z);return-C(extent(a),extent(b));});dat.nontrivial+=groups.length;
 const progress=(x,t,G)=>S.some((_,u)=>u!==x&&G.has(EK(x,u))&&C(D[u][t],D[x][t])<0);
 let steps=[];
 for(let i=0;i<groups.length;i++){let g=groups[i],ends=[...new Set(g.flatMap(j=>E[j]))],C0=new Set([...P,...groups.slice(i+1).flatMap(g=>g.map(j=>EK(...E[j])))]),refcap=null;
  if(B!==null){let records=g.flatMap(j=>EMap.get(EK(...E[j]))),base=records[0].base;chk(base!==null&&records.every(r=>r.base===base),"group base identity");let cs=[...new Set(records.map(r=>guideCluster.get(r.guide)))];chk(cs.every(k=>k!==undefined),"group cluster index");let sum=cs.reduce((s,k)=>s+clusterDiameter.get(k),0n),f=base.split(",").map(Number),isBridge=brInfo.some(z=>EK(...z.e)===base);refcap=sum+(isBridge?0n:ceilLen(D[f[0]][f[1]][0]));chk(refcap<=2n*localBudget.get(localPart[ends[0]]),"refined group cap");
  for(let a of ends)for(let b of ends){chk(C(D[a][b],R(refcap*refcap))<=0,"refined cluster group diameter");dat.refinedClusterGroupChecks++;chk(C(D[a][b],R(4n*B*B))<=0,"component too wide");let bc=localBudget.get(localPart[a]);chk(localPart[a]===localPart[b]&&C(D[a][b],R(4n*bc*bc))<=0,"local component bound");dat.localGroupChecks++;}}
  for(let j of g)for(let f of ESET(C0))chk(!proper(...E[j].map(k=>S[k]),...f.map(k=>S[k])),"current helper crosses constraint");
  let L=local(S,ends,C0),add=new Set();
  for(let j of g){let e=E[j],recs=EMap.get(EK(...e));for(let s of e){let rr=recs.filter(r=>r.x===s);if(!rr.length)continue;let u=e.find(v=>v!==s),targets=rr.map(r=>r.t);for(let f of initialWedge(S,L,s,u,targets,D))add.add(f);}}
  if(refcap!==null)for(let[a,b]of ESET(add)){chk(C(D[a][b],R(refcap*refcap))<=0,"refined cluster added edge");dat.refinedClusterAddedChecks++;}
  for(let e of ESET(add))for(let f of ESET(C0))chk(!proper(...e.map(k=>S[k]),...f.map(k=>S[k])),"selected edge crosses constraint");for(let j of g)for(let r of EMap.get(EK(...E[j])))chk(progress(r.x,r.t,add),"selected actual row missing");
  P=new Set([...P,...add]);steps.push(L.info);
 }
 for(let{x,t}of rows)chk(progress(x,t,P),"final row missing");
 for(let e of ESET(P))for(let f of ESET(P))chk(!proper(...e.map(k=>S[k]),...f.map(k=>S[k])),"final crossing");
 let added=ESET(P).filter(e=>!P0.has(EK(...e)));
 if(B!==null){chk(added.length<=16*Qbad,"edge count");for(let[a,b]of added){chk(C(D[a][b],R(4n*B*B))<=0,"new length");dat.capChecks++;let bc=localBudget.get(localPart[a]);chk(localPart[a]===localPart[b]&&C(D[a][b],R(4n*bc*bc))<=0,"added exceeds local budget");dat.localAddedChecks++;let ratio=div(D[a][b],R(B*B)),m=R(...dat.maxAddedSquaredRatio.split('/').map(BigInt));if(C(ratio,m)>0)dat.maxAddedSquaredRatio=ratio.join('/');}
  for(let [c,q]of localQ){chk(added.filter(e=>localPart[e[0]]===c).length<=16*q,"local count");dat.localCountChecks++;}for(let{e,part}of brInfo){let pp=component(S.length,ESET(P).filter(f=>EK(...f)!==EK(...e)));for(let a=0;a<S.length;a++)for(let b=0;b<a;b++){chk((part[a]===part[b])===(pp[a]===pp[b]),"bridge cut changed");dat.bridgeCutChecks++;}}
  let part=component(S.length,ESET(orig).filter(e=>!brInfo.some(f=>EK(...f.e)===EK(...e))));for(let e of ESET(P))if(part[e[0]]!==part[e[1]])chk(brInfo.some(f=>EK(...f.e)===EK(...e)),"new cross block");
 }else dat.syntheticGroups+=groups.length;
 dat.newEdges+=added.length;return {groups:groups.length,steps,P:[...P]};
}
function blocks(n,GE){
 let A=Array.from({length:n},()=>[]);for(let[a,b]of GE){A[a].push(b);A[b].push(a);}let disc=Array(n).fill(0),low=Array(n).fill(0),time=0,stack=[],R=[];
 function dfs(u,p){low[u]=disc[u]=++time;for(let v of A[u])if(!disc[v]){let e=EK(u,v);stack.push(e);dfs(v,u);low[u]=Math.min(low[u],low[v]);if(low[v]>=disc[u]){let Q=new Set(),h;do{h=stack.pop();Q.add(h);}while(h!==e);R.push(Q);}}else if(v!==p&&disc[v]<disc[u]){stack.push(EK(u,v));low[u]=Math.min(low[u],disc[v]);}}
 dfs(0,-1);chk(time===n&&stack.length===0&&R.reduce((s,Q)=>s+Q.size,0)===GE.length,"block decomposition");return R;
}
const isqrt=n=>{if(n<=1n)return n;let a=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let b=(a+n/a)/2n;if(b>=a)return a;a=b;}};
const sca=10n**20n;function sBounds(q){let a=isqrt(q[0]*sca*sca/q[1]);return[a,a*a*q[1]===q[0]*sca*sca?a:a+1n];}
const stats={stocks:0,blocks:0,complex:0,sharedArticulation:0,complexSharing:0,nonincident:0,gatePairChecks:0,virtualRays:0,basePlaneChecks:0,actualRows:0,Q:0,localTail:0,virtualContacts:0,internalContacts:0,groupVirtual:0,groupInternal:0,groupDiameter:0,groupSelected:0,groupTotal:0,newEdges:0,actualCost:0,allLocalRows:0,articulationCuts:0,details:[]};
function finishBlock(S,base,V,EMap,rows,D,guideCluster,clusterDiameter,Sbound,Lbound,q,K){
 let P=new Set(base),E=ESET(new Set(EMap.keys())),cross=E.map(()=>[]);
 for(let i=0;i<E.length;i++)for(let j=0;j<i;j++)if(proper(...E[i].map(v=>S[v]),...E[j].map(v=>S[v]))){cross[i].push(j);cross[j].push(i);for(let r of EMap.get(EK(...E[i])))for(let s of EMap.get(EK(...E[j])))chk(r.base&&r.base===s.base,"common base");}
 let groups=[],seen=new Set();for(let i=0;i<E.length;i++)if(!seen.has(i)){let Q=[i];seen.add(i);for(let a of Q)for(let b of cross[a])if(!seen.has(b)){seen.add(b);Q.push(b);}if(Q.length===1)P.add(EK(...E[i]));else groups.push(Q);}
 let newBudget=Sbound+Lbound;
 for(let j=0;j<groups.length;j++){
  let Q=groups[j],ends=[...new Set(Q.flatMap(i=>E[i]))],records=Q.flatMap(i=>EMap.get(EK(...E[i]))),b=records[0].base;
  chk(b&&records.every(r=>r.base===b),"cross group base");
  let cids=[...new Set(records.map(r=>guideCluster.get(r.guide)))],d=cids.reduce((s,i)=>s+clusterDiameter[i],0n);
  if(V.has(b)){stats.groupVirtual++;}else{stats.groupInternal++;let [a,c]=b.split(",").map(Number);d+=ceilLen(D[a][c][0]);}
  chk(d<=newBudget,"group cap");for(let a of ends)for(let c of ends){chk(C(D[a][c],R(d*d))<=0,"group hull diameter");stats.groupDiameter++;}
  let C0=new Set([...P,...groups.slice(j+1).flatMap(g=>g.map(i=>EK(...E[i])))]);for(let i of Q)for(let f of ESET(C0))chk(!proper(...E[i].map(x=>S[x]),...f.map(x=>S[x])),"current guide visible");
  let L=local(S,ends,C0),add=new Set();chk(L.ids.every(i=>K.has(i)),"foreign site in group");
  for(let i of Q){let e=E[i],rr=EMap.get(EK(...e));for(let s of e){let records=rr.filter(r=>r.x===s);if(!records.length)continue;let v=e.find(x=>x!==s);for(let f of initialWedge(S,L,s,v,records.map(r=>r.t),D))add.add(f);}}
  for(let[a,c]of ESET(add)){chk(C(D[a][c],R(d*d))<=0,"added actual edge group cap");stats.groupSelected++;}
  for(let e of ESET(add))for(let f of ESET(C0))chk(!proper(...e.map(x=>S[x]),...f.map(x=>S[x])),"actual respects future and base");
  for(let f of add)P.add(f);stats.groupTotal++;
 }
 let out=new Set([...P].filter(e=>!V.has(e))),added=ESET(out).filter(e=>!base.has(EK(...e)));
 chk(added.length<=16*q,"actual purchase count");for(let[a,b]of added)chk(K.has(a)&&K.has(b)&&C(D[a][b],R(newBudget*newBudget))<=0,"actual purchase length");
 for(let e of ESET(out))for(let f of ESET(P))chk(!proper(...e.map(x=>S[x]),...f.map(x=>S[x])),"final block plane and ray visible");
 for(let{x,t}of rows)chk(S.some((_,u)=>u!==x&&out.has(EK(x,u))&&C(D[u][t],D[x][t])<0),"actual nonvirtual row");
 stats.newEdges+=added.length;stats.allLocalRows+=rows.length;return out;
}
function runVertex(raw,Gin=null,tag=null){
 let S=raw.map(p=>P(...p)),n=S.length,edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(eq(S[i],S[j]))return;for(let k=j+1;k<n;k++)if(!ori(S[i],S[j],S[k]))return;edges.push([i,j]);}
 let D=S.map(x=>S.map(y=>DS(x,y))),F=new Set();for(let i=0;i<n;i++){let q=S.map((_,j)=>j).filter(j=>j!==i).sort((a,b)=>C(D[i][a],D[i][b]));for(let j of q.filter(j=>!C(D[i][j],D[i][q[0]])))F.add(EK(i,j));}
 const win=(x,t,G)=>S.some((_,u)=>u!==x&&G.has(EK(x,u))&&C(D[u][t],D[x][t])<0),valid=G=>S.every((_,x)=>S.every((_,t)=>x===t||win(x,t,G)));
 const mst=E=>{let Q=[];for(let[a,b]of E.slice().sort((e,f)=>C(D[e[0]][e[1]],D[f[0]][f[1]])||e[0]-f[0]||e[1]-f[1])){let c=component(n,Q);if(c[a]!==c[b])Q.push([a,b]);}return new Set(Q.map(e=>EK(...e)));};
 const strong=(a,b)=>{let p=S[a],q=S[b],v=ps(q,p),w=[times(v[1],R(-1)),v[0]],lo=null,hi=null;for(let k=0;k<n;k++)if(k!==a&&k!==b){let z=S[k],A=dot(ps(z,p),ps(z,q)),B=times(R(2),dot(w,ps(z,p)));let x=div(A,B);if(sg(B)>0){if(hi===null||C(x,hi)<0)hi=x;}else if(lo===null||C(x,lo)>0)lo=x;}return lo===null||hi===null||C(lo,hi)<0;};
 let G;if(Gin){G=new Set([...Gin,...F]);chk(valid(G),"tagged G invalid "+tag);}else{G=new Set(edges.map(e=>EK(...e)));let e=edges.slice();for(let i=e.length-1;i>0;i--){let j=rnd(i+1);[e[i],e[j]]=[e[j],e[i]];}for(let z of e){let k=EK(...z);if(F.has(k))continue;G.delete(k);if(!valid(G))G.add(k);}}
 let GE=ESET(G),T=mst(edges),B=blocks(n,GE),Ks=B.map(E=>new Set(ESET(E).flat())),Tks=Ks.map(K=>new Set(ESET(T).filter(e=>e.every(v=>K.has(v))).map(e=>EK(...e))));
 chk(Tks.reduce((s,T)=>s+T.size,0)===T.size&&Tks.every((T,i)=>T.size===Ks[i].size-1),"global T exact block decomposition");
 let J=new Set(),outs=[],gates=[],betas=[],rowSummary=[];stats.stocks++;
 const lb=(terms)=>edges.reduce((z,e)=>{let k=EK(...e),c=terms.reduce((s,[v,X])=>s+(X.has(k)?v:0n),0n),[lo,hi]=sBounds(D[e[0]][e[1]]);return z+c*(c>=0n?lo:hi);},0n);
 for(let i=0;i<B.length;i++){let K=Ks[i],GT=B[i],TK=Tks[i],beta=GT.size-K.size+1;betas.push(beta);stats.blocks++;if(beta>1)stats.complex++;
  let O=new Map();for(let p of K){let c=component(n,GE.filter(e=>!e.includes(p))),a=[...K].find(v=>v!==p);for(let t=0;t<n;t++)if(t!==p&&c[t]!==c[a]){chk(!K.has(t)&&!O.has(t),"unique gate");O.set(t,p);for(let v=0;v<n;v++)if(c[v]===c[a]){chk(C(D[p][v],D[t][v])<0&&C(D[p][t],D[v][t])<0,"true gate pair");stats.gatePairChecks++;}}}
  chk(O.size===n-K.size,"all gate rays");gates.push(O);let V=new Set([...O].map(([t,p])=>EK(t,p)));stats.virtualRays+=V.size;
  let P0=new Set(),Q=[];for(let e of ESET(GT)){let k=EK(...e);if(strong(...e))P0.add(k);else{Q.push(e);chk(!TK.has(k)&&[...K].some(w=>!e.includes(w)&&C(plus(D[e[0]][w],D[e[1]][w]),D[e[0]][e[1]])<=0),"local D defect");}}
  let base=new Set([...P0,...V]);for(let e of ESET(base))for(let f of ESET(base)){chk(!proper(...e.map(v=>S[v]),...f.map(v=>S[v])),"plane gate base");stats.basePlaneChecks++;}
  let Hbad=ESET(GT).filter(e=>!TK.has(EK(...e))),TG=mst(ESET(GT)),Rbad=ESET(GT).filter(e=>!TG.has(EK(...e)));
  let Sbound=Hbad.reduce((s,e)=>s+ceilLen(D[e[0]][e[1]][0]),0n),Lbound=Q.reduce((s,e)=>s+ceilLen(D[e[0]][e[1]][0]),0n);chk(Q.length<=2*beta&&Lbound<=Sbound,"block bad bounds");
  for(let[a,b]of ESET(GT)){let h=D[a][b],ct=Q=>Q.filter(([u,v])=>C(D[u][v],h)>=0).length;chk(ct(Hbad)<=2*ct(Rbad),"block MST tail");stats.localTail++;if(beta)chk(ceilLen(D[a][b][0])<=Sbound,"block edge bound");}
  let rows=[];for(let x of K)for(let t=0;t<n;t++)if(x!==t&&win(x,t,GT))rows.push({x,t});
  if(!Q.length){for(let e of P0)J.add(e);outs.push(P0);continue;}
  stats.Q+=Q.length;
  let cl=Q.map(e=>e.slice());for(;;){let m=null;for(let a=0;a<cl.length&&!m;a++)for(let b=0;b<a;b++)if(intersect(S,cl[a],cl[b])){m=[a,b];break}if(!m)break;let[a,b]=m;cl[b]=[...new Set([...cl[b],...cl[a]])];cl.splice(a,1);}
  let Hfull=new Set(),clInfo=[],guideCluster=new Map(),clusterDiameter=[];
  for(let j=0;j<cl.length;j++){let z=stock(cl[j],S);clInfo.push({c:cl[j],...z});for(let e of z.E){Hfull.add(e);guideCluster.set(e,j);}let d=0n;for(let a of cl[j])for(let b of cl[j])if(D[a][b][0]>d)d=D[a][b][0];clusterDiameter.push(ceilLen(d));}
  chk(clusterDiameter.reduce((a,b)=>a+b,0n)<=Lbound,"sum guide diam");
  let guideMap=new Map();for(let[a,b]of Q)for(let[x,u]of[[a,b],[b,a]]){let z=clInfo.find(c=>c.c.includes(x)&&c.c.includes(u)),W;if(Hfull.has(EK(x,u)))W=[u];else{let f=z.faces.find(f=>{if(!f.includes(x))return false;let[a,b]=f.filter(j=>j!==x);if(ori(S[x],S[a],S[b])<0)[a,b]=[b,a];return ori(S[x],S[a],S[u])>0&&ori(S[x],S[u],S[b])>0;});chk(f,"guide wedge");W=f.filter(v=>v!==x);}if(!guideMap.has(x))guideMap.set(x,new Set());for(let v of W)guideMap.get(x).add(v);for(let t=0;t<n;t++)if(C(D[u][t],D[x][t])<0)chk(W.some(v=>C(D[v][t],D[x][t])<0),"guide inherited row");}
  let EMap=new Map(),drec=new Set();const assign=(x,t,v,guide,b,w)=>{let k=EK(x,v);if(!EMap.has(k))EMap.set(k,[]);EMap.get(k).push({x,t,v,guide,base:b,w});drec.add([x,v,guide,b,w].join("/"));chk(K.has(v)&&C(D[x][v],R((Sbound+Lbound)**2n))<=0,"candidate actual block/range");};
  for(let{x,t}of rows){if(win(x,t,P0))continue;let choices=[...(guideMap.get(x)||[])].filter(v=>C(D[v][t],D[x][t])<0);chk(choices.length,"actual row missing guide");for(let y of choices){
   let c=firstBase(S,base,x,y);if(!c){assign(x,t,y,EK(x,y),null,-1);continue;}let opts=[c.a,c.b];if(V.has(c.key)){opts=opts.filter(w=>K.has(w));chk(opts.length===1&&C(D[x][opts[0]],D[x][y])<0&&C(D[opts[0]][t],D[x][t])<0&&C(DS(S[opts[0]],c.p),D[x][y])<0,"virtual gate short");stats.virtualContacts++;}else stats.internalContacts++;
   let cnt=0;for(let w of opts)if(C(D[w][t],D[x][t])<0){let v=sweepBase(S,base,x,c,w);assign(x,t,v,EK(x,y),c.key,w);cnt++;}chk(cnt,"no actual gate/ordinary choice");
  }}
  chk(drec.size<=8*Q.length,"candidate record count");let OJ=finishBlock(S,base,V,EMap,rows,D,guideCluster,clusterDiameter,Sbound,Lbound,Q.length,K);outs.push(OJ);for(let e of OJ)J.add(e);
  // Formula with generous local coefficient, true sqrt intervals and shared edge cancellation.
  let c=BigInt(1+128*beta);chk(lb([[c,GT],[1n-c,TK],[-1n,OJ]])>=0n,"exact local coefficient");stats.actualCost++;
 }
 for(let i=0;i<Ks.length;i++)for(let j=0;j<i;j++){
  let K=Ks[i],L=Ks[j],is=[...K].filter(v=>L.has(v));if(is.length){chk(is.length===1,"single shared articulation");stats.sharedArticulation++;if(betas[i]>1||betas[j]>1)stats.complexSharing++;}else{stats.nonincident++;let p=gates[i].get([...L][0]),q=gates[j].get([...K][0]);chk([...K].every(u=>C(D[p][u],D[q][u])<0)&&[...L].every(v=>C(D[q][v],D[p][v])<0),"nonincident hull separation");}
  for(let e of ESET(outs[i]))for(let f of ESET(outs[j]))chk(!proper(...e.map(x=>S[x]),...f.map(x=>S[x])),"actual cross-block plane");
 }
 chk(valid(J),"global actual rows");for(let e of ESET(J))for(let f of ESET(J))chk(!proper(...e.map(x=>S[x]),...f.map(x=>S[x])),"global plane");stats.actualRows+=n*(n-1);
 for(let p=0;p<n;p++){let A=component(n,GE.filter(e=>!e.includes(p))),C0=component(n,ESET(J).filter(e=>!e.includes(p)));for(let a=0;a<n;a++)for(let b=0;b<a;b++)if(a!==p&&b!==p&&A[a]!==A[b]){chk(C0[a]!==C0[b],"original articulation branches preserved");stats.articulationCuts++;}}
 if(tag)stats.details.push({tag,n,beta:G.size-n+1,betas,complexBlocks:betas.filter(b=>b>1).length,added:J.size,virtual:gates.reduce((s,g)=>s+g.size,0)});
}
const motif=[[0,0],[100000000,0],[-1000,1000000],[3000,-1000000],[-1000,2000000],[10000,-2000000],[-6000,1001000],[4000,2001000],[1000000000,1600000],[-1000000000,-3000000]],motifR=[[4,6],[7,8],[0,9],[5,7],[2,3]];
runVertex(motif,new Set(motifR.map(e=>EK(...e))),"high-lift motif");
const dbl=motif.concat([[10000000000004,100000],[10000100000002,100001],[9999999999001,1100000],[10000000003004,-899999],[9999999999000,2099998],[10000000010005,-1899993],[9999999994000,1101003],[10000000003997,2101003],[10001000000003,1700001],[9999000000003,-2899996]]);
runVertex(dbl,new Set(motifR.concat(motifR.map(([a,b])=>[a+10,b+10]),[[8,19],[5,19]]).map(e=>EK(...e))),"double high-lift");
runVertex([[0,0],[100,1],[-100,3],[1,100],[3,-100]],new Set([[0,1],[0,2],[1,2],[0,3],[0,4],[3,4]].map(e=>EK(...e))),"crossing shared-articulation triangles");
for(let j=0;j<220;j++){let a=[],n=6+j%7;for(let i=0;i<n;i++)a.push([rnd(40001)-20000,rnd(40001)-20000]);runVertex(a);}
console.log(JSON.stringify({stats,flips:dat.flips,highLiftTriangulations:dat.localTri,exhaustiveTiny:dat.exhaustive},null,2));

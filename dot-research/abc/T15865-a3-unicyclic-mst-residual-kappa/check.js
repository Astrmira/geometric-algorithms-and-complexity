// Node >=18. Singly cyclic MST-residual upper extension of T11180-a3-cycle-tax-constant64/check.js. Prior angular/high-lift exact control code credited; modifications: tie-safe F, global MST block partition/accounting, globally strong-D base, revised local caps.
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
const dat={cycleStocks:0,cycleBlocks:0,missingMSTBlocks:0,badDirs:0,suffixRows:0,localLensWitnesses:0,metricCrossLens:0,oneWedgeChoices:0,radicalLengthCaps:0,scalarKappaControls:0,actualKappaCostControls:0,shortVisibleDirs:0,shortVisibleContacts:0,shortVisibleSeparateCut:0,shortVisibleSameNearCut:0,shortVisibleSameFarCut:0,allGraphs:0,beta:0,bridgeCount:0,badEdges:0,baseStrongD:0,baseAdmissibility:0,helperEdges:0,directedRecords:0,recordAssignments:0,selectedWedges:0,selectedWedgeEdges:0,originChecks:0,bridgeHits:0,ordinaryBaseHits:0,graphZeroBad:0,capChecks:0,bridgeCutChecks:0,actualCrossingGroups:0,localBudgetChecks:0,localGroupChecks:0,localAddedChecks:0,localCountChecks:0,guideWedges:0,chosenGuides:0,inheritedRowChecks:0,mstExcessBaseChecks:0,mstBridgeCuts:0,mstFundamentalWitnesses:0,mstTailChecks:0,tiedNearestRuns:0,globalDDecisions:0,localNonRNGWitnesses:0,refinedClusterGroupChecks:0,refinedClusterAddedChecks:0,clusterDiameterSumChecks:0,banks:0,skipped:0,zero:0,rows:0,interiorBanks:0,maxInterior:0,withExterior:0,clusters:0,clusterMerges:0,stockTri:0,firstContacts:0,longContacts:0,candidates:0,candidateCrossings:0,nontrivial:0,localTri:0,localReal:0,artI:0,artB:0,concurrency:0,folds:0,unflippable:0,skip:0,flips:0,exhaustive:0,newEdges:0,maxAddedSquaredRatio:"0/1",maxLocalVertices:0,apexChecks:0,synthetic:[]};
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
  for(let j of g){let e=E[j],recs=EMap.get(EK(...e));for(let s of e){let rr=recs.filter(r=>r.x===s);if(!rr.length)continue;let u=e.find(v=>v!==s),targets=rr.map(r=>r.t);let W=initialWedge(S,L,s,u,targets,D);if(rr[0].order){let ord=rr[0].order;chk(rr.every(r=>r.order.join(',')===ord.join(',')),"same original direction");W.sort((f,g)=>ord.indexOf(ESET(new Set([f]))[0].find(v=>v!==s))-ord.indexOf(ESET(new Set([g]))[0].find(v=>v!==s)));let f=W.at(-1),v=ESET(new Set([f]))[0].find(v=>v!==s);chk(ord.includes(v),"repair vertex outside cycle");for(let t of targets)chk(C(D[v][t],D[s][t])<0,"later fixed wedge lost true target");dat.oneWedgeChoices++;cycleLengthCap(S,D,rr[0],v);add.add(f);}else for(let f of W)add.add(f);}}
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
 }else dat.actualCrossingGroups+=groups.length;
 dat.newEdges+=added.length;return {groups:groups.length,steps,P:[...P]};
}

function cycleLengthCap(S,D,r,v){
 if(!r.order)return;
 let x=r.x,u=r.oldHelper,w=r.witness,A=D[x][v],L=D[x][u],B=D[u][w],z=minus(A,plus(L,B));
 chk(C(z,Z)<=0||C(times(z,z),times(R(4),times(L,B)))<=0,"bad-direction radical length cap");dat.radicalLengthCaps++;
}
const SCALE=10n**25n;
function isqrt(n){if(n<=1n)return n;let a=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let b=(a+n/a)/2n;if(b>=a)return a;a=b;}}
function sqrtBounds(v){let n=v[0]*SCALE*SCALE,d=v[1],a=isqrt(n/d);return[a,a*a*d===n?a:a+1n];}
function kappaCheck(bound,rlow){let kLo=10n*SCALE+2n*isqrt(19n*SCALE*SCALE);chk(rlow>0n&&3n*bound*SCALE<=kLo*rlow,"kappa exact rational enclosure");}
function runCycle(raw,Gin=null){
 let S=raw.map(p=>P(...p)),n=S.length,edges=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(eq(S[i],S[j])){dat.skipped++;return}for(let k=j+1;k<n;k++)if(!ori(S[i],S[j],S[k])){dat.skipped++;return}edges.push([i,j]);}
 let D=S.map(x=>S.map(y=>DS(x,y))),F=new Set(),tied=false;
 for(let i=0;i<n;i++){let q=S.map((_,j)=>j).filter(j=>j!==i).sort((a,b)=>C(D[i][a],D[i][b]));let N=q.filter(j=>!C(D[i][j],D[i][q[0]]));if(N.length>1)tied=true;for(let j of N)F.add(EK(i,j));}
 const mst=(E)=>{let K=[];for(let e of E.slice().sort((a,b)=>C(D[a[0]][a[1]],D[b[0]][b[1]])||a[0]-b[0]||a[1]-b[1])){let p=component(n,K);if(p[e[0]]!==p[e[1]])K.push(e);}return K;};
 const strong=(a,b)=>{let p=S[a],q=S[b],v=ps(q,p),w=[times(v[1],R(-1)),v[0]],lo=null,hi=null;for(let k=0;k<n;k++)if(k!==a&&k!==b){let z=S[k],A=dot(ps(z,p),ps(z,q)),B=times(R(2),dot(w,ps(z,p)));chk(sg(B),"no collinear");let x=div(A,B);if(sg(B)>0){if(hi===null||C(x,hi)<0)hi=x;}else if(lo===null||C(x,lo)>0)lo=x;}dat.globalDDecisions++;return lo===null||hi===null||C(lo,hi)<0;};
 const win=(x,t,G)=>S.some((_,u)=>u!==x&&G.has(EK(x,u))&&C(D[u][t],D[x][t])<0),valid=G=>S.every((_,x)=>S.every((_,t)=>x===t||win(x,t,G)));
 let G=new Set(edges.map(e=>EK(...e))),ed=edges.slice();
 if(Gin){G=new Set([...Gin,...F]);chk(valid(G),"supplied graph invalid");}else{
  for(let i=ed.length-1;i>0;i--){let j=rnd(i+1);[ed[i],ed[j]]=[ed[j],ed[i]];}
  for(let e of ed){let k=EK(...e);if(!F.has(k)&&G.has(k)){G.delete(k);if(!valid(G))G.add(k);}}
 }
 let GE=ESET(G),br=GE.map(e=>({e,part:component(n,GE.filter(f=>f!==e))})).filter(o=>new Set(o.part).size>1),part=component(n,GE.filter(e=>!br.some(f=>f.e===e))),blocks=[...new Set(part)];
 let B=new Map();for(let c of blocks){let K=S.map((_,i)=>i).filter(i=>part[i]===c),E=GE.filter(([a,b])=>part[a]===c&&part[b]===c);if(K.length!==1&&E.length!==K.length)return;if(K.length>1)B.set(c,{K,E});}
 dat.cycleStocks++;dat.cycleBlocks+=B.size;dat.bridgeCount+=br.length;
 let TE=mst(edges),T=new Set(TE.map(e=>EK(...e))),P0=new Set(T),Q=[];
 for(let z of br){chk(T.has(EK(...z.e))&&TE.filter(([a,b])=>z.part[a]!==z.part[b]).length===1,"bridge cut MST");}
 for(let[a,b]of GE){if(strong(a,b))P0.add(EK(a,b));else Q.push([a,b]);}
 if(tied)dat.tiedNearestRuns++;
 for(let[c,V]of B){let Tk=TE.filter(([a,b])=>part[a]===c&&part[b]===c),missing=Tk.filter(e=>!G.has(EK(...e)));chk(missing.length<=1,"unicyclic missing T");if(missing.length){V.missing=missing[0];V.cut=component(n,TE.filter(e=>e!==V.missing));dat.missingMSTBlocks++;}
  let non=V.E.filter(e=>!T.has(EK(...e)));chk(non.length===missing.length+1,"one/two surplus");if(missing.length)chk(non.every(([a,b])=>V.cut[a]!==V.cut[b]),"surplus crosses missing T cut");
 }
 for(let f of F)chk(P0.has(f),"forced base missing");
 for(let f of ESET(P0))for(let e of ESET(P0))chk(!proper(...e.map(k=>S[k]),...f.map(k=>S[k])),"base plane");
 let lens=new Map();let EMap=new Map(),rows=S.flatMap((_,x)=>S.map((_,t)=>({x,t})).filter(r=>r.x!==r.t));dat.badEdges+=Q.length;
 for(let [s,u]of Q){
  let V=B.get(part[s]);chk(V&&V.K.includes(u),"bad edge internal cycle");let w=V.K.find(i=>i!==s&&i!==u&&C(plus(D[s][i],D[u][i]),D[s][u])<=0);chk(w!==undefined,"local diametral witness");dat.localLensWitnesses++;lens.set(EK(s,u),w);
  for(let z of V.K)chk(C(D[s][z],D[s][w])<=0||C(D[u][z],D[u][w])<=0,"true path lens covers cycle");
  if(V.missing){let [a,b]=V.missing,r=D[a][b];chk(C(D[s][w],r)>=0||C(D[u][w],r)>=0,"cross lens radius >= missing MST");dat.metricCrossLens++;}
  for(let[x,y]of[[s,u],[u,s]]){
   let order=[x],L=V.E.filter(e=>EK(...e)!==EK(s,u));while(order.at(-1)!==y){let u=order.at(-1),N=L.flatMap(e=>e.includes(u)?e.filter(v=>v!==u&&!order.includes(v)):[]);chk(N.length===1,"unique cycle complement");order.push(N[0]);}
   let targets=S.map((_,t)=>t).filter(t=>t!==x&&C(D[y][t],D[x][t])<0);
   for(let t of targets){let A=order.map(v=>C(D[v][t],D[x][t])<0);chk(A.slice(A.indexOf(true)).every(Boolean),"suffix");dat.suffixRows++;}
   let cT=firstBase(S,T,x,y),vT=y;
   if(cT){let bt=br.find(f=>EK(...f.e)===cT.key),g0;
    if(bt){g0=bt.e.find(a=>part[a]===part[x]);}
    else{let [aa,bb]=[cT.a,cT.b].sort((a,b)=>order.indexOf(a)-order.indexOf(b)),cp=component(n,TE.filter(e=>EK(...e)!==cT.key));g0=bb;
     if(cp[x]!==cp[y]){chk(cp[x]===cp[aa]&&cp[y]===cp[bb],"separate cut order");dat.shortVisibleSeparateCut++;}
     else if(cp[x]===cp[bb])dat.shortVisibleSameNearCut++;else{chk(cp[x]===cp[aa],"same far cut");dat.shortVisibleSameFarCut++;}
    }
    chk(g0!==undefined&&C(D[x][g0],D[x][y])<=0&&targets.every(t=>C(D[g0][t],D[x][t])<0),"short common T-first-contact endpoint");
    vT=sweepBase(S,T,x,cT,g0);dat.shortVisibleContacts++;
   }
   chk(C(D[x][vT],D[x][y])<=0&&targets.every(t=>C(D[vT][t],D[x][t])<0),"short T-visible fixed direction");
   dat.shortVisibleDirs++;
   let c=firstBase(S,P0,x,y),v=y,w0=-1;
   if(c){dat.firstContacts++;let brc=br.find(f=>EK(...f.e)===c.key);
    if(brc){w0=brc.e.find(a=>part[a]===part[x]);dat.bridgeHits++;chk(w0!==undefined,"bridge gate");}
    else {chk(V.E.some(e=>EK(...e)===c.key),"first base is original cycle edge");w0=order.indexOf(c.a)>order.indexOf(c.b)?c.a:c.b;dat.ordinaryBaseHits++;}
    chk(targets.every(t=>C(D[w0][t],D[x][t])<0),"common endpoint");
    v=sweepBase(S,P0,x,c,w0);
   }
   chk(part[v]===part[x]&&targets.every(t=>C(D[v][t],D[x][t])<0),"true common visible");let k=EK(x,v);
   if(!EMap.has(k))EMap.set(k,[]);for(let t of targets)EMap.get(k).push({x,t,v,guide:EK(x,y),base:c?c.key:null,w:w0,order,oldHelper:y,witness:w});
   cycleLengthCap(S,D,{x,oldHelper:y,witness:w,order},v);dat.badDirs++;
  }
 }
 if(!Q.length){chk(valid(P0),"zero bad");dat.graphZeroBad++;return;}
 // No common-base diameter premise required: arbitrary crossing groups of visible candidates can be high-lift repaired.
 // B=null disables old budgets, but retains actual simultaneous high-lift plane/row checks.
 let f=finishNew(S,P0,EMap,rows,D);
 chk(TE.every(e=>f.P.includes(EK(...e))),"MST kept");
 for(let e of ESET(new Set(f.P)))if(part[e[0]]!==part[e[1]])chk(br.some(z=>EK(...z.e)===EK(...e)),"new cross bridge block");
 for(let[c,V]of B)if(V.missing){
 let NN=V.E.filter(e=>!T.has(EK(...e))),[a,b]=V.missing,rlow=NN.reduce((s,[a,b])=>s+sqrtBounds(D[a][b])[0],0n)-sqrtBounds(D[a][b])[1],bound=0n;
 for(let [x,y]of NN){let w=lens.get(EK(x,y));if(w===undefined)bound+=sqrtBounds(D[x][y])[1];else bound+=2n*sqrtBounds(D[x][y])[1]+sqrtBounds(D[x][w])[1]+sqrtBounds(D[y][w])[1];}
 kappaCheck(bound,rlow);dat.scalarKappaControls++;
 let actual=ESET(new Set(f.P)).filter(([a,b])=>part[a]===c&&part[b]===c&&!T.has(EK(a,b))).reduce((s,[a,b])=>s+sqrtBounds(D[a][b])[1],0n);
 kappaCheck(actual,rlow);dat.actualKappaCostControls++;
 }
 dat.rows+=rows.length;return {n,Q:Q.length,groups:f.groups};
}
let details=[];
const banks=[
 {p:[[0,0],[2,0],[2,1],[0,1]],e:[[0,2],[1,3]]},
 {p:[[65,-100],[-63,-24],[-65,-50],[-7,-39],[80,20],[29,18]],e:[[2,5],[3,4]]},
 {p:[[20,130],[-28,155],[60,40],[200,180],[130,20],[120,0],[279,276],[-24,163],[29,-5],[266,245]],e:[[2,5],[2,7],[3,4],[0,4]]},
 {p:[[17,14],[14,14],[15,17],[8,25],[9,24],[9,23],[10009,9024],[-9996,-8995]],e:[[2,3],[0,5]]}
];
for(let {p,e}of banks){let z=runCycle(p,new Set(e.map(e=>EK(...e))));if(z)details.push(z);}
for(let j=0;j<1000;j++){let raw=[],n=5+j%8;for(let i=0;i<n;i++)raw.push([rnd(40001)-20000,rnd(40001)-20000]);let z=runCycle(raw);if(z&&z.groups)details.push(z);}
for(let j=0;j<150;j++){let raw=[],n=5+j%5;for(let i=0;i<n;i++)raw.push([rnd(15)-7,rnd(15)-7]);let z=runCycle(raw);if(z&&z.groups)details.push(z);}
console.log(JSON.stringify({dat,details},null,2));

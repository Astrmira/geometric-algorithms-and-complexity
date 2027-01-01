// Node >=18, exact multi-source common-pool rank palette and linear repair.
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
const dat={allGraphs:0,beta:0,bridgeCount:0,badEdges:0,baseGabriel:0,baseAdmissibility:0,helperEdges:0,directedRecords:0,recordAssignments:0,selectedWedges:0,selectedWedgeEdges:0,originChecks:0,bridgeHits:0,ordinaryBaseHits:0,graphZeroBad:0,capChecks:0,bridgeCutChecks:0,syntheticGroups:0,localBudgetChecks:0,localGroupChecks:0,localAddedChecks:0,localCountChecks:0,guideWedges:0,chosenGuides:0,inheritedRowChecks:0,forcedParentChecks:0,residualBaseChecks:0,banks:0,skipped:0,zero:0,rows:0,interiorBanks:0,maxInterior:0,withExterior:0,clusters:0,clusterMerges:0,stockTri:0,firstContacts:0,longContacts:0,candidates:0,candidateCrossings:0,nontrivial:0,localTri:0,localReal:0,artI:0,artB:0,concurrency:0,folds:0,unflippable:0,skip:0,flips:0,exhaustive:0,newEdges:0,maxAddedSquaredRatio:"0/1",maxLocalVertices:0,apexChecks:0,synthetic:[]};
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
function finishNew(S,P0,EMap,rows,D,B=null,Qbad=null,brInfo=null,orig=null,localBudget=null,localPart=null,localQ=null){
 let E=[...EMap.keys()].map(s=>s.split(",").map(Number)),cross=E.map(()=>[]);dat.candidates+=E.length;
 for(let i=0;i<E.length;i++)for(let j=0;j<i;j++)if(proper(...E[i].map(k=>S[k]),...E[j].map(k=>S[k]))){
  cross[i].push(j);cross[j].push(i);dat.candidateCrossings++;
  if(B!==null)for(let r of EMap.get(EK(...E[i])))for(let q of EMap.get(EK(...E[j]))) {chk(r.base!==null&&q.base!==null&&r.base===q.base,"crossing canonical origin not common base");dat.originChecks++;}
 }
 let P=new Set(P0),seen=new Set(),groups=[];for(let i=0;i<E.length;i++)if(!seen.has(i)){let q=[i];seen.add(i);for(let a of q)for(let b of cross[a])if(!seen.has(b)){q.push(b);seen.add(b)}if(q.length===1)P.add(EK(...E[i]));else groups.push(q)}
 groups.sort((a,b)=>{let extent=g=>g.flatMap(j=>E[j]).reduce((s,i)=>plus(s,sq(S[i])),Z);return-C(extent(a),extent(b));});dat.nontrivial+=groups.length;
 const progress=(x,t,G)=>S.some((_,u)=>u!==x&&G.has(EK(x,u))&&C(D[u][t],D[x][t])<0);
 let steps=[];
 for(let i=0;i<groups.length;i++){let g=groups[i],ends=[...new Set(g.flatMap(j=>E[j]))],C0=new Set([...P,...groups.slice(i+1).flatMap(g=>g.map(j=>EK(...E[j])))]);
  if(B!==null){for(let a of ends)for(let b of ends){chk(C(D[a][b],R(4n*B*B))<=0,"component too wide");let bc=localBudget.get(localPart[a]);chk(localPart[a]===localPart[b]&&C(D[a][b],R(4n*bc*bc))<=0,"local component bound");dat.localGroupChecks++;}}
  for(let j of g)for(let f of ESET(C0))chk(!proper(...E[j].map(k=>S[k]),...f.map(k=>S[k])),"current helper crosses constraint");
  let L=local(S,ends,C0),add=new Set();
  for(let j of g){let e=E[j],recs=EMap.get(EK(...e));for(let s of e){let rr=recs.filter(r=>r.x===s);if(!rr.length)continue;let u=e.find(v=>v!==s),targets=rr.map(r=>r.t);for(let f of initialWedge(S,L,s,u,targets,D))add.add(f);}}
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
function optimalNearest(D){let n=D.length,Full=new Set(),Opts=[];for(let i=0;i<n;i++){let q=D[i].map((_,j)=>j).filter(j=>i!==j).sort((a,b)=>C(D[i][a],D[i][b]));Opts[i]=q.filter(j=>!C(D[i][j],D[i][q[0]]));for(let j of Opts[i])Full.add(EK(i,j));}
dat.tieStocks=(dat.tieStocks||0)+Number(Opts.some(o=>o.length>1));return {F:Full,Full};}

let co={graphs:0,blocks:0,bridges:0,allPools:0,poolRows:0,poolSz:0,frontSz:0,boundaryChecks:0,unpaidBlocks:0,notCommon:0,notVisibleSS:0,actualBlocks:0,actualMulti:0,actualSources:0,actualPool:0,actualFront:0,actualRows:0,newEdges:0,planeTests:0,rankPriceChecks:0,examples:[]};
function multiFront(C0,adj,A,H,beta){
 let K=[...A],seen=new Set(K),front=new Set(),b=0;chk(!K.some(v=>H.has(v)),"seed disjoint");
 for(let i=0;i<K.length;i++)for(let v of adj[K[i]])if(H.has(v)){front.add(v);b++;}else if(!seen.has(v)){seen.add(v);K.push(v);}
 let ein=K.reduce((m,v)=>m+adj[v].filter(w=>seen.has(w)).length,0)/2,excess=K.reduce((m,v)=>m+adj[v].length-2,0),k=K.length?new Set(component(adj.length,K.flatMap(v=>adj[v].filter(w=>seen.has(w)).map(w=>[v,w]))).filter((_,i)=>seen.has(i))).size:0;
 chk(b===excess+2*K.length-2*ein&&front.size<=b&&b<=2*beta-2+2*A.length&&k<=A.length,"multisource rank cut");co.boundaryChecks++;return front;
}
function run(raw,Gin=null,name=null){
 let S=raw.map(p=>P(...p)),n=S.length,E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){if(eq(S[a],S[b]))return;for(let c=b+1;c<n;c++)if(!ori(S[a],S[b],S[c]))return;E.push([a,b]);}
 let D=S.map(x=>S.map(y=>DS(x,y))),{F}=optimalNearest(D),win=(x,t,G)=>S.some((_,v)=>v!==x&&G.has(EK(x,v))&&C(D[v][t],D[x][t])<0),valid=G=>S.every((_,x)=>S.every((_,t)=>x===t||win(x,t,G))),improves=(x,t,h)=>C(D[h][t],D[x][t])<0;
 let G=new Set(E.map(e=>EK(...e))),ed=E.slice();if(Gin){G=new Set(Gin.map(e=>EK(...e)));chk(valid(G)&&[...F].every(e=>G.has(e)),"supplied nav and F");}else{for(let i=ed.length-1;i>0;i--){let j=rnd(i+1);[ed[i],ed[j]]=[ed[j],ed[i]];}for(let e of ed){let k=EK(...e);if(!F.has(k)){G.delete(k);if(!valid(G))G.add(k);}}}
 let GE=ESET(G),br=GE.filter(e=>new Set(component(n,GE.filter(f=>f!==e))).size>1),part=component(n,GE.filter(e=>!br.includes(e))),ids=[...new Set(part)],P0=new Set(br.map(e=>EK(...e))),qbad=new Map(ids.map(c=>[c,0]));
 for(let [a,b]of GE)if(!P0.has(EK(a,b))){if(S.some((_,v)=>v!==a&&v!==b&&part[v]===part[a]&&C(plus(D[a][v],D[b][v]),D[a][b])<=0))qbad.set(part[a],qbad.get(part[a])+1);else P0.add(EK(a,b));}
 const visible=(a,b)=>!ESET(P0).some(e=>proper(S[a],S[b],...e.map(i=>S[i]))),adj=S.map((_,i)=>GE.filter(e=>e.includes(i)&&e.every(v=>part[v]===part[i])).map(e=>e.find(v=>v!==i)));
 co.graphs++;co.bridges+=br.length;
 for(let c of ids){let C0=S.map((_,v)=>v).filter(v=>part[v]===c);if(C0.length===1)continue;co.blocks++;let beta=C0.reduce((m,v)=>m+adj[v].length,0)/2-C0.length+1;
  for(let i=0;i<10;i++){let A=C0.filter(v=>rnd(3)===0);if(!A.length)A=[C0[rnd(C0.length)]];let H=new Set(C0.filter(v=>!A.includes(v)&&rnd(2))),Fh=multiFront(C0,adj,A,H,beta);co.allPools++;co.poolSz+=H.size;co.frontSz+=Fh.size;
   for(let s of A)for(let t=0;t<n;t++)if(t!==s){chk([...H].some(h=>improves(s,t,h))===[...Fh].some(h=>improves(s,t,h)),"common palette row");co.poolRows++;}
  }
  
let A=C0.filter(x=>S.some((_,t)=>t!==x&&!win(x,t,P0)));if(!A.length)continue;co.unpaidBlocks++;
let T=A.flatMap(x=>S.map((_,t)=>t).filter(t=>t!==x&&!win(x,t,P0)).map(t=>[x,t])),R2=Z,DA=Z,BC=0n,E0=GE.filter(e=>e.every(v=>part[v]===c));
for(let [a,b]of E0)if(!F.has(EK(a,b)))BC+=ceilLen(D[a][b][0]);for(let a of A)for(let b of A)if(C(D[a][b],DA)>0)DA=D[a][b];
let chosen=[];for(let [x,t]of T){let hs=C0.filter(v=>v!==x&&visible(x,v)&&improves(x,t,v)).sort((a,b)=>C(D[x][a],D[x][b]));chk(hs.length,"visible");let h=hs[0];if(C(D[x][h],R2)>0)R2=D[x][h];chosen.push(h);}
let L=BC+ceilLen(DA[0])+ceilLen(R2[0]),L2=R(L*L),ell=D.map((r,i)=>r.filter((_,j)=>i!==j).sort(C)[0]),low=C0.filter(v=>C(ell[v],L2)<=0),lp=component(S.length,E0.filter(e=>e.every(v=>low.includes(v))));chk(A.every(x=>low.includes(x)&&lp[x]===lp[A[0]]),"active one low comp");
let q=E0.filter(([a,b])=>C0.some(w=>w!==a&&w!==b&&C(D[a][w],D[a][b])<0&&C(D[b][w],D[a][b])<0)).length,Delta=2*beta-q;
let LL=E0.filter(([a,b])=>C(D[a][b],times(L2,R(4)))>0&&[a,b].some(v=>low.includes(v)&&lp[v]===lp[A[0]])).map(([u,v])=>{let a=low.includes(u)?u:v,b=a===u?v:u;chk(!low.includes(b)&&C(ell[b],D[a][b])===0&&F.has(EK(a,b)),"long F");return{a,b};});
chk(LL.length<=Delta,"local long count");let groups=new Map(),danger=0;for(let j=0;j<T.length;j++){let[x,t]=T[j],h=chosen[j],pat=[];
for(let f of LL){let{a,b}=f,sg0=ori(S[a],S[b],S[x]);if(x!==a&&C(D[x][a],L2)<0&&!improves(x,t,a)&&improves(x,t,b)){chk(sg0!==0,"danger side");pat.push(sg0);danger++;for(let v of C0)if(v!==x&&visible(x,v)&&C(D[x][v],R2)<=0&&improves(x,t,v)){chk(ori(S[a],S[b],S[v])===sg0,"all short visible same side");co.dangerHelperChecks=(co.dangerHelperChecks||0)+1;}}
else pat.push(0);}
let key=pat.join(",");if(!groups.has(key))groups.set(key,{pat,X:new Set(),H:new Set(),rows:[]});let g=groups.get(key);g.X.add(x);g.H.add(h);g.rows.push([x,t]);
}
chk(groups.size<=3**LL.length,"row pattern cap");co.dangerRows=(co.dangerRows||0)+danger;co.longEdges=(co.longEdges||0)+LL.length;co.patterns=(co.patterns||0)+groups.size;co.patternHistogram=co.patternHistogram||{};co.patternHistogram[groups.size]=(co.patternHistogram[groups.size]||0)+1;
let all=[],hiddenLong=0;for(let g of groups.values()){let X=[...g.X],H=new Set([...g.H].filter(v=>!g.X.has(v))),Fh=multiFront(C0,adj,X,H,beta),core=[...X,...Fh],d=stock(core,S),Rmap=new Map(),addRec=(x,u,t)=>{let k=x+","+u;if(!Rmap.has(k))Rmap.set(k,{x,u,targets:[]});Rmap.get(k).targets.push(t);chk(visible(x,u)&&C(D[x][u],times(L2,R(9)))<=0,"candidate visible 3L");};
co.actualPool+=H.size;co.actualFront+=Fh.size;co.actualSources+=X.length;
for(let [x,t]of g.rows){let ys=core.filter(v=>v!==x&&d.E.has(EK(x,v))&&improves(x,t,v));chk(ys.length,"core guide");for(let y of ys){chk(C(D[x][y],L2)<=0,"guide length L");let c0=firstBase(S,P0,x,y);if(!c0){addRec(x,y,t);continue;}let f=E0.find(e=>EK(...e)===c0.key),br0=br.find(e=>EK(...e)===c0.key),W=[c0.a,c0.b].filter(v=>improves(x,t,v));chk(W.length,"base inheritance");if(br0){let p=br0.find(v=>part[v]===part[x]);chk(p!==undefined&&improves(x,t,p)&&C(D[x][p],D[x][y])<0,"inward bridge");W=[p];}if(C(D[c0.a][c0.b],times(L2,R(4)))>0){if(f){let l=LL.find(e=>EK(e.a,e.b)===c0.key);chk(l!==undefined&&improves(x,t,l.a),"very long near head must improve");W=[l.a];co.longInternalContacts=(co.longInternalContacts||0)+1;hiddenLong++;}else{chk(br0,"long bridge");let p=br0.find(v=>part[v]===part[x]);chk(p!==undefined&&improves(x,t,p)&&C(D[x][p],D[x][y])<0,"long inward bridge");W=[p];co.longBridgeContacts=(co.longBridgeContacts||0)+1;}}for(let w of W){let v=sweepBase(S,P0,x,c0,w);chk(part[v]===c&&improves(x,t,v),"angular inherit");addRec(x,v,t);} }
}
chk(Rmap.size<=4*d.E.size,"pattern candidate cap");all.push(...Rmap.values());
}
chk(all.length<=168*beta*groups.size,"total pattern count");co.canonicalRecords=(co.canonicalRecords||0)+all.length;let ends=[...new Set(all.flatMap(r=>[r.x,r.u]))];for(let a of ends)for(let b of ends)chk(C(D[a][b],times(L2,R(49)))<=0,"7L repair hull");
let LL0=ends.length===2?null:local(S,ends,P0),add=new Set();for(let r of all)for(let e of LL0?initialWedge(S,LL0,r.x,r.u,r.targets,D):[EK(r.x,r.u)])add.add(e);let final=new Set([...P0,...add]);chk(T.every(([s,t])=>win(s,t,final)),"final rows");for(let e of ESET(add)){chk(C(D[e[0]][e[1]],times(L2,R(49)))<=0,"7L actual length");co.rankPriceChecks++;for(let f of ESET(final)){chk(!proper(...e.map(v=>S[v]),...f.map(v=>S[v])),"final plane");co.planeTests++;}}chk(add.size<=2*all.length,"add bound");
co.actualBlocks++;co.actualMulti+=Number(A.length>=2);co.actualRows+=T.length;co.newEdges+=[...add].filter(e=>!P0.has(e)).length;if(name){co.special=co.special||[];co.special.push({name,beta,q,Delta,L:String(L),r:LL.length,danger,patterns:groups.size,A,rows:T,hiddenLong,add:[...add]});}

 }
}
for(let j=0;j<400;j++){let raw=[],n=6+j%6;for(let i=0;i<n;i++)raw.push([rnd(51)-25,rnd(51)-25]);run(raw);}

for(let K of [20n,100n,1000n]){let S=100n*K*K*(K*K+1n),a=[0n,0n],b=[0n,S],d=[2n*K*S/(K*K+1n),2n*S/(K*K+1n)],h=[-d[0],d[1]],cL=[-S/K,S/(4n*K*K)],cR=[S/K,S/(4n*K*K)],kL=[-9n*S/(5n*K),S/(5n*K*K)],kR=[-kL[0],kL[1]],t=[S/(10n*K),3n*S],P=[a,b,d,h,cL,cR,kL,kR,t],F=[[0,4],[0,5],[4,6],[5,7],[6,3],[7,2],[0,1],[1,2],[1,3],[1,8]],G=F.concat([[4,2],[5,3]]);run(P,G,"two-side-"+K);}
for(let K of [20n,100n,1000n]){let S=100n*K*K*(K*K+1n),P=[[0n,0n],[0n,S],[2n*K*S/(K*K+1n),2n*S/(K*K+1n)],[-S/K,0n],[S/(10n*K),3n*S],[5n*S/(2n*K),S/(K*K)],[-3n*S/(2n*K),2n*S/(5n*K*K)]],F=[[0,3],[3,6],[2,5],[0,1],[2,1],[1,4]],G=F.concat([[0,2],[6,2]]);run(P,G,"near-head-"+K);}

for(let K of [20n,100n,1000n]){let S=100n*K*K*(K*K+1n),a=[0n,0n],b=[0n,S],d=[2n*K*S/(K*K+1n),2n*S/(K*K+1n)],h=[-d[0],d[1]],cL=[-3n*S/(2n*K),3n*S/(10n*K*K)],cR=[-cL[0],cL[1]],kL=[-S/K,S/(20n*K*K)],kR=[S/K,S/(20n*K*K)],uL=[-11n*S/(5n*K),S/(K*K)],uR=[-uL[0],uL[1]],t=[S/(10n*K),3n*S],P=[a,b,d,h,cL,cR,kL,kR,uL,uR,t],F=[[0,6],[0,7],[4,6],[5,7],[2,9],[3,8],[0,1],[1,2],[1,3],[1,10]],G=F.concat([[4,2],[5,3],[2,7],[3,6],[4,8],[5,9]]);run(P,G,"hidden-near-"+K);}
console.log(JSON.stringify({co,dt:{tri:dat.stockTri,flips:dat.flips,exhaustive:dat.exhaustive}},null,2));

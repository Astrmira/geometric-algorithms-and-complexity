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
 return{ans:E,flips,folds,unflippable,skip,exhaustive,apexChecks};
}
const dat={banks:0,skipped:0,zero:0,rows:0,interiorBanks:0,maxInterior:0,withExterior:0,clusters:0,clusterMerges:0,stockTri:0,firstContacts:0,longContacts:0,candidates:0,candidateCrossings:0,nontrivial:0,localTri:0,localReal:0,artI:0,artB:0,concurrency:0,folds:0,unflippable:0,skip:0,flips:0,exhaustive:0,newEdges:0,maxAddedSquaredRatio:"0/1",maxLocalVertices:0,apexChecks:0,synthetic:[]};
let rng=66778899;function rnd(m){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return(rng>>>8)%m;}
const ESET=G=>[...G].map(s=>s.split(",").map(Number));
function contains(X,h,p){if(h.length===1)return eq(p,X[h[0]]);if(h.length===2)return onseg(p,X[h[0]],X[h[1]]);return h.every((i,j)=>ori(X[i],X[h[(j+1)%h.length]],p)>=0)}
function intersect(S,a,b){let A=a.map(i=>S[i]),B=b.map(i=>S[i]),ha=A.length===1?[0]:hull(A),hb=B.length===1?[0]:hull(B);return A.some(x=>contains(B,hb,x))||B.some(x=>contains(A,ha,x))||ha.some((i,j)=>hb.some((u,v)=>segIntersect(A[i],A[ha[(j+1)%ha.length]],B[u],B[hb[(v+1)%hb.length]]).length))}
function stock(ids,S){if(ids.length===2)return new Set([EK(...ids)]);let X=ids.map(i=>S[i]),Q=hull(X),r=new Set();for(let i=0;i<Q.length;i++)r.add(EK(Q[i],Q[(i+1)%Q.length]));let t=triangFast(X,X.map(sq),Q,r);dat.stockTri++;dat.flips+=t.flips;dat.exhaustive+=t.exhaustive;return new Set(t.ans.map(([a,b])=>EK(ids[a],ids[b])))}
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
 return{G,info};
}
function first(S,F,Near,x,y){let best;for(let[a,b]of ESET(F))if(proper(S[x],S[y],S[a],S[b])){if(Near[b]!==a){chk(Near[a]===b,"nearest");[a,b]=[b,a]}let p=segIntersect(S[x],S[y],S[a],S[b])[0],d=DS(S[x],p);if(!best||C(d,best.d)<0)best={a,b,p,d}}return best}
function sweep(S,F,x,c,w){let X=S[x],p=c.p,W=S[w],sgn=ori(X,p,W),v=-1;chk(sgn,"sweep degenerate");for(let i=0;i<S.length;i++)if(i!==x&&[ori(X,p,S[i]),ori(p,W,S[i]),ori(W,X,S[i])].every(z=>z===0||z===sgn)){if(v<0||sgn*ori(X,S[i],S[v])>0||!ori(X,S[i],S[v])&&C(DS(X,S[i]),DS(X,S[v]))<0)v=i;}chk(v>=0,"sweep empty");for(let e of ESET(F))chk(!proper(X,S[v],S[e[0]],S[e[1]]),"sweep crossing");return v}
function finish(S,F,EMap,rows,D,B=null){
 let E=[...EMap.keys()].map(s=>s.split(",").map(Number)),cross=E.map(()=>[]);dat.candidates+=E.length;
 for(let i=0;i<E.length;i++)for(let j=0;j<i;j++)if(proper(...E[i].map(k=>S[k]),...E[j].map(k=>S[k]))){cross[i].push(j);cross[j].push(i);dat.candidateCrossings++;}
 let P=new Set(F),seen=new Set(),groups=[];for(let i=0;i<E.length;i++)if(!seen.has(i)){let q=[i];seen.add(i);for(let a of q)for(let b of cross[a])if(!seen.has(b)){q.push(b);seen.add(b)}if(q.length===1)P.add(EK(...E[i]));else groups.push(q)}
 // Largest bbox first in synthetic/natural cases; original good invariant any order.
 groups.sort((a,b)=>{let extent=g=>g.flatMap(j=>E[j]).reduce((s,i)=>plus(s,sq(S[i])),Z);return-C(extent(a),extent(b));});dat.nontrivial+=groups.length;
 const progress=(x,t,G)=>S.some((_,u)=>u!==x&&G.has(EK(x,u))&&C(D[u][t],D[x][t])<0);let steps=[];
 for(let i=0;i<groups.length;i++){
  let g=groups[i],ends=[...new Set(g.flatMap(j=>E[j]))],C0=new Set([...P,...groups.slice(i+1).flatMap(g=>g.map(j=>EK(...E[j])))]);
  // For the fixed synthetic control, force the big component first by extent of its hull.
  if(B!==null)for(let a of ends)for(let b of ends)chk(C(D[a][b],R(4n*B*B))<=0,"component too wide");
  for(let j of g)for(let f of ESET(C0))chk(!proper(...E[j].map(k=>S[k]),...f.map(k=>S[k])),"current helper crosses constraint");
  let L=local(S,ends,C0);
  for(let e of ESET(L.G))for(let f of ESET(C0))chk(!proper(...e.map(k=>S[k]),...f.map(k=>S[k])),"added crosses constraint");
  for(let j of g)for(let{x,t}of EMap.get(EK(...E[j])))chk(progress(x,t,L.G),"local direct actual target row missing");P=new Set([...P,...L.G]);
  steps.push(L.info);
 }
 for(let{x,t}of rows)chk(progress(x,t,P),"final target missing");
 for(let e of ESET(P))for(let f of ESET(P))chk(!proper(...e.map(k=>S[k]),...f.map(k=>S[k])),"final crossing");
 let added=ESET(P).filter(e=>!F.has(EK(...e)));if(B!==null)for(let[a,b]of added){chk(C(D[a][b],R(4n*B*B))<=0,"added length exceeds bound");let ratio=div(D[a][b],R(B*B)),m=R(...dat.maxAddedSquaredRatio.split('/').map(BigInt));if(C(ratio,m)>0)dat.maxAddedSquaredRatio=ratio.join('/');}
 dat.newEdges+=added.length;return{groups:groups.length,steps,P:[...P]};
}
function runBank(raw,Gin=null){
 let S=raw.map(p=>P(...p)),n=S.length,edges=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(eq(S[i],S[j])){dat.skipped++;return}for(let k=j+1;k<n;k++)if(!ori(S[i],S[j],S[k])){dat.skipped++;return}edges.push([i,j]);}
 let D=S.map(x=>S.map(y=>DS(x,y))),F=new Set(),Near=[];
 for(let i=0;i<n;i++){let q=S.map((_,j)=>j).filter(j=>j!==i).sort((a,b)=>C(D[i][a],D[i][b]));if(!C(D[i][q[0]],D[i][q[1]])){dat.skipped++;return}Near[i]=q[0];F.add(EK(i,q[0]));}
 function win(x,t,G){return S.some((_,u)=>u!==x&&G.has(EK(x,u))&&C(D[u][t],D[x][t])<0)}
 function valid(G){return S.every((_,x)=>S.every((_,t)=>x===t||win(x,t,G)))}
 let G=new Set(edges.map(e=>EK(...e))),ed=edges.slice();if(Gin){G=new Set([...Gin,...F]);chk(valid(G),'provided feasible stock failed');}else{for(let i=ed.length-1;i>0;i--){let j=rnd(i+1);[ed[i],ed[j]]=[ed[j],ed[i]];}for(let e of ed){let k=EK(...e);if(!F.has(k)&&G.has(k)){G.delete(k);if(!valid(G))G.add(k);}}}
 let res=ESET(new Set([...G].filter(e=>!F.has(e))));if(!res.length){dat.zero++;return}
 let B=res.reduce((s,[a,b])=>s+ceilLen(D[a][b][0]),0n),sqB=R(B*B);
 let A=[res[0][0]],aset=new Set(A);for(let a of A)for(let b=0;b<n;b++)if(G.has(EK(a,b))&&C(D[a][b],sqB)<=0&&!aset.has(b)){aset.add(b);A.push(b)}
 for(let[a,b]of res)chk(aset.has(a)&&aset.has(b),"short core");
 let k=A.length-hull(A.map(i=>S[i])).length;dat.maxInterior=Math.max(dat.maxInterior,k);if(k)dat.interiorBanks++;if(A.length<n)dat.withExterior++;
 let cl=res.map(e=>e.slice());for(;;){let m=null;for(let i=0;i<cl.length&&!m;i++)for(let j=0;j<i;j++)if(intersect(S,cl[i],cl[j])){m=[i,j];break}if(!m)break;let[i,j]=m;cl[j]=[...new Set([...cl[j],...cl[i]])];cl.splice(i,1);dat.clusterMerges++}dat.clusters+=cl.length;
 let H=new Set();for(let c of cl){for(let a of c)for(let b of c)chk(C(D[a][b],sqB)<=0,"helper diam");for(let e of stock(c,S))H.add(e);}
 for(let e of ESET(H))for(let f of ESET(H))chk(!proper(...e.map(k=>S[k]),...f.map(k=>S[k])),"H crossing");
 let rows=[],EMap=new Map();
 const assign=(x,t,v)=>{let key=EK(x,v);if(!EMap.has(key))EMap.set(key,[]);EMap.get(key).push({x,t});};
 for(let x=0;x<n;x++)for(let t=0;t<n;t++)if(x!==t){rows.push({x,t});if(win(x,t,F))continue;chk(aset.has(x),"exterior unpaid");let choices=S.map((_,y)=>y).filter(y=>y!==x&&H.has(EK(x,y))&&C(D[y][t],D[x][t])<0);chk(choices.length,"unpaid helper absent");
  for(let y of choices){let c=first(S,F,Near,x,y);if(!c){assign(x,t,y);continue;}dat.firstContacts++;let long=C(D[c.a][c.b],sqB)>0,opts=long?[c.a]:[c.a,c.b];if(long){dat.longContacts++;chk(aset.has(c.a)&&!aset.has(c.b),"long orientation")}let count=0;for(let w of opts)if(C(D[w][t],D[x][t])<0){let v=sweep(S,F,x,c,w);chk(C(D[v][t],D[x][t])<0,"actual sweep fails");assign(x,t,v);count++;}chk(count>0,"first endpoint no improves");}
 }
 let f=finish(S,F,EMap,rows,D,B);dat.banks++;dat.rows+=rows.length;return{raw,interior:k,residual:res.length,R:res,H:[...H],E:[...EMap.keys()],groups:f.groups,steps:f.steps};
}
function synthetic(){
 let raw=[[-100,-100],[100,-100],[100,100],[-100,100],[-11,47],[13,79],[-12,83],[17,51],[-9,-135],[3,-71],[-17,-76],[14,-119]];
 let S=raw.map(p=>P(...p)),D=S.map(x=>S.map(y=>DS(x,y)));
 for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++)for(let k=j+1;k<S.length;k++)chk(ori(S[i],S[j],S[k]),"synthetic collinear");
 let EMap=new Map(),rows=[];for(let[a,b]of [[0,2],[1,3],[4,5],[6,7],[8,9],[10,11]]){let r=[{x:a,t:b},{x:b,t:a}];EMap.set(EK(a,b),r);rows.push(...r);}
 // Directly apply current big component with two future groups and clipped constraints.
 let f=local(S,[0,1,2,3],new Set([EK(4,5),EK(6,7),EK(8,9),EK(10,11)]));
 chk(f.info.artI>=1&&f.info.artB>=1,"synthetic no artificial crossings/exits");
 for(let[a,b]of [[0,2],[1,3]])for(let[x,t]of [[a,b],[b,a]])chk(S.some((_,u)=>u!==x&&f.G.has(EK(x,u))&&C(D[u][t],D[x][t])<0),"synthetic visible improvement fail");
 let r=finish(S,new Set(),EMap,rows,D,null);dat.synthetic.push({raw,first:f.info,steps:r.steps,groups:r.groups});
}
synthetic();
let details=[];
function syntheticDegenerate(){
 let raw=[[-100,-100],[100,-100],[100,100],[-100,100],[-15,53],[30,74],[-7,77],[14,26],[-11,47],[22,86],[-8,-112],[12,-82],[17,-119],[-34,-62],[-180,-140]];
 let S=raw.map(p=>P(...p)),D=S.map(x=>S.map(y=>DS(x,y)));
 for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++)for(let k=j+1;k<S.length;k++)chk(ori(S[i],S[j],S[k]),"concurrency synthetic collinear "+i+","+j+","+k);
 let C0=new Set([[4,5],[6,7],[8,9],[10,11],[12,13],[0,14],[0,1]].map(e=>EK(...e)));
 let z=local(S,[0,1,2,3],C0);chk(z.info.con>=1&&z.info.artB>=1,"concurrency synthetic missing");
 for(let[a,b]of [[0,2],[1,3]])for(let[x,t]of [[a,b],[b,a]]){for(let e of ESET(C0))chk(!proper(S[x],S[t],...e.map(i=>S[i])),"synthetic guide crosses");chk(S.some((_,u)=>u!==x&&z.G.has(EK(x,u))&&C(D[u][t],D[x][t])<0),"degenerate visibility fail");}
 dat.synthetic.push({concurrentRaw:raw,first:z.info});
}
syntheticDegenerate();
for(let j=0;j<8;j++){let raw=[[-101000-rnd(100),7],[-100000,4],[100,-5-rnd(3)],[90000,4],[91000+rnd(100),8],[0,10000000],[0,0],[1700+rnd(100),1]],G=new Set();for(let i=0;i<raw.length;i++)for(let k=i+1;k<raw.length;k++)if(i!==5&&k!==5)G.add(EK(i,k));let z=runBank(raw,G);if(z&&z.groups)details.push(z);}
for(let j=0;j<5;j++){let raw=[[-101000-rnd(100),3],[-100000,2],[100,-2-rnd(3)],[90000,2],[91000+rnd(100),3],[0,10000000],[0,0]],G=new Set([EK(1,3),EK(6,1),EK(6,3),EK(2,3),EK(2,1)]);let z=runBank(raw,G);if(z&&z.groups)details.push(z);}
let crafted=[[-182,73],[81,-232],[-21,29],[-205,-249],[-237,-115],[95,104],[102,-170],[-108,131],[62,153],[221,70],[-235,-146],[148,16]];
let z0=runBank(crafted);if(z0&&z0.groups)details.push(z0);
let crafted2=[[0,0],[100000000,0],[-1000,1000000],[3000,-1000000],[-1000,2000000],[10000,-2000000],[-6000,1001000],[4000,2001000],[1000000000,1600000],[-1000000000,-3000000]];
let z1=runBank(crafted2);if(z1&&z1.groups)details.push(z1);
for(let m of [2,3,4]){let K=1000,e=1/K,scale=50*(m*(m-1))**2*K*K*1000,raw=[[0,0],[2*e,1.5*e*e],[0,1],[.8,.3]];let rs=[];
 for(let i=1;i<=m;i++){let r=1+i*(i-1)/(m*(m-1));rs.push(r);raw.push([-r*e,(r/5+r*r/10)*e*e]);}
 for(let r of rs){let A=.6-.4*r;raw.push([A*e,3+e*e*(10*A-A*A)]);}
 raw=raw.map(([x,y])=>[Math.round(scale*x)+rnd(7),Math.round(scale*y)+rnd(7)]);
 let G=new Set();for(let i=0;i<m;i++)G.add(EK(4+i,1));G.add(EK(2,3+2*m));G.add(EK(3,4+m));let z=runBank(raw,G);if(z&&z.groups)details.push(z);
}

for(let j=0;j<70;j++){let raw=[],n=6+j%3;for(let i=0;i<n;i++)raw.push([rnd(4001)-2000,rnd(4001)-2000]);let z=runBank(raw);if(z&&z.groups)details.push(z);}
for(let j=0;j<60;j++){let raw=[],n=8+j%2,k=2+j%2;for(let i=0;i<n-k;i++){let a=2*Math.PI*i/(n-k)+.01*rnd(6),r=900+rnd(100);raw.push([Math.round(r*Math.cos(a)),Math.round(r*Math.sin(a))])}for(let i=0;i<k;i++)raw.push([rnd(1201)-600,rnd(1201)-600]);let z=runBank(raw);if(z&&z.groups)details.push(z);}

const motif=[[0,0],[100000000,0],[-1000,1000000],[3000,-1000000],[-1000,2000000],[10000,-2000000],[-6000,1001000],[4000,2001000],[1000000000,1600000],[-1000000000,-3000000]];
const motifR=[[4,6],[7,8],[0,9],[5,7],[2,3]];
let one=runBank(motif,new Set(motifR.map(e=>EK(...e))));chk(one.groups>=1,"crafted actual crossing absent");details.push(one);
const double=motif.concat([[10000000000004,100000],[10000100000002,100001],[9999999999001,1100000],[10000000003004,-899999],[9999999999000,2099998],[10000000010005,-1899993],[9999999994000,1101003],[10000000003997,2101003],[10001000000003,1700001],[9999000000003,-2899996]]);
let doubleR=new Set(motifR.concat(motifR.map(([a,b])=>[a+10,b+10]),[[8,19],[5,19]]).map(e=>EK(...e)));
let two=runBank(double,doubleR);chk(two.groups>=3&&two.interior>=14,"double motif actual coverage");details.push(two);

const data={dat,details};if(typeof console!=='undefined')console.log(JSON.stringify(data));data;
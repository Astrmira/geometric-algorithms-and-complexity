'use strict';
const ok=(x,m)=>{if(!x)throw Error(m)},key=(a,b)=>a<b?a+','+b:b+','+a,eset=E=>new Set(E.map(e=>key(...e))),eq=(A,B)=>A.size===B.size&&[...A].every(x=>B.has(x)),pc=x=>{let n=0;while(x){n++;x&=x-1}return n};
const phys=(n,l)=>l<2*n?l>>1:n+l-2*n;
function literal(n,t,w){
 const N=2*(n+t),g=Array.from({length:N},()=>[]),E=new Set,A=Array.from({length:N},()=>new Set);
 for(const[a,b]of w){g[a].push(b^1);g[b].push(a^1)}
 for(let a=0;a<n;a++){const Q=[2*a],S=new Set(Q);for(let k=0;k<Q.length;k++)for(const v of g[Q[k]])if(!S.has(v)){S.add(v);Q.push(v)}ok(!S.has(2*a+1),'old self reach');for(const u of S)A[u].add(a);for(let b=a+1;b<n;b++)if(S.has(2*b+1))E.add(key(a,b))}
 return{E,A};
}
function angle(a,b){const[x,y]=a,[X,Y]=b,h=y>0||y===0&&x>0?0:1,H=Y>0||Y===0&&X>0?0:1;return h-H||-(x*Y-y*X)}
function geom(P,E){
 const O=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),dot=(a,b,c)=>(b[0]-a[0])*(c[0]-a[0])+(b[1]-a[1])*(c[1]-a[1]),on=(a,b,c)=>O(a,b,c)===0&&dot(c,a,b)<=0;let checks=0;
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){
  const e=E[i],f=E[j],S=e.filter(v=>f.includes(v));checks++;
  if(S.length){ok(S.length===1,'duplicate grid edge');const a=S[0],b=e.find(v=>v!==a),c=f.find(v=>v!==a);ok(O(P[a],P[b],P[c])!==0||dot(P[a],P[b],P[c])<=0,'grid edge overlap');continue}
  const[a,b]=e.map(v=>P[v]),[c,d]=f.map(v=>P[v]),u=O(a,b,c),v=O(a,b,d),x=O(c,d,a),y=O(c,d,b);
  ok(!(on(a,b,c)||on(a,b,d)||on(c,d,a)||on(c,d,b)||u&&v&&x&&y&&(u>0)!==(v>0)&&(x>0)!==(y>0)),'compressed grid/ray crossing')
 }return checks;
}
function sphere(R,n,dummy){
 let E=0;for(const[a,L]of R){E+=L.length;for(const b of L)ok(R.get(b)?.includes(a),'rotation reverse dart omitted')}E/=2;
 let F=0,outer=0;const seen=new Set;for(const[a,L]of R)for(const b of L){const start=a+','+b;if(seen.has(start))continue;let u=a,v=b,len=0,d=0,priv=0;F++;do{const k=u+','+v;ok(!seen.has(k),'face reused dart');seen.add(k);len++;if(dummy.has(v))d++;else if(v>=n)priv++;const L=R.get(v),i=L.indexOf(u),z=L[(i+L.length-1)%L.length];u=v;v=z}while(u!==a||v!==b);if(d===n&&priv===0&&len===2*n)outer++}
 ok(R.size-E+F===2&&outer>=1,'boundary rotation not disk plane');return{V:R.size-n,E:E-2*n,F,outer}
}
function coverMatch(p,q,F){
 const adj=Array.from({length:p},()=>[]);for(const[a,b]of F)adj[a].push(b-p);
 const mate=new Int16Array(q).fill(-1);let count=0;
 function aug(a,S){for(const b of adj[a])if(!S.has(b)){S.add(b);if(mate[b]<0||aug(mate[b],S)){mate[b]=a;return true}}return false}
 for(let a=0;a<p;a++)if(aug(a,new Set))count++;
 const am=new Int16Array(p).fill(-1);for(let b=0;b<q;b++)if(mate[b]>=0)am[mate[b]]=b;
 const X=new Set,Y=new Set,Q=[];for(let a=0;a<p;a++)if(am[a]<0){X.add(a);Q.push(a)}
 for(let k=0;k<Q.length;k++)for(const b of adj[Q[k]])if(am[Q[k]]!==b&&!Y.has(b)){Y.add(b);if(mate[b]>=0&&!X.has(mate[b])){X.add(mate[b]);Q.push(mate[b])}}
 const C=[...Array.from({length:p},(_,a)=>a).filter(a=>!X.has(a)),...[...Y].map(b=>p+b)];ok(C.length===count&&F.every(([a,b])=>C.includes(a)||C.includes(b)),'matching cover fails');
 return C;
}
function S0(){return{stocks:0,closed:0,controls:0,gridNodes:0,forced:0,sourceRemoved:0,sinkRemoved:0,sourceSinkOverlap:0,isolatedOld:0,retainedDirect:0,squareEdges:0,oldCopies:0,actualEdges:0,geometryChecks:0,matchingBrutes:0}}
function solve(p,q,E,D,S){
 S.controls++;const n=p+q,H=eset(E),Bof=j=>p+q-1-j;
 const activeA=Array.from({length:p},(_,i)=>i).filter(a=>E.some(e=>e[0]===a));
 // B indices j in INCREASING staircase order (reverse actual boundary index).
 const activeB=Array.from({length:q},(_,j)=>j).filter(j=>E.some(e=>e[1]===Bof(j)));
 S.isolatedOld+=n-activeA.length-activeB.length;
 if(!E.length)return;
 const m=activeA.length,l=activeB.length,rankB=new Map(activeB.map((j,k)=>[j,k])),L=[],R=[];
 for(const a of activeA){
  const N=E.filter(e=>e[0]===a).map(e=>rankB.get(p+q-1-e[1])).sort((x,y)=>x-y);
  ok(N.every((x,j)=>x===N[0]+j),'row not interval');L.push(N[0]);R.push(N.at(-1))
 }
 for(let i=1;i<m;i++)ok(L[i]>=L[i-1]&&R[i]>=R[i-1],'row endpoints not monotone');
 const RV=[...new Set(R)],LV=[...new Set(L)],I=RV.map(r=>R.indexOf(r)),K=LV.map(l=>L.lastIndexOf(l)),Fset=new Set;
 for(let i=0;i<m;i++)for(let k=i+1;k<m;k++)if(L[k]<R[i])Fset.add(L[k]+','+R[i]);
 const square=new Set;
 for(let i=0;i<m;i++)for(let k=i+1;k<m;k++){
  const a=Math.max(L[i],L[k]),b=Math.min(R[i],R[k]);
  if(a<b)for(let j=a;j<=b;j++){square.add(key(activeA[i],Bof(activeB[j])));square.add(key(activeA[k],Bof(activeB[j])))}
 }
 const H0=E.filter(e=>!square.has(key(...e)));S.squareEdges+=square.size;
 const id=new Map,nodes=[],forced=[],nonforcedA=[],nonforcedB=[],arcs=[],P=Array(n).fill(null),rays=new Map;
 const scale=1000,T=scale*(RV.length+LV.length+5);
 for(let x=0;x<RV.length;x++)for(let y=0;y<LV.length;y++)if(I[x]<=K[y]&&LV[y]<=RV[x]){
  const v=n+nodes.length,k={v,x,y,r:RV[x],ell:LV[y],i:I[x],j:K[y]};id.set(x+','+y,v);nodes.push(k);P.push([2*scale*x,2*scale*y]);
  if(k.ell<k.r&&k.i<k.j){ok(Fset.has(k.ell+','+k.r),'forced set mismatch');forced.push(k)}
  else if(k.ell===k.r){nonforcedB.push([v,Bof(activeB[k.ell])])}
  else{ok(k.i===k.j,'nonforced source not unique diagonal');nonforcedA.push([v,activeA[k.i]])}
 }
 ok(forced.length===Fset.size,'missing forced endpoint node');
 const node=(x,y)=>id.get(x+','+y);
 for(const k of nodes){
  const west=node(k.x-1,k.y),north=node(k.x,k.y+1);if(west!==undefined)arcs.push([k.v,west]);if(north!==undefined)arcs.push([k.v,north])
 }
 const aTargets=[],bTargets=[];
 for(let i=0;i<m;i++){const x=RV.indexOf(R[i]),y=LV.indexOf(L[i]),v=node(x,y),a=activeA[i];ok(v!==undefined,'source grid missing');arcs.push([a,v]);aTargets.push([a,v])}
 for(let j=0;j<l;j++){const x=RV.findIndex(r=>r>=j),y=LV.findLastIndex(ell=>ell<=j),v=node(x,y),b=Bof(activeB[j]);ok(v!==undefined,'sink grid missing');arcs.push([v,b]);bTargets.push([b,v])}
 // Exact port ray placement in rotated coordinates: u=x+y, v=x-y.
 for(const[type,targets]of [[1,aTargets],[-1,bTargets]]){
  let k=0;while(k<targets.length){let j=k+1;while(j<targets.length&&targets[j][1]===targets[k][1])j++;
   for(let t=k;t<j;t++){const[a,v]=targets[t],pt=P[v],u=(pt[0]+pt[1])/2+2*(2*(t-k)-(j-k-1));P[a]=[u+type*T,u-type*T];rays.set(a,[type,-type])}
   k=j
  }
 }
 // Exact directed forward and reverse reach before logical boundary contractions.
 const out=Array.from({length:P.length},()=>[]),rev=Array.from({length:P.length},()=>[]);
 for(const[a,b]of arcs){out[a].push(b);rev[b].push(a)}
 const reach=(g,a)=>{const Q=[a],X=new Set(Q);for(let k=0;k<Q.length;k++)for(const v of g[Q[k]])if(!X.has(v)){X.add(v);Q.push(v)}return X};
 const pre=activeA.map(a=>reach(out,a)),suc=activeB.map(j=>reach(rev,Bof(j))),gridEdges=new Set;
 for(let i=0;i<m;i++)for(let j=0;j<l;j++)if(pre[i].has(Bof(activeB[j])))gridEdges.add(key(activeA[i],Bof(activeB[j])));
 ok(eq(gridEdges,H),'compressed grid directed reach wrong');
 const bankUnion=new Set;
 for(const v of nodes){
  const U=activeA.filter((a,i)=>pre[i].has(v.v)),B=activeB.filter((a,j)=>suc[j].has(v.v)).map(Bof);
  const U0=activeA.filter((a,i)=>L[i]<=v.ell&&R[i]>=v.r),B0=activeB.slice(v.ell,v.r+1).map(Bof);
  ok(eq(new Set(U),new Set(U0))&&eq(new Set(B),new Set(B0)),'grid bank not maximal endpoint rectangle');
  if(v.ell<v.r&&v.i<v.j)for(const a of U)for(const b of B)bankUnion.add(key(a,b));
 }
 ok(eq(bankUnion,square),'forced rectangle union not all actual square edges');
 // Exact straight logical grid/ray drawing, excluding isolated old ports.
 S.geometryChecks+=geom(P,arcs);
 const rot=new Map;for(let a=0;a<P.length;a++)rot.set(a,[]);
 for(const[a,b]of arcs){rot.get(a).push(b);rot.get(b).push(a)}
 // Add the auxiliary outer boundary cycle at the old ports only.
 const dummy0=n+nodes.length,dummy=new Set();
 for(let a=0;a<P.length;a++){
  const L=rot.get(a);if(L.length){const vec=v=>[P[v][0]-P[a][0],P[v][1]-P[a][1]];L.sort((x,y)=>angle(vec(x),vec(y)))}
  if(a<n){
   if(L.length){const normal=rays.get(a),vec=v=>[P[v][0]-P[a][0],P[v][1]-P[a][1]];let k=L.findIndex(v=>angle(normal,vec(v))<0);if(k<0)k=0;const Q=L.slice(k).concat(L.slice(0,k));rot.set(a,[dummy0+a,...Q,dummy0+(a+n-1)%n])}
   else rot.set(a,[dummy0+a,dummy0+(a+n-1)%n])
  }
 }
 for(let a=0;a<n;a++){rot.set(dummy0+a,[a,(a+1)%n]);dummy.add(dummy0+a)}
 sphere(rot,n,dummy);
 // Actual planar contraction of source-only grid points into their unique old
 // A, and singleton-LR sink points into their unique old B.
 const map=new Map;
 for(const[v,a]of nonforcedA){ok(rev[v].length===1&&rev[v][0]===a,'source-only point has another incoming arc');map.set(v,a)}
 for(const[v,b]of nonforcedB){ok(out[v].length===1&&out[v][0]===b,'sink-only point has another outgoing arc');map.set(v,b);if(rev[v].some(a=>a<p))S.sourceSinkOverlap++}
 for(const[v,a]of map){
  const X=rot.get(a),Y=rot.get(v),i=X.indexOf(v),j=Y.indexOf(a);ok(i>=0&&j>=0,'boundary contraction edge missing');
  rot.set(a,[...X.slice(i+1),...X.slice(0,i),...Y.slice(j+1),...Y.slice(0,j)]);
  for(const u of Y)if(u!==a)rot.set(u,rot.get(u).map(x=>x===v?a:x));rot.delete(v)
 }
 sphere(rot,n,dummy);
 const rep=v=>map.get(v)??v,A2=new Map;
 for(const[a,b]of arcs){const u=rep(a),v=rep(b);if(u===v)continue;
  if(u<n&&v<n&&bankUnion.has(key(u,v))){rot.set(u,rot.get(u).filter(x=>x!==v));rot.set(v,rot.get(v).filter(x=>x!==u));continue}
  ok(!A2.has(key(u,v)),'duplicate/remapped grid arc');A2.set(key(u,v),[u,v])
 }
 const directs=[...A2.values()].filter(([a,b])=>a<n&&b<n);ok(eq(eset(directs),eset(H0)),'nonforced direct residual not exact H0');
 sphere(rot,n,dummy);
 // Split each remaining signed grid coordinate at its actual contiguous rotations.
 const t=forced.length,index=new Map(forced.map((v,i)=>[v.v,i])),w=[],Rphys=new Map;
 const literalFor=(v,source)=>v<n?2*v:2*n+2*index.get(v)+(source?0:1);
 const endpoint=(u,v)=>{const e=A2.get(key(u,v));ok(e,'no directed arc for actual neighbor');return phys(n,literalFor(v,e[0]===v))};
 for(const[a,b]of A2.values())w.push([literalFor(a,true),literalFor(b,false)]);
 const dbase=n+2*t,dummy2=new Set(Array.from({length:n},(_,i)=>dbase+i)),dmap=v=>dbase+v-dummy0;
 for(let a=0;a<n;a++)Rphys.set(a,rot.get(a).map(v=>dummy.has(v)?dmap(v):endpoint(a,v)));
 for(let a=0;a<n;a++)Rphys.set(dbase+a,[a,(a+1)%n]);
 for(const v of forced){
  const L=rot.get(v.v),k=L.findIndex((u,j)=>{const e=A2.get(key(u,v.v)),q=A2.get(key(L[(j+L.length-1)%L.length],v.v));return e[1]===v.v&&q[0]===v.v});
  ok(k>=0,'nonstar gate has no incoming block');const K=L.slice(k).concat(L.slice(0,k));let j=0;while(j<K.length&&A2.get(key(K[j],v.v))[1]===v.v)j++;
  ok(K.slice(j).every(u=>A2.get(key(u,v.v))[0]===v.v),'grid physical sign runs interleave');
  const p=n+2*index.get(v.v);Rphys.set(p+1,[...K.slice(0,j).map(u=>endpoint(v.v,u)),p]);Rphys.set(p,[...K.slice(j).map(u=>endpoint(v.v,u)),p+1])
 }
 const gridCheck=literal(n,t,w);ok(eq(gridCheck.E,H),'actual grid skeleton projection wrong');
 for(const v of forced){const g=2*n+2*index.get(v.v),U=activeA.filter((a,i)=>L[i]<=v.ell&&R[i]>=v.r),B=activeB.slice(v.ell,v.r+1).map(Bof);ok(eq(gridCheck.A[g],new Set(U))&&eq(gridCheck.A[g+1],new Set(B)),'forced actual banks changed')}
 sphere(Rphys,n,dummy2);
 // Restore the fixed boundary old-copy cover of forbidden residual edges.
 const forbidden=H0.filter(e=>!D.has(key(...e))),copy=coverMatch(p,q,forbidden);
 if(n<=10){let b=Infinity;for(let m=0;m<1<<n;m++)if(pc(m)<b&&forbidden.every(([a,c])=>(m&(1<<a))||(m&(1<<c))))b=pc(m);ok(b===copy.length,'minimum cover vs brute');S.matchingBrutes++}
 const cMap=new Map(copy.map((a,k)=>[a,n+2*(t+k)])),N=n+2*(t+copy.length),d3=new Set(Array.from({length:n},(_,i)=>N+i)),rr=new Map,ow=[];
 const rename=v=>dummy2.has(v)?N+v-dbase:cMap.get(v)??v;
 for(let a=0;a<n+2*t;a++){
  const L=Rphys.get(a);
  if(cMap.has(a)){
   const p=cMap.get(a),q=p+1,j=L.indexOf(dbase+a),k=L.indexOf(dbase+(a+n-1)%n);
   ok(j>=0&&k>=0,'copy lost old port boundary');
   const Z=L.slice(j+1).concat(L.slice(0,j));ok(Z.at(-1)===dbase+(a+n-1)%n,'port outside gap not empty');
   rr.set(a,[N+a,q,N+(a+n-1)%n]);rr.set(q,[a,p]);rr.set(p,[...Z.slice(0,-1).map(rename),q]);ow.push([2*a,n+q])
  }else rr.set(a,L.map(rename))
 }
 for(let a=0;a<n;a++)rr.set(N+a,[a,(a+1)%n]);for(const e of w)ow.push(e.map(l=>l<2*n&&cMap.has(l>>1)?n+cMap.get(l>>1):l));
 const total=t+copy.length,actual=literal(n,total,ow);ok(eq(actual.E,H),'restored boundary copies changed H');
 for(const[a,b]of ow)if(a<2*n&&b<2*n)ok(D.has(key(a>>1,b>>1)),'direct permission violated');
 // Explicitly verify every actual physical comparison and matching edge appears
 // in the augmented actual rotation and vice versa, with an exterior port face.
 const real=eset(ow.map(e=>e.map(l=>phys(n,l))));for(let k=0;k<total;k++)real.add(key(n+2*k,n+2*k+1));
 for(let a=0;a<n;a++){real.add(key(a,N+a));real.add(key((a+1)%n,N+a))}
 for(const[a,L]of rr)for(const b of L)ok(real.has(key(a,b)),'physical rotation includes phantom arc');
 const result=sphere(rr,n,d3);ok(result.E+2*n===real.size,'physical wire count mismatch');
 S.gridNodes+=nodes.length;S.forced+=t;S.sourceRemoved+=nonforcedA.length;S.sinkRemoved+=nonforcedB.length;S.retainedDirect+=H0.length;S.oldCopies+=copy.length;S.actualEdges+=result.E;
}
function closureTest(p,q,E){
 const H=eset(E);for(const[a,b]of E)for(const[c,d]of E)if(a<c&&b<d){if(!H.has(key(a,d))||!H.has(key(c,b)))return false}return true;
}
function exhaustive(p,q){
 const n=p+q,E=[];for(let a=0;a<p;a++)for(let b=p;b<n;b++)E.push([a,b]);const S=S0();
 for(let m=0;m<1<<E.length;m++){
  S.stocks++;const H=E.filter((e,i)=>m&(1<<i));if(!closureTest(p,q,H))continue;S.closed++;solve(p,q,H,new Set(H.filter((e,i)=>(i+m)%3===0).map(e=>key(...e))),S)
 }
 return {p,q,...S};
}
function random(){
 let seed=0xabb9d123;const u=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};const S=S0();
 for(let k=0;k<1800;k++){
  const p=2+Math.floor(10*u()),q=2+Math.floor(10*u()),L=[],R=[],E=[];
  let a=0,b=0;for(let i=0;i<p;i++){a=Math.min(q-1,a+Math.floor(3*u()));b=Math.max(a,Math.min(q-1,b+Math.floor(4*u())));L.push(a);R.push(b)}
  // Some columns may be isolated. Add random row isolates without changing order.
  for(let i=0;i<p;i++)if(k%3!==0||u()>.20)for(let j=L[i];j<=R[i];j++)E.push([i,p+q-1-j]);
  ok(closureTest(p,q,E),'random staircase not closure');S.stocks++;S.closed++;const D=new Set(E.filter(()=>u()<.4).map(e=>key(...e)));solve(p,q,E,D,S)
 }
 return S;
}
function run(){const out=[];for(let n=2;n<=8;n++)for(let p=1;p<n;p++)out.push(exhaustive(p,n-p));return{exhaust:out,random:random()}}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));

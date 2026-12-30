'use strict';
const assert=require('node:assert/strict');
let stats={stocks:0,paid:0,oldLabels:0,axisPairChecks:0,alternatingMeetings:0,oldNeighborhoodChecks:0,dataDemandEdges:0,reachabilityPairs:0,physicalStocks:0,physicalSegmentPairs:0,frameStocks:0,frameLabels:0,frameSegmentPairs:0,frameIndependentSwitchChecks:0,frameAxialSwitchChecks:0};
function ori(a,b,c){return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);}
function on(a,b,p){return ori(a,b,p)===0&&Math.min(a[0],b[0])<=p[0]&&p[0]<=Math.max(a[0],b[0])&&Math.min(a[1],b[1])<=p[1]&&p[1]<=Math.max(a[1],b[1]);}
function cross(P,e,f){let [a,b]=e,[c,d]=f;if(e.some(x=>f.includes(x))){let u=e.find(x=>f.includes(x)),v=e.find(x=>x!==u),w=f.find(x=>x!==u);return v===w||on(P[u],P[v],P[w])||on(P[u],P[w],P[v]);}let o=[ori(P[a],P[b],P[c]),ori(P[a],P[b],P[d]),ori(P[c],P[d],P[a]),ori(P[c],P[d],P[b])];return o[0]*o[1]<0&&o[2]*o[3]<0||on(P[a],P[b],P[c])||on(P[a],P[b],P[d])||on(P[c],P[d],P[a])||on(P[c],P[d],P[b]);}
function checkPlane(P,E,frame=false){for(let i=0;i<E.length;i++){for(let j=0;j<i;j++){if(frame)stats.frameSegmentPairs++;else stats.physicalSegmentPairs++;assert(!cross(P,E[i],E[j]));}for(let k=0;k<P.length;k++)if(!E[i].includes(k))assert(!on(P[E[i][0]],P[E[i][1]],P[k]));}}
function cycleOrder(P,C){function vcmp(a,b){const half=x=>x[1]>0||x[1]===0&&x[0]>=0?0:1;return (half(a)-half(b))||-Math.sign(a[0]*b[1]-a[1]*b[0]);}return Array.from({length:P.length},(_,i)=>i).sort((i,j)=>vcmp([P[i][0]-C[0],P[i][1]-C[1]],[P[j][0]-C[0],P[j][1]-C[1]]));}
function alt(a,b,c,d){if(a>b)[a,b]=[b,a];return new Set([a,b,c,d]).size===4&&((a<c&&c<b)!==(a<d&&d<b));}
function stock(m,s,t,physical,frame){
 const P=[],E=[],Q=new Map(),K=[],old=[],color=[],srcAttach=[],snkAttach=[];
 function cell(i,j){return Q.get(i+','+j);}
 for(let i=1;i<=m;i++)for(let j=1;j<=m;j++)if(i+j>=s+2&&i+j<=2*m-t){
  let k=K.length;Q.set(i+','+j,k);K.push([i,j]);P.push([10*j-1,10*i-1],[10*j+1,10*i+1]);E.push([2*k,2*k+1]);
 }
 const p=K.length,n=4*m-s-t;assert.equal(p,m*m-s*(s+1)/2-t*(t+1)/2);
 const A=K.map(()=>[]);for(let [i,j] of K){let q=cell(i,j);for(let [a,b] of [[i+1,j],[i,j+1]]){let z=cell(a,b);if(z!==undefined){A[q].push(z);E.push([2*q+1,2*z]);}}}
 function port(i,j,c){const k=old.length;old.push([10*j,10*i]);color.push(c);srcAttach.push([]);snkAttach.push([]);P.push(old[k]);return k;}
 function attach(k,i,j){let q=cell(i,j);assert(q!==undefined);if(color[k]===0){srcAttach[k].push(q);E.push([2*q,2*p+k]);}else{snkAttach[k].push(q);E.push([2*q+1,2*p+k]);}}
 const L=[],T=[],R=[],B=[];
 for(let i=1;i<=m;i++){
  if(i>s){L[i]=port(i,0,0);attach(L[i],i,1);}
  else {let j=s+1-i,x=port(i,j,0);L[i]=T[j]=x;attach(x,i,j+1);attach(x,i+1,j);}
 }
 for(let j=s+1;j<=m;j++){T[j]=port(0,j,0);attach(T[j],1,j);}
 for(let i=1;i<=m;i++){
  if(i<=m-t){R[i]=port(i,m+1,1);attach(R[i],i,m);}
  else{let j=2*m-t+1-i,x=port(i,j,1);R[i]=B[j]=x;attach(x,i,j-1);attach(x,i-1,j);}
 }
 for(let j=1;j<=m-t;j++){B[j]=port(m+1,j,1);attach(B[j],m,j);}
 assert.equal(old.length,n);assert.equal(new Set(old.map(e=>e.join())).size,n);
 // Exact source-sink reachability; also independently compute dominance edges
 // in the clipped integer band (all comparable old pairs should be reachable).
 const H=Array.from({length:n},()=>Array(n).fill(false));
 for(let a=0;a<n;a++)if(color[a]===0){
  let seen=new Set(srcAttach[a]),Q=[...seen];for(let u of Q)for(let v of A[u])if(!seen.has(v)){seen.add(v);Q.push(v);}
  for(let b=0;b<n;b++)if(color[b]===1){
   let hit=snkAttach[b].some(v=>seen.has(v));
   assert.equal(hit,old[a][0]<=old[b][0]&&old[a][1]<=old[b][1]);stats.reachabilityPairs++;
   if(hit){H[a][b]=H[b][a]=true;stats.dataDemandEdges++;}
  }
 }
 const neigh=H.map(r=>r.map(Number).join(''));assert(new Set(neigh).size<=n);stats.oldNeighborhoodChecks+=n;
 for(let i=1;i<=m;i++)for(let j=i+1;j<=m;j++){assert(H[L[i]][R[i]]&&H[L[j]][R[j]]&&!H[L[j]][R[i]]);assert(H[T[i]][B[i]]&&H[T[j]][B[j]]&&!H[T[j]][B[i]]);}
 const order=cycleOrder(old,[5*(m+1),5*(m+1)]),rank=[];order.forEach((v,i)=>rank[v]=i);
 for(let i=1;i<=m;i++)for(let j=1;j<=m;j++){const c=alt(rank[L[i]],rank[R[i]],rank[T[j]],rank[B[j]]);assert.equal(c,cell(i,j)!==undefined);stats.axisPairChecks++;if(c)stats.alternatingMeetings++;}
 stats.stocks++;stats.paid+=p;stats.oldLabels+=n;
 if(physical){stats.physicalStocks++;checkPlane(P,E);
  // Every data grid hidden pole lies strictly inside the convex polygon of
  // the actual old ports (including its uncut top-right/bottom-left sides).
  for(let q=0;q<2*p;q++)for(let i=0;i<n;i++){let a=old[order[i]],b=old[order[(i+1)%n]];assert(ori(a,b,P[q])>0);}
 }
 let fr=null;
 if(frame){
  assert(physical);stats.frameStocks++;
  // Inner rim plus radial outer prism, with old labels on every subdivision
  // vertex. The old polygon is convex and all grid poles were checked inside.
  const PP=P.map(([x,y])=>[30*x,30*y]),oldFrame=old.map((_,i)=>2*p+i),Fcol=color.slice(),Fedge=[];
  const center=[5*(m+1),5*(m+1)],out=[];
  for(let i=0;i<n;i++){let [x,y]=old[i];out[i]=Fcol.length;Fcol.push(0);PP.push([30*(2*x-center[0]),30*(2*y-center[1])]);}
  function subdiv(a,b){
   let len=Fcol[a]===Fcol[b]?6:5,pa=PP[2*p+a],pb=PP[2*p+b],last=a;
   for(let k=1;k<len;k++){let x=Fcol.length;Fcol.push(Fcol[a]^(k&1));PP.push([pa[0]+(pb[0]-pa[0])*k/len,pa[1]+(pb[1]-pa[1])*k/len]);assert(PP[PP.length-1].every(Number.isInteger));Fedge.push([last,x]);last=x;}
   assert.notEqual(Fcol[last],Fcol[b]);Fedge.push([last,b]);
  }
  for(let i=0;i<n;i++){let a=order[i],b=order[(i+1)%n];subdiv(a,b);subdiv(out[a],out[b]);subdiv(a,out[a]);}
  const FF=E.concat(Fedge.map(e=>e.map(u=>2*p+u)));checkPlane(PP,FF,true);
  const NN=Fcol.length,full=Array.from({length:NN},()=>Array(NN).fill(false));for(let a=0;a<n;a++)for(let b=0;b<n;b++)full[a][b]=H[a][b];
  for(let [a,b] of Fedge){assert.notEqual(Fcol[a],Fcol[b]);full[a][b]=full[b][a]=true;}
  function normal(e){return Fcol[e[0]]===0?e:[e[1],e[0]];}
  for(let i=0;i<Fedge.length;i++)for(let j=0;j<i;j++){
   let [a,b]=normal(Fedge[i]),[c,d]=normal(Fedge[j]);if(new Set([a,b,c,d]).size===4){assert(!(full[a][d]&&full[c][b]));stats.frameIndependentSwitchChecks++;}
  }
  const axis=L.slice(1).map((a,i)=>[a,R[i+1]]).concat(T.slice(1).map((a,j)=>[a,B[j+1]]));
  for(let [a,b] of axis)for(let f of Fedge){let [c,d]=normal(f);if(new Set([a,b,c,d]).size===4){assert(!(full[a][d]&&full[c][b]));stats.frameAxialSwitchChecks++;}}
  // Same count formula also works unequal cuts: source count 2m-s, sink count 2m-t.
  let expected=2*n+5*n+5*(2*m-s)+4*(2*m-t)+5*n-2;assert.equal(NN,expected);
  stats.frameLabels+=NN;fr={old:NN,frameEdges:Fedge.length,paidIfDirectAllowed:p};
 }
 return {m,s,t,n,p,k:n,frame:fr,L,T,R,B,H,old,order,rank,P,E,color};
}


// Standalone exact combinatorial controls; execute with node.
const ok=(x,m)=>{if(!x)throw Error(m)};
const key=(a,b)=>a<b?a+','+b:b+','+a;
const Eset=E=>new Set(E.map(e=>key(...e)));
const eq=(A,B)=>A.size===B.size&&[...A].every(x=>B.has(x));
const pc=x=>{x=x>>>0;x-=x>>>1&0x55555555;x=(x&0x33333333)+(x>>>2&0x33333333);return ((x+(x>>>4)&0x0f0f0f0f)*0x01010101)>>>24};
function phys(n,l){return l<2*n?l>>1:l-n}
function project(n,t,W){
 const N=2*(n+t),adj=Array.from({length:N},()=>[]),pred=Array.from({length:N},()=>new Set),E=new Set;
 for(const[a,b]of W){adj[a].push(b^1);adj[b].push(a^1)}
 for(let a=0;a<n;a++){const Q=[2*a],S=new Set(Q);for(let i=0;i<Q.length;i++)for(const b of adj[Q[i]])if(!S.has(b)){S.add(b);Q.push(b)}ok(!S.has(2*a+1),'self conflict');for(const l of S)pred[l].add(a);for(let b=a+1;b<n;b++)if(S.has(2*b+1))E.add(key(a,b))}
 return{E,pred};
}
function sphere(n,t,W,rot){
 const N=n+2*t,R=rot.map(a=>[...a]),E=Eset(W.map(e=>e.map(l=>phys(n,l))));for(let k=0;k<t;k++)E.add(key(n+2*k,n+2*k+1));
 for(let i=0;i<n;i++){const next=N+i,prev=N+(i+n-1)%n;R[i]=[next,...R[i],prev];R.push([i,(i+1)%n]);E.add(key(i,next));E.add(key((i+1)%n,next))}
 let m=0;for(let a=0;a<R.length;a++){ok(new Set(R[a]).size===R[a].length,'repeated neighbor');m+=R[a].length;for(const b of R[a])ok(E.has(key(a,b))&&R[b].includes(a),'bad physical incidence')}m/=2;
 const Q=[0],vis=new Set(Q);for(let j=0;j<Q.length;j++)for(const v of R[Q[j]])if(!vis.has(v)){vis.add(v);Q.push(v)}
 ok(vis.size===R.length,'disconnected augmented graph');
 const seen=new Set;let F=0,outer=0;
 for(let a=0;a<R.length;a++)for(const b of R[a]){const start=a+','+b;if(seen.has(start))continue;let u=a,v=b,len=0,dummy=0,hidden=0;F++;
  do{const k=u+','+v;ok(!seen.has(k),'repeated face dart');seen.add(k);len++;if(v>=N)dummy++;if(v>=n&&v<N)hidden++;const L=R[v],j=L.indexOf(u),z=L[(j+L.length-1)%L.length];u=v;v=z}while(u!==a||v!==b);
  if(dummy===n&&hidden===0&&len===2*n)outer++;
 }
 ok(m===E.size&&seen.size===2*m&&R.length-m+F===2&&outer>=1,'nonplane augmented rotation '+JSON.stringify({n,t,V:R.length,m,F,rot,R}));
 return{physicalEdges:m-2*n,faces:F};
}



let small=null;
const mstats={stocks:0,scaffoldVertices:0,scaffoldEdges:0,scaffoldFaces:0,BGsteps:0,deletedPairs:0,activeRoots:0,uniqueCofacialDemands:0,fullPhysicalEdges:0,faceDarts:0,oldPairs:0,privatePairs:0,singletonFaces:0,sideFaces:0,costMatches:0};
function linearStock(m,extra){
 let T=[[0,1,2],[0,2,1]];for(let a=3;a<m;a++){let F=T.pop(),[x,y,z]=F;T.push([x,y,a],[y,z,a],[z,x,a]);}
 const TED=new Map;for(let i=0;i<T.length;i++)for(let j=0;j<3;j++){let a=T[i][j],b=T[i][(j+1)%3],e=key(a,b);if(!TED.has(e))TED.set(e,[]);TED.get(e).push({face:i,a,b});}
 assert.equal(TED.size,3*m-6);assert([...TED.values()].every(L=>L.length===2&&L[0].a===L[1].b&&L[0].b===L[1].a));
 const TE=[...TED.values()],TF=T.map((_,i)=>TE.flatMap((L,j)=>L.some(x=>x.face===i)?[j]:[])),EM=Array(TE.length).fill(-1);
 function augment(i,S){for(let e of TF[i])if(!S.has(e)){S.add(e);if(EM[e]<0||augment(EM[e],S)){EM[e]=i;return true;}}return false;}
 for(let i=0;i<T.length;i++)assert(augment(i,new Set));assert(new Set(EM.filter(i=>i>=0)).size===T.length);
 let V=m,Faces=[],targetQ=[],active=new Set(Array.from({length:m},(_,i)=>i)),K=[...active];
 const z=T.map(()=>V++),faceOf=Array.from({length:T.length},()=>[]);
 for(let [e,L] of TE.entries()){
  let i=EM[e]>=0?L.findIndex(x=>x.face===EM[e]):0,br=L[i],un=L[i^1],a=br.a,b=br.b,x=V++;mstats.BGsteps++;
  Faces.push([a,x,z[br.face]],[x,b,z[br.face]]);let Q=[b,x,a,z[un.face]];Faces.push(Q);targetQ.push({a,b,x,other:z[un.face],Q});
 }
 function edgeIndex(F,x,y){return F.findIndex((a,i)=>a===x&&F[(i+1)%F.length]===y);}
 function outsideTriangle(Q,x,y){let a=edgeIndex(Q,x,y)>=0?x:y,b=a===x?y:x;let T=Faces.find(F=>F!==Q&&edgeIndex(F,b,a)>=0);if(!T||T.length!==3)return null;let z=T[(edgeIndex(T,b,a)+2)%3];return active.has(z)?null:{T,z,a,b};}
 function subdiv(Q,x,y){let {T,z,a,b}=outsideTriangle(Q,x,y),i=edgeIndex(Q,a,b),v=V++;Q.splice(i+1,0,v);T.splice(0,3,b,v,z);Faces.push([v,a,z]);mstats.BGsteps++;return v;}
 let local=[];
 for(let D of targetQ){
  const Q=D.Q;let a=D.a,b=D.b;
  let x=a,y=D.x;assert(outsideTriangle(Q,x,y));for(let j=0;j<6;j++){let q=subdiv(Q,x,y);if(j&1)active.add(q);x=q;}
  x=outsideTriangle(Q,a,D.other)?a:b;y=D.other;assert(outsideTriangle(Q,x,y));for(let j=0;j<6;j++){let q=subdiv(Q,x,y);if(j&1)active.add(q);x=q;}
  let j=Q.indexOf(a),L=Q.slice(j).concat(Q.slice(0,j)).filter(v=>active.has(v));assert(L.length===8&&L[0]===a&&L[4]===b);
  local.push({F:Q,olds:L,t:small.t,W:small.W,rot:small.rot,H:small.H});
 }
 const sing=[];if(extra>0){let F=Faces.find(F=>F.length===3&&F.includes(0)&&F.every(v=>v===0||!active.has(v)));assert(F);let j=F.indexOf(0),A=F[(j+1)%3],B=F[(j+2)%3];Faces.splice(Faces.indexOf(F),1);
  const L=Math.max(3,extra+1),w=V++,u=[B,A],b=[];for(let i=2;i<L;i++)u.push(V++);for(let i=0;i<L;i++)b.push(V++);
  for(let i=0;i<L;i++){let j=(i+1)%L;if(i===0)Faces.push([u[0],b[0],u[1]]);else{let Q=[0,u[i],b[i],u[j]];Faces.push(Q);if(i<=extra){active.add(b[i]);sing.push({F:Q,a:0,b:b[i]});}}Faces.push([w,b[j],u[j],b[i]]);}
 }
 const faces=Faces,oldN=V,edgeSet=new Set,arcs=new Set(),adj=Array.from({length:V},()=>[]),P=adj.map(()=>new Map());
 for(let F of faces)for(let i=0;i<F.length;i++){let a=F[i],v=F[(i+1)%F.length],q=F[(i+2)%F.length];assert(!arcs.has(a+','+v));arcs.add(a+','+v);if(!edgeSet.has(key(a,v))){edgeSet.add(key(a,v));adj[a].push(v);adj[v].push(a);}assert(!P[v].has(q));P[v].set(q,a);}
 assert.equal(arcs.size,2*edgeSet.size);for(let e of edgeSet){let[a,b]=e.split(',').map(Number);assert(arcs.has(a+','+b)&&arcs.has(b+','+a));}assert.equal(V-edgeSet.size+faces.length,2);
 function conn(a,b){let Q=[Array.from({length:V},(_,i)=>i).find(i=>i!==a&&i!==b)],S=new Set(Q);for(let u of Q)for(let v of adj[u])if(v!==a&&v!==b&&!S.has(v)){S.add(v);Q.push(v);}return S.size===V-(a>=0?1:0)-(b>=0&&b!==a?1:0);}
 assert(conn(-1,-1));for(let a=0;a<V;a++){assert(conn(a,-1));for(let b=0;b<a;b++)if(m<=5||((a*229+b*103)%97===0)){assert(conn(a,b));mstats.deletedPairs++;}}
 for(let e of edgeSet){let[a,b]=e.split(',').map(Number);assert(!(active.has(a)&&active.has(b)));}
 let target=new Set(edgeSet),newH=[];
 for(let D of local)for(let e of D.H){let[a,b]=e.split(',').map(Number);newH.push([D.olds[a],D.olds[b],D.F]);}for(let D of sing)newH.push([D.a,D.b,D.F]);
 for(let[a,b,f]of newH){let Q=faces.filter(F=>F.includes(a)&&F.includes(b));assert.deepEqual(Q,[f]);target.add(key(a,b));mstats.uniqueCofacialDemands++;}
 for(let[a,b]of newH)assert(K.includes(a)!==K.includes(b));const match=[];for(let k of K){let L=local.find(D=>D.olds[0]===k||D.olds[4]===k);assert(L);match.push(L.olds[L.olds[0]===k?1:5]);}assert.equal(new Set(match).size,m);
 let R=adj.map((L,i)=>{let Q=[L[0]],u=L[0];while(true){let v=P[i].get(u);assert(v!==undefined);if(v===Q[0])break;Q.push(v);u=v;}assert(Q.length===L.length&&new Set(Q).size===L.length);return Q;});
 const W2=[...edgeSet].map(e=>e.split(',').map(x=>2*Number(x))),allE=new Set(edgeSet),nb=e=>{assert(!allE.has(key(...e)));allE.add(key(...e));};
 function insert(old,F,fan){let j=F.indexOf(old),prev=F[(j+F.length-1)%F.length],next=F[(j+1)%F.length],rr=R[old],k=rr.indexOf(next);assert(rr[(k+1)%rr.length]===prev);rr.splice(k+1,0,...fan);}
 let total=0;
 for(let D of local){let q=oldN+2*total,nn=D.olds.length,map=a=>a<nn?D.olds[a]:q+a-nn,lit=a=>a<2*nn?2*D.olds[a>>1]:q+oldN+a-2*nn;
  assert(q===R.length);for(let j=0;j<D.t;j++)nb([q+2*j,q+2*j+1]);for(let[a,b]of D.W){let h=x=>x<2*nn?D.olds[x>>1]:q+x-2*nn;nb([h(a),h(b)]);W2.push([lit(a),lit(b)]);}
  for(let a=0;a<nn;a++)insert(D.olds[a],D.F,D.rot[a].map(map));for(let a=nn;a<nn+2*D.t;a++)R.push(D.rot[a].map(map));total+=D.t;
 }
 for(let D of sing){let {F,a,b}=D,p=R.length,q=p+1;nb([p,q]);nb([a,p]);nb([b,q]);R.push([a,q],[p,b]);W2.push([2*a,2*(oldN+total)],[2*b,2*(oldN+total)+1]);insert(a,F,[p]);insert(b,F,[q]);total++;}
 for(let i=0;i<oldN;i++){let q=R.length;nb([i,q]);R[i].push(q);R.push([i]);}
 let darts=new Set,F=0,sum=0;for(let a=0;a<R.length;a++){assert.equal(new Set(R[a]).size,R[a].length);sum+=R[a].length;for(let b of R[a])assert(allE.has(key(a,b))&&R[b].includes(a));}assert.equal(sum,2*allE.size);
 for(let a=0;a<R.length;a++)for(let b of R[a]){if(darts.has(a+','+b))continue;let u=a,v=b;F++;do{assert(!darts.has(u+','+v));darts.add(u+','+v);let L=R[v],i=L.indexOf(u);[u,v]=[v,L[(i+L.length-1)%L.length]];}while(u!==a||v!==b);}
 assert.equal(R.length-allE.size+F,2);assert.equal(darts.size,sum);const pr=project(oldN,total,W2);assert(eq(pr.E,target));assert.equal(total,12*m-24+extra);mstats.costMatches++;
 mstats.stocks++;mstats.scaffoldVertices+=oldN;mstats.scaffoldEdges+=edgeSet.size;mstats.scaffoldFaces+=faces.length;mstats.activeRoots+=active.size;mstats.fullPhysicalEdges+=allE.size;mstats.faceDarts+=sum;mstats.oldPairs+=oldN*(oldN-1)/2;mstats.privatePairs+=total;mstats.singletonFaces+=extra;mstats.sideFaces+=local.length;
}
const rows=[];let checks={allPairs:0,anchorPairs:0,shortGapRoots:0,gridMeetings:0,privateLeaves:0,physicalEdges:0};
function cmp(a,b){ const h=x=>x[1]>0||x[1]===0&&x[0]>=0?0:1;return h(a)-h(b)||-Math.sign(a[0]*b[1]-a[1]*b[0]);}
for(let k of [1]){
 const G=stock(k,k-1,0,k<=11,false),m=k+1,p=G.p,nn=G.n;
 const r0=G.order.findIndex((a,i)=>G.color[a]===0&&G.color[G.order[(i+nn-1)%nn]]===1);
 const O=G.order.slice(r0).concat(G.order.slice(0,r0));assert(O.slice(0,m).every(a=>G.color[a]===0)&&O.slice(m).every(a=>G.color[a]===1));
 const K=O.slice(0,m),R=O.slice(m),n=nn+m+2*(m-1),t=p+2*m-1;
 const Old=[],Knew=[],Lnew=[],Jnew=[],id=Array(nn).fill(-1);
 for(let i=0;i<m;i++){Knew[i]=Old.length;id[K[i]]=Old.length;Old.push(K[i]);Lnew[i]=Old.length;Old.push('L'+i);if(i<m-1){Jnew[i]=[Old.length,Old.length+1];Old.push('J'+i+'a','J'+i+'b');}}
 for(const a of R){id[a]=Old.length;Old.push(a);}
 assert.equal(Old.length,n);
 const W=[],rot=Array.from({length:n+2*t},()=>[]),H=new Set;
 const ph=a=>a<2*p?n+a:id[a-2*p];
 const lit=a=>a<2*p?2*n+a:2*id[a-2*p];
 for(let [a,b] of G.E)if(!(a<2*p&&b===(a^1)))W.push([lit(a),lit(b)]);
 const rawR=G.P.map(()=>[]);for(let[a,b] of G.E){rawR[a].push(b);rawR[b].push(a);}
 for(let a=0;a<G.P.length;a++){let P=G.P[a],rel=b=>[G.P[b][0]-P[0],G.P[b][1]-P[1]],arr=rawR[a].slice().sort((u,v)=>cmp(rel(u),rel(v)));
  if(a>=2*p){let b=O[(O.indexOf(a-2*p)+1)%nn]+2*p,v=rel(b);let j=arr.findIndex(u=>cmp(rel(u),v)>=0);if(j<0)j=0;arr=arr.slice(j).concat(arr.slice(0,j));}
  rot[ph(a)]=arr.map(ph);
 }
 for(let a=0;a<nn;a++)for(let b=a+1;b<nn;b++)if(G.H[a][b])H.add(key(id[a],id[b]));
 function add(q,A,B){let pos=2*n+2*q+1,neg=pos^1;
  for(let a of A)W.push([pos,2*a]);for(let b of B)W.push([neg,2*b]);
  for(let a of A)for(let b of B)H.add(key(a,b));return [n+2*q+1,n+2*q];}
 for(let i=0;i<m;i++){const[a,b]=add(p+i,[Knew[i]],[Lnew[i]]);rot[a]=[Knew[i],b];rot[b]=[a,Lnew[i]];rot[Knew[i]].unshift(a);rot[Lnew[i]]=[b];checks.privateLeaves++;}
 for(let i=0;i<m-1;i++){const[a,b]=add(p+m+i,[Knew[i],Knew[i+1]],Jnew[i]);
  // Physical corridor is between consecutive old anchors.
  rot[a]=[Knew[i+1],Knew[i],b];rot[b]=[a,...Jnew[i]];
  rot[Knew[i]].splice(1,0,a);rot[Knew[i+1]].push(a);for(let v of Jnew[i])rot[v]=[b];checks.shortGapRoots+=2;
 }
 // Every retained grid cell is a distinct unordered source-anchor pair.
 const seen=new Set,origK=new Set(K);for(let i=1;i<=k;i++)for(let j=1;j<=k;j++)if(i+j>=k+1){
  assert(origK.has(G.L[i])&&origK.has(G.T[j])&&G.L[i]!==G.T[j]);const h=key(id[G.L[i]],id[G.T[j]]);assert(!seen.has(h));seen.add(h);}
 assert.equal(seen.size,m*(m-1)/2);checks.anchorPairs+=seen.size;
 const P=project(n,t,W);assert(eq(P.E,H));checks.allPairs+=n*(n-1)/2;
 assert.equal(n+2*t,rot.length);const X=sphere(n,t,W,rot);checks.physicalEdges+=X.physicalEdges;
 assert.equal(t,m*(m-1)/2+2*m-1);
 small={n,t,W,rot,H};
}
for(let m=3;m<=12;m++)for(let E of[0,2,5])linearStock(m,E);
console.log(JSON.stringify({mstats,checks,gridStats:stats}));

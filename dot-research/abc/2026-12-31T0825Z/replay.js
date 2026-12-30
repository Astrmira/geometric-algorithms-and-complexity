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
 return {m,s,t,n,p,k:n,frame:fr,L,T,R,B,H,old,order,rank};
}

const rows=[];for(let k=2;k<=20;k++){const X=stock(k,k-1,0,k<=12,false),M=k+1,P=k*(k+1)/2;assert.equal(X.n,3*k+1);assert.equal(X.p,P);const match=[];for(let i=1;i<=k;i++)match.push([X.L[i],X.R[i]]);match.push([X.T[k],X.B[k]]);
 assert.equal(new Set(match.flat()).size,2*M);assert(match.every(([a,b])=>X.H[a][b]));rows.push({grid:k,cover:M,old:X.n,paid:X.p,matching:match.length});
}
console.log(JSON.stringify({rows,stats}));

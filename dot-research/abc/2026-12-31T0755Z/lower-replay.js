'use strict';
// Standalone exact combinatorial controls; execute with node.
const ok=(x,m)=>{if(!x)throw Error(m)};
const key=(a,b)=>a<b?a+','+b:b+','+a;
const Eset=E=>new Set(E.map(e=>key(...e)));
const eq=(A,B)=>A.size===B.size&&[...A].every(x=>B.has(x));
const pc=x=>{x=x>>>0;x-=x>>>1&0x55555555;x=(x&0x33333333)+(x>>>2&0x33333333);return ((x+(x>>>4)&0x0f0f0f0f)*0x01010101)>>>24};
const between=(a,b,c,n)=>{const d=(b-a+n)%n,e=(c-a+n)%n;return 0<d&&d<e};
function crosses(e,f,n){const [a,b]=e,[c,d]=f;return new Set([...e,...f]).size===4&&between(a,c,b,n)!==between(a,d,b,n)}
const dist=(a,b,n)=>(b-a+n)%n;
const canonical=(m,n)=>{const full=(1<<n)-1;let best=m;for(let b of[m,full^m])for(let r=0;r<2;r++){if(r){let x=0;for(let j=0;j<n;j++)if(b&(1<<j))x|=1<<(n-1-j);b=x}for(let i=0;i<n;i++){best=Math.min(best,b);b=((b<<1)&full)|(b>>(n-1))}}return best===m};
function ctx(n,colors){
 const A=[],B=[];for(let i=0;i<n;i++)((1<<i)&colors?A:B).push(i);
 const E=[];for(const a of A)for(const b of B)E.push([a,b]);
 const idx=new Map(E.map((e,i)=>[key(...e),i])),cross=[],squares=[];
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(crosses(E[i],E[j],n)){
  const[a,b]=E[i],[c,d]=E[j],v=idx.get(key(a,d)),w=idx.get(key(c,b));
  cross.push({i,j,need:[v,w],m:(1<<i)|(1<<j),s:(1<<v)|(1<<w)});
 }
 for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)for(let k=0;k<B.length;k++)for(let l=k+1;l<B.length;l++){
  const ids=[[A[i],B[k]],[A[i],B[l]],[A[j],B[k]],[A[j],B[l]]].map(e=>idx.get(key(...e)));
  squares.push({ids,mask:ids.reduce((m,i)=>m|(1<<i),0)});
 }
 return{n,colors,A,B,E,idx,cross,squares};
}
function isclosed(C,m){return C.cross.every(x=>(m&x.m)!==x.m||(m&x.s)===x.s)}
function cover(n,F){
 let best=n+1,mask=0;
 for(let m=0;m<1<<n;m++)if(pc(m)<best&&F.every(([a,b])=>m&(1<<a)||m&(1<<b))){best=pc(m);mask=m}
 return{best,mask};
}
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
function testWide(C,H,W,t){
 const n=C.n,N=2*(n+t),g=Array.from({length:N},()=>[]);
 for(const[a,b]of W){g[a].push(b^1);g[b].push(a^1)}
 for(let a=0;a<n;a++){
  const Q=[2*a],V=new Uint8Array(N);V[2*a]=1;
  for(let k=0;k<Q.length;k++)for(const l of g[Q[k]])if(!V[l]){V[l]=1;Q.push(l)}
  if(V[2*a+1])return 1;
  for(let b=a+1;b<n;b++){const e=C.idx.get(key(a,b));if(V[2*b+1]){if(!H[e])return 2;}else ok(!H[e],'original demand lost')}
 }
 return 0;
}


const Grid=(()=>{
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
 const neigh=H.map(r=>r.map(Number).join(''));assert.equal(new Set(neigh).size,n);stats.oldNeighborhoodChecks+=n;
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
 return {m,s,t,n,p,k:n,frame:fr,P,E,old,H,order,rank};
}

return{stock,stats};})();

function leafExpand(r){
 const G=Grid.stock(2*r,r,r,true,false),{n,p,P,E,old,H,rank,order}=G,newN=3*n,newT=p+n,W=[],R=Array.from({length:newN+2*newT},()=>[]);
 function phy(x){return x<2*p?newN+x:3*rank[x-2*p];}function lit(x){return x<2*p?2*newN+x:6*rank[x-2*p];}
 const adj=Array.from({length:P.length},()=>[]);for(let[a,b]of E){adj[a].push(b);adj[b].push(a);if(!(a<2*p&&b<2*p&&(a>>1)===(b>>1)))W.push([lit(a),lit(b)]);}
 function vec(x,y){return[P[y][0]-P[x][0],P[y][1]-P[x][1]];}function cmp(o,v,w){const C=(a,b)=>a[0]*b[1]-a[1]*b[0],D=(a,b)=>a[0]*b[0]+a[1]*b[1],half=x=>C(o,x)>0||C(o,x)===0&&D(o,x)>=0?0:1;return half(v)-half(w)||-Math.sign(C(v,w));}
 for(let x=0;x<P.length;x++){let o=x<2*p?[1,0]:vec(x,2*p+order[(rank[x-2*p]+1)%n]);R[phy(x)]=adj[x].slice().sort((a,b)=>cmp(o,vec(x,a),vec(x,b))).map(phy);}
 for(let j=0;j<n;j++){
  let x=3*j,z=2*(newN+p+j),zp=phys(newN,z),zn=phys(newN,z^1);
  W.push([2*x,z],[2*(x+1),z^1],[2*(x+2),z^1]);
  R[x]=[zp,...R[x]];R[x+1]=[zn];R[x+2]=[zn];R[zp]=[x,zn];R[zn]=[zp,x+1,x+2];
 }
 const V=[],A=[],ix=new Map;for(let i=0;i<newN;i++)for(let j=i+1;j<newN;j++){let h=i%3===0&&j%3===0?H[order[i/3]][order[j/3]]:i%3===0&&(j===i+1||j===i+2);ix.set(key(i,j),V.length);V.push([i,j]);A.push(+!!h);}
 const C={n:newN,E:V,idx:ix};ok(testWide(C,A,W,newT)===0,'expanded literal');let Q=sphere(newN,newT,W,R);
 ok(Array.from({length:n},(_,i)=>A[ix.get(key(3*i,3*i+1))]&&A[ix.get(key(3*i,3*i+2))]).every(Boolean),'private leaves');
 return{r,cover:n,newOld:newN,oldGridPaid:p,expandedPaid:newT,physicalEdges:Q.physicalEdges,faces:Q.faces,oldDemand:A.reduce((a,b)=>a+b,0)};
}
console.log(JSON.stringify([1,2,3,4,5,6].map(leafExpand)));

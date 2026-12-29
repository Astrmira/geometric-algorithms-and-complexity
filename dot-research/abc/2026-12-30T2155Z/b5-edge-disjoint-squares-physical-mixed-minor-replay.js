'use strict';
const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
const pc=x=>{let n=0;while(x){n++;x&=x-1}return n};
const idx=x=>31-Math.clz32(x), key=(a,b)=>a<b?a+','+b:b+','+a;
const list=(mask,n)=>Array.from({length:n},(_,i)=>i).filter(i=>mask&(1<<i));
function fromEdges(n,E){const H=Array.from({length:n},()=>new Set);for(const[a,b]of E){assert(a!==b,'loop');H[a].add(b);H[b].add(a)}return H}
function allSquares(H){
 const n=H.length,bank=new Map,counts=new Map;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){
  const N=[...H[a]].filter(c=>H[b].has(c));
  for(let i=0;i<N.length;i++)for(let j=i+1;j<N.length;j++){
   const c=N[i],d=N[j],e=[key(a,c),key(a,d),key(b,c),key(b,d)].sort(),k=e.join(';');
   if(!bank.has(k)){bank.set(k,{U:[a,b],V:[c,d],E:e});for(const edge of e)counts.set(edge,(counts.get(edge)||0)+1)}
  }
 }
 return{bank,counts,valid:[...counts.values()].every(c=>c===1)};
}
function squareKey(U,V){return U.flatMap(a=>V.map(b=>key(a,b))).sort().join(';')}
function physicalOf(n,l){return l<2*n?l>>1:n+l-2*n}
function project(n,t,w){
 const N=2*(n+t),g=Array.from({length:N},()=>[]);
 for(const[a,b]of w){g[a].push(b^1);g[b].push(a^1)}
 const pred=[],A=new Int32Array(N),E=[];
 for(let a=0;a<n;a++){
  const P=new Int16Array(N).fill(-1),Q=[2*a];P[2*a]=2*a;
  for(let k=0;k<Q.length;k++){const u=Q[k];A[u]|=1<<a;for(const v of g[u])if(P[v]<0){P[v]=u;Q.push(v)}}
  if(P[2*a+1]>=0)return null;pred.push(P);
  for(let b=a+1;b<n;b++)if(P[2*b+1]>=0)E.push([a,b]);
 }
 for(const[a,b]of E)assert(pred[b][2*a+1]>=0,'asymmetry');
 return{A,E,pred,g,H:fromEdges(n,E)};
}
function path(P,a,target){
 const p=[];for(let u=target;;u=P.pred[a][u]){assert(u>=0,'route absent');p.push(u);if(u===2*a)break}return p.reverse();
}
function cover(n,E){let best=-1,b=Infinity;for(let M=0;M<1<<n;M++)if(pc(M)<b&&E.every(([a,b])=>(M&(1<<a))||(M&(1<<b)))){b=pc(M);best=M}return{best,b}}
function stats(){return {inventories:0,self:0,valid:0,overlapSquares:0,eligible:0,oneSquares:0,multipleSquares:0,squareTypes:0,S1:0,S2:0,nonstarCoords:0,starCoords:0,neutralCoords:0,spokes:0,residualRoutes:0,physicalWiresChecked:0,minorVertices:0,minorEdges:0,coverLower:0,sharedOldSquarePairs:0}}
function test(n,t,w,R,expected=null){
 R.inventories++;const P=project(n,t,w);if(!P){R.self++;assert(!expected,'unexpected self reach');return null}
 R.valid++;if(expected)assert(P.E.map(e=>key(...e)).sort().join(';')===expected.map(e=>key(...e)).sort().join(';'),'wrong exact demand');
 const {A,E,H}=P,Q=allSquares(H);if(!Q.valid){R.overlapSquares++;return null}
 R.eligible++;if(Q.bank.size===1)R.oneSquares++;if(Q.bank.size>1)R.multipleSquares++;R.squareTypes+=Q.bank.size;
 const roles=Array(t).fill(null),groups=new Map();
 for(let k=0;k<t;k++){
  const l=2*n+2*k,U=list(A[l],n),V=list(A[l^1],n);
  assert(!(A[l]&A[l^1]),'old self through pair');
  if(!U.length||!V.length)continue;
  if(U.length===1&&V.length===1){roles[k]={kind:'neutral',edge:key(U[0],V[0])};R.neutralCoords++}
  else if(U.length===1||V.length===1){roles[k]={kind:'star',c:U.length===1?U[0]:V[0]};R.starCoords++}
  else{
   assert(U.length===2&&V.length===2,'nonstar not K2,2');
   const s=squareKey(U,V);assert(Q.bank.has(s),'bank not actual demand square');
   roles[k]={kind:'square',s,U,V};if(!groups.has(s))groups.set(s,[]);groups.get(s).push(k);R.nonstarCoords++;
  }
 }
 const contracted=new Int16Array(n+2*t);for(let i=0;i<n+2*t;i++)contracted[i]=i;
 const C=new Int16Array(n+2*t).fill(-1);for(let i=0;i<n;i++)C[i]=i;
 const groupInfo=new Map;let labels=n,cost=0;
 for(const[s,K]of groups){
  const k=K[0];
  if(K.length===1){
   const a=labels++,b=labels++;C[n+2*k+1]=a;C[n+2*k]=b;groupInfo.set(s,{k,one:true,U:a,V:b});R.S1++;cost++;
  }else{
   const a=labels++;for(const j of K){contracted[n+2*j+1]=n+2*j;C[n+2*j]=a}
   groupInfo.set(s,{k,one:false,U:a,V:a});R.S2++;cost+=2;
  }
 }
 for(let k=0;k<t;k++){
  if(roles[k]?.kind==='square')continue;
  contracted[n+2*k+1]=n+2*k;
  if(roles[k]?.kind==='star')C[n+2*k]=roles[k].c;
 }
 const physical=new Set, direct=new Set;
 for(const[a,b]of w){physical.add(key(contracted[physicalOf(n,a)],contracted[physicalOf(n,b)]));if(a<2*n&&b<2*n)direct.add(key(a>>1,b>>1))}
 for(let k=0;k<t;k++)if(contracted[n+2*k]!==contracted[n+2*k+1])physical.add(key(n+2*k,n+2*k+1));
 const removed=new Set, spokeOldCounts=new Int16Array(n);
 for(const[s,info]of groupInfo){
  const role=roles[info.k];for(const e of Q.bank.get(s).E)removed.add(e);
  for(const a of [...role.U,...role.V])spokeOldCounts[a]++;
 }
 for(const c of spokeOldCounts)R.sharedOldSquarePairs+=c*(c-1)/2;
 const residual=E.filter(e=>!removed.has(key(...e))),F=residual.filter(e=>!direct.has(key(...e)));
 const {b}=cover(n,F);R.coverLower+=b;assert(cost+b<=t,'mixed-cover lower fails');
 // Explicit branch labels in the partially matched-contracted physical graph.
 const used=new Set(Array.from({length:n},(_,i)=>i)), same=Array.from({length:n+2*t},()=>new Set), joins=new Set,expectedJoins=new Set;
 function linkRoute(a,target,Pv,expectedEnd){
  let changes=0;for(let k=1;k<Pv.length;k++){
   const u=Pv[k-1],v=Pv[k];assert(physical.has(key(u,v)),'missing actual route wire');R.physicalWiresChecked++;
   assert(C[u]>=0&&C[v]>=0,'unassigned branch label');
   if(C[u]===C[v]){same[u].add(v);same[v].add(u)}
   else{assert(C[u]===a&&C[v]===expectedEnd,'route label reversal');changes++;joins.add(key(C[u],C[v]))}
  }
  assert(changes===1,'not a unique crossing');
  expectedJoins.add(key(a,expectedEnd));for(const u of Pv)used.add(u);
 }
 for(const[a,b]of residual){
  const p=path(P,a,2*b+1),pv=p.map(l=>contracted[physicalOf(n,l)]);assert(new Set(pv).size===pv.length,'repeated paid vertex');
  for(let k=1;k+1<p.length;k++){
   const r=roles[(p[k]-2*n)>>1],v=pv[k];
   assert(r&&r.kind!=='square','residual traversed square coordinate');
   if(r.kind==='neutral'){assert(r.edge===key(a,b),'neutral multiple edges');if(C[v]<0)C[v]=a;else assert(C[v]===a,'neutral label collision')}
   assert(C[v]===a||C[v]===b,'foreign old branch');
  }
  linkRoute(a,b,pv,b);R.residualRoutes++;
 }
 const hubRoots=new Map;
 for(const[s,I]of groupInfo){
  const k=I.k,r=roles[k];
  if(I.one){
   const u=n+2*k+1,v=n+2*k;assert(physical.has(key(u,v)),'missing retained M');joins.add(key(I.U,I.V));expectedJoins.add(key(I.U,I.V));used.add(u);used.add(v);hubRoots.set(I.U,u);hubRoots.set(I.V,v);
  }else hubRoots.set(I.U,n+2*k);
  for(const [group,sign,end] of [[r.U,0,I.U],[r.V,1,I.V]])for(const a of group){
   const target=2*n+2*k+sign,p=path(P,a,target),pv=p.map(l=>contracted[physicalOf(n,l)]);
   if(I.one)pv[pv.length-1]=physicalOf(n,target^1);
   assert(new Set(pv).size===pv.length,'spoke repeated actual coordinate');
   for(let j=1;j+1<p.length;j++){
    const l=p[j],role=roles[(l-2*n)>>1];
    assert(role&&role.kind!=='neutral','neutral/empty on spoke');
    if(role.kind==='square'){assert(role.s===s&&!I.one,'foreign/internal singleton square');assert(C[pv[j]]===end,'wrong hub label')}
    else assert(C[pv[j]]===a,'wrong old center on spoke');
   }
   linkRoute(a,target,pv,end);R.spokes++;
  }
 }
 for(let a=0;a<labels;a++){
  const root=a<n?a:hubRoots.get(a);assert(root!==undefined,'label root missing');const seen=new Set([root]),q=[root];
  for(let k=0;k<q.length;k++)for(const v of same[q[k]])if(!seen.has(v)){assert(C[v]===a,'branch overlap');seen.add(v);q.push(v)}
  for(const v of used)if(C[v]===a)assert(seen.has(v),'minor branch disconnected');
 }
 assert(joins.size===expectedJoins.size&&[...joins].every(e=>expectedJoins.has(e)),'mixed graph edge mismatch');
 const predicted=residual.length+[...groupInfo.values()].reduce((s,g)=>s+(g.one?5:4),0);
 assert(joins.size===predicted,'missing mixed edge');
 R.minorVertices+=used.size;R.minorEdges+=joins.size;
 return{Q,P,roles,groups,cost,b};
}
function inventory(n,t,d){
 const W=[];if(d)for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)W.push([2*a,2*b]);
 for(let a=0;a<n;a++)for(let k=0;k<2*t;k++)W.push([2*a,2*n+k]);
 for(let a=0;a<t;a++)for(let b=a+1;b<t;b++)for(let p=0;p<2;p++)for(let q=0;q<2;q++)W.push([2*n+2*a+p,2*n+2*b+q]);
 return W;
}
function exhaustive(n,t,d){
 const R=stats(),W=inventory(n,t,d);for(let mask=0;mask<2**W.length;mask++){const w=[];for(let k=0;k<W.length;k++)if(mask&(1<<k))w.push(W[k]);test(n,t,w,R)}return{n,t,d,width:W.length,...R};
}
function random(){
 let seed=0x2468ace1;const u=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};
 const out=[];for(let t=3;t<=7;t++){const n=t+2,R=stats();for(let k=0;k<3000;k++){const W=inventory(n,t,k%2===0),w=W.filter(([a,b])=>u()<(a<2*n&&b<2*n?.06:.12));test(n,t,w,R)}out.push({n,t,...R})}return out;
}
function wiresWithCover(n,E,removed,D,parts,C){
 const w=[],lit=Array.from({length:n},(_,i)=>2*i);let t=0;
 for(const a of C){lit[a]=2*n+2*t++;w.push([2*a,lit[a]^1])}
 for(const e of E)if(!removed.has(key(...e)))w.push(e.map(a=>lit[a]));
 let sq=0;
 for(const {U,V,two}of parts){
  const h=2*n+2*t;t+=two?2:1;
  if(two){w.push([h,h+3],[h+2,h+1]);w.push([lit[U[0]],h+1],[lit[V[0]],h],[lit[U[1]],h+3],[lit[V[1]],h+2])}
  else{for(const u of U)w.push([lit[u],h+1]);for(const v of V)w.push([lit[v],h])}
  sq++;
 }
 for(const[a,b]of w)if(a<2*n&&b<2*n)assert(D.has(key(a>>1,b>>1)),'unpermitted direct old wire');
 return{w,t,lit};
}
function geometry(n,t,w,pts){
 assert(pts.length===n+2*t,'missing real pole coordinates');
 assert(new Set(pts.map(p=>p.join(','))).size===pts.length,'coincident actual poles');
 const E=w.map(([u,v])=>[physicalOf(n,u),physicalOf(n,v)]);
 for(let k=0;k<t;k++)E.push([n+2*k,n+2*k+1]);
 const orient=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
 const dot=(a,b,c)=>(b[0]-a[0])*(c[0]-a[0])+(b[1]-a[1])*(c[1]-a[1]);
 const between=(a,b,c)=>orient(a,b,c)===0&&dot(c,a,b)<=0;
 let checks=0;
 for(let a=0;a<E.length;a++)for(let b=a+1;b<E.length;b++){
  const e=E[a],f=E[b],shared=e.filter(x=>f.includes(x));checks++;
  assert(shared.length<2,'duplicate physical edge');
  if(shared.length){const s=shared[0],u=e.find(x=>x!==s),v=f.find(x=>x!==s);assert(orient(pts[s],pts[u],pts[v])!==0||dot(pts[s],pts[u],pts[v])<=0,'shared-end overlap');continue}
  const [p,q]=e.map(i=>pts[i]),[r,s]=f.map(i=>pts[i]),A=orient(p,q,r),B=orient(p,q,s),C=orient(r,s,p),D=orient(r,s,q);
  assert(!(between(p,q,r)||between(p,q,s)||between(r,s,p)||between(r,s,q)||((A>0)!==(B>0)&&A&&B&&(C>0)!==(D>0)&&C&&D)),'physical crossing');
 }
 return{physicalVertices:pts.length,physicalEdges:E.length,segmentPairChecks:checks};
}
function Aexample(){
 const n=11,U=[0,1],V=[3,4],square=U.flatMap(a=>V.map(b=>[a,b])),base=[[0,5],[1,5],[2,3],[2,4],[2,5]],rest=[],old=[[-4000,0],[-1000,0],[2000,-2000],[1000,0],[4000,0],[-2000,-2000]];
 for(let k=0;k<base.length;k++){const[a,b]=base[k],d=6+k;rest.push([a,d],[d,b]);old.push([(old[a][0]+old[b][0])/2,(old[a][1]+old[b][1])/2])}
 const E=[...square,...rest],remove=new Set(square.map(e=>key(...e))),D=new Set(rest.map(e=>key(...e)));
 const Q=allSquares(fromEdges(n,E));assert(Q.valid&&Q.bank.size===1,'A square condition');
 // All required nonplanarity: contract each new subdivider into one original endpoint of original K3,3.
 const maps=Array.from({length:n},(_,i)=>i);for(let k=0;k<base.length;k++)maps[6+k]=base[k][0];
 const minor=new Set;for(const[a,b]of E)if(maps[a]!==maps[b])minor.add(key(maps[a],maps[b]));
 assert(minor.size===9&&[0,1,2].every(a=>[3,4,5].every(b=>minor.has(key(a,b)))),'A K3,3 minor');
 const R=stats(),part=[{U,V,two:false}],a=wiresWithCover(n,E,remove,D,part,[]),pts=[...old,[2000,2000],[-2000,2000]];
 assert(a.t===1&&test(n,a.t,a.w,R,E),'A one-pair projection');const draw1=geometry(n,a.t,a.w,pts);
 const coverSet=[6,7,8,9,10];assert(cover(n,rest).b===5,'A residual cover wrong');
 const b=wiresWithCover(n,E,remove,new Set,part,coverSet),pts2=old.map(p=>[...p]);
 for(let k=0;k<base.length;k++){
  const[a,b]=base[k],d=6+k,p=old[d],dx=old[b][0]-old[a][0],dy=old[b][1]-old[a][1],g=Math.max(Math.abs(dx),Math.abs(dy));
  const off=[Math.round(-dy/g*4),Math.round(dx/g*4)];pts2[d]=[p[0]+2*off[0],p[1]+2*off[1]];pts2.push(p,[p[0]+off[0],p[1]+off[1]]);
 }
 pts2.push([2000,2000],[-2000,2000]);assert(b.t===6&&test(n,b.t,b.w,R,E),'A all-forbidden projection');
 const draw6=geometry(n,b.t,b.w,pts2);
 return {n,demandEdges:E.length,C4:Q.bank.size,nonplanarMinor:[...minor].sort(),Dopt:a.t,noDirectOpt:b.t,draw1,draw6,minorReplay:R};
}
function Bexample(){
 const n=16,U=[0,2],V=[1,3],old=[[-4000,-4000],[4000,-4000],[4000,4000],[-4000,4000]],square=[[0,1],[1,2],[2,3],[3,0]],rest=[];
 for(let k=0;k<4;k++){
  let prev=k;const j=(k+1)%4;
  for(let h=1;h<4;h++){const p=old.length;old.push([old[k][0]+(old[j][0]-old[k][0])*h/4,old[k][1]+(old[j][1]-old[k][1])*h/4]);rest.push([prev,p]);prev=p}
  rest.push([prev,j])
 }
 const E=[...square,...rest],D=new Set(rest.map(e=>key(...e))),removed=new Set(square.map(e=>key(...e)));
 const Q=allSquares(fromEdges(n,E));assert(Q.valid&&Q.bank.size===1,'B square condition');
 // Contract perimeter path internals to one endpoint. Split poles are 4,5 in quotient.
 const quotient=new Set(square.map(e=>key(...e)));for(const a of U)quotient.add(key(a,4));for(const b of V)quotient.add(key(b,5));quotient.add(key(4,5));
 assert(quotient.size===9&&[0,2,5].every(a=>[1,3,4].every(b=>quotient.has(key(a,b)))),'B split is not K3,3');
 const {t,w}=wiresWithCover(n,E,removed,D,[{U,V,two:true}],[]);
 const pts=[...old,[1000,-1000],[-1000,-1000],[-1000,1000],[1000,1000]],R=stats();
 assert(t===2&&test(n,t,w,R,E),'B alternating projection');const draw=geometry(n,t,w,pts);
 assert(cover(n,square).b===2,'B restore cover not two');
 return{n,demandEdges:E.length,C4:Q.bank.size,splitNonplanarMinor:[...quotient].sort(),actualPairs:t,restoreCost:2,draw,minorReplay:R};
}
function sharedExample(){
 const n=11,U1=[0,1],V1=[2,3],U2=[0,4],V2=[5,6],s1=U1.flatMap(a=>V1.map(b=>[a,b])),s2=U2.flatMap(a=>V2.map(b=>[a,b])),rest=[[0,7],[0,8],[2,9],[4,10]],E=[...s1,...s2,...rest],removed=new Set([...s1,...s2].map(e=>key(...e)));
 const {t,w}=wiresWithCover(n,E,removed,new Set,[{U:U1,V:V1,two:false},{U:U2,V:V2,two:true}],[0,2,4]),R=stats();
 const result=test(n,t,w,R,E);assert(result&&result.Q.bank.size===2&&R.S1===1&&R.S2===1&&R.sharedOldSquarePairs===1,'shared square control failed');
 return{n,t,R};
}
function cyclicControl(){
 const old=[[-4000,-4000],[4000,-4000],[4000,4000],[-4000,4000]],n=4,out=[];
 for(let mask=0;mask<16;mask++)if(pc(mask)===2){
  const U=list(mask,4),V=list(15^mask,4),E=U.flatMap(a=>V.map(b=>[a,b])),removed=new Set(E.map(e=>key(...e))),alt=(U[0]+2)%4===U[1],R=stats();
  const {t,w}=wiresWithCover(n,E,removed,new Set,[{U,V,two:alt}],[]);
  let hidden;
  if(!alt){
   const mid=G=>[(old[G[0]][0]+old[G[1]][0])/8,(old[G[0]][1]+old[G[1]][1])/8];
   hidden=[mid(V),mid(U)]
  }else{
   // Two matching edges pairing U[0] with V[0], and U[1] with V[1] (opposite sides of the inner square).
   hidden=[old[V[0]].map(x=>x/4),old[U[0]].map(x=>x/4),old[V[1]].map(x=>x/4),old[U[1]].map(x=>x/4)]
  }
  assert(test(n,t,w,R,E),'rotation projection');const draw=geometry(n,t,w,[...old,...hidden]);
  out.push({U,V,alt,t,draw})
 }
 return out;
}
function run(){return{exhaustive:[exhaustive(4,1,true),exhaustive(4,2,false)],random:random(),nonplanarSwitch:Aexample(),alternatingHub:Bexample(),shared:sharedExample(),cyclic:cyclicControl()}}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));

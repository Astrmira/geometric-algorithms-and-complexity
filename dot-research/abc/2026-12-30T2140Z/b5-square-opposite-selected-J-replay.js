'use strict';
const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
const pop=x=>{let n=0;while(x){n++;x&=x-1}return n};
const bitIndex=x=>31-Math.clz32(x);
const key=(a,b)=>a<b?a+','+b:b+','+a;
const pairKey=e=>key(...e);
function project(n,t,w){
 const N=2*(n+t),adj=new Int32Array(N),R=new Int32Array(N);
 assert(N<31,'test bitset range');
 for(const[a,b]of w){adj[a]|=1<<(b^1);adj[b]|=1<<(a^1)}
 for(let a=0;a<N;a++)R[a]=adj[a]|(1<<a);
 for(let k=0;k<N;k++)for(let a=0;a<N;a++)if(R[a]&(1<<k))R[a]|=R[k];
 const H=Array.from({length:n},()=>new Set),A=new Int32Array(N);
 for(let a=0;a<n;a++){
  if(R[2*a]&(1<<(2*a+1)))return null;
  for(let b=0;b<N;b++)if(R[2*a]&(1<<b))A[b]|=1<<a;
  for(let b=0;b<n;b++)if(R[2*a]&(1<<(2*b+1)))H[a].add(b);
 }
 const E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){assert(H[a].has(b)===H[b].has(a),'asymmetry');if(H[a].has(b))E.push([a,b])}
 return {N,adj,H,A,E,R};
}
function opposite(H,e,f){
 const [a,b]=e,[c,d]=f;
 if(new Set([a,b,c,d]).size<4)return false;
 return (H[a].has(c)&&H[b].has(d))||(H[a].has(d)&&H[b].has(c));
}
function admissible(H,J){for(let a=0;a<J.length;a++)for(let b=0;b<a;b++)if(opposite(H,J[a],J[b]))return false;return true}
function choices(H,E){
 const all=E.filter(e=>!E.some(f=>opposite(H,e,f))); // square-free core
 const greedy=E=>{const J=[];for(const e of E)if(J.every(f=>!opposite(H,e,f)))J.push(e);return J};
 const C=[all,greedy(E),greedy([...E].reverse()),greedy([...E].sort((e,f)=>(H[e[0]].size+H[e[1]].size)-(H[f[0]].size+H[f[1]].size)))];
 const map=new Map;for(const J of C)map.set(J.map(pairKey).sort().join(';'),J);
 return [...map.values()];
}
function minor(n,t,w,P,J,S){
 const {N,adj,H,A,E,R}=P;assert(admissible(H,J),'forbidden J opposite pair');
 S.checkedJ++;if(J.length)S.nonemptyJ++;
 if(!admissible(H,E))S.checkedJInsideSquareH++;
 if(J.some(e=>E.some(f=>opposite(H,e,f))))S.checkedJUsingSquareEdge++;
 const C=new Int16Array(n+t).fill(-1),neutral=new Map,cover=new Set,physical=new Set;
 for(let i=0;i<n;i++)C[i]=i;
 for(const[a,b]of w)physical.add(key(a>>1,b>>1));
 for(let k=0;k<t;k++){
  const u=2*n+2*k,v=u+1,U=A[u],V=A[v];
  assert((U&V)===0,'self sign overlap');
  const bank=J.filter(([a,b])=>((U&(1<<a))&&(V&(1<<b)))||((V&(1<<a))&&(U&(1<<b))));
  if(!bank.length)continue;
  let m=(1<<n)-1;for(const[a,b]of bank)m&=(1<<a)|(1<<b);
  if(bank.length>1){assert(pop(m)===1,'selected bank not a star');C[n+k]=bitIndex(m);S.centeredBanks++;cover.add(C[n+k])}
  else{neutral.set(n+k,pairKey(bank[0]));cover.add(bank[0][0]);S.neutralBanks++}
 }
 assert(cover.size<=t,'too many cover labels');
 for(const[a,b]of J)if(!physical.has(key(a,b)))assert(cover.has(a)||cover.has(b),'unpaid selected edge not star-covered');
 const forest=Array.from({length:n+t},()=>new Set), used=new Set(Array.from({length:n},(_,i)=>i)), joins=new Set;
 for(const[a,b]of J){
  const target=2*b+1,source=2*a;
  // Independently reconstruct a shortest route via backwards distances.
  const dist=new Int16Array(N).fill(-1),Q=[target];dist[target]=0;
  for(let k=0;k<Q.length;k++)for(let u=0;u<N;u++)if(dist[u]<0&&(adj[u]&(1<<Q[k]))){dist[u]=dist[Q[k]]+1;Q.push(u)}
  assert(dist[source]>=1,'selected route missing');
  const path=[source];let u=source;
  while(u!==target){let v=-1;for(let j=N-1;j>=0;j--)if((adj[u]&(1<<j))&&dist[j]===dist[u]-1){v=j;break}assert(v>=0,'broken backwards route');path.push(v);u=v}
  const pv=path.map(u=>u>>1);assert(new Set(pv).size===pv.length,'literal route repeated paid pair');S.routes++;
  for(let k=1;k+1<path.length;k++){
   const u=path[k],v=pv[k];assert(v>=n,'internal old terminal');
   if(neutral.has(v)){assert(neutral.get(v)===key(a,b),'neutral pair shared');if(C[v]<0)C[v]=a;else assert(C[v]===a,'neutral assigned twice')}
   assert(C[v]===a||C[v]===b,'foreign center');used.add(v);
  }
  let changes=0;
  for(let k=1;k<pv.length;k++){
   const u=pv[k-1],v=pv[k];assert(physical.has(key(u,v)),'route not in physical graph');
   const x=C[u],y=C[v];
   if(x===y){forest[u].add(v);forest[v].add(u)}
   else{assert(x===a&&y===b,'center reversal');changes++;joins.add(key(x,y))}
  }
  assert(changes===1,'route lacks unique physical crossing');
 }
 for(let a=0;a<n;a++){
  const seen=new Set([a]),Q=[a];
  for(let k=0;k<Q.length;k++)for(const v of forest[Q[k]])if(!seen.has(v)){assert(C[v]===a,'overlapping branch labels');seen.add(v);Q.push(v)}
  for(const v of used)if(C[v]===a)assert(seen.has(v),'disconnected real branch set');
 }
 assert(joins.size===J.length,'missing selected minor edge');
 S.minorVertices+=used.size;S.minorEdges+=J.length;
}
function stats(){return{inventories:0,valid:0,self:0,checkedJ:0,nonemptyJ:0,checkedJInsideSquareH:0,checkedJUsingSquareEdge:0,centeredBanks:0,neutralBanks:0,routes:0,minorVertices:0,minorEdges:0}}
function inventory(n,t,d){
 const W=[];if(d)for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)W.push([2*a,2*b]);
 for(let a=0;a<n;a++)for(let k=0;k<2*t;k++)W.push([2*a,2*n+k]);
 for(let a=0;a<t;a++)for(let b=a+1;b<t;b++)for(let p=0;p<2;p++)for(let q=0;q<2;q++)W.push([2*n+2*a+p,2*n+2*b+q]);
 return W;
}
function check(n,t,w,S){
 S.inventories++;const P=project(n,t,w);
 if(!P){S.self++;return}
 S.valid++;for(const J of choices(P.H,P.E))minor(n,t,w,P,J,S)
}
function exhaustive(n,t,d){
 const S=stats(),W=inventory(n,t,d);for(let mask=0;mask<2**W.length;mask++){
  const w=[];for(let k=0;k<W.length;k++)if(mask&(1<<k))w.push(W[k]);check(n,t,w,S)
 }
 return {n,t,d,width:W.length,...S}
}
function random(){
 let seed=0xcafef00d;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};
 const B=[];
 for(let t=3;t<=6;t++){
  const n=t+2,S=stats();
  for(let k=0;k<4000;k++){
   const W=inventory(n,t,k%3===0),w=W.filter(([a,b])=>rand()<(a<2*n&&b<2*n?.08:.13));check(n,t,w,S)
  }
  B.push({n,t,...S});
 }
 return B;
}
function fromEdges(n,E){const H=Array.from({length:n},()=>new Set);for(const[a,b]of E){H[a].add(b);H[b].add(a)}return H}
function upperPermission(){
 const out=[];
 for(let n=1;n<=6;n++){
  const E0=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E0.push([a,b]);
  const S=stats();let Hcount=0,Dcount=0,pairs=0,nontrivialD=0;
  for(let mask=0;mask<2**E0.length;mask++){
   const E=E0.filter((e,k)=>mask&(1<<k)),H=fromEdges(n,E);
   if(!admissible(H,E))continue;
   Hcount++;const full=(1<<E.length)-1;
   const configs=n<=5?Array.from({length:full+1},(_,i)=>i):[...new Set([0,full,full&0x55555555,full&0xaaaaaaaa,Math.floor((mask*0x9e3779b1)>>>0)&full])];
   for(const Dm of configs){
    const D=new Set(E.filter((e,k)=>Dm&(1<<k)).map(pairKey)),F=E.filter(e=>!D.has(pairKey(e)));
    let best=-1,b=Infinity;
    for(let M=0;M<1<<n;M++)if(pop(M)<b&&F.every(([a,b])=>(M&(1<<a))||(M&(1<<b)))){best=M;b=pop(M)}
    assert(best>=0,'vertex cover absent');
    let t=0;const L=Array.from({length:n},(_,i)=>2*i),w=[];
    for(let a=0;a<n;a++)if(best&(1<<a)){L[a]=2*n+2*t++;w.push([2*a,L[a]^1])}
    for(const[a,b]of E)w.push([L[a],L[b]]);
    assert(t===b,'wrong exact budget');
    for(const[u,v]of w)if(u<2*n&&v<2*n)assert(D.has(key(u>>1,v>>1)),'old-only outside allowed D');
    // Actual graph is H with an attached length-two tree at each covered replacement pole.
    const N=n+2*t, edges=w.map(([a,b])=>[a<2*n?a>>1:n+a-2*n,b<2*n?b>>1:n+b-2*n]);
    for(let k=0;k<t;k++)edges.push([n+2*k,n+2*k+1]);
    const deg=new Uint16Array(N);for(const[u,v]of edges){deg[u]++;deg[v]++}
    for(let a=0;a<n;a++)if(best&(1<<a)){assert(deg[a]===1,'original covered old not leaf');const z=n+L[a]-2*n;assert(deg[z+1]===2,'negative paid pole not middle of leaf path');assert(deg[z]===H[a].size+1,'transferred edge count incorrect')}
    assert(edges.length===E.length+2*t,'physical tree attachment edge count');
    const P=project(n,t,w);assert(P&&P.E.map(pairKey).join(';')===E.map(pairKey).join(';'),'exact old projection failed');
    S.inventories++;S.valid++;minor(n,t,w,P,E,S);Dcount++;pairs+=t;if(Dm>0&&Dm<full)nontrivialD++;
   }
  }
  out.push({n,Hcount,Dcount,nontrivialD,pairs,...S});
 }
 return out;
}
function squareWrappedSubdivision(){
 const E=[],n0=15;let d=6;
 for(let a=0;a<3;a++)for(let b=3;b<6;b++){E.push([a,d],[d,b]);d++}
 const J=E.map(e=>[...e]);let n=n0;
 for(const[a,b]of J){const x=n++,y=n++;E.push([a,x],[x,y],[y,b])}
 const H=fromEdges(n,E);assert(n===51&&E.length===72,'wrong wrapped inventory');
 assert(admissible(H,J),'J has opposite selected square edges');
 assert(E.every(e=>E.some(f=>opposite(H,e,f))),'clean edge remains');
 // Independent exact 4-cycle count by each pair of opposite vertices and their common neighbors.
 let double=0;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){const c=[...H[a]].filter(x=>H[b].has(x)).length;double+=c*(c-1)/2}
 assert(double===36,'wrapped cycle count differs');return {n,edges:E.length,selected:J.length,oldVertices:n0,fourCycles:double/2,cleanEdges:0,selectedMinor:'once-subdivided K3,3 plus isolated new vertices'}
}
function run(){return{exhaustive:[exhaustive(4,1,true),exhaustive(4,2,false)],random:random(),allowedD:upperPermission(),nonplanarWrapped:squareWrappedSubdivision()}}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));

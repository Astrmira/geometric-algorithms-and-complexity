'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)};
const bitCount=x=>{let r=0;while(x){x&=x-1;r++}return r};
const singleton=x=>31-Math.clz32(x);
const key=(i,j)=>i<j?i+','+j:j+','+i;
function c4free(h,n){
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(bitCount(h[i]&h[j])>=2)return false;
 return true;
}
function testNetwork(n,t,wires,R,expected){
 const N=2*(n+t), g=Array.from({length:N},()=>[]), pg=Array.from({length:n+t},()=>new Set());
 const p=l=>l>>1;
 let direct=0;
 for(const [u,v] of wires){
  g[u].push(v^1);g[v].push(u^1);pg[p(u)].add(p(v));pg[p(v)].add(p(u));
  if(u<2*n&&v<2*n)direct++;
 }
 const pred=[],A=new Uint32Array(N), h=new Uint32Array(n);
 for(let i=0;i<n;i++){
  const P=new Int16Array(N).fill(-1),Q=[2*i];P[2*i]=2*i;
  for(let k=0;k<Q.length;k++){const u=Q[k];A[u]|=1<<i;for(const v of g[u])if(P[v]<0){P[v]=u;Q.push(v)}}
  if(P[2*i+1]>=0){R.self++;return null}
  for(let j=0;j<n;j++)if(P[2*j+1]>=0)h[i]|=1<<j;
  pred.push(P);
 }
 R.valid++;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)assert(!!(h[i]&(1<<j))===!!(h[j]&(1<<i)),'asymmetric reach');
 if(expected)assert(h.every((x,i)=>x===expected[i]),'upper projection differs');
 if(!c4free(h,n)){R.c4++;return null}
 R.c4free++;
 const center=new Int16Array(n+t).fill(-1), neutral=new Map(), usedCenter=new Set();
 for(let u=0;u<n;u++)center[u]=u;
 for(let l=2*n;l<N;l+=2){
  const a=A[l],b=A[l+1];
  assert(!(a&b),'self reach via same pair');
  if(!a||!b)continue;
  const x=bitCount(a),y=bitCount(b);assert(x===1||y===1,'nonstar biclique');
  R.productivePairs++;
  if(x===1&&y===1)neutral.set(l>>1,key(singleton(a),singleton(b)));
  else{center[l>>1]=singleton(x===1?a:b);R.sharedStarPairs++}
  for(let i=0;i<n;i++)if(a&(1<<i))for(let j=0;j<n;j++)if(b&(1<<j)){
   assert(h[i]&(1<<j),'missing biclique edge');R.bicliqueEdges++
  }
  usedCenter.add(center[l>>1]>=0?center[l>>1]:singleton(a));
 }
 if(!direct)for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(h[i]&(1<<j))
  assert(usedCenter.has(i)||usedCenter.has(j),'star-center set is not cover');
 // Choose one shortest literal route per actual demanded unordered edge.
 const used=new Set(Array.from({length:n},(_,i)=>i)), routeEdges=[], crossing=new Set();
 let edgeCount=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(h[i]&(1<<j)){
  edgeCount++;R.routes++;
  const P=pred[i],lit=[];for(let v=2*j+1;;v=P[v]){assert(v>=0,'broken route');lit.push(v);if(v===2*i)break;}
  lit.reverse();
  const V=lit.map(p);
  assert(new Set(V).size===V.length,'coordinate revisited');
  let phase=0;
  for(let k=1;k+1<lit.length;k++){
   const l=lit[k],v=V[k];
   assert(v>=n,'intermediate old terminal');
   assert(A[l]&(1<<i),'source absent');assert(A[l^1]&(1<<j),'sink source absent');
   assert((A[lit[k-1]]&~A[l])===0,'predecessors not monotone');
   if(neutral.has(v)){
    assert(neutral.get(v)===key(i,j),'neutral pair shared across edges');
    // all neutral vertices are assigned to oriented source
    if(center[v]<0)center[v]=i;else assert(center[v]===i,'neutral label conflict');
    assert(phase<=1,'neutral after sink center');
    phase=1;R.neutralOccurrences++;
   }else if(center[v]===i){assert(phase===0,'source center after transition');R.sourceCenterOccurrences++}
   else{assert(center[v]===j,'foreign star center');phase=2;R.sinkCenterOccurrences++}
   used.add(v);
  }
  let changes=0;
  for(let k=1;k<V.length;k++){
   const u=V[k-1],v=V[k];assert(pg[u].has(v),'missing physical edge on literal route');
   routeEdges.push([u,v]);
   if(center[u]!==center[v]){assert(center[u]===i&&center[v]===j,'bad branch transition');changes++;crossing.add(key(i,j))}
  }
  assert(changes===1,'wrong number of branch transitions');
 }
 assert(crossing.size===edgeCount,'minor lost H edge');
 const sub=Array.from({length:n+t},()=>[]);
 for(const [u,v] of routeEdges)if(center[u]===center[v]){sub[u].push(v);sub[v].push(u)}
 const seen=new Set;
 for(let i=0;i<n;i++){
  const Q=[i];seen.add(i);for(let k=0;k<Q.length;k++)for(const v of sub[Q[k]])if(!seen.has(v)){seen.add(v);Q.push(v)}
 }
 assert([...used].every(v=>seen.has(v)),'branch set disconnected');
 assert(usedCenter.size<=t,'cover too large');
 R.checkedMinorVertices+=used.size;R.checkedMinorEdges+=edgeCount;return h;
}
function stats(){return {networks:0,self:0,valid:0,c4:0,c4free:0,productivePairs:0,sharedStarPairs:0,bicliqueEdges:0,routes:0,neutralOccurrences:0,sourceCenterOccurrences:0,sinkCenterOccurrences:0,checkedMinorVertices:0,checkedMinorEdges:0}}
function inventory(n,t,allowDirect){
 const W=[];if(allowDirect)for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)W.push([2*i,2*j]);
 for(let i=0;i<n;i++)for(let j=0;j<t;j++)for(let s=0;s<2;s++)W.push([2*i,2*n+2*j+s]);
 for(let i=0;i<t;i++)for(let j=i+1;j<t;j++)for(let s=0;s<2;s++)for(let r=0;r<2;r++)W.push([2*n+2*i+s,2*n+2*j+r]);
 return W;
}
function exhaustive(n,t,direct){
 const R=stats(),W=inventory(n,t,direct);
 for(let mask=0;mask<2**W.length;mask++){const w=[];for(let k=0;k<W.length;k++)if(mask&(1<<k))w.push(W[k]);R.networks++;testNetwork(n,t,w,R)}
 return {n,t,direct,nw:W.length,...R};
}
function upper(n,h){
 let best=0,b=Infinity;
 for(let mask=0;mask<1<<n;mask++){
  const c=bitCount(mask);if(c>=b)continue;let ok=true;
  for(let i=0;i<n;i++)if(!(mask&(1<<i))&&(h[i]&~mask)){ok=false;break}
  if(ok){b=c;best=mask}
 }
 const lit=Array.from({length:n},(_,i)=>2*i);let t=0,w=[];
 for(let i=0;i<n;i++)if(best&(1<<i)){lit[i]=2*n+2*t++;w.push([2*i,lit[i]^1])}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(h[i]&(1<<j))w.push([lit[i],lit[j]]);
 assert(t===b,'cover size mismatch');assert(w.every(([u,v])=>u>=2*n||v>=2*n),'direct wire in upper');
 return {t,w,best};
}
function allUpper(n){
 const R=stats(),G=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)G.push([i,j]);
 let graphs=0,coverTotal=0,coverMax=0;
 for(let m=0;m<2**G.length;m++){
  const h=new Uint32Array(n);for(let k=0;k<G.length;k++)if(m&(1<<k)){const[i,j]=G[k];h[i]|=1<<j;h[j]|=1<<i}
  if(!c4free(h,n))continue;
  const {t,w}=upper(n,h);graphs++;coverTotal+=t;coverMax=Math.max(coverMax,t);
  R.networks++;assert(testNetwork(n,t,w,R,h),'cover construction invalid')
 }
 return {n,graphs,coverTotal,coverMax,...R};
}
function randomControl(){
 let seed=0x1234abcd;function u(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32}
 const result=[];
 for(let t=3;t<=9;t++){
  const n=t+2,R=stats();
  for(let k=0;k<2500;k++){
   // Sample sparse comparators with a planted feasible sign to avoid
   // contradictions unrelated to the old graph. Include direct wires sometimes.
   const target=Array.from({length:t},()=>u()<.5?0:1), w=[];
   const W=inventory(n,t,k%2===0);
   for(const [a,b] of W){let p=.12;
    if(a>=2*n&&b>=2*n){const x=(a-2*n)>>1,y=(b-2*n)>>1;if((a&1)===target[x]&&(b&1)===target[y])continue;p=.12}
    else if(a<2*n&&b<2*n)p=.05;
    else p=.09;
    if(u()<p)w.push([a,b]);
   }
   R.networks++;testNetwork(n,t,w,R);
  }
  result.push({n,t,...R});
 }
 return result;
}
function example(){
 // Once-subdivided K3,3: 6 originals plus 9 subdivision vertices (girth 8).
 const n=15,h=new Uint32Array(n);let j=6;
 const connect=(u,v)=>{h[u]|=1<<v;h[v]|=1<<u};
 for(let u=0;u<3;u++)for(let v=3;v<6;v++){connect(u,j);connect(j,v);j++}
 assert(c4free(h,n),'subdivision example has C4');
 const {t,w}=upper(n,h),R=stats();R.networks++;
 assert(testNetwork(n,t,w,R,h),'nonplanar abstract extension missing');
 assert(t===6,'subdivision cover expected six');
 // K3,3 minor of H: give the subdivider to the original left endpoint.
 const branch=Array.from({length:n},(_,i)=>i);j=6;
 for(let u=0;u<3;u++)for(let v=3;v<6;v++)branch[j++]=u;
 const K=new Set;for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)if((h[u]&(1<<v))&&branch[u]!==branch[v])K.add(key(branch[u],branch[v]));
 assert(K.size===9,'subdivision minor incorrect');
 return {n,t,c4free:true,abstractNetworkMinor: R,nonplanarMinor:[...K].sort()}
}
function c4counterexample(){
 // K3,3 demand with one hidden paid pair: attach each side to opposite pole.
 const n=6,t=1,w=[],h=new Uint32Array(n);
 for(let i=0;i<n;i++){w.push([2*i,2*n+(i<3?0:1)]);for(let j=0;j<n;j++)if((i<3)!==(j<3))h[i]|=1<<j;}
 assert(!c4free(h,n),'counterexample missing C4');
 // independent sign assignment semantics of one physical hidden pair
 let feasibleEdges=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if((i<3)!==(j<3))feasibleEdges++;
 // Physical graph consists of two disjoint three-leaf fans joined by matching edge, a tree.
 assert(feasibleEdges===9&&w.length+1===n+2-1,'K3,3 physical tree count');
 const R=stats();R.networks++;testNetwork(n,t,w,R,h);assert(R.valid===1&&R.c4===1,'K3,3 projection control failed');
 return {n,t,physicalVertices:n+2,physicalEdges:w.length+1,demands:feasibleEdges,C4:true,projection:R};
}
function run(){return {exhaustive:[exhaustive(4,1,true),exhaustive(3,2,true),exhaustive(4,2,false)],upper:[1,2,3,4,5,6].map(allUpper),random:randomControl(),nonplanar:example(),sharpScope:c4counterexample()}}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));

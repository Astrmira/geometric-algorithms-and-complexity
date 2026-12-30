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


const cert={"K":[0,3,6],"E":[[0,1],[0,2],[0,9],[0,10],[2,3],[3,4],[3,5],[3,8],[3,9],[3,10],[5,6],[6,7],[6,8],[6,9]],"n":11,"q":{"core":2,"temporary":2,"copies":6,"total":8,"doubledEdges":37,"doubledOld":19,"copyS":3,"W":[[42,39],[38,52],[46,41],[40,26],[40,28],[46,39],[38,34],[38,36],[50,41],[40,52],[42,2],[42,4],[42,44],[44,46],[46,12],[46,14],[46,48],[48,50],[50,22],[50,24],[0,43],[6,45],[8,45],[10,47],[16,49],[18,49],[20,51],[30,53],[32,53]],"rot":[[24],[23],[23],[26],[26],[28],[27],[27],[30],[30],[32],[31],[31],[21],[21],[34],[34],[19],[19],[20,33,17,18],[19,23,27],[22,13,14,33],[21,27,31],[24,1,2,25,20],[0,23],[26,27,23],[3,4,25],[28,6,7,29,22,20,25],[5,27],[30,31,27],[8,9,29],[32,11,12,22,29],[10,31],[34,19,21],[15,16,33]],"orig":[0,1,1,2,2,3,4,4,5,5,6,7,7,8,8,9,9,10,10],"edges":[[0,1],[0,2],[0,3],[0,4],[0,15],[0,16],[0,17],[0,18],[3,5],[4,5],[5,6],[5,7],[5,8],[5,9],[5,13],[5,14],[5,15],[5,16],[5,17],[5,18],[8,10],[9,10],[10,11],[10,12],[10,13],[10,14],[10,15],[10,16]]},"Knew":[0,5,10]},n=cert.q.doubledOld,t=cert.q.total,E=[],idx=new Map;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){idx.set(key(a,b),E.length);E.push([a,b]);}const S=Eset(cert.q.edges),H=E.map(e=>S.has(key(...e))),C={n,E,idx};
ok(testWide(C,H,cert.q.W,t)===0,'literal projection');const Q=sphere(n,t,cert.q.W,cert.q.rot);ok(Q.physicalEdges===cert.q.doubledEdges,'edge count');
for(let x=0;x<n;x++)for(let y=x+1;y<n;y++)if(H[idx.get(key(x,y))])ok(cert.Knew.includes(x)||cert.Knew.includes(y),'cover');
console.log(JSON.stringify({n,t,oldEdges:S.size,physicalEdges:Q.physicalEdges,faces:Q.faces,cover:cert.Knew}));

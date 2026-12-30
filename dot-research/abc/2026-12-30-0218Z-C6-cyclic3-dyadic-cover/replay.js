
const assert=require('node:assert/strict');
function key(i,j,n){return i<j?i*n+j:j*n+i}
function persistent(G){
 const n=G.length;
 for(let i=0;i<n-1;i++)if(!G[i][i+1])return false;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)if(G[a][c])
   for(let d=c+1;d<n;d++)if(G[b][d]&&!G[a][d])return false;
 for(let a=0;a<n;a++)for(let b=a+2;b<n;b++)if(G[a][b]){
   let ok=false;for(let c=a+1;c<b;c++)if(G[a][c]&&G[c][b]){ok=true;break}
   if(!ok)return false;
 }
 return true;
}
function xi(G){
 const n=G.length,T=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(G[i][j]){
  let a=i-1,b=j+1;
  while(a>=0&&!G[a][j])a--;
  while(b<n&&!G[i][b])b++;
  T.push([a,i,j,b]);
 }
 // Exact rank movement sum and deficit / parity bound.
 const Fmax=n*(n-1)/2;
 assert(T.reduce((s,[a,i,j,b])=>s+i-a+b-j,0)===n*(n-1));
 const bad=T.filter(([a,i,j,b])=>i-a>=2&&b-j>=2);
 assert(bad.length<=Fmax-T.length);
 let al=[];
 for(let p=0;p<2;p++){
   let S=new Set(Array.from({length:n+2},(_,i)=>i-1).filter(i=>(i+1)%2===p));
   for(let t of T)if(t.every(i=>S.has(i)))S.delete(t[0]);
   assert(T.every(t=>!t.every(i=>S.has(i))));al.push(S.size);
 }
 assert(al[0]+al[1]>=n+2-(Fmax-T.length));
 return T;
}
function verifyTri(T,n){
 // Labels -1 and n are the two universal outer hull vertices.
 // Directly check the union and intersection properties of cyclic3.
 let faces=new Map, F=t=>{for(let i=0;i<4;i++){let f=t.filter((x,k)=>k!==i).join(',');faces.set(f,(faces.get(f)||0)+1)}};
 T.forEach(F);
 let boundary=new Set();
 for(let i=0;i<n-1;i++){boundary.add([-1,i,i+1].join(','));boundary.add([i,i+1,n].join(','))}
 for(let f of [[-1,n-1,n],[-1,0,n]])boundary.add(f.join(','));
 for(let f of boundary)assert.equal(faces.get(f),1);
 for(let [f,c] of faces)assert.equal(c,boundary.has(f)?1:2);
 // Primitive Radon intersections are alternating 5 distinct labels:
 // a triple from one simplex and pair from another.
 let checks=0;
 for(let A of T)for(let B of T){
  if(A===B)continue;
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let k=j+1;k<4;k++){
    let [a,c,e]=[A[i],A[j],A[k]];
    assert(!(B.some(b=>a<b&&b<c)&&B.some(d=>c<d&&d<e)));
    checks++;
  }
 }
 return checks;
}
function cover(G,T,fullCheck=true){
 const n=G.length,E=new Set(),nodes=[],F=new Array();let crossChecks=0,hit=0;
 function rec(lo,hi,lev){
  if(hi-lo<2)return;
  let m=(lo+hi)>>1,L=new Set,R=new Set,M=new Set;
  for(let j=m;j<hi;j++){let p=-1;for(let i=lo;i<m;i++)if(G[i][j]){if(p!==-1)L.add(key(p,i,n));p=i}}
  for(let i=lo;i<m;i++){let p=-1;for(let j=m;j<hi;j++)if(G[i][j]){if(p!==-1)R.add(key(p,j,n));p=j}}
  for(let i=lo;i<m;i++){
   let j=hi-1;while(j>=m&&!G[i][j])j--;
   if(j<m)continue;
   let p=lo;while(p<j&&!G[p][j])p++;
   if(p===i)M.add(key(i,j,n));
  }
  let A=[...new Set([...L,...R,...M])].map(e=>[Math.floor(e/n),e%n]);
  // Draw arcs above ordered line; alternating endpoints iff crossing.
  if(fullCheck)for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){
   let [a,b]=A[i],[c,d]=A[j];assert(!(a<c&&c<b&&b<d||c<a&&a<d&&d<b));crossChecks++;
  }
  assert(A.length<=Math.max(1,2*(hi-lo)-3));
  for(let t of T){
   let [a,i,j,b]=t;if(a<0||b>=n||i<lo||j>=hi||i>=m||j<m)continue;
   if(a>=lo)assert(L.has(key(a,i,n)));
   else if(b<hi)assert(R.has(key(j,b,n)));
   else assert(M.has(key(i,j,n)));
   hit++;
  }
  for(let [a,b] of A)E.add(key(a,b,n));nodes.push([lo,hi,lev,A.length]);
  rec(lo,m,lev+1);rec(m,hi,lev+1);
 }
 rec(0,n,0);
 assert.equal(hit,T.filter(t=>t[0]>=0&&t[3]<n).length);
 // Proper greedy degree-deletion coloring of the graph union.
 let V=new Set(Array.from({length:n},(_,i)=>i)),order=[],D=0;
 while(V.size){let b=-1,d=n;for(let i of V){let k=0;for(let j of V)if(j!==i&&E.has(key(i,j,n)))k++;if(k<d){b=i;d=k}}D=Math.max(D,d);order.push(b);V.delete(b)}
 let C=Array(n).fill(-1);
 for(let i of order.reverse()){let used=new Set;for(let j=0;j<n;j++)if(C[j]>=0&&E.has(key(i,j,n)))used.add(C[j]);
 let c=0;while(used.has(c))c++;C[i]=c}
 assert(D<=4*Math.ceil(Math.log2(n)));
 let freq=Array(D+1).fill(0);for(let c of C)freq[c]++;let color=freq.indexOf(Math.max(...freq));
 assert(T.every(t=>t[0]<0||t[3]>=n||!t.every(i=>C[i]===color)));
 return {nodes:nodes.length,crossChecks,hit,unionEdges:E.size,degeneracy:D,independent:freq[color]};
}
let out=[];
for(let n=2;n<=7;n++){
 let pairs=[];for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)pairs.push([i,j]);
 let pass=0,total=1<<pairs.length;
 let C={tetra:0,triChecks:0,nodes:0,crossChecks:0,hit:0,unionEdges:0,maxDeg:0,minInd:n};
 for(let mask=0;mask<total;mask++){
  let G=Array.from({length:n},()=>Array(n).fill(false));
  for(let i=0;i<n-1;i++)G[i][i+1]=G[i+1][i]=true;
  for(let k=0;k<pairs.length;k++)if(mask>>k&1){let [i,j]=pairs[k];G[i][j]=G[j][i]=true}
  if(!persistent(G))continue;pass++;
  let T=xi(G);C.tetra+=T.length;C.triChecks+=verifyTri(T,n);
  let r=cover(G,T);for(let k of ['nodes','crossChecks','hit','unionEdges'])C[k]+=r[k];
  C.maxDeg=Math.max(C.maxDeg,r.degeneracy);C.minInd=Math.min(C.minInd,r.independent)
 }
 out.push({n,allGraphs:total,persistentGraphs:pass,...C});
}
let seed=98709;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32}
let terrain=[];
for(let n of [20,40,80])for(let q=0;q<10;q++){
 let y=Array.from({length:n},()=>Math.floor(rand()*1e6));
 let G=Array.from({length:n},()=>Array(n).fill(false));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(y.slice(i+1,j).every((v,r)=>v*(j-i)<y[i]*(j-i-1-r)+y[j]*(r+1)))G[i][j]=G[j][i]=true;
 assert(persistent(G));let T=xi(G),C=cover(G,T);terrain.push({n,terrain_edges:T.length,...C})
}
console.log(JSON.stringify({exhaustive:out,terrain},null,2));

'use strict';
const assert=(ok,msg)=>{if(!ok)throw Error(msg)},pc=x=>{let n=0;while(x){n++;x&=x-1}return n};
const key=(a,b)=>a<b?a+','+b:b+','+a;
function state(n,t,w,groups=null){
 const N=2*(n+t),g=Array.from({length:N},()=>[]);
 for(const[a,b]of w){g[a].push(b^1);g[b].push(a^1)}
 const reach=[];for(let a=0;a<N;a++){const q=[a],seen=new Set(q);for(let k=0;k<q.length;k++)for(const v of g[q[k]])if(!seen.has(v)){seen.add(v);q.push(v)}reach.push(seen)}
 const A=Array(N).fill(0),H=[];let valid=true,nonstar=true;
 for(let i=0;i<n;i++){
  if(reach[2*i].has(2*i+1))valid=false;
  for(const u of reach[2*i])A[u]|=1<<i;
  for(let j=i+1;j<n;j++)if(reach[2*i].has(2*j+1))H.push(key(i,j));
 }
 for(let l=2*n;l<N;l++)if(pc(A[l])<2)nonstar=false;
 return{n,t,w,groups:groups||Array.from({length:t},(_,i)=>[i]),N,g,reach,A,H:H.join(';'),valid,nonstar}
}
function merge(G,u,v){
 const{n,t,w,groups}=G,k=(u-2*n)>>1,j=(v-2*n)>>1;assert(k!==j,'merge identical coord');
 const keep=Math.min(k,j),drop=Math.max(k,j),s=(u&1)^(v&1);
 function map(l){if(l<2*n)return l;const x=(l-2*n)>>1;return 2*n+2*(x===drop?keep:x>drop?x-1:x)+((l&1)^(x===drop?s:0))}
 const W=new Map;
 for(const[a0,b0]of w){const a=map(a0),b=map(b0);assert(a!==b,'same-literal self wire after quotient');if(a===(b^1)&&a>=2*n&&b>=2*n)continue;W.set(key(a,b),a<b?[a,b]:[b,a])}
 const Gp=groups.map(a=>[...a]);Gp[keep].push(...Gp[drop]);Gp.splice(drop,1);
 const P=state(n,t-1,[...W.values()],Gp);assert(P.valid&&P.nonstar&&P.H===G.H,'paired contraction changed old H/nonstar');
 for(let l=2*n;l<G.N;l++)assert((G.A[l]&~P.A[map(l)])===0,'contraction lost literal predecessor');
 return P;
}
function S0(){return{inventories:0,valid:0,initialNonstar:0,reduced:0,SCC:0,redundant:0,equalA:0,equalB:0,initialPairs:0,finalPairs:0,finalWires:0,paths:0,hiddenVisits:0,strictHiddenArcs:0,degreeChecks:0,SCCNontrivial:0,bipartiteStocks:0,bipartitePaths:0}}
function reduce(G,S){
 assert(G.valid&&G.nonstar,'ineligible core');
 S.initialPairs+=G.t;
 let sccHere=0;
 for(;;){
  let found=false;
  outer:for(let u=2*G.n;u<G.N;u++)for(let v=u+1;v<G.N;v++){
   if((u>>1)===(v>>1))continue;
   if(G.reach[u].has(v)&&G.reach[v].has(u)){G=merge(G,u,v);S.SCC++;sccHere++;found=true;break outer}
  }
  if(!found)break;
 }
 if(sccHere)S.SCCNontrivial++;
 for(;;){
  let changed=false;
  for(let k=0;k<G.w.length;k++){
   const [a,b]=G.w[k];
   function alternative(u,target){const Q=[u],seen=new Set(Q);for(let j=0;j<Q.length;j++){const x=Q[j];for(const y of G.g[x]){if((x===a&&y===(b^1))||(x===b&&y===(a^1)))continue;if(!seen.has(y)){if(y===target)return true;seen.add(y);Q.push(y)}}}return false}
   if(alternative(a,b^1)&&alternative(b,a^1)){
    const P=state(G.n,G.t,G.w.filter((_,j)=>j!==k),G.groups);
    assert(P.H===G.H&&P.valid&&P.nonstar&&P.A.every((x,l)=>x===G.A[l]),'redundancy removed a predecessor/reach');
    // Entire literal closure also preserved, not merely terminal reach.
    assert(P.reach.every((q,l)=>q.size===G.reach[l].size&&[...q].every(v=>G.reach[l].has(v))),'redundant wire closure changed');
    G=P;S.redundant++;changed=true;break
   }
  }
  if(changed)continue;
  for(const[a,b]of G.w)if(a>=2*G.n&&b>=2*G.n){
   const u=a,v=b^1,eqA=G.A[u]===G.A[v],eqB=G.A[u^1]===G.A[v^1];
   if(!eqA&&!eqB)continue;
   for(const x of[u,v])for(const y of[u^1,v^1])assert(!G.reach[x].has(y)&&!G.reach[y].has(x),'paired branches can reach each other');
   G=merge(G,u,v);if(eqA)S.equalA++;else S.equalB++;
   // Endpoint contractions of a reduced DAG must leave a DAG.
   for(let a=0;a<G.N;a++)for(let b=a+1;b<G.N;b++)assert(!(G.reach[a].has(b)&&G.reach[b].has(a)),'equal contraction created SCC');
   changed=true;break
  }
  if(!changed)break;
 }
 // Directed path decomposition by local in/out matching.
 const arcs=[];for(const[a,b]of G.w)arcs.push([a,b^1],[b,a^1]);
 const I=Array.from({length:G.N},()=>[]),O=Array.from({length:G.N},()=>[]);
 for(let k=0;k<arcs.length;k++){const[a,b]=arcs[k];O[a].push(k);I[b].push(k)}
 const next=new Int32Array(arcs.length).fill(-1),prev=new Int32Array(arcs.length).fill(-1),visits=new Int32Array(G.N);
 let expectedP=0;
 for(let l=0;l<2*G.n;l+=2){assert(!I[l].length&&!O[l+1].length,'old source/sink violated');expectedP+=O[l].length;assert(O[l].length===I[l+1].length,'old degree mirror')}
 for(let l=2*G.n;l<G.N;l++){
  assert(I[l].length>=2&&O[l].length>=2,'hidden degree 1 remains');S.degreeChecks++;
  for(let j=0;j<Math.min(I[l].length,O[l].length);j++){next[I[l][j]]=O[l][j];prev[O[l][j]]=I[l][j]}
  if((l&1)===0)expectedP+=Math.abs(I[l].length-O[l].length);
 }
 for(const[a,b]of arcs)if(a>=2*G.n&&b>=2*G.n){
  assert(G.A[a]!==G.A[b]&&(G.A[a]&~G.A[b])===0,'A not strict');assert(G.A[a^1]!==G.A[b^1]&&(G.A[b^1]&~G.A[a^1])===0,'B not strict');S.strictHiddenArcs++
 }
 const H=Array.from({length:G.n},()=>[]);if(G.H)for(const e of G.H.split(';')){const[a,b]=e.split(',').map(Number);H[a].push(b);H[b].push(a)}
 const color=new Int8Array(G.n).fill(-1);let bip=true;for(let a=0;a<G.n;a++)if(color[a]<0){color[a]=0;const Q=[a];for(let k=0;k<Q.length;k++)for(const v of H[Q[k]]){if(color[v]<0){color[v]=color[Q[k]]^1;Q.push(v)}else if(color[v]===color[Q[k]])bip=false}}
 let bcap=G.n-3;if(bip){S.bipartiteStocks++;const c0=[...color].filter(x=>x===0).length;bcap=Math.min(c0,G.n-c0)-1;const typ=l=>{if(l<2*G.n)return color[l>>1]^(l&1);const c=color[31-Math.clz32(G.A[l])];for(let a=0;a<G.n;a++)if(G.A[l]&(1<<a))assert(color[a]===c,'mixed bipartite predecessor bank');return c};for(const[a,b]of G.w)assert(typ(a)!==typ(b),'bipartite physical wire same type');}
 const visited=new Set;let P=0,total=0,max=0;
 for(let e=0;e<arcs.length;e++)if(prev[e]<0){
  P++;let u=arcs[e][0],len=0;
  if(u>=2*G.n){visits[u]++;len++}
  for(let j=e;j>=0;j=next[j]){
   assert(!visited.has(j),'path cycle/re-use');visited.add(j);u=arcs[j][1];if(u>=2*G.n){visits[u]++;len++}
  }
  assert(len<=G.n-3,'nonstar terminal path length bound');if(bip){assert(len<=bcap,'bipartite tighter path bound');S.bipartitePaths++}total+=len;max=Math.max(max,len)
 }
 assert(visited.size===arcs.length&&P===expectedP,'path cover/count failed');
 for(let l=2*G.n;l<G.N;l++)assert(visits[l]===Math.max(I[l].length,O[l].length)&&visits[l]>=2,'hidden visit count');
 assert(total>=4*G.t,'visits insufficient');
 S.reduced++;S.finalPairs+=G.t;S.finalWires+=G.w.length;S.paths+=P;S.hiddenVisits+=total;
 return{G,P,total,max};
}
function inventory(n,t){
 const W=[];for(let i=0;i<n;i++)for(let l=0;l<2*t;l++)W.push([2*i,2*n+l]);
 for(let a=0;a<t;a++)for(let b=a+1;b<t;b++)for(let x=0;x<2;x++)for(let y=0;y<2;y++)W.push([2*n+2*a+x,2*n+2*b+y]);return W;
}
function test(n,t,w,S){S.inventories++;const G=state(n,t,w);if(!G.valid)return;S.valid++;if(!G.nonstar)return;S.initialNonstar++;reduce(G,S)}
function exhaustive(n,t){
 const S=S0(),W=inventory(n,t);for(let m=0;m<2**W.length;m++){const w=[];for(let k=0;k<W.length;k++)if(m&(1<<k))w.push(W[k]);test(n,t,w,S)}
 return{n,t,width:W.length,...S}
}
function random(){
 let seed=0xf0e1d2c3;const u=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};const out=[];
 // Plant two terminals reaching each sign, allowing extra wires only
 // as desired. This deliberately samples productive nonstar stocks, not plane stocks.
 for(let t=2;t<=7;t++){
  const n=8,R=S0();
  for(let k=0;k<1000;k++){
   const w=[],W=inventory(n,t),A=Array.from({length:t},()=>[]);
   // Left old 0..3, right 4..7. Positive sign directed left→right.
   for(let i=0;i<t;i++){
    const p=2*n+2*i;let x=Math.floor(4*u()),y=(x+1+Math.floor(3*u()))%4;
    w.push([2*x,p^1],[2*y,p^1]);
    x=4+Math.floor(4*u());y=4+((x-4+1+Math.floor(3*u()))%4);
    w.push([2*x,p],[2*y,p]);
   }
   for(let i=0;i<t;i++)for(let j=0;j<t;j++)if(i!==j&&u()<.22)w.push([2*n+2*i,2*n+2*j+1]);
   test(n,t,w,R)
  }
  out.push({n,t,...R})
 }
 return out;
}
function faces(rot,sign){
 const V=rot.length,seen=new Set,fs=[];let E=0,a=0;
 for(let u=0;u<V;u++){E+=rot[u].length;for(let j=0;j<rot[u].length;j++){
  const v=rot[u][j],w=rot[u][(j+1)%rot[u].length];assert(rot[v].includes(u),'rotation non-edge');
  if(sign(u,v)!==sign(u,w))a++;
 }}
 E/=2;
 for(let u=0;u<V;u++)for(const v of rot[u]){
  const start=u+','+v;if(seen.has(start))continue;
  const f=[];let x=u,y=v,s=0;
  do{
   const e=x+','+y;assert(!seen.has(e),'face overlaps other face');seen.add(e);f.push([x,y]);
   const r=rot[y],j=r.indexOf(x),z=r[(j+r.length-1)%r.length];if(sign(y,x)===sign(y,z))s++;
   x=y;y=z;
  }while(x!==u||y!==v);
  fs.push({length:f.length,breaks:s});
 }
 assert(V-E+fs.length===2,'not spherical rotation');
 return{V,E,F:fs.length,a,fs};
}
function grid(m,copies){
 const n=4*m,t=m*m*copies,w=[],groups=Array.from({length:t},(_,k)=>[Math.floor(k/copies)]);
 const id=(i,j,c)=>2*n+2*((i*m+j)*copies+c);
 for(let i=0;i<m;i++)for(let j=0;j<m;j++){
  const first=id(i,j,0),last=id(i,j,copies-1);
  for(let k=0;k+1<copies;k++)w.push([id(i,j,k),id(i,j,k+1)^1]);
  if(!i)w.push([2*(2*m+j),first^1]);
  if(!j)w.push([2*i,first^1]);
  if(i+1<m)w.push([last,id(i+1,j,0)^1]);else w.push([last,2*(3*m+j)]);
  if(j+1<m)w.push([last,id(i,j+1,0)^1]);else w.push([last,2*(m+i)]);
 }
 const S=S0(),G=state(n,t,w,groups),result=reduce(G,S),P=result.G;
 assert(P.t===m*m&&P.groups.every(g=>g.every(x=>x===g[0])),'grid compression changed cells');
 const pts=Array(n+P.t),rot=Array.from({length:n+P.t},()=>[]),signs=new Map;
 for(let i=0;i<m;i++){pts[i]=[-1,i];pts[m+i]=[m,i];pts[2*m+i]=[i,-1];pts[3*m+i]=[i,m]}
 for(let k=0;k<P.t;k++){const c=P.groups[k][0];pts[n+k]=[c%m,Math.floor(c/m)]}
 for(const[a,b]of P.w){
  const u=a>>1,v=b>>1;assert(!rot[u].includes(v),'grid duplicate physical wire');rot[u].push(v);rot[v].push(u);signs.set(u+','+v,a&1);signs.set(v+','+u,b&1);
  assert(pts[u][0]===pts[v][0]||pts[u][1]===pts[v][1],'grid non-orthogonal wire');
  assert(Math.abs(pts[u][0]-pts[v][0])+Math.abs(pts[u][1]-pts[v][1])===1,'grid wire not local');
 }
 const dir=(u,v)=>{const dx=pts[v][0]-pts[u][0],dy=pts[v][1]-pts[u][1];return dx===1?0:dy===1?1:dx===-1?2:3};
 for(let u=0;u<rot.length;u++)rot[u].sort((v,w)=>dir(u,v)-dir(u,w));
 const sign=(u,v)=>signs.get(u+','+v),F=faces(rot,sign);
 assert(F.fs.every(f=>f.breaks>=2&&(!(f.length===3)||f.breaks>=3)),'plane grid breaks');
 const excess=F.fs.reduce((s,f)=>s+f.breaks-2,0)+F.a-2*P.t;
 assert(excess===2*n-4,'Euler signed count');
 const bound=(n-2)*(3*n-7)/2,splitExtra=(F.a-2*P.t)/2;assert(P.t+splitExtra<=bound,'contact bound');
 assert(F.fs.every(f=>f.length!==3)&&P.t+splitExtra<=(n-2)*(2*m),'bipartite plane bound grid');
 return {m,copies,l:n,before:t,after:P.t,bound,bipartiteBound:(n-2)*(2*m),extra:splitExtra,F:F.F,faceBreakSum:F.fs.reduce((s,f)=>s+f.breaks,0),rotationChanges:F.a,stats:S};
}
function literalCounter(){
 const n=15,t=5,w=[],E=[];for(let a=0;a<5;a++)for(let b=a+1;b<5;b++)if(!(a===3&&b===4)){
  E.push([a,b]);w.push([2*n+2*a,2*n+2*b])
 }
 for(let i=0;i<t;i++)w.push([2*(2*i),2*n+2*i+1],[2*(2*i+1),2*n+2*i+1],[2*(10+i),2*n+2*i]);
 const G=state(n,t,w);assert(G.valid&&G.nonstar,'literal counter invalid');
 const paidEdges=new Set;for(let a=2*n;a<G.N;a++)for(const b of G.g[a])if(b>=2*n)paidEdges.add(key(a,b));
 assert(paidEdges.size===18&&[...paidEdges].every(e=>{const[a,b]=e.split(',').map(Number);return(a&1)!==(b&1)}),'double cover wrong');
 // Exact planar physical base via triangular bipyramid rotation on 5 vertices.
 const pts=[[-4,-4],[4,-4],[0,0],[0,-1],[0,4]],rot=Array.from({length:5},()=>[]);
 for(const[a,b]of E){rot[a].push(b);rot[b].push(a)}
 function compare(u,a,b){const x=pts[a][0]-pts[u][0],y=pts[a][1]-pts[u][1],X=pts[b][0]-pts[u][0],Y=pts[b][1]-pts[u][1],h=y>0||y===0&&x>0?0:1,H=Y>0||Y===0&&X>0?0:1;return h-H||-(x*Y-y*X)}
 for(let u=0;u<5;u++)rot[u].sort((a,b)=>compare(u,a,b));
 const F=faces(rot,()=>0);assert(F.F===6&&F.fs.every(f=>f.length===3),'K5-e sphere base');
 return{n,t,baseE:E.length,baseFaces:F.F,paidLiteralV:10,paidLiteralE:18,bipartitePlanarCap:16,banks:Array.from({length:t},(_,k)=>[pc(G.A[2*n+2*k]),pc(G.A[2*n+2*k+1])])};
}
function sharpHub(r){
 const n=r+2,t=2*r,w=[],rot=Array.from({length:n+4*r},()=>[]);
 const H=(i,j)=>n+4*((i+r)%r)+j;
 // cyclic hub part order: a, v_i, b, v_(i-1).
 for(let i=0;i<r;i++){
  const p=2*n+4*i;w.push([0,p+1],[2*(2+i),p],[2,p+3],[2*(2+(i+r-1)%r),p+2],[p,p+3],[p+2,p+1]);
  const old=[0,2+i,1,2+(i+r-1)%r];
  // physical cycle order p+1,p,p+3,p+2; actual vertex IDs H(i,0..3) correspond that order.
  for(let j=0;j<4;j++)rot[H(i,j)]=[H(i,(j+3)%4),old[j],H(i,(j+1)%4)];
 }
 for(let i=r-1;i>=0;i--)rot[0].push(H(i,0));
 for(let i=0;i<r;i++)rot[1].push(H(i,2));
 for(let i=0;i<r;i++)rot[2+i]=[H(i,1),H((i+1)%r,3)];
 const F=faces(rot,()=>0),G=state(n,t,w);assert(G.valid&&G.nonstar,'sharp hub stock invalid');
 const phys=l=>l<2*n?l>>1:n+((l-2*n)^1);for(const[a,b]of w)assert(rot[phys(a)].includes(phys(b)),'sharp rotation omitted actual wire');for(let k=0;k<t;k++)assert(rot[phys(2*n+2*k)].includes(phys(2*n+2*k+1)),'sharp rotation omitted matching edge');
 const E=[];for(let i=0;i<2;i++)for(let j=2;j<n;j++)E.push(key(i,j));assert(G.H===E.join(';'),'sharp K2r demand');
 assert(r===n-2,'hub count');return{r,n,t,components:r,incidenceSum:2*r,physicalV:F.V,physicalE:F.E,physicalF:F.F,sphericalEuler:F.V-F.E+F.F};
}
function alternatingHub(){
 const n=4,t=2,h=2*n,w=[[0,h+1],[2,h],[4,h+3],[6,h+2],[h,h+3],[h+2,h+1]],G=state(n,t,w),S=S0();
 const {G:P}=reduce(G,S);assert(P.t===1&&S.SCC===1,'alternating equality not contracted');
 // Retain alternating old spoke rotation at the temporary hub, after contracting its inner physical equality ring.
 const rot=[[4],[4],[4],[4],[0,1,2,3]],signs=new Map;for(const[a,b]of P.w){signs.set((a>>1)+','+(b>>1),a&1);signs.set((b>>1)+','+(a>>1),b&1)}
 const F=faces(rot,(a,b)=>signs.get(a+','+b));assert(F.a===4&&F.fs.length===1&&F.fs[0].breaks===4,'alternating temporary rotation changed');
 const extra=(F.a-2)/2;assert(P.t+extra===2,'real equality split cost');
 return {l:n,beforePairs:t,temporaryPairs:P.t,rotationChanges:F.a,extra,physicalRestoredPairs:P.t+extra,faceBreaks:F.fs[0].breaks,stats:S}
}
function run(){return {exhaustive:[exhaustive(4,1),exhaustive(4,2)],random:random(),grid:[1,2,3,4,5,6].flatMap(m=>[1,2,3].map(c=>grid(m,c))),alternatingHub:alternatingHub(),literalCounter:literalCounter(),sharp:[3,4,5,6,8,12].map(sharpHub)}}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));

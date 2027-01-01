// Exact parallel free-square depth controls for all 3x3 and 4x4 bipartite graphs
// after deleting roots with nonforest base links.
const A=(x,m)=>{if(!x)throw Error(m)},ek=(a,b)=>a<b?a+","+b:b+","+a;
function has(mask,m,a,b){return(mask>>>(a*m+b))&1}
function uf(n){const p=Array.from({length:n},(_,i)=>i);function f(x){while(p[x]!==x){p[x]=p[p[x]];x=p[x]}return x}function join(x,y){x=f(x);y=f(y);if(x===y)return false;p[x]=y;return true}return{f,join}}
function badRoot(mask,m,a,b){const z=uf(2*m);for(let c=0;c<m;c++)if(c!==a&&has(mask,m,c,b))for(let d=0;d<m;d++)if(d!==b&&has(mask,m,a,d)&&has(mask,m,c,d))if(!z.join(c,m+d))return true;return false}
function squares(mask,m){let S=[];for(let a=0;a<m;a++)for(let c=a+1;c<m;c++)for(let b=0;b<m;b++)for(let d=b+1;d<m;d++)if(has(mask,m,a,b)&&has(mask,m,a,d)&&has(mask,m,c,b)&&has(mask,m,c,d))S.push([a*m+b,a*m+d,c*m+d,c*m+b]);return S}
function sides(T){return T.map((x,i)=>ek(x,T[(i+1)%4]))}
function linkStats(S,m){
 const link=Array.from({length:m*m},()=>[]);for(const T of S)for(let i=0;i<4;i++)link[T[i]].push([T[(i+3)%4],T[(i+1)%4]]);
 let comps=0,nodes=0,edges=0,max=0;
 for(const E of link){
  if(!E.length)continue;
  const z=uf(m*m),V=new Set();for(const [x,y] of E){A(z.join(x,y),"forest");V.add(x);V.add(y)}
  const count=new Map();for(const [x,y] of E){const r=z.f(x);A(r===z.f(y),"component");count.set(r,(count.get(r)||0)+1)}
  comps+=count.size;nodes+=V.size;edges+=E.length;for(const v of count.values())max=Math.max(max,v);
  A(V.size===E.length+count.size,"per-link Euler");
 }
 return{comps,nodes,edges,max};
}
let graphs=0,rootsRemoved=0,initialSquares=0,rounds=0,freeSides=0,removedSquares=0,oneRoundCases=0,allBatchReverseSides=0,maxRounds=0,maxComponent=0;
for(const m of [3,4])for(let mask=0;mask<(1<<(m*m));mask++){
 graphs++;let keep=mask;for(let a=0;a<m;a++)for(let b=0;b<m;b++)if(has(mask,m,a,b)&&badRoot(mask,m,a,b)){keep&=~(1<<(a*m+b));rootsRemoved++}
 let S=squares(keep,m);initialSquares+=S.length;if(!S.length)continue;
 const k=linkStats(S,m).max,initialN=S.length;maxComponent=Math.max(maxComponent,k);
 const present=new Set(S.flatMap(sides)),batches=[];let R=0;
 while(S.length){
  const st=linkStats(S,m),count=new Map();
  for(const T of S)for(const e of sides(T))count.set(e,(count.get(e)||0)+1);
  const free=new Set(Array.from(count).filter(([e,c])=>c===1).map(([e])=>e));
  A(st.nodes===2*count.size&&st.edges===4*S.length&&st.comps===2*count.size-4*S.length,"global forest Euler");
  A(free.size>=st.comps&&k*st.comps>=4*S.length,"free-side bound");
  const batch=[],left=[];
  for(const T of S){const es=sides(T),j=es.findIndex(e=>free.has(e));if(j>=0){batch.push([T,j]);A(present.has(es[j]),"selected free side");present.delete(es[j]);}else left.push(T)}
  A(k*batch.length>=S.length,"batch fraction");if(k<=2)A(left.length===0,"k<=2 one batch");
  for(const [T,j] of batch)for(let i=0;i<4;i++)if(i!==j)A(present.has(sides(T)[i]),"other three sides not removed in batch");
  batches.push(batch);rounds++;R++;freeSides+=free.size;removedSquares+=batch.length;S=left;
 }
 if(k<=2){A(R===1,"one round");oneRoundCases++}
 A(R<=Math.ceil(k*Math.log(Math.max(1,initialN)))+1,"logarithmic rounds");maxRounds=Math.max(maxRounds,R);
 for(const batch of batches.reverse()){
  for(const [T,j] of batch){const es=sides(T);A(!present.has(es[j]),"new free side absent before reverse");for(let i=0;i<4;i++)if(i!==j){A(present.has(es[i]),"all batch attachment paths already present");allBatchReverseSides++}}
  for(const [T,j] of batch)present.add(sides(T)[j]);
 }
}
console.log(JSON.stringify({graphs,rootsRemoved,initialSquares,rounds,freeSides,removedSquares,oneRoundCases,allBatchReverseSides,maxRounds,maxComponent},null,2));

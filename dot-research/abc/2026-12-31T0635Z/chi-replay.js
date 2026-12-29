// node unlocker-replay.js input.json
const fs=require("fs"), stocks=JSON.parse(fs.readFileSync(process.argv[2],"utf8"));
const sg=x=>x>0n?1:x<0n?-1:0, norm=x=>x.reduce((s,y)=>s+y*y,0n);
const assert=(b,s)=>{if(!b)throw Error(s)}, mask=x=>x.reduce((s,y)=>s|(1<<y),0);
function* C(A,k,start=0,p=[]){if(!k){yield p;return;}for(let i=start;i<=A.length-k;i++)yield* C(A,k-1,i+1,[...p,A[i]])}
function det4([a,b,c,d]){const m=(i,j)=>a[i]*b[j]-a[j]*b[i],z=(i,j)=>c[i]*d[j]-c[j]*d[i];return m(0,1)*z(2,3)-m(0,2)*z(1,3)+m(0,3)*z(1,2)+m(1,2)*z(0,3)-m(1,3)*z(0,2)+m(2,3)*z(0,1);}
function detUnitRows(A){const a=A[0];const B=A.slice(1).map(r=>r.slice(1).map((x,i)=>x-a[i+1])); if(B.length==4)return det4(B);const [u,v,w]=B;return u[0]*(v[1]*w[2]-v[2]*w[1])-u[1]*(v[0]*w[2]-v[2]*w[0])+u[2]*(v[0]*w[1]-v[1]*w[0]);}
function inversionTable(X,stat){
 const n=X.length,L=X.map((_,i)=>i),north=n, tab=new Map;
 for(const p of L){
  const Q=[], ids=[...L.filter(i=>i!=p),north];
  for(const j of ids){if(j==north)Q[j]=[1n,0n,0n,0n];else{const d=X[j].map((a,i)=>a-X[p][i]);Q[j]=[norm(d),...d];}}
  const dets=new Map;
  for(const F of C(ids,4)){const z=det4(F.map(i=>Q[i]));assert(z!=0n,"inversion rank");dets.set(mask(F),sg(z));stat.orientations++;}
  const oriented=(A,y)=>{let z=dets.get(mask([...A,y]));assert(z,"orientation table");let inv=A.filter(i=>i>y).length;return inv%2?-z:z};
  const hull=new Set, next=ids.map(()=>null), exposed=new Map(ids.map(i=>[i,new Set]));
  let facets=0;
  for(const S of C(ids,3)){
   const P=[],M=[];
   for(const y of ids.filter(i=>!S.includes(i))){(oriented(S,y)>0?P:M).push(y);stat.sideLookups++;}
   if(!P.length||!M.length){S.forEach(i=>hull.add(i));facets++;stat.oldFacets++;}
   else{for(const Z of [P,M])if(Z.length==1){const s=Z[0];S.forEach(i=>exposed.get(s).add(i));stat.singleOutsideFacets++;}}
  }
  assert(facets===2*hull.size-4,"triangular hull");
  for(const q of L.filter(i=>i!=p)){
   const T=mask([p,q]), U=hull.has(q)?null:L.filter(s=>s!=p&&s!=q&&exposed.get(s).has(q));
   if(U){assert(U.length<=3,"unlocker max 3");for(const s of U)assert(hull.has(s),"unlocker is old extreme");}
   if(tab.has(T))assert(JSON.stringify(tab.get(T))==JSON.stringify(U),"symmetric all pair/unlocker");
   else tab.set(T,U);
  }
  stat.charts++;
 }
 return tab;
}
function contactTable(X,stat){
 const n=X.length,L=X.map((_,i)=>i),A=X.map(p=>[1n,...p]),V=X.map(p=>[1n,...p,norm(p)]),pairs=new Set,triples=new Set,tets=[];
 for(const F of C(L,4)){
  const d=sg(detUnitRows(F.map(i=>A[i])));assert(d,"old affine rank");stat.contactOrientations++;
  const inside=[];
  for(const y of L.filter(i=>!F.includes(i))){const z=sg(detUnitRows([...F,y].map(i=>V[i])));assert(z,"old sphere rank");if(z*d<0)inside.push(y);stat.contactPowers++;}
  if(!inside.length)tets.push(F);for(const k of [2,3])if(inside.length<=k)for(const T of C(F,k-inside.length))(k==2?pairs:triples).add(mask([...inside,...T]));
 }
 const tab=new Map;
 for(const T of C(L,2)){const m=mask(T);tab.set(m,pairs.has(m)?null:L.filter(i=>!T.includes(i)&&triples.has(m|(1<<i))));}
 return {tab,pairs:pairs.size,triples:triples.size,tets};
}
const keys=["contactOrientations","contactPowers","liftedSigns","physicalTets","augmentedFacets","truePairs","linkCensus","linkVertices","crossingCandidates","properCrossings","chiWeightChecks","goodChords","badChords","positiveGroups","negativeGroups"];
const totals=Object.fromEntries(keys.map(k=>[k,0]));
function run({label,P,strong}){
 const X=P.map(p=>p.map(BigInt)),n=X.length,L=X.map((_,i)=>i),N=n,Y=[...L,N],A=X.map(p=>[1n,...p]),V=X.map(p=>[1n,...p,norm(p)]),S=Object.fromEntries(keys.map(k=>[k,0]));
 const z=contactTable(X,S);S.physicalTets=z.tets.length;const F=[...z.tets];
 for(const T of C(L,3)){
  const signs=L.filter(i=>!T.includes(i)).map(y=>sg(detUnitRows([...T,y].map(i=>A[i]))));if(signs.every(s=>s===signs[0]))F.push([...T,N]);
 }
 S.augmentedFacets=F.length;
 const M=new Map;for(const T of C(Y,5)){const d=T.includes(N)?detUnitRows(T.filter(i=>i!==N).map(i=>A[i])):detUnitRows(T.map(i=>V[i]));assert(d!==0n,"GP original lift χ");M.set(mask(T),sg(d));S.liftedSigns++;}
 const chi=T=>{let inv=0;for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++)if(T[i]>T[j])inv++;let d=M.get(mask(T));assert(d,"χ distinct");return d*(inv%2?-1:1);};
 const groups=[];
 for(const [a,b] of C(L,2))if(z.tab.get(mask([a,b]))===null){
  S.truePairs++;
  const E=new Map;for(const R of F)if(R.includes(a)&&R.includes(b)){let [u,v]=R.filter(i=>i!==a&&i!==b);if(!E.has(u))E.set(u,[]);if(!E.has(v))E.set(v,[]);E.get(u).push(v);E.get(v).push(u);}
  assert(E.size>=3&&[...E.values()].every(x=>x.length===2),"actual Delaunay edge 3-sphere link");
  const start=[...E.keys()][0];let cyc=[],cur=start,prev=-1;do{cyc.push(cur);const d=E.get(cur).find(x=>x!==prev);prev=cur;cur=d;assert(cyc.length<=E.size,"cycle closes");}while(cur!==start);assert(cyc.length===E.size,"cycle connected");S.linkCensus++;S.linkVertices+=cyc.length;
  const got=[];
  for(const T of C([...E.keys()].filter(i=>i!==N).sort((x,y)=>x-y),2)){
   if(z.tab.get(mask(T))===null)continue;
   const [p,q]=T,expected=z.tab.get(mask(T)).includes(a)&&z.tab.get(mask(T)).includes(b);let good=true;S.crossingCandidates++;
   for(const [u,v] of C(Y.filter(i=>i!==a&&i!==b&&i!==p&&i!==q),2)){
    if(chi([a,b,p,q,u])*chi([a,b,p,q,v])>=0||chi([a,b,u,v,p])*chi([a,b,u,v,q])>=0)continue;
    S.properCrossings++;const t=chi([a,b,q,u,v]);S.chiWeightChecks+=2;if(chi([a,p,q,u,v])!==t||chi([b,p,q,u,v])!==-t)good=false;
   }
   assert(good===expected,"pure χ crossing iff actual double unlocker");
   if(good){got.push(T);S.goodChords++;}else S.badChords++;
  }
  const expected=[];for(const [m,U] of z.tab)if(U?.includes(a)&&U.includes(b))expected.push(L.filter(i=>m>>i&1));expected.sort((x,y)=>x[0]-y[0]||x[1]-y[1]);
  assert(JSON.stringify(got)===JSON.stringify(expected),"complete group");
  if(got.length){S.positiveGroups++;groups.push({a,b,cycle:cyc,edges:got});}else S.negativeGroups++;
 }
 for(const k of keys)totals[k]+=S[k];
 return {label,n,stats:S,groups};
}
const runs=stocks.map(run);console.log(JSON.stringify({totals,runs},null,2));
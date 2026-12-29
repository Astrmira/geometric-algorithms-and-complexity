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
 const n=X.length,L=X.map((_,i)=>i),A=X.map(p=>[1n,...p]),V=X.map(p=>[1n,...p,norm(p)]),pairs=new Set,triples=new Set;
 for(const F of C(L,4)){
  const d=sg(detUnitRows(F.map(i=>A[i])));assert(d,"old affine rank");stat.contactOrientations++;
  const inside=[];
  for(const y of L.filter(i=>!F.includes(i))){const z=sg(detUnitRows([...F,y].map(i=>V[i])));assert(z,"old sphere rank");if(z*d<0)inside.push(y);stat.contactPowers++;}
  for(const k of [2,3])if(inside.length<=k)for(const T of C(F,k-inside.length))(k==2?pairs:triples).add(mask([...inside,...T]));
 }
 const tab=new Map;
 for(const T of C(L,2)){const m=mask(T);tab.set(m,pairs.has(m)?null:L.filter(i=>!T.includes(i)&&triples.has(m|(1<<i))));}
 return {tab,pairs:pairs.size,triples:triples.size,traceMasks:triples};
}
const keys=["charts","uniqueChartOrientations","sideLookups","contactOrientations","contactPowers","fanTetrahedra","interiorQueries","projectionSupportChecks","projectedTriangleTests","strictTetraMembershipChecks","candidateEntries","oldNeighborEntries","localHulls","localTriangularHulls","localHullInputs","localSupportingTests","localCapFaces","globalCapChecks","pairChecks","unlockerChecks","faceTripleCopies","pathTripleCopies","exactTripleChecks"];
const totals=Object.fromEntries(keys.map(k=>[k,0]));
const gcd=(x,y)=>{x=x<0n?-x:x;y=y<0n?-y:y;while(y){let r=x%y;x=y;y=r;}return x;};
const primitive=x=>{const d=x.reduce((s,v)=>gcd(s,v),0n);return x.map(v=>v/d)};
const dot=(x,y)=>x.reduce((s,v,i)=>s+v*y[i],0n),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],det3=([a,b,c])=>dot(a,cross(b,c));
function localized(X,stats){
 const n=X.length,L=X.map((_,i)=>i),N=n,tab=new Map,tris=new Set,charts=[];
 for(const a of L){
  stats.charts++;const Q=[],Y=[...L.filter(i=>i!==a),N],orient=new Map,hull=[],V=new Set,expected=new Map(Y.map(i=>[i,[]]));
  for(const x of Y){if(x===N)Q[x]=[1n,0n,0n,0n];else{const d=X[x].map((v,i)=>v-X[a][i]);Q[x]=primitive([norm(d),...d]);}}
  for(const F of C(Y,4)){const d=det4(F.map(i=>Q[i]));assert(d!==0n,"chart GP");orient.set(mask(F),sg(d));stats.uniqueChartOrientations++;}
  const D=A=>{let inversions=0;for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)if(A[i]>A[j])inversions++;return orient.get(mask(A))*(inversions%2?-1:1);};
  for(const F of C(Y,3)){let P=[],M=[];for(const y of Y.filter(i=>!F.includes(i))){(D([...F,y])>0?P:M).push(y);stats.sideLookups++;}
   if(!P.length||!M.length){hull.push(F);F.forEach(i=>V.add(i));}
   else for(const A of [P,M])if(A.length===1)expected.get(A[0]).push(F);
  }
  const adj=new Map([...V].map(v=>[v,new Set])),E=new Set;
  for(const F of hull)for(const T of C(F,2)){adj.get(T[0]).add(T[1]);adj.get(T[1]).add(T[0]);E.add(mask(T));}
  for(const m of E)if(!(m&1<<N)){tris.add(m|(1<<a));stats.faceTripleCopies++;}
  const v=[...V].sort((x,y)=>x-y)[0],B=Q[v],Z=[],R=[],d0=[0n,0n,0n];
  for(const x of Y.filter(i=>i!==v)){const W=Q[x];Z[x]=W.slice(1).map((u,i)=>u*B[0]-B[i+1]*W[0]);}
  for(const F of hull.filter(F=>F.includes(v))){const T=F.filter(i=>i!==v),y=Y.find(i=>!F.includes(i)),r=primitive(cross(Z[T[0]],Z[T[1]])),s=BigInt(sg(dot(r,Z[y])));assert(s!==0n,"support plane");for(let i=0;i<3;i++)d0[i]+=s*r[i];}
  const d=primitive(d0),omit=d.findIndex(x=>x!==0n),xy=[0,1,2].filter(i=>i!==omit);
  for(const x of Y.filter(i=>i!==v)){const z=dot(d,Z[x]);assert(z>0n,"projection halfspace");stats.projectionSupportChecks++;R[x]=primitive([z,Z[x][xy[0]],Z[x][xy[1]]]);}
  const fan=hull.filter(F=>!F.includes(v)),cand=new Map([...V].map(s=>[s,[]])),certs=[];
  stats.fanTetrahedra+=fan.length;
  for(const q of Y.filter(i=>!V.has(i))){
   stats.interiorQueries++;let found=[];
   for(const F of fan){const [p,r,s]=F,d0=sg(det3(F.map(i=>R[i])));assert(d0,"projected face rank");const signs=[sg(det3([R[q],R[r],R[s]])),sg(det3([R[p],R[q],R[s]])),sg(det3([R[p],R[r],R[q]]))];stats.projectedTriangleTests++;assert(signs.every(x=>x),"interior query not on projected edge");
    if(signs.every(z=>z===d0))found.push(F);
   }
   assert(found.length===1,"unique projected fan triangle");
   const K=[v,...found[0]],s=sg(det4(K.map(i=>Q[i])));
   for(let j=0;j<4;j++){const F=[...K];F[j]=q;assert(sg(det4(F.map(i=>Q[i])))===s,"strict containing tetra");stats.strictTetraMembershipChecks++;}
   for(const x of K){cand.get(x).push(q);stats.candidateEntries++;}
   certs.push({q,K});
  }
  const newVert=new Map,localCaps=[];
  for(const s of V){const A=[...adj.get(s)],C0=cand.get(s),Z=[...A,...C0].sort((x,y)=>x-y),F0=[];
   assert(new Set(Z).size===Z.length,"local distinct");stats.oldNeighborEntries+=A.length;stats.localHullInputs+=Z.length;stats.localHulls++;
   if(Z.length===3){F0.push(Z);stats.localTriangularHulls++;}
   else{
    assert(Z.length>=4,"local dimension");for(const F of C(Z,3)){const sig=D([...F,s]);let good=true;for(const y of Z.filter(i=>!F.includes(i))){stats.localSupportingTests++;if(D([...F,y])===sig){good=false;break;}}
     if(good)F0.push(F);
    }
   }
   const expectedMasks=new Set(expected.get(s).map(mask));
   assert(F0.length===expectedMasks.size&&F0.every(F=>expectedMasks.has(mask(F))),"local visible cap equal full deletion cap");
   for(const F of F0){const sig=D([...F,s]);for(const y of Y.filter(x=>x!==s&&!F.includes(x))){assert(D([...F,y])===-sig,"all original remaining points strictly supported");stats.globalCapChecks++;}}
   stats.localCapFaces+=F0.length;newVert.set(s,new Set(F0.flat().filter(q=>!V.has(q))));localCaps.push({s,neighbors:A,assigned:C0,faces:F0});
  }
  for(const q of L.filter(i=>i!==a)){
   const T=mask([a,q]),U=V.has(q)?null:L.filter(x=>x!==a&&x!==q&&newVert.get(x)?.has(q));
   if(tab.has(T))assert(JSON.stringify(tab.get(T))===JSON.stringify(U),"symmetry");else {tab.set(T,U);if(U)for(const x of U){tris.add(T|(1<<x));stats.pathTripleCopies++;}}
  }
  charts.push({a,h:V.size,fanVertex:v,certs,localCaps});
 }
 return {tab,tris,charts};
}
function run({label,P,strong}){
 const X=P.map(x=>x.map(BigInt)),n=X.length,stats=Object.fromEntries(keys.map(k=>[k,0]));const R=localized(X,stats),control=contactTable(X,stats);
 for(const [m,U] of R.tab){assert(control.tab.has(m)&&(control.tab.get(m)===null)===(U===null),"true pair");stats.pairChecks++;if(U!==null){assert(JSON.stringify(control.tab.get(m))===JSON.stringify(U),"exact full unlocker list");stats.unlockerChecks++;}}
 assert(R.tris.size===control.traceMasks.size,"triple count");for(const t of R.tris){assert(control.traceMasks.has(t),"literal exact triple mask");stats.exactTripleChecks++;}
 for(const k of keys)totals[k]+=stats[k];return {label,n,stats,triples:R.tris.size};
}
const runs=stocks.map(run);console.log(JSON.stringify({totals,runs},null,2));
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
 return {tab,pairs:pairs.size,triples:triples.size};
}
const extraKeys=["chartOrientations","chartSideLookups","directedTrueEdgeLinks","directedLinkVertices","directedDoubleUnlockerChords","directedStrongEarChords","newFacetChecks","crossingChecks","earIncidenceChecks","capacityChecks"];
function audit(X,tab,h,e,stats){
 const n=X.length,L=X.map((_,i)=>i),N=n,all=[];let linkSum=0,chordSum=0,capSum=0;
 function unmask(m){return L.filter(i=>m>>i&1)}
 const group=new Map;for(const [t,U] of tab)if(U&&U.length>=2)for(const B of C(U,2)){const k=mask(B);if(!group.has(k))group.set(k,[]);group.get(k).push({T:unmask(t),U});}
 const key=A=>[...A].sort((a,b)=>a-b).join(",");
 for(const a of L){
  const Q=[],Y=[...L.filter(i=>i!=a),N],dets=new Map;
  for(const x of Y){if(x===N)Q[x]=[1n,0n,0n,0n];else{const d=X[x].map((v,i)=>v-X[a][i]);Q[x]=[norm(d),...d];}}
  for(const F of C(Y,4)){const d=sg(det4(F.map(i=>Q[i])));assert(d,"chart GP");dets.set(mask(F),d);stats.chartOrientations++;}
  const D=(F,y)=>dets.get(mask([...F,y]))*(F.filter(i=>i>y).length%2?-1:1);
  const hull=[],hv=new Set, oldEdges=new Set, newFaces=new Map(Y.map(i=>[i,[]]));
  for(const F of C(Y,3)){let P=[],M=[];for(const y of Y.filter(i=>!F.includes(i))){(D(F,y)>0?P:M).push(y);stats.chartSideLookups++;}
   if(!P.length||!M.length){hull.push(F);F.forEach(x=>hv.add(x));for(const z of C(F,2))oldEdges.add(mask(z));}
   else for(const Z of [P,M])if(Z.length===1)newFaces.get(Z[0]).push(F);
  }
  for(const b of L.filter(x=>x!=a)){
   const ab=mask([a,b]), E=group.get(ab)||[];
   if(!hv.has(b)){assert(tab.get(ab)!==null&&!E.length,"nonedge cannot be blocker pair");continue;}
   assert(tab.get(ab)===null,"old true edge chart");
   const adj=new Map;for(const f of hull.filter(F=>F.includes(b))){let [u,v]=f.filter(i=>i!==b);if(!adj.has(u))adj.set(u,[]);if(!adj.has(v))adj.set(v,[]);adj.get(u).push(v);adj.get(v).push(u);}
   assert(adj.size>=3&&[...adj.values()].every(z=>z.length===2),"link simple cycle");
   let cyc=[],cur=[...adj.keys()][0],start=cur,prev=-1;do{cyc.push(cur);let z=adj.get(cur).find(x=>x!==prev);prev=cur;cur=z;assert(cyc.length<=adj.size,"cycle closes");}while(cur!==start);assert(cyc.length===adj.size,"link connected");
   let pos=new Map(cyc.map((x,i)=>[x,i])),nL=cyc.length;
   stats.directedTrueEdgeLinks++;stats.directedLinkVertices+=nL;linkSum+=nL;
   const chords=E.map(({T,U})=>({T,U,I:T.map(x=>pos.get(x)).sort((u,v)=>u-v)}));
   for(const {T,U,I:f} of chords){
    assert(f.every(x=>x!==undefined),"endpoints in old link");
    assert(!oldEdges.has(mask(T))&&f[1]-f[0]>1&&f[1]-f[0]<nL-1,"strict chord");
    const cf=newFaces.get(b).filter(z=>T.every(x=>z.includes(x)));assert(cf.length===2,"actual new hull edge two new faces");stats.newFacetChecks+=2;
    if(U.length===3){const c=U.find(x=>x!=a&&x!=b);assert(adj.has(c)&&key(adj.get(c))===key(T),"ear shortcut");stats.directedStrongEarChords++;for(const z of chords)if(z.T!==T){assert(!z.T.includes(c),"no additional chord incident ear blocker");stats.earIncidenceChecks++;}}
   }
   for(let i=0;i<chords.length;i++)for(let j=i+1;j<chords.length;j++){
    const [u,v]=chords[i].I,[w,z]=chords[j].I;
    assert(!(u<w&&w<v&&v<z)&&!(w<u&&u<z&&z<v),"noncrossing");
    stats.crossingChecks++;
   }
   assert(E.length<=nL-3,"outerplanar chord bound");stats.capacityChecks++;chordSum+=E.length;capSum+=nL-3;stats.directedDoubleUnlockerChords+=E.length;
   if(E.length)all.push({a,b,cycle:cyc,E:E.map(({T,U})=>({T,U}))});
  }
 }
 const u2=[...tab.values()].filter(U=>U?.length===2).length,u3=[...tab.values()].filter(U=>U?.length===3).length;
 assert(linkSum===2*(6*e-6*n+6),"sum of exact link lengths");
 assert(chordSum===2*(u2+3*u3),"double-blocker incidence count");
 assert(capSum===2*(3*e-6*n+6)&&chordSum<=capSum,"finite double-blocker count");
 return {u2,u3,linkSum,chordSum,capSum,all};
}
const keys=["charts","orientations","sideLookups","oldFacets","singleOutsideFacets","contactOrientations","contactPowers","pairChecks","unlockerIdentityChecks","tripleIdentityChecks",...extraKeys];
const totals=Object.fromEntries(keys.map(k=>[k,0]));
function run({label,P,strong}){
 const X=P.map(x=>x.map(BigInt)),n=X.length,stats=Object.fromEntries(keys.map(k=>[k,0]));
 const control=contactTable(X,stats),tab=control.tab;
 let H=new Set;for(const S of C(X.map((_,i)=>i),3)){const signs=X.map((_,i)=>i).filter(i=>!S.includes(i)).map(y=>sg(detUnitRows([...S,y].map(i=>[1n,...X[i]]))));if(signs.every(z=>z==signs[0]))S.forEach(i=>H.add(i));}
 const r=audit(X,tab,H.size,control.pairs,stats);
 for(const k of keys)totals[k]+=stats[k];
 return {label,n,h:H.size,e:control.pairs,b3:control.triples,...r,stats};
}
const runs=stocks.map(run);console.log(JSON.stringify({totals,runs},null,2));
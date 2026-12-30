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
 return {tab,pairs:pairs.size,triples:triples.size,triplesList:[...triples].sort((a,b)=>a-b),safeFive:[...C(L,5)].filter(F=>[...C(F,3)].every(T=>!triples.has(mask(T))))};
}
const keys=["charts","orientations","sideLookups","oldFacets","singleOutsideFacets","contactOrientations","contactPowers","pairChecks","unlockerIdentityChecks","tripleIdentityChecks"];
const totals=Object.fromEntries(keys.map(k=>[k,0]));
function run({label,P,strong}){
 const X=P.map(x=>x.map(BigInt)),n=X.length,stats=Object.fromEntries(keys.map(k=>[k,0]));
 const tab=inversionTable(X,stats),control=contactTable(X,stats);
 const u=[0,0,0,0];let e=0;
 for(const [m,U] of tab){assert(control.tab.has(m),"pair inventory");const V=control.tab.get(m);assert((U===null)===(V===null),"pair status mismatch");stats.pairChecks++; if(U===null)e++;else{assert(JSON.stringify(U)===JSON.stringify(V),"full unlocker list mismatch");u[U.length]++;stats.unlockerIdentityChecks++;}}
 assert(e===control.pairs,"pair count");
 // Independently determine old hull h from direct affine facets, not new chart tables.
 let H=new Set;
 for(const S of C(X.map((_,i)=>i),3)){
  const signs=X.map((_,i)=>i).filter(i=>!S.includes(i)).map(y=>sg(detUnitRows([...S,y].map(i=>[1n,...X[i]]))));
  if(signs.every(z=>z==signs[0]))S.forEach(i=>H.add(i));
 }
 const h=H.size, b3=(n-2)*(n-2)+n-h+u.reduce((sum,num,j)=>sum+num*(j-2),0);
 assert(b3===control.triples,"exact-three identity");stats.tripleIdentityChecks++;
 for(const k of keys)totals[k]+=stats[k];
 return {label,n,h,e,u,b3,safeFive:control.safeFive,triplesList:control.triplesList,table:[...tab].sort((a,b)=>a[0]-b[0]),stats};
}
const runs=stocks.map(run);console.log(JSON.stringify({totals,runs},null,2));
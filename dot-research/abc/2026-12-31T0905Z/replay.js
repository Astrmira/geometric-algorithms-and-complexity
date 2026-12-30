// node replay.js input.json
const fs=require("fs"),stocks=JSON.parse(fs.readFileSync(process.argv[2],"utf8")),sg=x=>x>0n?1:x<0n?-1:0,norm=x=>x.reduce((s,y)=>s+y*y,0n),assert=(b,s)=>{if(!b)throw Error(s)};
function* C(A,k,start=0,p=[]){if(!k){yield p;return;}for(let i=start;i<=A.length-k;i++)yield* C(A,k-1,i+1,[...p,A[i]])}
const mask=x=>x.reduce((s,y)=>s|(1<<y),0);
function d4([a,b,c,d]){const m=(i,j)=>a[i]*b[j]-a[j]*b[i],z=(i,j)=>c[i]*d[j]-c[j]*d[i];return m(0,1)*z(2,3)-m(0,2)*z(1,3)+m(0,3)*z(1,2)+m(1,2)*z(0,3)-m(1,3)*z(0,2)+m(2,3)*z(0,1);}
function d3([a,b,c]){return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);}
function d0(X,F,sphere){const o=X[F[0]],D=F.slice(1).map(i=>{const p=X[i].map((v,j)=>v-o[j]);if(sphere)p.push(norm(p));return p;});return sphere?d4(D):d3(D);}
function run({label,P,strong}){
 const X=P.map(p=>p.map(BigInt)),n=X.length,L=X.map((_,i)=>i),V=L.concat(n),facets=[],pairs=new Set,triples=new Set,A=new Map,stats={affine:0,powers:0,linkTests:0};
 for(const F of C(L,4)){const q=sg(d0(X,F,false));assert(q,"affine GP");A.set(mask(F),q);stats.affine++;const inside=[];for(const y of L.filter(x=>!F.includes(x))){const z=sg(d0(X,[...F,y],true));assert(z,"sphere GP");stats.powers++;if(z*q<0)inside.push(y);}
  if(!inside.length)facets.push(F);
  for(const size of [2,3])if(inside.length<=size)for(const Z of C(F,size-inside.length))(size===2?pairs:triples).add(mask([...inside,...Z]));
 }
 const H=new Set;for(const T of C(L,3)){const signs=L.filter(x=>!T.includes(x)).map(y=>A.get(mask([...T,y]))*(T.filter(x=>x>y).length%2?-1:1));if(signs.every(x=>x===signs[0])){facets.push([...T,n]);T.forEach(x=>H.add(x));}}
 const F=facets.length,h=H.size,e=pairs.size,FM=new Map(facets.map(x=>[mask(x),x])),E=new Map,T=new Map;
 for(const f of facets){for(const t of C(f,3)){const m=mask(t);if(!T.has(m))T.set(m,{m,t,facets:[]});T.get(m).facets.push(mask(f));}for(const a of C(f,2)){const m=mask(a);if(!E.has(m))E.set(m,{m,a,deg:0});E.get(m).deg++;}}
 assert(E.size===e+h&&F===E.size-(n+1),"Euler lifted polytope");assert([...T.values()].every(x=>x.facets.length===2)&&T.size===2*F,"each ridge two facets");
 const used=new Set,actualStrong=[];
 for(const R of C(L,2)){const m=mask(R);if(pairs.has(m))continue;const S=L.filter(x=>!R.includes(x)&&triples.has(mask([...R,x])));if(S.length===3)actualStrong.push({T:R,S});}
 assert(actualStrong.length===strong.length&&strong.every(({T:R,S})=>actualStrong.some(({T:U,S:W})=>mask(R)===mask(U)&&mask(S)===mask(W))),"all strong cores");
 for(const{T:R,S}of strong){for(const p of R){const m=mask([...S,p]);assert(FM.has(m)&&!used.has(m),"distinct actual old facets");used.add(m);}assert(T.get(mask(S))?.facets.every(m=>used.has(m)),"shared ridge");}
 const output=[];
 for(const D of [3,4,5,6,7,8,9,10,12,14,16,20,24,32,64]){
  const high=new Set([...E.values()].filter(x=>x.deg>=D).map(x=>x.m)),deg=V.map(i=>V.filter(j=>i!==j&&high.has(mask([i,j]))).length),edges=t=>[...C(t,2)].map(x=>mask(x)),nth=t=>edges(t).filter(x=>high.has(x)).length,lo=[...T.values()].filter(x=>nth(x.t)===0),multi=[...T.values()].filter(x=>nth(x.t)>=2),bad=new Set([...lo,...multi].flatMap(x=>x.facets)),Hcount=high.size;
  assert(Hcount*D<=6*F&&multi.length<=6*Hcount&&bad.size<=2*(lo.length+multi.length),"high triangle bound");
  // Independent link graph checks: for each vertex, count faces with its two incident edges high.
  let linkPairs=0;for(const v of V){const t=[...T.values()].filter(x=>x.t.includes(v)&&x.t.filter(i=>i!==v).every(i=>high.has(mask([v,i]))));assert(t.length<=3*deg[v],"planar high-neighbor induced link edge bound");linkPairs+=t.length;stats.linkTests++;}
  assert(multi.length<=linkPairs,"multi-high triangle charged to a vertex");
  for(const f of facets)if(!bad.has(mask(f))){const H0=[...C(f,2)].filter(a=>high.has(mask(a)));assert(H0.length===2&&new Set(H0.flat()).size===4,"regular facet high perfect matching");}
  const greedy=[],occupied=new Set;for(const x of lo){const a=edges(x.t);if(a.every(y=>!occupied.has(y))){greedy.push(x.t);a.forEach(y=>occupied.add(y));}}
  assert(lo.length<=3*D*greedy.length,"low triangle packing");
  const groups=V.map(()=>[]);let badCores=0,goodCores=0;
  for(const {T:R,S} of strong){if(R.some(p=>bad.has(mask([...S,p])))){badCores++;continue;}const H0=[...C(S,2)].filter(a=>high.has(mask(a)));assert(H0.length===1,"regular shared ridge exactly one high");const c=S.find(x=>!H0[0].includes(x));assert(R.every(p=>high.has(mask([c,p]))),"owner high neighbors of residual blocker");groups[c].push({owner:R,edge:H0[0]});goodCores++;}
  assert(badCores<=bad.size&&goodCores+badCores===strong.length,"core injection");
  const groupCount=[];for(const c of V){const g=groups[c],usedF=new Set,vertices=new Set;for(const x of g){const [a,b]=x.edge;for(const p of x.owner){vertices.add(p);const m=mask([c,p,a,b]);assert(FM.has(m)&&!usedF.has(m),"planar link path uses distinct faces");usedF.add(m);}}
   assert(vertices.size<=deg[c]&&g.length<=3*vertices.size,"planar restricted blocker graph degree bound");if(g.length)groupCount.push({c,owners:vertices.size,edges:g.length,highNeighbors:deg[c]});}
  assert(goodCores<=6*Hcount&&strong.length<=2*lo.length+18*Hcount,"global transfer");
  output.push({D,H:Hcount,lowTriangles:lo.length,multiHighTriangles:multi.length,badFacets:bad.size,greedyLowPacking:greedy.length,badCores,goodCores,groups:groupCount,bound:2*lo.length+18*Hcount});
 }
 return {label,n,h,e,b3:triples.size,F,edges:E.size,triangles:T.size,strong:strong.length,stats,output};
}
console.log(JSON.stringify(stocks.map(run),null,2));
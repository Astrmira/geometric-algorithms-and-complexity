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
 const coreTriangles=[...T.values()].filter(x=>x.facets.some(f=>used.has(f))),coreDeg=new Map;for(const x of coreTriangles)for(const a of C(x.t,2)){const m=mask(a);coreDeg.set(m,(coreDeg.get(m)||0)+1);}assert(coreTriangles.length<=7*strong.length,"core triangle cardinality");assert([...coreDeg.values()].reduce((a,b)=>a+b,0)===3*coreTriangles.length&&3*coreTriangles.length<=21*strong.length,"core degree sum");const output=[],manual=new Set; if(strong.length){const {T:[p,q],S:[a,b,c]}=strong[0],low=new Set([...C([a,b,c,p],2),...C([a,b,c,q],2)].map(mask));for(const m of E.keys())if(!low.has(m))manual.add(m);for(const m of [mask([a,b]),mask([c,p]),mask([c,q])])manual.add(m);} 
 for(const [mode,D] of [...[3,4,5,6,7,8,9,10,12,14,16,20,24,32,64,252].map(D=>["core",D]),["full",6],...(strong.length?[["manual",0]]:[])]){
  const high=mode==="manual"?manual:new Set((mode==="core"?[...coreDeg]:[...E.values()].map(x=>[x.m,x.deg])).filter(([m,d])=>d>=D).map(([m,d])=>m)),deg=V.map(i=>V.filter(j=>i!==j&&high.has(mask([i,j]))).length),edges=t=>[...C(t,2)].map(x=>mask(x)),nth=t=>edges(t).filter(x=>high.has(x)).length,lo=coreTriangles.filter(x=>nth(x.t)===0),multi=coreTriangles.filter(x=>nth(x.t)>=2),bad=new Set([...lo,...multi].flatMap(x=>x.facets).filter(m=>used.has(m))),Hcount=high.size;
  assert((mode!=="core"||Hcount*D<=21*strong.length)&&multi.length<=6*Hcount&&bad.size<=2*(lo.length+multi.length),"high triangle bound");
  // Independent link graph checks: for each vertex, count faces with its two incident edges high.
  let linkPairs=0;const wedgeSets=V.map(()=>new Set);for(const v of V){const t=coreTriangles.filter(x=>x.t.includes(v)&&x.t.filter(i=>i!==v).every(i=>high.has(mask([v,i]))));for(const x of t)wedgeSets[v].add(mask(x.t.filter(i=>i!==v)));assert(t.length===wedgeSets[v].size&&t.length<=3*deg[v],"planar high-neighbor induced link edge bound");linkPairs+=t.length;stats.linkTests++;}const wedgeCount=coreTriangles.reduce((s,x)=>{const k=nth(x.t);return s+k*(k-1)/2;},0);assert(wedgeCount===linkPairs,"wedge incidence identity");
  assert(multi.length<=linkPairs,"multi-high triangle charged to a vertex");
  for(const f of facets)if(used.has(mask(f))){if(!bad.has(mask(f))){const H0=[...C(f,2)].filter(a=>high.has(mask(a)));assert(H0.length===2&&new Set(H0.flat()).size===4,"regular facet high perfect matching");}else{const charge=[...C(f,3)].reduce((s,t)=>{const k=nth(t);return s+(k===0?1:k*(k-1)/2);},0);assert(charge>=2,"irregular facet parity charge");}}
  const greedy=[],occupied=new Set;for(const x of lo){const a=edges(x.t);if(a.every(y=>!occupied.has(y))){greedy.push(x.t);a.forEach(y=>occupied.add(y));}}
  if(mode==="core")assert(lo.length<=(3*D-5)*greedy.length,"low triangle packing");
  const groups=V.map(()=>[]);let badCores=0,goodCores=0;
  for(const {T:R,S} of strong){if(R.some(p=>bad.has(mask([...S,p])))){badCores++;continue;}const H0=[...C(S,2)].filter(a=>high.has(mask(a)));assert(H0.length===1,"regular shared ridge exactly one high");const c=S.find(x=>!H0[0].includes(x));assert(R.every(p=>high.has(mask([c,p]))),"owner high neighbors of residual blocker");groups[c].push({owner:R,edge:H0[0]});goodCores++;}
  assert(badCores<=bad.size&&badCores<=lo.length+wedgeCount&&goodCores+badCores===strong.length,"core injection and parity wedge charge");
  const groupCount=[];for(const c of V){const g=groups[c],usedF=new Set,vertices=new Set;for(const x of g){const [a,b]=x.edge;assert(!high.has(mask([c,a]))&&!high.has(mask([c,b])),"crossed link edge has two low endpoints");assert(!E.has(mask(x.owner))&&!wedgeSets[c].has(mask(x.owner)),"owner absent full graph / no duplicate");for(const p of x.owner){vertices.add(p);const m=mask([c,p,a,b]);assert(FM.has(m)&&!usedF.has(m),"planar link path uses distinct faces");usedF.add(m);}}
   assert(vertices.size<=deg[c]&&g.length<=3*vertices.size&&wedgeSets[c].size+g.length<=3*deg[c],"unified planar blocker wedge drawing");if(g.length)groupCount.push({c,owners:vertices.size,edges:g.length,highNeighbors:deg[c]});}
  assert(goodCores+wedgeCount<=6*Hcount&&strong.length<=lo.length+6*Hcount,"new combined global transfer");if(mode==="core"){assert(D*strong.length<=D*lo.length+126*strong.length,"direct core degree transfer");if(D===252)assert(strong.length<=1502*greedy.length,"direct packing transfer using greedy witness");}
  output.push({mode,D,H:Hcount,lowTriangles:lo.length,multiHighTriangles:multi.length,badFacets:bad.size,greedyLowPacking:greedy.length,badCores,goodCores,groups:groupCount,wedgeCount,bound:lo.length+6*Hcount});
 }
 return {label,n,h,e,b3:triples.size,F,edges:E.size,triangles:T.size,coreTriangles:coreTriangles.length,strong:strong.length,stats,output};
}
console.log(JSON.stringify(stocks.map(run),null,2));
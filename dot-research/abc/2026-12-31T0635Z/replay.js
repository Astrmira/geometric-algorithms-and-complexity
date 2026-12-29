// node reciprocal-replay.js input.json
const fs=require("fs"),stocks=JSON.parse(fs.readFileSync(process.argv[2],"utf8"));
const sg=x=>x>0n?1:x<0n?-1:0, norm=x=>x.reduce((s,y)=>s+y*y,0n),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],assert=(b,s)=>{if(!b)throw Error(s)},mask=x=>x.reduce((s,y)=>s|(1<<y),0);
function* C(A,k,start=0,p=[]){if(!k){yield p;return;}for(let i=start;i<=A.length-k;i++)yield* C(A,k-1,i+1,[...p,A[i]])}
function det4([a,b,c,d]){const m=(i,j)=>a[i]*b[j]-a[j]*b[i],z=(i,j)=>c[i]*d[j]-c[j]*d[i];return m(0,1)*z(2,3)-m(0,2)*z(1,3)+m(0,3)*z(1,2)+m(1,2)*z(0,3)-m(1,3)*z(0,2)+m(2,3)*z(0,1);}
function det3([a,b,c]){return dot(a,cross(b,c))}
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r;}return a;};
function primitive(A){const d=A.reduce((s,v)=>gcd(s,v),0n);return A.map(x=>x/d)}
const keys=["charts","affineTests","truePairs","positiveGroups","negativeGroups","supportChecks","couplingChecks","liftedWeightDeterminants","planarOrientationTests","upperFacetTests","planarHullTests","actualCapFaceChecks","commonNewEdges","linkVertexChecks","linkEdgeChecks","linkCensus","innerVertexDisjointChecks","innerVerticesA","innerVerticesB","crossingCandidates","properCrossings","crossingWeightChecks"];
const totals=Object.fromEntries(keys.map(k=>[k,0]));
function run({label,P,strong}){
 const X=P.map(x=>x.map(BigInt)),n=X.length,L=X.map((_,i)=>i),N=n,stats=Object.fromEntries(keys.map(k=>[k,0])),charts=[];
 function chart(a){
  const Q=[],Y=[...L.filter(i=>i!==a),N],D=new Map,hull=[],V=new Set,oldEdges=new Set,newFaces=new Map(Y.map(i=>[i,[]]));
  for(const x of Y){if(x===N)Q[x]=[1n,0n,0n,0n];else{const d=X[x].map((v,i)=>v-X[a][i]);Q[x]=primitive([norm(d),...d]);}}
  for(const F of C(Y,4)){let d=sg(det4(F.map(i=>Q[i])));assert(d,"chart rank");D.set(mask(F),d);stats.affineTests++}
  for(const F of C(Y,3)){let P=[],M=[];for(const y of Y.filter(i=>!F.includes(i))){const d=D.get(mask([...F,y]))*(F.filter(x=>x>y).length%2?-1:1);(d>0?P:M).push(y);}
   if(!P.length||!M.length){hull.push(F);F.forEach(i=>V.add(i));for(const T of C(F,2))oldEdges.add(mask(T));}
   else for(const Z of [P,M])if(Z.length===1)newFaces.get(Z[0]).push(F);
  }
  stats.charts++;return {Q,Y,hull,V,oldEdges,newFaces};
 }
 for(const a of L)charts[a]=chart(a);
 function truePair(a,b){return charts[a].V.has(b)}
 function afterDelete(a,b,c){return charts[a].V.has(b)||charts[a].newFaces.get(c).some(F=>F.includes(b));}
 const groups=[];
 for(const [a,b] of C(L,2))if(truePair(a,b)){
  assert(truePair(b,a),"symmetric true pair");
  const Q=charts[a].Q,Y=charts[a].Y.filter(i=>i!==b),B=Q[b],Z=[],E=[];
  for(const i of Y){const R=Q[i];Z[i]=R.slice(1).map((x,k)=>x*B[0]-B[k+1]*R[0]);E[i]=R[0]*B[0];}
  let d=[0n,0n,0n];const link=[];
  for(const F of charts[a].hull.filter(F=>F.includes(b))){
   const T=F.filter(i=>i!==b),y=Y.find(i=>!T.includes(i));const z=primitive(cross(Z[T[0]],Z[T[1]])),sign=sg(dot(z,Z[y]));assert(sign,"facet");d=d.map((v,j)=>v+BigInt(sign)*z[j]);link.push(mask(T));
  }
  d=primitive(d);let omit=d.findIndex(x=>x!==0n),xy=[0,1,2].filter(i=>i!==omit),W=[],W2=[],R=[];
  for(const i of Y){
   const l=dot(d,Z[i]);assert(l>0n,"strict supporting direction");stats.supportChecks++;
   const z2=norm(Z[i]);W[i]=[l,Z[i][xy[0]],Z[i][xy[1]],E[i]];W2[i]=[l*E[i],E[i]*Z[i][xy[0]],E[i]*Z[i][xy[1]],z2];
   // The homogeneous rows have respective positive denominators l and lE.
   assert(W[i][3]*W2[i][3]*l*l===z2*W[i][0]*W2[i][0],"reciprocal norm square identity"); // equivalent after multiplying both weight denominators
   stats.couplingChecks++;
   W[i]=primitive(W[i]);W2[i]=primitive(W2[i]);R[i]=W[i].slice(0,3);
  }
  const D3=new Map,D4=[new Map,new Map];
  for(const F of C(Y,3)){const z=sg(det3(F.map(i=>R[i])));assert(z,"planar GP");D3.set(mask(F),z);stats.planarOrientationTests++;}
  for(const F of C(Y,4))for(let k=0;k<2;k++){const Z=k===0?W:W2,z=sg(det4(F.map(i=>Z[i])));assert(z,"weighted GP");D4[k].set(mask(F),z);stats.liftedWeightDeterminants++;}
  const faces=[new Set,new Set],edges=[new Set,new Set],hEdges=[];
  for(const T of C(Y,2)){const pos=Y.filter(i=>!T.includes(i)).map(y=>D3.get(mask([...T,y]))*(T.filter(x=>x>y).length%2?-1:1));stats.planarHullTests++;if(pos.every(z=>z===pos[0]))hEdges.push(mask(T));}
  assert(hEdges.length===link.length&&hEdges.every(e=>link.includes(e)),"planar polygon matches actual link");stats.linkCensus++;stats.linkEdgeChecks+=hEdges.length;stats.linkVertexChecks+=hEdges.length;
  for(const F of C(Y,3)){
   const d0=D3.get(mask(F));
   for(let k=0;k<2;k++){
    let good=true;for(const y of Y.filter(i=>!F.includes(i))){const z=D4[k].get(mask([...F,y]))*(F.filter(x=>x>y).length%2?-1:1);stats.upperFacetTests++;if(z*d0>0){good=false;break;}}
    if(good){faces[k].add(mask(F));for(const T of C(F,2))edges[k].add(mask(T));}
   }
  }
  for(let k=0;k<2;k++){const expected=(k===0?charts[a].newFaces.get(b):charts[b].newFaces.get(a)).map(mask);assert(faces[k].size===expected.length&&expected.every(f=>faces[k].has(f)),"exact cap triangles equal reciprocal upper faces");stats.actualCapFaceChecks+=expected.length;}
  
  const bitLink=hEdges.reduce((r,m)=>r|m,0),capV=faces.map(F=>[...F].reduce((r,m)=>r|m,0));
  assert((capV[0]&capV[1])===bitLink,"upper interior vertex sets disjoint");stats.innerVertexDisjointChecks++;
  const pc=m=>m.toString(2).replace(/0/g,"").length;stats.innerVerticesA+=pc(capV[0]&~bitLink);stats.innerVerticesB+=pc(capV[1]&~bitLink);
  const orient=(A,D)=>{let inv=0;for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)if(A[i]>A[j])inv++;return D.get(mask(A))*(inv%2?-1:1);};
  const crossGot=[];
  for(const T of C(L.filter(i=>bitLink&1<<i),2)){
   const [p,q]=T;if(truePair(p,q))continue;stats.crossingCandidates++;let good=[true,true];
   for(const U of C(Y.filter(i=>i!==p&&i!==q),2)){
    const [u,v]=U;if(orient([p,q,u],D3)*orient([p,q,v],D3)>=0||orient([u,v,p],D3)*orient([u,v,q],D3)>=0)continue;
    stats.properCrossings++;const cof=-orient([q,u,v],D3);
    for(let k=0;k<2;k++){stats.crossingWeightChecks++;if(orient([p,q,u,v],D4[k])*cof<0)good[k]=false;}
   }
   if(good[0]&&good[1])crossGot.push(mask(T));
  }
  crossGot.sort((a,b)=>a-b);
  const got=[...edges[0]].filter(m=>edges[1].has(m)&&!(m&1<<N)).map(m=>L.filter(i=>m&1<<i)).filter(([p,q])=>!truePair(p,q)).map(mask).sort((a,b)=>a-b);
  const expected=[...C(L.filter(i=>i!==a&&i!==b),2)].filter(([p,q])=>!truePair(p,q)&&afterDelete(p,q,a)&&afterDelete(p,q,b)).map(mask).sort((a,b)=>a-b);
  assert(JSON.stringify(got)===JSON.stringify(expected),"complete double unlocker common upper edge list");assert(JSON.stringify(got)===JSON.stringify(crossGot),"strict crossing-only criterion");
  stats.truePairs++;stats.commonNewEdges+=got.length;if(got.length)stats.positiveGroups++;else stats.negativeGroups++;
  if(got.length)groups.push({a,b,link:hEdges,common:got,capA:[...faces[0]],capB:[...faces[1]]});
 }
 for(const k of keys)totals[k]+=stats[k];return {label,n,stats,groups};
}
const runs=stocks.map(run);console.log(JSON.stringify({totals,runs},null,2));
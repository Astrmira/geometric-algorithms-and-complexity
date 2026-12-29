
"use strict";
const assert=(x,m)=>{if(!x)throw Error(m||"assert")};
const sum=a=>a.reduce((s,x)=>s+x,0);
const bitlen=x=>x===0n?0:x.toString(2).length;
const key=v=>v.map(String).join(",");
function treeLight(V){
  const n=V.length,d=V[0].length,lights=V.map(()=>[]);let branches=0,unarySkipped=0,maxExponent=0;
  const maxbit=(ids)=>{
    let b=0,first=V[ids[0]];
    for(const i of ids)for(let j=0;j<d;j++)b=Math.max(b,bitlen(V[i][j]^first[j]));
    return b;
  };
  function rec(ids,parentExp){
    const e=maxbit(ids);if(!e)return;
    assert(e<=parentExp,"compressed ancestors monotone");
    unarySkipped+=parentExp-e;branches++;maxExponent=Math.max(maxExponent,e);
    const groups=new Map();
    for(const i of ids){
      const ky=key(V[i].map(x=>(x>>BigInt(e-1))&1n));
      if(!groups.has(ky))groups.set(ky,[]);
      groups.get(ky).push(i);
    }
    assert(groups.size>=2,"real branch");
    const ar=[...groups.entries()].sort((a,b)=>b[1].length-a[1].length||a[0].localeCompare(b[0]));
    for(let k=0;k<ar.length;k++){
      const ids2=ar[k][1];
      if(k){assert(ids2.length*2<=ids.length);for(const i of ids2)lights[i].push(e)}
      rec(ids2,e-1);
    }
  }
  let root=Math.max(...V.flat().map(bitlen))+1;
  rec(V.map((_,i)=>i),root);
  for(const L of lights)assert(L.length<=Math.floor(Math.log2(n)+1e-10),"light path length bound");
  return {lights,branches,unarySkipped,maxExponent,maxLight:Math.max(...lights.map(x=>x.length)),lightOccurrences:sum(lights.map(x=>x.length))};
}
function checkStock(V,T,cluster,q){
  const {cubeExp:e,origin,labels}=cluster,d=V[0].length;
  const ID=origin.map(x=>x>>BigInt(e));
  assert(origin.every(x=>x%(1n<<BigInt(e))===0n),"dyadic origin");
  const inCell=(v)=>v.every((x,i)=>(x>>BigInt(e))===ID[i]);
  let curr=V.map((v,i)=>inCell(v)?i:-1).filter(i=>i>=0);
  assert(labels.every(i=>curr.includes(i)),"selected actual containing cell");
  for(let j=1;j<=q;j++){
    const ell=e-j,groups=new Map();
    for(const i of curr){
      const ky=key(V[i].map(x=>x>>BigInt(ell)));
      if(!groups.has(ky))groups.set(ky,[]);
      groups.get(ky).push(i);
    }
    const arr=[...groups.values()].sort((a,b)=>b.length-a.length||
      key(V[a[0]].map(x=>(x>>BigInt(ell))&1n)).localeCompare(key(V[b[0]].map(x=>(x>>BigInt(ell))&1n))));
    curr=arr[0];
  }
  const H=new Set(curr),removed=labels.filter(i=>H.has(i)),keep=labels.filter(i=>!H.has(i));
  assert(removed.length<=2,"tiny descendant at most two parabolic projected marks");
  let groupChecks=0,possibleSum=0,maxGroup=0;
  for(const p of keep){
    const allowed=new Set();
    for(const l of T.lights[p])for(let j=0;j<q;j++)allowed.add(l+j);
    assert(allowed.has(e),"actual parent in mark's light-ancestor dictionary");
    assert(allowed.size<=q*Math.floor(Math.log2(V.length)+1e-10),"few scale codes");
    possibleSum+=allowed.size;maxGroup=Math.max(maxGroup,allowed.size);groupChecks++;
  }
  return {stockCellMass:V.filter(inCell).length,heavyDescendantMass:H.size,removed:removed.length,groupChecks,possibleSum,maxGroup};
}
function makeClusters(specs){
  let pts=[],clusters=[],Q=[];
  const L=128n,k=64,B=14;
  for(const [ex,ey] of specs){
    const scale=Math.max(ex,ey),Sx=1n<<BigInt(ex),Sy=1n<<BigInt(ey),dx=Sx>>BigInt(B),dy=Sy>>BigInt(B);
    const ox=1n<<BigInt(scale+3),oy=0n,oz=0n;
    const labels=[];
    for(let g=0;g<k;g++){
      const i=BigInt(g);labels.push(pts.length);pts.push([ox+i*L*dx,oy+i*i*dy,oz]);
    }
    // Far more stock labels in the extremely tiny corner, so the first
    // heavy path stays there while the query's parabolic marks escape.
    for(let g=0;g<97;g++)pts.push([ox+1n+BigInt(g),oy+1n,oz+1n]);
    clusters.push({ex,ey,ox,oy,oz,labels});
    Q.push([ox+Sx/2n,oy+Sy/2n,oz,1n<<BigInt(scale)]);
  }
  assert(new Set(pts.map(key)).size===pts.length);
  // Exact determinant bound for the normalized parabolic marks.
  // min determinant = 2/L^3 > maximum 16*4*F^-12 for strip triples.
  const F=256n;assert(2n*F**12n>64n*L**3n,"dispersion by triple determinant");
  let triples=0;
  for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)for(let l=j+1;l<k;l++){
    const det=BigInt((j-i)*(l-i)*(l-j));assert(det*F**12n>64n*L**3n);triples++;
  }
  // Literal sphere strictness and every selected mark hit its intended ball.
  let sphereChecks=0,hits=0,minSelected=Infinity;
  for(let j=0;j<Q.length;j++){
    const [a,b,c,r]=Q[j],inside=new Set();
    for(let i=0;i<pts.length;i++){
      const [x,y,z]=pts[i],f=(x-a)**2n+(y-b)**2n+(z-c)**2n-r*r;
      assert(f!==0n,"strict sphere");if(f<0n)inside.add(i);sphereChecks++;
    }
    assert(clusters[j].labels.every(i=>inside.has(i)),"real marked points hit sphere");
    assert(inside.size===161,"exact separated cluster sphere");
    minSelected=Math.min(minSelected,clusters[j].labels.length/inside.size);hits+=inside.size;
  }
  return {pts,clusters,sphereChecks,hits,minSelected,triples,F:String(F)};
}
const q=100; // ceil(log2(4 sqrt3 F^12))=99 for F=256; choose >=99
const iso=makeClusters([[200,200],[2000,2000],[8000,8000],[16000,16000]]);
const I=treeLight(iso.pts),isoTests=iso.clusters.map(c=>checkStock(iso.pts,I,{cubeExp:c.ex,origin:[c.ox,c.oy,c.oz],labels:c.labels},q));
const ani=makeClusters([[200,4000],[9000,300],[600,15000]]);
const X=ani.pts.map(p=>[p[0]]),Y=ani.pts.map(p=>[p[1]]);
const TX=treeLight(X),TY=treeLight(Y),aniTests=ani.clusters.map(c=>{
  const a=checkStock(X,TX,{cubeExp:c.ex,origin:[c.ox],labels:c.labels},q);
  const b=checkStock(Y,TY,{cubeExp:c.ey,origin:[c.oy],labels:c.labels},q);
  // Recover both codes simultaneously for every point escaping both.
  const all=c.labels.filter(p=>TX.lights[p].some(l=>l<=c.ex&&l>c.ex-q)&&TY.lights[p].some(l=>l<=c.ey&&l>c.ey-q));
  assert(all.length>=c.labels.length-4,"two-axis union deletion bound");
  return {ex:c.ex,ey:c.ey,ratioLog2:Math.abs(c.ex-c.ey),x:a,y:b,bothEscapes:all.length};
});
const comb=[[0n]];for(let j=1;j<=42;j++)comb.push([1n<<BigInt(512*j)]);
const C=treeLight(comb);assert(C.maxExponent>=21000&&C.lights[0].length===0&&C.maxLight<=1,"unbounded pure heavy comb");
const slim=T=>{let {lights,...r}=T;return r};
const result={q,iso:{points:iso.pts.length,triplesPerNormalizedCluster:iso.triples,sphereChecks:iso.sphereChecks,hits:iso.hits,retainedFraction:iso.minSelected,maxBits:Math.max(...iso.pts.flat().map(bitlen)),tree:slim(I),tests:isoTests},anisotropic:{points:ani.pts.length,triplesPerNormalizedCluster:ani.triples,sphereChecks:ani.sphereChecks,hits:ani.hits,retainedFraction:ani.minSelected,maxBits:Math.max(...ani.pts.flat().map(bitlen)),treeX:slim(TX),treeY:slim(TY),tests:aniTests},comb:{points:comb.length,...slim(C),coreLights:C.lights[0].length}};
console.log(JSON.stringify(result,null,2));

"use strict";
function analyze(S){
const P=S.P.map(p=>p.map(BigInt)),n=P.length,dot=(a,b)=>a.reduce((s,x,j)=>s+x*b[j],0n),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],det=(a,b,c)=>dot(a,cross(b,c)),sub=(a,b)=>a.map((x,j)=>x-b[j]),sgn=x=>x>0n?1:x<0n?-1:0,assert=(b,m)=>{if(!b)throw Error(S.key+" "+m)};
const pair=new Set(S.pairs),tri=new Set(S.triples);
let result={key:S.key,orderedPairs:0,nonedges:0,rawDet:0,tetraTests:0,containingTetra:0,essentialChecks:0,singleCandidateChecks:0,crossTriangleChecks:0,positiveTriangleCircuits:0,trueSingle:0,doubleCandidateChecks:0,crossPairChecks:0,trueDouble:0,trueDoubleSingleton:0,trueDoubleBalanced:0,syntheticEssential:0,saturated:0,essentialHist:[0,0,0,0],records:[]};
for(let v=0;v<n;v++){
 const U=P.map((p,i)=>i===v?[0n,0n,0n]:sub(p,P[v])),D=U.map((u,i)=>i===v?1n:dot(u,u)); // v slot denotes synthetic origin in inverse space
 for(let x=0;x<n;x++)if(x!==v){
  result.orderedPairs++;
  const ids=Array.from({length:n},(_,i)=>i).filter(i=>i!==x),V=U.map((u,i)=>u.map((ui,j)=>ui*D[x]-U[x][j]*D[i])),L=ids.length,all=(1<<n)-1,mask=all^(1<<x);
  const sign=new Int8Array(n*n*n),index=(i,j,k)=>(i*n+j)*n+k;
  for(let ii=0;ii<L;ii++)for(let jj=ii+1;jj<L;jj++)for(let kk=jj+1;kk<L;kk++){
   let i=ids[ii],j=ids[jj],k=ids[kk],s=sgn(det(V[i],V[j],V[k]));assert(s!==0,"inverse affine degeneracy");result.rawDet++;
   sign[index(i,j,k)]=sign[index(j,k,i)]=sign[index(k,i,j)]=s;sign[index(i,k,j)]=sign[index(k,j,i)]=sign[index(j,i,k)]=-s;
  }
  const s=(i,j,k)=>sign[index(i,j,k)],contains=(a,b,c,d)=>{let t=s(b,c,d);return t===-s(a,c,d)&&t===s(a,b,d)&&t===-s(a,b,c)};
  let count=0,ess=mask;for(let ii=0;ii<L;ii++)for(let jj=ii+1;jj<L;jj++)for(let kk=jj+1;kk<L;kk++)for(let ll=kk+1;ll<L;ll++){
   let a=ids[ii],b=ids[jj],c=ids[kk],d=ids[ll];result.tetraTests++;if(contains(a,b,c,d)){count++;ess&=(1<<a)|(1<<b)|(1<<c)|(1<<d)}
  }
  assert((count===0)===pair.has((1<<v)|(1<<x)),"pair vs inverse convex hull");result.containingTetra+=count;
  if(!count)continue;result.nonedges++;
  const real=ids.filter(i=>i!==v),centers=real.filter(i=>tri.has((1<<v)|(1<<x)|(1<<i))),E=real.filter(i=>ess&(1<<i));
  result.essentialChecks+=real.length;assert(JSON.stringify(E)===JSON.stringify(centers),"essential vs exact triple");assert(E.length<=3,"physical center cap");result.essentialHist[E.length]++;if(ess&(1<<v))result.syntheticEssential++;
  if(E.length===3){result.saturated++;for(let y of ids.filter(i=>!E.includes(i)))assert(contains(...E,y),"triple center cone");}
  const current={v,x,containingTetra:count,ess,E,classes:[]};
  for(let a of real){
    result.singleCandidateChecks++;const W=ids.filter(i=>i!==a);let positive=0,good=true,intersection=mask^(1<<a);
    for(let ii=0;ii<W.length;ii++)for(let jj=ii+1;jj<W.length;jj++)for(let kk=jj+1;kk<W.length;kk++){
      let y=W[ii],z=W[jj],w=W[kk],u=s(a,y,z);result.crossTriangleChecks++;
      if(u===s(a,z,w)&&u===s(a,w,y)){
        positive++;result.positiveTriangleCircuits++;intersection&=(1<<y)|(1<<z)|(1<<w);if(!contains(a,y,z,w))good=false;
      }
    }
    good=good&&positive>0;assert(good===E.includes(a),"single center circuit characterization");
    if(good){result.trueSingle++;assert((intersection|(1<<a))===ess,"single center circuit intersection")}
  }
  for(let ii=0;ii<real.length;ii++)for(let jj=ii+1;jj<real.length;jj++){
   let a=real[ii],b=real[jj],positive=[],negative=[];result.doubleCandidateChecks++;
   for(let y of ids)if(y!==a&&y!==b)(s(a,b,y)>0?positive:negative).push(y);
   let good=positive.length>0&&negative.length>0;
   for(let y of positive)for(let z of negative){result.crossPairChecks++;if(!contains(a,b,y,z))good=false;}
   assert(good===(E.includes(a)&&E.includes(b)),"double center characterization");
   if(good){
    result.trueDouble++;let expected=(1<<a)|(1<<b);
    if(positive.length===1)expected|=1<<positive[0];if(negative.length===1)expected|=1<<negative[0];
    assert(expected===ess,"singleton criterion");
    if(positive.length===1||negative.length===1)result.trueDoubleSingleton++;else result.trueDoubleBalanced++;
    current.classes.push({a,b,positive,negative});
   }
  }
  result.records.push(current);
 }
}
return result;
}

"use strict";
function sphereAudit(S){
 const P=S.P.map(p=>p.map(BigInt)),n=P.length,all=(1<<n)-1,X=P.map(p=>[1n,...p]),N=P.map(p=>p.reduce((a,b)=>a+b*b,0n));
 const ok=(b,msg)=>{if(!b)throw Error(S.key+" "+msg)},count=m=>{let k=0;for(;m;m&=m-1)k++;return k},ids=m=>Array.from({length:n},(_,i)=>i).filter(i=>m&(1<<i)),sort=a=>[...a].sort((a,b)=>a-b),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 function det(rows){if(rows.length===1)return rows[0][0];return rows[0].reduce((d,x,j)=>d+(j&1?-1n:1n)*x*det(rows.slice(1).map(r=>r.filter((_,k)=>k!==j))),0n)}
 function interp(M,values){let D=det(M);ok(D!==0n,"affine degeneracy");let A=M[0].map((_,k)=>det(M.map((r,i)=>r.map((x,j)=>j===k?values[i]:x))));if(D<0n){D=-D;A=A.map(x=>-x)}return {D,A}}
 const dot=(a,b)=>a.reduce((d,x,j)=>d+x*b[j],0n);
 let lower=[],upper=[],pairs=[],triples=[],complement=[],found=new Set,signs=0,raw=0;
 for(let t=1;t<=all;t++)if(count(t)===4){
  let I=ids(t),M=I.map(i=>X[i]),{D,A}=interp(M,I.map(i=>N[i])),positive=0,negative=0,zero=0;
  for(let i=0;i<n;i++){let h=dot(A,X[i])-D*N[i];raw++;if(h>0n)positive|=1<<i;else if(h<0n)negative|=1<<i;else zero|=1<<i}
  ok(zero===t,"four-contact sphere tie");if(!positive)lower.push(t);if(!negative)upper.push(t);
  for(let b=t;;b=(b-1)&t){
   let T=positive|b,k=count(T);
   if((k===2||k===3||k===n-2)&&!found.has(T)){
    let {D:Q,A:W}=interp(M,I.map(i=>T&(1<<i)?1n:-1n));ok(Q===D,"same interpolation denominator");
    let K=1n;for(let x of X){let a=dot(W,x);if(a<0n)a=-a;if(a>=K)K=a+1n}
    let Z=A.map((x,i)=>K*x+W[i]),d=K*D;ok(Z.slice(1).reduce((s,x)=>s+x*x,0n)+4n*d*Z[0]>0n,"invalid radius");
    for(let i=0;i<n;i++){let h=dot(Z,X[i])-d*N[i];ok(T&(1<<i)?h>0n:h<0n,"strict sphere witness");signs++}
    found.add(T);(k===2?pairs:k===3?triples:complement).push(k===n-2?all^T:T);
   }
   if(!b)break;
  }
 }
 const faces=(m,k)=>{let a=[];for(let t=m;t;t=(t-1)&m)if(count(t)===k)a.push(t);return a},edges=T=>new Set(T.flatMap(t=>faces(t,2))),LE=edges(lower),UE=edges(upper),hullFaces=new Map();
 for(let t of lower)for(let f of faces(t,3))hullFaces.set(f,(hullFaces.get(f)||0)+1);
 const HB=sort(edges([...hullFaces].filter(x=>x[1]===1).map(x=>x[0]))),h=count(HB.reduce((a,b)=>a|b,0)),both=sort([...LE].filter(e=>UE.has(e))),upperInternal=sort([...UE].filter(e=>!LE.has(e))),compMissing=sort(complement.filter(e=>!LE.has(e))),p=triples.filter(t=>faces(t,2).filter(e=>LE.has(e)).length===2).length;
 ok(same(sort(LE),sort(pairs))&&same(sort(pairs),sort(S.pairs))&&same(sort(triples),sort(S.triples)),"pair triple inventory");
 ok(same(both,HB)&&HB.length===3*h-6,"upper lower common edge");
 ok(same(upperInternal,compMissing)&&upperInternal.length===upper.length-h+3,"upper complement internal edge");
 ok(p<=3*(n*(n-1)/2-LE.size)-upperInternal.length,"global path bound");
 return {key:S.key,h,lowerTetra:lower.length,upperTetra:upper.length,lowerEdges:LE.size,upperEdges:UE.size,commonEdges:both.length,complementPairs:sort(complement),upperInternal,paths:p,rawComparisons:raw,strictComparisons:signs};
}

function run(data){let A=data.map(analyze),B=data.map(sphereAudit);for(let i=0;i<data.length;i++){let E=A[i].records.filter(r=>r.ess&(1<<r.v)).map(r=>(1<<r.v)|(1<<r.x)),uniq=[...new Set(E)].sort((a,b)=>a-b);if(JSON.stringify(uniq)!==JSON.stringify(B[i].upperInternal)||E.length!==2*uniq.length)throw Error("synthetic/upper cross-audit");}return {inversion:A,spheres:B};}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs");console.log(JSON.stringify(run(JSON.parse(fs.readFileSync(process.argv[2]||"input.json","utf8"))),null,2));}

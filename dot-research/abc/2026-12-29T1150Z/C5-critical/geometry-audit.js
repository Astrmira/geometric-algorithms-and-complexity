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

"use strict";
function coreAudit(S){
 const P=S.P.map(p=>p.map(BigInt)),X=P.map(p=>[1n,...p]),n=P.length,ok=(b,m)=>{if(!b)throw Error(m)},mask=I=>I.reduce((a,b)=>a|1<<b,0),sort=x=>[...x].sort((a,b)=>a-b),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const comb=(k)=>{let a=[];function f(s,t){if(t.length===k){a.push(t);return}for(let i=s;i<n;i++)f(i+1,[...t,i]);}f(0,[]);return a};
 const det=R=>R.length===1?R[0][0]:R[0].reduce((z,x,j)=>z+(j&1?-1n:1n)*x*det(R.slice(1).map(row=>row.filter((_,k)=>k!==j))),0n);
 let D4=new Map;for(let I of comb(4)){let d=det(I.map(i=>X[i]));ok(d!==0n,"coplanar");D4.set(mask(I),d);}
 const six=comb(6),core=new Set(S.core.filter(i=>i>=672).map(i=>i-672)),missing=[],separators=[];let contained=0,affineChecks=0,separatorChecks=0;
 for(let q=0;q<six.length;q++){
  let I=six[q],found=null;for(let j=0;j<6&&!found;j++){
   let J=I.filter((_,k)=>k!==j),m=mask(J),W=J.map((i,k)=>(k&1?-1n:1n)*D4.get(m^(1<<i)));
   let signs=W.map((w,k)=>(I.indexOf(J[k])&1?-1n:1n)*w);if(signs.every(w=>w>0n)||signs.every(w=>w<0n))found={J,W};
  }
  if(found){contained++;for(let j=0;j<4;j++){ok(found.W.reduce((z,w,i)=>z+w*X[found.J[i]][j],0n)===0n,"circuit equality");affineChecks++;}}
  else{
   ok(!core.has(q),"retained conflict failed");missing.push(mask(I));let witness=null;
   for(let L of comb(4).filter(L=>L.every(i=>I.includes(i)))){
    let M=L.map(i=>X[i]),rhs=L.map(i=>I.indexOf(i)&1?-1n:1n),D=det(M),A=M[0].map((_,j)=>det(M.map((r,i)=>r.map((x,k)=>k===j?rhs[i]:x))));if(D<0n){D=-D;A=A.map(x=>-x);}
    if(I.every((i,j)=>A.reduce((z,x,k)=>z+x*X[i][k],0n)*(j&1?-1n:1n)>=D)){witness={D,A};break;}
   }
   ok(!!witness,"strict separator absent");
   for(let j=0;j<6;j++){ok(witness.A.reduce((z,x,k)=>z+x*X[I[j]][k],0n)*(j&1?-1n:1n)>0n,"strict separator");separatorChecks++;}
   separators.push({mask:mask(I),den:String(witness.D),coeff:witness.A.map(String)});
  }
 }
 ok(same(sort(missing),sort(S.missingAlternations)),"missing intersection inventory");
 let R=sphereAudit(S),all=(1<<n)-1,pc=m=>{let r=0;for(;m;m&=m-1)r++;return r},hit=new Uint8Array(1<<n);for(let t of S.triples){let f=all^t;for(let x=f;x;x&=x-1)for(let y=x&(x-1);y;y&=y-1)hit[t|(x&-x)|(y&-y)]=1}
 let safe=[];for(let m=1;m<=all;m++)if(pc(m)===5&&!hit[m])safe.push(m);ok(same(safe,S.safe),"safe five inventory");
 return {key:S.key,contained,missingCount:missing.length,coreChecks:core.size,affineChecks,separatorChecks,exactPairs:S.pairs.length,exactTriples:S.triples.length,safeFive:safe.length,sphereRaw:R.rawComparisons,sphereStrict:R.strictComparisons,separators};
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs");console.log(JSON.stringify(coreAudit(JSON.parse(fs.readFileSync(process.argv[2]||"geometry-input.json","utf8"))),null,2));}

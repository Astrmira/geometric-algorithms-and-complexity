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
function actualFlipAudit(S){
 const n=13,P=S.P.map(p=>p.map(BigInt)),X=P.map(p=>[1n,...p]),Q=S.flippedMask,mask=I=>I.reduce((s,i)=>s|1<<i,0),pc=m=>{let r=0;for(;m;m&=m-1)r++;return r},ok=(b,m)=>{if(!b)throw Error(S.key+" "+m)},sep=I=>I.every(i=>!I.includes((i+1)%n)),tr=new Set(S.triples);
 function comb(n,k){let A=[];function f(s,a){if(a.length===k){A.push(a);return}for(let i=s;i<n;i++)f(i+1,[...a,i]);}f(0,[]);return A;}
 const det=R=>R.length===1?R[0][0]:R[0].reduce((z,x,j)=>z+(j&1?-1n:1n)*x*det(R.slice(1).map(r=>r.filter((_,i)=>i!==j))),0n);
 const D=new Map;for(let I of comb(n,4)){let m=mask(I),d=det(I.map(i=>X[i]));ok(m===Q?d<0n:d>0n,"exact sole flipped orientation");D.set(m,d);}
 const parts=comb(6,3).filter(t=>t.includes(0));let allConflicts=0,separatedConflicts=0,eq=0,tested=0;
 for(let I of comb(n,6))for(let a of parts){let A=a.map(j=>I[j]),M=mask(A),N=mask(I)^M,actual=null;
  for(let j=0;j<6&&!actual;j++){
   let J=I.filter((_,k)=>k!==j),m=mask(J),W=J.map((i,k)=>(k&1?-1n:1n)*D.get(m^(1<<i))),signs=W.map((w,k)=>w*(M&(1<<J[k])?1n:-1n));if(signs.every(w=>w>0n)||signs.every(w=>w<0n))actual={J,W};
  }
  if(actual){allConflicts++;if(sep(A)&&sep(I.filter(i=>N&(1<<i))))separatedConflicts++;ok(!(tr.has(M)&&tr.has(N)),"exact triples violate physical conflict");
   for(let k=0;k<4;k++){ok(actual.W.reduce((z,w,j)=>z+w*X[actual.J[j]][k],0n)===0n,"physical affine dependence");eq++;}
  }
  tested++;
 }
 ok(separatedConflicts===3136,"retained model conflict count");
 let R=sphereAudit(S),all=(1<<n)-1,hit=new Uint8Array(all+1);for(let t of S.triples){let f=all^t;for(let x=f;x;x&=x-1)for(let y=x&(x-1);y;y&=y-1)hit[t|(x&-x)|(y&-y)]=1;}
 let safe=comb(n,5).map(mask).filter(m=>!hit[m]).sort((a,b)=>a-b);ok(JSON.stringify(safe)===JSON.stringify(S.safe),"safe five inventory");
 return {key:S.key,start:S.start,soleFlip:Q,strictOrientations:D.size,allPartitionTests:tested,physicalConflicts:allConflicts,separatedConflicts,affineEquations:eq,exactPairs:S.pairs.length,exactTriples:S.triples.length,safeFive:safe.length,sphereRaw:R.rawComparisons,sphereStrict:R.strictComparisons};
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs");console.log(JSON.stringify(JSON.parse(fs.readFileSync(process.argv[2]||"geometry-input.json","utf8")).map(actualFlipAudit),null,2));}

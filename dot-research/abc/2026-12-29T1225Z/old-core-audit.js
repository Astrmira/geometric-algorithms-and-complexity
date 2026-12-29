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
function flipAudit(S){
 const n=13,all=(1<<n)-1,mask=I=>I.reduce((s,x)=>s|1<<x,0),sep=I=>I.every(i=>!I.includes((i+1)%n)),ok=(v,m)=>{if(!v)throw Error(m)},pc=x=>{let r=0;for(;x;x&=x-1)r++;return r};function comb(k){let R=[];function f(s,a){if(a.length===k){R.push(a);return}for(let i=s;i<n;i++)f(i+1,[...a,i]);}f(0,[]);return R;}
 const V=comb(3).filter(sep),ind=new Set(V.map(mask)),parts=[[0,2,4],[0,2,5],[0,3,5]],allConf=[],B=[];
 for(let I of comb(6))for(let p of parts){let M=mask(p.map(i=>I[i])),m=mask(I),obj={I,M,N:m^M};allConf.push(obj);if(ind.has(M)&&ind.has(m^M))B.push(obj);}
 ok(B.length===3144,"base conflicts");let used=S.core.filter(i=>i>=91).map(i=>i-91);ok(used.length===629&&S.core.length===688,"core");
 function support(T,Q,D){
  let {I,M}=T;for(let j=0;j<6;j++){let J=I.filter((_,k)=>k!==j),m=mask(J),W=J.map((x,k)=>(k&1?-1n:1n)*(D?D.get(m^(1<<x)):(m^(1<<x))===Q?-1n:1n));
   let signs=W.map((w,k)=>w*(M&(1<<J[k])?1n:-1n));if(signs.every(w=>w>0n)||signs.every(w=>w<0n))return {J,W};
  }return null;
 }
 const Q4=comb(4).map(mask),good=[],badGP=[],cyclicWindows=Array.from({length:n},(_,i)=>mask([0,1,2,3].map(k=>(i+k)%n))),windowSet=new Set(cyclicWindows);
 for(let Q of Q4){
  if(used.every(j=>support(B[j],Q,null)))good.push(Q);
  let J=Array.from({length:n},(_,i)=>i).filter(i=>Q&(1<<i)),out=Array.from({length:n},(_,i)=>i).filter(i=>!(Q&(1<<i))),bad=false;
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(out.some(x=>J[i]<x&&x<J[j])&&out.some(x=>x<J[i]||x>J[j]))bad=true;
  ok(bad===!windowSet.has(Q),"Plucker interlacement characterization");if(bad)badGP.push(Q);
 }
 const rev=m=>{let r=0;for(let i=0;i<n;i++)if(m&(1<<i))r|=1<<(n-1-i);return r},both=new Set([...good,...good.map(rev)]);
 ok(good.length===446&&both.size===555&&badGP.length===702,"flip counts");
 const goodWindows=cyclicWindows.filter(m=>both.has(m));ok(goodWindows.length===5,"window coverage");
 // Actual one-flip control (independent spatial determinant and contact spheres).
 let P=S.P.map(p=>p.map(BigInt)),X=P.map(p=>[1n,...p]),D=new Map,neg=[];
 const det=R=>R.length===1?R[0][0]:R[0].reduce((z,x,j)=>z+(j&1?-1n:1n)*x*det(R.slice(1).map(r=>r.filter((_,k)=>k!==j))),0n);
 for(let I of comb(4)){let d=det(I.map(i=>X[i]));ok(d!==0n,"generic actual");let m=mask(I);D.set(m,d);if(d<0n)neg.push(m);}
 ok(neg.length===1&&neg[0]===S.flippedMask,"sole actual flip");let eq=0;
 for(let j of used){let W=support(B[j],null,D);ok(!!W,"actual core conflict");for(let a=0;a<4;a++){ok(W.W.reduce((z,w,i)=>z+w*X[W.J[i]][a],0n)===0n,"actual affine circuit");eq++;}}
 let sepCount=allConf.filter(B=>!support(B,null,D)).length,retainedLost=B.filter(B=>!support(B,null,D)).length;
 let R=sphereAudit(S),hit=new Uint8Array(all+1);for(let t of S.triples){let f=all^t;for(let x=f;x;x&=x-1)for(let y=x&(x-1);y;y&=y-1)hit[t|(x&-x)|(y&-y)]=1}
 let safe=comb(5).map(mask).filter(m=>!hit[m]).sort((a,b)=>a-b);ok(JSON.stringify(safe)===JSON.stringify(S.safe),"safe inventory");
 return {abstractFlips:Q4.length,goodForward:good.length,goodWithReversal:both.size,GPExcluded:badGP.length,cyclicWindows,goodWindows,actualFlippedMask:neg[0],actualStrictOrientations:D.size,coreConflicts:used.length,actualAffineChecks:eq,lostAllConflicts:sepCount,lostSeparatedConflicts:retainedLost,actualPairs:S.pairs.length,actualTriples:S.triples.length,safeFive:safe.length,sphereRaw:R.rawComparisons,sphereStrict:R.strictComparisons};
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs");console.log(JSON.stringify(flipAudit(JSON.parse(fs.readFileSync(process.argv[2]||"geometry-input.json","utf8"))),null,2));}

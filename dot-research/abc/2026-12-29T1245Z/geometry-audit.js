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
function exactCatalog(P0){
 const P=P0.map(p=>p.map(BigInt)),n=P.length,all=(1<<n)-1,N=P.map(p=>p.reduce((s,x)=>s+x*x,0n)),mask=I=>I.reduce((s,i)=>s|1<<i,0),D=new Map,bad2=new Set,bad3=new Set,ok=(v,m)=>{if(!v)throw Error(m)};
 function comb(k){let A=[];function f(s,a){if(a.length===k){A.push(a);return}for(let i=s;i<n;i++)f(i+1,[...a,i]);}f(0,[]);return A;}
 function det4(I){let a=P[I[0]],u=P[I[1]].map((x,j)=>x-a[j]),v=P[I[2]].map((x,j)=>x-a[j]),w=P[I[3]].map((x,j)=>x-a[j]);return u[0]*(v[1]*w[2]-v[2]*w[1])-u[1]*(v[0]*w[2]-v[2]*w[0])+u[2]*(v[0]*w[1]-v[1]*w[0]);}
 for(let I of comb(4)){let d=det4(I);ok(d!==0n,"zero D4");D.set(mask(I),d);}
 for(let I of comb(5)){let m=mask(I),W=I.map((i,j)=>(j&1?-1n:1n)*D.get(m^(1<<i))),E=W.reduce((s,w,j)=>s+w*N[I[j]],0n);ok(E!==0n,"zero E5");let p=0,k=0;for(let j=0;j<5;j++)if(W[j]*E>0n){p|=1<<I[j];k++;}
  if(k===2){bad2.add(p);let f=all^m;for(let x=f;x;x&=x-1)bad3.add(p|(x&-x));}else if(k===3)bad3.add(p);else if(k===1)throw Error("forbidden singleton");
 }
 return {pairs:comb(2).map(mask).filter(m=>!bad2.has(m)),triples:comb(3).map(mask).filter(m=>!bad3.has(m)),D};
}
function actualAudit(S){
 const R=S.homogeneous.map(p=>p.map(BigInt)),gcd=(a,b)=>{while(b){let t=a%b;a=b;b=t}return a},L=R.reduce((a,p)=>a/gcd(a,p[0])*p[0],1n),P=R.map(p=>p.slice(1).map(x=>String(x*(L/p[0])))),Q=exactCatalog(P),n=13,all=(1<<n)-1;
 for(let [m,d] of Q.D)if((d>0n?1:-1)!==((m===S.Q||m===S.R)?-S.commonSign:S.commonSign))throw Error("actual orientation mismatch");
 const R2=sphereAudit({key:S.Q+"_"+S.R,P,pairs:Q.pairs,triples:Q.triples}),pc=m=>{let k=0;for(;m;m&=m-1)k++;return k},hit=new Uint8Array(all+1);for(let t of Q.triples){let f=all^t;for(let x=f;x;x&=x-1)for(let y=x&(x-1);y;y&=y-1)hit[t|(x&-x)|(y&-y)]=1}
 let safe=0,first=-1;for(let m=1;m<=all;m++)if(pc(m)===5&&!hit[m]){safe++;if(first<0)first=m;}
 if(!safe)throw Error("actual sample no safe five");
 return {Q:S.Q,R:S.R,type:S.type,jitter:0,pairs:Q.pairs.length,triples:Q.triples.length,safe,first,raw:R2.rawComparisons,strict:R2.strictComparisons};
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs");console.log(JSON.stringify(JSON.parse(fs.readFileSync(process.argv[2]||"coordinates.json","utf8")).map(actualAudit),null,2));}

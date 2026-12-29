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
function independentLowHull(S){
 const P=S.P.map(p=>p.map(BigInt)),n=16,all=65535,X=P.map(p=>[1n,...p]),N=P.map(p=>p.reduce((s,x)=>s+x*x,0n)),H=S.H,Hmask=H.reduce((m,i)=>m|1<<i,0),inner=all^Hmask,L=BigInt(S.lambdaDen),lam=S.lam.map(p=>p.map(BigInt)),J=S.Jnum.map(BigInt),ok=(v,m)=>{if(!v)throw Error(m)},mask=I=>I.reduce((m,i)=>m|1<<i,0),pc=m=>{let r=0;for(;m;m&=m-1)r++;return r};
 function comb(n,k){let A=[];function f(s,a){if(a.length===k){A.push(a);return}for(let i=s;i<n;i++)f(i+1,[...a,i]);}f(0,[]);return A;}
 function det(R){if(R.length===1)return R[0][0];return R[0].reduce((z,x,j)=>z+(j&1?-1n:1n)*x*det(R.slice(1).map(r=>r.filter((_,k)=>k!==j))),0n);}
 // Independent direct lifted 5x5 determinant, not expansion of norm using the generator's residue.
 let D4=new Map;for(let I of comb(n,4)){let d=det(I.map(i=>X[i]));ok(!!d,"D4");D4.set(mask(I),d);}
 for(let v=0;v<n;v++){for(let k=0;k<4;k++)ok(lam[v].reduce((z,x,j)=>z+x*X[H[j]][k],0n)===L*X[v][k],"lambda equation");ok(J[v]===lam[v].reduce((z,x,j)=>z+x*N[H[j]],0n)-L*N[v],"Jensen equation");}
 let tgt=[...comb(n,2),...comb(n,3)].map(mask),blocked=new Map(tgt.map(t=>[t,[]])),circuits=0,dominanceChecks=0,marginChecks=0;
 for(let I of comb(n,5)){
  let f=mask(I),d=det(I.map(i=>[...X[i],N[i]]));ok(d!==0n,"direct E5");let W=I.map((i,j)=>(j&1?-1n:1n)*D4.get(f^(1<<i))*(d>0n?1n:-1n)),E=d>0n?d:-d,p=0;
  for(let j=0;j<5;j++)if(W[j]>0n)p|=1<<I[j];
  for(let t of tgt)if((t&f)===p){
   let A=0n,B=0n;for(let j=0;j<5;j++){let i=I[j];if(Hmask&(1<<i))continue;if(W[j]>0n)A+=W[j]*J[i];else B-=W[j]*J[i];}
   ok(B>A&&B-A===L*E,"strict margin");marginChecks++;
   for(let k=0;k<4;k++){let sig=t&(1<<H[k])?-1n:1n,num=I.reduce((z,i,j)=>z+((inner&(1<<i))?W[j]*lam[i][k]:0n),0n)*sig,w=I.includes(H[k])?W[I.indexOf(H[k])]:0n;ok(num===-sig*L*w&&num>=0n,"dominance inequality");dominanceChecks++;}
   blocked.get(t).push({f,p,out:pc((f^p)&inner)});
  }
  circuits++;
 }
 let pairs=comb(n,2).map(mask).filter(t=>!blocked.get(t).length),triples=comb(n,3).map(mask).filter(t=>!blocked.get(t).length),ss=(a,b)=>JSON.stringify([...a].sort((x,y)=>x-y))===JSON.stringify([...b].sort((x,y)=>x-y));
 ok(ss(pairs,S.exactPairs)&&ss(triples,S.exactTriples),"direct trace inventory");
 let sr=sphereAudit({key:"full",P:S.P,pairs,triples});
 let byMask=new Map(S.allSafe.map(a=>[a.S,a])),support={},outsideInner={},states=0,safeCount=0;
 for(let I of comb(n,5)){let m=mask(I),T=[];for(let t=m;t;t=(t-1)&m)if(pc(t)===3)T.push(t);if(T.some(t=>!blocked.get(t).length)){ok(!byMask.has(m),"listed safe actually unsafe");continue;}
  safeCount++;ok(byMask.has(m),"missing safe five");let unions=new Set([0]);
  for(let t of T){let next=new Set;for(let a of unions)for(let c of blocked.get(t)){next.add(a|(c.f&~m));states++;}
   let A=Array.from(next).sort((a,b)=>pc(a)-pc(b)||a-b),keep=[];for(let a of A)if(!keep.some(b=>(a&b)===b))keep.push(a);unions=new Set(keep);}
  let k=Math.min(...Array.from(unions).map(pc)),i=Math.min(...Array.from(unions).map(m=>pc(m&inner))),row=byMask.get(m);
  ok(k===row.blockerCount&&i===row.minimumOutsideInner,"independent minimal blocker DP");support[k]=(support[k]||0)+1;outsideInner[i]=(outsideInner[i]||0)+1;
 }
 ok(safeCount===31,"safe count");let small=[];
 // Independent actual lower-dimensional stock contact-sphere check of the selected 9 and each one-blocker removal.
 let B=S.best.blocker,Om=S.best.S,Lmask=B|Om;
 for(let v of [-1,...Array.from({length:n},(_,i)=>i).filter(i=>B&(1<<i))]){
  let m=v<0?Lmask:Lmask^(1<<v),I=Array.from({length:n},(_,i)=>i).filter(i=>m&(1<<i)),Z=I.map(i=>P[i]),k=I.length,OM=I.reduce((s,i,j)=>s|((Om&(1<<i))?1<<j:0),0),XX=Z.map(p=>[1n,...p]),NN=Z.map(p=>p.reduce((s,x)=>s+x*x,0n));
  let real=new Set();for(let F of comb(k,4)){
   let M=F.map(i=>XX[i]),D=det(M),A=M[0].map((_,j)=>det(M.map((r,i)=>r.map((x,a)=>j===a?NN[F[i]]:x))));if(D<0n){D=-D;A=A.map(x=>-x)}
   let pos=0,tie=0;for(let i=0;i<k;i++){let h=XX[i].reduce((s,x,j)=>s+x*A[j],0n)-D*NN[i];if(h>0n)pos|=1<<i;else if(!h)tie|=1<<i;}
   ok(tie===mask(F),"small contact ties");for(let b=tie;;b=(b-1)&tie){let t=pos|b;if(pc(t)===3)real.add(t);if(!b)break}
  }
  let hit=[...real].filter(t=>(t&OM)===t);ok(v<0?hit.length===0:hit.length>0,"selected minimal support actual small stock");
  small.push({removed:v,labels:I,exactTriples:real.size,selectedTripleHits:hit.length});
 }
 return {circuits,marginChecks,dominanceChecks,fullPairCount:pairs.length,fullTripleCount:triples.length,strictSphereChecks:sr.strictComparisons,safeCount,support,outsideInner,DPstates:states,small};
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs");console.log(JSON.stringify(independentLowHull(JSON.parse(fs.readFileSync(process.argv[2]||"input.json","utf8"))),null,2));}

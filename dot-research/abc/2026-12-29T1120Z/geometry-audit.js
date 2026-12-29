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
function geometryAudit(S){
 const n=S.P.length,P=S.P.map(a=>a.map(BigInt)),Q=S.params.map(t=>S.coeff.map(row=>row.reduce((z,a,i)=>z+BigInt(a)*BigInt(t)**BigInt(i),0n))),Dscale=S.perturb?BigInt(S.scale||10n**35n):1n,ok=(b,msg)=>{if(!b)throw Error(S.key+" "+msg)},abs=x=>x<0n?-x:x;
 for(let i=0;i<n;i++)for(let j=0;j<3;j++){let expected=Q[i][j]*Dscale+(S.perturb?BigInt(((i+3)*(i+5)*(j+7)*19)%101-50):0n);ok(P[i][j]===expected,"coordinate formula");}
 function det(R){if(R.length===1)return R[0][0];return R[0].reduce((z,x,j)=>z+(j&1?-1n:1n)*x*det(R.slice(1).map(row=>row.filter((_,k)=>k!==j))),0n);}
 const X=Q.map(q=>[1n,...q]),Y=P.map(q=>[1n,...q]),pc=x=>{let z=0;for(;x;x&=x-1)z++;return z},ids=m=>Array.from({length:n},(_,i)=>i).filter(i=>m&(1<<i));
 let tested=0,rawWeights=0,perturbWeights=0,bMax=0;
 for(let mask=1;mask<1<<n;mask++)if(pc(mask)===6){
  let I=ids(mask),t=I.map(i=>BigInt(S.params[i])),V=1n;
  for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)V*=t[j]-t[i];
  let W=t.map((x,i)=>{let v=t.reduce((z,y,j)=>z*(j===i?1n:x-y),1n);ok(V%v===0n,"integer divided difference");return V/v;});
  ok(W.every((w,i)=>(w>0n)===(i%2===1)),"alternating divided differences");
  for(let j=0;j<4;j++){ok(W.reduce((z,w,i)=>z+w*X[I[i]][j],0n)===0n,"polynomial affine relation");rawWeights++;}
  let M=Array.from({length:4},(_,j)=>I.slice(0,4).map(i=>X[i][j])),d=abs(det(M));ok(d!==0n,"first four independent");
  let L=0n;for(let i=0;i<4;i++){let row=0n;for(let j=0;j<4;j++)row+=abs(det(M.filter((_,k)=>k!==j).map(r=>r.filter((_,k)=>k!==i))));if(row>L)L=row;}
  let sum=W.reduce((z,w)=>z+abs(w),0n),mn=W.slice(0,4).map(abs).reduce((a,b)=>a<b?a:b),b=0;
  while(8n*L>(d<<BigInt(b))||4n*L*sum>(d*mn<<BigInt(b)))b++;
  if(b>bMax)bMax=b;
  let A=Array.from({length:4},(_,j)=>I.slice(0,4).map(i=>Y[i][j])),D=det(A),rhs=Array.from({length:4},(_,j)=>-W[4]*Y[I[4]][j]-W[5]*Y[I[5]][j]);
  ok(D!==0n,"perturbed first four independent");
  let z0=I.slice(0,4).map((_,k)=>det(A.map((r,j)=>r.map((x,i)=>i===k?rhs[j]:x))));
  let Z=z0.map(z=>D<0n?-z:z).concat([W[4]*abs(D),W[5]*abs(D)]);
  ok(Z.every((z,i)=>z*W[i]>0n),"perturbed alternating relation");
  for(let j=0;j<4;j++){ok(Z.reduce((z,w,i)=>z+w*Y[I[i]][j],0n)===0n,"perturbed affine relation");perturbWeights++;}
  tested++;
 }
 if(S.perturb)ok(50n*(1n<<BigInt(bMax))<=Dscale,"certified perturbation radius");
 // Actual triple catalogue and every safe five, using the separate Cramer audit.
 let R=sphereAudit(S),hit=new Uint8Array(1<<n),all=(1<<n)-1;
 for(let t of S.triples){let f=all^t;for(let x=f;x;x&=x-1)for(let y=x&(x-1);y;y&=y-1)hit[t|(x&-x)|(y&-y)]=1}
 let safe=[];for(let m=1;m<=all;m++)if(pc(m)===5&&!hit[m])safe.push(m);
 ok(JSON.stringify(safe)===JSON.stringify(S.safe),"safe five inventory");
 return {key:S.key,alternatingSix:tested,originalAffineChecks:rawWeights,perturbedAffineChecks:perturbWeights,certifiedRadiusPower:bMax,exactPairs:S.pairs.length,exactTriples:S.triples.length,safeFive:safe.length,firstSafe:safe[0],sphereRaw:R.rawComparisons,sphereStrict:R.strictComparisons};
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs");console.log(JSON.stringify(JSON.parse(fs.readFileSync(process.argv[2]||"geometry-input.json","utf8")).map(geometryAudit),null,2));}
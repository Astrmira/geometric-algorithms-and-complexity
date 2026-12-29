"use strict";
function audit(S){
 const n=S.P.length,k=S.k,ok=(b,m)=>{if(!b)throw Error(S.key+" "+m)},mask=I=>I.reduce((s,i)=>s|1<<i,0),pc=m=>{let s=0;for(;m;m&=m-1)s++;return s};
 function comb(n,k){let R=[];function f(s,a){if(a.length===k){R.push(a);return}for(let i=s;i<n;i++)f(i+1,[...a,i]);}f(0,[]);return R;}
 const det=R=>R.length===1?R[0][0]:R[0].reduce((z,x,j)=>z+(j&1?-1n:1n)*x*det(R.slice(1).map(r=>r.filter((_,a)=>a!==j))),0n),dot=(a,b)=>a.reduce((s,x,j)=>s+x*b[j],0n);
 function sphere(P,X,N,I){let M=I.map(i=>X[i]),D=det(M),A=M[0].map((_,j)=>det(M.map((r,i)=>r.map((x,a)=>a===j?N[I[i]]:x))));ok(D!==0n,"strict contact affine");if(D<0n){D=-D;A=A.map(x=>-x);}return {M,D,A,values:X.map((p,i)=>dot(A,p)-D*N[i])};}
 let target=[mask([0,1,2,4]),mask([0,1,3,4]),mask([2,3,0,n-1]),mask([2,3,1,n-1])];for(let i=4;i<n-1;i++)for(let a of [0,1])for(let b of [2,3])target.push(mask([a,b,i,i+1]));ok(target.length===4*k,"analytic target tetra count");
 let base=S.baseline.map(p=>p.map(BigInt)),BX=base.map(p=>[1n,...p]),BN=base.map(p=>p.reduce((s,x)=>s+x*x,0n)),baseChecks=0;
 for(let m of target){let I=Array.from({length:n},(_,i)=>i).filter(i=>m&(1<<i)),R=sphere(base,BX,BN,I);for(let i=0;i<n;i++){ok((m&(1<<i))?R.values[i]===0n:R.values[i]<0n,"baseline strict empty target sphere");baseChecks++;}}
 let P=S.P.map(p=>p.map(BigInt)),X=P.map(p=>[1n,...p]),N=P.map(p=>p.reduce((s,x)=>s+x*x,0n)),lower=[],found=new Set,pairs=[],triples=[],raw=0,strict=0;
 for(let I of comb(n,4)){
  let m=mask(I),R=sphere(P,X,N,I),pos=0,tie=0;R.values.forEach((v,i)=>{raw++;if(v>0n)pos|=1<<i;else if(!v)tie|=1<<i});
  ok(tie===m,"generic sphere");if(!pos)lower.push(m);
  for(let b=m;;b=(b-1)&m){
   let t=pos|b,s=pc(t);if((s===2||s===3)&&!found.has(t)){
    let W=R.M[0].map((_,j)=>det(R.M.map((r,i)=>r.map((x,a)=>a===j?(b&(1<<I[i])?1n:-1n):x))));
    if(det(R.M)<0n)W=W.map(x=>-x);let K=1n;for(let p of X){let d=dot(W,p);if(d<0n)d=-d;if(d>=K)K=d+1n}
    let Z=R.A.map((x,j)=>K*x+W[j]),D=K*R.D;ok(Z.slice(1).reduce((s,x)=>s+x*x,0n)+4n*D*Z[0]>0n,"positive radius");
    for(let i=0;i<n;i++){let v=dot(Z,X[i])-D*N[i];ok(t&(1<<i)?v>0n:v<0n,"true pair/triple perturbation");strict++}
    found.add(t);(s===2?pairs:triples).push(t);
   }
   if(!b)break;
  }
 }
 const same=(a,b)=>JSON.stringify([...a].sort((x,y)=>x-y))===JSON.stringify([...b].sort((x,y)=>x-y));ok(same(pairs,S.pairs)&&same(triples,S.triples)&&same(lower,S.full),"actual independent catalogue");
 ok(target.every(m=>lower.includes(m)),"analytic targets survived jitter");
 let Tface=new Map;for(let m of lower)for(let t=m;t;t=(t-1)&m)if(pc(t)===3)Tface.set(t,(Tface.get(t)||0)+1);
 let f2=[...Tface.keys()].filter(m=>pc(m&15)===2);ok(f2.length===4*k+2&&same(f2,S.cliqueHullEdges),"sharp clique total");
 let hullMask=[...Tface].filter(([m,z])=>z===1).reduce((s,[m])=>s|m,0);ok(hullMask===15,"physical tetra hull");
 return {k,n,baselineTargetTetra:target.length,baselineStrictPowerChecks:baseChecks,actualTetra:lower.length,cliqueHullTriple:f2.length,exactPairs:pairs.length,exactTriples:triples.length,raw,strict};
}
function matrixControl(){
 let ed=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)ed.push([i,j]);let F=[];for(let i=0;i<6;i++)for(let j=0;j<6;j++)if(i!==j){
  let e=ed[i],f=ed[j],C=e.filter(x=>f.includes(x));if(!C.length){if(Math.max(...f)<Math.min(...e))F.push([i,j]);}
  else {let b=e.find(x=>!C.includes(x)),c=f.find(x=>!C.includes(x)),d=[0,1,2,3].find(x=>!e.includes(x)&&!f.includes(x));if(c<d&&d<b)F.push([i,j]);}
 }
 let best=0,pats=[],full=0,pc=m=>{let s=0;for(;m;m&=m-1)s++;return s};for(let a=0;a<64;a++)for(let b=0;b<64;b++)if(!F.some(([i,j])=>(a&(1<<i))&&(b&(1<<j)))){
  if(a===63)full=Math.max(full,pc(b));let s=pc(a)+pc(b);if(s>best){best=s;pats=[];}if(s===best)pats.push([a,b]);
 }
 if(best!==10||full!==3||JSON.stringify(pats)!==JSON.stringify([[31,62]]))throw Error("matrix");return {forbidden:F.map(([i,j])=>[ed[i],ed[j]]),maxSum:best,equality:pats,maxSecondIfFirstFull:full};
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs");console.log(JSON.stringify({matrix:matrixControl(),stocks:JSON.parse(fs.readFileSync(process.argv[2]||"input.json","utf8")).map(audit)},null,2));}

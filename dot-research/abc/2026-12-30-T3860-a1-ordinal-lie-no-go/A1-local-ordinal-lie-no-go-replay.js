"use strict";
// Exact Lie-generator relations and positive invariant compact trace checks.
const zero=n=>Array.from({length:n},()=>Array(n).fill(0n)),unit=(n,i,j)=>{let X=zero(n);X[i][j]=1n;return X},add=(A,B)=>A.map((r,i)=>r.map((x,j)=>x+B[i][j])),neg=A=>A.map(r=>r.map(x=>-x)),sub=(A,B)=>add(A,neg(B)),mul=(A,B)=>A.map((r,i)=>r.map((_,j)=>r.reduce((s,x,k)=>s+x*B[k][j],0n))),br=(A,B)=>sub(mul(A,B),mul(B,A)),eq=(A,B)=>A.every((r,i)=>r.every((x,j)=>x===B[i][j])),ip=(A,B)=>-mul(A,B).reduce((s,r,i)=>s+r[i],0n),frob=A=>A.reduce((s,r)=>s+r.reduce((z,x)=>z+x*x,0n),0n);
const R=(n,i,j)=>sub(unit(n,i,j),unit(n,j,i)),T=(n,i)=>unit(n,i,0),B=(n,i)=>add(unit(n,i,0),unit(n,0,i));
let lie=[];for(let d=2;d<=12;d++){const n=d+1;let et=0,hb=0,rg=0;for(let i=1;i<=d;i++)for(let j=1;j<=d;j++)if(i!==j){let r=R(n,i,j),ti=T(n,i),tj=T(n,j),bi=B(n,i),bj=B(n,j);if(!eq(br(ti,tj),zero(n))||!eq(br(r,tj),ti))throw Error("E Lie relation");et+=2;if(!eq(br(bi,bj),r)||!eq(br(bj,r),neg(bi))||!eq(br(r,bj),bi))throw Error("H Lie relation");hb+=3;
 let M=zero(n);M[0][0]=-1n;for(let k=1;k<n;k++)M[k][k]=1n;for(const X of [bi,bj,r]){const tr=X.map((row,i)=>row.map((_,j)=>X[j][i]));if(!eq(add(mul(tr,M),mul(M,X)),zero(n)))throw Error("Lorentz Lie relation");rg++}}
 lie.push({d,euclideanRelations:et,hyperbolicRelations:hb,lorentzTangent:rg})}
let compact=[];for(let n=2;n<=8;n++){const A=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)A.push(R(n,i,j));let checks=0,tr=0;for(const X of A){if(ip(X,X)!==frob(X)||ip(X,X)<=0n)throw Error("compact positivity");checks++;for(const Y of A)for(const Z of A){if(ip(br(X,Y),Z)!==ip(X,br(Y,Z)))throw Error("ad invariance");tr++}}
 // Independent integer linear combinations, not just basis triples.
 let seed=1807+n;function r(){seed=(Math.imul(seed,1664525)+1013904223)|0;return ((seed>>>0)%7)-3}
 let combos=0;for(let t=0;t<60;t++){let V=[];for(let j=0;j<3;j++){let X=zero(n);for(const Y of A){let s=BigInt(r());X=add(X,Y.map(row=>row.map(v=>v*s)))}V.push(X);if(ip(X,X)!==frob(X))throw Error("integer compact norm")}
 if(ip(br(V[0],V[1]),V[2])!==ip(V[0],br(V[1],V[2])))throw Error("integer invariance");combos++}
 compact.push({n,basis:A.length,normChecks:checks,traceIdentities:tr,combos})}
const out={lie,compact};if(typeof process!=="undefined")console.log(JSON.stringify(out,null,2));

"use strict";
function verify(data,n=13){
 const ok=(b,m)=>{if(!b)throw Error(m)},mask=I=>I.reduce((z,i)=>z|1<<i,0),cyc=i=>(i+n)%n,pair=(a,b)=>[Math.min(a,b),Math.max(a,b)].join(","),expected=new Set;
 const W=Array.from({length:n},(_,i)=>mask([0,1,2,3].map(k=>cyc(i+k))));
 for(let i=0;i<n;i++){
  for(let j=i+1;j<n;j++)if(j-i!==1&&j-i!==n-1)expected.add(pair(W[i],W[j]));
  expected.add(pair(W[i],mask([-1,1,2,3].map(k=>cyc(i+k)))));
  expected.add(pair(W[i],mask([0,1,2,4].map(k=>cyc(i+k)))));
 }
 function comb(k){let A=[];function f(s,a){if(a.length===k){A.push(a);return}for(let i=s;i<n;i++)f(i+1,[...a,i]);}f(0,[]);return A;}
 // Independent fraction-free elimination, rather than the generator's Laplace determinants.
 function bareiss(A){let B=A.map(r=>r.slice()),sgn=1n,prev=1n,N=B.length;for(let k=0;k<N-1;k++){let p=k;while(p<N&&!B[p][k])p++;if(p===N)return 0n;if(p!==k){[B[k],B[p]]=[B[p],B[k]];sgn=-sgn}let pivot=B[k][k];for(let i=k+1;i<N;i++){for(let j=k+1;j<N;j++){let v=pivot*B[i][j]-B[i][k]*B[k][j];ok(v%prev===0n,"Bareiss exact divide");B[i][j]=v/prev;}B[i][k]=0n;}prev=pivot;}return sgn*B[N-1][N-1];}
 let seen=new Set,checks=0,coordinates=0,types={};
 for(let S of data){
  let key=pair(S.Q,S.R);ok(expected.has(key)&&!seen.has(key),"unexpected/duplicate flip pair");seen.add(key);
  let P=S.homogeneous.map(r=>r.map(BigInt));ok(P.length===n&&P.every(r=>r.length===4&&r[0]>0n),"affine rational coordinate rows");coordinates+=n;
  let common=0;for(let I of comb(4)){let m=mask(I),d=bareiss(I.map(i=>P[i]));ok(!!d,"degenerate orientation");let s=d>0n?1:-1;if(m===S.Q||m===S.R){ok(s===-S.commonSign,"target flip sign");}else{ok(s===S.commonSign,"unintended flip");}checks++;}
  types[S.type]=(types[S.type]||0)+1;
 }
 ok(seen.size===expected.size,"missing pattern");return {n,patterns:seen.size,coordinates,strictFourVolumeChecks:checks,types};
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs");console.log(JSON.stringify(verify(JSON.parse(fs.readFileSync(process.argv[2]||"coordinates.json","utf8"))),null,2));}

'use strict';
function assert(x,m){if(!x)throw Error(m);}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),vec=(a,b)=>a.map((x,i)=>x-b[i]),tensor=(a,b)=>a.flatMap(x=>b.map(y=>x*y));
let result={banks:0,labels:0,orderedComparisons:0,directTensorComparisons:0,pairMissWitnesses:0,tripleChecks:0,lpRows:0,lpCols:0,negativePairs:0,negativeVectors:0,separateComparisons:0,highGapBanks:0,examples:[]};
for(let m=3;m<=20;m++){
 const M=BigInt(m),c=M*(M-1n),r=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>i===j?M-1n:-1n));
 for(let i=0;i<m;i++)for(let k=0;k<m;k++)assert(dot(r[i],r[k])===(i===k?c:-M),'simplex dot');
 let P=[];for(let i=0;i<m;i++)for(let j=0;j<m;j++)P.push([i,j]);let n=m*m,coverCount=1+(m-1)**2;
 const missing=(a,b)=>a[0]===b[0]&&a[1]!==b[1]||a[1]===b[1]&&a[0]!==b[0];
 const cover=(a,b)=>!missing(a,b);
 const U=m<=8?P.map(([i,j])=>[c,...tensor(r[i],r[j])]):null;
 if(U)for(const u of U)assert(dot(u,u)===2n*c*c,'shared norm');
 const phi=i=>[2n*BigInt(i+1)**2n-1n,-4n*BigInt(i+1),2n],psi=k=>[1n,BigInt(k+1),BigInt(k+1)**2n];
 const F=P.map(([i,j])=>tensor(phi(i),phi(j))),T=P.map(([i,j])=>tensor(psi(i),psi(j)));
 for(let a=0;a<n;a++){const [i,j]=P[a];let row=0,col=0;
  for(let b=0;b<n;b++){const [k,l]=P[b],z=c*c+dot(r[i],r[k])*dot(r[j],r[l]);assert(z!==c*c&&(z>c*c)===cover(P[a],P[b]),'wrong shared coverage');result.orderedComparisons++;if(U){assert(dot(U[a],U[b])===z,'tensor vs direct');result.directTensorComparisons++;}
   const f=dot(F[a],T[b]);assert(f!==0n&&(f>0n)===cover(P[a],P[b]),'separate role table');
   const n2=1n+dot(F[a],F[a]);assert(n2>2n&&2n*f!==0n,'inverse original vs target threshold');result.separateComparisons++;
   if(cover(P[a],P[b]))row++;if(cover(P[b],P[a]))col++;
   if(a<b){let w;if(i===k)w=[i,Array.from({length:m},(_,t)=>t).find(t=>t!==j&&t!==l)];else if(j===l)w=[Array.from({length:m},(_,t)=>t).find(t=>t!==i&&t!==k),j];else w=[i,l];assert(missing(P[a],w)&&missing(P[b],w),'not common missed neighbor');result.pairMissWitnesses++;}
  }
  assert(row===coverCount&&col===coverCount,'LP degree certificate');result.lpRows++;result.lpCols++;
  assert([[0,0],[1,1],[2,2]].some(x=>cover(x,P[a])),'diagonal triple failed');result.tripleChecks++;
 }
 const X=r.map((_,j)=>vec([c,...tensor(r[0],r[j])],[c,...tensor(r[1],r[j])]));
 for(let i=0;i<m;i++){assert(dot(X[i],X[i])>0n,'zero difference');result.negativeVectors++;for(let j=i+1;j<m;j++){assert(dot(X[i],X[j])<0n,'difference not negative');result.negativePairs++;}}
 result.banks++;result.labels+=n;if(3*coverCount>2*n)result.highGapBanks++;result.examples.push({m,N:n,K:3,W:n+"/"+coverCount,gap:(3*coverCount)+"/"+n,sharedDimLower:m-1,sharedDimUpper:(m-1)**2+1,separateDim:10});
}
if(typeof console!=="undefined")console.log(JSON.stringify(result));if(typeof returnResult==="function")returnResult(result);

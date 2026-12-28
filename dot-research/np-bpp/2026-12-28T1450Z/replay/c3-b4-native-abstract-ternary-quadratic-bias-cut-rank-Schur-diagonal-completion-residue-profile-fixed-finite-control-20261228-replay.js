function replay(){
 const mod=x=>((x%3)+3)%3, inv=x=>mod(x)===1?1:2;
 function assert(x,m){if(!x)throw Error(m)}
 function digits(x,n){let a=[];for(let i=0;i<n;i++){a.push(x%3);x=Math.floor(x/3)}return a}
 function rank(A){if(!A.length)return 0;A=A.map(a=>a.slice());let r=0,w=A[0].length;for(let c=0;c<w&&r<A.length;c++){let i=r;while(i<A.length&&!A[i][c])i++;if(i===A.length)continue;[A[r],A[i]]=[A[i],A[r]];let u=inv(A[r][c]);A[r]=A[r].map(x=>mod(x*u));for(let j=0;j<A.length;j++)if(j!==r&&A[j][c]){let k=A[j][c];A[j]=A[j].map((x,t)=>mod(x-k*A[r][t]))}r++;}return r}
 function inverse(A){let n=A.length;if(!n)return [];let B=A.map((a,i)=>[...a,...Array.from({length:n},(_,j)=>i===j?1:0)]);for(let c=0;c<n;c++){let r=c;while(r<n&&!B[r][c])r++;assert(r<n,"inverse singular");[B[c],B[r]]=[B[r],B[c]];let u=inv(B[c][c]);B[c]=B[c].map(x=>mod(x*u));for(let j=0;j<n;j++)if(j!==c&&B[j][c]){let k=B[j][c];B[j]=B[j].map((x,t)=>mod(x-k*B[c][t]))}}return B.map(a=>a.slice(n))}
 function maxCut(Q){let d=Q.length,b=0;for(let x=1;x<(1<<d)-1;x++){let A=[],B=[];for(let i=0;i<d;i++)((x>>i)&1?A:B).push(i);b=Math.max(b,rank(A.map(i=>B.map(j=>Q[i][j]))))}return b}
 function completion(Q){let d=Q.length,P=[],C=[],O=Array.from({length:d},(_,i)=>i);let proj=null;
  while(true){let M=P.map(i=>C.map(j=>Q[i][j])),I=inverse(M);
   proj=(i,j)=>{let z=0;for(let a=0;a<P.length;a++)for(let b=0;b<P.length;b++)z+=Q[i][C[a]]*I[a][b]*Q[P[b]][j];return mod(z)};
   let found=null;for(let i of O){for(let j of O)if(i!==j&&mod(Q[i][j]-proj(i,j))){found=[i,j];break}if(found)break}
   if(!found)break;P.push(found[0]);C.push(found[1]);O=O.filter(i=>!found.includes(i));
  }
  let Qc=Q.map(x=>x.slice());for(let i of O)Qc[i][i]=proj(i,i);for(let i of O)for(let j of O)assert(Qc[i][j]===proj(i,j),"completion outside product");
  for(let i=0;i<d;i++)for(let j=0;j<d;j++)assert(Qc[i][j]===Qc[j][i]&&(i===j||Qc[i][j]===Q[i][j]),"completion symmetry");
  return {r:P.length,Qc,rank:rank(Qc)};
 }
 function symmetricSquares(S){let d=S.length,A=S.map(x=>x.slice()),terms=[];
  while(rank(A)){let v=Array(d).fill(0),found=false;for(let i=0;i<d;i++)if(A[i][i]){v[i]=1;found=true;break}
    if(!found){outer:for(let i=0;i<d;i++)for(let j=i+1;j<d;j++)if(A[i][j]){v[i]=v[j]=1;found=true;break outer}}
    assert(found,"symmetric pivot");
    let w=A.map(a=>mod(a.reduce((s,z,i)=>s+z*v[i],0))),c=mod(w.reduce((s,z,i)=>s+z*v[i],0));assert(c!==0,"self-zero pivot");
    let old=rank(A);terms.push([inv(c),w]);A=A.map((a,i)=>a.map((z,j)=>mod(z-inv(c)*w[i]*w[j])));assert(rank(A)===old-1,"rank decrement");
  }
  return terms
 }
 function valTop(Q,x){let z=0;for(let i=0;i<Q.length;i++)for(let j=i+1;j<Q.length;j++)if((x&(1<<i))&&(x&(1<<j)))z+=Q[i][j];return mod(z)}
 let biasCases=0,completionCases=0,squareChecks=0,profileCases=0,rankHist={};
 for(let d=1;d<=4;d++){
  let pairs=[];for(let i=0;i<d;i++)for(let j=i+1;j<d;j++)pairs.push([i,j]);
  for(let t=0;t<3**pairs.length;t++){
   let Q=Array.from({length:d},()=>Array(d).fill(0)),z=digits(t,pairs.length);
   pairs.forEach(([i,j],k)=>Q[i][j]=Q[j][i]=z[k]);
   let R=maxCut(Q),comp=completion(Q);assert(comp.r<=R&&comp.rank<=5*comp.r,"completion rank");completionCases++;
   let S=comp.Qc.map(a=>a.map(x=>mod(2*x))),terms=symmetricSquares(S),diag=S.map((a,i)=>a[i]);
   assert(terms.length===comp.rank,"square count");
   const N=1<<d,top=Array.from({length:N},(_,x)=>valTop(Q,x));
   for(let x=0;x<N;x++){let v=0;for(let [c,w]of terms){let s=mod(w.reduce((a,b,i)=>a+b*((x>>i)&1),0));v+=c*s*s}v-=diag.reduce((a,b,i)=>a+b*((x>>i)&1),0);assert(mod(v)===top[x],"square eval");squareChecks++}
   for(let t2=0;t2<3**(d+1);t2++){let c=digits(t2,d+1),counts=[0,0,0];for(let x=0;x<N;x++){let a=c[0]+top[x];for(let i=0;i<d;i++)a+=c[i+1]*((x>>i)&1);counts[mod(a)]++}
    let u=counts[0]-counts[2],v=counts[1]-counts[2],norm=u*u-u*v+v*v;
    assert(norm*norm*(4**R)<=N**4*(3**R),"quad bias R");
    if(N-3*counts[2]>=0)assert(4*norm>=(N-3*counts[2])**2,"rare2 lower");
    biasCases++;
   }
   // Verify residue DP for one exact fixed linear offset per top.
   let lin=Array.from({length:d},(_,i)=>(i+1)%3),cons=1;
   let forms=[...terms.map(t=>t[1]),lin.map((v,i)=>mod(v-diag[i]))],dp=new Map([["0".repeat(forms.length),1]]);
   for(let i=0;i<d;i++){let next=new Map;for(let [key,c]of dp){next.set(key,(next.get(key)??0)+c);let k2=[...key].map((x,j)=>mod(Number(x)+forms[j][i])).join("");next.set(k2,(next.get(k2)??0)+c)}dp=next}
   let got=[0,0,0];for(let [key,c]of dp){let v=[...key].map(Number),z=cons+v[v.length-1];terms.forEach(([a],i)=>z+=a*v[i]*v[i]);got[mod(z)]+=c}
   let exp=[0,0,0];for(let x=0;x<N;x++)exp[mod(cons+top[x]+lin.reduce((a,b,i)=>a+b*((x>>i)&1),0))]++;
   assert(got.every((x,i)=>x===exp[i]),"profile DP");profileCases++;
  }
 }
 let seed=12345678;
 function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed%3}
 for(const d of [6,8])for(let z=0;z<100;z++){
   let Q=Array.from({length:d},()=>Array(d).fill(0));for(let i=0;i<d;i++)for(let j=i+1;j<d;j++)Q[i][j]=Q[j][i]=rand();
   let R=maxCut(Q),comp=completion(Q);assert(comp.r<=R&&comp.rank<=5*comp.r,"larger fixed rank");completionCases++;rankHist[`${d}:${comp.r}:${comp.rank}`]=(rankHist[`${d}:${comp.r}:${comp.rank}`]??0)+1;
 }
 const residuePairs=[];let c=[1n,0n,0n];for(let r=1;r<=20;r++){c=c.map((a,i)=>3n*a+c[(i+2)%3]);let N=4n**BigInt(r);let u=c[0]-c[2],v=c[1]-c[2],norm=u*u-u*v+v*v;assert(norm*norm*4n**BigInt(r)<=N**4n*3n**BigInt(r),"pair residue bound");residuePairs.push([r,String(c[2]),String(N)])}
 return {scope:"fixed abstract F3 quadratic Boolean-cube controls only; no actual data",biasCases,completionCases,squareChecks,profileCases,rankHist,residuePairs,status:"all exact tests passed"};
}
console.log(JSON.stringify(replay(),null,2));

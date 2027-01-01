
"use strict";
function assert(x,msg="assert"){if(!x)throw Error(msg)}
const B=x=>BigInt(x),abs=x=>x<0n?-x:x,sig=x=>x>0n?1:x<0n?-1:0;
function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0n)}
function comb(n,k){let S=[];function go(i,a){if(a.length===k){S.push(a.slice());return}for(let j=i;j<=n-k+a.length;j++){a.push(j);go(j+1,a);a.pop()}}go(0,[]);return S}
function det(M){if(!M.length)return 1n;let A=M.map(x=>x.slice()),n=A.length,sign=1n,old=1n;for(let k=0;k<n-1;k++){let p=k;while(p<n&&A[p][k]===0n)p++;if(p===n)return 0n;if(p!==k){[A[p],A[k]]=[A[k],A[p]];sign=-sign}let z=A[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let t=A[i][j]*z-A[i][k]*A[k][j];assert(t%old===0n);A[i][j]=t/old}for(let i=k+1;i<n;i++)A[i][k]=0n;old=z}return sign*A[n-1][n-1]}
function kerRows(A){return A.map((_,i)=>(i%2?-1n:1n)*det(A.filter((_,j)=>j!==i)))}
function support(A){let n=A[0].length;return Array.from({length:n},(_,j)=>(j%2?-1n:1n)*det(A.map(r=>r.filter((_,k)=>k!==j))))}
function key(a){return a.join(",")}
function Pset(n,m){let parts=[];function go(A,blocks){if(!A.length){parts.push(blocks.slice());return}for(let I of comb(A.length-1,m-1)){let S=[A[0],...I.map(i=>A[i+1])];blocks.push(S);go(A.filter(a=>!S.includes(a)),blocks);blocks.pop()}}go(Array.from({length:n},(_,i)=>i),[]);return parts}

function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function rank(M){let A=M.map(r=>r.slice()),n=A.length,c=A[0].length,r=0;for(let j=0;j<c&&r<n;j++){let p=r;while(p<n&&!A[p][j])p++;if(p===n)continue;[A[p],A[r]]=[A[r],A[p]];let pv=A[r][j];for(let i=r+1;i<n;i++)if(A[i][j]){let a=A[i][j];for(let b=j;b<c;b++)A[i][b]=A[i][b]*pv-A[r][b]*a;let g=A[i].slice(j).reduce((x,y)=>gcd(x,y),0n);if(g>1n)for(let b=j;b<c;b++)A[i][b]/=g}r++}return r}
function matmul(A,Bm){return A.map(row=>Bm[0].map((_,j)=>row.reduce((s,x,i)=>s+x*Bm[i][j],0n)))}
function gram(A){return A[0].map((_,a)=>A[0].map((_,b)=>A.reduce((s,r)=>s+r[a]*r[b],0n)))}
function traces(A){let n=A.length,M=A.map((_,i)=>A.map((_,j)=>i===j?1n:0n)),out=[];for(let i=1;i<=n;i++){M=matmul(M,A);out.push(M.reduce((s,r,j)=>s+r[j],0n))}return out}
function canon(n){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i<j?1n:i>j?-1n:0n))}
let rng=893651;function next(){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng}
function bank(m,k,mode){let d=m*k,r=m-1,N,tries=0;if(mode==="moment")N=Array.from({length:d},(_,i)=>Array.from({length:r},(_,j)=>B(i+1)**B(j)));else{do{N=Array.from({length:d},()=>Array.from({length:r},(_,j)=>B((next()%199)-99)));tries++}while(!comb(d,r).every(S=>det(S.map(i=>N[i]))!==0n))}
 assert(comb(d,r).every(S=>det(S.map(i=>N[i]))!==0n));let cir=new Map(),Q=Array.from({length:d},()=>Array(d).fill(0n)),sets=comb(d,m);
 for(let S of sets){let tau=kerRows(S.map(a=>N[a])).map(sig);assert(tau.every(x=>x!==0));if(tau[0]<0)tau=tau.map(x=>-x);cir.set(key(S),tau);for(let a=0;a<m;a++)for(let b=0;b<m;b++)Q[S[a]][S[b]]+=B(tau[a]*tau[b])}
 let n=m+1,ref=traces(gram(canon(n))),local=0;for(let U of comb(d,n)){let A=U.map(a=>{let S=U.filter(x=>x!==a),t=cir.get(key(S));return U.map(b=>b===a?0n:B(t[S.indexOf(b)]))});let tr=traces(gram(A));assert(tr.every((x,j)=>x===ref[j]),"local spectrum");local++}
 let rankQ=rank(Q),minBad=sets.length,best=0,zeros=0;
 for(let mask=0;mask<(1<<d);mask++){let bad=0;for(let S of sets){let tau=cir.get(key(S)),s=0;for(let a=0;a<m;a++)s+=tau[a]*(mask>>S[a]&1?-1:1);if(s)bad++}if(bad<minBad){minBad=bad;best=mask}if(!bad)zeros++}
 if(m%2)assert(rankQ===d&&zeros===0);else assert((rankQ===d-1&&zeros===2)||(rankQ===d&&zeros===0));
 let P=Pset(d,m),counts=new Uint32Array(1<<d),inc=0;
 for(let A of P){let mask=0,flip=[];for(let S of A){let tau=cir.get(key(S)),f=0;for(let j=0;j<m;j++){f|=1<<S[j];if(tau[j]<0)mask|=1<<S[j]}flip.push(f)}
  for(let i=0;i<(1<<k);i++){let a=mask;for(let j=0;j<k;j++)if(i>>j&1)a^=flip[j];counts[a]++;inc++}}
 let data=Array.from({length:d},()=>Array(d).fill(0));for(let mask=0;mask<counts.length;mask++)if(counts[mask])for(let a=0;a<d;a++)for(let b=0;b<d;b++)data[a][b]+=counts[mask]*((mask>>a&1)===(mask>>b&1)?1:-1);
 let covarianceChecks=0;for(let a=0;a<d;a++)for(let b=0;b<d;b++){assert(B(data[a][b])*B(sets.length)===Q[a][b]*B(k)*B(inc));covarianceChecks++}
 return {m,k,d,mode,tries,circuits:sets.length,localMatrices:local,localGramPowerTraces:ref.map(String),rankQ,minBad,bestReorientation:best,exactBalancedMasks:zeros,partitions:P.length,conditionalSamples:inc,covarianceChecks,rows:N.map(r=>r.map(String)),Q:Q.map(r=>r.map(String))}
}
let out=[];for(let [m,k] of [[2,3],[3,3],[4,2],[5,2],[6,2]])for(let mode of ["moment","random"])out.push(bank(m,k,mode));
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(out));
const fs=require('fs');const parentN=+process.argv[2],parents=JSON.parse(fs.readFileSync(process.argv[3],'utf8')).C;const notify=v=>console.error(JSON.stringify(v));
'use strict';const ck=b=>{if(!b)throw Error('assert')},N=parentN,NN=N+1,ALL=(1<<N)-1,NP=1<<N,SPLIT=Math.ceil(N*(N-1)/4),CUT=(1<<SPLIT)-1,BASE=2**SPLIT;
function edges(n){let E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);return E}
let E=edges(N),F=edges(NN),J=new Map(F.map((e,i)=>[e.join(','),i])),v=(a,b)=>J.get([Math.min(a,b),Math.max(a,b)].join(','));
const Pow=Array.from({length:NN*N/2},(_,i)=>2**i),list=x=>{let A=[];while(x){let b=x&-x;A.push(31-Math.clz32(b));x^=b}return A};
const pop=x=>{let c=0;while(x){x&=x-1;c++}return c};
const FULL=(1n<<BigInt(NP))-1n,Lit=Array(N).fill(0n);let MIN=0n;for(let x=0;x<NP;x++){let b=1n<<BigInt(x);if(pop(x)>=2)MIN|=b;for(let i=0;i<N;i++)if(x>>i&1)Lit[i]|=b}
const Any=Array(NP).fill(0n),NU=Array(NP).fill(0n);for(let m=1;m<NP;m++){let A=list(m),any=0n,all=FULL;for(let i of A){any|=Lit[i];all&=Lit[i]}Any[m]=any;NU[m]=any&~all}
let int9=[],sep9=[],int10=[],sep10=[];
for(let n of [N,NN]){
 let ints=n===N?int9:int10,seps=n===N?sep9:sep10;
 // Parent modules of length 2..n-1 can persist as proper modules in child n+1. Final child modules size <=n-2.
 for(let l=2;l<=n-(n===N?1:2);l++)for(let a=0;a<n;a++){let M=0,g=0;for(let i=0;i<l;i++){M|=1<<((a+i)%n);if(i+1<l)g|=1<<((a+i)%n)}ints.push([M,((1<<n)-1)^M,g])}
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){
   if(n===NN&&(b===a+1||a===0&&b===n-1))continue;
   let L=((1<<b)-1)^((1<<(a+1))-1),R=((1<<n)-1)^(L|(1<<a)|(1<<b)),leftG=((1<<b)-1)^((1<<a)-1),rightG=((1<<n)-1)^leftG;seps.push([L,R,leftG,rightG])
 }
}
let triples=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)for(let k=j+1;k<N;k++)triples.push([i,j,k]);
let rotated=Array.from({length:N},(_,g)=>Array.from({length:N},(_,i)=>(i+g+1)%N));
let rules=rotated.map(A=>triples.map(([i,j,k])=>{let a=A[i],b=A[j],c=A[k],forbid=~Lit[b];return [a,b,c,[forbid,forbid|Lit[a],forbid|Lit[c],forbid|Lit[a]|Lit[c]]]}));
function subsets(n,k){let V=[];function f(z,i){if(z.length===k){V.push(z);return}for(let j=i;j<=n-(k-z.length);j++)f([...z,j],j+1)}f([],0);return V}
let bads=[],used=new Set;
function bad(P,Q){let L=Array(NN).fill(0),R=Array(10).fill(0);for(let [a,b]of P){L[a]|=1<<b;L[b]|=1<<a}for(let [a,b]of Q){R[a]|=1<<b;R[b]|=1<<a}let key=L.join()+':'+R.join();if(!used.has(key)){used.add(key);let row=[];for(let i=0;i<NN;i++)if(L[i]||R[i])row.push([i,L[i],R[i]]);bads.push(row)}}
for(let V of subsets(NN,5))if(V.includes(N))for(let o=0;o<5;o++)for(let s of [1,-1]){let a=i=>V[(o+s*i+5)%5];bad([[0,1],[0,2],[0,4],[1,2],[1,3],[1,4],[2,3]].map(([u,v])=>[a(u),a(v)]),[[0,3],[2,4]].map(([u,v])=>[a(u),a(v)]))}
for(let V of subsets(NN,6))if(V.includes(N))for(let p of [0,1]){let A=[V[p],V[p+2],V[p+4]],B=[V[1-p],V[3-p],V[5-p]],base=A.flatMap(a=>B.map(b=>[a,b])),Q=[[A[0],A[1]],[A[0],A[2]],[A[1],A[2]]];for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)bad([...base,[B[i],B[j]]],Q)}
let perm=[];for(let s of [1,-1])for(let g=0;g<NN;g++)perm.push(F.map(([a,b])=>Pow[v((s*a+g+NN)%NN,(s*b+g+NN)%NN)]));
function canonical(A){let yes=[];for(let k=0;k<F.length;k++)if(A[F[k][0]]>>F[k][1]&1)yes.push(k);let best=Infinity;for(let P of perm){let n=0;for(let k of yes)n+=P[k];best=Math.min(best,n)}return best}
let stats={parents:0,skippedIsolate:0,allowedGap:0,localBitsetGap:0,patterns:0,finalPrime:0,old6Pass:0,canonical:0,P:[]},set=new Set;
function run(mask){
 stats.parents++;let A=Array(N).fill(0),L=mask&CUT,R=(mask/BASE)|0;
 for(let [x,off]of [[L,0],[R,SPLIT]])while(x){let b=x&-x,i=31-Math.clz32(b)+off;x^=b;let [u,v]=E[i];A[u]|=1<<v;A[v]|=1<<u}
 if(A.some(u=>u===0)){stats.skippedIsolate++;return}
 let base=MIN;for(let i=0;i<N;i++)if(pop(A[i])===1)base&=Lit[i];
 let G=Array(N).fill(base);
 // Every parent module that insertion DOES NOT split must be distinguished in new row.
 for(let [M,Z,g]of int9){let p=-1,ok=true;let x=M;while(x){let b=x&-x,i=31-Math.clz32(b);x^=b;let y=A[i]&Z;if(p<0)p=y;else if(p!==y){ok=false;break}}
  if(ok){for(let i=0;i<N;i++)if(!(g>>i&1))G[i]&=NU[M]}
 }
 if(!G.some(g=>g))return;
 // Every parent two-terminal gap separator has to acquire one true cross edge to new vertex.
 for(let [L,R,LG,RG]of sep9){let x=L,ok=true;while(x){let b=x&-x,i=31-Math.clz32(b);x^=b;if(A[i]&R){ok=false;break}}
   if(ok){if(R)for(let i of list(LG))G[i]&=Any[R];if(L)for(let i of list(RG))G[i]&=Any[L]}
 }
 for(let g=0;g<N;g++){
  let mask=G[g];if(!mask)continue;stats.allowedGap++;
  for(let [a,b,c,Q]of rules[g])if(A[a]>>c&1){mask&=Q[+(Boolean(A[b]>>c&1))+2*(+(Boolean(A[a]>>b&1)))];if(!mask)break}
  if(!mask)continue;stats.localBitsetGap++;
  const order=rotated[g],pos=Array(N);order.forEach((a,i)=>pos[a]=i);
  let RA=order.map(a=>list(A[a]).reduce((s,b)=>s|1<<pos[b],0));
  while(mask){let b=mask&-mask,pat=b.toString(2).length-1;mask^=b;stats.patterns++;
   let X=Array(10).fill(0);for(let i=0;i<N;i++){X[i]=RA[i];if(pat>>order[i]&1){X[i]|=1<<N;X[N]|=1<<i}}
   let prime=true;for(let [M,Z]of int10){let p=-1,ok=true,y=M;while(y){let b=y&-y,i=31-Math.clz32(b);y^=b;let a=X[i]&Z;if(p<0)p=a;else if(p!==a){ok=false;break}}if(ok){prime=false;break}}
   if(!prime)continue;
   for(let [L,R]of sep10){let y=L,ok=true;while(y){let b=y&-y,i=31-Math.clz32(b);y^=b;if(X[i]&R){ok=false;break}}if(ok){prime=false;break}}
   if(!prime)continue;stats.finalPrime++;
   let oldOk=true;for(let rows of bads){let ok=true;for(let [i,P,Q]of rows)if((X[i]&P)!==P||(X[i]&Q)!==0){ok=false;break}if(ok){oldOk=false;break}}
   if(!oldOk)continue;stats.old6Pass++;
   let c=canonical(X);if(!set.has(c)){set.add(c);stats.P.push(c);stats.canonical++}
  }
 }
}
for(let i=0;i<parents.length;i++){run(parents[i]);if((i&65535)===65535)notify({...stats,P:stats.P.length})}
console.log(JSON.stringify(stats));

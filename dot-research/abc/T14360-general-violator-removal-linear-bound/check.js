// Packet 289: exhaustive abstract violator-space and weak-cross coloring controls.
let assertions=0,enumerated=0,validSpaces=0,degenerate=0,cyclic=0,generated=0,spacesTested=0,basisChecks=0,familyChecks=0,distinctW=0,weakCross=0,colorings=0,colorEvents=0,splitCases=0,preservedSplits=0,lowerCases=0,maxDimension=0;
function ok(x,m){assertions++;if(!x)throw Error(m);}
const pop=x=>{let p=0;while(x){x&=x-1;p++;}return p;},sub=(a,b)=>(a&~b)===0;
function* subsets(G){for(let R=G;;R=(R-1)&G){yield R;if(R===0)break;}}
function binom(n,k){if(k<0||k>n)return 0n;k=Math.min(k,n-k);let t=1n;for(let i=1;i<=k;i++)t=t*BigInt(n-i+1)/BigInt(i);return t;}
function valid(V){
 const n=V.length-1;
 for(let F=0;F<=n;F++){if(F&V[F])return false;
  for(let A of subsets(n^F)){const G=F|A;if(!(G&V[F])&&V[G]!==V[F])return false;}
 }
 return true;
}
function bases(V,G){
 let out=[];for(let B of subsets(G))if(V[B]===V[G]){
  let minimal=true;for(let A of subsets(B))if(A!==B&&V[A]===V[B]){minimal=false;break;}
  if(minimal)out.push(B);
 }return out;
}
function isCyclic(V){
 const ids=[...new Set(V)],n=ids.length,E=Array.from({length:n},()=>Array(n).fill(false));
 for(let G=0;G<V.length;G++)for(let F of subsets(G))if(V[F]!==V[G])E[ids.indexOf(V[F])][ids.indexOf(V[G])]=true;
 for(let k=0;k<n;k++)for(let i=0;i<n;i++)if(E[i][k])for(let j=0;j<n;j++)if(E[k][j])E[i][j]=true;
 return E.some((r,i)=>r[i]);
}
function check(V,n){
 ok(valid(V),"space axioms");spacesTested++;
 const all=(1<<n)-1,B=[];let d=0;
 for(let G=0;G<=all;G++){let a=bases(V,G);ok(a.length>0,"basis exists");B.push(a);a.forEach(b=>{ok(sub(b,G)&&V[b]===V[G],"actual basis");d=Math.max(d,pop(b));basisChecks++;});}
 maxDimension=Math.max(maxDimension,d);
 if(B.some((a,i)=>pop(i)>=d&&a.length>1))degenerate++;
 if(isCyclic(V))cyclic++;
 function family(R,k){
  const F=new Map();for(let D of subsets(R))if(pop(D)<=k){
   const W=V[R^D];if(F.has(W))continue;
   const K=W&R;ok(sub(K,D),"normalized removed violators subset D");
   ok(V[R^K]===W,"locality reinsert nonviolators");
   const b=B[R^K][0];ok(!(b&K)&&pop(b)<=d&&V[b]===W,"disjoint basis-removal pair");
   F.set(W,{K,b});
  }return F;
 }
 for(let R=0;R<=all;R++)for(let k=0;k<=pop(R);k++){
  const F=family(R,k),A=[...F].map(([W,o])=>({W,...o}));familyChecks++;distinctW+=A.length;
  ok(BigInt(A.length)<=2n**BigInt(d+k),"2^(dimension+removal) bound");
  for(let i=0;i<A.length;i++)for(let j=0;j<i;j++){
   const a=A[i],b=A[j];ok((a.b&b.K)||(b.b&a.K),"weak cross intersection");weakCross++;
  }
  let events=0;
  for(let C of subsets(R)){
   const E=A.filter(a=>!(a.b&C)&&sub(a.K,C));
   ok(E.length<=1,"disjoint coloring events");events+=E.length;colorings++;
  }
  const exp=A.reduce((s,a)=>s+2**(pop(R)-pop(a.b)-pop(a.K)),0);
  ok(events===exp&&events<=2**pop(R),"exact coloring count bound");colorEvents+=events;
  if(pop(R)>=2){
   const v=A.reduce((a,b)=>pop(a.W&~R)>=pop(b.W&~R)?a:b),K=v.K,b=v.b,r=pop(R),r1=Math.floor(r/2),keep=K|b;
   let splits=0,good=0;
   for(let R1 of subsets(R))if(pop(R1)===r1){
    splits++;splitCases++;
    if(sub(keep,R1)){
     const R2=R^R1,RR=R1^K;ok(V[RR]===v.W,"basis-preserving split same violation set");
     ok(!(R2&v.W),"second half avoidance");ok(pop(v.W&~R1)>=pop(v.W&~R),"available outside-half violations");
     ok(family(R1,k).has(v.W),"first-half deletion family contains witness");preservedSplits++;good++;
    }
   }
   ok(BigInt(splits)===binom(r,r1)&&BigInt(good)===binom(r-pop(keep),r1-pop(keep)),"exact conditional split count");
   if(r>=4*(d+k))ok(BigInt(good)*(4n**BigInt(d+k))>=BigInt(splits),"uniform split prefactor");
  }
 }
}
let n=3,all=(1<<n)-1,V=Array(all+1).fill(0);
function enumMaps(i){
 if(i===V.length){enumerated++;if(valid(V)){validSpaces++;check(V,n);}return;}
 for(let W of subsets(all^i)){V[i]=W;enumMaps(i+1);}
}
enumMaps(0);
let seed=98231;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
function randomSpace(n){
 const all=(1<<n)-1,U=Array(all+1).fill(-1),ord=Array.from({length:U.length},(_,i)=>i).sort((a,b)=>pop(a)-pop(b)||a-b);
 for(let G of ord)if(U[G]<0){
  let options=[];for(let W of subsets(all^G)){
   let C=[];for(let A of subsets(all^(G|W)))C.push(G|A);
   if(C.every(F=>U[F]===-1||U[F]===W))options.push([W,C]);
  }
  // Always possible W=H without G gives singleton interval.
  ok(options.length>0,"greedy interval partition extension");
  let [W,C]=options[rnd()%options.length];for(let F of C)U[F]=W;
 }
 ok(valid(U),"generated abstract interval space locality");generated++;return U;
}
for(let n of [4,5,6])for(let i=0;i<(n===6?10:30);i++)check(randomSpace(n),n);
for(let n=3;n<=11;n++){
 const U=(1<<n)-1;
 for(let d=1;d<=Math.min(3,n);d++)for(let r=d;r<=n;r++)for(let k=0;k<=r-d;k++){
  let count=0n,sum=0n;
  for(let R of subsets(U))if(pop(R)===r){
   const items=Array.from({length:n},(_,i)=>i).filter(i=>R>>i&1),cut=items[d+k-1],Vmask=(1<<cut)-1;
   sum+=BigInt(pop(Vmask&~R));count++;
  }
  ok(count===binom(n,r)&&sum*BigInt(r+1)===count*BigInt((d+k)*(n-r)),"exact order-statistic gap expectation");lowerCases++;
 }
}
ok(degenerate>0&&cyclic>0&&preservedSplits>0,"degenerate cyclic and split controls");
console.log(JSON.stringify({scope:"289 abstract degenerate/cyclic violator-space coloring and conditional split, exact lower expectations",enumerated,validSpaces,generated,spacesTested,degenerate,cyclic,maxDimension,basisChecks,familyChecks,distinctW,weakCross,colorings,colorEvents,splitCases,preservedSplits,lowerCases,assertions}));

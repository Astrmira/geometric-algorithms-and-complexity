let assertions=0,ordinaryEnumerated=0,ordinaryValid=0,degenerateBanks=0,tieDifferentV=0,families=0,statePairs=0,triangularEntries=0,normalizedChecks=0,exchangeChecks=0,sharpStocks=0,maxStates=0;
function ok(x,m){assertions++;if(!x)throw Error(m)}
const pop=x=>{let n=0;while(x){x&=x-1;n++;}return n;};
function* subs(G){for(let A=G;;A=(A-1)&G){yield A;if(!A)break;}}
const ids=G=>{let a=[];for(let i=0;G;i++,G>>>=1)if(G&1)a.push(i+1);return a;};
const bin=(n,k)=>{if(k<0||n<k)return 0;let x=1;for(let j=1;j<=k;j++)x=x*(n-j+1)/j;return Math.round(x);};
function compare(a,b){return a.w-b.w||a.V-b.V;}
function getStates(w,n){
 let all=(1<<n)-1,V=w.map((_,G)=>{let v=0;for(let i=0;i<n;i++)if(!(G>>i&1)&&w[G|1<<i]>w[G])v|=1<<i;return v;});
 for(let G=0;G<=all;G++)for(let A of subs(G))if(w[A]>w[G]||w[A]===w[G]&&V[A]!==V[G])return null;
 let B=[],delta=0,deg=false;
 for(let G=0;G<=all;G++){
  let bs=[];for(let A of subs(G))if(w[A]===w[G]&&![...subs(A)].some(C=>C!==A&&w[C]===w[G]))bs.push(A);
  if(bs.length>1)deg=true;
  bs.forEach(x=>{delta=Math.max(delta,pop(x));});B.push(bs[0]);
 }
 return {n,w,V,B,delta,deg};
}
function determinantVandermonde(t){
 // The real columns are (1,t,...,t^{d-1}); its exact determinant is the following product.
 let d=1n;for(let j=0;j<t.length;j++)for(let i=0;i<j;i++)d*=BigInt(t[j]-t[i]);return d;
}
function stateFamily(o,R,k,check){
 const {n,w,V,B,delta}=o;let seen=new Map();
 for(let D of subs(R))if(pop(D)<=k){let G=R^D,W=V[G],K=W&R,T=R^K;
  ok((K&~D)===0&&w[T]===w[G]&&V[T]===W,"exact normalization");normalizedChecks++;
  if(!seen.has(W))seen.set(W,{w:w[T],V:W,K,B:B[T]});
 }
 let F=[...seen.values()].sort(compare);ok(F.length<=bin(delta+k,k),"exact cumulative cardinality");
 if(check){let next=n+1;
  for(let x of F){ok(!(x.K&x.B)&&pop(x.K)<=k&&pop(x.B)<=delta,"within disjoint padded set-pair");x.u=ids(x.K);x.z=ids(x.B);while(x.u.length<k)x.u.push(next++);while(x.z.length<delta)x.z.push(next++);}
  for(let i=0;i<F.length;i++)for(let j=i;j<F.length;j++){
   const x=F[i],y=F[j],det=determinantVandermonde([...x.u,...y.z]);triangularEntries++;
   if(i===j)ok(det!==0n,"nonzero exact Vandermonde diagonal");else{ok((x.K&y.B)!==0&&det===0n,"ordered LP-type cross and zero exterior pairing");statePairs++;}
  }
 }
 families++;maxStates=Math.max(maxStates,F.length);return F;
}
function checkBank(w,n){
 let o=getStates(w,n);if(!o)return;ordinaryValid++;if(o.deg)degenerateBanks++;
 if(w.some((x,i)=>w.some((y,j)=>x===y&&o.V[i]!==o.V[j])))tieDifferentV++;
 const all=(1<<n)-1;let sum=Array.from({length:n+1},()=>Array(n+1).fill(0));
 for(let R=0;R<=all;R++)for(let k=0;k<=pop(R);k++){
  let F=stateFamily(o,R,k,true);sum[pop(R)][k]+=F.reduce((a,x)=>a+pop(x.V&~R),0);
 }
 for(let r=0;r<n;r++)for(let k=0;k<=r;k++){
  // Exchange bound, with exact integer counting over uniform R.
  const right=(k+1)*(bin(o.delta+k+1,k+1)-1)*(n-r)*bin(n,r);
  ok(sum[r][k]*(r+1)<=right,"distinct-state exchange bound");exchangeChecks++;
 }
}
let n=3,w=Array(8).fill(0);
function gen(i){if(i===w.length){ordinaryEnumerated++;checkBank(w,n);return}for(let v=0;v<3;v++){w[i]=v;gen(i+1);}}
gen(1);
let seed=41332817;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
for(let j=0;j<48;j++){
 const n=4+j%3,m=7,rows=Array.from({length:n},()=>(rnd()%((1<<(m-1))))|(1<<(m-1))),w=[];
 for(let G=0;G<(1<<n);G++){let M=(1<<m)-1;for(let i=0;i<n;i++)if(G>>i&1)M&=rows[i];let v=0;while(!(M>>v&1))v++;w.push(v);}
 checkBank(w,n);
}
// Exact worst family; avoid exponential search for all bases in a large sample.
// Direct ordinary cutoff violation oracle, and distinct deletion masks / states.
for(let d=1;d<=6;d++)for(let k=0;k<=8;k++){
 let r=d+k,n=r+3,seen=new Set();
 for(let i=0;i<=k;i++)for(let D of subs((1<<(d+i-1))-1))if(pop(D)===i){
  let G=((1<<r)-1)^D,L=ids(G),cut=L[d-1],V=((1<<(cut-1))-1)&~G;
  ok(cut===d+i&&V===D,"sharp actual ordered-cutoff witness");
  let key=V;ok(!seen.has(key),"independent normalized masks");seen.add(key);
 }
 ok(seen.size===bin(d+k,k),"sharp exact count for every d,k");sharpStocks++;
}
ok(degenerateBanks>0&&tieDifferentV>0&&statePairs>0&&sharpStocks>0,"controls include true degeneracy, incomparable ties and nontrivial lower families");
console.log(JSON.stringify({scope:"294 ordinary LP-type exact deletion family, Frankl triangular Vandermonde and exchange",ordinaryEnumerated,ordinaryValid,degenerateBanks,tieDifferentV,families,statePairs,triangularEntries,normalizedChecks,exchangeChecks,sharpStocks,maxStates,assertions}));

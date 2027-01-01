function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c}return a}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
function pow(x,n){let r=R(1);for(let i=0;i<n;i++)r=mul(r,x);return r}
const sum=L=>L.reduce(add,R(0)),fmt=a=>a.join("/"),fact=n=>{let x=1n;for(let i=2;i<=n;i++)x*=BigInt(i);return x},bin=(n,k)=>fact(n)/(fact(k)*fact(n-k));
const I=x=>[x,x],iadd=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])],ineg=a=>[neg(a[1]),neg(a[0])],isub=(a,b)=>iadd(a,ineg(b)),imul=(a,b)=>{let W=a.flatMap(x=>b.map(y=>mul(x,y))).sort(cmp);return[W[0],W.at(-1)]},ipow=(a,n)=>{let x=I(R(1));for(let j=0;j<n;j++)x=imul(x,a);return x};
const ivsum=L=>L.reduce(iadd,I(R(0)));
function logUnit(x,N=36){
 if(cmp(x,R(1))<0||cmp(x,R(2))>0)throw Error("outside");
 let z=div(sub(x,R(1)),add(x,R(1))),z2=mul(z,z),term=z,S=R(0);
 for(let i=0;i<N;i++){S=add(S,div(term,R(2*i+1)));term=mul(term,z2)}
 let lo=mul(R(2),S),err=div(mul(R(2),term),mul(R(2*N+1),sub(R(1),z2)));return[lo,add(lo,err)]
}
let L2=logUnit(R(2));
function logI(x){let s=0;while(cmp(x,R(1))<0){x=mul(x,R(2));s--}while(cmp(x,R(2))>0){x=div(x,R(2));s++}return iadd(logUnit(x),imul(I(R(s)),L2))}
function expNeg(x,N=50){let T=R(1),S=T;for(let i=1;i<=N;i++){T=div(mul(T,x),R(i));S=add(S,T)}let next=div(mul(T,x),R(N+1)),ratio=div(x,R(N+2));if(cmp(ratio,R(1))>=0)throw Error("tail");let upper=add(S,div(next,sub(R(1),ratio)));return[div(R(1),upper),div(R(1),S)]}
function phi(a,b){if(!a[0]||!b[0])return I(R(0));let g=add(a,b);return isub(isub(imul(I(g),logI(g)),imul(I(a),logI(a))),imul(I(b),logI(b)))}

function marginalCheck(){
 let r=0x2ab713d9,rand=n=>{r=(Math.imul(r,1664525)+1013904223)>>>0;return Math.floor(r/4294967296*n)},P=[R(12,25),R(13,25)],F=[R(0),R(25,13),R(25,169),R(3925,2197)],st={stocks:0,assignments:0,removed:0,withMultiLeaf:0,duplicateSlots:0,isolated:0,maxPeeled:0,multiRound:0,maxRounds:0,firstRoundRemoved:0};
 for(let it=0;it<200;it++){
  let n=6+rand(5),m=2+rand(14),G=[],D=Array(n).fill(0);
  for(let t=0;t<m;t++){let a=rand(n),b=rand(n),c=rand(n);if(a===b||a===c||b===c){t--;continue}let e=[a,b,c].sort((a,b)=>a-b);G.push(e);for(let v of e)D[v]++}
  let U=new Set(Array.from({length:n},(_,i)=>i)),E=G.slice(),removed=[],rounds=0;
 for(let h=0;h<4;h++){let dd=Array(n).fill(0);for(let e of E)for(let v of e)dd[v]++;let X=new Set([...U].filter(v=>dd[v]<=1));if(!X.size)break;rounds++;for(let v of X)U.delete(v);let NE=[];for(let e of E)if(e.some(v=>X.has(v)))removed.push(e);else NE.push(e);if(h===0)st.firstRoundRemoved+=E.length-NE.length;E=NE}
 let V=Array.from({length:n},(_,i)=>i).filter(i=>!U.has(i)),C=Array.from({length:n},()=>rand(2));
 st.multiRound+=+(rounds>=2);st.maxRounds=Math.max(st.maxRounds,rounds);
  if(new Set(G.map(e=>e.join())).size<G.length)st.duplicateSlots++;
  st.stocks++;st.removed+=removed.length;st.withMultiLeaf+=+removed.some(e=>e.filter(v=>D[v]<=1).length>1);st.isolated+=D.filter(d=>!d).length;st.maxPeeled=Math.max(st.maxPeeled,V.length);
  let sum=R(0);
  for(let z=0;z<(1<<V.length);z++){let A=C.slice(),w=R(1);for(let i=0;i<V.length;i++){A[V[i]]=z>>i&1;w=mul(w,P[A[V[i]]])}for(let e of removed){let j=e.reduce((s,v)=>s+A[v],0);w=mul(w,F[j])}sum=add(sum,w);st.assignments++}
  if(cmp(sum,R(1))!==0)throw Error("exact 4-round peeled marginal not1");
 }
 return st
}
console.log(JSON.stringify(marginalCheck(),null,2))
